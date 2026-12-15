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
  type PublicPlayerRuntimeState,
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

/**
 * Scales team Max HP cleanly by team size:
 * - 1v1: 2,400 HP (exact 20 slow hits including Ultimates on 10th & 20th)
 * - Squad (2v2..10v10): 1,800 * teamSize so every match finishes in an exciting ~2-3 minutes
 */
export function getSideMaxHp(teamSize: BattleTeamSize): number {
  if (teamSize <= 1) return BATTLE_CONSTANTS.MAX_HP;
  return 1800 * teamSize;
}

/**
 * Scales the team Ultimate charge interval:
 * - 1v1: every 10 correct hits (10th, 20th)
 * - Squad: every 10 * teamSize team correct hits so every squad earns 1-2 epic Ultimate videos per match
 */
export function getUltimateInterval(teamSize: BattleTeamSize): number {
  return 10 * Math.max(1, teamSize);
}

function createInitialSideState(teamSize: BattleTeamSize): BattleSideState {
  const maxHp = getSideMaxHp(teamSize);
  return {
    hp: maxHp,
    maxHp,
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
      left: createInitialSideState(params.teamSize),
      right: createInitialSideState(params.teamSize),
    },
  };
}

export function setMatchTeamSize(
  state: BattleMatchState,
  teamSize: BattleTeamSize,
): BattleMatchState {
  if (state.status !== 'lobby') return state;
  return {
    ...state,
    teamSize,
    sides: {
      left: createInitialSideState(teamSize),
      right: createInitialSideState(teamSize),
    },
  };
}

export function getPlayersOnSide(state: BattleMatchState, side: BattleSide): BattlePlayer[] {
  return Object.values(state.players).filter((p) => p.side === side);
}

function resolveAutoSide(state: BattleMatchState): BattleSide | null {
  const leftCount = getPlayersOnSide(state, 'left').length;
  const rightCount = getPlayersOnSide(state, 'right').length;
  if (leftCount >= state.teamSize && rightCount >= state.teamSize) return null;
  if (leftCount <= rightCount && leftCount < state.teamSize) return 'left';
  if (rightCount < state.teamSize) return 'right';
  return 'left';
}

export function joinPlayer(
  state: BattleMatchState,
  input: {
    playerId: string;
    name: string;
    side: BattleSide | 'auto';
    fighterId: FighterId;
  },
): { state: BattleMatchState; ok: boolean; error?: string } {
  const cleanName = input.name.trim().slice(0, 20) || 'Player';
  const existing = state.players[input.playerId];

  // Idempotent reconnect for the same playerId (even mid-match)
  if (existing) {
    let targetSide: BattleSide = existing.side;
    if (state.status === 'lobby' && input.side !== 'auto' && input.side !== existing.side) {
      const targetCount = getPlayersOnSide(state, input.side).length;
      if (targetCount >= state.teamSize) {
        return { state, ok: false, error: 'TEAM_FULL' };
      }
      targetSide = input.side;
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

  const chosenSide =
    input.side === 'auto' ? resolveAutoSide(state) : input.side;

  if (!chosenSide) {
    return { state, ok: false, error: 'TEAM_FULL' };
  }

  const sidePlayers = getPlayersOnSide(state, chosenSide);
  if (sidePlayers.length >= state.teamSize) {
    return { state, ok: false, error: 'TEAM_FULL' };
  }

  const newPlayer: BattlePlayer = {
    playerId: input.playerId,
    name: cleanName,
    side: chosenSide,
    fighterId: input.fighterId,
    totalAnswered: 0,
    correctCount: 0,
    totalDamage: 0,
    maxCombo: 0,
    ultimatesLanded: 0,
    currentQuestionIndex: 0,
    questionStartedAtMs: 0,
    stunUntilMs: 0,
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
  const leftPlayers = getPlayersOnSide(state, 'left');
  const rightPlayers = getPlayersOnSide(state, 'right');
  if (leftPlayers.length === 0 || rightPlayers.length === 0) {
    return { state, ok: false, error: 'NEED_BOTH_SIDES' };
  }

  // Give each teammate a staggered starting offset in Squad mode so teammates don't get identical prompts simultaneously
  const resetPlayers: Record<string, BattlePlayer> = {};
  const assignOffsets = (sidePlayers: BattlePlayer[]) => {
    sidePlayers.forEach((p, idx) => {
      const startOffset = state.teamSize > 1 ? idx * 7 : 0;
      resetPlayers[p.playerId] = {
        ...p,
        totalAnswered: 0,
        correctCount: 0,
        totalDamage: 0,
        maxCombo: 0,
        ultimatesLanded: 0,
        currentQuestionIndex: startOffset,
        questionStartedAtMs: nowMs,
        stunUntilMs: 0,
      };
    });
  };
  assignOffsets(leftPlayers);
  assignOffsets(rightPlayers);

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
        left: { ...createInitialSideState(state.teamSize), questionStartedAtMs: nowMs },
        right: { ...createInitialSideState(state.teamSize), questionStartedAtMs: nowMs },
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
      currentQuestionIndex: 0,
      questionStartedAtMs: 0,
      stunUntilMs: 0,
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
      left: createInitialSideState(state.teamSize),
      right: createInitialSideState(state.teamSize),
    },
  };
}

function getOppositeSide(side: BattleSide): BattleSide {
  return side === 'left' ? 'right' : 'left';
}

export function isUltimateHitNumber(
  nextTeamCorrectCount: number,
  teamSize: BattleTeamSize = 1,
): boolean {
  if (nextTeamCorrectCount <= 0) return false;
  const interval = getUltimateInterval(teamSize);
  return nextTeamCorrectCount % interval === 0;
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

export function getPublicQuestionForPlayer(
  state: BattleMatchState,
  playerId: string,
): PublicBattleQuestion | null {
  if (state.status !== 'playing' || state.questions.length === 0) return null;
  const player = state.players[playerId];
  if (!player) return null;
  const sideState = state.sides[player.side];
  const question = state.questions[player.currentQuestionIndex % state.questions.length];
  if (!question) return null;

  return {
    id: question.id,
    questionIndex: player.currentQuestionIndex,
    prompt: question.prompt,
    promptLabel: question.promptLabel,
    stageNumber: question.stageNumber,
    choices: question.choices,
    isUltimateCharge: isUltimateHitNumber(sideState.correctCount + 1, state.teamSize),
  };
}

export function getPublicQuestionForSide(
  state: BattleMatchState,
  side: BattleSide,
): PublicBattleQuestion | null {
  if (state.status !== 'playing' || state.questions.length === 0) return null;
  const lead = getPlayersOnSide(state, side)[0];
  if (lead) {
    return getPublicQuestionForPlayer(state, lead.playerId);
  }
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
    isUltimateCharge: isUltimateHitNumber(sideState.correctCount + 1, state.teamSize),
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
  rng: () => number = Math.random,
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

  // Guard against Super Freeze, double-tap, stale question packets, or player stun
  if (input.nowMs < state.freezeUntilMs) {
    return { state, accepted: false };
  }
  if (input.questionIndex !== player.currentQuestionIndex) {
    return { state, accepted: false };
  }
  if (input.nowMs < player.stunUntilMs) {
    return { state, accepted: false };
  }

  const question = state.questions[player.currentQuestionIndex % state.questions.length];
  if (!question) {
    return { state, accepted: false };
  }

  const isCorrect = input.choiceIndex === question.correctIndex;
  const nextPlayerQuestionIndex = player.currentQuestionIndex + 1;

  if (!isCorrect) {
    const stunUntilMs = input.nowMs + BATTLE_CONSTANTS.STUN_MS;
    const nextSide: BattleSideState = {
      ...sideState,
      combo: state.teamSize === 1 ? 0 : sideState.combo, // In Squad Rush, 1 person's miss stuns only them instead of punishing 9 teammates' combo
      totalAnswered: sideState.totalAnswered + 1,
      currentQuestionIndex:
        state.teamSize === 1 ? nextPlayerQuestionIndex : sideState.currentQuestionIndex,
      questionStartedAtMs:
        state.teamSize === 1 ? stunUntilMs : sideState.questionStartedAtMs,
      stunUntilMs: state.teamSize === 1 ? stunUntilMs : sideState.stunUntilMs,
    };
    const nextPlayer: BattlePlayer = {
      ...player,
      totalAnswered: player.totalAnswered + 1,
      currentQuestionIndex: nextPlayerQuestionIndex,
      questionStartedAtMs: stunUntilMs,
      stunUntilMs,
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

  const elapsedMs = Math.max(0, input.nowMs - player.questionStartedAtMs);
  const speedBonus = computeSpeedBonus(elapsedMs);
  const nextCorrectCount = sideState.correctCount + 1;
  const isUltimate = isUltimateHitNumber(nextCorrectCount, state.teamSize);
  // Ultimate scales cleanly with teamSize (1v1 => 3x = 300, 10v10 => 30x = 3000 = ~16.7% of 18,000 HP!)
  const multiplier = isUltimate ? BATTLE_CONSTANTS.ULTIMATE_MULTIPLIER * state.teamSize : 1;
  let damage = (BATTLE_CONSTANTS.BASE_DAMAGE + speedBonus) * multiplier;
  // Ultimate Critical Hit! Higher comeback rate (55% vs 35%) when trailing in HP so a losing team can flip the game!
  let isCritical = false;
  if (isUltimate) {
    const critChance =
      sideState.hp < oppState.hp
        ? BATTLE_CONSTANTS.ULTIMATE_COMEBACK_CRIT_CHANCE
        : BATTLE_CONSTANTS.ULTIMATE_CRIT_CHANCE;
    if (rng() < critChance) {
      isCritical = true;
      damage = Math.round(damage * BATTLE_CONSTANTS.ULTIMATE_CRIT_MULTIPLIER);
    }
  }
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
    currentQuestionIndex:
      state.teamSize === 1 ? nextPlayerQuestionIndex : sideState.currentQuestionIndex + 1,
    questionStartedAtMs: nextQuestionClockMs,
    stunUntilMs: 0,
  };

  const nextDefenderSide: BattleSideState = {
    ...oppState,
    hp: defenderHpAfter,
    questionStartedAtMs: isUltimate
      ? Math.max(oppState.questionStartedAtMs, nextFreezeUntilMs)
      : oppState.questionStartedAtMs,
  };

  // Shift every player's question clock past Super Freeze so nobody loses speed bonus during the video!
  const nextPlayers: Record<string, BattlePlayer> = {};
  for (const [id, p] of Object.entries(state.players)) {
    if (id === player.playerId) {
      nextPlayers[id] = {
        ...p,
        totalAnswered: p.totalAnswered + 1,
        correctCount: p.correctCount + 1,
        totalDamage: p.totalDamage + damage,
        maxCombo: Math.max(p.maxCombo, nextCombo),
        ultimatesLanded: p.ultimatesLanded + (isUltimate ? 1 : 0),
        currentQuestionIndex: nextPlayerQuestionIndex,
        questionStartedAtMs: nextQuestionClockMs,
        stunUntilMs: 0,
      };
    } else {
      nextPlayers[id] = isUltimate
        ? { ...p, questionStartedAtMs: Math.max(p.questionStartedAtMs, nextFreezeUntilMs) }
        : p;
    }
  }

  const attackEvent: BattleAttackEvent = {
    id: `atk-${attackerSide}-${nextCorrectCount}-${input.nowMs}-${player.playerId.slice(-4)}`,
    attackerSide,
    defenderSide,
    playerId: player.playerId,
    playerName: player.name,
    fighterId: player.fighterId,
    damage,
    speedBonus,
    combo: nextCombo,
    isUltimate,
    isCritical,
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
            isCritical,
          }
        : state.lastUltimate,
      players: nextPlayers,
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
  const players = getPlayersOnSide(state, side)
    .map((p) => ({
      ...p,
      accuracyPercent: calcAccuracy(p.correctCount, p.totalAnswered),
    }))
    .sort((a, b) => b.totalDamage - a.totalDamage || b.correctCount - a.correctCount);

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

export function buildSyncSnapshot(
  state: BattleMatchState,
  nowMs: number = Date.now(),
): PlayerSyncSnapshot {
  const leftLead = getPlayersOnSide(state, 'left')[0];
  const rightLead = getPlayersOnSide(state, 'right')[0];

  const questionsByPlayer: Record<string, PublicBattleQuestion> = {};
  const playerStates: Record<string, PublicPlayerRuntimeState> = {};

  for (const p of Object.values(state.players)) {
    playerStates[p.playerId] = {
      playerId: p.playerId,
      name: p.name,
      side: p.side,
      fighterId: p.fighterId,
      currentQuestionIndex: p.currentQuestionIndex,
      stunUntilMs: p.stunUntilMs,
      stunRemainingMs: Math.max(0, p.stunUntilMs - nowMs),
      totalAnswered: p.totalAnswered,
      correctCount: p.correctCount,
      totalDamage: p.totalDamage,
    };
    const pq = getPublicQuestionForPlayer(state, p.playerId);
    if (pq) {
      questionsByPlayer[p.playerId] = pq;
    }
  }

  return {
    roomCode: state.roomCode,
    status: state.status,
    teamSize: state.teamSize,
    winner: state.winner,
    leftHp: state.sides.left.hp,
    rightHp: state.sides.right.hp,
    maxHp: state.sides.left.maxHp,
    leftName: leftLead?.name || 'Team 1',
    rightName: rightLead?.name || 'Team 2',
    leftFighterId: leftLead?.fighterId || 'striker',
    rightFighterId: rightLead?.fighterId || 'brawler',
    leftQuestion: getPublicQuestionForSide(state, 'left'),
    rightQuestion: getPublicQuestionForSide(state, 'right'),
    questionsByPlayer,
    playerStates,
    leftStunUntilMs: state.sides.left.stunUntilMs,
    rightStunUntilMs: state.sides.right.stunUntilMs,
    leftStunRemainingMs: Math.max(0, state.sides.left.stunUntilMs - nowMs),
    rightStunRemainingMs: Math.max(0, state.sides.right.stunUntilMs - nowMs),
    freezeUntilMs: state.freezeUntilMs,
    freezeRemainingMs: Math.max(0, state.freezeUntilMs - nowMs),
    lastUltimate: state.lastUltimate,
    leftCorrectCount: state.sides.left.correctCount,
    rightCorrectCount: state.sides.right.correctCount,
    summary: state.status === 'finished' ? computeMatchSummary(state) : undefined,
  };
}
