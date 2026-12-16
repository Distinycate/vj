export type WordClassId =
  | 'N'
  | 'Pron'
  | 'V'
  | 'Aux'
  | 'Modal'
  | 'Adj'
  | 'Adv'
  | 'Det'
  | 'P'
  | 'Conj'
  | 'Interj'
  | 'Comp'
  | 'Inf'
  | 'Prt';

export type GrammaticalFunctionId =
  | 'S'
  | 'V'
  | 'O'
  | 'DO'
  | 'IO'
  | 'SC'
  | 'OC'
  | 'A'
  | 'M'
  | 'H';

export type PhraseCategoryId = 'NP' | 'VP' | 'AdjP' | 'AdvP' | 'PP' | 'S' | 'Clause';

export interface WordClassMeta {
  id: WordClassId;
  en: string;
  th: string;
  examples: string[];
  colorHex: string;
  badgeClass: string;
  pillClass: string;
  noteTh: string;
  isVerbSubcategory?: boolean;
  isFrameworkDependent?: boolean;
}

export const WORD_CLASS_TAXONOMY: Record<WordClassId, WordClassMeta> = {
  N: {
    id: 'N',
    en: 'Noun',
    th: 'คำนาม',
    examples: ['book', 'happiness', 'Christmas'],
    colorHex: '#2563EB',
    badgeClass: 'bg-blue-600 text-white',
    pillClass: 'bg-blue-500/15 border-blue-500/50 text-blue-200',
    noteTh: 'ใช้เรียกคน สัตว์ สิ่งของ สถานที่ หรือแนวคิด และสามารถทำหน้าที่ขยายคำนามอื่นได้ (Noun Modifier) โดยยังคงเป็นคำนาม',
  },
  Pron: {
    id: 'Pron',
    en: 'Pronoun',
    th: 'คำสรรพนาม',
    examples: ['I', 'them', 'someone'],
    colorHex: '#0891B2',
    badgeClass: 'bg-cyan-600 text-white',
    pillClass: 'bg-cyan-500/15 border-cyan-500/50 text-cyan-200',
    noteTh: 'ใช้แทนคำนามหรือนามวลี เช่น I, me, mine, myself, this (เมื่อใช้เดี่ยว)',
  },
  V: {
    id: 'V',
    en: 'Main Verb',
    th: 'กริยาหลัก',
    examples: ['eat', 'become', 'study'],
    colorHex: '#DC2626',
    badgeClass: 'bg-red-600 text-white',
    pillClass: 'bg-red-500/15 border-red-500/50 text-red-200',
    noteTh: 'กริยาหลักที่แสดงการกระทำ สภาวะ หรือเชื่อมประธานกับส่วนเติมเต็ม',
  },
  Aux: {
    id: 'Aux',
    en: 'Primary Auxiliary',
    th: 'กริยาช่วยหลัก',
    examples: ['be', 'do', 'have'],
    colorHex: '#0D9488',
    badgeClass: 'bg-teal-600 text-white',
    pillClass: 'bg-teal-500/15 border-teal-500/50 text-teal-200',
    noteTh: 'หมวดย่อยของ Verb (be, do, have) ใช้ช่วยสร้าง Tense, Passive, คำถาม และปฏิเสธ (บางบริบททำหน้าที่เป็นกริยาหลักได้)',
    isVerbSubcategory: true,
  },
  Modal: {
    id: 'Modal',
    en: 'Modal Auxiliary',
    th: 'กริยาช่วยแสดงทัศนภาวะ',
    examples: ['can', 'could', 'will', 'must'],
    colorHex: '#0F766E',
    badgeClass: 'bg-teal-700 text-white',
    pillClass: 'bg-teal-600/15 border-teal-600/50 text-teal-200',
    noteTh: 'หมวดย่อยของ Verb ใช้ร่วมกับกริยารูปฐาน (base form) ไม่เติม -s และไม่ใช้ do-support',
    isVerbSubcategory: true,
  },
  Adj: {
    id: 'Adj',
    en: 'Adjective',
    th: 'คำคุณศัพท์',
    examples: ['beautiful', 'tall', 'happy'],
    colorHex: '#16A34A',
    badgeClass: 'bg-green-600 text-white',
    pillClass: 'bg-green-500/15 border-green-500/50 text-green-200',
    noteTh: 'ขยายคำนาม มักวางหน้าคำนามหรือหลัง linking verb',
  },
  Adv: {
    id: 'Adv',
    en: 'Adverb',
    th: 'คำกริยาวิเศษณ์',
    examples: ['quickly', 'very', 'often'],
    colorHex: '#9333EA',
    badgeClass: 'bg-purple-600 text-white',
    pillClass: 'bg-purple-500/15 border-purple-500/50 text-purple-200',
    noteTh: 'ขยายกริยา คุณศัพท์ กริยาวิเศษณ์อื่น หรือทั้งประโยค',
  },
  Det: {
    id: 'Det',
    en: 'Determiner',
    th: 'คำกำหนดนาม',
    examples: ['a', 'the', 'my', 'those'],
    colorHex: '#D97706',
    badgeClass: 'bg-amber-600 text-white',
    pillClass: 'bg-amber-500/15 border-amber-500/50 text-amber-200',
    noteTh: 'วางหน้าคำนาม/นามวลี เพื่อระบุความชี้เฉพาะ ปริมาณ หรือความเป็นเจ้าของ',
  },
  P: {
    id: 'P',
    en: 'Preposition',
    th: 'คำบุพบท',
    examples: ['to', 'with', 'of'],
    colorHex: '#DB2777',
    badgeClass: 'bg-pink-600 text-white',
    pillClass: 'bg-pink-500/15 border-pink-500/50 text-pink-200',
    noteTh: 'เชื่อมคำนาม/นามวลี/ส่วนขยายเข้ากับโครงสร้างเพื่อบอกเวลา สถานที่ ทิศทาง หรือความสัมพันธ์',
  },
  Conj: {
    id: 'Conj',
    en: 'Conjunction',
    th: 'คำสันธาน',
    examples: ['and', 'but', 'because'],
    colorHex: '#64748B',
    badgeClass: 'bg-slate-600 text-white',
    pillClass: 'bg-slate-500/15 border-slate-500/50 text-slate-200',
    noteTh: 'เชื่อมคำ วลี หรืออนุประโยค (coordinating และ subordinating)',
  },
  Interj: {
    id: 'Interj',
    en: 'Interjection',
    th: 'คำอุทาน',
    examples: ['wow', 'ouch', 'oh'],
    colorHex: '#A16207',
    badgeClass: 'bg-yellow-700 text-white',
    pillClass: 'bg-yellow-600/15 border-yellow-600/50 text-yellow-200',
    noteTh: 'คำอุทานแสดงอารมณ์หรือความรู้สึก มักแยกจากโครงสร้างหลักของประโยค',
  },
  Comp: {
    id: 'Comp',
    en: 'Complementizer',
    th: 'คำนำอนุประโยคเติมเต็ม',
    examples: ['that', 'whether', 'if'],
    colorHex: '#475569',
    badgeClass: 'bg-slate-700 text-white',
    pillClass: 'bg-slate-600/15 border-slate-600/50 text-slate-200',
    noteTh: 'คำนำอนุประโยคเติมเต็ม (การจัดหมวด Comp ขึ้นกับกรอบทฤษฎี ในกรอบดั้งเดิมอาจจัดเป็น subordinating conjunction)',
    isFrameworkDependent: true,
  },
  Inf: {
    id: 'Inf',
    en: 'Infinitive Marker',
    th: 'เครื่องหมาย Infinitive',
    examples: ['to (in to eat)'],
    colorHex: '#7C3AED',
    badgeClass: 'bg-violet-600 text-white',
    pillClass: 'bg-violet-500/15 border-violet-500/50 text-violet-200',
    noteTh: 'to ที่นำหน้า base form verb (ต่างจาก to ที่เป็น Preposition นำหน้า NP)',
    isFrameworkDependent: true,
  },
  Prt: {
    id: 'Prt',
    en: 'Particle',
    th: 'คำอนุภาค (Phrasal Verb)',
    examples: ['up (in give up)', 'off (in turn off)'],
    colorHex: '#B45309',
    badgeClass: 'bg-amber-700 text-white',
    pillClass: 'bg-amber-600/15 border-amber-600/50 text-amber-200',
    noteTh: 'คำอนุภาคที่ประกอบกับกริยาใน phrasal verb (ต่างจาก preposition ใน prepositional verb)',
    isFrameworkDependent: true,
  },
};

export const WORD_CLASS_LIST: WordClassMeta[] = Object.values(WORD_CLASS_TAXONOMY);

export interface FunctionMeta {
  id: GrammaticalFunctionId;
  en: string;
  th: string;
  descriptionTh: string;
}

export const GRAMMATICAL_FUNCTIONS: Record<GrammaticalFunctionId, FunctionMeta> = {
  S: { id: 'S', en: 'Subject', th: 'ประธาน', descriptionTh: 'ผู้กระทำหรือหัวข้อหลักของประโยค' },
  V: { id: 'V', en: 'Verb (Clause Element)', th: 'กริยา (องค์ประกอบประโยค)', descriptionTh: 'ภาคแสดงกริยาหรือกลุ่มกริยาในระดับประโยค (แยกจาก V ชนิดคำ)' },
  O: { id: 'O', en: 'Object', th: 'กรรม', descriptionTh: 'ผู้ถูกกระทำหรือผู้รับผลการกระทำของกริยา' },
  DO: { id: 'DO', en: 'Direct Object', th: 'กรรมตรง', descriptionTh: 'สิ่งที่ถูกกระทำโดยตรง เช่น a gift ใน gave me a gift' },
  IO: { id: 'IO', en: 'Indirect Object', th: 'กรรมรอง', descriptionTh: 'ผู้รับผล เช่น me ใน gave me a gift' },
  SC: { id: 'SC', en: 'Subject Complement', th: 'ส่วนเติมเต็มประธาน', descriptionTh: 'ขยาย/ระบุลักษณะประธานหลัง linking verb เช่น happy ใน She is happy' },
  OC: { id: 'OC', en: 'Object Complement', th: 'ส่วนเติมเต็มกรรม', descriptionTh: 'ขยาย/ระบุผลที่เกิดกับกรรม เช่น happy ใน They made me happy' },
  A: { id: 'A', en: 'Adverbial', th: 'ส่วนขยายกริยา/ประโยค', descriptionTh: 'บอกเวลา สถานที่ เหตุผล วิธีการ (ทั้งแบบจำเป็นใน 7 patterns และ optional)' },
  M: { id: 'M', en: 'Modifier', th: 'ส่วนขยาย', descriptionTh: 'คำหรือวลีที่ขยายคำหลัก ไม่จำกัดเฉพาะ Adjective' },
  H: { id: 'H', en: 'Head', th: 'คำหลักของวลี', descriptionTh: 'แกนกลางที่กำหนดชนิดของวลี เช่น teacher ใน the new teacher' },
};

export interface PhraseCategoryMeta {
  id: PhraseCategoryId;
  en: string;
  th: string;
  example: string;
  noteTh: string;
}

export const PHRASE_CATEGORIES: Record<PhraseCategoryId, PhraseCategoryMeta> = {
  NP: { id: 'NP', en: 'Noun Phrase', th: 'นามวลี', example: 'the new teacher', noteTh: 'วลีที่มี Noun (หรือ Pronoun) เป็นคำหลัก' },
  VP: { id: 'VP', en: 'Verb Phrase', th: 'กริยาวลี', example: 'can speak English', noteTh: 'ใน syntax อาจรวมกรรมและส่วนขยาย; ต่างจาก verb group (เช่น can speak)' },
  AdjP: { id: 'AdjP', en: 'Adjective Phrase', th: 'คุณศัพท์วลี', example: 'very beautiful', noteTh: 'วลีที่มี Adjective เป็นคำหลัก' },
  AdvP: { id: 'AdvP', en: 'Adverb Phrase', th: 'กริยาวิเศษณ์วลี', example: 'extremely quickly', noteTh: 'วลีที่มี Adverb เป็นคำหลัก' },
  PP: { id: 'PP', en: 'Prepositional Phrase', th: 'บุพบทวลี', example: 'with my friends', noteTh: 'Preposition + complement (มักเป็น NP)' },
  S: { id: 'S', en: 'Sentence / Clause Root', th: 'ประโยคหลัก', example: 'These students can speak English.', noteTh: 'หน่วยระดับประโยค' },
  Clause: { id: 'Clause', en: 'Subordinate / Embedded Clause', th: 'อนุประโยค', example: 'who passed the exam', noteTh: 'อนุประโยคที่ซ้อนในประโยคหรือวลี' },
};

export type MasteryBandId = 'developing' | 'understanding' | 'application' | 'mastery';

export interface MasteryBand {
  id: MasteryBandId;
  minPercent: number;
  maxPercent: number;
  en: string;
  th: string;
  badgeClass: string;
  descriptionTh: string;
}

export const MASTERY_BANDS: MasteryBand[] = [
  {
    id: 'developing',
    minPercent: 0,
    maxPercent: 49,
    en: 'Developing / Recognition',
    th: 'กำลังพัฒนา / จดจำรูปแบบ',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    descriptionTh: 'กำลังปูพื้นฐาน แนะนำให้ทบทวนคำอธิบาย ตัวอย่าง และฝึก Guided Practice เพิ่ม',
  },
  {
    id: 'understanding',
    minPercent: 50,
    maxPercent: 69,
    en: 'Understanding',
    th: 'เข้าใจหลักการ',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    descriptionTh: 'เข้าใจหลักการเบื้องต้นแล้ว ควรฝึกแยกจุดผิดที่พบบ่อยและ Independent Practice',
  },
  {
    id: 'application',
    minPercent: 70,
    maxPercent: 84,
    en: 'Application',
    th: 'ประยุกต์ใช้ได้',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    descriptionTh: 'นำไปใช้ในบริบทได้ค่อนข้างแม่นยำ เหลืออีกเล็กน้อยเพื่อถึงเกณฑ์ Mastery (85%)',
  },
  {
    id: 'mastery',
    minPercent: 85,
    maxPercent: 100,
    en: 'Mastery',
    th: 'เชี่ยวชาญ (ผ่านเกณฑ์)',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    descriptionTh: 'บรรลุเป้าหมายการเรียนรู้ (85–100%) พร้อมต่อยอดบทถัดไป',
  },
];

export function getMasteryBand(scorePercent: number): MasteryBand {
  const clamped = Math.max(0, Math.min(100, Math.round(scorePercent)));
  return (
    MASTERY_BANDS.find((b) => clamped >= b.minPercent && clamped <= b.maxPercent) ??
    MASTERY_BANDS[0]
  );
}
