// STAGE 6 (C1 MASTERY): ADVANCED EMPHASIS, INVERSION, SUBJUNCTIVE & PRAGMATICS
// ระดับที่ 6: ระดับเชี่ยวชาญและเป็นธรรมชาติ (C1 — Mastery)
// ออกแบบตามหลักการวิจัย: Plain-Thai First (ไม่มีตัวย่อชวนงง), Thai-English Contrastive Analysis,
// Sweller Worked Examples ทีละขั้น, และตัวอย่างบริบทคนไทยไล่ระดับ 3 ขั้น (ง่าย → กลาง → ประยุกต์)

import type {
  DualModeLessonPlan,
  EssentialVocabItem,
  GrammarTeachingUnit,
  TeachingQuestionSlide,
} from './types.ts';
import { makeSingleTopicPlan as buildCompactPlan } from './singleTopicHelper.ts';

function makeSingleTopicQuestion(input: {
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
    eliminationReason: `ตัดตัวเลือกที่ไม่สอดคล้องกับจุดสังเกต “${input.clueText}” และหลัก ${input.mustKnowRule}`,
    keyTakeaway: input.mustKnowRule,
    teacherScript: `ชี้ให้นักเรียนสังเกต “${input.clueText}” ก่อน แล้วไล่ตรวจสอบทีละตัวเลือกตามหลัก ${input.mustKnowRule}`,
  };
}

function makeSingleTopicPlan(p: {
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
    practiceSystemRef: '/challenge/grammar',
    practiceTaskTitle: `ฝึกโครงสร้างระดับเชี่ยวชาญ C1 (บทที่ ${p.unitNumber - 400})`,
    practiceSteps: [
      'ศึกษาตัวอย่างวิธีคิดทีละก้าว 3 ข้อในสไลด์ที่ 4 ก่อนลงมือทำโจทย์',
      'ทำโจทย์ซ้อมมือ 5 ข้อและข้อสอบประยุกต์ 3 ข้อพร้อมเช็กเหตุผลทุกตัวเลือก',
    ],
    productionGoal: p.productionGoal,
    productionSteps: [p.productionGoal, p.peerCheckPrompt],
    productionDeliverable: 'งานเขียน/พูดระดับ C1 ที่ผ่านการตรวจคู่กับเพื่อน',
    exitTicketPrompt: p.exitTicketPrompt,
    summaryTakeaway: p.summaryTakeaway,
    tblTaskType: 'creative_task',
    realWorldContext: 'การเขียนงานวิชาการ อีเมลทางการ และการสื่อสารระดับสากล (C1)',
    usefulLanguage: [
      { phrase: 'What matters most is...', meaning: 'สิ่งที่สำคัญที่สุดคือ...' },
      { phrase: 'Should you need further details...', meaning: 'หากคุณต้องการรายละเอียดเพิ่มเติม...' },
    ],
  });
  return {
    ...plan,
    twoW3P: {
      ...plan.twoW3P,
      present: {
        ...plan.twoW3P.present,
        focusSlideHint: p.focusSlideHint,
      },
      production: {
        ...plan.twoW3P.production,
        peerCheckPrompt: p.peerCheckPrompt,
      },
    },
  };
}

export const C1_MASTERY_UNITS: GrammarTeachingUnit[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 401 (ระดับ 6 • บทที่ 6.1): การเน้นน้ำหนักประโยคและการสลับตำแหน่งกริยาช่วย
  // ═══════════════════════════════════════════════════════════════════════════
  {
    unitNumber: 401,
    id: 'c1-401-cleft-and-negative-inversion',
    title: 'บทที่ 6.1 [C1 เชี่ยวชาญ]: การเน้นน้ำหนักประโยคและการสลับกริยาช่วยขึ้นหน้า (Cleft Sentences & Negative Inversion)',
    subtitle: 'ยกระดับการพูดและเขียนให้มีพลัง ชัดเจน และเป็นธรรมชาติเหมือนเจ้าของภาษาและงานวิชาการระดับสูง',
    gradeLevel: 'CEFR_C1',
    gradeLabel: 'ระดับที่ 6 — เชี่ยวชาญ (C1)',
    category: 'structures',
    categoryLabel: 'โครงสร้างระดับเชี่ยวชาญ',
    durationMinutes: 50,
    cefrBand: 'C1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 3.1', 'ต 4.2'],
    targetSkills: ['reading', 'writing', 'speaking'],
    l1InterferenceFocus: [
      'ภาษาไทยเน้นความด้วยการพูดเสียงดังหรือเติมคำว่า "นั่นแหละ / เอง" แต่ภาษาอังกฤษเปลี่ยนโครงสร้างประโยค',
      'ลืมสลับกริยาช่วยมาหน้าประธานเมื่อขึ้นต้นประโยคด้วยคำเชิงปฏิเสธหรือจำกัด (Not only, Never, Rarely)',
    ],
    onetPartFocus: 'ระดับเชี่ยวชาญ C1 — งานเขียนวิชาการ สุนทรพจน์ และข้อสอบระดับสูง (A-Level / IELTS / TOEFL)',
    goldenTrick:
      'อยากเน้นจุดไหนให้ดึงมาวางหลัง "It is ... that ..." หรือ "What ... is ..." และเมื่อขึ้นต้นประโยคด้วยคำปฏิเสธ (Not only / Never / Rarely) ให้สลับ "กริยาช่วย + ประธาน" เหมือนตั้งคำถามทันที',
    overview:
      'ผู้เรียนระดับเชี่ยวชาญไม่ได้สื่อสารแค่ "ถูกไวยากรณ์" แต่สามารถควบคุม "จุดโฟกัสและน้ำหนักอารมณ์" ของประโยคได้ บทเรียนนี้พาเจาะลึก 2 เครื่องมือหลักของภาษาอังกฤษระดับ C1 คือ ประโยคเน้นความ (Cleft Sentences) และการสลับตำแหน่งกริยาช่วยเมื่อขึ้นต้นด้วยคำเชิงลบ (Negative Inversion)',
    conceptSlides: [
      {
        slideTitle: '1. ทำไมต้องเรียนเรื่องนี้? เทียบวิธี "เน้นคำ" ของภาษาไทยกับภาษาอังกฤษ',
        keyFormula:
          'ภาษาไทยเน้นด้วยคำลงท้าย ("นั่นแหละ / นี่เอง") | ภาษาอังกฤษเน้นด้วยการ "จัดรูปประโยคใหม่" เช่น It is [จุดที่เน้น] that ... และ What [สิ่งที่ทำ/คิด] is ...',
        thaiContrastIntro:
          'เวลาคนไทยอยากเน้นว่า "พี่สาวต่างหากที่เป็นคนช่วยฉัน ไม่ใช่เพื่อน" เรามักจะเติมคำว่า "ต่างหาก" หรือ "นั่นแหละ" ลงไปเฉยๆ โดยเรียงประโยคเหมือนเดิม แต่ในงานเขียนและการนำเสนอภาษาอังกฤษระดับสูง (ที่ไม่มีเสียงเน้นช่วย) เจ้าของภาษาจะใช้โครงสร้าง Cleft Sentence แยกประโยคออกเป็น 2 ท่อนเพื่อส่องไฟสปอตไลต์ไปที่คำสำคัญโดยตรง',
        thaiVsEnglishPairs: [
          {
            thaiHabit: 'แปลคำว่า "ต่างหาก / นั่นแหละ" ด้วยการพูดซ้ำหรือเติมคำธรรมดา',
            wrongLiteral: 'My sister really helped me, not my friend (ถูกแต่ยังไม่เฉียบคมในงานเขียน)',
            correctEnglish: 'It was my sister who helped me finish the project, not my friend.',
            explanation: 'วางจุดที่ต้องการเน้น (my sister) ไว้หลัง It was แล้วตามด้วย who/that เพื่อให้ผู้อ่านโฟกัสทันที',
          },
          {
            thaiHabit: 'อยากเน้นสิ่งที่ต้องการที่สุด แต่เขียนแบบประโยคธรรมดาเรียบๆ',
            wrongLiteral: 'Thai students need daily speaking practice the most.',
            correctEnglish: 'What Thai students need most is daily speaking practice.',
            explanation: 'ขึ้นต้นด้วย What ... is ... ทำให้ประโยคมีจังหวะรอเฉลย สร้างน้ำหนักและความน่าสนใจสูงกว่ามาก',
          },
          {
            thaiHabit: 'ขึ้นต้นด้วย Not only แล้วเรียง ประธาน + กริยา ตามความเคยชิน',
            wrongLiteral: 'Not only she speaks English well, but she also writes clearly.',
            correctEnglish: 'Not only does she speak English well, but she also writes clearly.',
            explanation: 'เมื่อวางคำเชิงปฏิเสธ/จำกัดไว้ต้นประโยค ต้องสลับกริยาช่วย (does) มาหน้าประธาน (she) ทันที',
          },
        ],
        bulletPoints: [
          '【แก่นของ Cleft Sentences】 คำว่า Cleft แปลว่า "แบ่งครึ่ง" คือการแบ่งประโยคธรรมดา 1 ประโยคออกเป็น 2 ส่วน เพื่อยกส่วนที่ต้องการเน้นให้โดดเด่นที่สุด',
          '【ใช้จริงตอนไหน】 ใช้ตอนแก้ความเข้าใจผิด (ไม่ใช่ A แต่เป็น B ต่างหาก), ใช้ตอนสรุปประเด็นสำคัญในเรียงความ และใช้ในการพูดนำเสนอให้น่าฟัง',
          '【ใช้ได้ทั้ง 2 แบบหลัก】 แบบที่ 1 คือ It-Cleft (เน้นคน เวลา สถานที่ หรือเหตุผล) และแบบที่ 2 คือ What-Cleft (เน้นการกระทำ ความต้องการ หรือผลลัพธ์)',
        ],
        signalTable: [
          {
            categoryBadge: 'แบบที่ 1: เน้นด้วย It is / It was',
            colorTheme: 'blue',
            signal: 'It is / It was + [สิ่งที่อยากเน้น] + that / who + ส่วนที่เหลือ',
            ruleOrMeaning:
              'ใช้ It is กับเรื่องปัจจุบัน และ It was กับเรื่องอดีต ถ้าสิ่งที่เน้นเป็น "คน" ใช้ who หรือ that ได้ ส่วนสิ่งของ เวลา สถานที่ ใช้ that เสมอ',
            example: 'It was consistent daily reading that improved her vocabulary so quickly.',
            exampleTranslation: 'การอ่านหนังสืออย่างสม่ำเสมอทุกวันต่างหาก ที่ทำให้คำศัพท์ของเธอพัฒนาเร็วขนาดนี้',
            extraExamples: [
              {
                sentence: 'It is in Chiang Mai that the annual lantern festival draws visitors from around the world.',
                translation: 'ที่เชียงใหม่นี่เองที่เทศกาลยี่เป็งประจำปีดึงดูดนักท่องเที่ยวจากทั่วโลก',
                note: 'เน้น "สถานที่" โดยยก in Chiang Mai มาวางหลัง It is',
              },
              {
                sentence: 'It was not the difficulty of the test, but the lack of sleep that lowered his score.',
                translation: 'ไม่ใช่ความยากของข้อสอบ แต่เป็นการนอนไม่พอต่างหากที่ทำให้คะแนนเขาลดลง',
                note: 'ใช้โครงสร้าง It was not A, but B that... เพื่อแก้ความเข้าใจผิดได้อย่างทรงพลัง',
              },
            ],
          },
          {
            categoryBadge: 'แบบที่ 2: เน้นด้วย What ... is / was',
            colorTheme: 'emerald',
            signal: 'What + ประธาน + กริยา + is / was + [คำตอบที่อยากเน้น]',
            ruleOrMeaning:
              'แปลในใจว่า "สิ่งที่...คือ..." ก้อน What ทั้งก้อนทำหน้าที่เป็นประธานเอกพจน์ จึงใช้ is หรือ was (ยกเว้นคำตอบข้างหลังเป็นคำนามพหูพจน์ชัดๆ ใช้ are/were ได้)',
            example: 'What matters most in language learning is confidence to make mistakes.',
            exampleTranslation: 'สิ่งที่สำคัญที่สุดในการเรียนภาษาคือความกล้าที่จะลองผิดลองถูก',
            extraExamples: [
              {
                sentence: 'What the community really needs is a quiet public library open on weekends.',
                translation: 'สิ่งที่ชุมชนต้องการจริงๆ คือห้องสมุดสาธารณะเงียบๆ ที่เปิดในวันหยุดสุดสัปดาห์',
                note: 'สร้างจังหวะ "ปูเรื่อง → เฉลยประเด็นหลัก" เหมาะมากกับประโยคเปิดหรือสรุปย่อหน้า',
              },
              {
                sentence: 'What impressed the judges was how calmly the student answered every question.',
                translation: 'สิ่งที่ทำให้กรรมการประทับใจคือความใจเย็นที่นักเรียนตอบทุกคำถาม',
                note: 'ใช้กับอดีตจึงเลือก was และตามด้วยอนุประโยคคำนามได้',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'เขียนเน้นสถานที่หรือเวลาแล้วเผลอใช้ where / when แทน that เช่น It was in 2024 when we met.',
          howToFix: 'ในภาษาอังกฤษมาตรฐานแบบทางการ หลัง It is / It was + สถานที่หรือเวลา ให้ใช้ that เสมอ (It was in 2024 that we met.)',
        },
        teacherScript:
          'เริ่มจากประโยคง่ายๆ "Ploy cooked pad thai yesterday." แล้วชวนนักเรียนลองเปลี่ยนจุดเน้น 3 แบบ: เน้นพลอย (It was Ploy who...), เน้นผัดไทย (It was pad thai that...), เน้นเมื่อวาน (It was yesterday that...) เพื่อให้เห็นว่าการเน้นในภาษาอังกฤษคือการย้ายจุดโฟกัสของประโยค',
      },
      {
        slideTitle: '2. การสลับตำแหน่งกริยาช่วยเมื่อขึ้นต้นด้วยคำเชิงลบ (Negative Inversion)',
        keyFormula:
          '[คำเชิงปฏิเสธหรือจำกัดต้นประโยค] + [กริยาช่วย: do/does/did, have/has/had, is/was, can/will] + [ประธาน] + [กริยาแท้]',
        thaiContrastIntro:
          'ในภาษาอังกฤษปกติ เราวางประธานก่อนกริยาเสมอ แต่เมื่อต้องการเน้นน้ำเสียงให้ทรงพลัง (เช่น ในสุนทรพจน์ บทความข่าว หรือเรียงความระดับ B2–C1) เจ้าของภาษาจะดึงคำที่มีความหมายเชิงลบหรือจำกัด เช่น Never (ไม่เคยเลย), Rarely (แทบไม่เคย), Not only (ไม่เพียงแต่), Little (แทบไม่รู้เลย), Only after (ต่อเมื่อ...เท่านั้น) มาวางไว้หน้าสุดของประโยค แล้วสลับกริยาช่วยขึ้นมาหน้าประธานเหมือนโครงสร้างประโยคคำถาม',
        bulletPoints: [
          '【กฎเหล็ก 1 เดียว】 เมื่อคำกลุ่มปฏิเสธหรือจำกัดอยู่ "หน้าสุดของประโยค" ให้สลับ "กริยาช่วย + ประธาน" ทันที (ถ้าประโยคเดิมไม่มีกริยาช่วย ให้ดึง do / does / did มาช่วย)',
          '【กลุ่มคำที่พบบ่อยที่สุด 6 คำ】 Never (ไม่เคยเลย) • Rarely / Seldom (แทบไม่เคย) • Not only ... but also (ไม่เพียงแต่...แต่ยัง) • Little (แทบไม่รู้เลย) • No sooner ... than (ทันทีที่...ก็) • Hardly ... when (แทบจะทันทีที่...ก็)',
          '【ข้อควรระวังเรื่องกริยาแท้】 เมื่อดึง do / does / did มาไว้หน้าประธานแล้ว กริยาแท้ข้างหลังต้องกลับเป็น "กริยาช่องที่ 1 รูปเดิม (ไม่เติม -s/-ed)" เสมอ!',
        ],
        signalTable: [
          {
            categoryBadge: 'Never / Rarely / Seldom',
            colorTheme: 'purple',
            signal: 'Never / Rarely / Seldom + กริยาช่วย + ประธาน + กริยาแท้',
            ruleOrMeaning: 'ใช้เน้นความแปลกใจหรือความหายากของเหตุการณ์ (ไม่เคย...เลยในชีวิต / แทบจะไม่เคยเห็นมาก่อน)',
            example: 'Never have I seen such teamwork among first-year students.',
            exampleTranslation: 'ฉันไม่เคยเห็นการทำงานเป็นทีมที่ยอดเยี่ยมขนาดนี้ในหมู่นักเรียนปีหนึ่งมาก่อนเลย',
            extraExamples: [
              {
                sentence: 'Rarely does a rural school receive international recognition so quickly.',
                translation: 'น้อยครั้งมากที่โรงเรียนในต่างจังหวัดจะได้รับการยอมรับระดับนานาชาติรวดเร็วเพียงนี้',
                note: 'ประโยคเดิมเป็น Present Simple (receives) จึงดึง does มาหน้าประธาน และเปลี่ยน receives กลับเป็น receive รูปเดิม',
              },
              {
                sentence: 'Seldom had the villagers experienced such cool weather in April.',
                translation: 'ชาวบ้านแทบไม่เคยสัมผัสอากาศเย็นสบายขนาดนี้ในเดือนเมษายนมาก่อน',
                note: 'มี had อยู่แล้ว จึงยก had มาหน้าประธาน the villagers ได้เลย',
              },
            ],
          },
          {
            categoryBadge: 'Not only ... but also',
            colorTheme: 'amber',
            signal: 'Not only + กริยาช่วย + ประธาน + กริยาแท้, but + ประธาน + also + ...',
            ruleOrMeaning: 'สลับตำแหน่งเฉพาะ "ท่อนหน้า" ที่ตามหลัง Not only ส่วนท่อนหลัง (but ... also) เรียง ประธาน + กริยา ตามปกติ',
            example: 'Not only did the students win the debate, but they also earned praise for politeness.',
            exampleTranslation: 'ไม่เพียงแต่นักเรียนจะชนะการโต้วาที แต่พวกเขายังได้รับคำชมเรื่องความสุภาพอีกด้วย',
            extraExamples: [
              {
                sentence: 'Not only does regular exercise strengthen the body, but it also sharpens memory.',
                translation: 'การออกกำลังกายสม่ำเสมอไม่เพียงทำให้ร่างกายแข็งแรง แต่ยังช่วยให้ความจำเฉียบคมขึ้นด้วย',
                note: 'ประโยคคุณภาพสูงมากสำหรับใช้ในเรียงความภาษาอังกฤษระดับ ม.ปลายและมหาวิทยาลัย',
              },
            ],
          },
          {
            categoryBadge: 'No sooner ... than / Hardly ... when',
            colorTheme: 'rose',
            signal: 'No sooner + had + ประธาน + กริยาช่องที่ 3 + than + อดีตปกติ | Hardly + had + ประธาน + กริยาช่องที่ 3 + when + อดีตปกติ',
            ruleOrMeaning: 'แปลว่า "พอเหตุการณ์ที่ 1 เพิ่งจบลงปุ๊บ เหตุการณ์ที่ 2 ก็เกิดขึ้นทันที" จำคู่คำเชื่อมให้แม่น: No sooner คู่ than / Hardly คู่ when',
            example: 'No sooner had we stepped outside the hall than heavy rain began to fall.',
            exampleTranslation: 'พอพวกเราเพิ่งก้าวเท้าออกจากหอประชุม ฝนก็เทลงมาอย่างหนักทันที',
            extraExamples: [
              {
                sentence: 'Hardly had the teacher finished explaining when three students raised their hands.',
                translation: 'คุณครูเพิ่งอธิบายจบหมาดๆ นักเรียนสามคนก็ยกมือถามทันที',
                note: 'ระวังห้ามสลับคู่คำเชื่อม (ห้ามใช้ No sooner... when และห้ามใช้ Hardly... than)',
              },
            ],
          },
          {
            categoryBadge: 'Only after / Only when / Only by',
            colorTheme: 'blue',
            signal: 'Only after / Only when + [ประโยคเหตุการณ์ที่ 1], + กริยาช่วย + ประธาน + กริยาแท้ (สลับที่ประโยคหลัก!)',
            ruleOrMeaning: 'จุดปราบเซียน! เมื่อขึ้นต้นด้วย Only after / Only when ต้องไปสลับกริยาช่วยกับประธานที่ "ประโยคหลักท่อนที่ 2" ไม่ใช่ท่อนแรก',
            example: 'Only after she practiced speaking aloud every day did her pronunciation truly improve.',
            exampleTranslation: 'ต่อเมื่อเธอฝึกพูดออกเสียงทุกวันเท่านั้น การออกเสียงของเธอจึงพัฒนาขึ้นอย่างแท้จริง',
            extraExamples: [
              {
                sentence: 'Only by reading widely can learners develop a natural sense of English rhythm.',
                translation: 'ด้วยการอ่านอย่างกว้างขวางเท่านั้น ผู้เรียนจึงจะพัฒนาสัมผัสจังหวะภาษาอังกฤษที่เป็นธรรมชาติได้',
                note: 'หลัง Only by + กริยาเติม -ing ให้สลับ can มาหน้า learners ทันที',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'สลับผิดท่อนในโครงสร้าง Only after / Only when เช่น Only after did she read the book, she understood.',
          howToFix: 'จำง่ายๆ ว่าท่อนหลัง Only after เป็นแค่ "ส่วนขยายเวลา" ให้เรียงปกติ แล้วไปสลับ "กริยาช่วย + ประธาน" ที่ประโยคหลักท่อนหลัง: Only after she read the book did she understand.',
        },
        teacherScript:
          'เขียนโครงสร้างคำถามง่ายๆ บนกระดาน: "Does she speak English?" แล้ววางคำว่า "Not only" ไว้ข้างหน้าพร้อมลบเครื่องหมายคำถาม → "Not only does she speak English..." นักเรียนจะเห็นทันทีว่าการสลับตำแหน่งไม่ได้ยากเลย มันคือโครงสร้างเดียวกับการตั้งคำถามที่รู้จักดีอยู่แล้ว!',
      },
      {
        slideTitle: '3. ตัวอย่างประโยคบริบทชีวิตจริงของคนไทย ไล่ระดับ 3 ขั้น (ง่าย → กลาง → ประยุกต์)',
        keyFormula: 'สังเกต 3 ระดับ: ประโยคเน้นความพื้นฐาน → ประโยคสลับกริยาช่วยในงานเขียน → ประโยคผสมระดับบทความวิชาการ',
        bulletPoints: [
          '【วิธีอ่านตัวอย่างให้ได้ผล】 กดฟังเสียงอ่านทุกประโยค สังเกตว่าคำที่ถูกเน้นมักออกเสียงหนักและชัดกว่าส่วนอื่น',
          '【สังเกตความหมายแฝง】 เปรียบเทียบในใจว่าประโยคเหล่านี้ให้ความรู้สึกหนักแน่นกว่าประโยคธรรมดาอย่างไร',
        ],
        signalTable: [],
        gradedExamples: [
          {
            level: 'basic',
            sentence: 'It was my grandmother who taught me how to cook traditional curry.',
            translation: 'คุณยายของฉันต่างหากที่เป็นคนสอนฉันทำแกงไทยแบบดั้งเดิม',
            note: 'ระดับพื้นฐาน: ใช้ It was + คน + who เพื่อเน้นตัวบุคคลในเรื่องอดีต',
          },
          {
            level: 'basic',
            sentence: 'What I enjoy most about weekends is spending quiet time with my family.',
            translation: 'สิ่งที่ฉันชอบที่สุดเกี่ยวกับวันหยุดสุดสัปดาห์คือการใช้เวลาสงบๆ กับครอบครัว',
            note: 'ระดับพื้นฐาน: ใช้ What + ประธาน + กริยา + is เพื่อเน้นกิจกรรมที่ชอบที่สุด',
          },
          {
            level: 'basic',
            sentence: 'Never have I tasted mango sticky rice as fresh as this.',
            translation: 'ฉันไม่เคยกินข้าวเหนียวมะม่วงที่สดอร่อยขนาดนี้มาก่อนเลย',
            note: 'ระดับพื้นฐาน: ขึ้นต้นด้วย Never แล้วสลับ have มาหน้า I',
          },
          {
            level: 'intermediate',
            sentence: 'Not only does this learning platform teach grammar, but it also trains listening and speaking.',
            translation: 'แพลตฟอร์มการเรียนรู้นี้ไม่เพียงสอนไวยากรณ์ แต่ยังฝึกการฟังและการพูดอีกด้วย',
            note: 'ระดับกลาง: ประโยค Present Simple ดึง does มาหน้าประธาน และคงรูปกริยา teach เป็นช่องที่ 1 รูปเดิม',
          },
          {
            level: 'intermediate',
            sentence: 'Little did the students realize how much their daily vocabulary practice would help in the exam.',
            translation: 'นักเรียนแทบไม่รู้ตัวเลยว่าการฝึกคำศัพท์ทุกวันจะช่วยพวกเขาในห้องสอบได้มากขนาดนี้',
            note: 'ระดับกลาง: Little did + ประธาน + กริยาช่องที่ 1 รูปเดิม ใช้เล่าเรื่องราวที่เพิ่งมารู้ความจริงภายหลังได้อย่างมีเสน่ห์',
          },
          {
            level: 'intermediate',
            sentence: 'It was not until midnight that the robotics team finally solved the coding error.',
            translation: 'จนกระทั่งเที่ยงคืนนั่นแหละ ทีมหุ่นยนต์จึงแก้ข้อผิดพลาดของโค้ดได้สำเร็จ',
            note: 'ระดับกลาง: โครงสร้าง It was not until + เวลา + that... ใช้เน้นว่าต้องรอนานแค่ไหนกว่าจะสำเร็จ',
          },
          {
            level: 'applied',
            sentence: 'Only when schools connect grammar rules to real communication do students stop fearing English.',
            translation: 'ต่อเมื่อโรงเรียนเชื่อมโยงกฎไวยากรณ์เข้ากับการสื่อสารจริงเท่านั้น นักเรียนจึงจะเลิกกลัวภาษาอังกฤษ',
            note: 'ระดับประยุกต์: ขึ้นต้นด้วย Only when + ประโยคเงื่อนไข แล้วสลับ do มาหน้าประธาน students ในประโยคหลัก',
          },
          {
            level: 'applied',
            sentence: 'Not until the final report was published did the committee recognize the full impact of the policy.',
            translation: 'จนกระทั่งรายงานฉบับสุดท้ายถูกเผยแพร่นั่นแหละ คณะกรรมการจึงตระหนักถึงผลกระทบเต็มรูปแบบของนโยบาย',
            note: 'ระดับประยุกต์: โครงสร้าง Not until ต้นประโยค สลับ did มาหน้า the committee ที่ประโยคหลัก',
          },
          {
            level: 'applied',
            sentence: 'What distinguishes a fluent speaker from a hesitant learner is not perfection, but the willingness to communicate.',
            translation: 'สิ่งที่แยกผู้พูดที่คล่องแคล่วออกจากผู้เรียนที่ลังเลไม่ใช่ความสมบูรณ์แบบ แต่คือความเต็มใจที่จะสื่อสาร',
            note: 'ระดับประยุกต์: ผสาน What-Cleft เข้ากับโครงสร้าง contrast (not A, but B) เหมาะอย่างยิ่งสำหรับบทความและสุนทรพจน์',
          },
        ],
        commonTrap: {
          trap: 'ใช้ Negative Inversion พร่ำเพรื่อทุกประโยคในย่อหน้าเดียว ทำให้ภาษาดูแข็งและไม่เป็นธรรมชาติ',
          howToFix: 'ใช้เพียง 1–2 ประโยคต่อย่อหน้าในจุดที่ต้องการ "เน้นน้ำหนักสูงสุด" เช่น ประโยคเปิดประเด็น หรือประโยคสรุปปิดท้าย',
        },
        teacherScript:
          'ให้นักเรียนเลือก 1 ประโยคจากกลุ่มระดับกลางหรือประยุกต์ แล้วลองปรับเปลี่ยนคำศัพท์ให้เป็นเรื่องจริงของโรงเรียนตัวเอง จะช่วยให้จำโครงสร้างได้ยาวนานกว่าการท่องสูตร',
      },
      {
        slideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: แปลงประโยคธรรมดาเป็นประโยคระดับ C1)',
        keyFormula: '3 ขั้นตอนเปลี่ยนประโยคเรียบๆ ให้มีพลัง: 1) เลือกจุดที่ต้องการเน้น → 2) เลือกโครงสร้าง (It / What / คำปฏิเสธต้นประโยค) → 3) เช็กกริยาช่วยและรูปกริยาแท้',
        bulletPoints: [
          '【ทำไมต้องดูวิธีคิดทีละขั้น】 งานวิจัยด้าน Cognitive Load Theory (Sweller) พบว่าการศึกษาตัวอย่างที่มีการเฉลยวิธีคิดทีละก้าวช่วยให้ผู้เรียนเข้าใจโครงสร้างซับซ้อนได้เร็วและพลาดน้อยกว่าการเดาเอง',
        ],
        signalTable: [],
        workedExamples: [
          {
            title: 'ตัวอย่างวิธีคิดที่ 1: เน้นจุดสำคัญด้วย It-Cleft',
            thaiPrompt: 'โจทย์: แปลงประโยค "Lack of daily practice slows down Thai learners." ให้เน้นคำว่า "การขาดการฝึกฝนทุกวันต่างหาก"',
            steps: [
              'ขั้นที่ 1 — เช็กกาลของประโยคเดิม: กริยาคือ slows down (ปัจจุบัน) ดังนั้นต้องขึ้นต้นด้วย "It is ..." (ไม่ใช่ It was)',
              'ขั้นที่ 2 — ยกกลุ่มคำที่ต้องการเน้นมาวางทันทีหลัง It is → "It is the lack of daily practice"',
              'ขั้นที่ 3 — เชื่อมด้วยคำว่า that แล้วนำส่วนที่เหลือของประโยคมาต่อท้าย → "that slows down Thai learners."',
            ],
            finalAnswer: 'It is the lack of daily practice that slows down Thai learners.',
            takeaway: 'เช็กกาลก่อนเสมอ (ปัจจุบันใช้ It is / อดีตใช้ It was) แล้วยกจุดเน้นมาไว้ตรงกลางก่อนคำว่า that',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 2: สร้างประโยคสลับตำแหน่งด้วย Not only ... but also',
            thaiPrompt: 'โจทย์: รวม 2 ประโยคนี้ให้มีพลังขึ้น "She manages the school club. She also mentors younger students."',
            steps: [
              'ขั้นที่ 1 — ขึ้นต้นประโยคด้วย "Not only" และดูกริยาของประโยคแรกคือ manages (ปัจจุบัน เอกพจน์ ไม่มีกริยาช่วย)',
              'ขั้นที่ 2 — ดึงกริยาช่วย "does" มาวางหน้าประธาน "she" แล้วเปลี่ยน manages กลับเป็นรูปเดิม "manage" → "Not only does she manage the school club,"',
              'ขั้นที่ 3 — เชื่อมท่อนที่สองด้วย "but she also ..." โดยเรียงประโยคตามปกติ (ไม่สลับท่อนหลัง) → "but she also mentors younger students."',
            ],
            finalAnswer: 'Not only does she manage the school club, but she also mentors younger students.',
            takeaway: 'สลับกริยาช่วยเฉพาะท่อนหน้าหลัง Not only เท่านั้น และอย่าลืมถอด -s ออกจากกริยาแท้เมื่อมี does แล้ว',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 3: แก้ประโยคที่สลับผิดท่อนใน Only after',
            thaiPrompt: 'โจทย์: ตรวจแก้ประโยคผิด "Only after did he receive feedback, he improved his essay."',
            steps: [
              'ขั้นที่ 1 — แยกประโยคออกเป็น 2 ท่อน: ท่อนขยายเวลา (Only after he received feedback) และประโยคหลัก (he improved his essay)',
              'ขั้นที่ 2 — คืนรูปท่อนขยายเวลาให้เรียงตามปกติ ไม่ต้องสลับ → "Only after he received feedback"',
              'ขั้นที่ 3 — ย้ายการสลับกริยาช่วยไปทำที่ "ประโยคหลัก" แทน: improved เป็นอดีต จึงดึง did มาหน้า he และคืน improved เป็น improve → "did he improve his essay."',
            ],
            finalAnswer: 'Only after he received feedback did he improve his essay.',
            takeaway: 'โครงสร้าง Only after / Only when / Not until ต้องเก็บการสลับ "กริยาช่วย + ประธาน" ไว้ใช้กับประโยคหลักท่อนที่ 2 เสมอ',
          },
        ],
        commonTrap: {
          trap: 'ลืมคืนกริยาแท้เป็นรูปเดิมหลัง did เช่น Never did he saw such a storm.',
          howToFix: 'ทุกครั้งที่ดึง do / does / did มาสลับหน้าประธาน ให้ตรวจเช็กกริยาแท้ข้างหลังทันทีว่ากลับเป็นช่องที่ 1 รูปเดิมแล้ว (Never did he see...)',
        },
        teacherScript:
          'ให้นักเรียนปิดคำตอบสุดท้ายแล้วไล่ถามทีละขั้น (ขั้น 1 → ขั้น 2 → ขั้น 3) จากนั้นให้ลองเปลี่ยนประโยคของตัวเองตามสูตร 3 ขั้นเดียวกัน',
      },
      {
        slideTitle: '5. เทียบประโยคถูก–ผิดที่คนไทยพลาดบ่อย & วิธีเช็กใน 5 วินาที',
        keyFormula: 'เช็ก 3 จุดก่อนส่งงาน: 1) คำปฏิเสธอยู่ต้นประโยคต้องสลับกริยาช่วย 2) Only after/when สลับท่อนหลัง 3) คู่คำเชื่อม No sooner...than / Hardly...when',
        bulletPoints: [
          '【เช็กจุดที่ 1】 เห็น Never / Rarely / Seldom / Not only / Little ขึ้นต้นประโยค → มองหากริยาช่วยหน้าประธานทันที',
          '【เช็กจุดที่ 2】 เห็น No sooner → คู่กับ than เสมอ | เห็น Hardly / Scarcely → คู่กับ when เสมอ',
          '【เช็กจุดที่ 3】 เห็น What + ประธาน + กริยา เป็นประธานประโยค → ตรวจว่ามีกริยาหลัก (is / was) มารองรับครบถ้วน ไม่ลืมกริยาหลัก',
        ],
        signalTable: [],
        spotDifferences: [
          {
            topic: 'Not only ต้นประโยคต้องสลับกริยาช่วย',
            summary: 'เมื่อวาง Not only หน้าสุด ต้องดึง does/did มาวางหน้าประธาน',
            correct: 'Not only does this app build vocabulary, but it also explains sentence patterns clearly.',
            wrong: 'Not only this app builds vocabulary, but it also explains sentence patterns clearly.',
          },
          {
            topic: 'จับคู่ No sooner กับ than ให้ถูก',
            summary: 'No sooner เป็นรูปขั้นกว่า จึงคู่กับ than (ห้ามใช้ when)',
            correct: 'No sooner had the bell rung than the students hurried to the cafeteria.',
            wrong: 'No sooner had the bell rung when the students hurried to the cafeteria.',
          },
          {
            topic: 'Only after / Only when สลับที่ประโยคหลักท่อนหลัง',
            summary: 'ห้ามสลับในท่อนขยายเวลา ให้ไปสลับกริยาช่วย + ประธานที่ท่อนหลัก',
            correct: 'Only when the data was verified did the team announce the results.',
            wrong: 'Only when was the data verified, the team announced the results.',
          },
          {
            topic: 'หลัง did / does กริยาแท้ต้องกลับเป็นรูปเดิม',
            summary: 'เมื่อมี did มารับหน้าที่บอกอดีตแล้ว กริยาข้างหลังห้ามเติม -ed ซ้ำ',
            correct: 'Little did they know that the small project would inspire the whole province.',
            wrong: 'Little did they knew that the small project would inspire the whole province.',
          },
        ],
        examScanSteps: [
          'สแกน 2–3 คำแรกของประโยค: ถ้าขึ้นต้นด้วย Never, Rarely, Seldom, Not only, Little, No sooner, Hardly, Only after/when/by ให้เตรียมเลือกช้อยส์ที่ "สลับกริยาช่วย + ประธาน"',
          'ถ้าเป็น Only after / Only when / Not until ให้ข้ามท่อนแรกไปเช็กการสลับที่ "ประโยคหลักท่อนที่ 2"',
          'ตรวจรูปกริยาแท้หลัง do / does / did ว่าต้องเป็นกริยาช่องที่ 1 รูปเดิมเสมอ',
        ],
        commonTrap: {
          trap: 'เห็นคำว่า Only ขึ้นต้นประโยคแล้วสลับทันทีแม้มันขยายแค่คำนามประธาน เช่น Only three students passed the test.',
          howToFix: 'ถ้า Only ขยาย "ประธาน" โดยตรง (Only three students...) ไม่ต้องสลับ! จะสลับเฉพาะเมื่อ Only นำหน้า "ส่วนขยายเวลา/เงื่อนไข/วิธีการ" (Only then, Only after, Only by) เท่านั้น',
        },
        teacherScript:
          'ย้ำจุดแยกแยะสำคัญ: "Only my brother knows." (ไม่สลับ เพราะ Only ขยายประธาน) เทียบกับ "Only after I asked did my brother tell me." (สลับ เพราะ Only after ขยายเวลา)',
      },
    ],
    practiceQuestions: [
      makeSingleTopicQuestion({
        id: 'u401-p1',
        questionNumber: 1,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.1 ข้อที่ 1',
        prompt: 'Not only ______ the national science award, but she also received a full scholarship.',
        promptTranslation: 'ไม่เพียงแต่เธอจะชนะรางวัลวิทยาศาสตร์ระดับชาติ แต่เธอยังได้รับทุนการศึกษาเต็มจำนวนอีกด้วย',
        choices: ['she won', 'did she win', 'did she won', 'she did win'],
        correctIndex: 1,
        clueText: 'ขึ้นต้นประโยคด้วยคำเชิงจำกัด "Not only" และประโยคหลังใช้กริยาอดีต (received)',
        howToApproach: [
          'สังเกตคำขึ้นต้นคือ Not only → ต้องสลับ "กริยาช่วย + ประธาน" ในท่อนหน้า',
          'ท่อนหลังใช้ received (อดีต) จึงเลือกกริยาช่วยอดีต did + ประธาน she + กริยาช่องที่ 1 รูปเดิม win',
        ],
        mustKnowRule: 'Not only + กริยาช่วย (do/does/did/have/had) + ประธาน + กริยาแท้รูปเดิม',
        essentialVocab: [
          { term: 'scholarship', partOfSpeech: 'คำนาม', meaning: 'ทุนการศึกษา', usageNote: 'receive a full scholarship = ได้รับทุนเต็มจำนวน' },
          { term: 'not only ... but also', partOfSpeech: 'คำเชื่อมคู่', meaning: 'ไม่เพียงแต่ ... แต่ยัง ... อีกด้วย', usageNote: 'เมื่อวางต้นประโยคต้องสลับกริยาช่วยหน้าประธาน' },
        ],
        explanation: 'ตอบ B (did she win) เพราะขึ้นต้นด้วย Not only ต้องสลับกริยาช่วย did มาหน้าประธาน she และคืนรูปกริยาแท้เป็น win (ช่องที่ 1 รูปเดิม)',
        choiceBreakdowns: [
          'ผิด เพราะไม่ได้สลับกริยาช่วยมาหน้าประธาน',
          'ถูกต้อง! สลับ did + she และใช้ win รูปเดิมถูกต้องครบถ้วน',
          'ผิด เพราะหลัง did ห้ามใช้กริยาช่องที่ 2 (won) ซ้ำ',
          'ผิด เพราะวางประธานไว้หน้า did ซึ่งยังไม่ได้สลับตำแหน่ง',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u401-p2',
        questionNumber: 2,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.1 ข้อที่ 2',
        prompt: 'No sooner had the train left the station ______ it started to rain heavily.',
        promptTranslation: 'พอรถไฟเพิ่งเคลื่อนออกจากสถานีได้ไม่ทันไร ฝนก็เริ่มตกลงมาอย่างหนัก',
        choices: ['when', 'while', 'than', 'that'],
        correctIndex: 2,
        clueText: 'ต้นประโยคใช้โครงสร้าง "No sooner had ..." ซึ่งมีคำว่า sooner (รูปขั้นกว่า)',
        howToApproach: [
          'มองคำขึ้นต้น No sooner → จำคู่คำเชื่อมมาตรฐาน: No sooner คู่กับ than เสมอ',
          'แยกให้ออกจาก Hardly / Scarcely ซึ่งใช้คู่กับ when',
        ],
        mustKnowRule: 'No sooner + had + ประธาน + กริยาช่องที่ 3 + than + ประโยคอดีต',
        essentialVocab: [
          { term: 'no sooner ... than', partOfSpeech: 'โครงสร้างเชื่อมเวลา', meaning: 'พอ ... เสร็จปุ๊บ ก็ ... ทันที', usageNote: 'ใช้คู่กับ than เสมอ' },
          { term: 'heavily', partOfSpeech: 'คำกริยาวิเศษณ์', meaning: 'อย่างหนัก', usageNote: 'rain heavily = ฝนตกหนัก' },
        ],
        explanation: 'ตอบ C (than) เพราะโครงสร้าง No sooner ... than ใช้คู่กับคำว่า than เท่านั้น (ส่วน when ใช้กับ Hardly / Scarcely)',
        choiceBreakdowns: [
          'ผิด เพราะ when ใช้คู่กับ Hardly / Scarcely ไม่ใช่ No sooner',
          'ผิด เพราะ while ใช้กับเหตุการณ์ที่กำลังดำเนินคู่ขนาน',
          'ถูกต้อง! No sooner คู่กับ than เสมอ',
          'ผิด เพราะ that ไม่ได้ใช้จับคู่กับ No sooner',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u401-p3',
        questionNumber: 3,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.1 ข้อที่ 3',
        prompt: 'Only after reviewing the research findings ______ the weakness in the old curriculum.',
        promptTranslation: 'ต่อเมื่อได้ทบทวนผลการวิจัยแล้วเท่านั้น ทีมงานจึงมองเห็นจุดอ่อนในหลักสูตรเดิม',
        choices: ['the team noticed', 'did the team notice', 'the team did notice', 'noticed the team'],
        correctIndex: 1,
        clueText: 'ขึ้นต้นด้วย "Only after + กลุ่มคำขยายเวลา" และช่องว่างอยู่ในตำแหน่งประโยคหลัก',
        howToApproach: [
          'สังเกตว่า Only after + reviewing ... เป็นส่วนขยายเวลาอยู่ด้านหน้า',
          'ดังนั้นประโยคหลักที่ตามมาต้องสลับ "กริยาช่วย + ประธาน + กริยาช่องที่ 1 รูปเดิม"',
        ],
        mustKnowRule: 'Only after / Only by + ส่วนขยาย + กริยาช่วย + ประธาน + กริยาแท้',
        essentialVocab: [
          { term: 'research findings', partOfSpeech: 'กลุ่มคำนาม', meaning: 'ข้อค้นพบจากงานวิจัย', usageNote: 'ใช้บ่อยในงานเขียนเชิงวิชาการ' },
          { term: 'curriculum', partOfSpeech: 'คำนาม', meaning: 'หลักสูตรการเรียนการสอน', usageNote: 'พหูพจน์คือ curricula หรือ curriculums' },
        ],
        explanation: 'ตอบ B (did the team notice) เพราะหลังส่วนขยาย Only after... ต้องสลับกริยาช่วย did มาหน้าประธาน the team และใช้กริยา notice รูปเดิม',
        choiceBreakdowns: [
          'ผิด เพราะเรียงปกติ ไม่ได้สลับกริยาช่วยมาหน้าประธาน',
          'ถูกต้อง! สลับ did + the team + notice รูปเดิม',
          'ผิด เพราะวางประธานไว้หน้า did',
          'ผิด เพราะในภาษาอังกฤษสมัยใหม่ไม่สลับกริยาแท้ (noticed) ขึ้นมาหน้าประธานโดยไม่มีกริยาช่วย',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u401-p4',
        questionNumber: 4,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.1 ข้อที่ 4',
        prompt: '______ Thai students need most to speak confidently is a safe space where mistakes are welcomed.',
        promptTranslation: 'สิ่งที่นักเรียนไทยต้องการมากที่สุดเพื่อให้พูดได้อย่างมั่นใจ คือพื้นที่ปลอดภัยที่เปิดรับความผิดพลาด',
        choices: ['That', 'What', 'Which', 'It'],
        correctIndex: 1,
        clueText: 'หลังประโยคมีกริยาหลัก "is a safe space..." และส่วนหน้าแปลว่า "สิ่งที่นักเรียนไทยต้องการมากที่สุด"',
        howToApproach: [
          'แปลโครงสร้างประโยค: [สิ่งที่นักเรียนไทยต้องการมากที่สุด] คือ พื้นที่ปลอดภัย',
          'โครงสร้างเน้นความ "สิ่งที่...คือ..." ต้องขึ้นต้นด้วย What (What-Cleft)',
        ],
        mustKnowRule: 'What + ประธาน + กริยา + is / was + สิ่งที่ต้องการเน้น',
        essentialVocab: [
          { term: 'confidently', partOfSpeech: 'คำกริยาวิเศษณ์', meaning: 'อย่างมั่นใจ', usageNote: 'ขยายกริยา speak' },
          { term: 'safe space', partOfSpeech: 'กลุ่มคำนาม', meaning: 'พื้นที่ปลอดภัยทางความรู้สึก', usageNote: 'คำที่ใช้บ่อยด้านการศึกษาและจิตวิทยา' },
        ],
        explanation: 'ตอบ B (What) เพราะ What แปลว่า "สิ่งที่..." ทำหน้าที่เปิดอนุประโยคเน้นความ (What-Cleft) โดยคู่กับกริยาหลัก is ด้านหลัง',
        choiceBreakdowns: [
          'ผิด เพราะ That ใช้เมื่อข้อความด้านหลังครบสมบูรณ์อยู่แล้ว (need ยังขาดกรรม)',
          'ถูกต้อง! What = สิ่งที่ (ทำหน้าที่เป็นกรรมของ need และเชื่อมกับ is)',
          'ผิด เพราะ Which ต้องมีคำนามอยู่ข้างหน้าเพื่อขยาย',
          'ผิด เพราะถ้าใช้ It ต้องตามด้วย is/was ทันที (It is a safe space that...)',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u401-p5',
        questionNumber: 5,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.1 ข้อที่ 5',
        prompt: 'Rarely ______ such clear explanations in an introductory English handbook.',
        promptTranslation: 'น้อยครั้งมากที่เราจะพบคำอธิบายที่ชัดเจนขนาดนี้ในคู่มือภาษาอังกฤษระดับเริ่มต้น',
        choices: ['readers find', 'do readers find', 'are readers find', 'does readers find'],
        correctIndex: 1,
        clueText: 'ขึ้นต้นด้วยคำบอกความถี่เชิงจำกัด "Rarely" และประธานคือ "readers" (พหูพจน์)',
        howToApproach: [
          'เห็น Rarely ต้นประโยค → ต้องสลับ "กริยาช่วย + ประธาน"',
          'เช็กประธาน readers เป็นพหูพจน์ และกริยาแท้คือ find → ต้องใช้กริยาช่วย do (ไม่ใช่ does หรือ are)',
        ],
        mustKnowRule: 'Rarely / Seldom + do/does/did + ประธาน + กริยาช่องที่ 1 รูปเดิม',
        essentialVocab: [
          { term: 'rarely', partOfSpeech: 'คำกริยาวิเศษณ์', meaning: 'น้อยครั้งมาก, แทบจะไม่เคย', usageNote: 'เมื่อวางต้นประโยคต้องสลับกริยาช่วย' },
          { term: 'introductory', partOfSpeech: 'คำคุณศัพท์', meaning: 'ระดับเบื้องต้น, ปูพื้นฐาน', usageNote: 'introductory handbook = คู่มือปูพื้นฐาน' },
        ],
        explanation: 'ตอบ B (do readers find) เพราะ Rarely อยู่ต้นประโยคจึงต้องสลับกริยาช่วย และประธาน readers เป็นพหูพจน์จึงใช้ do + find',
        choiceBreakdowns: [
          'ผิด เพราะไม่ได้สลับกริยาช่วยมาหน้าประธาน',
          'ถูกต้อง! do สอดคล้องกับประธานพหูพจน์ readers และตามด้วย find รูปเดิม',
          'ผิด เพราะหลัง are ต้องตามด้วยกริยาเติม -ing หรือช่องที่ 3 ไม่ใช่ find รูปเดิม',
          'ผิด เพราะ does ใช้กับประธานเอกพจน์ แต่ readers เป็นพหูพจน์',
        ],
      }),
    ],
    realOnetQuestions: [
      makeSingleTopicQuestion({
        id: 'u401-e1',
        questionNumber: 1,
        sourceTag: 'ข้อสอบประยุกต์ระดับ C1 (A-Level / IELTS Style) ข้อที่ 1',
        prompt: 'It was not the cost of the course, but the unclear structure ______ discouraged beginners from continuing.',
        promptTranslation: 'ไม่ใช่ค่าใช้จ่ายของคอร์ส แต่เป็นโครงสร้างที่สับสนต่างหากที่ทำให้ผู้เริ่มต้นท้อใจจนเลิกเรียน',
        choices: ['what', 'which', 'that', 'where'],
        correctIndex: 2,
        clueText: 'โครงสร้างประโยคเน้นความ "It was not A, but B ______ ..."',
        howToApproach: [
          'มองโครงสร้างภาพรวม: It was [จุดเน้น] + that + ส่วนที่เหลือ',
          'ในประโยค It-Cleft ใช้คำเชื่อม that เพื่อเชื่อมไปยังกริยา discouraged',
        ],
        mustKnowRule: 'It is / It was + [สิ่งที่เน้น] + that + ส่วนที่เหลือของประโยค',
        essentialVocab: [
          { term: 'discourage', partOfSpeech: 'คำกริยา', meaning: 'ทำให้ท้อใจ, ขัดขวางไม่ให้ทำต่อ', usageNote: 'discourage someone from doing something' },
        ],
        explanation: 'ตอบ C (that) เพราะเป็นโครงสร้างประโยคเน้นความ It was ... that ... โดยเน้นที่ the unclear structure',
        choiceBreakdowns: [
          'ผิด เพราะ what ไม่ใช้เป็นคำเชื่อมหลังคำนามในโครงสร้าง It-Cleft',
          'ผิด เพราะโครงสร้าง It-Cleft มาตรฐานใช้ that (หรือ who กับคน)',
          'ถูกต้อง! It was not A, but B that...',
          'ผิด เพราะ the unclear structure ไม่ใช่สถานที่',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u401-e2',
        questionNumber: 2,
        sourceTag: 'ข้อสอบประยุกต์ระดับ C1 (A-Level / IELTS Style) ข้อที่ 2',
        prompt: 'Little ______ when she started her study journal that it would become a guide for hundreds of classmates.',
        promptTranslation: 'เธอแทบไม่รู้ตัวเลยตอนเริ่มเขียนสมุดบันทึกการเรียนว่ามันจะกลายเป็นคู่มือให้เพื่อนร่วมชั้นหลายร้อยคน',
        choices: ['she knew', 'did she know', 'had she knew', 'she did know'],
        correctIndex: 1,
        clueText: 'ขึ้นต้นด้วยคำเชิงจำกัด "Little" และเล่าเหตุการณ์ในอดีต (when she started...)',
        howToApproach: [
          'Little วางต้นประโยคในความหมาย "แทบไม่รู้เลย" ต้องสลับกริยาช่วยมาหน้าประธาน',
          'เล่าเรื่องในอดีตจึงใช้ did + ประธาน she + กริยาช่องที่ 1 รูปเดิม know',
        ],
        mustKnowRule: 'Little + did + ประธาน + know / realize + that ...',
        essentialVocab: [
          { term: 'study journal', partOfSpeech: 'กลุ่มคำนาม', meaning: 'สมุดบันทึกการเรียนรู้', usageNote: 'ใช้จดสรุปสิ่งที่เรียนแต่ละวัน' },
        ],
        explanation: 'ตอบ B (did she know) เพราะเป็นสำนวนสลับตำแหน่งระดับสูง Little did + ประธาน + know (แทบไม่รู้เลย)',
        choiceBreakdowns: [
          'ผิด เพราะไม่ได้สลับกริยาช่วย',
          'ถูกต้อง! Little did she know = เธอแทบไม่รู้เลย',
          'ผิด เพราะหลัง had ต้องเป็นกริยาช่องที่ 3 (known) ไม่ใช่ knew',
          'ผิด เพราะไม่ได้สลับ did มาหน้าประธาน',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u401-e3',
        questionNumber: 3,
        sourceTag: 'ข้อสอบประยุกต์ระดับ C1 (A-Level / IELTS Style) ข้อที่ 3',
        prompt: 'Only when the school reduced unnecessary jargon ______ to enjoy reading grammar guides on their own.',
        promptTranslation: 'ต่อเมื่อโรงเรียนลดตัวย่อและศัพท์เทคนิคที่ไม่จำเป็นลงเท่านั้น นักเรียนจึงเริ่มสนุกกับการอ่านคู่มือไวยากรณ์ด้วยตัวเอง',
        choices: ['students began', 'did students begin', 'began students', 'did students began'],
        correctIndex: 1,
        clueText: 'ขึ้นต้นด้วย "Only when + ประโยคอดีต (reduced)" และช่องว่างคือประโยคหลัก',
        howToApproach: [
          'ท่อนหน้าคือ Only when ... reduced (อดีต) → ประโยคหลักท่อนหลังต้องสลับกริยาช่วยอดีต did มาหน้าประธาน',
          'หลัง did ต้องใช้กริยาช่องที่ 1 รูปเดิมคือ begin (ห้ามใช้ began)',
        ],
        mustKnowRule: 'Only when + ประโยคขยาย, + did + ประธาน + กริยาช่องที่ 1 รูปเดิม',
        essentialVocab: [
          { term: 'jargon', partOfSpeech: 'คำนาม (นับไม่ได้)', meaning: 'ศัพท์เฉพาะทางหรือตัวย่อที่คนทั่วไปเข้าใจยาก', usageNote: 'unnecessary jargon = ศัพท์เทคนิคที่ไม่จำเป็น' },
        ],
        explanation: 'ตอบ B (did students begin) เพราะโครงสร้าง Only when ต้นประโยคบังคับให้สลับ did + students ที่ประโยคหลัก และใช้ begin รูปเดิม',
        choiceBreakdowns: [
          'ผิด เพราะไม่ได้สลับกริยาช่วยมาหน้าประธาน',
          'ถูกต้อง! did + students + begin (ช่องที่ 1 รูปเดิม)',
          'ผิด เพราะต้องใช้กริยาช่วย did ไม่สลับกริยาแท้ began ขึ้นมาเอง',
          'ผิด เพราะหลัง did ห้ามใช้ began (ช่องที่ 2)',
        ],
      }),
    ],
    dualModePlan: makeSingleTopicPlan({
      unitNumber: 401,
      cheatSheetId: 'c1-cleft-inversion',
      hookPrompt: 'เขียน 2 ประโยคเทียบกันบนกระดาน: "She speaks English well and writes clearly." vs "Not only does she speak English well, but she also writes clearly." แล้วถามนักเรียนว่าประโยคไหนฟังดูมีพลังและเหมาะกับสุนทรพจน์มากกว่ากัน',
      quickCheckQuestions: [
        'ถ้าอยากเน้นคำว่า "การฝึกทุกวันต่างหาก" ในภาษาอังกฤษ ใช้โครงสร้างขึ้นต้นแบบไหนได้บ้าง?',
        'เมื่อวาง Not only ไว้ต้นประโยค ต้องสลับตำแหน่งคำในท่อนหน้าหรือท่อนหลัง?',
      ],
      focusSlideHint: 'เน้นให้เห็นโครงสร้าง 2 แบบชัดเจน: การส่องสปอตไลต์ (It is...that / What...is) และการสลับกริยาช่วยเมื่อขึ้นต้นด้วยคำปฏิเสธ',
      notebookSummaryTarget: 'จดตัวอย่างที่แต่งเอง 3 ประโยค: It-Cleft 1 ประโยค, What-Cleft 1 ประโยค, และ Not only / Never 1 ประโยค',
      productionGoal: 'เขียนย่อหน้าแนะนำแนวทางการเรียนภาษาอังกฤษให้รุ่นน้อง (4–5 ประโยค) โดยแทรกประโยคเน้นความและ Negative Inversion อย่างละ 1 ประโยคอย่างเป็นธรรมชาติ',
      peerCheckPrompt: 'แลกกันตรวจ 2 จุด: 1) หลังคำปฏิเสธต้นประโยคได้สลับกริยาช่วยมาหน้าประธานหรือยัง 2) กริยาแท้หลัง do/does/did กลับเป็นรูปเดิมแล้วหรือยัง',
      exitTicketPrompt: 'แปลงประโยค "I have never seen such a helpful guide." ให้ขึ้นต้นด้วยคำว่า "Never..."',
      summaryTakeaway: 'Cleft Sentence ช่วยส่องไฟไปที่ประเด็นสำคัญ และ Negative Inversion ช่วยเพิ่มน้ำหนักทางภาษาด้วยการสลับกริยาช่วยขึ้นมาหน้าประธาน',
    }),
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 402 (ระดับ 6 • บทที่ 6.2): เงื่อนไขขั้นสูงแบบละ If และรูปขอร้อง/เสนอแนะทางการ
  // ═══════════════════════════════════════════════════════════════════════════
  {
    unitNumber: 402,
    id: 'c1-402-inverted-conditionals-and-subjunctive',
    title: 'บทที่ 6.2 [C1 เชี่ยวชาญ]: ประโยคเงื่อนไขแบบละ If และรูปขอร้อง/เสนอแนะทางการ (Inverted Conditionals & Subjunctive)',
    subtitle: 'เข้าใจและเขียนภาษาอังกฤษระดับทางการ อีเมลธุรกิจ รายงานวิจัย และข้อสอบระดับสูงได้อย่างแม่นยำ',
    gradeLevel: 'CEFR_C1',
    gradeLabel: 'ระดับที่ 6 — เชี่ยวชาญ (C1)',
    category: 'structures',
    categoryLabel: 'โครงสร้างระดับเชี่ยวชาญ',
    durationMinutes: 50,
    cefrBand: 'C1',
    thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 4.1', 'ต 4.2'],
    targetSkills: ['reading', 'writing'],
    l1InterferenceFocus: [
      'เห็นประโยคขึ้นต้นด้วย Had / Were / Should แล้วเข้าใจผิดว่าเป็นประโยคคำถาม ทั้งที่จริงคือประโยคเงื่อนไขที่ละคำว่า If',
      'เผลอเติม -s หรือใช้ is/was หลังกริยาเสนอแนะ เช่น It is essential that he attends / is (ที่ถูกในรูปทางการต้องใช้รูปเดิมไม่ผัน: attend / be)',
    ],
    onetPartFocus: 'ระดับเชี่ยวชาญ C1 — อีเมลทางการ รายงานวิชาการ และการอ่านบทความระดับสูง',
    goldenTrick:
      'ละ If แล้วสลับ 3 คำขึ้นหน้า: อนาคตสุภาพใช้ Should + ประธาน + กริยาช่องที่ 1 รูปเดิม | สมมติปัจจุบันใช้ Were + ประธาน (+ to + รูปเดิม) | สมมติอดีตใช้ Had + ประธาน + กริยาช่องที่ 3 | และหลัง recommend / suggest / essential that ใช้ "กริยาช่องที่ 1 รูปเดิมไม่ผัน" กับประธานทุกตัว!',
    overview:
      'บทเรียนนี้เจาะลึก 2 โครงสร้างที่พบได้บ่อยมากในอีเมลธุรกิจ สัญญา ข่าวต่างประเทศ และบทความวิชาการระดับ C1 ได้แก่ การย่อประโยคเงื่อนไขแบบละคำว่า If (Inverted Conditionals) และรูปกริยาไม่ผันในประโยคเสนอแนะ/ข้อกำหนดทางการ (Mandative Subjunctive)',
    conceptSlides: [
      {
        slideTitle: '1. ทำไมประโยคทางการถึงขึ้นต้นด้วย Should / Were / Had ทั้งที่ไม่ใช่คำถาม?',
        keyFormula:
          'แบบที่ 1 (ทางการ/สุภาพ): Should + ประธาน + กริยาช่องที่ 1 รูปเดิม (= If ... should ...) | แบบที่ 2 (สมมติ): Were + ประธาน (+ to + กริยาช่องที่ 1 รูปเดิม) (= If ... were ...) | แบบที่ 3 (ย้อนอดีต): Had + ประธาน + กริยาช่องที่ 3 (= If ... had ...)',
        thaiContrastIntro:
          'คนไทยหลายคนเวลาอ่านอีเมลภาษาอังกฤษแล้วเจอประโยค "Should you need further assistance, please contact us." มักจะงงว่าทำไมขึ้นต้นด้วย Should ทั้งที่ไม่มีเครื่องหมายคำถาม จริงๆ แล้วนี่คือการตัดคำว่า If ออกแล้วดึงกริยาช่วย (Should / Were / Had) มาวางหน้าสุดเพื่อให้ภาษาดูกระชับ สุภาพ และเป็นทางการมากขึ้น',
        thaiVsEnglishPairs: [
          {
            thaiHabit: 'เห็น Should you need... แล้วแปลว่าเป็นคำถามว่า "คุณควรจะต้องการไหม?"',
            wrongLiteral: 'Should you need help? (แปลผิดความหมายเป็นคำถาม)',
            correctEnglish: 'Should you need any further information, please feel free to email us.',
            explanation: 'เมื่อมีเครื่องหมายลูกน้ำ (,) และไม่มีเครื่องหมาย ? คำว่า Should ต้นประโยคแปลว่า "หากว่า... (เผื่อว่า...)" เหมือน If you should need...',
          },
          {
            thaiHabit: 'เห็น Had I known... แล้วงงว่าทำไมไม่มีคำว่า If และแปลอดีตไม่ถูก',
            wrongLiteral: 'Did I know earlier, I would help you.',
            correctEnglish: 'Had I known about the traffic jam earlier, I would have taken the skytrain.',
            explanation: 'Had I known... คือรูปย่อทางการของ If I had known... (หากฉันรู้เรื่องรถติดเร็วกว่านี้ ฉันคงขึ้นรถไฟฟ้าไปแล้ว)',
          },
          {
            thaiHabit: 'ใช้ปฏิเสธแบบย่อ (Hadn’t / Weren’t) ในรูปละ If',
            wrongLiteral: 'Hadn’t she reminded me, I would have missed the deadline.',
            correctEnglish: 'Had she not reminded me, I would have missed the deadline.',
            explanation: 'กฎเหล็ก! ในประโยคเงื่อนไขแบบละ If ห้ามย่อ not ติดกับกริยาช่วย ต้องวาง not ไว้หลังประธานเสมอ (Had + ประธาน + not)',
          },
        ],
        bulletPoints: [
          '【วิธีดูให้ขาดใน 2 วินาที】 ถ้าประโยคขึ้นต้นด้วย Should / Were / Had + ประธาน แล้วมีเครื่องหมายลูกน้ำ (,) คั่นตามด้วยประโยคหลัก (ไม่มี ?) แปลได้ทันทีว่า "หากว่า..."',
          '【จำแค่ 3 คู่มาตรฐาน】 Should = เงื่อนไขแบบที่ 1 (เผื่อเกิดขึ้นในอนาคต) • Were = เงื่อนไขแบบที่ 2 (สมมติไม่จริงในปัจจุบัน) • Had = เงื่อนไขแบบที่ 3 (สมมติย้อนกลับไปแก้ไขอดีต)',
          '【ข้อห้ามสำคัญ】 ห้ามใช้รูปย่อปฏิเสธ (ห้ามเขียน Shouldn’t you... / Weren’t he... / Hadn’t I...) ให้แยกคำว่า not ไปวางหลังประธานเสมอ',
        ],
        signalTable: [
          {
            categoryBadge: 'เงื่อนไขแบบที่ 1 (สุภาพ/อีเมล)',
            colorTheme: 'blue',
            signal: 'Should + ประธาน + กริยาช่องที่ 1 รูปเดิม, ประโยคหลัก (will / can / คำสั่งสุภาพ)',
            ruleOrMeaning: 'ใช้แทน If + ประธาน + (should) + กริยาช่องที่ 1 เพื่อแสดงความเป็นไปได้แบบสุภาพมาก นิยมที่สุดในอีเมลธุรกิจและประกาศทางการ',
            example: 'Should you have any questions regarding the schedule, please contact the office.',
            exampleTranslation: 'หากคุณมีคำถามใดๆ เกี่ยวกับตารางเวลา กรุณาติดต่อสำนักงานได้เลยครับ',
            extraExamples: [
              {
                sentence: 'Should the weather worsen tomorrow, the outdoor ceremony will move to the auditorium.',
                translation: 'หากสภาพอากาศพรุ่งนี้แย่ลง พิธีกลางแจ้งจะย้ายเข้าไปจัดในหอประชุมแทน',
                note: 'สังเกตว่าแม้ประธาน the weather เป็นเอกพจน์ กริยา worsen ก็ไม่เติม -s เพราะอยู่หลัง Should',
              },
            ],
          },
          {
            categoryBadge: 'เงื่อนไขแบบที่ 2 (สมมติปัจจุบัน)',
            colorTheme: 'emerald',
            signal: 'Were + ประธาน + (คำนาม/คำคุณศัพท์ หรือ to + กริยาช่องที่ 1 รูปเดิม), ประธาน + would + กริยาช่องที่ 1 รูปเดิม',
            ruleOrMeaning: 'ใช้แทน If + ประธาน + were... เพื่อสมมติเรื่องที่ไม่เป็นจริงในปัจจุบัน หรือสถานการณ์ที่เกิดขึ้นได้ยากมาก (ใช้ Were กับประธานทุกตัว รวมถึง I/he/she/it)',
            example: 'Were I in charge of the library, I would extend the evening reading hours.',
            exampleTranslation: 'หากฉันเป็นผู้ดูแลห้องสมุด ฉันจะขยายเวลาเปิดอ่านหนังสือช่วงเย็นออกไปอีก',
            extraExamples: [
              {
                sentence: 'Were the school to offer a coding club, dozens of students would join immediately.',
                translation: 'หากโรงเรียนเปิดชมรมเขียนโปรแกรม นักเรียนหลายสิบคนคงสมัครเข้าร่วมทันที',
                note: 'เมื่อประโยคเดิมเป็นกริยาแท้ (offered) ให้เปลี่ยนเป็น Were + ประธาน + to + กริยาช่องที่ 1 รูปเดิม',
              },
            ],
          },
          {
            categoryBadge: 'เงื่อนไขแบบที่ 3 (สมมติย้อนอดีต)',
            colorTheme: 'purple',
            signal: 'Had + ประธาน + กริยาช่องที่ 3, ประธาน + would have + กริยาช่องที่ 3',
            ruleOrMeaning: 'ใช้แทน If + ประธาน + had + กริยาช่องที่ 3 เพื่อพูดถึงสิ่งที่เสียดายหรือผลลัพธ์ที่จะเปลี่ยนไปหากอดีตเป็นอีกแบบหนึ่ง',
            example: 'Had we checked the map before leaving, we would not have taken the wrong turn.',
            exampleTranslation: 'หากพวกเราเช็กแผนที่ก่อนออกเดินทาง พวกเราคงไม่เลี้ยวผิดทางไปแล้ว',
            extraExamples: [
              {
                sentence: 'Had the team not tested the app thoroughly, several bugs would have reached users.',
                translation: 'หากทีมไม่ได้ทดสอบแอปอย่างละเอียด ข้อผิดพลาดหลายจุดคงหลุดไปถึงผู้ใช้งานแล้ว',
                note: 'รูปปฏิเสธวาง not หลังประธาน the team (ห้ามเขียน Hadn’t the team...)',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'ใช้ Were กับกริยาแท้โดยลืมคำว่า to เช่น Were she wins the prize, she would donate half.',
          howToFix: 'เมื่อมีกริยาแสดงการกระทำ (ไม่ใช่ is/am/are) ในเงื่อนไขแบบที่ 2 แบบละ If ต้องใส่ to + กริยาช่องที่ 1 รูปเดิมเสมอ: Were she to win the prize, she would donate half.',
        },
        teacherScript:
          'ลองเขียนประโยคเต็ม If I had known... แล้วใช้มือปิดคำว่า If จากนั้นลากคำว่า Had ข้ามมาหน้า I → Had I known... นักเรียนจะจำภาพการแปลงได้ทันทีโดยไม่ต้องท่องจำ',
      },
      {
        slideTitle: '2. รูปกริยาไม่ผันในประโยคเสนอแนะและข้อกำหนดทางการ (Mandative Subjunctive)',
        keyFormula:
          '[กริยาเสนอแนะ/สั่ง หรือ It is + คำคุณศัพท์สำคัญ] + that + ประธาน (ไม่ว่าเอกพจน์หรือพหูพจน์!) + กริยาช่องที่ 1 รูปเดิม (ไม่เติม -s / ใช้ be / ปฏิเสธใช้ not + รูปเดิม)',
        thaiContrastIntro:
          'นักเรียนที่แม่นกฎเรื่องประธานเอกพจน์เติม -s มักจะสะดุดเมื่อเจอประโยคข่าวหรือเอกสารทางการว่า "The doctor recommended that he take more rest." หรือ "It is essential that every student be on time." เพราะเห็น he กับ every student เป็นเอกพจน์ แต่กริยากลับไม่เติม -s และใช้คำว่า be แทน is! รูปนี้เรียกว่า Subjunctive ใช้เน้นว่านี่คือ "ข้อเสนอแนะ ข้อเรียกร้อง หรือสิ่งจำเป็นที่ควรทำให้เกิดขึ้น" ไม่ใช่ข้อเท็จจริงที่เกิดขึ้นแล้ว',
        bulletPoints: [
          '【กลุ่มกริยาที่กระตุ้นให้ใช้รูปไม่ผัน】 suggest (แนะนำ), recommend (เสนอแนะ), insist (ยืนกราน), demand (เรียกร้อง), request (ขอร้อง), propose (เสนอ), advise (ให้คำแนะนำ), require (กำหนดให้)',
          '【กลุ่มคำคุณศัพท์สำคัญ】 It is essential / vital / crucial / important / necessary / urgent / recommended + that + ประธาน + กริยาช่องที่ 1 รูปเดิม',
          '【3 กฎเหล็กที่ออกสอบระดับสูงทุกปี】 1) ห้ามเติม -s/-es แม้ประธานจะเป็น he/she/it  2) ใช้คำว่า be แทน is/am/are  3) รูปปฏิเสธให้วาง "not" หน้ากริยาเดิมเลย (ห้ามใส่ do/does/don’t/doesn’t!)',
        ],
        signalTable: [
          {
            categoryBadge: 'รูปบอกเล่า (ไม่เติม -s)',
            colorTheme: 'blue',
            signal: 'suggest / recommend / insist + that + ประธาน + กริยาช่องที่ 1 รูปเดิม',
            ruleOrMeaning: 'ไม่ว่าประธานจะเป็น he, she, it หรือกริยาข้างหน้าจะเป็นอดีต (suggested) กริยาในท่อน that ก็ยังคงเป็นช่องที่ 1 รูปเดิมเสมอ',
            example: 'The advisor recommended that Somchai revise the introduction before submitting.',
            exampleTranslation: 'อาจารย์ที่ปรึกษาแนะนำให้สมชายปรับแก้บทนำก่อนส่งงาน',
            extraExamples: [
              {
                sentence: 'The committee insisted that the new policy take effect at the start of the semester.',
                translation: 'คณะกรรมการยืนกรานให้นโยบายใหม่มีผลบังคับใช้ตั้งแต่ต้นภาคเรียน',
                note: 'แม้ประธานคือ the new policy (เอกพจน์) และกริยาหลักคือ insisted (อดีต) ก็ยังใช้ take รูปเดิม',
              },
            ],
          },
          {
            categoryBadge: 'รูป Verb to be & Passive (ใช้ be)',
            colorTheme: 'emerald',
            signal: 'It is essential / vital + that + ประธาน + be + (คำคุณศัพท์ / กริยาช่องที่ 3)',
            ruleOrMeaning: 'แทนที่จะใช้ is/am/are ให้ใช้คำว่า "be" ตรงๆ ได้เลย ทั้งแบบบอกสภาพ (be ready) และแบบถูกกระทำ (be reviewed)',
            example: 'It is essential that every applicant be present fifteen minutes before the interview.',
            exampleTranslation: 'เป็นสิ่งจำเป็นอย่างยิ่งที่ผู้สมัครทุกคนต้องมาแสดงตัวก่อนเวลาสัมภาษณ์ 15 นาที',
            extraExamples: [
              {
                sentence: 'The principal requested that all safety signs be translated into clear Thai and English.',
                translation: 'ผู้อำนวยการขอให้ป้ายความปลอดภัยทั้งหมดได้รับการแปลเป็นภาษาไทยและอังกฤษที่ชัดเจน',
                note: 'Passive ในรูป Subjunctive ใช้ be + กริยาช่องที่ 3 (be translated)',
              },
            ],
          },
          {
            categoryBadge: 'รูปปฏิเสธ (not + รูปเดิม ห้ามใส่ don’t)',
            colorTheme: 'rose',
            signal: '... + that + ประธาน + not + กริยาช่องที่ 1 รูปเดิม',
            ruleOrMeaning: 'ใส่คำว่า not วางหน้ากริยาช่องที่ 1 รูปเดิมตรงๆ ไม่ต้องใช้ do/does/did มาช่วย',
            example: 'The teacher suggested that he not memorize formulas blindly without understanding.',
            exampleTranslation: 'คุณครูแนะนำว่าเขาไม่ควรท่องสูตรแบบหลับหูหลับตาโดยไม่ทำความเข้าใจ',
            extraExamples: [
              {
                sentence: 'It is crucial that sensitive student data not be shared on public channels.',
                translation: 'เป็นเรื่องสำคัญยิ่งที่ข้อมูลสำคัญของนักเรียนจะต้องไม่ถูกแชร์ในช่องทางสาธารณะ',
                note: 'ปฏิเสธ + ถูกกระทำ = not be + กริยาช่องที่ 3',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'เขียน suggest + someone + to do เช่น The teacher suggested me to read more. (ผิดไวยากรณ์อังกฤษแต่คนไทยเขียนบ่อยมากเพราะแปลจาก "แนะนำให้ฉันอ่าน")',
          howToFix: 'จำกฎเหล็กของคำว่า suggest และ recommend: ห้ามตามด้วย คน + to! ให้ใช้ suggest + that + ประธาน + กริยาช่องที่ 1 รูปเดิม (The teacher suggested that I read more.) หรือ suggest + กริยาเติม -ing (suggested reading more)',
        },
        teacherScript:
          'ย้ำความต่างระหว่าง "ข้อเท็จจริง" กับ "ข้อเสนอแนะ": "He is on time." (ความจริง ใช้ is) เทียบกับ "It is vital that he be on time." (สิ่งจำเป็นที่ขอให้ทำ ใช้ be)',
      },
      {
        slideTitle: '3. ตัวอย่างประโยคบริบทชีวิตจริงและการทำงาน ไล่ระดับ 3 ขั้น',
        keyFormula: 'สังเกตการใช้งานจริงใน 3 บริบท: อีเมลสุภาพ → ห้องเรียน/การให้คำปรึกษา → นโยบายและงานวิชาการ',
        bulletPoints: [
          '【จุดสังเกต】 ยิ่งภาษาเป็นทางการมากเท่าไร โครงสร้างละ If และ Subjunctive ยิ่งช่วยให้ประโยคกระชับและน่าเชื่อถือมากขึ้น',
        ],
        signalTable: [],
        gradedExamples: [
          {
            level: 'basic',
            sentence: 'Should you need a printed handout, please let the teacher know.',
            translation: 'หากคุณต้องการเอกสารประกอบการเรียนแบบพิมพ์ กรุณาแจ้งคุณครูได้เลย',
            note: 'ระดับพื้นฐาน: อีเมล/ประกาศสุภาพแบบละ If (Should + ประธาน + กริยาช่องที่ 1 รูปเดิม)',
          },
          {
            level: 'basic',
            sentence: 'The coach suggested that every player drink plenty of water.',
            translation: 'โค้ชแนะนำให้นักกีฬาทุกคนดื่มน้ำให้เพียงพอ',
            note: 'ระดับพื้นฐาน: suggested that + เอกพจน์ + drink ไม่เติม -s',
          },
          {
            level: 'intermediate',
            sentence: 'Were I to redesign this course, I would add twice as many everyday examples.',
            translation: 'หากฉันได้ออกแบบหลักสูตรนี้ใหม่ ฉันจะเพิ่มตัวอย่างชีวิตประจำวันให้มากขึ้นเป็นสองเท่า',
            note: 'ระดับกลาง: Were + ประธาน + to + กริยาช่องที่ 1 รูปเดิม สำหรับการเสนอไอเดียเชิงสมมติ',
          },
          {
            level: 'intermediate',
            sentence: 'It is vital that each explanation be written in clear, everyday language.',
            translation: 'เป็นสิ่งสำคัญอย่างยิ่งที่คำอธิบายแต่ละข้อจะต้องเขียนด้วยภาษาที่ชัดเจนและเข้าใจง่าย',
            note: 'ระดับกลาง: It is vital that + ประธานเอกพจน์ + be + กริยาช่องที่ 3',
          },
          {
            level: 'intermediate',
            sentence: 'Had the students reviewed the common error list, they would have avoided those traps easily.',
            translation: 'หากนักเรียนได้ทบทวนรายการข้อผิดพลาดที่พบบ่อย พวกเขาคงเลี่ยงกับดักเหล่านั้นได้อย่างง่ายดาย',
            note: 'ระดับกลาง: เงื่อนไขแบบที่ 3 ละ If (Had + ประธาน + กริยาช่องที่ 3)',
          },
          {
            level: 'applied',
            sentence: 'Had she not received patient guidance during middle school, she might never have pursued engineering abroad.',
            translation: 'หากเธอไม่ได้รับการชี้แนะอย่างใจเย็นตอนมัธยมต้น เธออาจไม่มีวันไปเรียนต่อวิศวกรรมศาสตร์ที่ต่างประเทศเลย',
            note: 'ระดับประยุกต์: ปฏิเสธแบบละ If (Had + ประธาน + not + กริยาช่องที่ 3) คู่ might never have',
          },
          {
            level: 'applied',
            sentence: 'The education board demanded that all assessment criteria be transparent and not favor rote memorization.',
            translation: 'คณะกรรมการการศึกษาเรียกร้องให้เกณฑ์การประเมินทั้งหมดมีความโปร่งใสและไม่เอื้อต่อการท่องจำแบบนกแก้วนกขุนทอง',
            note: 'ระดับประยุกต์: ผสม Subjunctive ทั้งรูป be (be transparent) และรูปปฏิเสธ (not favor) ในประโยคเดียว',
          },
        ],
        commonTrap: {
          trap: 'สับสนระหว่าง should ในความหมาย "ควรจะ" กับ Should ต้นประโยคที่แปลว่า "หากว่า"',
          howToFix: 'เช็กตำแหน่ง: ประธาน + should = ควรจะ (You should study.) | Should + ประธาน ..., ประโยคหลัก = หากว่า (Should you study regularly, you will succeed.)',
        },
        teacherScript:
          'ชวนนักเรียนฝึกเขียนประโยคปิดท้ายอีเมลภาษาอังกฤษแบบมืออาชีพด้วย "Should you have any questions, please do not hesitate to contact me."',
      },
      {
        slideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: แปลงประโยคและตรวจแก้ระดับ C1)',
        keyFormula: 'เช็ก 3 ขั้น: 1) แยกประเภทโครงสร้าง (ละ If หรือ Subjunctive) → 2) เช็กรูปกริยาที่บังคับ → 3) ตรวจจุดวางคำว่า not',
        bulletPoints: [
          '【ฝึกทีละก้าว】 การไล่ตรวจทีละขั้นช่วยให้ไม่หลงกลตัวหลอกเรื่องเอกพจน์–พหูพจน์ในข้อสอบระดับสูง',
        ],
        signalTable: [],
        workedExamples: [
          {
            title: 'ตัวอย่างวิธีคิดที่ 1: แปลงเงื่อนไขแบบที่ 3 เป็นรูปทางการแบบละ If',
            thaiPrompt: 'โจทย์: ย่อประโยค "If we had not left early, we would have missed the last ferry."',
            steps: [
              'ขั้นที่ 1 — ตัดคำว่า If ออก เหลือ "we had not left early"',
              'ขั้นที่ 2 — ยกเฉพาะคำว่า "Had" มาวางหน้าประธาน we (ทิ้งคำว่า not ไว้หลังประธาน ห้ามย่อเป็น Hadn’t)',
              'ขั้นที่ 3 — คงประโยคหลักท่อนหลังไว้เหมือนเดิมทุกประการ',
            ],
            finalAnswer: 'Had we not left early, we would have missed the last ferry.',
            takeaway: 'ปฏิเสธในเงื่อนไขแบบละ If = Had / Were / Should + ประธาน + not เสมอ',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 2: แก้ประโยคคำแนะนำที่คนไทยเขียนผิดบ่อย',
            thaiPrompt: 'โจทย์: แก้ประโยค "My mentor suggested me that I should not worries about accents."',
            steps: [
              'ขั้นที่ 1 — ตัด "me" ออก เพราะ suggest ไม่ตามด้วยกรรมที่เป็นคนตรงๆ (ให้ใช้ suggest that + ประธาน)',
              'ขั้นที่ 2 — หลัง suggested that สามารถใช้รูป Subjunctive ได้ทันทีโดยวาง "not + กริยาช่องที่ 1 รูปเดิม" (not worry)',
              'ขั้นที่ 3 — ตรวจความสละสลวยและอ่านทวนทั้งประโยค',
            ],
            finalAnswer: 'My mentor suggested that I not worry about accents.',
            takeaway: 'ห้ามเขียน suggest + คน + to และใช้ suggest that + ประธาน + (not) + กริยาช่องที่ 1 รูปเดิม',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 3: เลือกกริยาให้ถูกในข้อสอบ Subjunctive',
            thaiPrompt: 'โจทย์: "It is imperative that the final draft ______ submitted before Friday." (is / be / was / being)',
            steps: [
              'ขั้นที่ 1 — เจอคำว่า "It is imperative that ..." (imperative = จำเป็นอย่างยิ่ง) → เป็นสัญญาณของรูป Subjunctive',
              'ขั้นที่ 2 — หลังประธาน (the final draft) ต้องใช้กริยาช่องที่ 1 รูปเดิมที่ไม่ผัน → รูปเดิมของ is/am/are คือ "be"',
              'ขั้นที่ 3 — ตรวจความหมาย: ร่างสุดท้าย "ถูกส่ง" → be submitted (Passive ในรูป Subjunctive)',
            ],
            finalAnswer: 'It is imperative that the final draft be submitted before Friday.',
            takeaway: 'เจอ essential / vital / crucial / imperative / necessary + that → เลือก be หรือ กริยาช่องที่ 1 รูปเดิมทันที',
          },
        ],
        commonTrap: {
          trap: 'เห็นคำว่า It is important that she... แล้วเผลอเลือก is หรือ attends เพราะประธานเป็น she',
          howToFix: 'หยุดเช็กคำคุณศัพท์ข้างหน้าทุกครั้ง ถ้าเป็นกลุ่ม "สำคัญ/จำเป็น/เสนอแนะ" ให้ปิดโหมดเติม -s แล้วเลือกกริยาช่องที่ 1 รูปเดิมหรือ be ทันที',
        },
        teacherScript:
          'ย้ำว่าในภาษาอังกฤษแบบอังกฤษ (British English) มักแทรกคำว่า should เข้าไปได้ด้วย เช่น "suggested that he should take" ซึ่งช่วยให้นักเรียนจำได้ง่ายขึ้นว่าทำไมกริยาถึงไม่ผัน (เพราะเหมือนมี should ซ่อนอยู่ในใจ!)',
      },
      {
        slideTitle: '5. เทียบประโยคถูก–ผิด & เช็กลิสต์ก่อนใช้จริง',
        keyFormula: 'จำภาพซ่อนคำว่า "(should)" ในใจ: It is vital that he (should) be ready → เห็นทันทีว่าทำไมถึงใช้ be และไม่เติม -s!',
        bulletPoints: [
          '【เคล็ดลับจำตลอดชีวิต】 ใน Subjunctive ให้ลองจินตนาการว่ามีคำว่า "(should)" ล่องหนอยู่หน้ากริยา หลัง should กริยาต้องเป็นรูปเดิมไม่ผัน (be / go / attend / not miss) เสมอ',
        ],
        signalTable: [],
        spotDifferences: [
          {
            topic: 'รูปปฏิเสธของเงื่อนไขละ If',
            summary: 'ห้ามย่อ Hadn’t / Weren’t ขึ้นต้นประโยค ต้องวาง not หลังประธาน',
            correct: 'Had he not forgotten his passport, he would be in Tokyo right now.',
            wrong: 'Hadn’t he forgotten his passport, he would be in Tokyo right now.',
          },
          {
            topic: 'การใช้คำว่า suggest ที่ถูกต้อง',
            summary: 'ห้ามวางกรรมคน + to หลัง suggest ให้ใช้ that + ประธาน + กริยาช่องที่ 1 รูปเดิม',
            correct: 'She suggested that her brother practice reading for fifteen minutes every night.',
            wrong: 'She suggested her brother to practice reading for fifteen minutes every night.',
          },
          {
            topic: 'รูป Subjunctive หลัง It is essential that',
            summary: 'ใช้ be หรือ กริยาช่องที่ 1 รูปเดิมกับประธานทุกตัว ห้ามใช้ is หรือเติม -s',
            correct: 'It is essential that every new lesson include clear real-life examples.',
            wrong: 'It is essential that every new lesson includes clear real-life examples.',
          },
        ],
        examScanSteps: [
          'เห็นประโยคขึ้นต้นด้วย Should / Were / Had + ประธาน และมีลูกน้ำคั่น → แปลว่า "หากว่า" แล้วเช็กคู่กาลให้ตรงกับประโยคหลัก',
          'เห็น suggest / recommend / insist / demand / essential / vital + that → เลือกกริยาช่องที่ 1 รูปเดิม, be, หรือ not + กริยาช่องที่ 1 รูปเดิม',
        ],
        commonTrap: {
          trap: 'จำสลับกับประโยคแจ้งข่าวธรรมดา เช่น It is clear that she knows the answer. (อันนี้บอกความจริง ไม่ใช่ข้อเสนอแนะ จึงเติม -s ปกติ)',
          howToFix: 'แยกความหมายให้ออก: คำว่า clear / obvious / true = บอกข้อเท็จจริง (ผันกริยาตามปกติ) | คำว่า essential / vital / necessary / suggested = บอกความจำเป็นหรือข้อเสนอแนะ (ใช้รูปไม่ผัน)',
        },
        teacherScript:
          'เทียบ 2 ประโยคสุดท้ายเพื่อปิดบทให้เฉียบคม: "It is clear that he IS tired." (ความจริง) vs "It is vital that he BE rested." (สิ่งจำเป็นที่ควรทำ)',
      },
    ],
    practiceQuestions: [
      makeSingleTopicQuestion({
        id: 'u402-p1',
        questionNumber: 1,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.2 ข้อที่ 1',
        prompt: '______ you require any assistance during the workshop, our staff will be happy to help.',
        promptTranslation: 'หากคุณต้องการความช่วยเหลือใดๆ ระหว่างการอบรม ทีมงานของเรายินดีช่วยเหลืออย่างยิ่ง',
        choices: ['Had', 'Should', 'Were', 'Did'],
        correctIndex: 1,
        clueText: 'ประโยคหลักใช้ "will be happy" (เงื่อนไขแบบที่ 1) และหลังช่องว่างเป็น "you require" (ประธาน + กริยาช่องที่ 1 รูปเดิม)',
        howToApproach: [
          'ประโยคหลักมี will → เป็นเงื่อนไขแบบที่ 1 (อนาคตที่เป็นไปได้)',
          'รูปย่อละ If ของเงื่อนไขแบบที่ 1 ใช้ Should + ประธาน + กริยาช่องที่ 1 รูปเดิม',
        ],
        mustKnowRule: 'Should + ประธาน + กริยาช่องที่ 1 รูปเดิม, ประธาน + will ... (= If ... should ...)',
        essentialVocab: [
          { term: 'require', partOfSpeech: 'คำกริยา', meaning: 'ต้องการ, จำเป็นต้องใช้ (ทางการกว่า need)', usageNote: 'require assistance = ต้องการความช่วยเหลือ' },
        ],
        explanation: 'ตอบ B (Should) เพราะเป็นการละ If ในประโยคเงื่อนไขแบบที่ 1 ที่ใช้ภาษาสุภาพทางการคู่กับ will be',
        choiceBreakdowns: [
          'ผิด เพราะ Had ต้องตามด้วยกริยาช่องที่ 3 และใช้กับเงื่อนไขแบบที่ 3 (would have)',
          'ถูกต้อง! Should you require... = หากคุณต้องการ...',
          'ผิด เพราะ Were ใช้กับเงื่อนไขแบบที่ 2 (would) และต้องมี to หน้า require',
          'ผิด เพราะ Did ไม่ใช้สร้างประโยคเงื่อนไขแบบละ If',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u402-p2',
        questionNumber: 2,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.2 ข้อที่ 2',
        prompt: '______ earlier about the schedule change, we would not have waited at the wrong gate.',
        promptTranslation: 'หากพวกเราได้รับแจ้งเร็วกว่านี้เรื่องการเปลี่ยนตาราง พวกเราคงไม่ไปรอผิดประตูแล้ว',
        choices: ['Had we informed', 'Had we been informed', 'Were we informed', 'Hadn’t we been informed'],
        correctIndex: 1,
        clueText: 'ประโยคหลักใช้ "would not have waited" (เงื่อนไขแบบที่ 3) และประธาน "we" เป็นผู้ "ได้รับแจ้ง" (ถูกกระทำ)',
        howToApproach: [
          'ประโยคหลักคือ would not have waited → ต้องใช้เงื่อนไขแบบที่ 3 แบบละ If คือ Had + ประธาน + กริยาช่องที่ 3',
          'เช็กความหมาย: พวกเราไม่ได้ไปแจ้งใคร แต่ "ได้รับแจ้ง" (Passive) → Had we been informed',
        ],
        mustKnowRule: 'Had + ประธาน + been + กริยาช่องที่ 3 (เงื่อนไขแบบที่ 3 แบบละ If + รูปถูกกระทำ)',
        essentialVocab: [
          { term: 'inform', partOfSpeech: 'คำกริยา', meaning: 'แจ้งให้ทราบ', usageNote: 'be informed = ได้รับแจ้ง' },
        ],
        explanation: 'ตอบ B (Had we been informed) เพราะต้องใช้เงื่อนไขแบบที่ 3 คู่ would not have waited และประธาน we เป็นผู้ถูกแจ้ง (Passive)',
        choiceBreakdowns: [
          'ผิด เพราะขาด been ทำให้แปลว่า "พวกเราไปแจ้ง" ซึ่งขาดกรรมมารองรับ',
          'ถูกต้อง! Had we been informed = หากพวกเราได้รับแจ้ง',
          'ผิด เพราะ Were ใช้กับเงื่อนไขแบบที่ 2 ไม่คู่กับ would have waited',
          'ผิด เพราะความหมายขัดแย้งและห้ามใช้รูปย่อ Hadn’t ต้นประโยค',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u402-p3',
        questionNumber: 3,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.2 ข้อที่ 3',
        prompt: 'The committee recommended that every school ______ clear Thai explanations alongside English examples.',
        promptTranslation: 'คณะกรรมการเสนอแนะให้ทุกโรงเรียนใส่คำอธิบายภาษาไทยที่ชัดเจนควบคู่ไปกับตัวอย่างภาษาอังกฤษ',
        choices: ['provides', 'provided', 'provide', 'providing'],
        correctIndex: 2,
        clueText: 'มีกริยาเสนอแนะ "recommended that" นำหน้าอนุประโยค',
        howToApproach: [
          'เห็น recommended that → เข้าโครงสร้างรูปเสนอแนะทางการ (Subjunctive)',
          'เลือกกริยาช่องที่ 1 รูปเดิมที่ไม่เติม -s/-ed แม้ประธาน every school จะเป็นเอกพจน์ก็ตาม',
        ],
        mustKnowRule: 'recommend / suggest / insist + that + ประธาน + กริยาช่องที่ 1 รูปเดิม',
        essentialVocab: [
          { term: 'alongside', partOfSpeech: 'คำบุพบท', meaning: 'ควบคู่ไปกับ, เคียงข้างกับ', usageNote: 'alongside English examples' },
        ],
        explanation: 'ตอบ C (provide) เพราะหลัง recommended that ต้องใช้กริยาช่องที่ 1 รูปเดิม (ไม่เติม -s และไม่ผันเป็นอดีต)',
        choiceBreakdowns: [
          'ผิด เพราะเติม -s ซึ่งไม่ใช้ในรูป Subjunctive',
          'ผิด เพราะผันเป็นอดีตตาม recommended',
          'ถูกต้อง! provide เป็นกริยาช่องที่ 1 รูปเดิมไม่ผัน',
          'ผิด เพราะ providing ไม่ใช่กริยาแท้ของอนุประโยค',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u402-p4',
        questionNumber: 4,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.2 ข้อที่ 4',
        prompt: 'It is essential that the student ______ overwhelmed by technical abbreviations in the first week.',
        promptTranslation: 'เป็นสิ่งจำเป็นอย่างยิ่งที่นักเรียนจะต้องไม่ถูกถาโถมด้วยตัวย่อทางเทคนิคตั้งแต่สัปดาห์แรก',
        choices: ['is not', 'does not be', 'not be', 'be not'],
        correctIndex: 2,
        clueText: 'ขึ้นต้นด้วย "It is essential that ..." และต้องการรูปปฏิเสธของ Verb to be',
        howToApproach: [
          'It is essential that → บังคับใช้รูป Subjunctive (ใช้ be แทน is)',
          'รูปปฏิเสธของ Subjunctive วางคำว่า not ไว้ "หน้า" คำว่า be โดยไม่ใส่ does',
        ],
        mustKnowRule: 'It is essential that + ประธาน + not + be / กริยาช่องที่ 1 รูปเดิม',
        essentialVocab: [
          { term: 'overwhelmed', partOfSpeech: 'คำคุณศัพท์', meaning: 'รู้สึกหนักเกินรับไหว, ท่วมท้นจนสับสน', usageNote: 'be overwhelmed by = ถูกถาโถมจนตั้งรับไม่ไหว' },
        ],
        explanation: 'ตอบ C (not be) เพราะรูปปฏิเสธของ Subjunctive ใช้ not วางหน้ากริยาช่องที่ 1 รูปเดิม (be) ทันทีโดยไม่ใช้ is หรือ does',
        choiceBreakdowns: [
          'ผิด เพราะใช้ is แทนรูปไม่ผัน be',
          'ผิด เพราะห้ามใช้ do/does ในรูป Subjunctive',
          'ถูกต้อง! not be overwhelmed = ไม่ถูกถาโถม',
          'ผิด เพราะลำดับที่ถูกต้องคือ not มาก่อน be',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u402-p5',
        questionNumber: 5,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.2 ข้อที่ 5',
        prompt: 'Were the municipality ______ more shaded bike lanes, many commuters would cycle to work.',
        promptTranslation: 'หากเทศบาลสร้างเลนจักรยานที่มีร่มเงาเพิ่มขึ้น ผู้เดินทางจำนวนมากคงปั่นจักรยานไปทำงาน',
        choices: ['build', 'built', 'to build', 'building'],
        correctIndex: 2,
        clueText: 'ขึ้นต้นด้วย "Were + ประธาน" คู่กับ "would cycle" (เงื่อนไขแบบที่ 2) และต้องการกริยาแท้',
        howToApproach: [
          'โครงสร้างเงื่อนไขแบบที่ 2 ละ If ที่มีกริยาแสดงการกระทำ คือ Were + ประธาน + to + กริยาช่องที่ 1 รูปเดิม',
          'เลือก to build ทันที',
        ],
        mustKnowRule: 'Were + ประธาน + to + กริยาช่องที่ 1 รูปเดิม, ประธาน + would + กริยาช่องที่ 1 รูปเดิม',
        essentialVocab: [
          { term: 'commuter', partOfSpeech: 'คำนาม', meaning: 'ผู้ที่เดินทางไป-กลับที่ทำงานหรือโรงเรียนเป็นประจำ', usageNote: 'commute to work = เดินทางไปทำงาน' },
        ],
        explanation: 'ตอบ C (to build) เพราะโครงสร้างละ If ของเงื่อนไขแบบที่ 2 ที่ใช้กริยาการกระทำต้องเป็น Were + ประธาน + to + กริยาช่องที่ 1 รูปเดิม',
        choiceBreakdowns: [
          'ผิด เพราะขาดคำว่า to หน้า build',
          'ผิด เพราะถ้าใช้ built จะกลายเป็นรูปถูกกระทำซึ่งผิดความหมาย',
          'ถูกต้อง! Were the municipality to build = หากเทศบาลจะสร้าง',
          'ผิด เพราะ building ไม่ใช่โครงสร้างเงื่อนไขแบบที่ 2 ละ If',
        ],
      }),
    ],
    realOnetQuestions: [
      makeSingleTopicQuestion({
        id: 'u402-e1',
        questionNumber: 1,
        sourceTag: 'ข้อสอบประยุกต์ระดับ C1 ข้อที่ 1',
        prompt: '______ the scholarship committee not extended the deadline, three rural applicants would have missed their chance.',
        promptTranslation: 'หากคณะกรรมการทุนไม่ได้ขยายเส้นตายออกไป ผู้สมัครจากต่างจังหวัดสามคนคงพลาดโอกาสไปแล้ว',
        choices: ['Had', 'Should', 'Were', 'Did'],
        correctIndex: 0,
        clueText: 'มีกริยาช่องที่ 3 "extended" และประโยคหลักใช้ "would have missed" (เงื่อนไขแบบที่ 3)',
        howToApproach: [
          'ประโยคหลักใช้ would have missed → เงื่อนไขแบบที่ 3',
          'สังเกต not อยู่หลังประธาน the scholarship committee → ต้องขึ้นต้นด้วย Had',
        ],
        mustKnowRule: 'Had + ประธาน + not + กริยาช่องที่ 3, ประธาน + would have + กริยาช่องที่ 3',
        essentialVocab: [
          { term: 'extend the deadline', partOfSpeech: 'กลุ่มคำกริยา', meaning: 'ขยายกำหนดเส้นตาย', usageNote: 'คำคู่ธรรมชาติ (Collocation) ที่ใช้บ่อยมาก' },
        ],
        explanation: 'ตอบ A (Had) เพราะเป็นเงื่อนไขแบบที่ 3 รูปปฏิเสธแบบละ If (Had + ประธาน + not + extended)',
        choiceBreakdowns: [
          'ถูกต้อง! Had ... not extended คู่ would have missed',
          'ผิด เพราะ Should ใช้กับกริยาช่องที่ 1 รูปเดิม ไม่ใช่ extended',
          'ผิด เพราะ Were ใช้กับเงื่อนไขแบบที่ 2',
          'ผิด เพราะ Did ไม่ใช้ในประโยคเงื่อนไขแบบละ If',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u402-e2',
        questionNumber: 2,
        sourceTag: 'ข้อสอบประยุกต์ระดับ C1 ข้อที่ 2',
        prompt: 'The researcher insisted that the survey results ______ before any policy decision was made.',
        promptTranslation: 'นักวิจัยยืนกรานว่าผลสำรวจต้องได้รับการตรวจสอบซ้ำก่อนจะมีการตัดสินใจด้านนโยบายใดๆ',
        choices: ['are verified', 'were verified', 'be verified', 'verified'],
        correctIndex: 2,
        clueText: 'มีกริยา "insisted that" และประธาน "the survey results" เป็นสิ่งของที่ "ถูกตรวจสอบ"',
        howToApproach: [
          'insisted that กระตุ้นรูป Subjunctive (ใช้กริยาช่องที่ 1 รูปเดิม)',
          'ผลสำรวจตรวจตัวเองไม่ได้ ต้องใช้รูปถูกกระทำ Passive ในแบบ Subjunctive คือ be + กริยาช่องที่ 3 (be verified)',
        ],
        mustKnowRule: 'insist that + ประธาน + be + กริยาช่องที่ 3 (Passive Subjunctive)',
        essentialVocab: [
          { term: 'verify', partOfSpeech: 'คำกริยา', meaning: 'ตรวจสอบยืนยันความถูกต้อง', usageNote: 'be verified = ได้รับการตรวจสอบยืนยัน' },
        ],
        explanation: 'ตอบ C (be verified) เพราะหลัง insisted that ต้องใช้รูปไม่ผัน be คู่กับกริยาช่องที่ 3 verified เพื่อให้เป็นความหมายถูกกระทำ',
        choiceBreakdowns: [
          'ผิด เพราะใช้ are แทนรูปไม่ผัน be',
          'ผิด เพราะใช้ were แทนรูปไม่ผัน be',
          'ถูกต้อง! be verified ครบทั้งรูป Subjunctive และ Passive',
          'ผิด เพราะขาด be ทำให้แปลว่าผลสำรวจไปตรวจสอบสิ่งอื่น',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u402-e3',
        questionNumber: 3,
        sourceTag: 'ข้อสอบประยุกต์ระดับ C1 ข้อที่ 3',
        prompt: 'Which sentence uses the verb "suggest" accurately in formal English?',
        promptTranslation: 'ประโยคใดใช้กริยา "suggest" ได้ถูกต้องตามหลักภาษาอังกฤษมาตรฐาน?',
        choices: [
          'The teacher suggested us to read two pages every evening.',
          'The teacher suggested that we reading two pages every evening.',
          'The teacher suggested that each student read two pages every evening.',
          'The teacher suggested to read two pages every evening.',
        ],
        correctIndex: 2,
        clueText: 'ตรวจสอบโครงสร้างที่ถูกต้องหลังคำว่า suggest (ห้ามตามด้วย คน + to และห้ามตามด้วย to + กริยา)',
        howToApproach: [
          'ตัด A และ D ทิ้งทันที เพราะ suggest ห้ามตามด้วย to + กริยาช่องที่ 1 รูปเดิม',
          'ตัด B ทิ้ง เพราะหลัง that + we ต้องเป็นกริยาแท้ (read) ไม่ใช่ reading ลอยๆ',
        ],
        mustKnowRule: 'suggest + กริยาเติม -ing หรือ suggest + that + ประธาน + กริยาช่องที่ 1 รูปเดิม',
        essentialVocab: [
          { term: 'suggest', partOfSpeech: 'คำกริยา', meaning: 'เสนอแนะ', usageNote: 'ห้ามใช้ suggest someone to do เด็ดขาด' },
        ],
        explanation: 'ตอบ C เพราะใช้โครงสร้าง suggest that + ประธานเอกพจน์ (each student) + กริยาช่องที่ 1 รูปเดิมไม่เติม -s (read) ได้อย่างสมบูรณ์แบบ',
        choiceBreakdowns: [
          'ผิด เพราะ suggest ห้ามตามด้วย กรรมคน + to',
          'ผิด เพราะหลัง that + we ต้องมีกริยาแท้ ไม่ใช้ reading เดี่ยวๆ',
          'ถูกต้อง! suggest that + ประธาน + กริยาช่องที่ 1 รูปเดิม',
          'ผิด เพราะ suggest ห้ามตามด้วย to + กริยา (ต้องใช้ suggested reading)',
        ],
      }),
    ],
    dualModePlan: makeSingleTopicPlan({
      unitNumber: 402,
      cheatSheetId: 'c1-advanced-conditionals-subjunctive',
      hookPrompt: 'โชว์อีเมลจริงที่มีประโยค "Should you have any questions..." และ "It is essential that every member be punctual." แล้วถามว่าทำไมไม่มีคำว่า If และทำไมใช้ be แทน is',
      quickCheckQuestions: [
        'ทำไมประโยค "Had I known..." ถึงไม่ใส่เครื่องหมายคำถาม?',
        'หลัง "The teacher suggested that he..." ต้องใช้ study หรือ studies?',
      ],
      focusSlideHint: 'ย้ำ 3 รูปย่อละ If (Should / Were / Had) และกฎห้ามใช้ suggest + someone + to ซึ่งเป็นจุดผิดคลาสสิกของคนไทย',
      notebookSummaryTarget: 'จดตารางเทียบ 3 แบบละ If และตัวอย่างการใช้ suggest / recommend / It is essential that อย่างละ 1 ประโยค',
      productionGoal: 'ร่างอีเมลทางการสั้นๆ ถึงผู้จัดงานหรือครู (4–5 ประโยค) โดยใช้ Should you... 1 ประโยค และ recommend/suggest that 1 ประโยค',
      peerCheckPrompt: 'ตรวจดูว่าไม่มีคำว่า suggest + someone + to และไม่มีการใช้ Hadn’t ขึ้นต้นประโยค',
      exitTicketPrompt: 'แก้ประโยคผิดนี้ให้ถูกต้อง: "It is important that she arrives on time."',
      summaryTakeaway: 'Should/Were/Had ต้นประโยคคือการละ If แบบสุภาพทางการ และหลังคำเสนอแนะ/ความจำเป็นใช้กริยาช่องที่ 1 รูปเดิม (หรือ be) เสมอ',
    }),
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 403 (ระดับ 6 • บทที่ 6.3): น้ำเสียง ภาษาสุภาพเชิงการทูต กลุ่มคำคู่ธรรมชาติ และการถ่ายทอดความหมาย
  // ═══════════════════════════════════════════════════════════════════════════
  {
    unitNumber: 403,
    id: 'c1-403-pragmatics-collocations-and-mediation',
    title: 'บทที่ 6.3 [C1 เชี่ยวชาญ]: น้ำเสียง นัยยะแฝง กลุ่มคำคู่ธรรมชาติ และภาษาสุภาพระดับสูง (Pragmatics, Collocations & Mediation)',
    subtitle: 'ก้าวข้ามภาษาอังกฤษแบบ "แปลตรงตัวจากไทย" สู่การใช้ภาษาที่สุภาพ ลุ่มลึก เป็นธรรมชาติ และจับนัยยะแฝงได้ครบถ้วน',
    gradeLevel: 'CEFR_C1',
    gradeLabel: 'ระดับที่ 6 — เชี่ยวชาญ (C1)',
    category: 'reading_writing',
    categoryLabel: 'การสื่อสารระดับเชี่ยวชาญ',
    durationMinutes: 50,
    cefrBand: 'C1',
    thaiStandards: ['ต 1.1', 'ต 1.2', 'ต 2.1', 'ต 4.2'],
    targetSkills: ['listening', 'speaking', 'reading', 'writing'],
    l1InterferenceFocus: [
      'แปลคำคู่จากไทยตรงตัว เช่น do a mistake / big rain / open the light แทนคำคู่ธรรมชาติ (Collocations)',
      'ปฏิเสธหรือแย้งตรงเกินไป (You are wrong. / I disagree.) เพราะไม่คุ้นเคยกับภาษาถนอมน้ำใจแบบอังกฤษ (Diplomatic Softening & Hedging)',
    ],
    onetPartFocus: 'ระดับเชี่ยวชาญ C1 — การสื่อสารระดับสากล การอ่านจับน้ำเสียงผู้เขียน และการสรุปความข้ามภาษา (CEFR Mediation)',
    goldenTrick:
      'ความเป็นธรรมชาติระดับ C1 วัดกันที่ 3 เรื่อง: 1) เลือกคำคู่ธรรมชาติ (Collocations) แทนการแปลไทยทีละคำ 2) ใช้ภาษาถนอมน้ำใจเวลาแย้งหรือเตือน (Diplomatic Hedging) 3) จับน้ำเสียงและนัยยะแฝงที่ไม่ได้พูดออกมาตรงๆ ได้',
    overview:
      'ผู้เรียนระดับสูงจำนวนมากพูดถูกไวยากรณ์ทุกคำ แต่ฟังดู "แข็ง" หรือ "ไม่เป็นธรรมชาติ" ในสายตาเจ้าของภาษา บทเรียนนี้ปิดช่องว่างสุดท้ายสู่ระดับเชี่ยวชาญ (C1) ด้วยการฝึกกลุ่มคำคู่ธรรมชาติ (Collocations), ภาษาสุภาพเชิงการทูต (Diplomatic Language), การตีความนัยยะแฝง (Implicit Meaning) และทักษะการสรุปถ่ายทอดข้ามภาษาตามกรอบ CEFR 2020 (Mediation)',
    conceptSlides: [
      {
        slideTitle: '1. ทำไมพูดถูกไวยากรณ์แต่ยังไม่เป็นธรรมชาติ? ความลับของกลุ่มคำคู่ธรรมชาติ (Collocations)',
        keyFormula: 'อย่าจำศัพท์เป็น "คำเดี่ยว" ให้จำจับคู่เป็น "ก้อนคำที่ใช้ร่วมกันจริง" เช่น make a mistake, heavy rain, deeply concerned, pose a challenge',
        thaiContrastIntro:
          'ในภาษาไทยเราพูดว่า "ฝนตกหนัก / ทำผิดพลาด / ดื่มยา / เปิดไฟ" ถ้าเราแปลตรงตัวทีละคำเป็น big rain, do a mistake, eat medicine, open the light แม้ฝรั่งพอจะเดาออก แต่จะรู้ทันทีว่ายังไม่คล่องภาษา (ระดับ A2–B1) ผู้ใช้ภาษาระดับ C1 จะเลือกคู่คำที่เจ้าของภาษาจับคู่กันตามธรรมชาติ (Collocations) ซึ่งช่วยให้พูดและเขียนได้แม่นยำและสละสลวยขึ้นทันที',
        thaiVsEnglishPairs: [
          {
            thaiHabit: 'แปลคำว่า "ทำผิด / ตัดสินใจ / พยายาม" ด้วยคำว่า do ทั้งหมด',
            wrongLiteral: 'do a mistake / do a decision / do an effort',
            correctEnglish: 'make a mistake / make a decision / make an effort',
            explanation: 'คำกลุ่มสร้างผลลัพธ์หรือการตัดสินใจมักจับคู่กับ make ส่วนคำกลุ่มงาน/หน้าที่/แบบฝึกหัดจับคู่กับ do (do homework, do research)',
          },
          {
            thaiHabit: 'แปลคำว่า "ฝนตกหนัก / รถติดหนัก / ขยายผลกระทบใหญ่" ด้วยคำว่า big หรือ hard',
            wrongLiteral: 'big rain / big traffic / very important impact',
            correctEnglish: 'heavy rain / heavy traffic / a significant (or profound) impact',
            explanation: 'ฝนและจราจรใช้ heavy ส่วนผลกระทบในงานเขียนระดับสูงใช้ significant, substantial หรือ profound',
          },
          {
            thaiHabit: 'แปลคำว่า "แก้ปัญหา / ก่อปัญหา" แบบตรงตัวง่ายๆ ซ้ำเดิม',
            wrongLiteral: 'make a problem / fix a problem',
            correctEnglish: 'pose a serious challenge / address (or tackle) the underlying issue',
            explanation: 'การใช้คู่คำระดับวิชาการ เช่น pose a challenge และ address an issue ยกระดับงานเขียนและสุนทรพจน์ขึ้นสู่ระดับ C1 ทันที',
          },
        ],
        bulletPoints: [
          '【3 ตระกูลคำคู่ธรรมชาติที่คุ้มค่าที่สุดสำหรับคนไทย】 (1) กริยา + คำนาม (draw a conclusion, raise awareness, bridge the gap), (2) คำคุณศัพท์ + คำนาม (stark contrast, viable solution, strong emphasis), (3) คำกริยาวิเศษณ์ + คำคุณศัพท์ (deeply rooted, highly effective, widely recognized)',
          '【กฎการจำจากงานวิจัยคลังคำศัพท์】 การจดคำศัพท์ลงสมุดเป็น "คู่คำพร้อมประโยคตัวอย่าง" ช่วยให้ดึงคำมาพูดได้เร็วกว่าการท่องคำเดี่ยวมากกว่า 2 เท่า',
        ],
        signalTable: [
          {
            categoryBadge: 'ตระกูลที่ 1: กริยา + คำนาม (ระดับสูง)',
            colorTheme: 'blue',
            signal: 'bridge the gap • raise awareness • pose a challenge • yield results • draw a conclusion',
            ruleOrMeaning: 'ใช้แทนคำกริยาพื้นๆ อย่าง make / do / get / have เพื่อให้น้ำหนักภาษาชัดและเป็นมืออาชีพ',
            example: 'Clear Thai-English comparisons help bridge the gap between memorizing rules and real fluency.',
            exampleTranslation: 'การเปรียบเทียบไทย–อังกฤษอย่างชัดเจนช่วยเชื่อมช่องว่างระหว่างการท่องกฎกับการใช้ภาษาได้คล่องจริง',
            extraExamples: [
              {
                sentence: 'Consistent spaced practice tends to yield far better long-term results than last-minute cramming.',
                translation: 'การฝึกฝนแบบเว้นระยะอย่างสม่ำเสมอมักให้ผลลัพธ์ระยะยาวที่ดีกว่าการอัดติวนาทีสุดท้ายมาก',
                note: 'yield results = ให้ผลลัพธ์ออกมา (เป็นธรรมชาติกว่า get results ในงานเขียนวิชาการ)',
              },
            ],
          },
          {
            categoryBadge: 'ตระกูลที่ 2: คำขยาย + คำนาม (ระดับสูง)',
            colorTheme: 'emerald',
            signal: 'viable solution • stark contrast • underlying cause • lasting impact • common misconception',
            ruleOrMeaning: 'คำคุณศัพท์เฉพาะทางที่จับคู่กับคำนามได้ลงตัว ไม่ต้องใช้คำว่า very + คำธรรมดาซ้ำๆ',
            example: 'A common misconception is that beginners must memorize every grammar abbreviation first.',
            exampleTranslation: 'ความเข้าใจผิดที่พบบ่อยคือผู้เริ่มต้นต้องท่องจำตัวย่อไวยากรณ์ทุกตัวให้ได้ก่อน',
            extraExamples: [
              {
                sentence: 'There is a stark contrast between passive vocabulary recognition and active speaking fluency.',
                translation: 'มีความแตกต่างอย่างชัดเจนระหว่างการจำคำศัพท์ได้ตอนอ่านกับการดึงมาพูดได้คล่องจริง',
                note: 'stark contrast = ความแตกต่างที่เห็นชัดตัดกันมาก',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'พยายามใช้คำศัพท์หรูๆ จากพจนานุกรมคำพ้องความหมาย (Thesaurus) โดยไม่เช็กว่ามันจับคู่กับคำนามข้างหลังได้จริงไหม เช่นเขียน "strong rain" หรือ "tall impact"',
          howToFix: 'ยึดหลัก "จับคู่ให้ถูกธรรมชาติสำคัญกว่าคำยาก" เช่นใช้ heavy rain, strong wind, significant impact เสมอ',
        },
        teacherScript:
          'ชวนนักเรียนเล่นเกม "จับคู่คำธรรมชาติ" แทนการแปลไทยตรงตัว เช่น ครูพูด "ฝนหนัก" → นักเรียนตอบ "heavy rain", "ลมแรง" → "strong wind", "รถติดหนัก" → "heavy traffic"',
      },
      {
        slideTitle: '2. ภาษาสุภาพเชิงการทูตและการลดความแข็งกร้าว (Diplomatic Softening & Hedging)',
        keyFormula: 'เปลี่ยนคำพูดตรงและแข็ง (You are wrong. / This won’t work.) → โครงสร้างถนอมน้ำใจ (I see your point, though... / It might be worth considering...)',
        thaiContrastIntro:
          'เวลาคนไทยพูดภาษาอังกฤษในที่ประชุมหรือโต้วาที บางครั้งเราตั้งใจพูดให้สุภาพ แต่พอแปลจากภาษาไทยออกมาสั้นๆ ว่า "You must change this." หรือ "I disagree with you." เจ้าของภาษากลับรู้สึกว่าเราพูดห้วนหรือดุดัน! ในระดับ C1 เราใช้เทคนิค 3 อย่างเพื่อทำให้คำพูดน่าฟังและโน้มน้าวใจได้ดีกว่า คือ: (1) ยอมรับมุมมองอีกฝ่ายก่อน, (2) ใช้กริยาช่วยลดความแข็ง (`might, could, tend to`), และ (3) ตั้งเป็นคำถามเชิงชวนคิด',
        bulletPoints: [
          '【เทคนิคที่ 1: ยอมรับก่อนแล้วค่อยแย้ง (Concession + Counter-point)】 ใช้ "I see what you mean; however, ..." หรือ "That is a fair point, though we might also consider..."',
          '【เทคนิคที่ 2: เปลี่ยนคำตัดสินเด็ดขาดเป็นข้อสังเกต (Hedging)】 แทนที่จะพูดว่า "This proves that..." ให้ใช้ "This suggests that..." หรือ "Evidence tends to indicate that..."',
          '【เทคนิคที่ 3: เปลี่ยนคำสั่งเป็นข้อเสนอสุภาพ】 แทนที่จะพูดว่า "You forgot to add examples." ให้ใช้ "It might be helpful to include a few more examples here."',
        ],
        signalTable: [
          {
            categoryBadge: 'การเห็นต่างอย่างสุภาพ',
            colorTheme: 'purple',
            signal: 'I see your point, though... • While I appreciate that view, ... • I’m not entirely convinced that...',
            ruleOrMeaning: 'แสดงจุดยืนที่ต่างออกไปอย่างชัดเจนโดยไม่ทำให้คู่สนทนารู้สึกถูกโจมตี',
            example: 'I see your point about speed; however, rushing through grammar basics often leaves learners confused.',
            exampleTranslation: 'ฉันเข้าใจมุมมองของคุณเรื่องความเร็วครับ แต่การเร่งผ่านพื้นฐานไวยากรณ์มักทำให้ผู้เรียนสับสนได้',
            extraExamples: [
              {
                sentence: 'While I appreciate the convenience of short formulas, beginners still need full explanations first.',
                translation: 'แม้ผมจะเห็นข้อดีของความสะดวกในสูตรย่อ แต่ผู้เริ่มต้นก็ยังต้องการคำอธิบายแบบเต็มก่อนอยู่ดี',
                note: 'ขึ้นต้นด้วย While I appreciate... ช่วยลดแรงปะทะและทำให้เหตุผลข้างหลังน่าเชื่อถือขึ้นมาก',
              },
            ],
          },
          {
            categoryBadge: 'การให้ข้อเสนอแนะและติชมแบบสร้างสรรค์',
            colorTheme: 'amber',
            signal: 'It might be worth + กริยาเติม -ing • Have you considered + กริยาเติม -ing? • One area we could strengthen is...',
            ruleOrMeaning: 'ใช้แทนคำว่า "You should..." หรือ "This part is bad." เพื่อสร้างบรรยากาศร่วมมือกัน',
            example: 'One area we could strengthen is adding everyday Thai contexts to each grammar slide.',
            exampleTranslation: 'จุดหนึ่งที่เราสามารถเสริมให้แข็งแรงขึ้นได้คือการเพิ่มบริบทชีวิตจริงของคนไทยลงในแต่ละสไลด์ไวยากรณ์',
            extraExamples: [
              {
                sentence: 'It might be worth breaking this long explanation into three clear visual steps.',
                translation: 'อาจจะคุ้มค่ามากหากเราแบ่งคำอธิบายยาวๆ นี้เป็น 3 ขั้นตอนที่เห็นภาพชัดเจน',
                note: 'สุภาพ นุ่มนวล แต่สื่อสารข้อเสนอแนะได้ตรงประเด็น 100%',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'ใช้ภาษาถนอมน้ำใจมากเกินไปจนคู่สนทนาไม่รู้ว่าเราต้องการสื่ออะไร หรือใช้คำว่า "Maybe" ซ้ำทุกประโยค',
          howToFix: 'เลือกใช้เครื่องมือให้หลากหลาย เช่น appear to, tend to, it might be worth, one concern is — เพื่อให้ยังคงความชัดเจนและเป็นมืออาชีพ',
        },
        teacherScript:
          'ชวนนักเรียนแปลงประโยคแข็ง 3 ประโยค ("Your slide is confusing.", "You are wrong.", "Change this now.") ให้เป็นภาษาสุภาพเชิงการทูตที่ยังคงใจความเดิมครบถ้วน',
      },
      {
        slideTitle: '3. การจับน้ำเสียง นัยยะแฝง และการสรุปถ่ายทอดข้ามภาษา (Implicit Meaning & Mediation)',
        keyFormula: 'อ่านให้ทะลุ 2 ชั้น: ชั้นที่ 1 ความหมายตรงตัว (Literal) → ชั้นที่ 2 เจตนาและน้ำเสียงจริงของผู้พูด (Implied Tone / Pragmatics)',
        bulletPoints: [
          '【จับสัญญาณคำพูดที่มีนัยยะแฝง (Understatement & Polite Refusal)】 เช่น เจ้าของภาษาพูดว่า *"That’s an interesting approach, though it may take some time to work."* จริงๆ แล้วกำลังเตือนอย่างสุภาพว่าวิธีนี้อาจมีปัญหาหรือไม่เหมาะ!',
          '【ทักษะ Mediation (CEFR 2020)】 คือความสามารถในการอ่าน/ฟังข้อมูลภาษาอังกฤษที่ซับซ้อน แล้วสรุปถ่ายทอดใจความสำคัญให้คนไทยเข้าใจได้ชัดเจน (หรือสรุปความรู้ภาษาไทยเป็นภาษาอังกฤษที่ฝรั่งเข้าใจบริบทได้ โดยไม่แปลตรงตัวทื่อๆ)',
        ],
        signalTable: [],
        gradedExamples: [
          {
            level: 'basic',
            sentence: 'With all due respect, I think we may need to test this idea with beginners first.',
            translation: 'ด้วยความเคารพนะครับ ผมคิดว่าเราอาจต้องลองทดสอบไอเดียนี้กับผู้เริ่มต้นก่อน',
            note: 'นัยยะ: กำลังแสดงความเห็นต่างอย่างสุภาพแต่หนักแน่น (ไม่ได้แปลว่าเห็นด้วย)',
          },
          {
            level: 'intermediate',
            sentence: 'The proposal looks promising on paper, yet implementing it in large classrooms remains a challenge.',
            translation: 'ข้อเสนอดูดีมากในเชิงทฤษฎี แต่การนำไปใช้จริงในห้องเรียนขนาดใหญ่ยังคงเป็นความท้าทาย',
            note: 'นัยยะ: คำว่า "on paper" ส่งสัญญาณว่าในทางปฏิบัติจริงอาจทำได้ยากกว่าที่คิด',
          },
          {
            level: 'intermediate',
            sentence: 'Rather than translating "Kreng-jai" with a single English word, it is clearer to explain it as thoughtful consideration for others’ feelings.',
            translation: 'แทนที่จะแปลคำว่า "เกรงใจ" ด้วยคำอังกฤษเพียงคำเดียว จะชัดเจนกว่าหากอธิบายว่าเป็นความใส่ใจและถนอมความรู้สึกของผู้อื่น',
            note: 'ทักษะ Mediation: ถ่ายทอดแนวคิดวัฒนธรรมไทยให้ชาวต่างชาติเข้าใจความหมายลึกซึ้งได้จริง',
          },
          {
            level: 'applied',
            sentence: 'While the new guidelines stop short of banning smartphones entirely, they place strong emphasis on purposeful classroom use.',
            translation: 'แม้แนวทางใหม่จะยังไม่ได้ถึงขั้นสั่งห้ามใช้สมาร์ตโฟนทั้งหมด แต่ก็ให้ความสำคัญอย่างมากกับการใช้งานอย่างมีเป้าหมายในห้องเรียน',
            note: 'ระดับเชี่ยวชาญ: สำนวน stop short of + กริยาเติม -ing = ยังไม่ไปถึงขั้น... (จับความละเอียดของนโยบายได้แม่นยำ)',
          },
          {
            level: 'applied',
            sentence: 'To say the old textbook was slightly outdated would be an understatement.',
            translation: 'หากจะบอกว่าหนังสือเรียนเล่มเก่าล้าสมัยไปเล็กน้อย คงถือเป็นการพูดที่น้อยกว่าความจริงมาก (ความหมายแฝงคือ: มันล้าสมัยมาก!)',
            note: 'ระดับเชี่ยวชาญ: การเข้าใจ understatement ซึ่งเป็นลูกเล่นน้ำเสียงที่พบบ่อยในบทความข่าวและข้อสอบ C1',
          },
        ],
        commonTrap: {
          trap: 'แปลคำว่า "on paper" หรือ "interesting idea" ตามตัวอักษรเป๊ะๆ จนพลาดเจตนาจริงของผู้เขียนในข้อสอบ Reading ระดับสูง',
          howToFix: 'สังเกตคำเชื่อมขัดแย้งที่ตามมาทันที (though, yet, however, in practice) เพราะความหมายที่แท้จริงของผู้เขียนมักซ่อนอยู่หลังคำเชื่อมเหล่านี้',
        },
        teacherScript:
          'ให้นักเรียนลองฝึก Mediation สั้นๆ: อธิบายคำไทยที่ไม่มีคำแปลตรงตัวในอังกฤษ เช่น "เกรงใจ", "น้ำใจ", หรือ "เศรษฐกิจพอเพียง" เป็นภาษาอังกฤษ 2 ประโยคให้เพื่อนต่างชาติเข้าใจได้จริง',
      },
      {
        slideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: ยกระดับภาษาสู่ระดับเชี่ยวชาญ)',
        keyFormula: 'อัปเกรด 3 ขั้น: 1) เปลี่ยนคำแปลตรงตัวเป็น Collocation → 2) ปรับน้ำเสียงให้สุภาพแบบมืออาชีพ → 3) ตรวจความกระชับและชัดเจน',
        bulletPoints: [
          '【ฝึกปรับภาษาจากระดับ B1 → C1】 สังเกตว่าการยกระดับภาษาไม่ได้แปลว่าต้องเขียนให้ยาวหรืออ่านยากขึ้น แต่คือการเลือกคำที่ "แม่นยำและเป็นธรรมชาติที่สุด"',
        ],
        signalTable: [],
        workedExamples: [
          {
            title: 'ตัวอย่างวิธีคิดที่ 1: ปรับคำแปลไทยตรงตัวเป็นคำคู่ธรรมชาติ',
            thaiPrompt: 'ประโยคเดิม (แปลจากไทย): "Many students do big mistakes because they don’t have enough chance to speak."',
            steps: [
              'ขั้นที่ 1 — แก้ "do big mistakes" เป็นคำคู่ธรรมชาติ → "make serious mistakes" หรือ "make frequent mistakes"',
              'ขั้นที่ 2 — แก้ "don’t have enough chance" ให้เป็นธรรมชาติและเป็นทางการขึ้น → "lack sufficient opportunities"',
              'ขั้นที่ 3 — อ่านทวนจังหวะของทั้งประโยคให้ลื่นไหล',
            ],
            finalAnswer: 'Many students make frequent mistakes because they lack sufficient opportunities to practice speaking.',
            takeaway: 'เปลี่ยน do mistakes → make mistakes และ not have enough chance → lack sufficient opportunities',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 2: ปรับคำวิจารณ์ห้วนๆ ให้เป็นข้อเสนอแนะเชิงการทูต',
            thaiPrompt: 'ประโยคเดิม (ห้วนเกินไป): "Your explanation is too short and confusing. You must rewrite it."',
            steps: [
              'ขั้นที่ 1 — เริ่มด้วยมุมมองสร้างสรรค์ ไม่กล่าวโทษตัวบุคคล ("Your explanation..." → "This section...")',
              'ขั้นที่ 2 — ใช้คำลดความแข็ง ("might benefit from..." แทน "is too short and confusing")',
              'ขั้นที่ 3 — เปลี่ยนคำสั่ง "You must rewrite it" เป็นข้อเสนอเชิงบวก ("adding a few step-by-step examples")',
            ],
            finalAnswer: 'This section is a great start, though it might benefit from expanding the explanation and adding a few step-by-step examples.',
            takeaway: 'โฟกัสที่ "ชิ้นงานและทางออก" แทนการตำหนิตัวบุคคล ทำให้ผู้ฟังเปิดใจรับคำแนะนำทันที',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 3: วิเคราะห์น้ำเสียงผู้เขียนจากข้อสอบอ่านระดับ C1',
            thaiPrompt: 'ข้อความ: "The app’s design is undeniably colorful, yet learners may struggle to locate lessons in a logical order." — ถาม: ผู้เขียนมีทัศนคติอย่างไร?',
            steps: [
              'ขั้นที่ 1 — แยกคำชมช่วงต้น ("undeniably colorful") ออกจากคำวิจารณ์หลังคำว่า "yet"',
              'ขั้นที่ 2 — สังเกตคำว่า "struggle to locate ... logical order" ชี้ว่าจุดอ่อนคือการจัดระบบยังไม่เป็นลำดับ',
              'ขั้นที่ 3 — สรุปน้ำเสียง: ไม่ได้ด่ากราด (hostile) และไม่ได้ชมอย่างเดียว (purely enthusiastic) แต่เป็น "วิจารณ์อย่างมีเหตุผลและสมดุล (constructively critical / balanced)"',
            ],
            finalAnswer: 'Constructively critical (วิจารณ์อย่างมีเหตุผลและสมดุล โดยยอมรับจุดดีแต่ชี้ปัญหาเชิงโครงสร้าง)',
            takeaway: 'ในข้อสอบอ่านระดับสูง ให้จับคู่คำว่า "ชมท่อนหน้า + yet/however + ชี้ปัญหาท่อนหลัง" = น้ำเสียงวิจารณ์แบบสมดุล',
          },
        ],
        commonTrap: {
          trap: 'เลือกคำตอบว่า "Completely negative / angry" ทั้งที่ผู้เขียนใช้ภาษาสุภาพแบบวิจารณ์เชิงสร้างสรรค์',
          howToFix: 'แยกแยะระดับน้ำเสียงให้ออก: Angry (โกรธเกรี้ยว) ต่างจาก Skeptical (กังขา) และ Constructively critical (ติเพื่อก่ออย่างมีเหตุผล)',
        },
        teacherScript:
          'ย้ำว่าทักษะการอ่านน้ำเสียง (Tone) และการเลือก Collocation คือตัวชี้วัดสำคัญที่สุดที่แยกคะแนนระดับ B2 ออกจาก C1 ในการสอบ IELTS และ A-Level',
      },
      {
        slideTitle: '5. เทียบภาษาไทยแปลตรงตัว vs ภาษาอังกฤษระดับเชี่ยวชาญ & เช็กลิสต์',
        keyFormula: 'เช็ก 3 ข้อก่อนพูด/เขียนจริง: 1) คู่คำเป็นธรรมชาติไหม 2) น้ำเสียงสุภาพเหมาะกับผู้ฟังไหม 3) ชาวต่างชาติอ่านแล้วเข้าใจบริบทไทยไหม',
        bulletPoints: [
          '【ก้าวสุดท้ายสู่ระดับเชี่ยวชาญ】 เมื่อผู้เรียนผ่านครบทั้ง 6 ระดับ ตั้งแต่เสียงโฟนิกส์ ประโยคพื้นฐาน 12 กาล โครงสร้างซับซ้อน ไปจนถึงคำคู่ธรรมชาติและน้ำเสียง จะสามารถใช้ภาษาอังกฤษได้ทั้งเพื่อการสอบ การเรียนต่อ และการทำงานจริงอย่างมั่นใจ',
        ],
        signalTable: [],
        spotDifferences: [
          {
            topic: 'คู่คำ make vs do ที่คนไทยสับสนมากที่สุด',
            summary: 'ความผิดพลาดและการตัดสินใจใช้ make ส่วนงานวิจัยและการบ้านใช้ do',
            correct: 'Learners make steady progress when they do targeted practice every day.',
            wrong: 'Learners do steady progress when they make targeted practice every day.',
          },
          {
            topic: 'น้ำเสียงการคัดค้านในที่ประชุมหรือห้องเรียน',
            summary: 'หลีกเลี่ยงการปฏิเสธตรงๆ แบบห้วน ให้ยอมรับมุมมองก่อนแล้วค่อยเสนอเหตุผล',
            correct: 'I understand why that approach seems faster, though I have some reservations about skipping the basics.',
            wrong: 'Your approach is wrong. We must not skip the basics.',
          },
          {
            topic: 'การเลือกคำขยายให้เข้าคู่กับคำนาม (Collocation)',
            summary: 'ใช้ heavy กับฝน/จราจร และ significant/profound กับผลกระทบ',
            correct: 'Heavy traffic delayed the bus, which had a significant impact on our schedule.',
            wrong: 'Big traffic delayed the bus, which had a tall impact on our schedule.',
          },
        ],
        examScanSteps: [
          'โจทย์คำศัพท์ระดับสูง: อ่านคำที่อยู่ "ติดหน้าและติดหลัง" ช่องว่างเพื่อหาคู่ Collocation ที่ถูกต้อง (เช่น ___ a conclusion → draw)',
          'โจทย์น้ำเสียง (Author’s Tone): เช็กคำแสดงความเห็นและคำเชื่อมขัดแย้ง (yet, albeit, on paper, stop short of)',
          'โจทย์บทสนทนาทางการ: เลือกตัวเลือกที่ถนอมน้ำใจ (Would you mind..., It might be worth..., I see your point, though...)',
        ],
        commonTrap: {
          trap: 'แปลสำนวนไทยตรงตัวในงานเขียนทางการ เช่น "don’t think too much" แทน "don’t worry" หรือ "open the air conditioner" แทน "turn on the air conditioner"',
          howToFix: 'เช็กคำกริยาที่ใช้กับอุปกรณ์ไฟฟ้า (turn on / turn off) และอารมณ์ความรู้สึก (feel reassured / don’t overthink it) ให้ตรงตามเจ้าของภาษาเสมอ',
        },
        teacherScript:
          'แสดงความยินดีกับนักเรียนที่เดินทางมาถึงบทสุดท้ายของบันได 6 ระดับ และกระตุ้นให้ใช้ภาษาอังกฤษจริงทุกวันผ่านศูนย์ฝึก 4 ทักษะ (ฟัง พูด อ่าน เขียน)',
      },
    ],
    practiceQuestions: [
      makeSingleTopicQuestion({
        id: 'u403-p1',
        questionNumber: 1,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.3 ข้อที่ 1',
        prompt: 'Before we ______ a final conclusion, we should examine how both beginners and advanced students respond to the new layout.',
        promptTranslation: 'ก่อนที่เราจะสรุปผลขั้นสุดท้าย เราควรตรวจสอบว่าทั้งผู้เริ่มต้นและนักเรียนระดับสูงตอบสนองต่อรูปแบบใหม่อย่างไร',
        choices: ['do', 'draw', 'say', 'put'],
        correctIndex: 1,
        clueText: 'คำนามหลังช่องว่างคือ "a final conclusion" (ข้อสรุป)',
        howToApproach: [
          'มองหาคู่คำธรรมชาติ (Collocation) ของคำว่า conclusion',
          'เจ้าของภาษาใช้ draw a conclusion หรือ reach a conclusion (ไม่ใช้ do/say/put)',
        ],
        mustKnowRule: 'draw / reach a conclusion = สรุปผลจากข้อมูลหรือหลักฐาน',
        essentialVocab: [
          { term: 'draw a conclusion', partOfSpeech: 'กลุ่มคำกริยา', meaning: 'สรุปผลจากหลักฐาน', usageNote: 'คำคู่ธรรมชาติที่ใช้บ่อยในงานวิชาการ' },
        ],
        explanation: 'ตอบ B (draw) เพราะ draw a conclusion เป็นกลุ่มคำคู่ธรรมชาติมาตรฐานที่แปลว่าสรุปผลจากข้อมูล',
        choiceBreakdowns: [
          'ผิด เพราะไม่ใช้ do กับ conclusion',
          'ถูกต้อง! draw a conclusion = สรุปผล',
          'ผิด เพราะ say ไม่จับคู่กับ conclusion',
          'ผิด เพราะ put ไม่จับคู่กับ conclusion',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u403-p2',
        questionNumber: 2,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.3 ข้อที่ 2',
        prompt: 'Which response expresses disagreement most diplomatically in a team meeting?',
        promptTranslation: 'คำตอบใดแสดงความเห็นต่างได้อย่างสุภาพและเป็นมืออาชีพที่สุดในการประชุมทีม?',
        choices: [
          'That idea makes no sense at all.',
          'I see where you’re coming from, though I wonder whether beginners might find it too dense.',
          'You obviously haven’t thought about beginners.',
          'No, I refuse to accept this plan.',
        ],
        correctIndex: 1,
        clueText: 'มองหาโครงสร้าง "ยอมรับมุมมองอีกฝ่ายก่อน + though + ตั้งข้อสังเกตแบบลดความแข็ง"',
        howToApproach: [
          'ตัดตัวเลือกที่ตำหนิหรือปฏิเสธตรงๆ แบบห้วน (A, C, D)',
          'เลือก B ที่ใช้ "I see where you’re coming from, though I wonder whether..."',
        ],
        mustKnowRule: 'ภาษาสุภาพเชิงการทูต: ยอมรับมุมมองอีกฝ่ายก่อน + ลดความแข็งด้วย though / might / I wonder whether',
        essentialVocab: [
          { term: 'see where someone is coming from', partOfSpeech: 'สำนวน', meaning: 'เข้าใจที่มาและเหตุผลของอีกฝ่าย', usageNote: 'ใช้เปิดประโยคก่อนเสนอความเห็นต่างอย่างสุภาพ' },
        ],
        explanation: 'ตอบ B เพราะรับฟังมุมมองอีกฝ่ายก่อนแล้วจึงเสนอข้อกังวลด้วยน้ำเสียงนุ่มนวลและสร้างสรรค์',
        choiceBreakdowns: [
          'ผิด เพราะตำหนิตรงเกินไปและทำลายบรรยากาศการทำงานร่วมกัน',
          'ถูกต้อง! แสดงความเห็นต่างอย่างสุภาพและตรงประเด็น',
          'ผิด เพราะกล่าวหาคู่สนทนาโดยตรง',
          'ผิด เพราะแข็งกร้าวและปิดการเจรจา',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u403-p3',
        questionNumber: 3,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.3 ข้อที่ 3',
        prompt: 'Rapid advances in AI tools ______ both exciting opportunities and ethical challenges for modern classrooms.',
        promptTranslation: 'ความก้าวหน้าอย่างรวดเร็วของเครื่องมือเอไอก่อให้เกิดทั้งโอกาสที่น่าตื่นเต้นและความท้าทายด้านจริยธรรมสำหรับห้องเรียนยุคใหม่',
        choices: ['pose', 'do', 'stand', 'put'],
        correctIndex: 0,
        clueText: 'คำนามด้านหลังมีคำว่า "ethical challenges" (ความท้าทาย)',
        howToApproach: [
          'เช็กคำคู่ธรรมชาติของคำว่า challenges / threats / risks',
          'กริยาที่จับคู่มาตรฐานคือ pose (pose a challenge / pose a risk)',
        ],
        mustKnowRule: 'pose a challenge / threat / risk / question = ก่อให้เกิดความท้าทาย/ความเสี่ยง/คำถาม',
        essentialVocab: [
          { term: 'pose a challenge', partOfSpeech: 'กลุ่มคำกริยา', meaning: 'ก่อให้เกิดความท้าทาย', usageNote: 'คำคู่มาตรฐานระดับ B2–C1' },
        ],
        explanation: 'ตอบ A (pose) เพราะ pose เป็นคำกริยาคู่ธรรมชาติของ challenges ในภาษาอังกฤษระดับวิชาการ',
        choiceBreakdowns: [
          'ถูกต้อง! pose challenges = ก่อให้เกิดความท้าทาย',
          'ผิด เพราะไม่ใช้ do กับ challenges',
          'ผิด เพราะ stand ไม่ได้แปลว่าก่อให้เกิด',
          'ผิด เพราะ put ไม่จับคู่กับ challenges ในความหมายนี้',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u403-p4',
        questionNumber: 4,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.3 ข้อที่ 4',
        prompt: 'There is a ______ contrast between memorizing isolated vocabulary lists and learning words inside real stories.',
        promptTranslation: 'มีความแตกต่างอย่างชัดเจนระหว่างการท่องรายการคำศัพท์แบบแยกส่วนกับการเรียนรู้คำศัพท์ในเรื่องราวจริง',
        choices: ['tall', 'stark', 'heavy', 'loud'],
        correctIndex: 1,
        clueText: 'คำนามหลังช่องว่างคือ "contrast" (ความแตกต่างที่ตัดกัน)',
        howToApproach: [
          'หาคำคุณศัพท์ที่เป็นคู่ธรรมชาติของ contrast',
          'เจ้าของภาษาใช้ stark contrast หรือ sharp contrast',
        ],
        mustKnowRule: 'a stark / sharp contrast = ความแตกต่างที่เห็นชัดตัดกันอย่างมาก',
        essentialVocab: [
          { term: 'stark contrast', partOfSpeech: 'กลุ่มคำนาม', meaning: 'ความแตกต่างที่เห็นชัดตัดกันอย่างมาก', usageNote: 'ใช้บ่อยในงานเขียนเปรียบเทียบ' },
        ],
        explanation: 'ตอบ B (stark) เพราะ stark contrast คือกลุ่มคำคู่ธรรมชาติที่แปลว่าความแตกต่างที่ชัดเจนมาก',
        choiceBreakdowns: [
          'ผิด เพราะ tall ใช้กับความสูง ไม่ใช้กับ contrast',
          'ถูกต้อง! stark contrast = ความแตกต่างที่ชัดเจนมาก',
          'ผิด เพราะ heavy ใช้กับฝน จราจร หรือภาระงาน',
          'ผิด เพราะ loud ใช้กับเสียงหรือสีสันฉูดฉาด',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u403-p5',
        questionNumber: 5,
        sourceTag: 'แบบฝึกหัดระดับเชี่ยวชาญ 6.3 ข้อที่ 5',
        prompt: 'A colleague says: "Your draft looks thorough on paper, though we may need to simplify it for M.1 learners." What is the colleague implying?',
        promptTranslation: 'เพื่อนร่วมงานพูดว่า "ร่างของคุณดูละเอียดมากในเชิงทฤษฎี แต่อาจต้องปรับให้ง่ายขึ้นสำหรับเด็ก ม.1" เพื่อนร่วมงานกำลังสื่อความหมายแฝงว่าอะไร?',
        choices: [
          'The draft is already completely ready for M.1 students.',
          'The draft is likely too difficult or dense for M.1 learners in practice.',
          'The colleague refuses to read the draft.',
          'The draft should be printed on thicker paper.',
        ],
        correctIndex: 1,
        clueText: 'สังเกตคำว่า "on paper" (ในเชิงทฤษฎี) คู่กับ "though we may need to simplify it"',
        howToApproach: [
          'วลี "looks thorough on paper" แฝงนัยว่าดูดีในกระดาษแต่อาจใช้จริงยาก',
          'ท่อนหลัง "may need to simplify it" ยืนยันว่าเนื้อหายังยากหรือแน่นเกินไปสำหรับ ม.1',
        ],
        mustKnowRule: 'วลี "on paper" + though/yet = ชมในเชิงทฤษฎี แต่เตือนอย่างสุภาพว่าในทางปฏิบัติยังมีจุดต้องปรับ',
        essentialVocab: [
          { term: 'on paper', partOfSpeech: 'สำนวน', meaning: 'ในเชิงทฤษฎี / ดูดีบนกระดาษ (แต่ใช้จริงอาจต่างออกไป)', usageNote: 'มักตามด้วย but / yet / though' },
        ],
        explanation: 'ตอบ B เพราะเพื่อนร่วมงานกำลังเตือนอย่างสุภาพว่าร่างเนื้อหานี้แม้จะละเอียด แต่อาจแน่นหรือยากเกินไปเมื่อนำไปสอนเด็ก ม.1 จริง',
        choiceBreakdowns: [
          'ผิด เพราะเขาบอกว่ายังต้อง simplify (ปรับให้ง่ายขึ้น)',
          'ถูกต้อง! จับนัยยะแฝงของ "on paper + though" ได้แม่นยำ',
          'ผิด เพราะเขาอ่านแล้วจึงให้ข้อเสนอแนะได้',
          'ผิด เพราะแปลคำว่า on paper ตามตัวอักษรเกินไป',
        ],
      }),
    ],
    realOnetQuestions: [
      makeSingleTopicQuestion({
        id: 'u403-e1',
        questionNumber: 1,
        sourceTag: 'ข้อสอบประยุกต์ระดับ C1 ข้อที่ 1',
        prompt: 'The revised guide ______ of replacing teachers altogether; instead, it aims to save them hours of lesson preparation.',
        promptTranslation: 'คู่มือฉบับปรับปรุงไม่ได้ไปถึงขั้นจะมาแทนที่ครูทั้งหมด แต่มีเป้าหมายเพื่อช่วยลดเวลาการเตรียมสอนของครูลงได้หลายชั่วโมง',
        choices: ['stops short', 'runs out', 'breaks down', 'falls behind'],
        correctIndex: 0,
        clueText: 'หลังช่องว่างมีคำว่า "of replacing..." และประโยคหลังอธิบายเป้าหมายจริงด้วย "instead"',
        howToApproach: [
          'เช็กคำบุพบท of หลังช่องว่าง และความหมาย "ยังไม่ไปถึงขั้น..."',
          'สำนวน stop short of + กริยาเติม -ing แปลว่า หยุดอยู่ก่อนจะถึงขั้นนั้น (ไม่ได้ทำถึงขั้นนั้น)',
        ],
        mustKnowRule: 'stop short of + กริยาเติม -ing = ยังไม่ไปถึงขั้น... / ไม่ได้ทำรุนแรงถึงขั้น...',
        essentialVocab: [
          { term: 'stop short of', partOfSpeech: 'สำนวนกริยา', meaning: 'ยังไม่ไปถึงขั้น...', usageNote: 'ตามด้วยคำนามหรือกริยาเติม -ing' },
        ],
        explanation: 'ตอบ A (stops short) เพราะ stops short of replacing แปลว่าไม่ได้ไปถึงขั้นแทนที่ทั้งหมด สอดคล้องกับส่วนขยายด้านหลัง',
        choiceBreakdowns: [
          'ถูกต้อง! stops short of + กริยาเติม -ing',
          'ผิด เพราะ run out of แปลว่า หมดลง (เช่น น้ำมันหมด)',
          'ผิด เพราะ break down แปลว่า เสีย/พัง หรือแตกย่อย',
          'ผิด เพราะ fall behind แปลว่า ล้าหลัง/ตามไม่ทัน',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u403-e2',
        questionNumber: 2,
        sourceTag: 'ข้อสอบประยุกต์ระดับ C1 ข้อที่ 2',
        prompt: 'Research evidence ______ that reducing unfamiliar terminology helps novice learners grasp core grammar faster.',
        promptTranslation: 'หลักฐานงานวิจัยชี้ให้เห็นว่า การลดศัพท์เฉพาะที่ไม่คุ้นเคยช่วยให้ผู้เรียนมือใหม่เข้าใจแก่นไวยากรณ์ได้เร็วขึ้น',
        choices: ['strongly suggests', 'heavily tells', 'loudly speaks', 'tallly proves'],
        correctIndex: 0,
        clueText: 'ต้องการคำคู่ธรรมชาติระดับวิชาการที่ใช้คู่กับ "Research evidence" และเป็นการใช้ภาษาเชิงวิชาการที่รอบคอบ (Hedging)',
        howToApproach: [
          'เช็กคำคู่ธรรมชาติกับหลักฐานงานวิจัย: evidence strongly suggests / clearly indicates',
          'ตัดตัวเลือกที่จับคู่ผิดธรรมชาติ (heavily tells, loudly speaks, tallly proves) ทิ้งทันที',
        ],
        mustKnowRule: 'Research evidence strongly suggests / indicates that ... (คำคู่วิชาการมาตรฐาน)',
        essentialVocab: [
          { term: 'novice learner', partOfSpeech: 'กลุ่มคำนาม', meaning: 'ผู้เรียนมือใหม่/ระดับเริ่มต้น', usageNote: 'ใช้บ่อยในงานวิจัยด้านการศึกษา' },
        ],
        explanation: 'ตอบ A (strongly suggests) เพราะเป็นคำคู่ธรรมชาติที่ถูกต้องและมีน้ำเสียงวิชาการเหมาะสมกับงานวิจัย',
        choiceBreakdowns: [
          'ถูกต้อง! strongly suggests เป็นคำคู่วิชาการมาตรฐาน',
          'ผิด เพราะ heavily ไม่จับคู่กับ tells',
          'ผิด เพราะหลักฐานงานวิจัยไม่ใช้ loudly speaks',
          'ผิด เพราะไม่มีคำว่า tallly และ proves แข็งเกินไปในงานวิจัย',
        ],
      }),
      makeSingleTopicQuestion({
        id: 'u403-e3',
        questionNumber: 3,
        sourceTag: 'ข้อสอบประยุกต์ระดับ C1 ข้อที่ 3',
        prompt: 'Which sentence best mediates the Thai cultural concept of "Nam-jai" for an international guest?',
        promptTranslation: 'ประโยคใดถ่ายทอดความหมายของคำไทยว่า "น้ำใจ" ให้แขกต่างชาติเข้าใจได้อย่างเป็นธรรมชาติและครบถ้วนที่สุด?',
        choices: [
          'Nam-jai means water heart in Thailand.',
          'Nam-jai refers to genuine, spontaneous generosity and kindness shown to others without expecting anything in return.',
          'Nam-jai is when you buy water for people.',
          'Nam-jai is impossible to understand if you are not Thai.',
        ],
        correctIndex: 1,
        clueText: 'ทักษะ Mediation คือการอธิบายความหมายลึกซึ้งของวัฒนธรรมให้คนต่างชาติเข้าใจได้จริง ไม่แปลตรงตัวทื่อๆ',
        howToApproach: [
          'ตัด A และ C เพราะแปลคำว่า น้ำ + ใจ ตรงตัวจนผิดความหมาย',
          'ตัด D เพราะไม่ได้สื่อสารความหมายใดๆ ให้ผู้ฟังเข้าใจ',
        ],
        mustKnowRule: 'Mediation: อธิบายแก่นความหมายและคุณค่าด้วยคำอังกฤษที่เป็นธรรมชาติ แทนการแปลทีละพยางค์',
        essentialVocab: [
          { term: 'spontaneous generosity', partOfSpeech: 'กลุ่มคำนาม', meaning: 'ความเอื้อเฟื้อที่ออกมาจากใจเองโดยไม่ต้องร้องขอ', usageNote: 'อธิบายความหมายของคำว่า "น้ำใจ" ได้อย่างงดงาม' },
        ],
        explanation: 'ตอบ B เพราะถ่ายทอดแก่นแท้ของคำว่า "น้ำใจ" ด้วยภาษาอังกฤษที่ชัดเจน สละสลวย และทำให้ชาวต่างชาติเข้าใจคุณค่าทางวัฒนธรรมไทยได้ทันที',
        choiceBreakdowns: [
          'ผิด เพราะแปลตรงตัวทีละคำ (water heart) ชาวต่างชาติไม่เข้าใจความหมายจริง',
          'ถูกต้อง! อธิบายครบทั้งความเอื้อเฟื้อ ความจริงใจ และการไม่หวังผลตอบแทน',
          'ผิด เพราะตีความตามตัวอักษรผิดบริบท',
          'ผิด เพราะปิดกั้นการสื่อสารข้ามวัฒนธรรม',
        ],
      }),
    ],
    dualModePlan: makeSingleTopicPlan({
      unitNumber: 403,
      cheatSheetId: 'c1-pragmatics-collocations-mediation',
      hookPrompt: 'ถามนักเรียนว่าทำไมฝรั่งถึงขำเบาๆ เวลาคนไทยพูดว่า "Yesterday had big rain so I opened the TV and ate medicine" แล้วเฉลยคู่คำธรรมชาติที่ถูกต้อง',
      quickCheckQuestions: [
        'คำว่า "ฝนตกหนัก / รถติดหนัก" ใช้คำขยายตัวไหนแทนคำว่า big?',
        'ถ้าจะแย้งไอเดียเพื่อนในห้องประชุมอย่างสุภาพ ควรขึ้นต้นประโยคว่าอะไร?',
      ],
      focusSlideHint: 'เน้น 3 เสาหลักของระดับเชี่ยวชาญ: คู่คำธรรมชาติ (Collocations), ภาษาถนอมน้ำใจ (Diplomacy), และการถ่ายทอดวัฒนธรรม (Mediation)',
      notebookSummaryTarget: 'จดคู่คำธรรมชาติที่เจอบ่อย 10 คู่ และประโยคแสดงความเห็นต่างแบบสุภาพ 3 ประโยคลงสมุด',
      productionGoal: 'จับคู่ฝึกอธิบายวัฒนธรรมไทยที่ชอบ 1 เรื่อง (เช่น สงกรานต์, น้ำใจ, เกรงใจ, ข้าวเหนียวมะม่วง) เป็นภาษาอังกฤษ 3–4 ประโยคให้เพื่อนต่างชาติเข้าใจโดยใช้คำคู่ธรรมชาติอย่างน้อย 2 คู่',
      peerCheckPrompt: 'เช็กว่าไม่มีการแปลคำคู่ตรงตัวจากไทย และใช้น้ำเสียงที่เป็นธรรมชาติ น่าฟัง',
      exitTicketPrompt: 'ปรับประโยค "You are wrong about this rule." ให้เป็นภาษาสุภาพเชิงการทูต 1 ประโยค',
      summaryTakeaway: 'ระดับ C1 คือการใช้คำคู่ธรรมชาติที่ถูกต้อง คุมน้ำเสียงสุภาพได้ตามกาลเทศะ และถ่ายทอดความคิดข้ามวัฒนธรรมได้อย่างลุ่มลึก',
    }),
  },
];
