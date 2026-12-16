import assert from 'node:assert/strict';
import test from 'node:test';
import {
  balanceKbQuestionOptions,
  getRuntimeShuffledOptions,
} from './optionShuffle.ts';
import { ALL_KB_LESSONS } from '../../data/grammar/kb/index.ts';
import type { GrammarQuestion } from './types.ts';

test('balanceKbQuestionOptions preserves the exact correct option text and remaps distractorExplanations', () => {
  const sample: GrammarQuestion = {
    id: 'TEST-Q01',
    lessonId: 'F-M01-L01',
    objectiveId: 'F-M01-L01-OBJ1',
    difficulty: 'easy',
    type: 'multiple_choice',
    promptTh: 'ข้อใดเป็น Proper Noun?',
    options: [
      { id: 'A', label: 'A', text: 'Bangkok' },
      { id: 'B', label: 'B', text: 'city' },
      { id: 'C', label: 'C', text: 'river' },
      { id: 'D', label: 'D', text: 'school' },
    ],
    acceptedAnswers: ['A'],
    explanationTh: 'Bangkok เป็นชื่อเฉพาะ',
    distractorExplanations: {
      B: 'city เป็นคำนามทั่วไป',
      C: 'river เป็นคำนามทั่วไป',
      D: 'school เป็นคำนามทั่วไป',
    },
    tags: ['F-M01'],
    version: 1,
    reviewStatus: 'published',
  };

  for (const slot of [0, 1, 2, 3]) {
    const balanced = balanceKbQuestionOptions(sample, slot);
    const expectedLetter = ['A', 'B', 'C', 'D'][slot];
    assert.deepEqual(balanced.acceptedAnswers, [expectedLetter]);
    const correctOpt = balanced.options?.find((o) => o.id === expectedLetter);
    assert.equal(correctOpt?.text, 'Bangkok');
    // Distractor explanations must map to the 3 non-correct letters
    const expKeys = Object.keys(balanced.distractorExplanations ?? {}).sort();
    const nonCorrect = ['A', 'B', 'C', 'D'].filter((l) => l !== expectedLetter).sort();
    assert.deepEqual(expKeys, nonCorrect);
  }
});

test('getRuntimeShuffledOptions preserves canonical IDs and option texts', () => {
  const q = ALL_KB_LESSONS[0].guidedPractice.find((item) => item.options?.length === 4);
  assert.ok(q, 'Expected a 4-option question in first KB lesson');

  const shuffled = getRuntimeShuffledOptions(q, 98765);
  assert.equal(shuffled.length, 4);
  assert.deepEqual(
    shuffled.map((o) => o.canonicalId).sort(),
    ['A', 'B', 'C', 'D'],
  );
  assert.deepEqual(
    shuffled.map((o) => o.displayLabel),
    ['A', 'B', 'C', 'D'],
  );
  for (const item of shuffled) {
    const orig = q.options!.find((o) => o.id === item.canonicalId);
    assert.equal(item.text, orig?.text);
  }
});

test('Overall KB 4-option MCQ answer distribution is balanced (~22%–28% per letter A/B/C/D)', () => {
  const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  let total = 0;

  for (const lesson of ALL_KB_LESSONS) {
    for (const q of [...lesson.guidedPractice, ...lesson.independentPractice, ...lesson.assessment]) {
      if (q.options?.length === 4 && ['A', 'B', 'C', 'D'].includes(q.acceptedAnswers[0])) {
        counts[q.acceptedAnswers[0]] += 1;
        total += 1;
      }
    }
  }

  assert.ok(total > 3000, `Expected >3000 4-option MCQs, got ${total}`);
  for (const letter of ['A', 'B', 'C', 'D']) {
    const pct = (counts[letter] / total) * 100;
    assert.ok(
      pct >= 22 && pct <= 28,
      `Letter ${letter} share ${pct.toFixed(1)}% must be between 22% and 28%`,
    );
  }
});
