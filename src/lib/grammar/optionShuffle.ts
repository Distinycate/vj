import type { GrammarQuestion, QuestionOption } from './types.ts';
import type { TeachingQuestionSlide } from '../../data/grammar/types.ts';

const FOUR_LETTERS = ['A', 'B', 'C', 'D'] as const;
type FourLetter = (typeof FOUR_LETTERS)[number];

/** Deterministic 32-bit FNV-1a hash (SSR-safe). */
export function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pure Fisher-Yates shuffle using a numeric seed. */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  const rand = createRng(seed);
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const POSITION_DEPENDENT_RE =
  /(?:ถูกทุกข้อ|ถูกทั้ง|ผิดทุกข้อ|ไม่มีข้อถูก|all of the above|none of the above|both\s+[A-D]\s+and\s+[A-D]|ข้อ\s*[A-D]\s*และ\s*[A-D])/i;

export function hasPositionDependentChoice(texts: readonly string[]): boolean {
  return texts.some((t) => POSITION_DEPENDENT_RE.test(t));
}

/**
 * Safely remaps explicit choice letter mentions in Thai/English explanation text
 * (e.g. "ข้อ A", "ช้อยส์ B", "(C)", "A." at start of line) without colliding on swaps.
 */
export function remapLetterReferences(
  text: string,
  oldToNew: Record<string, string>,
): string {
  if (!text) return text;
  let out = text;

  // Replace explicit Thai/English choice labels with temporary tokens first
  const patterns: Array<[RegExp, (m: string, prefix: string, letter: string, suffix: string) => string]> = [
    // e.g. "ข้อ A", "ข้อ A,", "ช้อยส์ B", "ตัวเลือก C", "option D"
    [
      /(ข้อ|ช้อยส์|ตัวเลือก|option|choice)(\s*)([A-D])(?![A-Za-z])/gi,
      (_m, p1, p2, letter) => `${p1}${p2}__CHOICE_${letter.toUpperCase()}__`,
    ],
    // e.g. "(A)" or "[B]"
    [
      /([(\[])([A-D])([)\]])/g,
      (_m, p1, letter, p3) => `${p1}__CHOICE_${letter}__${p3}`,
    ],
    // e.g. start of string "A." or "A)" or "A:"
    [
      /(^|\s)([A-D])([.):])(?=\s|$)/g,
      (_m, p1, letter, p3) => `${p1}__CHOICE_${letter}__${p3}`,
    ],
  ];

  for (const [re, replacer] of patterns) {
    out = out.replace(re, replacer as (...args: string[]) => string);
  }

  for (const letter of FOUR_LETTERS) {
    const mapped = oldToNew[letter] ?? letter;
    out = out.replaceAll(`__CHOICE_${letter}__`, mapped);
  }
  return out;
}

/**
 * Deterministically permutes a 4-choice KB question so its correct answer lands on
 * `targetSlot` (0=A, 1=B, 2=C, 3=D), remapping acceptedAnswers and distractorExplanations.
 */
export function balanceKbQuestionOptions(
  q: GrammarQuestion,
  targetSlot: number,
): GrammarQuestion {
  if (!q.options || q.options.length !== 4) return q;
  if (q.acceptedAnswers.length !== 1) return q;

  const ids = q.options.map((o) => o.id.trim().toUpperCase());
  if (!FOUR_LETTERS.every((l, i) => ids[i] === l)) return q;

  const ansLetter = q.acceptedAnswers[0].trim().toUpperCase() as FourLetter;
  const correctOldIdx = FOUR_LETTERS.indexOf(ansLetter);
  if (correctOldIdx === -1) return q;

  if (hasPositionDependentChoice(q.options.map((o) => o.text))) return q;

  const desiredIdx = ((targetSlot % 4) + 4) % 4;
  const distractorOldIndices = [0, 1, 2, 3].filter((i) => i !== correctOldIdx);
  const shuffledDistractors = seededShuffle(distractorOldIndices, hashString(`${q.id}:dist`));

  // Build newOrder[newIdx] = oldIdx
  const newOrder: number[] = [];
  let dCursor = 0;
  for (let newIdx = 0; newIdx < 4; newIdx++) {
    if (newIdx === desiredIdx) {
      newOrder.push(correctOldIdx);
    } else {
      newOrder.push(shuffledDistractors[dCursor++]);
    }
  }

  // If identity permutation, skip work
  if (newOrder.every((oldIdx, newIdx) => oldIdx === newIdx)) return q;

  const oldToNew: Record<string, string> = {};
  const newOptions: QuestionOption[] = newOrder.map((oldIdx, newIdx) => {
    const oldLetter = FOUR_LETTERS[oldIdx];
    const newLetter = FOUR_LETTERS[newIdx];
    oldToNew[oldLetter] = newLetter;
    return {
      id: newLetter,
      label: newLetter,
      text: q.options![oldIdx].text,
    };
  });

  let newDistractorExplanations: Record<string, string> | undefined;
  if (q.distractorExplanations) {
    newDistractorExplanations = {};
    for (const [oldKey, exp] of Object.entries(q.distractorExplanations)) {
      const normKey = oldKey.trim().toUpperCase();
      const mappedKey = oldToNew[normKey] ?? oldKey;
      newDistractorExplanations[mappedKey] = remapLetterReferences(exp, oldToNew);
    }
  }

  return {
    ...q,
    options: newOptions,
    acceptedAnswers: [FOUR_LETTERS[desiredIdx]],
    explanationTh: remapLetterReferences(q.explanationTh, oldToNew),
    distractorExplanations: newDistractorExplanations,
  };
}

/**
 * Deterministically permutes a 4-choice TeachingQuestionSlide (used in /admin/teach)
 * so correctIndex distributes evenly across 0..3 while keeping choiceBreakdowns and
 * eliminatedIndices synchronized.
 */
export function balanceTeachingQuestionSlide(
  q: TeachingQuestionSlide,
  targetSlot: number,
): TeachingQuestionSlide {
  if (!q.choices || q.choices.length !== 4) return q;
  if (hasPositionDependentChoice(q.choices)) return q;

  const desiredIdx = ((targetSlot % 4) + 4) % 4;
  const correctOldIdx = q.correctIndex;
  const distractorOldIndices = [0, 1, 2, 3].filter((i) => i !== correctOldIdx);
  const shuffledDistractors = seededShuffle(distractorOldIndices, hashString(`${q.id}:teach`));

  const newOrder: number[] = [];
  let dCursor = 0;
  for (let newIdx = 0; newIdx < 4; newIdx++) {
    if (newIdx === desiredIdx) {
      newOrder.push(correctOldIdx);
    } else {
      newOrder.push(shuffledDistractors[dCursor++]);
    }
  }

  if (newOrder.every((oldIdx, newIdx) => oldIdx === newIdx)) return q;

  const oldToNewIdx = new Map<number, number>();
  const oldToNewLetter: Record<string, string> = {};
  newOrder.forEach((oldIdx, newIdx) => {
    oldToNewIdx.set(oldIdx, newIdx);
    oldToNewLetter[FOUR_LETTERS[oldIdx]] = FOUR_LETTERS[newIdx];
  });

  const newChoices = newOrder.map((oldIdx) => q.choices[oldIdx]) as [string, string, string, string];
  const newBreakdowns = newOrder.map((oldIdx) =>
    remapLetterReferences(q.choiceBreakdowns[oldIdx] ?? '', oldToNewLetter),
  ) as [string, string, string, string];
  const newEliminated = (q.eliminatedIndices ?? [])
    .map((oldIdx) => oldToNewIdx.get(oldIdx))
    .filter((idx): idx is number => idx !== undefined);

  return {
    ...q,
    choices: newChoices,
    correctIndex: desiredIdx as 0 | 1 | 2 | 3,
    eliminatedIndices: newEliminated,
    choiceBreakdowns: newBreakdowns,
    eliminationReason: remapLetterReferences(q.eliminationReason, oldToNewLetter),
    explanation: remapLetterReferences(q.explanation, oldToNewLetter),
    teacherScript: remapLetterReferences(q.teacherScript, oldToNewLetter),
  };
}

export interface RuntimeDisplayOption {
  /** Canonical option ID sent to the grader (matches acceptedAnswers). */
  canonicalId: string;
  /** Visual label displayed on screen in shuffled order ('A', 'B', 'C', 'D'). */
  displayLabel: string;
  text: string;
}

/**
 * Shuffles options for a single runtime session while preserving canonical IDs for grading.
 */
export function getRuntimeShuffledOptions(
  q: GrammarQuestion,
  sessionSeed: number,
): RuntimeDisplayOption[] {
  if (!q.options || q.options.length === 0) return [];
  const texts = q.options.map((o) => o.text);
  const canShuffle = q.options.length >= 2 && !hasPositionDependentChoice(texts);
  const ordered = canShuffle
    ? seededShuffle(q.options, (sessionSeed ^ hashString(q.id)) >>> 0)
    : q.options;

  return ordered.map((opt, idx) => ({
    canonicalId: opt.id,
    displayLabel: FOUR_LETTERS[idx] ?? opt.label ?? String(idx + 1),
    text: opt.text,
  }));
}

/**
 * Samples up to `count` unique questions from a pool for one round,
 * preferring MCQ/scorable questions cleanly and varying each session by `seed`.
 */
export function sampleQuestionsForRound<T>(
  pool: readonly T[],
  count: number,
  seed: number,
): T[] {
  if (pool.length <= count) return seededShuffle(pool, seed);
  return seededShuffle(pool, seed).slice(0, count);
}
