import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  buildNetworkSummaryCsv,
  computeNetworkSummaryStats,
  upsertNetworkSummarySchema,
  type NetworkSummaryRow,
} from './network/summaryLite.ts';

test('Mode B schema accepts anonymized code and strictly rejects PII fields', () => {
  const ok = upsertNetworkSummarySchema.safeParse({
    schoolCode: 'sch02',
    studentCode: 'sch02-m1-01',
    gradeLevel: 'M1',
    academicYear: '2569',
    preTestScore: null,
    currentStage: 12,
    checkpointScores: { '10': 85 },
  });
  assert.equal(ok.success, true);
  if (ok.success) {
    assert.equal(ok.data.schoolCode, 'SCH02');
    assert.equal(ok.data.studentCode, 'SCH02-M1-01');
    assert.equal(ok.data.preTestScore, null);
  }

  // Must reject PII fields via .strict()
  const withPii = upsertNetworkSummarySchema.safeParse({
    schoolCode: 'SCH02',
    studentCode: 'SCH02-M1-01',
    gradeLevel: 'M1',
    academicYear: '2569',
    studentName: 'ด.ช.สมชาย',
  });
  assert.equal(withPii.success, false);

  // Must reject malformed student code
  const badCode = upsertNetworkSummarySchema.safeParse({
    schoolCode: 'SCH02',
    studentCode: 'SOMCHAI',
    gradeLevel: 'M1',
    academicYear: '2569',
  });
  assert.equal(badCode.success, false);
});

test('Mode B stats and CSV strictly keep Missing Data (null) separate from 0', () => {
  const rows: NetworkSummaryRow[] = [
    {
      id: '1',
      schoolCode: 'SCH02',
      studentCode: 'SCH02-M1-01',
      gradeLevel: 'M1' as const,
      academicYear: '2569',
      preTestScore: 0,
      currentStage: 10,
      checkpointScores: { '10': 80 },
      updatedAt: '2026-12-20T00:00:00Z',
    },
    {
      id: '2',
      schoolCode: 'SCH02',
      studentCode: 'SCH02-M1-02',
      gradeLevel: 'M1' as const,
      academicYear: '2569',
      preTestScore: 60,
      currentStage: 20,
      checkpointScores: { '10': 70, '20': 90 },
      updatedAt: '2026-12-20T00:00:00Z',
    },
    {
      id: '3',
      schoolCode: 'SCH02',
      studentCode: 'SCH02-M1-03',
      gradeLevel: 'M1' as const,
      academicYear: '2569',
      preTestScore: null,
      currentStage: 5,
      checkpointScores: {},
      updatedAt: '2026-12-20T00:00:00Z',
    },
  ];

  const stats = computeNetworkSummaryStats(rows);
  assert.equal(stats.totalStudents, 3);
  assert.equal(stats.preTestReportedCount, 2);
  assert.equal(stats.preTestMissingCount, 1);
  // Average of 0 and 60 MUST be 30 (not 20!)
  assert.equal(stats.avgPreTest, 30);
  // Latest checkpoints: 80 and 90 -> 85
  assert.equal(stats.checkpointReportedCount, 2);
  assert.equal(stats.avgLatestCheckpoint, 85);

  const csv = buildNetworkSummaryCsv(rows);
  assert.ok(csv.startsWith('\uFEFF'), 'CSV should start with UTF-8 BOM for Excel');
  assert.ok(csv.includes('SCH02-M1-01,M1,2569,0,10,80'), 'Numeric 0 stays 0');
  assert.ok(csv.includes('SCH02-M1-03,M1,2569,,5,'), 'Missing stays blank, not 0');
});

test('Card, Gacha, and Shop APIs strictly block EXTERNAL network users with 403', () => {
  const files = [
    '../app/api/student/cards/route.ts',
    '../app/api/student/card-actions/route.ts',
    '../app/api/student/inventory/route.ts',
    '../app/api/shop/purchase/route.ts',
  ];
  for (const rel of files) {
    const src = readFileSync(new URL(rel, import.meta.url), 'utf8');
    assert.match(src, /session\.user\.userType === 'EXTERNAL'/, `${rel} must check EXTERNAL`);
    assert.match(src, /status:\s*403/, `${rel} must return 403`);
  }

  // Ensure both GET and POST of student/cards check EXTERNAL
  const cardsSrc = readFileSync(new URL('../app/api/student/cards/route.ts', import.meta.url), 'utf8');
  const matches = cardsSrc.match(/session\.user\.userType === 'EXTERNAL'/g) ?? [];
  assert.ok(matches.length >= 2, 'Both GET and POST in student/cards must block EXTERNAL');
});
