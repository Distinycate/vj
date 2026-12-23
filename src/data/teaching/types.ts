export type PosTag =
  | 'N'
  | 'Pron'
  | 'V'
  | 'Aux'
  | 'Modal'
  | 'Adj'
  | 'Adv'
  | 'Det'
  | 'P'
  | 'Conj';

export type TeachingStageNumber = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type TeachingStepKind = 'warmup' | 'concept' | 'practice';

export interface PosToken {
  text: string;
  pos?: PosTag;
  noteTh?: string;
}

export interface ExampleSentence {
  en: string;
  th: string;
  highlight?: string;
  speakText?: string;
  audioUrl?: string;
}

export interface ConceptSlide {
  id: string;
  kind: 'concept';
  step: TeachingStepKind;
  title: string;
  subtitle?: string;
  formula?: string;
  bullets: string[];
  examples?: ExampleSentence[];
  tipTh?: string;
  warningTh?: string;
}

export interface TableSlide {
  id: string;
  kind: 'table';
  step: TeachingStepKind;
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
  speakColumnIndex?: number;
  tipTh?: string;
}

export interface PosHighlightSlide {
  id: string;
  kind: 'pos';
  step: TeachingStepKind;
  title: string;
  subtitle?: string;
  legendTags: PosTag[];
  sentences: {
    tokens: PosToken[];
    th: string;
    speakText: string;
  }[];
  tipTh?: string;
}

export interface PhonicsSlide {
  id: string;
  kind: 'phonics';
  step: TeachingStepKind;
  title: string;
  subtitle?: string;
  items: {
    symbol: string;
    soundTh: string;
    ipa?: string;
    exampleWord: string;
    exampleMeaningTh: string;
    audioUrl?: string;
  }[];
  tipTh?: string;
}

export interface ExerciseSlide {
  id: string;
  kind: 'exercise';
  step: 'practice' | 'warmup';
  title: string;
  questionNumber: number;
  promptEn: string;
  promptTh?: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; label: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanationTh: string;
  speakText?: string;
}

export interface OnetRealSlide {
  id: string;
  kind: 'onet-real';
  step: 'practice';
  title: string;
  year: number;
  partLabel: string;
  questionNumber: number;
  pdfUrl: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; label: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanationTh: string;
}

export type TeachingSlide =
  | ConceptSlide
  | TableSlide
  | PosHighlightSlide
  | PhonicsSlide
  | ExerciseSlide
  | OnetRealSlide;

export interface TeachingLesson {
  id: string; // e.g. 'T-00'
  stage: TeachingStageNumber;
  order: number;
  titleTh: string;
  titleEn: string;
  summaryTh: string;
  usesPosColors?: boolean;
  hasVerbBankShortcut?: boolean;
  warmupVerbHints?: string[]; // V1 words to preview before lesson
  slides: TeachingSlide[];
}

export interface TeachingLessonMeta {
  id: string;
  stage: TeachingStageNumber;
  order: number;
  titleTh: string;
  titleEn: string;
  summaryTh: string;
  slideCount: number;
  exerciseCount: number;
  usesPosColors?: boolean;
  hasVerbBankShortcut?: boolean;
  implemented: boolean;
}

export interface TeachingStageMeta {
  stage: TeachingStageNumber;
  titleTh: string;
  titleEn: string;
  descriptionTh: string;
}

export interface VerbEntry {
  v1: string;
  v2: string;
  v3: string;
  meaningTh: string;
  type: 'regular' | 'irregular';
  pattern: string;
}
