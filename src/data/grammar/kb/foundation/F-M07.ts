import { createFullLesson } from '../lessonFactory.ts';
import type { GrammarLesson } from '../../../../lib/grammar/types.ts';

export const F_M07_LESSONS: GrammarLesson[] = [
  // =========================================================================
  // F-M07-L01: Time vs Tense vs Aspect
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L01',
    titleEn: 'Time, Tense, and Aspect',
    titleTh: 'เวลา (Time) รูปกริยาบอกกาล (Tense) และการณ์ลักษณะ (Aspect)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M02-L01'],
    objectives: [
      {
        th: 'แยกความแตกต่างระหว่าง Time (เวลาจริง), Tense (รูปกริยาบอกกาล) และ Aspect (ลักษณะการดำเนินของเหตุการณ์) ได้',
        en: 'Distinguish between real-world time, grammatical tense, and grammatical aspect.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจว่าภาษาอังกฤษมีรูปผันกริยาบอกกาล (Morphological Tense) เพียง 2 รูปหลักคือ Present และ Past ส่วนอนาคตใช้โครงสร้างประกอบอื่น',
        en: 'Understand that English has two morphological tenses (present and past) and expresses future time through modals and other constructions.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ตาราง 12 รูปแบบ (Tense-Aspect Combinations) เป็นเครื่องมือช่วยเรียนรู้และระบุโครงสร้างกริยาในประโยคได้',
        en: 'Use the 12-form tense-aspect chart as a pedagogical tool to identify verb structures in sentences.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Time คือเวลาในโลกจริง (อดีต ปัจจุบัน อนาคต) ส่วน Tense คือการผันรูปกริยาตามไวยากรณ์ ซึ่งภาษาอังกฤษมีรูปผันหลักเพียง 2 รูป (Present และ Past) ขณะที่ Aspect คือการบอกลักษณะของเหตุการณ์ (เช่น กำลังดำเนินอยู่หรือเสร็จสมบูรณ์แล้ว) เมื่อนำ Time และ Aspect มาประกอบกันจะได้ตาราง 12 รูปแบบที่ใช้เป็นเครื่องมือช่วยสอน',
      en: 'Time refers to real-world chronology (past, present, future), tense refers to grammatical verb inflection (present and past in English), and aspect (simple, progressive/continuous, perfect, perfect progressive) shows how an event unfolds over time.',
      altNoteTh: 'ตาราง "12 Tense" เป็นเครื่องมือช่วยจำแบบดั้งเดิม ไม่ได้หมายความว่าภาษาอังกฤษมี Morphological Tense ถึง 12 รูป',
    },
    concepts: [
      {
        headingTh: '1. Time ไม่เท่ากับ Tense เสมอไป',
        explanationTh: 'รูปกริยา Present Tense ไม่ได้แปลว่าต้องเกิดในปัจจุบันเสมอ เช่น "The train leaves at 8 a.m. tomorrow." ใช้กริยารูป Present Simple (leaves) แต่หมายถึงเวลาในอนาคต (Future Time) ในทางกลับกัน ภาษาอังกฤษไม่มีรูปผันกริยาเฉพาะสำหรับอนาคต (Future Tense เชิงสัณฐานวิทยา) แต่ใช้ modal verb (will) หรือโครงสร้าง be going to แทน',
        whyItMattersTh: 'ช่วยป้องกันความสับสนเมื่อเจอ Present Simple หรือ Present Continuous ที่พูดถึงอนาคต หรือเจอ Past Simple ในประโยคเงื่อนไข/สุภาพ',
      },
      {
        headingTh: '2. Tense จับคู่กับ Aspect ได้เป็น 12 รูปแบบการสอน',
        explanationTh: 'Aspect ในภาษาอังกฤษมี 4 ลักษณะหลัก ได้แก่ Simple (ทั่วไป/จุดเวลา), Continuous/Progressive (กำลังดำเนินอยู่: be + V-ing), Perfect (เชื่อมโยงก่อนหน้า: have + V3) และ Perfect Continuous (ต่อเนื่องมาถึงจุดอ้างอิง: have been + V-ing) เมื่อจับคู่กับกรอบเวลา Present, Past, Future จึงเกิดเป็น 12 รูปแบบที่ใช้เป็นแผนผังช่วยเรียน',
        whyItMattersTh: 'เมื่อเข้าใจหลักการประกอบกริยาช่วย (be / have / will) กับรูปกริยาหลัก ผู้เรียนจะสร้างและถอดความหมายได้ทั้ง 12 รูปแบบโดยไม่ต้องท่องจำแบบแยกส่วน',
      },
    ],
    rules: [
      {
        ruleTh: 'ภาษาอังกฤษมีรูปผันกริยาบอกกาล (Morphological Tense) 2 รูปคือ Present (เช่น study/studies) และ Past (เช่น studied) ส่วนการบอกอนาคตใช้กริยาช่วย will หรือโครงสร้างอื่น',
        scopeTh: 'หลักพื้นฐานของระบบกริยาภาษาอังกฤษ',
      },
      {
        ruleTh: 'Continuous Aspect ใช้โครงสร้าง be + V-ing เสมอ และ Perfect Aspect ใช้โครงสร้าง have + V3 (Past Participle) เสมอ',
        scopeTh: 'ใช้ร่วมกันได้ทุกกรอบเวลา (Present, Past, Future)',
      },
      {
        ruleTh: 'ในระดับ Foundation ให้เน้นความเชี่ยวชาญกลุ่ม Simple, Continuous และ Present Perfect เป็นหลัก ส่วนรูปซับซ้อนอย่าง Future Perfect Continuous เป็นความรู้เสริม (Enrichment)',
        scopeTh: 'แนวทางการจัดลำดับความสำคัญในการเรียนรู้',
      },
    ],
    patterns: [
      {
        formula: '(Modal / will) + (have + V3) + (be + V-ing) / V',
        symbols: [
          { symbol: 'will', meaningTh: 'กริยาช่วยแสดงอนาคต (Modal)' },
          { symbol: 'have + V3', meaningTh: 'Perfect Aspect (แสดงความเชื่อมโยงก่อนจุดเวลา)' },
          { symbol: 'be + V-ing', meaningTh: 'Continuous Aspect (แสดงความกำลังดำเนินอยู่)' },
        ],
        usageNoteTh: 'ลำดับกริยาช่วยในภาษาอังกฤษเรียงคงที่เสมอ: Modal → Perfect (have) → Progressive (be) → Main Verb',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Maya studies English daily.',
        translationTh: 'มายาเรียนภาษาอังกฤษทุกวัน',
        analysisTh: 'Present Simple: กริยาผันรูป Present (studies) แสดงกิจวัตรประจำวัน (Simple Aspect)',
        tokens: [
          { text: 'Maya', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Proper Noun ประธานเอกพจน์' },
          { text: 'studies', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป Present เติม -es' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของกริยา' },
          { text: 'daily', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์บอกความถี่' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Maya is studying now.',
        translationTh: 'มายากำลังเรียนอยู่ในตอนนี้',
        analysisTh: 'Present Continuous: กริยาช่วย is (Present) + studying (V-ing) แสดงเหตุการณ์กำลังดำเนินอยู่',
        tokens: [
          { text: 'Maya', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยบอก Present + Continuous' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'now', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกเวลาปัจจุบัน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The train leaves tomorrow.',
        translationTh: 'รถไฟออกเดินทางพรุ่งนี้',
        analysisTh: 'รูปกริยาเป็น Present Tense (leaves) แต่สื่อถึงเวลาในอนาคต (tomorrow) ตามตารางเวลา',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'train', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'leaves', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'รูป Present แต่สื่อถึงอนาคต' },
          { text: 'tomorrow', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกเวลาอนาคต' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We have finished our homework.',
        translationTh: 'พวกเราทำการบ้านเสร็จแล้ว',
        analysisTh: 'Present Perfect: กริยาช่วย have (Present) + finished (V3) แสดงผลที่เชื่อมโยงถึงปัจจุบัน',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'finished', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 3 (Past Participle)' },
          { text: 'our', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'homework', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'They will have arrived soon.',
        translationTh: 'พวกเขาคงจะมาถึงในไม่ช้า',
        analysisTh: 'Future Perfect: modal will (อนาคต) + have arrived (Perfect Aspect) แสดงความสมบูรณ์ก่อนจุดเวลาข้างหน้า',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยแสดงอนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป V3' },
          { text: 'soon', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์บอกเวลา' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างกริยาวลีที่มีกริยาช่วยบอก Aspect',
      sentence: 'We have finished our homework.',
      translationTh: 'พวกเราทำการบ้านเสร็จแล้ว',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron We]] [VP [Aux have] [V finished] [NP [Det our] [N homework]]]]',
    },
    comparisons: [
      {
        structureA: 'Tense (กาลทางไวยากรณ์)',
        structureB: 'Aspect (การณ์ลักษณะ)',
        differenceTh: 'Tense ชี้ตำแหน่งเวลา (Present vs Past) ผ่านการผันรูปกริยาตัวแรก ส่วน Aspect บอกมุมมองต่อเหตุการณ์ว่าจบสิ้น กำลังดำเนิน หรือเชื่อมโยงต่อเนื่อง',
        exampleA: 'She walks. (Present) vs She walked. (Past)',
        exampleB: 'She is walking. (Continuous) vs She has walked. (Perfect)',
      },
      {
        structureA: 'Time (เวลาในโลกจริง)',
        structureB: 'Tense (รูปกริยา)',
        differenceTh: 'Time คืออดีต ปัจจุบัน อนาคต ส่วน Tense คือรูปไวยากรณ์ ซึ่งบางครั้งใช้ Present Tense เพื่อสื่อถึง Future Time ได้',
        exampleA: 'Future time: Tomorrow is Friday.',
        exampleB: 'Present tense form: is (สื่อถึงวันพรุ่งนี้)',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ Past Simple แต่ไม่ได้หมายถึงอดีตจริง',
        detailTh: 'ในประโยคขอร้องสุภาพหรือประโยคสมมติ (เช่น I wondered if you could help me. หรือ If I knew...) กริยารูป Past Tense ถูกใช้เพื่อแสดงความสุภาพหรือความไม่เป็นจริง ไม่ใช่เวลาอดีต',
        registerNoteTh: 'พบบ่อยในการสื่อสารสุภาพและ Conditional Sentences',
        example: 'I wanted to ask you a quick question.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'English has 12 different verb tenses by inflection.',
        corrected: 'English has 2 morphological tenses (present and past) combined with aspects to form 12 teaching patterns.',
        whyTh: 'ตามหลักภาษาศาสตร์ ภาษาอังกฤษผันรูปกริยาบอกกาลเพียง 2 รูป (Present/Past) ตาราง 12 ช่องเป็นการผสม Time กับ Aspect เพื่อการสอน',
      },
      {
        incorrect: 'She is study English right now.',
        corrected: 'She is studying English right now.',
        whyTh: 'Continuous Aspect ต้องใช้กริยาช่วย be คู่กับกริยาหลักรูป V-ing เสมอ',
      },
      {
        incorrect: 'He has finish his project.',
        corrected: 'He has finished his project.',
        whyTh: 'Perfect Aspect ต้องใช้กริยาช่วย have คู่กับกริยาช่อง 3 (V3) เสมอ',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ข้อใดอธิบายความหมายของ Aspect (การณ์ลักษณะ) ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'การบอกเวลาในโลกจริงว่าเกิดเมื่อวานหรือพรุ่งนี้' },
          { id: 'B', text: 'การแสดงลักษณะการดำเนินของเหตุการณ์ เช่น กำลังทำอยู่หรือเสร็จสมบูรณ์แล้ว' },
          { id: 'C', text: 'การเปลี่ยนคำนามเอกพจน์เป็นพหูพจน์' },
          { id: 'D', text: 'การเติม -ed เพื่อเปลี่ยนคำกริยาเป็นคำคุณศัพท์' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Aspect บอกมุมมองต่อเหตุการณ์ เช่น Simple, Continuous (กำลังดำเนิน) และ Perfect (เสร็จ/เชื่อมโยง)',
        hints: ['นึกถึงความแตกต่างระหว่าง I study, I am studying และ I have studied'],
      },
      {
        promptTh: 'ในประโยค "The bus leaves at 7 a.m. tomorrow." รูปกริยา (Tense form) และเวลาจริง (Time) คือข้อใด?',
        options: [
          { id: 'A', text: 'รูป Past / เวลาอดีต' },
          { id: 'B', text: 'รูป Future / เวลาปัจจุบัน' },
          { id: 'C', text: 'รูป Present / เวลาอนาคต' },
          { id: 'D', text: 'รูป Continuous / เวลาอดีต' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'กริยา leaves เป็นรูป Present Tense แต่คำว่า tomorrow ชี้ชัดว่าเหตุการณ์เกิดในอนาคต',
        hints: ['ดูที่การผันรูปคำว่า leaves และคำบอกเวลา tomorrow'],
      },
      {
        promptTh: 'กริยาช่วยใดใช้สร้าง Continuous Aspect เสมอ (ร่วมกับ V-ing)?',
        acceptedAnswers: ['be', 'is', 'am', 'are', 'was', 'were'],
        explanationTh: 'Continuous Aspect ใช้โครงสร้าง be + V-ing เสมอ',
        hints: ['ตัวอย่างเช่น I am studying หรือ She was reading'],
      },
      {
        promptTh: 'กริยาช่วยใดใช้สร้าง Perfect Aspect เสมอ (ร่วมกับ V3)?',
        acceptedAnswers: ['have', 'has', 'had'],
        explanationTh: 'Perfect Aspect ใช้โครงสร้าง have + V3 เสมอ',
        hints: ['ตัวอย่างเช่น I have finished หรือ They had left'],
      },
      {
        promptTh: 'ประโยค "She was reading a book." ผสม Tense และ Aspect ใดเข้าด้วยกัน?',
        options: [
          { id: 'A', text: 'Present + Simple' },
          { id: 'B', text: 'Past + Continuous' },
          { id: 'C', text: 'Past + Perfect' },
          { id: 'D', text: 'Future + Continuous' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'was เป็นรูป Past ของ be และ reading เป็น V-ing ของ Continuous Aspect จึงเป็น Past Continuous',
        hints: ['สังเกตคำว่า was (อดีต) และ reading (-ing)'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดกล่าวถูกต้องเกี่ยวกับระบบ Tense ของภาษาอังกฤษตามหลักภาษาศาสตร์?',
        options: [
          { id: 'A', text: 'ภาษาอังกฤษมีรูปผันกริยาบอกกาล (Morphological Tense) 12 รูป' },
          { id: 'B', text: 'ภาษาอังกฤษมีรูปผันกริยาบอกกาล 2 รูป (Present และ Past) และใช้กริยาช่วยบอกอนาคต' },
          { id: 'C', text: 'คำกริยาภาษาอังกฤษผันรูปเพื่อบอกอนาคตด้วยการเติม -w' },
          { id: 'D', text: 'Time กับ Tense มีความหมายเหมือนกันทุกกรณี' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ภาษาอังกฤษมีรูปผันกาลเพียง Present และ Past ส่วนอนาคตใช้ modal will หรือโครงสร้างอื่น',
      },
      {
        promptTh: 'ประโยคใดต่อไปนี้ใช้กริยาในกลุ่ม Perfect Aspect?',
        options: [
          { id: 'A', text: 'They play football every Sunday.' },
          { id: 'B', text: 'They are playing football now.' },
          { id: 'C', text: 'They have played football for two hours.' },
          { id: 'D', text: 'They will play football tomorrow.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'have played ใช้โครงสร้าง have + V3 ซึ่งเป็นเครื่องหมายของ Perfect Aspect',
      },
      {
        promptTh: 'คำกริยาชุด "will be waiting" ประกอบด้วยส่วนประกอบใดบ้าง?',
        options: [
          { id: 'A', text: 'Modal (will) + Continuous (be + V-ing)' },
          { id: 'B', text: 'Modal (will) + Perfect (have + V3)' },
          { id: 'C', text: 'Past Tense + Simple Aspect' },
          { id: 'D', text: 'Present Tense + Perfect Aspect' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'will บอกอนาคต (Modal) และ be waiting เป็น Continuous Aspect',
      },
      {
        promptTh: 'เติมคำกริยาให้ถูกต้องตามโครงสร้าง Perfect Aspect: "He has ____ (write) three emails."',
        acceptedAnswers: ['written'],
        explanationTh: 'หลัง has ต้องใช้กริยาช่อง 3 (V3) ของ write คือ written',
      },
      {
        promptTh: 'ประโยคใดใช้รูป Present Tense แต่พูดถึงเวลาในอนาคต?',
        options: [
          { id: 'A', text: 'Water boils at 100 degrees Celsius.' },
          { id: 'B', text: 'Our flight departs next Monday.' },
          { id: 'C', text: 'I walked to school yesterday.' },
          { id: 'D', text: 'She was sleeping at 9 p.m.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'departs เป็นรูป Present Simple แต่ next Monday ชี้ว่าเป็นเวลาในอนาคต',
      },
      {
        promptTh: 'หากต้องการสร้างโครงสร้าง Past Perfect Continuous ต้องเรียงกริยาช่วยอย่างไร?',
        options: [
          { id: 'A', text: 'had + been + V-ing' },
          { id: 'B', text: 'was + have + V-ing' },
          { id: 'C', text: 'had + being + V3' },
          { id: 'D', text: 'has + been + V3' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Past Perfect ใช้ had + V3 (been) และ Continuous ใช้ be + V-ing รวมเป็น had been V-ing',
      },
    ],
    assessment: [
      {
        promptTh: 'เหตุใดครูและตำราไวยากรณ์จึงมักสอน "12 Tenses" ทั้งที่ภาษาอังกฤษมี Morphological Tense เพียง 2 รูป?',
        options: [
          { id: 'A', text: 'เพราะเป็นตารางเครื่องมือช่วยสอนที่รวม Time (3) และ Aspect (4) เข้าด้วยกัน' },
          { id: 'B', text: 'เพราะภาษาอังกฤษมีการผันท้ายคำกริยาถึง 12 แบบจริง ๆ' },
          { id: 'C', text: 'เพราะคำนามแต่ละตัวบังคับใช้รูปกริยา 12 แบบ' },
          { id: 'D', text: 'เพราะภาษาอังกฤษยืมระบบ 12 กาลมาจากภาษาไทย' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ตาราง 12 รูปแบบเป็นกรอบช่วยสอน (3 กรอบเวลา × 4 Aspect) เพื่อให้ผู้เรียนเห็นภาพรวมได้ง่าย',
        distractorExplanations: {
          B: 'ไม่จริง ภาษาอังกฤษมีรูปผันบอกกาลเพียง Present และ Past',
          C: 'คำนามไม่ได้กำหนดจำนวนรูปกริยา 12 แบบ',
          D: 'ภาษาไทยไม่มีการผันรูปกริยาตาม Tense',
        },
      },
      {
        promptTh: 'ข้อใดจับคู่ประโยคกับ Aspect ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She cooked dinner. → Continuous Aspect' },
          { id: 'B', text: 'She is cooking dinner. → Perfect Aspect' },
          { id: 'C', text: 'She has cooked dinner. → Perfect Aspect' },
          { id: 'D', text: 'She cooks dinner. → Perfect Continuous Aspect' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'has cooked ใช้โครงสร้าง have + V3 จึงเป็น Perfect Aspect',
        distractorExplanations: {
          A: 'cooked เป็น Simple Aspect (ไม่มี be + V-ing)',
          B: 'is cooking เป็น Continuous Aspect ไม่ใช่ Perfect',
          D: 'cooks เป็น Simple Aspect',
        },
      },
      {
        promptTh: 'ในประโยค "I will have been working here for five years." กริยาตัวใดทำหน้าที่แสดง Future Time?',
        options: [
          { id: 'A', text: 'will' },
          { id: 'B', text: 'have' },
          { id: 'C', text: 'been' },
          { id: 'D', text: 'working' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'will เป็น Modal Auxiliary ที่ทำหน้าที่ระบุเวลาอนาคต',
        distractorExplanations: {
          B: 'have แสดง Perfect Aspect',
          C: 'been เป็น V3 ของ be ที่เชื่อม Perfect กับ Continuous',
          D: 'working เป็นกริยาหลักรูป -ing',
        },
      },
      {
        promptTh: 'ข้อใดแสดงความแตกต่างระหว่าง Time กับ Tense ได้ชัดเจนที่สุด?',
        options: [
          { id: 'A', text: 'I eat lunch at noon every day.' },
          { id: 'B', text: 'If I had a million baht, I would travel.' },
          { id: 'C', text: 'Yesterday I bought a new notebook.' },
          { id: 'D', text: 'She is writing a letter right now.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'had เป็นรูป Past Tense แต่ในประโยคสมมตินี้ไม่ได้หมายถึงอดีต แต่หมายถึงสิ่งที่ไม่เป็นจริงในปัจจุบัน',
        distractorExplanations: {
          A: 'รูป Present และเวลาก็เป็นกิจวัตรปัจจุบัน',
          C: 'รูป Past และเวลาก็เป็นอดีตจริง (yesterday)',
          D: 'รูป Present Continuous และเวลาก็เป็นปัจจุบัน (right now)',
        },
      },
      {
        promptTh: 'ประโยคใดผิดโครงสร้างการประกอบ Aspect ของภาษาอังกฤษ?',
        options: [
          { id: 'A', text: 'They are watching a movie.' },
          { id: 'B', text: 'She has been waiting for you.' },
          { id: 'C', text: 'He is have finished the work.' },
          { id: 'D', text: 'We will visit Chiang Mai next month.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'is (Continuous) ไม่สามารถวางหน้า have finished (Perfect) ได้ ลำดับที่ถูกต้องคือ Perfect มาก่อน Continuous',
        distractorExplanations: {
          A: 'ถูกต้องตามโครงสร้าง Present Continuous',
          B: 'ถูกต้องตามโครงสร้าง Present Perfect Continuous',
          D: 'ถูกต้องตามโครงสร้าง Future Simple ด้วย will + V1',
        },
      },
      {
        promptTh: 'ในระดับ Foundation รูปกริยากลุ่มใดที่ต้องให้ความสำคัญเป็นอันดับแรกในการสื่อสารพื้นฐาน?',
        options: [
          { id: 'A', text: 'Future Perfect Continuous และ Past Perfect Continuous' },
          { id: 'B', text: 'Simple, Continuous และ Present Perfect' },
          { id: 'C', text: 'Passive Future Perfect เท่านั้น' },
          { id: 'D', text: 'Subjunctive และ Inversion เท่านั้น' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'กลุ่ม Simple, Continuous และ Present Perfect เป็นโครงสร้างแกนหลักที่ใช้บ่อยที่สุดในชีวิตประจำวัน',
        distractorExplanations: {
          A: 'สองรูปนี้เป็นส่วนเสริม (enrichment) ที่ใช้น้อยกว่ามาก',
          C: 'เป็นโครงสร้างระดับสูง ไม่ใช่พื้นฐานแรกสุด',
          D: 'เป็นหัวข้อระดับสูงในหมวด Clause/Style',
        },
      },
    ],
    summary: [
      'Time (เวลาจริง) กับ Tense (รูปผันกริยา) ไม่ใช่สิ่งเดียวกันเสมอไป เช่น รูป Present สามารถใช้บอกอนาคตตามตารางเวลาได้',
      'ภาษาอังกฤษมีรูปผันกริยาบอกกาลเพียง 2 รูปคือ Present และ Past ส่วนตาราง 12 รูปแบบเป็นเครื่องมือสอนที่ผสาน Time กับ Aspect',
      'Aspect แสดงมุมมองต่อเหตุการณ์: Simple (ทั่วไป), Continuous (be + V-ing), Perfect (have + V3) และ Perfect Continuous (have been + V-ing)',
    ],
    summaryEn: 'English has two morphological tenses (present and past) that combine with aspects (simple, continuous, perfect) to form the 12 pedagogical verb patterns.',
    relatedLessons: ['F-M02-L01', 'F-M07-L02', 'F-M07-L14'],
    nextLessonId: 'F-M07-L02',
  }),

  // =========================================================================
  // F-M07-L02: Present Simple
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L02',
    titleEn: 'Present Simple',
    titleTh: 'รูปปัจจุบันกาลแบบธรรมดา (Present Simple)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L01'],
    objectives: [
      {
        th: 'ระบุหน้าที่หลักของ Present Simple (นิสัย กิจวัตร ความจริงทั่วไป ตารางเวลา) ได้',
        en: 'Identify the core uses of Present Simple for habits, general truths, and schedules.',
        bloom: 'recognition',
      },
      {
        th: 'ผันกริยาช่อง 1 เติม -s/-es ให้สอดคล้องกับประธานเอกพจน์บุรุษที่ 3 และใช้ do/does ในรูปปฏิเสธและคำถามได้',
        en: 'Conjugate third-person singular verbs with -s/-es and form negatives/questions with do/does.',
        bloom: 'understanding',
      },
      {
        th: 'แต่งประโยค Present Simple พร้อมคำบอกความถี่ (Adverbs of Frequency) ได้ถูกต้อง',
        en: 'Construct accurate Present Simple sentences with adverbs of frequency.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Present Simple คือรูปกริยาปัจจุบันแบบธรรมดา ใช้กริยาช่อง 1 (V1) เพื่อกล่าวถึงกิจวัตรประจำวัน นิสัย ความจริงทางวิทยาศาสตร์ สภาวะถาวร และตารางเวลาที่กำหนดไว้แน่นอน',
      en: 'The Present Simple uses the base verb (with -s/-es for third-person singular subjects) to express habits, routines, general facts, permanent states, and fixed schedules.',
      altNoteTh: 'เมื่อมี does หรือ doesn’t ในประโยคคำถามและปฏิเสธ กริยาหลักต้องกลับเป็นรูปฐาน (base form) ไม่เติม -s ซ้ำ',
    },
    concepts: [
      {
        headingTh: '1. การเติม -s / -es กับประธานเอกพจน์บุรุษที่ 3 (He, She, It)',
        explanationTh: 'เมื่อประธานเป็น I, You, We, They หรือนามพหูพจน์ ใช้กริยารูปฐาน (I study) แต่เมื่อประธานเป็น He, She, It หรือนามเอกพจน์ ต้องเติม -s (works), เติม -es หลัง -s/-sh/-ch/-x/-o (watches, goes) หรือเปลี่ยน y หลังพยัญชนะเป็น -ies (study → studies)',
        whyItMattersTh: 'การลืมเติม -s ที่กริยาของประธานเอกพจน์เป็นข้อผิดพลาดที่พบบ่อยที่สุดในการเขียนภาษาอังกฤษระดับพื้นฐาน',
      },
      {
        headingTh: '2. การใช้ Adverb of Frequency และตารางเวลา',
        explanationTh: 'คำบอกความถี่ เช่น always, usually, often, sometimes, rarely, never มักวางหน้ากริยาหลัก (She always studies.) แต่วางหลัง verb to be (He is always late.) นอกจากนี้ Present Simple ยังใช้กับตารางเวลาสาธารณะ เช่น ตารางรถไฟหรือเวลาเรียน',
        whyItMattersTh: 'ช่วยให้วางตำแหน่งคำขยายความถี่ได้ถูกต้องตามธรรมชาติของภาษาอังกฤษ',
      },
    ],
    rules: [
      {
        ruleTh: 'ประธานเอกพจน์บุรุษที่ 3 (He, She, It, นามเอกพจน์) ในประโยคบอกเล่า Present Simple ต้องเติม -s/-es/-ies ที่กริยาหลัก',
        scopeTh: 'ใช้เฉพาะประโยคบอกเล่า (Affirmative)',
      },
      {
        ruleTh: 'ประโยคปฏิเสธและคำถามใช้ do/does (หรือ don’t/doesn’t) ตามด้วยกริยารูปฐาน (V1 ไม่เติม -s)',
        scopeTh: 'ใช้กับกริยาหลักทั่วไป (ยกเว้น verb to be และ modal verbs)',
      },
      {
        ruleTh: 'คำกริยา be ใน Present Simple ผันเป็น am (I), is (He/She/It), are (You/We/They) และไม่ใช้ do/does ช่วยในคำถามหรือปฏิเสธ',
        scopeTh: 'ใช้กับกริยา be ในทุกโครงสร้าง',
      },
    ],
    patterns: [
      {
        formula: 'S + V1 (-s/-es) + (O/A)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน (I/You/We/They ใช้ V1; He/She/It ใช้ V1+s/es)' },
          { symbol: 'V1', meaningTh: 'กริยารูปปัจจุบัน' },
        ],
        usageNoteTh: 'ในรูปปฏิเสธใช้ S + do/does + not + V1(base) และคำถามใช้ Do/Does + S + V1(base)?',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I study English every morning.',
        translationTh: 'ฉันเรียนภาษาอังกฤษทุกเช้า',
        analysisTh: 'ประธาน I ใช้กริยารูปฐาน study แสดงกิจวัตรประจำวัน',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามบุรุษที่ 1' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'every', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner บอกความถี่' },
          { text: 'morning', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'นามวลีบอกเวลา' },
        ],
      },
      {
        level: 'easy',
        sentence: 'The sun rises in the east.',
        translationTh: 'ดวงอาทิตย์ขึ้นทางทิศตะวันออก',
        analysisTh: 'แสดงความจริงทางธรรมชาติ ประธานเอกพจน์ The sun จึงใช้ rises',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'sun', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'rises', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเติม -s' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกทิศทาง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'east', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She usually watches science videos.',
        translationTh: 'เธอมักจะดูวิดีโอวิทยาศาสตร์เป็นประจำ',
        analysisTh: 'usually วางหน้ากริยาหลัก watches (คำลงท้าย -ch เติม -es)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์บุรุษที่ 3' },
          { text: 'usually', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb of frequency' },
          { text: 'watches', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'watch + -es' },
          { text: 'science', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำนามขยายนาม' },
          { text: 'videos', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมพหูพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He does not drink coffee.',
        translationTh: 'เขาไม่ดื่มกาแฟ',
        analysisTh: 'รูปปฏิเสธใช้ does not + กริยารูปฐาน drink (ไม่เติม -s)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'does', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยปฏิเสธ' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำปฏิเสธ' },
          { text: 'drink', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'coffee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับไม่ได้' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The library opens at nine.',
        translationTh: 'ห้องสมุดเปิดเวลาเก้าโมง',
        analysisTh: 'Present Simple ใช้บอกตารางเวลาเปิด-ปิดที่กำหนดไว้แน่นอน',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'library', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'opens', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเติม -s' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเวลา' },
          { text: 'nine', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'เวลา (9 o’clock)' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Present Simple กับ Adverb of Frequency',
      sentence: 'She usually watches science videos.',
      translationTh: 'เธอมักจะดูวิดีโอวิทยาศาสตร์เป็นประจำ',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [AdvP [Adv usually]] [V watches] [NP [N science] [N videos]]]]',
    },
    comparisons: [
      {
        structureA: 'กริยาหลักทั่วไป (studies / does not study)',
        structureB: 'กริยา Verb to be (is / is not)',
        differenceTh: 'กริยาหลักทั่วไปต้องใช้ do/does ช่วยสร้างประโยคปฏิเสธและคำถาม ส่วน verb to be ผันตรงตัวและสลับตำแหน่งเองได้เลย',
        exampleA: 'Does she study here? / She does not study here.',
        exampleB: 'Is she a student? / She is not a student.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา have กับประธานเอกพจน์',
        detailTh: 'have ไม่ได้เติม -s เป็น haves แต่เปลี่ยนรูปเป็น has เมื่อใช้กับ He/She/It ในประโยคบอกเล่า ส่วนปฏิเสธใช้ does not have',
        example: 'She has a bike. / She does not have a bike.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'My brother play football on Sundays.',
        corrected: 'My brother plays football on Sundays.',
        whyTh: 'My brother เป็นประธานเอกพจน์บุรุษที่ 3 กริยาต้องเติม -s เป็น plays',
      },
      {
        incorrect: 'She does not likes spicy food.',
        corrected: 'She does not like spicy food.',
        whyTh: 'เมื่อใช้ does แล้ว กริยาหลักต้องกลับเป็นรูปฐาน like ห้ามเติม -s ซ้ำ',
      },
      {
        incorrect: 'He always is on time.',
        corrected: 'He is always on time.',
        whyTh: 'Adverb of Frequency (always) ต้องวางหลัง verb to be (is) ไม่ใช่วางหน้า',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: "Water ____ at 100 degrees Celsius."',
        options: [
          { id: 'A', text: 'boil' },
          { id: 'B', text: 'boils' },
          { id: 'C', text: 'boiling' },
          { id: 'D', text: 'boiles' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Water เป็นคำนามนับไม่ได้เอกพจน์ และเป็นความจริงทางวิทยาศาสตร์ จึงใช้ boils',
        hints: ['คำนามนับไม่ได้ใช้กริยาเอกพจน์เหมือน it'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "Nida ____ (study) French twice a week."',
        acceptedAnswers: ['studies'],
        explanationTh: 'study ลงท้ายด้วยพยัญชนะ + y เมื่อใช้กับ Nida (เอกพจน์) จึงเปลี่ยน y เป็น i แล้วเติม -es',
        hints: ['คำที่ลงท้ายด้วยพยัญชนะ + y ให้เปลี่ยน y เป็น ies'],
      },
      {
        promptTh: 'ข้อใดเป็นรูปปฏิเสธที่ถูกต้องของ "Tom likes tea."?',
        options: [
          { id: 'A', text: 'Tom does not likes tea.' },
          { id: 'B', text: 'Tom do not like tea.' },
          { id: 'C', text: 'Tom does not like tea.' },
          { id: 'D', text: 'Tom is not like tea.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ใช้ does not กับประธานเอกพจน์ Tom และกริยาหลักกลับเป็นรูปฐาน like',
        hints: ['มี does แล้ว กริยาหลักไม่ต้องเติม s'],
      },
      {
        promptTh: 'วางตำแหน่งคำว่า "always" ให้ถูกต้อง: "They ____ happy on Fridays."',
        options: [
          { id: 'A', text: 'always are' },
          { id: 'B', text: 'are always' },
          { id: 'C', text: 'do always' },
          { id: 'D', text: 'is always' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Adverb of frequency วางหลัง verb to be (are)',
        hints: ['They ใช้กับ are และ always วางหลัง verb to be'],
      },
      {
        promptTh: 'เติมกริยาช่วยในคำถาม: "____ your parents live in Chiang Mai?"',
        acceptedAnswers: ['Do', 'do'],
        explanationTh: 'your parents เป็นพหูพจน์ จึงใช้กริยาช่วย Do',
        hints: ['parents มี -s แสดงว่าเป็นพหูพจน์'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่สะกดและผันกริยา Present Simple ได้ถูกต้อง',
        options: [
          { id: 'A', text: 'He wash his car every weekend.' },
          { id: 'B', text: 'He washs his car every weekend.' },
          { id: 'C', text: 'He washes his car every weekend.' },
          { id: 'D', text: 'He washing his car every weekend.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'คำกริยาลงท้ายด้วย -sh ให้เติม -es เป็น washes',
      },
      {
        promptTh: 'ประโยคใดใช้ Present Simple เพื่อบอกตารางเวลา (Schedule)?',
        options: [
          { id: 'A', text: 'The museum closes at 5 p.m. today.' },
          { id: 'B', text: 'I am closing the window now.' },
          { id: 'C', text: 'She closed the door yesterday.' },
          { id: 'D', text: 'We will close early someday.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'closes เป็น Present Simple ที่ระบุเวลาปิดตามตารางของพิพิธภัณฑ์',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "My sister ____ (not / have) a bicycle."',
        acceptedAnswers: ["does not have", "doesn't have"],
        explanationTh: 'My sister เป็นเอกพจน์ ใช้ does not + กริยารูปฐาน have',
      },
      {
        promptTh: 'ข้อใดใช้ตำแหน่ง Adverb of Frequency ผิด?',
        options: [
          { id: 'A', text: 'I never eat fast food.' },
          { id: 'B', text: 'She is often tired after gym.' },
          { id: 'C', text: 'We usually go to bed at ten.' },
          { id: 'D', text: 'He plays sometimes chess.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'sometimes ต้องวางหน้ากริยาหลัก (He sometimes plays chess.) ไม่ใช่คั่นระหว่างกริยากับกรรม',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "Birds ____ (fly) south in winter."',
        acceptedAnswers: ['fly'],
        explanationTh: 'Birds เป็นประธานพหูพจน์ ใช้กริยารูปฐาน fly',
      },
      {
        promptTh: 'เปลี่ยนประโยค "Does he speak Japanese?" เป็นประโยคบอกเล่าที่ถูกต้อง',
        acceptedAnswers: ['He speaks Japanese.', 'He speaks Japanese'],
        explanationTh: 'เมื่อเป็นบอกเล่าและประธานคือ He ต้องเติม -s ที่ speak เป็น speaks',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Present Simple ได้ถูกต้องทั้งความหมายและไวยากรณ์?',
        options: [
          { id: 'A', text: 'Does she goes to school by bus?' },
          { id: 'B', text: 'The Earth revolves around the Sun.' },
          { id: 'C', text: 'My friends lives near the station.' },
          { id: 'D', text: 'I am usually wake up at six.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'The Earth เป็นเอกพจน์ กริยา revolves เติม -s และเป็นความจริงทางธรรมชาติ',
        distractorExplanations: {
          A: 'มี Does แล้วต้องใช้ go ไม่ใช่ goes',
          C: 'My friends เป็นพหูพจน์ ต้องใช้ live ไม่มี -s',
          D: 'wake เป็นกริยาหลักอยู่แล้ว ไม่ต้องใส่ am',
        },
      },
      {
        promptTh: 'ประโยค "She rarely misses a class." มีความหมายว่าอย่างไรและใช้โครงสร้างใดถูกต้อง?',
        options: [
          { id: 'A', text: 'เธอไม่ค่อยขาดเรียน ใช้ rarely หน้ากริยา misses ถูกต้อง' },
          { id: 'B', text: 'เธอขาดเรียนบ่อยมาก และ misses ต้องเป็น miss' },
          { id: 'C', text: 'เธอเพิ่งขาดเรียนเมื่อวาน' },
          { id: 'D', text: 'ต้องเปลี่ยนเป็น She misses rarely a class' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'rarely แปลว่า แทบจะไม่/นาน ๆ ครั้ง วางหน้ากริยาหลัก misses ที่เติม -es',
        distractorExplanations: {
          B: 'rarely ไม่ได้แปลว่าบ่อย และ She ต้องใช้ misses',
          C: 'Present Simple ไม่ได้บอกเหตุการณ์เฉพาะเมื่อวาน',
          D: 'adverb of frequency ไม่วางหลังกริยาหลักทั่วไป',
        },
      },
      {
        promptTh: 'ข้อใดเป็นคำถาม Yes/No ที่ถูกต้องใน Present Simple?',
        options: [
          { id: 'A', text: 'Are you like chocolate?' },
          { id: 'B', text: 'Do he work in Bangkok?' },
          { id: 'C', text: 'Does your brother play guitar?' },
          { id: 'D', text: 'Does they study together?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'your brother เป็นเอกพจน์ ใช้ Does นำหน้าและตามด้วยกริยาฐาน play',
        distractorExplanations: {
          A: 'like เป็นกริยาหลักทั่วไป ต้องใช้ Do you like ไม่ใช่ Are',
          B: 'he เป็นเอกพจน์ ต้องใช้ Does ไม่ใช่ Do',
          D: 'they เป็นพหูพจน์ ต้องใช้ Do ไม่ใช่ Does',
        },
      },
      {
        promptTh: 'กริยาตัวใดเมื่อใช้กับประธาน "He" ต้องเปลี่ยนรูปเป็น -ies?',
        options: [
          { id: 'A', text: 'play' },
          { id: 'B', text: 'stay' },
          { id: 'C', text: 'try' },
          { id: 'D', text: 'enjoy' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'try ลงท้ายด้วยพยัญชนะ r + y จึงเปลี่ยนเป็น tries ส่วนคำอื่นเป็นสระ + y จึงเติม -s เฉย ๆ',
        distractorExplanations: {
          A: 'play → plays (สระ a + y)',
          B: 'stay → stays (สระ a + y)',
          D: 'enjoy → enjoys (สระ o + y)',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Verb to be ใน Present Simple ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Do you be ready?' },
          { id: 'B', text: 'She doesn’t be angry.' },
          { id: 'C', text: 'They aren’t late for class.' },
          { id: 'D', text: 'He am a good swimmer.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'verb to be ใช้รูปปฏิเสธโดยเติม not หลัง be (aren’t) โดยไม่ใช้ do/does',
        distractorExplanations: {
          A: 'verb to be ไม่ใช้ Do ช่วย ต้องเป็น Are you ready?',
          B: 'verb to be ไม่ใช้ doesn’t ต้องเป็น She isn’t angry.',
          D: 'He ต้องใช้ is ไม่ใช่ am',
        },
      },
      {
        promptTh: 'บริบทใดเหมาะสมกับการใช้ Present Simple มากที่สุด?',
        options: [
          { id: 'A', text: 'เล่าสิ่งที่กำลังทำอยู่ต่อหน้าผู้พูดในวินาทีนี้' },
          { id: 'B', text: 'บอกกิจวัตรประจำวัน กฎธรรมชาติ และตารางเดินรถ' },
          { id: 'C', text: 'เล่าเหตุการณ์ที่จบไปแล้วเมื่อสัปดาห์ก่อน' },
          { id: 'D', text: 'บอกสิ่งที่ทำต่อเนื่องมาตั้งแต่ปีที่แล้วจนถึงตอนนี้' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Present Simple ใช้กับกิจวัตร ความจริงทั่วไป และตารางเวลาแน่นอน',
        distractorExplanations: {
          A: 'เป็นหน้าที่หลักของ Present Continuous',
          C: 'เป็นหน้าที่หลักของ Past Simple',
          D: 'เป็นหน้าที่หลักของ Present Perfect / Present Perfect Continuous',
        },
      },
    ],
    summary: [
      'Present Simple ใช้กับกิจวัตร นิสัย ความจริงทั่วไป และตารางเวลาที่แน่นอน',
      'ประธานเอกพจน์ (He/She/It) ต้องเติม -s/-es/-ies ที่กริยาหลักในประโยคบอกเล่า',
      'ประโยคปฏิเสธและคำถามใช้ do/does ช่วย แล้วกริยาหลักต้องกลับเป็นรูปฐาน (V1 ไม่เติม -s)',
    ],
    summaryEn: 'Present Simple expresses habits, facts, and schedules using V1 (with -s/-es for third-person singular) and do/does for negatives and questions.',
    relatedLessons: ['F-M07-L01', 'F-M07-L03', 'F-M08-L01'],
    nextLessonId: 'F-M07-L03',
  }),

  // =========================================================================
  // F-M07-L03: Present Continuous
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L03',
    titleEn: 'Present Continuous',
    titleTh: 'รูปปัจจุบันกาลแบบกำลังดำเนิน (Present Continuous)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L02'],
    objectives: [
      {
        th: 'เข้าใจการใช้ Present Continuous กับเหตุการณ์ที่กำลังดำเนินอยู่ ณ ขณะพูดและสถานการณ์ชั่วคราว',
        en: 'Understand the use of Present Continuous for actions in progress now and temporary situations.',
        bloom: 'recognition',
      },
      {
        th: 'สร้างประโยคบอกเล่า ปฏิเสธ และคำถามด้วย am/is/are + V-ing ได้ถูกต้องตามหลักการสะกดคำ',
        en: 'Form affirmative, negative, and interrogative sentences with am/is/are + V-ing with accurate spelling.',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะกริยาที่มักไม่ใช้ในรูป Continuous (Stative Verbs) ออกจากกริยาแสดงการกระทำ (Dynamic Verbs) ได้',
        en: 'Distinguish stative verbs from dynamic verbs when choosing between Present Simple and Present Continuous.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Present Continuous (หรือ Present Progressive) ใช้โครงสร้าง am/is/are + V-ing เพื่อบอกเหตุการณ์ที่กำลังดำเนินอยู่ในขณะพูด สถานการณ์ชั่วคราวในช่วงเวลานี้ หรือการนัดหมายที่วางแผนไว้แน่นอนในอนาคตอันใกล้',
      en: 'The Present Continuous (am/is/are + V-ing) describes actions happening at the moment of speaking, temporary ongoing situations, and definite near-future arrangements.',
      altNoteTh: 'กริยาบอกสภาวะ (Stative Verbs) เช่น know, love, believe, belong ปกติไม่ใช้ในรูป -ing',
    },
    concepts: [
      {
        headingTh: '1. กำลังเกิดขึ้นตอนนี้ vs ชั่วคราวในช่วงนี้',
        explanationTh: 'Present Continuous ใช้ได้ทั้งสิ่งที่ทำอยู่ตรงหน้า (I am studying now.) และสิ่งที่ทำต่อเนื่องชั่วคราวในช่วงสัปดาห์/เดือนนี้แม้ไม่ได้ทำในวินาทีที่พูด (She is staying with her aunt this month.) ซึ่งต่างจาก Present Simple ที่เป็นกิจวัตรถาวร',
        whyItMattersTh: 'ช่วยให้เลือกใช้ Tense ได้แม่นยำระหว่างสิ่งที่ทำเป็นนิสัยประจำกับสิ่งที่ทำแค่ชั่วคราว',
      },
      {
        headingTh: '2. กริยาบอกสภาวะ (Stative Verbs) กับข้อจำกัดของรูป -ing',
        explanationTh: 'กริยาที่บอกความรู้ ความรู้สึก การเป็นเจ้าของ หรือประสาทสัมผัส เช่น know, want, like, understand, own, seem มักไม่ใช้ในรูป Continuous เพราะสภาวะเหล่านี้ไม่ได้มีจุดเริ่มและจบแบบการกระทำ (จึงใช้ I know the answer ไม่ใช่ I am knowing)',
        whyItMattersTh: 'ลดข้อผิดพลาดแบบแปลตรงตัวจากภาษาไทยที่มักเติม "กำลัง" ให้กับคำกริยาทุกคำ',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้างหลักคือ Subject + am/is/are + V-ing โดย am ใช้กับ I, is ใช้กับเอกพจน์ และ are ใช้กับพหูพจน์/You',
        scopeTh: 'ใช้ในประโยคบอกเล่า ปฏิเสธ (เติม not หลัง am/is/are) และคำถาม (ย้าย am/is/are ไว้หน้าประธาน)',
      },
      {
        ruleTh: 'หลักการเติม -ing: ตัด -e ท้ายคำที่ไม่ออกเสียง (make → making), เบิ้ลตัวสะกดท้ายคำพยางค์เดียวสระสั้น (sit → sitting, run → running)',
        scopeTh: 'ใช้กับการสร้าง Present Participle (V-ing) ทั่วไป',
      },
      {
        ruleTh: 'Stative Verbs เช่น know, believe, love, hate, own, need โดยทั่วไปไม่ใช้ในรูป Present Continuous',
        scopeTh: 'ใช้ Present Simple แทนแม้จะหมายถึงในขณะนี้',
      },
    ],
    patterns: [
      {
        formula: 'S + am/is/are + (not) + V-ing',
        symbols: [
          { symbol: 'am/is/are', meaningTh: 'กริยาช่วยผันตามประธาน (Present)' },
          { symbol: 'V-ing', meaningTh: 'Present Participle แสดงความต่อเนื่อง' },
        ],
        usageNoteTh: 'คำบอกเวลาที่พบบ่อย: now, right now, at the moment, today, this week, Look!, Listen!',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I am studying right now.',
        translationTh: 'ฉันกำลังเรียนอยู่ในตอนนี้',
        analysisTh: 'แสดงการกระทำที่กำลังเกิดขึ้น ณ ขณะพูด (right now)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานบุรุษที่ 1' },
          { text: 'am', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยคู่กับ I' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'right', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'ขยาย now' },
          { text: 'now', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกเวลาขณะนี้' },
        ],
      },
      {
        level: 'easy',
        sentence: 'The children are playing outside.',
        translationTh: 'เด็ก ๆ กำลังเล่นอยู่ข้างนอก',
        analysisTh: 'ประธานพหูพจน์ The children ใช้กริยาช่วย are + playing',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'children', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยพหูพจน์' },
          { text: 'playing', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'outside', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกสถานที่' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She is working at a cafe this month.',
        translationTh: 'เดือนนี้เธอกำลังทำงานที่ร้านกาแฟ (ชั่วคราว)',
        analysisTh: 'สถานการณ์ชั่วคราวในช่วงเวลา this month ไม่ใช่การทำงานถาวร',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยเอกพจน์' },
          { text: 'working', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกสถานที่' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'cafe', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามหลักใน PP' },
          { text: 'this', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative determiner' },
          { text: 'month', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'บอกช่วงเวลาชั่วคราว' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They are not watching TV.',
        translationTh: 'พวกเขาไม่ได้กำลังดูทีวี',
        analysisTh: 'รูปปฏิเสธเติม not หลังกริยาช่วย are',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำปฏิเสธ' },
          { text: 'watching', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'TV', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'We are meeting our teacher tomorrow.',
        translationTh: 'พวกเราจะไปพบคุณครูพรุ่งนี้ (นัดไว้แล้ว)',
        analysisTh: 'Present Continuous ใช้บอกการนัดหมายที่กำหนดไว้แน่นอนในอนาคต',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'meeting', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'our', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'tomorrow', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกเวลาอนาคต' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Present Continuous',
      sentence: 'The children are playing outside.',
      translationTh: 'เด็ก ๆ กำลังเล่นอยู่ข้างนอก',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N children]] [VP [Aux are] [V playing] [AdvP [Adv outside]]]]',
    },
    comparisons: [
      {
        structureA: 'Present Simple (lives / works)',
        structureB: 'Present Continuous (is living / is working)',
        differenceTh: 'Present Simple แสดงสภาวะถาวรหรือกิจวัตร ส่วน Present Continuous แสดงเหตุการณ์ชั่วคราวหรือกำลังทำอยู่ในขณะนี้',
        exampleA: 'She lives in Bangkok. (ถาวร)',
        exampleB: 'She is living in Chiang Mai this year. (ชั่วคราว)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Stative Verbs ที่เปลี่ยนความหมายเมื่อใช้รูป -ing',
        detailTh: 'กริยาบางคำอย่าง think, have, see เป็นได้ทั้ง Stative และ Dynamic: "I think it is good." (ความคิดเห็น - ไม่ใช้ -ing) แต่ "I am thinking about the problem." (กำลังครุ่นคิด - ใช้ -ing ได้)',
        example: 'She has two cats. (ครอบครอง) vs She is having lunch. (กำลังรับประทาน)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Look! It raining heavily.',
        corrected: 'Look! It is raining heavily.',
        whyTh: 'ห้ามละกริยาช่วย verb to be (is) หน้า V-ing',
      },
      {
        incorrect: 'I am knowing the answer now.',
        corrected: 'I know the answer now.',
        whyTh: 'know เป็น Stative Verb ไม่ใช้ในรูป Continuous แม้จะมีคำว่า now',
      },
      {
        incorrect: 'She is writeing a letter.',
        corrected: 'She is writing a letter.',
        whyTh: 'คำที่ลงท้ายด้วย -e ที่ไม่ออกเสียง (write) ต้องตัด e ออกก่อนเติม -ing',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้องสำหรับเหตุการณ์ตอนนี้: "Be quiet! The baby ____."',
        options: [
          { id: 'A', text: 'sleeps' },
          { id: 'B', text: 'is sleeping' },
          { id: 'C', text: 'sleeping' },
          { id: 'D', text: 'are sleeping' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Be quiet! บ่งบอกเหตุการณ์กำลังเกิดขึ้นตอนนี้ และ The baby เป็นเอกพจน์ จึงใช้ is sleeping',
        hints: ['เหตุการณ์กำลังเกิดตอนนี้ต้องใช้ is/am/are + V-ing'],
      },
      {
        promptTh: 'เติมรูป -ing ที่ถูกต้องของคำว่า "sit": "He is ____ on the sofa."',
        acceptedAnswers: ['sitting'],
        explanationTh: 'sit เป็นคำพยางค์เดียว สระสั้น (i) ตัวสะกดเดียว (t) จึงเบิ้ล t เป็น sitting',
        hints: ['คำพยางค์เดียวสระสั้นตัวสะกดเดียวต้องเบิ้ลตัวสะกด'],
      },
      {
        promptTh: 'ข้อใดใช้ Stative Verb ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I am wanting a new phone.' },
          { id: 'B', text: 'She is understanding the lesson now.' },
          { id: 'C', text: 'They need some help right now.' },
          { id: 'D', text: 'He is owning a big house.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'need เป็น Stative Verb จึงใช้รูป Present Simple (need) แม้มีคำว่า right now',
        hints: ['want, understand, own, need เป็น Stative Verbs ไม่ใช้ -ing'],
      },
      {
        promptTh: 'สร้างคำถาม Present Continuous: "____ you ____ (wait) for the bus?"',
        acceptedAnswers: ['Are, waiting', 'Are / waiting', 'are, waiting'],
        explanationTh: 'ประธาน you ใช้ Are นำหน้าประโยคคำถามและตามด้วย waiting',
        hints: ['ขึ้นต้นด้วย Are และเติม -ing ที่ wait'],
      },
      {
        promptTh: 'ประโยคใดใช้ Present Continuous แสดงสถานการณ์ชั่วคราว?',
        options: [
          { id: 'A', text: 'I am reading a great novel this week.' },
          { id: 'B', text: 'Cats like fish.' },
          { id: 'C', text: 'The sun sets in the west.' },
          { id: 'D', text: 'He always walks to school.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'this week แสดงช่วงเวลาชั่วคราว ใช้คู่กับ am reading',
        hints: ['มองหาประโยคที่มี am/is/are + V-ing'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่สะกดรูป -ing ถูกต้องทั้งหมด',
        options: [
          { id: 'A', text: 'runing, makeing, swiming' },
          { id: 'B', text: 'running, making, swimming' },
          { id: 'C', text: 'running, makeing, swimming' },
          { id: 'D', text: 'runing, making, swiming' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'run → running, make → making (ตัด e), swim → swimming (เบิ้ล m)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Listen! Someone ____ (play) the piano."',
        acceptedAnswers: ['is playing'],
        explanationTh: 'Listen! ชี้เหตุการณ์ขณะนี้ และ Someone เป็นเอกพจน์ จึงใช้ is playing',
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'She is having dinner with her family.' },
          { id: 'B', text: 'I am believing your story.' },
          { id: 'C', text: 'We are planning a trip to Phuket.' },
          { id: 'D', text: 'They are studying for the exam.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'believe เป็น Stative Verb ไม่ใช้ในรูป Continuous (ควรใช้ I believe)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Why ____ you ____ (wear) a coat? It’s warm today."',
        acceptedAnswers: ['are, wearing', 'are / wearing'],
        explanationTh: 'คำถาม WH-question ใน Present Continuous: Why + are + you + wearing?',
      },
      {
        promptTh: 'ประโยค "I am flying to London tomorrow." มีความหมายอย่างไร?',
        options: [
          { id: 'A', text: 'ฉันกำลังอยู่บนเครื่องบินตอนนี้' },
          { id: 'B', text: 'ฉันมีกำหนดการ/ตั๋วที่วางแผนไว้แล้วว่าจะบินไปลอนดอนพรุ่งนี้' },
          { id: 'C', text: 'ฉันบินไปลอนดอนทุกวัน' },
          { id: 'D', text: 'ฉันบินไปลอนดอนเมื่อวาน' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Present Continuous + tomorrow ใช้บอกแผนการ/การนัดหมายที่จัดเตรียมไว้แน่นอนแล้ว',
      },
      {
        promptTh: 'เติมคำในช่องว่าง (ปฏิเสธ): "It ____ (not / rain) anymore; let’s go out."',
        acceptedAnswers: ["is not raining", "isn't raining"],
        explanationTh: 'ประธาน It ใช้ is not raining',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Present Continuous ได้ถูกต้องตามหลักไวยากรณ์และบริบท?',
        options: [
          { id: 'A', text: 'She is knowing three languages.' },
          { id: 'B', text: 'Look! The bus comes now.' },
          { id: 'C', text: 'They are building a new bridge this year.' },
          { id: 'D', text: 'He working from home today.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'การก่อสร้างที่กำลังดำเนินในช่วงปีนี้ใช้ Present Continuous (are building) ได้ถูกต้อง',
        distractorExplanations: {
          A: 'know เป็น Stative Verb ไม่ใช้รูป -ing',
          B: 'Look! ... now ชี้เหตุการณ์กำลังเกิด ควรใช้ is coming',
          D: 'ขาดกริยาช่วย is หน้า working',
        },
      },
      {
        promptTh: 'ความแตกต่างระหว่าง "He is thinking about moving." กับ "He thinks moving is easy." คือข้อใด?',
        options: [
          { id: 'A', text: 'ประโยคแรกหมายถึงกำลังครุ่นคิด (Dynamic) ประโยคหลังหมายถึงความคิดเห็น (Stative)' },
          { id: 'B', text: 'ประโยคแรกผิดไวยากรณ์เพราะ think ห้ามเติม -ing เด็ดขาด' },
          { id: 'C', text: 'ทั้งสองประโยคหมายถึงอดีต' },
          { id: 'D', text: 'ประโยคหลังเป็นรูป Continuous' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'think เมื่อแปลว่า "กำลังคิดทบทวน" ใช้ -ing ได้ แต่เมื่อแปลว่า "มีความเห็นว่า" เป็น Stative Verb',
        distractorExplanations: {
          B: 'think ใช้ -ing ได้เมื่อหมายถึงการครุ่นคิดพิจารณา',
          C: 'ทั้งคู่เป็นปัจจุบัน (Present)',
          D: 'thinks เป็น Present Simple',
        },
      },
      {
        promptTh: 'คำกริยาคู่ใดที่สะกดรูป -ing ผิด?',
        options: [
          { id: 'A', text: 'lie → lying' },
          { id: 'B', text: 'die → dying' },
          { id: 'C', text: 'stop → stoping' },
          { id: 'D', text: 'dance → dancing' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'stop ต้องเบิ้ลตัวสะกด p เป็น stopping ไม่ใช่ stoping',
        distractorExplanations: {
          A: 'lie เปลี่ยน ie เป็น y แล้วเติม -ing ถูกต้อง',
          B: 'die เปลี่ยน ie เป็น y แล้วเติม -ing ถูกต้อง',
          D: 'dance ตัด e ทิ้งแล้วเติม -ing ถูกต้อง',
        },
      },
      {
        promptTh: 'ประโยคใดเป็นคำถาม Present Continuous ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Does she studying right now?' },
          { id: 'B', text: 'Is she study right now?' },
          { id: 'C', text: 'Is she studying right now?' },
          { id: 'D', text: 'Are she studying right now?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Present Continuous ใช้ Is + ประธานเอกพจน์ (she) + V-ing (studying)',
        distractorExplanations: {
          A: 'ห้ามใช้ Does กับ V-ing',
          B: 'หลัง Is ใน Continuous ต้องเป็น V-ing ไม่ใช่ study',
          D: 'she ใช้กับ Is ไม่ใช่ Are',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Present Simple แทน Present Continuous อย่างถูกต้องเพราะเป็น Stative Verb?',
        options: [
          { id: 'A', text: 'This soup tastes delicious right now.' },
          { id: 'B', text: 'The chef is tasting the soup right now.' },
          { id: 'C', text: 'I am loving this song.' },
          { id: 'D', text: 'She is seeming very tired today.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'taste เมื่อแปลว่า "มีรสชาติ" เป็น Stative Verb จึงใช้ tastes ในรูป Present Simple',
        distractorExplanations: {
          B: 'ในข้อนี้ chef กำลังชิม (Dynamic action) จึงใช้ -ing ได้ ไม่ใช่ Stative',
          C: 'love ปกติเป็น Stative (ควรใช้ I love)',
          D: 'seem เป็น Stative Verb ไม่ใช้ -ing (ควรใช้ seems)',
        },
      },
      {
        promptTh: 'สถานการณ์ใดไม่ควรใช้ Present Continuous?',
        options: [
          { id: 'A', text: 'บรรยายสิ่งที่กำลังเกิดในรูปภาพตอนนี้' },
          { id: 'B', text: 'บอกความจริงทางวิทยาศาสตร์ที่เป็นจริงตลอดกาล' },
          { id: 'C', text: 'บอกงานชั่วคราวที่ทำเฉพาะเดือนนี้' },
          { id: 'D', text: 'บอกการนัดหมายที่จะเกิดขึ้นพรุ่งนี้' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ความจริงทางวิทยาศาสตร์ที่เป็นจริงเสมอต้องใช้ Present Simple ไม่ใช่ Present Continuous',
        distractorExplanations: {
          A: 'บรรยายภาพที่กำลังเกิดขึ้นใช้ Present Continuous',
          C: 'งานชั่วคราวใช้ Present Continuous ได้',
          D: 'การนัดหมายแน่นอนในอนาคตใช้ Present Continuous ได้',
        },
      },
    ],
    summary: [
      'Present Continuous ใช้โครงสร้าง am/is/are + V-ing เพื่อบอกสิ่งที่กำลังเกิดขึ้นตอนนี้ สถานการณ์ชั่วคราว และนัดหมายในอนาคต',
      'ระวังการสะกด V-ing เช่น ตัด -e (making) และเบิ้ลตัวสะกดคำพยางค์เดียวสระสั้น (sitting, stopping)',
      'กริยาบอกสภาวะ (Stative Verbs) เช่น know, want, need, believe ปกติไม่ใช้ในรูป -ing',
    ],
    summaryEn: 'Present Continuous (am/is/are + V-ing) expresses ongoing actions, temporary situations, and planned near-future arrangements, generally avoiding stative verbs.',
    relatedLessons: ['F-M07-L02', 'F-M07-L05', 'F-M07-L06'],
    nextLessonId: 'F-M07-L04',
  }),

  // =========================================================================
  // F-M07-L04: Past Simple
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L04',
    titleEn: 'Past Simple',
    titleTh: 'รูปอดีตกาลแบบธรรมดา (Past Simple)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L02'],
    objectives: [
      {
        th: 'ระบุการใช้ Past Simple กับเหตุการณ์ที่เกิดขึ้นและจบสิ้นแล้วในอดีตที่มีเวลาชัดเจน',
        en: 'Identify the use of Past Simple for completed actions at a finished time in the past.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะและผันกริยาช่อง 2 แบบปกติ (Regular -ed) กับแบบไม่ปกติ (Irregular Verbs) รวมถึงรูปปฏิเสธและคำถามด้วย did ได้',
        en: 'Use regular (-ed) and irregular past forms, and construct negatives/questions with did.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ Past Simple ร่วมกับคำบอกเวลาอดีตที่จบแล้ว (yesterday, last week, ... ago) ได้ถูกต้อง',
        en: 'Use Past Simple accurately with finished past time expressions.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Past Simple คือรูปกริยาอดีตกาลแบบธรรมดา ใช้กริยาช่อง 2 (V2) เพื่อกล่าวถึงเหตุการณ์หรือการกระทำที่เกิดขึ้นและจบสิ้นลงแล้วในอดีต โดยมักมีคำระบุเวลาอดีตที่จบไปแล้วกำกับอยู่',
      en: 'The Past Simple uses the past tense form (V2) to describe actions, events, or states that began and finished at a specific time in the past.',
      altNoteTh: 'Verb to be ในรูปอดีตคือ was/were และไม่ใช้ did ช่วยในประโยคปฏิเสธหรือคำถาม',
    },
    concepts: [
      {
        headingTh: '1. กริยาปกติ (Regular) vs กริยาไม่ปกติ (Irregular)',
        explanationTh: 'กริยาปกติเติม -ed ที่ท้ายคำ (study → studied, walk → walked, stop → stopped) ส่วนกริยาไม่ปกติจะเปลี่ยนรูปหรือคงรูปเดิม (go → went, eat → ate, buy → bought, put → put) ซึ่งรูป V2 นี้ใช้เหมือนกันกับประธานทุกตัว (I, he, they ใช้ studied/went เหมือนกันหมด)',
        whyItMattersTh: 'Past Simple ไม่ต้องแยกเอกพจน์พหูพจน์ที่กริยาหลัก (ยกเว้น was/were) แต่ต้องจำรูป Irregular Verbs ที่ใช้บ่อยให้แม่นยำ',
      },
      {
        headingTh: '2. การใช้ did ในประโยคปฏิเสธและคำถาม',
        explanationTh: 'เมื่อต้องการทำเป็นปฏิเสธ (did not / didn’t) หรือคำถาม (Did + S + ...?) กริยาหลักจะต้องกลับเป็นรูปฐาน (V1) เสมอ เช่น "Did you study?" หรือ "She didn’t go." ห้ามใช้รูป V2 ซ้ำหลัง did',
        whyItMattersTh: 'เป็นกฎคู่ขนานกับ does ใน Present Simple ที่ช่วยป้องกันการผันกริยาซ้อนกันสองตำแหน่ง',
      },
    ],
    rules: [
      {
        ruleTh: 'ประโยคบอกเล่า Past Simple ใช้กริยาช่อง 2 (V2) กับประธานทุกตัว โดยกริยาปกติเติม -d/-ed/-ied และกริยาไม่ปกติเปลี่ยนรูปตามตาราง',
        scopeTh: 'ใช้ในประโยคบอกเล่า (Affirmative)',
      },
      {
        ruleTh: 'ประโยคปฏิเสธใช้ did not (didn’t) + V1 และคำถามใช้ Did + S + V1?',
        scopeTh: 'ใช้กับกริยาหลักทั่วไป (ยกเว้น was/were และ modal could)',
      },
      {
        ruleTh: 'ใช้กับคำบอกเวลาอดีตที่จบแล้ว เช่น yesterday, last night, in 2020, two days ago',
        scopeTh: 'ตัวบ่งชี้บริบทของ Past Simple',
      },
    ],
    patterns: [
      {
        formula: 'S + V2 + (O/A)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธานทุกตัว (ไม่แยกเอกพจน์/พหูพจน์)' },
          { symbol: 'V2', meaningTh: 'กริยาช่อง 2 (Regular -ed หรือ Irregular)' },
        ],
        usageNoteTh: 'ปฏิเสธ: S + did not + V1(base) | คำถาม: Did + S + V1(base)? | Verb to be: was/were',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I studied English yesterday.',
        translationTh: 'ฉันเรียนภาษาอังกฤษเมื่อวานนี้',
        analysisTh: 'studied (study → studied) เป็น V2 คู่กับคำบอกเวลา yesterday',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'studied', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 2 (Regular)' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'yesterday', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกเวลาอดีตที่จบแล้ว' },
        ],
      },
      {
        level: 'easy',
        sentence: 'They went to Chiang Mai last year.',
        translationTh: 'พวกเขาไปเชียงใหม่เมื่อปีที่แล้ว',
        analysisTh: 'went เป็นรูป V2 (Irregular) ของ go',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'went', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 2 ของ go' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกปลายทาง' },
          { text: 'Chiang', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Proper Noun ส่วนแรก' },
          { text: 'Mai', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Proper Noun ส่วนหลัง' },
          { text: 'last', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ขยาย year' },
          { text: 'year', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'นามวลีบอกเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She did not buy that bag.',
        translationTh: 'เธอไม่ได้ซื้อกระเป๋าใบนั้น',
        analysisTh: 'ปฏิเสธใช้ did not + กริยารูปฐาน buy (ไม่ใช้ bought)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยอดีต' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำปฏิเสธ' },
          { text: 'buy', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'that', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative determiner' },
          { text: 'bag', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The weather was very cold.',
        translationTh: 'อากาศหนาวมาก',
        analysisTh: 'Verb to be รูปอดีตเอกพจน์คือ was ไม่ต้องมีกริยาอื่น',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'weather', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'was', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb รูปอดีต' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M', noteTh: 'ขยาย cold' },
          { text: 'cold', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'hard',
        sentence: 'He opened the box and smiled.',
        translationTh: 'เขาเปิดกล่องแล้วก็ยิ้ม',
        analysisTh: 'Past Simple ใช้เล่าลำดับเหตุการณ์ที่เกิดต่อเนื่องกันในอดีต',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'opened', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 2 ตัวที่หนึ่ง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'box', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'and', wordClass: 'Conj', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำสันธานเชื่อมกริยา' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 2 ตัวที่สอง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคปฏิเสธใน Past Simple',
      sentence: 'She did not buy that bag.',
      translationTh: 'เธอไม่ได้ซื้อกระเป๋าใบนั้น',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [Aux did] [Adv not] [V buy] [NP [Det that] [N bag]]]]',
    },
    comparisons: [
      {
        structureA: 'Past Simple (V2 / did + V1)',
        structureB: 'Present Simple (V1 / do-does + V1)',
        differenceTh: 'Past Simple กล่าวถึงเหตุการณ์ที่จบไปแล้วในอดีตและใช้รูปกริยาเดียวกันทุกประธาน ส่วน Present Simple กล่าวถึงปัจจุบัน/กิจวัตร',
        exampleA: 'We visited Phuket in 2022.',
        exampleB: 'We visit Phuket every year.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาที่รูป V1, V2 และ V3 เหมือนกัน',
        detailTh: 'กริยาบางคำ เช่น cut, put, hit, shut, cost, read (อ่านว่า เรด ใน V2) ไม่เปลี่ยนรูปการสะกดเมื่อเป็นอดีต จึงต้องดูบริบทเวลาประกอบ',
        example: 'Yesterday I put the keys on the table.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Did you went to the concert?',
        corrected: 'Did you go to the concert?',
        whyTh: 'หลัง Did ต้องใช้กริยารูปฐาน go เสมอ ห้ามใช้ V2 (went)',
      },
      {
        incorrect: 'She didn’t studied for the test.',
        corrected: 'She didn’t study for the test.',
        whyTh: 'หลัง didn’t กริยาหลักต้องกลับเป็นรูปฐาน study',
      },
      {
        incorrect: 'I didn’t was at home last night.',
        corrected: 'I wasn’t at home last night.',
        whyTh: 'Verb to be (was/were) ไม่ใช้ didn’t มาช่วยสร้างรูปปฏิเสธ',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกกริยาช่อง 2 ที่ถูกต้อง: "My family ____ a new car two weeks ago."',
        options: [
          { id: 'A', text: 'buy' },
          { id: 'B', text: 'buyed' },
          { id: 'C', text: 'bought' },
          { id: 'D', text: 'buys' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'buy เป็น Irregular Verb มีรูป V2 คือ bought และ two weeks ago บอกเวลาอดีต',
        hints: ['คำว่า ago บอกว่าเป็นอดีตที่จบแล้ว'],
      },
      {
        promptTh: 'เติมรูป Past Simple ที่ถูกต้อง: "We ____ (stop) at a gas station on the way."',
        acceptedAnswers: ['stopped'],
        explanationTh: 'stop เป็นคำพยางค์เดียว สระสั้น ตัวสะกดเดียว จึงเบิ้ล p แล้วเติม -ed เป็น stopped',
        hints: ['เบิ้ลตัวสะกด p ก่อนเติม -ed'],
      },
      {
        promptTh: 'ข้อใดเป็นคำถาม Past Simple ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Did he saw the movie?' },
          { id: 'B', text: 'Did he see the movie?' },
          { id: 'C', text: 'Was he see the movie?' },
          { id: 'D', text: 'Does he saw the movie?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใช้ Did + ประธาน + กริยารูปฐาน see',
        hints: ['หลัง Did กริยาหลักต้องเป็น V1'],
      },
      {
        promptTh: 'เติมคำกริยา be รูปอดีต: "The students ____ very excited yesterday."',
        acceptedAnswers: ['were'],
        explanationTh: 'The students เป็นพหูพจน์ ในอดีตใช้ were',
        hints: ['พหูพจน์ในอดีตใช้ was หรือ were?'],
      },
      {
        promptTh: 'เปลี่ยนประโยค "She writes a report." เป็น Past Simple (เติมคำว่า last night)',
        acceptedAnswers: ['She wrote a report last night.', 'She wrote a report last night'],
        explanationTh: 'รูป V2 ของ write คือ wrote',
        hints: ['กริยาช่อง 2 ของ write คือ wrote'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดเป็นรูป V2 ที่ถูกต้องของกริยา "teach, catch, bring"?',
        options: [
          { id: 'A', text: 'teached, catched, bringed' },
          { id: 'B', text: 'taught, caught, brought' },
          { id: 'C', text: 'tought, cought, brang' },
          { id: 'D', text: 'taught, catched, brought' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ทั้งสามคำเป็น Irregular Verbs: teach → taught, catch → caught, bring → brought',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "I ____ (not / sleep) well last night."',
        acceptedAnswers: ['did not sleep', "didn't sleep"],
        explanationTh: 'รูปปฏิเสธ Past Simple ใช้ did not + กริยารูปฐาน sleep',
      },
      {
        promptTh: 'ประโยคใดใช้ Past Simple ผิด?',
        options: [
          { id: 'A', text: 'Were you at the library yesterday?' },
          { id: 'B', text: 'He didn’t finish his lunch.' },
          { id: 'C', text: 'They arrived in London in 2019.' },
          { id: 'D', text: 'Did she liked the gift?' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'หลัง Did ต้องใช้ like ไม่ใช่ liked',
      },
      {
        promptTh: 'เติมรูป Past Simple ของกริยาในวงเล็บ: "She ____ (carry) the heavy box upstairs."',
        acceptedAnswers: ['carried'],
        explanationTh: 'carry ลงท้ายด้วยพยัญชนะ + y เปลี่ยน y เป็น i แล้วเติม -ed เป็น carried',
      },
      {
        promptTh: 'ข้อใดมีคำบอกเวลาที่ใช้กับ Past Simple ทั้งหมด?',
        options: [
          { id: 'A', text: 'now, at the moment, today' },
          { id: 'B', text: 'yesterday, last Friday, three years ago' },
          { id: 'C', text: 'tomorrow, next week, soon' },
          { id: 'D', text: 'always, usually, every day' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'yesterday, last ..., ... ago ล้วนชี้เวลาในอดีตที่จบลงแล้ว',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Where ____ (be) Tom and Lisa this morning?"',
        acceptedAnswers: ['were'],
        explanationTh: 'Tom and Lisa เป็นประธานพหูพจน์ จึงใช้ were',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ Past Simple ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'We didn’t went to the beach because it rained.' },
          { id: 'B', text: 'Did you bought any souvenirs?' },
          { id: 'C', text: 'She wasn’t at school last Monday.' },
          { id: 'D', text: 'He studyed hard for the final test.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'wasn’t เป็นรูปปฏิเสธที่ถูกต้องของ was กับประธาน She และ last Monday',
        distractorExplanations: {
          A: 'หลัง didn’t ต้องใช้ go ไม่ใช่ went',
          B: 'หลัง Did ต้องใช้ buy ไม่ใช่ bought',
          D: 'study เปลี่ยน y เป็น ied → studied ไม่ใช่ studyed',
        },
      },
      {
        promptTh: 'ข้อใดจับคู่กริยาช่อง 1 กับช่อง 2 ผิด?',
        options: [
          { id: 'A', text: 'give → gave' },
          { id: 'B', text: 'find → found' },
          { id: 'C', text: 'feel → fell' },
          { id: 'D', text: 'take → took' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'feel (รู้สึก) มีรูป V2 คือ felt ส่วน fell เป็นรูป V2 ของ fall (ตก/ล้ม)',
        distractorExplanations: {
          A: 'give → gave ถูกต้อง',
          B: 'find → found ถูกต้อง',
          D: 'take → took ถูกต้อง',
        },
      },
      {
        promptTh: 'ประโยค "First, I unlocked the door, and then I turned on the light." แสดงการใช้ Past Simple ในลักษณะใด?',
        options: [
          { id: 'A', text: 'กิจวัตรประจำวันในปัจจุบัน' },
          { id: 'B', text: 'ลำดับเหตุการณ์ที่เกิดขึ้นต่อกันในอดีต' },
          { id: 'C', text: 'เหตุการณ์ที่กำลังทำค้างอยู่ตอนนี้' },
          { id: 'D', text: 'แผนการในอนาคต' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'กริยา V2 สองตัว (unlocked, turned) เล่าเหตุการณ์ที่เกิดตามลำดับเวลาในอดีต',
        distractorExplanations: {
          A: 'กิจวัตรปัจจุบันใช้ Present Simple',
          C: 'กำลังทำค้างตอนนี้ใช้ Present Continuous',
          D: 'แผนการในอนาคตใช้ will / going to',
        },
      },
      {
        promptTh: 'หากต้องการถามว่า "เมื่อวานคุณอยู่ที่ไหน" ข้อใดถูกต้อง?',
        options: [
          { id: 'A', text: 'Where did you be yesterday?' },
          { id: 'B', text: 'Where was you yesterday?' },
          { id: 'C', text: 'Where were you yesterday?' },
          { id: 'D', text: 'Where are you yesterday?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ประธาน you ใช้คู่กับ were ใน Past Simple และไม่ใช้ did ช่วยกับ verb to be',
        distractorExplanations: {
          A: 'ไม่ใช้ did ร่วมกับ be',
          B: 'you ต้องใช้ were ไม่ใช่ was',
          D: 'yesterday เป็นอดีต ใช้ are ไม่ได้',
        },
      },
      {
        promptTh: 'คำกริยาใดต่อไปนี้เป็น Regular Verb ทั้งหมด?',
        options: [
          { id: 'A', text: 'walk, play, clean' },
          { id: 'B', text: 'eat, drink, sleep' },
          { id: 'C', text: 'write, read, speak' },
          { id: 'D', text: 'come, run, swim' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'walked, played, cleaned ต่างเติม -ed ทั้งหมดจึงเป็น Regular Verbs',
        distractorExplanations: {
          B: 'ate, drank, slept เป็น Irregular Verbs',
          C: 'wrote, read, spoke เป็น Irregular Verbs',
          D: 'came, ran, swam เป็น Irregular Verbs',
        },
      },
      {
        promptTh: 'ประโยคใดมีข้อผิดพลาดทางไวยากรณ์?',
        options: [
          { id: 'A', text: 'They had a great time at the party.' },
          { id: 'B', text: 'Did your team win the match?' },
          { id: 'C', text: 'I didn’t had enough time.' },
          { id: 'D', text: 'She left the office at six.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง didn’t ต้องใช้กริยารูปฐาน have ไม่ใช่ had',
        distractorExplanations: {
          A: 'had เป็น V2 ของ have ถูกต้อง',
          B: 'Did + S + win (V1) ถูกต้อง',
          D: 'left เป็น V2 ของ leave ถูกต้อง',
        },
      },
    ],
    summary: [
      'Past Simple ใช้ V2 เพื่อเล่าเหตุการณ์ที่จบสิ้นแล้วในอดีต มักคู่กับ yesterday, last ..., ... ago',
      'กริยาปกติเติม -ed ส่วนกริยาไม่ปกติ (Irregular) ต้องจำรูป เช่น go → went, buy → bought',
      'รูปปฏิเสธและคำถามใช้ did not / Did + กริยารูปฐาน (V1) ยกเว้น verb to be ที่ใช้ was/were โดยตรง',
    ],
    summaryEn: 'Past Simple uses V2 (regular -ed or irregular forms) for finished past events, with did + base verb for negatives and questions.',
    relatedLessons: ['F-M07-L01', 'F-M07-L05', 'F-M07-L07'],
    nextLessonId: 'F-M07-L05',
  }),

  // =========================================================================
  // F-M07-L05: Past Continuous
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L05',
    titleEn: 'Past Continuous',
    titleTh: 'รูปอดีตกาลแบบกำลังดำเนิน (Past Continuous)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L03', 'F-M07-L04'],
    objectives: [
      {
        th: 'เข้าใจโครงสร้าง was/were + V-ing เพื่อบอกเหตุการณ์ที่กำลังดำเนินอยู่ในจุดเวลาหนึ่งในอดีต',
        en: 'Understand the structure was/were + V-ing for actions in progress at a specific past time.',
        bloom: 'recognition',
      },
      {
        th: 'ใช้ Past Continuous คู่กับ Past Simple ด้วยคำเชื่อม when และ while เพื่อบอกเหตุการณ์ที่กำลังดำเนินอยู่แล้วมีอีกเหตุการณ์มาแทรกได้',
        en: 'Combine Past Continuous and Past Simple with when and while to show an interrupted background action.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ Past Continuous บรรยายเหตุการณ์สองอย่างที่ดำเนินไปพร้อมกันในอดีตได้ถูกต้อง',
        en: 'Describe two simultaneous ongoing past actions accurately using Past Continuous.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Past Continuous ใช้โครงสร้าง was/were + V-ing เพื่อแสดงเหตุการณ์ที่กำลังดำเนินอยู่ ณ จุดเวลาหนึ่งในอดีต หรือเป็นฉากหลังที่กำลังดำเนินอยู่ก่อนที่เหตุการณ์ Past Simple จะเกิดขึ้นแทรก',
      en: 'The Past Continuous (was/were + V-ing) describes an action in progress at a specific moment in the past, or an ongoing background action interrupted by a Past Simple event.',
      altNoteTh: 'was ใช้กับ I/He/She/It และนามเอกพจน์ ส่วน were ใช้กับ You/We/They และนามพหูพจน์',
    },
    concepts: [
      {
        headingTh: '1. เหตุการณ์กำลังดำเนิน ณ จุดเวลาอดีต vs เหตุการณ์แทรก (when / while)',
        explanationTh: 'เมื่อใช้กับเวลาชัดเจน เช่น at 8 p.m. yesterday หมายถึงตอน 2 ทุ่มกำลังทำสิ่งนั้นอยู่ (I was studying at 8 p.m.) และเมื่อเล่าเรื่องที่มี 2 เหตุการณ์ เหตุการณ์ที่กำลังดำเนินยาวกว่าใช้ Past Continuous ส่วนเหตุการณ์สั้น ๆ ที่เข้ามาแทรกใช้ Past Simple เช่น "I was cooking when the phone rang."',
        whyItMattersTh: 'ช่วยให้เล่าเรื่องในอดีตได้มีมิติ แยกออกว่าเหตุการณ์ใดเป็นฉากหลังที่ทำค้างอยู่ และเหตุการณ์ใดเกิดขึ้นแทรก',
      },
      {
        headingTh: '2. เหตุการณ์คู่ขนานในอดีต (Parallel Actions)',
        explanationTh: 'หากเหตุการณ์สองอย่างกำลังดำเนินไปพร้อมกันในช่วงเวลาเดียวกันในอดีต สามารถใช้ Past Continuous ทั้งสองประโยคโดยเชื่อมด้วย while เช่น "While I was reading, my brother was playing games."',
        whyItMattersTh: 'ช่วยให้แยกแยะได้ว่าเมื่อใดควรใช้ Past Continuous + Past Simple และเมื่อใดใช้ Past Continuous + Past Continuous',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ was + V-ing กับประธาน I, he, she, it และนามเอกพจน์; ใช้ were + V-ing กับ you, we, they และนามพหูพจน์',
        scopeTh: 'รูปบอกเล่า ปฏิเสธ (wasn’t/weren’t + V-ing) และคำถาม (Was/Were + S + V-ing?)',
      },
      {
        ruleTh: 'หลัง while (ในขณะที่) นิยมตามด้วย Past Continuous ส่วนหลัง when (เมื่อ) มักตามด้วย Past Simple เมื่อหมายถึงเหตุการณ์ที่มาแทรก',
        scopeTh: 'การใช้คำเชื่อมเล่าเรื่องในอดีต',
      },
    ],
    patterns: [
      {
        formula: 'S + was/were + V-ing + (when + S + V2)',
        symbols: [
          { symbol: 'was/were', meaningTh: 'กริยาช่วยรูปอดีตของ be' },
          { symbol: 'V-ing', meaningTh: 'กริยาหลักแสดงความกำลังดำเนินอยู่' },
          { symbol: 'when + S + V2', meaningTh: 'อนุประโยค Past Simple ที่เกิดแทรก' },
        ],
        usageNoteTh: 'สามารถขึ้นต้นประโยคด้วย While + S + was/were + V-ing, S + V2 ได้เช่นกัน',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I was studying at eight.',
        translationTh: 'ฉันกำลังเรียนอยู่ตอนแปดโมง',
        analysisTh: 'at eight ระบุจุดเวลาในอดีตที่การกระทำกำลังดำเนินอยู่',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'was', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยอดีตคู่กับ I' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเวลา' },
          { text: 'eight', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'จุดเวลา' },
        ],
      },
      {
        level: 'easy',
        sentence: 'They were waiting for the bus.',
        translationTh: 'พวกเขากำลังรอรถเมล์อยู่',
        analysisTh: 'They ใช้กริยาช่วย were + waiting',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'were', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยอดีตพหูพจน์' },
          { text: 'waiting', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทคู่กับ wait' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'bus', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She was sleeping when I called.',
        translationTh: 'เธอกำลังนอนหลับอยู่ตอนที่ฉันโทรไป',
        analysisTh: 'was sleeping เป็นเหตุการณ์ที่ดำเนินอยู่ ส่วน called เป็นเหตุการณ์ที่มาแทรก',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'was', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'sleeping', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'when', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธานเชื่อมอนุประโยคเวลา' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'called', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Simple เหตุการณ์แทรก' },
        ],
      },
      {
        level: 'medium',
        sentence: 'While it was raining, we stayed inside.',
        translationTh: 'ขณะที่ฝนกำลังตก พวกเราก็อยู่ข้างใน',
        analysisTh: 'While ตามด้วย Past Continuous (was raining) บอกบรรยากาศพื้นหลัง',
        tokens: [
          { text: 'While', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธานบอกเวลาขณะเดียวกัน' },
          { text: 'it', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'was', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'raining', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานประโยคหลัก' },
          { text: 'stayed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Simple' },
          { text: 'inside', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกสถานที่' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Tom was cooking while Lisa was reading.',
        translationTh: 'ทอมกำลังทำอาหารขณะที่ลิซ่ากำลังอ่านหนังสือ',
        analysisTh: 'เหตุการณ์สองอย่างกำลังดำเนินคู่ขนานกันในอดีต จึงใช้ Past Continuous ทั้งคู่',
        tokens: [
          { text: 'Tom', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานที่ 1' },
          { text: 'was', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'cooking', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'while', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธานเชื่อมเหตุการณ์คู่ขนาน' },
          { text: 'Lisa', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานที่ 2' },
          { text: 'was', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'reading', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Past Continuous',
      sentence: 'They were waiting for the bus.',
      translationTh: 'พวกเขากำลังรอรถเมล์อยู่',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron They]] [VP [Aux were] [V waiting] [PP [P for] [NP [Det the] [N bus]]]]]',
    },
    comparisons: [
      {
        structureA: 'Past Continuous (was/were + V-ing)',
        structureB: 'Past Simple (V2)',
        differenceTh: 'Past Continuous เน้นว่าเหตุการณ์กำลังดำเนินค้างอยู่ ณ จุดเวลานั้นในอดีต ส่วน Past Simple เน้นว่าเหตุการณ์เกิดและจบลงแล้ว (หรือเข้ามาแทรก)',
        exampleA: 'At 9 p.m., I was watching a movie. (กำลังดูอยู่)',
        exampleB: 'At 9 p.m., I turned off the TV. (ปิดทีวีตอนสามทุ่ม)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Stative Verbs ในอดีตใช้ Past Simple แทน Past Continuous',
        detailTh: 'เช่นเดียวกับในปัจจุบัน กริยาบอกสภาวะ (know, want, like) แม้จะเกิดค้างอยู่ในช่วงอดีตก็ใช้ Past Simple ไม่ใช้ was knowing',
        example: 'I wanted to leave early yesterday. (ไม่ใช่ I was wanting)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'We was playing basketball when it started to rain.',
        corrected: 'We were playing basketball when it started to rain.',
        whyTh: 'ประธาน We เป็นพหูพจน์ ต้องใช้ were ไม่ใช่ was',
      },
      {
        incorrect: 'While I walked home, I saw an old friend.',
        corrected: 'While I was walking home, I saw an old friend.',
        whyTh: 'หลัง while เพื่อแสดงเหตุการณ์ที่กำลังดำเนินอยู่แล้วมีอีกเหตุการณ์มาแทรก ควรใช้ Past Continuous',
      },
      {
        incorrect: 'She was sleeping when the alarm was ringing.',
        corrected: 'She was sleeping when the alarm rang.',
        whyTh: 'เหตุการณ์ที่เกิดแทรกขึ้นมาสั้น ๆ (เสียงนาฬิกาปลุกดัง) ใช้ Past Simple (rang)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "At 10 p.m. last night, Maya ____ her homework."',
        options: [
          { id: 'A', text: 'is doing' },
          { id: 'B', text: 'was doing' },
          { id: 'C', text: 'were doing' },
          { id: 'D', text: 'did' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'at 10 p.m. last night ระบุจุดเวลาในอดีตที่กำลังทำอยู่ และ Maya เป็นเอกพจน์ จึงใช้ was doing',
        hints: ['มีจุดเวลาชัดเจนในอดีตและประธานเป็นเอกพจน์'],
      },
      {
        promptTh: 'เติมกริยาในช่องว่าง: "They ____ (walk) to school when they saw a rainbow."',
        acceptedAnswers: ['were walking'],
        explanationTh: 'เป็นเหตุการณ์ที่กำลังดำเนินอยู่ก่อนเห็นรุ้งกินน้ำ และประธานคือ They จึงใช้ were walking',
        hints: ['They ใช้ was หรือ were?'],
      },
      {
        promptTh: 'ข้อใดใช้คำเชื่อม when/while กับ Tense ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I was reading when the lights went out.' },
          { id: 'B', text: 'I read when the lights were going out.' },
          { id: 'C', text: 'While I slept, the phone was ring.' },
          { id: 'D', text: 'She were cooking while he cleaned.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'was reading (กำลังอ่านอยู่) เมื่อไฟดับ (went out - เหตุการณ์แทรก)',
        hints: ['เหตุการณ์ยาวใช้ was/were + V-ing ส่วนเหตุการณ์แทรกใช้ V2'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "____ you ____ (listen) to music when I knocked?"',
        acceptedAnswers: ['Were, listening', 'Were / listening'],
        explanationTh: 'คำถาม Past Continuous กับ you ใช้ Were + you + listening',
        hints: ['you ใช้คู่กับ Were'],
      },
      {
        promptTh: 'เติมคำในช่องว่างสำหรับเหตุการณ์คู่ขนาน: "While Mom was cooking, Dad ____ (wash) the car."',
        acceptedAnswers: ['was washing'],
        explanationTh: 'สองเหตุการณ์ดำเนินไปพร้อมกันในอดีต ใช้ was washing',
        hints: ['Dad เป็นเอกพจน์และทำไปพร้อมกับ Mom'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมคำในช่องว่าง: "What ____ she ____ (do) at 7 a.m. yesterday?"',
        acceptedAnswers: ['was, doing', 'was / doing'],
        explanationTh: 'คำถามระบุเวลาชัดเจนในอดีต ประธาน she ใช้ was doing',
      },
      {
        promptTh: 'เลือกประโยคที่สื่อความหมายว่าเหตุการณ์หนึ่งแทรกอีกเหตุการณ์หนึ่งได้ถูกต้อง',
        options: [
          { id: 'A', text: 'He broke his leg while he was skiing.' },
          { id: 'B', text: 'He was breaking his leg while he skied.' },
          { id: 'C', text: 'He breaks his leg while he was skiing.' },
          { id: 'D', text: 'He is breaking his leg when he skied.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กำลังเล่นสกี (was skiing) แล้วเกิดอุบัติเหตุขาหัก (broke - V2)',
      },
      {
        promptTh: 'เติมรูปปฏิเสธ: "I ____ (not / pay) attention, so I missed the question."',
        acceptedAnswers: ['was not paying', "wasn't paying"],
        explanationTh: 'I ใช้ was not paying',
      },
      {
        promptTh: 'ประโยคใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'The sun was shining brightly.' },
          { id: 'B', text: 'The birds were singing in the trees.' },
          { id: 'C', text: 'My friends was waiting at the gate.' },
          { id: 'D', text: 'I was writing notes during the talk.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'My friends เป็นพหูพจน์ ต้องใช้ were waiting ไม่ใช่ was',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "When the teacher ____ (enter) the room, everyone was talking."',
        acceptedAnswers: ['entered'],
        explanationTh: 'ครูเดินเข้ามา (เหตุการณ์แทรก) ใช้ Past Simple คือ entered',
      },
      {
        promptTh: 'ข้อใดใช้ Past Continuous เพื่อเล่าฉากหลังของเรื่องได้เหมาะสม?',
        options: [
          { id: 'A', text: 'It was raining and people were hurrying home.' },
          { id: 'B', text: 'It rained every day in 2020.' },
          { id: 'C', text: 'It is raining outside right now.' },
          { id: 'D', text: 'It will rain tomorrow.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'การบรรยายบรรยากาศฉากหลังในอดีตนิยมใช้ Past Continuous',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Past Continuous และ Past Simple ร่วมกันได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'As I was crossing the street, I dropped my wallet.' },
          { id: 'B', text: 'As I crossed the street, I was dropping my wallet.' },
          { id: 'C', text: 'While I was crossing the street, I was drop my wallet.' },
          { id: 'D', text: 'When I was drop my wallet, I crossed the street.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กำลังข้ามถนน (was crossing) แล้วทำกระเป๋าตังค์ตก (dropped - เหตุการณ์ฉับพลัน)',
        distractorExplanations: {
          B: 'การทำตกเป็นเหตุการณ์สั้น ๆ ฉับพลัน ไม่ใช้ was dropping',
          C: 'was drop ผิดโครงสร้าง (ต้องเป็น V-ing หรือ V2)',
          D: 'was drop ผิดโครงสร้างเช่นกัน',
        },
      },
      {
        promptTh: 'ความแตกต่างระหว่าง "When he arrived, we had dinner." กับ "When he arrived, we were having dinner." คือข้อใด?',
        options: [
          { id: 'A', text: 'ประโยคแรก: เขามาถึงก่อนแล้วเราค่อยเริ่มกิน; ประโยคหลัง: เรากำลังกินอยู่ตอนที่เขามาถึง' },
          { id: 'B', text: 'ประโยคแรก: เรากำลังกินอยู่ตอนเขามา; ประโยคหลัง: เขามาก่อนแล้วเราค่อยกิน' },
          { id: 'C', text: 'ทั้งสองประโยคมีความหมายเหมือนกันทุกประการ' },
          { id: 'D', text: 'ประโยคหลังผิดไวยากรณ์' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Past Simple + Past Simple เกิดต่อกันตามลำดับ ส่วน Past Continuous แสดงว่ากำลังทำสิ่งนั้นอยู่แล้วตอนอีกฝ่ายมาถึง',
        distractorExplanations: {
          B: 'สลับความหมายกัน',
          C: 'ลำดับเวลาของสองประโยคนี้ต่างกันชัดเจน',
          D: 'ประโยคหลังถูกต้องสมบูรณ์',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Past Continuous ผิดหลัก Stative Verb?',
        options: [
          { id: 'A', text: 'She was wearing a blue dress.' },
          { id: 'B', text: 'They were having lunch at noon.' },
          { id: 'C', text: 'He was owning two dogs last year.' },
          { id: 'D', text: 'I was driving to work at eight.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'own (เป็นเจ้าของ) เป็น Stative Verb ไม่ใช้ในรูป Continuous (ต้องใช้ owned)',
        distractorExplanations: {
          A: 'wear เป็น Dynamic Verb ใช้ was wearing ได้',
          B: 'have ในความหมายรับประทานอาหารใช้ -ing ได้',
          D: 'drive เป็น Dynamic Verb ใช้ was driving ได้',
        },
      },
      {
        promptTh: 'คำถามใดถูกต้องสำหรับถามถึงเหตุการณ์เมื่อคืนตอนสองทุ่ม?',
        options: [
          { id: 'A', text: 'Did you sleeping at 8 p.m. last night?' },
          { id: 'B', text: 'Were you sleeping at 8 p.m. last night?' },
          { id: 'C', text: 'Was you sleeping at 8 p.m. last night?' },
          { id: 'D', text: 'Are you sleeping at 8 p.m. last night?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใช้ Were + you + sleeping สำหรับ Past Continuous',
        distractorExplanations: {
          A: 'ไม่ใช้ Did กับ V-ing',
          C: 'you ใช้กับ Were ไม่ใช่ Was',
          D: 'last night เป็นอดีต ใช้ Are ไม่ได้',
        },
      },
      {
        promptTh: 'ประโยคใดแสดงเหตุการณ์ที่ดำเนินคู่ขนานกันในอดีตได้อย่างถูกต้อง?',
        options: [
          { id: 'A', text: 'While Tom was studying, his sister was listening to music.' },
          { id: 'B', text: 'While Tom studied, his sister listens to music.' },
          { id: 'C', text: 'Tom was study while his sister was listening.' },
          { id: 'D', text: 'Tom studied while his sister is listening.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้งสองเหตุการณ์กำลังดำเนินพร้อมกันในอดีต ใช้ was studying และ was listening',
        distractorExplanations: {
          B: 'กาลเวลาขัดแย้งกัน (อดีตกับปัจจุบัน)',
          C: 'was study ผิดโครงสร้าง (ต้องเป็น studying)',
          D: 'studied (อดีต) กับ is listening (ปัจจุบัน) ขัดแย้งกัน',
        },
      },
      {
        promptTh: 'เติมคำให้สมบูรณ์: "The phone ____ while I ____ a shower."',
        options: [
          { id: 'A', text: 'was ringing / took' },
          { id: 'B', text: 'rang / was taking' },
          { id: 'C', text: 'rings / am taking' },
          { id: 'D', text: 'rang / took' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เสียงโทรศัพท์ดังแทรก (rang - Past Simple) ขณะที่กำลังอาบน้ำ (was taking - Past Continuous)',
        distractorExplanations: {
          A: 'สลับระหว่างเหตุการณ์แทรกกับเหตุการณ์ที่ทำค้างอยู่',
          C: 'เป็นรูปปัจจุบัน ไม่ใช่การเล่าเหตุการณ์ในอดีต',
          D: 'หลัง while เพื่อบอกฉากหลังที่ทำค้างอยู่ต้องใช้ was taking',
        },
      },
    ],
    summary: [
      'Past Continuous (was/were + V-ing) บอกเหตุการณ์ที่กำลังดำเนินอยู่ ณ จุดเวลาหนึ่งในอดีต',
      'ใช้คู่กับ Past Simple (when/while) โดยเหตุการณ์ที่ทำค้างอยู่ใช้ was/were + V-ing และเหตุการณ์ที่มาแทรกใช้ V2',
      'สามารถใช้ Past Continuous ทั้งสองฝั่งเมื่อเชื่อมเหตุการณ์ที่ดำเนินคู่ขนานกันในอดีต',
    ],
    summaryEn: 'Past Continuous (was/were + V-ing) describes actions in progress at a past moment, background actions interrupted by Past Simple, or parallel past activities.',
    relatedLessons: ['F-M07-L03', 'F-M07-L04', 'F-M07-L14'],
    nextLessonId: 'F-M07-L06',
  }),

  // =========================================================================
  // F-M07-L06: Future Forms (will / be going to / present forms for future)
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L06',
    titleEn: 'Future Forms: will, be going to, and Present Forms',
    titleTh: 'รูปแสดงอนาคต: will, be going to และรูปปัจจุบันเพื่ออนาคต',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L01', 'F-M07-L02', 'F-M07-L03'],
    objectives: [
      {
        th: 'แยกแยะความแตกต่างระหว่าง will (การตัดสินใจฉับพลัน/คำสัญญา/การคาดการณ์ทั่วไป) กับ be going to (แผนที่ตั้งใจไว้แล้ว/การคาดการณ์จากหลักฐานตรงหน้า) ได้',
        en: 'Distinguish between will (spontaneous decisions, promises, general predictions) and be going to (prior plans, evidence-based predictions).',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจการใช้ Present Continuous (การนัดหมายแน่นอน) และ Present Simple (ตารางเวลาสาธารณะ) เพื่อสื่อถึงอนาคต',
        en: 'Understand how Present Continuous (fixed arrangements) and Present Simple (timetables) express future time.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้โครงสร้างอนาคตให้เหมาะสมกับบริบทการสื่อสารได้ถูกต้อง',
        en: 'Select the most appropriate future form for different communicative contexts.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'ภาษาอังกฤษไม่มีรูปผันกริยาสำหรับอนาคตโดยตรง แต่ใช้โครงสร้างหลายรูปแบบตามเจตนาของผู้พูด ได้แก่ will + V1 (ตัดสินใจทันที/สัญญา/คาดเดา), be going to + V1 (วางแผนไว้ล่วงหน้า/มีหลักฐานชัดเจน), Present Continuous (นัดหมายแน่นอน) และ Present Simple (ตารางเวลา)',
      en: 'English expresses future time through several constructions rather than verb inflection: will + V1 (spontaneous decisions, promises, opinions), be going to + V1 (prior intentions, present evidence), Present Continuous (fixed arrangements), and Present Simple (timetables).',
      altNoteTh: 'หลัง will และ going to ต้องตามด้วยกริยารูปฐาน (V1) ไม่ผันรูปและไม่เติม -s/-ed',
    },
    concepts: [
      {
        headingTh: '1. will vs be going to ในการตัดสินใจและการคาดการณ์',
        explanationTh: 'หากเพิ่งตัดสินใจในวินาทีที่พูด (เช่น "The phone is ringing. I will answer it.") หรือให้คำมั่นสัญญา ใช้ will แต่หากคิดวางแผนไว้ก่อนพูดแล้ว (เช่น "I am going to buy a bike next month.") ใช้ be going to ส่วนการคาดการณ์: ไม่มีหลักฐานชัดเจนใช้ will (I think it will rain.) แต่ถ้าเห็นเมฆดำมืดอยู่ตรงหน้าใช้ be going to (Look at those clouds! It is going to rain.)',
        whyItMattersTh: 'ช่วยให้สื่อสารความตั้งใจและความมั่นใจในอนาคตได้ตรงตามธรรมชาติของเจ้าของภาษา',
      },
      {
        headingTh: '2. รูปปัจจุบัน (Present Forms) ที่ใช้บอกอนาคต',
        explanationTh: 'Present Continuous ใช้กับนัดหมายส่วนตัวที่จัดเตรียมเวลา/สถานที่ไว้แน่นอนแล้ว (We are having dinner with Maya tonight.) ส่วน Present Simple ใช้กับตารางเวลาที่กำหนดตายตัวโดยองค์กรหรือระบบขนส่ง (The train leaves at 6:30 tomorrow.)',
        whyItMattersTh: 'อธิบายได้ว่าทำไมภาษาอังกฤษจึงพูดถึงอนาคตโดยไม่ใช้คำว่า will ได้บ่อยมาก',
      },
    ],
    rules: [
      {
        ruleTh: 'will + V1 (ปฏิเสธ will not / won’t + V1) ใช้กับการตัดสินใจฉับพลัน คำสัญญา ข้อเสนอ และความเชื่อส่วนตัว (I think...)',
        scopeTh: 'ใช้ได้กับประธานทุกตัวโดยไม่ต้องผัน will',
      },
      {
        ruleTh: 'am/is/are + going to + V1 ใช้กับความตั้งใจที่วางแผนไว้ล่วงหน้า และการคาดการณ์ที่มีหลักฐานเห็นได้ชัดในปัจจุบัน',
        scopeTh: 'ผัน am/is/are ตามประธาน และตามด้วยกริยารูปฐาน',
      },
      {
        ruleTh: 'Present Simple บอกตารางเวลาแน่นอน (schedules) และ Present Continuous บอกการนัดหมายส่วนตัวที่เตรียมไว้แล้ว (arrangements)',
        scopeTh: 'มักมีคำบอกเวลาอนาคตกำกับ เช่น tonight, tomorrow, next week',
      },
    ],
    patterns: [
      {
        formula: 'S + will + V1 | S + am/is/are + going to + V1',
        symbols: [
          { symbol: 'will', meaningTh: 'Modal verb แสดงอนาคต' },
          { symbol: 'be going to', meaningTh: 'โครงสร้างแสดงความตั้งใจหรือแนวโน้มจากหลักฐาน' },
          { symbol: 'V1', meaningTh: 'กริยารูปฐานไม่ผัน' },
        ],
        usageNoteTh: 'ในอนุประโยคเวลาหลัง when, before, after, if ที่พูดถึงอนาคต ให้ใช้ Present Simple แทน will (เช่น When she arrives, we will start.)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I will help you carry that.',
        translationTh: 'ฉันจะช่วยคุณถืออันนั้นเอง (ตัดสินใจช่วยทันที)',
        analysisTh: 'will + V1 (help) แสดงการเสนอตัวช่วยเหลือและตัดสินใจทันทีขณะพูด',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal แสดงอนาคต' },
          { text: 'help', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรม' },
          { text: 'carry', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Bare infinitive' },
          { text: 'that', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ carry' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She is going to study medicine.',
        translationTh: 'เธอตั้งใจจะเรียนแพทยศาสตร์',
        analysisTh: 'be going to แสดงแผนการและความตั้งใจที่คิดไว้ล่วงหน้า',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'going', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'ส่วนหนึ่งของโครงสร้าง going to' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive marker' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'medicine', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Look at those dark clouds! It is going to rain.',
        translationTh: 'ดูเมฆดำเหล่านั้นสิ ฝนกำลังจะตกแล้ว',
        analysisTh: 'มีหลักฐานชัดเจนตรงหน้า (เมฆดำ) จึงใช้ is going to rain',
        tokens: [
          { text: 'Look', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาคำสั่ง' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'those', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner พหูพจน์' },
          { text: 'dark', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์ขยาย clouds' },
          { text: 'clouds', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามหลัก' },
          { text: 'It', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'going', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'โครงสร้าง going to' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive marker' },
          { text: 'rain', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We are flying to Chiang Mai tomorrow.',
        translationTh: 'พวกเราจะบินไปเชียงใหม่พรุ่งนี้ (จองตั๋วแล้ว)',
        analysisTh: 'Present Continuous แสดงการเดินทางที่จัดการนัดหมายไว้แน่นอนแล้ว',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'flying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกปลายทาง' },
          { text: 'Chiang', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Proper Noun' },
          { text: 'Mai', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Proper Noun' },
          { text: 'tomorrow', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกเวลาอนาคต' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The concert starts at seven tonight.',
        translationTh: 'คอนเสิร์ตเริ่มเวลาทุ่มตรงคืนนี้',
        analysisTh: 'Present Simple ใช้กับตารางเวลาที่กำหนดไว้ตายตัวของงานหรือสถานที่',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'concert', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'starts', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Present Simple บอกตารางเวลา' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเวลา' },
          { text: 'seven', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'เวลา' },
          { text: 'tonight', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกเวลาคืนนี้' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคอนาคตด้วย will',
      sentence: 'They will visit Bangkok next week.',
      translationTh: 'พวกเขาจะไปเที่ยวกรุงเทพฯ สัปดาห์หน้า',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron They]] [VP [Modal will] [V visit] [NP [N Bangkok]] [NP [Adj next] [N week]]]]',
    },
    comparisons: [
      {
        structureA: 'will + V1',
        structureB: 'be going to + V1',
        differenceTh: 'will ใช้กับการตัดสินใจทันทีขณะพูด คำสัญญา หรือการคาดเดาจากความเห็น ส่วน be going to ใช้กับแผนที่คิดไว้แล้วหรือการคาดการณ์ที่มีหลักฐานตรงหน้า',
        exampleA: 'I’m thirsty. I’ll get some water. (เพิ่งตัดสินใจ)',
        exampleB: 'I’m going to buy a new desk this weekend. (วางแผนไว้แล้ว)',
      },
    ],
    exceptions: [
      {
        titleTh: 'ห้ามใช้ will หลังคำเชื่อมเวลาในอนาคต (Time Clauses)',
        detailTh: 'ในอนุประโยคที่ขึ้นต้นด้วย when, as soon as, before, after, until แม้ความหมายจะเป็นอนาคต ต้องใช้ Present Simple แทน will',
        example: 'Call me when you arrive. (ไม่ใช่ when you will arrive)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She will goes to the market later.',
        corrected: 'She will go to the market later.',
        whyTh: 'หลัง Modal verb (will) ต้องใช้กริยารูปฐาน go ห้ามเติม -s',
      },
      {
        incorrect: 'I going to call him tonight.',
        corrected: 'I am going to call him tonight.',
        whyTh: 'โครงสร้าง be going to ต้องมี verb to be (am/is/are) เสมอ',
      },
      {
        incorrect: 'When I will finish my work, I will text you.',
        corrected: 'When I finish my work, I will text you.',
        whyTh: 'หลัง when ที่บอกเวลาอนาคตใช้ Present Simple (finish) ไม่ใช้ will',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่เหมาะกับการตัดสินใจฉับพลัน: "Wait, you forgot your umbrella! — Oh, thanks. I ____ take it."',
        options: [
          { id: 'A', text: 'will' },
          { id: 'B', text: 'am going to' },
          { id: 'C', text: 'take' },
          { id: 'D', text: 'took' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ผู้พูดเพิ่งนึกขึ้นได้และตัดสินใจทันทีขณะพูด จึงใช้ will',
        hints: ['การตัดสินใจทันทีขณะพูดใช้ will'],
      },
      {
        promptTh: 'เลือกคำตอบที่เหมาะกับหลักฐานตรงหน้า: "Watch out! That glass ____ fall!"',
        options: [
          { id: 'A', text: 'will' },
          { id: 'B', text: 'is going to' },
          { id: 'C', text: 'falls' },
          { id: 'D', text: 'fell' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เห็นแก้วกำลังจะตกอยู่ตรงหน้า (หลักฐานชัดเจน) จึงใช้ is going to',
        hints: ['มีหลักฐานให้เห็นชัดเจนตรงหน้าใช้ be going to'],
      },
      {
        promptTh: 'เติมคำในช่องว่างสำหรับตารางเวลา: "The plane ____ (depart) at 6:45 a.m. tomorrow."',
        acceptedAnswers: ['departs'],
        explanationTh: 'ตารางการบินเป็นตารางเวลาแน่นอน ใช้ Present Simple (departs)',
        hints: ['ตารางเวลาขนส่งใช้ Present Simple'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "I promise I ____ (not / tell) anyone your secret."',
        acceptedAnswers: ['will not tell', "won't tell"],
        explanationTh: 'คำสัญญา (promise) ใช้ will / won’t + V1',
        hints: ['คำสัญญาใช้ will / won’t'],
      },
      {
        promptTh: 'เติมคำในช่องว่างใน Time Clause: "We will eat dinner as soon as Dad ____ (get) home."',
        acceptedAnswers: ['gets'],
        explanationTh: 'หลัง as soon as ใช้ Present Simple (gets) แทน will get',
        hints: ['หลัง as soon as ห้ามใช้ will และ Dad เป็นเอกพจน์'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้รูปอนาคตสำหรับการนัดหมายส่วนตัวที่เตรียมไว้เรียบร้อยแล้ว?',
        options: [
          { id: 'A', text: 'I am meeting Dr. Somchai at 3 p.m. tomorrow.' },
          { id: 'B', text: 'I think it will snow in Bangkok.' },
          { id: 'C', text: 'I will open the window for you.' },
          { id: 'D', text: 'The train arrives at 9 a.m.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Present Continuous (am meeting) ใช้บอกนัดหมายที่กำหนดเวลา/บุคคลไว้แน่นอนแล้ว',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "We ____ (visit) my grandparents next Sunday; we planned it last week."',
        acceptedAnswers: ['are going to visit', 'are visiting'],
        explanationTh: 'วางแผนไว้ล่วงหน้าแล้วใช้ are going to visit (หรือ are visiting)',
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'Will you come to the party?' },
          { id: 'B', text: 'She won’t forgets her lines.' },
          { id: 'C', text: 'They are going to move next month.' },
          { id: 'D', text: 'The movie starts at eight.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง won’t ต้องใช้กริยารูปฐาน forget ไม่เติม -s',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "I don’t think they ____ (win) the match."',
        acceptedAnswers: ['will win'],
        explanationTh: 'การคาดเดาจากความคิดเห็น (I don’t think...) ใช้ will + V1',
      },
      {
        promptTh: 'ข้อใดใช้ "be going to" ได้เหมาะสมที่สุด?',
        options: [
          { id: 'A', text: 'The doorbell is ringing. I’m going to get it.' },
          { id: 'B', text: 'She bought paint because she is going to paint her room.' },
          { id: 'C', text: 'The museum is going to open at 9 a.m. every day.' },
          { id: 'D', text: 'I promise I’m going to be careful forever.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ซื้อสีมาแล้วแสดงว่ามีแผนเตรียมไว้ล่วงหน้า จึงเหมาะกับ is going to paint',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Before you ____ (leave), please turn off the fan."',
        acceptedAnswers: ['leave'],
        explanationTh: 'หลัง Before ใช้ Present Simple (leave) ไม่ใช้ will leave',
      },
    ],
    assessment: [
      {
        promptTh: 'บทสนทนาใดใช้รูปอนาคตเหมาะสมกับสถานการณ์มากที่สุด?',
        options: [
          { id: 'A', text: 'A: It’s cold in here. — B: I’ll close the window.' },
          { id: 'B', text: 'A: It’s cold in here. — B: I’m closing the window yesterday.' },
          { id: 'C', text: 'A: Look at the black clouds! — B: It starts raining.' },
          { id: 'D', text: 'A: What’s the train schedule? — B: It will leaving at 5.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'การตอบสนองเพื่อช่วยเหลือทันทีขณะพูดใช้ I’ll + V1',
        distractorExplanations: {
          B: 'yesterday ขัดแย้งกับความหมายปัจจุบัน/อนาคต',
          C: 'หลักฐานตรงหน้าใช้ is going to rain',
          D: 'ตารางเวลาใช้ leaves และ will leaving ผิดโครงสร้าง',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ Time Clause เกี่ยวกับอนาคตได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I will call you as soon as I will arrive.' },
          { id: 'B', text: 'I will call you as soon as I arrive.' },
          { id: 'C', text: 'I call you as soon as I will arrive.' },
          { id: 'D', text: 'I called you as soon as I arrive.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ประโยคหลักใช้ will call ส่วนอนุประโยคหลัง as soon as ใช้ Present Simple (arrive)',
        distractorExplanations: {
          A: 'ห้ามใช้ will ในอนุประโยคหลัง as soon as',
          C: 'สลับตำแหน่ง will ผิดฝั่ง',
          D: 'called (อดีต) ขัดแย้งกับ arrive (ปัจจุบัน/อนาคต)',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Present Simple เพื่อบอกอนาคตได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The semester begins next Monday.' },
          { id: 'B', text: 'I begin my homework in five minutes.' },
          { id: 'C', text: 'Maybe it rains tomorrow.' },
          { id: 'D', text: 'She helps me tomorrow.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'วันเปิดภาคเรียนเป็นตารางกำหนดการของสถาบัน จึงใช้ Present Simple (begins) ได้',
        distractorExplanations: {
          B: 'เป็นการตัดสินใจส่วนตัว ไม่ใช่ตารางสาธารณะ',
          C: 'การคาดเดาใช้ will rain',
          D: 'การช่วยส่วนตัวใช้ will help',
        },
      },
      {
        promptTh: 'โครงสร้างประโยคคำถามของ "be going to" ข้อใดถูกต้อง?',
        options: [
          { id: 'A', text: 'Do you going to join the club?' },
          { id: 'B', text: 'Are you going to join the club?' },
          { id: 'C', text: 'Will you going to join the club?' },
          { id: 'D', text: 'Are you go to join the club?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ย้าย verb to be (Are) มาไว้หน้าประธาน you ตามด้วย going to + V1',
        distractorExplanations: {
          A: 'ห้ามใช้ Do กับ going to',
          C: 'ห้ามใช้ Will ซ้อนกับ going to',
          D: 'ต้องใช้ going ไม่ใช่ go',
        },
      },
      {
        promptTh: 'ข้อใดเป็นคำทำนายที่มีหลักฐานเห็นได้ชัดในปัจจุบัน?',
        options: [
          { id: 'A', text: 'In 2050, people will live on Mars.' },
          { id: 'B', text: 'He is running too fast; he is going to fall!' },
          { id: 'C', text: 'I hope you will enjoy the trip.' },
          { id: 'D', text: 'Our flight leaves at midnight.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เห็นว่ากำลังวิ่งเร็วเกินไปอยู่ตรงหน้า จึงคาดการณ์ด้วย is going to fall',
        distractorExplanations: {
          A: 'การคาดเดาอนาคตไกลจากความเห็นใช้ will',
          C: 'คำอวยพร/ความหวังใช้ will',
          D: 'เป็นตารางเวลา ไม่ใช่การทำนายจากหลักฐาน',
        },
      },
      {
        promptTh: 'ข้อใดกล่าวไม่ถูกต้องเกี่ยวกับรูปแสดงอนาคตในภาษาอังกฤษ?',
        options: [
          { id: 'A', text: 'will ใช้ได้กับประธานทุกตัวโดยไม่เติม -s' },
          { id: 'B', text: 'ภาษาอังกฤษมีหลายโครงสร้างสำหรับอนาคตขึ้นอยู่กับเจตนาของผู้พูด' },
          { id: 'C', text: 'หลัง will และ going to ต้องตามด้วยกริยาช่อง 2 เสมอ' },
          { id: 'D', text: 'Present Continuous ใช้บอกนัดหมายที่เตรียมไว้แล้วในอนาคตได้' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง will และ going to ต้องตามด้วยกริยารูปฐาน (V1) ไม่ใช่ช่อง 2',
        distractorExplanations: {
          A: 'ถูกต้อง will ไม่ผันตามประธาน',
          B: 'ถูกต้อง ขึ้นกับเจตนา (ตัดสินใจทันที/วางแผน/ตาราง)',
          D: 'ถูกต้อง เช่น I am meeting him tomorrow.',
        },
      },
    ],
    summary: [
      'will + V1 ใช้กับการตัดสินใจทันทีขณะพูด คำสัญญา และความเห็นคาดการณ์ทั่วไป',
      'be going to + V1 ใช้กับแผนที่ตั้งใจไว้ก่อนแล้ว และการคาดการณ์ที่มีหลักฐานชัดเจนตรงหน้า',
      'Present Continuous ใช้กับนัดหมายส่วนตัวที่เตรียมไว้แล้ว ส่วน Present Simple ใช้กับตารางเวลาแน่นอนและหลังคำเชื่อมเวลา (when, before, as soon as)',
    ],
    summaryEn: 'English expresses future time using will (spontaneous decisions/promises), be going to (plans/evidence), Present Continuous (arrangements), and Present Simple (timetables/time clauses).',
    relatedLessons: ['F-M07-L01', 'F-M07-L02', 'F-M07-L03'],
    nextLessonId: 'F-M07-L07',
  }),

  // =========================================================================
  // F-M07-L07: Present Perfect
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L07',
    titleEn: 'Present Perfect',
    titleTh: 'รูปปัจจุบันกาลสมบูรณ์ (Present Perfect)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 18,
    prerequisites: ['F-M07-L04'],
    objectives: [
      {
        th: 'เข้าใจความหมายแกนกลางของ Present Perfect ว่าเป็นการเชื่อมโยงอดีตเข้ากับปัจจุบัน',
        en: 'Understand the core meaning of Present Perfect as connecting past actions to the present.',
        bloom: 'recognition',
      },
      {
        th: 'สร้างประโยคบอกเล่า ปฏิเสธ และคำถามด้วย have/has + V3 (Past Participle) ได้ถูกต้อง',
        en: 'Form affirmative, negative, and interrogative sentences using have/has + past participle (V3).',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ Present Perfect คู่กับคำบอกเวลาที่พบบ่อย (just, already, yet, ever, never, since, for) และแยกจาก Past Simple ได้',
        en: 'Use Present Perfect with just, already, yet, ever, never, since, and for, and distinguish it from Past Simple.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Present Perfect ใช้โครงสร้าง have/has + V3 (Past Participle) เพื่อกล่าวถึงเหตุการณ์ที่เกิดในอดีตแต่ยังส่งผลหรือเชื่อมโยงถึงปัจจุบัน ประสบการณ์ชีวิตที่ไม่ระบุเวลาเจาะจง หรือสิ่งที่เริ่มในอดีตและดำเนินมาถึงปัจจุบัน',
      en: 'The Present Perfect (have/has + past participle) connects the past to the present, expressing life experiences without a specific past time, recent events with present results, or states continuing up to now.',
      altNoteTh: 'ห้ามใช้ Present Perfect ร่วมกับคำบอกเวลาอดีตที่จบสิ้นไปแล้ว เช่น yesterday หรือ last year',
    },
    concepts: [
      {
        headingTh: '1. สามบริบทหลักของ Present Perfect',
        explanationTh: '(1) ประสบการณ์ชีวิตถึงปัจจุบัน (เช่น Have you ever visited Japan?) (2) เหตุการณ์ที่เพิ่งจบหรือมีผลต่อปัจจุบัน (เช่น I have lost my key. จึงยังเข้าบ้านไม่ได้ตอนนี้) และ (3) สภาวะที่เริ่มในอดีตและยังเป็นอยู่จนถึงตอนนี้ (เช่น She has lived here for five years.)',
        whyItMattersTh: 'ทำให้เห็นภาพรวมว่าทุกการใช้ของ Present Perfect ล้วนมีสะพานเชื่อมมาถึง "ตอนนี้" เสมอ',
      },
      {
        headingTh: '2. คำสัญญาณประจำ Tense: already, yet, just, since, for',
        explanationTh: 'just (เพิ่งจะ) และ already (เรียบร้อยแล้ว) มักวางระหว่าง have/has กับ V3 ในบอกเล่า; yet (หรือยัง/ยังเลย) วางท้ายประโยคคำถามและปฏิเสธ; ส่วน since + จุดเริ่มต้นเวลา (since 2020) และ for + ช่วงระยะเวลา (for three years)',
        whyItMattersTh: 'ช่วยให้ใช้คำวิเศษณ์และบุพบทบอกเวลาคู่กับ Present Perfect ได้ถูกต้องตามตำแหน่งและความหมาย',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ has + V3 กับประธานเอกพจน์ (He, She, It) และ have + V3 กับประธาน I, You, We, They และพหูพจน์',
        scopeTh: 'รูปปฏิเสธใช้ hasn’t/haven’t + V3 และคำถามใช้ Has/Have + S + V3?',
      },
      {
        ruleTh: 'since ใช้ตามด้วยจุดเริ่มต้นของเวลา (since Monday, since 2018) ส่วน for ใช้ตามด้วยความยาวของเวลา (for two hours, for ten years)',
        scopeTh: 'ใช้บอกระยะเวลาต่อเนื่องจนถึงปัจจุบัน',
      },
      {
        ruleTh: 'ห้ามใช้ Present Perfect กับคำบอกเวลาอดีตที่ปิดจบไปแล้วอย่าง yesterday, last week, in 2015, two days ago (ต้องใช้ Past Simple)',
        scopeTh: 'เกณฑ์แยก Present Perfect ออกจาก Past Simple',
      },
    ],
    patterns: [
      {
        formula: 'S + have/has + (already/just/never) + V3 + (since/for ...)',
        symbols: [
          { symbol: 'have/has', meaningTh: 'กริยาช่วยผันตามประธาน (Present)' },
          { symbol: 'V3', meaningTh: 'Past Participle (เช่น studied, seen, gone)' },
        ],
        usageNoteTh: 'yet ใช้ในประโยคปฏิเสธและคำถามโดยวางไว้ท้ายประโยค: Have you finished yet? / I haven’t finished yet.',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I have studied English for three years.',
        translationTh: 'ฉันเรียนภาษาอังกฤษมาเป็นเวลาสามปีแล้ว',
        analysisTh: 'เริ่มเรียนเมื่อสามปีก่อนและยังเชื่อมโยงมาถึงปัจจุบัน ใช้ have + V3 (studied) + for',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'studied', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 3' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'three', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ตัวเลขบอกจำนวน' },
          { text: 'years', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามพหูพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She has just finished her lunch.',
        translationTh: 'เธอเพิ่งจะทานมื้อเที่ยงเสร็จ',
        analysisTh: 'just วางระหว่างกริยาช่วย has และ V3 (finished)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยเอกพจน์' },
          { text: 'just', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'กริยาวิเศษณ์บอกเพิ่งเสร็จ' },
          { text: 'finished', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 3' },
          { text: 'her', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'lunch', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They have never seen snow.',
        translationTh: 'พวกเขาไม่เคยเห็นหิมะมาก่อนเลย',
        analysisTh: 'ประสบการณ์ชีวิตตั้งแต่อดีตจนถึงตอนนี้ ใช้ never วางหน้า V3 (seen)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'never', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'บอกความหมายปฏิเสธ (ไม่เคย)' },
          { text: 'seen', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ see' },
          { text: 'snow', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He has lived here since 2020.',
        translationTh: 'เขาอาศัยอยู่ที่นี่มาตั้งแต่ปี 2020',
        analysisTh: 'since + ปี ค.ศ. บอกจุดเริ่มต้นของสภาวะที่ยังดำเนินอยู่ถึงปัจจุบัน',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'lived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 3' },
          { text: 'here', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกสถานที่' },
          { text: 'since', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกจุดเริ่มต้นเวลา' },
          { text: '2020', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'ปี ค.ศ. จุดเริ่มต้น' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Have you read that book yet?',
        translationTh: 'คุณอ่านหนังสือเล่มนั้นแล้วหรือยัง?',
        analysisTh: 'ประโยคคำถามขึ้นต้นด้วย Have + ประธาน + V3 (read) และลงท้ายด้วย yet',
        tokens: [
          { text: 'Have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยหน้าประโยคคำถาม' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'read', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ read (ออกเสียง เรด)' },
          { text: 'that', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'yet', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'วางท้ายคำถาม' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Present Perfect พร้อมคำบอกระยะเวลา',
      sentence: 'He has lived here since 2020.',
      translationTh: 'เขาอาศัยอยู่ที่นี่มาตั้งแต่ปี 2020',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron He]] [VP [Aux has] [V lived] [AdvP [Adv here]] [PP [P since] [NP [N 2020]]]]]',
    },
    comparisons: [
      {
        structureA: 'Present Perfect (have/has + V3)',
        structureB: 'Past Simple (V2)',
        differenceTh: 'Present Perfect ไม่ระบุเวลาที่จบในอดีตเพราะเน้นผลหรือประสบการณ์ถึงปัจจุบัน ส่วน Past Simple ใช้เมื่อมีเวลาอดีตที่จบไปแล้วชัดเจน',
        exampleA: 'I have visited Paris twice. (ประสบการณ์ถึงตอนนี้)',
        exampleB: 'I visited Paris in 2019. (ระบุปีอดีตชัดเจน)',
      },
    ],
    exceptions: [
      {
        titleTh: 'ความแตกต่างระหว่าง has gone to กับ has been to',
        detailTh: 'has gone to หมายถึงเดินทางไปแล้วและตอนนี้ยังไม่กลับมา ส่วน has been to หมายถึงเคยไปมาแล้วและตอนนี้กลับมาแล้ว',
        example: 'She has gone to Japan. (ยังอยู่ที่ญี่ปุ่น) vs She has been to Japan. (เคยไปมาแล้ว)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I have seen that movie yesterday.',
        corrected: 'I saw that movie yesterday.',
        whyTh: 'yesterday เป็นเวลาอดีตที่จบแล้ว ห้ามใช้คู่กับ Present Perfect ต้องใช้ Past Simple',
      },
      {
        incorrect: 'She has lived in Bangkok since five years.',
        corrected: 'She has lived in Bangkok for five years.',
        whyTh: 'five years เป็นความยาวของช่วงเวลา ต้องใช้ for ไม่ใช่ since',
      },
      {
        incorrect: 'He hasn’t finished his homework already.',
        corrected: 'He hasn’t finished his homework yet.',
        whyTh: 'ในประโยคปฏิเสธต้องใช้ yet ท้ายประโยค ไม่ใช้ already',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "We have known each other ____ 2018."',
        options: [
          { id: 'A', text: 'for' },
          { id: 'B', text: 'since' },
          { id: 'C', text: 'ago' },
          { id: 'D', text: 'during' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '2018 เป็นจุดเริ่มต้นของเวลา จึงใช้ since',
        hints: ['จุดเริ่มต้นของเวลาใช้ since ส่วนจำนวนปีใช้ for'],
      },
      {
        promptTh: 'เติมรูป V3 ที่ถูกต้อง: "Have you ever ____ (eat) durian?"',
        acceptedAnswers: ['eaten'],
        explanationTh: 'กริยาช่อง 3 ของ eat คือ eaten',
        hints: ['eat - ate - ____'],
      },
      {
        promptTh: 'เลือกประโยคที่ใช้ Present Perfect ถูกต้อง',
        options: [
          { id: 'A', text: 'She has already wrote the email.' },
          { id: 'B', text: 'She have already written the email.' },
          { id: 'C', text: 'She has already written the email.' },
          { id: 'D', text: 'She already written the email.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'She ใช้ has และ V3 ของ write คือ written',
        hints: ['ตรวจสอบทั้งกริยาช่วย has/have และรูป V3'],
      },
      {
        promptTh: 'เติมคำบอกเวลาท้ายประโยคปฏิเสธ: "I haven’t packed my bag ____."',
        acceptedAnswers: ['yet'],
        explanationTh: 'yet ใช้ท้ายประโยคปฏิเสธและคำถามใน Present Perfect',
        hints: ['คำที่แปลว่า "ยังเลย" วางท้ายประโยคปฏิเสธ'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Tom ____ (be) sick for three days."',
        acceptedAnswers: ['has been'],
        explanationTh: 'Tom เป็นเอกพจน์ ใช้ has + V3 ของ be คือ been',
        hints: ['V3 ของ be คือ been'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลัก Present Perfect vs Past Simple',
        options: [
          { id: 'A', text: 'They have arrived two hours ago.' },
          { id: 'B', text: 'They arrived two hours ago.' },
          { id: 'C', text: 'They have arrive two hours ago.' },
          { id: 'D', text: 'They has arrived yesterday.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'two hours ago เป็นเวลาอดีตที่จบแล้ว ต้องใช้ Past Simple (arrived)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "My parents ____ (not / return) from Chiang Mai yet."',
        acceptedAnswers: ['have not returned', "haven't returned"],
        explanationTh: 'My parents เป็นพหูพจน์ ใช้ have not returned',
      },
      {
        promptTh: 'ข้อใดใช้ been / gone ได้ถูกต้องตามความหมาย?',
        options: [
          { id: 'A', text: 'Nida isn’t here; she has gone to the bank.' },
          { id: 'B', text: 'Nida isn’t here; she has been to the bank.' },
          { id: 'C', text: 'I have gone to Phuket three times in my life.' },
          { id: 'D', text: 'Have you ever gone to London?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Nida ไม่อยู่ที่นี่เพราะไปธนาคารแล้วยังไม่กลับมา จึงใช้ has gone to',
      },
      {
        promptTh: 'เติมคำเชื่อมเวลา: "He has worked at this company ____ ten years."',
        acceptedAnswers: ['for'],
        explanationTh: 'ten years เป็นช่วงระยะเวลา จึงใช้ for',
      },
      {
        promptTh: 'ข้อใดใช้ตำแหน่งของคำว่า "just" ถูกต้อง?',
        options: [
          { id: 'A', text: 'The train just has left.' },
          { id: 'B', text: 'The train has just left.' },
          { id: 'C', text: 'The train has left just.' },
          { id: 'D', text: 'Just the train has left.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'just วางระหว่างกริยาช่วย has และกริยาช่อง 3 (left)',
      },
      {
        promptTh: 'เติมรูปกริยา: "How many books ____ she ____ (read) this month?"',
        acceptedAnswers: ['has, read', 'has / read'],
        explanationTh: 'this month ยังไม่จบลง และประธานคือ she จึงใช้ has + read (V3)',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ Present Perfect ได้ถูกต้องสมบูรณ์?',
        options: [
          { id: 'A', text: 'I have met him last Tuesday.' },
          { id: 'B', text: 'She has been a teacher since five years.' },
          { id: 'C', text: 'We have already booked the tickets.' },
          { id: 'D', text: 'Did you have finished your lunch yet?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'have already booked ใช้โครงสร้าง Present Perfect และตำแหน่ง already ถูกต้อง',
        distractorExplanations: {
          A: 'last Tuesday เป็นเวลาอดีตที่จบแล้ว ต้องใช้ met (Past Simple)',
          B: 'five years เป็นระยะเวลา ต้องใช้ for ไม่ใช่ since',
          D: 'ห้ามใช้ Did ร่วมกับ have finished',
        },
      },
      {
        promptTh: 'ความหมายของ "I have lost my wallet." ต่างจาก "I lost my wallet yesterday." อย่างไร?',
        options: [
          { id: 'A', text: 'ประโยคแรกเน้นผลในปัจจุบันว่าตอนนี้ยังหาไม่เจอ ประโยคหลังเล่าเหตุการณ์เมื่อวาน' },
          { id: 'B', text: 'ประโยคแรกหมายถึงทำหายในอนาคต' },
          { id: 'C', text: 'ประโยคหลังหมายถึงตอนนี้เจอแล้วแน่นอน' },
          { id: 'D', text: 'ทั้งสองประโยคใช้แทนกันได้ทุกกรณีแม้มี yesterday' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Present Perfect สื่อผลที่ยังคงอยู่ถึงปัจจุบัน ส่วน Past Simple + yesterday เล่าเรื่องที่เกิดเมื่อวาน',
        distractorExplanations: {
          B: 'Present Perfect ไม่ใช่เรื่องอนาคต',
          C: 'Past Simple ไม่ได้การันตีว่าเจอแล้วหรือไม่',
          D: 'เมื่อมี yesterday ห้ามใช้ Present Perfect',
        },
      },
      {
        promptTh: 'ข้อใดใช้ since และ for ถูกต้องทั้งคู่?',
        options: [
          { id: 'A', text: 'since two weeks / for Monday' },
          { id: 'B', text: 'since 9 a.m. / for three hours' },
          { id: 'C', text: 'since a long time / for last year' },
          { id: 'D', text: 'since ten minutes / for yesterday' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '9 a.m. เป็นจุดเริ่มต้นเวลา (ใช้ since) และ three hours เป็นระยะเวลา (ใช้ for)',
        distractorExplanations: {
          A: 'สลับกัน: two weeks ใช้ for, Monday ใช้ since',
          C: 'a long time ใช้ for, last year ใช้ since',
          D: 'ten minutes ใช้ for, yesterday ใช้ since',
        },
      },
      {
        promptTh: 'คำถามใดใช้ถามประสบการณ์ชีวิตได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Have you ever rode a horse?' },
          { id: 'B', text: 'Have you ever ridden a horse?' },
          { id: 'C', text: 'Did you ever ridden a horse?' },
          { id: 'D', text: 'Are you ever ridden a horse?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ride - rode - ridden ดังนั้น Have + you + ever + ridden จึงถูกต้อง',
        distractorExplanations: {
          A: 'rode เป็น V2 ไม่ใช่ V3',
          C: 'ไม่ใช้ Did กับ ridden',
          D: 'ไม่ใช้ Are กับความหมายประสบการณ์นี้',
        },
      },
      {
        promptTh: 'หากคุณโทรหาเพื่อนแล้วแม่ของเพื่อนบอกว่า "He’s not at home. He ____ to the gym." ควรเติมข้อใด?',
        options: [
          { id: 'A', text: 'has been' },
          { id: 'B', text: 'has gone' },
          { id: 'C', text: 'have gone' },
          { id: 'D', text: 'is went' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ไม่อยู่บ้านเพราะออกไปแล้วและยังไม่กลับมา ใช้ has gone',
        distractorExplanations: {
          A: 'has been หมายถึงไปแล้วกลับมาแล้ว',
          C: 'He ต้องใช้ has ไม่ใช่ have',
          D: 'is went ผิดโครงสร้าง',
        },
      },
      {
        promptTh: 'ข้อใดเป็นคำตอบปฏิเสธที่ถูกต้องสำหรับ "Has Maya sent the file yet?"',
        options: [
          { id: 'A', text: 'No, she hasn’t sent it yet.' },
          { id: 'B', text: 'No, she didn’t sent it yet.' },
          { id: 'C', text: 'No, she hasn’t send it already.' },
          { id: 'D', text: 'No, she haven’t sent it yet.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'she ใช้ hasn’t + sent (V3) + yet ท้ายประโยค',
        distractorExplanations: {
          B: 'didn’t ต้องตามด้วย V1 ไม่ใช่ sent',
          C: 'hasn’t ต้องตามด้วย sent และไม่ใช้ already ในปฏิเสธ',
          D: 'she ต้องใช้ hasn’t ไม่ใช่ haven’t',
        },
      },
    ],
    summary: [
      'Present Perfect (have/has + V3) เชื่อมอดีตเข้ากับปัจจุบัน ทั้งประสบการณ์ ผลลัพธ์ และความต่อเนื่องถึงตอนนี้',
      'since + จุดเริ่มต้นเวลา (since 2020) ส่วน for + ช่วงระยะเวลา (for 3 years)',
      'ห้ามใช้ Present Perfect กับคำบอกเวลาอดีตที่จบแล้วอย่าง yesterday หรือ last year',
    ],
    summaryEn: 'Present Perfect (have/has + V3) links past events to the present, pairing with since/for/just/already/yet and never with finished past time markers like yesterday.',
    relatedLessons: ['F-M07-L04', 'F-M07-L08', 'F-M07-L14'],
    nextLessonId: 'F-M07-L08',
  }),

  // =========================================================================
  // F-M07-L08: Present Perfect Continuous
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L08',
    titleEn: 'Present Perfect Continuous',
    titleTh: 'รูปปัจจุบันกาลสมบูรณ์แบบกำลังดำเนิน (Present Perfect Continuous)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L03', 'F-M07-L07'],
    objectives: [
      {
        th: 'เข้าใจโครงสร้าง have/has + been + V-ing เพื่อเน้นระยะเวลาหรือความต่อเนื่องของการกระทำจากอดีตจนถึงปัจจุบัน',
        en: 'Understand the structure have/has + been + V-ing to emphasize the duration or ongoing activity from past to present.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะความแตกต่างระหว่าง Present Perfect (เน้นผลลัพธ์/จำนวนครั้ง) กับ Present Perfect Continuous (เน้นกระบวนการ/ระยะเวลา) ได้',
        en: 'Distinguish between Present Perfect (result/quantity) and Present Perfect Continuous (ongoing activity/duration).',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ Present Perfect Continuous ตอบคำถาม How long...? และอธิบายหลักฐานที่เห็นในปัจจุบันได้',
        en: 'Use Present Perfect Continuous to answer How long...? questions and explain visible present evidence.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Present Perfect Continuous ใช้โครงสร้าง have/has + been + V-ing เพื่อเน้นความต่อเนื่องหรือระยะเวลาของการกระทำที่เริ่มในอดีตและดำเนินเรื่อยมาจนถึงปัจจุบัน (และอาจดำเนินต่อไป) รวมถึงใช้อธิบายร่องรอยหรือผลที่เพิ่งเกิดขึ้นสด ๆ ร้อน ๆ',
      en: 'The Present Perfect Continuous (have/has + been + V-ing) emphasizes the duration or ongoing nature of an action that started in the past and continues up to now, or explains recent visible evidence.',
      altNoteTh: 'กริยา Stative Verbs เช่น know, own, like ไม่ใช้รูป Continuous จึงให้ใช้ Present Perfect (have known) แทน',
    },
    concepts: [
      {
        headingTh: '1. เน้นระยะเวลาและความต่อเนื่อง (Duration & Activity)',
        explanationTh: 'เมื่อต้องการเน้นว่าทำกิจกรรมนั้นมานานแค่ไหนแล้ว (มักใช้กับ How long, for, since, all day) เช่น "I have been studying for two hours." จะให้ความรู้สึกว่ากำลังนั่งทำกิจกรรมนั้นต่อเนื่องมาจนถึงวินาทีนี้',
        whyItMattersTh: 'ช่วยให้แยกแยะได้ว่าเมื่อใดควรเน้น "ตัวกิจกรรมและเวลาที่เสียไป" กับเมื่อใดควรเน้น "ชิ้นงานที่เสร็จแล้ว"',
      },
      {
        headingTh: '2. ร่องรอยที่เพิ่งหยุดสด ๆ ร้อน ๆ (Visible Present Evidence)',
        explanationTh: 'แม้การกระทำเพิ่งหยุดลงก่อนพูดไม่นาน แต่ยังเห็นร่องรอยอยู่ตรงหน้า เช่น ถนนเปียก ("It has been raining.") หรือหน้าแดงเหนื่อยหอบ ("Have you been running?") ก็นิยมใช้ Present Perfect Continuous',
        whyItMattersTh: 'เป็นวิธีอธิบายสาเหตุของสิ่งที่เห็นในปัจจุบันได้อย่างเป็นธรรมชาติ',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้าง: S + have/has + been + V-ing (ปฏิเสธ: haven’t/hasn’t + been + V-ing; คำถาม: Have/Has + S + been + V-ing?)',
        scopeTh: 'ใช้ได้กับกริยาแสดงการกระทำ (Dynamic Verbs)',
      },
      {
        ruleTh: 'ใช้ Present Perfect Simple แทนเมื่อมี Stative Verb (เช่น I have known him for years.) หรือเมื่อระบุจำนวนครั้ง/ปริมาณงานที่สำเร็จ (เช่น I have written three pages.)',
        scopeTh: 'เกณฑ์เลือกใช้ระหว่าง Perfect Simple และ Perfect Continuous',
      },
    ],
    patterns: [
      {
        formula: 'S + have/has + been + V-ing + (for/since ...)',
        symbols: [
          { symbol: 'have/has', meaningTh: 'กริยาช่วยผันตามประธาน' },
          { symbol: 'been', meaningTh: 'V3 ของ be เชื่อม Perfect กับ Continuous' },
          { symbol: 'V-ing', meaningTh: 'กริยาหลักแสดงความต่อเนื่อง' },
        ],
        usageNoteTh: 'คำถามที่พบบ่อย: How long have you been + V-ing...?',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I have been studying for two hours.',
        translationTh: 'ฉันเรียนต่อเนื่องมาเป็นเวลาสองชั่วโมงแล้ว',
        analysisTh: 'เน้นความต่อเนื่องและระยะเวลา (for two hours) ของการเรียนจนถึงตอนนี้',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยเชื่อม Continuous' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ตัวเลข' },
          { text: 'hours', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามพหูพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'It has been raining all morning.',
        translationTh: 'ฝนตกต่อเนื่องมาตลอดทั้งเช้าแล้ว',
        analysisTh: 'has been raining + all morning เน้นว่าฝนตกไม่หยุดตั้งแต่เช้าจนถึงตอนนี้',
        tokens: [
          { text: 'It', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยเอกพจน์' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'raining', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'all', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'morning', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'ช่วงเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She has been waiting since noon.',
        translationTh: 'เธอรอมาตั้งแต่เที่ยงแล้ว',
        analysisTh: 'since noon บอกจุดเริ่มต้นและยังรออยู่จนถึงปัจจุบัน',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'waiting', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'since', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกจุดเริ่มต้น' },
          { text: 'noon', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'เวลาเที่ยงวัน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They have been practicing for the concert.',
        translationTh: 'พวกเขาฝึกซ้อมอย่างต่อเนื่องเพื่องานคอนเสิร์ต',
        analysisTh: 'เน้นกิจกรรมที่ทำต่อเนื่องในช่วงที่ผ่านมาจนถึงปัจจุบัน',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'practicing', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกจุดประสงค์' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'concert', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามหลัก' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Have you been running in the park?',
        translationTh: 'คุณเพิ่งไปวิ่งในสวนมาใช่ไหม? (เห็นเหงื่อท่วม)',
        analysisTh: 'คำถามที่เกิดจากการเห็นหลักฐานปัจจุบัน (เช่น เหนื่อยหอบ/เหงื่อออก)',
        tokens: [
          { text: 'Have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยหน้าคำถาม' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'running', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกสถานที่' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'park', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามหลัก' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Present Perfect Continuous',
      sentence: 'She has been waiting since noon.',
      translationTh: 'เธอรอมาตั้งแต่เที่ยงแล้ว',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [Aux has] [Aux been] [V waiting] [PP [P since] [NP [N noon]]]]]',
    },
    comparisons: [
      {
        structureA: 'Present Perfect Continuous (have been V-ing)',
        structureB: 'Present Perfect Simple (have + V3)',
        differenceTh: 'Perfect Continuous เน้นระยะเวลาและความต่อเนื่องของกิจกรรม (How long?) ส่วน Perfect Simple เน้นผลสำเร็จหรือจำนวนครั้ง (How many?) และใช้กับ Stative Verbs',
        exampleA: 'I have been reading this book for an hour. (เน้นเวลาที่อ่าน)',
        exampleB: 'I have read three chapters today. (เน้นจำนวนที่อ่านจบ)',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา live และ work ใช้ได้ทั้งสองรูปในความหมายใกล้เคียงกัน',
        detailTh: 'สำหรับกริยาที่บอกการอยู่อาศัยหรือทำงานระยะยาวอย่าง live และ work สามารถใช้ได้ทั้ง Present Perfect และ Present Perfect Continuous โดยความหมายแทบไม่ต่างกัน',
        example: 'I have lived here for 5 years. / I have been living here for 5 years.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I have been knowing him for ten years.',
        corrected: 'I have known him for ten years.',
        whyTh: 'know เป็น Stative Verb ไม่ใช้ในรูป Continuous จึงต้องใช้ Present Perfect Simple',
      },
      {
        incorrect: 'She has waiting for the bus since 8 a.m.',
        corrected: 'She has been waiting for the bus since 8 a.m.',
        whyTh: 'ห้ามลืมคำว่า been ระหว่าง has และ V-ing',
      },
      {
        incorrect: 'He has been writing three emails this morning.',
        corrected: 'He has written three emails this morning.',
        whyTh: 'เมื่อระบุจำนวนผลลัพธ์ที่ทำเสร็จแล้ว (three emails) ให้ใช้ Present Perfect Simple',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Your eyes are red! ____ you ____?"',
        options: [
          { id: 'A', text: 'Have / been crying' },
          { id: 'B', text: 'Has / been crying' },
          { id: 'C', text: 'Are / been crying' },
          { id: 'D', text: 'Did / been crying' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เห็นหลักฐานตาแดงในปัจจุบัน ประธาน you จึงถามว่า Have you been crying?',
        hints: ['you ใช้ Have + been + V-ing'],
      },
      {
        promptTh: 'เติมกริยาในช่องว่าง: "How long ____ Tom ____ (learn) Japanese?"',
        acceptedAnswers: ['has, been learning', 'has / been learning'],
        explanationTh: 'ถามระยะเวลาการเรียนที่ต่อเนื่องมาถึงตอนนี้ ประธาน Tom ใช้ has been learning',
        hints: ['Tom เป็นเอกพจน์ใช้ has + been + V-ing'],
      },
      {
        promptTh: 'ข้อใดต้องใช้ Present Perfect Simple แทน Present Perfect Continuous?',
        options: [
          { id: 'A', text: 'I ____ (wait) for an hour.' },
          { id: 'B', text: 'She ____ (own) this shop since 2015.' },
          { id: 'C', text: 'They ____ (play) tennis all afternoon.' },
          { id: 'D', text: 'It ____ (snow) since morning.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'own เป็น Stative Verb ไม่ใช้รูป -ing จึงใช้ has owned',
        hints: ['มองหากริยาที่บอกสภาวะไม่ใช่การกระทำ'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "We ____ (clean) the house all morning, and we’re still not done."',
        acceptedAnswers: ['have been cleaning'],
        explanationTh: 'ทำต่อเนื่องมาทั้งเช้าและยังไม่เสร็จ ใช้ have been cleaning',
        hints: ['We ใช้ have + been + V-ing'],
      },
      {
        promptTh: 'เลือกประโยคที่เน้น "จำนวนผลลัพธ์" ได้ถูกต้อง',
        options: [
          { id: 'A', text: 'She has been baking four cakes.' },
          { id: 'B', text: 'She has baked four cakes.' },
          { id: 'C', text: 'She have baked four cakes.' },
          { id: 'D', text: 'She has been bake four cakes.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ระบุจำนวนชิ้นที่เสร็จแล้ว (four cakes) ใช้ Present Perfect Simple (has baked)',
        hints: ['ระบุจำนวนผลลัพธ์ที่ทำเสร็จใช้ has/have + V3'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมคำในช่องว่าง: "Sorry I’m late. ____ you ____ (wait) long?"',
        acceptedAnswers: ['Have, been waiting', 'Have / been waiting'],
        explanationTh: 'ถามระยะเวลาที่รอมาถึงตอนนี้ ใช้ Have you been waiting',
      },
      {
        promptTh: 'ประโยคใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'They have been arguing for twenty minutes.' },
          { id: 'B', text: 'She has been believing in ghosts since childhood.' },
          { id: 'C', text: 'I have been trying to call you all day.' },
          { id: 'D', text: 'He has been working out at the gym.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'believe เป็น Stative Verb ไม่ใช้รูป -ing (ต้องใช้ has believed)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "The ground is wet because it ____ (rain)."',
        acceptedAnswers: ['has been raining'],
        explanationTh: 'อธิบายหลักฐานที่เห็นในปัจจุบัน (พื้นเปียก) ใช้ has been raining',
      },
      {
        promptTh: 'เติมคำในช่องว่าง (เลือกใช้ Simple หรือ Continuous): "I ____ (read) 50 pages of this novel so far."',
        acceptedAnswers: ['have read'],
        explanationTh: 'ระบุจำนวนหน้าที่อ่านจบแล้ว (50 pages) ใช้ Present Perfect Simple (have read)',
      },
      {
        promptTh: 'ข้อใดใช้โครงสร้าง Present Perfect Continuous ถูกต้อง?',
        options: [
          { id: 'A', text: 'She has been sleep since 10 p.m.' },
          { id: 'B', text: 'She has been sleeping since 10 p.m.' },
          { id: 'C', text: 'She is been sleeping since 10 p.m.' },
          { id: 'D', text: 'She has sleeping since 10 p.m.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'โครงสร้างที่ถูกต้องคือ has + been + sleeping',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "They ____ (not / feel) well recently."',
        acceptedAnswers: ['have not been feeling', "haven't been feeling"],
        explanationTh: 'feel สามารถใช้ในรูป Continuous เพื่อบอกอาการช่วงนี้ได้: haven’t been feeling',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Present Perfect Continuous ได้ถูกต้องและเหมาะสมที่สุด?',
        options: [
          { id: 'A', text: 'I have been having this watch for five years.' },
          { id: 'B', text: 'She has been painting the room; look at the paint on her hands!' },
          { id: 'C', text: 'He has been visiting Japan three times.' },
          { id: 'D', text: 'We have been finished our dinner.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มีร่องรอยสีติดมือเป็นหลักฐานของกิจกรรมที่ทำต่อเนื่องมาจนถึงเมื่อครู่ ใช้ has been painting ได้ถูกต้อง',
        distractorExplanations: {
          A: 'have ที่แปลว่าครอบครองเป็น Stative Verb ต้องใช้ have had',
          C: 'ระบุจำนวนครั้ง (three times) ใช้ has visited',
          D: 'been finished ไม่ใช่ Continuous และความหมายผิด',
        },
      },
      {
        promptTh: 'ความแตกต่างระหว่าง "She has been writing a report." กับ "She has written a report." คือข้อใด?',
        options: [
          { id: 'A', text: 'ประโยคแรกเน้นว่าทำต่อเนื่องอยู่ (อาจยังไม่เสร็จ) ประโยคหลังเน้นว่าเขียนเสร็จเรียบร้อยแล้ว' },
          { id: 'B', text: 'ประโยคแรกเป็นอดีตที่จบแล้ว ประโยคหลังเป็นอนาคต' },
          { id: 'C', text: 'ทั้งสองประโยคผิดไวยากรณ์' },
          { id: 'D', text: 'ประโยคหลังเน้นระยะเวลาที่เสียไปมากกว่า' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Perfect Continuous เน้นตัวกิจกรรมที่ดำเนินอยู่ ส่วน Perfect Simple เน้นผลสำเร็จของงาน',
        distractorExplanations: {
          B: 'ทั้งคู่เชื่อมโยงถึงปัจจุบัน',
          C: 'ทั้งคู่ถูกต้องตามไวยากรณ์',
          D: 'ประโยคแรกต่างหากที่เน้นระยะเวลาและความต่อเนื่อง',
        },
      },
      {
        promptTh: 'ประโยคใดต้องใช้ Present Perfect Simple เท่านั้น?',
        options: [
          { id: 'A', text: 'I ____ (know) my best friend since kindergarten.' },
          { id: 'B', text: 'He ____ (jog) in the park for 40 minutes.' },
          { id: 'C', text: 'They ____ (chat) online all evening.' },
          { id: 'D', text: 'She ____ (cook) dinner since 5 p.m.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'know เป็น Stative Verb จึงใช้ได้เฉพาะ have known เท่านั้น',
        distractorExplanations: {
          B: 'jog ใช้ has been jogging ได้',
          C: 'chat ใช้ have been chatting ได้',
          D: 'cook ใช้ has been cooking ได้',
        },
      },
      {
        promptTh: 'ข้อใดเป็นคำถามที่ถูกต้องเมื่ออยากทราบว่าเพื่อนรอมานานแค่ไหนแล้ว?',
        options: [
          { id: 'A', text: 'How long are you waiting?' },
          { id: 'B', text: 'How long have you been waiting?' },
          { id: 'C', text: 'How long did you been waiting?' },
          { id: 'D', text: 'How long has you been waiting?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ถามระยะเวลาจากอดีตถึงปัจจุบันใช้ How long have you been waiting?',
        distractorExplanations: {
          A: 'are waiting ไม่สื่อถึงระยะเวลาจากอดีตถึงปัจจุบัน',
          C: 'ไม่ใช้ did ร่วมกับ been waiting',
          D: 'you ใช้กับ have ไม่ใช่ has',
        },
      },
      {
        promptTh: 'เติมคำให้สมบูรณ์: "Tom looks exhausted because he ____ (work) since 6 a.m."',
        options: [
          { id: 'A', text: 'is working' },
          { id: 'B', text: 'worked' },
          { id: 'C', text: 'has been working' },
          { id: 'D', text: 'was working' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'looks exhausted (ผลในปัจจุบัน) + since 6 a.m. (ต่อเนื่องจากอดีตถึงตอนนี้) ใช้ has been working',
        distractorExplanations: {
          A: 'is working ใช้กับ since 6 a.m. ไม่ได้',
          B: 'worked ไม่เชื่อมกับ since 6 a.m. ถึงปัจจุบัน',
          D: 'was working ไม่ใช้กับ since 6 a.m. และผลปัจจุบัน',
        },
      },
      {
        promptTh: 'ข้อใดเรียงลำดับกริยาใน Present Perfect Continuous ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'have + V-ing + been' },
          { id: 'B', text: 'been + have + V-ing' },
          { id: 'C', text: 'have + been + V-ing' },
          { id: 'D', text: 'be + have + V-ing' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ลำดับที่ถูกต้องคือ have/has + been + V-ing เสมอ',
        distractorExplanations: {
          A: 'been ต้องมาก่อน V-ing',
          B: 'have/has ต้องมาก่อน been',
          D: 'be ไม่ใช่วางหน้า have',
        },
      },
    ],
    summary: [
      'Present Perfect Continuous (have/has + been + V-ing) เน้นความต่อเนื่องและระยะเวลาจากอดีตจนถึงปัจจุบัน',
      'ใช้อธิบายร่องรอยหรือผลลัพธ์ที่เพิ่งเห็นในปัจจุบัน (เช่น เหนื่อยหอบ พื้นเปียก)',
      'หากเป็น Stative Verb หรือเน้นจำนวนครั้ง/งานที่เสร็จแล้ว ให้ใช้ Present Perfect Simple (have/has + V3) แทน',
    ],
    summaryEn: 'Present Perfect Continuous (have/has + been + V-ing) highlights ongoing duration up to now or recent visible evidence, whereas Present Perfect Simple fits stative verbs and completed quantities.',
    relatedLessons: ['F-M07-L07', 'F-M07-L10', 'F-M07-L14'],
    nextLessonId: 'F-M07-L09',
  }),

  // =========================================================================
  // F-M07-L09: Past Perfect
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L09',
    titleEn: 'Past Perfect',
    titleTh: 'รูปอดีตกาลสมบูรณ์ (Past Perfect)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L04', 'F-M07-L07'],
    objectives: [
      {
        th: 'เข้าใจหน้าที่ของ Past Perfect (had + V3) ในการบอกเหตุการณ์ที่เกิดขึ้นและจบลงก่อนอีกเหตุการณ์หนึ่งในอดีต',
        en: 'Understand the role of Past Perfect (had + V3) for an earlier past event completed before another past event.',
        bloom: 'recognition',
      },
      {
        th: 'สร้างประโยคบอกเล่า ปฏิเสธ และคำถามด้วย had + V3 ได้ถูกต้องกับประธานทุกตัว',
        en: 'Form affirmative, negative, and interrogative sentences using had + V3 for all subjects.',
        bloom: 'understanding',
      },
      {
        th: 'เรียงลำดับเหตุการณ์ในอดีตด้วย Past Perfect คู่กับ Past Simple และคำเชื่อม before, after, by the time ได้',
        en: 'Sequence past events accurately using Past Perfect with Past Simple and connectors like before, after, and by the time.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Past Perfect ใช้โครงสร้าง had + V3 (Past Participle) เพื่อแสดงเหตุการณ์ที่เกิดขึ้นและเสร็จสิ้นก่อนอีกเหตุการณ์หนึ่งหรือจุดเวลาหนึ่งในอดีต ("อดีตซ้อนอดีต")',
      en: 'The Past Perfect (had + past participle) expresses an action that occurred and finished before another past action or point in time (the "earlier past").',
      altNoteTh: 'had ใช้เหมือนกันกับประธานทุกตัว (I, he, they ใช้ had หมด)',
    },
    concepts: [
      {
        headingTh: '1. อดีตที่เกิดก่อน vs อดีตที่เกิดทีหลัง',
        explanationTh: 'เมื่อเล่าเรื่องในอดีตที่มี 2 เหตุการณ์ไม่พร้อมกัน เหตุการณ์ที่เกิดก่อนใช้ Past Perfect (had + V3) และเหตุการณ์ที่เกิดทีหลังใช้ Past Simple (V2) เช่น "When I arrived at the station, the train had already left." (รถไฟออกไปแล้วก่อนที่ฉันจะมาถึง)',
        whyItMattersTh: 'ทำให้ผู้ฟังเข้าใจลำดับก่อน-หลังในอดีตทันทีโดยไม่สับสนว่าสิ่งใดเกิดก่อน',
      },
      {
        headingTh: '2. คำเชื่อมลำดับเวลา: before, after, by the time',
        explanationTh: 'by the time + Past Simple (พอถึงตอนที่...) มักคู่กับ Past Perfect (By the time we got there, the show had started.) ส่วน after มักตามด้วยเหตุการณ์ที่เกิดก่อน (After she had eaten, she went out.)',
        whyItMattersTh: 'ช่วยให้เชื่อมประโยคอดีต 2 เหตุการณ์ได้อย่างแม่นยำและเป็นระบบ',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้าง: S + had + V3 (ปฏิเสธ: had not / hadn’t + V3; คำถาม: Had + S + V3?) ใช้ had กับประธานทุกตัว',
        scopeTh: 'ใช้ในทุกประธานทั้งเอกพจน์และพหูพจน์',
      },
      {
        ruleTh: 'ใช้ Past Perfect เมื่อต้องการเน้นว่าเหตุการณ์หนึ่งเกิดก่อนอีกเหตุการณ์หนึ่งในอดีตอย่างชัดเจน',
        scopeTh: 'มักปรากฏร่วมกับ Past Simple ในประโยคเดียวกันหรือบริบทเดียวกัน',
      },
    ],
    patterns: [
      {
        formula: 'S + had + V3 + (before / by the time + S + V2)',
        symbols: [
          { symbol: 'had', meaningTh: 'กริยาช่วย Past Perfect (ใช้ได้กับทุกประธาน)' },
          { symbol: 'V3', meaningTh: 'Past Participle' },
          { symbol: 'S + V2', meaningTh: 'เหตุการณ์ในอดีตที่เกิดทีหลัง' },
        ],
        usageNoteTh: 'หากใช้ before หรือ after ซึ่งบอกลำดับชัดเจนอยู่แล้ว บางครั้งภาษาพูดอาจใช้ Past Simple ทั้งคู่ได้ แต่ Past Perfect จะชัดเจนกว่าในงานเขียน',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The train had left before I arrived.',
        translationTh: 'รถไฟออกไปแล้วก่อนที่ฉันจะมาถึง',
        analysisTh: 'had left เกิดก่อน (Past Perfect) ส่วน arrived เกิดทีหลัง (Past Simple)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'train', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Past Perfect' },
          { text: 'left', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ leave' },
          { text: 'before', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธานบอกเวลา' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Simple' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She had studied hard before the test.',
        translationTh: 'เธอตั้งใจเรียนมากก่อนจะถึงวันสอบ',
        analysisTh: 'had studied เกิดขึ้นก่อนจุดเวลาในอดีต (the test)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'studied', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 3' },
          { text: 'hard', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์' },
          { text: 'before', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเวลา' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'test', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามหลัก' },
        ],
      },
      {
        level: 'medium',
        sentence: 'I had never seen a whale until yesterday.',
        translationTh: 'ฉันไม่เคยเห็นวาฬมาก่อนเลยจนกระทั่งเมื่อวานนี้',
        analysisTh: 'ประสบการณ์ก่อนจุดเวลาในอดีต (until yesterday) ใช้ Past Perfect',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'never', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำปฏิเสธ' },
          { text: 'seen', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ see' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'whale', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'until', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'yesterday', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'เวลาอดีต' },
        ],
      },
      {
        level: 'medium',
        sentence: 'By the time we arrived, the movie had started.',
        translationTh: 'พอถึงตอนที่พวกเรามาถึง หนังก็เริ่มฉายไปแล้ว',
        analysisTh: 'By the time + Past Simple คู่กับ Past Perfect (had started)',
        tokens: [
          { text: 'By', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'ส่วนหนึ่งของ by the time' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'time', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนาม' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Simple' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'movie', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานหลัก' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'started', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ start' },
        ],
      },
      {
        level: 'hard',
        sentence: 'He realized he had forgotten his keys.',
        translationTh: 'เขานึกขึ้นได้ว่าเขาลืมกุญแจไว้',
        analysisTh: 'การลืมกุญแจ (had forgotten) เกิดขึ้นก่อนตอนที่นึกขึ้นได้ (realized)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'realized', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Simple เหตุการณ์หลัง' },
          { text: 'he', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'forgotten', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ forget' },
          { text: 'his', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'keys', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Past Perfect',
      sentence: 'She had studied hard before the test.',
      translationTh: 'เธอตั้งใจเรียนมากก่อนจะถึงวันสอบ',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [Aux had] [V studied] [AdvP [Adv hard]] [PP [P before] [NP [Det the] [N test]]]]]',
    },
    comparisons: [
      {
        structureA: 'Past Perfect (had + V3)',
        structureB: 'Present Perfect (have/has + V3)',
        differenceTh: 'Past Perfect มองย้อนจากจุดเวลาหนึ่งในอดีตกลับไปก่อนหน้านั้น ส่วน Present Perfect มองย้อนจากปัจจุบันกลับไปในอดีต',
        exampleA: 'When I got home, Mom had cooked dinner. (เทียบกับตอนถึงบ้านในอดีต)',
        exampleB: 'Mom has cooked dinner; let’s eat! (เทียบกับตอนนี้)',
      },
    ],
    exceptions: [
      {
        titleTh: 'ไม่จำเป็นต้องใช้ Past Perfect กับเหตุการณ์เดี่ยว ๆ ในอดีต',
        detailTh: 'ถ้าเล่าแค่เหตุการณ์เดียวในอดีตโดยไม่มีจุดอ้างอิงอื่นที่เกิดทีหลัง ให้ใช้ Past Simple ตามปกติ ไม่ใช่ Past Perfect',
        example: 'I ate breakfast at 7 a.m. (ไม่ใช่ I had eaten breakfast at 7 a.m. เมื่อพูดลอย ๆ ประโยคเดียว)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'When we reached the cinema, the film already started.',
        corrected: 'When we reached the cinema, the film had already started.',
        whyTh: 'หนังเริ่มฉายไปก่อนที่เราจะไปถึง จึงต้องใช้ Past Perfect (had already started)',
      },
      {
        incorrect: 'She had went home before I called.',
        corrected: 'She had gone home before I called.',
        whyTh: 'หลัง had ต้องใช้กริยาช่อง 3 (gone) ไม่ใช่ช่อง 2 (went)',
      },
      {
        incorrect: 'I had visited Paris in 2019.',
        corrected: 'I visited Paris in 2019.',
        whyTh: 'เหตุการณ์เดี่ยว ๆ ที่มีเวลาอดีตชัดเจนควรใช้ Past Simple ไม่ใช่ Past Perfect',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "When I got to the party, most guests ____ already ____."',
        options: [
          { id: 'A', text: 'have / left' },
          { id: 'B', text: 'had / left' },
          { id: 'C', text: 'had / leave' },
          { id: 'D', text: 'were / left' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'แขกกลับไปก่อนที่ฉันจะไปถึง (got - Past Simple) จึงใช้ had left',
        hints: ['เหตุการณ์ที่เกิดก่อนอดีตอีกเหตุการณ์ใช้ had + V3'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "She ____ (finish) her homework before she watched TV."',
        acceptedAnswers: ['had finished'],
        explanationTh: 'ทำการบ้านเสร็จก่อนดูทีวี ใช้ had finished',
        hints: ['had + V3 ของ finish'],
      },
      {
        promptTh: 'เติมรูปปฏิเสธ: "I couldn’t enter the house because I ____ (not / bring) my key."',
        acceptedAnswers: ['had not brought', "hadn't brought"],
        explanationTh: 'ลืม/ไม่ได้เอากุญแจมาก่อนจะเข้าบ้านไม่ได้ ใช้ had not brought',
        hints: ['V3 ของ bring คือ brought'],
      },
      {
        promptTh: 'ข้อใดใช้ Past Perfect ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Had you ever saw snow before last winter?' },
          { id: 'B', text: 'Had you ever seen snow before last winter?' },
          { id: 'C', text: 'Have you ever seen snow before last winter?' },
          { id: 'D', text: 'Did you ever seen snow before last winter?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ก่อนฤดูหนาวที่แล้ว (จุดอ้างอิงอดีต) จึงถามด้วย Had + you + ever + seen (V3)',
        hints: ['V3 ของ see คือ seen'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "By the time the police arrived, the thief ____ (escape)."',
        acceptedAnswers: ['had escaped'],
        explanationTh: 'โจรหนีไปก่อนตำรวจมาถึง ใช้ had escaped',
        hints: ['had + V3 ของ escape'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมคำในช่องว่าง: "After they ____ (eat) dinner, they went for a walk."',
        acceptedAnswers: ['had eaten'],
        explanationTh: 'กินข้าวเสร็จก่อนแล้วค่อยไปเดินเล่น ใช้ had eaten',
      },
      {
        promptTh: 'เลือกประโยคที่เรียงลำดับเหตุการณ์ในอดีตได้ถูกต้อง',
        options: [
          { id: 'A', text: 'When I opened the fridge, someone had eaten my cake.' },
          { id: 'B', text: 'When I had opened the fridge, someone ate my cake.' },
          { id: 'C', text: 'When I open the fridge, someone had eaten my cake.' },
          { id: 'D', text: 'When I opened the fridge, someone has eaten my cake.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'มีคนกินเค้กไปก่อนแล้ว (had eaten) ตอนที่ฉันเปิดตู้เย็น (opened)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "She was nervous because she ____ (never / fly) before."',
        acceptedAnswers: ['had never flown'],
        explanationTh: 'ไม่เคยขึ้นเครื่องบินมาก่อนหน้านั้น (before) ใช้ had never flown',
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'He had already left when I called.' },
          { id: 'B', text: 'They hadn’t spoke to each other before.' },
          { id: 'C', text: 'Had she locked the door before leaving?' },
          { id: 'D', text: 'The rain had stopped by noon.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'V3 ของ speak คือ spoken ไม่ใช่ spoke',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "We ____ (know) each other for years before we became coworkers."',
        acceptedAnswers: ['had known'],
        explanationTh: 'รู้จักกันมาก่อนที่จะมาเป็นเพื่อนร่วมงานในอดีต ใช้ had known',
      },
      {
        promptTh: 'ข้อใดเป็นเหตุการณ์ที่เกิด "ก่อน" ในประโยค "Lisa felt tired because she had worked all day."?',
        options: [
          { id: 'A', text: 'Lisa felt tired' },
          { id: 'B', text: 'she had worked all day' },
          { id: 'C', text: 'ทั้งสองเหตุการณ์เกิดในอนาคต' },
          { id: 'D', text: 'ไม่สามารถบอกได้' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'กริยา Past Perfect (had worked) คือเหตุการณ์ที่เกิดก่อนและเป็นสาเหตุของ felt tired',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ Past Perfect ได้ถูกต้องทั้งโครงสร้างและความหมาย?',
        options: [
          { id: 'A', text: 'By the time I woke up, my brother had already gone to school.' },
          { id: 'B', text: 'By the time I woke up, my brother has already gone to school.' },
          { id: 'C', text: 'By the time I had woken up, my brother went to school.' },
          { id: 'D', text: 'By the time I woke up, my brother had already went to school.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'พี่ชายไปโรงเรียนก่อนฉันตื่นนอน จึงใช้ had already gone คู่กับ woke up',
        distractorExplanations: {
          B: 'has gone เป็น Present Perfect ไม่สอดคล้องกับ woke up (อดีต)',
          C: 'สลับลำดับเหตุการณ์',
          D: 'ต้องใช้ V3 (gone) ไม่ใช่ went',
        },
      },
      {
        promptTh: 'ข้อใดอธิบายการใช้ Past Perfect ในประโยค "I didn’t recognize him because he had changed a lot." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'เขาเปลี่ยนแปลงไปก่อนหน้าที่จะเจอกันในอดีต' },
          { id: 'B', text: 'เขากำลังจะเปลี่ยนแปลงในอนาคต' },
          { id: 'C', text: 'เขาเปลี่ยนไปหลังจากที่ฉันจำเขาได้' },
          { id: 'D', text: 'เหตุการณ์ทั้งสองเกิดขึ้นพร้อมกันในปัจจุบัน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'had changed เกิดขึ้นก่อน didn’t recognize (Past Simple)',
        distractorExplanations: {
          B: 'ไม่ใช่เรื่องอนาคต',
          C: 'สลับลำดับเวลา',
          D: 'ทั้งคู่เป็นเรื่องในอดีต',
        },
      },
      {
        promptTh: 'ข้อใดจับคู่รูป V3 กับกริยา had ผิด?',
        options: [
          { id: 'A', text: 'had broken' },
          { id: 'B', text: 'had chosen' },
          { id: 'C', text: 'had drank' },
          { id: 'D', text: 'had written' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'V3 ของ drink คือ drunk ส่วน drank เป็น V2',
        distractorExplanations: {
          A: 'break - broke - broken ถูกต้อง',
          B: 'choose - chose - chosen ถูกต้อง',
          D: 'write - wrote - written ถูกต้อง',
        },
      },
      {
        promptTh: 'เมื่อใดที่ไม่ควรใช้ Past Perfect?',
        options: [
          { id: 'A', text: 'เมื่อเล่าเหตุการณ์เดี่ยว ๆ ในอดีตที่มีเวลาชัดเจน เช่น I went to bed at 10 p.m.' },
          { id: 'B', text: 'เมื่อมีเหตุการณ์หนึ่งเกิดก่อนอีกเหตุการณ์ในอดีต' },
          { id: 'C', text: 'เมื่อใช้กับ by the time + Past Simple' },
          { id: 'D', text: 'เมื่อเล่าประสบการณ์ก่อนจุดเวลาหนึ่งในอดีต' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เหตุการณ์เดี่ยว ๆ ในอดีตใช้ Past Simple ไม่ต้องใช้ Past Perfect',
        distractorExplanations: {
          B: 'นี่คือหน้าที่หลักของ Past Perfect',
          C: 'by the time + Past Simple คู่กับ Past Perfect',
          D: 'ประสบการณ์ก่อนจุดเวลาอดีตใช้ Past Perfect ได้',
        },
      },
      {
        promptTh: 'เติมคำให้สมบูรณ์: "She ____ the email before the computer ____."',
        options: [
          { id: 'A', text: 'had sent / crashed' },
          { id: 'B', text: 'sent / had crashed' },
          { id: 'C', text: 'has sent / crashed' },
          { id: 'D', text: 'had send / crashed' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ส่งอีเมลเสร็จ (had sent) ก่อนที่คอมพิวเตอร์จะดับ (crashed)',
        distractorExplanations: {
          B: 'สลับลำดับเหตุการณ์',
          C: 'has sent เป็น Present Perfect ไม่เข้ากับ crashed',
          D: 'had send ผิดรูป (ต้องเป็น sent)',
        },
      },
      {
        promptTh: 'คำถามใดถูกต้องใน Past Perfect?',
        options: [
          { id: 'A', text: 'Had they arrived before the rain started?' },
          { id: 'B', text: 'Did they had arrived before the rain started?' },
          { id: 'C', text: 'Have they arrived before the rain started?' },
          { id: 'D', text: 'Had they arrive before the rain started?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำถาม Past Perfect ใช้ Had + ประธาน + V3 (arrived)',
        distractorExplanations: {
          B: 'ไม่ใช้ Did ร่วมกับ had',
          C: 'Have เป็น Present ไม่เข้ากับ started',
          D: 'หลัง Had ต้องเป็น V3 (arrived) ไม่ใช่ V1',
        },
      },
    ],
    summary: [
      'Past Perfect (had + V3) ใช้บอกเหตุการณ์ที่เกิดและจบลงก่อนอีกเหตุการณ์หนึ่งในอดีต',
      'กริยาช่วย had ใช้เหมือนกันกับประธานทุกตัว ทั้งเอกพจน์และพหูพจน์',
      'มักใช้ร่วมกับ Past Simple และคำเชื่อมอย่าง before, after, by the time',
    ],
    summaryEn: 'Past Perfect (had + V3) marks an earlier past event completed before another past action or time, using had for all subjects.',
    relatedLessons: ['F-M07-L04', 'F-M07-L07', 'F-M07-L10'],
    nextLessonId: 'F-M07-L10',
  }),

  // =========================================================================
  // F-M07-L10: Past Perfect Continuous (Enrichment)
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L10',
    titleEn: 'Past Perfect Continuous',
    titleTh: 'รูปอดีตกาลสมบูรณ์แบบกำลังดำเนิน (Past Perfect Continuous)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L08', 'F-M07-L09'],
    objectives: [
      {
        th: 'เข้าใจโครงสร้าง had been + V-ing เพื่อบอกเหตุการณ์ที่ดำเนินต่อเนื่องมาเป็นระยะเวลาหนึ่งก่อนถึงจุดเวลาในอดีต',
        en: 'Understand had been + V-ing for an ongoing action lasting up to a past point in time.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะความแตกต่างระหว่าง Past Perfect (เน้นผลที่จบก่อน) กับ Past Perfect Continuous (เน้นระยะเวลาและสาเหตุในอดีต) ได้',
        en: 'Distinguish Past Perfect (completed prior result) from Past Perfect Continuous (duration and cause in the past).',
        bloom: 'understanding',
      },
      {
        th: 'นำ Past Perfect Continuous ไปใช้ในบริบทเล่าเรื่องระดับเสริม (Enrichment) ได้ถูกต้อง',
        en: 'Apply Past Perfect Continuous accurately in narrative enrichment contexts.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Past Perfect Continuous ใช้โครงสร้าง had been + V-ing เพื่อแสดงการกระทำที่ดำเนินต่อเนื่องมาเป็นระยะเวลาหนึ่งก่อนที่จะเกิดอีกเหตุการณ์หนึ่งในอดีต หรือเพื่ออธิบายสาเหตุของสภาพที่เกิดขึ้นในอดีต (จัดเป็นเนื้อหาเสริม Enrichment ในระดับ Foundation)',
      en: 'The Past Perfect Continuous (had been + V-ing) describes an ongoing activity that continued for a period of time before another past event, or explains the cause of a past state (treated as enrichment at the Foundation level).',
      altNoteTh: 'เช่นเดียวกับ Continuous อื่น ๆ ห้ามใช้กับ Stative Verbs (เช่น know, own) โดยให้ใช้ Past Perfect (had known) แทน',
    },
    concepts: [
      {
        headingTh: '1. ระยะเวลาที่ทำต่อเนื่องก่อนจุดอดีต (Duration before a Past Point)',
        explanationTh: 'เมื่อต้องการบอกว่าทำสิ่งนั้นต่อเนื่องมานานเท่าไรแล้วก่อนจะเกิดอีกเหตุการณ์ในอดีต ใช้ had been + V-ing คู่กับ for/since เช่น "They had been waiting for an hour when the bus finally arrived."',
        whyItMattersTh: 'เน้นให้เห็นความยาวนานและความอดทนของการกระทำก่อนจุดเปลี่ยนในอดีต',
      },
      {
        headingTh: '2. สาเหตุของสภาพในอดีต (Past Cause and Effect)',
        explanationTh: 'ใช้อธิบายว่าทำไมคนหรือสิ่งของจึงมีสภาพเช่นนั้นในอดีต เช่น "Her hands were dirty because she had been gardening." (มือเปื้อนเพราะทำสวนมาก่อนหน้านั้น)',
        whyItMattersTh: 'เป็นรูปอดีตของ Present Perfect Continuous ที่ย้ายจุดอ้างอิงจาก "ตอนนี้" ไปเป็น "ตอนนั้นในอดีต"',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้าง: S + had been + V-ing (ปฏิเสธ: hadn’t been + V-ing; คำถาม: Had + S + been + V-ing?)',
        scopeTh: 'ใช้ had กับประธานทุกตัว และเป็นเนื้อหา Enrichment สำหรับระดับ Foundation',
      },
      {
        ruleTh: 'หากเป็น Stative Verb หรือเน้นจำนวนครั้งที่ทำเสร็จแล้วในอดีต ให้ใช้ Past Perfect Simple (had + V3) แทน',
        scopeTh: 'ข้อจำกัดเดียวกับ Perfect Continuous รูปอื่น ๆ',
      },
    ],
    patterns: [
      {
        formula: 'S + had + been + V-ing + (for/since ...) + (when + S + V2)',
        symbols: [
          { symbol: 'had been', meaningTh: 'กริยาช่วย Past Perfect Continuous' },
          { symbol: 'V-ing', meaningTh: 'กริยาหลักแสดงความต่อเนื่อง' },
          { symbol: 'when + S + V2', meaningTh: 'จุดอ้างอิงในอดีต' },
        ],
        usageNoteTh: 'มักพบคู่กับ for + ระยะเวลา หรือ because + สาเหตุของสภาพในอดีต',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I had been waiting for an hour.',
        translationTh: 'ฉันรอมาเป็นเวลาหนึ่งชั่วโมงแล้ว (ก่อนหน้านั้น)',
        analysisTh: 'had been waiting + for an hour เน้นระยะเวลาของการรอก่อนจุดอดีต',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'waiting', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'hour', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามหลัก' },
        ],
      },
      {
        level: 'easy',
        sentence: 'It had been raining all night.',
        translationTh: 'ฝนตกต่อเนื่องมาตลอดทั้งคืน (ก่อนเช้านั้น)',
        analysisTh: 'อธิบายเหตุการณ์ต่อเนื่องในอดีตก่อนจุดอ้างอิง',
        tokens: [
          { text: 'It', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'raining', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'all', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'night', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'ช่วงเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She was tired because she had been studying.',
        translationTh: 'เธอรู้สึกเหนื่อยเพราะเธออ่านหนังสือต่อเนื่องมา',
        analysisTh: 'had been studying อธิบายสาเหตุของสภาพเหนื่อย (was tired) ในอดีต',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'was', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb รูปอดีต' },
          { text: 'tired', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
          { text: 'because', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธานบอกเหตุผล' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They had been driving for hours before stopping.',
        translationTh: 'พวกเขาขับรถต่อเนื่องมาหลายชั่วโมงก่อนที่จะหยุดพัก',
        analysisTh: 'เน้นระยะเวลาการขับรถต่อเนื่องก่อนหยุดพักในอดีต',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'driving', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'hours', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามพหูพจน์' },
          { text: 'before', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'stopping', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'H', noteTh: 'Gerund หลังบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'He had been working there since 2015 when he retired.',
        translationTh: 'เขาทำงานที่นั่นมาตั้งแต่ปี 2015 จนกระทั่งเขาเกษียณ',
        analysisTh: 'since 2015 ต่อเนื่องมาจนถึงจุดอ้างอิงอดีต (when he retired)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'working', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'there', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกสถานที่' },
          { text: 'since', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกจุดเริ่มต้น' },
          { text: '2015', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'ปี ค.ศ.' },
          { text: 'when', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธาน' },
          { text: 'he', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'retired', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Simple' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Past Perfect Continuous',
      sentence: 'I had been waiting for an hour.',
      translationTh: 'ฉันรอมาเป็นเวลาหนึ่งชั่วโมงแล้ว',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron I]] [VP [Aux had] [Aux been] [V waiting] [PP [P for] [NP [Det an] [N hour]]]]]',
    },
    comparisons: [
      {
        structureA: 'Past Perfect Continuous (had been V-ing)',
        structureB: 'Past Continuous (was/were + V-ing)',
        differenceTh: 'Past Perfect Continuous บอกว่าทำต่อเนื่องมานานเท่าไรก่อนจุดอดีต (เช่น for two hours) ส่วน Past Continuous บอกแค่ว่ากำลังทำอยู่ ณ จุดเวลานั้น',
        exampleA: 'He had been running for 30 minutes when I saw him. (เน้นว่าวิ่งมาแล้ว 30 นาที)',
        exampleB: 'He was running when I saw him. (แค่กำลังวิ่งตอนที่เห็น)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Stative Verbs ไม่ใช้ had been V-ing',
        detailTh: 'แม้จะมีระยะเวลา for/since ก่อนจุดอดีต แต่หากกริยาเป็น Stative Verb (เช่น want, know, belong) ต้องใช้ had + V3 เท่านั้น',
        example: 'She had wanted that bike for months before her birthday.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'They had waiting for two hours when the train arrived.',
        corrected: 'They had been waiting for two hours when the train arrived.',
        whyTh: 'ต้องมีคำว่า been ระหว่าง had และ waiting',
      },
      {
        incorrect: 'I had been knowing her for five years before she moved.',
        corrected: 'I had known her for five years before she moved.',
        whyTh: 'know เป็น Stative Verb ไม่ใช้รูป Continuous',
      },
      {
        incorrect: 'He has been sleeping for three hours when I woke him up.',
        corrected: 'He had been sleeping for three hours when I woke him up.',
        whyTh: 'woke him up เป็นอดีต จึงต้องใช้ had been sleeping ไม่ใช่ has been sleeping',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "The streets were wet because it ____ all morning."',
        options: [
          { id: 'A', text: 'has been raining' },
          { id: 'B', text: 'had been raining' },
          { id: 'C', text: 'had rained' },
          { id: 'D', text: 'was rain' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'were wet เป็นอดีตและมี all morning บอกความต่อเนื่องมาก่อนหน้านั้น จึงใช้ had been raining',
        hints: ['เหตุการณ์ต่อเนื่องก่อนจุดเวลาในอดีตใช้ had been + V-ing'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "How long ____ you ____ (study) English before you moved to London?"',
        acceptedAnswers: ['had, been studying', 'had / been studying'],
        explanationTh: 'ถามระยะเวลาที่เรียนต่อเนื่องก่อนเหตุการณ์ในอดีต (moved) ใช้ had been studying',
        hints: ['had + ประธาน + been + V-ing'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "She was out of breath because she ____ (run)."',
        acceptedAnswers: ['had been running'],
        explanationTh: 'อธิบายสาเหตุของอาการเหนื่อยหอบในอดีต ใช้ had been running',
        hints: ['เบิ้ล n ใน running'],
      },
      {
        promptTh: 'ข้อใดใช้ Past Perfect Simple แทน Continuous ได้ถูกต้องเพราะเป็น Stative Verb?',
        options: [
          { id: 'A', text: 'He had been owning that car for ten years.' },
          { id: 'B', text: 'He had owned that car for ten years.' },
          { id: 'C', text: 'He has owned that car before he sold it.' },
          { id: 'D', text: 'He was owning that car for ten years.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'own เป็น Stative Verb จึงใช้ had owned',
        hints: ['own ไม่ใช้ -ing'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "They ____ (play) football for an hour when it started to rain."',
        acceptedAnswers: ['had been playing'],
        explanationTh: 'เล่นต่อเนื่องมาหนึ่งชั่วโมงก่อนฝนเริ่มตกในอดีต ใช้ had been playing',
        hints: ['had been + V-ing'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมคำในช่องว่าง: "Tom ____ (not / sleep) well for weeks before his vacation."',
        acceptedAnswers: ['had not been sleeping', "hadn't been sleeping"],
        explanationTh: 'รูปปฏิเสธ Past Perfect Continuous: had not been sleeping',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง',
        options: [
          { id: 'A', text: 'By the time he arrived, I had been waiting for 40 minutes.' },
          { id: 'B', text: 'By the time he arrived, I have been waiting for 40 minutes.' },
          { id: 'C', text: 'By the time he arrived, I had waiting for 40 minutes.' },
          { id: 'D', text: 'By the time he arrives, I had been waiting for 40 minutes.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'arrived (อดีต) คู่กับ had been waiting (ต่อเนื่องมาก่อนหน้านั้น 40 นาที)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Her eyes were red; clearly she ____ (cry)."',
        acceptedAnswers: ['had been crying'],
        explanationTh: 'ร่องรอยในอดีต (were red) เกิดจากการร้องไห้มาก่อนหน้านั้น ใช้ had been crying',
      },
      {
        promptTh: 'ข้อใดเน้น "ผลสำเร็จหรือจำนวน" มากกว่า "ระยะเวลา"?',
        options: [
          { id: 'A', text: 'She had been baking cookies for two hours.' },
          { id: 'B', text: 'She had baked thirty cookies before the guests came.' },
          { id: 'C', text: 'She had been cleaning the kitchen all morning.' },
          { id: 'D', text: 'She had been waiting since 3 p.m.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'had baked thirty cookies ระบุจำนวนชิ้นที่ทำเสร็จแล้ว',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "We ____ (try) to fix the printer all morning before we called tech support."',
        acceptedAnswers: ['had been trying'],
        explanationTh: 'พยายามซ่อมต่อเนื่องตลอดเช้าก่อนโทรหาช่าง ใช้ had been trying',
      },
      {
        promptTh: 'ประโยคใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'I had been reading for an hour.' },
          { id: 'B', text: 'She had been working there since 2018.' },
          { id: 'C', text: 'They had been liking the movie from the start.' },
          { id: 'D', text: 'He had been jogging before breakfast.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'like เป็น Stative Verb ไม่ใช้ในรูป Continuous (ควรใช้ had liked)',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ Past Perfect Continuous ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'When the bell rang, we had been writing the test for fifty minutes.' },
          { id: 'B', text: 'When the bell rang, we have been writing the test for fifty minutes.' },
          { id: 'C', text: 'When the bell rang, we had writing the test for fifty minutes.' },
          { id: 'D', text: 'When the bell rings, we had been writing the test for fifty minutes.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กริ่งดังในอดีต (rang) และก่อนหน้านั้นทำข้อสอบต่อเนื่องมา 50 นาที (had been writing)',
        distractorExplanations: {
          B: 'have been เป็น Present ไม่สอดคล้องกับ rang',
          C: 'ขาดคำว่า been',
          D: 'rings (Present) ไม่สอดคล้องกับ had been writing',
        },
      },
      {
        promptTh: 'ความแตกต่างระหว่าง "He was cooking when I arrived." กับ "He had been cooking when I arrived." คือข้อใด?',
        options: [
          { id: 'A', text: 'ประโยคแรกบอกว่ากำลังทำอยู่ตอนนั้น ประโยคหลังเน้นว่าทำต่อเนื่องมาก่อนหน้าฉันมาถึงแล้ว' },
          { id: 'B', text: 'ประโยคแรกเป็นอนาคต ประโยคหลังเป็นปัจจุบัน' },
          { id: 'C', text: 'ประโยคหลังผิดไวยากรณ์' },
          { id: 'D', text: 'ทั้งสองประโยคหมายความเหมือนกันทุกประการ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Past Continuous โฟกัสที่จุดเวลานั้น ส่วน Past Perfect Continuous เน้นช่วงเวลาที่ทำต่อเนื่องมาก่อนหน้านั้น',
        distractorExplanations: {
          B: 'ทั้งสองประโยคเป็นอดีต',
          C: 'ประโยคหลังถูกต้องสมบูรณ์',
          D: 'จุดเน้นต่างกันชัดเจน',
        },
      },
      {
        promptTh: 'ข้อใดใช้กับ Stative Verb ไม่ถูกต้อง?',
        options: [
          { id: 'A', text: 'They had known each other for years before marrying.' },
          { id: 'B', text: 'She had been wanting a puppy for a long time.' },
          { id: 'C', text: 'We had lived in Chiang Mai before moving.' },
          { id: 'D', text: 'He had owned the shop since 2010.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'want เป็น Stative Verb ปกติไม่ใช้ had been wanting (ควรใช้ had wanted)',
        distractorExplanations: {
          A: 'had known ถูกต้อง',
          C: 'had lived ถูกต้อง',
          D: 'had owned ถูกต้อง',
        },
      },
      {
        promptTh: 'เติมคำให้สมบูรณ์: "Maya looked sleepy because she ____ (study) since midnight."',
        options: [
          { id: 'A', text: 'has been studying' },
          { id: 'B', text: 'had been studying' },
          { id: 'C', text: 'is studying' },
          { id: 'D', text: 'will be studying' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'looked sleepy เป็นอดีต + since midnight ใช้ had been studying',
        distractorExplanations: {
          A: 'has been เป็นปัจจุบันไม่เข้ากับ looked',
          C: 'is studying เป็นปัจจุบัน',
          D: 'will be studying เป็นอนาคต',
        },
      },
      {
        promptTh: 'ในโครงสร้าง Foundation Curriculum บทเรียน Past Perfect Continuous จัดอยู่ในบทบาทใด?',
        options: [
          { id: 'A', text: 'รูปกริยาหลักที่ใช้บ่อยที่สุดกว่า Present Simple' },
          { id: 'B', text: 'เนื้อหาเสริม (Enrichment) เพื่อความเข้าใจระบบ Tense-Aspect ที่สมบูรณ์' },
          { id: 'C', text: 'โครงสร้างที่ใช้แทน Past Simple ได้ทุกกรณี' },
          { id: 'D', text: 'โครงสร้างสำหรับประโยคคำสั่งเท่านั้น' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ตามหลักสูตร Foundation จะเน้น Simple, Continuous, Present Perfect เป็นหลัก ส่วนรูปซับซ้อนนี้เป็น Enrichment',
        distractorExplanations: {
          A: 'Present Simple ใช้บ่อยกว่ามาก',
          C: 'ใช้แทน Past Simple ในเหตุการณ์เดี่ยวไม่ได้',
          D: 'ไม่ใช่ประโยคคำสั่ง',
        },
      },
      {
        promptTh: 'ข้อใดเป็นคำถาม Past Perfect Continuous ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Had they been practicing long before the show started?' },
          { id: 'B', text: 'Did they been practicing long before the show started?' },
          { id: 'C', text: 'Were they been practicing long before the show started?' },
          { id: 'D', text: 'Had they practicing long before the show started?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Had + ประธาน + been + V-ing ถูกต้องสมบูรณ์',
        distractorExplanations: {
          B: 'ไม่ใช้ Did กับ been practicing',
          C: 'ไม่ใช้ Were กับ been',
          D: 'ขาดคำว่า been',
        },
      },
    ],
    summary: [
      'Past Perfect Continuous (had been + V-ing) เน้นความต่อเนื่องและระยะเวลาของเหตุการณ์ก่อนจุดหนึ่งในอดีต',
      'ใช้อธิบายสาเหตุของสภาพที่เกิดขึ้นในอดีต (เช่น เหนื่อย เปียก) และเป็นเนื้อหาเสริม (Enrichment) ในระดับ Foundation',
      'ห้ามใช้กับ Stative Verbs และห้ามลืมคำว่า been ในโครงสร้าง',
    ],
    summaryEn: 'Past Perfect Continuous (had been + V-ing) expresses duration up to a past moment or the cause of a past state, serving as an enrichment pattern at the Foundation level.',
    relatedLessons: ['F-M07-L08', 'F-M07-L09', 'F-M07-L13'],
    nextLessonId: 'F-M07-L11',
  }),

  // =========================================================================
  // F-M07-L11: Future Continuous (Enrichment)
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L11',
    titleEn: 'Future Continuous',
    titleTh: 'รูปอนาคตแบบกำลังดำเนิน (Future Continuous)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L05', 'F-M07-L06'],
    objectives: [
      {
        th: 'เข้าใจโครงสร้าง will be + V-ing เพื่อบอกเหตุการณ์ที่จะกำลังดำเนินอยู่ ณ จุดเวลาหนึ่งในอนาคต',
        en: 'Understand the structure will be + V-ing for actions that will be in progress at a specific future time.',
        bloom: 'recognition',
      },
      {
        th: 'สร้างประโยคบอกเล่า ปฏิเสธ และคำถามด้วย will be + V-ing ได้ถูกต้อง',
        en: 'Form affirmative, negative, and interrogative sentences using will be + V-ing.',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะความแตกต่างระหว่าง Future Simple (will + V1) กับ Future Continuous (will be + V-ing) และใช้ถามแผนอย่างสุภาพได้',
        en: 'Distinguish Future Simple from Future Continuous and use Future Continuous for polite inquiries about plans.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Future Continuous ใช้โครงสร้าง will be + V-ing เพื่อกล่าวถึงเหตุการณ์ที่จะกำลังดำเนินอยู่ ณ เวลาหนึ่งที่ระบุไว้ในอนาคต หรือใช้ถามไถ่แผนการของผู้อื่นอย่างสุภาพโดยไม่ดูเป็นการขอร้องหรือกดดัน (เนื้อหา Enrichment ระดับ Foundation)',
      en: 'The Future Continuous (will be + V-ing) describes an action that will be in progress at a particular moment in the future, and is also used to ask politely about someone’s plans (enrichment at the Foundation level).',
      altNoteTh: 'หลัง will ต้องใช้ be รูปฐานเสมอ ห้ามผันเป็น will is หรือ will are',
    },
    concepts: [
      {
        headingTh: '1. เหตุการณ์ที่กำลังดำเนินอยู่ ณ เวลาหนึ่งในอนาคต',
        explanationTh: 'คล้ายกับ Past Continuous ที่มองภาพกำลังทำในอดีต แต่ย้ายจุดเวลาไปข้างหน้า เช่น "This time tomorrow, I will be flying to Chiang Mai." (พรุ่งนี้เวลานี้ ฉันจะกำลังนั่งเครื่องบินไปเชียงใหม่อยู่)',
        whyItMattersTh: 'ช่วยให้เห็นภาพความต่อเนื่องของกิจกรรมในอนาคตแทนที่จะมองแค่จุดเริ่มต้นหรือจุดจบ',
      },
      {
        headingTh: '2. การถามแผนการอย่างสุภาพ (Polite Inquiries)',
        explanationTh: 'การใช้ "Will you be using the computer tonight?" ฟังดูสุภาพและเป็นการถามข้อเท็จจริงมากกว่า "Will you use the computer?" ซึ่งอาจฟังคล้ายการสั่งหรือขอร้องโดยตรง',
        whyItMattersTh: 'ช่วยเพิ่มความสุภาพและเป็นธรรมชาติในการสื่อสารภาษาอังกฤษ',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้าง: S + will + be + V-ing (ปฏิเสธ: won’t be + V-ing; คำถาม: Will + S + be + V-ing?)',
        scopeTh: 'ใช้ will be กับประธานทุกตัว',
      },
      {
        ruleTh: 'มักใช้คู่กับคำบอกเวลาอนาคตที่เจาะจงจุดเวลา เช่น at 8 p.m. tomorrow, this time next week, when you arrive',
        scopeTh: 'ตัวบ่งชี้บริบทของ Future Continuous',
      },
    ],
    patterns: [
      {
        formula: 'S + will + be + V-ing + (at + specific future time)',
        symbols: [
          { symbol: 'will', meaningTh: 'Modal แสดงอนาคต' },
          { symbol: 'be', meaningTh: 'กริยาช่วยรูปฐาน' },
          { symbol: 'V-ing', meaningTh: 'กริยาหลักแสดงความกำลังดำเนิน' },
        ],
        usageNoteTh: 'ใน Time Clause หลัง when ที่อ้างถึงอนาคต ให้ใช้ Present Simple (เช่น When you arrive, I will be waiting.)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I will be studying at eight tonight.',
        translationTh: 'ฉันจะกำลังอ่านหนังสืออยู่ตอนสองทุ่มคืนนี้',
        analysisTh: 'at eight tonight เป็นจุดเวลาอนาคตที่กำลังทำกิจกรรมอยู่',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'be', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปฐาน' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเวลา' },
          { text: 'eight', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'เวลา' },
          { text: 'tonight', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คืนนี้' },
        ],
      },
      {
        level: 'easy',
        sentence: 'They will be traveling next week.',
        translationTh: 'พวกเขาจะกำลังเดินทางท่องเที่ยวในสัปดาห์หน้า',
        analysisTh: 'will be traveling แสดงช่วงกิจกรรมที่กำลังดำเนินในสัปดาห์หน้า',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'be', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปฐาน' },
          { text: 'traveling', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'next', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ขยาย week' },
          { text: 'week', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'เวลาอนาคต' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She will be waiting at the gate.',
        translationTh: 'เธอจะกำลังรออยู่ที่ประตูทางเข้า',
        analysisTh: 'will be waiting บอกภาพที่จะกำลังเกิดขึ้นเมื่อถึงเวลานั้น',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'be', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปฐาน' },
          { text: 'waiting', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกสถานที่' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'gate', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามหลัก' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Will you be using the printer later?',
        translationTh: 'คุณจะใช้เครื่องพิมพ์ทีหลังไหมครับ? (ถามอย่างสุภาพ)',
        analysisTh: 'ประโยคคำถาม Future Continuous เพื่อสอบถามแผนอย่างสุภาพ',
        tokens: [
          { text: 'Will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal หน้าคำถาม' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'be', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปฐาน' },
          { text: 'using', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'printer', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'later', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกเวลา' },
        ],
      },
      {
        level: 'hard',
        sentence: 'When you arrive, we will be having dinner.',
        translationTh: 'ตอนที่คุณมาถึง พวกเราจะกำลังทานมื้อเย็นกันอยู่',
        analysisTh: 'when you arrive (Present Simple) เป็นจุดเวลาอนาคตที่อีกเหตุการณ์กำลังดำเนินอยู่',
        tokens: [
          { text: 'When', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธานบอกเวลา' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'arrive', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Present Simple ใน Time Clause' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานหลัก' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'be', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปฐาน' },
          { text: 'having', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'dinner', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Future Continuous',
      sentence: 'She will be waiting at the gate.',
      translationTh: 'เธอจะกำลังรออยู่ที่ประตูทางเข้า',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [Modal will] [Aux be] [V waiting] [PP [P at] [NP [Det the] [N gate]]]]]',
    },
    comparisons: [
      {
        structureA: 'Future Continuous (will be + V-ing)',
        structureB: 'Future Simple (will + V1)',
        differenceTh: 'Future Continuous เน้นว่าเหตุการณ์จะกำลังดำเนินค้างอยู่ ณ จุดเวลาอนาคต ส่วน Future Simple มักบอกการตัดสินใจ คำสัญญา หรือเหตุการณ์ที่เริ่ม/จบในอนาคต',
        exampleA: 'At 9 a.m. tomorrow, I will be taking the exam. (กำลังสอบอยู่)',
        exampleB: 'At 9 a.m. tomorrow, the exam will start. (ข้อสอบเริ่มตอนเก้าโมง)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Stative Verbs ไม่ใช้ will be + V-ing',
        detailTh: 'กริยาบอกสภาวะ (เช่น know, remember, own) ไม่ใช้รูป Future Continuous ให้ใช้ will + V1 แทน',
        example: 'You will know the result tomorrow. (ไม่ใช่ You will be knowing)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Tomorrow at ten, I will working in my office.',
        corrected: 'Tomorrow at ten, I will be working in my office.',
        whyTh: 'ห้ามลืมคำว่า be ระหว่าง will และ V-ing',
      },
      {
        incorrect: 'She will is sleeping when you get home.',
        corrected: 'She will be sleeping when you get home.',
        whyTh: 'หลัง Modal verb (will) ต้องใช้รูปฐาน be เสมอ ไม่ใช่ is/are',
      },
      {
        incorrect: 'They will be arrive at noon.',
        corrected: 'They will be arriving at noon.',
        whyTh: 'หลัง will be ต้องใช้ V-ing ไม่ใช่ V1 (หรือใช้ They will arrive at noon.)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "This time tomorrow, we ____ on the beach."',
        options: [
          { id: 'A', text: 'will relax' },
          { id: 'B', text: 'will be relaxing' },
          { id: 'C', text: 'will relaxing' },
          { id: 'D', text: 'are relax' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'This time tomorrow ชี้จุดเวลาในอนาคตที่กำลังทำกิจกรรมอยู่ จึงใช้ will be relaxing',
        hints: ['will + be + V-ing'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Don’t call me at 7 p.m. I ____ (watch) the news."',
        acceptedAnswers: ['will be watching'],
        explanationTh: 'ตอนหนึ่งทุ่มจะกำลังดูข่าวอยู่ จึงโทรหาไม่ได้ ใช้ will be watching',
        hints: ['ใช้ will be + V-ing'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง (ปฏิเสธ): "He ____ (not / work) this Sunday; he is on leave."',
        acceptedAnswers: ['will not be working', "won't be working"],
        explanationTh: 'รูปปฏิเสธคือ will not / won’t be working',
        hints: ['won’t + be + V-ing'],
      },
      {
        promptTh: 'ข้อใดเป็นคำถามที่สุภาพเพื่อถามว่าเพื่อนจะไปซูเปอร์มาร์เก็ตหรือไม่?',
        options: [
          { id: 'A', text: 'Will you be going to the supermarket later?' },
          { id: 'B', text: 'Will you going to the supermarket later?' },
          { id: 'C', text: 'Are you be going to the supermarket later?' },
          { id: 'D', text: 'Do you will be going to the supermarket?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Will + you + be + going ถูกต้องตามโครงสร้างและสุภาพ',
        hints: ['Will + S + be + V-ing?'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "At midnight, everyone ____ (sleep)."',
        acceptedAnswers: ['will be sleeping'],
        explanationTh: 'ณ เวลาเที่ยงคืน ทุกคนจะกำลังหลับอยู่ ใช้ will be sleeping',
        hints: ['will be + V-ing'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมคำในช่องว่าง: "When the guests arrive, Mom ____ (cook) in the kitchen."',
        acceptedAnswers: ['will be cooking'],
        explanationTh: 'ตอนแขกมาถึง แม่จะกำลังทำอาหารอยู่ ใช้ will be cooking',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง',
        options: [
          { id: 'A', text: 'She will be staying with us next month.' },
          { id: 'B', text: 'She will is staying with us next month.' },
          { id: 'C', text: 'She will be stay with us next month.' },
          { id: 'D', text: 'She going to be staying with us next month.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'will + be + staying ถูกต้องตามโครงสร้าง Future Continuous',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "What ____ you ____ (do) at 10 a.m. tomorrow?"',
        acceptedAnswers: ['will, be doing', 'will / be doing'],
        explanationTh: 'คำถาม Future Continuous: What will you be doing...?',
      },
      {
        promptTh: 'ข้อใดใช้ Future Simple แทน Future Continuous เพราะเป็น Stative Verb?',
        options: [
          { id: 'A', text: 'I will be remembering your advice forever.' },
          { id: 'B', text: 'I will remember your advice forever.' },
          { id: 'C', text: 'I will be driving to Chiang Mai at noon.' },
          { id: 'D', text: 'They will be playing tennis at four.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'remember เป็น Stative Verb จึงใช้ will remember',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "By 2030, more people ____ (work) remotely."',
        acceptedAnswers: ['will be working'],
        explanationTh: 'คาดการณ์สิ่งที่กำลังดำเนินอยู่เป็นปกติในปี 2030 ใช้ will be working',
      },
      {
        promptTh: 'ประโยคใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'We won’t be attending the meeting tomorrow.' },
          { id: 'B', text: 'Will they be waiting for us at the airport?' },
          { id: 'C', text: 'He will be write his report all afternoon.' },
          { id: 'D', text: 'At this time next year, I will be living in Tokyo.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง will be ต้องใช้ writing ไม่ใช่ write',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Future Continuous ได้ถูกต้องสมบูรณ์?',
        options: [
          { id: 'A', text: 'This time next Friday, I will be sitting on a plane.' },
          { id: 'B', text: 'This time next Friday, I will sitting on a plane.' },
          { id: 'C', text: 'This time next Friday, I will be sit on a plane.' },
          { id: 'D', text: 'This time next Friday, I am will be sitting on a plane.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'This time next Friday ชี้จุดเวลาอนาคตที่กำลังทำอยู่ ใช้ will be sitting',
        distractorExplanations: {
          B: 'ขาดคำว่า be',
          C: 'หลัง will be ต้องเป็น sitting (V-ing)',
          D: 'ห้ามใช้ am ซ้อนกับ will',
        },
      },
      {
        promptTh: 'เหตุใดประโยค "Will you be passing the post office on your way home?" จึงนิยมใช้ในการสนทนา?',
        options: [
          { id: 'A', text: 'เพราะเป็นการถามแผนการของอีกฝ่ายอย่างสุภาพโดยไม่กดดัน' },
          { id: 'B', text: 'เพราะเป็นการสั่งให้ไปส่งจดหมายทันที' },
          { id: 'C', text: 'เพราะพูดถึงเหตุการณ์ที่จบไปแล้วเมื่อวาน' },
          { id: 'D', text: 'เพราะ pass เป็น Stative Verb' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Future Continuous ใช้ถามแผนการในอนาคตของผู้อื่นอย่างสุภาพ',
        distractorExplanations: {
          B: 'ไม่ได้เป็นประโยคคำสั่ง',
          C: 'เป็นเรื่องอนาคต ไม่ใช่อดีต',
          D: 'pass เป็น Dynamic Verb',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักการใช้ Future Continuous?',
        options: [
          { id: 'A', text: 'They will be rehearsing when we get there.' },
          { id: 'B', text: 'She will be knowing the truth by tomorrow.' },
          { id: 'C', text: 'I won’t be using my bike this afternoon.' },
          { id: 'D', text: 'Will he be joining us for dinner?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'know เป็น Stative Verb ไม่ใช้รูป Continuous (ควรใช้ will know)',
        distractorExplanations: {
          A: 'rehearse ใช้ will be rehearsing ได้ถูกต้อง',
          C: 'use ใช้ won’t be using ได้ถูกต้อง',
          D: 'join ใช้ Will he be joining ได้ถูกต้อง',
        },
      },
      {
        promptTh: 'ความแตกต่างระหว่าง "I will cook dinner at 6." กับ "I will be cooking dinner at 6." คือข้อใด?',
        options: [
          { id: 'A', text: 'ประโยคแรกสื่อถึงการเริ่มทำหรือความตั้งใจตอน 6 โมง ประโยคหลังสื่อว่าตอน 6 โมงกำลังทำค้างอยู่แล้ว' },
          { id: 'B', text: 'ประโยคแรกเป็นอดีต ประโยคหลังเป็นอนาคต' },
          { id: 'C', text: 'ทั้งสองประโยคผิดไวยากรณ์' },
          { id: 'D', text: 'ประโยคหลังหมายถึงทำอาหารเสร็จแล้วตอน 6 โมง' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Future Continuous แสดงว่าเหตุการณ์กำลังดำเนินอยู่ ณ เวลานั้น',
        distractorExplanations: {
          B: 'ทั้งคู่เป็นอนาคต',
          C: 'ทั้งคู่ถูกไวยากรณ์',
          D: 'ทำเสร็จแล้วตอน 6 โมงคือ Future Perfect (will have cooked)',
        },
      },
      {
        promptTh: 'เติมคำให้สมบูรณ์: "Please don’t text me between 2 and 4 p.m.; I ____ (attend) a workshop."',
        options: [
          { id: 'A', text: 'will be attending' },
          { id: 'B', text: 'will attended' },
          { id: 'C', text: 'was attending' },
          { id: 'D', text: 'have attended' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ระหว่างบ่าย 2 ถึงบ่าย 4 จะกำลังเข้าร่วมอบรมอยู่ ใช้ will be attending',
        distractorExplanations: {
          B: 'will attended ผิดโครงสร้าง',
          C: 'was attending เป็นอดีต',
          D: 'have attended เป็น Present Perfect',
        },
      },
      {
        promptTh: 'ข้อใดเรียงลำดับโครงสร้าง Future Continuous ถูกต้อง?',
        options: [
          { id: 'A', text: 'S + will + be + V-ing' },
          { id: 'B', text: 'S + will + being + V3' },
          { id: 'C', text: 'S + be + will + V-ing' },
          { id: 'D', text: 'S + will + V-ing + be' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'โครงสร้างมาตรฐานคือ S + will + be + V-ing',
        distractorExplanations: {
          B: 'หลัง will ต้องเป็น be ไม่ใช่ being',
          C: 'will ต้องมาก่อน be',
          D: 'be ต้องมาก่อน V-ing',
        },
      },
    ],
    summary: [
      'Future Continuous (will be + V-ing) บอกเหตุการณ์ที่จะกำลังดำเนินอยู่ ณ จุดเวลาหนึ่งในอนาคต',
      'ใช้ถามถึงแผนการของผู้อื่นอย่างสุภาพได้ เช่น Will you be using this?',
      'เป็นเนื้อหาเสริม (Enrichment) ในระดับ Foundation และไม่ใช้กับ Stative Verbs',
    ],
    summaryEn: 'Future Continuous (will be + V-ing) describes actions in progress at a future point or polite inquiries about future plans, excluding stative verbs.',
    relatedLessons: ['F-M07-L05', 'F-M07-L06', 'F-M07-L12'],
    nextLessonId: 'F-M07-L12',
  }),

  // =========================================================================
  // F-M07-L12: Future Perfect (Enrichment)
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L12',
    titleEn: 'Future Perfect',
    titleTh: 'รูปอนาคตกาลสมบูรณ์ (Future Perfect)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L06', 'F-M07-L07'],
    objectives: [
      {
        th: 'เข้าใจโครงสร้าง will have + V3 เพื่อบอกเหตุการณ์ที่จะเสร็จสมบูรณ์ก่อนจุดเวลาหนึ่งในอนาคต',
        en: 'Understand will have + V3 for an action that will be completed before a specific future time.',
        bloom: 'recognition',
      },
      {
        th: 'ใช้ Future Perfect ร่วมกับคำบอกเวลาเช่น by + จุดเวลาอนาคต และ by the time + Present Simple ได้ถูกต้อง',
        en: 'Use Future Perfect accurately with time markers like by + future time and by the time + Present Simple.',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะ Future Perfect (จะเสร็จแล้ว) ออกจาก Future Continuous (จะกำลังทำอยู่) ได้',
        en: 'Distinguish Future Perfect (completed by then) from Future Continuous (in progress then).',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Future Perfect ใช้โครงสร้าง will have + V3 (Past Participle) เพื่อแสดงเหตุการณ์ที่จะเกิดขึ้นและเสร็จสมบูรณ์แล้วก่อนถึงจุดเวลาที่กำหนดในอนาคต (เนื้อหา Enrichment ระดับ Foundation)',
      en: 'The Future Perfect (will have + past participle) expresses an action that will be completed before a specified time or event in the future (enrichment at the Foundation level).',
      altNoteTh: 'หลัง will ต้องใช้ have รูปฐานเสมอ ห้ามเปลี่ยนเป็น will has แม้ประธานจะเป็น He/She/It',
    },
    concepts: [
      {
        headingTh: '1. มองย้อนจากจุดเวลาในอนาคต (Completed before a Future Deadline)',
        explanationTh: 'ลองจินตนาการว่าเราไปยืนอยู่ ณ จุดเวลาในอนาคต เช่น วันศุกร์หน้า แล้วมองย้อนกลับมา: "By next Friday, I will have finished this project." หมายความว่าก่อนหรือภายในวันศุกร์หน้า งานนี้จะทำเสร็จเรียบร้อยแล้ว',
        whyItMattersTh: 'เหมาะมากกับการพูดถึงเป้าหมาย กำหนดส่งงาน (deadline) และความสำเร็จที่คาดว่าจะเกิดขึ้นก่อนเวลาหนึ่ง',
      },
      {
        headingTh: '2. คำสัญญาณสำคัญ: by, before, by the time',
        explanationTh: 'คำว่า by + เวลาอนาคต (by 5 p.m., by tomorrow, by 2030) แปลว่า "ภายใน/ก่อนถึงเวลานั้น" และหากตามด้วยอนุประโยคเวลา เช่น by the time you arrive ให้ใช้ Present Simple ในอนุประโยคนั้น',
        whyItMattersTh: 'ช่วยให้จับคู่คำบอกเส้นตายในอนาคตกับ Future Perfect ได้อย่างแม่นยำ',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้าง: S + will + have + V3 (ปฏิเสธ: won’t have + V3; คำถาม: Will + S + have + V3?) ใช้ have กับประธานทุกตัว',
        scopeTh: 'ห้ามใช้ will has เด็ดขาด',
      },
      {
        ruleTh: 'ใช้คู่กับคำบอกเส้นตายในอนาคต เช่น by tomorrow, by next year, by the time + Present Simple',
        scopeTh: 'ตัวบ่งชี้บริบทของ Future Perfect',
      },
    ],
    patterns: [
      {
        formula: 'S + will + have + V3 + (by + future time)',
        symbols: [
          { symbol: 'will', meaningTh: 'Modal แสดงอนาคต' },
          { symbol: 'have', meaningTh: 'กริยาช่วย Perfect รูปฐาน' },
          { symbol: 'V3', meaningTh: 'Past Participle แสดงความเสร็จสมบูรณ์' },
        ],
        usageNoteTh: 'คำว่า by ในบริบทนี้หมายถึง "ไม่ช้ากว่า / ภายในเวลานั้น"',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I will have finished by five.',
        translationTh: 'ฉันจะทำเสร็จภายในห้าโมงเย็น',
        analysisTh: 'will have finished บอกว่าจะเสร็จสมบูรณ์ก่อนหรือภายในเวลาห้าโมง',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect รูปฐาน' },
          { text: 'finished', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 3' },
          { text: 'by', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเส้นตาย' },
          { text: 'five', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'เวลาห้าโมง' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She will have graduated next June.',
        translationTh: 'เธอจะเรียนจบเรียบร้อยแล้วในเดือนมิถุนายนหน้า',
        analysisTh: 'ประธาน She ยังคงใช้ will have (ไม่ใช่ will has) + graduated',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปฐาน' },
          { text: 'graduated', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 3' },
          { text: 'next', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ขยาย June' },
          { text: 'June', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'เดือนในอนาคต' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They will have built the bridge by 2028.',
        translationTh: 'พวกเขาจะสร้างสะพานเสร็จภายในปี 2028',
        analysisTh: 'by 2028 เป็นจุดกำหนดเสร็จสมบูรณ์ในอนาคต',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'built', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ build' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'bridge', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'by', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเส้นตาย' },
          { text: '2028', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'ปีในอนาคต' },
        ],
      },
      {
        level: 'medium',
        sentence: 'By the time you arrive, we will have eaten.',
        translationTh: 'พอถึงตอนที่คุณมาถึง พวกเราก็คงกินเสร็จแล้ว',
        analysisTh: 'by the time + Present Simple (arrive) คู่กับ Future Perfect (will have eaten)',
        tokens: [
          { text: 'By', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'ส่วนหนึ่งของ by the time' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'time', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนาม' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'arrive', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Present Simple' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานหลัก' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'eaten', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ eat' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Will he have saved enough money by December?',
        translationTh: 'เขาจะเก็บเงินได้มากพอภายในเดือนธันวาคมไหม?',
        analysisTh: 'ประโยคคำถาม Future Perfect ใช้ Will + S + have + V3',
        tokens: [
          { text: 'Will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal หน้าคำถาม' },
          { text: 'he', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปฐาน' },
          { text: 'saved', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 3' },
          { text: 'enough', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'money', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'by', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเส้นตาย' },
          { text: 'December', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'เดือนในอนาคต' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Future Perfect',
      sentence: 'I will have finished by five.',
      translationTh: 'ฉันจะทำเสร็จภายในห้าโมงเย็น',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron I]] [VP [Modal will] [Aux have] [V finished] [PP [P by] [NP [N five]]]]]',
    },
    comparisons: [
      {
        structureA: 'Future Perfect (will have + V3)',
        structureB: 'Future Continuous (will be + V-ing)',
        differenceTh: 'Future Perfect หมายถึงงานจะ "เสร็จแล้ว" ก่อนถึงเวลานั้น ส่วน Future Continuous หมายถึงงานจะ "กำลังทำอยู่" ณ เวลานั้น',
        exampleA: 'By 9 p.m., I will have finished my essay. (เสร็จแล้ว)',
        exampleB: 'At 9 p.m., I will be writing my essay. (กำลังเขียนอยู่)',
      },
    ],
    exceptions: [
      {
        titleTh: 'ห้ามใช้ will has กับประธานเอกพจน์',
        detailTh: 'แม้ประธานจะเป็น he, she, it หรือคำนามเอกพจน์ กริยาหลัง will ต้องเป็นรูปฐาน have เท่านั้น',
        example: 'She will have arrived by noon. (ไม่ใช่ She will has arrived)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Tom will has completed the course by May.',
        corrected: 'Tom will have completed the course by May.',
        whyTh: 'หลัง will ต้องใช้ have รูปฐาน ไม่ใช่ has',
      },
      {
        incorrect: 'By the time you get here, I will have leave.',
        corrected: 'By the time you get here, I will have left.',
        whyTh: 'หลัง will have ต้องใช้กริยาช่อง 3 (left) ไม่ใช่รูปฐาน',
      },
      {
        incorrect: 'By next week, she will finish the book already.',
        corrected: 'By next week, she will have finished the book.',
        whyTh: 'เมื่อมี by + จุดเวลาอนาคตเพื่อเน้นความเสร็จสมบูรณ์ ควรใช้ Future Perfect',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "By 8 p.m. tonight, I ____ my homework."',
        options: [
          { id: 'A', text: 'will have finished' },
          { id: 'B', text: 'will has finished' },
          { id: 'C', text: 'will be finished' },
          { id: 'D', text: 'have finished' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'by 8 p.m. tonight บอกความเสร็จสมบูรณ์ก่อนจุดเวลาอนาคต ใช้ will have finished',
        hints: ['will + have + V3'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "She ____ (read) the whole novel by Sunday."',
        acceptedAnswers: ['will have read'],
        explanationTh: 'แม้ประธานเป็น She ก็ใช้ will have + V3 (read)',
        hints: ['หลัง will ใช้ have เสมอ และ V3 ของ read เขียนเหมือนเดิม'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง (ปฏิเสธ): "We ____ (not / complete) the repairs by Friday."',
        acceptedAnswers: ['will not have completed', "won't have completed"],
        explanationTh: 'รูปปฏิเสธคือ will not / won’t have completed',
        hints: ['won’t + have + V3'],
      },
      {
        promptTh: 'ข้อใดใช้ Future Perfect คู่กับ by the time ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'By the time the train arrives, we will have bought tickets.' },
          { id: 'B', text: 'By the time the train will arrive, we will have bought tickets.' },
          { id: 'C', text: 'By the time the train arrived, we will have bought tickets.' },
          { id: 'D', text: 'By the time the train arrives, we will has bought tickets.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง by the time ใช้ Present Simple (arrives) และประโยคหลักใช้ will have bought',
        hints: ['หลัง by the time ไม่ใช้ will'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Will they ____ (arrive) at the hotel by midnight?"',
        acceptedAnswers: ['have arrived'],
        explanationTh: 'คำถาม Future Perfect: Will + S + have + V3 (arrived)',
        hints: ['have + V3'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมคำในช่องว่าง: "By the end of this year, Maya ____ (save) 20,000 baht."',
        acceptedAnswers: ['will have saved'],
        explanationTh: 'by the end of this year เป็นจุดเวลาอนาคต ใช้ will have saved',
      },
      {
        promptTh: 'เลือกประโยคที่สื่อว่างาน "เสร็จสิ้นแล้ว" ก่อนกำหนดในอนาคต',
        options: [
          { id: 'A', text: 'At 4 p.m., I will be cleaning my room.' },
          { id: 'B', text: 'By 4 p.m., I will have cleaned my room.' },
          { id: 'C', text: 'I cleaned my room at 4 p.m.' },
          { id: 'D', text: 'I am cleaning my room now.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'By 4 p.m. + will have cleaned สื่อว่าทำความสะอาดเสร็จเรียบร้อยก่อนสี่โมงเย็น',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "By the time we ____ (get) to the cinema, the trailers will have ended."',
        acceptedAnswers: ['get'],
        explanationTh: 'หลัง by the time ใช้ Present Simple (get)',
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'He will have written ten pages by noon.' },
          { id: 'B', text: 'She won’t have forgotten our agreement.' },
          { id: 'C', text: 'My brother will has passed the exam by July.' },
          { id: 'D', text: 'Will you have packed your bags before six?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง will ห้ามใช้ has ต้องเป็น will have passed',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "How many countries ____ you ____ (visit) by the time you turn 30?"',
        acceptedAnswers: ['will, have visited', 'will / have visited'],
        explanationTh: 'คำถาม Future Perfect: How many countries will you have visited...?',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Don’t worry; the storm ____ (stop) by tomorrow morning."',
        acceptedAnswers: ['will have stopped'],
        explanationTh: 'stop เบิ้ล p เป็น stopped และใช้ will have stopped',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ Future Perfect ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'By next month, Lisa will have learned how to drive.' },
          { id: 'B', text: 'By next month, Lisa will has learned how to drive.' },
          { id: 'C', text: 'By next month, Lisa will have learn how to drive.' },
          { id: 'D', text: 'By next month, Lisa has learned how to drive.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'โครงสร้าง Future Perfect ที่ถูกต้องคือ will + have + learned (V3)',
        distractorExplanations: {
          B: 'หลัง will ต้องใช้ have ไม่ใช่ has',
          C: 'หลัง have ต้องเป็น V3 (learned) ไม่ใช่ V1',
          D: 'next month เป็นอนาคต ใช้ has learned ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดอธิบายความแตกต่างระหว่าง "by 5 p.m." กับ "at 5 p.m." ในอนาคตได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'by 5 p.m. มักคู่กับ Future Perfect (เสร็จก่อน/ภายใน 5 โมง); at 5 p.m. มักคู่กับ Future Continuous (กำลังทำตอน 5 โมง)' },
          { id: 'B', text: 'ทั้งสองคำใช้เหมือนกันทุกประการ' },
          { id: 'C', text: 'by 5 p.m. ใช้กับอดีตเท่านั้น' },
          { id: 'D', text: 'at 5 p.m. ใช้กับ Future Perfect เสมอ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'by ระบุเส้นตายความสำเร็จ (Future Perfect) ส่วน at ระบุจุดเวลาที่กำลังดำเนินอยู่ (Future Continuous)',
        distractorExplanations: {
          B: 'ความหมายและ Tense ที่นิยมต่างกัน',
          C: 'by + เวลาอนาคตใช้กับอนาคตได้',
          D: 'at 5 p.m. มักใช้กับเหตุการณ์ที่กำลังทำหรือเริ่มตอน 5 โมง',
        },
      },
      {
        promptTh: 'เติมคำให้สมบูรณ์: "By the time the guests ____, we ____ dinner."',
        options: [
          { id: 'A', text: 'arrive / will have prepared' },
          { id: 'B', text: 'will arrive / will have prepared' },
          { id: 'C', text: 'arrive / will has prepared' },
          { id: 'D', text: 'arrived / will have prepared' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง By the time ใช้ Present Simple (arrive) และประโยคหลักใช้ will have prepared',
        distractorExplanations: {
          B: 'ไม่ใช้ will หลัง by the time',
          C: 'ไม่ใช้ will has',
          D: 'arrived (อดีต) ไม่เข้ากับ will have prepared (อนาคต)',
        },
      },
      {
        promptTh: 'คำถามใดถูกต้องใน Future Perfect?',
        options: [
          { id: 'A', text: 'Will she have finished the report by Friday?' },
          { id: 'B', text: 'Will she has finished the report by Friday?' },
          { id: 'C', text: 'Does she will have finished the report?' },
          { id: 'D', text: 'Will she finished the report by Friday?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Will + she + have + finished ถูกต้องสมบูรณ์',
        distractorExplanations: {
          B: 'ห้ามใช้ has หลัง Will',
          C: 'ห้ามใช้ Does ร่วมกับ Will',
          D: 'ขาดคำว่า have',
        },
      },
      {
        promptTh: 'ข้อใดใช้รูป V3 หลัง will have ผิด?',
        options: [
          { id: 'A', text: 'will have written' },
          { id: 'B', text: 'will have taken' },
          { id: 'C', text: 'will have drove' },
          { id: 'D', text: 'will have chosen' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'V3 ของ drive คือ driven ส่วน drove เป็น V2',
        distractorExplanations: {
          A: 'write → written ถูกต้อง',
          B: 'take → taken ถูกต้อง',
          D: 'choose → chosen ถูกต้อง',
        },
      },
      {
        promptTh: 'ประโยค "The movie will have started by the time we get there." มีความหมายว่าอย่างไร?',
        options: [
          { id: 'A', text: 'หนังจะเริ่มฉายไปแล้วก่อนที่พวกเราจะไปถึง' },
          { id: 'B', text: 'หนังจะรอจนกว่าเราจะไปถึงแล้วค่อยเริ่ม' },
          { id: 'C', text: 'หนังจบไปตั้งแต่เมื่อวานแล้ว' },
          { id: 'D', text: 'พวกเรากำลังดูหนังอยู่ตอนนี้' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Future Perfect แสดงว่าการเริ่มฉายของหนังจะเกิดขึ้นเสร็จสิ้นก่อนเวลาที่พวกเราไปถึง',
        distractorExplanations: {
          B: 'ความหมายตรงข้ามกับ Future Perfect',
          C: 'เป็นเหตุการณ์อนาคต ไม่ใช่อดีต',
          D: 'ไม่ใช่เหตุการณ์ตอนนี้',
        },
      },
    ],
    summary: [
      'Future Perfect (will have + V3) ใช้บอกเหตุการณ์ที่จะเสร็จสมบูรณ์ก่อนจุดเวลาหนึ่งในอนาคต',
      'ใช้ will have กับประธานทุกตัว (ห้ามใช้ will has)',
      'มักใช้คู่กับ by + เวลาอนาคต และ by the time + Present Simple และเป็นเนื้อหา Enrichment ในระดับ Foundation',
    ],
    summaryEn: 'Future Perfect (will have + V3) expresses actions completed before a future deadline (often with by / by the time), using have for all subjects.',
    relatedLessons: ['F-M07-L06', 'F-M07-L11', 'F-M07-L13'],
    nextLessonId: 'F-M07-L13',
  }),

  // =========================================================================
  // F-M07-L13: Future Perfect Continuous (Enrichment)
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L13',
    titleEn: 'Future Perfect Continuous',
    titleTh: 'รูปอนาคตกาลสมบูรณ์แบบกำลังดำเนิน (Future Perfect Continuous)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L08', 'F-M07-L12'],
    objectives: [
      {
        th: 'เข้าใจโครงสร้าง will have been + V-ing เพื่อบอกระยะเวลาที่จะทำต่อเนื่องมาจนถึงจุดเวลาหนึ่งในอนาคต',
        en: 'Understand will have been + V-ing for the duration of an action continuing up to a future point in time.',
        bloom: 'recognition',
      },
      {
        th: 'สร้างประโยค Future Perfect Continuous คู่กับ by + เวลาอนาคต และ for + ระยะเวลา ได้ถูกต้อง',
        en: 'Construct Future Perfect Continuous sentences accurately with by + future time and for + duration.',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะ Future Perfect Continuous ออกจาก Future Perfect (เมื่อเป็น Stative Verb หรือเน้นผลสำเร็จ) ได้',
        en: 'Distinguish Future Perfect Continuous from Future Perfect when using stative verbs or focusing on results.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Future Perfect Continuous ใช้โครงสร้าง will have been + V-ing เพื่อเน้นความยาวนานของเหตุการณ์ที่จะดำเนินต่อเนื่องมาจนถึงจุดเวลาที่กำหนดในอนาคต (เป็นรูปที่ซับซ้อนที่สุดในตาราง 12 รูปแบบ และจัดเป็นเนื้อหา Enrichment ในระดับ Foundation)',
      en: 'The Future Perfect Continuous (will have been + V-ing) emphasizes how long an activity will have been in progress up to a specific point in the future (treated as enrichment at the Foundation level).',
      altNoteTh: 'เช่นเดียวกับ Perfect Continuous อื่น ๆ ไม่ใช้กับ Stative Verbs (ให้ใช้ will have + V3 แทน)',
    },
    concepts: [
      {
        headingTh: '1. วัดความยาวนานของเวลา ณ จุดหนึ่งในอนาคต',
        explanationTh: 'โครงสร้างนี้มักมีตัวบอกเวลา 2 ส่วนเสมอ: จุดอ้างอิงในอนาคต (by next month, by 5 p.m.) และระยะเวลาที่สะสมมา (for five years, for two hours) เช่น "By next month, I will have been living here for five years."',
        whyItMattersTh: 'ช่วยให้เห็นวิธีประกอบส่วนประกอบของ Tense-Aspect ครบทั้ง 3 ชั้น (Modal will + Perfect have + Continuous been V-ing)',
      },
      {
        headingTh: '2. ข้อจำกัดและการใช้งานจริงในระดับ Foundation',
        explanationTh: 'ในชีวิตประจำวันและระดับ Foundation รูปนี้พบไม่บ่อยเท่ารูปพื้นฐาน แต่การเข้าใจตรรกะการประกอบคำช่วยให้ถอดความหมายได้ทันทีเมื่อเจอในข้อสอบหรือบทอ่าน และต้องระวังไม่ใช้กับ Stative Verbs',
        whyItMattersTh: 'เข้าใจภาพรวมครบทั้ง 12 รูปแบบโดยไม่ต้องท่องจำแบบแยกส่วน',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้าง: S + will + have + been + V-ing (ปฏิเสธ: won’t have been + V-ing; คำถาม: Will + S + have been + V-ing?)',
        scopeTh: 'ใช้ will have been กับประธานทุกตัว',
      },
      {
        ruleTh: 'หากเป็น Stative Verb (เช่น know, own) หรือเน้นจำนวนผลลัพธ์ที่ทำเสร็จ ให้ใช้ Future Perfect (will have + V3) แทน',
        scopeTh: 'กฎเดียวกับ Present/Past Perfect Continuous',
      },
    ],
    patterns: [
      {
        formula: 'By + (future time), S + will + have + been + V-ing + for + (duration)',
        symbols: [
          { symbol: 'will', meaningTh: 'Modal แสดงอนาคต' },
          { symbol: 'have been', meaningTh: 'ส่วนเชื่อม Perfect + Continuous' },
          { symbol: 'V-ing', meaningTh: 'กริยาหลักแสดงความต่อเนื่อง' },
        ],
        usageNoteTh: 'มักพบคำว่า by ... คู่กับ for ... เสมอเพื่อบอกทั้งจุดอ้างอิงและระยะเวลาสะสม',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I will have been studying for two hours.',
        translationTh: 'ฉันจะเรียนต่อเนื่องครบสองชั่วโมงแล้ว (เมื่อถึงเวลานั้น)',
        analysisTh: 'will have been studying + for two hours เน้นระยะเวลาสะสมจนถึงจุดอ้างอิงอนาคต',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ตัวเลข' },
          { text: 'hours', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามพหูพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'By noon, she will have been driving for hours.',
        translationTh: 'พอถึงเที่ยง เธอจะขับรถต่อเนื่องมาหลายชั่วโมงแล้ว',
        analysisTh: 'By noon เป็นจุดเวลาอนาคต และ for hours เป็นระยะเวลาสะสม',
        tokens: [
          { text: 'By', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกจุดเวลา' },
          { text: 'noon', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'เวลาเที่ยง' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'driving', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'hours', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามพหูพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They will have been working here for ten years.',
        translationTh: 'พวกเขาจะทำงานที่นี่ครบสิบปีแล้ว (ในเวลานั้น)',
        analysisTh: 'เน้นความต่อเนื่องของการทำงานจนครบ 10 ปีในอนาคต',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'working', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'here', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกสถานที่' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'ten', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ตัวเลข' },
          { text: 'years', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามพหูพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'By July, he will have been teaching for a decade.',
        translationTh: 'พอถึงเดือนกรกฎาคม เขาจะสอนหนังสือครบหนึ่งทศวรรษแล้ว',
        analysisTh: 'By July + for a decade ครบองค์ประกอบจุดอ้างอิงและระยะเวลา',
        tokens: [
          { text: 'By', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'July', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'เดือนในอนาคต' },
          { text: 'he', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'teaching', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'decade', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'ระยะเวลา 10 ปี' },
        ],
      },
      {
        level: 'hard',
        sentence: 'When you arrive, we will have been waiting for an hour.',
        translationTh: 'ตอนที่คุณมาถึง พวกเราจะรอมาครบหนึ่งชั่วโมงพอดี',
        analysisTh: 'When you arrive (Present Simple) เป็นจุดอ้างอิงอนาคตของการรอต่อเนื่อง',
        tokens: [
          { text: 'When', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธานบอกเวลา' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'arrive', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Present Simple' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานหลัก' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal อนาคต' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'been', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 ของ be' },
          { text: 'waiting', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูป -ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'hour', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'นามหลัก' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างกริยาวลีใน Future Perfect Continuous',
      sentence: 'I will have been studying for two hours.',
      translationTh: 'ฉันจะเรียนต่อเนื่องครบสองชั่วโมงแล้ว',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron I]] [VP [Modal will] [Aux have] [Aux been] [V studying] [PP [P for] [NP [Det two] [N hours]]]]]',
    },
    comparisons: [
      {
        structureA: 'Future Perfect Continuous (will have been V-ing)',
        structureB: 'Future Perfect (will have + V3)',
        differenceTh: 'Future Perfect Continuous เน้นระยะเวลาที่ทำต่อเนื่องจนถึงจุดอนาคต ส่วน Future Perfect เน้นความเสร็จสมบูรณ์หรือใช้กับ Stative Verbs',
        exampleA: 'By 6 p.m., I will have been reading for three hours. (เน้นเวลาที่อ่านต่อเนื่อง)',
        exampleB: 'By 6 p.m., I will have read three chapters. (เน้นจำนวนที่อ่านจบ)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Stative Verbs ใช้ Future Perfect แทน',
        detailTh: 'เมื่อต้องการบอกระยะเวลาถึงอนาคตกับคำกริยาบอกสภาวะอย่าง know, be, own ต้องใช้ will have + V3 แทน will have been + V-ing',
        example: 'By next year, we will have known each other for ten years.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'By 5 p.m., she will has been working for eight hours.',
        corrected: 'By 5 p.m., she will have been working for eight hours.',
        whyTh: 'หลัง will ต้องใช้ have รูปฐานเสมอ ห้ามใช้ has',
      },
      {
        incorrect: 'They will have waiting for two hours by the time we arrive.',
        corrected: 'They will have been waiting for two hours by the time we arrive.',
        whyTh: 'ห้ามลืมคำว่า been ระหว่าง have และ V-ing',
      },
      {
        incorrect: 'By next month, I will have been knowing him for five years.',
        corrected: 'By next month, I will have known him for five years.',
        whyTh: 'know เป็น Stative Verb ไม่ใช้รูป Continuous',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "By 9 p.m., they ____ for four hours."',
        options: [
          { id: 'A', text: 'will have been studying' },
          { id: 'B', text: 'will has been studying' },
          { id: 'C', text: 'will have studying' },
          { id: 'D', text: 'will been studying' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'โครงสร้าง Future Perfect Continuous คือ will + have + been + V-ing',
        hints: ['will + have + been + V-ing'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "By next June, my dad ____ (work) at this school for 20 years."',
        acceptedAnswers: ['will have been working'],
        explanationTh: 'เน้นระยะเวลาทำงานต่อเนื่องครบ 20 ปีในเดือนมิถุนายนหน้า ใช้ will have been working',
        hints: ['my dad ก็ยังใช้ will have been + V-ing'],
      },
      {
        promptTh: 'ข้อใดต้องใช้ Future Perfect แทน Future Perfect Continuous?',
        options: [
          { id: 'A', text: 'By Friday, I ____ (know) the secret for a week.' },
          { id: 'B', text: 'By 3 p.m., she ____ (practice) piano for two hours.' },
          { id: 'C', text: 'By noon, it ____ (rain) for five hours.' },
          { id: 'D', text: 'By tonight, he ____ (drive) for six hours.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'know เป็น Stative Verb จึงใช้ will have known',
        hints: ['มองหา Stative Verb'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "How long ____ you ____ (live) in Bangkok by 2030?"',
        acceptedAnswers: ['will, have been living', 'will / have been living'],
        explanationTh: 'คำถาม Future Perfect Continuous: How long will you have been living...?',
        hints: ['will + you + have been living'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "By the time the bus arrives, we ____ (stand) here for 30 minutes."',
        acceptedAnswers: ['will have been standing'],
        explanationTh: 'ยืนรอต่อเนื่องครบ 30 นาทีเมื่อรถมาถึง ใช้ will have been standing',
        hints: ['will have been + V-ing'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมคำในช่องว่าง: "By 2029, she ____ (teach) English for fifteen years."',
        acceptedAnswers: ['will have been teaching'],
        explanationTh: 'By 2029 + for fifteen years ใช้ will have been teaching',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง',
        options: [
          { id: 'A', text: 'By 6 p.m., I will have been cooking for two hours.' },
          { id: 'B', text: 'By 6 p.m., I will have being cooking for two hours.' },
          { id: 'C', text: 'By 6 p.m., I will has been cooking for two hours.' },
          { id: 'D', text: 'By 6 p.m., I will have been cook for two hours.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'will + have + been + cooking ถูกต้องสมบูรณ์',
      },
      {
        promptTh: 'เติมคำในช่องว่าง (Stative Verb): "By next month, they ____ (be) married for 25 years."',
        acceptedAnswers: ['will have been'],
        explanationTh: 'be ในความหมายสถานะการแต่งงานใช้ Future Perfect: will have been',
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'He will have been running for an hour by 7 a.m.' },
          { id: 'B', text: 'We will have been waiting since 2 p.m. when he arrives.' },
          { id: 'C', text: 'She will have been owning that shop for ten years by May.' },
          { id: 'D', text: 'Will they have been traveling all night?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'own เป็น Stative Verb ไม่ใช้รูป -ing (ควรใช้ will have owned)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "At 10 p.m., Maya ____ (study) for three hours straight."',
        acceptedAnswers: ['will have been studying'],
        explanationTh: 'เน้นความต่อเนื่อง 3 ชั่วโมงเต็ม ณ เวลา 4 ทุ่ม ใช้ will have been studying',
      },
      {
        promptTh: 'ข้อใดเรียงลำดับกริยาใน Future Perfect Continuous ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'will + have + been + V-ing' },
          { id: 'B', text: 'will + been + have + V-ing' },
          { id: 'C', text: 'have + will + been + V-ing' },
          { id: 'D', text: 'will + have + V-ing + been' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ลำดับคือ Modal (will) → Perfect (have) → Continuous (been + V-ing)',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ Future Perfect Continuous ได้ถูกต้องสมบูรณ์?',
        options: [
          { id: 'A', text: 'By the end of the shift, I will have been working for ten hours.' },
          { id: 'B', text: 'By the end of the shift, I will has been working for ten hours.' },
          { id: 'C', text: 'By the end of the shift, I will have working for ten hours.' },
          { id: 'D', text: 'By the end of the shift, I have been working for ten hours.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'By the end of the shift + for ten hours ใช้ will have been working ถูกต้อง',
        distractorExplanations: {
          B: 'หลัง will ห้ามใช้ has',
          C: 'ขาดคำว่า been',
          D: 'have been working เป็นปัจจุบัน ไม่สอดคล้องกับบริบทอนาคตข้างหน้า',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Future Perfect แทน Future Perfect Continuous อย่างถูกต้อง?',
        options: [
          { id: 'A', text: 'By next week, I will have known Tom for three years.' },
          { id: 'B', text: 'By next week, I will have been knowing Tom for three years.' },
          { id: 'C', text: 'By next week, I will know Tom for three years.' },
          { id: 'D', text: 'By next week, I have known Tom for three years.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'know เป็น Stative Verb จึงใช้ Future Perfect (will have known) กับระยะเวลา for three years',
        distractorExplanations: {
          B: 'know ไม่ใช้รูป -ing',
          C: 'will know ไม่สื่อระยะเวลาสะสม for three years',
          D: 'have known ไม่เข้ากับ By next week',
        },
      },
      {
        promptTh: 'ความแตกต่างระหว่าง "By noon, I will have typed 10 pages." กับ "By noon, I will have been typing for two hours." คือข้อใด?',
        options: [
          { id: 'A', text: 'ประโยคแรกเน้นปริมาณงานที่เสร็จ (10 pages) ประโยคหลังเน้นระยะเวลาที่ทำต่อเนื่อง (for two hours)' },
          { id: 'B', text: 'ประโยคแรกเป็นอดีต ประโยคหลังเป็นอนาคต' },
          { id: 'C', text: 'ประโยคหลังผิดไวยากรณ์' },
          { id: 'D', text: 'ทั้งสองประโยคเน้นจำนวนหน้าเท่ากัน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Future Perfect เน้นผลสำเร็จ/ปริมาณ ส่วน Future Perfect Continuous เน้นระยะเวลาที่ทำต่อเนื่อง',
        distractorExplanations: {
          B: 'ทั้งคู่เป็นอนาคต',
          C: 'ประโยคหลังถูกไวยากรณ์',
          D: 'ประโยคหลังไม่ได้ระบุจำนวนหน้า',
        },
      },
      {
        promptTh: 'เติมคำให้สมบูรณ์: "When the race ends, the runners ____ (run) for over three hours."',
        options: [
          { id: 'A', text: 'will have been running' },
          { id: 'B', text: 'will have runned' },
          { id: 'C', text: 'had been running' },
          { id: 'D', text: 'are running' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'When the race ends (จุดเวลาอนาคต) + for over three hours ใช้ will have been running',
        distractorExplanations: {
          B: 'runned ไม่มีในภาษาอังกฤษ (V3 คือ run)',
          C: 'had been running เป็นอดีต',
          D: 'are running ไม่สื่อระยะเวลาสะสมถึงอนาคต',
        },
      },
      {
        promptTh: 'ข้อใดเป็นคำถาม Future Perfect Continuous ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Will they have been living there for a decade by 2030?' },
          { id: 'B', text: 'Do they will have been living there by 2030?' },
          { id: 'C', text: 'Will they been having living there by 2030?' },
          { id: 'D', text: 'Have they will been living there by 2030?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Will + ประธาน + have + been + V-ing ถูกต้องตามโครงสร้าง',
        distractorExplanations: {
          B: 'ไม่ใช้ Do ร่วมกับ Will',
          C: 'สลับลำดับ been having ผิด',
          D: 'สลับตำแหน่ง Have กับ will ผิด',
        },
      },
      {
        promptTh: 'เหตุใดในโครงสร้าง "will have been studying" จึงเรียงคำเช่นนี้?',
        options: [
          { id: 'A', text: 'ตามลำดับกริยาช่วยสากลของภาษาอังกฤษ: Modal (will) → Perfect (have) → Continuous (be + V-ing)' },
          { id: 'B', text: 'เพราะเป็นคำประสมที่ต้องจำแบบสุ่มไม่มีกฎ' },
          { id: 'C', text: 'เพราะ been เป็นคำนามที่ทำหน้าที่กรรม' },
          { id: 'D', text: 'เพราะ studying เป็นคำคุณศัพท์' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ลำดับกริยาช่วยเรียงตามกฎตายตัว: Modal + Perfect + Progressive + Main Verb',
        distractorExplanations: {
          B: 'มีกฎลำดับที่ชัดเจนและเป็นระบบ',
          C: 'been เป็นกริยาช่วยรูป V3 ของ be ไม่ใช่คำนาม',
          D: 'studying เป็นกริยาหลักรูป -ing',
        },
      },
    ],
    summary: [
      'Future Perfect Continuous (will have been + V-ing) เน้นความยาวนานของการกระทำที่ต่อเนื่องจนถึงจุดเวลาหนึ่งในอนาคต',
      'มักปรากฏคู่กับตัวบอกจุดเวลาอนาคต (by ...) และตัวบอกระยะเวลา (for ...)',
      'เป็นเนื้อหา Enrichment ในระดับ Foundation และต้องเปลี่ยนไปใช้ Future Perfect (will have + V3) เมื่อเป็น Stative Verbs',
    ],
    summaryEn: 'Future Perfect Continuous (will have been + V-ing) highlights duration up to a future point, following the Modal + Perfect + Progressive order and serving as enrichment.',
    relatedLessons: ['F-M07-L01', 'F-M07-L10', 'F-M07-L12'],
    nextLessonId: 'F-M07-L14',
  }),

  // =========================================================================
  // F-M07-L14: Tense Comparison and Context
  // =========================================================================
  createFullLesson({
    id: 'F-M07-L14',
    titleEn: 'Tense Comparison and Context',
    titleTh: 'การเปรียบเทียบ Tense ตามบริบทและเส้นเวลา (Timelines)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 18,
    prerequisites: ['F-M07-L02', 'F-M07-L04', 'F-M07-L07'],
    objectives: [
      {
        th: 'เปรียบเทียบและเลือกใช้ Tense ที่เหมาะสมจากตัวบ่งชี้เวลา (since/for, finished time, timelines) ได้',
        en: 'Compare and select appropriate tenses using time markers (since/for, finished time, timelines).',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะคู่ Tense ที่สับสนบ่อยได้: Present Simple vs Continuous, Past Simple vs Present Perfect, Past Simple vs Past Continuous/Perfect',
        en: 'Distinguish commonly confused tense pairs: Present Simple vs Continuous, Past Simple vs Present Perfect, and Past Simple vs Past Continuous/Perfect.',
        bloom: 'understanding',
      },
      {
        th: 'วิเคราะห์บริบททั้งประโยคและย่อหน้าเพื่อรักษาความสอดคล้องของ Tense (Tense Consistency) ได้ถูกต้อง',
        en: 'Analyze sentence and paragraph context to maintain accurate tense consistency.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'การเลือก Tense ในการใช้งานจริงไม่ได้ดูเพียงคำแปลภาษาไทย แต่ต้องพิจารณาเส้นเวลา (Timeline) จุดอ้างอิง ความเชื่อมโยงกับปัจจุบัน และตัวบ่งชี้บริบท เช่น คำว่า since/for, เวลาที่จบสิ้นแล้ว (Finished Time) และลำดับก่อน-หลังของเหตุการณ์',
      en: 'Choosing the right tense in real context depends on the timeline, reference point, link to the present, and contextual cues such as since/for, finished past time markers, and event sequencing.',
      altNoteTh: 'ในระดับ Foundation ให้ยึดกลุ่ม Simple, Continuous และ Present Perfect เป็นแกนหลักในการสื่อสาร',
    },
    concepts: [
      {
        headingTh: '1. เส้นเวลา (Timeline): จบขาดในอดีต vs เชื่อมถึงปัจจุบัน',
        explanationTh: 'จุดตัดสินสำคัญที่สุดระหว่าง Past Simple กับ Present Perfect คือ "เวลานั้นจบลงแล้วหรือยัง": ถ้ามีคำว่า yesterday, in 2020, two days ago (Finished Time) เส้นเวลาขาดจากปัจจุบันแล้ว ต้องใช้ Past Simple แต่ถ้าใช้ since 2020, for five years หรือพูดถึงผล/ประสบการณ์ถึงตอนนี้ เส้นเวลายังเชื่อมถึงปัจจุบัน ต้องใช้ Present Perfect',
        whyItMattersTh: 'เป็นจุดที่ผู้เรียนไทยผิดพลาดบ่อยที่สุด เพราะภาษาไทยใช้คำว่า "แล้ว" ได้ทั้งสองกรณี',
      },
      {
        headingTh: '2. การเลือกใช้ในบริบทเล่าเรื่องและย่อหน้า (Context & Consistency)',
        explanationTh: 'เมื่อเล่าเรื่องในอดีต ต้องคุมกรอบเวลาให้อยู่ในอดีตอย่างสม่ำเสมอ (Past Simple สำหรับเหตุการณ์หลัก, Past Continuous สำหรับฉากหลังที่กำลังทำ, Past Perfect สำหรับเหตุการณ์ที่เกิดก่อนหน้านั้น) ไม่กระโดดสลับเป็น Present โดยไม่มีเหตุผล',
        whyItMattersTh: 'ทำให้งานเขียนและการเล่าเรื่องเป็นธรรมชาติ ไม่ทำให้ผู้อ่านสับสนเรื่องเวลา',
      },
    ],
    rules: [
      {
        ruleTh: 'Finished Past Time (yesterday, last week, in 2019, ... ago) → ใช้ Past Simple (ห้ามใช้ Present Perfect)',
        scopeTh: 'กฎเหล็กในการแยก Past Simple ออกจาก Present Perfect',
      },
      {
        ruleTh: 'Unfinished Time / Link to Now (since + จุดเริ่ม, for + ระยะเวลาถึงตอนนี้, yet, already, ever) → ใช้ Present Perfect / Present Perfect Continuous',
        scopeTh: 'ใช้เมื่อเหตุการณ์ยังต่อเนื่องหรือส่งผลถึงปัจจุบัน',
      },
      {
        ruleTh: 'กิจวัตร/ความจริง/Stative Verbs → Present Simple; กำลังทำตอนนี้/ชั่วคราว → Present Continuous',
        scopeTh: 'การเลือกใช้ในกรอบเวลาปัจจุบัน',
      },
    ],
    patterns: [
      {
        formula: '[Finished Past] V2  |  [Past → Now] have/has + V3  |  [Earlier Past] had + V3',
        symbols: [
          { symbol: 'V2', meaningTh: 'Past Simple (เหตุการณ์จบขาดในอดีต)' },
          { symbol: 'have/has + V3', meaningTh: 'Present Perfect (อดีตเชื่อมถึงปัจจุบัน)' },
          { symbol: 'had + V3', meaningTh: 'Past Perfect (อดีตก่อนอดีตอีกเหตุการณ์)' },
        ],
        usageNoteTh: 'ตรวจสอบคำบอกเวลาและจุดอ้างอิงในประโยคก่อนตัดสินใจผันกริยาเสมอ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I lived in Chiang Mai in 2018.',
        translationTh: 'ฉันเคยอาศัยอยู่ที่เชียงใหม่ในปี 2018 (ตอนนี้ไม่ได้อยู่แล้ว)',
        analysisTh: 'in 2018 เป็นเวลาอดีตที่จบแล้ว (Finished Time) จึงใช้ Past Simple (lived)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'lived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Simple' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกสถานที่' },
          { text: 'Chiang', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Proper Noun' },
          { text: 'Mai', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Proper Noun' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเวลา' },
          { text: '2018', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'ปีที่จบไปแล้ว' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I have lived in Bangkok since 2019.',
        translationTh: 'ฉันอาศัยอยู่ที่กรุงเทพฯ มาตั้งแต่ปี 2019 (ตอนนี้ก็ยังอยู่)',
        analysisTh: 'since 2019 เชื่อมจากอดีตมาถึงปัจจุบัน จึงใช้ Present Perfect (have lived)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'lived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่อง 3' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'Bangkok', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Proper Noun' },
          { text: 'since', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกจุดเริ่มต้น' },
          { text: '2019', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'ปีเริ่มต้น' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She usually walks, but today she is cycling.',
        translationTh: 'ปกติเธอเดิน แต่แต่วันนี้เธอกำลังปั่นจักรยาน',
        analysisTh: 'usually คู่กับ Present Simple (walks) ส่วน today เป็นสถานการณ์ชั่วคราวเฉพาะวันนี้ใช้ Present Continuous (is cycling)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'usually', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกความถี่' },
          { text: 'walks', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Present Simple' },
          { text: 'but', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธานขัดแย้ง' },
          { text: 'today', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'วันนี้ (ชั่วคราว)' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'cycling', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Present Continuous' },
        ],
      },
      {
        level: 'medium',
        sentence: 'While we were eating, the lights went out.',
        translationTh: 'ขณะที่พวกเรากำลังกินข้าว ไฟก็ดับลง',
        analysisTh: 'ฉากหลังกำลังดำเนินอยู่ (were eating) แล้วเหตุการณ์สั้นเข้ามาแทรก (went out)',
        tokens: [
          { text: 'While', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธาน' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'were', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'eating', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Continuous' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'lights', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานหลัก' },
          { text: 'went', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Simple' },
          { text: 'out', wordClass: 'Prt', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Particle ของ phrasal verb' },
        ],
      },
      {
        level: 'hard',
        sentence: 'When I reached the station, the bus had left.',
        translationTh: 'ตอนที่ฉันไปถึงสถานี รถบัสก็ออกไปแล้ว',
        analysisTh: 'เปรียบเทียบลำดับอดีต: had left เกิดก่อน reached',
        tokens: [
          { text: 'When', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธาน' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'reached', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Simple เหตุการณ์หลัง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'station', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'bus', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานหลัก' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Past Perfect' },
          { text: 'left', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 เหตุการณ์ก่อน' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างเปรียบเทียบ Present Perfect กับจุดเริ่มต้นเวลา',
      sentence: 'I have lived in Bangkok since 2019.',
      translationTh: 'ฉันอาศัยอยู่ที่กรุงเทพฯ มาตั้งแต่ปี 2019',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron I]] [VP [Aux have] [V lived] [PP [P in] [NP [N Bangkok]]] [PP [P since] [NP [N 2019]]]]]',
    },
    comparisons: [
      {
        structureA: 'Past Simple (V2) — Finished Time',
        structureB: 'Present Perfect (have/has + V3) — Unfinished / Link to Now',
        differenceTh: 'Past Simple ใช้กับช่วงเวลาที่ปิดจบแล้วในอดีต (yesterday, in 2018) ส่วน Present Perfect ใช้เมื่อเวลาหรือผลยังเชื่อมถึงปัจจุบัน (since 2019, for 3 years, today)',
        exampleA: 'I worked there for two years (from 2016 to 2018).',
        exampleB: 'I have worked here for two years (and I still work here).',
      },
      {
        structureA: 'Present Simple (กิจวัตร/ถาวร)',
        structureB: 'Present Continuous (กำลังทำ/ชั่วคราว)',
        differenceTh: 'Present Simple บอกสิ่งที่ทำเป็นประจำหรือถาวร ส่วน Present Continuous บอกสิ่งที่ทำอยู่ตอนนี้หรือแค่ชั่วคราว',
        exampleA: 'He works in a bank.',
        exampleB: 'He is working from home this week.',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ for กับ Past Simple vs Present Perfect',
        detailTh: 'for ไม่ได้ใช้กับ Present Perfect เสมอไป! หากช่วงเวลานั้นจบลงไปแล้วในอดีต (เช่น เคยอยู่ที่นั่น 2 ปีแล้วย้ายออกมานานแล้ว) ให้ใช้ Past Simple + for',
        example: 'She lived in London for two years before moving to Thailand.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I have graduated from high school in 2021.',
        corrected: 'I graduated from high school in 2021.',
        whyTh: 'in 2021 เป็นเวลาอดีตที่จบแล้ว ต้องใช้ Past Simple (graduated)',
      },
      {
        incorrect: 'She is living here since 2020.',
        corrected: 'She has lived here since 2020.',
        whyTh: 'since 2020 บอกความต่อเนื่องจากอดีตถึงปัจจุบัน ต้องใช้ Present Perfect (ไม่ใช่ Present Continuous)',
      },
      {
        incorrect: 'Every day, he is drinking two cups of coffee.',
        corrected: 'Every day, he drinks two cups of coffee.',
        whyTh: 'Every day เป็นกิจวัตรประจำวัน ต้องใช้ Present Simple (drinks)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "My uncle ____ in Phuket for ten years, from 2005 to 2015."',
        options: [
          { id: 'A', text: 'has lived' },
          { id: 'B', text: 'lived' },
          { id: 'C', text: 'lives' },
          { id: 'D', text: 'is living' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ช่วงปี 2005 to 2015 จบลงไปแล้วในอดีต จึงใช้ Past Simple (lived)',
        hints: ['ดูที่ช่วงเวลา from 2005 to 2015 ว่าจบหรือยัง'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "We ____ each other since elementary school."',
        options: [
          { id: 'A', text: 'knew' },
          { id: 'B', text: 'are knowing' },
          { id: 'C', text: 'have known' },
          { id: 'D', text: 'know' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'since elementary school เชื่อมจากอดีตถึงปัจจุบัน และ know เป็น Stative Verb จึงใช้ have known',
        hints: ['มี since เชื่อมถึงปัจจุบัน'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Look! It ____ (snow) outside right now."',
        acceptedAnswers: ['is snowing'],
        explanationTh: 'Look! ... right now ชี้เหตุการณ์กำลังเกิดขึ้นตอนนี้ ใช้ is snowing',
        hints: ['เหตุการณ์กำลังเกิดตอนนี้ใช้ is + V-ing'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "When I called Tom last night, he ____ (study) for his exam."',
        acceptedAnswers: ['was studying'],
        explanationTh: 'เมื่อคืนตอนที่โทรไป (called) เขากำลังอ่านหนังสืออยู่ (was studying)',
        hints: ['เหตุการณ์ที่กำลังทำค้างในอดีตใช้ was/were + V-ing'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "By the time we got to the airport, the plane ____ (take) off."',
        acceptedAnswers: ['had taken'],
        explanationTh: 'เครื่องบินขึ้นไปก่อนที่พวกเราจะไปถึงสนามบิน (got - อดีต) ใช้ had taken',
        hints: ['อดีตที่เกิดก่อนอีกเหตุการณ์ในอดีตใช้ had + V3'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่สอดคล้องกับความหมาย: "คุณครูยังสอนอยู่ที่โรงเรียนนี้จนถึงปัจจุบัน"',
        options: [
          { id: 'A', text: 'Ms. Nida taught here for eight years.' },
          { id: 'B', text: 'Ms. Nida has taught here for eight years.' },
          { id: 'C', text: 'Ms. Nida was teaching here in 2018.' },
          { id: 'D', text: 'Ms. Nida had taught here before retiring.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Present Perfect (has taught + for eight years) สื่อว่ายังทำต่อเนื่องมาจนถึงปัจจุบัน',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Every morning, Maya ____ (drink) green tea, but today she ____ (drink) coffee."',
        acceptedAnswers: ['drinks, is drinking', 'drinks / is drinking'],
        explanationTh: 'Every morning (กิจวัตร) ใช้ drinks; today (เฉพาะวันนี้ชั่วคราว) ใช้ is drinking',
      },
      {
        promptTh: 'ข้อใดใช้ Tense ผิดบริบทเวลา?',
        options: [
          { id: 'A', text: 'I visited Chiang Rai two years ago.' },
          { id: 'B', text: 'She has worked at this hospital since 2021.' },
          { id: 'C', text: 'They have moved to Bangkok last month.' },
          { id: 'D', text: 'While I was walking, I found a coin.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'last month เป็นเวลาอดีตที่จบแล้ว ห้ามใช้ have moved ต้องใช้ moved',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "I promise I ____ (call) you as soon as I ____ (land)."',
        acceptedAnswers: ['will call, land', 'will call / land'],
        explanationTh: 'คำสัญญาใช้ will call และหลัง as soon as ใช้ Present Simple (land)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "He ____ (not / see) his cousin since last Songkran."',
        acceptedAnswers: ['has not seen', "hasn't seen"],
        explanationTh: 'since last Songkran เชื่อมถึงปัจจุบัน ใช้ hasn’t seen',
      },
      {
        promptTh: 'ข้อใดรักษาความสอดคล้องของ Tense ในการเล่าเรื่องอดีตได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Yesterday I went to the market and buy some fruit.' },
          { id: 'B', text: 'Yesterday I went to the market and bought some fruit.' },
          { id: 'C', text: 'Yesterday I go to the market and bought some fruit.' },
          { id: 'D', text: 'Yesterday I have gone to the market and bought some fruit.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ทั้ง went และ bought เป็น Past Simple สอดคล้องกับ Yesterday ทั้งประโยค',
      },
    ],
    assessment: [
      {
        promptTh: 'เปรียบเทียบประโยค A: "I worked at that cafe for two years." กับ B: "I have worked at that cafe for two years." ข้อใดสรุปถูกต้อง?',
        options: [
          { id: 'A', text: 'ประโยค A หมายถึงเลิกทำที่นั่นแล้ว ประโยค B หมายถึงปัจจุบันก็ยังทำอยู่ที่นั่น' },
          { id: 'B', text: 'ประโยค A หมายถึงปัจจุบันยังทำอยู่ ประโยค B หมายถึงเลิกทำแล้ว' },
          { id: 'C', text: 'ประโยค A ผิดไวยากรณ์เพราะมีคำว่า for' },
          { id: 'D', text: 'ทั้งสองประโยคหมายถึงอนาคต' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Past Simple + for บอกระยะเวลาในอดีตที่จบไปแล้ว ส่วน Present Perfect + for เชื่อมต่อมาถึงปัจจุบัน',
        distractorExplanations: {
          B: 'สลับความหมายกัน',
          C: 'for ใช้กับ Past Simple ได้เมื่อช่วงเวลานั้นจบไปแล้ว',
          D: 'ไม่มีรูปอนาคตในสองประโยคนี้',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ตัวบ่งชี้เวลาได้ถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'We have finished the project yesterday.' },
          { id: 'B', text: 'She is knowing the answer right now.' },
          { id: 'C', text: 'He has been waiting here since 9 a.m.' },
          { id: 'D', text: 'When she will arrive, we will start.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'since 9 a.m. ใช้กับ Present Perfect Continuous (has been waiting) ได้ถูกต้อง',
        distractorExplanations: {
          A: 'yesterday ใช้กับ Present Perfect ไม่ได้',
          B: 'know เป็น Stative Verb ไม่ใช้รูป -ing',
          D: 'หลัง when ที่บอกอนาคตต้องใช้ Present Simple (arrives)',
        },
      },
      {
        promptTh: 'ในย่อหน้าเล่าเรื่อง: "Last Saturday, we ____ (drive) to Hua Hin. While Dad ____ (drive), we ____ (sing) songs." ควรเติมข้อใด?',
        options: [
          { id: 'A', text: 'drove / was driving / sang' },
          { id: 'B', text: 'have driven / drives / sing' },
          { id: 'C', text: 'drove / is driving / sang' },
          { id: 'D', text: 'drive / was driving / will sing' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Last Saturday คุมบริบททั้งหมดให้อยู่ในอดีต: drove (Past Simple), was driving (Past Continuous), sang (Past Simple)',
        distractorExplanations: {
          B: 'ใช้ Present กับ Last Saturday ไม่ได้',
          C: 'is driving เป็นปัจจุบัน ขัดกับบริบทอดีต',
          D: 'drive (ปัจจุบัน) และ will sing (อนาคต) ขัดกับ Last Saturday',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "yet" หรือ "already" ผิดตำแหน่ง/ผิดชนิดประโยค?',
        options: [
          { id: 'A', text: 'Have you eaten lunch yet?' },
          { id: 'B', text: 'I have already sent the email.' },
          { id: 'C', text: 'She hasn’t arrived already.' },
          { id: 'D', text: 'They haven’t decided yet.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในประโยคปฏิเสธต้องใช้ yet ไม่ใช่ already',
        distractorExplanations: {
          A: 'yet ท้ายคำถามถูกต้อง',
          B: 'already ในบอกเล่าถูกต้อง',
          D: 'yet ท้ายปฏิเสธถูกต้อง',
        },
      },
      {
        promptTh: 'หากเห็นท้องฟ้ามืดครึ้มและมีลมแรง ข้อใดเหมาะสมที่สุดในการพูดถึงฝนที่กำลังจะตก?',
        options: [
          { id: 'A', text: 'It is going to rain.' },
          { id: 'B', text: 'It rained yesterday.' },
          { id: 'C', text: 'It has rained since tomorrow.' },
          { id: 'D', text: 'It rains right now.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'มีหลักฐานชัดเจนในปัจจุบัน (เมฆมืดและลมแรง) ใช้ be going to',
        distractorExplanations: {
          B: 'yesterday เป็นอดีต ไม่ใช่การคาดการณ์',
          C: 'since tomorrow ผิดตรรกะเวลา',
          D: 'เหตุการณ์กำลังเกิดตอนนี้ใช้ is raining ไม่ใช่ rains',
        },
      },
      {
        promptTh: 'ข้อใดเรียงลำดับเหตุการณ์บนเส้นเวลาจาก "เกิดก่อนที่สุด" ไป "ล่าสุด" ได้ถูกต้องสำหรับประโยค: "When I arrived, they had eaten, and now they are resting."?',
        options: [
          { id: 'A', text: 'had eaten → arrived → are resting' },
          { id: 'B', text: 'arrived → had eaten → are resting' },
          { id: 'C', text: 'are resting → arrived → had eaten' },
          { id: 'D', text: 'had eaten → are resting → arrived' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Past Perfect (had eaten) เกิดก่อน Past Simple (arrived) และ Present Continuous (are resting) คือปัจจุบันล่าสุด',
        distractorExplanations: {
          B: 'had eaten ต้องเกิดก่อน arrived',
          C: 'are resting คือปัจจุบัน ไม่ใช่เกิดก่อนสุด',
          D: 'arrived เป็นอดีต เกิดก่อน are resting (ปัจจุบัน)',
        },
      },
    ],
    summary: [
      'ตรวจสอบเส้นเวลาเสมอ: อดีตที่จบขาดแล้ว (yesterday, in 2018) ใช้ Past Simple ส่วนอดีตที่เชื่อมถึงปัจจุบัน (since, for ถึงตอนนี้) ใช้ Present Perfect',
      'ใช้ Tense ให้สอดคล้องกันทั้งประโยคและย่อหน้า (Tense Consistency) เช่น คุมกรอบอดีตด้วย Past Simple / Continuous / Perfect',
      'คำเชื่อมเวลาอย่าง when, as soon as, by the time ที่พูดถึงอนาคต ให้ใช้ Present Simple ในอนุประโยคนั้นแทน will',
    ],
    summaryEn: 'Select tenses using timeline cues—finished past markers require Past Simple, past-to-now links require Present Perfect, and narratives require tense consistency.',
    relatedLessons: ['F-M07-L01', 'F-M07-L04', 'F-M07-L07'],
    nextLessonId: 'F-M08-L01',
  }),
];
