import {
  BATTLE_CONSTANTS,
  type BattleQuestion,
  type FighterId,
  type PublicBattleQuestion,
} from '../battle/battleTypes.ts';
import { normalizeRoomCode } from '../battle/battleEngine.ts';
import type {
  BossDisruptionType,
  BossRaidDifficulty,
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
  TEAM_ULT_CRIT_DAMAGE_RATIO: 0.22, // Critical Team Ultimate blasts 22% of Boss Max HP!
  TEAM_ULT_CRIT_CHANCE: 0.4,
  TEAM_ULT_DESPERATION_CRIT_CHANCE: 0.65, // Under 60s or Phase 2 Enraged!
  NORMAL_CRIT_CHANCE: 0.15,
  NORMAL_CRIT_MULTIPLIER: 1.6,
  MAX_PLAYERS: 40,
} as const;

export interface BossDifficultyConfig {
  id: BossRaidDifficulty;
  labelTh: string;
  subTh: string;
  bossName: string;
  bossEmoji: string;
  bossSpriteSrc: string;
  minHp: number;
  hpPerPlayer: number;
  shieldIntervalMs: number;
  skillFirstDelayMs: number;
  skillIntervalMs: number;
  skillDurationMs: number;
  freezeDurationMs: number;
  /** Fraction of the class hit by each Boss Skill (multi-target!) */
  skillTargetRatio: number;
  skillPool: readonly BossDisruptionType[];
}

export const BOSS_DIFFICULTY_CONFIGS: Record<BossRaidDifficulty, BossDifficultyConfig> = {
  easy: {
    id: 'easy',
    labelTh: 'ง่าย (Easy)',
    subTh: 'เลือดน้อย สกิลเบา เหมาะอุ่นเครื่อง',
    bossName: 'EMERALD WYRMLING',
    bossEmoji: '🐲',
    bossSpriteSrc: '/images/battle/boss-easy.png',
    minHp: 3_200,
    hpPerPlayer: 1_100,
    shieldIntervalMs: 32_000,
    skillFirstDelayMs: 12_000,
    skillIntervalMs: 20_000,
    skillDurationMs: 4_000,
    freezeDurationMs: 2_000,
    skillTargetRatio: 0.6,
    skillPool: ['moving-choices', 'blur', 'shrink'],
  },
  normal: {
    id: 'normal',
    labelTh: 'กลาง (Normal)',
    subTh: 'สมดุล สกิลครบ 5 แบบ โดนหลายคน',
    bossName: 'DARK VOCAB DRAGON',
    bossEmoji: '🐉',
    bossSpriteSrc: '/images/battle/boss-normal.png',
    minHp: 4_500,
    hpPerPlayer: 1_500,
    shieldIntervalMs: 25_000,
    skillFirstDelayMs: 9_000,
    skillIntervalMs: 15_000,
    skillDurationMs: 4_800,
    freezeDurationMs: 2_500,
    skillTargetRatio: 0.8,
    skillPool: ['moving-choices', 'half-screen', 'blur', 'shrink', 'freeze-lock'],
  },
  hard: {
    id: 'hard',
    labelTh: 'ยาก (Hard)',
    subTh: 'บอสนรก! เลือดหนา สกิลรัว โดนทั้งห้อง!',
    bossName: 'ABYSSAL OVERLORD',
    bossEmoji: '👹',
    bossSpriteSrc: '/images/battle/boss-hard.png',
    minHp: 6_500,
    hpPerPlayer: 2_200,
    shieldIntervalMs: 20_000,
    skillFirstDelayMs: 7_000,
    skillIntervalMs: 11_000,
    skillDurationMs: 5_500,
    freezeDurationMs: 3_000,
    skillTargetRatio: 1.0,
    skillPool: ['half-screen', 'moving-choices', 'freeze-lock', 'shrink', 'blur'],
  },
};

export const BOSS_DISRUPTION_META: Record<
  BossDisruptionType,
  { nameEn: string; nameTh: string; shortTh: string; icon: string }
> = {
  'half-screen': {
    nameEn: 'DARKNESS SLASH',
    nameTh: 'ผ่าความมืด — เหลือจอครึ่งเดียว!',
    shortTh: 'เหลือจอครึ่งเดียว!',
    icon: '🌑',
  },
  shrink: {
    nameEn: 'MINI CURSE',
    nameTh: 'คำสาปย่อส่วน — จอหดจิ๋ว!',
    shortTh: 'จอเล็กลง!',
    icon: '🔮',
  },
  blur: {
    nameEn: 'SHADOW MIST',
    nameTh: 'พ่นหมอกมืด — จอเบลอ!',
    shortTh: 'จอเบลอ!',
    icon: '🌫️',
  },
  'freeze-lock': {
    nameEn: 'DRAGON ROAR',
    nameTh: 'คำรามสะท้านฟ้า — ติด STUN กดตอบไม่ได้!',
    shortTh: 'ติด STUN กดไม่ได้!',
    icon: '⚡',
  },
  'moving-choices': {
    nameEn: 'CHAOS SHUFFLE',
    nameTh: 'มนต์สลับร่าง — ตัวเลือกวิ่งหนีไปมา!',
    shortTh: 'ตัวเลือกวิ่งไปมา!',
    icon: '🌀',
  },
};

export function getBossDifficultyConfig(difficulty: BossRaidDifficulty): BossDifficultyConfig {
  return BOSS_DIFFICULTY_CONFIGS[difficulty] ?? BOSS_DIFFICULTY_CONFIGS.normal;
}

export function getBossRaidMaxHp(
  playerCount: number,
  difficulty: BossRaidDifficulty = 'normal',
): number {
  const cfg = getBossDifficultyConfig(difficulty);
  return Math.max(cfg.minHp, Math.max(1, playerCount) * cfg.hpPerPlayer);
}

export function getBossShieldMaxHp(
  playerCount: number,
  difficulty: BossRaidDifficulty = 'normal',
): number {
  const mult = difficulty === 'hard' ? 1.25 : difficulty === 'easy' ? 0.75 : 1;
  return Math.max(350, Math.round(Math.max(1, playerCount) * 250 * mult));
}

export function getTeamUltTarget(playerCount: number): number {
  return Math.max(12, Math.round(Math.max(1, playerCount) * 6));
}

export function createInitialBossRaidState(params: {
  roomCode: string;
  questions: BattleQuestion[];
  difficulty?: BossRaidDifficulty;
  bossName?: string;
}): BossRaidState {
  const difficulty: BossRaidDifficulty = params.difficulty ?? 'normal';
  const cfg = getBossDifficultyConfig(difficulty);
  const maxHp = getBossRaidMaxHp(1, difficulty);
  return {
    roomCode: normalizeRoomCode(params.roomCode),
    status: 'lobby',
    difficulty,
    bossName: params.bossName || cfg.bossName,
    bossHp: maxHp,
    bossMaxHp: maxHp,
    bossPhase: 1,
    shieldHp: 0,
    shieldMaxHp: 0,
    shieldExpiresAtMs: 0,
    nextShieldAtMs: 0,
    vulnerableUntilMs: 0,
    activeSkill: null,
    nextSkillAtMs: 0,
    skillCursor: 0,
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

export function setBossRaidDifficulty(
  state: BossRaidState,
  difficulty: BossRaidDifficulty,
): BossRaidState {
  if (state.status !== 'lobby') return state;
  const cfg = getBossDifficultyConfig(difficulty);
  const count = Math.max(1, Object.keys(state.players).length);
  const maxHp = getBossRaidMaxHp(count, difficulty);
  return {
    ...state,
    difficulty,
    bossName: cfg.bossName,
    bossHp: maxHp,
    bossMaxHp: maxHp,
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
  const maxHp = getBossRaidMaxHp(count, state.difficulty);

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
  const maxHp = getBossRaidMaxHp(count, state.difficulty);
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

  const cfg = getBossDifficultyConfig(state.difficulty);
  const count = playerList.length;
  const maxHp = getBossRaidMaxHp(count, state.difficulty);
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
      bossName: cfg.bossName,
      bossHp: maxHp,
      bossMaxHp: maxHp,
      bossPhase: 1,
      shieldHp: 0,
      shieldMaxHp: 0,
      shieldExpiresAtMs: 0,
      nextShieldAtMs: nowMs + cfg.shieldIntervalMs,
      vulnerableUntilMs: 0,
      activeSkill: null,
      nextSkillAtMs: nowMs + cfg.skillFirstDelayMs,
      skillCursor: 0,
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

export function tickBossRaid(
  state: BossRaidState,
  nowMs: number,
  rng: () => number = Math.random,
): BossRaidState {
  if (state.status !== 'playing') return state;

  // Check 3-minute timer defeat
  if (state.endsAtMs && nowMs >= state.endsAtMs) {
    return {
      ...state,
      status: 'defeat',
      activeSkill: null,
      finishedAtMs: nowMs,
    };
  }

  const cfg = getBossDifficultyConfig(state.difficulty);
  let next = state;
  let changed = false;

  // 1. Expire active Boss Disruption Skill
  if (next.activeSkill && nowMs >= next.activeSkill.expiresAtMs) {
    // Phase 2 casts skills 20% faster!
    const cooldown =
      next.bossPhase === 2 ? Math.round(cfg.skillIntervalMs * 0.8) : cfg.skillIntervalMs;
    next = {
      ...next,
      activeSkill: null,
      nextSkillAtMs: nowMs + cooldown,
    };
    changed = true;
  }

  // 2. Expire active Boss Shield if players failed to break it in time (boss heals 5%!)
  if (next.shieldHp > 0 && nowMs >= next.shieldExpiresAtMs) {
    const heal = Math.round(next.bossMaxHp * 0.05);
    next = {
      ...next,
      bossHp: Math.min(next.bossMaxHp, next.bossHp + heal),
      shieldHp: 0,
      shieldMaxHp: 0,
      shieldExpiresAtMs: 0,
      nextShieldAtMs: nowMs + cfg.shieldIntervalMs,
    };
    changed = true;
  }

  // 3. Spawn new Boss Shield periodically (when not currently shielded or vulnerable)
  if (
    next.shieldHp === 0 &&
    nowMs >= next.nextShieldAtMs &&
    nowMs >= next.vulnerableUntilMs
  ) {
    const shieldMax = getBossShieldMaxHp(Object.keys(next.players).length, next.difficulty);
    next = {
      ...next,
      shieldHp: shieldMax,
      shieldMaxHp: shieldMax,
      shieldExpiresAtMs: nowMs + BOSS_RAID_CONSTANTS.SHIELD_WINDOW_MS,
    };
    changed = true;
  }

  // 4. Cast Boss Disruption Skill periodically hitting multiple players (never casts while boss is stunned/vulnerable!)
  if (
    !next.activeSkill &&
    nowMs >= next.nextSkillAtMs &&
    nowMs >= next.vulnerableUntilMs
  ) {
    const skillType = cfg.skillPool[next.skillCursor % cfg.skillPool.length];
    const meta = BOSS_DISRUPTION_META[skillType];
    const durationMs =
      skillType === 'freeze-lock' ? cfg.freezeDurationMs : cfg.skillDurationMs;

    // Pick multi-target subset (60% on Easy, 80% on Normal, 100% on Hard, always >= 1 player)
    const allPlayers = Object.values(next.players);
    const targetCount = Math.max(
      1,
      Math.min(allPlayers.length, Math.ceil(allPlayers.length * cfg.skillTargetRatio)),
    );
    const pool = [...allPlayers];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    const chosen = pool.slice(0, targetCount);

    next = {
      ...next,
      activeSkill: {
        type: skillType,
        nameEn: meta.nameEn,
        nameTh: meta.nameTh,
        targetPlayerIds: chosen.map((p) => p.playerId),
        targetPlayerNames: chosen.map((p) => p.name),
        startedAtMs: nowMs,
        expiresAtMs: nowMs + durationMs,
      },
      skillCursor: next.skillCursor + 1,
    };
    changed = true;
  }

  return changed ? next : state;
}

export function applyBossRaidAnswer(
  state: BossRaidState,
  input: {
    playerId: string;
    questionIndex: number;
    choiceIndex: number;
    nowMs: number;
  },
  rng: () => number = Math.random,
): {
  state: BossRaidState;
  accepted: boolean;
  isCorrect?: boolean;
  damage: number;
  isCritical: boolean;
  isShieldBreak: boolean;
  isTeamUltimate: boolean;
  stunRemainingMs: number;
} {
  if (state.status !== 'playing' || state.questions.length === 0) {
    return { state, accepted: false, damage: 0, isCritical: false, isShieldBreak: false, isTeamUltimate: false, stunRemainingMs: 0 };
  }
  // Authoritative Boss Roar Stun enforcement: reject taps from targeted players during active freeze-lock
  if (
    state.activeSkill &&
    state.activeSkill.type === 'freeze-lock' &&
    input.nowMs < state.activeSkill.expiresAtMs &&
    state.activeSkill.targetPlayerIds.includes(input.playerId)
  ) {
    return {
      state,
      accepted: false,
      damage: 0,
      isCritical: false,
      isShieldBreak: false,
      isTeamUltimate: false,
      stunRemainingMs: Math.max(0, state.activeSkill.expiresAtMs - input.nowMs),
    };
  }
  const player = state.players[input.playerId];
  if (!player) {
    return { state, accepted: false, damage: 0, isCritical: false, isShieldBreak: false, isTeamUltimate: false, stunRemainingMs: 0 };
  }
  if (input.questionIndex !== player.currentQuestionIndex || input.nowMs < player.stunUntilMs) {
    return { state, accepted: false, damage: 0, isCritical: false, isShieldBreak: false, isTeamUltimate: false, stunRemainingMs: 0 };
  }
  if (!Number.isInteger(input.choiceIndex) || input.choiceIndex < 0 || input.choiceIndex > 3) {
    return { state, accepted: false, damage: 0, isCritical: false, isShieldBreak: false, isTeamUltimate: false, stunRemainingMs: 0 };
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
      isCritical: false,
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

  const cfg = getBossDifficultyConfig(state.difficulty);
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

  let isCritical = false;
  let nextUltHits = state.teamUltHits + 1;
  let nextUltimatesTriggered = state.ultimatesTriggered;
  let isTeamUltimate = false;
  if (nextUltHits >= state.teamUltTarget) {
    isTeamUltimate = true;
    nextUltHits = 0;
    nextUltimatesTriggered += 1;
  }

  // Normal hit 15% Critical Hit; Team Ultimate 40% (65% desperation comeback in last 60s or Phase 2!)
  if (!isTeamUltimate && rng() < BOSS_RAID_CONSTANTS.NORMAL_CRIT_CHANCE) {
    isCritical = true;
    baseDmg = Math.round(baseDmg * BOSS_RAID_CONSTANTS.NORMAL_CRIT_MULTIPLIER);
  }

  let nextShieldHp = state.shieldHp;
  let nextShieldMaxHp = state.shieldMaxHp;
  let nextShieldExpiresAtMs = state.shieldExpiresAtMs;
  let nextShieldAtMs = state.nextShieldAtMs;
  let nextVulnerableUntilMs = state.vulnerableUntilMs;
  let nextActiveSkill = state.activeSkill;
  let isShieldBreak = false;
  let hpDamage = baseDmg;

  if (state.shieldHp > 0) {
    nextShieldHp = Math.max(0, state.shieldHp - baseDmg);
    hpDamage = Math.round(baseDmg * 0.35); // Reduced HP damage while shielded
    if (nextShieldHp === 0) {
      isShieldBreak = true;
      nextShieldMaxHp = 0;
      nextShieldExpiresAtMs = 0;
      nextActiveSkill = null; // Breaking Boss Shield interrupts any active Boss curse immediately!
      nextVulnerableUntilMs = input.nowMs + BOSS_RAID_CONSTANTS.SHIELD_VULNERABLE_MS;
      nextShieldAtMs = nextVulnerableUntilMs + cfg.shieldIntervalMs;
      hpDamage += Math.round(state.bossMaxHp * 0.04); // Shield Break bonus burst!
    }
  }

  if (isTeamUltimate) {
    nextActiveSkill = null; // Team Ultimate cleanses Boss curse!
    const timeRem = state.endsAtMs ? Math.max(0, state.endsAtMs - input.nowMs) : 999_999;
    const critChance =
      state.bossPhase === 2 || timeRem <= 60_000
        ? BOSS_RAID_CONSTANTS.TEAM_ULT_DESPERATION_CRIT_CHANCE
        : BOSS_RAID_CONSTANTS.TEAM_ULT_CRIT_CHANCE;
    if (rng() < critChance) {
      isCritical = true;
    }
    const ultRatio = isCritical
      ? BOSS_RAID_CONSTANTS.TEAM_ULT_CRIT_DAMAGE_RATIO
      : BOSS_RAID_CONSTANTS.TEAM_ULT_DAMAGE_RATIO;
    const ultBonus = Math.round(state.bossMaxHp * ultRatio);
    hpDamage += ultBonus;
  }

  const nextBossHp = Math.max(0, state.bossHp - hpDamage);
  const isVictory = nextBossHp === 0;
  const nextBossPhase: 1 | 2 = nextBossHp <= state.bossMaxHp * 0.5 ? 2 : 1;

  return {
    accepted: true,
    isCorrect: true,
    damage: hpDamage,
    isCritical,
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
      activeSkill: isVictory ? null : nextActiveSkill,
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

  const skillRem =
    state.activeSkill && nowMs < state.activeSkill.expiresAtMs
      ? Math.max(0, state.activeSkill.expiresAtMs - nowMs)
      : 0;

  return {
    roomCode: state.roomCode,
    status: state.status,
    difficulty: state.difficulty,
    bossName: state.bossName,
    bossHp: state.bossHp,
    bossMaxHp: state.bossMaxHp,
    bossPhase: state.bossPhase,
    shieldHp: state.shieldHp,
    shieldMaxHp: state.shieldMaxHp,
    shieldRemainingMs: state.shieldHp > 0 ? Math.max(0, state.shieldExpiresAtMs - nowMs) : 0,
    vulnerableRemainingMs: Math.max(0, state.vulnerableUntilMs - nowMs),
    activeSkill:
      state.activeSkill && skillRem > 0
        ? {
            type: state.activeSkill.type,
            nameEn: state.activeSkill.nameEn,
            nameTh: state.activeSkill.nameTh,
            targetPlayerIds: state.activeSkill.targetPlayerIds,
            targetPlayerNames: state.activeSkill.targetPlayerNames,
            remainingMs: skillRem,
            durationMs: Math.max(1, state.activeSkill.expiresAtMs - state.activeSkill.startedAtMs),
          }
        : null,
    teamUltHits: state.teamUltHits,
    teamUltTarget: state.teamUltTarget,
    ultimatesTriggered: state.ultimatesTriggered,
    timeRemainingMs: state.endsAtMs ? Math.max(0, state.endsAtMs - nowMs) : BOSS_RAID_CONSTANTS.DURATION_MS,
    playerCount: ranked.length,
    topPlayers: ranked.slice(0, 8),
    allPlayersSummary: state.status === 'victory' || state.status === 'defeat' ? ranked : undefined,
  };
}
