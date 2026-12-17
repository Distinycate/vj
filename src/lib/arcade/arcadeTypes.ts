import type {
  BattleQuestion,
  FighterId,
  PublicBattleQuestion,
} from '../battle/battleTypes.ts';

export type ArcadeGameMode = 'battle' | 'boss-raid' | 'bomb-pass' | 'survival';

// ── 🐉 BOSS RAID (Co-op 30–40 Players vs Giant Boss) ─────────────────────────
export type BossRaidDifficulty =
  | 'easy'
  | 'normal'
  | 'hard'
  | 'kru-chon'
  | 'kru-james'
  | 'kru-jin'
  | 'kru-bee'
  | 'kru-tae';
export type BossPhase = 1 | 2 | 3;

export type BossDisruptionType =
  | 'half-screen'
  | 'shrink'
  | 'blur'
  | 'freeze-lock'
  | 'moving-choices'
  // Special Teacher Boss Skills (Boss Raid exclusive)
  | 'cane-split'
  | 'chicken-swarm'
  | 'trash-storm'
  | 'teacher-shout'
  | 'white-mist'
  | 'choice-swap'
  | 'strobe-blink'
  | 'micro-q-mega-a'
  | 'ice-slow-next'
  | 'fire-burn-prompt'
  | 'wind-swing'
  | 'earth-bury';

export interface BossPendingSkill {
  type: BossDisruptionType;
  nameEn: string;
  nameTh: string;
  startedAtMs: number;
  firesAtMs: number;
}

export interface BossPendingSkillSnapshot {
  type: BossDisruptionType;
  nameEn: string;
  nameTh: string;
  remainingMs: number;
  durationMs: number;
}

export interface BossActiveSkill {
  type: BossDisruptionType;
  nameEn: string;
  nameTh: string;
  targetPlayerIds: string[];
  targetPlayerNames: string[];
  startedAtMs: number;
  expiresAtMs: number;
}

export interface BossActiveSkillSnapshot {
  type: BossDisruptionType;
  nameEn: string;
  nameTh: string;
  targetPlayerIds: string[];
  targetPlayerNames: string[];
  remainingMs: number;
  durationMs: number;
}

export interface BossRaidAward {
  id: 'mvp' | 'sharpshooter' | 'combo_master' | 'team_guardian' | 'ultimate_hero';
  titleEn: string;
  titleTh: string;
  playerId: string;
  playerName: string;
  fighterId: FighterId;
  statLabel: string;
}

export interface BossRaidPlayer {
  playerId: string;
  name: string;
  fighterId: FighterId;
  totalAnswered: number;
  correctCount: number;
  totalDamage: number;
  shieldHits: number;
  combo: number;
  maxCombo: number;
  ultContributions: number;
  currentQuestionIndex: number;
  questionStartedAtMs: number;
  stunUntilMs: number;
}

export interface BossRaidState {
  roomCode: string;
  status: 'lobby' | 'playing' | 'victory' | 'defeat';
  difficulty: BossRaidDifficulty;
  durationMs: number;
  bossName: string;
  bossHp: number;
  bossMaxHp: number;
  bossPhase: BossPhase;
  /** Active Boss Shield (>0 means boss is shielded; breaking it stuns boss for 2x damage!) */
  shieldHp: number;
  shieldMaxHp: number;
  shieldExpiresAtMs: number;
  nextShieldAtMs: number;
  /** 2x damage vulnerability window after breaking Boss Shield */
  vulnerableUntilMs: number;
  /** 2.2s Boss Skill Telegraph before activeSkill triggers */
  pendingSkill: BossPendingSkill | null;
  /** Active Boss Disruption Skill affecting student phones (half-screen / shrink / blur / freeze-lock / moving-choices) */
  activeSkill: BossActiveSkill | null;
  nextSkillAtMs: number;
  skillCursor: number;
  /** Classroom-wide consecutive hit streak */
  classCombo: number;
  maxClassCombo: number;
  /** Team Ultimate gauge (fills with every correct answer across the whole class!) */
  teamUltHits: number;
  teamUltTarget: number;
  ultimatesTriggered: number;
  startedAtMs: number | null;
  endsAtMs: number | null;
  finishedAtMs: number | null;
  questions: BattleQuestion[];
  players: Record<string, BossRaidPlayer>;
}

export interface BossRaidLeaderboardEntry {
  playerId: string;
  name: string;
  fighterId: FighterId;
  totalDamage: number;
  correctCount: number;
  totalAnswered: number;
  accuracyPercent: number;
  combo: number;
  maxCombo: number;
  shieldHits: number;
  ultContributions: number;
}

export interface BossRaidHudSnapshot {
  roomCode: string;
  status: BossRaidState['status'];
  difficulty: BossRaidDifficulty;
  bossName: string;
  bossHp: number;
  bossMaxHp: number;
  bossPhase: BossPhase;
  shieldHp: number;
  shieldMaxHp: number;
  shieldRemainingMs: number;
  vulnerableRemainingMs: number;
  pendingSkill: BossPendingSkillSnapshot | null;
  activeSkill: BossActiveSkillSnapshot | null;
  classCombo: number;
  maxClassCombo: number;
  teamUltHits: number;
  teamUltTarget: number;
  ultimatesTriggered: number;
  timeRemainingMs: number;
  playerCount: number;
  topPlayers: BossRaidLeaderboardEntry[];
  allPlayersSummary?: BossRaidLeaderboardEntry[];
  awards?: BossRaidAward[];
}

// ── 💣 BOMB PASS (Hot Potato Time-Bomb Survival) ─────────────────────────────
export interface BombPassPlayer {
  playerId: string;
  name: string;
  fighterId: FighterId;
  alive: boolean;
  eliminatedOrder: number | null;
  passesMade: number;
  totalAnswered: number;
  correctCount: number;
}

export interface BombPassState {
  roomCode: string;
  status: 'lobby' | 'playing' | 'finished';
  initialFuseMs: number;
  roundNumber: number;
  holderPlayerId: string | null;
  bombDurationMs: number;
  bombExpiresAtMs: number;
  currentQuestionIndex: number;
  winnerPlayerId: string | null;
  lastEventText: string;
  lastThrowWasCritical?: boolean;
  questions: BattleQuestion[];
  players: Record<string, BombPassPlayer>;
}

export interface BombPassSnapshot {
  roomCode: string;
  status: BombPassState['status'];
  initialFuseMs: number;
  roundNumber: number;
  holderPlayerId: string | null;
  holderName: string | null;
  bombDurationMs: number;
  bombRemainingMs: number;
  aliveCount: number;
  totalCount: number;
  winnerPlayerId: string | null;
  winnerName: string | null;
  lastEventText: string;
  lastThrowWasCritical?: boolean;
  activeQuestion: PublicBattleQuestion | null;
  players: Array<BombPassPlayer & { accuracyPercent: number }>;
}

// ── ❤️ SURVIVAL KNOCKOUT (Squid Game 3-Heart Sync Quiz) ──────────────────────
export interface SurvivalPlayer {
  playerId: string;
  name: string;
  fighterId: FighterId;
  hearts: number;
  maxHearts: number;
  alive: boolean;
  eliminatedAtRound: number | null;
  streak: number;
  totalAnswered: number;
  correctCount: number;
}

export type SurvivalHeartPreset = 3 | 5 | 10;

export interface SurvivalState {
  roomCode: string;
  status: 'lobby' | 'question' | 'reveal' | 'finished';
  startingHearts: SurvivalHeartPreset;
  baseRoundDurationMs: number;
  roundNumber: number;
  roundDurationMs: number;
  roundEndsAtMs: number;
  currentQuestionIndex: number;
  answersThisRound: Record<string, number>;
  lastRoundCorrectIndex: 0 | 1 | 2 | 3 | null;
  lastRoundEliminatedNames: string[];
  lastRoundMiracleNames: string[];
  lastRoundRevivedAll: boolean;
  championPlayerIds: string[];
  questions: BattleQuestion[];
  players: Record<string, SurvivalPlayer>;
}

export interface SurvivalSnapshot {
  roomCode: string;
  status: SurvivalState['status'];
  startingHearts: SurvivalHeartPreset;
  baseRoundDurationMs: number;
  roundNumber: number;
  roundDurationMs: number;
  roundRemainingMs: number;
  aliveCount: number;
  totalCount: number;
  answeredCount: number;
  currentQuestion: PublicBattleQuestion | null;
  lastRoundCorrectIndex: 0 | 1 | 2 | 3 | null;
  lastRoundCorrectText: string | null;
  lastRoundEliminatedNames: string[];
  lastRoundMiracleNames: string[];
  lastRoundRevivedAll: boolean;
  championPlayerIds: string[];
  players: Array<SurvivalPlayer & { accuracyPercent: number }>;
}

// ── Unified Arcade Wire Events (sent over the same live-battle:<ROOM> channel) ──
export type ArcadeWireEvent =
  | {
      type: 'arcade_ack';
      gameMode: Exclude<ArcadeGameMode, 'battle'>;
      playerId: string;
      raidHud?: BossRaidHudSnapshot;
      raidQuestion?: PublicBattleQuestion | null;
      bombSnap?: BombPassSnapshot;
      survivalSnap?: SurvivalSnapshot;
    }
  | {
      type: 'raid_hud_sync';
      hud: BossRaidHudSnapshot;
      /** Initial question map sent once on match start so all phones get their opening prompt immediately */
      initialQuestions?: Record<string, PublicBattleQuestion>;
    }
  | {
      type: 'raid_answer_ack';
      playerId: string;
      isCorrect: boolean;
      damage: number;
      isCritical?: boolean;
      isShieldBreak: boolean;
      isTeamUltimate: boolean;
      stunRemainingMs: number;
      /** Optional Frost Delay before the next question becomes answerable (Final Boss Kru Tae Ice Skill) */
      nextQuestionDelayMs?: number;
      /** Optional HP healed by Boss on wrong answer (Final Boss Kru Tae Lifesteal Passive) */
      bossHealedHp?: number;
      nextQuestion: PublicBattleQuestion | null;
    }
  | {
      type: 'bomb_sync';
      snap: BombPassSnapshot;
      eventKind?: 'pass' | 'wrong' | 'explode' | 'start' | 'end';
    }
  | {
      type: 'survival_sync';
      snap: SurvivalSnapshot;
    };
