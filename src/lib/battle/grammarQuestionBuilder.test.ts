import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGrammarBattleQuestions,
  interleaveBattleQuestions,
  normalizeBattleQuestionMode,
  normalizeGrammarScope,
} from './grammarQuestionBuilder.ts';
import type { BattleQuestion } from './battleTypes.ts';

function makeSeededRng(seed = 42): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

test('1. normalizeBattleQuestionMode & normalizeGrammarScope sanitize invalid values safely', () => {
  assert.equal(normalizeBattleQuestionMode('grammar'), 'grammar');
  assert.equal(normalizeBattleQuestionMode('mixed'), 'mixed');
  assert.equal(normalizeBattleQuestionMode('vocab'), 'vocab');
  assert.equal(normalizeBattleQuestionMode('invalid'), 'vocab');
  assert.equal(normalizeBattleQuestionMode(null), 'vocab');

  assert.equal(normalizeGrammarScope('all'), 'all');
  assert.equal(normalizeGrammarScope('phase-2'), 'phase-2');
  assert.equal(normalizeGrammarScope('lesson-1'), 'lesson-1');
  assert.equal(normalizeGrammarScope('lesson-20'), 'lesson-20');
  assert.equal(normalizeGrammarScope('lesson-99'), 'all');
  assert.equal(normalizeGrammarScope('phase-9'), 'all');
  assert.equal(normalizeGrammarScope(''), 'all');
});

test('2. buildGrammarBattleQuestions("all") produces 80 clean, shuffled, unique-choice questions', () => {
  const qs = buildGrammarBattleQuestions('all', 80, makeSeededRng(101));
  assert.equal(qs.length, 80);

  const indexHistogram = [0, 0, 0, 0];
  for (const q of qs) {
    assert.ok(q.prompt.length > 0);
    assert.ok(q.promptLabel.includes('ไวยากรณ์ บทที่'));
    assert.equal(q.choices.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    assert.equal(new Set(q.choices.map((c) => c.trim().toLowerCase())).size, 4);
    indexHistogram[q.correctIndex] += 1;
  }

  // Shuffled answer positions should spread across all 4 slots (no predictable A/B bias!)
  assert.ok(indexHistogram.every((count) => count >= 8), `Unbalanced distribution: ${indexHistogram}`);
});

test('3. Every unified Grammar lesson 1..20 and all 4 phases generate valid Boss Raid pools', () => {
  for (let order = 1; order <= 20; order++) {
    const qs = buildGrammarBattleQuestions(`lesson-${order}`, 40, makeSeededRng(order));
    assert.ok(
      qs.length >= 10,
      `Lesson ${order} must provide at least 10 playable Boss Raid questions (got ${qs.length})`,
    );
    for (const q of qs) {
      assert.equal(q.stageNumber, order);
      assert.equal(q.choices.length, 4);
    }
  }

  for (const phase of ['phase-1', 'phase-2', 'phase-3', 'phase-4'] as const) {
    const qs = buildGrammarBattleQuestions(phase, 60, makeSeededRng(7));
    assert.ok(qs.length >= 35, `${phase} should provide >=35 questions (got ${qs.length})`);
  }
});

test('4. interleaveBattleQuestions alternates Vocab and Grammar questions evenly', () => {
  const mk = (prefix: string, n: number): BattleQuestion[] =>
    Array.from({ length: n }, (_, i) => ({
      id: `${prefix}-${i}`,
      prompt: `${prefix} prompt ${i}`,
      promptLabel: prefix,
      stageNumber: i + 1,
      choices: ['a', 'b', 'c', 'd'],
      correctIndex: 0,
    }));

  const mixed = interleaveBattleQuestions(mk('v', 10), mk('g', 10), 12);
  assert.equal(mixed.length, 12);
  assert.equal(mixed[0].id, 'v-0');
  assert.equal(mixed[1].id, 'g-0');
  assert.equal(mixed[2].id, 'v-1');
  assert.equal(mixed[3].id, 'g-1');
});
