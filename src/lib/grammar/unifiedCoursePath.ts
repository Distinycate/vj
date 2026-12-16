import { getAllKbLessons } from '../../data/grammar/kb/index.ts';
import type { GrammarQuestion } from './types.ts';
import {
  UNIFIED_COURSE_PATH,
  findUnifiedStepByKbLessonId,
  findUnifiedStepByOrder,
  findUnifiedStepByUnitNumber,
  type UnifiedCourseStep,
} from './unifiedCourseMeta.ts';

export {
  UNIFIED_COURSE_PATH,
  findUnifiedStepByKbLessonId,
  findUnifiedStepByOrder,
  findUnifiedStepByUnitNumber,
  type UnifiedCourseStep,
};

/**
 * Returns balanced MCQ questions from the Grammar KB matching a given teaching unitNumber
 * (used by the Teacher Big-Screen Classroom Q&A mode in /admin/teach).
 */
export function getKbQuestionsForTeachUnit(unitNumber: number): GrammarQuestion[] {
  const step = findUnifiedStepByUnitNumber(unitNumber);
  const allLessons = getAllKbLessons(false);

  if (step) {
    const idSet = new Set(step.relatedKbLessonIds);
    const exact = allLessons
      .filter((l) => idSet.has(l.id))
      .flatMap((l) => [...l.guidedPractice, ...l.independentPractice, ...l.assessment])
      .filter((q) => q.options && q.options.length >= 2);
    if (exact.length >= 10) return exact;

    const modQs = allLessons
      .filter((l) => l.moduleId === step.kbModuleId)
      .flatMap((l) => [...l.guidedPractice, ...l.independentPractice, ...l.assessment])
      .filter((q) => q.options && q.options.length >= 2);
    if (modQs.length > 0) return modQs;
  }

  // Fallback: all foundation MCQs
  return allLessons
    .filter((l) => l.curriculum === 'foundation')
    .flatMap((l) => [...l.guidedPractice, ...l.independentPractice, ...l.assessment])
    .filter((q) => q.options && q.options.length >= 2);
}
