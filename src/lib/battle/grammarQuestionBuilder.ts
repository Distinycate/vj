import { normalizeAnswer } from '../quizUtils.ts';
import { getPlainThaiQuestionsForUnit } from '../grammar/plainThaiLessonPack.ts';
import {
  UNIFIED_COURSE_PATH,
  type UnifiedCourseStep,
} from '../grammar/unifiedCourseMeta.ts';
import { cleanQuestionText } from './questionBuilder.ts';
import type { BattleQuestion } from './battleTypes.ts';

export type BattleQuestionMode = 'vocab' | 'grammar' | 'mixed';
export type GrammarScopeId =
  | 'all'
  | 'phase-1'
  | 'phase-2'
  | 'phase-3'
  | 'phase-4'
  | `lesson-${number}`;

function shuffleArray<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function normalizeBattleQuestionMode(raw: string | null | undefined): BattleQuestionMode {
  if (raw === 'grammar' || raw === 'mixed') return raw;
  return 'vocab';
}

export function normalizeGrammarScope(raw: string | null | undefined): GrammarScopeId {
  if (!raw || raw === 'all') return 'all';
  if (raw === 'phase-1' || raw === 'phase-2' || raw === 'phase-3' || raw === 'phase-4') {
    return raw;
  }
  const m = /^lesson-(\d+)$/.exec(raw);
  if (m) {
    const num = Number(m[1]);
    if (Number.isInteger(num) && num >= 1 && num <= UNIFIED_COURSE_PATH.length) {
      return `lesson-${num}`;
    }
  }
  return 'all';
}

export function resolveStepsForScope(scope: GrammarScopeId): UnifiedCourseStep[] {
  if (scope === 'all') return UNIFIED_COURSE_PATH;
  if (scope.startsWith('phase-')) {
    const phaseNum = Number(scope.slice(6));
    const matched = UNIFIED_COURSE_PATH.filter((s) => s.phaseNumber === phaseNum);
    return matched.length > 0 ? matched : UNIFIED_COURSE_PATH;
  }
  if (scope.startsWith('lesson-')) {
    const order = Number(scope.slice(7));
    const found = UNIFIED_COURSE_PATH.find((s) => s.order === order);
    return found ? [found] : UNIFIED_COURSE_PATH;
  }
  return UNIFIED_COURSE_PATH;
}

function stripChoiceLabelPrefix(raw: string): string {
  return cleanQuestionText(raw).replace(/^(?:[A-D]|[1-4])[.)]\s+/i, '').trim();
}

function leaksAnswerInTranslation(translation: string, correctChoice: string): boolean {
  const cleanCorrect = correctChoice.trim();
  if (cleanCorrect.length < 2) return false;
  // Only check ASCII English words so normal Thai phrasing isn't falsely flagged
  if (!/[a-zA-Z]{2,}/.test(cleanCorrect)) return false;
  return translation.toLowerCase().includes(cleanCorrect.toLowerCase());
}

/**
 * Builds shuffled 4-choice Grammar Battle questions from the unified 20-lesson plain-Thai bank.
 * Safe for fast-paced classroom Boss Raid play:
 * - Prefers crisp single-sentence questions that fit cleanly on phones
 * - Shuffles all 4 choices and remaps `correctIndex` accurately
 * - Never leaks the English answer inside the Thai prompt label
 */
export function buildGrammarBattleQuestions(
  scope: GrammarScopeId = 'all',
  limit = 80,
  rng: () => number = Math.random,
): BattleQuestion[] {
  const steps = resolveStepsForScope(scope);
  const snappyPool: Array<{ step: UnifiedCourseStep; q: ReturnType<typeof getPlainThaiQuestionsForUnit>[number] }> = [];
  const extendedPool: Array<{ step: UnifiedCourseStep; q: ReturnType<typeof getPlainThaiQuestionsForUnit>[number] }> = [];
  const seenIds = new Set<string>();

  for (const step of steps) {
    const slides = getPlainThaiQuestionsForUnit(step.teachUnitNumber);
    for (const q of slides) {
      if (seenIds.has(q.id)) continue;
      seenIds.add(q.id);
      const cleanPrompt = cleanQuestionText(q.prompt);
      if (!cleanPrompt) continue;
      const isSnappy = !q.passageContext && cleanPrompt.length <= 145;
      if (isSnappy) {
        snappyPool.push({ step, q });
      } else {
        extendedPool.push({ step, q });
      }
    }
  }

  const orderedCandidates = [
    ...shuffleArray(snappyPool, rng),
    ...shuffleArray(extendedPool, rng),
  ];

  const results: BattleQuestion[] = [];

  for (const { step, q } of orderedCandidates) {
    if (results.length >= limit) break;

    const cleanPrompt = cleanQuestionText(q.prompt);
    const cleanedChoices = q.choices.map((c) => stripChoiceLabelPrefix(c));
    if (cleanedChoices.length !== 4 || cleanedChoices.some((c) => !c)) continue;

    const uniqueKeys = new Set(cleanedChoices.map((c) => normalizeAnswer(c)));
    if (uniqueKeys.size !== 4) continue;

    const correctText = cleanedChoices[q.correctIndex];
    if (!correctText) continue;

    const tagged = cleanedChoices.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffled = shuffleArray(tagged, rng);
    const correctIndex = shuffled.findIndex((item) => item.isCorrect);
    if (correctIndex < 0 || correctIndex > 3) continue;

    const cleanTrans = cleanQuestionText(q.promptTranslation || '');
    const canShowTrans =
      cleanTrans.length > 0 &&
      cleanTrans.length <= 68 &&
      !leaksAnswerInTranslation(cleanTrans, correctText);

    const promptLabel = canShowTrans
      ? `ไวยากรณ์ บทที่ ${step.order} • แปล: ${cleanTrans}`
      : `ไวยากรณ์ บทที่ ${step.order} • ${step.titleTh}`;

    results.push({
      id: `gq-${step.order}-${q.id}-${results.length}`,
      prompt: cleanPrompt,
      promptLabel,
      stageNumber: step.order,
      choices: [
        shuffled[0].text,
        shuffled[1].text,
        shuffled[2].text,
        shuffled[3].text,
      ],
      correctIndex: correctIndex as 0 | 1 | 2 | 3,
    });
  }

  return results;
}

/**
 * Alternates Vocab and Grammar questions 1-by-1 so Mixed Boss Raid stays varied and exciting.
 */
export function interleaveBattleQuestions(
  vocabQuestions: BattleQuestion[],
  grammarQuestions: BattleQuestion[],
  limit = 80,
): BattleQuestion[] {
  const out: BattleQuestion[] = [];
  let vIdx = 0;
  let gIdx = 0;

  while (out.length < limit && (vIdx < vocabQuestions.length || gIdx < grammarQuestions.length)) {
    if (vIdx < vocabQuestions.length) {
      out.push(vocabQuestions[vIdx++]);
    }
    if (out.length < limit && gIdx < grammarQuestions.length) {
      out.push(grammarQuestions[gIdx++]);
    }
  }

  return out;
}
