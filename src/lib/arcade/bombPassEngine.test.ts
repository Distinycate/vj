import test from 'node:test';
import assert from 'node:assert/strict';
import type { BattleQuestion } from '../battle/battleTypes.ts';
import {
  BOMB_PASS_CONSTANTS,
  applyBombPassAnswer,
  buildBombPassSnapshot,
  createInitialBombPassState,
  forcePassBomb,
  getFuseDurationForRound,
  joinBombPassPlayer,
  setBombPassInitialFuse,
  startBombPass,
  tickBombPass,
} from './bombPassEngine.ts';

function makeQs(n = 10): BattleQuestion[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `bq-${i}`,
    prompt: `w_${i}`,
    promptLabel: 'แปลความหมายคำนี้',
    stageNumber: 1,
    choices: ['a', 'b', 'c', 'd'] as [string, string, string, string],
    correctIndex: (i % 4) as 0 | 1 | 2 | 3,
  }));
}

test('1. Bomb Pass never passes to self, shaves 1.5s on wrong answer, and explodes disconnected holder on timeout', () => {
  let st = createInitialBombPassState({ roomCode: 'BM1234', questions: makeQs() });
  st = joinBombPassPlayer(st, { playerId: 'p1', name: 'A', fighterId: 'striker' }).state;
  st = joinBombPassPlayer(st, { playerId: 'p2', name: 'B', fighterId: 'brawler' }).state;
  st = joinBombPassPlayer(st, { playerId: 'p3', name: 'C', fighterId: 'ninja' }).state;

  const started = startBombPass(st, 10_000, () => 0);
  assert.equal(started.ok, true);
  st = started.state;
  const firstHolder = st.holderPlayerId!;
  assert.equal(st.bombDurationMs, BOMB_PASS_CONSTANTS.INITIAL_FUSE_MS);

  // Wrong answer by holder reduces bombExpiresAtMs by 1500ms
  const wrongChoice = ((st.questions[0].correctIndex + 1) % 4) as 0 | 1 | 2 | 3;
  const wrongRes = applyBombPassAnswer(st, {
    playerId: firstHolder,
    questionIndex: 0,
    choiceIndex: wrongChoice,
    nowMs: 11_000,
  });
  assert.equal(wrongRes.accepted, true);
  assert.equal(wrongRes.isCorrect, false);
  assert.equal(wrongRes.state.bombExpiresAtMs, 20_000 - BOMB_PASS_CONSTANTS.WRONG_PENALTY_MS);
  st = wrongRes.state;

  // Correct answer passes bomb to a DIFFERENT alive player
  const correctRes = applyBombPassAnswer(
    st,
    {
      playerId: firstHolder,
      questionIndex: 1,
      choiceIndex: st.questions[1].correctIndex,
      nowMs: 12_000,
    },
    () => 0,
  );
  assert.equal(correctRes.accepted, true);
  assert.equal(correctRes.isCorrect, true);
  assert.notEqual(correctRes.state.holderPlayerId, firstHolder);
  st = correctRes.state;

  // Force Pass moves bomb immediately
  const beforeForce = st.holderPlayerId;
  st = forcePassBomb(st, 13_000, () => 0);
  assert.notEqual(st.holderPlayerId, beforeForce);

  // Timeout eliminates current holder & speeds up fuse on round 2
  const boom1 = tickBombPass(st, st.bombExpiresAtMs + 10, () => 0);
  assert.equal(boom1.exploded, true);
  assert.equal(boom1.state.roundNumber, 2);
  assert.equal(boom1.state.bombDurationMs, getFuseDurationForRound(2));
  assert.ok(boom1.state.bombDurationMs < BOMB_PASS_CONSTANTS.INITIAL_FUSE_MS);

  // Second explosion leaves 1 survivor -> finished!
  const boom2 = tickBombPass(boom1.state, boom1.state.bombExpiresAtMs + 10, () => 0);
  assert.equal(boom2.exploded, true);
  assert.equal(boom2.state.status, 'finished');
  assert.ok(boom2.state.winnerPlayerId);
  const snap = buildBombPassSnapshot(boom2.state, boom2.state.bombExpiresAtMs + 20);
  assert.equal(snap.aliveCount, 1);
  assert.equal(snap.winnerPlayerId, boom2.state.winnerPlayerId);
});

test('2. Bomb Pass supports configurable initial fuse timer', () => {
  let st = createInitialBombPassState({ roomCode: 'BM7777', questions: makeQs() });
  st = setBombPassInitialFuse(st, 15_000);
  st = joinBombPassPlayer(st, { playerId: 'p1', name: 'A', fighterId: 'striker' }).state;
  st = joinBombPassPlayer(st, { playerId: 'p2', name: 'B', fighterId: 'ninja' }).state;
  const started = startBombPass(st, 10_000, () => 0).state;
  assert.equal(started.initialFuseMs, 15_000);
  assert.equal(started.bombDurationMs, 15_000);
  assert.equal(started.bombExpiresAtMs, 25_000);
});
