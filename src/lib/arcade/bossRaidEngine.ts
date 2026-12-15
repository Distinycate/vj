import {
  BATTLE_CONSTANTS,
  type BattleQuestion,
  type FighterId,
  type PublicBattleQuestion,
} from '../battle/battleTypes.ts';
import { normalizeRoomCode } from '../battle/battleEngine.ts';
import type {
  BossRaidHudSnapshot,
  BossRaidPlayer,
  BossRaidState,
} from './arcadeTypes.ts';

export const BOSS_RAID_CONSTANTS = {
  DURATION_MS: 180_000, // 3 minutes
  MIN_BOSS_HP: 4_500,
  HP_PER_PLAYER: 1_500,
  SHIELD_INTERVAL_MS: 25_000,
  SHIELD_WINDOW_MS: 12_000,
  SHIELD_VULNERABLE_MS: 8_000,
  VULNERABLE_MULTIPLIER: 2,
  TEAM_ULT_DAMAGE_RATIO: 0.12, // Team Ultimate blasts 12% of Boss Max HP!
  MAX_PLAYERS: 40,
} as const;

export function getBossRaidMaxHp(playerCount: number): number {
  return Math.max(
    BOSS_RAID_CONSTANTS.MIN_BOSS_HP,
    Math.max(1, playerCount) * BOSS_RAID_CONSTANTS.HP_PER_PLAYER,
  );
}

export function getBossShieldMaxHp(playerCount: number): number {
  return Math.max(400, Math.round(Math.max(1, playerCount) * 250));
}

export function getTeamUltTarget(playerCount: number): number {
  return Math.max(12, Math.round(Math.max(1, playerCount) * 6));
}

export function createInitialBossRaidState(params: {
  roomCode: string;
  questions: BattleQuestion[];
  bossName?: string;
}): BossRaidState {
  const maxHp = getBossRaidMaxHp(1);
  return {
    roomCode: normalizeRoomCode(params.roomCode),
    status: 'lobby',
    bossName: params.bossName || 'DARK VOCAB DRAGON',
    bossHp: maxHp,
    bossMaxHp: maxHp,
    bossPhase: 1,
    shieldHp: 0,
    shieldMaxHp: 0,
    shieldExpiresAtMs: 0,
    nextShieldAtMs: 0,
    vulnerableUntilMs: 0,
    teamUltHits: 0,
    teamUltTarget: getTeamUltTarget(1),
    ultimatesTriggered: 0,
    startedAtMs: null,
    endsAtMs: null,
    finishedAtMs: null,
    questions: params.questions,
    players: {},
  };
}

export function joinBossRaidPlayer(
  state: BossRaidState,
  input: { playerId: string; name: string; fighterId: FighterId },
): { state: BossRaidState; ok: boolean; error?: string } {
  const cleanName = input.name.trim().slice(0, 20) || 'Hero';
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

  if (Object.keys(state.players).length >= BOSS_RAID_CONSTANTS.MAX_PLAYERS) {
    return { state, ok: false, error: 'ROOM_FULL' };
  }

  const nextPlayers: Record<string, BossRaidPlayer> = {
    ...state.players,
    [input.playerId]: {
      playerId: input.playerId,
      name: cleanName,
      fighterId: input.fighterId,
      totalAnswered: 0,
      correctCount: 0,
      totalDamage: 0,
      shieldHits: 0,
      currentQuestionIndex: 0,
      questionStartedAtMs: 0,
      stunUntilMs: 0,
    },
  };
  const count = Object.keys(nextPlayers).length;
  const maxHp = getBossRaidMaxHp(count);

  return {
    ok: true,
    state: {
      ...state,
      bossHp: maxHp,
      bossMaxHp: maxHp,
      teamUltTarget: getTeamUltTarget(count),
      players: nextPlayers,
    },
  };
}

export function leaveBossRaidPlayer(state: BossRaidState, playerId: string): BossRaidState {
  if (!state.players[playerId]) return state;
  const nextPlayers = { ...state.players };
  delete nextPlayers[playerId];
  const count = Object.keys(nextPlayers).length;
  const maxHp = getBossRaidMaxHp(count);
  return {
    ...state,
    bossHp: state.status === 'lobby' ? maxHp : state.bossHp,
    bossMaxHp: state.status === 'lobby' ? maxHp : state.bossMaxHp,
    teamUltTarget: state.status === 'lobby' ? getTeamUltTarget(count) : state.teamUltTarget,
    players: nextPlayers,
  };
}

export function startBossRaid(
  state: BossRaidState,
  nowMs: number,
): { state: BossRaidState; ok: boolean; error?: string } {
  if (state.questions.length === 0) return { state, ok: false, error: 'NO_QUESTIONS' };
  const playerList = Object.values(state.players);
  if (playerList.length === 0) return { state, ok: false, error: 'NEED_PLAYERS' };

  const count = playerList.length;
  const maxHp = getBossRaidMaxHp(count);
  const resetPlayers: Record<string, BossRaidPlayer> = {};
  playerList.forEach((p, idx) => {
    resetPlayers[p.playerId] = {
      ...p,
      totalAnswered: 0,
      correctCount: 0,
      totalDamage: 0,
      shieldHits: 0,
      currentQuestionIndex: idx * 5, // stagger questions across class
      questionStartedAtMs: nowMs,
      stunUntilMs: 0,
    };
  });

  return {
    ok: true,
    state: {
      ...state,
      status: 'playing',
      bossHp: maxHp,
      bossMaxHp: maxHp,
      bossPhase: 1,
      shieldHp: 0,
      shieldMaxHp: 0,
      shieldExpiresAtMs: 0,
      nextShieldAtMs: nowMs + BOSS_RAID_CONSTANTS.SHIELD_INTERVAL_MS,
      vulnerableUntilMs: 0,
      teamUltHits: 0,
      teamUltTarget: getTeamUltTarget(count),
      ultimatesTriggered: 0,
      startedAtMs: nowMs,
      endsAtMs: nowMs + BOSS_RAID_CONSTANTS.DURATION_MS,
      finishedAtMs: null,
      players: resetPlayers,
    },
  };
}

export function getBossRaidQuestionForPlayer(
  state: BossRaidState,
  playerId: string,
): PublicBattleQuestion | null {
  if (state.status !== 'playing' || state.questions.length === 0) return null;
  const p = state.players[playerId];
  if (!p) return null;
  const q = state.questions[p.currentQuestionIndex % state.questions.length];
  if (!q) return null;
  return {
    id: q.id,
    questionIndex: p.currentQuestionIndex,
    prompt: q.prompt,
    promptLabel: q.promptLabel,
    stageNumber: q.stageNumber,
    choices: q.choices,
    isUltimateCharge: state.teamUltHits + 1 >= state.teamUltTarget,
  };
}

export function tickBossRaid(state: BossRaidState, nowMs: number): BossRaidState {
  if (state.status !== 'playing') return state;

  // Check 3-minute timer defeat
  if (state.endsAtMs && nowMs >= state.endsAtMs) {
    return {
      ...state,
      status: 'defeat',
      finishedAtMs: nowMs,
    };
  }

  // Expire active Boss Shield if players failed to break it in time (boss heals 5%!)
  if (state.shieldHp > 0 && nowMs >= state.shieldExpiresAtMs) {
    const heal = Math.round(state.bossMaxHp * 0.05);
    return {
      ...state,
      bossHp: Math.min(state.bossMaxHp, state.bossHp + heal),
      shieldHp: 0,
      shieldMaxHp: 0,
      shieldExpiresAtMs: 0,
      nextShieldAtMs: nowMs + BOSS_RAID_CONSTANTS.SHIELD_INTERVAL_MS,
    };
  }

  // Spawn new Boss Shield periodically (when not currently shielded or vulnerable)
  if (
    state.shieldHp === 0 &&
    nowMs >= state.nextShieldAtMs &&
    nowMs >= state.vulnerableUntilMs
  ) {
    const shieldMax = getBossShieldMaxHp(Object.keys(state.players).length);
    return {
      ...state,
      shieldHp: shieldMax,
      shieldMaxHp: shieldMax,
      shieldExpiresAtMs: nowMs + BOSS_RAID_CONSTANTS.SHIELD_WINDOW_MS,
    };
  }

  return state;
}

export function applyBossRaidAnswer(
  state: BossRaidState,
  input: {
    playerId: string;
    questionIndex: number;
    choiceIndex: number;
    nowMs: number;
  },
): {
  state: BossRaidState;
  accepted: boolean;
  isCorrect?: boolean;
  damage: number;
  isShieldBreak: boolean;
  isTeamUltimate: boolean;
  stunRemainingMs: number;
} {
  if (state.status !== 'playing' || state.questions.length === 0) {
    return { state, accepted: false, damage: 0, isShieldBreak: false, isTeamUltimate: false, stunRemainingMs: 0 };
  }
  const player = state.players[input.playerId];
  if (!player) {
    return { state, accepted: false, damage: 0, isShieldBreak: false, isTeamUltimate: false, stunRemainingMs: 0 };
  }
  if (input.questionIndex !== player.currentQuestionIndex || input.nowMs < player.stunUntilMs) {
    return { state, accepted: false, damage: 0, isShieldBreak: false, isTeamUltimate: false, stunRemainingMs: 0 };
  }
  if (!Number.isInteger(input.choiceIndex) || input.choiceIndex < 0 || input.choiceIndex > 3) {
    return { state, accepted: false, damage: 0, isShieldBreak: false, isTeamUltimate: false, stunRemainingMs: 0 };
  }

  const q = state.questions[player.currentQuestionIndex % state.questions.length];
  const isCorrect = input.choiceIndex === q.correctIndex;
  const nextQIdx = player.currentQuestionIndex + 1;

  if (!isCorrect) {
    const stunUntil = input.nowMs + BATTLE_CONSTANTS.STUN_MS;
    return {
      accepted: true,
      isCorrect: false,
      damage: 0,
      isShieldBreak: false,
      isTeamUltimate: false,
      stunRemainingMs: BATTLE_CONSTANTS.STUN_MS,
      state: {
        ...state,
        players: {
          ...state.players,
          [player.playerId]: {
            ...player,
            totalAnswered: player.totalAnswered + 1,
            currentQuestionIndex: nextQIdx,
            questionStartedAtMs: stunUntil,
            stunUntilMs: stunUntil,
          },
        },
      },
    };
  }

  const elapsed = Math.max(0, input.nowMs - player.questionStartedAtMs);
  const speedBonus =
    elapsed <= BATTLE_CONSTANTS.SPEED_BONUS_FAST_MS
      ? BATTLE_CONSTANTS.SPEED_BONUS_FAST
      : elapsed <= BATTLE_CONSTANTS.SPEED_BONUS_MID_MS
      ? BATTLE_CONSTANTS.SPEED_BONUS_MID
      : 0;
  const isVulnerable = input.nowMs < state.vulnerableUntilMs;
  let baseDmg =
    (BATTLE_CONSTANTS.BASE_DAMAGE + speedBonus) *
    (isVulnerable ? BOSS_RAID_CONSTANTS.VULNERABLE_MULTIPLIER : 1);

  let nextShieldHp = state.shieldHp;
  let nextShieldMaxHp = state.shieldMaxHp;
  let nextShieldExpiresAtMs = state.shieldExpiresAtMs;
  let nextShieldAtMs = state.nextShieldAtMs;
  let nextVulnerableUntilMs = state.vulnerableUntilMs;
  let isShieldBreak = false;
  let hpDamage = baseDmg;

  if (state.shieldHp > 0) {
    nextShieldHp = Math.max(0, state.shieldHp - baseDmg);
    hpDamage = Math.round(baseDmg * 0.35); // Reduced HP damage while shielded
    if (nextShieldHp === 0) {
      isShieldBreak = true;
      nextShieldMaxHp = 0;
      nextShieldExpiresAtMs = 0;
      nextVulnerableUntilMs = input.nowMs + BOSS_RAID_CONSTANTS.SHIELD_VULNERABLE_MS;
      nextShieldAtMs = nextVulnerableUntilMs + BOSS_RAID_CONSTANTS.SHIELD_INTERVAL_MS;
      hpDamage += Math.round(state.bossMaxHp * 0.04); // Shield Break bonus burst!
    }
  }

  let nextUltHits = state.teamUltHits + 1;
  let nextUltimatesTriggered = state.ultimatesTriggered;
  let isTeamUltimate = false;
  if (nextUltHits >= state.teamUltTarget) {
    isTeamUltimate = true;
    nextUltHits = 0;
    nextUltimatesTriggered += 1;
    const ultBonus = Math.round(state.bossMaxHp * BOSS_RAID_CONSTANTS.TEAM_ULT_DAMAGE_RATIO);
    hpDamage += ultBonus;
    baseDmg += ultBonus;
  }

  const nextBossHp = Math.max(0, state.bossHp - hpDamage);
  const isVictory = nextBossHp === 0;
  const nextBossPhase: 1 | 2 = nextBossHp <= state.bossMaxHp * 0.5 ? 2 : 1;

  return {
    accepted: true,
    isCorrect: true,
    damage: hpDamage,
    isShieldBreak,
    isTeamUltimate,
    stunRemainingMs: 0,
    state: {
      ...state,
      status: isVictory ? 'victory' : 'playing',
      bossHp: nextBossHp,
      bossPhase: nextBossPhase,
      shieldHp: nextShieldHp,
      shieldMaxHp: nextShieldMaxHp,
      shieldExpiresAtMs: nextShieldExpiresAtMs,
      nextShieldAtMs,
      vulnerableUntilMs: nextVulnerableUntilMs,
      teamUltHits: nextUltHits,
      ultimatesTriggered: nextUltimatesTriggered,
      finishedAtMs: isVictory ? input.nowMs : null,
      players: {
        ...state.players,
        [player.playerId]: {
          ...player,
          totalAnswered: player.totalAnswered + 1,
          correctCount: player.correctCount + 1,
          totalDamage: player.totalDamage + hpDamage,
          shieldHits: player.shieldHits + (state.shieldHp > 0 ? 1 : 0),
          currentQuestionIndex: nextQIdx,
          questionStartedAtMs: input.nowMs,
          stunUntilMs: 0,
        },
      },
    },
  };
}

export function buildBossRaidHudSnapshot(
  state: BossRaidState,
  nowMs: number = Date.now(),
): BossRaidHudSnapshot {
  const ranked = Object.values(state.players)
    .map((p) => ({
      playerId: p.playerId,
      name: p.name,
      fighterId: p.fighterId,
      totalDamage: p.totalDamage,
      correctCount: p.correctCount,
      totalAnswered: p.totalAnswered,
      accuracyPercent:
        p.totalAnswered > 0 ? Math.round((p.correctCount / p.totalAnswered) * 100) : 0,
    }))
    .sort((a, b) => b.totalDamage - a.totalDamage || b.correctCount - a.correctCount);

  return {
    roomCode: state.roomCode,
    status: state.status,
    bossName: state.bossName,
    bossHp: state.bossHp,
    bossMaxHp: state.bossMaxHp,
    bossPhase: state.bossPhase,
    shieldHp: state.shieldHp,
    shieldMaxHp: state.shieldMaxHp,
    shieldRemainingMs: state.shieldHp > 0 ? Math.max(0, state.shieldExpiresAtMs - nowMs) : 0,
    vulnerableRemainingMs: Math.max(0, state.vulnerableUntilMs - nowMs),
    teamUltHits: state.teamUltHits,
    teamUltTarget: state.teamUltTarget,
    ultimatesTriggered: state.ultimatesTriggered,
    timeRemainingMs: state.endsAtMs ? Math.max(0, state.endsAtMs - nowMs) : BOSS_RAID_CONSTANTS.DURATION_MS,
    playerCount: ranked.length,
    topPlayers: ranked.slice(0, 5),
    allPlayersSummary: state.status === 'victory' || state.status === 'defeat' ? ranked : undefined,
  };
}
