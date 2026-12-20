export interface LegacyModuleMapping {
  moduleId: string;
  legacyUnitNumbers: number[];
  grammarBibleIds: string[];
  noteTh: string;
}

export const LEGACY_MODULE_MAPPINGS: Record<string, LegacyModuleMapping> = {
  'F-M01': {
    moduleId: 'F-M01',
    legacyUnitNumbers: [2, 104],
    grammarBibleIds: ['parts-of-speech'],
    noteTh: 'ต่อยอดจาก Unit 2, Booster 4 และคัมภีร์ Parts of Speech',
  },
  'F-M02': {
    moduleId: 'F-M02',
    legacyUnitNumbers: [202, 317, 318],
    grammarBibleIds: ['sentence-syntax', 'parts-of-speech'],
    noteTh: 'แยก Word Class vs Grammatical Function ชัดเจนจากฐาน Syntax สี',
  },
  'F-M03': {
    moduleId: 'F-M03',
    legacyUnitNumbers: [1, 202, 317],
    grammarBibleIds: ['sentence-syntax'],
    noteTh: 'ขยาย 5 โครงสร้างเดิมเป็น 7 รูปแบบหลัก (SV, SVO, SVC, SVA, SVOO, SVOC, SVOA)',
  },
  'F-M04': {
    moduleId: 'F-M04',
    legacyUnitNumbers: [317, 318],
    grammarBibleIds: ['sentence-syntax'],
    noteTh: 'ต่อยอดจาก Syntax Foundation เป็น NP, VP, AdjP, AdvP, PP และ Syntax Tree',
  },
  'F-M05': {
    moduleId: 'F-M05',
    legacyUnitNumbers: [11, 12, 21],
    grammarBibleIds: ['nouns-countable', 'nouns-plural', 'pronouns', 'adjective-order'],
    noteTh: 'รวมระบบคำนาม Articles, Determiners, Quantifiers, SVA และ Adjective Order',
  },
  'F-M06': {
    moduleId: 'F-M06',
    legacyUnitNumbers: [1, 4, 22],
    grammarBibleIds: ['modals-sva', 'irregular-verbs'],
    noteTh: 'จัดระบบรูปกริยา V1/V2/V3/V-ing, Linking, Action/Stative, Aux และ Modals',
  },
  'F-M07': {
    moduleId: 'F-M07',
    legacyUnitNumbers: [3, 4, 14, 23, 304, 305, 306, 308, 309, 313],
    grammarBibleIds: ['tenses'],
    noteTh: 'เชื่อมโยงจากคัมภีร์ 12 Tenses และบท Tense เดี่ยว (304-309, 313)',
  },
  'F-M08': {
    moduleId: 'F-M08',
    legacyUnitNumbers: [1, 13],
    grammarBibleIds: ['sentence-syntax'],
    noteTh: 'ครอบคลุม Yes/No, WH, Subject vs Object Questions, Question Tags และ Imperatives',
  },
  'F-M09': {
    moduleId: 'F-M09',
    legacyUnitNumbers: [6, 22, 23, 102],
    grammarBibleIds: ['comparisons', 'adjective-order'],
    noteTh: 'ส่วนขยาย Adj/Adv/N/PP และการเปรียบเทียบ too/enough/so/such',
  },
  'F-M10': {
    moduleId: 'F-M10',
    legacyUnitNumbers: [5],
    grammarBibleIds: ['gerund-infinitive'],
    noteTh: 'ต่อยอดจาก Unit 5 แยก To-infinitive, Bare infinitive, Gerund และ Participles',
  },
  'F-M11': {
    moduleId: 'F-M11',
    legacyUnitNumbers: [7, 101],
    grammarBibleIds: ['connectors', 'relative-pronouns'],
    noteTh: 'แยก Phrase vs Clause, Simple/Compound/Complex/Compound-Complex',
  },
  'F-M12': {
    moduleId: 'F-M12',
    legacyUnitNumbers: [6, 24, 103, 311, 312],
    grammarBibleIds: ['passive-voice', 'reported-speech', 'conditionals-advanced'],
    noteTh: 'Active/Passive, Direct/Reported Speech, Conditionals 0-3 และ Phrasal Verbs',
  },
  'F-M13': {
    moduleId: 'F-M13',
    legacyUnitNumbers: [8, 9, 10, 101, 102, 103, 104, 105, 106, 107, 108, 109],
    grammarBibleIds: ['connectors', 'prepositions-collocations'],
    noteTh: 'ทักษะประยุกต์และการทำข้อสอบแนว O-NET (แต่งใหม่ตามโครงสร้างทักษะ)',
  },
  'A-M01': {
    moduleId: 'A-M01',
    legacyUnitNumbers: [18, 104],
    grammarBibleIds: ['parts-of-speech'],
    noteTh: 'เจาะลึก Lexical vs Function, Comp/Inf/Prt, Word Formation & Nominalization',
  },
  'A-M02': {
    moduleId: 'A-M02',
    legacyUnitNumbers: [317, 318],
    grammarBibleIds: ['sentence-syntax'],
    noteTh: 'Constituency Tests, PP Attachment, Structural Ambiguity และ X-bar intro',
  },
  'A-M03': {
    moduleId: 'A-M03',
    legacyUnitNumbers: [7, 207],
    grammarBibleIds: ['relative-pronouns', 'participle-clauses-inversion'],
    noteTh: 'Finite vs Non-finite Clauses, Embedded Questions, Defining/Non-defining & Complement vs Adjunct',
  },
  'A-M04': {
    moduleId: 'A-M04',
    legacyUnitNumbers: [203, 205, 310, 313],
    grammarBibleIds: ['tenses', 'modals-sva', 'past-modals-deduction'],
    noteTh: 'Auxiliary Ordering, Epistemic/Deontic Modality, Sequence of Tenses & SVA ขั้นสูง',
  },
  'A-M05': {
    moduleId: 'A-M05',
    legacyUnitNumbers: [5, 207],
    grammarBibleIds: ['gerund-infinitive', 'participle-clauses-inversion'],
    noteTh: 'Perfect/Passive Infinitives & Gerunds, Participial Clauses และแก้ Dangling Modifier',
  },
  'A-M06': {
    moduleId: 'A-M06',
    legacyUnitNumbers: [204, 205, 312],
    grammarBibleIds: ['conditionals-advanced', 'past-modals-deduction'],
    noteTh: 'Deduction/Regret, Mixed Conditionals, Wish/If only, Unreal Past และ Conditional Inversion',
  },
  'A-M07': {
    moduleId: 'A-M07',
    legacyUnitNumbers: [206, 208],
    grammarBibleIds: ['passive-voice', 'reported-speech', 'c1-cleft-inversion'],
    noteTh: 'Reporting Passive, Causative, Cleft/Pseudo-cleft, Fronting & Extraposition',
  },
  'A-M08': {
    moduleId: 'A-M08',
    legacyUnitNumbers: [208, 401, 402],
    grammarBibleIds: ['c1-cleft-inversion', 'c1-advanced-conditionals-subjunctive'],
    noteTh: 'Negative/Only/Not Until Inversion, Hardly/No Sooner, Mandative Subjunctive & Irrealis Were',
  },
  'A-M09': {
    moduleId: 'A-M09',
    legacyUnitNumbers: [21, 22, 102],
    grammarBibleIds: ['adjective-order', 'comparisons'],
    noteTh: 'Focusing Adverbs, Scope of Negation, Misplaced/Squinting Modifiers & Parallelism',
  },
  'A-M10': {
    moduleId: 'A-M10',
    legacyUnitNumbers: [210, 403],
    grammarBibleIds: ['connectors', 'academic-hedging-essay', 'c1-pragmatics-collocations-mediation'],
    noteTh: 'Anaphoric/Cataphoric Reference, Substitution, Ellipsis, Information Flow & Academic Register',
  },
  'A-M11': {
    moduleId: 'A-M11',
    legacyUnitNumbers: [209, 210, 601, 602],
    grammarBibleIds: ['academic-hedging-essay', 'c2-proficiency-mastery'],
    noteTh: 'Main Clause Identification, Chunking, Critical Reading, Paraphrasing & Argumentative Writing',
  },
  'A-M12': {
    moduleId: 'A-M12',
    legacyUnitNumbers: [209, 210, 603],
    grammarBibleIds: ['c2-proficiency-mastery'],
    noteTh: 'ข้อสอบประยุกต์ระดับ ม.ปลาย (แนว TGAT / A-Level) และ Diagnostic Mastery',
  },
};


// ─── Backward-Compatible Mapping: Legacy KB IDs -> New 10-Chapter / 40-Lesson Codes (G01.1–G10.4) ───
import { ALL_G40_LESSONS } from './curriculum40.ts';

export const LEGACY_TO_G40_LESSON_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const lesson of ALL_G40_LESSONS) {
    for (const legacyId of lesson.legacyKbLessonIds) {
      if (!map[legacyId]) {
        map[legacyId] = lesson.code;
      }
    }
  }
  return map;
})();

export function resolveLegacyTo40LessonId(legacyLessonId: string): string | null {
  return LEGACY_TO_G40_LESSON_MAP[legacyLessonId] ?? null;
}

export function get40LessonLegacyIds(g40Code: string): string[] {
  const found = ALL_G40_LESSONS.find((l) => l.code === g40Code);
  return found ? [...found.legacyKbLessonIds] : [];
}
