import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ADVANCED_CURRICULUM_UNITS,
  ALL_G40_LESSONS,
  BBL_ROLE_LABELS,
  GRAMMAR_CURRICULUM_40,
  getG40LessonByCode,
  resolveG40Target,
} from './curriculum40.ts';
import { ALL_TEACHING_UNITS } from '../../data/grammar/grammarPresentationData.ts';
import { buildGrammarBattleQuestions } from '../battle/grammarQuestionBuilder.ts';
import { get40LessonLegacyIds, resolveLegacyTo40LessonId } from './legacyMapping.ts';

test('curriculum40 defines exactly 10 chapters, 40 unique sub-lessons (G01.1–G10.4), and 3 ADV units', () => {
  assert.equal(GRAMMAR_CURRICULUM_40.length, 10);
  assert.equal(ALL_G40_LESSONS.length, 40);
  assert.equal(ADVANCED_CURRICULUM_UNITS.length, 3);

  const codes = new Set(ALL_G40_LESSONS.map((l) => l.code));
  assert.equal(codes.size, 40, 'All 40 lesson codes must be unique');
  assert.equal(ALL_G40_LESSONS[0].code, 'G01.1');
  assert.equal(ALL_G40_LESSONS[39].code, 'G10.4');
});

test('every G01.1–G10.4 lesson includes all 5 instructional steps and valid BBL color role', () => {
  for (const lesson of ALL_G40_LESSONS) {
    assert.ok(lesson.bblTeachHref.startsWith('/admin/teach'));
    assert.ok(lesson.practiceHref.startsWith('/grammar/lesson/'));
    assert.ok(lesson.onetExtraHref.startsWith('/challenge/onet'));
    assert.ok(lesson.artifactPromptTh.length >= 10);
    assert.ok(lesson.exitActivities.exitTicketHref.includes('poll=1'));
    assert.ok(lesson.exitActivities.bombPassHref.startsWith('/admin/battle/bomb-pass'));
    assert.ok(lesson.exitActivities.bossRaidHref.startsWith('/admin/battle/boss-raid'));
    assert.ok(BBL_ROLE_LABELS[lesson.bblFocus]);
    assert.ok(lesson.legacyKbLessonIds.length >= 1);
  }
});

test('legacy KB IDs map losslessly to G01.1–G10.4 codes', () => {
  assert.equal(resolveLegacyTo40LessonId('F-M01-L01'), 'G01.1');
  assert.equal(resolveLegacyTo40LessonId('F-M12-L02'), 'G09.3');
  assert.equal(resolveLegacyTo40LessonId('F-M13-L14'), 'G10.4');
  assert.ok(get40LessonLegacyIds('G05.6').includes('F-M07-L07'));
  assert.equal(getG40LessonByCode('G07.4')?.chapterNumber, 7);
});

test('every G01.1–G10.4 lesson resolves to a real presentation unit and >=4 grammar battle questions', () => {
  const unitSet = new Set(ALL_TEACHING_UNITS.map((u) => u.unitNumber));
  for (const lesson of ALL_G40_LESSONS) {
    const target = resolveG40Target(lesson.code);
    assert.ok(target, `Missing target mapping for ${lesson.code}`);
    assert.ok(
      unitSet.has(target.teachUnitNumber),
      `${lesson.code} points to unknown teachUnitNumber ${target.teachUnitNumber}`,
    );
    assert.ok(
      target.unifiedStepOrder >= 1 && target.unifiedStepOrder <= 20,
      `${lesson.code} unifiedStepOrder out of range: ${target.unifiedStepOrder}`,
    );
    const qs = buildGrammarBattleQuestions(`lesson-${target.unifiedStepOrder}`, 20);
    assert.ok(
      qs.length >= 4,
      `${lesson.code} (lesson-${target.unifiedStepOrder}) has fewer than 4 battle questions`,
    );
  }
});
