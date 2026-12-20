export type ClassroomGrade = 'M1' | 'M2' | 'M3';

export type BblRole = 'subject' | 'verb' | 'object' | 'modifier' | 'connector';

export interface Curriculum40SubLesson {
  /** Stable code G01.1 – G10.4 */
  code: string;
  chapterNumber: number;
  orderInChapter: number;
  titleTh: string;
  zeroJargonHintTh: string;
  /** Primary BBL color focus for classroom board */
  bblFocus: BblRole;
  /** Legacy KB lesson IDs preserved for historical mastery & scores */
  legacyKbLessonIds: string[];
  /** Step 1: BBL teaching slide route */
  bblTeachHref: string;
  /** Step 2: In-app practice route (supports Live Poll QR in classroom) */
  practiceHref: string;
  /** Step 3: Optional O-NET enrichment flag & prompt */
  hasOnetExtra: boolean;
  onetExtraHref: string;
  /** Step 4: My Artifact prompt (student sentence/creation task) */
  artifactPromptTh: string;
  /** Step 5: Close-of-period launcher targets */
  exitActivities: {
    exitTicketHref: string;
    bombPassHref: string;
    bossRaidHref: string;
  };
}

export interface Curriculum40Chapter {
  chapterNumber: number;
  titleTh: string;
  goalTh: string;
  lessons: Curriculum40SubLesson[];
}

export interface AdvancedCurriculumUnit {
  code: 'ADV-01' | 'ADV-02' | 'ADV-03';
  titleTh: string;
  legacyModuleIds: string[];
  summaryTh: string;
}

const makeLesson = (
  code: string,
  chapterNumber: number,
  orderInChapter: number,
  titleTh: string,
  zeroJargonHintTh: string,
  bblFocus: BblRole,
  legacyKbLessonIds: string[],
  artifactPromptTh: string,
  hasOnetExtra = true
): Curriculum40SubLesson => {
  const primary = legacyKbLessonIds[0];
  return {
    code,
    chapterNumber,
    orderInChapter,
    titleTh,
    zeroJargonHintTh,
    bblFocus,
    legacyKbLessonIds,
    bblTeachHref: `/admin/teach?lesson=${encodeURIComponent(code)}`,
    practiceHref: `/grammar/lesson/${encodeURIComponent(primary)}`,
    hasOnetExtra,
    onetExtraHref: `/challenge/onet`,
    artifactPromptTh,
    exitActivities: {
      exitTicketHref: `/admin/teach?lesson=${encodeURIComponent(code)}&poll=1`,
      bombPassHref: `/admin/battle/bomb-pass?source=grammar&lesson=${encodeURIComponent(code)}`,
      bossRaidHref: `/admin/battle/boss-raid?source=grammar&lesson=${encodeURIComponent(code)}`,
    },
  };
};

/**
 * Canonical 10 Main Chapters / 40 Sub-Lessons (G01.1 – G10.4)
 * Same ordered sequence across ม.1 / ม.2 / ม.3; teachers toggle open/close & O-NET extra per room.
 */
export const GRAMMAR_CURRICULUM_40: Curriculum40Chapter[] = [
  {
    chapterNumber: 1,
    titleTh: 'บทที่ 1: ชนิดของคำและโครงสร้างประโยค',
    goalTh: 'แยกหน้าที่คำหลัก และเรียง ประธาน–กริยา–กรรม ได้ถูกต้องแบบไม่ต้องท่องตัวย่อ',
    lessons: [
      makeLesson('G01.1', 1, 1, 'ชนิดของคำหลัก 4 ชนิด', 'คำนาม คำกริยา คำคุณศัพท์ (ขยายคำนาม) และคำกริยาวิเศษณ์ (ขยายกริยา)', 'subject', ['F-M01-L01', 'F-M01-L03', 'F-M01-L06', 'F-M01-L07'], 'ยกตัวอย่างคำใกล้ตัวหมวดละ 2 คำ พร้อมแปลความหมายภาษาไทย', false),
      makeLesson('G01.2', 1, 2, 'วางตำแหน่ง ประธาน–กริยา–กรรม', 'ใช้สี BBL แยก ผู้กระทำ (น้ำเงิน) + การกระทำ (แดง) + ผู้ถูกกระทำ (เขียว)', 'verb', ['F-M02-L01', 'F-M02-L02', 'F-M02-L03', 'F-M03-L02'], 'แต่งประโยค 3 ประโยค แล้วระบุว่าส่วนใดคือ ประธาน กริยา กรรม'),
      makeLesson('G01.3', 1, 3, 'แต่งประโยคสั้นพร้อมส่วนขยาย', 'เติมคำขยายสถานที่ เวลา หรือลักษณะต่อท้ายประโยคหลัก', 'modifier', ['F-M03-L01', 'F-M03-L03', 'F-M03-L04', 'F-M04-L01'], 'แต่งประโยคแนะนำกิจวัตรตนเอง 2 ประโยคพร้อมคำขยาย'),
    ],
  },
  {
    chapterNumber: 2,
    titleTh: 'บทที่ 2: คำนาม สรรพนาม และคำนำหน้านาม',
    goalTh: 'เลือกใช้รูปเอกพจน์–พหูพจน์ คำนำหน้านาม และคำบอกปริมาณได้แม่นยำ',
    lessons: [
      makeLesson('G02.1', 2, 1, 'นามนับได้–นับไม่ได้/พหูพจน์', 'แยกสิ่งของที่นับเป็นชิ้นได้กับสิ่งที่นับไม่ได้ และเปลี่ยนรูปพหูพจน์', 'subject', ['F-M05-L01', 'F-M05-L02'], 'จดรายการของในกระเป๋านักเรียนและในครัวอย่างละ 3 คำ'),
      makeLesson('G02.2', 2, 2, 'คำนำหน้านาม (a/an/the)', 'เลือกใช้ตามเสียงขึ้นต้น และใช้ the เมื่อชี้เฉพาะสิ่งที่รู้กันแล้ว', 'modifier', ['F-M05-L03', 'F-M05-L04'], 'เขียนประโยคเปรียบเทียบการใช้ a/an กับ the อย่างละ 1 คู่'),
      makeLesson('G02.3', 2, 3, 'คำบอกปริมาณ (some/any/much/many)', 'จับคู่คำบอกปริมาณให้ตรงกับนามนับได้หรือนับไม่ได้', 'modifier', ['F-M05-L07', 'F-M05-L08'], 'แต่งประโยคชวนเพื่อนซื้ออาหาร 2 ประโยคโดยใช้ some และ many/much'),
      makeLesson('G02.4', 2, 4, 'คำสรรพนามและแสดงความเป็นเจ้าของ', 'ใช้คำแทนชื่อผู้กระทำ ผู้ถูกกระทำ และคำบอกว่าของใคร', 'subject', ['F-M01-L02', 'F-M05-L06'], 'แนะนำเพื่อนสนิท 3 ประโยคโดยใช้ he/she/him/her/his/her'),
    ],
  },
  {
    chapterNumber: 3,
    titleTh: 'บทที่ 3: คำกริยา กริยาช่วย และคู่ประธาน',
    goalTh: 'เลือกใช้กริยาแท้ กริยาช่วย และผันให้คู่กับประธานได้ถูกต้อง',
    lessons: [
      makeLesson('G03.1', 3, 1, 'กริยาแท้และ is/am/are, do/does', 'แยกประโยคที่มีการกระทำกับประโยคบอกลักษณะ/ตำแหน่ง', 'verb', ['F-M01-L04', 'F-M06-L01', 'F-M06-L10'], 'แต่งประโยคบอกสถานะตนเองด้วย is/am/are และกริยาแท้ อย่างละ 2 ประโยค'),
      makeLesson('G03.2', 3, 2, 'ประธานกับกริยาต้องคู่กัน', 'ประธานคนเดียวกริยาเติม s/es ในปัจจุบัน ประธานหลายคนไม่เติม', 'verb', ['F-M05-L10', 'F-M06-L05'], 'เขียนประโยคเปรียบเทียบ He/She กับ They อย่างละ 2 ประโยค'),
      makeLesson('G03.3', 3, 3, 'กริยาช่วย (can/could/may)', 'ตามด้วยกริยาช่อง 1 (รูปปกติ) เสมอ ไม่เติม -s หรือ -ed', 'verb', ['F-M01-L05', 'F-M06-L11'], 'เขียนความสามารถของตนเอง 2 ข้อ และประโยคขออนุญาต 1 ข้อ'),
      makeLesson('G03.4', 3, 4, 'กริยาช่วย (must/have to/should)', 'แยกความหมาย ควรทำ (คำแนะนำ) กับ ต้องทำ (กฎบังคับ)', 'verb', ['F-M06-L11'], 'เขียนกฎห้องเรียนที่น่าอยู่ 3 ข้อโดยใช้ should และ must'),
    ],
  },
  {
    chapterNumber: 4,
    titleTh: 'บทที่ 4: บอกเล่า ปฏิเสธ คำถาม คำสั่ง',
    goalTh: 'แปลงประโยคเพื่อสื่อสาร ถามตอบ และออกคำสั่งในชีวิตจริงได้คล่องแคล่ว',
    lessons: [
      makeLesson('G04.1', 4, 1, 'เปลี่ยนเป็นประโยคปฏิเสธ', 'เติม not หลังกริยาช่วย หรือดึง do/does/did เข้ามาช่วยก่อน not', 'verb', ['F-M08-L05'], 'แปลงประโยคบอกเล่า 3 ประโยคให้เป็นประโยคปฏิเสธ'),
      makeLesson('G04.2', 4, 2, 'คำถามตอบ ใช่/ไม่ใช่', 'ย้ายกริยาช่วยมาหน้าประธาน พร้อมวิธีตอบสั้นอย่างสุภาพ', 'verb', ['F-M08-L01', 'F-M08-L06', 'F-M08-L08'], 'แต่งคำถามสัมภาษณ์เพื่อน 3 ข้อ พร้อมคำตอบ Yes/No'),
      makeLesson('G04.3', 4, 3, 'คำถามถามข้อมูล (ใคร/อะไร/ที่ไหน...)', 'ขึ้นต้นด้วย Who/What/Where/When/Why/How เพื่อหาข้อมูลเฉพาะ', 'connector', ['F-M08-L02', 'F-M08-L03', 'F-M08-L04'], 'สร้างบทสนทนาสั้น 4 บรรทัดถามข้อมูลการเดินทาง'),
      makeLesson('G04.4', 4, 4, 'ประโยคคำสั่งและการตอบรับ (So do I / Neither do I)', 'ประโยคสั่งขึ้นต้นด้วยกริยาปกติ และการบอกว่าฉันก็เหมือนกัน', 'connector', ['F-M08-L07', 'F-M08-L09', 'F-M08-L10'], 'เขียนคำแนะนำการรักษาสุขภาพ 2 ข้อ และตอบรับความเห็นเพื่อน 1 ข้อ'),
    ],
  },
  {
    chapterNumber: 5,
    titleTh: 'บทที่ 5: เวลาในประโยค (Tenses)',
    goalTh: 'เล่าเหตุการณ์ตามเวลาจริงทั้งอดีต ปัจจุบัน และอนาคตได้ไม่สับสน',
    lessons: [
      makeLesson('G05.1', 5, 1, 'ปัจจุบันทำประจำ', 'กิจวัตร ความจริงทั่วไป และคำบอกความถี่ (always/usually/every day)', 'verb', ['F-M07-L01', 'F-M07-L02'], 'เล่ากิจวัตรวันเรียน 3 ประโยค'),
      makeLesson('G05.2', 5, 2, 'กำลังทำตอนนี้', 'is/am/are + กริยาเติม -ing สำหรับสิ่งที่กำลังเกิดขึ้นขณะพูด', 'verb', ['F-M07-L03'], 'บรรยายสิ่งที่คนรอบตัวกำลังทำตอนนี้ 2 ประโยค'),
      makeLesson('G05.3', 5, 3, 'อดีตที่จบไปแล้ว', 'กริยาช่อง 2 สำหรับเหตุการณ์ที่จบแล้วในเวลาที่ชัดเจน (yesterday/last week)', 'verb', ['F-M06-L02', 'F-M07-L04'], 'เล่าสิ่งที่ทำเมื่อวันหยุดที่ผ่านมา 3 ประโยค'),
      makeLesson('G05.4', 5, 4, 'กำลังทำในอดีต', 'was/were + กริยาเติม -ing ใช้เล่าเหตุการณ์ที่ดำเนินอยู่ตอนมีเรื่องมาแทรก', 'verb', ['F-M07-L05'], 'แต่งประโยคเหตุการณ์แทรกด้วย when 2 ประโยค'),
      makeLesson('G05.5', 5, 5, 'อนาคต (will / going to)', 'แยกการตัดสินใจเฉพาะหน้า (will) กับแผนที่ตั้งใจไว้แล้ว (be going to)', 'verb', ['F-M07-L06'], 'เขียนแผนหลังเลิกเรียน 1 ข้อ และเป้าหมายปีหน้า 1 ข้อ'),
      makeLesson('G05.6', 5, 6, 'อดีตต่อเนื่องถึงปัจจุบัน (have/has + ช่อง 3)', 'ใช้เล่าประสบการณ์หรือเรื่องที่เริ่มในอดีตและยังเชื่อมกับปัจจุบัน (since/for)', 'verb', ['F-M06-L03', 'F-M07-L07', 'F-M07-L08'], 'เขียนประสบการณ์ที่ภูมิใจ 2 ประโยคโดยใช้ since หรือ for'),
    ],
  },
  {
    chapterNumber: 6,
    titleTh: 'บทที่ 6: คำขยาย บุพบท และการเปรียบเทียบ',
    goalTh: 'ขยายรายละเอียดให้ประโยคชัดเจนและเปรียบเทียบสิ่งต่าง ๆ ได้ถูกต้อง',
    lessons: [
      makeLesson('G06.1', 6, 1, 'คำคุณศัพท์ (ขยายคำนาม)', 'วางหน้าคำนามหรือหลังกริยาเชื่อม เพื่อบอกสี ขนาด และความรู้สึก', 'modifier', ['F-M09-L01', 'F-M05-L12'], 'บรรยายของรัก 1 ชิ้นด้วยคำคุณศัพท์อย่างน้อย 3 คำ'),
      makeLesson('G06.2', 6, 2, 'คำกริยาวิเศษณ์ (ขยายกริยา)', 'บอกวิธีการทำ ความถี่ และระดับ (quickly, carefully, very)', 'modifier', ['F-M09-L02', 'F-M09-L03', 'F-M09-L04'], 'แต่งประโยคบอกวิธีการเรียนหรือทำงานอดิเรก 2 ประโยค'),
      makeLesson('G06.3', 6, 3, 'คำบุพบทบอกเวลา/สถานที่ (in/on/at)', 'in = เดือน/ปี/พื้นที่กว้าง, on = วัน/พื้นผิว, at = เวลาเจาะจง/จุดนัด', 'connector', ['F-M01-L09', 'F-M09-L06', 'F-M09-L07'], 'เขียนนัดหมายพบเพื่อน 1 ข้อความที่ใช้ครบทั้ง in, on, at'),
      makeLesson('G06.4', 6, 4, 'การเปรียบเทียบขั้นกว่าและขั้นสุด', 'ขั้นกว่า (-er / more ... than) และขั้นสุด (the -est / the most ...)', 'modifier', ['F-M09-L08', 'F-M09-L09', 'F-M09-L10'], 'เปรียบเทียบสถานที่ในโรงเรียน 3 ประโยค (เท่ากัน / กว่า / ที่สุด)'),
    ],
  },
  {
    chapterNumber: 7,
    titleTh: 'บทที่ 7: คำเชื่อม จุดประสงค์ และเงื่อนไข',
    goalTh: 'เชื่อมประโยคให้มีเหตุผล ลำดับความคิด และบอกเงื่อนไขได้อย่างเป็นธรรมชาติ',
    lessons: [
      makeLesson('G07.1', 7, 1, 'คำเชื่อมพื้นฐาน (and/but/or/because)', 'เพิ่มข้อมูล (and) ขัดแย้ง (but) เลือก (or) และบอกเหตุผล (because)', 'connector', ['F-M11-L07'], 'รวมประโยคสั้น 2 คู่ให้ยาวขึ้นด้วยคำเชื่อมพื้นฐาน'),
      makeLesson('G07.2', 7, 2, 'คำเชื่อมผลลัพธ์/ขัดแย้ง (so/although)', 'so บอกผลที่ตามมา; although นำหน้าความขัดแย้ง', 'connector', ['F-M11-L08'], 'แต่งประโยคบอกเหตุผลและข้อยกเว้นในชีวิตเรียน 2 ประโยค'),
      makeLesson('G07.3', 7, 3, 'การบอกจุดประสงค์ (in order to/so that)', 'บอกว่าทำสิ่งนี้ "เพื่อที่จะ..." แยกการตามด้วยกริยาหรือประโยค', 'connector', ['F-M10-L08'], 'เขียนเป้าหมายการเรียนอังกฤษ 2 ประโยคโดยใช้ in order to / so that'),
      makeLesson('G07.4', 7, 4, 'ประโยคเงื่อนไข (If-Clause แบบ 0, 1, 2)', 'ความจริงเสมอ (แบบ 0) สิ่งที่เกิดได้จริง (แบบ 1) และสมมติ (แบบ 2)', 'connector', ['F-M12-L05', 'F-M12-L06', 'F-M12-L07'], 'แต่งประโยคเงื่อนไข "ถ้าฉัน..." แบบละ 1 ประโยค'),
    ],
  },
  {
    chapterNumber: 8,
    titleTh: 'บทที่ 8: อนุประโยคและประโยคขยายความ',
    goalTh: 'แยกแกนประโยคหลักออกจากส่วนขยาย เพื่ออ่านประโยคยาวได้เข้าใจเร็วขึ้น',
    lessons: [
      makeLesson('G08.1', 8, 1, 'แยกประโยคหลักและประโยคย่อย', 'หาแกนใจความหลักก่อนแล้วค่อยอ่านส่วนขยายที่ตามมา', 'modifier', ['F-M11-L01', 'F-M11-L02', 'F-M11-L03', 'F-M11-L06'], 'ขีดเส้นแบ่งประโยคหลักและประโยคย่อย 2 ตัวอย่าง'),
      makeLesson('G08.2', 8, 2, 'ประโยคขยายสำหรับคน (who/whom/whose)', 'ชี้ขยายคน: who (ผู้กระทำ) whom (ผู้ถูกกระทำ) whose (เจ้าของ)', 'modifier', ['F-M11-L09', 'F-M12-L09'], 'บรรยายบุคคลต้นแบบ 2 ประโยคโดยใช้ who หรือ whose'),
      makeLesson('G08.3', 8, 3, 'ประโยคขยายสำหรับสิ่งของ/สถานที่ (which/that/where)', 'เลือกคำเชื่อมขยายสิ่งของ สัตว์ หรือสถานที่ให้ตรงหน้าที่', 'modifier', ['F-M11-L09', 'F-M12-L09'], 'บรรยายสถานที่โปรดในชุมชน 2 ประโยคโดยใช้ which/that/where'),
    ],
  },
  {
    chapterNumber: 9,
    titleTh: 'บทที่ 9: กริยาแปลงร่าง ถูกกระทำ เล่าคำพูด',
    goalTh: 'ใช้โครงสร้างประโยคระดับ ม.3 และข้อสอบประยุกต์ได้อย่างมั่นใจ',
    lessons: [
      makeLesson('G09.1', 9, 1, 'กริยาแปลงร่าง (to + กริยา / -ing)', 'จำกลุ่มกริยาที่ตามด้วย to + ช่อง 1 หรือ กริยาเติม -ing และความหมายที่เปลี่ยน', 'verb', ['F-M10-L01', 'F-M10-L03', 'F-M10-L05', 'F-M10-L06', 'F-M10-L09'], 'แต่งประโยคสิ่งชอบทำ (enjoy + -ing) และสิ่งที่วางแผน (want to + V1)'),
      makeLesson('G09.2', 9, 2, 'กริยาขยาย (-ing vs -ed)', '-ing = น่า... (ตัวกระตุ้น) และ -ed = รู้สึก... (ผู้รับความรู้สึก)', 'modifier', ['F-M10-L07'], 'แต่งประโยคคู่เรื่องหนังหรือบทเรียน เช่น boring / bored'),
      makeLesson('G09.3', 9, 3, 'ประโยคถูกกระทำ (Passive Voice)', 'เน้นผู้ถูกกระทำ: รูป be + กริยาช่อง 3', 'object', ['F-M12-L01', 'F-M12-L02'], 'เปลี่ยนประโยคข่าวหรือสิ่งประดิษฐ์ 2 ประโยคเป็นแบบถูกกระทำ'),
      makeLesson('G09.4', 9, 4, 'การเล่าคำพูดคนอื่น (Reported Speech)', 'สรุปสิ่งที่คนอื่นพูดโดยปรับคำสรรพนามและเวลาให้ตรงสถานการณ์', 'connector', ['F-M12-L03', 'F-M12-L04'], 'นำคำพูดเพื่อน 1 ประโยคมาเล่าต่อเป็น Reported Speech'),
    ],
  },
  {
    chapterNumber: 10,
    titleTh: 'บทที่ 10: ตะลุยโจทย์ประยุกต์และ O-NET',
    goalTh: 'รวมทักษะทั้งหมดมาใช้ตัดตัวเลือก จับคำใบ้ และฝึกข้อสอบเสมือนจริง',
    lessons: [
      makeLesson('G10.1', 10, 1, 'เทคนิคจับคำใบ้และตัดตัวเลือก', 'สังเกตคำบอกเวลา ตำแหน่งหน้า–หลังช่องว่าง และความคู่กันของประธาน–กริยา', 'connector', ['F-M13-L01', 'F-M13-L03', 'F-M13-L04'], 'สรุปเทคนิคตัดตัวเลือกส่วนตัว 3 ข้อ'),
      makeLesson('G10.2', 10, 2, 'ข้อสอบบทสนทนา', 'จับสถานการณ์ น้ำเสียงสุภาพ และคำถาม–คำตอบที่ตรงประเด็น', 'verb', ['F-M13-L08'], 'แต่งบทสนทนาสถานการณ์ร้านค้าหรือโรงเรียน 4 บรรทัด'),
      makeLesson('G10.3', 10, 3, 'อ่านจับใจความและป้ายประกาศ', 'หาคำสำคัญ หัวข้อหลัก และความหมายของป้ายเตือนหรือประกาศ', 'modifier', ['F-M13-L09', 'F-M13-L10', 'F-M13-L11'], 'สรุปใจความสำคัญจากป้ายภาษาอังกฤษใกล้ตัว 1 ชิ้น'),
      makeLesson('G10.4', 10, 4, 'สอบจำลอง O-NET และสรุปจุดอ่อน', 'ทำข้อสอบรวมชุด ตรวจจุดที่ยังพลาดบ่อย และวางแผนทบทวน', 'object', ['F-M13-L13', 'F-M13-L14'], 'จดบันทึกจุดอ่อน 2 เรื่องและเป้าหมายการพัฒนาของตนเอง'),
    ],
  },
];

/**
 * Advanced Content strictly separated into the lazy-loaded "การเรียนขั้นสูง" tab.
 * Never removed — loaded on demand so Foundation mobile students stay fast.
 */
export const ADVANCED_CURRICULUM_UNITS: AdvancedCurriculumUnit[] = [
  {
    code: 'ADV-01',
    titleTh: 'ADV-01: Subjunctives และประโยคสมมติทางการ',
    legacyModuleIds: ['A-M06', 'A-M08'],
    summaryTh: 'Mandative Subjunctive, Wish / If Only, Unreal Past และ Conditional Inversion',
  },
  {
    code: 'ADV-02',
    titleTh: 'ADV-02: Inversion และโครงสร้างเน้นความขั้นสูง',
    legacyModuleIds: ['A-M07', 'A-M08', 'A-M09'],
    summaryTh: 'Negative Inversion, Cleft / Pseudo-cleft, Fronting, Parallel Structure',
  },
  {
    code: 'ADV-03',
    titleTh: 'ADV-03: สัมพันธสาร การอ่าน–เขียนเชิงวิชาการ (C1/C2)',
    legacyModuleIds: ['A-M01', 'A-M02', 'A-M03', 'A-M04', 'A-M05', 'A-M10', 'A-M11', 'A-M12'],
    summaryTh: 'Advanced Syntax, Embedded Clauses, Cohesion, Academic Register และ TGAT/A-Level',
  },
];

export const ALL_G40_LESSONS: Curriculum40SubLesson[] = GRAMMAR_CURRICULUM_40.flatMap((c) => c.lessons);

export function getG40LessonByCode(code: string): Curriculum40SubLesson | undefined {
  return ALL_G40_LESSONS.find((l) => l.code === code);
}

export interface G40TargetMapping {
  /** Teaching slide unit in GrammarPresentationDeck */
  teachUnitNumber: number;
  /** Unified 1–20 lesson order used by Boss Raid / Bomb Pass question bank */
  unifiedStepOrder: number;
}

export const G40_TEACH_AND_BATTLE_MAP: Record<string, G40TargetMapping> = {
  'G01.1': { teachUnitNumber: 2, unifiedStepOrder: 3 },
  'G01.2': { teachUnitNumber: 317, unifiedStepOrder: 1 },
  'G01.3': { teachUnitNumber: 317, unifiedStepOrder: 1 },
  'G02.1': { teachUnitNumber: 11, unifiedStepOrder: 4 },
  'G02.2': { teachUnitNumber: 11, unifiedStepOrder: 4 },
  'G02.3': { teachUnitNumber: 21, unifiedStepOrder: 4 },
  'G02.4': { teachUnitNumber: 12, unifiedStepOrder: 5 },
  'G03.1': { teachUnitNumber: 1, unifiedStepOrder: 2 },
  'G03.2': { teachUnitNumber: 22, unifiedStepOrder: 14 },
  'G03.3': { teachUnitNumber: 310, unifiedStepOrder: 12 },
  'G03.4': { teachUnitNumber: 310, unifiedStepOrder: 12 },
  'G04.1': { teachUnitNumber: 1, unifiedStepOrder: 2 },
  'G04.2': { teachUnitNumber: 1, unifiedStepOrder: 2 },
  'G04.3': { teachUnitNumber: 1, unifiedStepOrder: 2 },
  'G04.4': { teachUnitNumber: 15, unifiedStepOrder: 19 },
  'G05.1': { teachUnitNumber: 304, unifiedStepOrder: 6 },
  'G05.2': { teachUnitNumber: 305, unifiedStepOrder: 7 },
  'G05.3': { teachUnitNumber: 306, unifiedStepOrder: 8 },
  'G05.4': { teachUnitNumber: 14, unifiedStepOrder: 9 },
  'G05.5': { teachUnitNumber: 308, unifiedStepOrder: 10 },
  'G05.6': { teachUnitNumber: 309, unifiedStepOrder: 11 },
  'G06.1': { teachUnitNumber: 21, unifiedStepOrder: 13 },
  'G06.2': { teachUnitNumber: 22, unifiedStepOrder: 14 },
  'G06.3': { teachUnitNumber: 13, unifiedStepOrder: 14 },
  'G06.4': { teachUnitNumber: 102, unifiedStepOrder: 13 },
  'G07.1': { teachUnitNumber: 101, unifiedStepOrder: 18 },
  'G07.2': { teachUnitNumber: 101, unifiedStepOrder: 18 },
  'G07.3': { teachUnitNumber: 101, unifiedStepOrder: 18 },
  'G07.4': { teachUnitNumber: 312, unifiedStepOrder: 17 },
  'G08.1': { teachUnitNumber: 318, unifiedStepOrder: 18 },
  'G08.2': { teachUnitNumber: 7, unifiedStepOrder: 18 },
  'G08.3': { teachUnitNumber: 7, unifiedStepOrder: 18 },
  'G09.1': { teachUnitNumber: 5, unifiedStepOrder: 15 },
  'G09.2': { teachUnitNumber: 5, unifiedStepOrder: 15 },
  'G09.3': { teachUnitNumber: 311, unifiedStepOrder: 16 },
  'G09.4': { teachUnitNumber: 24, unifiedStepOrder: 19 },
  'G10.1': { teachUnitNumber: 10, unifiedStepOrder: 20 },
  'G10.2': { teachUnitNumber: 8, unifiedStepOrder: 20 },
  'G10.3': { teachUnitNumber: 9, unifiedStepOrder: 20 },
  'G10.4': { teachUnitNumber: 109, unifiedStepOrder: 20 },
};

export function resolveG40Target(code: string | null | undefined): G40TargetMapping | null {
  if (!code) return null;
  return G40_TEACH_AND_BATTLE_MAP[code] ?? null;
}


export const BBL_ROLE_LABELS: Record<BblRole, { labelTh: string; hex: string; className: string }> = {
  subject: { labelTh: 'ประธาน (ผู้กระทำ)', hex: '#1D4ED8', className: 'bbl-subject' },
  verb: { labelTh: 'กริยา (การกระทำ / เวลา)', hex: '#DC2626', className: 'bbl-verb' },
  object: { labelTh: 'กรรม (ผู้ถูกกระทำ)', hex: '#15803D', className: 'bbl-object' },
  modifier: { labelTh: 'คำขยาย / คำบอกเวลา', hex: '#7E22CE', className: 'bbl-modifier' },
  connector: { labelTh: 'คำเชื่อม / คำบุพบท', hex: '#B45309', className: 'bbl-connector' },
};
