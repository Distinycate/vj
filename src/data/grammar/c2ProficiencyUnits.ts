// BOOK PART 7 SUMMIT UNITS (ภาคที่ 7: ระดับเชี่ยวชาญสูงสุด เตรียมสอบ CEFR C2 Proficiency — บทที่ 49, 50, 51)
// อ้างอิง Cambridge English Grammar Profile (C2), Cambridge C2 Proficiency (CPE) Syllabus,
// และ Council of Europe CEFR Companion Volume (2020) ระดับ C2

import type {
  DualModeLessonPlan,
  EssentialVocabItem,
  GrammarTeachingUnit,
  TeachingQuestionSlide,
} from './types.ts';
import { makeSingleTopicPlan as buildCompactPlan } from './singleTopicHelper.ts';

function makeC2Question(input: {
  id: string;
  questionNumber: number;
  sourceTag: string;
  prompt: string;
  promptTranslation: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  clueText: string;
  howToApproach: string[];
  mustKnowRule: string;
  essentialVocab: EssentialVocabItem[];
  explanation: string;
  choiceBreakdowns: [string, string, string, string];
}): TeachingQuestionSlide {
  const eliminatedIndices = ([0, 1, 2, 3] as const)
    .filter((idx) => idx !== input.correctIndex)
    .slice(0, 2);
  return {
    ...input,
    eliminatedIndices,
    eliminationReason: `ตัดตัวเลือกที่ไม่สอดคล้องกับโครงสร้างระดับ C2 “${input.mustKnowRule}” และจุดสังเกต “${input.clueText}”`,
    keyTakeaway: input.mustKnowRule,
    teacherScript: `วิเคราะห์ความละเอียดเชิงโครงสร้างและน้ำเสียงจากจุดสังเกต “${input.clueText}” ก่อนตัดสินใจเลือกคำตอบระดับ C2`,
  };
}

function makeC2Plan(p: {
  unitNumber: number;
  cheatSheetId: string;
  hookPrompt: string;
  quickCheckQuestions: string[];
  focusSlideHint: string;
  notebookSummaryTarget: string;
  productionGoal: string;
  peerCheckPrompt: string;
  exitTicketPrompt: string;
  summaryTakeaway: string;
}): DualModeLessonPlan {
  const plan = buildCompactPlan({
    recommendedCheatSheetId: p.cheatSheetId,
    warmUpHook: p.hookPrompt,
    warmUpChecks: p.quickCheckQuestions,
    presentTarget: p.notebookSummaryTarget,
    practiceSystemRef: '/challenge/textbook',
    practiceTaskTitle: `ฝึกทักษะระดับ CEFR C2 Proficiency (บทที่ ${p.unitNumber - 552})`,
    practiceSteps: [
      'ศึกษาตัวอย่างวิธีคิดทีละก้าวและโจทย์ Key Word Transformation ในบทเรียนก่อนลงมือทำข้อสอบ',
      'วิเคราะห์เหตุผลของตัวเลือกทั้ง 4 ข้อเพื่อแยกความต่างระดับน้ำเสียงและคำคู่ธรรมชาติ (Lexico-Grammar)',
    ],
    productionGoal: p.productionGoal,
    productionSteps: [p.productionGoal, p.peerCheckPrompt],
    productionDeliverable: 'งานเขียน/พูดระดับ C2 Proficiency ที่กระชับ แม่นยำ และมีชั้นเชิงทางภาษา',
    exitTicketPrompt: p.exitTicketPrompt,
    summaryTakeaway: p.summaryTakeaway,
    tblTaskType: 'problem_solving',
    realWorldContext: 'การเตรียมสอบ Cambridge C2 Proficiency (CPE), IELTS 8.5–9.0 และงานวิชาการ/การทูตระดับสากล',
    usefulLanguage: [
      { phrase: 'Be that as it may...', meaning: 'ถึงกระนั้นก็ตาม / แม้จะเป็นเช่นนั้น...' },
      { phrase: 'Suffice it to say...', meaning: 'กล่าวเพียงสั้นๆ ก็พอจะเข้าใจได้ว่า...' },
    ],
  });
  return {
    ...plan,
    twoW3P: {
      ...plan.twoW3P,
      present: { ...plan.twoW3P.present, focusSlideHint: p.focusSlideHint },
      production: { ...plan.twoW3P.production, peerCheckPrompt: p.peerCheckPrompt },
    },
  };
}

export const C2_PROFICIENCY_UNITS: GrammarTeachingUnit[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 601 (บทที่ 49 ของหนังสือ): ไวยากรณ์ระดับ C2 เชิงวาทศิลป์และกระชับความ
  // ═══════════════════════════════════════════════════════════════════════════
  {
    unitNumber: 601,
    id: 'c2-601-absolute-clauses-locative-inversion-concession',
    title: 'บทที่ 49 [CEFR C2]: ไวยากรณ์ระดับเชี่ยวชาญสูงสุด — อนุประโยคย่อสัมบูรณ์, การสลับตำแหน่งเชิงสถานที่ และโครงสร้างยอมรับขัดแย้งขั้นสูง',
    subtitle: 'คุมจังหวะภาษาให้กระชับ คมคาย และมีน้ำหนักเชิงวาทศิลป์ตามเกณฑ์ Cambridge English Grammar Profile ระดับ C2',
    gradeLevel: 'CEFR_C2',
    gradeLabel: 'ภาคที่ 7 — เชี่ยวชาญสูงสุด (CEFR C2)',
    category: 'structures',
    categoryLabel: 'วาทศิลป์และโครงสร้างระดับ C2',
    durationMinutes: 55,
    cefrBand: 'C2',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 3.1', 'ต 4.2'],
    targetSkills: ['reading', 'writing', 'speaking'],
    l1InterferenceFocus: [
      'ผู้เรียนระดับสูงมักเขียนประโยคซ้อนยาวเหยียดหลายชั้นแทนที่จะย่อให้กระชับด้วยอนุประโยคสัมบูรณ์ (Absolute Clauses)',
      'สับสนลำดับคำในโครงสร้างยอมรับขัดแย้งขั้นสูง เช่น Much as I admire..., Try as he might..., Difficult though it was...',
    ],
    onetPartFocus: 'เตรียมสอบ CEFR C2 (Cambridge CPE / IELTS 8.5–9.0) — การย่อความและคุมจังหวะประโยคระดับเจ้าของภาษา',
    goldenTrick:
      '3 อาวุธไวยากรณ์ระดับ C2: 1) ย่อเงื่อนไข/เหตุผลที่มีประธานคนละตัวด้วย Absolute Clause (Weather permitting, / All things considered,)  2) สลับสถานที่ขึ้นหน้าเพื่อสร้างภาพเล่าเรื่อง (In the doorway stood the dean.)  3) ยอมรับก่อนแย้งอย่างมีชั้นเชิงด้วย [คำคุณศัพท์/กริยา] + as / though + ประธาน + กริยา (Much as I admire..., Try as she might...)',
    overview:
      'ที่ระดับ CEFR C2 ไวยากรณ์ไม่ใช่แค่เรื่อง "ถูกหรือผิด" แต่คือ "ความกระชับ จังหวะการไหลของข้อมูล และพลังเชิงวาทศิลป์" บทที่ 49 เจาะลึก 3 โครงสร้างมาตรฐานของ English Grammar Profile ระดับ C2 ได้แก่ อนุประโยคย่อสัมบูรณ์ (Absolute & Perfect Participle Clauses), การสลับตำแหน่งเชิงสถานที่ (Locative Inversion) และโครงสร้างยอมรับขัดแย้งขั้นสูง (Fronted Concessive Structures)',
    conceptSlides: [
      {
        slideTitle: '1. อนุประโยคย่อสัมบูรณ์ (Absolute Clauses) & Perfect Participle Passive — ย่อความให้คมระดับ C2',
        keyFormula:
          '[ประธานอิสระตัวที่ 1] + [กริยาเติม -ing / กริยาช่องที่ 3 / คำคุณศัพท์], [ประโยคหลักที่มีประธานตัวที่ 2]  |  Having been + กริยาช่องที่ 3, ประธาน + กริยาหลัก',
        thaiContrastIntro:
          'ในระดับ B2 เรารู้จักการย่ออนุประโยคเมื่อทั้งสองท่อนมี "ประธานตัวเดียวกัน" (เช่น Seeing the rain, we stayed inside.) แต่ในบทความระดับ C2 อย่าง The Economist หรือรายงานวิจัยระดับสูง เจ้าของภาษามักย่อท่อนหน้าแม้ทั้งสองท่อนจะมี **"ประธานคนละตัวกัน"** โดยคงประธานตัวที่ 1 ไว้ข้างหน้าคู่กับรูปกริยาเติม -ing หรือช่องที่ 3 เรียกว่า **Absolute Clause** เช่น "Weather permitting, the festival will begin at dusk." (หากอากาศเอื้ออำนวย เทศกาลจะเริ่มตอนพลบค่ำ)',
        thaiVsEnglishPairs: [
          {
            thaiHabit: 'เขียนประโยคเงื่อนไข/เหตุผลเต็มรูปแบบยาวๆ ซ้ำเดิมทุกย่อหน้า (If the weather permits..., Because all things are considered...)',
            wrongLiteral: 'If all things are considered, and because the budget was approved, we proceeded. (ถูกแต่ยืดเยื้อระดับ B1)',
            correctEnglish: 'All things considered, and with the budget finally approved, the committee proceeded without delay.',
            explanation: 'Absolute Clause ยุบคำเชื่อมและกริยาช่วยที่เยิ่นเย้อออก ทำให้ภาษาแน่น กระชับ และเป็นมืออาชีพระดับ C2',
          },
          {
            thaiHabit: 'เผลอใช้ Having + กริยาช่องที่ 3 เมื่อประธานเป็นฝ่าย "ถูกกระทำ"',
            wrongLiteral: 'Having briefed thoroughly on the findings, the spokesperson answered calmly.',
            correctEnglish: 'Having been thoroughly briefed on the findings, the spokesperson answered every question calmly.',
            explanation: 'โฆษกเป็นฝ่าย "ได้รับข้อมูลสรุป" (ถูกกระทำก่อนแล้วจึงตอบ) ต้องใช้รูปสมบูรณ์ถูกกระทำ: Having been + กริยาช่องที่ 3',
          },
        ],
        bulletPoints: [
          '【Absolute Clause (ประธานอิสระ + -ing / ช่อง 3)】 ตัวอย่างที่พบมากในงานเขียนและข้อสอบ C2: Weather permitting (หากอากาศเป็นใจ), Time permitting (หากเวลาอำนวย), All things considered (เมื่อพิจารณาทุกด้านแล้ว), That being said (ถึงอย่างนั้นก็ตาม), The negotiations having collapsed (เมื่อการเจรจาล่มลง)',
          '【การใช้ With + ประธานอิสระ + ส่วนขยาย】 เช่น "With global temperatures rising steadily, coastal cities face urgent choices." — ใช้เปิดประโยควิเคราะห์ในเรียงความ C2 ได้อย่างยอดเยี่ยม',
          '【Perfect Participle (Having + ช่อง 3 / Having been + ช่อง 3)】 เน้นชัดว่าเหตุการณ์ที่ 1 "เสร็จสมบูรณ์ก่อน" เหตุการณ์หลักจึงตามมา',
        ],
        signalTable: [
          {
            categoryBadge: 'Absolute Clauses ยอดนิยมในระดับ C2',
            colorTheme: 'blue',
            signal: 'Weather permitting • All things considered • That being said • Everything else being equal',
            ruleOrMeaning: 'ทำหน้าที่เป็นท่อนเปิดประโยคที่กระชับและมีน้ำหนักเชิงวิเคราะห์ ไม่ต้องใส่ if/because ยืดยาว',
            example: 'All things considered, the bilingual textbook represents a decisive leap in learner autonomy.',
            exampleTranslation: 'เมื่อพิจารณาทุกองค์ประกอบแล้ว หนังสือเรียนสองภาษาเล่มนี้ถือเป็นก้าวกระโดดสำคัญสู่การเรียนรู้ด้วยตนเอง',
            extraExamples: [
              {
                sentence: 'Weather permitting, the open-air symphony will take place in the historic park tonight.',
                translation: 'หากสภาพอากาศเอื้ออำนวย การแสดงซิมโฟนีกลางแจ้งจะจัดขึ้นในสวนประวัติศาสตร์คืนนี้',
                note: 'Weather กับ the open-air symphony เป็นประธานคนละตัวกัน จึงคงคำว่า Weather ไว้หน้า permitting',
              },
            ],
          },
          {
            categoryBadge: 'Locative Inversion & Fronted Concession',
            colorTheme: 'purple',
            signal: 'Locative: [สถานที่ต้นประโยค] + กริยาแท้ + ประธาน (In the doorway stood...) | Concession: [คำคุณศัพท์/กริยา] + as/though + ประธาน + กริยา',
            ruleOrMeaning: '1) สลับสถานที่ขึ้นหน้าเพื่อคุมโฟกัสภาพ (ใช้กับกริยาบอกตำแหน่ง/การเคลื่อนที่ เช่น stand, lie, sit, come, emerge และประธานต้องเป็นคำนาม ไม่ใช่คำสรรพนาม!)  2) ยกคำคุณศัพท์หรือกริยาขึ้นหน้า as/though เพื่อแสดงความขัดแย้งอย่างมีชั้นเชิง',
            example: 'Much as I admire the elegance of traditional grammar books, they rarely address Thai learners’ specific hurdles.',
            exampleTranslation: 'แม้ฉันจะชื่นชมความประณีตของตำราไวยากรณ์แบบดั้งเดิมมากเพียงใด แต่มันก็แทบไม่เคยแก้จุดติดขัดเฉพาะของคนไทยเลย',
            extraExamples: [
              {
                sentence: 'Try as he might, the candidate could not recall the exact legal term during the debate.',
                translation: 'แม้เขาจะพยายามสักเพียงใด ผู้เข้าสอบก็ไม่อาจนึกศัพท์กฎหมายคำนั้นออกระหว่างการโต้วาทีได้',
                note: 'โครงสร้าง C2 คลาสสิก: กริยาช่องที่ 1 รูปเดิม + as + ประธาน + might / may / could',
              },
              {
                sentence: 'Beneath the seemingly simple surface of Thai syntax lies a rich system of context and tone.',
                translation: 'ภายใต้พื้นผิวที่ดูเหมือนเรียบง่ายของไวยากรณ์ไทย ซ่อนไว้ซึ่งระบบบริบทและน้ำเสียงอันลึกซึ้ง',
                note: 'Locative Inversion (Beneath ... lies + ประธานคำนามยาว) สร้างจังหวะงานเขียนเชิงวิชาการและวรรณศิลป์ระดับ C2',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'ใช้ Locative Inversion เมื่อประธานเป็นคำสรรพนามสั้นๆ เช่น "Into the room walked he." (ผิดธรรมชาติภาษาอังกฤษ!)',
          howToFix: 'กฎสำคัญของ Locative Inversion: ถ้าประธานเป็น "คำสรรพนาม" (he, she, it, they) ห้ามสลับ! ให้เรียงปกติว่า "Into the room he walked." จะสลับได้เมื่อประธานเป็น "คำนาม" เท่านั้น (Into the room walked the visiting professor.)',
        },
        teacherScript:
          'เปรียบเทียบ 2 ประโยคให้เห็นพลังวาทศิลป์: "Although it was difficult, she finished the thesis." (B1) vs "Daunting though the research was, she saw the thesis through to completion." (C2)',
      },
      {
        slideTitle: '2. คลังตัวอย่างระดับ C2 ไล่ระดับ & ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)',
        keyFormula: 'เปลี่ยนประโยคระดับ B2 → C2 ด้วย 3 เครื่องมือ: 1) ย่อเป็น Absolute Clause  2) ยกคำคุณศัพท์/กริยาขึ้นหน้า as/though  3) สลับสถานที่ขึ้นหน้าเพื่อจัดจังหวะข้อมูล',
        bulletPoints: [
          '【หลักการ Information Flow ระดับ C2】 เจ้าของภาษาจัดข้อมูลที่ "รู้แล้ว (Given)" ไว้ต้นประโยค และวางข้อมูลที่ "ใหม่และยาว (New/Heavy)" ไว้ท้ายประโยค นี่คือเหตุผลที่ Locative Inversion และ Absolute Clause ทำให้งานเขียนอ่านลื่นไหลอย่างน่าทึ่ง',
          '【ข้อควรจำเรื่องโครงสร้างคำนามหน้า as/though】 เมื่อยกคำนามขึ้นหน้า as/though ห้ามใส่ a/an นำหน้าคำนามนั้น! เช่น "Brilliant scholar though she is..." (ไม่ใส่ A brilliant scholar though...)',
          '【สำนวนเชื่อมระดับ C2 ที่ควรมีติดตัว】 Be that as it may (ถึงกระนั้นก็ตาม), Strange as it may seem (แม้จะฟังดูแปลก), Come what may (ไม่ว่าจะเกิดอะไรขึ้นก็ตาม)',
        ],
        signalTable: [
          {
            categoryBadge: 'คำนามหน้า though/as (ตัด a/an ทิ้ง!)',
            colorTheme: 'emerald',
            signal: '[คำนามไม่มี a/an] + though / as + ประธาน + is/was',
            ruleOrMeaning: 'ข้อสอบ Cambridge C2 ชอบออกจุดนี้มาก: ต้องตัด a/an หน้าคำนามที่ยกขึ้นมาข้างหน้าออกเสมอ',
            example: 'Skilled linguist though he is, he still consults native corpora before publishing.',
            exampleTranslation: 'แม้เขาจะเป็นนักภาษาศาสตร์ผู้เชี่ยวชาญเพียงใด เขาก็ยังคงตรวจสอบคลังข้อมูลเจ้าของภาษาก่อนตีพิมพ์เสมอ',
          },
        ],
        gradedExamples: [
          {
            level: 'basic',
            sentence: 'Time permitting, we will hold an open Q&A session after the keynote speech.',
            translation: 'หากเวลาอำนวย พวกเราจะเปิดช่วงถาม–ตอบหลังการบรรยายหลัก',
            note: 'Absolute Clause ที่ใช้ได้จริงทั้งในการประชุมและการนำเสนอ',
          },
          {
            level: 'intermediate',
            sentence: 'Having been repeatedly revised based on classroom evidence, the curriculum now guides learners seamlessly from A–Z to C2.',
            translation: 'หลังจากได้รับการปรับปรุงซ้ำหลายรอบตามหลักฐานจากห้องเรียนจริง หลักสูตรนี้จึงนำพาผู้เรียนจาก A–Z สู่ C2 ได้อย่างราบรื่น',
            note: 'Perfect Participle Passive (Having been + ช่อง 3) แสดงลำดับเหตุการณ์และการถูกกระทำครบถ้วน',
          },
          {
            level: 'intermediate',
            sentence: 'Exhausted though the debate team was, they fielded every hostile question with composure.',
            translation: 'แม้ทีมโต้วาทีจะเหนื่อยล้าเพียงใด พวกเขาก็รับมือกับทุกคำถามที่ดุดันได้อย่างสุขุมเยือกเย็น',
            note: 'Fronted Adjective + though + ประธาน + กริยา',
          },
          {
            level: 'applied',
            sentence: 'Be that as it may, at the heart of every lasting language reform lies a commitment to clear pedagogy.',
            translation: 'ถึงกระนั้นก็ตาม หัวใจของการปฏิรูปภาษาที่ยั่งยืนทุกครั้งล้วนตั้งอยู่บนความมุ่งมั่นต่อวิธีสอนที่ชัดเจน',
            note: 'ระดับ C2 เต็มรูปแบบ: ผสาน Fixed Concession (Be that as it may) เข้ากับ Locative Inversion (at the heart ... lies ...)',
          },
        ],
        workedExamples: [
          {
            title: 'ตัวอย่างวิธีคิดที่ 1: แปลงประโยคขัดแย้งเป็นโครงสร้างระดับ C2 (Key Word: THOUGH)',
            thaiPrompt: 'โจทย์ CPE Style: แปลง "Although she is a gifted novelist, she rarely gives interviews." โดยใช้คำว่า THOUGH และตัดคำว่า Although ออก',
            steps: [
              'ขั้นที่ 1 — ยกกลุ่มคำนาม "gifted novelist" มาวางไว้หน้าสุดของประโยค',
              'ขั้นที่ 2 — กฎเหล็ก C2: ตัดคำว่า "a" หน้าคำนามออก! → เหลือ "Gifted novelist"',
              'ขั้นที่ 3 — ตามด้วย though + ประธาน + กริยา → "Gifted novelist though she is, she rarely gives interviews."',
            ],
            finalAnswer: 'Gifted novelist though she is, she rarely gives interviews.',
            takeaway: 'ยกคำนามมาหน้า though/as ต้องตัด a/an ออกเสมอ!',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 2: แปลง "No matter how hard he tried..." เป็นโครงสร้าง Try as he might',
            thaiPrompt: 'โจทย์: แปลง "No matter how hard he tried, he could not hide his disappointment." ให้กระชับระดับ C2',
            steps: [
              'ขั้นที่ 1 — ดึงกริยาช่องที่ 1 รูปเดิม (Try) ขึ้นหน้าสุด',
              'ขั้นที่ 2 — ตามด้วย as + ประธาน + might (เพราะเล่าเรื่องอดีตจึงใช้ might แทน may)',
              'ขั้นที่ 3 — เชื่อมเข้ากับประโยคหลัก → Try as he might, he could not hide his disappointment.',
            ],
            finalAnswer: 'Try as he might, he could not hide his disappointment.',
            takeaway: 'กริยาช่องที่ 1 รูปเดิม + as + ประธาน + may/might = แม้จะพยายามสักเท่าไรก็ตาม',
          },
        ],
        commonTrap: {
          trap: 'ใส่ "a" ไว้หน้าคำนามในโครงสร้าง Fronted Concession เช่น "A brave leader though she was..."',
          howToFix: 'ตัด a/an ออกเสมอเมื่อคำนามขึ้นต้นหน้า though/as: "Brave leader though she was..."',
        },
        teacherScript:
          'ให้ผู้เรียนฝึกเขียนประโยคเปิดย่อหน้าเรียงความ C2 1 ประโยคโดยเลือกใช้โครงสร้างใดก็ได้จาก 3 แบบในบทนี้',
      },
    ],
    practiceQuestions: [
      makeC2Question({
        id: 'u601-p1',
        questionNumber: 1,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 49 ข้อที่ 1',
        prompt: '______ the committee might, they could not reach a unanimous verdict before midnight.',
        promptTranslation: 'แม้คณะกรรมการจะพยายามถกเถียงสักเพียงใด พวกเขาก็ไม่อาจได้มติเอกฉันท์ก่อนเที่ยงคืน',
        choices: ['Tried as', 'Try as', 'Trying though', 'Although try'],
        correctIndex: 1,
        clueText: 'โครงสร้างยอมรับขัดแย้งระดับ C2: กริยาช่องที่ 1 รูปเดิม + as + ประธาน + might',
        howToApproach: ['เห็น "... the committee might," → เป็นโครงสร้าง Try/Argue + as + ประธาน + might', 'ต้องใช้กริยาช่องที่ 1 รูปเดิมขึ้นต้นเสมอ: Try as'],
        mustKnowRule: 'กริยาช่องที่ 1 รูปเดิม + as + ประธาน + may/might = แม้จะ...เพียงใดก็ตาม',
        essentialVocab: [{ term: 'unanimous verdict', partOfSpeech: 'กลุ่มคำนาม', meaning: 'มติ/คำตัดสินที่เป็นเอกฉันท์' }],
        explanation: 'ตอบ B (Try as) เพราะโครงสร้างนี้บังคับใช้กริยาช่องที่ 1 รูปเดิมวางหน้า as + ประธาน + might',
        choiceBreakdowns: [
          'ผิด เพราะต้องใช้กริยาช่องที่ 1 รูปเดิม ไม่ใช่ Tried',
          'ถูกต้อง! Try as the committee might...',
          'ผิด โครงสร้างนี้ไม่ใช้กริยาเติม -ing ขึ้นต้น',
          'ผิด เพราะหลัง Although ต้องตามด้วยประโยคเต็ม',
        ],
      }),
      makeC2Question({
        id: 'u601-p2',
        questionNumber: 2,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 49 ข้อที่ 2',
        prompt: '______, the outdoor cultural showcase will begin promptly at six o’clock.',
        promptTranslation: 'หากสภาพอากาศเอื้ออำนวย งานแสดงวัฒนธรรมกลางแจ้งจะเริ่มตรงเวลาหกโมงเย็น',
        choices: ['Weather permits', 'Weather permitting', 'Permitted weather', 'If weather permitting'],
        correctIndex: 1,
        clueText: 'ต้องการ Absolute Clause ที่ประธานอิสระ (Weather) ทำกริยาเอง (อำนวย)',
        howToApproach: ['Absolute Clause ใช้ [ประธานอิสระ + กริยาเติม -ing] โดยไม่มีคำเชื่อม If', 'Weather permitting เป็นสำนวนมาตรฐานระดับ C2'],
        mustKnowRule: 'Absolute Clause: [ประธานอิสระ] + [กริยาเติม -ing / ช่อง 3] (ไม่มีคำเชื่อม If/Because)',
        essentialVocab: [{ term: 'promptly', partOfSpeech: 'คำกริยาวิเศษณ์', meaning: 'อย่างตรงเวลา, ทันที' }],
        explanation: 'ตอบ B (Weather permitting) เพราะเป็นรูป Absolute Clause มาตรฐานที่กระชับและถูกต้อง',
        choiceBreakdowns: [
          'ผิด เพราะขาดคำเชื่อม If ทำให้กลายเป็น Comma Splice',
          'ถูกต้อง! Weather permitting = หากอากาศเอื้ออำนวย',
          'ผิด เพราะอากาศเป็นฝ่ายเอื้ออำนวย (Active) ไม่ใช่ถูกอนุญาต',
          'ผิด เพราะห้ามใส่ If ซ้อนกับรูป -ing แบบนี้',
        ],
      }),
      makeC2Question({
        id: 'u601-p3',
        questionNumber: 3,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 49 ข้อที่ 3',
        prompt: '______ though she is, she still revises every lecture slide after listening to student feedback.',
        promptTranslation: 'แม้เธอจะเป็นศาสตราจารย์ผู้มากประสบการณ์เพียงใด เธอก็ยังคงปรับปรุงสไลด์สอนทุกครั้งหลังรับฟังเสียงสะท้อนของนักศึกษา',
        choices: ['A seasoned professor', 'Seasoned professor', 'The seasoned professor', 'Being a seasoned professor'],
        correctIndex: 1,
        clueText: 'คำนามที่ยกขึ้นหน้า though / as ในโครงสร้างยอมรับขัดแย้งระดับ C2 ต้องตัด a/an/the ออก',
        howToApproach: ['สังเกต "... though she is," → กฎเหล็ก C2 คือตัด article หน้าคำนามที่ยกขึ้นต้นออกเสมอ'],
        mustKnowRule: '[คำนามไม่มี a/an/the] + though/as + ประธาน + is/was',
        essentialVocab: [{ term: 'seasoned', partOfSpeech: 'คำคุณศัพท์', meaning: 'ช่ำชอง, มากประสบการณ์' }],
        explanation: 'ตอบ B (Seasoned professor) เพราะโครงสร้าง [คำนาม + though + ประธาน + be] บังคับละคำนำหน้านาม a/an',
        choiceBreakdowns: [
          'ผิด เพราะห้ามใส่ a หน้าคำนามในโครงสร้างนี้',
          'ถูกต้อง! ละ a ออกเป็น Seasoned professor though she is',
          'ผิด เพราะห้ามใส่ the ในโครงสร้างนี้',
          'ผิด โครงสร้างนี้ไม่ใส่ Being นำหน้า',
        ],
      }),
      makeC2Question({
        id: 'u601-p4',
        questionNumber: 4,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 49 ข้อที่ 4',
        prompt: '______ on the archival manuscripts for a decade, the historian finally published her groundbreaking study.',
        promptTranslation: 'หลังจากทุ่มเททำงานกับเอกสารโบราณมาตลอดสิบปี นักประวัติศาสตร์ก็ตีพิมพ์งานวิจัยบุกเบิกของเธอในที่สุด',
        choices: ['Having been worked', 'Having worked', 'Worked', 'Been working'],
        correctIndex: 1,
        clueText: 'ประธานหลังลูกน้ำคือ "the historian" ซึ่งเป็นผู้ลงมือทำวิจัยเองก่อนจะตีพิมพ์',
        howToApproach: ['เหตุการณ์เกิดเสร็จก่อน (มาสิบปีแล้ว) + ประธานทำเอง (Active) → ใช้ Having + กริยาช่องที่ 3 (Having worked)'],
        mustKnowRule: 'Having + กริยาช่องที่ 3 = ทำเสร็จก่อน (Active) | Having been + กริยาช่องที่ 3 = ถูกทำเสร็จก่อน (Passive)',
        essentialVocab: [{ term: 'groundbreaking', partOfSpeech: 'คำคุณศัพท์', meaning: 'บุกเบิก, สร้างความเปลี่ยนแปลงครั้งใหม่' }],
        explanation: 'ตอบ B (Having worked) เพราะนักประวัติศาสตร์เป็นผู้ทำงานเองและทำต่อเนื่องมาก่อนตีพิมพ์',
        choiceBreakdowns: [
          'ผิด เพราะ Having been worked เป็นรูปถูกกระทำ ซึ่ง work เป็นอกรรมกริยาในบริบทนี้',
          'ถูกต้อง! Having worked แสดงการกระทำที่เกิดขึ้นก่อนอย่างชัดเจน',
          'ผิด เพราะ Worked เดี่ยวๆ สื่อความหมายถูกกระทำ',
          'ผิด เพราะขาด Having ข้างหน้า',
        ],
      }),
      makeC2Question({
        id: 'u601-p5',
        questionNumber: 5,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 49 ข้อที่ 5',
        prompt: 'Which sentence uses Locative Inversion (การสลับตำแหน่งเชิงสถานที่) correctly?',
        promptTranslation: 'ประโยคใดใช้การสลับตำแหน่งเชิงสถานที่ได้ถูกต้องตามหลักภาษาอังกฤษระดับ C2?',
        choices: [
          'On the hilltop stood it.',
          'On the hilltop stood a centuries-old wooden pavilion.',
          'On the hilltop did stand a wooden pavilion.',
          'On the hilltop standing a wooden pavilion.',
        ],
        correctIndex: 1,
        clueText: 'Locative Inversion ใช้กับประธานที่เป็นคำนามเต็ม (ไม่ใช่คำสรรพนาม) และสลับกริยาแท้ได้เลยไม่ต้องใช้ did',
        howToApproach: ['ตัด A เพราะประธานเป็นสรรพนาม it', 'ตัด C เพราะ Locative Inversion ไม่ดึง did มาช่วย', 'ตัด D เพราะขาดกริยาแท้'],
        mustKnowRule: '[ส่วนขยายสถานที่] + [กริยาแท้บอกตำแหน่ง/การเคลื่อนที่] + [ประธานคำนาม]',
        essentialVocab: [{ term: 'pavilion', partOfSpeech: 'คำนาม', meaning: 'ศาลา, พลับพลา' }],
        explanation: 'ตอบ B เพราะประธานเป็นกลุ่มคำนามยาวและสลับกับกริยาแท้ stood โดยตรงอย่างสง่างาม',
        choiceBreakdowns: [
          'ผิด เพราะประธานเป็นคำสรรพนาม it ห้ามสลับหลังกริยา',
          'ถูกต้อง! On the hilltop stood a centuries-old wooden pavilion.',
          'ผิด เพราะ Locative Inversion ไม่ใช้กริยาช่วย do/does/did',
          'ผิด เพราะ standing ไม่ใช่กริยาแท้ของประโยค',
        ],
      }),
    ],
    realOnetQuestions: [
      makeC2Question({
        id: 'u601-e1',
        questionNumber: 1,
        sourceTag: 'จำลองข้อสอบ CEFR C2 (CPE Use of English) ข้อที่ 1',
        prompt: '______ as I respect the author’s scholarship, I remain unconvinced by his final conclusion.',
        promptTranslation: 'แม้ฉันจะเคารพความรู้ทางวิชาการของผู้เขียนมากเพียงใด ฉันก็ยังไม่ปักใจเชื่อข้อสรุปสุดท้ายของเขา',
        choices: ['Very', 'Much', 'So', 'Highly'],
        correctIndex: 1,
        clueText: 'โครงสร้างยอมรับขัดแย้งระดับ C2: "Much as + ประธาน + กริยาความรู้สึก/ความเห็น"',
        howToApproach: ['จำสำนวนคงรูป: Much as I admire / respect / appreciate / dislike ...'],
        mustKnowRule: 'Much as + ประธาน + กริยา = แม้ว่าจะ...มากเพียงใดก็ตาม',
        essentialVocab: [{ term: 'scholarship', partOfSpeech: 'คำนาม (นับไม่ได้)', meaning: 'ภูมิความรู้ทางวิชาการระดับสูง' }],
        explanation: 'ตอบ B (Much) เพราะ Much as + ประธาน + กริยา เป็นโครงสร้างมาตรฐานระดับ C2',
        choiceBreakdowns: [
          'ผิด ไม่ใช้ Very as ในโครงสร้างนี้',
          'ถูกต้อง! Much as I respect... = แม้ฉันจะเคารพมากเพียงใด',
          'ผิด ไม่ใช้ So as นำหน้าประโยคแบบนี้',
          'ผิด ไม่ใช้ Highly as ในโครงสร้างนี้',
        ],
      }),
      makeC2Question({
        id: 'u601-e2',
        questionNumber: 2,
        sourceTag: 'จำลองข้อสอบ CEFR C2 (CPE Use of English) ข้อที่ 2',
        prompt: 'The funding ______ approved late last night, the research team can now order the laboratory instruments.',
        promptTranslation: 'เมื่อเงินทุนได้รับการอนุมัติไปเมื่อคืนดึก ทีมวิจัยก็สามารถสั่งซื้อเครื่องมือห้องปฏิบัติการได้แล้วในตอนนี้',
        choices: ['having been', 'has been', 'being had', 'was'],
        correctIndex: 0,
        clueText: 'สองท่อนมีประธานคนละตัวกัน (The funding กับ the research team) และไม่มีคำเชื่อม เพราะฉะนั้นท่อนหน้าต้องเป็น Absolute Clause',
        howToApproach: ['ตัด B และ D เพราะเป็นกริยาแท้จะทำให้เกิด Comma Splice', 'เงินทุน "ได้รับการอนุมัติแล้วก่อนหน้านี้" → having been approved'],
        mustKnowRule: 'Absolute Perfect Passive: [ประธานอิสระ] + having been + กริยาช่องที่ 3, [ประโยคหลัก]',
        essentialVocab: [{ term: 'instrument', partOfSpeech: 'คำนาม', meaning: 'เครื่องมือวัด/อุปกรณ์เฉพาะทาง' }],
        explanation: 'ตอบ A (having been) เพราะเป็น Absolute Clause แสดงเหตุการณ์ที่ถูกทำให้เสร็จสมบูรณ์ก่อนเหตุการณ์หลัก',
        choiceBreakdowns: [
          'ถูกต้อง! The funding having been approved...',
          'ผิด เพราะมีกริยาแท้ 2 ชุดโดยไม่มีคำเชื่อม (Comma Splice)',
          'ผิด ลำดับกริยาช่วยไม่ถูกต้อง',
          'ผิด เพราะเกิด Comma Splice เชื่อมสองประโยคด้วยลูกน้ำเปล่า',
        ],
      }),
      makeC2Question({
        id: 'u601-e3',
        questionNumber: 3,
        sourceTag: 'จำลองข้อสอบ CEFR C2 (CPE Use of English) ข้อที่ 3',
        prompt: 'The proposal carries certain risks; ______, its potential benefits for rural literacy are too significant to ignore.',
        promptTranslation: 'ข้อเสนอนี้มีความเสี่ยงอยู่บ้าง ถึงกระนั้นก็ตาม ประโยชน์ต่อการรู้หนังสือในชนบทก็มีนัยสำคัญเกินกว่าจะมองข้ามได้',
        choices: ['be that as it may', 'may it be as that', 'as that may be it', 'that be as it may'],
        correctIndex: 0,
        clueText: 'สำนวนเชื่อมยอมรับแล้วโต้กลับระดับ C2 ที่คงรูปตายตัว',
        howToApproach: ['จำรูปตายตัว: be that as it may (= ถึงกระนั้นก็ตาม / แม้จะเป็นอย่างนั้นก็ตาม)'],
        mustKnowRule: 'be that as it may = ถึงกระนั้นก็ตาม (สำนวนเชื่อมระดับ C2 คงรูปตายตัว)',
        essentialVocab: [{ term: 'literacy', partOfSpeech: 'คำนาม (นับไม่ได้)', meaning: 'ทักษะการอ่านออกเขียนได้' }],
        explanation: 'ตอบ A (be that as it may) ซึ่งเป็นสำนวนคงรูปมาตรฐานในภาษาอังกฤษระดับสูง',
        choiceBreakdowns: [
          'ถูกต้อง! be that as it may',
          'ผิด เรียงลำดับสำนวนผิด',
          'ผิด เรียงลำดับสำนวนผิด',
          'ผิด ต้องขึ้นต้นด้วยกริยา Subjunctive "be"',
        ],
      }),
    ],
    dualModePlan: makeC2Plan({
      unitNumber: 601,
      cheatSheetId: 'c2-proficiency-mastery',
      hookPrompt: 'เทียบประโยค 2 เวอร์ชันบนกระดาน: "Although I like his book a lot, I disagree with Chapter 3." vs "Much as I admire his book, I take issue with Chapter 3." แล้ววิเคราะห์ความต่างด้านน้ำหนักภาษา',
      quickCheckQuestions: ['Absolute Clause ต่างจาก Participle Clause ทั่วไปตรงไหน?', 'ทำไม Locative Inversion จึงห้ามใช้กับประธานที่เป็นคำสรรพนามอย่าง he/it?'],
      focusSlideHint: 'เน้น 3 โครงสร้าง C2 ที่ออกข้อสอบ CPE บ่อยที่สุด: Absolute Clauses, Fronted Concession (ตัด a/an), และ Locative Inversion',
      notebookSummaryTarget: 'จดตัวอย่างที่แต่งเองครบทั้ง 3 โครงสร้าง พร้อมเขียนประโยคแปลง Key Word Transformation 2 ข้อ',
      productionGoal: 'ยกระดับย่อหน้าภาษาอังกฤษระดับ B2 (4 ประโยค) ให้กลายเป็นงานเขียนระดับ C2 โดยใช้ Absolute Clause 1 จุด และ Fronted Concession 1 จุด',
      peerCheckPrompt: 'เช็กว่าไม่มี Comma Splice และไม่ใส่ a/an หน้าคำนามที่ยกขึ้นหน้า though/as',
      exitTicketPrompt: 'แปลงประโยค "Although he is a brilliant engineer, he speaks simply." ให้ขึ้นต้นด้วย "Brilliant engineer..."',
      summaryTakeaway: 'ระดับ C2 คือการควบคุมความกระชับและจังหวะการไหลของข้อมูลด้วย Absolute Clauses, Locative Inversion และ Fronted Concession',
    }),
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 602 (บทที่ 50 ของหนังสือ): ศัพท์โครงสร้างระดับ C2 & Key Word Transformation
  // ═══════════════════════════════════════════════════════════════════════════
  {
    unitNumber: 602,
    id: 'c2-602-lexico-grammar-and-cpe-transformations',
    title: 'บทที่ 50 [CEFR C2]: ศัพท์โครงสร้างระดับ C2, กริยาวลีสองคำบุพบท และเทคนิคพิชิตข้อสอบแปลงประโยค (Lexico-Grammar & Key Word Transformation)',
    subtitle: 'เชี่ยวชาญจุดตัดระหว่างไวยากรณ์กับคำศัพท์ ซึ่งเป็นหัวใจหลักของข้อสอบ Cambridge C2 Proficiency (Use of English Parts 1–4)',
    gradeLevel: 'CEFR_C2',
    gradeLabel: 'ภาคที่ 7 — เชี่ยวชาญสูงสุด (CEFR C2)',
    category: 'vocabulary',
    categoryLabel: 'ศัพท์โครงสร้าง & พิชิตข้อสอบ C2',
    durationMinutes: 55,
    cefrBand: 'C2',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 3.1', 'ต 4.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: [
      'รู้จักความหมายคำศัพท์ระดับสูงแต่เลือกคำบุพบทหรือโครงสร้างกรรมที่บังคับตามหลังผิด (เช่น tantamount + to, devoid + of, averse + to + -ing)',
      'ทำข้อสอบ Key Word Transformation (CPE Part 4) ไม่ทันเพราะไม่รู้จักกลุ่มสำนวนคงรูป (Fixed Frames)',
    ],
    onetPartFocus: 'เตรียมสอบ CEFR C2 — Cambridge CPE Reading & Use of English (Open Cloze, Word Formation, Key Word Transformations)',
    goldenTrick:
      'ข้อสอบระดับ C2 วัด "Lexico-Grammar" (จำคำศัพท์พร้อมโครงสร้างบังคับที่ติดมาด้วย): เช่น tantamount to + -ing/คำนาม, devoid of + คำนาม, conducive to + คำนาม, face up to + ความจริง, และในโจทย์แปลงประโยค (Key Word Transformation) ให้ "ห้ามเปลี่ยนรูปคำหลักที่โจทย์กำหนด" และคงความหมายเดิม 100%!',
    overview:
      'ผู้สอบ Cambridge C2 Proficiency (CPE) กว่าครึ่งเสียคะแนนในส่วน Use of English ไม่ใช่เพราะไม่รู้ความหมายคำ แต่เพราะพลาด "โครงสร้างบังคับที่พ่วงท้ายคำ" (Prepositional Governance & Complementation) และกริยาวลี 3 คำ (Phrasal-Prepositional Verbs) บทที่ 50 ฝึกครบทั้งคลังคำคู่โครงสร้างระดับ C2 และเทคนิคทำข้อสอบ Key Word Transformation ทีละขั้น',
    conceptSlides: [
      {
        slideTitle: '1. ศัพท์โครงสร้างระดับ C2 (Prepositional Governance) และกริยาวลี 3 คำ (Multi-Word Verbs)',
        keyFormula:
          'กลุ่มคำคุณศัพท์บังคับบุพบทระดับ C2: tantamount to • conducive to • amenable to • averse to (+ กริยาเติม -ing) • devoid of • fraught with | กริยาวลี 3 คำ: face up to • come down to • catch up on • live up to • do away with',
        thaiContrastIntro:
          'ในระดับพื้นฐานเราเรียนว่า interested คู่ in หรือ proud คู่ of แต่เมื่อขึ้นระดับ CEFR C2 คำคุณศัพท์และคำกริยาวิชาการจะมีคำบุพบทเฉพาะตัวที่เปลี่ยนไม่ได้เลย เช่น "tantamount to" (เทียบเท่ากับ — ตามด้วยคำนามหรือกริยาเติม -ing แม้จะเป็นคำว่า to!) หรือ "devoid of" (ปราศจากโดยสิ้นเชิง) การจำทั้งคำศัพท์ + คำบุพบท + รูปคำที่ตามหลังไปพร้อมกันเป็นก้อนเดียวคือเคล็ดลับทำคะแนนเต็มในสนามสอบ C2',
        thaiVsEnglishPairs: [
          {
            thaiHabit: 'เห็นคำว่า "to" หลัง averse to / tantamount to / face up to แล้วเผลอตามด้วยกริยาช่องที่ 1 รูปเดิม',
            wrongLiteral: 'Skipping the basics is tantamount to build a house without a foundation.',
            correctEnglish: 'Skipping the basics is tantamount to building a house without a foundation.',
            explanation: 'คำว่า "to" ใน tantamount to, averse to, conducive to, face up to เป็น "คำบุพบท" (ไม่ใช่ to infinitive) จึงต้องตามด้วยคำนามหรือกริยาเติม -ing เสมอ!',
          },
          {
            thaiHabit: 'ใช้คำกริยาธรรมดาซ้ำๆ (accept, cancel, match) ในข้อสอบหรือเรียงความ C2',
            wrongLiteral: 'We must accept the problem and cancel old rules.',
            correctEnglish: 'We must face up to the reality and do away with outdated rules.',
            explanation: 'กริยาวลี 3 คำระดับ C2 (face up to = กล้าเผชิญความจริง, do away with = ยกเลิก/ขจัดทิ้ง) ช่วยให้ภาษาดูเฉียบคมและแม่นยำตามเกณฑ์ผู้สอบ C2',
          },
        ],
        bulletPoints: [
          '【6 คำคุณศัพท์บังคับบุพบทที่ออกสอบ C2 บ่อยที่สุด】 (1) tantamount to = เทียบเท่ากับ (ในทางลบ/ผลลัพธ์), (2) conducive to = เอื้ออำนวยต่อ, (3) amenable to = เปิดรับ/ยินยอมต่อ, (4) averse to = ไม่ชอบ/รังเกียจ, (5) devoid of = ไร้ซึ่ง/ปราศจาก, (6) fraught with = เต็มไปด้วย (อันตราย/ปัญหา)',
          '【6 กริยาวลี 3 คำ (Phrasal-Prepositional Verbs) ยอดฮิต】 face up to (กล้าเผชิญหน้ากับ), come down to (สรุปแล้วขึ้นอยู่กับ), live up to (ทำได้สมกับความคาดหวัง), catch up on (ตามเก็บงานที่ค้าง), do away with (ยกเลิกทิ้ง), fall back on (หันไปพึ่งพาเป็นแผนสำรอง)',
          '【โครงสร้างกรรมซับซ้อน (Complex Gerund Complementation)】 สามารถใส่ "ตัวบุคคล" ไว้หน้ากริยาเติม -ing หลังคำบุพบทได้ เช่น "She was averse to anyone tampering with the records."',
        ],
        signalTable: [
          {
            categoryBadge: 'คำคุณศัพท์ + บุพบทระดับ C2',
            colorTheme: 'blue',
            signal: 'tantamount to • conducive to • amenable to • averse to • devoid of • fraught with',
            ruleOrMeaning: 'ทุกคำที่ลงท้ายด้วย "to" ในกลุ่มนี้เป็นคำบุพบท ต้องตามด้วยคำนามหรือกริยาเติม -ing เท่านั้น!',
            example: 'A quiet, structured environment is highly conducive to deep reading comprehension.',
            exampleTranslation: 'สภาพแวดล้อมที่เงียบสงบและเป็นระบบเอื้ออำนวยอย่างยิ่งต่อความเข้าใจในการอ่านเชิงลึก',
            extraExamples: [
              {
                sentence: 'The initial draft was completely devoid of concrete examples, which made it fraught with ambiguity.',
                translation: 'ร่างแรกปราศจากตัวอย่างที่เป็นรูปธรรมโดยสิ้นเชิง ทำให้เต็มไปด้วยความคลุมเครือ',
                note: 'ใช้คู่ devoid of (ปราศจาก) และ fraught with (เต็มไปด้วยปัญหา/ความคลุมเครือ) ได้อย่างแม่นยำ',
              },
            ],
          },
          {
            categoryBadge: 'กริยาวลี 3 คำระดับ C2',
            colorTheme: 'emerald',
            signal: 'face up to • come down to • live up to • do away with • catch up on • fall back on',
            ruleOrMeaning: 'ห้ามแยก 3 คำนี้ออกจากกัน และกรรมต้องวางไว้หลังคำบุพบทตัวสุดท้ายเสมอ',
            example: 'Ultimately, mastering a language comes down to daily habits rather than rare bursts of effort.',
            exampleTranslation: 'ท้ายที่สุดแล้ว การเชี่ยวชาญภาษาล้วนขึ้นอยู่กับนิสัยประจำวันมากกว่าการโหมอ่านนานๆ ครั้ง',
            extraExamples: [
              {
                sentence: 'The revised textbook more than lived up to teachers’ expectations by doing away with cryptic jargon.',
                translation: 'หนังสือเรียนฉบับปรับปรุงทำได้เกินความคาดหมายของครูด้วยการขจัดตัวย่อชวนงงทิ้งทั้งหมด',
                note: 'live up to expectations = ทำได้สมความคาดหวัง | do away with = ขจัดทิ้ง',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'เขียน "devoid from" หรือ "fraught of" หรือ "conducive for" โดยเดาคำบุพบทจากภาษาไทย',
          howToFix: 'จำคู่ตายตัว 3 ชุด: devoid OF (เหมือน empty of) • fraught WITH (เหมือน filled with) • conducive/tantamount/amenable/averse TO (คู่กับ to + คำนาม/กริยาเติม -ing)',
        },
        teacherScript:
          'เน้นย้ำกฎทองของ "to ที่เป็นบุพบท" (look forward to, be used to, object to, be averse to, be tantamount to, face up to) เพราะเป็นข้อสอบที่คัดแยกระดับ C1/C2 ได้ชัดเจนที่สุด',
      },
      {
        slideTitle: '2. พิชิตข้อสอบ Key Word Transformation (Cambridge C2 Part 4) — วิธีคิดทีละก้าว',
        keyFormula: 'กฎเหล็ก CPE Part 4: แปลงประโยคที่ 1 เป็นประโยคที่ 2 โดยใช้คำหลัก (KEY WORD) ที่ให้มา "ห้ามเปลี่ยนรูปคำหลัก" และใช้ความยาว 3–8 คำให้ความหมายเหมือนเดิม 100%',
        bulletPoints: [
          '【ขั้นที่ 1: ตัดส่วนที่เหมือนกันออก】 ขีดฆ่าคำที่ปรากฏทั้งในประโยคโจทย์และประโยคคำตอบ เพื่อจะได้เห็นเฉพาะ "ส่วนความหมายที่หายไป"',
          '【ขั้นที่ 2: นึกโครงสร้างคู่ของ KEY WORD】 เช่น เห็นคำว่า ACCOUNT → นึกถึง "on no account + สลับกริยาช่วย" | เห็นคำว่า CHANCE → "stand no chance of + -ing" | เห็นคำว่า POINT → "be on the point of + -ing" | เห็นคำว่า LENGTHS → "go to great lengths to..."',
          '【ขั้นที่ 3: เช็กจำนวนคำ กาล และบุพบท】 นับคำให้ครบเกณฑ์ (3–8 คำ โดยคำย่ออย่าง don’t นับเป็น 2 คำ) และเช็กความสอดคล้องของกาล',
        ],
        signalTable: [
          {
            categoryBadge: 'สำนวนแปลงประโยค C2 ที่ออกสอบบ่อย',
            colorTheme: 'purple',
            signal: 'on no account (ห้ามโดยเด็ดขาด) • go to great lengths (ทุ่มเทอย่างเต็มที่) • have no intention of (ไม่มีเจตนาจะ) • in the wake of (ภายหลังเหตุการณ์)',
            ruleOrMeaning: 'จำสำนวนแกนเหล่านี้พร้อมโครงสร้างต่อท้าย จะทำข้อสอบแปลงประโยค C2 ได้เร็วและแม่นยำขึ้นทันที',
            example: 'On no account should learners skip listening practice when preparing for C2.',
            exampleTranslation: 'ไม่ว่าด้วยเหตุผลใดก็ตาม ผู้เรียนไม่ควรข้ามการฝึกฟังเด็ดขาดเมื่อเตรียมสอบระดับ C2',
          },
        ],
        gradedExamples: [
          {
            level: 'basic',
            sentence: 'The committee is amenable to extending the deadline by one week.',
            translation: 'คณะกรรมการเปิดรับข้อเสนอเรื่องการขยายเส้นตายออกไปอีกหนึ่งสัปดาห์',
            note: 'amenable to + กริยาเติม -ing (extending)',
          },
          {
            level: 'intermediate',
            sentence: 'If the main projector fails, we can always fall back on our printed A4 handouts.',
            translation: 'หากโปรเจกเตอร์หลักขัดข้อง พวกเราสามารถหันไปพึ่งพาเอกสารแจก A4 แบบพิมพ์ของเราเป็นแผนสำรองได้เสมอ',
            note: 'fall back on = หันไปพึ่งพาเป็นแผนสำรอง',
          },
          {
            level: 'applied',
            sentence: 'In the wake of the curriculum overhaul, the team went to great lengths to ensure every chapter flowed like a real textbook.',
            translation: 'ภายหลังการยกเครื่องหลักสูตร ทีมงานทุ่มเทอย่างเต็มที่เพื่อให้แน่ใจว่าทุกบทเรียนไหลลื่นเหมือนหนังสือเรียนจริง',
            note: 'ผสาน in the wake of + go to great lengths to อย่างเป็นธรรมชาติระดับ C2',
          },
        ],
        workedExamples: [
          {
            title: 'ตัวอย่างวิธีคิด CPE Part 4 ข้อที่ 1 (KEY WORD: ACCOUNT)',
            thaiPrompt: 'โจทย์: "Students must never hand in work copied from another source." → เติมคำ (3–8 คำ) โดยใช้คำว่า ACCOUNT: "On ______ work copied from another source."',
            steps: [
              'ขั้นที่ 1 — ส่วนความหมายที่หายไปคือ "Students must never hand in" (ต้องไม่...โดยเด็ดขาด)',
              'ขั้นที่ 2 — นึกโครงสร้างของ ACCOUNT: "on no account + กริยาช่วย + ประธาน + กริยาแท้" (Negative Inversion!)',
              'ขั้นที่ 3 — ประกอบคำให้ครบและห้ามเปลี่ยนคำว่า account: "no account must students hand in" (6 คำ พอดีเป๊ะ!)',
            ],
            finalAnswer: 'On no account must students hand in work copied from another source.',
            takeaway: 'On no account อยู่ต้นประโยคต้องสลับ กริยาช่วย (must/should) มาหน้าประธานเสมอ!',
          },
          {
            title: 'ตัวอย่างวิธีคิด CPE Part 4 ข้อที่ 2 (KEY WORD: TANTAMOUNT)',
            thaiPrompt: 'โจทย์: "Refusing to verify the data is basically the same as accepting errors." → ใช้คำว่า TANTAMOUNT: "Refusing to verify the data ______ errors."',
            steps: [
              'ขั้นที่ 1 — ส่วนความหมายที่หายไปคือ "is basically the same as accepting"',
              'ขั้นที่ 2 — โครงสร้างบังคับของ tantamount คือ "is tantamount to + กริยาเติม -ing"',
              'ขั้นที่ 3 — ประกอบคำ: "is tantamount to accepting" (4 คำ สมบูรณ์และคงความหมายเดิม 100%)',
            ],
            finalAnswer: 'Refusing to verify the data is tantamount to accepting errors.',
            takeaway: 'basically the same as (เชิงผลลัพธ์สำคัญ) → is tantamount to + คำนาม/กริยาเติม -ing',
          },
        ],
        commonTrap: {
          trap: 'เปลี่ยนรูปคำหลัก (KEY WORD) เช่น โจทย์ให้คำว่า LENGTH แต่ไปเขียน lengths (ผิดกติกา CPE Part 4 ทันที!)',
          howToFix: 'ห้ามเติม -s, -ed, -ing หรือเปลี่ยนชนิดคำของ KEY WORD เด็ดขาด ต้องใช้หน้าตาเดิมตามโจทย์ทุกตัวอักษร',
        },
        teacherScript:
          'ฝึกทำ Key Word Transformation ร่วมกัน 2 ข้อโดยขีดเส้นตัดส่วนที่ซ้ำกันก่อน เพื่อแสดงให้เห็นว่าโจทย์ C2 จริงๆ แล้วมีระบบชัดเจนมาก',
      },
    ],
    practiceQuestions: [
      makeC2Question({
        id: 'u602-p1',
        questionNumber: 1,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 50 ข้อที่ 1',
        prompt: 'Ignoring persistent pronunciation habits at A1 is tantamount ______ them harder to fix at B2.',
        promptTranslation: 'การเพิกเฉยต่อนิสัยการออกเสียงที่ผิดพลาดตั้งแต่ระดับ A1 แทบจะเทียบเท่ากับการทำให้มันแก้ไขยากขึ้นในระดับ B2',
        choices: ['to make', 'to making', 'with making', 'of making'],
        correctIndex: 1,
        clueText: 'คำคุณศัพท์ระดับ C2 "tantamount" จับคู่กับบุพบท "to" + กริยาเติม -ing',
        howToApproach: ['tantamount + to (บุพบท) → ตามด้วยกริยาเติม -ing เสมอ (making)'],
        mustKnowRule: 'be tantamount to + คำนาม / กริยาเติม -ing = เทียบเท่ากับ',
        essentialVocab: [{ term: 'tantamount to', partOfSpeech: 'กลุ่มคำคุณศัพท์', meaning: 'เทียบเท่ากับ (ในแง่ผลลัพธ์)' }],
        explanation: 'ตอบ B (to making) เพราะ to หลัง tantamount เป็นคำบุพบท จึงต้องตามด้วยกริยาเติม -ing',
        choiceBreakdowns: [
          'ผิด เพราะ to ในที่นี้เป็นคำบุพบท ไม่ใช่ to + กริยาช่องที่ 1 รูปเดิม',
          'ถูกต้อง! tantamount to making',
          'ผิด เพราะ tantamount ใช้คู่กับ to ไม่ใช่ with',
          'ผิด เพราะ tantamount ใช้คู่กับ to ไม่ใช่ of',
        ],
      }),
      makeC2Question({
        id: 'u602-p2',
        questionNumber: 2,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 50 ข้อที่ 2',
        prompt: 'The old handbook was completely devoid ______ step-by-step worked examples.',
        promptTranslation: 'คู่มือเล่มเก่าปราศจากตัวอย่างวิธีคิดทีละก้าวโดยสิ้นเชิง',
        choices: ['from', 'with', 'of', 'to'],
        correctIndex: 2,
        clueText: 'คำคุณศัพท์ "devoid" (ปราศจาก/ไร้ซึ่ง) จับคู่กับคำบุพบทตัวเดียวเท่านั้น',
        howToApproach: ['จำคู่คงรูป: devoid of (= completely lacking)'],
        mustKnowRule: 'devoid of + คำนาม = ปราศจาก...โดยสิ้นเชิง',
        essentialVocab: [{ term: 'devoid of', partOfSpeech: 'กลุ่มคำคุณศัพท์', meaning: 'ปราศจาก, ไร้ซึ่ง' }],
        explanation: 'ตอบ C (of) เพราะ devoid ใช้คู่กับ of เสมอ',
        choiceBreakdowns: [
          'ผิด เพราะ devoid ไม่ใช้คู่กับ from',
          'ผิด เพราะ with ใช้กับ fraught with',
          'ถูกต้อง! devoid of',
          'ผิด เพราะ to ใช้กับ conducive/amenable/averse',
        ],
      }),
      makeC2Question({
        id: 'u602-p3',
        questionNumber: 3,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 50 ข้อที่ 3',
        prompt: 'Many schools have decided to ______ unnecessary grammar abbreviations to reduce beginner anxiety.',
        promptTranslation: 'หลายโรงเรียนตัดสินใจยกเลิกตัวย่อไวยากรณ์ที่ไม่จำเป็นเพื่อลดความกังวลของผู้เริ่มต้น',
        choices: ['do away with', 'live up to', 'fall back on', 'catch up on'],
        correctIndex: 0,
        clueText: 'ต้องการกริยาวลี 3 คำที่แปลว่า "ยกเลิก/ขจัดทิ้ง"',
        howToApproach: ['do away with = ยกเลิก/ขจัดทิ้ง', 'live up to = สมความคาดหวัง, fall back on = พึ่งพาสำรอง, catch up on = ตามเก็บงานค้าง'],
        mustKnowRule: 'do away with = ยกเลิก, เลิกใช้, ขจัดทิ้ง',
        essentialVocab: [{ term: 'do away with', partOfSpeech: 'กริยาวลี 3 คำ', meaning: 'ยกเลิก, ขจัดทิ้ง' }],
        explanation: 'ตอบ A (do away with) ตรงกับความหมายว่ายกเลิกหรือขจัดสิ่งที่ไม่จำเป็นทิ้ง',
        choiceBreakdowns: [
          'ถูกต้อง! do away with = ยกเลิก/ขจัดทิ้ง',
          'ผิด เพราะแปลว่าทำได้สมความคาดหวัง',
          'ผิด เพราะแปลว่าหันไปพึ่งเป็นแผนสำรอง',
          'ผิด เพราะแปลว่าตามเก็บงานที่ค้างไว้',
        ],
      }),
      makeC2Question({
        id: 'u602-p4',
        questionNumber: 4,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 50 ข้อที่ 4',
        prompt: 'Calm feedback and clear models are far more conducive ______ lasting confidence than harsh red marks.',
        promptTranslation: 'คำแนะนำที่ใจเย็นและตัวอย่างที่ชัดเจนเอื้อต่อความมั่นใจที่ยั่งยืนมากกว่าการขีดปากกาแดงอย่างรุนแรง',
        choices: ['for', 'to', 'with', 'in'],
        correctIndex: 1,
        clueText: 'คำคุณศัพท์ "conducive" (เอื้ออำนวยต่อ) จับคู่กับบุพบทตัวใด?',
        howToApproach: ['จำคู่คงรูป: conducive to + คำนาม / กริยาเติม -ing'],
        mustKnowRule: 'be conducive to + คำนาม = เอื้ออำนวยต่อ, ช่วยส่งเสริมให้เกิด',
        essentialVocab: [{ term: 'conducive to', partOfSpeech: 'กลุ่มคำคุณศัพท์', meaning: 'เอื้ออำนวยต่อ' }],
        explanation: 'ตอบ B (to) เพราะ conducive จับคู่กับ to เสมอ (ไม่ใช้ for)',
        choiceBreakdowns: [
          'ผิด เป็นตัวหลอกยอดฮิตเพราะคนไทยนึกถึง "ดีสำหรับ (good for)"',
          'ถูกต้อง! conducive to',
          'ผิด ไม่ใช้ with',
          'ผิด ไม่ใช้ in',
        ],
      }),
      makeC2Question({
        id: 'u602-p5',
        questionNumber: 5,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 50 ข้อที่ 5',
        prompt: 'Key Word Transformation (ACCOUNT): "You must never share your admin password with anyone." → "On ______ your admin password with anyone."',
        promptTranslation: 'แปลงประโยคโดยใช้คำว่า ACCOUNT (ห้ามเปลี่ยนรูป): "ไม่ว่ากรณีใดๆ ห้ามแชร์รหัสผ่านแอดมินกับใครเด็ดขาด"',
        choices: [
          'no account you must share',
          'no account must you share',
          'any account must you not share',
          'no accounts must you share',
        ],
        correctIndex: 1,
        clueText: 'On no account ต้นประโยคต้องสลับ "กริยาช่วย + ประธาน" และห้ามเติม -s ที่ account',
        howToApproach: ['ใช้ On no account (ไม่เปลี่ยนรูปคำว่า account)', 'สลับ must มาหน้าประธาน you → no account must you share'],
        mustKnowRule: 'On no account + กริยาช่วย + ประธาน + กริยาช่องที่ 1 รูปเดิม = ห้ามโดยเด็ดขาด',
        essentialVocab: [{ term: 'on no account', partOfSpeech: 'สำนวนเน้นปฏิเสธ', meaning: 'ไม่ว่าด้วยเหตุผลใดๆ ก็ห้าม' }],
        explanation: 'ตอบ B (no account must you share) เพราะคงรูปคำหลัก account ไว้ถูกต้องและสลับ must หน้า you',
        choiceBreakdowns: [
          'ผิด เพราะไม่ได้สลับกริยาช่วย must มาหน้าประธาน you',
          'ถูกต้อง! no account must you share',
          'ผิด สำนวนมาตรฐานคือ on no account',
          'ผิด เพราะเปลี่ยนรูปคำหลักเป็น accounts',
        ],
      }),
    ],
    realOnetQuestions: [
      makeC2Question({
        id: 'u602-e1',
        questionNumber: 1,
        sourceTag: 'จำลองข้อสอบ CEFR C2 (CPE Use of English) ข้อที่ 1',
        prompt: 'The expedition across the unmapped ridge was fraught ______ unexpected weather hazards.',
        promptTranslation: 'การเดินทางสำรวจข้ามสันเขาที่ยังไม่มีแผนที่นั้นเต็มไปด้วยอันตรายจากสภาพอากาศที่คาดไม่ถึง',
        choices: ['of', 'by', 'with', 'to'],
        correctIndex: 2,
        clueText: 'คำคุณศัพท์ "fraught" (เต็มไปด้วยปัญหา/ความเสี่ยง) คู่กับบุพบทตัวใด?',
        howToApproach: ['จำคู่คงรูป: fraught with danger / risk / difficulty / hazards'],
        mustKnowRule: 'be fraught with + ความเสี่ยง/ปัญหา = เต็มไปด้วยความเสี่ยงหรือความยุ่งยาก',
        essentialVocab: [{ term: 'fraught with', partOfSpeech: 'กลุ่มคำคุณศัพท์', meaning: 'เต็มไปด้วย (ปัญหา/ความเสี่ยง)' }],
        explanation: 'ตอบ C (with) เพราะ fraught จับคู่กับ with เสมอ',
        choiceBreakdowns: [
          'ผิด of ใช้กับ devoid of',
          'ผิด ไม่ใช้ by',
          'ถูกต้อง! fraught with unexpected weather hazards',
          'ผิด to ใช้กับ conducive/averse/tantamount',
        ],
      }),
      makeC2Question({
        id: 'u602-e2',
        questionNumber: 2,
        sourceTag: 'จำลองข้อสอบ CEFR C2 (CPE Use of English) ข้อที่ 2',
        prompt: 'Key Word Transformation (LENGTHS): "The authors tried very hard to make every lesson accessible." → "The authors ______ to make every lesson accessible."',
        promptTranslation: 'แปลงประโยคโดยใช้คำว่า LENGTHS: "ผู้เขียนทุ่มเทความพยายามอย่างมากเพื่อให้ทุกบทเรียนเข้าถึงง่าย"',
        choices: [
          'went to great lengths',
          'did great lengths',
          'made long lengths',
          'took great lengths',
        ],
        correctIndex: 0,
        clueText: 'สำนวนระดับ C2 คู่กับคำว่า lengths คือ "go to great lengths to..." (อดีต = went to great lengths)',
        howToApproach: ['ประโยคโจทย์เป็นอดีต (tried) → ใช้ went to great lengths'],
        mustKnowRule: 'go to great lengths to + กริยาช่องที่ 1 รูปเดิม = ทุ่มเทความพยายามอย่างเต็มที่เพื่อ...',
        essentialVocab: [{ term: 'go to great lengths', partOfSpeech: 'สำนวนกริยา', meaning: 'ทุ่มเทอย่างเต็มที่เพื่อทำบางสิ่งให้สำเร็จ' }],
        explanation: 'ตอบ A (went to great lengths) เพราะเป็นสำนวนคงรูปมาตรฐานและตรงกาลอดีตของโจทย์',
        choiceBreakdowns: [
          'ถูกต้อง! went to great lengths to...',
          'ผิด ไม่ใช้ do กับ great lengths',
          'ผิด ไม่ใช่สำนวนมาตรฐาน',
          'ผิด ไม่ใช้ take กับ great lengths',
        ],
      }),
      makeC2Question({
        id: 'u602-e3',
        questionNumber: 3,
        sourceTag: 'จำลองข้อสอบ CEFR C2 (CPE Use of English) ข้อที่ 3',
        prompt: 'After weeks of avoiding the budget shortfall, the board finally had to ______ the facts.',
        promptTranslation: 'หลังจากหลีกเลี่ยงเรื่องงบประมาณขาดดุลมาหลายสัปดาห์ คณะกรรมการก็จำต้องกล้าเผชิญหน้ากับความจริงในที่สุด',
        choices: ['face up to', 'put up with', 'cut down on', 'get away with'],
        correctIndex: 0,
        clueText: 'ความหมาย "กล้าเผชิญหน้าและยอมรับความจริงที่หลีกเลี่ยงมานาน"',
        howToApproach: ['face up to the facts = กล้าเผชิญหน้ากับความจริง', 'put up with = อดทนต่อ, cut down on = ลดปริมาณ, get away with = ทำผิดแล้วรอดตัว'],
        mustKnowRule: 'face up to = กล้าเผชิญหน้าและยอมรับ (ความจริง/ปัญหา/ความรับผิดชอบ)',
        essentialVocab: [{ term: 'face up to', partOfSpeech: 'กริยาวลี 3 คำ', meaning: 'กล้าเผชิญหน้ากับความจริงหรือปัญหา' }],
        explanation: 'ตอบ A (face up to) ตรงบริบทการยอมรับความจริงหลังหลีกเลี่ยงมานาน',
        choiceBreakdowns: [
          'ถูกต้อง! face up to the facts',
          'ผิด เพราะแปลว่าอดทนรับสภาพ',
          'ผิด เพราะแปลว่าลดปริมาณลง',
          'ผิด เพราะแปลว่าทำผิดแล้วไม่โดนลงโทษ',
        ],
      }),
    ],
    dualModePlan: makeC2Plan({
      unitNumber: 602,
      cheatSheetId: 'c2-proficiency-mastery',
      hookPrompt: 'ให้ลองทำโจทย์ Key Word Transformation จริง 1 ข้อ (ACCOUNT) ภายใน 60 วินาที เพื่อสัมผัสโครงสร้างข้อสอบ Cambridge C2 Part 4',
      quickCheckQuestions: ['ทำไม tantamount to และ averse to จึงตามด้วยกริยาเติม -ing ไม่ใช่รูปเดิม?', 'กฎเหล็กของข้อสอบ Key Word Transformation คืออะไร?'],
      focusSlideHint: 'เน้นการจำคำศัพท์พ่วงโครงสร้างบังคับ (Lexico-Grammar) และวิธีตัดคำซ้ำในโจทย์ Key Word Transformation',
      notebookSummaryTarget: 'จด 6 คำคุณศัพท์บังคับบุพบท + 6 กริยาวลี 3 คำระดับ C2 พร้อมตัวอย่างแต่งเองอย่างละ 1 ประโยค',
      productionGoal: 'เขียนข้อสอบ Key Word Transformation 2 ข้อพร้อมเฉลยเพื่อท้าเพื่อนแลกกันทำ',
      peerCheckPrompt: 'เช็กว่าคำเฉลยใช้ความยาว 3–8 คำ ไม่เปลี่ยนรูป KEY WORD และรักษาความหมายเดิมครบ 100%',
      exitTicketPrompt: 'เติมคำให้สมบูรณ์: "This quiet room is conducive ______ deep focus." และ "She went to great ______ to help beginners."',
      summaryTakeaway: 'พิชิตข้อสอบ C2 Use of English ได้ด้วย Lexico-Grammar (จำคำพร้อมบุพบทบังคับ) และสำนวนคงรูปใน Key Word Transformation',
    }),
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 603 (บทที่ 51 — บทจบหนังสือ): น้ำเสียงระดับ C2, การสังเคราะห์หลายแหล่ง & พิมพ์เขียวสอบ C2
  // ═══════════════════════════════════════════════════════════════════════════
  {
    unitNumber: 603,
    id: 'c2-603-nuanced-modality-synthesis-and-c2-exam-blueprint',
    title: 'บทที่ 51 [CEFR C2 — บทสรุปสู่สนามสอบ]: ความละเอียดของน้ำเสียง วรรณศิลป์ การสังเคราะห์หลายแหล่ง และพิมพ์เขียวสอบ CEFR C2 ครบ 4 ทักษะ',
    subtitle: 'บทปิดท้ายหนังสือเรียนฉบับสมบูรณ์: แยกเฉดสีความหมายอันละเอียดอ่อน สังเคราะห์บทความขัดแย้ง และวางกลยุทธ์สอบ Cambridge C2 Proficiency / IELTS 8.5–9.0',
    gradeLevel: 'CEFR_C2',
    gradeLabel: 'ภาคที่ 7 — เชี่ยวชาญสูงสุด (CEFR C2)',
    category: 'reading_writing',
    categoryLabel: 'พิชิตสนามสอบ CEFR C2 ครบ 4 ทักษะ',
    durationMinutes: 60,
    cefrBand: 'C2',
    thaiStandards: ['ต 1.1', 'ต 1.2', 'ต 1.3', 'ต 4.2'],
    targetSkills: ['listening', 'speaking', 'reading', 'writing'],
    l1InterferenceFocus: [
      'มองข้ามเฉดอารมณ์ในกริยาช่วยระดับ C2 เช่น "You might have told me!" (ไม่ได้แปลว่า "อาจบอก" แต่แปลว่า "ตำหนิอย่างหงุดหงิดว่าทำไมไม่บอก!")',
      'เขียนเรียงความสังเคราะห์ 2 บทความ (CPE Writing Part 1) แบบคัดลอกสรุปทีละอันแยกกัน แทนที่จะประเมินเปรียบเทียบจุดแข็ง–จุดอ่อนร่วมกันด้วยภาษาของตนเอง',
    ],
    onetPartFocus: 'บทสรุปเล่ม — เตรียมความพร้อมเต็มระบบก่อนลงสนามสอบ CEFR C2 (Cambridge CPE / IELTS 8.5–9.0 / TOEFL 115+)',
    goldenTrick:
      '4 กุญแจสอบผ่าน CEFR C2: 1) แยกเฉดกริยาช่วยขั้นสูง (may well have = มีแนวโน้มสูงมาก / might have told me! = ตำหนิ / could not have been unaware = ย่อมรู้ดีแน่ๆ)  2) สังเคราะห์ 2 บทความด้วยการ "ประเมินและถอดความ" ไม่คัดลอก  3) จับน้ำเสียงประชดสุภาพ/อารมณ์ขัน (Satire & Understatement)  4) พูดโต้แย้งอย่างไหลลื่นและปรับแก้คำพูดตัวเองได้ทันที (Spontaneous Reformulation)',
    overview:
      'บทสุดท้ายของหนังสือเรียนเล่มนี้รวบรวมทักษะขั้นสูงสุดตามกรอบ CEFR 2020 ระดับ C2 ครบทุกมิติ: ความละเอียดของกริยาช่วยบอกน้ำเสียง (Nuanced Epistemic & Reproachful Modality), สำนวน Subjunctive โบราณที่ใช้จริงในงานเขียนทางการ (*if need be, suffice it to say, far be it from me*), วิธีเขียนเรียงความสังเคราะห์ 2 แหล่งข้อมูล (CPE Writing Part 1) และแผนเตรียมสอบ C2 ครบทั้ง 4 ทักษะ',
    conceptSlides: [
      {
        slideTitle: '1. เฉดสีอันละเอียดอ่อนของกริยาช่วยและสำนวนทางการระดับ C2 (Nuanced Modality & Fixed Subjunctives)',
        keyFormula:
          'may / might well + (have + ช่อง 3) = มีความเป็นไปได้สูงมาก | You might have + ช่อง 3! = ตำหนิเบาๆ ว่าน่าจะบอก/ทำตั้งนานแล้ว | could not have been unaware = ย่อมรู้ดีอยู่แล้วแน่ๆ | if need be • suffice it to say • far be it from me',
        thaiContrastIntro:
          'ในระดับ B2 เรารู้ว่า might แปลว่า "อาจจะ" แต่พอถึงระดับ C2 เจ้าของภาษาใช้โครงสร้างเดิมแต่เปลี่ยน "น้ำเสียงและเจตนา" ไปอย่างสิ้นเชิง! เช่น "He may well have overlooked the footnote." (เขาคงมองข้ามเชิงอรรถไปจริงๆ แหละ — มั่นใจสูงกว่า may เฉยๆ มาก) หรือ "You might have told me the venue had changed!" (นี่ไม่ได้เดา แต่กำลังต่อว่าเบาๆ ว่า "เธอก็น่าจะบอกฉันสักหน่อยสิว่าเปลี่ยนสถานที่แล้ว!") การจับเฉดความหมายเหล่านี้ได้คือเครื่องหมายของผู้ใช้ภาษาระดับ C2 ตัวจริง',
        thaiVsEnglishPairs: [
          {
            thaiHabit: 'แปล "You might have warned me!" ตรงตัวว่า "เธออาจจะเตือนฉันไปแล้ว"',
            wrongLiteral: 'เข้าใจผิดว่าผู้พูดกำลังคาดเดาเหตุการณ์',
            correctEnglish: '"You might have warned me the schedule had changed!" (= เธอน่าจะเตือนฉันล่วงหน้าหน่อยสิ!)',
            explanation: 'might/could have + กริยาช่องที่ 3 เมื่อพูดกับคู่สนทนาด้วยน้ำเสียงผิดหวัง ทำหน้าที่ "ตำหนิหรือตัดพ้อ" ไม่ใช่การเดา',
          },
          {
            thaiHabit: 'ไม่รู้จักสำนวน Subjunctive คงรูปที่โผล่บ่อยในบทความข่าวและสุนทรพจน์ระดับ C2',
            wrongLiteral: 'งงว่าทำไมเขียน "if need be" (ไม่เติม -s ที่ need และใช้ be) หรือ "suffice it to say"',
            correctEnglish: 'If need be, we can add an extra review session. / Suffice it to say, the results exceeded every benchmark.',
            explanation: 'if need be = หากจำเป็นจริงๆ | suffice it to say = กล่าวสั้นๆ ก็พอจะเห็นภาพได้ว่า... | far be it from me to criticize = ฉันไม่บังอาจไปวิจารณ์หรอกนะ (แต่มักตามด้วยคำวิจารณ์สุภาพ!)',
          },
        ],
        bulletPoints: [
          '【may well / might well = มีแนวโน้มสูงมาก (Strong Probability)】 แรงกว่า may/might ธรรมดามาก เช่น "This textbook may well become the standard guide for Thai self-learners."',
          '【ปฏิเสธซ้อนเพื่อย้ำความมั่นใจ (Litotes / Double Negative Emphasis)】 เช่น "She could not have been unaware of the impact." (= เธอย่อมตระหนักถึงผลกระทบดีอยู่แล้วอย่างแน่นอน)',
          '【3 สำนวน Subjunctive คงรูประดับ C2】 (1) If need be (หากจำเป็น), (2) Suffice it to say (กล่าวสั้นๆ ก็พอว่า), (3) Far be it from me to + กริยาช่องที่ 1 รูปเดิม (ฉันไม่กล้า/ไม่บังอาจที่จะ...)',
        ],
        signalTable: [
          {
            categoryBadge: 'เฉดความหมายกริยาช่วยระดับ C2',
            colorTheme: 'blue',
            signal: 'may well have (คงจะ...จริงๆ) • might have told me! (น่าจะบอกกันบ้าง!) • would have thought (ใครๆ ก็คงคิด)',
            ruleOrMeaning: 'แยกให้ออกระหว่างการคาดเดาที่มีน้ำหนักสูง การตัดพ้อ และการเปรียบเทียบความคาดหมาย',
            example: 'The editor may well have cut the example for space, though she might have consulted the author first.',
            exampleTranslation: 'บรรณาธิการคงตัดตัวอย่างออกเพราะข้อจำกัดหน้ากระดาษจริงๆ แหละ แต่เธอก็น่าจะปรึกษาผู้เขียนก่อนสักหน่อยนะ',
          },
          {
            categoryBadge: 'พิมพ์เขียวสอบ CEFR C2 ครบ 4 ทักษะ',
            colorTheme: 'purple',
            signal: 'Reading & Use of English (Lexico-Grammar + 7 Parts) • Writing (Synthesis Essay + Review/Report) • Listening (Accents + Subtext) • Speaking (Abstract Debate & Reformulation)',
            ruleOrMeaning: 'Cambridge C2 Proficiency (CPE) และ IELTS 8.5–9.0 ประเมินทั้งความแม่นยำ ความลื่นไหล การถอดความ และการสังเคราะห์ข้ามแหล่งข้อมูล (Mediation)',
            example: 'While both extracts agree that early phonics matters, they diverge sharply on how soon formal terminology should be introduced.',
            exampleTranslation: 'แม้ข้อความทั้งสองจะเห็นพ้องกันว่าโฟนิกส์ตั้งแต่ต้นสำคัญ แต่ทั้งคู่เห็นต่างกันอย่างชัดเจนว่าควรแนะนำศัพท์เทคนิคเร็วแค่ไหน',
            extraExamples: [
              {
                sentence: 'Suffice it to say, true C2 mastery rests not on rare ornamental words, but on effortless precision in every register.',
                translation: 'กล่าวโดยสรุปสั้นๆ ความเชี่ยวชาญระดับ C2 ที่แท้จริงไม่ได้อยู่ที่การใช้คำหรูหายาก แต่อยู่ที่ความแม่นยำอย่างเป็นธรรมชาติในทุกระดับภาษา',
                note: 'ประโยคสรุปใจความสำคัญของทั้งหนังสือเรียนเล่มนี้!',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'ในข้อสอบเขียน C2 (Synthesis Essay) เผลอคัดลอกวลีจากบทความต้นฉบับมาแปะตรงๆ แทนที่จะถอดความ (Paraphrase) และประเมินเปรียบเทียบ',
          howToFix: 'ใช้โครงสร้าง 3 ขั้นในทุกย่อหน้าสังเคราะห์: 1) ถอดความประเด็นร่วม/ต่างของบทความ A กับ B ด้วยคำของตัวเอง → 2) ประเมินจุดแข็ง–ช่องโหว่ของทั้งสองมุมมอง → 3) เสนอจุดยืนของตัวเองพร้อมเหตุผลและหลักฐาน',
        },
        teacherScript:
          'อธิบายโครงสร้างข้อสอบ Cambridge C2 Proficiency (CPE) ทั้ง 4 เปเปอร์ให้ผู้เรียนเห็นภาพชัดว่าทุกบทเรียนตั้งแต่บทที่ 1 จนถึงบทที่ 51 เชื่อมต่อกันสู่มาตรฐานสากลนี้อย่างไร',
      },
      {
        slideTitle: '2. ฝึกสังเคราะห์ 2 บทความ (CPE Writing Part 1) & เช็กลิสต์พร้อมสอบ C2',
        keyFormula: 'โครงสร้างเรียงความสังเคราะห์ C2: บทนำ (วางบริบท + ชี้จุดร่วม/ต่างของ 2 บทความ) → ย่อหน้าเนื้อหา 1–2 (สรุป+ประเมิน 4 ประเด็นหลักด้วยภาษาใหม่) → บทสรุป (สังเคราะห์จุดยืนอย่างสมดุล)',
        bulletPoints: [
          '【Reading ระดับ C2】 ฝึกอ่านบทความเชิงลึกจากแหล่งจริง (เช่น The Economist, Nature News, บทวิจารณ์วรรณกรรม) โดยจับทั้งโครงสร้างเหตุผล น้ำเสียงประชดสุภาพ (Irony) และนัยยะแฝง',
          '【Listening ระดับ C2】 ฝึกฟังรายการเสวนาที่มีผู้พูด 2–3 คนพูดแทรกกันในสำเนียงหลากหลาย (UK, US, Australian, Irish, International) เพื่อจับจุดเปลี่ยนท่าทีและอารมณ์ขัน',
          '【Speaking ระดับ C2】 ฝึกพูดต่อเนื่อง 2 นาทีในหัวข้อนามธรรมและตอบคำถามท้าทายโดยใช้เทคนิค "ปรับแก้คำพูดให้คมขึ้นอย่างแนบเนียน (Smooth Reformulation)" เช่น "...or rather, to put it more precisely..."',
        ],
        signalTable: [
          {
            categoryBadge: 'วลีทองสำหรับเรียงความสังเคราะห์ C2',
            colorTheme: 'emerald',
            signal: 'Both passages converge on... • Yet they diverge sharply over... • Compelling though the first argument appears, it overlooks...',
            ruleOrMeaning: 'ช่วยเชื่อมโยงและประเมิน 2 แหล่งข้อมูลเข้าด้วยกันอย่างเป็นธรรมชาติและได้คะแนน Organization เต็ม',
            example: 'Compelling though the first author’s call for rapid immersion appears, it overlooks the cognitive overload faced by absolute beginners.',
            exampleTranslation: 'แม้ข้อเรียกร้องของผู้เขียนคนแรกเรื่องการเรียนรู้แบบจุ่มตัวทันทีจะฟังดูน่าเชื่อถือเพียงใด แต่มันมองข้ามภาระทางปัญญาที่ผู้เริ่มต้นจากศูนย์ต้องเผชิญ',
          },
        ],
        gradedExamples: [
          {
            level: 'basic',
            sentence: 'If need be, we can schedule an extra mock speaking interview before the exam.',
            translation: 'หากจำเป็นจริงๆ พวกเราสามารถจัดสอบจำลองการพูดเพิ่มอีกรอบก่อนวันสอบได้',
            note: 'ใช้สำนวน Subjunctive คงรูป If need be ได้อย่างกระชับและสุภาพ',
          },
          {
            level: 'intermediate',
            sentence: 'Far be it from me to dismiss traditional drills, yet pairing them with authentic mediation clearly yields stronger retention.',
            translation: 'ฉันไม่บังอาจไปปัดตกการฝึกซ้ำแบบดั้งเดิมหรอกนะ แต่การจับคู่เข้ากับการถ่ายทอดความหมายจริงย่อมสร้างความจำที่แน่นแฟ้นกว่าอย่างชัดเจน',
            note: 'Far be it from me to... + yet เพื่อแสดงความเห็นต่างเชิงวิชาการอย่างมีชั้นเชิง',
          },
          {
            level: 'applied',
            sentence: 'The first extract champions structural precision, whereas the second prioritizes spontaneous fluency; taken together, they underscore why a complete progression from phonics to C2 rhetoric is indispensable.',
            translation: 'บทความแรกชูความแม่นยำเชิงโครงสร้าง ขณะที่บทความที่สองให้ความสำคัญกับความคล่องแคล่วแบบฉับพลัน เมื่อพิจารณาร่วมกัน ทั้งคู่ตอกย้ำว่าเหตุใดเส้นทางที่ครบถ้วนตั้งแต่โฟนิกส์ถึงวาทศิลป์ระดับ C2 จึงขาดไม่ได้',
            note: 'ตัวอย่างประโยคสังเคราะห์ระดับ C2 Proficiency ที่ครบทั้งการเทียบความต่างและการสรุปสังเคราะห์',
          },
        ],
        workedExamples: [
          {
            title: 'ตัวอย่างวิธีคิดที่ 1: ถอดความและสังเคราะห์ 2 มุมมองสำหรับ CPE Writing Part 1',
            thaiPrompt: 'บทความ A: "Grammar rules slow students down." | บทความ B: "Without explicit grammar, learners repeat the same L1 mistakes forever." → สังเคราะห์เป็น 1 ประโยคระดับ C2',
            steps: [
              'ขั้นที่ 1 — ถอดความบทความ A ด้วยคำใหม่: explicit rules may hinder spontaneous fluency',
              'ขั้นที่ 2 — ถอดความบทความ B ด้วยคำใหม่: abandoning structural guidance risks fossilizing first-language errors',
              'ขั้นที่ 3 — เชื่อมด้วยโครงสร้างระดับ C2 (While ... , ...): เปรียบเทียบทั้งสองฝั่งอย่างสมดุล',
            ],
            finalAnswer: 'While the first passage warns that rigid rules may hinder fluency, the second rightly cautions that abandoning structural guidance risks fossilizing first-language errors.',
            takeaway: 'ห้ามก๊อปคำจากโจทย์! ใช้คำกริยารายงานที่คมชัด (warns, cautions, champions, contends) เพื่อเชื่อม 2 บทความ',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 2: ตีความเฉดน้ำเสียงในประโยค C2 Listening/Reading',
            thaiPrompt: 'ผู้พูดกล่าวว่า: "You might have let me know you’d rewritten the entire chapter!" — ผู้พูดรู้สึกอย่างไร?',
            steps: [
              'ขั้นที่ 1 — สังเกตโครงสร้าง "You might have + กริยาช่องที่ 3" พร้อมเครื่องหมายอัศเจรีย์ (!)',
              'ขั้นที่ 2 — แยกจากการคาดเดา: คู่สนทนา "ไม่ได้บอก" และผู้พูดกำลังตำหนิอย่างหงุดหงิด',
              'ขั้นที่ 3 — สรุปอารมณ์: Mildly annoyed / reproachful (หงุดหงิดและตำหนิที่อีกฝ่ายไม่แจ้งล่วงหน้า)',
            ],
            finalAnswer: 'Reproachful / mildly annoyed (ตำหนิที่อีกฝ่ายไม่บอกล่วงหน้า)',
            takeaway: 'You might have + ช่อง 3! = เธอก็น่าจะทำ/บอกฉันสักหน่อยสิ (อารมณ์ตัดพ้อ/ตำหนิ)',
          },
        ],
        commonTrap: {
          trap: 'พยายามยัดคำศัพท์โบราณหรือศัพท์หายากจนประโยคผิดธรรมชาติ (Over-writing) ซึ่งเป็นข้อผิดพลาดอันดับ 1 ของผู้เข้าสอบ C2',
          howToFix: 'ยึดหลัก "Precision over Pretension" — เลือกคำที่ตรงความหมายและระดับภาษา (Register) เป๊ะที่สุด พร้อมคุมความเชื่อมโยงของย่อหน้าให้ลื่นไหล',
        },
        teacherScript:
          'ปิดเล่มหนังสืออย่างภาคภูมิใจ: ทบทวนเส้นทางการเรียนรู้ตั้งแต่ บทที่ 1 ตัวอักษร A–Z → สระและคำ → ประโยค → 12 กาล → ประโยคซับซ้อน → วิชาการ B2 → วาทศิลป์ C1 → เชี่ยวชาญสูงสุด C2!',
      },
    ],
    practiceQuestions: [
      makeC2Question({
        id: 'u603-p1',
        questionNumber: 1,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 51 ข้อที่ 1',
        prompt: 'A teammate says: "You might have told me the deadline had been moved forward!" What is the speaker doing?',
        promptTranslation: 'เพื่อนร่วมทีมพูดว่า "You might have told me the deadline had been moved forward!" ผู้พูดกำลังสื่อเจตนาใด?',
        choices: [
          'Politely guessing that the teammate probably informed them',
          'Reproaching the teammate for failing to tell them',
          'Thanking the teammate for early notice',
          'Asking permission to move the deadline',
        ],
        correctIndex: 1,
        clueText: 'โครงสร้าง "You might have + กริยาช่องที่ 3!" สื่ออารมณ์ตัดพ้อหรือตำหนิในสิ่งที่อีกฝ่ายไม่ยอมทำ',
        howToApproach: ['You might have told me = เธอก็น่าจะบอกฉันหน่อยสิ (ตำหนิว่าไม่ยอมบอก)'],
        mustKnowRule: 'You might/could have + กริยาช่องที่ 3! = ตำหนิ/ตัดพ้อว่าน่าจะได้ทำแต่ไม่ทำ',
        essentialVocab: [{ term: 'reproach', partOfSpeech: 'คำกริยา/นาม', meaning: 'ตำหนิ, ตัดพ้อด้วยความผิดหวัง' }],
        explanation: 'ตอบ B เพราะโครงสร้าง You might have + ช่อง 3 ในบริบทนี้ใช้ตำหนิอีกฝ่ายที่ไม่แจ้งให้ทราบล่วงหน้า',
        choiceBreakdowns: [
          'ผิด เพราะไม่ได้คาดเดาว่าอีกฝ่ายบอกแล้ว',
          'ถูกต้อง! ตำหนิ/ตัดพ้อที่อีกฝ่ายไม่ได้บอก',
          'ผิด ความหมายตรงข้ามกับคำขอบคุณ',
          'ผิด ไม่ได้เป็นการขออนุญาต',
        ],
      }),
      makeC2Question({
        id: 'u603-p2',
        questionNumber: 2,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 51 ข้อที่ 2',
        prompt: '______, we can extend the online workshop by thirty minutes to answer remaining questions.',
        promptTranslation: 'หากจำเป็นจริงๆ พวกเราสามารถขยายเวลาเวิร์กชอปออนไลน์ออกไปอีกสามสิบนาทีเพื่อตอบคำถามที่เหลือได้',
        choices: ['If needs are', 'If need be', 'If needed be', 'Should need is'],
        correctIndex: 1,
        clueText: 'สำนวน Subjunctive คงรูประดับ C2 ที่แปลว่า "หากจำเป็น"',
        howToApproach: ['จำรูปตายตัว: If need be (= if it is necessary)'],
        mustKnowRule: 'If need be = หากจำเป็นจริงๆ (สำนวน Subjunctive คงรูป)',
        essentialVocab: [{ term: 'if need be', partOfSpeech: 'สำนวนเงื่อนไข', meaning: 'หากจำเป็นจริงๆ' }],
        explanation: 'ตอบ B (If need be) เป็นสำนวนคงรูปมาตรฐานระดับ C2',
        choiceBreakdowns: [
          'ผิด ไม่ใช่สำนวนคงรูป',
          'ถูกต้อง! If need be',
          'ผิด เติม -ed ที่ need ผิดรูปสำนวน',
          'ผิด หลัง Should ต้องใช้ be ไม่ใช่ is',
        ],
      }),
      makeC2Question({
        id: 'u603-p3',
        questionNumber: 3,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 51 ข้อที่ 3',
        prompt: 'Given the sheer volume of evidence, the panel ______ have been unaware of the policy flaw.',
        promptTranslation: 'เมื่อดูจากปริมาณหลักฐานอันมหาศาล คณะกรรมการย่อมไม่อาจไม่รู้ถึงช่องโหว่ของนโยบายได้ (คือต้องรู้ดีอยู่แล้วแน่นอน)',
        choices: ['could not', 'must not', 'should not', 'may not'],
        correctIndex: 0,
        clueText: 'ปฏิเสธซ้อนเพื่อย้ำความมั่นใจ 100% ในอดีต: could not have been unaware (= ต้องรู้อย่างแน่นอน)',
        howToApproach: ['เป็นไปไม่ได้เลยที่จะไม่รู้ → could not / cannot have been unaware (ห้ามใช้ must not have!)'],
        mustKnowRule: 'could not / can’t have + กริยาช่องที่ 3 = เป็นไปไม่ได้เลยที่จะเกิดขึ้นในอดีต',
        essentialVocab: [{ term: 'sheer volume', partOfSpeech: 'กลุ่มคำนาม', meaning: 'ปริมาณอันมหาศาล' }],
        explanation: 'ตอบ A (could not) เพราะ could not have been unaware แปลว่า เป็นไปไม่ได้เลยที่จะไม่รู้',
        choiceBreakdowns: [
          'ถูกต้อง! could not have been unaware = ย่อมรู้ดีอยู่แล้วแน่ๆ',
          'ผิด เพราะภาษาอังกฤษมาตรฐานไม่ใช้ must not have สำหรับการสันนิษฐานอดีต',
          'ผิด เพราะ should not have แปลว่า ไม่น่าทำเลย (เสียดาย)',
          'ผิด เพราะ may not have แปลว่า อาจจะไม่ (ไม่มั่นใจพอ)',
        ],
      }),
      makeC2Question({
        id: 'u603-p4',
        questionNumber: 4,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 51 ข้อที่ 4',
        prompt: '______, the pilot program surpassed every expectation in both rural and urban schools.',
        promptTranslation: 'กล่าวสั้นๆ ก็พอจะเห็นภาพได้ว่า โครงการนำร่องนี้ทำได้เกินความคาดหมายทุกด้านทั้งในโรงเรียนชนบทและในเมือง',
        choices: ['Suffice it to say', 'Sufficient it to say', 'Suffices to say it', 'To suffice saying'],
        correctIndex: 0,
        clueText: 'สำนวนเปิดประโยคสรุปอย่างกระชับระดับ C2: Suffice it to say...',
        howToApproach: ['จำรูปตายตัว: Suffice it to say (that)...'],
        mustKnowRule: 'Suffice it to say (that)... = กล่าวสั้นๆ เพียงเท่านี้ก็พอจะเข้าใจได้ว่า...',
        essentialVocab: [{ term: 'surpass', partOfSpeech: 'คำกริยา', meaning: 'เหนือกว่า, ก้าวข้าม (ความคาดหมาย/สถิติ)' }],
        explanation: 'ตอบ A (Suffice it to say) เป็นสำนวน Subjunctive คงรูปมาตรฐานระดับ C2',
        choiceBreakdowns: [
          'ถูกต้อง! Suffice it to say',
          'ผิด เพราะ sufficient เป็นคำคุณศัพท์ ไม่ใช่กริยา suffice',
          'ผิด เพราะในรูป Subjunctive ห้ามเติม -s ที่ suffice',
          'ผิด เรียงโครงสร้างผิด',
        ],
      }),
      makeC2Question({
        id: 'u603-p5',
        questionNumber: 5,
        sourceTag: 'แบบฝึกหัด CEFR C2 บทที่ 51 ข้อที่ 5',
        prompt: 'In a Cambridge C2 Proficiency (CPE) Part 1 Synthesis Essay, what is the examiner primarily rewarding?',
        promptTranslation: 'ในข้อสอบเขียนเรียงความสังเคราะห์ Cambridge C2 (Part 1) กรรมการให้คะแนนสูงจากสิ่งใดเป็นหลัก?',
        choices: [
          'Copying key sentences verbatim from both texts',
          'Paraphrasing and critically evaluating the key points from both texts in a cohesive argument',
          'Ignoring the second text and writing only personal stories',
          'Using as many rare archaic words as possible regardless of meaning',
        ],
        correctIndex: 1,
        clueText: 'หัวใจของ Synthesis Essay คือ ถอดความ (Paraphrase) + ประเมินเปรียบเทียบ (Evaluate) + เชื่อมโยงเป็นเหตุเป็นผล (Cohesion)',
        howToApproach: ['ตัด A (ห้ามคัดลอกตรงตัว), ตัด C (ต้องครอบคลุมทั้ง 2 บทความ), ตัด D (ห้ามใช้ศัพท์หรูผิดบริบท)'],
        mustKnowRule: 'C2 Synthesis Essay: ถอดความด้วยภาษาตัวเอง + ประเมินจุดร่วม/ต่างของทั้ง 2 แหล่ง + เสนอจุดยืนที่คมชัด',
        essentialVocab: [{ term: 'verbatim', partOfSpeech: 'คำกริยาวิเศษณ์', meaning: 'ตรงตัวทุกคำ (แบบคัดลอกมาเป๊ะๆ)' }],
        explanation: 'ตอบ B เพราะเกณฑ์ให้คะแนน C2 วัดการถอดความ ประเมินวิเคราะห์ และสังเคราะห์ข้อมูลจากทั้งสองแหล่งอย่างเป็นระบบ',
        choiceBreakdowns: [
          'ผิด การคัดลอกต้นฉบับตรงๆ จะถูกหักคะแนนอย่างหนัก',
          'ถูกต้อง! ครบทั้งการถอดความ ประเมิน และสร้างข้อโต้แย้งที่เชื่อมโยง',
          'ผิด ต้องครอบคลุมประเด็นสำคัญจากทั้งสองบทความ',
          'ผิด การใช้ศัพท์หรูไม่ตรงบริบทถือเป็นข้อผิดพลาดด้าน Register',
        ],
      }),
    ],
    realOnetQuestions: [
      makeC2Question({
        id: 'u603-e1',
        questionNumber: 1,
        sourceTag: 'จำลองข้อสอบ CEFR C2 ข้อที่ 1',
        prompt: 'With rising digital access, structured self-study platforms ______ reshape how Thai learners reach C2.',
        promptTranslation: 'ด้วยการเข้าถึงดิจิทัลที่เพิ่มขึ้น แพลตฟอร์มเรียนรู้ด้วยตนเองที่เป็นระบบมีแนวโน้มสูงมากที่จะพลิกโฉมวิธีที่คนไทยไปสู่ระดับ C2',
        choices: ['may well', 'may very', 'might much', 'could well to'],
        correctIndex: 0,
        clueText: 'กริยาช่วยแสดงความเป็นไปได้สูงมากระดับ C2: may well / might well + กริยาช่องที่ 1 รูปเดิม',
        howToApproach: ['may well + reshape (ไม่มี to และไม่ใช้ very/much)'],
        mustKnowRule: 'may well / might well + กริยาช่องที่ 1 รูปเดิม = มีแนวโน้มสูงมากที่จะ...',
        essentialVocab: [{ term: 'may well', partOfSpeech: 'กลุ่มกริยาช่วย', meaning: 'มีแนวโน้มสูงมากที่จะ...' }],
        explanation: 'ตอบ A (may well) เพราะเป็นโครงสร้างมาตรฐานแสดงความเป็นไปได้สูงระดับ C2',
        choiceBreakdowns: [
          'ถูกต้อง! may well reshape',
          'ผิด ไม่ใช้ may very',
          'ผิด ไม่ใช้ might much',
          'ผิด ห้ามใส่ to หลัง could well',
        ],
      }),
      makeC2Question({
        id: 'u603-e2',
        questionNumber: 2,
        sourceTag: 'จำลองข้อสอบ CEFR C2 ข้อที่ 2',
        prompt: '______ it from me to question an experienced examiner, yet the rubric seems slightly ambiguous on this point.',
        promptTranslation: 'ฉันไม่บังอาจไปตั้งคำถามกับผู้ตรวจข้อสอบมากประสบการณ์หรอกนะ แต่เกณฑ์ให้คะแนนดูเหมือนจะคลุมเครือเล็กน้อยตรงจุดนี้',
        choices: ['Far be', 'Be far', 'Far is', 'So far be'],
        correctIndex: 0,
        clueText: 'สำนวนถ่อมตัวก่อนแย้งอย่างสุภาพระดับ C2: "Far be it from me to..."',
        howToApproach: ['จำรูปตายตัว: Far be it from me to + กริยาช่องที่ 1 รูปเดิม'],
        mustKnowRule: 'Far be it from me to + กริยาช่องที่ 1 รูปเดิม = ฉันไม่บังอาจที่จะ... (ใช้เกริ่นก่อนเสนอความเห็นต่าง)',
        essentialVocab: [{ term: 'ambiguous', partOfSpeech: 'คำคุณศัพท์', meaning: 'คลุมเครือ, ตีความได้หลายทาง' }],
        explanation: 'ตอบ A (Far be) เพราะครบสำนวนคงรูป Far be it from me to...',
        choiceBreakdowns: [
          'ถูกต้อง! Far be it from me to...',
          'ผิด ลำดับสำนวนผิด',
          'ผิด ต้องใช้รูป Subjunctive "be" ไม่ใช่ "is"',
          'ผิด ไม่ใส่ So ข้างหน้า',
        ],
      }),
      makeC2Question({
        id: 'u603-e3',
        questionNumber: 3,
        sourceTag: 'จำลองข้อสอบ CEFR C2 ข้อที่ 3',
        prompt: 'During a C2 Speaking exam, you notice you used a word that is slightly too vague. Which natural reformulation sounds most proficient?',
        promptTranslation: 'ระหว่างสอบพูดระดับ C2 คุณรู้ตัวว่าเพิ่งใช้คำที่กว้างเกินไป วลีปรับแก้คำพูดใดฟังดูคล่องและเป็นธรรมชาติระดับ C2 ที่สุด?',
        choices: [
          'Sorry, wrong word, let me start again from the beginning.',
          '...or rather, to put it more precisely, it fosters long-term learner autonomy.',
          'Wait, wait, I forgot the vocabulary.',
          'Never mind, please ignore my last sentence.',
        ],
        correctIndex: 1,
        clueText: 'เกณฑ์ Speaking C2 ชื่นชม "Smooth Spontaneous Reformulation" (การปรับแก้คำให้คมขึ้นอย่างไหลลื่นไม่สะดุด)',
        howToApproach: ['วลี "or rather, to put it more precisely, ..." เปลี่ยนจุดสะดุดให้กลายเป็นโชว์ความสามารถระดับ C2 ทันที'],
        mustKnowRule: 'Smooth Reformulation: ใช้ "...or rather, to put it more precisely..." เพื่อปรับคำให้แม่นยำขึ้นโดยไม่เสียจังหวะพูด',
        essentialVocab: [{ term: 'reformulation', partOfSpeech: 'คำนาม', meaning: 'การเรียบเรียงคำพูดใหม่ให้ชัดเจนและแม่นยำขึ้น' }],
        explanation: 'ตอบ B เพราะเป็นการปรับแก้คำพูดที่ไหลลื่น แนบเนียน และแสดงการควบคุมภาษาระดับ C2 ตามกรอบ CEFR 2020',
        choiceBreakdowns: [
          'ผิด การหยุดเริ่มใหม่ตั้งแต่ต้นทำให้เสียจังหวะความลื่นไหล',
          'ถูกต้อง! ปรับคำให้แม่นยำขึ้นได้อย่างแนบเนียนระดับ C2',
          'ผิด แสดงอาการสะดุดและขาดการคุมสถานการณ์',
          'ผิด เป็นการทิ้งประเด็นกลางคัน',
        ],
      }),
    ],
    dualModePlan: makeC2Plan({
      unitNumber: 603,
      cheatSheetId: 'c2-proficiency-mastery',
      hookPrompt: 'โชว์ประโยค "You might have told me!" แล้วถามว่าถ้าแปลตามตำรา ม.ต้น กับแปลตามน้ำเสียงระดับ C2 ความหมายต่างกันราวฟ้ากับเหวอย่างไร',
      quickCheckQuestions: ['may well have ต่างจาก might have (น้ำเสียงตำหนิ) อย่างไร?', 'ในการเขียน Synthesis Essay ระดับ C2 ต้องทำ 3 ขั้นตอนอะไรบ้าง?'],
      focusSlideHint: 'สรุปพิมพ์เขียว 4 ทักษะสอบ C2 (Reading/Use of English, Writing Synthesis, Listening Subtext, Speaking Reformulation)',
      notebookSummaryTarget: 'จดสำนวน Modality/Subjunctive ระดับ C2 (may well, if need be, suffice it to say, far be it from me) และโครงสร้าง Synthesis Essay 1 หน้า',
      productionGoal: 'เขียนย่อหน้าสังเคราะห์ 1 ย่อหน้า (80–100 คำ) เปรียบเทียบ 2 แนวคิดการเรียนภาษา (ท่องจำ vs เรียนรู้แบบเป็นระบบจาก A–Z ถึง C2) โดยใช้คำเชื่อมและน้ำเสียงระดับ C2',
      peerCheckPrompt: 'เช็กว่ามีการถอดความด้วยภาษาตัวเอง ไม่คัดลอกโจทย์ และมีการคุม Register ที่เป็นมืออาชีพ',
      exitTicketPrompt: 'เขียนประโยคสรุปความภูมิใจของตัวเองหลังเรียนครบ 51 บท โดยใช้ "Suffice it to say..." หรือ "may well..."',
      summaryTakeaway: 'ความเชี่ยวชาญระดับ C2 คือการสื่อสารอย่างแม่นยำ ลื่นไหล เป็นธรรมชาติ และรับมือได้ทุกสถานการณ์และทุกสนามสอบสากล',
    }),
  },
];
