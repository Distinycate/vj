import type { TeachingLesson, TeachingLessonMeta, TeachingStageMeta } from './types';

export const TEACHING_STAGES: TeachingStageMeta[] = [
  {
    stage: 0,
    titleTh: 'ขั้นที่ 0: ปูพื้นฐานการอ่านออกเสียง (Phonics)',
    titleEn: 'Phonics Foundation',
    descriptionTh: 'แยกชื่อตัวอักษรออกจากเสียงจริง สระสั้น–ยาว พยัญชนะคู่ และการผสมคำ',
  },
  {
    stage: 1,
    titleTh: 'ขั้นที่ 1: ชนิดคำและโครงสร้างประโยคหลัก',
    titleEn: 'Words & Core Sentences',
    descriptionTh: 'ชนิดของคำ (ใช้สีแยกชัดเจน), คำนาม, Determiners, สรรพนาม, โครงสร้างประโยค และ S–V พื้นฐาน',
  },
  {
    stage: 2,
    titleTh: 'ขั้นที่ 2: กริยา 3 ช่อง กริยาช่วย และ Tense หลัก',
    titleEn: 'Verbs & Tenses',
    descriptionTh: 'หลักการผันกริยา 3 ช่อง + คลัง A–Z, Modals, Present, Past, Future และ Perfect Tenses',
  },
  {
    stage: 3,
    titleTh: 'ขั้นที่ 3: ประโยคสื่อสารและส่วนขยาย',
    titleEn: 'Communication & Modifiers',
    descriptionTh: 'คำถาม/Question Tags, ปฏิเสธ/คำสั่ง, Adj/Adv (ใช้สีแยกชนิดคำ), Prepositions และ Comparison',
  },
  {
    stage: 4,
    titleTh: 'ขั้นที่ 4: โครงสร้างประโยคระดับกลาง–สูง',
    titleEn: 'Clauses & Transformations',
    descriptionTh: 'Conjunctions, Relative Clauses, Infinitive/Gerund/Participle, Passive, If-Clause และ Reported Speech',
  },
  {
    stage: 5,
    titleTh: 'ขั้นที่ 5: จุดหลอกข้อสอบและไวยากรณ์เจาะลึก',
    titleEn: 'Exam Traps',
    descriptionTh: 'S–V Agreement ขั้นลึก, Subjunctive/Wish/Purpose, Inversion และเช็กลิสต์ Error ID',
  },
  {
    stage: 6,
    titleTh: 'ขั้นที่ 6: ตะลุยข้อสอบ O-NET จริงแยกพาร์ต',
    titleEn: 'Real O-NET Mastery',
    descriptionTh: 'ฝึกข้อสอบ O-NET ม.3 จริง (ปี 2559–2568) แยก 4 พาร์ต พร้อมลิงก์ชุดเต็มปี',
  },
];

export const TEACHING_CURRICULUM_META: TeachingLessonMeta[] = [
  // Stage 0: Phonics (2)
  { id: 'T-00', stage: 0, order: 1, titleTh: 'ตัวอักษร A–Z เสียงสระ–พยัญชนะ และการเทียบเสียง', titleEn: 'Alphabet Sounds & Basic Phonics', summaryTh: 'แยกชื่อตัวอักษรออกจากเสียงจริง สระสั้น–ยาว และพยัญชนะที่มักสับสน', slideCount: 9, exerciseCount: 4, implemented: true },
  { id: 'T-01', stage: 0, order: 2, titleTh: 'การผสมคำ พยางค์ และคำศัพท์พื้นฐานในห้องเรียน', titleEn: 'Blending, Syllables & Classroom Words', summaryTh: 'ผสมเสียง CVC, consonant blends และ silent letters', slideCount: 8, exerciseCount: 4, implemented: true },

  // Stage 1: Words & Core Sentences (6)
  { id: 'T-02', stage: 1, order: 3, titleTh: 'ชนิดของคำในภาษาอังกฤษ (Parts of Speech)', titleEn: 'Parts of Speech Overview', summaryTh: 'แยกหน้าที่คำหลักด้วยสีประจำชนิดคำเพื่อวางคำได้แม่นยำ', slideCount: 11, exerciseCount: 5, usesPosColors: true, implemented: true },
  { id: 'T-03', stage: 1, order: 4, titleTh: 'คำนาม (Nouns: นับได้/ไม่ได้, เอกพจน์/พหูพจน์)', titleEn: 'Nouns & Possessive Forms', summaryTh: 'กฎเปลี่ยนพหูพจน์ นามนับไม่ได้ หน่วยนับ และ Possessive ’s', slideCount: 9, exerciseCount: 4, implemented: true },
  { id: 'T-04', stage: 1, order: 5, titleTh: 'คำนำหน้านามและตัวบอกปริมาณ', titleEn: 'Articles, Determiners & Quantifiers', summaryTh: 'a/an/the, Zero Article, this/that/these/those, some/any, much/many', slideCount: 8, exerciseCount: 4, implemented: true },
  { id: 'T-05', stage: 1, order: 6, titleTh: 'คำสรรพนามครบ 5 ชนิด', titleEn: 'Pronouns & Possessives', summaryTh: 'Subject, Object, Possessive, Reflexive และ other/another', slideCount: 8, exerciseCount: 4, implemented: true },
  { id: 'T-06', stage: 1, order: 7, titleTh: 'โครงสร้างประโยคและการวางคำ', titleEn: 'Sentence Structure & Word Order', summaryTh: 'โครงสร้างหลัก 5–7 รูปแบบ การวางส่วนขยาย และลำดับ Place ก่อน Time', slideCount: 8, exerciseCount: 4, usesPosColors: true, implemented: true },
  { id: 'T-07', stage: 1, order: 8, titleTh: 'ประธานกับกริยาพื้นฐาน (S–V Agreement)', titleEn: 'Basic Subject–Verb Agreement', summaryTh: 'กฎประธานเอกพจน์/พหูพจน์ and/or, นามนับไม่ได้, Each/Every', slideCount: 7, exerciseCount: 4, implemented: true },

  // Stage 2: Verbs & Tenses (6)
  { id: 'T-08', stage: 2, order: 9, titleTh: 'คำกริยาและกริยา 3 ช่อง (Regular & Irregular)', titleEn: 'Verb Forms & 3-Form Verb System', summaryTh: 'หน้าที่ของ V1–V2–V3 กฎเติม -ed และกลุ่มเปลี่ยนรูป พร้อมคลัง A–Z', slideCount: 11, exerciseCount: 5, hasVerbBankShortcut: true, implemented: true },
  { id: 'T-09', stage: 2, order: 10, titleTh: 'กริยาช่วยและกริยาช่วยแสดงทัศนภาวะ', titleEn: 'Auxiliary Verbs & Modals', summaryTh: 'be/do/have และ can/could/may/might/will/should/must/have to', slideCount: 8, exerciseCount: 4, implemented: true },
  { id: 'T-10', stage: 2, order: 11, titleTh: 'Present Tenses (Simple vs Continuous)', titleEn: 'Present Simple & Continuous', summaryTh: 'โครงสร้าง คำบอกเวลา กฎเติม -s/-ing และ Stative Verbs', slideCount: 8, exerciseCount: 4, implemented: true },
  { id: 'T-11', stage: 2, order: 12, titleTh: 'Past Tenses (Simple vs Continuous)', titleEn: 'Past Simple & Continuous', summaryTh: 'อดีตจบแล้ว vs กำลังเกิดในอดีต และเมื่อใช้ when / while', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-12', stage: 2, order: 13, titleTh: 'Future Tenses (will vs be going to)', titleEn: 'Future Forms', summaryTh: 'วิธีเลือก will, be going to และ Present Continuous สำหรับอนาคต', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-13', stage: 2, order: 14, titleTh: 'Perfect Tenses (Present & Past Perfect)', titleEn: 'Present & Past Perfect', summaryTh: 'since/for/already/yet และเหตุการณ์เกิดก่อน–หลังด้วย Past Perfect', slideCount: 8, exerciseCount: 4, implemented: true },

  // Stage 3: Communication & Modifiers (5)
  { id: 'T-14', stage: 3, order: 15, titleTh: 'ประโยคคำถามและ Question Tags', titleEn: 'Questions & Question Tags', summaryTh: 'Yes/No, WH, Subject/Object Questions และข้อยกเว้น Question Tags', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-15', stage: 3, order: 16, titleTh: 'ประโยคปฏิเสธและประโยคคำสั่ง', titleEn: 'Negatives & Imperatives', summaryTh: 'การปฏิเสธทุก Tense, no/not/never และประโยคคำสั่ง/ขอร้อง', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-16', stage: 3, order: 17, titleTh: 'คำคุณศัพท์และคำกริยาวิเศษณ์', titleEn: 'Adjectives & Adverbs', summaryTh: 'ตำแหน่งวาง Adj, ลำดับ OSASCOMP, การสร้าง Adv และ too/enough/so/such', slideCount: 8, exerciseCount: 4, usesPosColors: true, implemented: true },
  { id: 'T-17', stage: 3, order: 18, titleTh: 'คำบุพบทและการใช้คู่คำ', titleEn: 'Prepositions & Collocations', summaryTh: 'in/on/at เวลา–สถานที่ และตาราง Adj/Verb/Noun + Prep', slideCount: 8, exerciseCount: 4, implemented: true },
  { id: 'T-18', stage: 3, order: 19, titleTh: 'การเปรียบเทียบทุกรูปแบบ', titleEn: 'Comparison', summaryTh: 'as...as, ขั้นกว่า, ขั้นสุด, รูปพิเศษ และ The more..., the more...', slideCount: 7, exerciseCount: 4, implemented: true },

  // Stage 4: Clauses & Transformations (6)
  { id: 'T-19', stage: 4, order: 20, titleTh: 'คำสันธานและการเชื่อมความหมาย', titleEn: 'Conjunctions & Connecting Ideas', summaryTh: 'FANBOYS, คู่สันธาน, because vs because of, although vs despite', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-20', stage: 4, order: 21, titleTh: 'อนุประโยคขยายนาม (Relative Clauses)', titleEn: 'Relative Clauses', summaryTh: 'who/whom/whose/which/that/where/when และการละ/ลดรูป', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-21', stage: 4, order: 22, titleTh: 'กริยาไม่แท้ (Infinitives, Gerunds & Participles)', titleEn: 'Non-finite Verbs', summaryTh: 'to V1 vs V-ing, คำที่เปลี่ยนความหมาย และ -ing vs -ed', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-22', stage: 4, order: 23, titleTh: 'ประโยคถูกกระทำ (Active & Passive Voice)', titleEn: 'Active & Passive Voice', summaryTh: 'สูตร be + V3 ทุก Tense/Modal และกริยาที่ไม่มี Passive', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-23', stage: 4, order: 24, titleTh: 'ประโยคเงื่อนไข (If-Clause Type 0–3)', titleEn: 'Conditional Sentences', summaryTh: 'Type 0, 1, 2, 3, Mixed Conditional และ Unless', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-24', stage: 4, order: 25, titleTh: 'การนำคำพูดมาเล่าต่อ (Reported Speech)', titleEn: 'Reported Speech', summaryTh: 'กฎการถอย Tense เปลี่ยนสรรพนาม/เวลา บอกเล่า คำถาม และคำสั่ง', slideCount: 7, exerciseCount: 4, implemented: true },

  // Stage 5: Exam Traps (3)
  { id: 'T-25', stage: 5, order: 26, titleTh: 'S–V Agreement ขั้นลึกและจุดลวงในข้อสอบ', titleEn: 'Advanced S–V Agreement Traps', summaryTh: 'a number of vs the number of, along with, Neither...nor, เศษส่วน', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-26', stage: 5, order: 27, titleTh: 'ประโยคสมมติ จุดประสงค์ และเห็นด้วย/ไม่เห็นด้วย', titleEn: 'Subjunctives, Purpose & Agreement', summaryTh: 'Wish, It’s time, mandative subjunctive, so that, So do I', slideCount: 7, exerciseCount: 4, implemented: true },
  { id: 'T-27', stage: 5, order: 28, titleTh: 'Inversion และเทคนิคจับจุดผิด Error ID', titleEn: 'Inversion & Error Identification', summaryTh: 'Negative Inversion, Parallel Structure และเช็กลิสต์ 7 จุดตรวจ', slideCount: 7, exerciseCount: 4, implemented: true },

  // Stage 6: Real O-NET Mastery (4)
  { id: 'T-28', stage: 6, order: 29, titleTh: 'O-NET Part 1: Conversation & Situation', titleEn: 'Real O-NET Conversation', summaryTh: 'กลยุทธ์บทสนทนา + ข้อสอบ O-NET จริงพร้อม Live Poll', slideCount: 5, exerciseCount: 4, implemented: true },
  { id: 'T-29', stage: 6, order: 30, titleTh: 'O-NET Part 2: Vocabulary & Cloze Test', titleEn: 'Real O-NET Vocabulary & Cloze', summaryTh: 'เดาศัพท์จากบริบทและเลือกชนิดคำจากข้อสอบ O-NET จริง', slideCount: 4, exerciseCount: 3, implemented: true },
  { id: 'T-30', stage: 6, order: 31, titleTh: 'O-NET Part 3: Grammar & Sentence Structure', titleEn: 'Real O-NET Grammar', summaryTh: 'เชื่อมโยงกฎขั้น 1–5 กับข้อสอบ O-NET จริง', slideCount: 5, exerciseCount: 4, implemented: true },
  { id: 'T-31', stage: 6, order: 32, titleTh: 'O-NET Part 4: Reading & Full Exam Mode', titleEn: 'Real O-NET Reading & Full Exam', summaryTh: 'Skim/Scan, Main Idea, Reference, Inference + ปุ่มเปิดชุดเต็มปี', slideCount: 5, exerciseCount: 4, implemented: true },
];

/**
 * Dynamic loader — splits every lesson into its own JS chunk so /admin/teach stays fast.
 */
const LESSON_LOADERS: Record<string, () => Promise<{ default: TeachingLesson }>> = {
  'T-00': () => import('./lessons/T-00'),
  'T-01': () => import('./lessons/T-01'),
  'T-02': () => import('./lessons/T-02'),
  'T-03': () => import('./lessons/T-03'),
  'T-04': () => import('./lessons/T-04'),
  'T-05': () => import('./lessons/T-05'),
  'T-06': () => import('./lessons/T-06'),
  'T-07': () => import('./lessons/T-07'),
  'T-08': () => import('./lessons/T-08'),
  'T-09': () => import('./lessons/T-09'),
  'T-10': () => import('./lessons/T-10'),
  'T-11': () => import('./lessons/T-11'),
  'T-12': () => import('./lessons/T-12'),
  'T-13': () => import('./lessons/T-13'),
  'T-14': () => import('./lessons/T-14'),
  'T-15': () => import('./lessons/T-15'),
  'T-16': () => import('./lessons/T-16'),
  'T-17': () => import('./lessons/T-17'),
  'T-18': () => import('./lessons/T-18'),
  'T-19': () => import('./lessons/T-19'),
  'T-20': () => import('./lessons/T-20'),
  'T-21': () => import('./lessons/T-21'),
  'T-22': () => import('./lessons/T-22'),
  'T-23': () => import('./lessons/T-23'),
  'T-24': () => import('./lessons/T-24'),
  'T-25': () => import('./lessons/T-25'),
  'T-26': () => import('./lessons/T-26'),
  'T-27': () => import('./lessons/T-27'),
  'T-28': () => import('./lessons/T-28'),
  'T-29': () => import('./lessons/T-29'),
  'T-30': () => import('./lessons/T-30'),
  'T-31': () => import('./lessons/T-31'),
};

export function hasLessonContent(lessonId: string): boolean {
  return Boolean(LESSON_LOADERS[lessonId]);
}

export async function loadTeachingLesson(lessonId: string): Promise<TeachingLesson | null> {
  const loader = LESSON_LOADERS[lessonId];
  if (!loader) return null;
  const mod = await loader();
  return mod.default;
}

export function getLessonMeta(lessonId: string): TeachingLessonMeta | undefined {
  return TEACHING_CURRICULUM_META.find((m) => m.id === lessonId);
}

/**
 * Maps legacy ?lesson= query values to new T-XX IDs without breaking old links.
 */
export function resolveLegacyLessonId(rawCode?: string | null): string | null {
  if (!rawCode) return null;
  const trimmed = rawCode.trim().toUpperCase();
  if (/^T-\d{2}$/.test(trimmed)) return trimmed;
  if (trimmed.includes('POS') || trimmed.includes('WORD')) return 'T-02';
  if (trimmed.includes('PHONIC') || trimmed.includes('ALPHA')) return 'T-00';
  if (trimmed.includes('VERB')) return 'T-08';
  return null;
}
