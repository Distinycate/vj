import type { CefrBand, LanguageSkill } from '../../data/grammar/types.ts';
import type { SkillCompletionRecord } from '../../data/skills/types.ts';
import { enqueueOfflineSubmission } from '../offline/syncQueue.ts';

export const CEFR_BAND_ORDER: CefrBand[] = ['Pre-A1', 'A1', 'A2', 'B1', 'B2'];

const STORAGE_KEY_PREFIX = 'vj_cefr_4skills_progress_v2:';

function resolveAccountId(explicitAccountId?: string | null): string | null {
  if (explicitAccountId && explicitAccountId.trim()) return explicitAccountId.trim();
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem('vocab_journey_student');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return typeof parsed?.id === 'string' && parsed.id.trim() ? parsed.id.trim() : null;
  } catch {
    return null;
  }
}

function getStorageKey(accountId?: string | null): string | null {
  const resolved = resolveAccountId(accountId);
  return resolved ? `${STORAGE_KEY_PREFIX}${resolved}` : null;
}

export interface SkillBandSummary {
  skill: LanguageSkill;
  completedCount: number;
  averageScore: number | null;
  highestVerifiedBand: CefrBand | null;
  bandsCompleted: Record<CefrBand, number>;
}

function emptyBandCounts(): Record<CefrBand, number> {
  return { 'Pre-A1': 0, A1: 0, A2: 0, B1: 0, B2: 0, C1: 0, C2: 0 };
}

/**
 * Computes genuine 4-skill CEFR readiness strictly from recorded completions.
 * Never fabricates scores or bands when no practice evidence exists.
 */
export function summarizeFourSkillProgress(
  records: SkillCompletionRecord[],
  passThresholdPercent = 70,
): Record<LanguageSkill, SkillBandSummary> {
  const skills: LanguageSkill[] = ['listening', 'speaking', 'reading', 'writing'];
  const result = {} as Record<LanguageSkill, SkillBandSummary>;

  for (const skill of skills) {
    const bestByItem = new Map<string, SkillCompletionRecord>();
    for (const r of records) {
      if (r.skill !== skill) continue;
      const prev = bestByItem.get(r.itemId);
      if (!prev || r.scorePercent > prev.scorePercent) {
        bestByItem.set(r.itemId, r);
      }
    }

    const unique = Array.from(bestByItem.values());
    if (unique.length === 0) {
      result[skill] = {
        skill,
        completedCount: 0,
        averageScore: null,
        highestVerifiedBand: null,
        bandsCompleted: emptyBandCounts(),
      };
      continue;
    }

    const bandsCompleted = emptyBandCounts();
    let totalScore = 0;
    let highestIdx = -1;

    for (const item of unique) {
      totalScore += item.scorePercent;
      if (item.scorePercent >= passThresholdPercent) {
        bandsCompleted[item.cefrBand] += 1;
        const idx = CEFR_BAND_ORDER.indexOf(item.cefrBand);
        if (idx > highestIdx) highestIdx = idx;
      }
    }

    result[skill] = {
      skill,
      completedCount: unique.length,
      averageScore: Math.round(totalScore / unique.length),
      highestVerifiedBand: highestIdx >= 0 ? CEFR_BAND_ORDER[highestIdx] : null,
      bandsCompleted,
    };
  }

  return result;
}

export function loadSkillRecords(accountId?: string | null): SkillCompletionRecord[] {
  if (typeof window === 'undefined') return [];
  const key = getStorageKey(accountId);
  if (!key) return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SkillCompletionRecord[]) : [];
  } catch {
    return [];
  }
}

function writeAccountRecords(records: SkillCompletionRecord[], accountId?: string | null): void {
  if (typeof window === 'undefined') return;
  const key = getStorageKey(accountId);
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}

export function mergeRecordLocally(
  existing: SkillCompletionRecord[],
  record: Omit<SkillCompletionRecord, 'completedAt'>
): SkillCompletionRecord[] {
  const prev = existing.find((r) => r.skill === record.skill && r.itemId === record.itemId);
  const bestScore = prev ? Math.max(prev.scorePercent, record.scorePercent) : record.scorePercent;
  const next: SkillCompletionRecord = {
    ...record,
    scorePercent: bestScore,
    completedAt: new Date().toISOString(),
  };
  const filtered = existing.filter((r) => !(r.skill === record.skill && r.itemId === record.itemId));
  return [...filtered, next];
}

export async function saveSkillCompletionAsync(
  record: Omit<SkillCompletionRecord, 'completedAt'>,
  accountId?: string | null
): Promise<{ ok: boolean; queuedOffline?: boolean; records: SkillCompletionRecord[]; error?: string }> {
  const existing = loadSkillRecords(accountId);
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    const updated = mergeRecordLocally(existing, record);
    return { ok: true, records: updated };
  }

  const payload = {
    skill: record.skill,
    itemId: record.itemId,
    cefrBand: record.cefrBand,
    scorePercent: record.scorePercent,
  };

  try {
    // Send this student's own current attempt score (never another student's cached score)
    const res = await fetch('/api/skills/progress', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      return {
        ok: false,
        records: existing,
        error: errJson.error || 'บันทึกผลฝึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง',
      };
    }

    const updated = mergeRecordLocally(existing, record);
    writeAccountRecords(updated, accountId);
    return { ok: true, records: updated };
  } catch {
    enqueueOfflineSubmission(
      {
        kind: 'skill_progress',
        dedupeKey: `${record.skill}:${record.itemId}`,
        endpoint: '/api/skills/progress',
        payload,
      },
      accountId
    );
    return {
      ok: false,
      queuedOffline: true,
      records: existing,
      error: 'ขณะนี้ออฟไลน์ — เก็บคะแนนไว้ในคิวแล้ว ระบบจะซิงก์อัตโนมัติเมื่ออินเทอร์เน็ตกลับมา',
    };
  }
}

export function saveSkillCompletion(
  record: Omit<SkillCompletionRecord, 'completedAt'>,
  accountId?: string | null
): SkillCompletionRecord[] {
  const existing = loadSkillRecords(accountId);
  const updated = mergeRecordLocally(existing, record);
  writeAccountRecords(updated, accountId);
  if (typeof window !== 'undefined' && typeof fetch === 'function') {
    fetch('/api/skills/progress', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        skill: record.skill,
        itemId: record.itemId,
        cefrBand: record.cefrBand,
        scorePercent: record.scorePercent,
      }),
    }).catch(() => {});
  }
  return updated;
}

export async function syncSkillRecordsFromServer(accountId?: string | null): Promise<SkillCompletionRecord[]> {
  const local = loadSkillRecords(accountId);
  if (typeof window === 'undefined' || typeof fetch !== 'function') return local;
  try {
    const res = await fetch('/api/skills/progress', { credentials: 'include' });
    if (!res.ok) return local;
    const json = await res.json();
    if (!json?.success || !Array.isArray(json.records)) return local;

    // Server records are authoritative for the authenticated account
    const serverRecords = json.records as SkillCompletionRecord[];
    const ownerId = (typeof json.studentId === 'string' && json.studentId) || accountId || null;
    writeAccountRecords(serverRecords, ownerId);
    return serverRecords;
  } catch {
    return local;
  }
}
