import { z } from 'zod';

/** Anonymized student code format, e.g. SCH02-M1-01 (no real names / PII) */
export const NETWORK_STUDENT_CODE_REGEX = /^[A-Z0-9]{2,12}-M[1-3]-[0-9]{2,3}$/;
export const NETWORK_SCHOOL_CODE_REGEX = /^[A-Z0-9]{2,12}$/;
export const CHECKPOINT_KEYS = ['10', '20', '30', '40', '50', '60', '70', '80', '90', '100'] as const;

export const networkSummaryGradeSchema = z.enum(['M1', 'M2', 'M3']);

const CHECKPOINT_KEY_SET = new Set<string>(CHECKPOINT_KEYS);

export const checkpointScoresSchema = z
  .record(z.string(), z.number().int().min(0).max(100))
  .refine(
    (obj) => Object.keys(obj).every((k) => CHECKPOINT_KEY_SET.has(k)),
    { message: 'ด่าน Checkpoint ต้องเป็น 10, 20, ..., 100 เท่านั้น' },
  )
  .default({});

/**
 * Strict schema deliberately rejects any extra keys (studentName, email, phone, etc.)
 * so PII can never be accidentally stored in Mode B.
 */
export const upsertNetworkSummarySchema = z
  .object({
    schoolCode: z
      .string()
      .trim()
      .toUpperCase()
      .regex(NETWORK_SCHOOL_CODE_REGEX, 'รหัสโรงเรียนต้องเป็น A-Z/0-9 ยาว 2–12 ตัว (เช่น SCH02)'),
    studentCode: z
      .string()
      .trim()
      .toUpperCase()
      .regex(
        NETWORK_STUDENT_CODE_REGEX,
        'รหัสย่อนักเรียนต้องเป็นรูปแบบ SCH02-M1-01 (ไม่ใช้ชื่อจริง)',
      ),
    gradeLevel: networkSummaryGradeSchema,
    academicYear: z
      .string()
      .trim()
      .regex(/^\d{4}$/, 'ปีการศึกษาต้องเป็นตัวเลข 4 หลัก (เช่น 2569)')
      .default('2569'),
    preTestScore: z.number().int().min(0).max(100).nullable().optional(),
    currentStage: z.number().int().min(1).max(100).default(1),
    checkpointScores: checkpointScoresSchema.optional(),
  })
  .strict();

export type UpsertNetworkSummaryInput = z.infer<typeof upsertNetworkSummarySchema>;

export interface NetworkSummaryRow {
  id: string;
  schoolCode: string;
  studentCode: string;
  gradeLevel: 'M1' | 'M2' | 'M3';
  academicYear: string;
  preTestScore: number | null;
  currentStage: number;
  checkpointScores: Record<string, number>;
  updatedAt: string;
}

export interface NetworkSummaryStats {
  totalStudents: number;
  preTestReportedCount: number;
  preTestMissingCount: number;
  avgPreTest: number | null;
  avgCurrentStage: number | null;
  checkpointReportedCount: number;
  avgLatestCheckpoint: number | null;
}

function getLatestCheckpointScore(scores: Record<string, number>): number | null {
  for (let i = CHECKPOINT_KEYS.length - 1; i >= 0; i--) {
    const key = CHECKPOINT_KEYS[i];
    const val = scores[key];
    if (typeof val === 'number' && Number.isFinite(val)) return val;
  }
  return null;
}

/**
 * Computes annual expansion summary stats while strictly keeping Missing Data (null)
 * separate from numeric 0.
 */
export function computeNetworkSummaryStats(rows: NetworkSummaryRow[]): NetworkSummaryStats {
  const totalStudents = rows.length;
  if (totalStudents === 0) {
    return {
      totalStudents: 0,
      preTestReportedCount: 0,
      preTestMissingCount: 0,
      avgPreTest: null,
      avgCurrentStage: null,
      checkpointReportedCount: 0,
      avgLatestCheckpoint: null,
    };
  }

  let preSum = 0;
  let preCount = 0;
  let stageSum = 0;
  let cpSum = 0;
  let cpCount = 0;

  for (const r of rows) {
    stageSum += r.currentStage;
    if (typeof r.preTestScore === 'number' && Number.isFinite(r.preTestScore)) {
      preSum += r.preTestScore;
      preCount += 1;
    }
    const latestCp = getLatestCheckpointScore(r.checkpointScores ?? {});
    if (latestCp !== null) {
      cpSum += latestCp;
      cpCount += 1;
    }
  }

  return {
    totalStudents,
    preTestReportedCount: preCount,
    preTestMissingCount: totalStudents - preCount,
    avgPreTest: preCount > 0 ? Math.round((preSum / preCount) * 10) / 10 : null,
    avgCurrentStage: Math.round((stageSum / totalStudents) * 10) / 10,
    checkpointReportedCount: cpCount,
    avgLatestCheckpoint: cpCount > 0 ? Math.round((cpSum / cpCount) * 10) / 10 : null,
  };
}

function csvCell(val: string | number | null | undefined): string {
  if (val === null || val === undefined) return '';
  const s = String(val);
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replaceAll('"', '""')}"`;
  }
  return s;
}

/**
 * Generates UTF-8 BOM CSV for Excel annual expansion reporting.
 * Missing scores remain blank (never coerced to 0).
 */
export function buildNetworkSummaryCsv(rows: NetworkSummaryRow[]): string {
  const header = [
    'school_code',
    'student_code',
    'grade_level',
    'academic_year',
    'pre_test_score',
    'current_stage',
    ...CHECKPOINT_KEYS.map((k) => `cp_${k}`),
    'updated_at',
  ];
  const lines = [header.join(',')];
  for (const row of rows) {
    lines.push(
      [
        csvCell(row.schoolCode),
        csvCell(row.studentCode),
        csvCell(row.gradeLevel),
        csvCell(row.academicYear),
        csvCell(row.preTestScore),
        csvCell(row.currentStage),
        ...CHECKPOINT_KEYS.map((k) => csvCell(row.checkpointScores?.[k] ?? null)),
        csvCell(row.updatedAt),
      ].join(','),
    );
  }
  return `\uFEFF${lines.join('\r\n')}`;
}
