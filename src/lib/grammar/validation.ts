import { z } from 'zod';
import { validateSyntaxTreeExample } from './syntaxTree.ts';
import type {
  GrammarLesson,
  GrammarQuestion,
  PublicGrammarQuestion,
} from './types.ts';

const PLACEHOLDER_PATTERNS = [
  /\bTODO\b/i,
  /\bTBD\b/i,
  /\bplaceholder\b/i,
  /\blorem ipsum\b/i,
  /\bcoming soon\b/i,
];

function containsPlaceholder(text: string): boolean {
  return PLACEHOLDER_PATTERNS.some((re) => re.test(text));
}

export const GrammarQuestionSchema = z.object({
  id: z.string().min(3),
  lessonId: z.string().min(5),
  objectiveId: z.string().min(2),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  type: z.enum([
    'multiple_choice',
    'word_class_tag',
    'sentence_reorder',
    'phrase_grouping',
    'syntax_tree',
    'error_detection',
    'transformation',
    'clause_decode',
    'fill_blank',
  ]),
  promptTh: z.string().min(3),
  promptEn: z.string().optional(),
  context: z.string().optional(),
  options: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        text: z.string().min(1),
      }),
    )
    .optional(),
  acceptedAnswers: z.array(z.string().min(1)).min(1),
  explanationTh: z.string().min(5),
  distractorExplanations: z.record(z.string(), z.string()).optional(),
  hints: z.array(z.string()).optional(),
  tags: z.array(z.string()).min(1),
  version: z.number().int().min(1),
  reviewStatus: z.enum(['draft', 'reviewed', 'published', 'archived']),
  allowAmbiguousMultipleAnswers: z.boolean().optional(),
  caseSensitive: z.boolean().optional(),
  punctuationSensitive: z.boolean().optional(),
});

export interface LessonValidationResult {
  valid: boolean;
  lessonId: string;
  errors: string[];
}

export function validatePublishedLesson(lesson: GrammarLesson): LessonValidationResult {
  const errors: string[] = [];

  if (!lesson.id || !/^(F|A)-M\d{2}-L\d{2}$/.test(lesson.id)) {
    errors.push(`Invalid lesson ID format: ${lesson.id}`);
  }
  if (!lesson.title.en.trim() || !lesson.title.th.trim()) {
    errors.push('Missing bilingual title');
  }
  if (lesson.objectives.length === 0) errors.push('1. Missing learning objectives');
  if (lesson.definitions.length === 0) errors.push('3. Missing definitions (TH/EN)');
  if (lesson.concepts.length === 0) errors.push('4. Missing concept explanations');
  if (lesson.grammarRules.length === 0) errors.push('5. Missing grammar rules');
  if (lesson.structurePatterns.length === 0) errors.push('6. Missing structure patterns');
  if (lesson.examples.length === 0) errors.push('7. Missing examples');
  if (lesson.syntaxTrees.length === 0) errors.push('8. Missing syntaxTrees');
  if (lesson.comparisons.length === 0) errors.push('9. Missing comparisons');
  if (lesson.exceptions.length === 0) errors.push('10. Missing exceptions');
  if (lesson.commonErrors.length === 0) errors.push('11. Missing commonErrors');
  if (lesson.guidedPractice.length === 0) errors.push('12. Missing guidedPractice');
  if (lesson.independentPractice.length === 0) errors.push('13. Missing independentPractice');
  if (lesson.assessment.length === 0) errors.push('14. Missing assessment');
  if (lesson.summary.keyTakeawaysTh.length === 0) errors.push('16. Missing summary');
  if (lesson.relatedLessons.length === 0 && !lesson.nextLessonId) {
    errors.push('17. Missing relatedLessons or nextLessonId');
  }

  for (const tree of lesson.syntaxTrees) {
    const treeRes = validateSyntaxTreeExample(tree);
    if (!treeRes.valid) {
      errors.push(`SyntaxTree ${tree.id} invalid: ${treeRes.errors.join('; ')}`);
    }
  }

  const allQuestions = [
    ...lesson.guidedPractice,
    ...lesson.independentPractice,
    ...lesson.assessment,
  ];
  const seenQIds = new Set<string>();
  for (const q of allQuestions) {
    if (seenQIds.has(q.id)) {
      errors.push(`Duplicate question ID: ${q.id}`);
    }
    seenQIds.add(q.id);
    const parsed = GrammarQuestionSchema.safeParse(q);
    if (!parsed.success) {
      errors.push(`Question ${q.id} schema error: ${parsed.error.issues[0]?.message}`);
    }
  }

  // Check guided practice has hints
  for (const gq of lesson.guidedPractice) {
    if (!gq.hints || gq.hints.length === 0) {
      errors.push(`Guided practice question ${gq.id} missing hint`);
    }
  }

  if (lesson.status === 'published') {
    const serialized = JSON.stringify({
      title: lesson.title,
      definitions: lesson.definitions,
      concepts: lesson.concepts,
      examples: lesson.examples,
    });
    if (containsPlaceholder(serialized)) {
      errors.push('Published lesson contains placeholder text');
    }
  }

  return {
    valid: errors.length === 0,
    lessonId: lesson.id,
    errors,
  };
}

export function normalizeAnswerText(
  raw: string,
  options?: { caseSensitive?: boolean; punctuationSensitive?: boolean },
): string {
  let text = raw.replace(/\s+/g, ' ').trim();
  if (!options?.caseSensitive) {
    text = text.toLowerCase();
  }
  if (!options?.punctuationSensitive) {
    text = text.replace(/[.,!?;:'"“”‘’]+$/g, '').replace(/^[.,!?;:'"“”‘’]+/g, '').trim();
  }
  return text;
}

export interface GradeResult {
  questionId: string;
  objectiveId: string;
  isCorrect: boolean;
  submittedAnswer: string;
  acceptedAnswers: string[];
  explanationTh: string;
  distractorExplanationTh?: string;
}

export function gradeQuestionResponse(
  question: GrammarQuestion,
  submittedAnswer: string,
): GradeResult {
  const normSubmitted = normalizeAnswerText(submittedAnswer, {
    caseSensitive: question.caseSensitive,
    punctuationSensitive: question.punctuationSensitive,
  });

  const isCorrect = question.acceptedAnswers.some((acc) => {
    const normAcc = normalizeAnswerText(acc, {
      caseSensitive: question.caseSensitive,
      punctuationSensitive: question.punctuationSensitive,
    });
    return normAcc === normSubmitted;
  });

  const distractorExplanationTh = !isCorrect
    ? question.distractorExplanations?.[submittedAnswer] ??
      question.distractorExplanations?.[normSubmitted]
    : undefined;

  return {
    questionId: question.id,
    objectiveId: question.objectiveId,
    isCorrect,
    submittedAnswer,
    acceptedAnswers: question.acceptedAnswers,
    explanationTh: question.explanationTh,
    distractorExplanationTh,
  };
}

export function stripAssessmentAnswers(question: GrammarQuestion): PublicGrammarQuestion {
  const { acceptedAnswers: _a, explanationTh: _e, distractorExplanations: _d, ...rest } = question;
  return rest;
}
