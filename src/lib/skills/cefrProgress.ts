import type { CefrBand, LanguageSkill } from '../../data/grammar/types.ts';
import type { SkillCompletionRecord } from '../../data/skills/types.ts';

export const CEFR_BAND_ORDER: CefrBand[] = ['Pre-A1', 'A1', 'A2', 'B1', 'B2'];

const STORAGE_KEY = 'vj_cefr_4skills_progress_v1';

export interface SkillBandSummary {
  skill: LanguageSkill;
  completedCount: number;
  averageScore: number | null;
  highestVerifiedBand: CefrBand | null;
  bandsCompleted: Record<CefrBand, number>;
}

function emptyBandCounts(): Record<CefrBand, number> {
  return { 'Pre-A1': 0, A1: 0, A2: 0, B1: 0, B2: 0 };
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
    // Keep best score per unique itemId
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

export function loadSkillRecords(): SkillCompletionRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SkillCompletionRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveSkillCompletion(record: Omit<SkillCompletionRecord, 'completedAt'>): SkillCompletionRecord[] {
  const existing = loadSkillRecords();
  const prev = existing.find(
    (r) => r.skill === record.skill && r.itemId === record.itemId,
  );
  const bestScore = prev ? Math.max(prev.scorePercent, record.scorePercent) : record.scorePercent;
  const next: SkillCompletionRecord = {
    ...record,
    scorePercent: bestScore,
    completedAt: new Date().toISOString(),
  };
  const filtered = existing.filter(
    (r) => !(r.skill === record.skill && r.itemId === record.itemId),
  );
  const updated = [...filtered, next];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    // Best-effort sync to Supabase for logged-in students (never breaks offline/demo mode)
    if (typeof fetch === 'function') {
      fetch('/api/skills/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skill: record.skill,
          itemId: record.itemId,
          cefrBand: record.cefrBand,
          scorePercent: bestScore,
        }),
      }).catch(() => {});
    }
  }
  return updated;
}

export async function syncSkillRecordsFromServer(): Promise<SkillCompletionRecord[]> {
  const local = loadSkillRecords();
  if (typeof window === 'undefined' || typeof fetch !== 'function') return local;
  try {
    const res = await fetch('/api/skills/progress');
    if (!res.ok) return local;
    const json = await res.json();
    if (!json?.success || !Array.isArray(json.records)) return local;

    const merged = new Map<string, SkillCompletionRecord>();
    for (const r of [...local, ...(json.records as SkillCompletionRecord[])]) {
      const key = `${r.skill}:${r.itemId}`;
      const prev = merged.get(key);
      if (!prev || r.scorePercent > prev.scorePercent) {
        merged.set(key, r);
      }
    }
    const result = Array.from(merged.values());
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    } catch {
      // Ignore quota errors
    }
    return result;
  } catch {
    return local;
  }
}
