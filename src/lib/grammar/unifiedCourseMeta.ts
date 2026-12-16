export interface UnifiedCourseStep {
  /** Shared lesson number 1..20 identical for Teacher Mode (/admin/teach) & Student Exercise Mode (/grammar) */
  order: number;
  phaseNumber: 1 | 2 | 3 | 4;
  phaseTitle: string;
  titleTh: string;
  shortDescTh: string;
  teachUnitNumber: number;
  kbModuleId: string;
  /** Primary KB lesson ID used to persist scored 10-question exercise mastery */
  kbLessonId: string;
  /** Extra KB lesson IDs whose questions belong to this exact step (for rich Big-Screen Q&A & drills) */
  relatedKbLessonIds: string[];
  bibleId: string;
}

export const UNIFIED_COURSE_PATH: UnifiedCourseStep[] = [
  // ═══ ช่วงที่ 1: ปูรากฐานประโยค & ชนิดของคำ (บทที่ 1–5) ═══
  {
    order: 1,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูรากฐานประโยค & ชนิดของคำ',
    titleTh: 'โครงสร้างประโยคพื้นฐาน (S + V + O)',
    shortDescTh: 'แยกประธาน กริยา กรรม และตำแหน่งส่วนขยายในประโยคอย่างง่าย',
    teachUnitNumber: 317,
    kbModuleId: 'F-M03',
    kbLessonId: 'F-M03-L02',
    relatedKbLessonIds: ['F-M03-L01', 'F-M03-L02', 'F-M03-L03'],
    bibleId: 'sentence-syntax',
  },
  {
    order: 2,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูรากฐานประโยค & ชนิดของคำ',
    titleTh: 'Verb to be, ปฏิเสธ และคำถาม WH-Questions',
    shortDescTh: 'ใช้ is/am/are, do/does และการตั้งประโยคคำถาม-ปฏิเสธพื้นฐาน',
    teachUnitNumber: 1,
    kbModuleId: 'F-M08',
    kbLessonId: 'F-M08-L01',
    relatedKbLessonIds: ['F-M08-L01', 'F-M08-L02', 'F-M08-L05'],
    bibleId: 'modals-sva',
  },
  {
    order: 3,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูรากฐานประโยค & ชนิดของคำ',
    titleTh: 'ชนิดของคำ 8 ชนิด (Parts of Speech)',
    shortDescTh: 'แยก Noun, Verb, Adj, Adv และรู้ว่าคำชนิดไหนวางตำแหน่งไหน',
    teachUnitNumber: 2,
    kbModuleId: 'F-M01',
    kbLessonId: 'F-M01-L01',
    relatedKbLessonIds: ['F-M01-L01', 'F-M01-L03', 'F-M01-L04', 'F-M01-L05'],
    bibleId: 'parts-of-speech',
  },
  {
    order: 4,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูรากฐานประโยค & ชนิดของคำ',
    titleTh: 'คำนาม, a / an / the, พหูพจน์ และ There is / are',
    shortDescTh: 'แยกนามนับได้/นับไม่ได้ การใช้ Articles และรูปพหูพจน์',
    teachUnitNumber: 11,
    kbModuleId: 'F-M05',
    kbLessonId: 'F-M05-L01',
    relatedKbLessonIds: ['F-M05-L01', 'F-M05-L02', 'F-M05-L04', 'F-M05-L05'],
    bibleId: 'nouns-countable',
  },
  {
    order: 5,
    phaseNumber: 1,
    phaseTitle: 'ช่วงที่ 1: ปูรากฐานประโยค & ชนิดของคำ',
    titleTh: 'คำสรรพนามครบ 5 ช่อง (Pronouns)',
    shortDescTh: 'ใช้ I / me / my / mine / myself แทนคำนามได้ถูกตำแหน่ง',
    teachUnitNumber: 12,
    kbModuleId: 'F-M01',
    kbLessonId: 'F-M01-L02',
    relatedKbLessonIds: ['F-M01-L02'],
    bibleId: 'pronouns',
  },

  // ═══ ช่วงที่ 2: Tenses หลักที่ใช้จริง (บทที่ 6–11) ═══
  {
    order: 6,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: Tenses หลักที่ใช้จริง',
    titleTh: 'Present Simple (กิจวัตร & การเติม -s/-es)',
    shortDescTh: 'เล่ากิจวัตรประจำวัน ความจริงทั่วไป และกฎผันกริยาเอกพจน์',
    teachUnitNumber: 304,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L02',
    relatedKbLessonIds: ['F-M07-L02', 'F-M06-L05'],
    bibleId: 'tenses',
  },
  {
    order: 7,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: Tenses หลักที่ใช้จริง',
    titleTh: 'Present Continuous (กำลังทำอยู่ตอนนี้)',
    shortDescTh: 'ใช้ is/am/are + V-ing และแยกจาก Present Simple',
    teachUnitNumber: 305,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L03',
    relatedKbLessonIds: ['F-M07-L03', 'F-M06-L04'],
    bibleId: 'tenses',
  },
  {
    order: 8,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: Tenses หลักที่ใช้จริง',
    titleTh: 'Past Simple + กริยา 3 ช่อง (เล่าเรื่องอดีต)',
    shortDescTh: 'ใช้ V.2 (Regular/Irregular) และ did ในประโยคปฏิเสธ/คำถามอดีต',
    teachUnitNumber: 306,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L04',
    relatedKbLessonIds: ['F-M07-L04', 'F-M06-L02', 'F-M06-L06'],
    bibleId: 'irregular-verbs',
  },
  {
    order: 9,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: Tenses หลักที่ใช้จริง',
    titleTh: 'Past Continuous (when / while) & used to',
    shortDescTh: 'เล่าเหตุการณ์อดีตที่กำลังเกิดแล้วมีเหตุการณ์แทรกเข้ามา',
    teachUnitNumber: 14,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L05',
    relatedKbLessonIds: ['F-M07-L05'],
    bibleId: 'tenses',
  },
  {
    order: 10,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: Tenses หลักที่ใช้จริง',
    titleTh: 'Future Forms (will vs be going to)',
    shortDescTh: 'พูดถึงแผนการและการคาดการณ์ในอนาคตอย่างเป็นธรรมชาติ',
    teachUnitNumber: 308,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L06',
    relatedKbLessonIds: ['F-M07-L06'],
    bibleId: 'tenses',
  },
  {
    order: 11,
    phaseNumber: 2,
    phaseTitle: 'ช่วงที่ 2: Tenses หลักที่ใช้จริง',
    titleTh: 'Present Perfect vs Past Simple (since / for / yet)',
    shortDescTh: 'ใช้ have/has + V.3 บอกประสบการณ์และเหตุการณ์ต่อเนื่องถึงปัจจุบัน',
    teachUnitNumber: 309,
    kbModuleId: 'F-M07',
    kbLessonId: 'F-M07-L07',
    relatedKbLessonIds: ['F-M07-L07', 'F-M07-L14'],
    bibleId: 'tenses',
  },

  // ═══ ช่วงที่ 3: กริยาช่วย คำขยาย & โครงสร้างหลัก (บทที่ 12–16) ═══
  {
    order: 12,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย คำขยาย & โครงสร้างหลัก',
    titleTh: 'Modal Verbs (can / must / should / have to)',
    shortDescTh: 'ใช้กริยาช่วยบอกความสามารถ คำแนะนำ และข้อบังคับ + V.inf',
    teachUnitNumber: 310,
    kbModuleId: 'F-M06',
    kbLessonId: 'F-M06-L11',
    relatedKbLessonIds: ['F-M06-L11', 'F-M06-L10'],
    bibleId: 'modals-sva',
  },
  {
    order: 13,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย คำขยาย & โครงสร้างหลัก',
    titleTh: 'การเปรียบเทียบ 3 ระดับ (Comparisons)',
    shortDescTh: 'ใช้ as...as, ขั้นกว่า (-er / more...than) และขั้นสูงสุด (the -est / most)',
    teachUnitNumber: 102,
    kbModuleId: 'F-M09',
    kbLessonId: 'F-M09-L08',
    relatedKbLessonIds: ['F-M09-L08', 'F-M09-L09', 'F-M09-L10'],
    bibleId: 'comparisons',
  },
  {
    order: 14,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย คำขยาย & โครงสร้างหลัก',
    titleTh: 'Subject-Verb Agreement & Adverbs',
    shortDescTh: 'จับคู่ประธานกับกริยาให้ตรงพจน์ และวางตำแหน่ง Adverb ได้แม่นยำ',
    teachUnitNumber: 22,
    kbModuleId: 'F-M05',
    kbLessonId: 'F-M05-L10',
    relatedKbLessonIds: ['F-M05-L10', 'F-M09-L02'],
    bibleId: 'modals-sva',
  },
  {
    order: 15,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย คำขยาย & โครงสร้างหลัก',
    titleTh: 'Gerund (V-ing) & Infinitive (to + V1)',
    shortDescTh: 'เลือกใช้กริยาตามหลังคำนำ (enjoy + V-ing vs want + to V1)',
    teachUnitNumber: 5,
    kbModuleId: 'F-M10',
    kbLessonId: 'F-M10-L01',
    relatedKbLessonIds: ['F-M10-L01', 'F-M10-L02', 'F-M10-L03'],
    bibleId: 'gerund-infinitive',
  },
  {
    order: 16,
    phaseNumber: 3,
    phaseTitle: 'ช่วงที่ 3: กริยาช่วย คำขยาย & โครงสร้างหลัก',
    titleTh: 'Passive Voice (be + V.3 ประธานถูกกระทำ)',
    shortDescTh: 'แยกประธานทำเอง vs ถูกกระทำ และผัน be + V.3 ให้ตรง Tense',
    teachUnitNumber: 311,
    kbModuleId: 'F-M12',
    kbLessonId: 'F-M12-L02',
    relatedKbLessonIds: ['F-M12-L01', 'F-M12-L02'],
    bibleId: 'passive-voice',
  },

  // ═══ ช่วงที่ 4: ประโยคซับซ้อน & ตะลุยข้อสอบ O-NET (บทที่ 17–20) ═══
  {
    order: 17,
    phaseNumber: 4,
    phaseTitle: 'ช่วงที่ 4: ประโยคซับซ้อน & ตะลุยข้อสอบ O-NET',
    titleTh: 'If-Clause (Conditionals Type 0, 1, 2)',
    shortDescTh: 'จับคู่ Tense ซ้าย-ขวาของประโยคเงื่อนไขอย่างเป็นระบบ',
    teachUnitNumber: 312,
    kbModuleId: 'F-M12',
    kbLessonId: 'F-M12-L06',
    relatedKbLessonIds: ['F-M12-L05', 'F-M12-L06', 'F-M12-L07'],
    bibleId: 'conditionals-advanced',
  },
  {
    order: 18,
    phaseNumber: 4,
    phaseTitle: 'ช่วงที่ 4: ประโยคซับซ้อน & ตะลุยข้อสอบ O-NET',
    titleTh: 'คำเชื่อม (Connectors) & Relative Clauses',
    shortDescTh: 'ใช้ because/although และ who/which/that เชื่อมประโยคยาว',
    teachUnitNumber: 7,
    kbModuleId: 'F-M11',
    kbLessonId: 'F-M11-L09',
    relatedKbLessonIds: ['F-M11-L07', 'F-M11-L08', 'F-M11-L09'],
    bibleId: 'relative-pronouns',
  },
  {
    order: 19,
    phaseNumber: 4,
    phaseTitle: 'ช่วงที่ 4: ประโยคซับซ้อน & ตะลุยข้อสอบ O-NET',
    titleTh: 'Reported Speech (เล่าคำพูด) & Question Tags',
    shortDescTh: 'แปลงคำพูดทางอ้อม (ผัน Tense ถอยหลัง) และคำถามย้ำท้ายประโยค',
    teachUnitNumber: 24,
    kbModuleId: 'F-M12',
    kbLessonId: 'F-M12-L04',
    relatedKbLessonIds: ['F-M12-L03', 'F-M12-L04', 'F-M08-L06'],
    bibleId: 'reported-speech',
  },
  {
    order: 20,
    phaseNumber: 4,
    phaseTitle: 'ช่วงที่ 4: ประโยคซับซ้อน & ตะลุยข้อสอบ O-NET',
    titleTh: 'สรุปรวม & ตะลุยข้อสอบแนว O-NET',
    shortDescTh: 'รวมจุดออกสอบบ่อย ฝึกตัดช้อยส์ และประยุกต์ทุกเรื่องที่เรียนมา',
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
