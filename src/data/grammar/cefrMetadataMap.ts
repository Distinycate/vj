import type { CefrBand, LanguageSkill, ThaiStandardCode } from './types.ts';

export interface UnitCefrMetadata {
  cefrBand: CefrBand;
  thaiStandards: ThaiStandardCode[];
  targetSkills: LanguageSkill[];
  l1InterferenceFocus: string[];
}

export const UNIT_CEFR_METADATA: Record<number, UnitCefrMetadata> = {
  1: {
    cefrBand: 'A1',
    thaiStandards: ['ต 1.1', 'ต 1.2', 'ต 2.2'],
    targetSkills: ['speaking', 'reading', 'writing'],
    l1InterferenceFocus: ['Subject-Verb Agreement (-s/-es)', 'หลัง do/does/did ใช้ V.1'],
  },
  2: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['ตำแหน่ง Adj/Adv และ Linking Verb', 'a little vs a few'],
  },
  3: {
    cefrBand: 'A1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['listening', 'speaking', 'writing'],
    l1InterferenceFocus: ['การผัน Tense ตาม Time Signals (ไทยไม่มีการผันกริยา)'],
  },
  4: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 1.2', 'ต 1.3'],
    targetSkills: ['speaking', 'reading', 'writing'],
    l1InterferenceFocus: ['Present Perfect vs Past Simple', 'had better / would rather + V.1'],
  },
  5: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['look forward to + V.ing', 'Reduced Participle (V.3 ขยายนาม)'],
  },
  6: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Passive Voice (ลืม Verb to be)', 'If-Clause Type 2 (were/would)'],
  },
  7: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['although...but ซ้อนกัน', 'despite vs despite of', 'which vs where'],
  },
  8: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.2', 'ต 2.1', 'ต 4.1'],
    targetSkills: ['listening', 'speaking'],
    l1InterferenceFocus: ['ตอบ Would you mind...? ผิดขั้ว', 'แปลสำนวนตรงตัว'],
  },
  9: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 3.1'],
    targetSkills: ['reading'],
    l1InterferenceFocus: ['แปลคำต่อคำแทน Skimming/Scanning', 'Pronoun Reference'],
  },
  10: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.3', 'ต 2.2', 'ต 4.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Run-on Sentences', 'Parallelism หลัง and', 'Cohesive Sequence'],
  },
  11: {
    cefrBand: 'A1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['speaking', 'reading', 'writing'],
    l1InterferenceFocus: ['ลืม Articles (a/an/the)', 'a university vs an hour', 'Irregular Plurals'],
  },
  12: {
    cefrBand: 'A1',
    thaiStandards: ['ต 1.2', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['speaking', 'writing'],
    l1InterferenceFocus: ['Possessive Adj vs Pronoun (your vs yours)', 'Reflexive (-self/-selves)'],
  },
  13: {
    cefrBand: 'A1',
    thaiStandards: ['ต 1.1', 'ต 1.2', 'ต 4.1'],
    targetSkills: ['listening', 'speaking', 'writing'],
    l1InterferenceFocus: ['in/on/at บอกวัน–เวลา', 'Negative Imperative (Don’t + V.1)'],
  },
  14: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['listening', 'speaking', 'writing'],
    l1InterferenceFocus: ['Past Continuous แทรก Past Simple', 'used to + V.1 vs be used to + V.ing'],
  },
  15: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.2', 'ต 2.1', 'ต 2.2'],
    targetSkills: ['listening', 'speaking'],
    l1InterferenceFocus: ['เรียง Indirect Question แบบบอกเล่า (WH+S+V)', 'คำกึ่งปฏิเสธใน Question Tag'],
  },
  16: {
    cefrBand: 'A1',
    thaiStandards: ['ต 1.2', 'ต 2.1', 'ต 4.1'],
    targetSkills: ['listening', 'speaking'],
    l1InterferenceFocus: ['แยก look like (หน้าตา) vs be like (นิสัย)', 'สำนวนโทรศัพท์'],
  },
  17: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.2', 'ต 2.1', 'ต 4.1'],
    targetSkills: ['listening', 'speaking'],
    l1InterferenceFocus: ['การสื่อสารบริการตามกาลเทศะ (ร้านค้า/อาหาร/คลินิก)'],
  },
  18: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 3.1'],
    targetSkills: ['reading'],
    l1InterferenceFocus: ['Cognate Absence — เดาคำศัพท์จาก Prefixes/Suffixes และ Context Clues'],
  },
  19: {
    cefrBand: 'A1',
    thaiStandards: ['ต 1.1', 'ต 3.1', 'ต 4.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['คู่ศัพท์สับสน (-er/-ee, electric/electronic)', 'Collocations (apply for)'],
  },
  20: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 3.1', 'ต 4.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['คำศัพท์สิ่งแวดล้อมและภัยพิบัติ (Noun vs Verb)'],
  },
  21: {
    cefrBand: 'A1',
    thaiStandards: ['ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['นามนับไม่ได้ห้ามเติม s/a (advice/information)', 'สลับลำดับ Adj+Noun (OSASCOMP)'],
  },
  22: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.3', 'ต 2.2'],
    targetSkills: ['speaking', 'writing'],
    l1InterferenceFocus: ['วาง Adverb ความถี่หลัง Be หน้าแท้', 'good vs well', 'S-V ข้อยกเว้น'],
  },
  23: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['ตำแหน่ง enough (Adj+enough / enough+N)', 'such + นามนับไม่ได้', 'Past Perfect'],
  },
  24: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.2', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['listening', 'speaking', 'writing'],
    l1InterferenceFocus: ['ถอย Tense ใน Reported Speech', 'เรียงลำดับ S+V ใน Indirect Question'],
  },
  25: {
    cefrBand: 'B1',
    thaiStandards: ['ต 2.1', 'ต 2.2', 'ต 4.1'],
    targetSkills: ['speaking', 'reading'],
    l1InterferenceFocus: ['มารยาทข้ามวัฒนธรรม (Small talk/Tipping)', 'คู่ศัพท์ UK vs US'],
  },
  101: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Sentence vs Noun Phrase หลังคำเชื่อม', 'Punctuation (. However, / . Therefore,)'],
  },
  102: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['ห้ามใช้ more ซ้อน -er', 'The + ขั้นกว่า ..., the + ขั้นกว่า ...'],
  },
  103: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Active vs Passive (ประธานสิ่งของถูกกระทำ)', 'ลืม Verb to be / been'],
  },
  104: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Suffix บอกชนิดคำ', '-ed (คนรู้สึก) vs -ing (สิ่งเร้าน่า...)'],
  },
  105: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.3', 'ต 2.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Head Noun ท้ายสุด (กลับด้านกับไทย)', 'Place ก่อน Time'],
  },
  106: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 4.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Cloze Reasoning ข้อสอบจริง O-NET 2565'],
  },
  107: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 4.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Parallelism & Word Order ข้อสอบจริง O-NET 2566'],
  },
  108: {
    cefrBand: 'A2',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 4.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Passive & Announcement Context ข้อสอบจริง O-NET 2567'],
  },
  109: {
    cefrBand: 'B1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 3.1', 'ต 4.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: ['Chart Cloze & 5-Booster Synthesis ข้อสอบจริง O-NET 2568'],
  },
};
