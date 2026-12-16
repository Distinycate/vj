import assert from 'node:assert/strict';
import test from 'node:test';
import {
  UNIFIED_COURSE_PATH,
  getKbQuestionsForTeachUnit,
} from './unifiedCoursePath.ts';
import { ALL_KB_LESSONS } from '../../data/grammar/kb/index.ts';
import {
  ALL_TEACHING_UNITS,
  getClassroomTrack,
} from '../../data/grammar/grammarPresentationData.ts';

test('UNIFIED_COURSE_PATH defines exact 20 sequential lessons with valid KB and teach unit links', () => {
  assert.equal(UNIFIED_COURSE_PATH.length, 20);
  assert.deepEqual(
    UNIFIED_COURSE_PATH.map((s) => s.order),
    Array.from({ length: 20 }, (_, i) => i + 1),
  );

  const kbById = new Map(ALL_KB_LESSONS.map((l) => [l.id, l]));
  const teachUnitNums = new Set(ALL_TEACHING_UNITS.map((u) => u.unitNumber));

  for (const step of UNIFIED_COURSE_PATH) {
    const primaryLesson = kbById.get(step.kbLessonId);
    assert.ok(primaryLesson, `Primary KB lesson ${step.kbLessonId} (บทที่ ${step.order}) must exist`);

    const poolSize =
      primaryLesson.guidedPractice.length +
      primaryLesson.independentPractice.length +
      primaryLesson.assessment.length;
    assert.ok(
      poolSize >= 10,
      `Primary KB lesson ${step.kbLessonId} must have >=10 questions for 10-question round (has ${poolSize})`,
    );

    for (const relId of step.relatedKbLessonIds) {
      assert.ok(kbById.has(relId), `Related KB lesson ${relId} (บทที่ ${step.order}) must exist`);
    }

    assert.ok(
      teachUnitNums.has(step.teachUnitNumber),
      `Teach unit ${step.teachUnitNumber} (บทที่ ${step.order}) must exist in ALL_TEACHING_UNITS`,
    );

    const drillPool = getKbQuestionsForTeachUnit(step.teachUnitNumber);
    assert.ok(
      drillPool.length >= 10,
      `Teacher Big-Screen drill pool for unit ${step.teachUnitNumber} must have >=10 MCQs`,
    );
  }
});

test('CORE classroom teaching track matches UNIFIED_COURSE_PATH unit order 1-to-1', () => {
  const coreTrack = getClassroomTrack('CORE');
  assert.equal(coreTrack.id, 'CORE');
  assert.deepEqual(
    coreTrack.lessons.map((l) => l.unitNumber),
    UNIFIED_COURSE_PATH.map((s) => s.teachUnitNumber),
  );
});
