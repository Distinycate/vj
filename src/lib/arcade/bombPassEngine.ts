import type {
  BattleQuestion,
  FighterId,
  PublicBattleQuestion,
} from '../battle/battleTypes.ts';
import { normalizeRoomCode } from '../battle/battleEngine.ts';
import type {
  BombPassPlayer,
  BombPassSnapshot,
  BombPassState,
} from './arcadeTypes.ts';

export const BOMB_PASS_CONSTANTS = {
  INITIAL_FUSE_MS: 10_000,
  MIN_FUSE_MS: 5_500,
  FUSE_STEP_MS: 750,
  WRONG_PENALTY_MS: 1_500,
  MAX_PLAYERS: 40,
} as const;

export function getFuseDurationForRound(roundNumber: number): number {
  const drop = Math.max(0, roundNumber - 1) * BOMB_PASS_CONSTANTS.FUSE_STEP_MS;
  return Math.max(
    BOMB_PASS_CONSTANTS.MIN_FUSE_MS,
    BOMB_PASS_CONSTANTS.INITIAL_FUSE_MS - drop,
  );
}

export function createInitialBombPassState(params: {
  roomCode: string;
  questions: BattleQuestion[];
}): BombPassState {
  return {
    roomCode: normalizeRoomCode(params.roomCode),
    status: 'lobby',
    roundNumber: 0,
    holderPlayerId: null,
    bombDurationMs: BOMB_PASS_CONSTANTS.INITIAL_FUSE_MS,
    bombExpiresAtMs: 0,
    currentQuestionIndex: 0,
    winnerPlayerId: null,
    lastEventText: 'รอผู้เล่นเข้าห้อง...',
    questions: params.questions,
    players: {},
  };
}

export function joinBombPassPlayer(
  state: BombPassState,
  input: { playerId: string; name: string; fighterId: FighterId },
): { state: BombPassState; ok: boolean; error?: string } {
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
  if (Object.keys(state.players).length >= BOMB_PASS_CONSTANTS.MAX_PLAYERS) {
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
          alive: true,
          eliminatedOrder: null,
          passesMade: 0,
          totalAnswered: 0,
          correctCount: 0,
        },
      },
    },
  };
}

export function leaveBombPassPlayer(state: BombPassState, playerId: string): BombPassState {
  if (!state.players[playerId]) return state;
  const nextPlayers = { ...state.players };
  delete nextPlayers[playerId];
  return { ...state, players: nextPlayers };
}

function getAlivePlayers(state: BombPassState): BombPassPlayer[] {
  return Object.values(state.players).filter((p) => p.alive);
}

function pickRandomOtherAlive(
  alive: BombPassPlayer[],
  excludeId: string | null,
  rng: () => number,
): BombPassPlayer | null {
  const candidates = excludeId ? alive.filter((p) => p.playerId !== excludeId) : alive;
  const pool = candidates.length > 0 ? candidates : alive;
  if (pool.length === 0) return null;
  const idx = Math.floor(rng() * pool.length);
  return pool[idx % pool.length];
}

export function startBombPass(
  state: BombPassState,
  nowMs: number,
  rng: () => number = Math.random,
): { state: BombPassState; ok: boolean; error?: string } {
  if (state.questions.length === 0) return { state, ok: false, error: 'NO_QUESTIONS' };
  const all = Object.values(state.players);
  if (all.length < 2) return { state, ok: false, error: 'NEED_TWO_PLAYERS' };

  const resetPlayers: Record<string, BombPassPlayer> = {};
  for (const p of all) {
    resetPlayers[p.playerId] = {
      ...p,
      alive: true,
      eliminatedOrder: null,
      passesMade: 0,
      totalAnswered: 0,
      correctCount: 0,
    };
  }

  const firstHolder = pickRandomOtherAlive(Object.values(resetPlayers), null, rng)!;
  const fuse = getFuseDurationForRound(1);

  return {
    ok: true,
    state: {
      ...state,
      status: 'playing',
      roundNumber: 1,
      holderPlayerId: firstHolder.playerId,
      bombDurationMs: fuse,
      bombExpiresAtMs: nowMs + fuse,
      currentQuestionIndex: 0,
      winnerPlayerId: null,
      lastEventText: `💣 ระเบิดลูกแรกตกอยู่ที่ ${firstHolder.name}!`,
      players: resetPlayers,
    },
  };
}

export function applyBombPassAnswer(
  state: BombPassState,
  input: {
    playerId: string;
    questionIndex: number;
    choiceIndex: number;
    nowMs: number;
  },
  rng: () => number = Math.random,
): { state: BombPassState; accepted: boolean; isCorrect?: boolean } {
  if (state.status !== 'playing' || state.questions.length === 0) {
    return { state, accepted: false };
  }
  if (input.playerId !== state.holderPlayerId) {
    return { state, accepted: false };
  }
  if (input.questionIndex !== state.currentQuestionIndex) {
    return { state, accepted: false };
  }
  if (input.nowMs >= state.bombExpiresAtMs) {
    return { state, accepted: false };
  }
  const holder = state.players[input.playerId];
  if (!holder || !holder.alive) return { state, accepted: false };

  const q = state.questions[state.currentQuestionIndex % state.questions.length];
  const isCorrect = input.choiceIndex === q.correctIndex;
  const nextQIdx = state.currentQuestionIndex + 1;

  if (!isCorrect) {
    // Wrong answer shaves 1.5s off the fuse and loads a new question for the holder!
    const nextExpires = Math.max(
      input.nowMs + 500,
      state.bombExpiresAtMs - BOMB_PASS_CONSTANTS.WRONG_PENALTY_MS,
    );
    return {
      accepted: true,
      isCorrect: false,
      state: {
        ...state,
        bombExpiresAtMs: nextExpires,
        currentQuestionIndex: nextQIdx,
        lastEventText: `❌ ${holder.name} ตอบผิด! เวลาหายไป 1.5 วินาที!`,
        players: {
          ...state.players,
          [holder.playerId]: {
            ...holder,
            totalAnswered: holder.totalAnswered + 1,
          },
        },
      },
    };
  }

  // Correct answer -> Pass bomb to another random alive player with a fresh fuse!
  const alive = getAlivePlayers(state);
  const nextHolder = pickRandomOtherAlive(alive, holder.playerId, rng)!;
  const fuse = getFuseDurationForRound(state.roundNumber);

  return {
    accepted: true,
    isCorrect: true,
    state: {
      ...state,
      holderPlayerId: nextHolder.playerId,
      bombDurationMs: fuse,
      bombExpiresAtMs: input.nowMs + fuse,
      currentQuestionIndex: nextQIdx,
      lastEventText: `🔥 ${holder.name} โยนระเบิดใส่ ${nextHolder.name}!`,
      players: {
        ...state.players,
        [holder.playerId]: {
          ...holder,
          passesMade: holder.passesMade + 1,
          totalAnswered: holder.totalAnswered + 1,
          correctCount: holder.correctCount + 1,
        },
      },
    },
  };
}

export function forcePassBomb(
  state: BombPassState,
  nowMs: number,
  rng: () => number = Math.random,
): BombPassState {
  if (state.status !== 'playing') return state;
  const alive = getAlivePlayers(state);
  const nextHolder = pickRandomOtherAlive(alive, state.holderPlayerId, rng);
  if (!nextHolder) return state;
  const fuse = getFuseDurationForRound(state.roundNumber);
  return {
    ...state,
    holderPlayerId: nextHolder.playerId,
    bombDurationMs: fuse,
    bombExpiresAtMs: nowMs + fuse,
    currentQuestionIndex: state.currentQuestionIndex + 1,
    lastEventText: `⚡ คุณครูโยนระเบิดไปที่ ${nextHolder.name}!`,
  };
}

export function tickBombPass(
  state: BombPassState,
  nowMs: number,
  rng: () => number = Math.random,
): { state: BombPassState; exploded: boolean; explodedName?: string } {
  if (state.status !== 'playing' || !state.holderPlayerId) {
    return { state, exploded: false };
  }
  if (nowMs < state.bombExpiresAtMs) {
    return { state, exploded: false };
  }

  const victim = state.players[state.holderPlayerId];
  const eliminatedCount = Object.values(state.players).filter((p) => !p.alive).length;
  const nextPlayers: Record<string, BombPassPlayer> = {
    ...state.players,
    ...(victim
      ? {
          [victim.playerId]: {
            ...victim,
            alive: false,
            eliminatedOrder: eliminatedCount + 1,
          },
        }
      : {}),
  };

  const remainingAlive = Object.values(nextPlayers).filter((p) => p.alive);
  if (remainingAlive.length <= 1) {
    const winner = remainingAlive[0] ?? null;
    return {
      exploded: true,
      explodedName: victim?.name,
      state: {
        ...state,
        status: 'finished',
        holderPlayerId: null,
        winnerPlayerId: winner?.playerId ?? null,
        lastEventText: winner
          ? `💥 ${victim?.name || ''} ตูม! 🏆 ${winner.name} เป็นผู้รอดชีวิตคนสุดท้าย!`
          : '💥 จบการแข่งขัน!',
        players: nextPlayers,
      },
    };
  }

  const nextRound = state.roundNumber + 1;
  const nextHolder = pickRandomOtherAlive(remainingAlive, null, rng)!;
  const nextFuse = getFuseDurationForRound(nextRound);

  return {
    exploded: true,
    explodedName: victim?.name,
    state: {
      ...state,
      roundNumber: nextRound,
      holderPlayerId: nextHolder.playerId,
      bombDurationMs: nextFuse,
      bombExpiresAtMs: nowMs + nextFuse,
      currentQuestionIndex: state.currentQuestionIndex + 1,
      lastEventText: `💥 ${victim?.name || ''} ระเบิดตกรอบ! 💣 ลูกต่อไปอยู่ที่ ${nextHolder.name}!`,
      players: nextPlayers,
    },
  };
}

export function getBombPassActiveQuestion(state: BombPassState): PublicBattleQuestion | null {
  if (state.status !== 'playing' || state.questions.length === 0) return null;
  const q = state.questions[state.currentQuestionIndex % state.questions.length];
  if (!q) return null;
  return {
    id: q.id,
    questionIndex: state.currentQuestionIndex,
    prompt: q.prompt,
    promptLabel: q.promptLabel,
    stageNumber: q.stageNumber,
    choices: q.choices,
    isUltimateCharge: false,
  };
}

export function buildBombPassSnapshot(
  state: BombPassState,
  nowMs: number = Date.now(),
): BombPassSnapshot {
  const players = Object.values(state.players)
    .map((p) => ({
      ...p,
      accuracyPercent:
        p.totalAnswered > 0 ? Math.round((p.correctCount / p.totalAnswered) * 100) : 0,
    }))
    .sort((a, b) => {
      if (a.alive !== b.alive) return a.alive ? -1 : 1;
      return (b.eliminatedOrder ?? 999) - (a.eliminatedOrder ?? 999) || b.passesMade - a.passesMade;
    });

  const holder = state.holderPlayerId ? state.players[state.holderPlayerId] : null;
  const winner = state.winnerPlayerId ? state.players[state.winnerPlayerId] : null;

  return {
    roomCode: state.roomCode,
    status: state.status,
    roundNumber: state.roundNumber,
    holderPlayerId: state.holderPlayerId,
    holderName: holder?.name ?? null,
    bombDurationMs: state.bombDurationMs,
    bombRemainingMs:
      state.status === 'playing' ? Math.max(0, state.bombExpiresAtMs - nowMs) : 0,
    aliveCount: players.filter((p) => p.alive).length,
    totalCount: players.length,
    winnerPlayerId: state.winnerPlayerId,
    winnerName: winner?.name ?? null,
    lastEventText: state.lastEventText,
    activeQuestion: getBombPassActiveQuestion(state),
    players,
  };
}
