import { filterDistractors, getVocabularyField, shuffleArray, uniqueChoicesByText } from './quizUtils.ts';

export const CHECKPOINT_PASS_ACCURACY = 70;
export const PRETEST_QUESTION_COUNT = 25;
export const POSTTEST_QUESTION_COUNT = 25;

export interface AssessmentVocabRow {
  id: string;
  word: string;
  meaning?: string | null;
  meaning_th?: string | null;
  [key: string]: unknown;
}

export interface PublicAssessmentChoice {
  choiceId: string;
  text: string;
}

export interface PublicAssessmentQuestion {
  questionId: string;
  word: string;
  choices: PublicAssessmentChoice[];
}

export interface PrivateAssessmentLedgerItem {
  questionId: string;
  wordId: string;
  word: string;
  meaningTh: string;
  correctChoiceId: string;
  choiceMap: Record<string, string>; // choiceId -> text
}

export interface WrongWordReviewItem {
  wordId: string;
  word: string;
  meaningTh: string;
}

export interface SubmittedAssessmentAnswer {
  questionId: string;
  choiceId: string;
}

export function buildPrivateAssessmentQuestions(
  vocab: AssessmentVocabRow[],
  limit = PRETEST_QUESTION_COUNT
): { publicQuestions: PublicAssessmentQuestion[]; ledger: PrivateAssessmentLedgerItem[] } {
  const usable = vocab.filter((v) => v?.id && v?.word && getVocabularyField(v, 'meaning_th').trim().length > 0);
  const picked = shuffleArray(usable).slice(0, Math.min(limit, usable.length));

  const publicQuestions: PublicAssessmentQuestion[] = [];
  const ledger: PrivateAssessmentLedgerItem[] = [];

  picked.forEach((target, idx) => {
    const distractors = filterDistractors({
      targetWord: target,
      candidates: shuffleArray(usable),
      answerField: 'meaning_th',
      limit: 3,
    }) as AssessmentVocabRow[];

    const correctText = getVocabularyField(target, 'meaning_th').trim();
    const rawChoices = uniqueChoicesByText([
      { word_id: target.id, text: correctText, is_correct: true },
      ...distractors.map((d) => ({
        word_id: d.id,
        text: getVocabularyField(d, 'meaning_th').trim(),
        is_correct: false,
      })),
    ]);

    if (rawChoices.length !== 4) return;

    const shuffled = shuffleArray(rawChoices);
    const questionId = `q-${idx + 1}`;
    let correctChoiceId = '';
    const choiceMap: Record<string, string> = {};
    const choices: PublicAssessmentChoice[] = shuffled.map((ch, cIdx) => {
      const choiceId = `${questionId}-c${cIdx + 1}`;
      choiceMap[choiceId] = ch.text;
      if (ch.is_correct && ch.word_id === target.id) {
        correctChoiceId = choiceId;
      }
      return { choiceId, text: ch.text };
    });

    if (!correctChoiceId) return;

    publicQuestions.push({ questionId, word: target.word, choices });
    ledger.push({
      questionId,
      wordId: target.id,
      word: target.word,
      meaningTh: correctText,
      correctChoiceId,
      choiceMap,
    });
  });

  return { publicQuestions, ledger };
}

export function gradePrivateAssessmentAnswers(
  ledger: PrivateAssessmentLedgerItem[],
  answers: SubmittedAssessmentAnswer[],
  passAccuracy = CHECKPOINT_PASS_ACCURACY
): {
  score: number;
  totalQuestions: number;
  accuracy: number;
  passed: boolean;
  wrongWords: WrongWordReviewItem[];
} {
  const answerByQuestion = new Map<string, string>();
  for (const ans of answers) {
    if (!answerByQuestion.has(ans.questionId)) {
      answerByQuestion.set(ans.questionId, ans.choiceId);
    }
  }

  let score = 0;
  const wrongWords: WrongWordReviewItem[] = [];

  for (const item of ledger) {
    const selectedChoiceId = answerByQuestion.get(item.questionId);
    if (selectedChoiceId && selectedChoiceId === item.correctChoiceId) {
      score += 1;
    } else {
      wrongWords.push({
        wordId: item.wordId,
        word: item.word,
        meaningTh: item.meaningTh,
      });
    }
  }

  const totalQuestions = ledger.length;
  const accuracy = totalQuestions > 0 ? Math.round((score / totalQuestions) * 10000) / 100 : 0;
  const passed = totalQuestions > 0 && accuracy >= passAccuracy;

  return { score, totalQuestions, accuracy, passed, wrongWords };
}
