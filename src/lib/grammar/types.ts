import type {
  GrammaticalFunctionId,
  PhraseCategoryId,
  WordClassId,
} from './taxonomy.ts';

export type GrammarCurriculumId = 'foundation' | 'advanced';
export type LessonDifficulty = 'beginner' | 'intermediate' | 'upper_intermediate' | 'advanced';
export type ContentStatus = 'draft' | 'reviewed' | 'published' | 'archived';

export type GrammarQuestionType =
  | 'multiple_choice'
  | 'word_class_tag'
  | 'sentence_reorder'
  | 'phrase_grouping'
  | 'syntax_tree'
  | 'error_detection'
  | 'transformation'
  | 'clause_decode'
  | 'fill_blank';

export type GrammarGameType =
  | 'word-class-hunter'
  | 'sentence-builder'
  | 'phrase-puzzle'
  | 'syntax-tree-builder'
  | 'grammar-detective'
  | 'transformation-challenge'
  | 'sentence-decoder'
  | 'grammar-boss-battle';

export interface BilingualText {
  en: string;
  th: string;
}

export interface LearningObjective {
  id: string;
  descriptionTh: string;
  descriptionEn?: string;
  bloomLevel: 'recognition' | 'understanding' | 'application' | 'analysis';
}

export interface LessonDefinition {
  th: string;
  en: string;
  alternativeAnalysisNoteTh?: string;
}

export interface ConceptBlock {
  headingTh: string;
  explanationTh: string;
  whyItMattersTh: string;
}

export interface GrammarRuleItem {
  id: string;
  ruleTh: string;
  scopeTh: string;
}

export interface StructurePattern {
  id: string;
  formula: string;
  symbolLegend: Array<{ symbol: string; meaningTh: string }>;
  usageNoteTh: string;
}

export interface AnalyzedToken {
  index: number;
  text: string;
  wordClass: WordClassId;
  phraseCategory?: PhraseCategoryId;
  grammaticalFunction?: GrammaticalFunctionId;
  noteTh?: string;
}

export interface LessonExample {
  id: string;
  level: 'easy' | 'medium' | 'hard';
  sentence: string;
  translationTh: string;
  analysisTh: string;
  tokens?: AnalyzedToken[];
}

export interface SyntaxTreeNode {
  id: string;
  label: PhraseCategoryId | WordClassId | string;
  functionTag?: GrammaticalFunctionId;
  tokenIndex?: number; // Leaf node only
  spanStart: number;
  spanEnd: number;
  children?: SyntaxTreeNode[];
}

export interface SyntaxTreeExample {
  id: string;
  titleTh: string;
  sentence: string;
  translationTh: string;
  mode: 'simplified' | 'advanced';
  bracketNotation: string;
  root: SyntaxTreeNode;
  alternativeTrees?: Array<{
    interpretationTh: string;
    bracketNotation: string;
    root: SyntaxTreeNode;
  }>;
}

export interface StructureComparison {
  id: string;
  structureA: string;
  structureB: string;
  differenceTh: string;
  exampleA: string;
  exampleB: string;
}

export interface ExceptionItem {
  id: string;
  titleTh: string;
  detailTh: string;
  registerNoteTh?: string;
  example: string;
}

export interface CommonErrorItem {
  id: string;
  incorrect: string;
  corrected: string;
  whyTh: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  text: string;
}

export interface GrammarQuestion {
  id: string;
  lessonId: string;
  objectiveId: string;
  difficulty: 'easy' | 'medium' | 'hard';
  type: GrammarQuestionType;
  promptTh: string;
  promptEn?: string;
  context?: string;
  options?: QuestionOption[];
  acceptedAnswers: string[];
  explanationTh: string;
  distractorExplanations?: Record<string, string>;
  hints?: string[];
  tags: string[];
  version: number;
  reviewStatus: ContentStatus;
  allowAmbiguousMultipleAnswers?: boolean;
  caseSensitive?: boolean;
  punctuationSensitive?: boolean;
}

export type PublicGrammarQuestion = Omit<GrammarQuestion, 'acceptedAnswers' | 'explanationTh' | 'distractorExplanations'>;

export interface LessonSummary {
  keyTakeawaysTh: string[];
  summaryEn?: string;
}

export interface GrammarLesson {
  id: string;
  curriculum: GrammarCurriculumId;
  gradeLevels: number[]; // e.g., [7, 8, 9] or [10, 11, 12]
  moduleId: string;
  lessonNumber: number;
  title: BilingualText;
  difficulty: LessonDifficulty;
  estimatedMinutes: number;
  prerequisites: string[]; // 2. Prerequisites
  objectives: LearningObjective[]; // 1. Learning objectives
  definitions: LessonDefinition[]; // 3. Definition TH & EN
  concepts: ConceptBlock[]; // 4. Concept explanation
  grammarRules: GrammarRuleItem[]; // 5. Grammar rules & scope
  structurePatterns: StructurePattern[]; // 6. Structure patterns / formula
  examples: LessonExample[]; // 7. Examples + 8. Visual analysis tokens
  syntaxTrees: SyntaxTreeExample[]; // 8. Visual analysis tree
  comparisons: StructureComparison[]; // 9. Comparison
  exceptions: ExceptionItem[]; // 10. Exceptions & register
  commonErrors: CommonErrorItem[]; // 11. Common errors
  guidedPractice: GrammarQuestion[]; // 12. Guided practice with hint
  independentPractice: GrammarQuestion[]; // 13. Independent practice
  assessment: GrammarQuestion[]; // 14. Assessment + 15. Answer/distractor explanation
  summary: LessonSummary; // 16. Summary / key takeaway
  relatedLessons: string[]; // 17. Related lessons & next step
  nextLessonId?: string;
  masteryThreshold: number; // default 85
  status: ContentStatus;
  version: number;
}

export interface GrammarModule {
  id: string;
  curriculum: GrammarCurriculumId;
  moduleNumber: number;
  title: BilingualText;
  goalTh: string;
  gradeLevels: number[];
  cefrRange: string;
  lessonIds: string[];
  notesTh?: string;
}

export interface GrammarAttemptRecord {
  id: string;
  studentId: string;
  lessonId: string;
  mode: 'guided' | 'independent' | 'assessment' | 'game' | 'diagnostic';
  gameType?: GrammarGameType;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  objectiveBreakdown: Record<string, { correct: number; total: number }>;
  incorrectQuestionIds: string[];
  createdAt: string;
}

export interface GrammarMasteryRecord {
  studentId: string;
  lessonId: string;
  bestScorePercent: number;
  latestScorePercent: number;
  attemptsCount: number;
  isMastered: boolean;
  lastAttemptAt: string;
}
