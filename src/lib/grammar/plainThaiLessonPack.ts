import { ALL_TEACHING_UNITS } from '../../data/grammar/grammarPresentationData.ts';
import { EXTRA_BEGINNER_QUESTIONS_BY_UNIT } from '../../data/grammar/extraBeginnerQuestions.ts';
import { expandGrammarAbbreviations } from '../../data/grammar/plainThaiFormatter.ts';
import type { GrammarTeachingUnit, TeachingQuestionSlide } from '../../data/grammar/types.ts';
import {
  UNIFIED_COURSE_PATH,
  findUnifiedStepByKbLessonId,
  findUnifiedStepByOrder,
  type UnifiedCourseStep,
} from './unifiedCourseMeta.ts';

export interface PlainThaiSummaryCard {
  whenToUseTh: string;
  goldenTrickTh: string;
  keyFormulas: Array<{ title: string; formula: string; bullets: string[] }>;
  examples: Array<{ sentence: string; translation: string; note?: string }>;
  traps: Array<{ trap: string; howToFix: string }>;
}

export interface PlainThaiLessonPack {
  step: UnifiedCourseStep;
  summary: PlainThaiSummaryCard;
  questions: TeachingQuestionSlide[];
}

function cleanText(text: string | undefined): string {
  if (!text) return '';
  return expandGrammarAbbreviations(text)
    .replace(/\[(?:Pre-)?[A-C][12]\]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function sanitizeQuestion(q: TeachingQuestionSlide): TeachingQuestionSlide {
  return {
    ...q,
    sourceTag: q.sourceTag ? cleanText(q.sourceTag) : undefined,
    clueText: cleanText(q.clueText),
    howToApproach: q.howToApproach?.map((s) => cleanText(s)),
    mustKnowRule: q.mustKnowRule ? cleanText(q.mustKnowRule) : undefined,
    eliminationReason: cleanText(q.eliminationReason),
    explanation: cleanText(q.explanation),
    keyTakeaway: q.keyTakeaway ? cleanText(q.keyTakeaway) : undefined,
    choiceBreakdowns: [
      cleanText(q.choiceBreakdowns[0]),
      cleanText(q.choiceBreakdowns[1]),
      cleanText(q.choiceBreakdowns[2]),
      cleanText(q.choiceBreakdowns[3]),
    ],
  };
}

function buildSummaryCard(unit: GrammarTeachingUnit, step: UnifiedCourseStep): PlainThaiSummaryCard {
  const keyFormulas = unit.conceptSlides.slice(0, 3).map((sl) => ({
    title: cleanText(sl.slideTitle),
    formula: cleanText(sl.keyFormula),
    bullets: sl.bulletPoints.slice(0, 3).map((b) => cleanText(b)),
  }));

  const examples: Array<{ sentence: string; translation: string; note?: string }> = [];
  for (const sl of unit.conceptSlides) {
    if (sl.gradedExamples) {
      for (const ex of sl.gradedExamples) {
        if (examples.length >= 4) break;
        examples.push({
          sentence: ex.sentence,
          translation: ex.translation,
          note: cleanText(ex.note),
        });
      }
    }
    if (examples.length < 4 && sl.signalTable) {
      for (const row of sl.signalTable) {
        if (examples.length >= 4) break;
        if (row.example && row.exampleTranslation) {
          examples.push({
            sentence: row.example,
            translation: row.exampleTranslation,
            note: cleanText(row.ruleOrMeaning),
          });
        }
      }
    }
  }

  const traps: Array<{ trap: string; howToFix: string }> = [];
  for (const sl of unit.conceptSlides) {
    if (sl.commonTrap?.trap && traps.length < 3) {
      traps.push({
        trap: cleanText(sl.commonTrap.trap),
        howToFix: cleanText(sl.commonTrap.howToFix),
      });
    }
  }

  return {
    whenToUseTh: cleanText(unit.overview || step.shortDescTh),
    goldenTrickTh: cleanText(unit.goldenTrick),
    keyFormulas,
    examples,
    traps,
  };
}

const unitByNumber = new Map<number, GrammarTeachingUnit>(
  ALL_TEACHING_UNITS.map((u) => [u.unitNumber, u]),
);

export function getPlainThaiQuestionsForUnit(unitNumber: number): TeachingQuestionSlide[] {
  const unit = unitByNumber.get(unitNumber);
  const base: TeachingQuestionSlide[] = unit
    ? [...unit.practiceQuestions, ...unit.realOnetQuestions]
    : [];
  const extras = EXTRA_BEGINNER_QUESTIONS_BY_UNIT[unitNumber] ?? [];
  const seen = new Set<string>();
  const combined: TeachingQuestionSlide[] = [];

  for (const q of [...base, ...extras]) {
    if (seen.has(q.id)) continue;
    seen.add(q.id);
    combined.push(sanitizeQuestion(q));
  }

  return combined;
}

export function getPlainThaiLessonPackByOrder(order: number): PlainThaiLessonPack | null {
  const step = findUnifiedStepByOrder(order);
  if (!step) return null;
  const unit = unitByNumber.get(step.teachUnitNumber);
  if (!unit) return null;

  return {
    step,
    summary: buildSummaryCard(unit, step),
    questions: getPlainThaiQuestionsForUnit(step.teachUnitNumber),
  };
}

export function findPlainThaiQuestionForLessonId(
  kbLessonId: string,
  questionId: string,
): TeachingQuestionSlide | null {
  const step = findUnifiedStepByKbLessonId(kbLessonId);
  if (step) {
    const found = getPlainThaiQuestionsForUnit(step.teachUnitNumber).find(
      (q) => q.id === questionId,
    );
    if (found) return found;
  }

  for (const s of UNIFIED_COURSE_PATH) {
    const found = getPlainThaiQuestionsForUnit(s.teachUnitNumber).find(
      (q) => q.id === questionId,
    );
    if (found) return found;
  }

  return null;
}
