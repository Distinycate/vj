import {
  ADVANCED_MODULES,
  ALL_GRAMMAR_MODULES,
  FOUNDATION_MODULES,
  getModuleById,
  getModulesByCurriculum,
} from '../../../lib/grammar/catalog.ts';
import type {
  GrammarCurriculumId,
  GrammarLesson,
  GrammarModule,
  GrammarQuestion,
  LessonDifficulty,
} from '../../../lib/grammar/types.ts';
import { FOUNDATION_LESSONS } from './foundation/index.ts';
import { ADVANCED_LESSONS } from './advanced/index.ts';

export const ALL_KB_LESSONS: GrammarLesson[] = [
  ...FOUNDATION_LESSONS,
  ...ADVANCED_LESSONS,
];

const LESSON_MAP = new Map<string, GrammarLesson>(
  ALL_KB_LESSONS.map((l) => [l.id, l]),
);

export function getAllKbLessons(includeUnpublished = false): GrammarLesson[] {
  if (includeUnpublished) return ALL_KB_LESSONS;
  return ALL_KB_LESSONS.filter((l) => l.status === 'published');
}

export function getKbLessonById(
  lessonId: string,
  includeUnpublished = false,
): GrammarLesson | undefined {
  const lesson = LESSON_MAP.get(lessonId);
  if (!lesson) return undefined;
  if (!includeUnpublished && lesson.status !== 'published') return undefined;
  return lesson;
}

export function getKbLessonsByModule(
  moduleId: string,
  includeUnpublished = false,
): GrammarLesson[] {
  return getAllKbLessons(includeUnpublished)
    .filter((l) => l.moduleId === moduleId)
    .sort((a, b) => a.lessonNumber - b.lessonNumber);
}

export function searchKbLessons(filters: {
  curriculum?: GrammarCurriculumId;
  grade?: number;
  difficulty?: LessonDifficulty;
  query?: string;
  includeUnpublished?: boolean;
}): GrammarLesson[] {
  const q = filters.query?.trim().toLowerCase() ?? '';
  return getAllKbLessons(filters.includeUnpublished).filter((l) => {
    if (filters.curriculum && l.curriculum !== filters.curriculum) return false;
    if (filters.grade && !l.gradeLevels.includes(filters.grade)) return false;
    if (filters.difficulty && l.difficulty !== filters.difficulty) return false;
    if (q) {
      const hay = `${l.id} ${l.title.en} ${l.title.th} ${l.summary.keyTakeawaysTh.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function getAllSharedQuestions(filters?: {
  curriculum?: GrammarCurriculumId;
  moduleId?: string;
  lessonId?: string;
}): GrammarQuestion[] {
  const lessons = getAllKbLessons(false).filter((l) => {
    if (filters?.curriculum && l.curriculum !== filters.curriculum) return false;
    if (filters?.moduleId && l.moduleId !== filters.moduleId) return false;
    if (filters?.lessonId && l.id !== filters.lessonId) return false;
    return true;
  });

  const questions: GrammarQuestion[] = [];
  for (const l of lessons) {
    questions.push(...l.guidedPractice, ...l.independentPractice, ...l.assessment);
  }
  return questions;
}

export {
  ADVANCED_MODULES,
  ALL_GRAMMAR_MODULES,
  FOUNDATION_MODULES,
  getModuleById,
  getModulesByCurriculum,
};
