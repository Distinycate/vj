import type { ChoiceKey, ClozeColor, ClozeFighterId, GroupId } from '../../data/clozeDetective/clozeDetectiveData.ts';
import type { ClozeMissionId } from '../../data/clozeDetective/missions.ts';

export type DetectiveTab = 'warmup' | 'presentation' | 'practice' | 'production' | 'wrapup';
export type PracticeRound = 1 | 2 | 3;
export type BossSubStage = 'ticket' | 'attack' | 'revealed';
export type WarmupSub = 'intro' | 'mystery' | 'crash';

export interface ProductionToken {
  word: string;
  color?: ClozeColor;
}

export interface ProductionCardPayload {
  groupId: GroupId;
  green: string; // Adj (for DPA summary compatibility)
  blue: string; // N
  red: string; // V
  orange: string; // Adv
  hiddenSlot: ClozeColor;
  /** Exact student-chosen word order (free placement without pre-hinted slots). */
  tokens?: ProductionToken[];
  hiddenIndex?: number;
  fighterId?: ClozeFighterId;
  submittedAt: number;
}

export interface GroupAnswerPayload {
  groupId: GroupId;
  itemKey: string;
  choice?: ChoiceKey;
  color?: ClozeColor;
  word?: string;
  fighterId?: ClozeFighterId;
  at: number;
}

export interface GroupFighterPayload {
  groupId: GroupId;
  fighterId: ClozeFighterId;
}

export type ClassGoalPct = 75 | 80 | 90;

export interface PeerVoteChecks {
  colorOrder: boolean;
  matchesScene: boolean;
  clearExplanation: boolean;
}

export interface PeerVotePayload {
  targetGroupId: GroupId;
  fromGroupId: GroupId;
  checks: PeerVoteChecks;
  starred: boolean;
  submittedAt: number;
}

export interface PeerVoteSummary {
  starCount: number;
  voterCount: number;
  maxVoters: number;
  colorOrderCount: number;
  matchesSceneCount: number;
  clearExplanationCount: number;
}

/** Compact teacher-to-mobile sync state (minimal bytes for 5 phones on 1 hotspot). */
export interface DetectiveSyncState {
  missionId?: ClozeMissionId;
  rehearsalBossId?: string;
  tab: DetectiveTab;
  warmupSub: WarmupSub;
  warmupLocked: boolean;
  warmupRevealed: boolean;
  practiceRound: PracticeRound;
  activeItemKey: string;
  itemOpen: boolean;
  itemRevealed: boolean;
  bossStage: BossSubStage;
  bossHp: number; // 100 -> 0
  countdownSec: number;
  countdownRunning: boolean;
  classGoalPct?: ClassGoalPct | null;
  focusedGroupId?: GroupId | null;
  correctChoice?: ChoiceKey;
  correctColor?: ClozeColor;
  correctWord?: string;
}

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateShortRoomCode(): string {
  let out = '';
  for (let i = 0; i < 4; i++) {
    out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return out;
}

export function normalizeShortRoomCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
}

export function buildDetectiveChannel(roomCode: string): string {
  return `vj-cloze-det-${normalizeShortRoomCode(roomCode)}`;
}

/** Strip answers before broadcasting to phones while unrevealed. */
export function buildPublicSyncState(state: DetectiveSyncState): DetectiveSyncState {
  if (state.itemRevealed || state.warmupRevealed || state.bossStage === 'revealed') {
    return { ...state };
  }
  const { correctChoice: _c, correctColor: _k, correctWord: _w, ...safe } = state;
  return safe;
}

/** Returns true if >= 4 of 5 groups (80%) answered correctly. */
export function isCriticalHit(correctGroupsCount: number, totalExpected = 5): boolean {
  return correctGroupsCount >= Math.ceil(totalExpected * 0.8);
}

export function computePercent(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function buildDpaSummaryCsv(rows: {
  stage: string;
  item: string;
  groupId: number;
  choice: string;
  color: string;
  isChoiceCorrect: boolean;
  isColorCorrect: boolean;
}[]): string {
  const header = 'stage,item,group,choice,color,choice_correct,color_correct';
  const body = rows.map(
    (r) =>
      `${r.stage},${r.item},G${r.groupId},${r.choice},${r.color},${r.isChoiceCorrect ? 1 : 0},${r.isColorCorrect ? 1 : 0}`
  );
  return [header, ...body].join('\n');
}

export function summarizePeerVotes(
  votesForTarget: Partial<Record<GroupId, PeerVotePayload>> | undefined,
  maxVoters = 4
): PeerVoteSummary {
  const list = votesForTarget ? Object.values(votesForTarget).filter((v): v is PeerVotePayload => Boolean(v)) : [];
  return {
    starCount: list.filter((v) => v.starred).length,
    voterCount: list.length,
    maxVoters,
    colorOrderCount: list.filter((v) => v.checks.colorOrder).length,
    matchesSceneCount: list.filter((v) => v.checks.matchesScene).length,
    clearExplanationCount: list.filter((v) => v.checks.clearExplanation).length,
  };
}
