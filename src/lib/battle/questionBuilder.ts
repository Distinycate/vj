import { filterDistractors, getVocabularyField } from '../quizUtils.ts';
import type { BattleQuestion } from './battleTypes.ts';

export interface RawBattleVocabRow {
  id: string;
  word?: string | null;
  meaning?: string | null;
  meaning_th?: string | null;
  stage_number?: number | null;
  [key: string]: unknown;
}

function shuffleArray<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildMixedBattleQuestions(
  rows: RawBattleVocabRow[],
  limit = 80,
  rng: () => number = Math.random,
): BattleQuestion[] {
  const validRows = rows.filter((row) => {
    const word = getVocabularyField(row, 'word');
    const meaningTh = getVocabularyField(row, 'meaning_th');
    return Boolean(row.id && word && meaningTh);
  });

  if (validRows.length < 4) {
    return [];
  }

  const shuffledPool = shuffleArray(validRows, rng);
  const questions: BattleQuestion[] = [];

  for (let i = 0; i < shuffledPool.length && questions.length < limit; i++) {
    const target = shuffledPool[i];
    const askMeaning = questions.length % 2 === 0;
    const answerField = askMeaning ? 'meaning_th' : 'word';
    const promptField = askMeaning ? 'word' : 'meaning_th';

    const promptText = getVocabularyField(target, promptField);
    const correctText = getVocabularyField(target, answerField);
    if (!promptText || !correctText) continue;

    // Shuffle distractor candidates so options vary across matches
    const distractorCandidates = shuffleArray(validRows, rng);
    const distractors = filterDistractors({
      targetWord: target,
      candidates: distractorCandidates,
      answerField,
      limit: 3,
    });

    if (distractors.length < 3) continue;

    const distractorTexts = distractors.map((d) =>
      getVocabularyField(d as Record<string, unknown>, answerField),
    );
    const combined = shuffleArray(
      [
        { text: correctText, isCorrect: true },
        ...distractorTexts.map((text) => ({ text, isCorrect: false })),
      ],
      rng,
    );

    const correctIndex = combined.findIndex((c) => c.isCorrect);
    if (correctIndex < 0 || correctIndex > 3) continue;

    questions.push({
      id: `bq-${target.id}-${questions.length}`,
      prompt: promptText,
      promptLabel: askMeaning ? 'แปลความหมายคำนี้' : 'คำภาษาอังกฤษของความหมายนี้',
      stageNumber: Number(target.stage_number || 1),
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
