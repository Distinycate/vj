import type { WorksheetQuestion, WorksheetUnit } from '@/data/worksheets/types';

export const WORKSHEET_QUESTIONS_PER_ROUND = 10;

/** Deterministic 32-bit FNV-1a hash for SSR-safe initial shuffle seeds. */
export function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Mulberry32 PRNG returning numbers in [0, 1). */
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

function arraysEqualCaseInsensitive(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i].trim().toLowerCase() !== b[i].trim().toLowerCase()) return false;
  }
  return true;
}

function countPositionalMatches(words: readonly string[], questions: readonly WorksheetQuestion[]): number {
  const len = Math.min(words.length, questions.length);
  let matches = 0;
  for (let i = 0; i < len; i++) {
    if (words[i].trim().toLowerCase() === questions[i].answer.trim().toLowerCase()) {
      matches++;
    }
  }
  return matches;
}

export interface ShuffledWorksheetSession {
  questions: WorksheetQuestion[];
  wordBank: string[];
}

/**
 * Samples up to `maxQuestions` (default 10) questions for a round, shuffles question order,
 * shuffles multiple-choice options, and selects/shuffles the exact matching Word Bank chips
 * with anti-pattern derangement so Word Bank positions never mirror answer order.
 */
export function buildShuffledWorksheetSession(
  unit: WorksheetUnit,
  seed: number,
  maxQuestions: number = WORKSHEET_QUESTIONS_PER_ROUND
): ShuffledWorksheetSession {
  const baseSeed = seed >>> 0;

  // 1. Shuffle questions order (retry if identical to original when >= 2 questions)
  let shuffledQuestions = seededShuffle(unit.questions, baseSeed ^ 0x9e3779b9);
  if (unit.questions.length >= 2) {
    for (let attempt = 1; attempt <= 12; attempt++) {
      const sameOrder = shuffledQuestions.every((q, i) => q.id === unit.questions[i].id);
      if (!sameOrder) break;
      shuffledQuestions = seededShuffle(unit.questions, (baseSeed + attempt * 2654435761) >>> 0);
    }
  }

  // Standardize each round to maxQuestions (10 questions/round)
  const roundQuestions = shuffledQuestions.slice(0, Math.min(maxQuestions, shuffledQuestions.length));

  // 2. Shuffle choices for every multiple-choice question
  const questionsWithShuffledChoices: WorksheetQuestion[] = roundQuestions.map((q, idx) => {
    if (!q.choices || q.choices.length < 2) return q;
    const choiceSeed = (baseSeed ^ hashSeed(q.id) ^ Math.imul(idx + 1, 2246822519)) >>> 0;
    return {
      ...q,
      choices: seededShuffle(q.choices, choiceSeed),
    };
  });

  // 3. Build Word Bank matching the sampled questions cleanly (exact 1:1 chip set when possible)
  if (!unit.wordBank || unit.wordBank.length === 0) {
    return {
      questions: questionsWithShuffledChoices,
      wordBank: [],
    };
  }

  let scopedBank: string[];
  if (unit.wordBank.length > roundQuestions.length) {
    const usedBankIndices = new Set<number>();
    const pickedWords: string[] = [];
    for (const q of questionsWithShuffledChoices) {
      const candidates = [q.answer, ...(q.acceptableAnswers || [])].map((s) =>
        s.trim().toLowerCase()
      );
      const matchIdx = unit.wordBank.findIndex(
        (w, idx) => !usedBankIndices.has(idx) && candidates.includes(w.trim().toLowerCase())
      );
      if (matchIdx !== -1) {
        usedBankIndices.add(matchIdx);
        pickedWords.push(unit.wordBank[matchIdx]);
      } else {
        pickedWords.push(q.answer);
      }
    }
    scopedBank = pickedWords;
  } else {
    scopedBank = [...unit.wordBank];
  }

  let bestBank = seededShuffle(scopedBank, (baseSeed ^ 0x85ebca6b) >>> 0);
  let bestScore = countPositionalMatches(bestBank, questionsWithShuffledChoices);

  if (scopedBank.length >= 2) {
    for (let attempt = 1; attempt <= 32; attempt++) {
      const candidate = seededShuffle(scopedBank, (baseSeed + attempt * 7919 + 104729) >>> 0);
      const matchesDisplayed = countPositionalMatches(candidate, questionsWithShuffledChoices);
      const matchesOriginal = arraysEqualCaseInsensitive(candidate, unit.wordBank);

      if (matchesDisplayed < bestScore || (matchesDisplayed === bestScore && !matchesOriginal)) {
        bestBank = candidate;
        bestScore = matchesDisplayed;
      }

      if (matchesDisplayed === 0 && !matchesOriginal) {
        bestBank = candidate;
        break;
      }
    }
  }

  return {
    questions: questionsWithShuffledChoices,
    wordBank: bestBank,
  };
}
