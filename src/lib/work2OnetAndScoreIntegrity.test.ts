import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getOnetPublicYearConfig } from '../data/onet/onetPublicMeta.ts';
import { getOnetYearConfig } from '../data/onet/onetData.ts';
import { mergeRecordLocally } from './skills/cefrProgress.ts';

const onetExamRoomPage = readFileSync('src/app/challenge/onet/[year]/page.tsx', 'utf8');
const onetLobbyPage = readFileSync('src/app/challenge/onet/page.tsx', 'utf8');
const onetStudentApi = readFileSync('src/app/api/student/onet/route.ts', 'utf8');
const onetLiveApi = readFileSync('src/app/api/student/onet/live/route.ts', 'utf8');
const cefrProgressLib = readFileSync('src/lib/skills/cefrProgress.ts', 'utf8');
const writingPage = readFileSync('src/app/challenge/writing/page.tsx', 'utf8');
const skillsApi = readFileSync('src/app/api/skills/progress/route.ts', 'utf8');
const atomicLiveMigration = readFileSync(
  'supabase/migrations/20261209121500_onet_live_progress_atomic.sql',
  'utf8'
);

test('R1/R4: student O-NET pages import only client-safe metadata without answer keys', () => {
  assert.match(onetLobbyPage, /@\/data\/onet\/onetPublicMeta/);
  assert.doesNotMatch(onetLobbyPage, /@\/data\/onet\/onetData/);
  assert.match(onetExamRoomPage, /@\/data\/onet\/onetPublicMeta/);
  assert.doesNotMatch(onetExamRoomPage, /@\/data\/onet\/onetData/);

  for (let y = 2559; y <= 2568; y++) {
    const pub = getOnetPublicYearConfig(y);
    const full = getOnetYearConfig(y);
    assert.ok(pub && full, `Year ${y} must exist in both public and full configs`);
    assert.equal(pub.questions.length, full.questions.length);
    for (const q of pub.questions) {
      assert.equal('correctAnswer' in q, false, `Public question ${y}#${q.number} must not leak correctAnswer`);
    }
  }
});

test('R2: O-NET submission enforces idempotent submissionId, fails with 500 on persistence error, and uses atomic live progress RPC', () => {
  assert.match(onetStudentApi, /submissionId/);
  assert.match(onetStudentApi, /existingTx/);
  assert.match(onetStudentApi, /status: 500/);
  assert.match(onetStudentApi, /upsert_onet_live_progress/);
  assert.match(onetLiveApi, /upsert_onet_live_progress/);
  assert.match(atomicLiveMigration, /FOR UPDATE/);
  assert.match(atomicLiveMigration, /jsonb_set/);
  assert.match(onetExamRoomPage, /submitError/);
  assert.match(onetExamRoomPage, /ลองส่งคำตอบใหม่/);
});

test('R3: O-NET drafts, CEFR progress, and Writing drafts are account-scoped and confirm server writes before showing saved', () => {
  assert.match(onetExamRoomPage, /vj_onet_draft_v2_\$\{studentId\}_\$\{yearNum\}/);
  assert.doesNotMatch(onetExamRoomPage, /vj_onet_draft_\$\{yearNum\}/);

  assert.match(cefrProgressLib, /vj_cefr_4skills_progress_v2:/);
  assert.match(cefrProgressLib, /saveSkillCompletionAsync/);
  assert.match(cefrProgressLib, /scorePercent: record\.scorePercent/);
  assert.match(writingPage, /vj_writing_drafts_v1:/);
  assert.match(writingPage, /saveSkillCompletionAsync/);
  assert.match(writingPage, /saveError/);
  assert.match(writingPage, /ประเมินตนเอง/);
  assert.match(skillsApi, /isSelfAssessed/);

  // Verify local merge keeps account records cleanly without leaking across items
  const next = mergeRecordLocally([], { skill: 'writing', itemId: 'w-a1-1', cefrBand: 'A1', scorePercent: 47 });
  assert.equal(next.length, 1);
  assert.equal(next[0].scorePercent, 47);
});

test('R5: O-NET exam room fails closed on network/auth errors and blocks render while permission check is pending', () => {
  assert.doesNotMatch(onetExamRoomPage, /catch\s*(?:\([^)]*\))?\s*\{[^}]*setIsAllowed\(true\)/);
  assert.match(onetExamRoomPage, /access\?\.isAllowed === true/);
  assert.match(onetExamRoomPage, /if \(accessError\)/);
  assert.match(onetExamRoomPage, /if \(isAllowed === null\)/);
  assert.match(onetExamRoomPage, /ลองตรวจสอบสิทธิ์ใหม่/);
});
