import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { BattleQuestion } from '../battle/battleTypes.ts';
import {
  BOSS_DIFFICULTY_CONFIGS,
  BOSS_DISRUPTION_META,
  BOSS_RAID_CONSTANTS,
  BOSS_TEACHER_DIFFICULTIES,
  applyBossRaidAnswer,
  buildBossRaidHudSnapshot,
  computeBossRaidAwards,
  createInitialBossRaidState,
  getBossRaidMaxHp,
  getBossRaidQuestionForPlayer,
  joinBossRaidPlayer,
  resolveBossPhase,
  setBossRaidDifficulty,
  startBossRaid,
  tickBossRaid,
} from './bossRaidEngine.ts';
import { BossRaidEventBus } from './bossRaidEventBus.ts';

function makeQs(n = 20): BattleQuestion[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `rq-${i}`,
    prompt: `word_${i}`,
    promptLabel: 'แปลความหมายคำนี้',
    stageNumber: (i % 10) + 1,
    choices: ['a', 'b', 'c', 'd'] as [string, string, string, string],
    correctIndex: (i % 4) as 0 | 1 | 2 | 3,
  }));
}

test('1. Boss Raid scales Boss HP dynamically with player count and staggers questions', () => {
  let st = createInitialBossRaidState({ roomCode: 'BR1234', questions: makeQs(30) });
  for (let i = 1; i <= 10; i++) {
    const r = joinBossRaidPlayer(st, { playerId: `p${i}`, name: `Kid ${i}`, fighterId: 'striker' });
    assert.equal(r.ok, true);
    st = r.state;
  }
  assert.equal(st.bossMaxHp, getBossRaidMaxHp(10));
  assert.equal(st.bossMaxHp, 15_000);

  const started = startBossRaid(st, 10_000);
  assert.equal(started.ok, true);
  const q1 = getBossRaidQuestionForPlayer(started.state, 'p1');
  const q2 = getBossRaidQuestionForPlayer(started.state, 'p2');
  assert.ok(q1 && q2);
  assert.notEqual(q1.questionIndex, q2.questionIndex);
});

test('2. Shield spawns periodically, breaking it triggers 2x vulnerable window, and timeout triggers defeat', () => {
  let st = createInitialBossRaidState({ roomCode: 'BR1234', questions: makeQs(30) });
  st = joinBossRaidPlayer(st, { playerId: 'p1', name: 'Hero', fighterId: 'brawler' }).state;
  st = startBossRaid(st, 10_000).state;

  // Tick past SHIELD_INTERVAL_MS -> Boss Shield spawns
  st = tickBossRaid(st, 10_000 + BOSS_RAID_CONSTANTS.SHIELD_INTERVAL_MS + 100);
  assert.ok(st.shieldHp > 0);

  // Break shield with consecutive fast correct answers
  let clock = 10_000 + BOSS_RAID_CONSTANTS.SHIELD_INTERVAL_MS + 500;
  let broke = false;
  for (let i = 0; i < 6 && !broke; i++) {
    const q = getBossRaidQuestionForPlayer(st, 'p1')!;
    const ans = applyBossRaidAnswer(st, {
      playerId: 'p1',
      questionIndex: q.questionIndex,
      choiceIndex: st.questions[q.questionIndex % st.questions.length].correctIndex,
      nowMs: clock,
    });
    assert.equal(ans.accepted, true);
    st = ans.state;
    if (ans.isShieldBreak) broke = true;
    clock += 500;
  }
  assert.equal(broke, true, 'Shield must break under sustained hits');
  assert.ok(st.vulnerableUntilMs > clock, 'Boss must become vulnerable after Shield Break');

  // Next fast hit during vulnerability deals 2x damage (240 instead of 120) when non-crit!
  const qVuln = getBossRaidQuestionForPlayer(st, 'p1')!;
  const vulnHit = applyBossRaidAnswer(
    st,
    {
      playerId: 'p1',
      questionIndex: qVuln.questionIndex,
      choiceIndex: st.questions[qVuln.questionIndex % st.questions.length].correctIndex,
      nowMs: clock + 200,
    },
    () => 0.99,
  );
  assert.equal(vulnHit.damage, 240);

  // Tick past 3-minute timer -> defeat
  const defeated = tickBossRaid(vulnHit.state, 10_000 + BOSS_RAID_CONSTANTS.DURATION_MS + 100);
  assert.equal(defeated.status, 'defeat');
  const snap = buildBossRaidHudSnapshot(defeated, 10_000 + BOSS_RAID_CONSTANTS.DURATION_MS + 100);
  assert.equal(snap.timeRemainingMs, 0);
  assert.equal(snap.topPlayers[0].playerId, 'p1');
});

test('3. Boss difficulty levels (easy/normal/hard) scale HP and Boss casts disruption skills + freeze-lock blocks answers', () => {
  let st = createInitialBossRaidState({ roomCode: 'BR9999', questions: makeQs(30) });
  st = joinBossRaidPlayer(st, { playerId: 'p1', name: 'Hero', fighterId: 'ninja' }).state;

  const easy = setBossRaidDifficulty(st, 'easy');
  const normal = setBossRaidDifficulty(st, 'normal');
  const hard = setBossRaidDifficulty(st, 'hard');
  assert.ok(easy.bossMaxHp < normal.bossMaxHp);
  assert.ok(normal.bossMaxHp < hard.bossMaxHp);
  assert.equal(hard.bossName, BOSS_DIFFICULTY_CONFIGS.hard.bossName);

  // Verify all 3 Boss sprites exist on disk
  assert.equal(BOSS_DIFFICULTY_CONFIGS.easy.bossSpriteSrc, '/images/battle/boss-easy.png');
  assert.equal(BOSS_DIFFICULTY_CONFIGS.normal.bossSpriteSrc, '/images/battle/boss-normal.png');
  assert.equal(BOSS_DIFFICULTY_CONFIGS.hard.bossSpriteSrc, '/images/battle/boss-hard.png');

  // Add multiple players to test multi-target Boss Skill + moving-choices!
  let multi = hard;
  multi = joinBossRaidPlayer(multi, { playerId: 'p2', name: 'Hero2', fighterId: 'striker' }).state;
  multi = joinBossRaidPlayer(multi, { playerId: 'p3', name: 'Hero3', fighterId: 'knight' }).state;

  // Start Hard raid and advance clock -> triggers 2.2s Skill Telegraph FIRST, then casts 'half-screen' hitting ALL 3 players!
  let playing = startBossRaid(multi, 10_000).state;
  const firstWarnAt = 10_000 + BOSS_DIFFICULTY_CONFIGS.hard.skillFirstDelayMs + 50;
  playing = tickBossRaid(playing, firstWarnAt, () => 0.5);
  assert.ok(playing.pendingSkill, 'Boss must show 2.2s warning telegraph before casting skill');
  assert.equal(playing.pendingSkill.type, 'half-screen');
  assert.equal(playing.activeSkill, null);

  const firstCastAt = playing.pendingSkill.firesAtMs + 10;
  playing = tickBossRaid(playing, firstCastAt, () => 0.5);
  assert.equal(playing.pendingSkill, null);
  assert.ok(playing.activeSkill);
  assert.equal(playing.activeSkill.type, 'half-screen');
  assert.equal(playing.activeSkill.targetPlayerIds.length, 3, 'Hard Boss hits all 3 players simultaneously');

  const hud1 = buildBossRaidHudSnapshot(playing, firstCastAt + 500);
  assert.ok(hud1.activeSkill);
  assert.equal(hud1.activeSkill.type, 'half-screen');
  assert.equal(hud1.activeSkill.targetPlayerIds.length, 3);
  assert.ok(hud1.activeSkill.remainingMs > 0);

  // Expire first skill -> telegraph -> cast second skill ('moving-choices' on Hard!)
  playing = tickBossRaid(playing, playing.activeSkill.expiresAtMs + 50, () => 0.5);
  assert.equal(playing.activeSkill, null);
  playing = tickBossRaid(playing, playing.nextSkillAtMs + 50, () => 0.5);
  assert.ok(playing.pendingSkill);
  assert.equal(playing.pendingSkill.type, 'moving-choices');
  playing = tickBossRaid(playing, playing.pendingSkill.firesAtMs + 10, () => 0.5);
  assert.ok(playing.activeSkill);
  assert.equal(playing.activeSkill.type, 'moving-choices');

  // Expire second skill -> telegraph -> cast third skill ('freeze-lock' on Hard!)
  playing = tickBossRaid(playing, playing.activeSkill.expiresAtMs + 50, () => 0.5);
  playing = tickBossRaid(playing, playing.nextSkillAtMs + 50, () => 0.5);
  assert.ok(playing.pendingSkill);
  const thirdCastAt = playing.pendingSkill.firesAtMs + 10;
  playing = tickBossRaid(playing, thirdCastAt, () => 0.5);
  assert.ok(playing.activeSkill);
  assert.equal(playing.activeSkill.type, 'freeze-lock');

  // Attempt to answer while Boss freeze-lock is active -> rejected authoritatively!
  const q = getBossRaidQuestionForPlayer(playing, 'p1')!;
  const blocked = applyBossRaidAnswer(
    playing,
    {
      playerId: 'p1',
      questionIndex: q.questionIndex,
      choiceIndex: playing.questions[q.questionIndex % playing.questions.length].correctIndex,
      nowMs: thirdCastAt + 300,
    },
    () => 0.99,
  );
  assert.equal(blocked.accepted, false);
  assert.ok(blocked.stunRemainingMs > 0);

  // After freeze-lock expires -> answer accepted cleanly + Critical Hit triggers when rng < 0.15!
  const afterFreeze = playing.activeSkill.expiresAtMs + 100;
  playing = tickBossRaid(playing, afterFreeze, () => 0.5);
  assert.equal(playing.activeSkill, null);
  const critAns = applyBossRaidAnswer(
    playing,
    {
      playerId: 'p1',
      questionIndex: q.questionIndex,
      choiceIndex: playing.questions[q.questionIndex % playing.questions.length].correctIndex,
      nowMs: afterFreeze + 50,
    },
    () => 0.01,
  );
  assert.equal(critAns.accepted, true);
  assert.equal(critAns.isCorrect, true);
  assert.equal(critAns.isCritical, true);
});

test('4. Boss 3-Phase resolution, diverse classroom awards, and Combat EventBus deduplication', () => {
  assert.equal(resolveBossPhase(1000, 1000), 1);
  assert.equal(resolveBossPhase(600, 1000), 2);
  assert.equal(resolveBossPhase(250, 1000), 3);

  const awards = computeBossRaidAwards([
    {
      playerId: 'p1',
      name: 'Ace',
      fighterId: 'brawler',
      totalDamage: 3200,
      correctCount: 15,
      totalAnswered: 20,
      accuracyPercent: 75,
      combo: 4,
      maxCombo: 4,
      shieldHits: 1,
      ultContributions: 15,
    },
    {
      playerId: 'p2',
      name: 'Sniper',
      fighterId: 'striker',
      totalDamage: 2100,
      correctCount: 12,
      totalAnswered: 12,
      accuracyPercent: 100,
      combo: 6,
      maxCombo: 6,
      shieldHits: 5,
      ultContributions: 12,
    },
  ]);
  assert.ok(awards.some((a) => a.id === 'mvp' && a.playerId === 'p1'));
  assert.ok(awards.some((a) => a.id === 'sharpshooter' && a.playerId === 'p2'));

  const bus = new BossRaidEventBus();
  let count = 0;
  bus.subscribe(() => {
    count += 1;
  });
  assert.equal(bus.emit({ id: 'evt-1', type: 'ULTIMATE_CHARGED', ts: 1000 }), true);
  assert.equal(bus.emit({ id: 'evt-1', type: 'ULTIMATE_CHARGED', ts: 1001 }), false);
  assert.equal(count, 1);
});

test('5. Regression guard: Boss sprites exist, Boss never mounts stuck at opacity:0, and all heroes dash-attack with moveControls', () => {
  for (const cfg of Object.values(BOSS_DIFFICULTY_CONFIGS)) {
    const abs = path.resolve(process.cwd(), 'public', cfg.bossSpriteSrc.replace(/^\//, ''));
    assert.equal(fs.existsSync(abs), true, `Missing Boss sprite asset: ${abs}`);
    assert.ok(fs.statSync(abs).size > 10_000, `Boss sprite asset looks empty: ${abs}`);
  }
  const stageSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/arcade/BossRaidStage.tsx'),
    'utf8',
  );
  assert.doesNotMatch(stageSrc, /initial=\{allowMotion\s*\?\s*\{[^}]*opacity:\s*0/);
  assert.match(stageSrc, /initial=\{false\}/);
  assert.match(stageSrc, /function RaidHeroFighter/);
  assert.match(stageSrc, /moveControls\.start/);
});

test('6. Special Teacher Bosses (5 bosses, 12 unique skills) configure cleanly with valid sprites & skill pools', () => {
  assert.deepEqual(
    [...BOSS_TEACHER_DIFFICULTIES],
    ['kru-chon', 'kru-james', 'kru-jin', 'kru-bee', 'kru-tae'],
  );

  // Verify every teacher boss has unique skills registered in BOSS_DISRUPTION_META
  const seenSkills = new Set<string>();
  for (const id of BOSS_TEACHER_DIFFICULTIES) {
    const cfg = BOSS_DIFFICULTY_CONFIGS[id];
    assert.equal(cfg.category, 'teacher');
    assert.ok(cfg.skillPool.length >= 2, `${id} must have >= 2 signature skills`);
    for (const sk of cfg.skillPool) {
      assert.ok(BOSS_DISRUPTION_META[sk], `Missing disruption meta for ${sk}`);
      assert.equal(seenSkills.has(sk), false, `Duplicate teacher skill ${sk}`);
      seenSkills.add(sk);
    }
  }
  assert.equal(seenSkills.size, 12, '5 teacher bosses must provide all 12 exclusive disruption skills');

  // Verify ascending HP challenge up to Final Boss Kru Tae
  assert.ok(BOSS_DIFFICULTY_CONFIGS['kru-chon'].hpPerPlayer < BOSS_DIFFICULTY_CONFIGS['kru-james'].hpPerPlayer);
  assert.ok(BOSS_DIFFICULTY_CONFIGS['kru-james'].hpPerPlayer < BOSS_DIFFICULTY_CONFIGS['kru-jin'].hpPerPlayer);
  assert.ok(BOSS_DIFFICULTY_CONFIGS['kru-jin'].hpPerPlayer < BOSS_DIFFICULTY_CONFIGS['kru-bee'].hpPerPlayer);
  assert.ok(BOSS_DIFFICULTY_CONFIGS['kru-bee'].hpPerPlayer < BOSS_DIFFICULTY_CONFIGS['kru-tae'].hpPerPlayer);
});

test('7. Final Boss Kru Tae heals on wrong answers, enforces Frost Delay on right/wrong answers, and demands ~90% class accuracy', () => {
  let st = createInitialBossRaidState({
    roomCode: 'KRUTAE',
    questions: makeQs(40),
    difficulty: 'kru-tae',
  });
  st = joinBossRaidPlayer(st, { playerId: 'p1', name: 'Ace', fighterId: 'knight' }).state;
  st = startBossRaid(st, 10_000).state;

  // 1. Deal 1 correct hit so Boss HP drops below max
  const q1 = getBossRaidQuestionForPlayer(st, 'p1')!;
  const hit1 = applyBossRaidAnswer(
    st,
    {
      playerId: 'p1',
      questionIndex: q1.questionIndex,
      choiceIndex: st.questions[q1.questionIndex % st.questions.length].correctIndex,
      nowMs: 11_000,
    },
    () => 0.99,
  );
  assert.equal(hit1.accepted, true);
  assert.equal(hit1.isCorrect, true);
  assert.ok(hit1.state.bossHp < hit1.state.bossMaxHp);
  const hpAfterHit = hit1.state.bossHp;

  // 2. Wrong answer triggers Kru Tae passive heal (+780 HP, clamped to bossMaxHp)
  const q2 = getBossRaidQuestionForPlayer(hit1.state, 'p1')!;
  const wrongChoice = (hit1.state.questions[q2.questionIndex % hit1.state.questions.length].correctIndex + 1) % 4;
  const miss1 = applyBossRaidAnswer(
    hit1.state,
    {
      playerId: 'p1',
      questionIndex: q2.questionIndex,
      choiceIndex: wrongChoice,
      nowMs: 12_000,
    },
    () => 0.99,
  );
  assert.equal(miss1.accepted, true);
  assert.equal(miss1.isCorrect, false);
  assert.ok(miss1.bossHealedHp > 0, 'Kru Tae must heal HP when a student answers wrong');
  assert.equal(miss1.state.bossHp, Math.min(miss1.state.bossMaxHp, hpAfterHit + (BOSS_DIFFICULTY_CONFIGS['kru-tae'].healOnWrongHp ?? 0)));

  // 3. Advance clock to trigger Kru Tae's first skill ('ice-slow-next')
  let iceState = miss1.state;
  const warnAt = 10_000 + BOSS_DIFFICULTY_CONFIGS['kru-tae'].skillFirstDelayMs + 50;
  iceState = tickBossRaid(iceState, warnAt, () => 0.5);
  assert.equal(iceState.pendingSkill?.type, 'ice-slow-next');
  const castAt = iceState.pendingSkill!.firesAtMs + 50;
  iceState = tickBossRaid(iceState, castAt, () => 0.5);
  assert.equal(iceState.activeSkill?.type, 'ice-slow-next');

  // Even a CORRECT answer under 'ice-slow-next' incurs nextQuestionDelayMs (2000ms) and blocks premature taps!
  const qIce = getBossRaidQuestionForPlayer(iceState, 'p1')!;
  const iceCorrect = applyBossRaidAnswer(
    iceState,
    {
      playerId: 'p1',
      questionIndex: qIce.questionIndex,
      choiceIndex: iceState.questions[qIce.questionIndex % iceState.questions.length].correctIndex,
      nowMs: castAt + 300,
    },
    () => 0.99,
  );
  assert.equal(iceCorrect.accepted, true);
  assert.equal(iceCorrect.isCorrect, true);
  assert.equal(iceCorrect.nextQuestionDelayMs, BOSS_DIFFICULTY_CONFIGS['kru-tae'].iceDelayMs);

  const qNext = getBossRaidQuestionForPlayer(iceCorrect.state, 'p1')!;
  const tooEarly = applyBossRaidAnswer(
    iceCorrect.state,
    {
      playerId: 'p1',
      questionIndex: qNext.questionIndex,
      choiceIndex: iceCorrect.state.questions[qNext.questionIndex % iceCorrect.state.questions.length].correctIndex,
      nowMs: castAt + 800,
    },
    () => 0.99,
  );
  assert.equal(tooEarly.accepted, false, 'Frost delay must authoritatively block premature next answers');

  // 4. Class Accuracy Simulation (10 students x 28 answers): 80% accuracy FAILS vs 93% accuracy WINS!
  const simulateClass = (accuracy: number) => {
    let sim = createInitialBossRaidState({
      roomCode: 'SIMTAE',
      questions: makeQs(60),
      difficulty: 'kru-tae',
    });
    for (let i = 0; i < 10; i++) {
      sim = joinBossRaidPlayer(sim, { playerId: `s${i}`, name: `S${i}`, fighterId: 'striker' }).state;
    }
    sim = startBossRaid(sim, 10_000).state;
    let clock = 12_500;
    const totalPerStudent = 28;
    const missEvery = Math.max(2, Math.round(1 / Math.max(0.01, 1 - accuracy)));

    for (let round = 0; round < totalPerStudent && sim.status === 'playing'; round++) {
      const shouldBeCorrect = (round + 1) % missEvery !== 0;
      for (let i = 0; i < 10 && sim.status === 'playing'; i++) {
        const pid = `s${i}`;
        const q = getBossRaidQuestionForPlayer(sim, pid);
        if (!q) continue;
        const realCorrect = sim.questions[q.questionIndex % sim.questions.length].correctIndex;
        const choice = shouldBeCorrect ? realCorrect : (realCorrect + 1) % 4;
        const ans = applyBossRaidAnswer(
          sim,
          { playerId: pid, questionIndex: q.questionIndex, choiceIndex: choice, nowMs: clock },
          () => 0.5,
        );
        if (ans.accepted) sim = ans.state;
      }
      clock += 3_200;
    }
    return sim;
  };

  const sim80 = simulateClass(0.8);
  assert.equal(sim80.status, 'playing', '80% classroom accuracy must NOT defeat Final Boss Kru Tae');
  assert.ok(sim80.bossHp > sim80.bossMaxHp * 0.4, 'Kru Tae should still have substantial HP vs 80% class');

  const sim93 = simulateClass(0.93);
  assert.equal(sim93.status, 'victory', '93% elite classroom accuracy must be able to defeat Final Boss Kru Tae');
});
