// Shared types for Grammar Bible / Quick Grammar Cheat Sheets

export type CheatSheetCategory =
  | 'foundation'
  | 'verbs_tenses'
  | 'onet_core'
  | 'b2_advanced'
  | 'c1_mastery'
  | 'c2_proficiency';

export type BibleMasteryStage = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface CheatSheetExtraExample {
  sentence: string;
  translation: string;
  note?: string;
}

export interface CheatSheetRow {
  label: string;
  rule: string;
  example: string;
  translation?: string;
  highlight?: string;
  extraExamples?: CheatSheetExtraExample[];
}

export interface CheatSheetSection {
  heading: string;
  color?: 'blue' | 'emerald' | 'amber' | 'purple' | 'rose';
  description?: string;
  rows: CheatSheetRow[];
}

export interface CheatSheetTrap {
  wrong: string;
  right: string;
  why: string;
}

export interface CheatSheetThaiContrast {
  thaiThinking: string;
  englishLogic: string;
  example: string;
  translation: string;
}

export interface CheatSheetWorkedStep {
  title: string;
  question: string;
  steps: string[];
  answer: string;
}

export interface QuickGrammarCheatSheet {
  id: string;
  category: CheatSheetCategory;
  masteryStage?: BibleMasteryStage;
  masteryStageLabel?: string;
  title: string;
  shortTitle: string;
  icon: string;
  badge: string;
  plainThaiIntro?: string;
  summaryFormula: string;
  memoryTip: string;
  thaiContrastBox?: CheatSheetThaiContrast[];
  sections: CheatSheetSection[];
  workedSteps?: CheatSheetWorkedStep[];
  examTraps: CheatSheetTrap[];
  relatedUnitNumber?: number;
}
