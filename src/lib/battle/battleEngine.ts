import {
  BATTLE_CONSTANTS,
  type BattleAttackEvent,
  type BattleMatchState,
  type BattleMatchSummary,
  type BattlePlayer,
  type BattleQuestion,
  type BattleSide,
  type BattleSideState,
  type BattleSideSummary,
  type BattleTeamSize,
  type FighterId,
  type PlayerSyncSnapshot,
  type PublicBattleQuestion,
} from './battleTypes.ts';

const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function normalizeRoomCode(raw: string): string {
  return String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
}

export function createRoomCode(rng: () => number = Math.random): string {
  let code = '';
  for (let i = 0; i < 6; i++) {
    const idx = Math.floor(rng() * ROOM_CODE_ALPHABET.length);
    code += ROOM_CODE_ALPHABET[idx % ROOM_CODE_ALPHABET.length];
  }
  return code;
}

function createInitialSideState(): BattleSideState {
  return {
    hp: BATTLE_CONSTANTS.MAX_HP,
    maxHp: BATTLE_CONSTANTS.MAX_HP,
    combo: 0,
    maxCombo: 0,
    totalAnswered: 0,
    correctCount: 0,
    totalDamage: 0,
    ultimatesLanded: 0,
    currentQuestionIndex: 0,
    questionStartedAtMs: 0,
    stunUntilMs: 0,
  };
}

export function createInitialMatchState(params: {
  roomCode: string;
  teamSize: BattleTeamSize;
  questions: BattleQuestion[];
}): BattleMatchState {
  return {
    roomCode: normalizeRoomCode(params.roomCode),
    teamSize: params.teamSize,
    status: 'lobby',
    winner: null,
    startedAtMs: null,
    finishedAtMs: null,
    freezeUntilMs: 0,
    questions: params.questions,
    players: {},
    sides: {
      left: createInitialSideState(),
      right: createInitialSideState(),
    },
  };
}

export function getPlayersOnSide(state: BattleMatchState, side: BattleSide): BattlePlayer[] {
  return Object.values(state.players).filter((p) => p.side === side);
}

export function joinPlayer(
  state: BattleMatchState,
  input: {
    playerId: string;
    name: string;
    side: BattleSide;
    fighterId: FighterId;
  },
): { state: BattleMatchState; ok: boolean; error?: string } {
  const cleanName = input.name.trim().slice(0, 20) || 'Player';
  const existing = state.players[input.playerId];

  // Idempotent reconnect for the same playerId (even mid-match)
  if (existing) {
    const targetSide = state.status === 'lobby' ? input.side : existing.side;
    if (targetSide !== existing.side) {
      const targetCount = getPlayersOnSide(state, targetSide).length;
      if (targetCount >= state.teamSize) {
        return { state, ok: false, error: 'TEAM_FULL' };
      }
    }
    return {
      ok: true,
      state: {
        ...state,
        players: {
          ...state.players,
          [input.playerId]: {
            ...existing,
            name: cleanName,
            side: targetSide,
            fighterId: state.status === 'lobby' ? input.fighterId : existing.fighterId,
          },
        },
      },
    };
  }

  if (state.status !== 'lobby') {
    return { state, ok: false, error: 'MATCH_IN_PROGRESS' };
  }

  const sidePlayers = getPlayersOnSide(state, input.side);
  if (sidePlayers.length >= state.teamSize) {
    return { state, ok: false, error: 'TEAM_FULL' };
  }

  const newPlayer: BattlePlayer = {
    playerId: input.playerId,
    name: cleanName,
    side: input.side,
    fighterId: input.fighterId,
    totalAnswered: 0,
    correctCount: 0,
    totalDamage: 0,
    maxCombo: 0,
    ultimatesLanded: 0,
  };

  return {
    ok: true,
    state: {
      ...state,
      players: {
        ...state.players,
        [input.playerId]: newPlayer,
      },
    },
  };
}

export function leavePlayer(state: BattleMatchState, playerId: string): BattleMatchState {
  if (!state.players[playerId]) return state;
  const nextPlayers = { ...state.players };
  delete nextPlayers[playerId];
  return {
    ...state,
    players: nextPlayers,
  };
}

export function startMatch(
  state: BattleMatchState,
  nowMs: number,
): { state: BattleMatchState; ok: boolean; error?: string } {
  if (state.questions.length === 0) {
    return { state, ok: false, error: 'NO_QUESTIONS' };
  }
  const leftCount = getPlayersOnSide(state, 'left').length;
  const rightCount = getPlayersOnSide(state, 'right').length;
  if (leftCount === 0 || rightCount === 0) {
    return { state, ok: false, error: 'NEED_BOTH_SIDES' };
  }

  const resetPlayers: Record<string, BattlePlayer> = {};
  for (const [id, p] of Object.entries(state.players)) {
    resetPlayers[id] = {
      ...p,
      totalAnswered: 0,
      correctCount: 0,
      totalDamage: 0,
      maxCombo: 0,
      ultimatesLanded: 0,
    };
  }

  return {
    ok: true,
    state: {
      ...state,
      status: 'playing',
      winner: null,
      startedAtMs: nowMs,
      finishedAtMs: null,
      freezeUntilMs: 0,
      lastUltimate: undefined,
      players: resetPlayers,
      sides: {
        left: { ...createInitialSideState(), questionStartedAtMs: nowMs },
        right: { ...createInitialSideState(), questionStartedAtMs: nowMs },
      },
    },
  };
}

export function resetForRematch(
  state: BattleMatchState,
  freshQuestions: BattleQuestion[],
): BattleMatchState {
  const resetPlayers: Record<string, BattlePlayer> = {};
  for (const [id, p] of Object.entries(state.players)) {
    resetPlayers[id] = {
      ...p,
      totalAnswered: 0,
      correctCount: 0,
      totalDamage: 0,
      maxCombo: 0,
      ultimatesLanded: 0,
    };
  }

  return {
    ...state,
    status: 'lobby',
    winner: null,
    startedAtMs: null,
    finishedAtMs: null,
    freezeUntilMs: 0,
    lastUltimate: undefined,
    questions: freshQuestions.length > 0 ? freshQuestions : state.questions,
    players: resetPlayers,
    sides: {
      left: createInitialSideState(),
      right: createInitialSideState(),
    },
  };
}

function getOppositeSide(side: BattleSide): BattleSide {
  return side === 'left' ? 'right' : 'left';
}

function isUltimateHitNumber(nextCorrectCount: number): boolean {
  return (BATTLE_CONSTANTS.ULTIMATE_MILESTONES as readonly number[]).includes(nextCorrectCount);
}

function computeSpeedBonus(elapsedMs: number): number {
  if (elapsedMs <= BATTLE_CONSTANTS.SPEED_BONUS_FAST_MS) {
    return BATTLE_CONSTANTS.SPEED_BONUS_FAST;
  }
  if (elapsedMs <= BATTLE_CONSTANTS.SPEED_BONUS_MID_MS) {
    return BATTLE_CONSTANTS.SPEED_BONUS_MID;
  }
  return 0;
}

export function getPublicQuestionForSide(
  state: BattleMatchState,
  side: BattleSide,
): PublicBattleQuestion | null {
  if (state.status !== 'playing' || state.questions.length === 0) return null;
  const sideState = state.sides[side];
  const question = state.questions[sideState.currentQuestionIndex % state.questions.length];
  if (!question) return null;

  return {
    id: question.id,
    questionIndex: sideState.currentQuestionIndex,
    prompt: question.prompt,
    promptLabel: question.promptLabel,
    stageNumber: question.stageNumber,
    choices: question.choices,
    isUltimateCharge: isUltimateHitNumber(sideState.correctCount + 1),
  };
}

export function applyAnswer(
  state: BattleMatchState,
  input: {
    playerId: string;
    questionIndex: number;
    choiceIndex: number;
    nowMs: number;
  },
): {
  state: BattleMatchState;
  accepted: boolean;
  isCorrect?: boolean;
  correctIndex?: 0 | 1 | 2 | 3;
  stunUntilMs?: number;
  attackEvent?: BattleAttackEvent;
} {
  if (state.status !== 'playing' || state.questions.length === 0) {
    return { state, accepted: false };
  }

  const player = state.players[input.playerId];
  if (!player) {
    return { state, accepted: false };
  }

  if (!Number.isInteger(input.choiceIndex) || input.choiceIndex < 0 || input.choiceIndex > 3) {
    return { state, accepted: false };
  }

  const attackerSide = player.side;
  const defenderSide = getOppositeSide(attackerSide);
  const sideState = state.sides[attackerSide];
  const oppState = state.sides[defenderSide];

  // Guard against double-tap, stale question packets, Super Freeze, or answering while stunned
  if (input.nowMs < state.freezeUntilMs) {
    return { state, accepted: false };
  }
  if (input.questionIndex !== sideState.currentQuestionIndex) {
    return { state, accepted: false };
  }
  if (input.nowMs < sideState.stunUntilMs) {
    return { state, accepted: false };
  }

  const question = state.questions[sideState.currentQuestionIndex % state.questions.length];
  if (!question) {
    return { state, accepted: false };
  }

  const isCorrect = input.choiceIndex === question.correctIndex;
  const nextQuestionIndex = sideState.currentQuestionIndex + 1;

  if (!isCorrect) {
    const stunUntilMs = input.nowMs + BATTLE_CONSTANTS.STUN_MS;
    const nextSide: BattleSideState = {
      ...sideState,
      combo: 0,
      totalAnswered: sideState.totalAnswered + 1,
      currentQuestionIndex: nextQuestionIndex,
      questionStartedAtMs: stunUntilMs,
      stunUntilMs,
    };
    const nextPlayer: BattlePlayer = {
      ...player,
      totalAnswered: player.totalAnswered + 1,
    };
    return {
      accepted: true,
      isCorrect: false,
      correctIndex: question.correctIndex,
      stunUntilMs,
      state: {
        ...state,
        players: {
          ...state.players,
          [player.playerId]: nextPlayer,
        },
        sides: {
          ...state.sides,
          [attackerSide]: nextSide,
        },
      },
    };
  }

  const elapsedMs = Math.max(0, input.nowMs - sideState.questionStartedAtMs);
  const speedBonus = computeSpeedBonus(elapsedMs);
  const nextCorrectCount = sideState.correctCount + 1;
  const isUltimate = isUltimateHitNumber(nextCorrectCount);
  const multiplier = isUltimate ? BATTLE_CONSTANTS.ULTIMATE_MULTIPLIER : 1;
  const damage = (BATTLE_CONSTANTS.BASE_DAMAGE + speedBonus) * multiplier;
  const defenderHpAfter = Math.max(0, oppState.hp - damage);
  const isKo = defenderHpAfter === 0;

  const nextCombo = sideState.combo + 1;
  const nextSideMaxCombo = Math.max(sideState.maxCombo, nextCombo);
  const nextFreezeUntilMs = isUltimate
    ? input.nowMs + BATTLE_CONSTANTS.ULTIMATE_CUTSCENE_MS
    : state.freezeUntilMs;
  const nextQuestionClockMs = isUltimate ? nextFreezeUntilMs : input.nowMs;

  const nextAttackerSide: BattleSideState = {
    ...sideState,
    combo: nextCombo,
    maxCombo: nextSideMaxCombo,
    totalAnswered: sideState.totalAnswered + 1,
    correctCount: nextCorrectCount,
    totalDamage: sideState.totalDamage + damage,
    ultimatesLanded: sideState.ultimatesLanded + (isUltimate ? 1 : 0),
    currentQuestionIndex: nextQuestionIndex,
    questionStartedAtMs: nextQuestionClockMs,
    stunUntilMs: 0,
  };

  const nextDefenderSide: BattleSideState = {
    ...oppState,
    hp: defenderHpAfter,
    // Shift defender question clock after 5s Super Freeze so speed bonus stays fair
    questionStartedAtMs: isUltimate
      ? Math.max(oppState.questionStartedAtMs, nextFreezeUntilMs)
      : oppState.questionStartedAtMs,
  };

  const nextPlayer: BattlePlayer = {
    ...player,
    totalAnswered: player.totalAnswered + 1,
    correctCount: player.correctCount + 1,
    totalDamage: player.totalDamage + damage,
    maxCombo: Math.max(player.maxCombo, nextCombo),
    ultimatesLanded: player.ultimatesLanded + (isUltimate ? 1 : 0),
  };

  const attackEvent: BattleAttackEvent = {
    id: `atk-${attackerSide}-${nextQuestionIndex}-${input.nowMs}`,
    attackerSide,
    defenderSide,
    playerId: player.playerId,
    playerName: player.name,
    fighterId: player.fighterId,
    damage,
    speedBonus,
    combo: nextCombo,
    isUltimate,
    isKo,
    defenderHpAfter,
    timestampMs: input.nowMs,
  };

  return {
    accepted: true,
    isCorrect: true,
    correctIndex: question.correctIndex,
    attackEvent,
    state: {
      ...state,
      status: isKo ? 'finished' : 'playing',
      winner: isKo ? attackerSide : null,
      finishedAtMs: isKo ? input.nowMs : null,
      freezeUntilMs: nextFreezeUntilMs,
      lastUltimate: isUltimate
        ? {
            id: attackEvent.id,
            attackerSide,
            playerName: player.name,
            fighterId: player.fighterId,
            damage,
          }
        : state.lastUltimate,
      players: {
        ...state.players,
        [player.playerId]: nextPlayer,
      },
      sides: {
        left: attackerSide === 'left' ? nextAttackerSide : nextDefenderSide,
        right: attackerSide === 'right' ? nextAttackerSide : nextDefenderSide,
      },
    },
  };
}

function calcAccuracy(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

function buildSideSummary(state: BattleMatchState, side: BattleSide): BattleSideSummary {
  const sideState = state.sides[side];
  const players = getPlayersOnSide(state, side).map((p) => ({
    ...p,
    accuracyPercent: calcAccuracy(p.correctCount, p.totalAnswered),
  }));

  return {
    side,
    hpRemaining: sideState.hp,
    maxHp: sideState.maxHp,
    totalAnswered: sideState.totalAnswered,
    correctCount: sideState.correctCount,
    accuracyPercent: calcAccuracy(sideState.correctCount, sideState.totalAnswered),
    totalDamage: sideState.totalDamage,
    maxCombo: sideState.maxCombo,
    ultimatesLanded: sideState.ultimatesLanded,
    players,
  };
}

export function computeMatchSummary(state: BattleMatchState): BattleMatchSummary {
  const durationMs =
    state.startedAtMs && state.finishedAtMs
      ? Math.max(0, state.finishedAtMs - state.startedAtMs)
      : 0;

  return {
    roomCode: state.roomCode,
    winner: state.winner,
    durationSeconds: Math.round(durationMs / 1000),
    left: buildSideSummary(state, 'left'),
    right: buildSideSummary(state, 'right'),
  };
}

export function buildSyncSnapshot(state: BattleMatchState): PlayerSyncSnapshot {
  const leftLead = getPlayersOnSide(state, 'left')[0];
  const rightLead = getPlayersOnSide(state, 'right')[0];

  return {
    roomCode: state.roomCode,
    status: state.status,
    teamSize: state.teamSize,
    winner: state.winner,
    leftHp: state.sides.left.hp,
    rightHp: state.sides.right.hp,
    maxHp: state.sides.left.maxHp,
    leftName: leftLead?.name || 'Player 1',
    rightName: rightLead?.name || 'Player 2',
    leftFighterId: leftLead?.fighterId || 'striker',
    rightFighterId: rightLead?.fighterId || 'brawler',
    leftQuestion: getPublicQuestionForSide(state, 'left'),
    rightQuestion: getPublicQuestionForSide(state, 'right'),
    leftStunUntilMs: state.sides.left.stunUntilMs,
    rightStunUntilMs: state.sides.right.stunUntilMs,
    freezeUntilMs: state.freezeUntilMs,
    lastUltimate: state.lastUltimate,
    leftCorrectCount: state.sides.left.correctCount,
    rightCorrectCount: state.sides.right.correctCount,
    summary: state.status === 'finished' ? computeMatchSummary(state) : undefined,
  };
}
