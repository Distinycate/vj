// Shared types for Grammar Bible / Quick Grammar Cheat Sheets

export type CheatSheetCategory = 'foundation' | 'verbs_tenses' | 'onet_core' | 'b2_advanced';

export interface CheatSheetRow {
  label: string;
  rule: string;
  example: string;
  translation?: string;
  highlight?: string;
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

export interface QuickGrammarCheatSheet {
  id: string;
  category: CheatSheetCategory;
  title: string;
  shortTitle: string;
  icon: string;
  badge: string;
  summaryFormula: string;
  memoryTip: string;
  sections: CheatSheetSection[];
  examTraps: CheatSheetTrap[];
  relatedUnitNumber?: number;
}
