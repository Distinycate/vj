import type {
  BattleQuestion,
  FighterId,
  PublicBattleQuestion,
} from '../battle/battleTypes.ts';
import { normalizeRoomCode } from '../battle/battleEngine.ts';
import type {
  SurvivalHeartPreset,
  SurvivalPlayer,
  SurvivalSnapshot,
  SurvivalState,
} from './arcadeTypes.ts';

export const SURVIVAL_CONSTANTS = {
  STARTING_HEARTS: 3 as SurvivalHeartPreset,
  BASE_ROUND_MS: 10_000,
  GRACE_MS: 300,
  MAX_PLAYERS: 40,
} as const;

export const SURVIVAL_HEART_OPTIONS: readonly SurvivalHeartPreset[] = [3, 5, 10] as const;
export const SURVIVAL_TIMER_OPTIONS_MS = [10_000, 15_000, 20_000, 30_000] as const;

/** Shrinking timer tiers based on configurable baseRoundDurationMs: R1-3 = 100%, R4-6 = 70%, R7+ = 50% (min 5s) */
export function getSurvivalRoundDurationMs(
  roundNumber: number,
  baseRoundDurationMs: number = SURVIVAL_CONSTANTS.BASE_ROUND_MS,
): number {
  if (roundNumber <= 3) return baseRoundDurationMs;
  if (roundNumber <= 6) return Math.max(5_000, Math.round((baseRoundDurationMs * 0.7) / 1000) * 1000);
  return Math.max(5_000, Math.round((baseRoundDurationMs * 0.5) / 1000) * 1000);
}

export function createInitialSurvivalState(params: {
  roomCode: string;
  questions: BattleQuestion[];
  startingHearts?: SurvivalHeartPreset;
  baseRoundDurationMs?: number;
}): SurvivalState {
  const startingHearts: SurvivalHeartPreset = params.startingHearts ?? 3;
  const baseRoundDurationMs = Math.max(
    5_000,
    Math.min(60_000, params.baseRoundDurationMs ?? SURVIVAL_CONSTANTS.BASE_ROUND_MS),
  );
  return {
    roomCode: normalizeRoomCode(params.roomCode),
    status: 'lobby',
    startingHearts,
    baseRoundDurationMs,
    roundNumber: 0,
    roundDurationMs: baseRoundDurationMs,
    roundEndsAtMs: 0,
    currentQuestionIndex: 0,
    answersThisRound: {},
    lastRoundCorrectIndex: null,
    lastRoundEliminatedNames: [],
    lastRoundMiracleNames: [],
    lastRoundRevivedAll: false,
    championPlayerIds: [],
    questions: params.questions,
    players: {},
  };
}

export function setSurvivalConfig(
  state: SurvivalState,
  config: { startingHearts?: SurvivalHeartPreset; baseRoundDurationMs?: number },
): SurvivalState {
  if (state.status !== 'lobby') return state;
  const startingHearts = config.startingHearts ?? state.startingHearts;
  const baseRoundDurationMs =
    config.baseRoundDurationMs !== undefined
      ? Math.max(5_000, Math.min(60_000, Math.round(config.baseRoundDurationMs)))
      : state.baseRoundDurationMs;

  const updatedPlayers: Record<string, SurvivalPlayer> = {};
  for (const [id, p] of Object.entries(state.players)) {
    updatedPlayers[id] = {
      ...p,
      hearts: startingHearts,
      maxHearts: startingHearts,
    };
  }

  return {
    ...state,
    startingHearts,
    baseRoundDurationMs,
    roundDurationMs: baseRoundDurationMs,
    players: updatedPlayers,
  };
}

export function joinSurvivalPlayer(
  state: SurvivalState,
  input: { playerId: string; name: string; fighterId: FighterId },
): { state: SurvivalState; ok: boolean; error?: string } {
  const cleanName = input.name.trim().slice(0, 20) || 'Player';
  const existing = state.players[input.playerId];
  if (existing) {
    return {
      ok: true,
      state: {
        ...state,
        players: {
          ...state.players,
          [input.playerId]: {
            ...existing,
            name: cleanName,
            fighterId: state.status === 'lobby' ? input.fighterId : existing.fighterId,
          },
        },
      },
    };
  }
  if (state.status !== 'lobby') {
    return { state, ok: false, error: 'MATCH_IN_PROGRESS' };
  }
  if (Object.keys(state.players).length >= SURVIVAL_CONSTANTS.MAX_PLAYERS) {
    return { state, ok: false, error: 'ROOM_FULL' };
  }

  return {
    ok: true,
    state: {
      ...state,
      players: {
        ...state.players,
        [input.playerId]: {
          playerId: input.playerId,
          name: cleanName,
          fighterId: input.fighterId,
          hearts: state.startingHearts,
          maxHearts: state.startingHearts,
          alive: true,
          eliminatedAtRound: null,
          streak: 0,
          totalAnswered: 0,
          correctCount: 0,
        },
      },
    },
  };
}

export function leaveSurvivalPlayer(state: SurvivalState, playerId: string): SurvivalState {
  if (!state.players[playerId]) return state;
  const nextPlayers = { ...state.players };
  delete nextPlayers[playerId];
  return { ...state, players: nextPlayers };
}

export function startSurvival(
  state: SurvivalState,
  nowMs: number,
): { state: SurvivalState; ok: boolean; error?: string } {
  if (state.questions.length === 0) return { state, ok: false, error: 'NO_QUESTIONS' };
  const all = Object.values(state.players);
  if (all.length === 0) return { state, ok: false, error: 'NEED_PLAYERS' };

  const resetPlayers: Record<string, SurvivalPlayer> = {};
  for (const p of all) {
    resetPlayers[p.playerId] = {
      ...p,
      hearts: state.startingHearts,
      maxHearts: state.startingHearts,
      alive: true,
      eliminatedAtRound: null,
      streak: 0,
      totalAnswered: 0,
      correctCount: 0,
    };
  }

  const dur = getSurvivalRoundDurationMs(1, state.baseRoundDurationMs);
  return {
    ok: true,
    state: {
      ...state,
      status: 'question',
      roundNumber: 1,
      roundDurationMs: dur,
      roundEndsAtMs: nowMs + dur,
      currentQuestionIndex: 0,
      answersThisRound: {},
      lastRoundCorrectIndex: null,
      lastRoundEliminatedNames: [],
      lastRoundMiracleNames: [],
      lastRoundRevivedAll: false,
      championPlayerIds: [],
      players: resetPlayers,
    },
  };
}

export function submitSurvivalAnswer(
  state: SurvivalState,
  input: { playerId: string; questionIndex: number; choiceIndex: number; nowMs: number },
): { state: SurvivalState; accepted: boolean; allAliveAnswered: boolean } {
  if (state.status !== 'question') return { state, accepted: false, allAliveAnswered: false };
  if (input.questionIndex !== state.currentQuestionIndex) {
    return { state, accepted: false, allAliveAnswered: false };
  }
  if (input.nowMs > state.roundEndsAtMs + SURVIVAL_CONSTANTS.GRACE_MS) {
    return { state, accepted: false, allAliveAnswered: false };
  }
  if (!Number.isInteger(input.choiceIndex) || input.choiceIndex < 0 || input.choiceIndex > 3) {
    return { state, accepted: false, allAliveAnswered: false };
  }
  const p = state.players[input.playerId];
  if (!p || !p.alive) return { state, accepted: false, allAliveAnswered: false };
  if (state.answersThisRound[input.playerId] !== undefined) {
    return { state, accepted: false, allAliveAnswered: false };
  }

  const nextAnswers = { ...state.answersThisRound, [input.playerId]: input.choiceIndex };
  const aliveIds = Object.values(state.players)
    .filter((pl) => pl.alive)
    .map((pl) => pl.playerId);
  const allAliveAnswered = aliveIds.every((id) => nextAnswers[id] !== undefined);

  return {
    accepted: true,
    allAliveAnswered,
    state: {
      ...state,
      answersThisRound: nextAnswers,
    },
  };
}

export function resolveSurvivalRound(
  state: SurvivalState,
  rng: () => number = Math.random,
): SurvivalState {
  if (state.status !== 'question' || state.questions.length === 0) return state;
  const q = state.questions[state.currentQuestionIndex % state.questions.length];
  const aliveBefore = Object.values(state.players).filter((p) => p.alive);

  const tentativePlayers: Record<string, SurvivalPlayer> = { ...state.players };
  const eliminatedNames: string[] = [];
  const miracleNames: string[] = [];

  for (const p of aliveBefore) {
    const choice = state.answersThisRound[p.playerId];
    const isCorrect = choice === q.correctIndex;
    const nextStreak = isCorrect ? p.streak + 1 : 0;
    let nextHearts = isCorrect ? p.hearts : Math.max(0, p.hearts - 1);

    // ⚡ CRITICAL MIRACLE REVIVE: Player on their last heart (1❤) hitting a 3+ correct streak can recover +1❤!
    if (
      isCorrect &&
      p.hearts === 1 &&
      nextStreak >= 3 &&
      (nextStreak >= 4 || rng() < 0.5)
    ) {
      nextHearts = Math.min(p.maxHearts, p.hearts + 1);
      miracleNames.push(p.name);
    }

    const stillAlive = nextHearts > 0;
    if (!stillAlive) eliminatedNames.push(p.name);

    tentativePlayers[p.playerId] = {
      ...p,
      hearts: nextHearts,
      alive: stillAlive,
      streak: nextStreak,
      eliminatedAtRound: stillAlive ? null : state.roundNumber,
      totalAnswered: p.totalAnswered + (choice !== undefined ? 1 : 0),
      correctCount: p.correctCount + (isCorrect ? 1 : 0),
    };
  }

  let aliveAfter = Object.values(tentativePlayers).filter((p) => p.alive);
  let revivedAll = false;

  // Sudden Death Revive: if ALL remaining finalists were eliminated on the exact same round,
  // revive those finalists at 1 heart for a tie-breaker round so there is ALWAYS a clear champion!
  if (aliveAfter.length === 0 && aliveBefore.length > 0) {
    revivedAll = true;
    for (const p of aliveBefore) {
      tentativePlayers[p.playerId] = {
        ...tentativePlayers[p.playerId],
        hearts: 1,
        alive: true,
        eliminatedAtRound: null,
      };
    }
    aliveAfter = Object.values(tentativePlayers).filter((p) => p.alive);
  }

  const totalPlayers = Object.keys(tentativePlayers).length;
  const isFinished =
    (totalPlayers >= 2 && aliveAfter.length === 1) ||
    (totalPlayers === 1 && state.roundNumber >= 10);

  return {
    ...state,
    status: isFinished ? 'finished' : 'reveal',
    lastRoundCorrectIndex: q.correctIndex,
    lastRoundEliminatedNames: revivedAll ? [] : eliminatedNames,
    lastRoundMiracleNames: miracleNames,
    lastRoundRevivedAll: revivedAll,
    championPlayerIds: isFinished ? aliveAfter.map((p) => p.playerId) : [],
    players: tentativePlayers,
  };
}

export function advanceSurvivalRound(state: SurvivalState, nowMs: number): SurvivalState {
  if (state.status !== 'reveal') return state;
  const nextRound = state.roundNumber + 1;
  const dur = getSurvivalRoundDurationMs(nextRound, state.baseRoundDurationMs);
  return {
    ...state,
    status: 'question',
    roundNumber: nextRound,
    roundDurationMs: dur,
    roundEndsAtMs: nowMs + dur,
    currentQuestionIndex: state.currentQuestionIndex + 1,
    answersThisRound: {},
    lastRoundCorrectIndex: null,
    lastRoundEliminatedNames: [],
    lastRoundMiracleNames: [],
    lastRoundRevivedAll: false,
  };
}

export function getSurvivalCurrentQuestion(state: SurvivalState): PublicBattleQuestion | null {
  if (
    (state.status !== 'question' && state.status !== 'reveal') ||
    state.questions.length === 0
  ) {
    return null;
  }
  const q = state.questions[state.currentQuestionIndex % state.questions.length];
  if (!q) return null;
  return {
    id: q.id,
    questionIndex: state.currentQuestionIndex,
    prompt: q.prompt,
    promptLabel: q.promptLabel,
    stageNumber: q.stageNumber,
    choices: q.choices,
    isUltimateCharge: state.roundNumber >= 7,
  };
}

export function buildSurvivalSnapshot(
  state: SurvivalState,
  nowMs: number = Date.now(),
): SurvivalSnapshot {
  const players = Object.values(state.players)
    .map((p) => ({
      ...p,
      accuracyPercent:
        p.totalAnswered > 0 ? Math.round((p.correctCount / p.totalAnswered) * 100) : 0,
    }))
    .sort((a, b) => {
      if (a.alive !== b.alive) return a.alive ? -1 : 1;
      if (b.hearts !== a.hearts) return b.hearts - a.hearts;
      return (b.eliminatedAtRound ?? 999) - (a.eliminatedAtRound ?? 999) || b.correctCount - a.correctCount;
    });

  const q =
    state.questions.length > 0
      ? state.questions[state.currentQuestionIndex % state.questions.length]
      : null;

  return {
    roomCode: state.roomCode,
    status: state.status,
    startingHearts: state.startingHearts,
    baseRoundDurationMs: state.baseRoundDurationMs,
    roundNumber: state.roundNumber,
    roundDurationMs: state.roundDurationMs,
    roundRemainingMs:
      state.status === 'question' ? Math.max(0, state.roundEndsAtMs - nowMs) : 0,
    aliveCount: players.filter((p) => p.alive).length,
    totalCount: players.length,
    answeredCount: Object.keys(state.answersThisRound).length,
    currentQuestion: getSurvivalCurrentQuestion(state),
    lastRoundCorrectIndex: state.lastRoundCorrectIndex,
    lastRoundCorrectText:
      state.lastRoundCorrectIndex !== null && q ? q.choices[state.lastRoundCorrectIndex] : null,
    lastRoundEliminatedNames: state.lastRoundEliminatedNames,
    lastRoundMiracleNames: state.lastRoundMiracleNames,
    lastRoundRevivedAll: state.lastRoundRevivedAll,
    championPlayerIds: state.championPlayerIds,
    players,
  };
}
