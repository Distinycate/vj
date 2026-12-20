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
  choice: LivePollChoice;
  nickname: string;
  questionKey: string;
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
 * Computes strictly anonymous A/B/C/D aggregates for the teacher TV bar chart.
 * Never returns student names or IDs so wrong answers are never exposed to the class.
 */
export function computePollDistribution(
  answersByVoter: Map<string, LivePollChoice> | Record<string, LivePollChoice>
): LivePollDistribution {
  const counts: Record<LivePollChoice, number> = { A: 0, B: 0, C: 0, D: 0 };
  const entries = answersByVoter instanceof Map ? Array.from(answersByVoter.values()) : Object.values(answersByVoter);

  for (const choice of entries) {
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

export function isValidLivePollChoice(value: unknown): value is LivePollChoice {
  return value === 'A' || value === 'B' || value === 'C' || value === 'D';
}
