import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ADVANCED_MODULES,
  ALL_GRAMMAR_MODULES,
  FOUNDATION_MODULES,
} from './catalog.ts';
import { WORD_CLASS_LIST, getMasteryBand } from './taxonomy.ts';
import {
  buildSyntaxTreeFromBracket,
  validateSyntaxTreeExample,
} from './syntaxTree.ts';
import {
  gradeQuestionResponse,
  stripAssessmentAnswers,
  validatePublishedLesson,
} from './validation.ts';
import { ALL_KB_LESSONS } from '../../data/grammar/kb/index.ts';

test('Catalog defines exact 25 modules and 283 lesson IDs per Master Spec', () => {
  assert.equal(FOUNDATION_MODULES.length, 13);
  assert.equal(ADVANCED_MODULES.length, 12);
  assert.equal(ALL_GRAMMAR_MODULES.length, 25);

  const foundationCount = FOUNDATION_MODULES.reduce((sum, m) => sum + m.lessonIds.length, 0);
  const advancedCount = ADVANCED_MODULES.reduce((sum, m) => sum + m.lessonIds.length, 0);

  assert.equal(foundationCount, 141);
  assert.equal(advancedCount, 142);
  assert.equal(foundationCount + advancedCount, 283);

  const allIds = ALL_GRAMMAR_MODULES.flatMap((m) => m.lessonIds);
  assert.equal(new Set(allIds).size, 283);
});

test('Taxonomy includes all 14 word classes and 4 mastery bands', () => {
  assert.equal(WORD_CLASS_LIST.length, 14);
  assert.equal(getMasteryBand(0).id, 'developing');
  assert.equal(getMasteryBand(49).id, 'developing');
  assert.equal(getMasteryBand(50).id, 'understanding');
  assert.equal(getMasteryBand(69).id, 'understanding');
  assert.equal(getMasteryBand(70).id, 'application');
  assert.equal(getMasteryBand(84).id, 'application');
  assert.equal(getMasteryBand(85).id, 'mastery');
  assert.equal(getMasteryBand(100).id, 'mastery');
});

test('Syntax tree parser & validator preserves leaf order and supports ambiguous alternatives', () => {
  const bracket1 =
    '[S [NP [Pron I]] [VP [V saw] [NP [Det the] [N man]] [PP [P with] [NP [Det a] [N telescope]]]]]';
  const bracket2 =
    '[S [NP [Pron I]] [VP [V saw] [NP [Det the] [N man] [PP [P with] [NP [Det a] [N telescope]]]]]]';

  const res = validateSyntaxTreeExample({
    id: 'ambig-test',
    titleTh: 'ความกำกวม PP Attachment',
    sentence: 'I saw the man with a telescope.',
    translationTh: 'ฉันเห็นผู้ชายกับกล้องโทรทรรศน์',
    mode: 'advanced',
    bracketNotation: bracket1,
    root: buildSyntaxTreeFromBracket(bracket1, 'p1'),
    alternativeTrees: [
      {
        interpretationTh: 'ฉันเห็นผู้ชายที่มีกล้องโทรทรรศน์',
        bracketNotation: bracket2,
        root: buildSyntaxTreeFromBracket(bracket2, 'p2'),
      },
    ],
  });

  assert.equal(res.valid, true, res.errors.join('; '));
  assert.deepEqual(res.leafIndices, [0, 1, 2, 3, 4, 5, 6]);
});

test('Assessment stripping removes answer keys and grading supports multiple answers', () => {
  if (ALL_KB_LESSONS.length === 0) return;
  const sampleLesson = ALL_KB_LESSONS[0];
  const sampleQ = sampleLesson.assessment[0];
  const stripped = stripAssessmentAnswers(sampleQ);
  assert.equal('acceptedAnswers' in stripped, false);
  assert.equal('explanationTh' in stripped, false);

  const graded = gradeQuestionResponse(sampleQ, sampleQ.acceptedAnswers[0]);
  assert.equal(graded.isCorrect, true);
});

test('All authored published lessons pass 17-component validation with unique IDs', () => {
  const seen = new Set<string>();
  for (const lesson of ALL_KB_LESSONS) {
    assert.equal(seen.has(lesson.id), false, `Duplicate lesson ID: ${lesson.id}`);
    seen.add(lesson.id);
    if (lesson.status === 'published') {
      const res = validatePublishedLesson(lesson);
      assert.equal(res.valid, true, `${lesson.id}: ${res.errors.join('; ')}`);
    }
  }
});
