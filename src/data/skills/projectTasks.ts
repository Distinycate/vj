import type { CefrBand, ThaiStandardCode } from '../grammar/types.ts';

export interface ProjectMilestone {
  stepNumber: number;
  titleTh: string;
  instructionTh: string;
  starterEn: string;
}

export interface ProjectRubricCriterion {
  criterionTh: string;
  maxPoints: number;
  descriptorTh: string;
}

export interface ClassroomProjectTask {
  id: string;
  cefrBand: CefrBand;
  gradeTag: string;
  thaiStandards: ThaiStandardCode[];
  relatedUnitNumbers: number[];
  durationLabel: string;
  groupingLabel: string;
  title: string;
  subtitle: string;
  realWorldGoalTh: string;
  deliverableTh: string;
  usefulLanguage: Array<{ phrase: string; meaningTh: string }>;
  milestones: ProjectMilestone[];
  rubric: ProjectRubricCriterion[];
}

export const CLASSROOM_PROJECT_TASKS: ClassroomProjectTask[] = [
  // ================= PRE-A1 =================
  {
    id: 'proj-pre-a1-1',
    cefrBand: 'Pre-A1',
    gradeTag: 'พื้นฐาน Pre-A1 / ม.1',
    thaiStandards: ['ต 1.3', 'ต 2.1', 'ต 4.1'],
    relatedUnitNumbers: [201, 202, 301],
    durationLabel: '1 คาบ (หรือการบ้าน 1 ชิ้น)',
    groupingLabel: 'รายบุคคล / คู่หู',
    title: 'My Ideal School Day Poster',
    subtitle: 'ออกแบบตารางวันไปโรงเรียนในฝัน พร้อมเวลาและกิจวัตร 5 ช่วง',
    realWorldGoalTh: 'ให้นักเรียนสร้างตารางชีวิตประจำวันของตนเองเป็นภาษาอังกฤษโดยใช้ at + เวลา และ Verb to be / Present Simple ถูกต้อง',
    deliverableTh: 'โปสเตอร์/การ์ดตารางกิจวัตร 5 ช่วงเวลาพร้อมประโยคภาษาอังกฤษครบถ้วน',
    usefulLanguage: [
      { phrase: 'I wake up at 6:30 a.m.', meaningTh: 'ฉันตื่นนอนเวลา 6:30 น.' },
      { phrase: 'On Monday, I study English at 9:00 a.m.', meaningTh: 'วันจันทร์ ฉันเรียนภาษาอังกฤษเวลา 9:00 น.' },
      { phrase: 'After school, I am happy to...', meaningTh: 'หลังเลิกเรียน ฉันมีความสุขที่ได้...' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'ข้อมูลส่วนตัวและวันโปรด',
        instructionTh: 'เขียนแนะนำชื่อ ชั้นเรียน และวันโปรดในสัปดาห์ (ใช้ on + วัน)',
        starterEn: 'My name is ___. I am a student. My favorite day is on ___ because ',
      },
      {
        stepNumber: 2,
        titleTh: 'ตารางเช้า–บ่าย (อย่างน้อย 3 ช่วงเวลา)',
        instructionTh: 'เขียนกิจวัตรพร้อมเวลาด้วย at + a.m./p.m. และคำเชื่อม First / Then',
        starterEn: 'First, I wake up at ___. Then, I go to school at ___. At noon, I ',
      },
      {
        stepNumber: 3,
        titleTh: 'กิจกรรมหลังเลิกเรียนและเวลาเข้านอน',
        instructionTh: 'สรุปกิจกรรมหลังเลิกเรียนและเวลาเข้านอนพร้อมความรู้สึก (ห้ามลืม am/is/are)',
        starterEn: 'After school, I do my homework and ___. Finally, I go to bed at ___. I am ',
      },
    ],
    rubric: [
      { criterionTh: 'ความครบถ้วนของตาราง 5 ช่วงเวลา', maxPoints: 5, descriptorTh: 'ระบุเวลาและกิจกรรมครบทั้งเช้า กลางวัน เย็น ก่อนนอน' },
      { criterionTh: 'ความถูกต้องของ in / on / at และ Verb to be', maxPoints: 5, descriptorTh: 'ใช้ at หน้าเวลา, on หน้าวัน และไม่ละ am/is/are' },
      { criterionTh: 'คำศัพท์และการเชื่อมลำดับ', maxPoints: 5, descriptorTh: 'ใช้ First/Then/Finally และศัพท์กิจวัตรถูกต้อง' },
      { criterionTh: 'ความเรียบร้อยและการนำเสนอ', maxPoints: 5, descriptorTh: 'จัดรูปแบบอ่านง่ายและอ่านออกเสียงได้ชัดเจน' },
    ],
  },
  {
    id: 'proj-pre-a1-2',
    cefrBand: 'Pre-A1',
    gradeTag: 'พื้นฐาน Pre-A1 / ม.1',
    thaiStandards: ['ต 1.1', 'ต 1.2', 'ต 1.3'],
    relatedUnitNumbers: [201, 202],
    durationLabel: '1 คาบ',
    groupingLabel: 'คู่หู',
    title: 'My Phonics & Survival Card Deck',
    subtitle: 'สร้างการ์ดคำศัพท์ออกเสียงยาก 6 คู่ (Minimal Pairs) พร้อมประโยคใช้จริง',
    realWorldGoalTh: 'สร้างชุดการ์ดฝึกแยกเสียง /θ-t/, /v-w/, /ɪ-iː/ ที่นักเรียนไทยมักออกเสียงพลาด เพื่อฝึกซ้อมกับคู่หู',
    deliverableTh: 'การ์ดคู่คำเสียง Minimal Pairs 6 คู่พร้อมคำแปลและประโยคตัวอย่าง',
    usefulLanguage: [
      { phrase: 'Thank you very much.', meaningTh: 'ขอบคุณมาก (เน้น th + v)' },
      { phrase: 'I live near a big ship.', meaningTh: 'ฉันอาศัยอยู่ใกล้เรือใหญ่ (สระสั้น)' },
      { phrase: 'Please leave the green sheep here.', meaningTh: 'กรุณาฝากแกะสีเขียวไว้ที่นี่ (สระยาว)' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'เลือกคู่คำเสียงยาก 3 คู่ (th/t, v/w, สระสั้น/ยาว)',
        instructionTh: 'จดคู่คำพร้อมคำแปลไทย เช่น think/tink, very/wery, ship/sheep, live/leave',
        starterEn: 'Pair 1: think (คิด) vs tank (ถัง) | Pair 2: live (อาศัย) vs leave (ออกเดินทาง) | Pair 3: ',
      },
      {
        stepNumber: 2,
        titleTh: 'แต่งประโยคที่มีคำเหล่านั้น 3 ประโยค',
        instructionTh: 'แต่งประโยคสั้นๆ ครบ S+V เพื่อให้คู่หูฝึกอ่านออกเสียง',
        starterEn: '1) I think three books are very good. 2) I live in ___. 3) ',
      },
      {
        stepNumber: 3,
        titleTh: 'บันทึกจุดฝึกออกเสียงที่เพื่อนช่วยเช็ก',
        instructionTh: 'จดว่าเสียงไหนที่ทำได้ดีแล้วและเสียงไหนต้องซ้อมเพิ่ม',
        starterEn: 'My partner checked my pronunciation. I can say ___ clearly, and I will practice ',
      },
    ],
    rubric: [
      { criterionTh: 'เลือกคู่เสียง Minimal Pairs ถูกต้อง', maxPoints: 5, descriptorTh: 'ตรงกับเสียงที่ไม่มีในภาษาไทยและแปลความหมายถูก' },
      { criterionTh: 'โครงสร้างประโยค S+V ถูกต้อง', maxPoints: 5, descriptorTh: 'ประโยคสมบูรณ์ มีตัวพิมพ์ใหญ่และจุดท้ายประโยค' },
      { criterionTh: 'การฝึกออกเสียงร่วมกับคู่หู', maxPoints: 5, descriptorTh: 'วางลิ้น/ปากตรงตำแหน่ง th, v และเสียงท้ายคำ' },
      { criterionTh: 'ความคิดสร้างสรรค์ของชุดการ์ด', maxPoints: 5, descriptorTh: 'วาดภาพประกอบหรือจัดสีแยกเสียงสั้น-ยาวชัดเจน' },
    ],
  },

  // ================= A1 =================
  {
    id: 'proj-a1-1',
    cefrBand: 'A1',
    gradeTag: 'ม.1 (CEFR A1)',
    thaiStandards: ['ต 1.2', 'ต 1.3', 'ต 2.1'],
    relatedUnitNumbers: [302, 304, 11],
    durationLabel: '1–2 คาบ',
    groupingLabel: 'กลุ่ม 2–3 คน',
    title: 'Our Dream School & Community Map',
    subtitle: 'ออกแบบแผนผังโรงเรียน/ชุมชนในฝัน พร้อมคำบรรยายด้วย There is/are & Prepositions',
    realWorldGoalTh: 'สร้างแผนที่จำลองพร้อมคำแนะนำสำหรับเพื่อนใหม่ โดยใช้ There is/There are และคำบอกตำแหน่งอย่างแม่นยำ',
    deliverableTh: 'แผนผังชุมชนในฝัน (6+ สถานที่) พร้อมย่อหน้าบรรยายและคำถามทายตำแหน่ง 3 ข้อ',
    usefulLanguage: [
      { phrase: 'There is a modern library next to the park.', meaningTh: 'มีห้องสมุดทันสมัยอยู่ติดกับสวนสาธารณะ' },
      { phrase: 'The science lab is between the gym and the cafe.', meaningTh: 'ห้องแล็บวิทย์อยู่ระหว่างโรงยิมกับคาเฟ่' },
      { phrase: 'Students usually read books here after class.', meaningTh: 'นักเรียนมักอ่านหนังสือที่นี่หลังเลิกเรียน' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'กำหนด 6 สถานที่สำคัญในแผนผัง',
        instructionTh: 'ระบุชื่อสถานที่ภาษาอังกฤษอย่างน้อย 6 แห่งพร้อมสิ่งที่มีอยู่ภายใน',
        starterEn: 'Welcome to our dream community! There is a ___, a ___, and there are two ',
      },
      {
        stepNumber: 2,
        titleTh: 'เขียนบรรยายตำแหน่งสถานที่ 4 ประโยค',
        instructionTh: 'บังคับใช้ next to, opposite, between ... and ..., และ in front of',
        starterEn: 'The ___ is next to the ___. Opposite the ___, there is a ___. The ___ is between ___ and ___.',
      },
      {
        stepNumber: 3,
        titleTh: 'กิจกรรมที่เกิดขึ้นในแผนผัง (Present Simple)',
        instructionTh: 'เขียน 2 ประโยคบอกว่าคนในชุมชนทำอะไรที่นั่น (เช็กการเติม -s/-es)',
        starterEn: 'Every weekend, people visit ___ and my best friend always ',
      },
    ],
    rubric: [
      { criterionTh: 'ความครบถ้วนของแผนผัง (6+ สถานที่)', maxPoints: 5, descriptorTh: 'ชื่อสถานที่สะกดถูกต้องและวางผังชัดเจน' },
      { criterionTh: 'การใช้ There is / There are ถูกต้อง', maxPoints: 5, descriptorTh: 'แยกเอกพจน์-พหูพจน์ถูก ไม่ใช้ Have ขึ้นต้น' },
      { criterionTh: 'การใช้ Prepositions of Place', maxPoints: 5, descriptorTh: 'ใช้ next to, opposite, between A and B ตรงตามแผนผัง' },
      { criterionTh: 'การนำเสนอและตอบคำถามเพื่อน', maxPoints: 5, descriptorTh: 'อธิบายเส้นทางและตอบคำถาม Is there...? ได้คล่อง' },
    ],
  },
  {
    id: 'proj-a1-2',
    cefrBand: 'A1',
    gradeTag: 'ม.1 (CEFR A1)',
    thaiStandards: ['ต 1.2', 'ต 1.3', 'ต 2.1'],
    relatedUnitNumbers: [303, 305, 17],
    durationLabel: '1–2 คาบ',
    groupingLabel: 'กลุ่ม 3–4 คน',
    title: 'Healthy Cafe Menu & Live Role-Play',
    subtitle: 'เปิดร้านคาเฟ่สุขภาพจำลอง ออกแบบเมนู + บทสนทนาสั่งอาหารและแนะนำสุขภาพ',
    realWorldGoalTh: 'ประยุกต์ใช้คำศัพท์อาหาร กีฬา play/go/do, some/any และประโยคสั่งอาหารสุภาพในสถานการณ์จำลองจริง',
    deliverableTh: 'แผ่นพับเมนู Healthy Cafe + บทสนทนาสั่งอาหาร 6 บรรทัด + คลิป/การแสดงหน้าชั้น',
    usefulLanguage: [
      { phrase: 'Welcome! Would you like some fresh fruit juice?', meaningTh: 'ยินดีต้อนรับครับ รับน้ำผลไม้สดไหมครับ?' },
      { phrase: 'Could I have a grilled chicken salad, please?', meaningTh: 'ขอสลัดไก่ย่างหนึ่งจานครับ' },
      { phrase: 'You should eat less sugar and go swimming.', meaningTh: 'คุณควรกินน้ำตาลให้น้อยลงและไปว่ายน้ำนะ' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'ตั้งชื่อร้านและรายการเมนูสุขภาพ (อาหาร 3 + เครื่องดื่ม 2)',
        instructionTh: 'ตั้งชื่อเมนูภาษาอังกฤษพร้อมราคาและจุดเด่นทางสุขภาพ',
        starterEn: 'Cafe Name: ___ | Main Dishes: 1) ___ (55 THB) 2) ___ | Drinks: 1) ___ (35 THB)',
      },
      {
        stepNumber: 2,
        titleTh: 'เขียนบทสนทนาสั่งอาหาร (พนักงาน ↔ ลูกค้า 6 บรรทัด)',
        instructionTh: 'ใช้ Would you like some...?, Could I have... please?, และ How much is it?',
        starterEn: 'Staff: Good afternoon! Are you ready to order?\nCustomer: Yes, could I have ___?\nStaff: Would you like some ___?',
      },
      {
        stepNumber: 3,
        titleTh: 'มุมแนะนำสุขภาพ (Health & Sports Corner)',
        instructionTh: 'เขียนคำแนะนำ 2 ข้อด้วย should + V.1 และกิจกรรม play/go/do',
        starterEn: 'Health Tip: If you feel tired, you should ___ and go ___ twice a week.',
      },
    ],
    rubric: [
      { criterionTh: 'ความสร้างสรรค์ของเมนู Healthy Cafe', maxPoints: 5, descriptorTh: 'คำศัพท์อาหารและราคาครบถ้วน น่าสนใจ' },
      { criterionTh: 'ความสุภาพและถูกต้องของบทสนทนา', maxPoints: 5, descriptorTh: 'ใช้ Would you like some / Could I have / How much ถูก' },
      { criterionTh: 'การใช้ should และ play/go/do', maxPoints: 5, descriptorTh: 'หลัง should เป็น V.1 เพียวและเลือก play/go/do ถูก' },
      { criterionTh: 'การแสดงบทบาทสมมติและออกเสียง', maxPoints: 5, descriptorTh: 'น้ำเสียงเป็นธรรมชาติและมีส่วนร่วมทุกคนในกลุ่ม' },
    ],
  },

  // ================= A2 =================
  {
    id: 'proj-a2-1',
    cefrBand: 'A2',
    gradeTag: 'ม.2 (CEFR A2)',
    thaiStandards: ['ต 1.2', 'ต 1.3', 'ต 4.1'],
    relatedUnitNumbers: [306, 307, 14],
    durationLabel: '2 คาบ',
    groupingLabel: 'กลุ่ม 2–3 คน',
    title: 'Hometown Travel Brochure & Direction Guide',
    subtitle: 'ทำโบรชัวร์ท่องเที่ยวท้องถิ่น (ประวัติ Past Simple + วิธีเดินทาง + แผนเที่ยว Future)',
    realWorldGoalTh: 'สร้างสื่อแนะนำแหล่งท่องเที่ยวในจังหวัดเป็นภาษาอังกฤษครบทั้งประวัติ (V.2), วิธีเดินทาง/บอกทาง และแผนเที่ยววันหยุด',
    deliverableTh: 'โบรชัวร์ท่องเที่ยว 1 หน้า A4 พร้อมบทบรรยายมัคคุเทศก์น้อย 1 นาที',
    usefulLanguage: [
      { phrase: 'Last year, thousands of visitors went to...', meaningTh: 'ปีที่แล้ว นักท่องเที่ยวหลายพันคนไปเยือน...' },
      { phrase: 'You can get there by bus or on foot.', meaningTh: 'คุณสามารถไปที่นั่นโดยรถเมล์หรือเดินเท้าได้' },
      { phrase: 'Go straight for two blocks and turn right.', meaningTh: 'เดินตรงไปสองช่วงตึกแล้วเลี้ยวขวา' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'แนะนำสถานที่และประวัติ/ประสบการณ์ที่ผ่านมา (Past Simple)',
        instructionTh: 'เล่าจุดเด่นของสถานที่และเหตุการณ์เมื่อครั้งไปเยือนด้วย V.2 อย่างน้อย 3 คำ',
        starterEn: 'Welcome to ___! Last month, I visited this place and saw ___. We ate ___ and took photos.',
      },
      {
        stepNumber: 2,
        titleTh: 'วิธีเดินทางและบอกทาง (Transport & Directions)',
        instructionTh: 'ระบุวิธีเดินทาง (by.../on foot), ระยะเวลา (It takes...) และขั้นตอนบอกทาง',
        starterEn: 'How to get there: You can travel by ___. It takes about ___ minutes. First, go straight and turn ___.',
      },
      {
        stepNumber: 3,
        titleTh: 'แผนกิจกรรมแนะนำสำหรับนักท่องเที่ยว (Future Forms)',
        instructionTh: 'ชวนวางแผนด้วย be going to และ will',
        starterEn: 'Next weekend, you are going to love ___! I promise you will enjoy ',
      },
    ],
    rubric: [
      { criterionTh: 'เนื้อหาและข้อมูลแหล่งท่องเที่ยวท้องถิ่น', maxPoints: 5, descriptorTh: 'ข้อมูลชัดเจน น่าสนใจ เชื่อมโยงชุมชนจริง' },
      { criterionTh: 'ความถูกต้องของ Past Simple & Future Forms', maxPoints: 5, descriptorTh: 'ผัน V.2 ถูกและแยก will / be going to ได้แม่น' },
      { criterionTh: 'ความถูกต้องของคำบอกทางและยานพาหนะ', maxPoints: 5, descriptorTh: 'ใช้ on foot / by... / Go straight / Turn ถูกต้อง' },
      { criterionTh: 'การออกแบบโบรชัวร์และการนำเสนอ', maxPoints: 5, descriptorTh: 'จัดเลย์เอาต์อ่านง่ายและนำเสนออย่างมั่นใจ' },
    ],
  },
  {
    id: 'proj-a2-2',
    cefrBand: 'A2',
    gradeTag: 'ม.2 (CEFR A2)',
    thaiStandards: ['ต 1.3', 'ต 2.1', 'ต 4.1'],
    relatedUnitNumbers: [308, 306, 4],
    durationLabel: '1–2 คาบ',
    groupingLabel: 'รายบุคคล / คู่หู',
    title: 'My 3-Day Holiday Planner & Budget Board',
    subtitle: 'วางแผนทริปปิดเทอม 3 วันพร้อมงบประมาณ (ใช้ครบ will / be going to / be + V-ing)',
    realWorldGoalTh: 'ฝึกวางแผนชีวิตจริงและเลือกใช้ Future Forms ทั้ง 3 แบบ + Time Clause (When/Before + V.1) อย่างแม่นยำ',
    deliverableTh: 'ตารางแผนเที่ยว 3 วันพร้อมงบประมาณและประโยควางแผน 6 ประโยค',
    usefulLanguage: [
      { phrase: 'We are leaving at 7:00 a.m. on Saturday.', meaningTh: 'เราจะออกเดินทางเวลา 7 โมงเช้าวันเสาร์ (กำหนดแน่นอน)' },
      { phrase: 'We are going to visit the night market.', meaningTh: 'เราวางแผนจะไปเที่ยวตลาดกลางคืน' },
      { phrase: 'When we arrive, we will check in first.', meaningTh: 'เมื่อเราไปถึง เราจะเช็กอินก่อน' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'ปลายทางและกำหนดการเดินทางที่แน่นอน (Present Continuous)',
        instructionTh: 'ระบุวันเวลาออกเดินทางและวิธีเดินทางด้วย is/am/are + V-ing',
        starterEn: 'For the next holiday, we are traveling to ___. We are leaving at ___ on ___.',
      },
      {
        stepNumber: 2,
        titleTh: 'แผนกิจกรรมหลัก 3 วัน (be going to)',
        instructionTh: 'เขียนกิจกรรมที่ตั้งใจจะทำแต่ละวันด้วย be going to + V.1',
        starterEn: 'Day 1: We are going to ___. Day 2: We are going to ___. Day 3: We are going to ___.',
      },
      {
        stepNumber: 3,
        titleTh: 'คำคาดการณ์และเงื่อนไขเวลา (will + when/before + V.1)',
        instructionTh: 'แต่งประโยคคาดการณ์ด้วย I think... will... และประโยค When + V.1, ... will...',
        starterEn: 'When we arrive at ___, we will ___. I think this trip will be ___ because ',
      },
    ],
    rubric: [
      { criterionTh: 'ความสมเหตุสมผลของแผน 3 วันและงบประมาณ', maxPoints: 5, descriptorTh: 'ตารางเวลาและงบประมาณสอดคล้องกันจริง' },
      { criterionTh: 'แยกใช้ Future Forms ทั้ง 3 แบบถูกต้อง', maxPoints: 5, descriptorTh: 'be+V-ing (นัดเป๊ะ), going to (แผน), will (คาดเดา)' },
      { criterionTh: 'กฎ Time Clause (ห้ามใส่ will หลัง when/before)', maxPoints: 5, descriptorTh: 'ใช้ Present Simple หลัง when/before ได้แม่น' },
      { criterionTh: 'การนำเสนอและตอบคำถามเพื่อน', maxPoints: 5, descriptorTh: 'อธิบายเหตุผลของทริปและตอบคำถามได้ชัดเจน' },
    ],
  },

  // ================= B1 =================
  {
    id: 'proj-b1-1',
    cefrBand: 'B1',
    gradeTag: 'ม.3 (CEFR B1)',
    thaiStandards: ['ต 1.2', 'ต 1.3', 'ต 3.1'],
    relatedUnitNumbers: [310, 311, 312, 6],
    durationLabel: '2 คาบ',
    groupingLabel: 'กลุ่ม 3–4 คน',
    title: 'Green School Campaign & How-It-Is-Made Infographic',
    subtitle: 'แคมเปญรักษ์โลกในโรงเรียน (Passive Voice + Modal Rules + If-Clause Type 1)',
    realWorldGoalTh: 'สร้างอินโฟกราฟิกรณรงค์สิ่งแวดล้อมในโรงเรียน โดยบูรณาการ Passive Voice (กระบวนการรีไซเคิล), Modal Verbs (กฎข้อห้าม/ข้อแนะนำ) และ If-Clause (ผลลัพธ์หากร่วมมือ)',
    deliverableTh: 'อินโฟกราฟิกแคมเปญรักษ์โลก 1 หน้า + สปีชชวนเพื่อน 1 นาที',
    usefulLanguage: [
      { phrase: 'First, plastic bottles are washed and sorted by students.', meaningTh: 'ขั้นแรก ขวดพลาสติกจะถูกล้างและคัดแยกโดยนักเรียน' },
      { phrase: 'Students mustn’t throw batteries into regular bins.', meaningTh: 'นักเรียนห้ามทิ้งถ่านไฟฉายลงถังขยะทั่วไป' },
      { phrase: 'If everyone joins, our school will reduce waste by 40%.', meaningTh: 'ถ้าทุกคนร่วมมือ โรงเรียนจะลดขยะได้ 40%' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'กระบวนการรีไซเคิล/ลดขยะ 3 ขั้น (Passive Voice)',
        instructionTh: 'เขียนอธิบายขั้นตอนการจัดการขยะด้วย is/are + V.3 หรือ must be + V.3',
        starterEn: 'Step 1: Waste is separated into ___. Step 2: Plastic bottles are ___. Step 3: Clean items are sent to ___.',
      },
      {
        stepNumber: 2,
        titleTh: 'กฎแคมเปญรักษ์โลก 3 ข้อ (must / mustn’t / should)',
        instructionTh: 'กำหนดสิ่งที่ต้องทำ ห้ามทำ และควรทำ',
        starterEn: 'Campaign Rules: 1) Everyone must ___. 2) Students mustn’t ___. 3) We should ___.',
      },
      {
        stepNumber: 3,
        titleTh: 'แรงจูงใจและผลลัพธ์ที่คาดหวัง (If-Clause Type 1 & Unless)',
        instructionTh: 'เขียนประโยคเงื่อนไข 2 ข้อเพื่อกระตุ้นให้ทั้งโรงเรียนร่วมมือ',
        starterEn: 'If our school reduces single-use plastic, we will ___. Unless we act now, ',
      },
    ],
    rubric: [
      { criterionTh: 'แนวคิดแคมเปญที่นำไปใช้ได้จริงในโรงเรียน', maxPoints: 5, descriptorTh: 'แก้ปัญหาสิ่งแวดล้อมใกล้ตัวได้เป็นรูปธรรม' },
      { criterionTh: 'ความถูกต้องของ Passive Voice (be + V.3)', maxPoints: 5, descriptorTh: 'ใช้ครบทั้ง be และ V.3 ตามประธานเอกพจน์/พหูพจน์' },
      { criterionTh: 'ความถูกต้องของ Modal Verbs & If-Clause', maxPoints: 5, descriptorTh: 'แยก mustn’t/should และจับคู่ If Type 1 / Unless ถูก' },
      { criterionTh: 'พลังการสื่อสารและการออกแบบอินโฟกราฟิก', maxPoints: 5, descriptorTh: 'อ่านง่าย น่าสนใจ และพูดรณรงค์ได้มั่นใจ' },
    ],
  },
  {
    id: 'proj-b1-2',
    cefrBand: 'B1',
    gradeTag: 'ม.3 (CEFR B1)',
    thaiStandards: ['ต 1.2', 'ต 1.3', 'ต 4.1'],
    relatedUnitNumbers: [309, 24, 15],
    durationLabel: '2 คาบ',
    groupingLabel: 'คู่หู',
    title: 'Youth Role-Model Interview & Profile Article',
    subtitle: 'สัมภาษณ์บุคคลต้นแบบในโรงเรียน/ชุมชน แล้วเขียนบทความด้วย Present Perfect + Reported Speech',
    realWorldGoalTh: 'ฝึกตั้งคำถามสุภาพ (Indirect Questions), เล่าผลงานตั้งแต่อดีตถึงปัจจุบัน (Present Perfect) และสรุปบทสัมภาษณ์เป็นบทความภาษาอังกฤษ',
    deliverableTh: 'บทความสัมภาษณ์ "School Hero Profile" (120–150 คำ)',
    usefulLanguage: [
      { phrase: 'Could you tell me how long you have worked on this project?', meaningTh: 'ช่วยเล่าได้ไหมครับว่าทำโครงงานนี้มานานเท่าไรแล้ว?' },
      { phrase: 'She has volunteered at the library since Grade 7.', meaningTh: 'เธอเป็นอาสาสมัครห้องสมุดมาตั้งแต่ ม.1' },
      { phrase: 'He advised younger students not to give up.', meaningTh: 'เขาแนะนำรุ่นน้องไม่ให้ยอมแพ้' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'ชุดคำถามสัมภาษณ์สุภาพ 3 ข้อ (Indirect Questions & Have you ever...?)',
        instructionTh: 'ร่างคำถามที่สุภาพและเรียง S + V ถูกต้องหลัง Could you tell me...?',
        starterEn: 'Q1: Could you tell me why you chose ___?\nQ2: How long have you ___?\nQ3: What advice would you give to ___?',
      },
      {
        stepNumber: 2,
        titleTh: 'ย่อหน้าประวัติและผลงาน (Present Perfect + Past Simple)',
        instructionTh: 'ใช้ since / for เล่าความต่อเนื่อง และ V.2 เล่าเหตุการณ์สำคัญในอดีต',
        starterEn: '___ has been active in ___ since ___. Last year, he/she won ___ because ',
      },
      {
        stepNumber: 3,
        titleTh: 'สรุปข้อคิดจากบทสัมภาษณ์ (Reported Speech)',
        instructionTh: 'รายงานคำแนะนำของบุคคลต้นแบบด้วย said that / advised ... to / reminded ... not to',
        starterEn: 'During the interview, he/she said that ___. Finally, he/she advised students to ',
      },
    ],
    rubric: [
      { criterionTh: 'คุณภาพคำถามสัมภาษณ์และข้อมูลจริง', maxPoints: 5, descriptorTh: 'คำถามลึกซึ้ง สุภาพ และได้เรื่องราวสร้างแรงบันดาลใจ' },
      { criterionTh: 'แยกใช้ Present Perfect vs Past Simple', maxPoints: 5, descriptorTh: 'ใช้ since/for กับ have/has+V.3 และเวลาอดีตกับ V.2' },
      { criterionTh: 'ความถูกต้องของ Reported Speech', maxPoints: 5, descriptorTh: 'ถอย Tense และใช้โครงสร้าง advised/told + O + to V.1 ถูก' },
      { criterionTh: 'โครงสร้างบทความและความลื่นไหล', maxPoints: 5, descriptorTh: 'มีย่อหน้านำ เนื้อหา และสรุปชัดเจน' },
    ],
  },

  // ================= B2 (High School) =================
  {
    id: 'proj-b2-1',
    cefrBand: 'B2',
    gradeTag: 'ม.ปลาย / CEFR B2',
    thaiStandards: ['ต 1.3', 'ต 3.1', 'ต 4.2'],
    relatedUnitNumbers: [210, 314, 316, 208],
    durationLabel: '2–3 คาบ',
    groupingLabel: 'กลุ่ม 3–4 คน',
    title: 'Student Policy Whitepaper & Academic Debate Brief',
    subtitle: 'จัดทำเอกสารข้อเสนอนโยบายโรงเรียนระดับ B2 (PEEL + Subjunctive + Hedging + Concession)',
    realWorldGoalTh: 'สร้างเอกสารข้อเสนอเชิงนโยบายและบทอภิปรายระดับ B2 เรื่อง AI ในห้องเรียน, สิ่งแวดล้อม หรือสุขภาพจิตวัยรุ่น โดยใช้ภาษาวิชาการที่เป็นทางการและมีหลักฐานรองรับ',
    deliverableTh: 'เอกสาร Policy Brief 1 หน้า (180–250 คำ) + การอภิปรายโต้แย้ง 3 นาที',
    usefulLanguage: [
      { phrase: 'While it is true that..., evidence suggests that...', meaningTh: 'แม้จะเป็นความจริงที่... แต่หลักฐานชี้ว่า...' },
      { phrase: 'It is essential that the school establish clear guidelines.', meaningTh: 'จำเป็นอย่างยิ่งที่โรงเรียนต้องกำหนดแนวทางที่ชัดเจน' },
      { phrase: 'Not only would this policy reduce stress, but it would also improve learning.', meaningTh: 'ไม่เพียงแต่นโยบายนี้จะลดความเครียด แต่ยังพัฒนาการเรียนรู้ด้วย' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'วิเคราะห์ปัญหาและมุมมองสองด้าน (Concession + Hedging)',
        instructionTh: 'ระบุปัญหาพร้อมใช้ Whereas / Despite และคำ Hedging อย่างน้อย 2 คำ (tend to, may, appears to)',
        starterEn: 'Despite growing access to ___, research suggests that students tend to face ___. Whereas some argue that ___, ',
      },
      {
        stepNumber: 2,
        titleTh: 'ข้อเสนอนโยบาย 2 ข้อด้วย Subjunctive Mood & Passive',
        instructionTh: 'ใช้ It is essential that... / We recommend that... + V.inf / be + V.3',
        starterEn: 'First, it is essential that our school provide ___. Furthermore, we recommend that guidelines be reviewed every ',
      },
      {
        stepNumber: 3,
        titleTh: 'สรุปผลกระทบเชิงบวกด้วย Negative Inversion & Future Perfect',
        instructionTh: 'ปิดท้ายอย่างทรงพลังด้วย Not only ... but also และ By next year, ... will have + V.3',
        starterEn: 'Not only will this initiative support ___, but it will also encourage ___. By the end of the academic year, we will have ',
      },
    ],
    rubric: [
      { criterionTh: 'ความลึกซึ้งของเหตุผลและหลักฐานประกอบ', maxPoints: 5, descriptorTh: 'วิเคราะห์สมดุลทั้งข้อดี-ข้อจำกัด ไม่เหมารวม' },
      { criterionTh: 'ระดับภาษาวิชาการ B2 (Formal Register & Hedging)', maxPoints: 5, descriptorTh: 'ไม่มีคำย่อ/ภาษาพูด และใช้ Hedging ได้เป็นธรรมชาติ' },
      { criterionTh: 'ความแม่นยำโครงสร้าง B2 (Subjunctive/Inversion/Connectors)', maxPoints: 5, descriptorTh: 'ใช้โครงสร้างขั้นสูงได้อย่างถูกต้องอย่างน้อย 3 จุด' },
      { criterionTh: 'การอภิปรายโต้ตอบและตอบข้อซักถาม', maxPoints: 5, descriptorTh: 'รับฟังข้อโต้แย้งและหักล้างอย่างมีหลักการ' },
    ],
  },
  {
    id: 'proj-b2-2',
    cefrBand: 'B2',
    gradeTag: 'ม.ปลาย / CEFR B2',
    thaiStandards: ['ต 1.2', 'ต 1.3', 'ต 4.1', 'ต 4.2'],
    relatedUnitNumbers: [204, 205, 313, 315],
    durationLabel: '2 คาบ',
    groupingLabel: 'รายบุคคล / คู่หู',
    title: 'University Scholarship Portfolio & STAR Interview Kit',
    subtitle: 'ชุดเตรียมสอบสัมภาษณ์ทุน/TCAS รอบ Portfolio (STAR Method + 12 Tenses + Mixed Conditionals)',
    realWorldGoalTh: 'สร้าง Statement of Purpose สั้นและสคริปต์ตอบคำถามสัมภาษณ์ทุน/มหาวิทยาลัยด้วยโครงสร้าง STAR และไวยากรณ์ระดับ B2',
    deliverableTh: 'Statement of Purpose (150 คำ) + บทตอบสัมภาษณ์ STAR 1 เรื่อง + บันทึกการซ้อมพูด',
    usefulLanguage: [
      { phrase: 'Had I not joined the robotics club, I would not be applying for engineering today.', meaningTh: 'หากฉันไม่ได้เข้าชมรมหุ่นยนต์ วันนี้ฉันคงไม่ได้สมัครวิศวกรรมศาสตร์' },
      { phrase: 'By the time I graduate, I will have developed strong research skills.', meaningTh: 'กว่าฉันจะเรียนจบ ฉันจะได้พัฒนาทักษะวิจัยอย่างแข็งแกร่งแล้ว' },
      { phrase: 'Looking back, I realized I should have delegated tasks earlier.', meaningTh: 'มองย้อนกลับไป ฉันตระหนักว่าน่าจะแบ่งงานเร็วกว่านี้' },
    ],
    milestones: [
      {
        stepNumber: 1,
        titleTh: 'เล่าจุดเปลี่ยนสำคัญด้วย STAR Method (Narrative Tenses)',
        instructionTh: 'เขียน Situation → Task → Action → Result โดยใช้ Past Simple/Cont./Perfect',
        starterEn: 'Last year, while our team was preparing for ___, we faced an unexpected challenge. Having analyzed the problem, I took the initiative to ',
      },
      {
        stepNumber: 2,
        titleTh: 'ถอดบทเรียนด้วย Past Modals / Mixed Conditional',
        instructionTh: 'สะท้อนสิ่งที่เรียนรู้ด้วย should have + V.3 หรือ If I had (not)..., I would ... now',
        starterEn: 'Looking back, I realized that we should have ___. If I had not experienced that setback, I would not be so confident in ___ today.',
      },
      {
        stepNumber: 3,
        titleTh: 'วิสัยทัศน์อนาคตด้วย Future Perfect',
        instructionTh: 'ปิดท้ายเป้าหมายในมหาวิทยาลัยและอาชีพด้วย By the time..., I will have + V.3',
        starterEn: 'By the time I complete my degree, I will have contributed to ___ and hope to ',
      },
    ],
    rubric: [
      { criterionTh: 'ความชัดเจนและสมจริงของโครงสร้าง STAR', maxPoints: 5, descriptorTh: 'ครบทั้งสถานการณ์ หน้าที่ การลงมือทำ และผลลัพธ์วัดได้' },
      { criterionTh: 'ความถูกต้องของไวยากรณ์ B2 (Tenses/Conditionals/Modals)', maxPoints: 5, descriptorTh: 'ใช้โครงสร้างซับซ้อนสื่อความหมายได้แม่นยำ' },
      { criterionTh: 'ความเหมาะสมของคำศัพท์ระดับวิชาการ/สัมภาษณ์', maxPoints: 5, descriptorTh: 'เลือกคำศัพท์เชิงบวกและเป็นมืออาชีพ' },
      { criterionTh: 'การซ้อมพูดสัมภาษณ์และคุมจังหวะเสียง', maxPoints: 5, descriptorTh: 'สบตา พูดชัดเจน ไม่ท่องเป็นหุ่นยนต์' },
    ],
  },
];
