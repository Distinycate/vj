import type { CefrBand, LanguageSkill, ThaiStandardCode } from '../grammar/types.ts';
import type { DialogueLine } from '../../utils/audio.ts';

export interface SkillMultipleChoiceQuestion {
  id: string;
  skillFocus: string;
  prompt: string;
  promptTh: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationTh: string;
  l1TipTh: string;
}

export interface ListeningUnit {
  id: string;
  cefrBand: CefrBand;
  thaiStandards: ThaiStandardCode[];
  title: string;
  subtitle: string;
  topic: string;
  recommendedRate: number;
  connectedSpeechHighlights: string[];
  distractorNoteTh: string;
  l1ListeningTipTh: string;
  dialogue: DialogueLine[];
  transcriptTh: string;
  questions: SkillMultipleChoiceQuestion[];
}

export interface SyntaxSegment {
  text: string;
  role: 'plain' | 'subject' | 'verb' | 'modifier' | 'connector';
}

export interface ReadingPassageItem {
  id: string;
  cefrBand: CefrBand;
  thaiStandards: ThaiStandardCode[];
  title: string;
  subtitle: string;
  genre: string;
  readingStrategyTh: string;
  l1ReadingTipTh: string;
  passageText: string;
  secondaryPassageTitle?: string;
  secondaryPassageText?: string;
  passageTranslationTh: string;
  syntaxBreakdown: SyntaxSegment[];
  questions: SkillMultipleChoiceQuestion[];
}

export interface SpeakingMission {
  id: string;
  cefrBand: CefrBand;
  thaiStandards: ThaiStandardCode[];
  title: string;
  subtitle: string;
  missionType: 'phonics_minimal_pairs' | 'final_sounds' | 'role_play' | 'opinion_talk' | 'debate_interview';
  realWorldScenarioTh: string;
  l1PronunciationTipTh: string;
  targetPhrases: Array<{
    text: string;
    phoneticHint?: string;
    meaningTh: string;
  }>;
  modelResponse: string;
  modelResponseTh: string;
  promptCardTh: string;
  expectedKeywords: string[];
  rubricChecklistTh: string[];
}

export interface WritingStudioTask {
  id: string;
  cefrBand: CefrBand;
  thaiStandards: ThaiStandardCode[];
  title: string;
  subtitle: string;
  genre: string;
  minWords: number;
  recommendedMaxWords: number;
  promptEn: string;
  promptTh: string;
  l1WritingFocusTh: string;
  scaffoldSections: Array<{
    heading: string;
    guideTh: string;
    starterEn: string;
  }>;
  expectedConnectors: string[];
  checkHedging: boolean;
  modelSampleEn: string;
  modelSampleTh: string;
}

export interface SkillCompletionRecord {
  skill: LanguageSkill;
  itemId: string;
  cefrBand: CefrBand;
  scorePercent: number;
  completedAt: string;
}
