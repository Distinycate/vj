export type LivePollChoice = 'A' | 'B' | 'C' | 'D';

export const LIVE_POLL_CHOICES: readonly LivePollChoice[] = ['A', 'B', 'C', 'D'];
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export interface LivePollQuestionState {
  questionKey: string;
  label: string;
  prompt?: string;
  options?: { key: LivePollChoice; label: string }[];
  isOpen: boolean;
  revealed: boolean;
  /** Strictly undefined while revealed === false so phones never receive the answer key early! */
  correctChoice?: LivePollChoice;
}

export interface LivePollAnswerPayload {
  voterId: string;
  /** Display name (real name when logged into VJ, or student-entered name for guests). */
  voterName?: string;
  /** Kept for backward compatibility with older clients. */
  nickname?: string;
  isAuthenticated?: boolean;
  choice: LivePollChoice;
  questionKey: string;
  answeredAt: number;
}

export interface LivePollVoterRecord {
  voterId: string;
  voterName: string;
  isAuthenticated: boolean;
  choice: LivePollChoice;
  answeredAt: number;
}

export interface LivePollDistribution {
  totalResponded: number;
  counts: Record<LivePollChoice, number>;
  percents: Record<LivePollChoice, number>;
}

export function generateLivePollRoomCode(): string {
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return out;
}

export function normalizeRoomCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}

export function buildLivePollChannelName(roomCode: string): string {
  return `vj-live-poll-${normalizeRoomCode(roomCode)}`;
}

/**
 * Strips correctChoice before broadcasting an unrevealed question to students.
 */
export function buildPublicQuestionPayload(state: LivePollQuestionState): LivePollQuestionState {
  if (state.revealed) {
    return { ...state };
  }
  const { correctChoice: _hidden, ...publicPart } = state;
  return publicPart;
}

/**
 * Computes A/B/C/D aggregates for the teacher mini-pill & bar chart.
 * Accepts either a choice map or full voter record map.
 */
export function computePollDistribution(
  answersByVoter:
    | Map<string, LivePollChoice | LivePollVoterRecord>
    | Record<string, LivePollChoice | LivePollVoterRecord>
): LivePollDistribution {
  const counts: Record<LivePollChoice, number> = { A: 0, B: 0, C: 0, D: 0 };
  const entries =
    answersByVoter instanceof Map
      ? Array.from(answersByVoter.values())
      : Object.values(answersByVoter);

  for (const item of entries) {
    const choice = typeof item === 'string' ? item : item?.choice;
    if (choice === 'A' || choice === 'B' || choice === 'C' || choice === 'D') {
      counts[choice] += 1;
    }
  }

  const totalResponded = counts.A + counts.B + counts.C + counts.D;
  const percents: Record<LivePollChoice, number> = {
    A: totalResponded > 0 ? Math.round((counts.A / totalResponded) * 100) : 0,
    B: totalResponded > 0 ? Math.round((counts.B / totalResponded) * 100) : 0,
    C: totalResponded > 0 ? Math.round((counts.C / totalResponded) * 100) : 0,
    D: totalResponded > 0 ? Math.round((counts.D / totalResponded) * 100) : 0,
  };

  return { totalResponded, counts, percents };
}

/**
 * Upserts a voter's response keyed by voterId so changing an answer never double-counts.
 */
export function upsertVoterAnswer(
  current: Record<string, LivePollVoterRecord>,
  payload: LivePollAnswerPayload,
  activeQuestionKey: string
): Record<string, LivePollVoterRecord> {
  if (payload.questionKey !== activeQuestionKey) return current;
  if (!payload.voterId || !isValidLivePollChoice(payload.choice)) return current;
  const cleanName = (payload.voterName || payload.nickname || 'ไม่ระบุชื่อ').trim().slice(0, 48) || 'ไม่ระบุชื่อ';
  return {
    ...current,
    [payload.voterId]: {
      voterId: payload.voterId,
      voterName: cleanName,
      isAuthenticated: Boolean(payload.isAuthenticated),
      choice: payload.choice,
      answeredAt: payload.answeredAt || Date.now(),
    },
  };
}

/**
 * Groups student voter records by A/B/C/D for the expandable teacher inspector.
 */
export function groupVotersByChoice(
  records: Record<string, LivePollVoterRecord>
): Record<LivePollChoice, LivePollVoterRecord[]> {
  const grouped: Record<LivePollChoice, LivePollVoterRecord[]> = { A: [], B: [], C: [], D: [] };
  for (const rec of Object.values(records)) {
    if (isValidLivePollChoice(rec.choice)) {
      grouped[rec.choice].push(rec);
    }
  }
  for (const key of LIVE_POLL_CHOICES) {
    grouped[key].sort((a, b) => a.answeredAt - b.answeredAt);
  }
  return grouped;
}

export function isValidLivePollChoice(value: unknown): value is LivePollChoice {
  return value === 'A' || value === 'B' || value === 'C' || value === 'D';
}
