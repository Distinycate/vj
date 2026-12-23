import assert from 'node:assert/strict';
import test from 'node:test';
import { convertTeachingLessonToBattleQuestions } from './teachingQuestionAdapter.ts';
import LESSON_T08 from '../../data/teaching/lessons/T-08.ts';

test('convertTeachingLessonToBattleQuestions maps T-08 exercises cleanly to BattleQuestion[]', () => {
  const questions = convertTeachingLessonToBattleQuestions(LESSON_T08);
  assert.equal(questions.length, 5);
  assert.equal(questions[0].choices.length, 4);
  assert.equal(questions[0].correctIndex, 1); // B = studied
  assert.equal(questions[0].stageNumber, LESSON_T08.order);
  assert.ok(questions[0].id.startsWith('teach-T-08-'));
});
