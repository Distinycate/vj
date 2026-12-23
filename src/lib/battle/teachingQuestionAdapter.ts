import type { TeachingLesson } from '../../data/teaching/types.ts';
import type { BattleQuestion } from './battleTypes.ts';

const KEY_TO_INDEX: Record<'A' | 'B' | 'C' | 'D', 0 | 1 | 2 | 3> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

/**
 * Converts exercises from a VJ Teach v2.0 lesson (T-00..T-27) into Boss Raid / Live Arcade
 * BattleQuestion items without touching student campaign stages.
 */
export function convertTeachingLessonToBattleQuestions(lesson: TeachingLesson): BattleQuestion[] {
  const out: BattleQuestion[] = [];
  for (const slide of lesson.slides) {
    if (slide.kind !== 'exercise') continue;
    if (slide.options.length !== 4) continue;
    const correctIndex = KEY_TO_INDEX[slide.correctKey];
    out.push({
      id: `teach-${lesson.id}-${slide.id}`,
      prompt: slide.promptEn,
      promptLabel: `${lesson.id} ${lesson.titleTh}`,
      stageNumber: lesson.order,
      choices: [
        slide.options[0].label,
        slide.options[1].label,
        slide.options[2].label,
        slide.options[3].label,
      ],
      correctIndex,
    });
  }
  return out;
}
