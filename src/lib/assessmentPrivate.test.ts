import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPrivateAssessmentQuestions,
  CHECKPOINT_PASS_ACCURACY,
  gradePrivateAssessmentAnswers,
} from './assessmentPrivate.ts';
import { getPendingCheckpointGate, isStageUnlocked } from './progression/unlockRules.ts';

const sampleVocab = Array.from({ length: 12 }, (_, i) => ({
  id: `word-${i + 1}`,
  word: `english${i + 1}`,
  meaning_th: `ความหมายไทย${i + 1}`,
}));

test('private-v1 assessment never exposes answer keys in publicQuestions', () => {
  const { publicQuestions, ledger } = buildPrivateAssessmentQuestions(sampleVocab, 10);
  assert.equal(publicQuestions.length, 10);
  assert.equal(ledger.length, 10);

  for (const q of publicQuestions) {
    assert.equal(q.choices.length, 4);
    const json = JSON.stringify(q);
    assert.doesNotMatch(json, /is_correct|correct_word_id|correctChoiceId|meaningTh/);
  }
});

test('server-side grading computes exact score, passed threshold, and wrongWords list', () => {
  const { ledger } = buildPrivateAssessmentQuestions(sampleVocab, 10);
  const perfect = ledger.map((item) => ({ questionId: item.questionId, choiceId: item.correctChoiceId }));
  const resPass = gradePrivateAssessmentAnswers(ledger, perfect);
  assert.equal(resPass.score, 10);
  assert.equal(resPass.accuracy, 100);
  assert.equal(resPass.passed, true);
  assert.equal(resPass.wrongWords.length, 0);

  // 6/10 = 60% < 70% checkpoint threshold => fail + 4 wrong words for mandatory review
  const sixCorrect = ledger.map((item, idx) => ({
    questionId: item.questionId,
    choiceId: idx < 6 ? item.correctChoiceId : Object.keys(item.choiceMap).find((id) => id !== item.correctChoiceId)!,
  }));
  const resFail = gradePrivateAssessmentAnswers(ledger, sixCorrect, CHECKPOINT_PASS_ACCURACY);
  assert.equal(resFail.score, 6);
  assert.equal(resFail.accuracy, 60);
  assert.equal(resFail.passed, false);
  assert.equal(resFail.wrongWords.length, 4);
});

test('hard checkpoint gate blocks next world until boss checkpoint post-test is passed', () => {
  const world1Cleared = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  // Backward-compatible when passedCheckpoints is omitted
  assert.equal(isStageUnlocked({ targetStageNumber: 11, completedStages: world1Cleared }), true);

  // Hard gate active when passedCheckpoints is supplied
  assert.equal(
    isStageUnlocked({ targetStageNumber: 11, completedStages: world1Cleared, passedCheckpoints: new Set() }),
    false
  );
  assert.equal(getPendingCheckpointGate(world1Cleared, new Set()), 10);

  // Unlocks stage 11 once checkpoint 10 is passed
  assert.equal(
    isStageUnlocked({ targetStageNumber: 11, completedStages: world1Cleared, passedCheckpoints: new Set([10]) }),
    true
  );
  assert.equal(getPendingCheckpointGate(world1Cleared, new Set([10])), null);
});
