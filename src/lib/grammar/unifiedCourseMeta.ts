export interface UnifiedCourseStep {
  /** Shared lesson number 1..20 identical for Teacher Mode (/admin/teach) & Student Exercise Mode (/grammar) */
  order: number;
  phaseNumber: 1 | 2 | 3 | 4;
  phaseTitle: string;
  titleTh: string;
  /** Optional English topic name shown softly as reference, never as confusing jargon */
  englishRef: string;
  shortDescTh: string;
  teachUnitNumber: number;
  kbModuleId: string;
  /** Primary KB lesson ID used to persist scored 10-question exercise mastery */
  kbLessonId: string;
  /** Extra KB lesson IDs whose questions belong to this exact step */
  relatedKbLessonIds: string[];
  bibleId: string;
}

export const UNIFIED_COURSE_PATH: UnifiedCourseStep[] = [
  // ═══ ช่วงที่ 1: ปูพื้นฐานประโยคและคำ (บทที่ 1–5) ═══
  {
    order: 1,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูพื้นฐานประโยคและคำ (เริ่มจาก 0)',
    titleTh: 'เรียงประโยคให้ถูก (ใคร + ทำอะไร + กับใคร)',
    englishRef: 'Basic Sentence Order',
    shortDescTh: 'แยกประธาน กริยา และกรรมในประโยคภาษาอังกฤษแบบเริ่มต้นจากศูนย์',
    teachUnitNumber: 317,
    kbModuleId: 'F-M03',
    kbLessonId: 'F-M03-L02',
    relatedKbLessonIds: ['F-M03-L01', 'F-M03-L02', 'F-M03-L03'],
    bibleId: 'sentence-syntax',
  },
  {
    order: 2,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูพื้นฐานประโยคและคำ (เริ่มจาก 0)',
    titleTh: 'ใช้ is / am / are และตั้งคำถาม–ปฏิเสธ',
    englishRef: 'Verb to be & Questions',
    shortDescTh: 'บอกว่าใครเป็นอะไร อยู่ที่ไหน และตั้งประโยคคำถาม–ปฏิเสธง่าย ๆ',
    teachUnitNumber: 1,
    kbModuleId: 'F-M08',
    kbLessonId: 'F-M08-L01',
    relatedKbLessonIds: ['F-M08-L01', 'F-M08-L02', 'F-M08-L05'],
    bibleId: 'modals-sva',
  },
  {
    order: 3,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูพื้นฐานประโยคและคำ (เริ่มจาก 0)',
    titleTh: 'แยกหน้าที่ของคำ (คำนาม กริยา คำบอกลักษณะ)',
    englishRef: 'Parts of Speech',
    shortDescTh: 'ดูให้ออกว่าคำไหนคือชื่อสิ่งของ คำไหนคือการกระทำ และควรวางตรงไหน',
    teachUnitNumber: 2,
    kbModuleId: 'F-M01',
    kbLessonId: 'F-M01-L01',
    relatedKbLessonIds: ['F-M01-L01', 'F-M01-L03', 'F-M01-L04', 'F-M01-L05'],
    bibleId: 'parts-of-speech',
  },
  {
    order: 4,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูพื้นฐานประโยคและคำ (เริ่มจาก 0)',
    titleTh: 'ใช้ a / an / the และบอกจำนวน (1 ชิ้น vs หลายชิ้น)',
    englishRef: 'Articles & Nouns',
    shortDescTh: 'เลือกคำนำหน้าคำนามให้ถูก และใช้ There is / There are บอกว่ามีสิ่งของ',
    teachUnitNumber: 11,
    kbModuleId: 'F-M05',
    kbLessonId: 'F-M05-L01',
    relatedKbLessonIds: ['F-M05-L01', 'F-M05-L02', 'F-M05-L04', 'F-M05-L05'],
    bibleId: 'nouns-countable',
  },
  {
    order: 5,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูพื้นฐานประโยคและคำ (เริ่มจาก 0)',
    titleTh: 'คำเรียกแทนคนและสิ่งของ (I / me / my / mine / myself)',
    englishRef: 'Pronouns',
    shortDescTh: 'เลือกใช้คำแทนตัวให้ถูกตำแหน่ง ทั้งตอนเป็นคนทำ คนถูกทำ และเจ้าของ',
    teachUnitNumber: 12,
    kbModuleId: 'F-M01',
    kbLessonId: 'F-M01-L02',
    relatedKbLessonIds: ['F-M01-L02'],
    bibleId: 'pronouns',
  },

  // ═══ ช่วงที่ 2: เล่าเรื่องตามเวลา — อดีต ปัจจุบัน อนาคต (บทที่ 6–11) ═══
  {
    order: 6,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: เล่าเรื่องตามเวลา (อดีต ปัจจุบัน อนาคต)',
    titleTh: 'เรื่องที่ทำเป็นประจำทุกวัน (เติม -s / -es)',
    englishRef: 'Present Simple',
    shortDescTh: 'เล่ากิจวัตรประจำวัน ความจริงทั่วไป และกฎเติม -s/-es เมื่อประธานมีคนเดียว',
    teachUnitNumber: 304,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L02',
    relatedKbLessonIds: ['F-M07-L02', 'F-M06-L05'],
    bibleId: 'tenses',
  },
  {
    order: 7,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: เล่าเรื่องตามเวลา (อดีต ปัจจุบัน อนาคต)',
    titleTh: 'เรื่องที่กำลังทำอยู่ตอนนี้ (is / am / are + กริยาเติม -ing)',
    englishRef: 'Present Continuous',
    shortDescTh: 'เล่าสิ่งที่กำลังเกิดขึ้นต่อหน้าตอนนี้ และแยกให้ชัดจากเรื่องที่ทำประจำ',
    teachUnitNumber: 305,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L03',
    relatedKbLessonIds: ['F-M07-L03', 'F-M06-L04'],
    bibleId: 'tenses',
  },
  {
    order: 8,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: เล่าเรื่องตามเวลา (อดีต ปัจจุบัน อนาคต)',
    titleTh: 'เล่าเรื่องที่จบไปแล้วในอดีต (กริยาช่องที่ 2)',
    englishRef: 'Past Simple',
    shortDescTh: 'เปลี่ยนกริยาเป็นรูปอดีต (เติม -ed หรือเปลี่ยนรูป) และใช้ did ในประโยคปฏิเสธ/คำถาม',
    teachUnitNumber: 306,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L04',
    relatedKbLessonIds: ['F-M07-L04', 'F-M06-L02', 'F-M06-L06'],
    bibleId: 'irregular-verbs',
  },
  {
    order: 9,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: เล่าเรื่องตามเวลา (อดีต ปัจจุบัน อนาคต)',
    titleTh: 'กำลังทำอยู่ในอดีต แล้วมีอีกเรื่องแทรกเข้ามา',
    englishRef: 'Past Continuous & used to',
    shortDescTh: 'ใช้ was / were + กริยาเติม -ing คู่กับ when / while และคำว่า used to (เคยทำ)',
    teachUnitNumber: 14,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L05',
    relatedKbLessonIds: ['F-M07-L05'],
    bibleId: 'tenses',
  },
  {
    order: 10,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: เล่าเรื่องตามเวลา (อดีต ปัจจุบัน อนาคต)',
    titleTh: 'เล่าแผนการและเรื่องในอนาคต (will / be going to)',
    englishRef: 'Future Forms',
    shortDescTh: 'แยกตอนตัดสินใจเดี๋ยวนั้น (will) กับแผนที่ตั้งใจไว้แล้ว (be going to)',
    teachUnitNumber: 308,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L06',
    relatedKbLessonIds: ['F-M07-L06'],
    bibleId: 'tenses',
  },
  {
    order: 11,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: เล่าเรื่องตามเวลา (อดีต ปัจจุบัน อนาคต)',
    titleTh: 'เรื่องที่ทำมาตั้งแต่อดีตจนถึงตอนนี้ (since / for / yet)',
    englishRef: 'Present Perfect',
    shortDescTh: 'ใช้ have / has + กริยาช่องที่ 3 เล่าประสบการณ์และเรื่องที่ยังทำต่อเนื่องมาถึงวันนี้',
    teachUnitNumber: 309,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L07',
    relatedKbLessonIds: ['F-M07-L07', 'F-M07-L14'],
    bibleId: 'tenses',
  },

  // ═══ ช่วงที่ 3: กริยาช่วย เปรียบเทียบ และประโยคถูกกระทำ (บทที่ 12–16) ═══
  {
    order: 12,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย เปรียบเทียบ และประโยคถูกกระทำ',
    titleTh: 'กริยาช่วยบอกความสามารถและคำแนะนำ (can / must / should)',
    englishRef: 'Modal Verbs',
    shortDescTh: 'ใช้ can, must, should, have to แล้วตามด้วยกริยาช่องที่ 1 รูปเดิมเสมอ',
    teachUnitNumber: 310,
    kbModuleId: 'F-M06',
    kbLessonId: 'F-M06-L11',
    relatedKbLessonIds: ['F-M06-L11', 'F-M06-L10'],
    bibleId: 'modals-sva',
  },
  {
    order: 13,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย เปรียบเทียบ และประโยคถูกกระทำ',
    titleTh: 'การเปรียบเทียบ 3 ระดับ (เท่ากัน / กว่า / ที่สุด)',
    englishRef: 'Comparisons',
    shortDescTh: 'เปรียบเทียบสิ่งของและคน เช่น ใหญ่เท่ากัน ใหญ่กว่า (-er / more) และใหญ่ที่สุด (-est / most)',
    teachUnitNumber: 102,
    kbModuleId: 'F-M09',
    kbLessonId: 'F-M09-L08',
    relatedKbLessonIds: ['F-M09-L08', 'F-M09-L09', 'F-M09-L10'],
    bibleId: 'comparisons',
  },
  {
    order: 14,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย เปรียบเทียบ และประโยคถูกกระทำ',
    titleTh: 'ผันกริยาให้ตรงกับประธาน และคำบอกความถี่',
    englishRef: 'Subject-Verb Agreement & Adverbs',
    shortDescTh: 'ดูให้ออกว่าประธานมี 1 คนหรือหลายคน และวางคำอย่าง always / usually ให้ถูกที่',
    teachUnitNumber: 22,
    kbModuleId: 'F-M05',
    kbLessonId: 'F-M05-L10',
    relatedKbLessonIds: ['F-M05-L10', 'F-M09-L02'],
    bibleId: 'modals-sva',
  },
  {
    order: 15,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย เปรียบเทียบ และประโยคถูกกระทำ',
    titleTh: 'กริยาที่ตามหลังคำอื่น (เติม -ing หรือ to + กริยาเดิม)',
    englishRef: 'Gerund & Infinitive',
    shortDescTh: 'แยกคำที่ต้องตามด้วยกริยาเติม -ing (เช่น enjoy) กับคำที่ตามด้วย to + กริยาเดิม (เช่น want)',
    teachUnitNumber: 5,
    kbModuleId: 'F-M10',
    kbLessonId: 'F-M10-L01',
    relatedKbLessonIds: ['F-M10-L01', 'F-M10-L02', 'F-M10-L03'],
    bibleId: 'gerund-infinitive',
  },
  {
    order: 16,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย เปรียบเทียบ และประโยคถูกกระทำ',
    titleTh: 'ประธานเป็นผู้ถูกกระทำ (is / am / are / was / were + ช่อง 3)',
    englishRef: 'Passive Voice',
    shortDescTh: 'แยกให้ออกว่าประธานทำเองหรือถูกทำ เช่น "บ้านถูกสร้าง" หรือ "เค้กถูกกิน"',
    teachUnitNumber: 311,
    kbModuleId: 'F-M12',
    kbLessonId: 'F-M12-L02',
    relatedKbLessonIds: ['F-M12-L01', 'F-M12-L02'],
    bibleId: 'passive-voice',
  },

  // ═══ ช่วงที่ 4: ประโยคยาว เงื่อนไข และตะลุยข้อสอบ (บทที่ 17–20) ═══
  {
    order: 17,
    phaseNumber: 4,
    phaseTitle: 'ช่วงที่ 4: ประโยคยาว เงื่อนไข และตะลุยข้อสอบ',
    titleTh: 'ประโยคเงื่อนไข "ถ้า...แล้ว..." (แบบที่ 0, 1, 2)',
    englishRef: 'If-Clause',
    shortDescTh: 'จับคู่ฝั่ง "ถ้า (If)" กับฝั่ง "ผลที่ตามมา" ทั้งเรื่องจริง เรื่องเป็นไปได้ และเรื่องสมมติ',
    teachUnitNumber: 312,
    kbModuleId: 'F-M12',
    kbLessonId: 'F-M12-L06',
    relatedKbLessonIds: ['F-M12-L05', 'F-M12-L06', 'F-M12-L07'],
    bibleId: 'conditionals-advanced',
  },
  {
    order: 18,
    phaseNumber: 4,
    phaseTitle: 'ช่วงที่ 4: ประโยคยาว เงื่อนไข และตะลุยข้อสอบ',
    titleTh: 'คำเชื่อมประโยค (because / although) และคำขยาย (who / which)',
    englishRef: 'Connectors & Relative Clauses',
    shortDescTh: 'เชื่อมประโยคบอกเหตุผล ขัดแย้ง และบอกขยายเพิ่มว่า "คนไหน / อันไหน"',
    teachUnitNumber: 7,
    kbModuleId: 'F-M11',
    kbLessonId: 'F-M11-L09',
    relatedKbLessonIds: ['F-M11-L07', 'F-M11-L08', 'F-M11-L09'],
    bibleId: 'relative-pronouns',
  },
  {
    order: 19,
    phaseNumber: 4,
    phaseTitle: 'ช่วงที่ 4: ประโยคยาว เงื่อนไข และตะลุยข้อสอบ',
    titleTh: 'เล่าคำพูดคนอื่นต่อ และคำถามย้ำท้ายประโยค',
    englishRef: 'Reported Speech & Question Tags',
    shortDescTh: 'เอาคำพูดคนอื่นมาเล่าต่อให้ถูกเวลา และตั้งคำถามย้ำท้ายประโยค ("...ใช่ไหม?")',
    teachUnitNumber: 24,
    kbModuleId: 'F-M12',
    kbLessonId: 'F-M12-L04',
    relatedKbLessonIds: ['F-M12-L03', 'F-M12-L04', 'F-M08-L06'],
    bibleId: 'reported-speech',
  },
  {
    order: 20,
    phaseNumber: 4,
    phaseTitle: 'ช่วงที่ 4: ประโยคยาว เงื่อนไข และตะลุยข้อสอบ',
    titleTh: 'สรุปรวมทุกเรื่อง & ตะลุยข้อสอบจริง',
    englishRef: 'Final Review & Exam Practice',
    shortDescTh: 'ฝึกสังเกตคำใบ้ ตัดช้อยส์หลอก และทำข้อสอบรวมทุกเรื่องที่เรียนมาครบ 20 บท',
    teachUnitNumber: 109,
    kbModuleId: 'F-M13',
    kbLessonId: 'F-M13-L01',
    relatedKbLessonIds: ['F-M13-L01', 'F-M13-L02', 'F-M13-L03', 'F-M13-L05'],
    bibleId: 'connectors',
  },
];

export function findUnifiedStepByOrder(order: number): UnifiedCourseStep | undefined {
  return UNIFIED_COURSE_PATH.find((s) => s.order === order);
}

export function findUnifiedStepByUnitNumber(unitNumber: number): UnifiedCourseStep | undefined {
  return UNIFIED_COURSE_PATH.find((s) => s.teachUnitNumber === unitNumber);
}

export function findUnifiedStepByKbLessonId(lessonId: string): UnifiedCourseStep | undefined {
  return UNIFIED_COURSE_PATH.find(
    (s) => s.kbLessonId === lessonId || s.relatedKbLessonIds.includes(lessonId),
  );
}
