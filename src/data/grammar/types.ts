export type GrammarGradeCategory = 'M1' | 'M2' | 'M3' | 'ONET' | 'CEFR_BRIDGE' | 'CEFR_B2' | 'CEFR_C1' | 'CEFR_C2';

export type CefrBand = 'Pre-A1' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type MasteryStageNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ThaiStandardCode =
  | 'ต 1.1'
  | 'ต 1.2'
  | 'ต 1.3'
  | 'ต 2.1'
  | 'ต 2.2'
  | 'ต 3.1'
  | 'ต 4.1'
  | 'ต 4.2';

export type LanguageSkill = 'listening' | 'speaking' | 'reading' | 'writing';

export type TeachingTopicCategory =
  | 'foundation'
  | 'tenses'
  | 'structures'
  | 'conversation'
  | 'vocabulary'
  | 'reading_writing';

export interface ExtraExampleItem {
  sentence: string;
  translation: string;
  note?: string;
}

export interface SignalRow {
  categoryBadge?: string;
  colorTheme?: 'blue' | 'emerald' | 'amber' | 'purple' | 'rose';
  signal: string;
  ruleOrMeaning: string;
  example: string;
  exampleTranslation: string;
  extraExamples?: ExtraExampleItem[];
}

export interface ThaiEnglishContrastPair {
  thaiHabit: string;
  wrongLiteral: string;
  correctEnglish: string;
  explanation: string;
}

export interface WorkedExampleItem {
  title: string;
  thaiPrompt: string;
  steps: string[];
  finalAnswer: string;
  takeaway: string;
}

export interface GradedExampleItem {
  level: 'basic' | 'intermediate' | 'applied';
  sentence: string;
  translation: string;
  note: string;
}

export interface SpotDifferenceRow {
  topic: string;
  summary: string;
  correct: string;
  wrong: string;
}

export type SyntaxRole =
  | 'determiner'
  | 'adjective'
  | 'noun_subject'
  | 'verb'
  | 'object_complement'
  | 'preposition_phrase'
  | 'adverb'
  | 'conjunction_clause';

export interface SyntaxToken {
  text: string;
  role: SyntaxRole;
  posTag: string;
  thaiRole: string;
  tip?: string;
}

export interface SyntaxBreakdownExample {
  levelBadge: string;
  patternFormula: string;
  sentence: string;
  translation: string;
  tokens: SyntaxToken[];
  trickNote: string;
}

export interface ConceptSlide {
  slideTitle: string;
  keyFormula: string;
  thaiContrastIntro?: string;
  thaiVsEnglishPairs?: ThaiEnglishContrastPair[];
  bulletPoints: string[];
  signalTable: SignalRow[];
  gradedExamples?: GradedExampleItem[];
  workedExamples?: WorkedExampleItem[];
  syntaxBreakdowns?: SyntaxBreakdownExample[];
  spotDifferences?: SpotDifferenceRow[];
  examScanSteps?: string[];
  commonTrap: {
    trap: string;
    howToFix: string;
  };
  teacherScript: string;
}

export interface EssentialVocabItem {
  term: string;
  partOfSpeech?: string;
  meaning: string;
  usageNote?: string;
}

export interface TeachingQuestionSlide {
  id: string;
  questionNumber: number;
  sourceTag?: string; // e.g., "แบบฝึกหัดซ้อมมือ" or "ข้อสอบจริง O-NET ม.3 ปี 2568 ข้อ 26"
  passageTitle?: string;
  passageImage?: string;
  passageImageCaption?: string;
  passageContext?: string;
  passageContextTranslation?: string;
  prompt: string;
  promptTranslation: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  clueText: string; // 1. จุดสังเกตคืออะไร
  howToApproach?: string[]; // 2. วิธีการมองโจทย์เป็นแบบไหน (Step-by-step)
  mustKnowRule?: string; // 3. สิ่งที่ควรรู้ในโจทย์นั้นๆ (โครงสร้าง/กฎไวยากรณ์ประจำข้อ)
  essentialVocab?: EssentialVocabItem[]; // 4. วลี หรือ คำศัพท์ที่จำเป็นในข้อนั้นๆ
  eliminatedIndices: number[];
  eliminationReason: string;
  explanation: string;
  keyTakeaway?: string;
  choiceBreakdowns: [string, string, string, string];
  teacherScript: string;
}

export interface GrammarTeachingUnit {
  unitNumber: number;
  id: string;
  title: string;
  subtitle: string;
  gradeLevel?: GrammarGradeCategory;
  gradeLabel?: string;
  category?: TeachingTopicCategory;
  categoryLabel?: string;
  durationMinutes?: number;
  recommendedWorksheets?: string[];
  onetPartFocus: string;
  goldenTrick: string;
  overview: string;
  conceptSlides: ConceptSlide[];
  practiceQuestions: TeachingQuestionSlide[];
  realOnetQuestions: TeachingQuestionSlide[];
  dualModePlan?: DualModeLessonPlan;
  cefrBand?: CefrBand;
  thaiStandards?: ThaiStandardCode[];
  targetSkills?: LanguageSkill[];
  l1InterferenceFocus?: string[];
}

export type TeachingPedagogyMode = '2w3p' | 'tbl';

export type TblTaskType =
  | 'listing_sorting'
  | 'comparing'
  | 'problem_solving'
  | 'information_gap'
  | 'sharing_experience'
  | 'creative_task';

export type TblFocusType = 'focused' | 'unfocused';

export interface ActiveChannelTask {
  title: string;
  steps: string[];
  resourceRef?: string;
  deliverable: string;
}

export interface ThreeChannelActivities {
  system: ActiveChannelTask;
  paper: ActiveChannelTask;
  notebook: ActiveChannelTask;
}

export interface TwoW3PLessonPlan {
  timeBudget: {
    warmUpMinutes: number;
    presentMinutes: number;
    practiceMinutes: number;
    productionMinutes: number;
    wrapUpMinutes: number;
  };
  warmUp: {
    hookPrompt: string;
    quickCheckQuestions: string[];
    activityNote: string;
  };
  present: {
    focusSlideHint: string;
    notebookSummaryTarget: string;
  };
  practice: {
    guidedModeTip: string;
    channels: ThreeChannelActivities;
  };
  production: {
    productionGoal: string;
    peerCheckPrompt: string;
    channels: ThreeChannelActivities;
  };
  wrapUp: {
    exitTicketPrompt: string;
    summaryTakeaway: string;
  };
}

export interface TblLessonPlan {
  taskType: TblTaskType;
  focusType: TblFocusType;
  realWorldContext: string;
  timeBudget: {
    preTaskMinutes: number;
    taskMinutes: number;
    planningMinutes: number;
    reportMinutes: number;
    analysisMinutes: number;
    practiceMinutes: number;
  };
  preTask: {
    hookPrompt: string;
    schemaQuestions: string[];
    usefulLanguage: Array<{ phrase: string; meaning: string }>;
    taskFraming: string;
  };
  taskCycle: {
    taskGoal: string;
    communicationGap: string;
    outcome: string;
    channels: ThreeChannelActivities;
    planningChecklist: string[];
    reportFormat: string;
    teacherFeedbackFocus: string;
  };
  languageFocus: {
    noticingPrompts: string[];
    cheatSheetId?: string;
    followUpHomework: string;
  };
}

export interface DualModeLessonPlan {
  defaultMode: TeachingPedagogyMode;
  recommendedCheatSheetId?: string;
  twoW3P: TwoW3PLessonPlan;
  tbl: TblLessonPlan;
}

export interface QuestionEnrichment {
  howToApproach: string[];
  mustKnowRule: string;
  essentialVocab: EssentialVocabItem[];
  keyTakeaway: string;
}

export interface SlideEnrichment {
  spotDifferences?: SpotDifferenceRow[];
  examScanSteps?: string[];
  teacherScript?: string;
}

export interface UnitEnrichmentEntry {
  dualModePlan: DualModeLessonPlan;
  slideExtras?: Record<number, SlideEnrichment>;
  questionAnalysis?: Record<string, QuestionEnrichment>;
}

export interface CourseTrackSession {
  week: number;
  period: 1 | 2 | 3;
  title: string;
  unitNumber?: number;
  defaultMode: TeachingPedagogyMode;
  primaryWorksheetId: string;
  backupWorksheetIds?: string[];
  deliveryMode: 'system' | 'paper' | 'notebook' | 'hybrid';
  activitySummary: string;
}

export interface CourseTrackDefinition {
  id: 'M1' | 'M2' | 'M3_ONET';
  label: string;
  subtitle: string;
  periodsPerWeek: number;
  totalWeeks: number;
  sessions: CourseTrackSession[];
}

export function getTotalTblMinutes(budget: TblLessonPlan['timeBudget']): number {
  return (
    budget.preTaskMinutes +
    budget.taskMinutes +
    budget.planningMinutes +
    budget.reportMinutes +
    budget.analysisMinutes +
    budget.practiceMinutes
  );
}

export function getTotalTwoW3PMinutes(budget: TwoW3PLessonPlan['timeBudget']): number {
  return (
    budget.warmUpMinutes +
    budget.presentMinutes +
    budget.practiceMinutes +
    budget.productionMinutes +
    budget.wrapUpMinutes
  );
}
