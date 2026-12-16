import type {
  GrammarTeachingUnit,
  GrammarGradeCategory,
  TeachingTopicCategory,
} from './types.ts';
import { GRAMMAR_UNITS_PART_1 } from './grammarUnitsPart1.ts';
import { GRAMMAR_UNITS_PART_2A } from './grammarUnitsPart2A.ts';
import { GRAMMAR_UNITS_PART_2B } from './grammarUnitsPart2B.ts';
import { GRAMMAR_UNITS_PART_3 } from './grammarUnitsPart3.ts';
import { GRAMMAR_UNITS_PART_4 } from './grammarUnitsPart4.ts';
import { GRAMMAR_UNITS_PART_5 } from './grammarUnitsPart5.ts';
import { ONET_WRITING_BOOSTER_UNITS as RAW_ONET_WRITING_BOOSTER_UNITS } from './onetWritingBoosterUnits.ts';
import { COURSE_TRACKS } from './courseTracks.ts';
import { DUAL_MODE_M1 } from './dualModePlansM1.ts';
import { DUAL_MODE_M2 } from './dualModePlansM2.ts';
import { DUAL_MODE_M3 } from './dualModePlansM3.ts';
import { DUAL_MODE_BOOSTER } from './dualModePlansBooster.ts';
import { UNIT_CEFR_METADATA } from './cefrMetadataMap.ts';
import { CEFR_EXTENDED_UNITS as RAW_CEFR_EXTENDED_UNITS } from './cefrExtendedUnits.ts';
import { CEFR_EXTENDED_SLIDE_2 } from './cefrExtendedSlide2.ts';
import { SINGLE_TOPIC_FOUNDATION_UNITS } from './singleTopicUnitsFoundations.ts';
import { SINGLE_TOPIC_ADVANCED_UNITS } from './singleTopicUnitsAdvanced.ts';
import { SYNTAX_UNIT_317 } from './syntaxFoundationUnitsPart1.ts';
import { SYNTAX_UNIT_318 } from './syntaxFoundationUnitsPart2.ts';
import { C1_MASTERY_UNITS } from './c1MasteryUnits.ts';
import { ALPHABET_AND_WORD_UNITS } from './alphabetAndWordUnits.ts';
import { C2_PROFICIENCY_UNITS } from './c2ProficiencyUnits.ts';
import { applyRichUnitEnrichments } from './richUnitEnrichments.ts';
import {
  balanceTeachingQuestionSlide,
  hashString,
} from '../../lib/grammar/optionShuffle.ts';
import {
  COMPLETE_TEXTBOOK_CHAPTERS,
  THAI_MASTERY_LADDER,
  getMasteryStage,
  getTextbookChapter,
  getTextbookChapterByUnit,
  findMasteryLessonByUnit,
  getMasteryNeighbors,
  type MasteryLadderLesson,
  type MasteryStageDefinition,
  type TextbookChapterItem,
} from './masteryLadder.ts';
import {
  GRAMMAR_GLOSSARY_ITEMS,
  expandGrammarAbbreviations,
  type GrammarGlossaryEntry,
} from './plainThaiFormatter.ts';
import type { CefrBand, LanguageSkill, MasteryStageNumber, UnitEnrichmentEntry } from './types.ts';
import {
  QUICK_GRAMMAR_CHEAT_SHEETS,
  type QuickGrammarCheatSheet,
  type CheatSheetSection,
  type CheatSheetRow,
  type CheatSheetTrap,
} from './quickGrammarCheatSheets.ts';
import {
  CLASSROOM_TEACHING_TRACKS,
  getClassroomTrack,
  getTrackStepNeighbors,
  findPrimaryTrackForUnit,
  type ClassroomTrackId,
  type OrderedTrackLesson,
  type ClassroomTeachingTrack,
} from './teachingCurriculumTracks.ts';

export type {
  GrammarGradeCategory,
  TeachingTopicCategory,
  CefrBand,
  ThaiStandardCode,
  LanguageSkill,
  TeachingPedagogyMode,
  TblTaskType,
  TblFocusType,
  ActiveChannelTask,
  ThreeChannelActivities,
  TwoW3PLessonPlan,
  TblLessonPlan,
  DualModeLessonPlan,
  CourseTrackSession,
  CourseTrackDefinition,
  SignalRow,
  ConceptSlide,
  EssentialVocabItem,
  TeachingQuestionSlide,
  GrammarTeachingUnit,
} from './types.ts';

export {
  COURSE_TRACKS,
  QUICK_GRAMMAR_CHEAT_SHEETS,
  CLASSROOM_TEACHING_TRACKS,
  getClassroomTrack,
  getTrackStepNeighbors,
  findPrimaryTrackForUnit,
  THAI_MASTERY_LADDER,
  COMPLETE_TEXTBOOK_CHAPTERS,
  getMasteryStage,
  getTextbookChapter,
  getTextbookChapterByUnit,
  findMasteryLessonByUnit,
  getMasteryNeighbors,
  GRAMMAR_GLOSSARY_ITEMS,
  expandGrammarAbbreviations,
  ALPHABET_AND_WORD_UNITS,
  C1_MASTERY_UNITS,
  C2_PROFICIENCY_UNITS,
  type QuickGrammarCheatSheet,
  type CheatSheetSection,
  type CheatSheetRow,
  type CheatSheetTrap,
  type ClassroomTrackId,
  type OrderedTrackLesson,
  type ClassroomTeachingTrack,
  type MasteryStageNumber,
  type MasteryLadderLesson,
  type MasteryStageDefinition,
  type TextbookChapterItem,
  type GrammarGlossaryEntry,
};

const UNIT_CURRICULUM_META: Record<
  number,
  {
    gradeLevel: GrammarGradeCategory;
    gradeLabel: string;
    category: TeachingTopicCategory;
    categoryLabel: string;
    durationMinutes: number;
    recommendedWorksheets: string[];
  }
> = {
  1: {
    gradeLevel: 'M1',
    gradeLabel: 'ม.1 (ปูพื้นฐาน A1–A2)',
    category: 'tenses',
    categoryLabel: 'Tenses & เวลา',
    durationMinutes: 40,
    recommendedWorksheets: ['M1-U1', 'M1-U2', 'M1-U9'],
  },
  2: {
    gradeLevel: 'M2',
    gradeLabel: 'ม.2 (ต่อยอดโครงสร้าง A2)',
    category: 'tenses',
    categoryLabel: 'Tenses & เวลา',
    durationMinutes: 40,
    recommendedWorksheets: ['M2-U3', 'M2-U4', 'M2-U5'],
  },
  3: {
    gradeLevel: 'M1',
    gradeLabel: 'ม.1 (ปูพื้นฐาน A1–A2)',
    category: 'foundation',
    categoryLabel: 'พื้นฐานประโยค & คำ',
    durationMinutes: 40,
    recommendedWorksheets: ['M1-U2', 'M1-U3', 'M1-U4'],
  },
  4: {
    gradeLevel: 'M2',
    gradeLabel: 'ม.2 (ต่อยอดโครงสร้าง A2)',
    category: 'structures',
    categoryLabel: 'โครงสร้างประโยค',
    durationMinutes: 40,
    recommendedWorksheets: ['M2-U10', 'M2-U11', 'M2-U19'],
  },
  5: {
    gradeLevel: 'M2',
    gradeLabel: 'ม.2 (ต่อยอดโครงสร้าง A2)',
    category: 'structures',
    categoryLabel: 'โครงสร้างประโยค',
    durationMinutes: 40,
    recommendedWorksheets: ['M2-U14', 'M2-U15', 'M3-U2'],
  },
  6: {
    gradeLevel: 'M3',
    gradeLabel: 'ม.3 (ไวยากรณ์เข้มข้น A2–B1)',
    category: 'structures',
    categoryLabel: 'โครงสร้างประโยค',
    durationMinutes: 45,
    recommendedWorksheets: ['M3-U1', 'M3-U4', 'M3-U7'],
  },
  7: {
    gradeLevel: 'M3',
    gradeLabel: 'ม.3 (ไวยากรณ์เข้มข้น A2–B1)',
    category: 'structures',
    categoryLabel: 'โครงสร้างประโยค',
    durationMinutes: 45,
    recommendedWorksheets: ['M3-U3', 'M3-U6', 'M3-U9'],
  },
  8: {
    gradeLevel: 'ONET',
    gradeLabel: 'ติวเข้มทักษะ O-NET (ม.1–ม.3)',
    category: 'conversation',
    categoryLabel: 'บทสนทนาชีวิตจริง',
    durationMinutes: 35,
    recommendedWorksheets: ['M2-U6', 'M3-U18', 'M3-U20'],
  },
  9: {
    gradeLevel: 'ONET',
    gradeLabel: 'ติวเข้มทักษะ O-NET (ม.1–ม.3)',
    category: 'reading_writing',
    categoryLabel: 'การอ่าน & การเขียน',
    durationMinutes: 40,
    recommendedWorksheets: ['M1-U10', 'M2-U9', 'M3-U8'],
  },
  10: {
    gradeLevel: 'ONET',
    gradeLabel: 'ติวเข้มทักษะ O-NET (ม.1–ม.3)',
    category: 'reading_writing',
    categoryLabel: 'การอ่าน & การเขียน',
    durationMinutes: 40,
    recommendedWorksheets: ['M3-U13', 'M3-U14', 'M3-U16'],
  },
  11: {
    gradeLevel: 'M1',
    gradeLabel: 'ม.1 (ปูพื้นฐาน A1–A2)',
    category: 'foundation',
    categoryLabel: 'พื้นฐานประโยค & คำ',
    durationMinutes: 35,
    recommendedWorksheets: ['M1-U1', 'M1-U3', 'M1-U5'],
  },
  12: {
    gradeLevel: 'M1',
    gradeLabel: 'ม.1 (ปูพื้นฐาน A1–A2)',
    category: 'foundation',
    categoryLabel: 'พื้นฐานประโยค & คำ',
    durationMinutes: 35,
    recommendedWorksheets: ['M1-U6', 'M1-U8', 'M1-U11'],
  },
  13: {
    gradeLevel: 'M1',
    gradeLabel: 'ม.1 (ปูพื้นฐาน A1–A2)',
    category: 'foundation',
    categoryLabel: 'พื้นฐานประโยค & คำ',
    durationMinutes: 35,
    recommendedWorksheets: ['M1-U12', 'M1-U14', 'M1-U17'],
  },
  14: {
    gradeLevel: 'M2',
    gradeLabel: 'ม.2 (ต่อยอดโครงสร้าง A2)',
    category: 'tenses',
    categoryLabel: 'Tenses & เวลา',
    durationMinutes: 40,
    recommendedWorksheets: ['M2-U1', 'M2-U2', 'M2-U7'],
  },
  15: {
    gradeLevel: 'M3',
    gradeLabel: 'ม.3 (ไวยากรณ์เข้มข้น A2–B1)',
    category: 'structures',
    categoryLabel: 'โครงสร้างประโยค',
    durationMinutes: 40,
    recommendedWorksheets: ['M3-U5', 'M3-U10', 'M3-U12'],
  },
  21: {
    gradeLevel: 'M1',
    gradeLabel: 'ม.1 (ปูพื้นฐาน A1–A2)',
    category: 'foundation',
    categoryLabel: 'พื้นฐานประโยค & คำ',
    durationMinutes: 40,
    recommendedWorksheets: ['M1-U2', 'M1-U3', 'M1-U11'],
  },
  22: {
    gradeLevel: 'M1',
    gradeLabel: 'ม.1 (ปูพื้นฐาน A1–A2)',
    category: 'foundation',
    categoryLabel: 'พื้นฐานประโยค & คำ',
    durationMinutes: 40,
    recommendedWorksheets: ['M1-U4', 'M1-U6', 'M1-U10'],
  },
  23: {
    gradeLevel: 'M2',
    gradeLabel: 'ม.2 (ต่อยอดโครงสร้าง A2)',
    category: 'structures',
    categoryLabel: 'โครงสร้างประโยค',
    durationMinutes: 40,
    recommendedWorksheets: ['M2-U7', 'M2-U9', 'M3-U4'],
  },
  24: {
    gradeLevel: 'M3',
    gradeLabel: 'ม.3 (ไวยากรณ์เข้มข้น & O-NET)',
    category: 'structures',
    categoryLabel: 'โครงสร้างประโยค',
    durationMinutes: 45,
    recommendedWorksheets: ['M3-U7', 'M3-U11', 'M3-U16'],
  },
  25: {
    gradeLevel: 'M3',
    gradeLabel: 'ม.3 (สาระที่ 2 & O-NET)',
    category: 'reading_writing',
    categoryLabel: 'การอ่าน & วัฒนธรรม',
    durationMinutes: 40,
    recommendedWorksheets: ['M2-U14', 'M3-U9', 'M3-U18'],
  },
};

const RAW_UNITS: GrammarTeachingUnit[] = [
  ...GRAMMAR_UNITS_PART_1,
  ...GRAMMAR_UNITS_PART_2A,
  ...GRAMMAR_UNITS_PART_2B,
  ...GRAMMAR_UNITS_PART_3,
  ...GRAMMAR_UNITS_PART_4,
  ...GRAMMAR_UNITS_PART_5,
];

const ALL_UNIT_ENRICHMENTS: Record<number, UnitEnrichmentEntry> = {
  ...DUAL_MODE_M1,
  ...DUAL_MODE_M2,
  ...DUAL_MODE_M3,
  ...DUAL_MODE_BOOSTER,
};

function applyUnitEnrichment(unit: GrammarTeachingUnit): GrammarTeachingUnit {
  const enrichment = ALL_UNIT_ENRICHMENTS[unit.unitNumber];
  const cefrMeta = UNIT_CEFR_METADATA[unit.unitNumber];

  const withCefr = cefrMeta
    ? {
        ...unit,
        cefrBand: unit.cefrBand ?? cefrMeta.cefrBand,
        thaiStandards: unit.thaiStandards ?? cefrMeta.thaiStandards,
        targetSkills: unit.targetSkills ?? cefrMeta.targetSkills,
        l1InterferenceFocus: unit.l1InterferenceFocus ?? cefrMeta.l1InterferenceFocus,
      }
    : unit;

  if (!enrichment) return withCefr;

  const enrichQuestions = (qs: GrammarTeachingUnit['practiceQuestions']) =>
    qs.map((q) => {
      const qa = enrichment.questionAnalysis?.[q.id];
      if (!qa) return q;
      return {
        ...q,
        howToApproach: q.howToApproach?.length ? q.howToApproach : qa.howToApproach,
        mustKnowRule: q.mustKnowRule || qa.mustKnowRule,
        essentialVocab: q.essentialVocab?.length ? q.essentialVocab : qa.essentialVocab,
        keyTakeaway: q.keyTakeaway || qa.keyTakeaway,
      };
    });

  return {
    ...withCefr,
    dualModePlan: withCefr.dualModePlan ?? enrichment.dualModePlan,
    conceptSlides: withCefr.conceptSlides.map((slide, idx) => {
      const extra = enrichment.slideExtras?.[idx];
      if (!extra) return slide;
      return {
        ...slide,
        spotDifferences: slide.spotDifferences?.length ? slide.spotDifferences : extra.spotDifferences,
        examScanSteps: slide.examScanSteps?.length ? slide.examScanSteps : extra.examScanSteps,
        teacherScript: slide.teacherScript?.trim() ? slide.teacherScript : (extra.teacherScript ?? slide.teacherScript),
      };
    }),
    practiceQuestions: enrichQuestions(withCefr.practiceQuestions),
    realOnetQuestions: enrichQuestions(withCefr.realOnetQuestions),
  };
}

export const GRAMMAR_TEACHING_UNITS: GrammarTeachingUnit[] = RAW_UNITS.map((unit) => {
  const meta = UNIT_CURRICULUM_META[unit.unitNumber];
  const withMeta = meta
    ? {
        ...unit,
        gradeLevel: unit.gradeLevel ?? meta.gradeLevel,
        gradeLabel: unit.gradeLabel ?? meta.gradeLabel,
        category: unit.category ?? meta.category,
        categoryLabel: unit.categoryLabel ?? meta.categoryLabel,
        durationMinutes: unit.durationMinutes ?? meta.durationMinutes,
        recommendedWorksheets: unit.recommendedWorksheets ?? meta.recommendedWorksheets,
      }
    : unit;
  return applyRichUnitEnrichments(applyUnitEnrichment(withMeta));
});

export const GRAMMAR_GRADE_TABS: Array<{
  key: 'ALL' | GrammarGradeCategory;
  label: string;
  shortDesc: string;
}> = [
  { key: 'ALL', label: 'ทุกชั้น (25 เรื่อง)', shortDesc: 'เลือกสอนเรื่องไหนก่อนก็ได้' },
  { key: 'M1', label: 'ชั้น ม.1 (9 เรื่อง)', shortDesc: 'ปูรากฐาน A1–A2' },
  { key: 'M2', label: 'ชั้น ม.2 (7 เรื่อง)', shortDesc: 'ต่อยอดโครงสร้าง A2' },
  { key: 'M3', label: 'ชั้น ม.3 (6 เรื่อง)', shortDesc: 'ไวยากรณ์ & วัฒนธรรม A2–B1' },
  { key: 'ONET', label: 'กลยุทธ์ O-NET (3 เรื่อง)', shortDesc: 'สนทนา • การอ่าน • การเขียน' },
];

export const TEACHING_CATEGORY_TABS: Array<{
  key: 'ALL' | TeachingTopicCategory;
  label: string;
  icon: string;
}> = [
  { key: 'ALL', label: 'ทุกหมวด (25)', icon: '📚' },
  { key: 'foundation', label: 'พื้นฐานประโยค & คำ (6)', icon: '🧱' },
  { key: 'tenses', label: 'Tenses & เวลา (3)', icon: '⏱️' },
  { key: 'structures', label: 'โครงสร้างประโยค (7)', icon: '🧩' },
  { key: 'conversation', label: 'บทสนทนาชีวิตจริง (3)', icon: '💬' },
  { key: 'vocabulary', label: 'คำศัพท์ & เดาบริบท (3)', icon: '🔤' },
  { key: 'reading_writing', label: 'การอ่าน & วัฒนธรรม (3)', icon: '📖' },
];

export const ONET_WRITING_BOOSTER_UNITS: GrammarTeachingUnit[] =
  RAW_ONET_WRITING_BOOSTER_UNITS.map((u) => applyRichUnitEnrichments(applyUnitEnrichment(u)));

export const CEFR_EXTENDED_UNITS: GrammarTeachingUnit[] = RAW_CEFR_EXTENDED_UNITS.map((unit) => {
  const extraSlide = CEFR_EXTENDED_SLIDE_2[unit.unitNumber];
  const withSlide2 =
    !extraSlide || unit.conceptSlides.length >= 2
      ? unit
      : {
          ...unit,
          conceptSlides: [...unit.conceptSlides, extraSlide],
        };
  return applyRichUnitEnrichments(withSlide2);
});

export const SINGLE_TOPIC_MASTERY_UNITS: GrammarTeachingUnit[] = [
  ...SINGLE_TOPIC_FOUNDATION_UNITS,
  ...SINGLE_TOPIC_ADVANCED_UNITS,
  SYNTAX_UNIT_317,
  SYNTAX_UNIT_318,
].map(applyRichUnitEnrichments);

export const ENRICHED_ALPHABET_AND_WORD_UNITS: GrammarTeachingUnit[] =
  ALPHABET_AND_WORD_UNITS.map(applyRichUnitEnrichments);

export const ENRICHED_C1_MASTERY_UNITS: GrammarTeachingUnit[] =
  C1_MASTERY_UNITS.map(applyRichUnitEnrichments);

export const ENRICHED_C2_PROFICIENCY_UNITS: GrammarTeachingUnit[] =
  C2_PROFICIENCY_UNITS.map(applyRichUnitEnrichments);

function balanceUnitQuestions(unit: GrammarTeachingUnit): GrammarTeachingUnit {
  const baseSlot = hashString(unit.id || `u-${unit.unitNumber}`) % 4;
  let cursor = 0;
  return {
    ...unit,
    practiceQuestions: unit.practiceQuestions.map((q) =>
      balanceTeachingQuestionSlide(q, (baseSlot + cursor++) % 4),
    ),
    realOnetQuestions: unit.realOnetQuestions.map((q) =>
      balanceTeachingQuestionSlide(q, (baseSlot + cursor++) % 4),
    ),
  };
}

export const ALL_TEACHING_UNITS: GrammarTeachingUnit[] = [
  ...ENRICHED_ALPHABET_AND_WORD_UNITS,
  ...ONET_WRITING_BOOSTER_UNITS,
  ...GRAMMAR_TEACHING_UNITS,
  ...CEFR_EXTENDED_UNITS,
  ...SINGLE_TOPIC_MASTERY_UNITS,
  ...ENRICHED_C1_MASTERY_UNITS,
  ...ENRICHED_C2_PROFICIENCY_UNITS,
].map(balanceUnitQuestions);

export const CEFR_BAND_TABS: Array<{ key: 'ALL' | CefrBand; label: string; desc: string }> = [
  { key: 'ALL', label: 'ทุก CEFR', desc: 'Pre-A1 ถึง C2 (71 บท)' },
  { key: 'Pre-A1', label: 'Pre-A1', desc: 'ภาค 1 ตัวอักษร A–Z & โฟนิกส์' },
  { key: 'A1', label: 'A1', desc: 'ภาค 2 สร้างประโยคชีวิตประจำวัน' },
  { key: 'A2', label: 'A2', desc: 'ภาค 3 สื่อสารคล่องสถานการณ์จริง' },
  { key: 'B1', label: 'B1', desc: 'ภาค 4 ประโยคยาว & แสดงความเห็น' },
  { key: 'B2', label: 'B2', desc: 'ภาค 5 วิชาการ & สอบระดับสูง' },
  { key: 'C1', label: 'C1', desc: 'ภาค 6 เชี่ยวชาญ & เป็นธรรมชาติ' },
  { key: 'C2', label: 'C2', desc: 'ภาค 7 เชี่ยวชาญสูงสุด (สอบ C2)' },
];

export function getUnitsByCefr(band: 'ALL' | CefrBand): GrammarTeachingUnit[] {
  if (band === 'ALL') return ALL_TEACHING_UNITS;
  return ALL_TEACHING_UNITS.filter((unit) => unit.cefrBand === band);
}

export function getUnitsBySkill(skill: 'ALL' | LanguageSkill): GrammarTeachingUnit[] {
  if (skill === 'ALL') return ALL_TEACHING_UNITS;
  return ALL_TEACHING_UNITS.filter((unit) => unit.targetSkills?.includes(skill));
}

export function getGrammarUnitById(unitId: string): GrammarTeachingUnit | undefined {
  return ALL_TEACHING_UNITS.find((unit) => unit.id === unitId);
}

export function getGrammarUnitByNumber(unitNumber: number): GrammarTeachingUnit | undefined {
  return ALL_TEACHING_UNITS.find((unit) => unit.unitNumber === unitNumber);
}

export function getGrammarUnitsByGrade(
  grade: 'ALL' | GrammarGradeCategory
): GrammarTeachingUnit[] {
  if (grade === 'ALL') return GRAMMAR_TEACHING_UNITS;
  return GRAMMAR_TEACHING_UNITS.filter((unit) => unit.gradeLevel === grade);
}

export function getGrammarUnitsByCategory(
  category: 'ALL' | TeachingTopicCategory
): GrammarTeachingUnit[] {
  if (category === 'ALL') return GRAMMAR_TEACHING_UNITS;
  return GRAMMAR_TEACHING_UNITS.filter((unit) => unit.category === category);
}
