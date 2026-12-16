import { buildSyntaxTreeFromBracket } from '../../../lib/grammar/syntaxTree.ts';
import { balanceKbQuestionOptions, hashString } from '../../../lib/grammar/optionShuffle.ts';
import type {
  AnalyzedToken,
  CommonErrorItem,
  ConceptBlock,
  ExceptionItem,
  GrammarCurriculumId,
  GrammarLesson,
  GrammarQuestion,
  GrammarQuestionType,
  GrammarRuleItem,
  LearningObjective,
  LessonDefinition,
  LessonDifficulty,
  LessonExample,
  QuestionOption,
  StructureComparison,
  StructurePattern,
  SyntaxTreeExample,
} from '../../../lib/grammar/types.ts';
import type { GrammaticalFunctionId, PhraseCategoryId, WordClassId } from '../../../lib/grammar/taxonomy.ts';

export interface CompactQuestionInput {
  promptTh: string;
  promptEn?: string;
  context?: string;
  type?: GrammarQuestionType;
  difficulty?: 'easy' | 'medium' | 'hard';
  options?: Array<{ id: string; text: string }>;
  acceptedAnswers: string[];
  explanationTh: string;
  distractorExplanations?: Record<string, string>;
  hints?: string[];
  tags?: string[];
  allowAmbiguousMultipleAnswers?: boolean;
}

export interface CompactExampleInput {
  level: 'easy' | 'medium' | 'hard';
  sentence: string;
  translationTh: string;
  analysisTh: string;
  tokens?: Array<{
    text: string;
    wordClass: WordClassId;
    phraseCategory?: PhraseCategoryId;
    grammaticalFunction?: GrammaticalFunctionId;
    noteTh?: string;
  }>;
}

export interface CompactLessonInput {
  id: string;
  titleEn: string;
  titleTh: string;
  difficulty?: LessonDifficulty;
  gradeLevels?: number[];
  estimatedMinutes?: number;
  prerequisites?: string[];
  objectives: Array<{ th: string; en?: string; bloom?: LearningObjective['bloomLevel'] }>;
  definition: { th: string; en: string; altNoteTh?: string };
  concepts: Array<{ headingTh: string; explanationTh: string; whyItMattersTh: string }>;
  rules: Array<{ ruleTh: string; scopeTh: string }>;
  patterns: Array<{
    formula: string;
    symbols: Array<{ symbol: string; meaningTh: string }>;
    usageNoteTh: string;
  }>;
  examples: CompactExampleInput[];
  tree: {
    titleTh: string;
    sentence: string;
    translationTh: string;
    mode?: 'simplified' | 'advanced';
    bracketNotation: string;
    alternatives?: Array<{
      interpretationTh: string;
      bracketNotation: string;
    }>;
  };
  comparisons: Array<{
    structureA: string;
    structureB: string;
    differenceTh: string;
    exampleA: string;
    exampleB: string;
  }>;
  exceptions: Array<{
    titleTh: string;
    detailTh: string;
    registerNoteTh?: string;
    example: string;
  }>;
  commonErrors: Array<{ incorrect: string; corrected: string; whyTh: string }>;
  guidedPractice: CompactQuestionInput[];
  independentPractice: CompactQuestionInput[];
  assessment: CompactQuestionInput[];
  summary: string[];
  summaryEn?: string;
  relatedLessons: string[];
  nextLessonId?: string;
}

function makeOptions(opts?: Array<{ id: string; text: string }>): QuestionOption[] | undefined {
  if (!opts || opts.length === 0) return undefined;
  return opts.map((o) => ({
    id: o.id,
    label: o.id,
    text: o.text,
  }));
}

function buildQuestion(
  lessonId: string,
  prefix: 'GP' | 'IP' | 'AS',
  idx: number,
  q: CompactQuestionInput,
  defaultTag: string,
  targetSlot: number,
): GrammarQuestion {
  const num = String(idx + 1).padStart(2, '0');
  const raw: GrammarQuestion = {
    id: `${lessonId}-${prefix}${num}`,
    lessonId,
    objectiveId: `${lessonId}-OBJ1`,
    difficulty: q.difficulty ?? (prefix === 'GP' ? 'easy' : prefix === 'IP' ? 'medium' : 'hard'),
    type: q.type ?? (q.options ? 'multiple_choice' : 'fill_blank'),
    promptTh: q.promptTh,
    promptEn: q.promptEn,
    context: q.context,
    options: makeOptions(q.options),
    acceptedAnswers: q.acceptedAnswers,
    explanationTh: q.explanationTh,
    distractorExplanations: q.distractorExplanations,
    hints: q.hints,
    tags: q.tags && q.tags.length > 0 ? q.tags : [defaultTag],
    version: 1,
    reviewStatus: 'published',
    allowAmbiguousMultipleAnswers: q.allowAmbiguousMultipleAnswers,
  };
  return balanceKbQuestionOptions(raw, targetSlot);
}

export function createFullLesson(input: CompactLessonInput): GrammarLesson {
  const isFoundation = input.id.startsWith('F-');
  const curriculum: GrammarCurriculumId = isFoundation ? 'foundation' : 'advanced';
  const match = input.id.match(/^([FA]-M\d{2})-L(\d{2})$/);
  const moduleId = match ? match[1] : input.id.slice(0, 5);
  const lessonNumber = match ? Number(match[2]) : 1;

  const objectives: LearningObjective[] = input.objectives.map((o, i) => ({
    id: `${input.id}-OBJ${i + 1}`,
    descriptionTh: o.th,
    descriptionEn: o.en,
    bloomLevel: o.bloom ?? (i === 0 ? 'recognition' : i === 1 ? 'understanding' : 'application'),
  }));

  const definitions: LessonDefinition[] = [
    {
      th: input.definition.th,
      en: input.definition.en,
      alternativeAnalysisNoteTh: input.definition.altNoteTh,
    },
  ];

  const concepts: ConceptBlock[] = input.concepts;

  const grammarRules: GrammarRuleItem[] = input.rules.map((r, i) => ({
    id: `${input.id}-R${i + 1}`,
    ruleTh: r.ruleTh,
    scopeTh: r.scopeTh,
  }));

  const structurePatterns: StructurePattern[] = input.patterns.map((p, i) => ({
    id: `${input.id}-P${i + 1}`,
    formula: p.formula,
    symbolLegend: p.symbols,
    usageNoteTh: p.usageNoteTh,
  }));

  const examples: LessonExample[] = input.examples.map((ex, i) => ({
    id: `${input.id}-EX${i + 1}`,
    level: ex.level,
    sentence: ex.sentence,
    translationTh: ex.translationTh,
    analysisTh: ex.analysisTh,
    tokens: ex.tokens
      ? ex.tokens.map(
          (t, ti): AnalyzedToken => ({
            index: ti,
            text: t.text,
            wordClass: t.wordClass,
            phraseCategory: t.phraseCategory,
            grammaticalFunction: t.grammaticalFunction,
            noteTh: t.noteTh,
          }),
        )
      : undefined,
  }));

  const syntaxTrees: SyntaxTreeExample[] = [
    {
      id: `${input.id}-TREE1`,
      titleTh: input.tree.titleTh,
      sentence: input.tree.sentence,
      translationTh: input.tree.translationTh,
      mode: input.tree.mode ?? (isFoundation ? 'simplified' : 'advanced'),
      bracketNotation: input.tree.bracketNotation,
      root: buildSyntaxTreeFromBracket(input.tree.bracketNotation, `${input.id}-t1`),
      alternativeTrees: input.tree.alternatives?.map((alt, ai) => ({
        interpretationTh: alt.interpretationTh,
        bracketNotation: alt.bracketNotation,
        root: buildSyntaxTreeFromBracket(alt.bracketNotation, `${input.id}-alt${ai + 1}`),
      })),
    },
  ];

  const comparisons: StructureComparison[] = input.comparisons.map((c, i) => ({
    id: `${input.id}-CMP${i + 1}`,
    ...c,
  }));

  const exceptions: ExceptionItem[] = input.exceptions.map((e, i) => ({
    id: `${input.id}-EXC${i + 1}`,
    ...e,
  }));

  const commonErrors: CommonErrorItem[] = input.commonErrors.map((err, i) => ({
    id: `${input.id}-ERR${i + 1}`,
    ...err,
  }));

  const baseSlot = hashString(input.id) % 4;
  let mcqSlotCursor = 0;
  const nextSlot = () => (baseSlot + mcqSlotCursor++) % 4;

  return {
    id: input.id,
    curriculum,
    gradeLevels: input.gradeLevels ?? (isFoundation ? [7, 8, 9] : [10, 11, 12]),
    moduleId,
    lessonNumber,
    title: { en: input.titleEn, th: input.titleTh },
    difficulty: input.difficulty ?? (isFoundation ? 'beginner' : 'upper_intermediate'),
    estimatedMinutes: input.estimatedMinutes ?? 15,
    prerequisites: input.prerequisites ?? [],
    objectives,
    definitions,
    concepts,
    grammarRules,
    structurePatterns,
    examples,
    syntaxTrees,
    comparisons,
    exceptions,
    commonErrors,
    guidedPractice: input.guidedPractice.map((q, i) =>
      buildQuestion(input.id, 'GP', i, q, moduleId, nextSlot()),
    ),
    independentPractice: input.independentPractice.map((q, i) =>
      buildQuestion(input.id, 'IP', i, q, moduleId, nextSlot()),
    ),
    assessment: input.assessment.map((q, i) =>
      buildQuestion(input.id, 'AS', i, q, moduleId, nextSlot()),
    ),
    summary: {
      keyTakeawaysTh: input.summary,
      summaryEn: input.summaryEn,
    },
    relatedLessons: input.relatedLessons,
    nextLessonId: input.nextLessonId,
    masteryThreshold: 80,
    status: 'published',
    version: 1,
  };
}
