import type { ArcadeWireEvent } from '../arcade/arcadeTypes.ts';

export const BATTLE_TEAM_SIZES = [1, 2, 4, 6, 8, 10] as const;
export type BattleTeamSize = (typeof BATTLE_TEAM_SIZES)[number];

export type BattleSide = 'left' | 'right';
export type FighterId = 'striker' | 'brawler' | 'ninja' | 'knight';
export type BattleMatchStatus = 'lobby' | 'playing' | 'finished';

export const BATTLE_CONSTANTS = {
  MAX_HP: 2400,
  BASE_DAMAGE: 100,
  SPEED_BONUS_FAST_MS: 2000,
  SPEED_BONUS_FAST: 20,
  SPEED_BONUS_MID_MS: 4000,
  SPEED_BONUS_MID: 10,
  ULTIMATE_MULTIPLIER: 3,
  ULTIMATE_CRIT_CHANCE: 0.35,
  ULTIMATE_COMEBACK_CRIT_CHANCE: 0.55,
  ULTIMATE_CRIT_MULTIPLIER: 1.8,
  ULTIMATE_MILESTONES: [10, 20] as const,
  ULTIMATE_CUTSCENE_MS: 6700,
  STUN_MS: 1500,
  JOIN_TIMEOUT_MS: 5000,
} as const;

export type FighterAttackStyle =
  | 'hadouken'
  | 'flame_rush'
  | 'thunder_blink'
  | 'crescent_blade';

export type BattleStageId = 'pirate-storm' | 'colosseum-inferno' | 'dojo';

export interface BattleStageTheme {
  id: BattleStageId;
  nameTh: string;
  subtitleTh: string;
  src: string;
}

export const BATTLE_ARENA_STAGES: readonly BattleStageTheme[] = [
  {
    id: 'pirate-storm',
    nameTh: '🏴‍☠️ เรือโจรสลัดกลางพายุฮาคิ',
    subtitleTh: 'สายฟ้าแดง-ดำ คลื่นยักษ์ โทนวันพีชดุดัน',
    src: '/images/battle/stage-pirate-storm.jpg',
  },
  {
    id: 'colosseum-inferno',
    nameTh: '🔥 โคลอสเซียมเพลิงราชันย์',
    subtitleTh: 'สังเวียนหินแตก ไฟลุกท่วมสนาม',
    src: '/images/battle/stage-colosseum-inferno.jpg',
  },
  {
    id: 'dojo',
    nameTh: '⛩️ โรงฝึกซามูไรใต้แสงจันทร์',
    subtitleTh: 'ลานไม้คลาสสิก กลีบซากุระปลิว',
    src: '/images/battle/stage-dojo.jpg',
  },
] as const;

export function getBattleStageTheme(id: BattleStageId): BattleStageTheme {
  return BATTLE_ARENA_STAGES.find((s) => s.id === id) ?? BATTLE_ARENA_STAGES[0];
}

export interface FighterPreset {
  id: FighterId;
  name: string;
  titleTh: string;
  accentHex: string;
  glowHex: string;
  attackStyle: FighterAttackStyle;
  normalMoveName: string;
  energyName: string;
  ultimateSubtitleTh: string;
  spriteSrc: string;
  attackSpriteSrc: string;
  cutInSrc: string;
  ultimateArtSrc: string;
  ultimateVideoSrc: string;
}

export const FIGHTER_ROSTER: readonly FighterPreset[] = [
  {
    id: 'striker',
    name: 'Cyber Striker',
    titleTh: 'คาราเต้พลังฟ้า',
    accentHex: '#0EA5E9',
    glowHex: '#38BDF8',
    attackStyle: 'hadouken',
    normalMoveName: 'CYBER HADOUKEN!',
    energyName: 'HYPER HADOU CANNON!',
    ultimateSubtitleTh: 'ปืนใหญ่คลื่นพลังฟ้าทะลวงมิติ',
    spriteSrc: '/images/battle/fighter-striker.png',
    attackSpriteSrc: '/images/battle/fighter-striker-attack.png',
    cutInSrc: '/images/battle/cutin-striker.jpg',
    ultimateArtSrc: '/images/battle/ultimate-striker.jpg',
    ultimateVideoSrc: '/videos/battle/ultimate-striker.mp4',
  },
  {
    id: 'brawler',
    name: 'Flame Brawler',
    titleTh: 'มวยไทยเพลิงแดง',
    accentHex: '#EF4444',
    glowHex: '#F97316',
    attackStyle: 'flame_rush',
    normalMoveName: 'INFERNO UPPER!',
    energyName: 'DRAGON INFERNO!',
    ultimateSubtitleTh: 'หมัดมังกรเพลิงอัคคีผลาญพสุธา',
    spriteSrc: '/images/battle/fighter-brawler.png',
    attackSpriteSrc: '/images/battle/fighter-brawler.png',
    cutInSrc: '/images/battle/cutin-brawler.jpg',
    ultimateArtSrc: '/images/battle/ultimate-brawler.jpg',
    ultimateVideoSrc: '/videos/battle/ultimate-brawler.mp4',
  },
  {
    id: 'ninja',
    name: 'Volt Ninja',
    titleTh: 'นินจาสายฟ้า',
    accentHex: '#A855F7',
    glowHex: '#FACC15',
    attackStyle: 'thunder_blink',
    normalMoveName: 'THUNDER BLINK!',
    energyName: 'THOUSAND VOLT SLASH!',
    ultimateSubtitleTh: 'ดาบอัสนีพันโวลต์ตัดเงา',
    spriteSrc: '/images/battle/fighter-ninja.png',
    attackSpriteSrc: '/images/battle/fighter-ninja-attack.png',
    cutInSrc: '/images/battle/cutin-ninja.jpg',
    ultimateArtSrc: '/images/battle/ultimate-ninja.jpg',
    ultimateVideoSrc: '/videos/battle/ultimate-ninja.mp4',
  },
  {
    id: 'knight',
    name: 'Emerald Striker',
    titleTh: 'อัศวินมรกต',
    accentHex: '#10B981',
    glowHex: '#34D399',
    attackStyle: 'crescent_blade',
    normalMoveName: 'CRESCENT WAVE!',
    energyName: 'EXCALIBUR EMERALD NOVA!',
    ultimateSubtitleTh: 'คลื่นดาบมรกตผ่าจักรวาล',
    spriteSrc: '/images/battle/fighter-knight.png',
    attackSpriteSrc: '/images/battle/fighter-knight-attack.png',
    cutInSrc: '/images/battle/cutin-knight.jpg',
    ultimateArtSrc: '/images/battle/ultimate-knight.jpg',
    ultimateVideoSrc: '/videos/battle/ultimate-knight.mp4',
  },
] as const;

export function getFighterPreset(id: FighterId): FighterPreset {
  return FIGHTER_ROSTER.find((f) => f.id === id) ?? FIGHTER_ROSTER[0];
}

export interface BattleQuestion {
  id: string;
  prompt: string;
  promptLabel: string;
  stageNumber: number;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface PublicBattleQuestion {
  id: string;
  questionIndex: number;
  prompt: string;
  promptLabel: string;
  stageNumber: number;
  choices: [string, string, string, string];
  isUltimateCharge: boolean;
}

export interface BattlePlayer {
  playerId: string;
  name: string;
  side: BattleSide;
  fighterId: FighterId;
  totalAnswered: number;
  correctCount: number;
  totalDamage: number;
  maxCombo: number;
  ultimatesLanded: number;
  currentQuestionIndex: number;
  questionStartedAtMs: number;
  stunUntilMs: number;
}

export interface BattleSideState {
  hp: number;
  maxHp: number;
  combo: number;
  maxCombo: number;
  totalAnswered: number;
  correctCount: number;
  totalDamage: number;
  ultimatesLanded: number;
  currentQuestionIndex: number;
  questionStartedAtMs: number;
  stunUntilMs: number;
}

export interface BattleAttackEvent {
  id: string;
  attackerSide: BattleSide;
  defenderSide: BattleSide;
  playerId: string;
  playerName: string;
  fighterId: FighterId;
  damage: number;
  speedBonus: number;
  combo: number;
  isUltimate: boolean;
  isCritical?: boolean;
  isKo: boolean;
  defenderHpAfter: number;
  timestampMs: number;
}

export interface ActiveUltimateBanner {
  id: string;
  attackerSide: BattleSide;
  playerName: string;
  fighterId: FighterId;
  damage: number;
  isCritical?: boolean;
}

export interface BattleMatchState {
  roomCode: string;
  teamSize: BattleTeamSize;
  status: BattleMatchStatus;
  winner: BattleSide | null;
  startedAtMs: number | null;
  finishedAtMs: number | null;
  freezeUntilMs: number;
  lastUltimate?: ActiveUltimateBanner;
  questions: BattleQuestion[];
  players: Record<string, BattlePlayer>;
  sides: Record<BattleSide, BattleSideState>;
}

export interface BattleSideSummary {
  side: BattleSide;
  hpRemaining: number;
  maxHp: number;
  totalAnswered: number;
  correctCount: number;
  accuracyPercent: number;
  totalDamage: number;
  maxCombo: number;
  ultimatesLanded: number;
  players: Array<BattlePlayer & { accuracyPercent: number }>;
}

export interface BattleMatchSummary {
  roomCode: string;
  winner: BattleSide | null;
  durationSeconds: number;
  left: BattleSideSummary;
  right: BattleSideSummary;
}

export interface PublicPlayerRuntimeState {
  playerId: string;
  name: string;
  side: BattleSide;
  fighterId: FighterId;
  currentQuestionIndex: number;
  stunUntilMs: number;
  stunRemainingMs: number;
  totalAnswered: number;
  correctCount: number;
  totalDamage: number;
}

export interface PlayerSyncSnapshot {
  roomCode: string;
  status: BattleMatchStatus;
  teamSize: BattleTeamSize;
  winner: BattleSide | null;
  leftHp: number;
  rightHp: number;
  maxHp: number;
  leftName: string;
  rightName: string;
  leftFighterId: FighterId;
  rightFighterId: FighterId;
  leftQuestion: PublicBattleQuestion | null;
  rightQuestion: PublicBattleQuestion | null;
  questionsByPlayer: Record<string, PublicBattleQuestion>;
  playerStates: Record<string, PublicPlayerRuntimeState>;
  leftStunUntilMs: number;
  rightStunUntilMs: number;
  leftStunRemainingMs: number;
  rightStunRemainingMs: number;
  freezeUntilMs: number;
  freezeRemainingMs: number;
  lastUltimate?: ActiveUltimateBanner;
  leftCorrectCount: number;
  rightCorrectCount: number;
  summary?: BattleMatchSummary;
}

export type BattleWireEvent =
  | {
      type: 'join_request';
      playerId: string;
      name: string;
      side: BattleSide | 'auto';
      fighterId: FighterId;
    }
  | {
      type: 'leave_notice';
      playerId: string;
    }
  | {
      type: 'sync_request';
      playerId: string;
    }
  | {
      type: 'player_answer';
      playerId: string;
      questionIndex: number;
      choiceIndex: number;
    }
  | {
      type: 'host_ack';
      playerId: string;
      side: BattleSide;
      fighterId: FighterId;
      snapshot: PlayerSyncSnapshot;
    }
  | {
      type: 'join_rejected';
      playerId: string;
      reason: string;
    }
  | {
      type: 'state_sync';
      snapshot: PlayerSyncSnapshot;
    }
  | {
      type: 'answer_result';
      playerId: string;
      side: BattleSide;
      questionIndex: number;
      isCorrect: boolean;
      correctIndex: 0 | 1 | 2 | 3;
      damage: number;
      isUltimate: boolean;
      isCritical?: boolean;
      stunMs: number;
      snapshot: PlayerSyncSnapshot;
    }
  | {
      type: 'match_end';
      summary: BattleMatchSummary;
    }
  | {
      type: 'host_closed';
      roomCode: string;
    }
  | ArcadeWireEvent;
