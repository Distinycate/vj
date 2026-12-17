import {
  BATTLE_CONSTANTS,
  type BattleQuestion,
  type FighterId,
  type PublicBattleQuestion,
} from '../battle/battleTypes.ts';
import { normalizeRoomCode } from '../battle/battleEngine.ts';
import type {
  BossDisruptionType,
  BossPhase,
  BossRaidAward,
  BossRaidDifficulty,
  BossRaidHudSnapshot,
  BossRaidLeaderboardEntry,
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
  SKILL_TELEGRAPH_MS: 2_200, // 2.2s dramatic warning telegraph before boss casts skill
  VULNERABLE_MULTIPLIER: 2,
  TEAM_ULT_DAMAGE_RATIO: 0.12, // Team Ultimate blasts 12% of Boss Max HP!
  TEAM_ULT_CRIT_DAMAGE_RATIO: 0.22, // Critical Team Ultimate blasts 22% of Boss Max HP!
  TEAM_ULT_CRIT_CHANCE: 0.4,
  TEAM_ULT_DESPERATION_CRIT_CHANCE: 0.65, // Under 60s or Phase 2/3!
  NORMAL_CRIT_CHANCE: 0.15,
  NORMAL_CRIT_MULTIPLIER: 1.6,
  MAX_PLAYERS: 40,
} as const;

/** Configurable Boss Phase thresholds (presentation + skill intensity — zero change to damage math) */
export const BOSS_PHASE_THRESHOLDS = {
  PHASE_2_RATIO: 0.6, // <= 60% HP -> PHASE II: THE RAGE
  PHASE_3_RATIO: 0.25, // <= 25% HP -> PHASE III: THE APOCALYPSE
} as const;

export const BOSS_PHASE_META: Record<
  BossPhase,
  { roman: string; titleEn: string; titleTh: string; accentHex: string }
> = {
  1: {
    roman: 'I',
    titleEn: 'THE AWAKENING',
    titleTh: 'ปฐมบทแห่งความมืด',
    accentHex: '#A855F7',
  },
  2: {
    roman: 'II',
    titleEn: 'THE RAGE',
    titleTh: 'เพลิงพิโรธ',
    accentHex: '#FF3158',
  },
  3: {
    roman: 'III',
    titleEn: 'THE APOCALYPSE',
    titleTh: 'มหาวิบัติขั้นสุด',
    accentHex: '#22D3EE',
  },
};

export function resolveBossPhase(bossHp: number, bossMaxHp: number): BossPhase {
  const ratio = bossHp / Math.max(1, bossMaxHp);
  if (ratio <= BOSS_PHASE_THRESHOLDS.PHASE_3_RATIO) return 3;
  if (ratio <= BOSS_PHASE_THRESHOLDS.PHASE_2_RATIO) return 2;
  return 1;
}

export interface BossDifficultyConfig {
  id: BossRaidDifficulty;
  category: 'standard' | 'teacher';
  tierBadgeTh?: string;
  accentHex: string;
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
  /** Optional flat HP healed per wrong answer (Final Boss Kru Tae 90%-accuracy challenge!) */
  healOnWrongHp?: number;
  /** Optional Frost Delay (ms) before next question opens during 'ice-slow-next' */
  iceDelayMs?: number;
  skillPool: readonly BossDisruptionType[];
}

export const BOSS_STANDARD_DIFFICULTIES: readonly BossRaidDifficulty[] = [
  'easy',
  'normal',
  'hard',
] as const;

export const BOSS_TEACHER_DIFFICULTIES: readonly BossRaidDifficulty[] = [
  'kru-chon',
  'kru-james',
  'kru-jin',
  'kru-bee',
  'kru-tae',
] as const;

export const BOSS_DIFFICULTY_CONFIGS: Record<BossRaidDifficulty, BossDifficultyConfig> = {
  easy: {
    id: 'easy',
    category: 'standard',
    accentHex: '#10B981',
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
    category: 'standard',
    accentHex: '#A855F7',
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
    category: 'standard',
    accentHex: '#FF3158',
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
  'kru-chon': {
    id: 'kru-chon',
    category: 'teacher',
    tierBadgeTh: 'บอสครูพิเศษ ★',
    accentHex: '#F59E0B',
    labelTh: 'บอสครูชล (วัย 54 • ไม้เรียว)',
    subTh: 'ฟาดไม้เรียวทำโจทย์-คำตอบขาดครึ่ง & ปล่อยฝูงไก่เดินกวนหน้าจอ!',
    bossName: 'BOSS ครูชล',
    bossEmoji: '🐓',
    bossSpriteSrc: '/images/battle/boss-kru-chon.png',
    minHp: 4_800,
    hpPerPlayer: 1_550,
    shieldIntervalMs: 26_000,
    skillFirstDelayMs: 3_500,
    skillIntervalMs: 5_500,
    skillDurationMs: 10_500,
    freezeDurationMs: 2_500,
    skillTargetRatio: 1.0,
    skillPool: ['cane-split', 'chicken-swarm'],
  },
  'kru-james': {
    id: 'kru-james',
    category: 'teacher',
    tierBadgeTh: 'บอสครูพิเศษ ★★',
    accentHex: '#F97316',
    labelTh: 'บอสครูเจมส์ (วัย 36 • ตัวใหญ่)',
    subTh: 'สกิลเก็บขยะโปรยถังขยะบังจอ & ตะโกนคำติดปากลอยป่วนทุกทิศ!',
    bossName: 'BOSS ครูเจมส์',
    bossEmoji: '🗑️',
    bossSpriteSrc: '/images/battle/boss-kru-james.png',
    minHp: 5_600,
    hpPerPlayer: 1_800,
    shieldIntervalMs: 25_000,
    skillFirstDelayMs: 3_500,
    skillIntervalMs: 5_200,
    skillDurationMs: 10_500,
    freezeDurationMs: 2_500,
    skillTargetRatio: 1.0,
    skillPool: ['trash-storm', 'teacher-shout'],
  },
  'kru-jin': {
    id: 'kru-jin',
    category: 'teacher',
    tierBadgeTh: 'บอสครูพิเศษ ★★★',
    accentHex: '#CBD5E1',
    labelTh: 'บอสครูจิน (เสียงเบา • นิ่งเยือกเย็น)',
    subTh: 'ปล่อยหมอกขาวบังโจทย์-คำตอบ & สลับตำแหน่งคำตอบไปมาเมื่อเลือกช้า!',
    bossName: 'BOSS ครูจิน',
    bossEmoji: '🌫️',
    bossSpriteSrc: '/images/battle/boss-kru-jin.png',
    minHp: 6_000,
    hpPerPlayer: 1_950,
    shieldIntervalMs: 24_000,
    skillFirstDelayMs: 3_500,
    skillIntervalMs: 5_000,
    skillDurationMs: 11_000,
    freezeDurationMs: 2_500,
    skillTargetRatio: 1.0,
    skillPool: ['white-mist', 'choice-swap'],
  },
  'kru-bee': {
    id: 'kru-bee',
    category: 'teacher',
    tierBadgeTh: 'บอสครูพิเศษ ★★★★',
    accentHex: '#EC4899',
    labelTh: 'บอสครูบี (ครูหญิงจอมโหด)',
    subTh: 'โจทย์-คำตอบกระพริบตาพร่า & ย่อคำถามจิ๋ว-ขยายคำตอบยักษ์จนมองยาก!',
    bossName: 'BOSS ครูบี',
    bossEmoji: '⚡',
    bossSpriteSrc: '/images/battle/boss-kru-bee.png',
    minHp: 6_800,
    hpPerPlayer: 2_150,
    shieldIntervalMs: 22_000,
    skillFirstDelayMs: 3_200,
    skillIntervalMs: 4_800,
    skillDurationMs: 11_000,
    freezeDurationMs: 2_500,
    skillTargetRatio: 1.0,
    skillPool: ['strobe-blink', 'micro-q-mega-a'],
  },
  'kru-tae': {
    id: 'kru-tae',
    category: 'teacher',
    tierBadgeTh: '👑 FINAL BOSS • 90% ACCURACY',
    accentHex: '#FACC15',
    labelTh: 'FINAL BOSS ครูเต้ (ครูอังกฤษ 4 ธาตุ)',
    subTh: 'ตอบผิดบอสดูดเลือดฮีล + น้ำแข็ง/ไฟไหม้/ลมพัดชิงช้า/ดินถม — ต้องแม่น 90% ถึงชนะ!',
    bossName: 'FINAL BOSS ครูเต้',
    bossEmoji: '👑',
    bossSpriteSrc: '/images/battle/boss-kru-tae.png',
    minHp: 7_500,
    hpPerPlayer: 3_000,
    shieldIntervalMs: 22_000,
    skillFirstDelayMs: 3_000,
    skillIntervalMs: 4_200,
    skillDurationMs: 12_000,
    freezeDurationMs: 3_000,
    skillTargetRatio: 1.0,
    healOnWrongHp: 780,
    iceDelayMs: 2_600,
    skillPool: ['ice-slow-next', 'fire-burn-prompt', 'wind-swing', 'earth-bury'],
  },
};

export const BOSS_DISRUPTION_META: Record<
  BossDisruptionType,
  { nameEn: string; nameTh: string; shortTh: string; icon: string; accentHex: string }
> = {
  'half-screen': {
    nameEn: 'DARKNESS SLASH',
    nameTh: 'ผ่าความมืด — เหลือจอครึ่งเดียว!',
    shortTh: 'เหลือจอครึ่งเดียว!',
    icon: '⚔',
    accentHex: '#A855F7',
  },
  shrink: {
    nameEn: 'MINI CURSE',
    nameTh: 'คำสาปย่อส่วน — จอหดจิ๋ว!',
    shortTh: 'จอเล็กลง!',
    icon: '◈',
    accentHex: '#C084FC',
  },
  blur: {
    nameEn: 'SHADOW MIST',
    nameTh: 'พ่นหมอกมืด — จอเบลอ!',
    shortTh: 'จอเบลอ!',
    icon: '☁',
    accentHex: '#818CF8',
  },
  'freeze-lock': {
    nameEn: 'DRAGON ROAR',
    nameTh: 'คำรามสะท้านฟ้า — ติด STUN กดตอบไม่ได้!',
    shortTh: 'ติด STUN กดไม่ได้!',
    icon: '⚡',
    accentHex: '#FF3158',
  },
  'moving-choices': {
    nameEn: 'CHAOS SHUFFLE',
    nameTh: 'มนต์สลับร่าง — ตัวเลือกวิ่งหนีไปมา!',
    shortTh: 'ตัวเลือกวิ่งไปมา!',
    icon: '✦',
    accentHex: '#22D3EE',
  },
  // ── Special Teacher Boss Skills ───────────────────────────────────────────
  'cane-split': {
    nameEn: 'CANE CLEAVE',
    nameTh: 'ไม้เรียวครูชล — ฟาดคำถามและคำตอบขาดครึ่ง!',
    shortTh: 'ไม้เรียวฟาดขาดครึ่ง!',
    icon: '🥢',
    accentHex: '#F59E0B',
  },
  'chicken-swarm': {
    nameEn: 'CHICKEN STAMPEDE',
    nameTh: 'ครูชลปล่อยไก่ — ฝูงไก่เดินป่วนเต็มจอ!',
    shortTh: 'ฝูงไก่เดินกวนจอ!',
    icon: '🐓',
    accentHex: '#EF4444',
  },
  'trash-storm': {
    nameEn: 'TRASH BARRAGE',
    nameTh: 'เก็บขยะครูเจมส์ — ถังขยะและเศษขยะบังคำตอบ!',
    shortTh: 'ถังขยะบังคำตอบ!',
    icon: '🗑️',
    accentHex: '#F97316',
  },
  'teacher-shout': {
    nameEn: 'MEGA LECTURE',
    nameTh: 'ครูเจมส์ตะโกน — คำติดปากพุ่งป่วนทุกทิศ!',
    shortTh: 'เสียงตะโกนป่วนสมาธิ!',
    icon: '📢',
    accentHex: '#FB923C',
  },
  'white-mist': {
    nameEn: 'SILENT WHITE MIST',
    nameTh: 'หมอกขาวครูจิน — หมอกหนานิ่งๆ บดบังตัวหนังสือ!',
    shortTh: 'หมอกขาวบังจอ!',
    icon: '🌫️',
    accentHex: '#E2E8F0',
  },
  'choice-swap': {
    nameEn: 'QUIET SWAP',
    nameTh: 'ครูจินสลับคำตอบ — เลือกช้าคำตอบสลับที่ทันที!',
    shortTh: 'คำตอบสลับที่ไปมา!',
    icon: '🔀',
    accentHex: '#94A3B8',
  },
  'strobe-blink': {
    nameEn: 'BLINKING GLARE',
    nameTh: 'สายตาจอมโหดครูบี — โจทย์และคำตอบกระพริบ!',
    shortTh: 'โจทย์-คำตอบกระพริบ!',
    icon: '👁️',
    accentHex: '#EC4899',
  },
  'micro-q-mega-a': {
    nameEn: 'SIZE DISTORTION',
    nameTh: 'อำนาจครูบี — คำถามจิ๋วหลิว คำตอบใหญ่ล้นจอ!',
    shortTh: 'โจทย์จิ๋ว คำตอบยักษ์!',
    icon: '🔍',
    accentHex: '#F43F5E',
  },
  'ice-slow-next': {
    nameEn: 'FROST DELAY',
    nameTh: 'ธาตุน้ำแข็งครูเต้ — น้ำแข็งเกาะ โจทย์ข้อต่อไปมาช้า!',
    shortTh: 'น้ำแข็งเกาะ โจทย์มาช้า!',
    icon: '❄️',
    accentHex: '#38BDF8',
  },
  'fire-burn-prompt': {
    nameEn: 'INFERNO BURN',
    nameTh: 'ธาตุไฟครูเต้ — โจทย์โดนไฟไหม้หาย เหลือแต่คำตอบ!',
    shortTh: 'ไฟไหม้โจทย์หาย!',
    icon: '🔥',
    accentHex: '#EF4444',
  },
  'wind-swing': {
    nameEn: 'GALE PENDULUM',
    nameTh: 'ธาตุลมครูเต้ — ลมพัดคำตอบเหวี่ยงหลุดจอเหมือนชิงช้า!',
    shortTh: 'ลมพัดคำตอบแกว่ง!',
    icon: '🌪️',
    accentHex: '#34D399',
  },
  'earth-bury': {
    nameEn: 'QUICKSAND BURY',
    nameTh: 'ธาตุดินครูเต้ — ตอบช้าดินถมบังโจทย์และคำตอบจนมิด!',
    shortTh: 'ดินกำลังถมบังจอ!',
    icon: '🪨',
    accentHex: '#B45309',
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
  const multMap: Record<BossRaidDifficulty, number> = {
    easy: 0.75,
    normal: 1.0,
    hard: 1.25,
    'kru-chon': 1.05,
    'kru-james': 1.15,
    'kru-jin': 1.2,
    'kru-bee': 1.3,
    'kru-tae': 1.45,
  };
  const mult = multMap[difficulty] ?? 1;
  return Math.max(350, Math.round(Math.max(1, playerCount) * 250 * mult));
}

export function getTeamUltTarget(playerCount: number): number {
  return Math.max(12, Math.round(Math.max(1, playerCount) * 6));
}

export const BOSS_RAID_DURATION_OPTIONS_MS = [
  60_000,
  120_000,
  180_000,
  300_000,
  600_000,
] as const;

export function createInitialBossRaidState(params: {
  roomCode: string;
  questions: BattleQuestion[];
  difficulty?: BossRaidDifficulty;
  durationMs?: number;
  bossName?: string;
}): BossRaidState {
  const difficulty: BossRaidDifficulty = params.difficulty ?? 'normal';
  const durationMs = Math.max(30_000, Math.min(900_000, params.durationMs ?? BOSS_RAID_CONSTANTS.DURATION_MS));
  const cfg = getBossDifficultyConfig(difficulty);
  const maxHp = getBossRaidMaxHp(1, difficulty);
  return {
    roomCode: normalizeRoomCode(params.roomCode),
    status: 'lobby',
    difficulty,
    durationMs,
    bossName: params.bossName || cfg.bossName,
    bossHp: maxHp,
    bossMaxHp: maxHp,
    bossPhase: 1,
    shieldHp: 0,
    shieldMaxHp: 0,
    shieldExpiresAtMs: 0,
    nextShieldAtMs: 0,
    vulnerableUntilMs: 0,
    pendingSkill: null,
    activeSkill: null,
    nextSkillAtMs: 0,
    skillCursor: 0,
    classCombo: 0,
    maxClassCombo: 0,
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

export function setBossRaidDuration(
  state: BossRaidState,
  durationMs: number,
): BossRaidState {
  if (state.status !== 'lobby') return state;
  const clamped = Math.max(30_000, Math.min(900_000, Math.round(durationMs)));
  return {
    ...state,
    durationMs: clamped,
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
      combo: 0,
      maxCombo: 0,
      ultContributions: 0,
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
      combo: 0,
      maxCombo: 0,
      ultContributions: 0,
      currentQuestionIndex: idx * 5,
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
      pendingSkill: null,
      activeSkill: null,
      nextSkillAtMs: nowMs + cfg.skillFirstDelayMs,
      skillCursor: 0,
      classCombo: 0,
      maxClassCombo: 0,
      teamUltHits: 0,
      teamUltTarget: getTeamUltTarget(count),
      ultimatesTriggered: 0,
      startedAtMs: nowMs,
      endsAtMs: nowMs + state.durationMs,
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
      pendingSkill: null,
      activeSkill: null,
      finishedAtMs: nowMs,
    };
  }

  const cfg = getBossDifficultyConfig(state.difficulty);
  let next = state;
  let changed = false;

  // 1. Expire active Boss Disruption Skill
  if (next.activeSkill && nowMs >= next.activeSkill.expiresAtMs) {
    const phaseMult = next.bossPhase === 3 ? 0.72 : next.bossPhase === 2 ? 0.85 : 1;
    const cooldown = Math.round(cfg.skillIntervalMs * phaseMult);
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

  // 4A. Fire pending Boss Skill once its 2.2s Warning Telegraph completes!
  if (next.pendingSkill && nowMs >= next.pendingSkill.firesAtMs) {
    const skillType = next.pendingSkill.type;
    const meta = BOSS_DISRUPTION_META[skillType];
    const durationMs =
      skillType === 'freeze-lock' ? cfg.freezeDurationMs : cfg.skillDurationMs;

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
      pendingSkill: null,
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

  // 4B. Begin 2.2s Boss Skill Telegraph when cooldown is ready (never while stunned/vulnerable!)
  if (
    !next.activeSkill &&
    !next.pendingSkill &&
    nowMs >= next.nextSkillAtMs &&
    nowMs >= next.vulnerableUntilMs
  ) {
    const skillType = cfg.skillPool[next.skillCursor % cfg.skillPool.length];
    const meta = BOSS_DISRUPTION_META[skillType];
    next = {
      ...next,
      pendingSkill: {
        type: skillType,
        nameEn: meta.nameEn,
        nameTh: meta.nameTh,
        startedAtMs: nowMs,
        firesAtMs: nowMs + BOSS_RAID_CONSTANTS.SKILL_TELEGRAPH_MS,
      },
    };
    changed = true;
  }

  return changed ? next : state;
}

function isPlayerUnderBossSkill(
  state: BossRaidState,
  playerId: string,
  skillType: BossDisruptionType,
  nowMs: number,
): boolean {
  return Boolean(
    state.activeSkill &&
      state.activeSkill.type === skillType &&
      nowMs < state.activeSkill.expiresAtMs &&
      state.activeSkill.targetPlayerIds.includes(playerId),
  );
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
  bossHealedHp: number;
  nextQuestionDelayMs: number;
  isCritical: boolean;
  isShieldBreak: boolean;
  isTeamUltimate: boolean;
  phaseChangedTo: BossPhase | null;
  stunRemainingMs: number;
} {
  const reject = (stunRem = 0) => ({
    state,
    accepted: false,
    damage: 0,
    bossHealedHp: 0,
    nextQuestionDelayMs: 0,
    isCritical: false,
    isShieldBreak: false,
    isTeamUltimate: false,
    phaseChangedTo: null,
    stunRemainingMs: stunRem,
  });

  if (state.status !== 'playing' || state.questions.length === 0) return reject();

  // Authoritative Boss Roar Stun enforcement: reject taps from targeted players during active freeze-lock
  if (
    state.activeSkill &&
    state.activeSkill.type === 'freeze-lock' &&
    input.nowMs < state.activeSkill.expiresAtMs &&
    state.activeSkill.targetPlayerIds.includes(input.playerId)
  ) {
    return reject(Math.max(0, state.activeSkill.expiresAtMs - input.nowMs));
  }

  const player = state.players[input.playerId];
  if (!player) return reject();
  if (input.questionIndex !== player.currentQuestionIndex || input.nowMs < player.stunUntilMs) {
    return reject();
  }
  if (!Number.isInteger(input.choiceIndex) || input.choiceIndex < 0 || input.choiceIndex > 3) {
    return reject();
  }

  const cfg = getBossDifficultyConfig(state.difficulty);
  const iceActive = isPlayerUnderBossSkill(state, input.playerId, 'ice-slow-next', input.nowMs);
  const iceDelayMs = iceActive ? (cfg.iceDelayMs ?? 2_000) : 0;

  const q = state.questions[player.currentQuestionIndex % state.questions.length];
  const isCorrect = input.choiceIndex === q.correctIndex;
  const nextQIdx = player.currentQuestionIndex + 1;

  if (!isCorrect) {
    const stunMs = Math.max(BATTLE_CONSTANTS.STUN_MS, iceDelayMs);
    const stunUntil = input.nowMs + stunMs;
    const healRaw = cfg.healOnWrongHp ?? 0;
    const nextBossHp =
      healRaw > 0 ? Math.min(state.bossMaxHp, state.bossHp + healRaw) : state.bossHp;
    const bossHealedHp = Math.max(0, nextBossHp - state.bossHp);

    return {
      accepted: true,
      isCorrect: false,
      damage: 0,
      bossHealedHp,
      nextQuestionDelayMs: iceDelayMs,
      isCritical: false,
      isShieldBreak: false,
      isTeamUltimate: false,
      phaseChangedTo: null,
      stunRemainingMs: stunMs,
      state: {
        ...state,
        bossHp: nextBossHp,
        players: {
          ...state.players,
          [player.playerId]: {
            ...player,
            totalAnswered: player.totalAnswered + 1,
            combo: 0,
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

  let isCritical = false;
  let nextUltHits = state.teamUltHits + 1;
  let nextUltimatesTriggered = state.ultimatesTriggered;
  let isTeamUltimate = false;
  if (nextUltHits >= state.teamUltTarget) {
    isTeamUltimate = true;
    nextUltHits = 0;
    nextUltimatesTriggered += 1;
  }

  // Normal hit 15% Critical Hit; Team Ultimate 40% (65% desperation comeback in last 60s or Phase 2/3!)
  if (!isTeamUltimate && rng() < BOSS_RAID_CONSTANTS.NORMAL_CRIT_CHANCE) {
    isCritical = true;
    baseDmg = Math.round(baseDmg * BOSS_RAID_CONSTANTS.NORMAL_CRIT_MULTIPLIER);
  }

  let nextShieldHp = state.shieldHp;
  let nextShieldMaxHp = state.shieldMaxHp;
  let nextShieldExpiresAtMs = state.shieldExpiresAtMs;
  let nextShieldAtMs = state.nextShieldAtMs;
  let nextVulnerableUntilMs = state.vulnerableUntilMs;
  let nextPendingSkill = state.pendingSkill;
  let nextActiveSkill = state.activeSkill;
  let isShieldBreak = false;
  let hpDamage = baseDmg;

  if (state.shieldHp > 0) {
    nextShieldHp = Math.max(0, state.shieldHp - baseDmg);
    hpDamage = Math.round(baseDmg * 0.35);
    if (nextShieldHp === 0) {
      isShieldBreak = true;
      nextShieldMaxHp = 0;
      nextShieldExpiresAtMs = 0;
      nextPendingSkill = null;
      nextActiveSkill = null;
      nextVulnerableUntilMs = input.nowMs + BOSS_RAID_CONSTANTS.SHIELD_VULNERABLE_MS;
      nextShieldAtMs = nextVulnerableUntilMs + cfg.shieldIntervalMs;
      hpDamage += Math.round(state.bossMaxHp * 0.04);
    }
  }

  if (isTeamUltimate) {
    // Standard dragons get interrupted by Team Ultimate, while Special Teacher Bosses keep disrupting relentlessly!
    if (cfg.category !== 'teacher') {
      nextPendingSkill = null;
      nextActiveSkill = null;
    }
    const timeRem = state.endsAtMs ? Math.max(0, state.endsAtMs - input.nowMs) : 999_999;
    const critChance =
      state.bossPhase >= 2 || timeRem <= 60_000
        ? BOSS_RAID_CONSTANTS.TEAM_ULT_DESPERATION_CRIT_CHANCE
        : BOSS_RAID_CONSTANTS.TEAM_ULT_CRIT_CHANCE;
    if (rng() < critChance) {
      isCritical = true;
    }
    const ultRatio = isCritical
      ? BOSS_RAID_CONSTANTS.TEAM_ULT_CRIT_DAMAGE_RATIO
      : BOSS_RAID_CONSTANTS.TEAM_ULT_DAMAGE_RATIO;
    hpDamage += Math.round(state.bossMaxHp * ultRatio);
  }

  const nextBossHp = Math.max(0, state.bossHp - hpDamage);
  const isVictory = nextBossHp === 0;
  const resolvedPhase = resolveBossPhase(nextBossHp, state.bossMaxHp);
  const nextBossPhase: BossPhase =
    resolvedPhase > state.bossPhase ? resolvedPhase : state.bossPhase;
  const phaseChangedTo: BossPhase | null =
    !isVictory && nextBossPhase > state.bossPhase ? nextBossPhase : null;

  const nextQuestionDelayMs = !isVictory && iceDelayMs > 0 ? iceDelayMs : 0;
  const nextAvailableAtMs = input.nowMs + nextQuestionDelayMs;

  const nextPlayerCombo = player.combo + 1;
  const nextClassCombo = state.classCombo + 1;

  return {
    accepted: true,
    isCorrect: true,
    damage: hpDamage,
    bossHealedHp: 0,
    nextQuestionDelayMs,
    isCritical,
    isShieldBreak,
    isTeamUltimate,
    phaseChangedTo,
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
      pendingSkill: isVictory ? null : nextPendingSkill,
      activeSkill: isVictory ? null : nextActiveSkill,
      classCombo: nextClassCombo,
      maxClassCombo: Math.max(state.maxClassCombo, nextClassCombo),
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
          combo: nextPlayerCombo,
          maxCombo: Math.max(player.maxCombo, nextPlayerCombo),
          ultContributions: player.ultContributions + 1,
          currentQuestionIndex: nextQIdx,
          questionStartedAtMs: nextAvailableAtMs,
          stunUntilMs: nextQuestionDelayMs > 0 ? nextAvailableAtMs : 0,
        },
      },
    },
  };
}

/**
 * Diverse classroom recognition awards computed strictly from authoritative match stats.
 * Celebrates damage, accuracy, streaks, shield teamwork, and ultimate energy contribution.
 */
export function computeBossRaidAwards(
  ranked: BossRaidLeaderboardEntry[],
): BossRaidAward[] {
  if (ranked.length === 0) return [];
  const awards: BossRaidAward[] = [];
  const usedIds = new Set<string>();

  const pickBest = (
    candidates: BossRaidLeaderboardEntry[],
    scoreFn: (p: BossRaidLeaderboardEntry) => number,
    preferUnused = true,
  ): BossRaidLeaderboardEntry | null => {
    const filtered = candidates.filter((c) => scoreFn(c) > 0);
    if (filtered.length === 0) return null;
    const pool =
      preferUnused && filtered.some((c) => !usedIds.has(c.playerId))
        ? filtered.filter((c) => !usedIds.has(c.playerId))
        : filtered;
    return pool.sort((a, b) => scoreFn(b) - scoreFn(a))[0] ?? null;
  };

  const mvp = pickBest(ranked, (p) => p.totalDamage, false);
  if (mvp) {
    usedIds.add(mvp.playerId);
    awards.push({
      id: 'mvp',
      titleEn: 'MVP — HIGHEST DAMAGE',
      titleTh: 'ดาเมจสูงสุด',
      playerId: mvp.playerId,
      playerName: mvp.name,
      fighterId: mvp.fighterId,
      statLabel: `${mvp.totalDamage.toLocaleString()} DMG`,
    });
  }

  const sharp = pickBest(
    ranked.filter((p) => p.totalAnswered >= 3),
    (p) => p.accuracyPercent * 100 + p.correctCount,
  );
  if (sharp) {
    usedIds.add(sharp.playerId);
    awards.push({
      id: 'sharpshooter',
      titleEn: 'SHARPSHOOTER',
      titleTh: 'แม่นยำระดับเทพ',
      playerId: sharp.playerId,
      playerName: sharp.name,
      fighterId: sharp.fighterId,
      statLabel: `${sharp.accuracyPercent}% (${sharp.correctCount}/${sharp.totalAnswered})`,
    });
  }

  const comboHero = pickBest(ranked, (p) => p.maxCombo);
  if (comboHero && comboHero.maxCombo >= 2) {
    usedIds.add(comboHero.playerId);
    awards.push({
      id: 'combo_master',
      titleEn: 'COMBO MASTER',
      titleTh: 'คอมโบต่อเนื่องสูงสุด',
      playerId: comboHero.playerId,
      playerName: comboHero.name,
      fighterId: comboHero.fighterId,
      statLabel: `${comboHero.maxCombo}x STREAK`,
    });
  }

  const guardian = pickBest(ranked, (p) => p.shieldHits);
  if (guardian) {
    usedIds.add(guardian.playerId);
    awards.push({
      id: 'team_guardian',
      titleEn: 'SHIELD BREAKER',
      titleTh: 'ผู้พิทักษ์ทลายเกราะ',
      playerId: guardian.playerId,
      playerName: guardian.name,
      fighterId: guardian.fighterId,
      statLabel: `${guardian.shieldHits} SHIELD HITS`,
    });
  }

  const ultHero = pickBest(ranked, (p) => p.ultContributions);
  if (ultHero && awards.length < 4) {
    awards.push({
      id: 'ultimate_hero',
      titleEn: 'ULTIMATE HERO',
      titleTh: 'พลังอัลติเมตทีม',
      playerId: ultHero.playerId,
      playerName: ultHero.name,
      fighterId: ultHero.fighterId,
      statLabel: `${ultHero.ultContributions} ULT CHARGES`,
    });
  }

  return awards.slice(0, 4);
}

export function buildBossRaidHudSnapshot(
  state: BossRaidState,
  nowMs: number = Date.now(),
  options?: { lightForMobile?: boolean },
): BossRaidHudSnapshot {
  const isFinished = state.status === 'victory' || state.status === 'defeat';
  const skipRanking = Boolean(options?.lightForMobile && !isFinished);

  const ranked: BossRaidLeaderboardEntry[] = skipRanking
    ? []
    : Object.values(state.players)
        .map((p) => ({
          playerId: p.playerId,
          name: p.name,
          fighterId: p.fighterId,
          totalDamage: p.totalDamage,
          correctCount: p.correctCount,
          totalAnswered: p.totalAnswered,
          accuracyPercent:
            p.totalAnswered > 0 ? Math.round((p.correctCount / p.totalAnswered) * 100) : 0,
          combo: p.combo,
          maxCombo: p.maxCombo,
          shieldHits: p.shieldHits,
          ultContributions: p.ultContributions,
        }))
        .sort((a, b) => b.totalDamage - a.totalDamage || b.correctCount - a.correctCount);

  const pendingRem =
    state.pendingSkill && nowMs < state.pendingSkill.firesAtMs
      ? Math.max(0, state.pendingSkill.firesAtMs - nowMs)
      : 0;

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
    pendingSkill:
      state.pendingSkill && pendingRem > 0
        ? {
            type: state.pendingSkill.type,
            nameEn: state.pendingSkill.nameEn,
            nameTh: state.pendingSkill.nameTh,
            remainingMs: pendingRem,
            durationMs: Math.max(1, state.pendingSkill.firesAtMs - state.pendingSkill.startedAtMs),
          }
        : null,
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
    classCombo: state.classCombo,
    maxClassCombo: state.maxClassCombo,
    teamUltHits: state.teamUltHits,
    teamUltTarget: state.teamUltTarget,
    ultimatesTriggered: state.ultimatesTriggered,
    timeRemainingMs: state.endsAtMs
      ? Math.max(0, state.endsAtMs - nowMs)
      : state.durationMs,
    playerCount: Object.keys(state.players).length,
    topPlayers: ranked.slice(0, 10),
    allPlayersSummary: isFinished && !options?.lightForMobile ? ranked : undefined,
    awards: isFinished && !options?.lightForMobile ? computeBossRaidAwards(ranked) : undefined,
  };
}
