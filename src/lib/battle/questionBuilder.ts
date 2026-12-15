import { getVocabularyField, normalizeAnswer } from '../quizUtils.ts';
import type { BattleQuestion } from './battleTypes.ts';

export interface RawBattleVocabRow {
  id: string;
  word?: string | null;
  meaning?: string | null;
  meaning_th?: string | null;
  stage_number?: number | null;
  [key: string]: unknown;
}

/**
 * Strips invisible Unicode control / zero-width chars and collapses redundant whitespace
 * so every prompt and answer choice renders crisply and cleanly on mobile & projector.
 */
export function cleanQuestionText(raw: string): string {
  return raw
    .replace(/[\u200B-\u200D\uFEFF\u00AD\u0000-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Extract normalized tokens (splitting by `/`, `,`, `;`) to catch overlapping synonyms/meanings */
function extractSemanticTokens(text: string): string[] {
  const norm = normalizeAnswer(cleanQuestionText(text));
  if (!norm) return [];
  const parts = norm
    .split(/[/,;]+/)
    .map((p) => p.trim())
    .filter(Boolean);
  return Array.from(new Set([norm, ...parts]));
}

function hasTokenOverlap(aTokens: string[], bTokens: string[]): boolean {
  for (const a of aTokens) {
    for (const b of bTokens) {
      if (a === b) return true;
    }
  }
  return false;
}

function shuffleArray<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface CleanVocabEntry {
  id: string;
  word: string;
  meaningTh: string;
  wordTokens: string[];
  meaningTokens: string[];
  stageNumber: number;
}

export function buildMixedBattleQuestions(
  rows: RawBattleVocabRow[],
  limit = 80,
  rng: () => number = Math.random,
): BattleQuestion[] {
  // 1. Clean & deduplicate rows by normalized English word so no word repeats in a match
  const seenWords = new Set<string>();
  const validRows: CleanVocabEntry[] = [];

  for (const row of rows) {
    if (!row?.id) continue;
    const word = cleanQuestionText(getVocabularyField(row, 'word'));
    const meaningTh = cleanQuestionText(getVocabularyField(row, 'meaning_th'));
    if (!word || !meaningTh) continue;

    const wordKey = normalizeAnswer(word);
    if (!wordKey || seenWords.has(wordKey)) continue;
    seenWords.add(wordKey);

    validRows.push({
      id: String(row.id),
      word,
      meaningTh,
      wordTokens: extractSemanticTokens(word),
      meaningTokens: extractSemanticTokens(meaningTh),
      stageNumber: Number(row.stage_number || 1),
    });
  }

  if (validRows.length < 4) {
    return [];
  }

  const shuffledPool = shuffleArray(validRows, rng);
  const questions: BattleQuestion[] = [];

  for (let i = 0; i < shuffledPool.length && questions.length < limit; i++) {
    const target = shuffledPool[i];
    const askMeaning = questions.length % 2 === 0;
    const promptText = askMeaning ? target.word : target.meaningTh;
    const correctText = askMeaning ? target.meaningTh : target.word;
    const targetAnswerTokens = askMeaning ? target.meaningTokens : target.wordTokens;
    const targetPromptTokens = askMeaning ? target.wordTokens : target.meaningTokens;

    if (!promptText || !correctText) continue;

    // 2. Pick 3 strictly non-duplicate, non-synonym distractors
    const distractorCandidates = shuffleArray(validRows, rng);
    const chosenAnswerTokens: string[][] = [targetAnswerTokens];
    const distractorTexts: string[] = [];

    for (const cand of distractorCandidates) {
      if (cand.id === target.id) continue;
      const candAnswerText = askMeaning ? cand.meaningTh : cand.word;
      const candAnswerTokens = askMeaning ? cand.meaningTokens : cand.wordTokens;
      const candPromptTokens = askMeaning ? cand.wordTokens : cand.meaningTokens;

      if (!candAnswerText) continue;
      // Prevent synonym ambiguity: e.g. if prompt is "ใหญ่" ("big"), NEVER pick "large" ("ใหญ่") as a distractor!
      if (hasTokenOverlap(candPromptTokens, targetPromptTokens)) continue;
      // Prevent duplicate or overlapping answers across all 4 choices
      if (chosenAnswerTokens.some((existing) => hasTokenOverlap(existing, candAnswerTokens))) {
        continue;
      }

      chosenAnswerTokens.push(candAnswerTokens);
      distractorTexts.push(candAnswerText);
      if (distractorTexts.length === 3) break;
    }

    if (distractorTexts.length < 3) continue;

    const combined = shuffleArray(
      [
        { text: correctText, isCorrect: true },
        ...distractorTexts.map((text) => ({ text, isCorrect: false })),
      ],
      rng,
    );

    const correctIndex = combined.findIndex((c) => c.isCorrect);
    if (correctIndex < 0 || correctIndex > 3) continue;

    // Final invariant check: all 4 displayed choices must be strictly unique & non-empty
    const displaySet = new Set(combined.map((c) => normalizeAnswer(c.text)));
    if (displaySet.size !== 4) continue;

    questions.push({
      id: `bq-${target.id}-${questions.length}`,
      prompt: promptText,
      promptLabel: askMeaning ? 'แปลความหมายคำนี้' : 'คำภาษาอังกฤษของความหมายนี้',
      stageNumber: target.stageNumber,
      choices: [
        combined[0].text,
        combined[1].text,
        combined[2].text,
        combined[3].text,
      ],
      correctIndex: correctIndex as 0 | 1 | 2 | 3,
    });
  }

  return questions;
}
