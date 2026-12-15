import test from 'node:test';
import assert from 'node:assert/strict';
import type { BattleQuestion } from '../battle/battleTypes.ts';
import {
  advanceSurvivalRound,
  buildSurvivalSnapshot,
  createInitialSurvivalState,
  getSurvivalRoundDurationMs,
  joinSurvivalPlayer,
  resolveSurvivalRound,
  setSurvivalConfig,
  startSurvival,
  submitSurvivalAnswer,
} from './survivalEngine.ts';

function makeQs(n = 12): BattleQuestion[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `sq-${i}`,
    prompt: `w_${i}`,
    promptLabel: 'แปลความหมายคำนี้',
    stageNumber: 1,
    choices: ['a', 'b', 'c', 'd'] as [string, string, string, string],
    correctIndex: (i % 4) as 0 | 1 | 2 | 3,
  }));
}

test('1. Survival shrinks round timers (10s -> 7s -> 5s) and deducts hearts on wrong/timeout until 1 champion remains', () => {
  assert.equal(getSurvivalRoundDurationMs(1), 10_000);
  assert.equal(getSurvivalRoundDurationMs(4), 7_000);
  assert.equal(getSurvivalRoundDurationMs(7), 5_000);

  let st = createInitialSurvivalState({ roomCode: 'SV1234', questions: makeQs() });
  st = joinSurvivalPlayer(st, { playerId: 'p1', name: 'Champ', fighterId: 'striker' }).state;
  st = joinSurvivalPlayer(st, { playerId: 'p2', name: 'Rival', fighterId: 'ninja' }).state;
  st = startSurvival(st, 10_000).state;

  // 3 rounds: p1 answers right, p2 misses/times out -> p2 loses 3 hearts -> p1 wins!
  let clock = 10_000;
  for (let r = 0; r < 3; r++) {
    const q = st.questions[st.currentQuestionIndex];
    const sub1 = submitSurvivalAnswer(st, {
      playerId: 'p1',
      questionIndex: st.currentQuestionIndex,
      choiceIndex: q.correctIndex,
      nowMs: clock + 1_000,
    });
    assert.equal(sub1.accepted, true);
    // Duplicate submission rejected
    const dup = submitSurvivalAnswer(sub1.state, {
      playerId: 'p1',
      questionIndex: st.currentQuestionIndex,
      choiceIndex: q.correctIndex,
      nowMs: clock + 1_200,
    });
    assert.equal(dup.accepted, false);

    st = resolveSurvivalRound(sub1.state);
    if (r < 2) {
      assert.equal(st.status, 'reveal');
      assert.equal(st.players.p2.hearts, 2 - r);
      clock += 12_000;
      st = advanceSurvivalRound(st, clock);
    }
  }

  assert.equal(st.status, 'finished');
  assert.deepEqual(st.championPlayerIds, ['p1']);
  const snap = buildSurvivalSnapshot(st, clock);
  assert.equal(snap.aliveCount, 1);
});

test('2. Sudden Death Revive prevents 0-winner wipeout when all finalists miss simultaneously', () => {
  let st = createInitialSurvivalState({ roomCode: 'SV9999', questions: makeQs() });
  st = joinSurvivalPlayer(st, { playerId: 'p1', name: 'A', fighterId: 'striker' }).state;
  st = joinSurvivalPlayer(st, { playerId: 'p2', name: 'B', fighterId: 'brawler' }).state;
  st = startSurvival(st, 10_000).state;

  // Both miss 3 rounds in a row -> on round 3 both hit 0 hearts -> Sudden Death Revive restores both to 1 heart!
  let clock = 10_000;
  for (let r = 0; r < 3; r++) {
    st = resolveSurvivalRound(st);
    if (r < 2) {
      clock += 12_000;
      st = advanceSurvivalRound(st, clock);
    }
  }

  assert.equal(st.status, 'reveal');
  assert.equal(st.lastRoundRevivedAll, true);
  assert.equal(st.players.p1.alive, true);
  assert.equal(st.players.p2.alive, true);
  assert.equal(st.players.p1.hearts, 1);
  assert.equal(st.players.p2.hearts, 1);
});

test('3. Survival supports configurable starting hearts (3/5/10) and base round timer (10s/15s/20s/30s)', () => {
  let st = createInitialSurvivalState({ roomCode: 'SV5555', questions: makeQs() });
  st = joinSurvivalPlayer(st, { playerId: 'p1', name: 'A', fighterId: 'striker' }).state;
  st = setSurvivalConfig(st, { startingHearts: 10, baseRoundDurationMs: 20_000 });
  assert.equal(st.startingHearts, 10);
  assert.equal(st.players.p1.hearts, 10);
  assert.equal(st.players.p1.maxHearts, 10);
  assert.equal(st.baseRoundDurationMs, 20_000);
  assert.equal(getSurvivalRoundDurationMs(1, 20_000), 20_000);
  assert.equal(getSurvivalRoundDurationMs(4, 20_000), 14_000);
  assert.equal(getSurvivalRoundDurationMs(7, 20_000), 10_000);

  const started = startSurvival(st, 5_000).state;
  assert.equal(started.roundDurationMs, 20_000);
  assert.equal(started.players.p1.hearts, 10);
});
