// UNIFIED 6-STAGE THAI MASTERY LADDER (บันได 6 ระดับ จากพื้นฐานสู่ระดับเชี่ยวชาญ)
// ออกแบบอ้างอิงงานวิจัย:
// 1. Pienemann's Processability Theory (1998) — เรียงลำดับตามความพร้อมของสมอง ไม่กระโดดข้ามขั้น
// 2. Cambridge English Grammar Profile (O'Keeffe & Mark, 2017) — ขยายความลึกแบบวนซ้ำตามระดับ CEFR
// 3. FRELE-TH (Hiranburana et al., 2017) + หลักสูตรแกนกลางฯ ไทย พ.ศ. 2551
// 4. Thai EFL Error Analysis (Bennui, 2008; Watcharapunyawong & Usaha, 2013; Sermsook et al., 2017; Kampookaew, 2020)

import type { CefrBand, MasteryStageNumber } from './types.ts';

export interface MasteryLadderLesson {
  code: string; // e.g., "1.1", "2.4", "6.1"
  unitNumber: number; // backward-compatible internal unit key
  cleanTitle: string; // plain Thai title without confusing unit numbers or cryptic abbreviations
  focusSummary: string; // why this lesson comes right here
  thaiL1Focus: string; // specific Thai-vs-English habit fixed in this lesson
  grammarBibleIds: string[];
  linkedSkillRoute?: '/challenge/listening' | '/challenge/speaking' | '/challenge/reading' | '/challenge/writing' | '/challenge/projects';
  linkedSkillLabel?: string;
}

export interface MasteryStageDefinition {
  stage: MasteryStageNumber;
  cefrBand: CefrBand;
  thaiStageName: string;
  shortName: string;
  gradeAlignment: string;
  vocabTarget: string;
  researchRationale: string;
  canDoGoal: string;
  accentColor: 'sky' | 'emerald' | 'amber' | 'violet' | 'rose' | 'indigo' | 'fuchsia';
  lessons: MasteryLadderLesson[];
}

export interface TextbookChapterItem {
  chapterNumber: number; // Continuous 1..51 like a real book
  partNumber: MasteryStageNumber; // ภาคที่ 1..7
  partTitle: string;
  cefrBand: CefrBand;
  vocabTarget: string;
  lesson: MasteryLadderLesson;
}

export const THAI_MASTERY_LADDER: MasteryStageDefinition[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // ภาคที่ 1 (ระดับที่ 1): ตัวอักษร เสียง และการอ่านคำจากศูนย์ (Pre-A1)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    stage: 1,
    cefrBand: 'Pre-A1',
    thaiStageName: 'ภาคที่ 1: ตัวอักษร A–Z เสียง และการอ่านคำจากศูนย์',
    shortName: 'ภาค 1 • เริ่มจาก A–Z (Pre-A1)',
    gradeAlignment: 'เริ่มจากศูนย์ / ป.ต้น – ม.1 ปูพื้นใหม่',
    vocabTarget: '300 – 500 คำความถี่สูงแรก',
    researchRationale:
      'อ้างอิง Pienemann ขั้นที่ 1 & Phonics Research: เริ่มจากตัวอักษร A–Z แยกชื่อตัวอักษรกับเสียงอ่านจริง → สระ 5 ตัว & Magic E → เสียงที่ไม่มีในไทย → ต่อเป็นคำและกลุ่มคำพื้นฐาน',
    canDoGoal: 'รู้จักตัวอักษร A–Z ครบทั้งชื่อและเสียง สะกดผสมเสียงอ่านคำใหม่เองได้ ต่อกลุ่มคำพื้นฐาน และทักทายบอกเวลา–เรื่องใกล้ตัวได้',
    accentColor: 'sky',
    lessons: [
      {
        code: '1.1',
        unitNumber: 501,
        cleanTitle: 'ตัวอักษรภาษาอังกฤษ A–Z (ตัวพิมพ์ใหญ่–เล็ก, ชื่อตัวอักษร vs เสียงอ่านจริง และพยัญชนะ 21 ตัว)',
        focusSummary: 'เริ่มต้นจากศูนย์อย่างแท้จริง: แยกชื่อตัวอักษรออกจากเสียงโฟนิกส์ และรู้กฎตัวพิมพ์ใหญ่ 4 จุด',
        thaiL1Focus: 'แก้การจำแต่ชื่อตัวอักษร (เอ-บี-ซี) จนสะกดคำไม่ได้ และแยกเสียง V/W, C/K, b/d ตั้งแต่วันแรก',
        grammarBibleIds: ['alphabet-phonics-decoding'],
        linkedSkillRoute: '/challenge/speaking',
        linkedSkillLabel: 'ฝึกออกเสียง (Speaking Lab)',
      },
      {
        code: '1.2',
        unitNumber: 502,
        cleanTitle: 'สระ 5 ตัว (A, E, I, O, U) เสียงสั้น–ยาว, กฎ Magic E, สระประสม และการผสมเสียงอ่านคำ',
        focusSummary: 'ปลดล็อกทักษะเห็นคำใหม่แล้วอ่านเองได้ทันทีด้วย CVC, Magic E, สระคู่ และพยัญชนะคู่ sh/ch/th/ph',
        thaiL1Focus: 'แก้การออกเสียงตัว e ท้ายคำ และแก้การอ่านตัวเงียบ kn- (know), wr- (write), -mb (climb)',
        grammarBibleIds: ['alphabet-phonics-decoding'],
        linkedSkillRoute: '/challenge/reading',
        linkedSkillLabel: 'ฝึกอ่านพื้นฐาน (Reading)',
      },
      {
        code: '1.3',
        unitNumber: 201,
        cleanTitle: 'เสียงที่ไม่มีในภาษาไทย (/th/, /v/, /z/, /r/ กับ /l/) และเสียงท้ายคำ (-s, -ed)',
        focusSummary: 'เจาะจุดออกเสียงที่คนไทยพลาดมากที่สุดเพื่อให้พูดแล้วชาวต่างชาติฟังเข้าใจชัด',
        thaiL1Focus: 'แก้การแทนเสียง /θ/ ด้วย /ต/ และแก้การกลืนเสียงพยัญชนะท้ายคำแบบภาษาไทย',
        grammarBibleIds: ['alphabet-phonics-decoding', 'nouns-plural'],
        linkedSkillRoute: '/challenge/speaking',
        linkedSkillLabel: 'ฝึกออกเสียง (Speaking Lab)',
      },
      {
        code: '1.4',
        unitNumber: 503,
        cleanTitle: 'จากเสียงสู่ "คำ" และ "กลุ่มคำ" (100 คำความถี่สูงแรก, Sight Words และวิธีจำศัพท์ไม่ลืม)',
        focusSummary: 'ต่อยอดจากเสียงโฟนิกส์สู่คลังคำความถี่สูงแรก (NGSL) และหัดสร้างกลุ่มคำ 2–3 คำพร้อมใช้',
        thaiL1Focus: 'เปลี่ยนจากการท่องคำเดี่ยวเรียง A–Z เป็นการจำคำเป็นก้อน (Chunking) และการจำ Sight Words',
        grammarBibleIds: ['alphabet-phonics-decoding', 'nouns-countable'],
        linkedSkillRoute: '/challenge/reading',
        linkedSkillLabel: 'ฝึกอ่านคำและวลี (Reading)',
      },
      {
        code: '1.5',
        unitNumber: 16,
        cleanTitle: 'บทสนทนาทักทาย แนะนำตัว และบอกอารมณ์ความรู้สึก',
        focusSummary: 'ชุดประโยคพร้อมใช้ทันทีในชีวิตประจำวันและห้องเรียนโดยไม่ต้องท่องกฎหนัก',
        thaiL1Focus: 'แก้การแปลคำทักทายจากไทยตรงตัว และฝึกตอบรับอย่างเป็นธรรมชาติ',
        grammarBibleIds: ['pronouns'],
        linkedSkillRoute: '/challenge/listening',
        linkedSkillLabel: 'ฝึกฟังบทสนทนา (Listening)',
      },
      {
        code: '1.6',
        unitNumber: 301,
        cleanTitle: 'ตัวเลข เวลา วัน เดือน และคำบอกเวลา in / on / at',
        focusSummary: 'อ่านนาฬิกา วันที่แบบลำดับ (1st, 2nd, 3rd) และเล่ากิจวัตรตามเวลา',
        thaiL1Focus: 'แก้การลืมใส่ at หน้าเวลา (I wake up 6:30 → at 6:30) และสับสน in/on/at',
        grammarBibleIds: ['prepositions-collocations'],
        linkedSkillRoute: '/challenge/listening',
        linkedSkillLabel: 'ฝึกฟังเวลาและตาราง (Listening)',
      },
      {
        code: '1.7',
        unitNumber: 302,
        cleanTitle: 'คำศัพท์และประโยคใกล้ตัว: ครอบครัว บ้าน โรงเรียน และชุมชน',
        focusSummary: 'สะสมคำนามและประโยคสั้นสำหรับแนะนำคนในครอบครัวและสถานที่รอบตัว',
        thaiL1Focus: 'ฝึกใช้คำนำหน้านาม (my, a, the) ไม่ปล่อยคำนามนับได้เอกพจน์ยืนเปลือยๆ',
        grammarBibleIds: ['nouns-countable', 'pronouns'],
        linkedSkillRoute: '/challenge/reading',
        linkedSkillLabel: 'ฝึกอ่านเรื่องใกล้ตัว (Reading)',
      },
      {
        code: '1.8',
        unitNumber: 303,
        cleanTitle: 'คำศัพท์และประโยคใกล้ตัว: อาหาร สุขภาพ กีฬา และงานอดิเรก',
        focusSummary: 'บอกสิ่งที่ชอบ–ไม่ชอบ อาการป่วยเบื้องต้น และกิจกรรมยามว่างได้ครบประโยค',
        thaiL1Focus: 'ฝึกแยกกริยาชอบ (like + กริยาเติม -ing / คำนาม) และไม่แปลชื่อกิจกรรมตรงตัว',
        grammarBibleIds: ['nouns-countable'],
        linkedSkillRoute: '/challenge/speaking',
        linkedSkillLabel: 'ฝึกพูดเรื่องที่ชอบ (Speaking)',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ระดับที่ 2: สร้างประโยคชีวิตประจำวันให้สมบูรณ์ (A1)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    stage: 2,
    cefrBand: 'A1',
    thaiStageName: 'ระดับที่ 2: สร้างประโยคชีวิตประจำวันให้สมบูรณ์',
    shortName: 'ระดับ 2 • สร้างประโยคแม่น (A1)',
    gradeAlignment: 'ป.ปลาย – ม.1 (แก้จุดผิดหลักของคนไทย)',
    vocabTarget: '800 – 1,200 คำ',
    researchRationale:
      'อ้างอิง Bennui (2008) & Kampookaew (2020): แก้ข้อผิดพลาด 5 อันดับแรกที่ติดตัวเด็กไทยตั้งแต่ต้น ได้แก่ การลืม is/am/are, There is/are vs have, a/an/the, เอกพจน์–พหูพจน์ และ Present Simple',
    canDoGoal: 'แต่งประโยคบอกเล่า ปฏิเสธ และคำถามได้ครบโครงสร้าง ไม่ลืม Verb to be และแยกกิจวัตรประจำวันกับสิ่งที่กำลังทำอยู่ได้ชัดเจน',
    accentColor: 'emerald',
    lessons: [
      {
        code: '2.1',
        unitNumber: 202,
        cleanTitle: 'หัวใจประโยคภาษาอังกฤษ: ห้ามลืม is / am / are และวางคำขยายหน้าคำนาม',
        focusSummary: 'เข้าใจเหตุผลว่าทำไมภาษาอังกฤษพูด "I happy" หรือ "car red" ไม่ได้',
        thaiL1Focus: 'แก้จุดผิดอันดับ 1 ของคนไทย: ลืมกริยาเชื่อมหน้าคำบอกลักษณะ และเรียงคำขยายหลังคำนามแบบไทย',
        grammarBibleIds: ['sentence-syntax', 'parts-of-speech'],
        linkedSkillRoute: '/challenge/writing',
        linkedSkillLabel: 'ฝึกแต่งประโยคพื้นฐาน (Writing)',
      },
      {
        code: '2.2',
        unitNumber: 11,
        cleanTitle: 'คำนำหน้านาม (a / an / the), เอกพจน์–พหูพจน์ และ There is / There are',
        focusSummary: 'แยกของ 1 ชิ้นกับหลายชิ้น และใช้ There is / There are บอกว่า "มีสิ่งนี้อยู่ที่นั่น"',
        thaiL1Focus: 'แก้การใช้ have แทน There is/are เพราะภาษาไทยใช้คำว่า "มี" คำเดียว และแก้การลืมเติม -s พหูพจน์',
        grammarBibleIds: ['nouns-countable', 'nouns-plural'],
        linkedSkillRoute: '/challenge/writing',
        linkedSkillLabel: 'ฝึกเขียนบรรยายห้อง (Writing)',
      },
      {
        code: '2.3',
        unitNumber: 12,
        cleanTitle: 'คำสรรพนามแทนคนและสิ่งของ (ผู้ทำ / ผู้ถูกทำ / แสดงความเป็นเจ้าของ)',
        focusSummary: 'เลือกใช้ I/me/my/mine/myself ให้ถูกตำแหน่ง ไม่สลับช่องประธานกับกรรม',
        thaiL1Focus: 'ภาษาไทยใช้คำว่า "ฉัน/เขา" รูปเดียวทุกตำแหน่ง แต่ภาษาอังกฤษเปลี่ยนรูปตามหน้าที่ในประโยค',
        grammarBibleIds: ['pronouns'],
      },
      {
        code: '2.4',
        unitNumber: 304,
        cleanTitle: 'เล่ากิจวัตรและความจริงทั่วไป (Present Simple และกฎเติม -s/-es)',
        focusSummary: 'เข้าใจทั้งบอกเล่า ปฏิเสธ (don’t / doesn’t) และคำถาม (Do / Does) ทีละขั้น',
        thaiL1Focus: 'แก้การลืมเติม -s เมื่อประธานมี 1 คน และการผันกริยาซ้ำหลัง does not',
        grammarBibleIds: ['tenses'],
        linkedSkillRoute: '/challenge/speaking',
        linkedSkillLabel: 'ฝึกเล่ากิจวัตรประจำวัน (Speaking)',
      },
      {
        code: '2.5',
        unitNumber: 305,
        cleanTitle: 'สิ่งที่กำลังทำอยู่ตอนนี้ (Present Continuous เทียบกับ Present Simple)',
        focusSummary: 'ใช้ is/am/are + กริยาเติม -ing ให้ถูกต้อง และเทียบความต่างกับกิจวัตรประจำวัน',
        thaiL1Focus: 'แก้การใส่กริยาเติม -ing ลอยๆ โดยไม่มี is/am/are (เช่น He playing → He is playing)',
        grammarBibleIds: ['tenses'],
      },
      {
        code: '2.6',
        unitNumber: 1,
        cleanTitle: 'การตั้งคำถาม Yes/No, คำถาม WH และกริยาช่วย Be / Do / Have',
        focusSummary: 'เลือกใช้ Who, What, Where, When, Why, How much, How many ให้ตรงกับคำตอบ',
        thaiL1Focus: 'ภาษาไทยเติม "ไหม/อะไร" ท้ายประโยค แต่ภาษาอังกฤษดึงกริยาช่วยและคำถามขึ้นหน้าประโยค',
        grammarBibleIds: ['parts-of-speech', 'modals-sva'],
        linkedSkillRoute: '/challenge/listening',
        linkedSkillLabel: 'ฝึกฟังคำถาม–คำตอบ (Listening)',
      },
      {
        code: '2.7',
        unitNumber: 13,
        cleanTitle: 'คำบุพบทบอกตำแหน่ง/เวลา และประโยคคำสั่ง/ขอร้องสุภาพ',
        focusSummary: 'บอกตำแหน่งสิ่งของ (in, on, under, next to, between) และสั่งหรือขอร้องอย่างสุภาพ',
        thaiL1Focus: 'แก้การแปลคำบุพบทจากไทยตรงตัว และฝึกใช้ Please + กริยาช่องที่ 1 รูปเดิม',
        grammarBibleIds: ['prepositions-collocations'],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ระดับที่ 3: สื่อสารคล่องในสถานการณ์จริง (A2)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    stage: 3,
    cefrBand: 'A2',
    thaiStageName: 'ระดับที่ 3: สื่อสารคล่องในสถานการณ์จริง',
    shortName: 'ระดับ 3 • สื่อสารคล่อง (A2 / ม.2–ม.3)',
    gradeAlignment: 'ม.2 – ม.3 (มาตรฐานจบ ม.ต้น & O-NET)',
    vocabTarget: '1,500 – 2,500 คำ',
    researchRationale:
      'อ้างอิง Pienemann ขั้นที่ 3–4 & Watcharapunyawong (2013): เมื่อประโยคพื้นฐานแน่นแล้ว จึงรวบยอดภาพรวมโครงสร้างประโยค ชนิดคำ 8 ชนิด อดีต อนาคต และการสื่อสารสถานการณ์จริง',
    canDoGoal: 'มองโครงสร้างประโยคออกเป็นก้อน เล่าเหตุการณ์อดีต วางแผนอนาคต เปรียบเทียบสิ่งของ และโต้ตอบในร้านอาหาร/เดินทาง/คลินิกได้',
    accentColor: 'amber',
    lessons: [
      {
        code: '3.1',
        unitNumber: 317,
        cleanTitle: 'มองโครงสร้างประโยคแบบเห็นภาพด้วยสี (ผ่ากลุ่มคำนามและ 5 รูปแบบประโยค)',
        focusSummary: 'รวบยอดโครงสร้างประโยคเดี่ยวทั้ง 5 แบบด้วยแถบสี ให้เห็นหน้าที่ของทุกคำในประโยค',
        thaiL1Focus: 'ฝึกหาคำนามหลักตัวขวาสุดของกลุ่มคำนาม และหากริยาแท้ของประโยคได้ใน 3 วินาที',
        grammarBibleIds: ['sentence-syntax', 'parts-of-speech'],
      },
      {
        code: '3.2',
        unitNumber: 2,
        cleanTitle: 'ชนิดของคำหลักทั้ง 8 ชนิด และวิธีวางตำแหน่งคำให้ถูกต้อง',
        focusSummary: 'แยกคำนาม กริยา คุณศัพท์ วิเศษณ์ บุพบท และสันธาน พร้อมสังเกตหางคำ',
        thaiL1Focus: 'แก้การใช้คำคุณศัพท์กับคำกริยาวิเศษณ์สลับตำแหน่งกัน (ปัญหาใหญ่ใน Kampookaew 2020)',
        grammarBibleIds: ['parts-of-speech'],
      },
      {
        code: '3.3',
        unitNumber: 306,
        cleanTitle: 'เล่าเรื่องที่จบไปแล้วในอดีต (Past Simple และกริยาช่องที่ 2)',
        focusSummary: 'ผันกริยาเติม -ed และกริยาเปลี่ยนรูปที่ใช้บ่อย พร้อมปฏิเสธ/คำถามด้วย did',
        thaiL1Focus: 'ภาษาไทยแค่เติมคำว่า "เมื่อวาน" แต่ภาษาอังกฤษต้องเปลี่ยนรูปกริยาเป็นช่องที่ 2 ด้วย',
        grammarBibleIds: ['tenses', 'irregular-verbs'],
        linkedSkillRoute: '/challenge/writing',
        linkedSkillLabel: 'ฝึกเขียนเล่าเรื่องในอดีต (Writing)',
      },
      {
        code: '3.4',
        unitNumber: 14,
        cleanTitle: 'เหตุการณ์อดีตที่กำลังทำแล้วมีเรื่องแทรก (Past Continuous คู่ when / while)',
        focusSummary: 'แยกเหตุการณ์ยาว (กำลังทำอยู่) ออกจากเหตุการณ์สั้นที่แทรกเข้ามา และเล่าอดีตด้วย used to',
        thaiL1Focus: 'ใช้เส้นเวลาเทียบอดีต 2 เหตุการณ์ให้เห็นชัด ไม่ปน Past Continuous กับ Past Simple',
        grammarBibleIds: ['tenses'],
      },
      {
        code: '3.5',
        unitNumber: 308,
        cleanTitle: 'วางแผนและพูดถึงอนาคต (will เทียบ be going to และตารางนัดหมาย)',
        focusSummary: 'แยกความต่างระหว่างการตัดสินใจเดี๋ยวนั้น แผนที่วางไว้แล้ว และนัดหมายลงตาราง',
        thaiL1Focus: 'ภาษาไทยใช้คำว่า "จะ" คำเดียว แต่ภาษาอังกฤษเลือกโครงสร้างตามระดับความแน่นอนของแผน',
        grammarBibleIds: ['tenses'],
      },
      {
        code: '3.6',
        unitNumber: 307,
        cleanTitle: 'การเดินทาง ท่องเที่ยว และการถาม–บอกทางในชีวิตจริง',
        focusSummary: 'ใช้ประโยคถามทาง ขึ้นรถ/รถไฟ อ่านป้ายประกาศ และบอกทิศทางอย่างสุภาพ',
        thaiL1Focus: 'ฝึกฟังและพูดสำนวนบอกทิศทางกับคำบุพบทเดินทาง (by bus, on foot, get on/off)',
        grammarBibleIds: ['prepositions-collocations'],
        linkedSkillRoute: '/challenge/speaking',
        linkedSkillLabel: 'ฝึกบทบาทสมมติถามทาง (Speaking)',
      },
      {
        code: '3.7',
        unitNumber: 17,
        cleanTitle: 'บทสนทนาสถานการณ์จริง: ซื้อของ ร้านอาหาร และไปพบแพทย์',
        focusSummary: 'โต้ตอบจริงได้อย่างสุภาพและมั่นใจใน 3 สถานการณ์ที่เจอบ่อยที่สุดเมื่อเจอชาวต่างชาติ',
        thaiL1Focus: 'เปลี่ยนจาก "I want..." ที่ฟังดูแข็ง เป็น "I’d like..." / "Could I have..." ที่สุภาพเป็นธรรมชาติ',
        grammarBibleIds: ['modals-sva'],
        linkedSkillRoute: '/challenge/listening',
        linkedSkillLabel: 'ฝึกฟังสถานการณ์จริง (Listening)',
      },
      {
        code: '3.8',
        unitNumber: 21,
        cleanTitle: 'คำนามนับได้–นับไม่ได้, แสดงความเป็นเจ้าของด้วย ’s และลำดับคำคุณศัพท์',
        focusSummary: 'เจาะลึกคำนามนับไม่ได้ที่ออกสอบบ่อย (advice, information, news) และเรียงคำขยายธรรมชาติ',
        thaiL1Focus: 'แก้การเติม -s หลังคำนามนับไม่ได้ (advices, homeworks, equipments)',
        grammarBibleIds: ['nouns-countable', 'adjective-order'],
      },
      {
        code: '3.9',
        unitNumber: 22,
        cleanTitle: 'คำกริยาวิเศษณ์บอกความถี่–อาการ และข้อยกเว้นการผันกริยาตามประธาน',
        focusSummary: 'วางตำแหน่ง always/usually/carefully ให้ถูกที่ และรับมือกับประธานที่หลอกตา',
        thaiL1Focus: 'แก้การแทรกคำขยายระหว่างกริยากับกรรม (speaks fluently English → speaks English fluently)',
        grammarBibleIds: ['parts-of-speech', 'modals-sva'],
      },
      {
        code: '3.10',
        unitNumber: 310,
        cleanTitle: 'กริยาช่วยบอกความสามารถ คำแนะนำ และข้อบังคับ (can / should / must / have to)',
        focusSummary: 'แยกความต่างสำคัญระหว่าง mustn’t (ห้ามทำ) กับ don’t have to (ไม่จำเป็นต้องทำ)',
        thaiL1Focus: 'แก้การเติม to หรือผันกริยาหลัง must / should / can (เช่น must to go → must go)',
        grammarBibleIds: ['modals-sva'],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ระดับที่ 4: เชื่อมประโยคยาวและแสดงความคิดเห็น (B1)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    stage: 4,
    cefrBand: 'B1',
    thaiStageName: 'ระดับที่ 4: เชื่อมประโยคยาวและแสดงความคิดเห็น',
    shortName: 'ระดับ 4 • ประโยคซับซ้อน (B1 / ม.ปลาย)',
    gradeAlignment: 'ม.3 เข้มข้น – ม.ปลาย (มาตรฐานจบ ม.6)',
    vocabTarget: '3,000 – 4,000 คำ (จบแกน NGSL / Oxford 3000)',
    researchRationale:
      'อ้างอิง Pienemann ขั้นที่ 5 & Cambridge EGP ระดับ B1: ก้าวสู่การเชื่อมอนุประโยคซ้อน, Present Perfect, Passive Voice, If-Clause และงานเขียนระดับย่อหน้า',
    canDoGoal: 'อ่านและผ่าประโยคยาวหลายอนุประโยคได้ ใช้ประโยคถูกกระทำ ประโยคเงื่อนไข และเขียนย่อหน้าให้เหตุผลได้อย่างเป็นระบบ',
    accentColor: 'violet',
    lessons: [
      {
        code: '4.1',
        unitNumber: 318,
        cleanTitle: 'ผ่าประโยคความรวมและความซ้อน (อ่านประโยคยาวเป็นก้อนอย่างเข้าใจ)',
        focusSummary: 'แยกประโยคความเดี่ยว ความรวม และอนุประโยคขยายทั้ง 3 ชนิดโดยไม่โดนประโยคยาวหลอก',
        thaiL1Focus: 'แก้ประโยคเรียงต่อกันไม่ใส่คำเชื่อม (Run-on Sentence) และแก้การใช้ Although คู่ but',
        grammarBibleIds: ['sentence-syntax', 'connectors'],
        linkedSkillRoute: '/challenge/reading',
        linkedSkillLabel: 'ฝึกอ่านบทความยาว (Reading)',
      },
      {
        code: '4.2',
        unitNumber: 309,
        cleanTitle: 'ประสบการณ์และอดีตที่ส่งผลถึงปัจจุบัน (Present Perfect เทียบ Past Simple)',
        focusSummary: 'ใช้ have/has + กริยาช่องที่ 3 คู่ since / for / already / yet / ever และเทียบกับ Past Simple',
        thaiL1Focus: 'ภาษาไทยไม่มีกาลที่เชื่อม "อดีตถึงปัจจุบัน" จึงต้องฝึกดูความเชื่อมโยงกับเวลาปัจจุบันให้ขาด',
        grammarBibleIds: ['tenses'],
      },
      {
        code: '4.3',
        unitNumber: 311,
        cleanTitle: 'ประโยคที่เน้นผู้ถูกกระทำ (Passive Voice ครบทุกกาลหลัก)',
        focusSummary: 'สร้างรูป Verb to be + กริยาช่องที่ 3 ได้ครบทุกกาล และรู้ว่ากริยาใดห้ามทำเป็นรูปถูกกระทำ',
        thaiL1Focus: 'แก้การเขียน was happened / was arrived และฝึกใช้ Passive ในข่าวและกระบวนการวิทยาศาสตร์',
        grammarBibleIds: ['passive-voice'],
      },
      {
        code: '4.4',
        unitNumber: 312,
        cleanTitle: 'ประโยคเงื่อนไขความจริง อนาคต และเรื่องสมมติ (If-Clause แบบที่ 0, 1 และ 2)',
        focusSummary: 'จับคู่กาลทั้ง 2 ฝั่งของประโยค If ให้แม่นยำ พร้อมใช้ Unless (ถ้าไม่)',
        thaiL1Focus: 'แก้การใส่ will ซ้ำหลังคำว่า If (If it will rain → If it rains)',
        grammarBibleIds: ['conditionals-advanced'],
      },
      {
        code: '4.5',
        unitNumber: 5,
        cleanTitle: 'กริยาที่ตามด้วยรูป -ing (Gerund) เทียบกับ to + กริยาช่องที่ 1 รูปเดิม (Infinitive)',
        focusSummary: 'จำกลุ่มกริยาหลักที่ใช้คู่กัน และแยกคู่คำที่ความหมายเปลี่ยน (stop doing vs stop to do)',
        thaiL1Focus: 'ภาษาไทยเอากริยาสองตัวมาวางต่อกันตรงๆ ได้เลย แต่ภาษาอังกฤษต้องเชื่อมด้วย -ing หรือ to',
        grammarBibleIds: ['gerund-infinitive'],
      },
      {
        code: '4.6',
        unitNumber: 7,
        cleanTitle: 'คำเชื่อมตรรกะและอนุประโยคขยายคำนาม (Connectors & Relative Clauses)',
        focusSummary: 'เลือกใช้ who / whom / whose / which / that / where และแยกคำเชื่อมเหตุผล–ขัดแย้ง',
        thaiL1Focus: 'แก้การใส่คำสรรพนามซ้ำในอนุประโยคขยาย (The book that I bought it → The book that I bought)',
        grammarBibleIds: ['relative-pronouns', 'connectors'],
      },
      {
        code: '4.7',
        unitNumber: 23,
        cleanTitle: 'ประโยคบอกผลลัพธ์ (too / enough / so / such) และอดีตของอดีต (Past Perfect)',
        focusSummary: 'บอกระดับความมาก–พอดี และเรียงลำดับเหตุการณ์ 2 เรื่องในอดีตว่าอันไหนเกิดก่อน',
        thaiL1Focus: 'แก้การวาง enough ผิดตำแหน่ง (enough big → big enough) และแยก had + กริยาช่องที่ 3',
        grammarBibleIds: ['comparisons', 'tenses'],
      },
      {
        code: '4.8',
        unitNumber: 24,
        cleanTitle: 'การนำคำพูดคนอื่นมาเล่าต่อ (Reported Speech พื้นฐาน)',
        focusSummary: 'ปรับคำสรรพนาม กาล และคำบอกเวลาเมื่อนำคำพูดของผู้อื่นมาเล่าต่อ',
        thaiL1Focus: 'ฝึกการถอยกาลอย่างเป็นระบบและจำว่าคำถามทางอ้อมต้องเรียง ประธาน + กริยา',
        grammarBibleIds: ['reported-speech'],
      },
      {
        code: '4.9',
        unitNumber: 15,
        cleanTitle: 'คำถามลงท้ายเพื่อย้ำความมั่นใจ (Question Tags) และคำถามอ้อมสุภาพ',
        focusSummary: 'ตั้งคำถามสุภาพแบบ "Could you tell me where the station is?" โดยไม่เรียงคำสลับผิด',
        thaiL1Focus: 'แก้การเผลอเรียงคำถามซ้อนท้ายประโยค (Could you tell me where is the station? → ...where the station is?)',
        grammarBibleIds: ['sentence-syntax', 'modals-sva'],
      },
      {
        code: '4.10',
        unitNumber: 18,
        cleanTitle: 'เทคนิคเดาความหมายคำศัพท์จากบริบทและรากคำ (Context Clues & Word Parts)',
        focusSummary: 'อ่านบทความที่มีศัพท์ใหม่ได้อย่างมั่นใจโดยไม่ต้องเปิดพจนานุกรมทุกคำ',
        thaiL1Focus: 'ใช้คำอุปสรรค (un-, dis-, re-) ปัจจัย (-tion, -ful) และคำเชื่อมรอบข้างช่วยเดาความหมาย',
        grammarBibleIds: ['parts-of-speech'],
        linkedSkillRoute: '/challenge/reading',
        linkedSkillLabel: 'ฝึกอ่านเดาศัพท์จากบริบท (Reading)',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ระดับที่ 5: ภาษาอังกฤษเชิงวิเคราะห์และวิชาการ (B2)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    stage: 5,
    cefrBand: 'B2',
    thaiStageName: 'ระดับที่ 5: ภาษาอังกฤษเชิงวิเคราะห์และวิชาการ',
    shortName: 'ระดับ 5 • วิชาการ & สอบระดับสูง (B2)',
    gradeAlignment: 'ม.ปลายเข้มข้น / TGAT – A-Level / มหาวิทยาลัย',
    vocabTarget: '4,500 – 6,000 คำ (Oxford 5000 + ศัพท์วิชาการ)',
    researchRationale:
      'อ้างอิง Cambridge EGP ระดับ B2 & FRELE-TH B2: ขยายสู่การควบคุม 12 กาลอย่างสมบูรณ์ โครงสร้างย่ออนุประโยค การอ่านเชิงวิพากษ์ และการเขียนเรียงความเชิงเหตุผล',
    canDoGoal: 'ใช้กาลและเงื่อนไขขั้นสูงได้แม่นยำ ย่อประโยคด้วย Participle Clauses อ่านบทความโต้แย้ง และเขียนเรียงความวิชาการได้',
    accentColor: 'rose',
    lessons: [
      {
        code: '5.1',
        unitNumber: 203,
        cleanTitle: 'การเล่าเรื่องด้วยกลุ่มกาลอดีตครบระบบ (Narrative Tenses)',
        focusSummary: 'ผสาน Past Simple, Past Continuous และ Past Perfect เข้าด้วยกันเพื่อเล่าเรื่องอย่างมีมิติ',
        thaiL1Focus: 'แก้การเล่าเรื่องยาวทั้งย่อหน้าด้วยกริยาช่องที่ 1 หรือช่องที่ 2 รูปเดียวโดยไม่แยกจังหวะเวลา',
        grammarBibleIds: ['tenses'],
      },
      {
        code: '5.2',
        unitNumber: 313,
        cleanTitle: 'แผนที่ 12 กาลฉบับสมบูรณ์ (เชื่อมโยงทั้ง 3 เวลา × 4 ลักษณะ)',
        focusSummary: 'เข้าใจระบบ 12 กาลทั้งหมดด้วยตรรกะเดียว พร้อมเทียบ 6 คู่กาลที่ออกสอบบ่อยที่สุด',
        thaiL1Focus: 'แยกความต่างระหว่าง "เน้นผลลัพธ์" (Perfect) กับ "เน้นความต่อเนื่องยาวนาน" (Perfect Continuous)',
        grammarBibleIds: ['tenses'],
      },
      {
        code: '5.3',
        unitNumber: 204,
        cleanTitle: 'ประโยคเงื่อนไขย้อนอดีต แบบผสม และความปรารถนา (Third/Mixed Conditionals & Wish)',
        focusSummary: 'แสดงความเสียดายในอดีต และเชื่อมเงื่อนไขอดีตที่ส่งผลมาถึงปัจจุบัน (Mixed Conditionals)',
        thaiL1Focus: 'แยกการใช้ I wish + อดีต (อยากให้ตอนนี้เป็นอีกแบบ) กับ I wish + had + ช่อง 3 (เสียดายอดีต)',
        grammarBibleIds: ['conditionals-advanced'],
      },
      {
        code: '5.4',
        unitNumber: 205,
        cleanTitle: 'การคาดเดาและวิจารณ์เหตุการณ์ในอดีตด้วยกริยาช่วย (must have / might have / should have)',
        focusSummary: 'สื่อความมั่นใจ ความเป็นไปได้ และคำตำหนิ/เสียดายเกี่ยวกับสิ่งที่ผ่านไปแล้ว',
        thaiL1Focus: 'แยก must have (ต้องเคยทำแน่ๆ จากหลักฐาน) ออกจาก should have (น่าจะได้ทำแต่ไม่ได้ทำ)',
        grammarBibleIds: ['past-modals-deduction'],
      },
      {
        code: '5.5',
        unitNumber: 206,
        cleanTitle: 'ประโยคถูกกระทำระดับสูง และโครงสร้างให้ผู้อื่นทำให้ (Reporting Passive & Causative)',
        focusSummary: 'ใช้ "It is believed that..." และ "have/get something done" อย่างเป็นธรรมชาติ',
        thaiL1Focus: 'แก้การพูดว่า "I cut my hair" (ตัดเอง) เมื่อตั้งใจจะบอกว่า "ไปให้ช่างตัดผมให้ (I had my hair cut)"',
        grammarBibleIds: ['passive-voice'],
      },
      {
        code: '5.6',
        unitNumber: 207,
        cleanTitle: 'อนุประโยคขยายขั้นสูงและการย่ออนุประโยคด้วยรูปกริยา (Participle Clauses)',
        focusSummary: 'ย่อประโยคยาวให้กระชับและเป็นภาษาเขียนระดับสูง (แยก -ing ทำเอง vs ช่อง 3 ถูกกระทำ)',
        thaiL1Focus: 'แก้ปัญหาประธานไม่ตรงกัน (Dangling Participle) เวลาขึ้นต้นประโยคด้วยกริยาเติม -ing หรือช่อง 3',
        grammarBibleIds: ['participle-clauses-inversion', 'relative-pronouns'],
      },
      {
        code: '5.7',
        unitNumber: 315,
        cleanTitle: 'การรายงานคำพูดขั้นสูงครบทุกรูปแบบ (Reported Speech ฉบับเต็ม)',
        focusSummary: 'ใช้กริยารายงานที่สื่อเจตนาได้แม่นยำ (warn, advise, deny, apologize, remind)',
        thaiL1Focus: 'เลิกใช้คำว่า "said" ซ้ำทุกประโยค เปลี่ยนเป็นกริยารายงานที่ตรงโครงสร้างและอารมณ์',
        grammarBibleIds: ['reported-speech'],
      },
      {
        code: '5.8',
        unitNumber: 316,
        cleanTitle: 'คำเชื่อมเชิงวิเคราะห์และคำชี้ทิศทางบทความ (Advanced Connectors & Discourse Markers)',
        focusSummary: 'แยกโครงสร้างคำเชื่อมตามด้วยประโยค (although, because) vs ตามด้วยคำนาม (despite, due to)',
        thaiL1Focus: 'แก้การใช้ Despite of (ผิด!) และการใช้ However เชื่อม 2 ประโยคด้วยลูกน้ำตัวเดียว',
        grammarBibleIds: ['connectors'],
      },
      {
        code: '5.9',
        unitNumber: 209,
        cleanTitle: 'การอ่านวิเคราะห์เชิงวิพากษ์ จุดยืนผู้เขียน และนัยยะแฝง (Critical Reading)',
        focusSummary: 'จับประเด็นโต้แย้ง หลักฐานสนับสนุน ความลำเอียง และน้ำเสียงของผู้เขียนในบทความจริง',
        thaiL1Focus: 'ฝึกอ่านจับโครงสร้างความคิด ไม่แปลทีละคำจนหลงประเด็นหลัก',
        grammarBibleIds: ['academic-hedging-essay'],
        linkedSkillRoute: '/challenge/reading',
        linkedSkillLabel: 'ฝึกอ่านบทความเชิงวิเคราะห์ (Reading)',
      },
      {
        code: '5.10',
        unitNumber: 210,
        cleanTitle: 'โครงสร้างเรียงความวิชาการ การลดความแข็งของข้อสรุป และการถอดความ (Academic Essay & Hedging)',
        focusSummary: 'วางโครงสร้าง Thesis และย่อหน้าแบบ PEEL พร้อมเขียนถอดความ (Paraphrase) โดยไม่คัดลอก',
        thaiL1Focus: 'แก้การสรุปฟันธงแรงเกินไปในงานวิชาการ (All students... → Many students tend to...)',
        grammarBibleIds: ['academic-hedging-essay'],
        linkedSkillRoute: '/challenge/writing',
        linkedSkillLabel: 'ฝึกเขียนเรียงความวิชาการ (Writing Studio)',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ระดับที่ 6: ระดับเชี่ยวชาญและเป็นธรรมชาติ (C1 — Mastery)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    stage: 6,
    cefrBand: 'C1',
    thaiStageName: 'ระดับที่ 6: ระดับเชี่ยวชาญและเป็นธรรมชาติ',
    shortName: 'ระดับ 6 • เชี่ยวชาญ (C1 Mastery)',
    gradeAlignment: 'ผู้ใช้งานคล่องตัวขั้นสูง / IELTS 7.0+ / การทำงานสากล',
    vocabTarget: '7,000 – 10,000+ คำ + คำคู่ธรรมชาติ & สำนวน',
    researchRationale:
      'อ้างอิง Pienemann ขั้นที่ 6 & CEFR Companion Volume (2020): ฝึกคุมน้ำหนักประโยคด้วยโครงสร้างขั้นสูง ภาษาทางการระดับสากล คำคู่ธรรมชาติ น้ำเสียง และการสื่อสารข้ามวัฒนธรรม (Mediation)',
    canDoGoal: 'ใช้โครงสร้างเน้นความ สลับกริยาช่วย เงื่อนไขละ If รูป Subjunctive คำคู่ธรรมชาติ และน้ำเสียงสุภาพเชิงการทูตได้อย่างลุ่มลึกเหมือนผู้เชี่ยวชาญ',
    accentColor: 'indigo',
    lessons: [
      {
        code: '6.1',
        unitNumber: 401,
        cleanTitle: 'การเน้นน้ำหนักประโยคและการสลับกริยาช่วยขึ้นหน้า (Cleft Sentences & Negative Inversion)',
        focusSummary: 'ใช้ It is...that..., What...is... และสลับกริยาช่วยหลัง Not only / Never / Rarely / Only after',
        thaiL1Focus: 'เปลี่ยนนิสัยการเน้นคำแบบไทยเป็นโครงสร้างประโยคที่มีพลังในงานเขียนและสุนทรพจน์',
        grammarBibleIds: ['c1-cleft-inversion', 'participle-clauses-inversion'],
        linkedSkillRoute: '/challenge/writing',
        linkedSkillLabel: 'ฝึกเขียนยกระดับภาษา (Writing Studio)',
      },
      {
        code: '6.2',
        unitNumber: 402,
        cleanTitle: 'ประโยคเงื่อนไขแบบละ If และรูปขอร้อง/เสนอแนะทางการ (Inverted Conditionals & Subjunctive)',
        focusSummary: 'เชี่ยวชาญ Should / Were / Had ต้นประโยค และรูปกริยาไม่ผันหลัง suggest / recommend / essential that',
        thaiL1Focus: 'แก้การใช้ suggest + someone + to และแยกเงื่อนไขละ If ออกจากประโยคคำถามให้ขาด',
        grammarBibleIds: ['c1-advanced-conditionals-subjunctive', 'conditionals-advanced'],
      },
      {
        code: '6.3',
        unitNumber: 403,
        cleanTitle: 'กลุ่มคำคู่ธรรมชาติ ภาษาสุภาพเชิงการทูต และการสื่อสารข้ามวัฒนธรรม (Collocations & Mediation)',
        focusSummary: 'เลิกแปลคำคู่จากไทยตรงตัว คุมน้ำเสียงเห็นต่างอย่างมืออาชีพ และถ่ายทอดวัฒนธรรมไทยสู่สากล',
        thaiL1Focus: 'แก้คำแปลตรงตัว (do a mistake, big rain) และเปลี่ยนการแย้งห้วนๆ เป็นภาษาถนอมน้ำใจ',
        grammarBibleIds: ['c1-pragmatics-collocations-mediation', 'prepositions-collocations'],
        linkedSkillRoute: '/challenge/projects',
        linkedSkillLabel: 'โครงงานสื่อสารจริง (Projects)',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ภาคที่ 7 (ระดับที่ 7): ระดับเชี่ยวชาญสูงสุด เตรียมสอบ CEFR C2 (Proficiency)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    stage: 7,
    cefrBand: 'C2',
    thaiStageName: 'ภาคที่ 7: ระดับเชี่ยวชาญสูงสุด เตรียมสอบ CEFR C2',
    shortName: 'ภาค 7 • สอบ CEFR C2 (Proficiency)',
    gradeAlignment: 'เตรียมสอบ Cambridge C2 Proficiency (CPE) / IELTS 8.5–9.0',
    vocabTarget: '12,000 – 16,000+ คำ + Lexico-Grammar & วาทศิลป์',
    researchRationale:
      'อ้างอิง Cambridge English Grammar Profile (C2) & CEFR Companion Volume (2020) ระดับ C2: พัฒนาความกระชับเชิงวาทศิลป์ ศัพท์โครงสร้างบังคับ เฉดน้ำเสียงอันละเอียดอ่อน และการสังเคราะห์ข้ามแหล่งข้อมูลเพื่อพร้อมลงสนามสอบ C2',
    canDoGoal: 'ใช้โครงสร้างย่อสัมบูรณ์ Lexico-Grammar น้ำเสียงกริยาช่วยขั้นสูง สังเคราะห์บทความขัดแย้ง และทำข้อสอบระดับ CEFR C2 ครบ 4 ทักษะได้',
    accentColor: 'fuchsia',
    lessons: [
      {
        code: '7.1',
        unitNumber: 601,
        cleanTitle: 'ไวยากรณ์ระดับ C2 เชิงวาทศิลป์: อนุประโยคย่อสัมบูรณ์, สลับตำแหน่งสถานที่ และโครงสร้างขัดแย้งขั้นสูง',
        focusSummary: 'Weather permitting, Having been briefed, In the doorway stood..., Much as..., Try as he might..., Be that as it may',
        thaiL1Focus: 'เปลี่ยนจากการเขียนประโยคซ้อนยืดยาวเป็นการย่อความและคุมจังหวะข้อมูล (Information Flow) ระดับเจ้าของภาษา',
        grammarBibleIds: ['c2-proficiency-mastery', 'c1-cleft-inversion'],
        linkedSkillRoute: '/challenge/writing',
        linkedSkillLabel: 'ฝึกเขียนระดับ C2 (Writing Studio)',
      },
      {
        code: '7.2',
        unitNumber: 602,
        cleanTitle: 'ศัพท์โครงสร้างระดับ C2, กริยาวลี 3 คำ และพิชิตข้อสอบ Key Word Transformation (CPE Part 4)',
        focusSummary: 'tantamount to, devoid of, conducive to, fraught with, face up to, do away with และการแปลงประโยคแบบ Cambridge C2',
        thaiL1Focus: 'แก้การใช้ to + กริยาช่อง 1 รูปเดิมหลัง tantamount to / averse to และฝึกไม่เปลี่ยนรูป KEY WORD ในสนามสอบ',
        grammarBibleIds: ['c2-proficiency-mastery', 'prepositions-collocations'],
        linkedSkillRoute: '/challenge/reading',
        linkedSkillLabel: 'ฝึกอ่านและวิเคราะห์โครงสร้าง (Reading)',
      },
      {
        code: '7.3',
        unitNumber: 603,
        cleanTitle: 'ความละเอียดของน้ำเสียง การสังเคราะห์ 2 บทความ และพิมพ์เขียวสอบ CEFR C2 ครบ 4 ทักษะ',
        focusSummary: 'may well have, You might have told me! (ตำหนิ), if need be, suffice it to say, Synthesis Essay และ Speaking Reformulation',
        thaiL1Focus: 'จับเฉดน้ำเสียงประชด/ตำหนิที่แฝงในกริยาช่วย และเขียนสังเคราะห์โดยถอดความแทนการคัดลอกต้นฉบับ',
        grammarBibleIds: ['c2-proficiency-mastery', 'academic-hedging-essay'],
        linkedSkillRoute: '/challenge/projects',
        linkedSkillLabel: 'โครงงานสื่อสารขั้นสูง (Projects)',
      },
    ],
  },
];

export const COMPLETE_TEXTBOOK_CHAPTERS: TextbookChapterItem[] = (() => {
  const list: TextbookChapterItem[] = [];
  let chapterNumber = 1;
  for (const stage of THAI_MASTERY_LADDER) {
    for (const lesson of stage.lessons) {
      list.push({
        chapterNumber,
        partNumber: stage.stage,
        partTitle: stage.thaiStageName,
        cefrBand: stage.cefrBand,
        vocabTarget: stage.vocabTarget,
        lesson,
      });
      chapterNumber += 1;
    }
  }
  return list;
})();

export function getTextbookChapter(chapterNumber: number): TextbookChapterItem {
  return (
    COMPLETE_TEXTBOOK_CHAPTERS.find((c) => c.chapterNumber === chapterNumber) ??
    COMPLETE_TEXTBOOK_CHAPTERS[0]
  );
}

export function getTextbookChapterByUnit(unitNumber: number): TextbookChapterItem | null {
  return COMPLETE_TEXTBOOK_CHAPTERS.find((c) => c.lesson.unitNumber === unitNumber) ?? null;
}

export function getMasteryStage(stage: MasteryStageNumber): MasteryStageDefinition {
  return THAI_MASTERY_LADDER.find((s) => s.stage === stage) ?? THAI_MASTERY_LADDER[0];
}

export function findMasteryLessonByUnit(unitNumber: number): {
  stage: MasteryStageDefinition;
  lesson: MasteryLadderLesson;
} | null {
  for (const stage of THAI_MASTERY_LADDER) {
    const lesson = stage.lessons.find((l) => l.unitNumber === unitNumber);
    if (lesson) return { stage, lesson };
  }
  return null;
}

export function getMasteryNeighbors(unitNumber: number): {
  prev: { stage: MasteryStageDefinition; lesson: MasteryLadderLesson } | null;
  current: { stage: MasteryStageDefinition; lesson: MasteryLadderLesson } | null;
  next: { stage: MasteryStageDefinition; lesson: MasteryLadderLesson } | null;
} {
  const flat: Array<{ stage: MasteryStageDefinition; lesson: MasteryLadderLesson }> = [];
  for (const stage of THAI_MASTERY_LADDER) {
    for (const lesson of stage.lessons) {
      flat.push({ stage, lesson });
    }
  }
  const idx = flat.findIndex((item) => item.lesson.unitNumber === unitNumber);
  if (idx < 0) return { prev: null, current: null, next: null };
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    current: flat[idx],
    next: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}
