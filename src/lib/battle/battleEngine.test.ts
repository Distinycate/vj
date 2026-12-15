import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BATTLE_CONSTANTS,
  FIGHTER_ROSTER,
  type BattleQuestion,
} from './battleTypes.ts';
import {
  normalizeRoomCode,
  createRoomCode,
  createInitialMatchState,
  setMatchTeamSize,
  joinPlayer,
  leavePlayer,
  startMatch,
  applyAnswer,
  buildSyncSnapshot,
  getPublicQuestionForPlayer,
  getPublicQuestionForSide,
  computeMatchSummary,
  getSideMaxHp,
  getUltimateInterval,
} from './battleEngine.ts';

function makeSampleQuestions(count = 25): BattleQuestion[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: `q-${idx + 1}`,
    prompt: `word_${idx + 1}`,
    promptLabel: 'แปลความหมายคำนี้',
    stageNumber: (idx % 10) + 1,
    choices: [
      `choice_${idx}_0`,
      `choice_${idx}_1`,
      `choice_${idx}_2`,
      `choice_${idx}_3`,
    ] as [string, string, string, string],
    correctIndex: (idx % 4) as 0 | 1 | 2 | 3,
  }));
}

function makePlaying1v1(questions = makeSampleQuestions(25), nowMs = 10_000) {
  let state = createInitialMatchState({
    roomCode: 'AB23CD',
    teamSize: 1,
    questions,
  });
  state = joinPlayer(state, {
    playerId: 'p1',
    name: 'Alice',
    side: 'left',
    fighterId: 'striker',
  }).state;
  state = joinPlayer(state, {
    playerId: 'p2',
    name: 'Bob',
    side: 'right',
    fighterId: 'brawler',
  }).state;
  const started = startMatch(state, nowMs);
  assert.equal(started.ok, true);
  return started.state;
}

test('1. Room code creation & normalization avoid ambiguous characters', () => {
  const code = createRoomCode();
  assert.equal(code.length, 6);
  assert.match(code, /^[A-HJ-NP-Z2-9]{6}$/);
  assert.equal(normalizeRoomCode(' ab-23 cd '), 'AB23CD');
});

test('2. Lobby join enforces teamSize capacity, allows idempotent reconnect, and supports leave', () => {
  const init = createInitialMatchState({
    roomCode: 'AB23CD',
    teamSize: 1,
    questions: makeSampleQuestions(10),
  });

  const j1 = joinPlayer(init, {
    playerId: 'p1',
    name: 'Alice',
    side: 'left',
    fighterId: 'striker',
  });
  assert.equal(j1.ok, true);

  // Same playerId reconnecting is idempotent
  const reconnect = joinPlayer(j1.state, {
    playerId: 'p1',
    name: 'Alice Updated',
    side: 'left',
    fighterId: 'ninja',
  });
  assert.equal(reconnect.ok, true);
  assert.equal(Object.keys(reconnect.state.players).length, 1);
  assert.equal(reconnect.state.players.p1.name, 'Alice Updated');

  // Different player trying to join full left side fails
  const overflow = joinPlayer(reconnect.state, {
    playerId: 'p3',
    name: 'Charlie',
    side: 'left',
    fighterId: 'knight',
  });
  assert.equal(overflow.ok, false);
  assert.equal(overflow.error, 'TEAM_FULL');

  // Cannot start until both sides have at least 1 player
  const badStart = startMatch(reconnect.state, 1000);
  assert.equal(badStart.ok, false);

  // Leave clears slot
  const afterLeave = leavePlayer(reconnect.state, 'p1');
  assert.equal(Object.keys(afterLeave.players).length, 0);
});

test('3. Damage calculation rewards speed (fast/mid/slow) and tracks combo', () => {
  let state = makePlaying1v1(makeSampleQuestions(25), 10_000);
  const q0 = state.questions[0];

  // Fast answer (1000ms <= 2000ms) => 100 + 20 = 120
  const r1 = applyAnswer(state, {
    playerId: 'p1',
    questionIndex: 0,
    choiceIndex: q0.correctIndex,
    nowMs: 11_000,
  });
  assert.equal(r1.accepted, true);
  assert.equal(r1.isCorrect, true);
  assert.equal(r1.attackEvent?.damage, BATTLE_CONSTANTS.BASE_DAMAGE + BATTLE_CONSTANTS.SPEED_BONUS_FAST);
  assert.equal(r1.attackEvent?.isUltimate, false);
  assert.equal(r1.state.sides.right.hp, BATTLE_CONSTANTS.MAX_HP - 120);
  assert.equal(r1.state.sides.left.combo, 1);

  // Mid answer (3000ms <= 4000ms) => 100 + 10 = 110
  state = r1.state;
  const q1 = state.questions[1];
  const r2 = applyAnswer(state, {
    playerId: 'p1',
    questionIndex: 1,
    choiceIndex: q1.correctIndex,
    nowMs: 14_000,
  });
  assert.equal(r2.attackEvent?.damage, BATTLE_CONSTANTS.BASE_DAMAGE + BATTLE_CONSTANTS.SPEED_BONUS_MID);
  assert.equal(r2.state.sides.left.combo, 2);

  // Slow answer (6000ms > 4000ms) => 100 + 0 = 100
  state = r2.state;
  const q2 = state.questions[2];
  const r3 = applyAnswer(state, {
    playerId: 'p1',
    questionIndex: 2,
    choiceIndex: q2.correctIndex,
    nowMs: 20_000,
  });
  assert.equal(r3.attackEvent?.damage, BATTLE_CONSTANTS.BASE_DAMAGE);
  assert.equal(r3.state.sides.left.combo, 3);
});

test('4. 10th and 20th correct hits unleash Ultimate (3x damage) and KO at 20 slow hits', () => {
  let state = makePlaying1v1(makeSampleQuestions(25), 10_000);
  let clock = 10_000;

  for (let i = 0; i < 20; i++) {
    // Check Ultimate charge indicator before 10th (correctCount === 9) and 20th (correctCount === 19)
    const pubQ = getPublicQuestionForSide(state, 'left');
    assert.ok(pubQ);
    assert.equal('correctIndex' in pubQ, false, 'Public question must never leak correctIndex');
    assert.equal(pubQ.isUltimateCharge, i === 9 || i === 19);

    clock += 6_000; // slow answer => 0 speed bonus (also clears 5s Super Freeze after hit 10)
    const q = state.questions[i];
    const res = applyAnswer(
      state,
      {
        playerId: 'p1',
        questionIndex: i,
        choiceIndex: q.correctIndex,
        nowMs: clock,
      },
      () => 0.99,
    );
    assert.equal(res.accepted, true);
    assert.equal(res.isCorrect, true);

    if (i === 9) {
      assert.equal(res.attackEvent?.isUltimate, true);
      assert.equal(res.attackEvent?.damage, 300);
      assert.equal(res.state.sides.right.hp, BATTLE_CONSTANTS.MAX_HP / 2); // exact 50% HP
      assert.equal(res.state.freezeUntilMs, clock + BATTLE_CONSTANTS.ULTIMATE_CUTSCENE_MS);
      assert.equal(res.state.status, 'playing');

      // 5-second Super Freeze must reject answers from both sides during the cutscene
      const frozenP1 = applyAnswer(res.state, {
        playerId: 'p1',
        questionIndex: 10,
        choiceIndex: res.state.questions[10].correctIndex,
        nowMs: clock + 2_000,
      });
      const frozenP2 = applyAnswer(res.state, {
        playerId: 'p2',
        questionIndex: 0,
        choiceIndex: res.state.questions[0].correctIndex,
        nowMs: clock + 2_500,
      });
      assert.equal(frozenP1.accepted, false);
      assert.equal(frozenP2.accepted, false);
      // Advance clock past the 5s freeze so subsequent slow-hit math stays slow (>4s after freeze)
      clock = res.state.freezeUntilMs;
    } else if (i === 19) {
      assert.equal(res.attackEvent?.isUltimate, true);
      assert.equal(res.attackEvent?.damage, 300);
      assert.equal(res.state.sides.right.hp, 0);
      assert.equal(res.state.status, 'finished');
      assert.equal(res.state.winner, 'left');
    } else {
      assert.equal(res.attackEvent?.isUltimate, false);
      assert.equal(res.attackEvent?.damage, 100);
    }

    state = res.state;
  }

  // Review Focus #2: Post-KO packet from opponent is strictly rejected
  const postKo = applyAnswer(state, {
    playerId: 'p2',
    questionIndex: 0,
    choiceIndex: state.questions[0].correctIndex,
    nowMs: clock + 50,
  });
  assert.equal(postKo.accepted, false);
  assert.equal(postKo.state.winner, 'left');
  assert.equal(postKo.state.players.p2.totalAnswered, 0);
});

test('5. Wrong answer resets combo, applies 1500ms stun, and rejects answers during stun or stale index', () => {
  let state = makePlaying1v1(makeSampleQuestions(10), 10_000);
  const q0 = state.questions[0];
  const wrongChoice = ((q0.correctIndex + 1) % 4) as 0 | 1 | 2 | 3;

  const wrongRes = applyAnswer(state, {
    playerId: 'p1',
    questionIndex: 0,
    choiceIndex: wrongChoice,
    nowMs: 11_000,
  });
  assert.equal(wrongRes.accepted, true);
  assert.equal(wrongRes.isCorrect, false);
  assert.equal(wrongRes.attackEvent, undefined);
  assert.equal(wrongRes.stunUntilMs, 11_000 + BATTLE_CONSTANTS.STUN_MS);
  assert.equal(wrongRes.state.sides.left.combo, 0);
  assert.equal(wrongRes.state.sides.left.currentQuestionIndex, 1);
  assert.equal(wrongRes.state.sides.right.hp, BATTLE_CONSTANTS.MAX_HP);

  state = wrongRes.state;

  // Review Focus #1: Double-tap with stale questionIndex 0 rejected
  const staleRes = applyAnswer(state, {
    playerId: 'p1',
    questionIndex: 0,
    choiceIndex: q0.correctIndex,
    nowMs: 13_000,
  });
  assert.equal(staleRes.accepted, false);

  // Answer during stun rejected
  const duringStun = applyAnswer(state, {
    playerId: 'p1',
    questionIndex: 1,
    choiceIndex: state.questions[1].correctIndex,
    nowMs: 12_000,
  });
  assert.equal(duringStun.accepted, false);

  // Answer after stun succeeds
  const afterStun = applyAnswer(state, {
    playerId: 'p1',
    questionIndex: 1,
    choiceIndex: state.questions[1].correctIndex,
    nowMs: 12_600,
  });
  assert.equal(afterStun.accepted, true);
  assert.equal(afterStun.isCorrect, true);
});

test('6. Review Focus #4: Question pool wraps safely on long matches & computeMatchSummary computes exact %', () => {
  // Tiny 3-question pool, answer 5 times (3 wrong + 2 right)
  let state = makePlaying1v1(makeSampleQuestions(3), 10_000);
  let clock = 10_000;

  for (let i = 0; i < 5; i++) {
    const pubQ = getPublicQuestionForSide(state, 'left');
    assert.ok(pubQ, `Question at index ${i} must wrap safely`);
    assert.equal(pubQ.questionIndex, i);

    const actualQ = state.questions[i % state.questions.length];
    const shouldBeRight = i >= 3;
    const choice = shouldBeRight
      ? actualQ.correctIndex
      : ((actualQ.correctIndex + 1) % 4);
    clock += 2_000;

    const res = applyAnswer(state, {
      playerId: 'p1',
      questionIndex: i,
      choiceIndex: choice,
      nowMs: clock,
    });
    assert.equal(res.accepted, true);
    state = res.state;
  }

  const summary = computeMatchSummary(state);
  assert.equal(summary.left.totalAnswered, 5);
  assert.equal(summary.left.correctCount, 2);
  assert.equal(summary.left.accuracyPercent, 40);
  assert.equal(summary.right.totalAnswered, 0);
  assert.equal(summary.right.accuracyPercent, 0);
});

test('7. All 4 fighters have unique signature attack styles, move names, and existing sprite + ultimate art files', () => {
  assert.equal(FIGHTER_ROSTER.length, 4);
  const styles = new Set(FIGHTER_ROSTER.map((f) => f.attackStyle));
  const moves = new Set(FIGHTER_ROSTER.map((f) => f.normalMoveName));
  const ults = new Set(FIGHTER_ROSTER.map((f) => f.energyName));
  assert.equal(styles.size, 4, 'Each fighter must have a unique attackStyle');
  assert.equal(moves.size, 4, 'Each fighter must have a unique normalMoveName');
  assert.equal(ults.size, 4, 'Each fighter must have a unique Ultimate name');

  for (const f of FIGHTER_ROSTER) {
    assert.ok(
      fs.existsSync(path.resolve(process.cwd(), 'public', f.spriteSrc.replace(/^\//, ''))),
      `Missing sprite asset ${f.spriteSrc}`,
    );
    assert.ok(
      fs.existsSync(path.resolve(process.cwd(), 'public', f.ultimateArtSrc.replace(/^\//, ''))),
      `Missing ultimate cutscene asset ${f.ultimateArtSrc}`,
    );
    assert.ok(
      fs.existsSync(path.resolve(process.cwd(), 'public', f.ultimateVideoSrc.replace(/^\//, ''))),
      `Missing 5s ultimate video asset ${f.ultimateVideoSrc}`,
    );
  }
});

test('8. Squad Rush (2v2..10v10): auto-balance, independent per-player queues, scaled HP & Ultimate, and MVP ranking', () => {
  let state = createInitialMatchState({
    roomCode: 'SQ1234',
    teamSize: 1,
    questions: makeSampleQuestions(40),
  });
  state = setMatchTeamSize(state, 2);
  assert.equal(state.sides.left.maxHp, getSideMaxHp(2));
  assert.equal(state.sides.left.maxHp, 3600);
  assert.equal(getUltimateInterval(2), 20);

  // Auto-balance places 4 players evenly: left, right, left, right
  for (const [id, name] of [
    ['a1', 'Beam'],
    ['b1', 'Praew'],
    ['a2', 'Ton'],
    ['b2', 'Mint'],
  ]) {
    const res = joinPlayer(state, { playerId: id, name, side: 'auto', fighterId: 'striker' });
    assert.equal(res.ok, true);
    state = res.state;
  }
  assert.equal(state.players.a1.side, 'left');
  assert.equal(state.players.b1.side, 'right');
  assert.equal(state.players.a2.side, 'left');
  assert.equal(state.players.b2.side, 'right');

  // 5th player rejected when 2v2 room is full
  const overflow = joinPlayer(state, { playerId: 'x5', name: 'Extra', side: 'auto', fighterId: 'ninja' });
  assert.equal(overflow.ok, false);
  assert.equal(overflow.error, 'TEAM_FULL');

  const started = startMatch(state, 10_000);
  assert.equal(started.ok, true);
  state = started.state;

  // Teammates a1 and a2 start at staggered question offsets so they don't copy each other
  const qA1 = getPublicQuestionForPlayer(state, 'a1');
  const qA2 = getPublicQuestionForPlayer(state, 'a2');
  assert.ok(qA1 && qA2);
  assert.notEqual(qA1.questionIndex, qA2.questionIndex);

  // If a1 misses and gets stunned, teammate a2 can STILL answer and attack immediately!
  const wrongIdx = ((state.questions[qA1.questionIndex].correctIndex + 1) % 4) as 0 | 1 | 2 | 3;
  const rMiss = applyAnswer(state, {
    playerId: 'a1',
    questionIndex: qA1.questionIndex,
    choiceIndex: wrongIdx,
    nowMs: 11_000,
  });
  assert.equal(rMiss.accepted, true);
  assert.equal(rMiss.isCorrect, false);
  state = rMiss.state;

  // Teammate a2 answers right 100ms later (fast +20 => 120 dmg)
  const rHit = applyAnswer(state, {
    playerId: 'a2',
    questionIndex: qA2.questionIndex,
    choiceIndex: state.questions[qA2.questionIndex].correctIndex,
    nowMs: 11_100,
  });
  assert.equal(rHit.accepted, true);
  assert.equal(rHit.isCorrect, true);
  assert.equal(rHit.attackEvent?.damage, 120);
  state = rHit.state;

  // Summary sorts left team with MVP (a2 with 120 dmg) first
  const summary = computeMatchSummary(state);
  assert.equal(summary.left.players[0].playerId, 'a2');
  assert.equal(summary.left.players[0].accuracyPercent, 100);
  assert.equal(summary.left.players[1].playerId, 'a1');
  assert.equal(summary.left.players[1].accuracyPercent, 0);

  // Clock-skew safety: buildSyncSnapshot emits host-relative remaining stun & freeze durations
  const snapAt11200 = buildSyncSnapshot(state, 11_200);
  assert.equal(snapAt11200.playerStates.a1.stunRemainingMs, BATTLE_CONSTANTS.STUN_MS - 200);
  assert.equal(snapAt11200.playerStates.a2.stunRemainingMs, 0);
  assert.equal(snapAt11200.freezeRemainingMs, 0);
});

test('9. Regression guard: Battle stage & sprites never key-remount on hits and Ultimate video pre-mounts cleanly', () => {
  const hostSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/app/admin/battle/page.tsx'), 'utf8');
  const spriteSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/battle/FighterSprite.tsx'), 'utf8');
  const cutsceneSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/components/battle/UltimateCutscene.tsx'), 'utf8');

  assert.doesNotMatch(hostSrc, /key=\{shakeKey\}/);
  assert.match(spriteSrc, /useAnimationControls/);
  assert.doesNotMatch(spriteSrc, /filter:\s*\[/);
  assert.match(cutsceneSrc, /min-h-0/);
  assert.match(cutsceneSrc, /absolute inset-0 w-full h-full object-cover/);
});

test('10. Ultimate Critical Hit deals 1.8x damage and grants higher 55% comeback crit rate when trailing', () => {
  let state = makePlaying1v1(makeSampleQuestions(25), 10_000);
  let clock = 10_000;
  // Advance p1 to 9 hits (non-crit rng)
  for (let i = 0; i < 9; i++) {
    clock += 6_000;
    const q = state.questions[i];
    state = applyAnswer(
      state,
      { playerId: 'p1', questionIndex: i, choiceIndex: q.correctIndex, nowMs: clock },
      () => 0.99,
    ).state;
  }
  // Force p1 to have lower HP than p2 (comeback scenario!) and roll rng = 0.50 (between 0.35 and 0.55)
  state = {
    ...state,
    sides: {
      ...state.sides,
      left: { ...state.sides.left, hp: 500 },
      right: { ...state.sides.right, hp: 1500 },
    },
  };
  clock += 6_000;
  const q9 = state.questions[9];
  const critUlt = applyAnswer(
    state,
    { playerId: 'p1', questionIndex: 9, choiceIndex: q9.correctIndex, nowMs: clock },
    () => 0.5, // triggers 55% comeback crit!
  );
  assert.equal(critUlt.attackEvent?.isUltimate, true);
  assert.equal(critUlt.attackEvent?.isCritical, true);
  assert.equal(critUlt.attackEvent?.damage, Math.round(300 * BATTLE_CONSTANTS.ULTIMATE_CRIT_MULTIPLIER));
});
