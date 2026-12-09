// ORDERED CLASSROOM TEACHING TRACKS (เส้นทางสอนหลักเรียงจากง่าย → ยาก แยกตามห้องเรียน)
// หลักการออกแบบ:
// 1. เริ่มต้นปูรากฐานด้วย Visual Syntax แบบสี (Unit 317 & 318) สำหรับเด็กไทยที่พื้นฐานยังไม่แน่น
// 2. มี Shared Core Foundation (บทฐานร่วม) สำหรับห้องที่พื้นฐานใกล้เคียงกัน
// 3. เรียงความยากง่ายแบบไต่บันได Phase 1 (รากฐาน Syntax/คำ) → Phase 2 (Tenses) → Phase 3 (โครงสร้างหลัก) → Phase 4 (พิชิตข้อสอบ/ขั้นสูง)

export type ClassroomTrackId = 'M1' | 'M2' | 'M3_ONET' | 'HIGH_SCHOOL_B2';

export interface OrderedTrackLesson {
  order: number;
  phaseNumber: 1 | 2 | 3 | 4;
  phaseTitle: string;
  difficulty: 1 | 2 | 3 | 4;
  unitNumber: number;
  isSharedCore: boolean;
  prerequisiteNote: string;
  nextLinkNote: string;
  grammarBibleIds: string[];
}

export interface ClassroomTeachingTrack {
  id: ClassroomTrackId;
  label: string;
  shortLabel: string;
  cefrRange: string;
  description: string;
  targetGoal: string;
  accentColor: 'sky' | 'emerald' | 'amber' | 'violet';
  lessons: OrderedTrackLesson[];
}

function withSequentialOrder(
  lessons: Array<Omit<OrderedTrackLesson, 'order'>>,
): OrderedTrackLesson[] {
  return lessons.map((lesson, idx) => ({
    ...lesson,
    order: idx + 1,
  }));
}

export const CLASSROOM_TEACHING_TRACKS: ClassroomTeachingTrack[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 1: ม.1 — ปูรากฐาน Syntax สี ชนิดคำ นาม สรรพนาม และ 3 Tenses หลัก (13 บท)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'M1',
    label: 'ม.1 — ปูรากฐานแน่น (ง่าย → กลาง)',
    shortLabel: 'ม.1',
    cefrRange: 'Pre-A1 → A2',
    description:
      'เริ่มจากผ่าโครงสร้างประโยคด้วยสีแบบ Syntax (Determiner → กลุ่มนาม → 5 โครงสร้างหลัก), แก้ละ Verb to be, แยกชนิดคำ 8 ชนิด แล้วค่อยเข้า 3 Tenses หลัก',
    targetGoal: 'มองโครงสร้างประโยคออก แยกหน้าที่คำได้ และแต่งประโยค Present / Past พื้นฐานไม่พลาด',
    accentColor: 'sky',
    lessons: withSequentialOrder([
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐาน Syntax สีและชนิดของคำ',
        difficulty: 1,
        unitNumber: 317,
        isSharedCore: true,
        prerequisiteNote:
          'บทเริ่มต้นสำหรับเด็กพื้นฐานไม่แน่น — ผ่าประโยคด้วยสีตั้งแต่ Determiner → Adj → Noun → 5 โครงสร้างหลัก → ตำแหน่ง Adv/Prep',
        nextLinkNote: 'ตอกย้ำการไม่ละ Verb to be และเรียง Adj + Noun ให้คล่องมือในบทถัดไป',
        grammarBibleIds: ['sentence-syntax', 'parts-of-speech'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐาน Syntax สีและชนิดของคำ',
        difficulty: 1,
        unitNumber: 202,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Syntax สี — ฝึกแก้จุดผิดยอดฮิตของเด็กไทยเรื่องละ Verb to be และเรียง Adj + Noun',
        nextLinkNote: 'ต่อยอดสู่โครงสร้าง S+V+O เต็มรูปและกริยาช่วย Be / Do / Have',
        grammarBibleIds: ['sentence-syntax', 'parts-of-speech'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐาน Syntax สีและชนิดของคำ',
        difficulty: 1,
        unitNumber: 1,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก S+V และ Verb to be — ขยายสู่ประโยคบอกเล่า ปฏิเสธ และคำถาม WH-Questions',
        nextLinkNote: 'ปูพื้นให้เข้าใจหน้าที่ของคำทั้ง 8 ชนิด (Parts of Speech) ในบทถัดไป',
        grammarBibleIds: ['parts-of-speech', 'modals-sva'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐาน Syntax สีและชนิดของคำ',
        difficulty: 1,
        unitNumber: 2,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจากโครงสร้างประโยค S+V+O — แยกคำทั้ง 8 ชนิดให้ขาดว่าคำไหนวางตำแหน่งไหน',
        nextLinkNote: 'เจาะลึกลงรายละเอียด "คำนาม" (Countable/Uncountable & Articles) เป็นเรื่องแรก',
        grammarBibleIds: ['parts-of-speech', 'sentence-syntax'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐาน Syntax สีและชนิดของคำ',
        difficulty: 1,
        unitNumber: 11,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Parts of Speech (Noun) — ฝึกใช้ a/an/the, พหูพจน์เปลี่ยนรูป และ There is/are',
        nextLinkNote: 'เมื่อรู้จักคำนามแล้ว ต่อด้วย "คำสรรพนาม" ที่ใช้เรียกแทนคำนามให้ถูกช่อง',
        grammarBibleIds: ['nouns-countable', 'nouns-plural'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐาน Syntax สีและชนิดของคำ',
        difficulty: 1,
        unitNumber: 12,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากคำนาม — ใช้สรรพนามแทนคำนามทั้ง 5 ช่อง (Subject / Object / Possessive / Reflexive)',
        nextLinkNote: 'นำประธานและคำนามไปฝึกพูดเรื่องเวลา วันที่ และกิจวัตรประจำวัน',
        grammarBibleIds: ['pronouns', 'parts-of-speech'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐาน Syntax สีและชนิดของคำ',
        difficulty: 1,
        unitNumber: 301,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากนามและสรรพนาม — ฝึกใช้ตัวเลข เวลา วันที่ และคำบุพบทเวลาพื้นฐานในชีวิตจริง',
        nextLinkNote: 'ยกระดับความแม่นยำเรื่องคำนามนับไม่ได้และคำคุณศัพท์ขยายนามก่อนเข้า Tense',
        grammarBibleIds: ['prepositions-collocations', 'nouns-countable'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐาน Syntax สีและชนิดของคำ',
        difficulty: 2,
        unitNumber: 21,
        isSharedCore: false,
        prerequisiteNote: 'ต่อยอดจาก Unit 11 & 2 — เจาะลึกนามนับไม่ได้ที่ออกสอบบ่อย, Possessive ’s และลำดับ Adj (OSASCOMP)',
        nextLinkNote: 'พร้อมเต็มที่สำหรับเข้าสู่ Phase 2: 3 Tenses หลัก (Present Simple เป็นบทแรก)',
        grammarBibleIds: ['nouns-countable', 'adjective-order'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: 3 Tenses หลักที่ต้องแม่น',
        difficulty: 2,
        unitNumber: 304,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจากฐานประธาน/คำนาม — เริ่ม Tense แรก: Present Simple (กิจวัตร/ความจริง + กฎเติม -s/-es + do/does)',
        nextLinkNote: 'เปรียบเทียบทันทีกับเหตุการณ์ที่ "กำลังทำอยู่ตอนนี้" (Present Continuous)',
        grammarBibleIds: ['tenses', 'modals-sva'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: 3 Tenses หลักที่ต้องแม่น',
        difficulty: 2,
        unitNumber: 305,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Present Simple — แยกให้ขาดระหว่าง "ทำประจำ (V.1)" กับ "กำลังทำตอนนี้ (is/am/are + V-ing)"',
        nextLinkNote: 'ขยับเวลาจากปัจจุบันย้อนกลับไปเล่าเรื่องในอดีต (Past Simple + กริยา 3 ช่อง)',
        grammarBibleIds: ['tenses'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: 3 Tenses หลักที่ต้องแม่น',
        difficulty: 2,
        unitNumber: 306,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Present Tenses — ใช้กริยาช่อง 2 (V.2) และ did เล่าเรื่องในอดีต (ผูกกับท่องกริยา 3 ช่องเปิดคาบ)',
        nextLinkNote: 'เสริมความแม่นยำด้วยคำกริยาวิเศษณ์บอกความถี่/อาการ และกฎประธาน-กริยาต้องสอดคล้อง',
        grammarBibleIds: ['tenses', 'irregular-verbs'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: ขยายความ & สื่อสารจริง',
        difficulty: 2,
        unitNumber: 22,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Present Simple & Parts of Speech — วางตำแหน่ง Adverbs of Frequency/Manner และเช็ก S-V Agreement',
        nextLinkNote: 'ปิดท้าย ม.1 ด้วยการบอกตำแหน่ง บอกทาง และคำสั่งสุภาพในชีวิตประจำวัน',
        grammarBibleIds: ['parts-of-speech', 'modals-sva'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: ขยายความ & สื่อสารจริง',
        difficulty: 2,
        unitNumber: 13,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากโครงสร้างพื้นฐานทั้งหมด — ประยุกต์ใช้ in/on/at/between/opposite และ Imperatives บอกทาง',
        nextLinkNote: 'จบหลักสูตร ม.1 พร้อมขึ้นชั้น ม.2 (ต่อยอด Past Continuous, Future, Present Perfect และประโยคซ้อน)',
        grammarBibleIds: ['prepositions-collocations'],
      },
    ]),
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 2: ม.2 — ทวนฐาน Syntax + ต่อยอด Tenses ขั้นกลาง + ประโยคความซ้อน & โครงสร้างหลัก (15 บท)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'M2',
    label: 'ม.2 — ต่อยอด Tenses & โครงสร้างหลัก',
    shortLabel: 'ม.2',
    cefrRange: 'A2 → B1',
    description:
      'ปูฐาน Syntax สี & Parts of Speech + 3 Tenses แรกให้แน่น แล้วไล่ต่อ Past Continuous, Future, Present Perfect, ประโยคความรวม/ความซ้อน, Modals, Comparisons, Gerund และ Passive',
    targetGoal: 'มองประโยคยาวออก เชื่อม Tenses อดีต-ปัจจุบัน-อนาคตได้แม่น และใช้โครงสร้างประโยคออกสอบ ม.ต้น ได้คล่อง',
    accentColor: 'emerald',
    lessons: withSequentialOrder([
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: ทบทวนฐาน Syntax สีและชนิดคำให้แม่น',
        difficulty: 1,
        unitNumber: 317,
        isSharedCore: true,
        prerequisiteNote: 'บทปรับฐานร่วม — ผ่าโครงสร้างประโยคด้วยสี (Determiner → 5 โครงสร้างหลัก → ตัด Prep+N หาประธานจริง)',
        nextLinkNote: 'เจาะลึก Parts of Speech 8 ชนิดและหางคำ Suffixes ในบทถัดไป',
        grammarBibleIds: ['sentence-syntax', 'parts-of-speech'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: ทบทวนฐาน Syntax สีและชนิดคำให้แม่น',
        difficulty: 1,
        unitNumber: 2,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Syntax สี — ทบทวน Parts of Speech 8 ชนิดและตำแหน่งคำก่อนขึ้นเนื้อหา ม.2',
        nextLinkNote: 'ทบทวน Present Simple และหลักผันกริยาให้พร้อมก่อนเทียบ Tense คู่แฝด',
        grammarBibleIds: ['parts-of-speech'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: ทบทวนฐาน Syntax สีและชนิดคำให้แม่น',
        difficulty: 2,
        unitNumber: 304,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Parts of Speech — เช็กความแม่นยำ Present Simple (V.1 เติม -s/-es, do/does)',
        nextLinkNote: 'เข้าสู่ Phase 2 เทียบ Present Continuous และ Stative Verbs',
        grammarBibleIds: ['tenses', 'modals-sva'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: ต่อยอดระบบ Tenses ครบชุด',
        difficulty: 2,
        unitNumber: 305,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Present Simple — แยกเหตุการณ์ประจำ vs กำลังทำ และจำกลุ่ม Stative Verbs ห้ามเติม -ing',
        nextLinkNote: 'ทบทวน Past Simple + กริยา 3 ช่อง เป็นฐานก่อนเรียนเหตุการณ์อดีตแทรกกัน',
        grammarBibleIds: ['tenses'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: ต่อยอดระบบ Tenses ครบชุด',
        difficulty: 2,
        unitNumber: 306,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Present — แม่น V.2 และ did ใน Past Simple เพื่อเอาไปจับคู่กับ Past Continuous',
        nextLinkNote: 'ต่อทันทีด้วย Past Continuous (when / while อดีตแทรกกัน) และ used to',
        grammarBibleIds: ['tenses', 'irregular-verbs'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: ต่อยอดระบบ Tenses ครบชุด',
        difficulty: 2,
        unitNumber: 14,
        isSharedCore: false,
        prerequisiteNote: 'ต่อตรงจาก Past Simple — จับคู่ "กำลังทำ (was/were + V-ing)" กับ "เหตุแทรก (V.2)" ด้วย when/while',
        nextLinkNote: 'เปลี่ยนช่วงเวลาไปสู่อนาคต: Future Forms 3 แบบ (will / be going to / be+V-ing)',
        grammarBibleIds: ['tenses'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: ต่อยอดระบบ Tenses ครบชุด',
        difficulty: 2,
        unitNumber: 308,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากอดีตและปัจจุบัน — แยกความต่าง will (ตัดสินใจทันที) vs be going to (วางแผน/หลักฐาน) vs V-ing (นัดหมาย)',
        nextLinkNote: 'เชื่อม "อดีตถึงปัจจุบัน" ด้วย Present Perfect (have/has + V.3) ที่ออกสอบทุกปี',
        grammarBibleIds: ['tenses'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: ต่อยอดระบบ Tenses ครบชุด',
        difficulty: 3,
        unitNumber: 309,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Past Simple & กริยา 3 ช่อง — ใช้ have/has + V.3 คู่ since/for/already/yet และแยกจาก Past Simple ให้ขาด',
        nextLinkNote: 'ก้าวสู่ Phase 3: ผ่าประโยคความรวม & ประโยคความซ้อน (Syntax Part 2)',
        grammarBibleIds: ['tenses', 'irregular-verbs'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: ประโยคความซ้อน & โครงสร้างแกรมม่าหลัก ม.ต้น',
        difficulty: 2,
        unitNumber: 318,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Syntax Part 1 & Tenses — แยก Compound (FANBOYS) และ Complex (Adverb / Relative / Noun Clauses) ด้วยสี',
        nextLinkNote: 'ต่อด้วย Modal Verbs ครบระบบเพื่อใช้เชื่อมประโยคเงื่อนไขและคำแนะนำ',
        grammarBibleIds: ['sentence-syntax', 'connectors'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: ประโยคความซ้อน & โครงสร้างแกรมม่าหลัก ม.ต้น',
        difficulty: 3,
        unitNumber: 310,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจากระบบกริยาและโครงสร้างประโยค — ใช้ Modal Verbs + V.inf และแยก mustn’t (ห้าม) vs don’t have to (ไม่จำเป็น)',
        nextLinkNote: 'ต่อด้วยการเปรียบเทียบคำคุณศัพท์/กริยาวิเศษณ์ 3 ขั้น (Comparisons)',
        grammarBibleIds: ['modals-sva'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: ประโยคความซ้อน & โครงสร้างแกรมม่าหลัก ม.ต้น',
        difficulty: 3,
        unitNumber: 102,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจากฐาน Adjective/Adverb — ฝึกเปรียบเทียบขั้นธรรมดา (as...as), ขั้นกว่า (-er/more...than), ขั้นสูงสุด (the -est/most)',
        nextLinkNote: 'เจาะลึกรูปกริยาตามหลังคำกริยาอื่น: Gerund (V-ing) vs Infinitive (to + V.1)',
        grammarBibleIds: ['comparisons'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: ประโยคความซ้อน & โครงสร้างแกรมม่าหลัก ม.ต้น',
        difficulty: 3,
        unitNumber: 5,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากระบบคำกริยา — จำกลุ่มกริยาตามด้วย V-ing vs to V.1, Participles (-ed/-ing) และ Phrasal Verbs ฮิต',
        nextLinkNote: 'นำความรู้ V.3 ที่แม่นแล้วมาสร้างประโยคถูกกระทำ (Passive Voice: be + V.3)',
        grammarBibleIds: ['gerund-infinitive', 'irregular-verbs'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: ประโยคความซ้อน & โครงสร้างแกรมม่าหลัก ม.ต้น',
        difficulty: 3,
        unitNumber: 311,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Tenses + V.3 — เปลี่ยน Active เป็น Passive (be + V.3) ให้ครบทุก Tense หลัก',
        nextLinkNote: 'ต่อยอดโครงสร้างแสดงผลลัพธ์ (too/enough/so...that/such...that) และ Past Perfect',
        grammarBibleIds: ['passive-voice', 'tenses'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: ประโยคความซ้อน & โครงสร้างแกรมม่าหลัก ม.ต้น',
        difficulty: 3,
        unitNumber: 23,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Adjective/Adverb และ Past Tenses — แยก too/enough, so+adj vs such+noun และอดีตเกิดก่อน (had + V.3)',
        nextLinkNote: 'ปิดท้าย ม.2 ด้วยเทคนิคเดาคำศัพท์จากบริบทและ Prefixes/Suffixes เพื่อเตรียมอ่าน ม.3',
        grammarBibleIds: ['tenses', 'parts-of-speech'],
      },
      {
        phaseNumber: 4,
        phaseTitle: 'Phase 4: เทคนิคคำศัพท์และการอ่าน',
        difficulty: 3,
        unitNumber: 18,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Parts of Speech และรากศัพท์ — ใช้บริบท (Context Clues) และอุปสรรค/ปัจจัยเดาคำศัพท์ที่ไม่เคยเห็น',
        nextLinkNote: 'จบหลักสูตร ม.2 พร้อมขึ้นชั้น ม.3 & ติวเข้มพิชิต O-NET',
        grammarBibleIds: ['parts-of-speech'],
      },
    ]),
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 3: ม.3 + ติวพิชิต O-NET — ปูฐาน Syntax สี 2 บท + 5 หัวใจ + ข้อสอบจริง (18 บท)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'M3_ONET',
    label: 'ม.3 + ติวพิชิต O-NET (ครบทุกพาร์ท)',
    shortLabel: 'ม.3 • O-NET',
    cefrRange: 'A2 → B1',
    description:
      'เริ่มจากปูฐานผ่าโครงสร้างประโยคแบบสี (Syntax 1 & 2) สำหรับเด็กที่พื้นฐานยังไม่แน่น → Parts of Speech & เรียงประโยค → Tenses → โครงสร้าง O-NET ครบทุกเรื่อง → ข้อสอบจริง 2568–2567',
    targetGoal: 'ผ่าประโยคยาวออก สแกนโจทย์ใน 5 วินาที รู้ทันกับดักข้อสอบ และทำคะแนน O-NET / สอบเข้า ม.4 ได้สูงขึ้นจริง',
    accentColor: 'amber',
    lessons: withSequentialOrder([
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: ปูฐาน Syntax สี • ชนิดคำและการเรียงประโยค',
        difficulty: 1,
        unitNumber: 317,
        isSharedCore: true,
        prerequisiteNote:
          'บทปูพื้นฐานร่วม — สอนแยกหน้าที่คำและโครงสร้างประโยคด้วยสี (Determiner → Adj → Noun → 5 Patterns → ตัด Prep+N)',
        nextLinkNote: 'ต่อทันทีด้วยประโยคความรวม (FANBOYS) และประโยคความซ้อน 3 ชนิด (Syntax Part 2)',
        grammarBibleIds: ['sentence-syntax', 'parts-of-speech'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: ปูฐาน Syntax สี • ชนิดคำและการเรียงประโยค',
        difficulty: 2,
        unitNumber: 318,
        isSharedCore: true,
        prerequisiteNote:
          'ต่อจาก Syntax Part 1 — ผ่าประโยคยาวความรวม (Compound) และความซ้อน (Adverb / Relative / Noun Clauses) ด้วยสี',
        nextLinkNote: 'นำความเข้าใจตำแหน่งคำมาตะลุยโจทย์ Parts of Speech & Word Forms ออกสอบ O-NET',
        grammarBibleIds: ['sentence-syntax', 'connectors'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: ปูฐาน Syntax สี • ชนิดคำและการเรียงประโยค',
        difficulty: 2,
        unitNumber: 104,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Syntax 1–2 — สแกนตำแหน่งคำทั้ง 8 ชนิดและหางคำ Suffixes ให้ขาดใน 5 วินาที',
        nextLinkNote: 'นำความรู้ชนิดคำไปฝึกจัดเรียงส่วนประกอบประโยค (Sentence Organization)',
        grammarBibleIds: ['parts-of-speech', 'sentence-syntax'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: ปูฐาน Syntax สี • ชนิดคำและการเรียงประโยค',
        difficulty: 2,
        unitNumber: 105,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Parts of Speech — จัดลำดับคำคุณศัพท์ (OSASCOMP) และโครงสร้างประโยคที่สมบูรณ์',
        nextLinkNote: 'เข้าสู่ Phase 2: ตะลุยระบบ Tenses และคำบอกเวลาออกสอบ',
        grammarBibleIds: ['adjective-order', 'parts-of-speech'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: Tenses & กริยาช่วยออกสอบ',
        difficulty: 2,
        unitNumber: 3,
        isSharedCore: true,
        prerequisiteNote: 'บททวนฐานร่วม — จับคู่คำบอกเวลา (Time Signals) ของ Present Simple / Continuous / Past Simple อย่างแม่นยำ',
        nextLinkNote: 'ขยับสู่คู่ Tense ยอดฮิตที่ออกสอบทุกปี: Present Perfect vs Past Simple',
        grammarBibleIds: ['tenses'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: Tenses & กริยาช่วยออกสอบ',
        difficulty: 3,
        unitNumber: 309,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Time Signals — แยกอดีตจบแล้ว (V.2) กับอดีตต่อเนื่องถึงปัจจุบัน (have/has + V.3)',
        nextLinkNote: 'เสริมความแม่นเรื่อง Modal Verbs และ Subject-Verb Agreement ออกสอบ',
        grammarBibleIds: ['tenses', 'irregular-verbs'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: Tenses & กริยาช่วยออกสอบ',
        difficulty: 3,
        unitNumber: 310,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Tenses — ใช้ Modal Verbs + V.inf และจับผิดประธาน-กริยา (SVA) ไม่ให้โดนหลอก',
        nextLinkNote: 'เข้าสู่ Phase 3: โครงสร้างแกรมม่าพิชิต O-NET เริ่มจาก Comparisons',
        grammarBibleIds: ['modals-sva'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างแกรมม่าพิชิตข้อสอบ',
        difficulty: 3,
        unitNumber: 102,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Adj/Adv — สแกนคีย์เวิร์ด as...as / than / the เพื่อเลือกขั้นเปรียบเทียบใน 3 วินาที',
        nextLinkNote: 'ต่อทันทีด้วยหัวใจ O-NET ข้อที่ออกทุกปี: Passive Voice (be + V.3)',
        grammarBibleIds: ['comparisons'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างแกรมม่าพิชิตข้อสอบ',
        difficulty: 3,
        unitNumber: 103,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Tenses + V.3 — ดูประธานทำเองหรือถูกกระทำ แล้วเลือก be + V.3 ให้ตรง Tense',
        nextLinkNote: 'ต่อด้วยประโยคเงื่อนไข If-Clause Type 0, 1, 2 และ Unless',
        grammarBibleIds: ['passive-voice', 'irregular-verbs'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างแกรมม่าพิชิตข้อสอบ',
        difficulty: 3,
        unitNumber: 312,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Tenses & Modals — จับคู่ Tense ซ้าย-ขวาของ If-Clause Type 0, 1, 2 และแทนที่ if...not ด้วย unless',
        nextLinkNote: 'เชื่อมเหตุผล/ความขัดแย้งระหว่างประโยคด้วย Connectors (Booster 1)',
        grammarBibleIds: ['conditionals-advanced', 'tenses'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างแกรมม่าพิชิตข้อสอบ',
        difficulty: 3,
        unitNumber: 101,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Syntax Part 2 — แยกกลุ่ม Because/Although (+ S+V) ออกจาก Because of/Despite (+ N/V-ing)',
        nextLinkNote: 'ขยายความคำนามในประโยคซับซ้อนด้วย Relative Clauses (who / which / whose / where)',
        grammarBibleIds: ['connectors', 'sentence-syntax'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างแกรมม่าพิชิตข้อสอบ',
        difficulty: 3,
        unitNumber: 7,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Connectors & Pronouns — เลือก Relative Pronouns ให้ตรงคำนามด้านหน้าและตำแหน่งในอนุประโยค',
        nextLinkNote: 'ต่อด้วยการเล่าคำพูดคนอื่น (Reported Speech) ที่ต้องผัน Tense ถอยหลัง',
        grammarBibleIds: ['relative-pronouns', 'connectors'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างแกรมม่าพิชิตข้อสอบ',
        difficulty: 3,
        unitNumber: 24,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากระบบ Tenses & Pronouns — ผัน Tense ถอยหลัง 1 ขั้น (Backshift) และเปลี่ยนคำบอกเวลาใน Reported Speech',
        nextLinkNote: 'เก็บแต้มประโยคคำถามขั้นสูง: Question Tags & Indirect Questions',
        grammarBibleIds: ['reported-speech', 'tenses'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างแกรมม่าพิชิตข้อสอบ',
        difficulty: 3,
        unitNumber: 15,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากกริยาช่วยและ Reported Speech — แยกโครงสร้าง Indirect Question (ห้ามสลับ V มาหน้า S) และ Question Tags',
        nextLinkNote: 'เข้าสู่ Phase 4: กลยุทธ์เก็บคะแนนพาร์ท Conversation, Reading และข้อสอบจริง O-NET',
        grammarBibleIds: ['modals-sva'],
      },
      {
        phaseNumber: 4,
        phaseTitle: 'Phase 4: กลยุทธ์ข้อสอบ & ตะลุยข้อสอบจริง O-NET',
        difficulty: 4,
        unitNumber: 8,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากแกรมม่าครบชุด — ฝึกจับอารมณ์/บริบทบทสนทนาและ 15 สำนวนออกสอบ O-NET บ่อยที่สุด',
        nextLinkNote: 'ต่อด้วยพาร์ท Reading Quick Wins (ป้าย กราฟ ตาราง Main Idea & Reference)',
        grammarBibleIds: ['prepositions-collocations'],
      },
      {
        phaseNumber: 4,
        phaseTitle: 'Phase 4: กลยุทธ์ข้อสอบ & ตะลุยข้อสอบจริง O-NET',
        difficulty: 4,
        unitNumber: 9,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Conversation & Connectors — ฝึกสแกนหาข้อมูลเร็ว จับ Main Idea และเช็ก Pronoun Reference',
        nextLinkNote: 'ลงสนามจริง! ตะลุยข้อสอบจริง O-NET ม.3 ปีล่าสุด 2568 (ข้อ 24–32)',
        grammarBibleIds: ['pronouns', 'connectors'],
      },
      {
        phaseNumber: 4,
        phaseTitle: 'Phase 4: กลยุทธ์ข้อสอบ & ตะลุยข้อสอบจริง O-NET',
        difficulty: 4,
        unitNumber: 109,
        isSharedCore: false,
        prerequisiteNote: 'ประยุกต์ทุกเรื่องที่เรียนมา (Syntax, Parts of Speech, Tenses, Passive, Connectors, Comparisons) กับข้อสอบจริงปี 2568',
        nextLinkNote: 'ซ้ำความมั่นใจต่อด้วยข้อสอบจริง O-NET ม.3 ปี 2567 (และต่อยอดปี 2566/2565 ในคลังข้อสอบ)',
        grammarBibleIds: ['parts-of-speech', 'tenses', 'connectors'],
      },
      {
        phaseNumber: 4,
        phaseTitle: 'Phase 4: กลยุทธ์ข้อสอบ & ตะลุยข้อสอบจริง O-NET',
        difficulty: 4,
        unitNumber: 108,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากข้อสอบจริงปี 2568 — ฝึกจับรูปแบบข้อสอบซ้ำ (Exam Patterns) ในข้อสอบจริงปี 2567',
        nextLinkNote: 'พร้อมสอบ O-NET ม.3 เต็มร้อย หรือต่อยอดสู่ระดับ ม.ปลาย / B2 (TGAT • A-Level)',
        grammarBibleIds: ['parts-of-speech', 'passive-voice', 'comparisons'],
      },
    ]),
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 4: ม.ปลาย / ต่อยอด B2 (TGAT • A-Level • B2) (14 บท)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'HIGH_SCHOOL_B2',
    label: 'ม.ปลาย / B2 — พิชิต TGAT • A-Level',
    shortLabel: 'ม.ปลาย • B2',
    cefrRange: 'B1+ → B2',
    description:
      'ปูฐานผ่าประโยคความรวม/ความซ้อน & Word Forms ขั้นสูง → ครบทั้ง 12 Tenses → โครงสร้างออกสอบ ม.ปลาย (Mixed If, Past Modals, Causative, Subjunctive, Reported, Participles, Inversion) → อ่าน-เขียนเชิงวิชาการ',
    targetGoal: 'ผ่าประโยควิชาการยาวๆ ได้ขาด เข้าใจไวยากรณ์ระดับ B2 และทำข้อสอบ Error ID / Cloze / Reading ระดับ ม.ปลาย ได้แม่นยำ',
    accentColor: 'violet',
    lessons: withSequentialOrder([
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐานผ่าประโยคซ้อน & Word Forms ระดับ ม.ปลาย',
        difficulty: 2,
        unitNumber: 318,
        isSharedCore: true,
        prerequisiteNote:
          'บทปรับฐานร่วมระดับ ม.ปลาย — ผ่าประโยคความรวมและประโยคความซ้อน 3 ชนิด (Adverb / Relative / Noun Clauses) ด้วยสี',
        nextLinkNote: 'ต่อยอดสู่ Word Classes, Suffixes & Academic Word Forms สำหรับ Cloze Test',
        grammarBibleIds: ['sentence-syntax', 'parts-of-speech'],
      },
      {
        phaseNumber: 1,
        phaseTitle: 'Phase 1: รากฐานผ่าประโยคซ้อน & Word Forms ระดับ ม.ปลาย',
        difficulty: 3,
        unitNumber: 104,
        isSharedCore: true,
        prerequisiteNote: 'ต่อจาก Syntax Part 2 — แยก Word Forms & Suffixes เชิงวิชาการเพื่อทำ Cloze Test และ Error ID',
        nextLinkNote: 'เข้าสู่ Phase 2: คุมเวลาเล่าเรื่องระดับ B1+–B2 ด้วย Narrative Tenses',
        grammarBibleIds: ['parts-of-speech'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: คุมครบทั้ง 12 Tenses ระดับ B2',
        difficulty: 3,
        unitNumber: 203,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากพื้นฐาน Past Tenses — ผสาน Past Simple / Past Continuous / Past Perfect และ would เล่าเรื่องต่อเนื่อง',
        nextLinkNote: 'ปิดครบทั้ง 12 Tenses ด้วย Past Perfect Continuous, Future Continuous และ Future Perfect',
        grammarBibleIds: ['tenses'],
      },
      {
        phaseNumber: 2,
        phaseTitle: 'Phase 2: คุมครบทั้ง 12 Tenses ระดับ B2',
        difficulty: 4,
        unitNumber: 313,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Narrative Tenses — วางแผนที่ครบ 12 Tenses พร้อมจุดตัดเวลา (by + อนาคต / for + อดีตก่อนหน้า)',
        nextLinkNote: 'เข้าสู่ Phase 3: โครงสร้างไวยากรณ์ระดับ B2 เริ่มจาก Third & Mixed Conditionals',
        grammarBibleIds: ['tenses'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างไวยากรณ์ระดับ B2 / A-Level',
        difficulty: 4,
        unitNumber: 204,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก 12 Tenses (Past Perfect & would) — สร้างประโยคสมมติอดีต, ผสมเวลา (Mixed If) และ Wish / If only',
        nextLinkNote: 'ต่อด้วย Past Modals (must / might / can’t / should have + V.3) ที่ใช้คู่ความเสียดายและการสันนิษฐานอดีต',
        grammarBibleIds: ['conditionals-advanced', 'tenses'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างไวยากรณ์ระดับ B2 / A-Level',
        difficulty: 4,
        unitNumber: 205,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Modals & Third Conditional — แยกน้ำหนักความมั่นใจในอดีต (must have vs can’t have) และคำตำหนิ (should have)',
        nextLinkNote: 'ยกระดับ Passive Voice สู่ Reporting Passive (It is said that...) และ Causative (have sth done)',
        grammarBibleIds: ['past-modals-deduction', 'modals-sva'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างไวยากรณ์ระดับ B2 / A-Level',
        difficulty: 4,
        unitNumber: 206,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Passive Voice พื้นฐาน — ใช้โครงสร้าง Passive เชิงข่าว/วิชาการ และประโยคจ้างวาน Causative',
        nextLinkNote: 'ต่อด้วย Subjunctive Mood (suggest / insist / essential that + V.inf) ที่ออก Error ID บ่อยมาก',
        grammarBibleIds: ['passive-voice'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างไวยากรณ์ระดับ B2 / A-Level',
        difficulty: 4,
        unitNumber: 314,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากกริยาช่วยและโครงสร้างทางการ — จับคำกระตุ้น Subjunctive ที่บังคับใช้ V.inf ไม่ผัน (แม้ประธานเอกพจน์)',
        nextLinkNote: 'ต่อด้วย Reported Speech ครบทุกรูปแบบ + B2 Reporting Verbs (deny + V-ing / refuse + to V.1)',
        grammarBibleIds: ['modals-sva', 'gerund-infinitive'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างไวยากรณ์ระดับ B2 / A-Level',
        difficulty: 4,
        unitNumber: 315,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก 12 Tenses & Gerund/Infinitive — รายงานประโยคบอกเล่า คำถาม คำสั่ง และโครงสร้าง Reporting Verbs ขั้นสูง',
        nextLinkNote: 'ย่อรูปประโยคยาวให้กระชับด้วย Non-defining Relative & Participle Clauses',
        grammarBibleIds: ['reported-speech', 'gerund-infinitive'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างไวยากรณ์ระดับ B2 / A-Level',
        difficulty: 4,
        unitNumber: 207,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Relative Clauses & Passive — ลดรูปอนุประโยคเป็น V-ing (ทำเอง) / V.3 (ถูกกระทำ) และระวัง Dangling Participle',
        nextLinkNote: 'ยกระดับการเน้นความหมายด้วย Negative Inversion (Not only did...) และ Cleft Sentences',
        grammarBibleIds: ['participle-clauses-inversion', 'relative-pronouns'],
      },
      {
        phaseNumber: 3,
        phaseTitle: 'Phase 3: โครงสร้างไวยากรณ์ระดับ B2 / A-Level',
        difficulty: 4,
        unitNumber: 208,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจากโครงสร้างกริยาช่วย — วางคำปฏิเสธต้นประโยคแล้วสลับ Aux + S + V (Inversion) และเน้นคำด้วย It is...that',
        nextLinkNote: 'เข้าสู่ Phase 4: การเชื่อมข้อความเชิงวิชาการ การอ่านวิเคราะห์ และการเขียน Essay ระดับ B2',
        grammarBibleIds: ['participle-clauses-inversion'],
      },
      {
        phaseNumber: 4,
        phaseTitle: 'Phase 4: การเชื่อมข้อความ การอ่านและเขียนระดับ B2',
        difficulty: 4,
        unitNumber: 316,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Connectors ม.ต้น — แยกความต่างโครงสร้าง 3 ชั้น (Clause vs Phrase vs ; however,) ระดับข้อสอบ A-Level',
        nextLinkNote: 'ประยุกต์ใช้ Discourse Markers อ่านจับจุดยืนผู้เขียน (Stance/Bias) ใน Critical Reading',
        grammarBibleIds: ['connectors'],
      },
      {
        phaseNumber: 4,
        phaseTitle: 'Phase 4: การเชื่อมข้อความ การอ่านและเขียนระดับ B2',
        difficulty: 4,
        unitNumber: 209,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Discourse Markers & โครงสร้าง B2 — อ่านจับน้ำเสียง จุดยืน นัยแฝง และสังเคราะห์ข้อมูลข้ามบทความ',
        nextLinkNote: 'ปิดท้ายเส้นทาง B2 ด้วยการเขียนเรียงความวิชาการ (Thesis, PEEL, Hedging & Paraphrasing)',
        grammarBibleIds: ['academic-hedging-essay', 'connectors'],
      },
      {
        phaseNumber: 4,
        phaseTitle: 'Phase 4: การเชื่อมข้อความ การอ่านและเขียนระดับ B2',
        difficulty: 4,
        unitNumber: 210,
        isSharedCore: false,
        prerequisiteNote: 'ต่อจาก Critical Reading & ไวยากรณ์ทั้งหมด — ประกอบเป็นงานเขียน Essay มาตรฐาน B2/IELTS ด้วย Hedging',
        nextLinkNote: 'จบครบเส้นทางไวยากรณ์และทักษะตั้งแต่พื้นฐานจนถึงระดับ ม.ปลาย / B2!',
        grammarBibleIds: ['academic-hedging-essay'],
      },
    ]),
  },
];

export function getClassroomTrack(id: ClassroomTrackId): ClassroomTeachingTrack {
  return CLASSROOM_TEACHING_TRACKS.find((track) => track.id === id) ?? CLASSROOM_TEACHING_TRACKS[0];
}

export function getTrackStepNeighbors(
  trackId: ClassroomTrackId,
  unitNumber: number
): {
  currentIndex: number;
  current: OrderedTrackLesson | null;
  prev: OrderedTrackLesson | null;
  next: OrderedTrackLesson | null;
  total: number;
} {
  const track = getClassroomTrack(trackId);
  const idx = track.lessons.findIndex((lesson) => lesson.unitNumber === unitNumber);
  if (idx === -1) {
    return {
      currentIndex: -1,
      current: null,
      prev: null,
      next: null,
      total: track.lessons.length,
    };
  }
  return {
    currentIndex: idx,
    current: track.lessons[idx],
    prev: idx > 0 ? track.lessons[idx - 1] : null,
    next: idx < track.lessons.length - 1 ? track.lessons[idx + 1] : null,
    total: track.lessons.length,
  };
}

export function findPrimaryTrackForUnit(unitNumber: number): ClassroomTrackId | null {
  for (const track of CLASSROOM_TEACHING_TRACKS) {
    if (track.lessons.some((lesson) => lesson.unitNumber === unitNumber)) {
      return track.id;
    }
  }
  return null;
}
