import { createFullLesson } from '../lessonFactory.ts';
import type { GrammarLesson } from '../../../../lib/grammar/types.ts';

export const F_M10_LESSONS: GrammarLesson[] = [
  // =========================================================================
  // F-M10-L01: To-infinitive
  // =========================================================================
  createFullLesson({
    id: 'F-M10-L01',
    titleEn: 'To-infinitive: to + Base Verb',
    titleTh: 'รูปกริยาไม่แท้ที่มี to นำหน้า (To-infinitive: to + V1)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L03', 'F-M02-L01'],
    objectives: [
      {
        th: 'ระบุรูป to-infinitive (to + V1) และแยกออกจากบุพบท to + คำนามได้ถูกต้อง',
        en: 'Identify to-infinitive (to + base verb) and distinguish it from the preposition "to + noun".',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจหน้าที่ของ to-infinitive ในประโยค ทั้งเป็นกรรมของกริยา ประธาน หรือส่วนขยาย',
        en: 'Understand the grammatical functions of to-infinitive clauses as object, subject, or modifier.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ to-infinitive ร่วมกับกริยาพื้นฐาน เช่น want, need, hope, like, plan และสร้างรูปปฏิเสธ not to + V1 ได้',
        en: 'Use to-infinitive after common verbs (want, need, hope, plan) and form negative "not to + V1".',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'To-infinitive คือรูปกริยาไม่แท้ (Non-finite Verb) ที่ประกอบด้วยคำนำหน้ากริยาไม่แท้ to (Infinitive Marker) ตามด้วยกริยารูปฐาน (Base Form / V1) ที่ไม่ผันตามประธานหรือกาล เช่น to study, to go โดยตัวมันเองไม่แสดง Tense และมักทำหน้าที่เป็นกรรมของกริยา ประธาน หรือส่วนเติมเต็มในประโยค',
      en: 'A to-infinitive is a non-finite verb form consisting of the infinitive marker "to" followed by the base form of a verb (e.g., to study, to go). It does not inflect for tense or subject agreement and can function as an object, subject, or complement.',
      altNoteTh: 'ในโครงสร้างไวยากรณ์ร่วมสมัย กลุ่ม "to + V1" มักวิเคราะห์เป็น Non-finite Clause ที่ไม่มีประธานปรากฏชัด (เช่น I want [to study]) โดย "to" มีชนิดคำเป็น Inf (Infinitive Marker) ไม่ใช่ Preposition',
    },
    concepts: [
      {
        headingTh: 'กริยาไม่ผันรูป (Non-finite) ไม่เติม -s / -ed / -ing หลัง to',
        explanationTh: 'หลังคำว่า to ที่เป็น Infinitive Marker กริยาจะต้องอยู่ในรูปฐาน (Base Form / V1) เสมอ ไม่ว่าประธานจะเป็นเอกพจน์หรือประโยคจะเป็นอดีต เช่น "She wanted to study." (ไม่ใช่ to studied หรือ to studies) เพราะกริยาหลัก (wanted) เป็นตัวรับ Tense ไปแล้ว',
        whyItMattersTh: 'เป็นกฎสำคัญที่ช่วยป้องกันข้อผิดพลาดยอดนิยมในการผันกริยาซ้ำซ้อนหลัง to เช่น "He wants to goes" หรือ "They decided to went"',
      },
      {
        headingTh: 'แยก "to + V1" (Infinitive) ออกจาก "to + Noun/Pronoun" (Preposition)',
        explanationTh: 'คำว่า "to" ในภาษาอังกฤษมี 2 บทบาทหลัก: ถ้าตามด้วยกริยารูปฐาน (to study, to sleep) คือ Infinitive Marker (Inf) แต่ถ้าตามด้วยคำนาม สรรพนาม หรือสถานที่ (to school, to Bangkok, to me) คือ Preposition (P)',
        whyItMattersTh: 'เมื่อเข้าใจความแตกต่างนี้ จะไม่สับสนเวลาเจอสำนวนอย่าง "look forward to" ที่เป็น Preposition ซึ่งต้องตามด้วย V-ing (Gerund) ไม่ใช่ V1',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้างหลักคือ to + Base Verb (V1) ห้ามเติม -s, -es, -ed, หรือ -ing ที่กริยาหลัง to ในรูป Infinitive',
        scopeTh: 'ใช้กับทุกประธานและทุก Tense ของกริยาหลักในประโยค',
      },
      {
        ruleTh: 'รูปปฏิเสธของ to-infinitive ให้วาง not ไว้หน้า to เป็น "not to + V1" (ไม่นิยมแทรกไว้หลัง to ในภาษาเขียนมาตรฐาน)',
        scopeTh: 'ใช้เมื่อต้องการปฏิเสธตัวกริยาไม่แท้ เช่น "I decided not to go."',
      },
    ],
    patterns: [
      {
        formula: 'S + V (finite) + [to + V1]',
        symbols: [
          { symbol: 'S', meaningTh: 'Subject (ประธาน)' },
          { symbol: 'V (finite)', meaningTh: 'กริยาหลักที่ผันตามประธานและ Tense เช่น want, wants, wanted' },
          { symbol: 'to + V1', meaningTh: 'To-infinitive ทำหน้าที่เป็นกรรมหรือส่วนเติมเต็ม' },
        ],
        usageNoteTh: 'กริยาหลักจะเป็นตัวเดียวที่ผันตามกาลและพจน์ ส่วนกริยาหลัง to จะคงรูปฐานเสมอ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I want to study.',
        translationTh: 'ฉันอยากเรียน',
        analysisTh: 'want เป็นกริยาหลักแท้ (Finite) ส่วน "to study" เป็น to-infinitive ทำหน้าที่เป็นกรรมของ want',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'want', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive marker' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O', noteTh: 'กริยารูปฐาน (V1)' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She needs to rest.',
        translationTh: 'เธอจำเป็นต้องพักผ่อน',
        analysisTh: 'สังเกตว่า needs เติม -s ตามประธาน She แต่ rest หลัง to คงรูปฐาน V1 ไม่เติม -s',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'needs', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'rest', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They plan to visit Chiang Mai.',
        translationTh: 'พวกเขาวางแผนจะไปเที่ยวเชียงใหม่',
        analysisTh: 'อนุประโยคไม่แท้ "to visit Chiang Mai" มีกรรมของตัวเองคือ Chiang Mai ซ้อนอยู่ภายใน',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'plan', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'visit', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'Chiang', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'Mai', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'He promised not to be late.',
        translationTh: 'เขาสัญญาว่าจะไม่มาสาย',
        analysisTh: 'รูปปฏิเสธของ to-infinitive วาง not ไว้หน้า to เป็น "not to be" โดยกริยาหลัง to ใช้รูปฐาน be (ไม่ใช่ is/was)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'promised', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'ปฏิเสธหน้า to-infinitive' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'be', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'late', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
        ],
      },
      {
        level: 'hard',
        sentence: 'To learn English takes time.',
        translationTh: 'การเรียนภาษาอังกฤษต้องใช้เวลา',
        analysisTh: 'ทั้งก้อน "To learn English" เป็น Non-finite Clause ที่ทำหน้าที่เป็นประธาน (S) ของกริยาเอกพจน์ takes',
        tokens: [
          { text: 'To', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'learn', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'takes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเอกพจน์ตามประธานที่เป็นวลี/อนุประโยค' },
          { text: 'time', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง To-infinitive Clause ทำหน้าที่กรรม: I want to study.',
      sentence: 'I want to study.',
      translationTh: 'ฉันอยากเรียน',
      bracketNotation: '[S [NP [Pron I]] [VP [V want] [Clause [Inf to] [VP [V study]]]]]',
    },
    comparisons: [
      {
        structureA: 'To-infinitive (to + V1)',
        structureB: 'Prepositional Phrase (to + Noun)',
        differenceTh: 'to + V1 เป็นรูปกริยาไม่แท้ ส่วน to + คำนาม เป็นบุพบทวลีบอกทิศทางหรือผู้รับ',
        exampleA: 'I want to sleep. (to + กริยา sleep)',
        exampleB: 'I walk to school. (to + คำนาม school)',
      },
      {
        structureA: 'Finite Verb (กริยาแท้)',
        structureB: 'To-infinitive (กริยาไม่แท้)',
        differenceTh: 'กริยาแท้ผันตามประธานและ Tense ได้ แต่ to-infinitive ไม่ผันรูปและคง V1 เสมอ',
        exampleA: 'She wants water. (ผันเติม -s)',
        exampleB: 'She wants to drink water. (drink ไม่เติม -s)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Split Infinitive (การแทรก Adv ระหว่าง to กับ V1)',
        detailTh: 'ในภาษาพูดและการเขียนสมัยใหม่ บางครั้งมีการวาง Adverb ไว้ระหว่าง to และ V1 เพื่อเน้นความหมาย เช่น "to really understand" แต่ในข้อสอบไวยากรณ์พื้นฐานมักนิยมวาง Adv ไว้หลังกริยาหรือหน้า to มากกว่า',
        registerNoteTh: 'ยอมรับได้ในภาษาปัจจุบัน แต่ควรระวังในข้อสอบทางการ',
        example: 'She tried to carefully explain the rule.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He wants to studies English.',
        corrected: 'He wants to study English.',
        whyTh: 'หลัง to ต้องใช้กริยารูปฐาน (V1) เสมอ ห้ามเติม -s แม้ประธาน He จะเป็นเอกพจน์ (wants ผันไปแล้ว)',
      },
      {
        incorrect: 'I decided to not go out.',
        corrected: 'I decided not to go out.',
        whyTh: 'รูปปฏิเสธมาตรฐานของ to-infinitive ต้องวาง not ไว้หน้า to เป็น "not to + V1"',
      },
      {
        incorrect: 'They hoped to went home early.',
        corrected: 'They hoped to go home early.',
        whyTh: 'แม้กริยาหลัก hoped จะเป็นรูปอดีต (V2) แต่กริยาหลัง to ต้องกลับเป็นรูปฐาน (go) เสมอ',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำที่ถูกต้องเติมในช่องว่าง: "She wants ___ a doctor."',
        options: [
          { id: 'A', text: 'to be' },
          { id: 'B', text: 'to is' },
          { id: 'C', text: 'being' },
          { id: 'D', text: 'to been' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง want ใช้ to + V1 และรูปฐานของ verb to be คือ be จึงตอบ to be',
        hints: ['รูปฐาน (V1) ของ is/am/are คือคำว่าอะไร?'],
      },
      {
        promptTh: 'ข้อใดใช้ "to" เป็น Infinitive Marker (ไม่ใช่ Preposition)?',
        options: [
          { id: 'A', text: 'I walk to school every day.' },
          { id: 'B', text: 'Give this book to him.' },
          { id: 'C', text: 'We hope to win the game.' },
          { id: 'D', text: 'She moved to Bangkok.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: '"to win" เป็น to + กริยารูปฐาน (win) จึงเป็น to-infinitive ส่วนตัวเลือกอื่นตามด้วยคำนามหรือสรรพนาม',
        hints: ['ดูคำที่ตามหลัง to: คำไหนเป็นคำกริยา?'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "He promised ___ (call) me tonight."',
        type: 'fill_blank',
        acceptedAnswers: ['to call'],
        explanationTh: 'หลัง promise ใช้ to-infinitive (to + V1) จึงเติม to call',
        hints: ['ใช้โครงสร้าง to + กริยารูปฐาน'],
      },
      {
        promptTh: 'ข้อใดเป็นรูปปฏิเสธของ to-infinitive ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'I tried to not cry.' },
          { id: 'B', text: 'I tried not to cry.' },
          { id: 'C', text: 'I tried don’t to cry.' },
          { id: 'D', text: 'I tried not crying to.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'รูปปฏิเสธมาตรฐานของ to-infinitive คือวาง not ไว้หน้า to -> not to cry',
        hints: ['ตำแหน่งของ not ในรูปปฏิเสธของ to-infinitive ควรอยู่หน้า to'],
      },
      {
        promptTh: 'ในประโยค "My brother needed to buy a ticket." คำว่า "to buy" มีกริยาหลักของประโยคคือคำใด?',
        options: [
          { id: 'A', text: 'needed' },
          { id: 'B', text: 'buy' },
          { id: 'C', text: 'to' },
          { id: 'D', text: 'ticket' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'needed เป็นกริยาหลักแท้ (Finite Verb) ที่ผันเป็นอดีต ส่วน to buy เป็นกริยาไม่แท้ (Non-finite)',
        hints: ['กริยาตัวไหนที่ผันตามกาลเวลา (เติม -ed)?'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์:',
        options: [
          { id: 'A', text: 'Nok wants to learns French.' },
          { id: 'B', text: 'Nok want to learn French.' },
          { id: 'C', text: 'Nok wants to learn French.' },
          { id: 'D', text: 'Nok wants to learning French.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ประธาน Nok เอกพจน์ -> กริยาหลัก wants เติม -s ส่วนหลัง to ใช้รูปฐาน learn',
      },
      {
        promptTh: 'เติมรูปที่ถูกต้องลงในช่องว่าง: "They agreed ___ (help) us with the project."',
        type: 'fill_blank',
        acceptedAnswers: ['to help'],
        explanationTh: 'agree ตามด้วย to-infinitive จึงใช้ to help',
      },
      {
        promptTh: 'แก้ไขคำผิดในประโยคนี้ให้ถูกต้อง: "She forgot to brought her umbrella." (พิมพ์เฉพาะคำที่แก้)',
        type: 'fill_blank',
        acceptedAnswers: ['to bring', 'bring'],
        explanationTh: 'หลัง to ต้องใช้กริยารูปฐาน V1 คือ bring (ไม่ใช่ V2 brought)',
      },
      {
        promptTh: 'ข้อใดใช้ to-infinitive ทำหน้าที่เป็น "ประธาน (Subject)" ของประโยค?',
        options: [
          { id: 'A', text: 'I like to swim.' },
          { id: 'B', text: 'To swim every morning keeps me healthy.' },
          { id: 'C', text: 'She went to the pool.' },
          { id: 'D', text: 'He wants to swim now.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"To swim every morning" วางอยู่หน้ากริยาหลัก keeps และทำหน้าที่เป็นประธานของประโยค',
      },
      {
        promptTh: 'เติมรูปปฏิเสธของ to-infinitive: "We chose ___ (not / argue) with him."',
        type: 'fill_blank',
        acceptedAnswers: ['not to argue'],
        explanationTh: 'วาง not ไว้หน้า to แล้วตามด้วยรูปฐาน argue เป็น not to argue',
      },
      {
        promptTh: 'ในประโยค "I hope to see you soon." คำว่า "to" จัดอยู่ใน Word Class ใด?',
        options: [
          { id: 'A', text: 'Preposition (P)' },
          { id: 'B', text: 'Infinitive Marker (Inf)' },
          { id: 'C', text: 'Modal (Modal)' },
          { id: 'D', text: 'Conjunction (Conj)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'to ที่นำหน้ากริยารูปฐาน see เป็น Infinitive Marker (Inf)',
      },
    ],
    assessment: [
      {
        promptTh: 'เลือกประโยคที่ใช้ to-infinitive ได้ถูกต้องสมบูรณ์:',
        options: [
          { id: 'A', text: 'My father plans to buys a new car.' },
          { id: 'B', text: 'My father plan to buy a new car.' },
          { id: 'C', text: 'My father plans to buy a new car.' },
          { id: 'D', text: 'My father plans to bought a new car.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'My father (เอกพจน์) ใช้ plans และตามด้วย to + V1 (to buy)',
        distractorExplanations: {
          A: 'ผิดเพราะเติม -s หลัง to (to buys)',
          B: 'ผิดเพราะกริยาหลัก plan ไม่ผันเติม -s ตามประธานเอกพจน์',
          D: 'ผิดเพราะใช้ V2 (bought) หลัง to',
        },
      },
      {
        promptTh: 'ข้อใดเป็นรูปปฏิเสธของ "He decided to tell the truth."?',
        options: [
          { id: 'A', text: 'He decided to not tell the truth.' },
          { id: 'B', text: 'He decided not to tell the truth.' },
          { id: 'C', text: 'He decided not telling the truth.' },
          { id: 'D', text: 'He decided to didn’t tell the truth.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'รูปปฏิเสธของ to-infinitive คือวาง not หน้า to เป็น not to tell',
        distractorExplanations: {
          A: 'การวาง not ไว้หลัง to ไม่ใช่รูปมาตรฐานที่แนะนำ',
          C: 'decide ไม่ตามด้วย gerund (not telling)',
          D: 'ห้ามใช้ didn’t หลัง to เด็ดขาด',
        },
      },
      {
        promptTh: 'ประโยคใดมี "to" ที่เป็น Preposition ไม่ใช่ To-infinitive?',
        options: [
          { id: 'A', text: 'She hopes to pass the test.' },
          { id: 'B', text: 'They want to travel abroad.' },
          { id: 'C', text: 'We walked to the station.' },
          { id: 'D', text: 'He needs to finish his work.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: '"to the station" มีคำนาม (the station) ตามหลัง to จึงเป็น Prepositional Phrase',
        distractorExplanations: {
          A: 'to pass เป็น to + V1 (To-infinitive)',
          B: 'to travel เป็น to + V1 (To-infinitive)',
          D: 'to finish เป็น to + V1 (To-infinitive)',
        },
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "___ early is a good habit."',
        options: [
          { id: 'A', text: 'To wake up' },
          { id: 'B', text: 'To woke up' },
          { id: 'C', text: 'To waking up' },
          { id: 'D', text: 'Wake up to' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'To-infinitive (To wake up) สามารถทำหน้าที่เป็นประธานหน้ากริยา is ได้',
        distractorExplanations: {
          B: 'woke เป็น V2 ใช้หลัง to ไม่ได้',
          C: 'waking เป็น V-ing ใช้หลัง Infinitive Marker to ไม่ได้',
          D: 'วางตำแหน่ง to ผิด',
        },
      },
      {
        promptTh: 'ข้อใดอธิบายหน้าที่ของ "to study" ในประโยค "I want to study." ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'เป็นกริยาแท้ที่แสดง Tense ของประโยค' },
          { id: 'B', text: 'เป็นกริยาไม่แท้ (Non-finite) ทำหน้าที่เป็นกรรมของ want' },
          { id: 'C', text: 'เป็นคำนามเอกพจน์ที่ทำหน้าที่ประธาน' },
          { id: 'D', text: 'เป็นบุพบทวลีที่ขยายคำนาม' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'to study เป็นรูปกริยาไม่แท้ (To-infinitive) ที่ทำหน้าที่เป็นกรรมรองรับความหมายของกริยา want',
        distractorExplanations: {
          A: 'กริยาแท้ของประโยคนี้คือ want ไม่ใช่ to study',
          C: 'ตำแหน่งนี้วางหลังกริยา want จึงไม่ใช่ประธาน',
          D: 'study เป็นกริยา ไม่ใช่คำนาม หลัง to จึงไม่ใช่บุพบทวลี',
        },
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'She loves to read novels.' },
          { id: 'B', text: 'They promised not to be late.' },
          { id: 'C', text: 'He wanted to saw that movie.' },
          { id: 'D', text: 'We hope to meet you soon.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง to ต้องใช้รูปฐาน see (ไม่ใช่ V2 saw) -> "He wanted to see that movie."',
        distractorExplanations: {
          A: 'ถูกต้อง: loves + to read',
          B: 'ถูกต้อง: promised + not to be',
          D: 'ถูกต้อง: hope + to meet',
        },
      },
    ],
    summary: [
      'To-infinitive คือ to + กริยารูปฐาน (V1) ไม่ผันตามประธานและไม่แสดง Tense ด้วยตัวเอง',
      'รูปปฏิเสธของ To-infinitive คือ not to + V1 (วาง not ไว้หน้า to)',
      'ต้องแยก to + V1 (Infinitive) ออกจาก to + คำนาม/สรรพนาม (Preposition) ให้ชัดเจน',
    ],
    summaryEn: 'A to-infinitive (to + base verb) is a non-finite form that never inflects for tense or person, negates as "not to + V1", and differs from the preposition "to + noun".',
    relatedLessons: ['F-M10-L02', 'F-M10-L06', 'F-M10-L08'],
    nextLessonId: 'F-M10-L02',
  }),

  // =========================================================================
  // F-M10-L02: Bare Infinitive
  // =========================================================================
  createFullLesson({
    id: 'F-M10-L02',
    titleEn: 'Bare Infinitive: Base Verb without "to"',
    titleTh: 'รูปกริยาไม่แท้ที่ไม่มี to นำหน้า (Bare Infinitive)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M10-L01', 'F-M06-L01'],
    objectives: [
      {
        th: 'เข้าใจความหมายของ Bare Infinitive (กริยารูปฐานที่ไม่มี to นำหน้า)',
        en: 'Understand what a bare infinitive is (base verb form without "to").',
        bloom: 'recognition',
      },
      {
        th: 'ระบุบริบทหลักที่ต้องใช้ Bare Infinitive ได้แก่ หลัง Modal Verbs, let/make และกริยาการรับรู้ (see/hear)',
        en: 'Identify key contexts requiring bare infinitives: after modals, causative let/make, and perception verbs.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ Bare Infinitive กับ To-infinitive ได้ถูกต้องโดยไม่เติม to เกินหลัง can, must, let, make',
        en: 'Correctly choose bare infinitive instead of to-infinitive after modals, let, and make.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Bare Infinitive (หรือ Zero Infinitive) คือรูปกริยารูปฐาน (Base Form / V1) ที่ใช้โดยไม่มีคำว่า to นำหน้า เช่น swim, go, study พบได้บ่อยหลังกริยาช่วย Modal (can, must, should, will), กริยาบังคับ/อนุญาต (make, let) และกริยาแสดงการรับรู้ (see, hear, watch)',
      en: 'A bare infinitive is the base form of a verb used without the infinitive marker "to" (e.g., swim, go, study). It is required after modal verbs, causative verbs like "make" and "let", and perception verbs like "see" and "hear".',
      altNoteTh: 'ในโครงสร้าง "I can swim" กริยาช่วย can เป็นตัวแบกรับความเป็น Finite ของวลี ส่วน swim เป็น Bare Infinitive (non-finite) จึงไม่ผันรูปตามประธาน',
    },
    concepts: [
      {
        headingTh: 'หลัง Modal Verbs ต้องใช้ Bare Infinitive เสมอ (ห้ามใส่ to)',
        explanationTh: 'กริยาช่วย Modal เช่น can, could, will, would, shall, should, may, might, must ต้องตามด้วย Bare Infinitive เสมอ เช่น "I can swim." (ไม่ใช่ I can to swim.) และไม่ผันเติม -s/-ed ที่กริยาหลักหรือ Modal',
        whyItMattersTh: 'ผู้เรียนไทยมักเผลอใส่ to หลัง can หรือ must เพราะแปลว่า "สามารถที่จะ..." ในภาษาไทย แต่ภาษาอังกฤษห้ามใส่ to หลัง Modal เด็ดขาด',
      },
      {
        headingTh: 'โครงสร้าง make / let + Object + Bare Infinitive',
        explanationTh: 'เมื่อใช้ make (ทำให้/บังคับ) หรือ let (อนุญาต/ปล่อยให้) ในประโยค Active Voice กริยาที่ตามหลังกรรมจะต้องเป็น Bare Infinitive เสมอ เช่น "She made me laugh." และ "Let him go." (ห้ามใช้ to laugh หรือ to go)',
        whyItMattersTh: 'เป็นจุดออกข้อสอบที่พบบ่อยมาก เพราะกริยาอื่นที่มีความหมายคล้ายกันอย่าง allow หรือ force กลับต้องใช้ to-infinitive (allow him to go)',
      },
    ],
    rules: [
      {
        ruleTh: 'Modal Verb (can, could, will, should, must, may, might) + Bare Infinitive (V1 ไม่เติม to และไม่ผันรูป)',
        scopeTh: 'ใช้กับ Modal Verbs ทุกตัวในรูปบอกเล่า ปฏิเสธ และคำถาม',
      },
      {
        ruleTh: 'let / make + Object + Bare Infinitive (V1 ไม่เติม to) ในประโยค Active Voice',
        scopeTh: 'ใช้กับกริยา let และ make รวมถึงกริยาการรับรู้ see, hear, watch เมื่อเห็นเหตุการณ์ตั้งแต่ต้นจนจบ',
      },
    ],
    patterns: [
      {
        formula: 'S + Modal + V1 (bare)  |  S + make/let + O + V1 (bare)',
        symbols: [
          { symbol: 'Modal', meaningTh: 'can, will, should, must, may, might, could' },
          { symbol: 'make/let', meaningTh: 'กริยาที่บังคับหรืออนุญาตให้กรรมทำสิ่งใด' },
          { symbol: 'V1 (bare)', meaningTh: 'กริยารูปฐานที่ไม่มี to นำหน้า' },
        ],
        usageNoteTh: 'สังเกตว่า V1 (bare) ไม่เติม -s แม้ประธานจะเป็น He/She/It',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I can swim.',
        translationTh: 'ฉันว่ายน้ำได้',
        analysisTh: 'can เป็น Modal Auxiliary ตามด้วย Bare Infinitive คือ swim โดยไม่มี to คั่น',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'swim', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Bare Infinitive' },
        ],
      },
      {
        level: 'easy',
        sentence: 'You must study hard.',
        translationTh: 'คุณต้องตั้งใจเรียน',
        analysisTh: 'must เป็น Modal ตามด้วย study รูปฐาน (Bare Infinitive) และ hard เป็น Adverb ขยาย study',
        tokens: [
          { text: 'You', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'must', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'hard', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Please let me go.',
        translationTh: 'กรุณาปล่อยฉันไปเถอะ',
        analysisTh: 'let + กรรม (me) + Bare Infinitive (go) โดยไม่มี to หน้า go',
        tokens: [
          { text: 'Please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'let', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'go', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'OC', noteTh: 'Bare Infinitive หลัง let + O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The funny movie made everyone laugh.',
        translationTh: 'หนังตลกเรื่องนั้นทำให้ทุกคนหัวเราะ',
        analysisTh: 'made + กรรม (everyone) + Bare Infinitive (laugh) แม้ made เป็นอดีต แต่ laugh คงรูปฐาน',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'funny', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'movie', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'made', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'everyone', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'laugh', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'OC' },
        ],
      },
      {
        level: 'hard',
        sentence: 'I saw her cross the street.',
        translationTh: 'ฉันเห็นเธอเดินข้ามถนน',
        analysisTh: 'กริยารับรู้ saw + กรรม (her) + Bare Infinitive (cross) แสดงว่าเห็นการกระทำตั้งแต่ต้นจนจบ',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'saw', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'her', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'cross', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'OC' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'street', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Modal + Bare Infinitive: I can swim.',
      sentence: 'I can swim.',
      translationTh: 'ฉันว่ายน้ำได้',
      bracketNotation: '[S [NP [Pron I]] [VP [Modal can] [VP [V swim]]]]',
    },
    comparisons: [
      {
        structureA: 'let + O + V1 (Bare Infinitive)',
        structureB: 'allow + O + to V1 (To-infinitive)',
        differenceTh: 'แม้ความหมายคล้ายกัน (อนุญาต) แต่ let ไม่ใช้ to ส่วน allow ต้องมี to นำหน้ากริยา',
        exampleA: 'My parents let me stay out late.',
        exampleB: 'My parents allow me to stay out late.',
      },
      {
        structureA: 'make + O + V1 (Active)',
        structureB: 'be made + to V1 (Passive)',
        differenceTh: 'ในประโยค Active หลัง make + O ไม่ใส่ to แต่เมื่อเปลี่ยนเป็น Passive (be made) ต้องใส่ to',
        exampleA: 'The teacher made us rewrite the essay.',
        exampleB: 'We were made to rewrite the essay.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา "help" ใช้ได้ทั้ง Bare Infinitive และ To-infinitive',
        detailTh: 'หลังโครงสร้าง help (+ O) สามารถใช้ได้ทั้ง V1 เฉยๆ หรือ to + V1 โดยความหมายไม่เปลี่ยน เช่น "She helped me carry the box." หรือ "She helped me to carry the box." (แบบไม่มี to พบบ่อยกว่าในภาษาพูด)',
        registerNoteTh: 'ใช้ได้ทั้งคู่ในภาษาอังกฤษมาตรฐาน',
        example: 'Can you help me move this table?',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She can to speak Japanese.',
        corrected: 'She can speak Japanese.',
        whyTh: 'หลัง Modal Verb (can, must, should, will) ห้ามใส่ to หน้ากริยาหลัก',
      },
      {
        incorrect: 'My mom let me to play games.',
        corrected: 'My mom let me play games.',
        whyTh: 'โครงสร้าง let + กรรม ต้องตามด้วย Bare Infinitive (play) ห้ามใส่ to',
      },
      {
        incorrect: 'He must studies for the exam.',
        corrected: 'He must study for the exam.',
        whyTh: 'หลัง Modal Verb กริยาต้องเป็นรูปฐาน (Bare Infinitive) ห้ามเติม -s/-es',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Birds can ___ very high."',
        options: [
          { id: 'A', text: 'fly' },
          { id: 'B', text: 'to fly' },
          { id: 'C', text: 'flies' },
          { id: 'D', text: 'flying' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง Modal Verb "can" ต้องใช้ Bare Infinitive (fly) ที่ไม่มี to และไม่ผันรูป',
        hints: ['หลัง can ใช้กริยารูปฐานเพียวๆ ไม่มี to'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "My dad made me ___ my room."',
        options: [
          { id: 'A', text: 'to clean' },
          { id: 'B', text: 'cleaning' },
          { id: 'C', text: 'clean' },
          { id: 'D', text: 'cleaned' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'โครงสร้าง make + Object (me) + Bare Infinitive -> clean',
        hints: ['จำคู่ let / make + กรรม + V1 (ไม่มี to)'],
      },
      {
        promptTh: 'เติมกริยารูปที่ถูกต้อง: "Please let him ___ (explain) his reason."',
        type: 'fill_blank',
        acceptedAnswers: ['explain'],
        explanationTh: 'หลัง let + กรรม (him) ใช้ Bare Infinitive จึงเติม explain',
        hints: ['ไม่ต้องเติม to และไม่ต้องเติม -s'],
      },
      {
        promptTh: 'ข้อใดใช้กริยาหลัง Modal ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'We should to leave now.' },
          { id: 'B', text: 'We should leave now.' },
          { id: 'C', text: 'We should leaving now.' },
          { id: 'D', text: 'We should left now.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'should เป็น Modal Verb จึงตามด้วย Bare Infinitive คือ leave',
        hints: ['Modal Verb + V1 (ไม่มี to)'],
      },
      {
        promptTh: 'ข้อใดใช้ Bare Infinitive กับกริยาการรับรู้ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I heard someone knock on the door.' },
          { id: 'B', text: 'I heard someone to knock on the door.' },
          { id: 'C', text: 'I heard someone knocked on the door.' },
          { id: 'D', text: 'I heard someone knocks on the door.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'heard + someone + Bare Infinitive (knock) ถูกต้องตามโครงสร้างกริยาการรับรู้',
        hints: ['hear + กรรม + V1 (ไม่มี to)'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "You must ___ (wear) a seatbelt in the car."',
        type: 'fill_blank',
        acceptedAnswers: ['wear'],
        explanationTh: 'หลัง Modal "must" ใช้ Bare Infinitive (wear)',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง:',
        options: [
          { id: 'A', text: 'The coach let us to take a break.' },
          { id: 'B', text: 'The coach allowed us take a break.' },
          { id: 'C', text: 'The coach let us take a break.' },
          { id: 'D', text: 'The coach made us to take a break.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'let + us + Bare Infinitive (take) ถูกต้อง (ส่วน allow ต้องมี to และ make ใน Active ไม่ใส่ to)',
      },
      {
        promptTh: 'แก้ไขส่วนที่ผิดในประโยค: "She will to arrive tomorrow." (พิมพ์เฉพาะคำที่ควรใช้แทน "to arrive")',
        type: 'fill_blank',
        acceptedAnswers: ['arrive'],
        explanationTh: 'หลัง will ต้องใช้ Bare Infinitive (arrive) โดยตัด to ออก',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "We watched the sun ___ over the sea."',
        options: [
          { id: 'A', text: 'to rise' },
          { id: 'B', text: 'rise' },
          { id: 'C', text: 'rises' },
          { id: 'D', text: 'rose' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'watched (กริยาการรับรู้) + the sun (กรรม) + Bare Infinitive (rise)',
      },
      {
        promptTh: 'ข้อใดต้องใส่ "to" หน้ากริยา (ไม่ใช่ Bare Infinitive)?',
        options: [
          { id: 'A', text: 'She can ___ (dance) very well.' },
          { id: 'B', text: 'Let them ___ (enter) the hall.' },
          { id: 'C', text: 'They want ___ (join) our club.' },
          { id: 'D', text: 'Sad news made her ___ (cry).' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'want ไม่ใช่ Modal หรือ let/make จึงต้องใช้ To-infinitive (to join)',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "Nothing can ___ (stop) us now."',
        type: 'fill_blank',
        acceptedAnswers: ['stop'],
        explanationTh: 'can + Bare Infinitive (stop)',
      },
    ],
    assessment: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "I cannot ___ the heavy box alone."',
        options: [
          { id: 'A', text: 'lift' },
          { id: 'B', text: 'to lift' },
          { id: 'C', text: 'lifting' },
          { id: 'D', text: 'lifted' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'cannot เป็นรูปปฏิเสธของ Modal can จึงตามด้วย Bare Infinitive คือ lift',
        distractorExplanations: {
          B: 'ห้ามใส่ to หลัง Modal Verb',
          C: 'can ไม่ตามด้วย V-ing',
          D: 'ห้ามใช้ V2/V3 หลัง can',
        },
      },
      {
        promptTh: 'ประโยคใดถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'His joke made me to smile.' },
          { id: 'B', text: 'His joke made me smiled.' },
          { id: 'C', text: 'His joke made me smile.' },
          { id: 'D', text: 'His joke made me smiling.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'make + Object (me) + Bare Infinitive (smile)',
        distractorExplanations: {
          A: 'Active ของ make ไม่ใส่ to หน้ากริยาหลังกรรม',
          B: 'ไม่ใช้ V2 (smiled) ในตำแหน่งนี้',
          D: 'make + Object ไม่ตามด้วย V-ing ในความหมายบังคับให้ทำ',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Bare Infinitive ต่างจากข้ออื่น (ผิดไวยากรณ์)?',
        options: [
          { id: 'A', text: 'She might come late.' },
          { id: 'B', text: 'Let me help you.' },
          { id: 'C', text: 'We decided stay at home.' },
          { id: 'D', text: 'You should drink more water.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'decide ต้องใช้ To-infinitive ("decided to stay") ไม่สามารถใช้ Bare Infinitive ได้',
        distractorExplanations: {
          A: 'ถูกต้อง: might (Modal) + come',
          B: 'ถูกต้อง: let + me + help',
          D: 'ถูกต้อง: should (Modal) + drink',
        },
      },
      {
        promptTh: 'เลือกคู่ที่เปรียบเทียบโครงสร้างอนุญาตได้ถูกต้อง: "They ___ him go, but they didn’t ___ him to stay."',
        options: [
          { id: 'A', text: 'allowed / let' },
          { id: 'B', text: 'let / allow' },
          { id: 'C', text: 'let / let' },
          { id: 'D', text: 'allow / allow' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ช่องแรกไม่มี to หน้า go จึงใช้ let; ช่องหลังมี to หน้า stay จึงใช้ allow',
        distractorExplanations: {
          A: 'allow ต้องมี to หน้า go ส่วน let ห้ามมี to หน้า stay',
          C: 'let ตัวหลังใช้กับ to stay ไม่ได้',
          D: 'allow ตัวแรกใช้กับ go ที่ไม่มี to ไม่ได้',
        },
      },
      {
        promptTh: 'คำว่า "swim" ในประโยค "He can swim." เป็นกริยาชนิดใด?',
        options: [
          { id: 'A', text: 'To-infinitive' },
          { id: 'B', text: 'Bare Infinitive' },
          { id: 'C', text: 'Gerund' },
          { id: 'D', text: 'Past Participle' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'swim หลัง Modal can เป็นกริยารูปฐานที่ไม่มี to นำหน้า เรียกว่า Bare Infinitive',
        distractorExplanations: {
          A: 'ไม่มีคำว่า to นำหน้า',
          C: 'ไม่ได้เติม -ing',
          D: 'ไม่ใช่รูป V3 (swum)',
        },
      },
      {
        promptTh: 'เปลี่ยนประโยค "The guard forced us to leave." ให้ใช้กริยา "made" แทน "forced": "The guard ___."',
        options: [
          { id: 'A', text: 'made us to leave' },
          { id: 'B', text: 'made us leaving' },
          { id: 'C', text: 'made us leave' },
          { id: 'D', text: 'made us left' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'เมื่อใช้ make แทน force ต้องตัด to ออก เหลือ Bare Infinitive -> made us leave',
        distractorExplanations: {
          A: 'make ใน Active ไม่ใช้ to',
          B: 'make + O ไม่ตามด้วย V-ing',
          D: 'ไม่ใช้ V2 (left) หลัง make + O',
        },
      },
    ],
    summary: [
      'Bare Infinitive คือ กริยารูปฐาน (V1) ที่ไม่มี to นำหน้า และไม่ผันรูป',
      'ใช้ Bare Infinitive หลัง Modal Verbs (can, must, should, will, may, might) เสมอ',
      'ใช้ Bare Infinitive หลัง let / make + Object และกริยารับรู้ (see / hear / watch + Object)',
    ],
    summaryEn: 'A bare infinitive is the base verb without "to", required after modal verbs, causative "let/make + object", and perception verbs.',
    relatedLessons: ['F-M10-L01', 'F-M06-L01', 'F-M10-L06'],
    nextLessonId: 'F-M10-L03',
  }),

  // =========================================================================
  // F-M10-L03: Gerund (V-ing acting as noun; V-ing is not always gerund)
  // =========================================================================
  createFullLesson({
    id: 'F-M10-L03',
    titleEn: 'Gerund (V-ing as Noun) vs Other V-ing Forms',
    titleTh: 'อาการนาม (Gerund: V-ing ที่ทำหน้าที่เหมือนคำนาม) และการแยกแยะรูป V-ing',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M02-L01'],
    objectives: [
      {
        th: 'เข้าใจนิยามและหน้าที่ของ Gerund (V-ing ที่ทำหน้าที่เหมือนคำนาม เช่น ประธาน หรือกรรม)',
        en: 'Understand the definition and noun-like functions of a gerund (subject, object, complement).',
        bloom: 'recognition',
      },
      {
        th: 'แยกความแตกต่างระหว่าง V-ing ที่เป็น Gerund, Progressive Verb (am swimming) และ Participial Modifier (the swimming child)',
        en: 'Distinguish gerunds from progressive verbs ("I am swimming") and participial modifiers ("the swimming child").',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ Gerund เป็นประธานของประโยคและผันกริยาเอกพจน์ให้สอดคล้องได้ถูกต้อง',
        en: 'Use a gerund phrase as sentence subject with singular verb agreement.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Gerund (คำกริยาเติม -ing ที่ทำหน้าที่เหมือนคำนาม หรืออาการนาม) เป็นป้ายกำกับทางไวยากรณ์ดั้งเดิมสำหรับรูป V-ing ที่ทำหน้าที่เป็นประธาน กรรม หรือส่วนเติมเต็มของประโยค เช่น "Swimming is fun." ทั้งนี้ รูป V-ing ไม่ได้เป็น Gerund เสมอไป เพราะอาจเป็นกริยาใน Progressive Tense หรือคำขยายนามก็ได้',
      en: 'A gerund is the traditional label for a V-ing form functioning as a noun (e.g., subject, object, or complement), as in "Swimming is fun." Crucially, not every V-ing is a gerund: it can also be a progressive verb ("I am swimming") or a participial modifier ("the swimming child").',
      altNoteTh: 'ข้อควรระวัง: รูป V-ing เพียงอย่างเดียวบอกไม่ได้ว่าเป็น Gerund ต้องดู "หน้าที่ในประโยค" เสมอ (ดูว่าแทนที่ด้วยคำนาม/สรรพนาม "it" ได้หรือไม่)',
    },
    concepts: [
      {
        headingTh: 'V-ing ไม่ได้เป็น Gerund เสมอไป (3 บทบาทของ V-ing)',
        explanationTh: 'รูป V-ing มี 3 บทบาทหลักที่พบบ่อย: (1) Gerund ทำหน้าที่เหมือนคำนาม เช่น "Swimming is fun." (2) Progressive Participle ตามหลัง be เพื่อบอกการกำลังกระทำ เช่น "I am swimming." (3) Participial Modifier ขยายคำนาม เช่น "the swimming child" (เด็กที่กำลังว่ายน้ำ)',
        whyItMattersTh: 'นักเรียนจำนวนมากจำผิดว่าเจอ V-ing เมื่อไรคือ Gerund ทันที การแยก 3 บทบาทนี้ช่วยให้อ่านโครงสร้างประโยคและวิเคราะห์ Tree Diagram ได้แม่นยำ',
      },
      {
        headingTh: 'Gerund ในตำแหน่งประธานใช้กริยาเอกพจน์เสมอ',
        explanationTh: 'เมื่อ Gerund หรือกลุ่ม Gerund (เช่น "Reading books") ทำหน้าที่เป็นประธานของประโยค กริยาหลักต้องเป็นรูปเอกพจน์ (is, was, makes, helps) เสมอ แม้จะมีคำนามพหูพจน์อยู่ข้างใน เช่น "Reading books is good." (การอ่านหนังสือเป็นสิ่งดี)',
        whyItMattersTh: 'ป้องกันการผันกริยาผิดตามคำนามพหูพจน์ที่อยู่หน้ากริยา (เช่น "Reading books are..." ซึ่งเป็นข้อผิดพลาดที่เจอบ่อย)',
      },
    ],
    rules: [
      {
        ruleTh: 'ทดสอบ Gerund ด้วยการลองแทนที่ด้วยคำว่า "it" หรือ "something" หากประโยคยังสมเหตุสมผล แสดงว่า V-ing นั้นทำหน้าที่เป็น Gerund',
        scopeTh: 'ใช้แยก Gerund ออกจาก Progressive Verb (I am it? -> ไม่ได้) และ Modifier',
      },
      {
        ruleTh: 'เมื่อ Gerund Phrase เป็นประธาน 1 ก้อน ให้ใช้กริยาเอกพจน์ (Singular Verb)',
        scopeTh: 'ใช้กับกริยาหลักที่ตามหลัง Gerund Subject เช่น "Swimming is...", "Playing games makes..."',
      },
    ],
    patterns: [
      {
        formula: '[S: V-ing (+ O/A)] + V (singular) + ...',
        symbols: [
          { symbol: 'S: V-ing', meaningTh: 'Gerund หรือ Gerund Clause ทำหน้าที่ประธาน' },
          { symbol: 'V (singular)', meaningTh: 'กริยาเอกพจน์ เช่น is, helps, takes' },
        ],
        usageNoteTh: 'กริยาหลักผันเป็นเอกพจน์ตามการกระทำ (1 กิจกรรม) ไม่ใช่ตามคำนามพหูพจน์ภายในวลี',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Swimming is fun.',
        translationTh: 'การว่ายน้ำเป็นเรื่องสนุก',
        analysisTh: 'Swimming เป็น Gerund ทำหน้าที่เป็นประธาน (S) ของประโยค (แทนที่ด้วย It ได้ -> It is fun.)',
        tokens: [
          { text: 'Swimming', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'S', noteTh: 'Gerund (V-ing ทำหน้าที่ประธาน)' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'fun', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I am swimming.',
        translationTh: 'ฉันกำลังว่ายน้ำ',
        analysisTh: 'swimming ตัวนี้ "ไม่ใช่" Gerund แต่เป็นกริยาหลักในโครงสร้าง Present Progressive (am + V-ing)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'am', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'กริยาช่วยสร้าง Progressive' },
          { text: 'swimming', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Progressive Participle ไม่ใช่ Gerund' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The swimming child smiled.',
        translationTh: 'เด็กที่กำลังว่ายน้ำคนนั้นยิ้ม',
        analysisTh: 'swimming ตัวนี้ "ไม่ใช่" Gerund แต่เป็น Participial Modifier (คล้าย Adj) ขยายคำนาม child',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'swimming', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Participial modifier ขยาย child' },
          { text: 'child', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Reading English books improves your vocabulary.',
        translationTh: 'การอ่านหนังสือภาษาอังกฤษช่วยพัฒนาคำศัพท์ของคุณ',
        analysisTh: 'ทั้งก้อน "Reading English books" เป็น Gerund Clause ทำหน้าที่ประธาน กริยาจึงเป็นเอกพจน์ improves (เติม -s) แม้ books เป็นพหูพจน์',
        tokens: [
          { text: 'Reading', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'V', noteTh: 'Gerund หัวหน้าก้อนประธาน' },
          { text: 'English', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'books', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'improves', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'ผันเอกพจน์ตาม Gerund Subject' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'vocabulary', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'My favorite hobby is painting.',
        translationTh: 'งานอดิเรกที่ฉันชอบที่สุดคือการวาดภาพ',
        analysisTh: 'painting ทำหน้าที่เป็น Subject Complement (SC) หลัง linking verb is (บอกชื่องานอดิเรก ไม่ใช่ Progressive ว่างานอดิเรกกำลังวาดภาพ)',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'favorite', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'hobby', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'painting', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'SC', noteTh: 'Gerund เป็นส่วนเติมเต็มประธาน' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Gerund Subject: Swimming is fun.',
      sentence: 'Swimming is fun.',
      translationTh: 'การว่ายน้ำเป็นเรื่องสนุก',
      bracketNotation: '[S [Clause [VP [V Swimming]]] [VP [V is] [AdjP [Adj fun]]]]',
    },
    comparisons: [
      {
        structureA: 'Gerund (V-ing ทำหน้าที่นาม)',
        structureB: 'Progressive Participle (be + V-ing)',
        differenceTh: 'Gerund ทำหน้าที่เป็นประธาน/กรรม/ส่วนเติมเต็ม (แทนที่ด้วย it ได้) ส่วน Progressive Participle ใช้ร่วมกับ be เพื่อบอกการกระทำที่กำลังเกิดขึ้น',
        exampleA: 'Swimming is fun. (การว่ายน้ำ)',
        exampleB: 'I am swimming. (กำลังว่ายน้ำ)',
      },
      {
        structureA: 'Gerund (อาการนาม)',
        structureB: 'Participial Modifier (V-ing ขยายนาม)',
        differenceTh: 'Gerund ทำหน้าที่เหมือนคำนามเอง ส่วน Participial Modifier ทำหน้าที่ขยายคำนามที่อยู่ติดกัน (แปลว่า "ที่กำลัง...")',
        exampleA: 'Swimming keeps you fit. (การว่ายน้ำ)',
        exampleB: 'The swimming child is happy. (เด็กที่กำลังว่ายน้ำ)',
      },
    ],
    exceptions: [
      {
        titleTh: 'รูปปฏิเสธของ Gerund: not + V-ing',
        detailTh: 'เมื่อต้องการทำ Gerund ให้เป็นปฏิเสธ ให้วาง not ไว้หน้า V-ing โดยตรง เช่น "Not sleeping enough is bad for your health."',
        registerNoteTh: 'ใช้ได้ทั้งในตำแหน่งประธานและกรรม',
        example: 'Not studying for the test was a mistake.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Swim is my favorite sport.',
        corrected: 'Swimming is my favorite sport.',
        whyTh: 'ห้ามใช้กริยารูปฐาน V1 (Swim) โดดๆ เป็นประธานของประโยค ต้องใช้ Gerund (Swimming) หรือ To-infinitive (To swim)',
      },
      {
        incorrect: 'Playing video games are fun.',
        corrected: 'Playing video games is fun.',
        whyTh: 'ประธานคือการกระทำ "Playing video games" (1 กิจกรรม) กริยาจึงต้องเป็นเอกพจน์ is ไม่ใช่ are ตามคำว่า games',
      },
      {
        incorrect: 'ในประโยค "She is running." คำว่า running เป็น Gerund',
        corrected: 'running ใน "She is running." เป็น Progressive Participle',
        whyTh: 'V-ing หลัง verb to be ที่แปลว่า "กำลังวิ่ง" เป็นกริยาใน Progressive Tense ไม่ใช่ Gerund',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ประโยคใดมีคำว่า "swimming" ทำหน้าที่เป็น Gerund?',
        options: [
          { id: 'A', text: 'I am swimming in the pool.' },
          { id: 'B', text: 'Look at the swimming duck.' },
          { id: 'C', text: 'Swimming is good exercise.' },
          { id: 'D', text: 'She was swimming at 5 p.m.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ใน "Swimming is good exercise." คำว่า Swimming ทำหน้าที่เป็นประธาน (คำนาม) จึงเป็น Gerund',
        hints: ['ลองแทนที่คำว่า swimming ด้วยคำว่า "It" ดูว่าข้อไหนยังอ่านรู้เรื่อง'],
      },
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: "Listening to English songs ___ me learn faster."',
        options: [
          { id: 'A', text: 'help' },
          { id: 'B', text: 'helps' },
          { id: 'C', text: 'are helping' },
          { id: 'D', text: 'were helping' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ประธานคือ Gerund Clause "Listening to English songs" นับเป็นเอกพจน์ กริยาจึงเติม -s เป็น helps',
        hints: ['Gerund ในตำแหน่งประธานใช้กริยาเอกพจน์เสมอ'],
      },
      {
        promptTh: 'เติมรูป Gerund ที่ถูกต้อง: "___ (cook) dinner together is a nice activity."',
        type: 'fill_blank',
        acceptedAnswers: ['Cooking', 'cooking'],
        explanationTh: 'ใช้ Gerund "Cooking" เป็นประธานของประโยค (ขึ้นต้นประโยคใช้ตัวพิมพ์ใหญ่ Cooking)',
        hints: ['เปลี่ยนกริยา cook เป็นรูป V-ing'],
      },
      {
        promptTh: 'ในประโยค "The crying baby needs milk." คำว่า "crying" เป็นอะไร?',
        options: [
          { id: 'A', text: 'Gerund (ทำหน้าที่นาม)' },
          { id: 'B', text: 'Participial Modifier (ขยายคำนาม baby)' },
          { id: 'C', text: 'Finite Main Verb (กริยาหลัก)' },
          { id: 'D', text: 'To-infinitive' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'crying วางหน้าคำนาม baby เพื่อขยายว่า "ทารกที่กำลังร้องไห้" จึงเป็น Participial Modifier ไม่ใช่ Gerund',
        hints: ['crying ทำหน้าที่บอกลักษณะของ baby ไม่ได้เป็นประธานเอง'],
      },
      {
        promptTh: 'เติมรูปปฏิเสธของ Gerund: "___ (not / eat) breakfast makes you tired."',
        type: 'fill_blank',
        acceptedAnswers: ['Not eating', 'not eating'],
        explanationTh: 'รูปปฏิเสธของ Gerund คือ not + V-ing -> Not eating',
        hints: ['วาง Not ไว้หน้า eating'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกข้อที่ "reading" เป็น Gerund:',
        options: [
          { id: 'A', text: 'He is reading a comic book.' },
          { id: 'B', text: 'The reading girl sat quietly.' },
          { id: 'C', text: 'Reading before bed helps you sleep.' },
          { id: 'D', text: 'They were reading in the library.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Reading ทำหน้าที่เป็นประธานของกริยา helps จึงเป็น Gerund',
      },
      {
        promptTh: 'เติมกริยาให้สอดคล้องกับประธาน: "Collecting old stamps ___ (be) my uncle’s hobby."',
        type: 'fill_blank',
        acceptedAnswers: ['is', 'was'],
        explanationTh: 'Gerund Subject (Collecting old stamps) เป็นเอกพจน์ จึงใช้ is (หรือ was)',
      },
      {
        promptTh: 'แก้ไขประโยคนี้ให้ถูกต้อง: "Walk every morning is healthy." (พิมพ์เฉพาะคำแรกที่แก้)',
        type: 'fill_blank',
        acceptedAnswers: ['Walking'],
        explanationTh: 'เปลี่ยนกริยา Walk เป็น Gerund "Walking" เพื่อทำหน้าที่ประธาน',
      },
      {
        promptTh: 'ในประโยค "Her job is teaching math." คำว่า "teaching" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Progressive Verb (กำลังสอน)' },
          { id: 'B', text: 'Gerund เป็น Subject Complement (บอกชื่องาน)' },
          { id: 'C', text: 'Participial Modifier ขยาย math' },
          { id: 'D', text: 'Modal Verb' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'งานของเธอ "คือการสอนคณิตศาสตร์" ไม่ใช่งานกำลังสอน จึงเป็น Gerund ที่ทำหน้าที่ส่วนเติมเต็มประธาน (SC)',
      },
      {
        promptTh: 'เติมรูปที่ถูกต้อง: "___ (wake) up late made him miss the bus."',
        type: 'fill_blank',
        acceptedAnswers: ['Waking', 'waking'],
        explanationTh: 'wake ตัด e แล้วเติม -ing เป็น Waking ทำหน้าที่ประธาน',
      },
      {
        promptTh: 'ประโยคใดมีทั้ง Gerund และ Progressive Participle?',
        options: [
          { id: 'A', text: 'Swimming is fun, and she is swimming now.' },
          { id: 'B', text: 'She likes swimming and running.' },
          { id: 'C', text: 'The swimming boy is smiling.' },
          { id: 'D', text: 'I am reading and writing.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Swimming ตัวแรกเป็น Gerund (ประธาน) ส่วน swimming ตัวหลังใน "is swimming" เป็น Progressive Participle',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ V-ing เป็น Gerund?',
        options: [
          { id: 'A', text: 'The sleeping cat looks cute.' },
          { id: 'B', text: 'They are sleeping in the tent.' },
          { id: 'C', text: 'Sleeping eight hours a night is important.' },
          { id: 'D', text: 'She was sleeping when I called.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: '"Sleeping eight hours a night" ทำหน้าที่เป็นประธานของกริยา is จึงเป็น Gerund',
        distractorExplanations: {
          A: 'sleeping เป็น Participial Modifier ขยายคำนาม cat',
          B: 'are sleeping เป็น Present Progressive Tense',
          D: 'was sleeping เป็น Past Progressive Tense',
        },
      },
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: "Eating fresh vegetables every day ___ good for your skin."',
        options: [
          { id: 'A', text: 'is' },
          { id: 'B', text: 'are' },
          { id: 'C', text: 'were' },
          { id: 'D', text: 'be' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ประธานคือ "Eating fresh vegetables every day" (Gerund Clause) นับเป็นเอกพจน์ จึงใช้ is',
        distractorExplanations: {
          B: 'ห้ามผันพหูพจน์ตามคำว่า vegetables',
          C: 'were เป็นรูปพหูพจน์',
          D: 'be ไม่ใช่กริยาแท้ของประโยคนี้',
        },
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'Learning a new language takes patience.' },
          { id: 'B', text: 'Not practicing regularly slows down progress.' },
          { id: 'C', text: 'Write diaries in English help me a lot.' },
          { id: 'D', text: 'His favorite activity is cycling.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Write (V1) เป็นประธานไม่ได้ ต้องแก้เป็น "Writing diaries in English helps me a lot."',
        distractorExplanations: {
          A: 'ถูกต้อง: Gerund Subject + takes (เอกพจน์)',
          B: 'ถูกต้อง: Not practicing + slows (เอกพจน์)',
          D: 'ถูกต้อง: cycling เป็น Gerund หลัง is',
        },
      },
      {
        promptTh: 'คำว่า "barking" ในประโยค "The barking dog scared the mailman." เป็นรูปใด?',
        options: [
          { id: 'A', text: 'Gerund' },
          { id: 'B', text: 'Participial Modifier' },
          { id: 'C', text: 'Progressive Verb' },
          { id: 'D', text: 'To-infinitive' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'barking วางหน้าคำนาม dog เพื่อขยายว่า "สุนัขที่กำลังเห่า" จึงเป็น Participial Modifier',
        distractorExplanations: {
          A: 'ไม่ได้ทำหน้าที่เป็นคำนาม/ประธานเอง',
          C: 'ไม่มีกริยาช่วย be นำหน้าเพื่อสร้าง Progressive Tense',
          D: 'ไม่ใช่รูป to + V1',
        },
      },
      {
        promptTh: 'วิธีทดสอบที่แม่นยำที่สุดว่า V-ing ในประโยคเป็น Gerund หรือไม่คือข้อใด?',
        options: [
          { id: 'A', text: 'ดูว่าคำนั้นลงท้ายด้วย -ing หรือไม่' },
          { id: 'B', text: 'ดูว่าวางอยู่หลัง verb to be หรือไม่' },
          { id: 'C', text: 'ดูหน้าที่ในประโยคว่าทำหน้าที่เหมือนคำนาม (เช่น แทนที่ด้วย "it" ได้) หรือไม่' },
          { id: 'D', text: 'ดูว่าคำนั้นแปลว่า "กำลัง..." หรือไม่' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Gerund จำแนกจากหน้าที่ทางไวยากรณ์ (Noun-like function) ไม่ใช่แค่รูป -ing',
        distractorExplanations: {
          A: 'V-ing ทั้ง 3 ชนิดลงท้ายด้วย -ing เหมือนกันหมด',
          B: 'หลัง be มักเป็น Progressive Verb มากกว่า Gerund',
          D: 'คำที่แปลว่า "กำลัง..." คือ Progressive หรือ Participial Modifier ไม่ใช่ Gerund',
        },
      },
      {
        promptTh: 'เลือกประโยคที่มีความหมายและโครงสร้างถูกต้อง:',
        options: [
          { id: 'A', text: 'Drive fast are dangerous.' },
          { id: 'B', text: 'Driving fast is dangerous.' },
          { id: 'C', text: 'Driving fast are dangerous.' },
          { id: 'D', text: 'To driving fast is dangerous.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Driving fast เป็น Gerund Subject คู่กับกริยาเอกพจน์ is',
        distractorExplanations: {
          A: 'ใช้ V1 (Drive) เป็นประธานไม่ได้ และใช้ are ไม่ได้',
          C: 'กริยาต้องเป็นเอกพจน์ is ไม่ใช่ are',
          D: 'ห้ามใช้ To + V-ing',
        },
      },
    ],
    summary: [
      'Gerund คือรูป V-ing ที่ทำหน้าที่เหมือนคำนาม (ประธาน กรรม หรือส่วนเติมเต็ม)',
      'V-ing ไม่ได้เป็น Gerund เสมอไป: อาจเป็น Progressive Verb (I am swimming) หรือ Participial Modifier (the swimming child)',
      'เมื่อ Gerund Clause ทำหน้าที่เป็นประธานของประโยค ให้ใช้กริยาเอกพจน์เสมอ',
    ],
    summaryEn: 'A gerund is a V-ing form functioning as a noun; it must be distinguished from progressive verbs and participial modifiers, and takes a singular verb when used as subject.',
    relatedLessons: ['F-M10-L04', 'F-M10-L05', 'F-M10-L07'],
    nextLessonId: 'F-M10-L04',
  }),

  // =========================================================================
  // F-M10-L04: Gerund after Preposition
  // =========================================================================
  createFullLesson({
    id: 'F-M10-L04',
    titleEn: 'Gerund after Preposition',
    titleTh: 'การใช้ Gerund หลังคำบุพบท (Preposition + V-ing)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M10-L01', 'F-M10-L03'],
    objectives: [
      {
        th: 'เข้าใจกฎว่าหลังคำบุพบท (Preposition) หากต้องการตามด้วยกริยา ต้องใช้รูป Gerund (V-ing) เสมอ',
        en: 'Understand the rule that verbs following a preposition must take the gerund (V-ing) form.',
        bloom: 'recognition',
      },
      {
        th: 'จำแนกสำนวนที่ "to" เป็น Preposition (เช่น look forward to, be used to) ซึ่งต้องตามด้วย V-ing ไม่ใช่ V1',
        en: 'Identify expressions where "to" is a preposition (e.g., look forward to, be used to) requiring V-ing.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้โครงสร้าง Adj + Prep + V-ing (เช่น good at, interested in) และ Prep + V-ing ได้ถูกต้อง',
        en: 'Use Adjective + Preposition + V-ing (good at, interested in) and Preposition + V-ing accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'เมื่อคำกริยาตามหลังคำบุพบท (Preposition เช่น at, in, on, for, of, about, before, after, without, by) คำกริยานั้นจะต้องอยู่ในรูป Gerund (V-ing) เสมอ เนื่องจากตำแหน่งหลังบุพบทต้องเป็นคำนามหรือกลุ่มคำที่ทำหน้าที่เหมือนคำนาม (Object of Preposition)',
      en: 'Whenever a verb follows a preposition (e.g., at, in, on, for, of, about, before, after, without, by), it must be in the gerund (V-ing) form because a preposition requires a noun-like object.',
      altNoteTh: 'จุดที่พบบ่อยที่สุดคือสำนวนที่มีคำว่า to ปิดท้าย เช่น look forward to, be used to, get used to, object to — ในสำนวนเหล่านี้ to เป็น Preposition จึงต้องตามด้วย V-ing ไม่ใช่ V1',
    },
    concepts: [
      {
        headingTh: 'หลัง Preposition ทุกตัว ต้องเป็น Noun Phrase หรือ Gerund (V-ing)',
        explanationTh: 'คำบุพบทไม่สามารถตามด้วยกริยารูปฐาน (V1) หรือ to-infinitive ได้ ดังนั้นหลังบุพบทอย่าง good at, interested in, afraid of, thank you for, before, after จึงต้องเปลี่ยนกริยาเป็น V-ing เช่น "She is good at swimming."',
        whyItMattersTh: 'เป็นกฎที่ตรงไปตรงมาและมีข้อยกเว้นน้อยมาก ช่วยให้ทำข้อสอบเติมคำหลังบุพบทได้แม่นยำ 100%',
      },
      {
        headingTh: 'กับดักคำว่า "to": Infinitive Marker vs Preposition',
        explanationTh: 'ในสำนวน "look forward to" (ตั้งตารอคอย) หรือ "be used to" (ชินกับ) คำว่า to ไม่ใช่ตัวนำหน้า V1 แต่เป็น Preposition (เหมือนใน look forward to + [the party]) ดังนั้นเมื่อตามด้วยกริยาจึงต้องใช้ V-ing เป็น "look forward to seeing you"',
        whyItMattersTh: 'เป็นข้อสอบที่ออกบ่อยมากเพราะผู้เรียนมักชินว่าหลัง to ต้องเป็น V1 เสมอ',
      },
    ],
    rules: [
      {
        ruleTh: 'Preposition (in, on, at, of, for, about, from, by, without, before, after) + V-ing',
        scopeTh: 'ใช้กับ Preposition ทุกตัวที่ตามด้วยคำกริยา (ห้ามใช้ V1 หรือ to + V1 หลังบุพบท)',
      },
      {
        ruleTh: 'สำนวนที่ลงท้ายด้วย Preposition "to" เช่น look forward to, be/get used to, be accustomed to + V-ing / Noun',
        scopeTh: 'ระวังอย่าสับสนกับ "used to + V1" ที่แปลว่าเคยทำในอดีต (ไม่มี be/get นำหน้า)',
      },
    ],
    patterns: [
      {
        formula: 'Adj / V + Preposition + V-ing',
        symbols: [
          { symbol: 'Adj / V', meaningTh: 'เช่น good (at), interested (in), look forward (to)' },
          { symbol: 'Preposition', meaningTh: 'at, in, of, for, about, to (prep)' },
          { symbol: 'V-ing', meaningTh: 'Gerund ทำหน้าที่เป็นกรรมของบุพบท' },
        ],
        usageNoteTh: 'สามารถวางคำนามแทนที่ V-ing ได้เสมอ (เช่น good at math / good at swimming)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She is good at swimming.',
        translationTh: 'เธอเก่งเรื่องการว่ายน้ำ',
        analysisTh: 'at เป็น Preposition หลัง good จึงต้องตามด้วย Gerund (swimming)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'good', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'swimming', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'O', noteTh: 'Gerund หลังบุพบท at' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Thank you for helping me.',
        translationTh: 'ขอบคุณที่ช่วยฉัน',
        analysisTh: 'for เป็น Preposition ตามด้วย Gerund (helping)',
        tokens: [
          { text: 'Thank', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M' },
          { text: 'helping', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'O' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He left without saying goodbye.',
        translationTh: 'เขาออกไปโดยไม่ได้กล่าวคำอำลา',
        analysisTh: 'without เป็น Preposition จึงตามด้วย Gerund (saying)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'left', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'without', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'saying', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'O' },
          { text: 'goodbye', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'I look forward to seeing you.',
        translationTh: 'ฉันตั้งตารอที่จะได้พบคุณ',
        analysisTh: 'to ใน "look forward to" เป็น Preposition (ไม่ใช่ Infinitive Marker) จึงต้องตามด้วย Gerund (seeing)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'look', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'forward', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition "to"' },
          { text: 'seeing', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'O', noteTh: 'Gerund หลัง Preposition to' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She is used to waking up early.',
        translationTh: 'เธอชินกับการตื่นเช้าแล้ว',
        analysisTh: 'be used to (ชินกับ) มี to เป็น Preposition จึงตามด้วย waking (Gerund)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'used', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition "to"' },
          { text: 'waking', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'O' },
          { text: 'up', wordClass: 'Prt', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Preposition + Gerund: She is good at swimming.',
      sentence: 'She is good at swimming.',
      translationTh: 'เธอเก่งเรื่องการว่ายน้ำ',
      bracketNotation: '[S [NP [Pron She]] [VP [V is] [AdjP [Adj good] [PP [P at] [Clause [VP [V swimming]]]]]]]',
    },
    comparisons: [
      {
        structureA: 'be/get used to + V-ing (ชินกับ)',
        structureB: 'used to + V1 (เคยทำในอดีต)',
        differenceTh: 'ถ้ามี verb to be หรือ get นำหน้า used to แปลว่า "ชินกับ" (to เป็น Prep -> V-ing) แต่ถ้าไม่มี be/get จะแปลว่า "เคยทำ" (to เป็น Inf -> V1)',
        exampleA: 'I am used to living in Bangkok. (ชินกับการอยู่กรุงเทพฯ)',
        exampleB: 'I used to live in Bangkok. (เคยอยู่กรุงเทพฯ)',
      },
      {
        structureA: 'look forward to + V-ing',
        structureB: 'want / hope to + V1',
        differenceTh: 'look forward to ใช้ Preposition to จึงตามด้วย V-ing ส่วน want/hope ใช้ Infinitive Marker to จึงตามด้วย V1',
        exampleA: 'We look forward to meeting you.',
        exampleB: 'We hope to meet you.',
      },
    ],
    exceptions: [
      {
        titleTh: 'Preposition "but" และ "except" ในความหมายว่า "ยกเว้น"',
        detailTh: 'โดยทั่วไปบุพบทตามด้วย V-ing แต่เมื่อใช้ but หรือ except (ยกเว้น) หลังคำอย่าง nothing, anything, do มักตามด้วย Bare Infinitive หรือ To-infinitive แทน V-ing',
        registerNoteTh: 'เป็นสำนวนเฉพาะที่พบในระดับกลางขึ้นไป',
        example: 'He did nothing but complain all day.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I look forward to see you soon.',
        corrected: 'I look forward to seeing you soon.',
        whyTh: 'to ใน look forward to เป็นคำบุพบท (Preposition) จึงต้องตามด้วย Gerund (seeing) ไม่ใช่ V1',
      },
      {
        incorrect: 'She is interested in learn English.',
        corrected: 'She is interested in learning English.',
        whyTh: 'หลังคำบุพบท in ต้องใช้ Gerund (learning) ห้ามใช้กริยารูปฐาน learn',
      },
      {
        incorrect: 'You can improve by practice every day.',
        corrected: 'You can improve by practicing every day.',
        whyTh: 'หลังบุพบท by (โดยการ...) ต้องใช้ V-ing (practicing)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "My brother is good at ___."',
        options: [
          { id: 'A', text: 'draw' },
          { id: 'B', text: 'to draw' },
          { id: 'C', text: 'drawing' },
          { id: 'D', text: 'drew' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'at เป็น Preposition จึงต้องตามด้วย Gerund (drawing)',
        hints: ['หลังบุพบท at ใช้รูป V-ing'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "We look forward to ___ from you."',
        options: [
          { id: 'A', text: 'hear' },
          { id: 'B', text: 'hearing' },
          { id: 'C', text: 'heard' },
          { id: 'D', text: 'to hear' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'to ใน "look forward to" เป็น Preposition จึงตามด้วย hearing',
        hints: ['ระวัง! look forward to + V-ing'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "Before ___ (go) to bed, I brush my teeth."',
        type: 'fill_blank',
        acceptedAnswers: ['going'],
        explanationTh: 'before ที่ไม่มีประธานตามหลังทำหน้าที่เป็น Preposition จึงใช้ going',
        hints: ['Before + V-ing'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "She is afraid of ___ alone in the dark."',
        options: [
          { id: 'A', text: 'walk' },
          { id: 'B', text: 'to walk' },
          { id: 'C', text: 'walking' },
          { id: 'D', text: 'walked' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'of เป็น Preposition จึงตามด้วย Gerund (walking)',
        hints: ['afraid of + V-ing'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "He apologized for ___ (be) late."',
        type: 'fill_blank',
        acceptedAnswers: ['being'],
        explanationTh: 'for เป็น Preposition จึงเปลี่ยน be เป็น being',
        hints: ['V-ing ของ be คือคำว่าอะไร?'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "I am used to ___ spicy food."',
        options: [
          { id: 'A', text: 'eat' },
          { id: 'B', text: 'eating' },
          { id: 'C', text: 'ate' },
          { id: 'D', text: 'eaten' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'am used to (ชินกับ) มี to เป็น Preposition จึงตามด้วย eating',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "They are excited about ___ (travel) to Japan."',
        type: 'fill_blank',
        acceptedAnswers: ['traveling', 'travelling'],
        explanationTh: 'about เป็น Preposition จึงใช้ traveling / travelling',
      },
      {
        promptTh: 'แก้ไขส่วนที่ผิด: "Thank you for invite me to the party." (พิมพ์คำที่ถูกต้อง)',
        type: 'fill_blank',
        acceptedAnswers: ['inviting'],
        explanationTh: 'หลัง Preposition "for" ต้องใช้ Gerund -> inviting',
      },
      {
        promptTh: 'ข้อใดใช้ "to" เป็น Preposition (ต้องตามด้วย V-ing)?',
        options: [
          { id: 'A', text: 'I used to play football.' },
          { id: 'B', text: 'I want to play football.' },
          { id: 'C', text: 'I am used to playing football.' },
          { id: 'D', text: 'I hope to play football.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'am used to (ชินกับการเล่นฟุตบอล) ใช้ Preposition to จึงตามด้วย playing',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "You can save money by ___ (cook) at home."',
        type: 'fill_blank',
        acceptedAnswers: ['cooking'],
        explanationTh: 'by เป็น Preposition จึงตามด้วย cooking',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์:',
        options: [
          { id: 'A', text: 'Instead of watch TV, he read a book.' },
          { id: 'B', text: 'Instead of to watch TV, he read a book.' },
          { id: 'C', text: 'Instead of watching TV, he read a book.' },
          { id: 'D', text: 'Instead of watched TV, he read a book.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'instead of เป็น Preposition Phrase จึงต้องตามด้วย Gerund (watching)',
      },
    ],
    assessment: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "I am really looking forward to ___ my grandparents."',
        options: [
          { id: 'A', text: 'visit' },
          { id: 'B', text: 'visiting' },
          { id: 'C', text: 'visited' },
          { id: 'D', text: 'to visit' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'look forward to มี to เป็น Preposition จึงต้องตามด้วย Gerund (visiting)',
        distractorExplanations: {
          A: 'ผิดเพราะใช้ V1 หลัง Preposition to',
          C: 'ผิดเพราะใช้ V2/V3 หลัง Preposition',
          D: 'ซ้ำซ้อนคำว่า to',
        },
      },
      {
        promptTh: 'เปรียบเทียบ 2 ประโยค: (1) "She used to ___ early." (2) "She is used to ___ early."',
        options: [
          { id: 'A', text: 'wake up / wake up' },
          { id: 'B', text: 'waking up / waking up' },
          { id: 'C', text: 'wake up / waking up' },
          { id: 'D', text: 'waking up / wake up' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'used to (เคย) + V1 (wake up) ส่วน is used to (ชินกับ) + V-ing (waking up)',
        distractorExplanations: {
          A: 'หลัง is used to ต้องเป็น V-ing',
          B: 'หลัง used to (ไม่มี be) ต้องเป็น V1',
          D: 'สลับกันทั้งสองช่อง',
        },
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'He is tired of waiting in line.' },
          { id: 'B', text: 'She left without saying a word.' },
          { id: 'C', text: 'They succeeded in pass the exam.' },
          { id: 'D', text: 'Are you interested in joining us?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'in เป็น Preposition จึงต้องใช้ passing -> "succeeded in passing the exam"',
        distractorExplanations: {
          A: 'ถูกต้อง: tired of + waiting',
          B: 'ถูกต้อง: without + saying',
          D: 'ถูกต้อง: interested in + joining',
        },
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "After ___ his homework, Tom went out to play."',
        options: [
          { id: 'A', text: 'finish' },
          { id: 'B', text: 'finishing' },
          { id: 'C', text: 'to finish' },
          { id: 'D', text: 'finished' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'After (เมื่อไม่มีประธานตามหลัง) ทำหน้าที่เป็น Preposition จึงตามด้วย Gerund (finishing)',
        distractorExplanations: {
          A: 'V1 ใช้หลังบุพบทไม่ได้',
          C: 'To-infinitive ใช้หลังบุพบทไม่ได้',
          D: 'V2 ต้องมีประธานอยู่ข้างหน้า เช่น After he finished',
        },
      },
      {
        promptTh: 'คำว่า "to" ในประโยคใดเป็น Preposition?',
        options: [
          { id: 'A', text: 'We decided to leave early.' },
          { id: 'B', text: 'He promised to help me.' },
          { id: 'C', text: 'She objected to paying the extra fee.' },
          { id: 'D', text: 'They hope to win.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'object to (คัดค้าน) ใช้ to เป็น Preposition จึงตามด้วย Gerund (paying)',
        distractorExplanations: {
          A: 'decided to leave เป็น To-infinitive',
          B: 'promised to help เป็น To-infinitive',
          D: 'hope to win เป็น To-infinitive',
        },
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง:',
        options: [
          { id: 'A', text: 'You cannot make an omelet without break eggs.' },
          { id: 'B', text: 'You cannot make an omelet without to break eggs.' },
          { id: 'C', text: 'You cannot make an omelet without breaking eggs.' },
          { id: 'D', text: 'You cannot make an omelet without broke eggs.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'without เป็น Preposition จึงตามด้วย Gerund (breaking)',
        distractorExplanations: {
          A: 'ห้ามใช้ V1 หลัง without',
          B: 'ห้ามใช้ to-infinitive หลัง without',
          D: 'ห้ามใช้ V2 หลัง without',
        },
      },
    ],
    summary: [
      'หลังคำบุพบท (Preposition) ทุกตัว หากตามด้วยกริยาต้องเปลี่ยนเป็นรูป Gerund (V-ing) เสมอ',
      'ระวังสำนวนที่ "to" เป็น Preposition เช่น look forward to, be/get used to, object to ต้องตามด้วย V-ing',
      'แยก be used to + V-ing (ชินกับ) ออกจาก used to + V1 (เคยทำในอดีต) ให้ชัดเจน',
    ],
    summaryEn: 'Verbs after prepositions always take the gerund (V-ing) form, including expressions where "to" is a preposition such as "look forward to" and "be used to".',
    relatedLessons: ['F-M10-L03', 'F-M10-L05', 'F-M10-L01'],
    nextLessonId: 'F-M10-L05',
  }),

  // =========================================================================
  // F-M10-L05: Verb + Gerund
  // =========================================================================
  createFullLesson({
    id: 'F-M10-L05',
    titleEn: 'Verb + Gerund (enjoy reading)',
    titleTh: 'กริยาที่ตามด้วย Gerund (Verb + V-ing เช่น enjoy reading)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M10-L03', 'F-M10-L04'],
    objectives: [
      {
        th: 'จดจำกลุ่มกริยาสำคัญที่ต้องตามด้วย Gerund (V-ing) เช่น enjoy, finish, avoid, mind, keep, suggest, practice',
        en: 'Recognize common verbs that take a gerund object (enjoy, finish, avoid, mind, keep, suggest, practice).',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจว่ากริยาเหล่านี้เลือกใช้ Gerund เป็นกรรม (ไม่ใช่ To-infinitive) และสามารถสร้างรูปปฏิเสธ V + not + V-ing ได้',
        en: 'Understand that these verbs select gerund complements and form negatives with "not + V-ing".',
        bloom: 'understanding',
      },
      {
        th: 'แต่งประโยคและตอบคำถามที่ใช้ Verb + Gerund ได้ถูกต้องโดยไม่เผลอใส่ to',
        en: 'Produce accurate Verb + Gerund sentences without mistakenly inserting "to".',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'ในภาษาอังกฤษ กริยาหลักบางกลุ่มเมื่อมีกริยาอีกตัวมาเป็นกรรม จะบังคับใช้รูป Gerund (V-ing) เท่านั้น ไม่สามารถใช้ To-infinitive ได้ เช่น enjoy, finish, avoid, mind, keep, practice, suggest, quit, admit เช่น "I enjoy reading."',
      en: 'Certain main verbs require a gerund (V-ing) rather than a to-infinitive as their verbal object. Common examples include enjoy, finish, avoid, mind, keep, practice, suggest, quit, and admit (e.g., "I enjoy reading.").',
      altNoteTh: 'เคล็ดลับการจำ: กริยาที่เกี่ยวกับ "ความรู้สึกเพลิดเพลิน การทำซ้ำ การหลีกเลี่ยง การจบ/หยุด หรือการแนะนำ" (เช่น enjoy, keep, avoid, finish, suggest) มักตามด้วย V-ing',
    },
    concepts: [
      {
        headingTh: 'กริยาหลักจะเป็นตัวกำหนดว่ากรรมตามหลังต้องเป็น V-ing หรือ to + V1',
        explanationTh: 'เราไม่สามารถเดาจากภาษาไทยได้ เช่น "ฉันสนุกกับการอ่าน" และ "ฉันอยากอ่าน" ภาษาไทยใช้คำว่าอ่านเหมือนกัน แต่ในภาษาอังกฤษ enjoy บังคับตามด้วย V-ing (enjoy reading) ส่วน want บังคับตามด้วย to + V1 (want to read)',
        whyItMattersTh: 'การจำกลุ่มกริยาหลักให้แม่นยำเป็นหัวใจของการใช้ Non-finite Verbs อย่างเป็นธรรมชาติและไม่ผิดพลาดในข้อสอบ',
      },
      {
        headingTh: 'รูปปฏิเสธ: Verb + not + V-ing',
        explanationTh: 'เมื่อต้องการบอกว่าหลีกเลี่ยงหรือปฏิเสธการทำบางสิ่ง ให้วาง not ไว้หน้า Gerund เช่น "I suggest not going there." หรือ "He admitted not studying for the test."',
        whyItMattersTh: 'ช่วยให้สื่อสารความหมายเชิงปฏิเสธของกิจกรรมที่ตามหลังกริยาได้อย่างถูกต้อง',
      },
    ],
    rules: [
      {
        ruleTh: 'กริยา enjoy, finish, avoid, mind, keep, practice, suggest, quit, miss, admit + V-ing (ห้ามใช้ to + V1)',
        scopeTh: 'ใช้เมื่อมีคำกริยาเป็นกรรมตามหลังกริยาเหล่านี้โดยตรง',
      },
      {
        ruleTh: 'กริยาหลักยังคงผันตามประธานและ Tense ตามปกติ ส่วน Gerund คงรูป V-ing เสมอ',
        scopeTh: 'เช่น "She enjoys reading." / "They finished cleaning."',
      },
    ],
    patterns: [
      {
        formula: 'S + V (enjoy / finish / avoid / mind / suggest...) + [V-ing (+ O)]',
        symbols: [
          { symbol: 'S', meaningTh: 'Subject (ประธาน)' },
          { symbol: 'V', meaningTh: 'กริยาหลักที่บังคับใช้ Gerund' },
          { symbol: 'V-ing', meaningTh: 'Gerund ทำหน้าที่เป็นกรรม (O)' },
        ],
        usageNoteTh: 'ในประโยค "Would you mind + V-ing?" ใช้เพื่อขอร้องอย่างสุภาพ เช่น "Would you mind opening the window?"',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I enjoy reading.',
        translationTh: 'ฉันสนุกกับการอ่านหนังสือ',
        analysisTh: 'enjoy เป็นกริยาหลักที่บังคับตามด้วย Gerund (reading) ทำหน้าที่เป็นกรรม (O)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'enjoy', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'reading', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'O', noteTh: 'Gerund เป็นกรรมของ enjoy' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She finished doing her homework.',
        translationTh: 'เธอทำการบ้านเสร็จแล้ว',
        analysisTh: 'finished (กริยาหลักรูปอดีต) ตามด้วย Gerund Clause "doing her homework"',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'finished', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'doing', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'V' },
          { text: 'her', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'homework', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He avoids eating junk food.',
        translationTh: 'เขาหลีกเลี่ยงการกินอาหารขยะ',
        analysisTh: 'avoids เติม -s ตามประธาน He และบังคับตามด้วย eating (V-ing)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'avoids', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'eating', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'V' },
          { text: 'junk', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'food', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Would you mind closing the door?',
        translationTh: 'คุณจะรังเกียจไหมถ้าจะช่วยปิดประตูให้หน่อย',
        analysisTh: 'โครงสร้างสุภาพ Would you mind + V-ing? ใช้ closing เป็นกรรมของ mind',
        tokens: [
          { text: 'Would', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'mind', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'closing', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'door', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The doctor suggested not drinking coffee at night.',
        translationTh: 'คุณหมอแนะนำว่าไม่ควรดื่มกาแฟตอนกลางคืน',
        analysisTh: 'suggested ตามด้วยรูปปฏิเสธของ Gerund คือ not drinking (ห้ามใช้ suggested not to drink)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'doctor', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'suggested', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'drinking', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'V' },
          { text: 'coffee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'night', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Verb + Gerund: I enjoy reading.',
      sentence: 'I enjoy reading.',
      translationTh: 'ฉันสนุกกับการอ่านหนังสือ',
      bracketNotation: '[S [NP [Pron I]] [VP [V enjoy] [Clause [VP [V reading]]]]]',
    },
    comparisons: [
      {
        structureA: 'enjoy + V-ing',
        structureB: 'want / like + to V1',
        differenceTh: 'enjoy ใช้ได้เฉพาะกับ V-ing เท่านั้น ห้ามใช้ enjoy to V1 เด็ดขาด (แม้ว่า like จะใช้ได้ทั้ง to V1 และ V-ing)',
        exampleA: 'I enjoy swimming. (ถูก)',
        exampleB: 'I want to swim. (ถูก) / I enjoy to swim. (ผิด)',
      },
      {
        structureA: 'suggest + V-ing',
        structureB: 'advise + O + to V1',
        differenceTh: 'suggest ไม่ตามด้วย Object + to V1 (ห้ามพูด suggest me to go) แต่ให้ตามด้วย V-ing หรือ that-clause',
        exampleA: 'She suggested taking a taxi.',
        exampleB: 'She advised me to take a taxi.',
      },
    ],
    exceptions: [
      {
        titleTh: 'รูปปฏิเสธหรือการมีประธานย่อยหน้า Gerund (Possessive/Object + V-ing)',
        detailTh: 'บางครั้งเราสามารถระบุผู้กระทำหน้า Gerund ได้ เช่น "Do you mind my opening the window?" (ทางการ) หรือ "Do you mind me opening the window?" (ภาษาพูดทั่วไป)',
        registerNoteTh: 'ใช้ได้ทั้งรูปแสดงความเป็นเจ้าของ (my) และรูปกรรม (me)',
        example: 'I don’t mind him staying here.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I enjoy to listen to music.',
        corrected: 'I enjoy listening to music.',
        whyTh: 'กริยา enjoy ต้องตามด้วย Gerund (listening) เท่านั้น ห้ามใช้ to-infinitive',
      },
      {
        incorrect: 'She finished to write the report.',
        corrected: 'She finished writing the report.',
        whyTh: 'finish ต้องตามด้วย V-ing (writing) เสมอ',
      },
      {
        incorrect: 'He suggested me to buy a new laptop.',
        corrected: 'He suggested buying a new laptop.',
        whyTh: 'suggest ไม่ใช้โครงสร้าง suggest + คน + to V1 ให้ตามด้วย Gerund (buying) โดยตรง',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "They enjoy ___ board games on weekends."',
        options: [
          { id: 'A', text: 'play' },
          { id: 'B', text: 'to play' },
          { id: 'C', text: 'playing' },
          { id: 'D', text: 'played' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'กริยา enjoy บังคับตามด้วย Gerund (playing)',
        hints: ['enjoy + V-ing เสมอ'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Please keep ___ until you understand."',
        options: [
          { id: 'A', text: 'practicing' },
          { id: 'B', text: 'to practice' },
          { id: 'C', text: 'practice' },
          { id: 'D', text: 'practiced' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'keep (ทำต่อไปเรื่อยๆ) ตามด้วย Gerund (practicing)',
        hints: ['keep + V-ing'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "Have you finished ___ (pack) your suitcase?"',
        type: 'fill_blank',
        acceptedAnswers: ['packing'],
        explanationTh: 'finish ตามด้วย Gerund -> packing',
        hints: ['finish + V-ing'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Would you mind ___ down the music?"',
        options: [
          { id: 'A', text: 'turn' },
          { id: 'B', text: 'to turn' },
          { id: 'C', text: 'turning' },
          { id: 'D', text: 'turned' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'mind ตามด้วย Gerund -> turning',
        hints: ['Would you mind + V-ing?'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "She avoids ___ (drive) during rush hour."',
        type: 'fill_blank',
        acceptedAnswers: ['driving'],
        explanationTh: 'avoid ตามด้วย Gerund (drive ตัด e เติม -ing -> driving)',
        hints: ['avoid + V-ing'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง:',
        options: [
          { id: 'A', text: 'He admitted to break the vase.' },
          { id: 'B', text: 'He admitted breaking the vase.' },
          { id: 'C', text: 'He admitted break the vase.' },
          { id: 'D', text: 'He admitted broke the vase.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'admit (ยอมรับ) ตามด้วย Gerund (breaking)',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "My dad quit ___ (smoke) five years ago."',
        type: 'fill_blank',
        acceptedAnswers: ['smoking'],
        explanationTh: 'quit (เลิก) ตามด้วย Gerund (smoking)',
      },
      {
        promptTh: 'เติมรูปปฏิเสธของ Gerund: "I suggest ___ (not / stay) up too late."',
        type: 'fill_blank',
        acceptedAnswers: ['not staying'],
        explanationTh: 'suggest ตามด้วย not + V-ing -> not staying',
      },
      {
        promptTh: 'ข้อใดใช้คู่ Verb + Gerund ผิด?',
        options: [
          { id: 'A', text: 'practice speaking' },
          { id: 'B', text: 'miss living' },
          { id: 'C', text: 'enjoy to cook' },
          { id: 'D', text: 'avoid meeting' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'enjoy ต้องใช้ cooking (enjoy cooking) ไม่ใช่ to cook',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "We should practice ___ (speak) English every day."',
        type: 'fill_blank',
        acceptedAnswers: ['speaking'],
        explanationTh: 'practice ตามด้วย Gerund -> speaking',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "I miss ___ my friends at school."',
        options: [
          { id: 'A', text: 'see' },
          { id: 'B', text: 'to see' },
          { id: 'C', text: 'seeing' },
          { id: 'D', text: 'saw' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'miss (คิดถึง/พลาดโอกาส) ตามด้วย Gerund -> seeing',
      },
    ],
    assessment: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "She really enjoys ___ new recipes on Sundays."',
        options: [
          { id: 'A', text: 'try' },
          { id: 'B', text: 'to try' },
          { id: 'C', text: 'trying' },
          { id: 'D', text: 'tried' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'enjoy บังคับตามด้วย Gerund (trying)',
        distractorExplanations: {
          A: 'ห้ามใช้ V1 หลัง enjoy',
          B: 'ห้ามใช้ to-infinitive หลัง enjoy',
          D: 'ห้ามใช้ V2/V3 หลัง enjoy',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'Tom suggested to take the train.' },
          { id: 'B', text: 'Tom suggested taking the train.' },
          { id: 'C', text: 'Tom suggested us to take the train.' },
          { id: 'D', text: 'Tom suggested take the train.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'suggest ตามด้วย Gerund (taking) โดยตรง ไม่ใช้ to-infinitive หรือกรรม + to-infinitive',
        distractorExplanations: {
          A: 'suggest ไม่ตามด้วย to-infinitive',
          C: 'suggest ไม่ใช้โครงสร้าง suggest + คน + to V1',
          D: 'suggest ไม่ตามด้วย Bare Infinitive',
        },
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Would you mind ___ so much noise?"',
        options: [
          { id: 'A', text: 'not making' },
          { id: 'B', text: 'not to make' },
          { id: 'C', text: 'don’t make' },
          { id: 'D', text: 'no make' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'mind ตามด้วยรูปปฏิเสธของ Gerund คือ not making',
        distractorExplanations: {
          B: 'mind ไม่ตามด้วย to-infinitive',
          C: 'don’t make ใช้หลัง mind ไม่ได้',
          D: 'ผิดรูปไวยากรณ์',
        },
      },
      {
        promptTh: 'กลุ่มกริยาในข้อใดที่ทุกตัวต้องตามด้วย Gerund (V-ing)?',
        options: [
          { id: 'A', text: 'want, hope, decide' },
          { id: 'B', text: 'enjoy, finish, avoid' },
          { id: 'C', text: 'can, must, should' },
          { id: 'D', text: 'plan, promise, agree' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'enjoy, finish, avoid เป็นกริยากลุ่ม Verb + Gerund ทั้งหมด',
        distractorExplanations: {
          A: 'want, hope, decide ตามด้วย To-infinitive',
          C: 'can, must, should เป็น Modal ตามด้วย Bare Infinitive',
          D: 'plan, promise, agree ตามด้วย To-infinitive',
        },
      },
      {
        promptTh: 'ข้อใดมีคำผิดทางไวยากรณ์?',
        options: [
          { id: 'A', text: 'Keep smiling even on hard days.' },
          { id: 'B', text: 'He avoided answering my question.' },
          { id: 'C', text: 'They finished to paint the wall.' },
          { id: 'D', text: 'Do you mind waiting for five minutes?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'finish ต้องตามด้วย Gerund (painting) ไม่ใช่ to paint',
        distractorExplanations: {
          A: 'ถูกต้อง: keep + smiling',
          B: 'ถูกต้อง: avoid + answering',
          D: 'ถูกต้อง: mind + waiting',
        },
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "To pass the test, you must keep ___."',
        options: [
          { id: 'A', text: 'to try' },
          { id: 'B', text: 'try' },
          { id: 'C', text: 'trying' },
          { id: 'D', text: 'tried' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'keep ในความหมายว่า "ทำต่อไป" ต้องตามด้วย Gerund (trying)',
        distractorExplanations: {
          A: 'keep ไม่ตามด้วย to-infinitive',
          B: 'keep ไม่ตามด้วย V1',
          D: 'keep ไม่ตามด้วย V2/V3 ในความหมายนี้',
        },
      },
    ],
    summary: [
      'กริยาอย่าง enjoy, finish, avoid, mind, keep, practice, suggest, quit, admit ต้องตามด้วย Gerund (V-ing)',
      'ห้ามใช้ to-infinitive หลังกริยากลุ่มนี้ (เช่น พูดว่า enjoy reading ไม่ใช่ enjoy to read)',
      'รูปปฏิเสธให้วาง not ไว้หน้า Gerund เป็น Verb + not + V-ing',
    ],
    summaryEn: 'Verbs such as enjoy, finish, avoid, mind, keep, practice, suggest, quit, and admit take a gerund (V-ing) object and negate as "not + V-ing".',
    relatedLessons: ['F-M10-L03', 'F-M10-L06', 'F-M10-L09'],
    nextLessonId: 'F-M10-L06',
  }),

  // =========================================================================
  // F-M10-L06: Verb + Infinitive
  // =========================================================================
  createFullLesson({
    id: 'F-M10-L06',
    titleEn: 'Verb + Infinitive (decide to leave)',
    titleTh: 'กริยาที่ตามด้วย To-infinitive (Verb + to + V1 เช่น decide to leave)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M10-L01', 'F-M10-L05'],
    objectives: [
      {
        th: 'จดจำกลุ่มกริยาหลักที่ต้องตามด้วย To-infinitive (decide, plan, hope, want, need, agree, promise, refuse, learn)',
        en: 'Recognize common verbs that take a to-infinitive complement (decide, plan, hope, want, need, agree, promise, refuse, learn).',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจโครงสร้าง Verb + Object + to + V1 ของกริยาบางตัว (เช่น tell, ask, advise, want, allow)',
        en: 'Understand the Verb + Object + to-infinitive pattern with verbs like tell, ask, advise, want, and allow.',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะและเลือกใช้ Verb + to V1 กับ Verb + V-ing ได้ถูกต้องตามกริยาหลักที่กำหนด',
        en: 'Accurately select between to-infinitive and gerund complements based on the governing main verb.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาหลายตัวในภาษาอังกฤษเมื่อมีคำกริยาอื่นมาเป็นกรรม จะต้องใช้รูป To-infinitive (to + V1) เท่านั้น ไม่สามารถใช้ Gerund (V-ing) ได้ กริยากลุ่มนี้มักเกี่ยวข้องกับความตั้งใจ แผนการ หรือสิ่งที่ยังไม่เกิดขึ้นในอนาคต เช่น decide, plan, hope, want, need, agree, promise, refuse, expect, learn',
      en: 'Many main verbs take a to-infinitive (to + base verb) rather than a gerund as their verbal complement. These verbs often express intention, planning, or future orientation, such as decide, plan, hope, want, need, agree, promise, refuse, expect, and learn (e.g., "They decided to leave.").',
      altNoteTh: 'กริยาบางตัวในกลุ่มนี้ยังรองรับรูปแบบที่มีกรรมคั่นด้วย เช่น want/ask/tell/advise + Object + to + V1 ("She told me to wait.")',
    },
    concepts: [
      {
        headingTh: 'กริยากลุ่มวางแผน ตั้งใจ และตัดสินใจ มักตามด้วย to + V1',
        explanationTh: 'เมื่อพูดถึงการตัดสินใจ ความหวัง ความต้องการ หรือสัญญาที่จะทำในอนาคต ภาษาอังกฤษมักใช้ To-infinitive เช่น decide to leave, hope to win, promise to call, refuse to pay เพราะสื่อถึงการกระทำที่มุ่งไปข้างหน้า',
        whyItMattersTh: 'ช่วยให้จับกลุ่มความหมายของกริยาได้ง่ายขึ้น ไม่ต้องท่องจำแบบสุ่ม',
      },
      {
        headingTh: 'โครงสร้าง Verb + Object + to + V1 (สั่ง/ขอ/แนะนำให้คนอื่นทำ)',
        explanationTh: 'กริยาอย่าง ask, tell, advise, remind, invite, allow, encourage ต้องมีกรรม (คน) มาคั่นก่อน to + V1 เช่น "The teacher told us to sit down." (ห้ามละกรรมหรือใส่ V-ing)',
        whyItMattersTh: 'เป็นโครงสร้างที่ใช้สื่อสารคำสั่ง คำขอร้อง และคำแนะนำในชีวิตประจำวันและข้อสอบบ่อยมาก',
      },
    ],
    rules: [
      {
        ruleTh: 'กริยา decide, plan, hope, want, need, agree, promise, refuse, expect, learn, seem + to + V1 (ห้ามใช้ V-ing)',
        scopeTh: 'ใช้เมื่อกริยาตามหลังเป็นกรรมโดยตรงของกริยาหลักกลุ่มนี้',
      },
      {
        ruleTh: 'กริยา tell, ask, advise, remind, allow, encourage + Object + to + V1',
        scopeTh: 'ใช้เมื่อบอก/ขอ/แนะนำให้บุคคลอื่นกระทำสิ่งใด (และรูปปฏิเสธใช้ Object + not to + V1)',
      },
    ],
    patterns: [
      {
        formula: 'S + V + [to + V1]  |  S + V + O + [to + V1]',
        symbols: [
          { symbol: 'V (pattern 1)', meaningTh: 'decide, hope, plan, promise, refuse, agree' },
          { symbol: 'V (pattern 2)', meaningTh: 'tell, ask, advise, allow, remind' },
          { symbol: 'O', meaningTh: 'กรรมผู้ถูกบอก/ขอ/แนะนำ เช่น me, him, the students' },
        ],
        usageNoteTh: 'ถ้าต้องการทำเป็นปฏิเสธ ให้วาง not ไว้หน้า to เช่น "They decided not to leave." หรือ "She told me not to worry."',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'They decided to leave.',
        translationTh: 'พวกเขาตัดสินใจที่จะออกไป',
        analysisTh: 'decided (V2) ตามด้วย To-infinitive คือ to leave (ไม่เติม -ed ที่ leave)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'decided', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'leave', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She refused to answer the question.',
        translationTh: 'เธอปฏิเสธที่จะตอบคำถาม',
        analysisTh: 'refused บังคับตามด้วย To-infinitive (to answer) และมีกรรมย่อยคือ the question',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'refused', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'answer', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'question', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We are learning to play the guitar.',
        translationTh: 'พวกเรากำลังเรียนเล่นกีตาร์',
        analysisTh: 'แม้กริยาหลักจะเป็น Progressive (are learning) แต่กริยาที่ตามหลัง learn ยังต้องใช้ To-infinitive (to play)',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'learning', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'play', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'guitar', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The teacher advised us to review the notes.',
        translationTh: 'คุณครูแนะนำให้พวกเราทบทวนบันทึกย่อ',
        analysisTh: 'โครงสร้าง advise + Object (us) + To-infinitive (to review the notes)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'advised', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'us', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'review', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'notes', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Mom told me not to forget my keys.',
        translationTh: 'แม่บอกฉันว่าอย่าลืมกุญแจ',
        analysisTh: 'โครงสร้าง told + กรรม (me) + ปฏิเสธ (not to forget)',
        tokens: [
          { text: 'Mom', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'told', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'forget', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'my', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'keys', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Verb + To-infinitive: They decided to leave.',
      sentence: 'They decided to leave.',
      translationTh: 'พวกเขาตัดสินใจที่จะออกไป',
      bracketNotation: '[S [NP [Pron They]] [VP [V decided] [Clause [Inf to] [VP [V leave]]]]]',
    },
    comparisons: [
      {
        structureA: 'decide / plan / hope + to V1',
        structureB: 'enjoy / finish / avoid + V-ing',
        differenceTh: 'กริยากลุ่มตัดสินใจ/วางแผนบังคับใช้ to + V1 ส่วนกลุ่มเพลิดเพลิน/หลีกเลี่ยงบังคับใช้ V-ing',
        exampleA: 'She decided to stay home.',
        exampleB: 'She enjoyed staying home.',
      },
      {
        structureA: 'tell / ask + O + to V1',
        structureB: 'say + (that) + S + V',
        differenceTh: 'tell และ ask ใช้โครงสร้าง + คน + to V1 ได้ แต่ say ใช้ say me to go ไม่ได้',
        exampleA: 'He told me to wait.',
        exampleB: 'He said that I should wait.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาที่ความหมายใกล้เคียงกัน ใช้ได้ทั้ง V-ing และ to + V1 (like, love, hate, start, begin)',
        detailTh: 'กริยาอย่าง start, begin, like, love, hate สามารถตามด้วยทั้ง To-infinitive และ Gerund โดยความหมายหลักแทบไม่ต่างกัน เช่น "It started to rain." หรือ "It started raining." (แต่ถ้าใช้กับ would like / would love ต้องใช้ to + V1 เสมอ)',
        registerNoteTh: 'ใช้ได้ทั้งคู่ในภาษาอังกฤษทั่วไป',
        example: 'She loves to read. / She loves reading.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'They decided leaving early.',
        corrected: 'They decided to leave early.',
        whyTh: 'decide บังคับตามด้วย To-infinitive (to leave) ไม่ใช้ Gerund (leaving)',
      },
      {
        incorrect: 'He promised helping me.',
        corrected: 'He promised to help me.',
        whyTh: 'promise ต้องตามด้วย To-infinitive (to help) ไม่ใช่ V-ing',
      },
      {
        incorrect: 'The doctor told me taking the medicine.',
        corrected: 'The doctor told me to take the medicine.',
        whyTh: 'โครงสร้าง tell + Object ต้องตามด้วย To-infinitive (to take) ไม่ใช่ V-ing',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "We decided ___ to Phuket this summer."',
        options: [
          { id: 'A', text: 'go' },
          { id: 'B', text: 'going' },
          { id: 'C', text: 'to go' },
          { id: 'D', text: 'went' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'decide บังคับตามด้วย To-infinitive (to go)',
        hints: ['decide + to + V1'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "She promised ___ secret."',
        options: [
          { id: 'A', text: 'to keep' },
          { id: 'B', text: 'keeping' },
          { id: 'C', text: 'keep' },
          { id: 'D', text: 'kept' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'promise ตามด้วย To-infinitive -> to keep',
        hints: ['promise + to + V1'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "The guard asked us ___ (show) our tickets."',
        type: 'fill_blank',
        acceptedAnswers: ['to show'],
        explanationTh: 'ask + Object (us) + to + V1 -> to show',
        hints: ['โครงสร้าง ask + กรรม + to + V1'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "He refused ___ the fine."',
        options: [
          { id: 'A', text: 'paying' },
          { id: 'B', text: 'to pay' },
          { id: 'C', text: 'pay' },
          { id: 'D', text: 'paid' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'refuse ตามด้วย To-infinitive -> to pay',
        hints: ['refuse + to + V1'],
      },
      {
        promptTh: 'เติมรูปปฏิเสธที่ถูกต้อง: "She warned me ___ (not / touch) the hot pan."',
        type: 'fill_blank',
        acceptedAnswers: ['not to touch'],
        explanationTh: 'warn + Object (me) + not to + V1 -> not to touch',
        hints: ['วาง not ไว้หน้า to'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "They plan ___ (open) a bakery next year."',
        type: 'fill_blank',
        acceptedAnswers: ['to open'],
        explanationTh: 'plan ตามด้วย To-infinitive -> to open',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง:',
        options: [
          { id: 'A', text: 'I expect passing the interview.' },
          { id: 'B', text: 'I expect to pass the interview.' },
          { id: 'C', text: 'I expect pass the interview.' },
          { id: 'D', text: 'I expect passed the interview.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'expect ตามด้วย To-infinitive (to pass)',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "My parents encouraged me ___ (apply) for the scholarship."',
        type: 'fill_blank',
        acceptedAnswers: ['to apply'],
        explanationTh: 'encourage + Object (me) + to + V1 -> to apply',
      },
      {
        promptTh: 'ข้อใดใช้โครงสร้างหลังกริยาหลักผิด?',
        options: [
          { id: 'A', text: 'agree to sign' },
          { id: 'B', text: 'hope to win' },
          { id: 'C', text: 'decide leaving' },
          { id: 'D', text: 'learn to drive' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'decide ต้องใช้ to leave ไม่ใช่ leaving',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "Would you like ___ (join) us for lunch?"',
        type: 'fill_blank',
        acceptedAnswers: ['to join'],
        explanationTh: 'would like บังคับตามด้วย To-infinitive -> to join',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "The coach reminded the players ___ on time."',
        options: [
          { id: 'A', text: 'arrive' },
          { id: 'B', text: 'arriving' },
          { id: 'C', text: 'to arrive' },
          { id: 'D', text: 'arrived' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'remind + Object (the players) + to + V1 -> to arrive',
      },
    ],
    assessment: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "After thinking carefully, she decided ___ the job offer."',
        options: [
          { id: 'A', text: 'accept' },
          { id: 'B', text: 'accepting' },
          { id: 'C', text: 'to accept' },
          { id: 'D', text: 'accepted' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'decide ต้องตามด้วย To-infinitive (to accept)',
        distractorExplanations: {
          A: 'decide ไม่ตามด้วย Bare Infinitive',
          B: 'decide ไม่ตามด้วย Gerund',
          D: 'ใช้ V2/V3 ตามหลัง decide ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดเป็นกลุ่มกริยาที่ทุกตัวต้องตามด้วย To-infinitive?',
        options: [
          { id: 'A', text: 'enjoy, avoid, finish' },
          { id: 'B', text: 'decide, promise, refuse' },
          { id: 'C', text: 'keep, mind, suggest' },
          { id: 'D', text: 'can, let, make' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'decide, promise, refuse ล้วนตามด้วย to + V1',
        distractorExplanations: {
          A: 'enjoy, avoid, finish ตามด้วย Gerund (V-ing)',
          C: 'keep, mind, suggest ตามด้วย Gerund (V-ing)',
          D: 'can, let, make ตามด้วย Bare Infinitive',
        },
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์:',
        options: [
          { id: 'A', text: 'My doctor advised me getting more sleep.' },
          { id: 'B', text: 'My doctor advised me get more sleep.' },
          { id: 'C', text: 'My doctor advised me to get more sleep.' },
          { id: 'D', text: 'My doctor advised to me get more sleep.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'advise + Object (me) + To-infinitive (to get)',
        distractorExplanations: {
          A: 'advise + Object ไม่ตามด้วย V-ing',
          B: 'advise + Object ไม่ตามด้วย Bare Infinitive',
          D: 'วาง to ผิดตำแหน่ง',
        },
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "They agreed ___ anyone about the surprise party."',
        options: [
          { id: 'A', text: 'not to tell' },
          { id: 'B', text: 'not telling' },
          { id: 'C', text: 'to not telling' },
          { id: 'D', text: 'don’t tell' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'agree ตามด้วยรูปปฏิเสธของ To-infinitive คือ not to tell',
        distractorExplanations: {
          B: 'agree ไม่ตามด้วย Gerund',
          C: 'ห้ามใช้ to + V-ing',
          D: 'ห้ามใช้ don’t หลัง agree',
        },
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'She hopes to become an engineer.' },
          { id: 'B', text: 'I would like to order a coffee.' },
          { id: 'C', text: 'He planned buying a house next year.' },
          { id: 'D', text: 'We told them not to run in the hall.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'plan ต้องตามด้วย To-infinitive (to buy) ไม่ใช่ buying',
        distractorExplanations: {
          A: 'ถูกต้อง: hopes + to become',
          B: 'ถูกต้อง: would like + to order',
          D: 'ถูกต้อง: told + them + not to run',
        },
      },
      {
        promptTh: 'เติมช่องว่างให้เหมาะสม: "I enjoy ___ (cook), but today I decided ___ (order) pizza."',
        options: [
          { id: 'A', text: 'to cook / ordering' },
          { id: 'B', text: 'cooking / to order' },
          { id: 'C', text: 'cooking / ordering' },
          { id: 'D', text: 'to cook / to order' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'enjoy + Gerund (cooking) และ decide + To-infinitive (to order)',
        distractorExplanations: {
          A: 'สลับกันทั้งคู่',
          C: 'decide ต้องใช้ to order',
          D: 'enjoy ต้องใช้ cooking',
        },
      },
    ],
    summary: [
      'กริยาอย่าง decide, plan, hope, want, need, agree, promise, refuse, expect, learn บังคับตามด้วย to + V1',
      'กริยาอย่าง tell, ask, advise, remind, allow, encourage ใช้โครงสร้าง Verb + Object + to + V1',
      'รูปปฏิเสธวาง not ไว้หน้า to เสมอ (เช่น decided not to leave, told me not to go)',
    ],
    summaryEn: 'Verbs like decide, plan, hope, promise, and refuse take a to-infinitive; verbs like tell, ask, and advise follow the "Verb + Object + to + V1" pattern.',
    relatedLessons: ['F-M10-L01', 'F-M10-L05', 'F-M10-L09'],
    nextLessonId: 'F-M10-L07',
  }),

  // =========================================================================
  // F-M10-L07: Participial Adjectives (bored/boring)
  // =========================================================================
  createFullLesson({
    id: 'F-M10-L07',
    titleEn: 'Participial Adjectives: -ing vs -ed (boring / bored)',
    titleTh: 'คำคุณศัพท์จากรูปกริยา: -ing กับ -ed (boring vs bored)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L04', 'F-M10-L03'],
    objectives: [
      {
        th: 'เข้าใจความแตกต่างทางความหมายระหว่าง Participial Adjective รูป -ing (น่า...) และรูป -ed (รู้สึก...)',
        en: 'Understand the semantic difference between -ing (cause/characteristic) and -ed (feeling/affected) participial adjectives.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะว่าเมื่อไรควรใช้ -ing (ตัวการ/สิ่งที่ทำให้เกิดความรู้สึก) และเมื่อไรใช้ -ed (ผู้ที่ได้รับความรู้สึก)',
        en: 'Distinguish when to use -ing (causing the feeling) vs -ed (experiencing the feeling), even when describing people.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้คู่คำพบบ่อยได้ถูกต้อง เช่น bored/boring, interested/interesting, excited/exciting, tired/tiring, confused/confusing',
        en: 'Correctly use common pairs such as bored/boring, interested/interesting, excited/exciting, tired/tiring, and confused/confusing.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Participial Adjectives คือคำคุณศัพท์ (Adjective) ที่พัฒนามาจากรูป Participle ของคำกริยา แบ่งเป็น 2 รูปหลัก: รูป -ing (Present Participle) แปลว่า "น่า..." ใช้บอกลักษณะของสิ่งหรือคนที่ทำให้เกิดความรู้สึก (เช่น boring = น่าเบื่อ) และรูป -ed (Past Participle) แปลว่า "รู้สึก..." ใช้บอกความรู้สึกของผู้รับ (เช่น bored = รู้สึกเบื่อ)',
      en: 'Participial adjectives are adjectives derived from verb participles. The -ing form describes the person or thing that causes a feeling (e.g., boring = causing boredom), while the -ed form describes the person who experiences the feeling (e.g., bored = feeling boredom).',
      altNoteTh: 'ข้อควรระวัง: อย่าจำผิดว่า "คนใช้ -ed / สิ่งของใช้ -ing" เพราะ "คน" ก็ใช้ -ing ได้ถ้าคนนั้นเป็นตัวการทำให้คนอื่นรู้สึก (เช่น He is a boring speaker. = เขาเป็นคนพูดที่น่าเบื่อ)',
    },
    concepts: [
      {
        headingTh: '-ing = ตัวต้นเหตุ (น่า...) vs -ed = ผู้รับความรู้สึก (รู้สึก...)',
        explanationTh: 'ลองคิดถึงทิศทางของความรู้สึก: หนังทำให้คนดูเบื่อ -> หนังเป็น "ตัวต้นเหตุ" จึงใช้ boring ("The movie is boring.") ส่วนคนดูเป็น "ผู้รับความรู้สึก" จึงใช้ bored ("I am bored.")',
        whyItMattersTh: 'การจำตามบทบาท "ผู้ก่อความรู้สึก (-ing)" กับ "ผู้รับความรู้สึก (-ed)" ใช้ได้ผลจริง 100% แม้กับประธานที่เป็นคน',
      },
      {
        headingTh: 'วางหน้าคำนาม (Attributive) หรือหลัง Linking Verb (Predicative) ได้เหมือน Adj ทั่วไป',
        explanationTh: 'Participial Adjective ทำหน้าที่เป็น Adj เต็มตัว จึงวางหน้าคำนาม ("an interesting book", "a confused student") หรือวางหลัง is/am/are/feel/look ("She looks excited.") ได้',
        whyItMattersTh: 'ช่วยให้แยกได้ว่า V-ing หน้าคำนามบางคำทำหน้าที่เป็น Adjective ไม่ใช่ Gerund',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้รูป -ing เมื่อต้องการบอกว่าคำนามนั้น "ทำให้เกิดความรู้สึกนั้น / มีลักษณะน่า..."',
        scopeTh: 'ใช้ได้ทั้งกับสิ่งของ เหตุการณ์ และบุคคลที่เป็นต้นเหตุ (เช่น a tiring day, an exciting game, an interesting teacher)',
      },
      {
        ruleTh: 'ใช้รูป -ed เมื่อต้องการบอกว่าบุคคล (หรือสิ่งมีชีวิต) นั้น "รู้สึก..." หรือได้รับผลจากสิ่งอื่น',
        scopeTh: 'ใช้กับผู้ที่รับความรู้สึกเท่านั้น สิ่งของไม่มีความรู้สึกจึงไม่ใช้ -ed แบบนี้ (เช่น I am interested, not The book is interested)',
      },
    ],
    patterns: [
      {
        formula: 'Cause (-ing): [Thing/Person] + be + V-ing  |  Experiencer (-ed): [Person] + be/feel + V-ed',
        symbols: [
          { symbol: 'V-ing', meaningTh: 'boring, interesting, exciting, tiring, confusing, surprising' },
          { symbol: 'V-ed', meaningTh: 'bored, interested, excited, tired, confused, surprised' },
        ],
        usageNoteTh: 'มักใช้คู่กับบุพบทเฉพาะ เช่น interested in, excited about, bored with/of, surprised at/by',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The movie was boring.',
        translationTh: 'หนังเรื่องนั้นน่าเบื่อ',
        analysisTh: 'The movie เป็นตัวทำให้คนดูรู้สึกเบื่อ จึงใช้รูป -ing (boring)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'movie', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'was', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'boring', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Participial Adjective (-ing)' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I felt bored.',
        translationTh: 'ฉันรู้สึกเบื่อ',
        analysisTh: 'I เป็นผู้รับความรู้สึกเบื่อ หลัง linking verb felt จึงใช้รูป -ed (bored)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'felt', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'bored', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Participial Adjective (-ed)' },
        ],
      },
      {
        level: 'medium',
        sentence: 'This is an interesting book.',
        translationTh: 'นี่คือหนังสือที่น่าสนใจเล่มหนึ่ง',
        analysisTh: 'interesting วางหน้าคำนาม book เพื่อขยายว่าหนังสือทำให้คนอ่านรู้สึกสนใจ',
        tokens: [
          { text: 'This', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'interesting', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The students were confused by the hard question.',
        translationTh: 'นักเรียนรู้สึกสับสนกับคำถามที่ยาก',
        analysisTh: 'นักเรียน (The students) เป็นผู้รับความรู้สึกสับสนจึงใช้ confused ส่วนคำถามคือสิ่งที่ทำให้สับสน (confusing question)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'were', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'confused', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
          { text: 'by', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'hard', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'question', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Mr. Smith is an inspiring teacher.',
        translationTh: 'คุณครูสมิธเป็นครูที่สร้างแรงบันดาลใจ',
        analysisTh: 'แม้ Mr. Smith จะเป็นคน แต่เขาเป็นผู้สร้างแรงบันดาลใจให้ผู้อื่น (ตัวต้นเหตุ) จึงใช้ -ing (inspiring)',
        tokens: [
          { text: 'Mr.', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'Smith', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'inspiring', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คนก็ใช้ -ing ได้เมื่อเป็นต้นเหตุ' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Participial Adjective: The movie was boring.',
      sentence: 'The movie was boring.',
      translationTh: 'หนังเรื่องนั้นน่าเบื่อ',
      bracketNotation: '[S [NP [Det The] [N movie]] [VP [V was] [AdjP [Adj boring]]]]',
    },
    comparisons: [
      {
        structureA: 'Adjective ลงท้าย -ing (boring)',
        structureB: 'Adjective ลงท้าย -ed (bored)',
        differenceTh: '-ing แปลว่า "น่า..." (ตัวการทำให้เกิดความรู้สึก) ส่วน -ed แปลว่า "รู้สึก..." (ผู้ที่ได้รับความรู้สึก)',
        exampleA: 'The lecture was boring. (การบรรยายน่าเบื่อ)',
        exampleB: 'The audience was bored. (ผู้ฟังรู้สึกเบื่อ)',
      },
      {
        structureA: 'I am boring. (ฉันเป็นคนน่าเบื่อ)',
        structureB: 'I am bored. (ฉันรู้สึกเบื่อ)',
        differenceTh: 'ประธานเป็นคนเหมือนกัน แต่ความหมายต่างกันคนละขั้ว: boring คือทำให้คนอื่นเบื่อ ส่วน bored คือตัวเราเองรู้สึกเบื่อ',
        exampleA: 'Nobody talks to him because he is boring.',
        exampleB: 'I have nothing to do, so I am bored.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำคุณศัพท์บางคู่ไม่ได้ใช้รูป -ed / -ing แบบตรงไปตรงมา',
        detailTh: 'บางคำมีรูป -ed ที่มีความหมายเฉพาะหรือใช้รูปอื่นแทน เช่น scared / scary (ไม่ใช่ scaring), stressed / stressful (ไม่ใช่ stressing), impressed / impressive',
        registerNoteTh: 'ควรจำคำคู่พิเศษเหล่านี้แยกต่างหาก',
        example: 'The horror movie was scary, so I felt scared.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I am very boring in this class.',
        corrected: 'I am very bored in this class.',
        whyTh: 'ถ้าจะบอกว่า "ฉันรู้สึกเบื่อ" ต้องใช้ bored (-ed) หากใช้ boring จะแปลว่า "ฉันเป็นคนน่าเบื่อ"',
      },
      {
        incorrect: 'This math problem is very confused.',
        corrected: 'This math problem is very confusing.',
        whyTh: 'โจทย์คณิตศาสตร์ไม่มีความรู้สึก แต่เป็นตัวทำให้เราสับสน จึงต้องใช้ confusing (-ing)',
      },
      {
        incorrect: 'She is exciting about the trip.',
        corrected: 'She is excited about the trip.',
        whyTh: 'เธอเป็นผู้รู้สึกตื่นเต้นกับทริป จึงต้องใช้ excited (-ed)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "I am ___ in learning Spanish."',
        options: [
          { id: 'A', text: 'interest' },
          { id: 'B', text: 'interesting' },
          { id: 'C', text: 'interested' },
          { id: 'D', text: 'interests' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'I เป็นผู้รู้สึกสนใจ จึงใช้รูป -ed (interested in)',
        hints: ['"ฉันรู้สึกสนใจ" ใช้รูป -ed หรือ -ing?'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Running a marathon is very ___."',
        options: [
          { id: 'A', text: 'tired' },
          { id: 'B', text: 'tiring' },
          { id: 'C', text: 'tire' },
          { id: 'D', text: 'tires' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'การวิ่งมาราธอนเป็นสิ่งที่ทำให้คนวิ่งเหนื่อย (น่าเหนื่อย) จึงใช้ tiring (-ing)',
        hints: ['การวิ่งมาราธอนเป็น "ต้นเหตุ" ของความเหนื่อย'],
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง (bored / boring): "Let’s turn off the TV. This show is ___."',
        type: 'fill_blank',
        acceptedAnswers: ['boring'],
        explanationTh: 'รายการทีวีทำให้น่าเบื่อ จึงใช้ boring',
        hints: ['รายการทีวีเป็นต้นเหตุของความเบื่อ'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "The children were ___ by the magic trick."',
        options: [
          { id: 'A', text: 'amazing' },
          { id: 'B', text: 'amazed' },
          { id: 'C', text: 'amaze' },
          { id: 'D', text: 'amazes' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เด็กๆ รู้สึกทึ่งกับมายากล จึงใช้รูป -ed (amazed)',
        hints: ['เด็กๆ เป็นผู้รับความรู้สึก'],
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง (confused / confusing): "The map was ___, so we got lost."',
        type: 'fill_blank',
        acceptedAnswers: ['confusing'],
        explanationTh: 'แผนที่เป็นตัวทำให้สับสน จึงใช้ confusing (-ing)',
        hints: ['แผนที่ไม่มีความรู้สึกเอง แต่ทำให้คนดูสับสน'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "We are ___ about our school trip tomorrow."',
        options: [
          { id: 'A', text: 'exciting' },
          { id: 'B', text: 'excited' },
          { id: 'C', text: 'excite' },
          { id: 'D', text: 'excites' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'We เป็นผู้รู้สึกตื่นเต้น จึงใช้ excited',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง (surprised / surprising): "It is ___ that he won first prize."',
        type: 'fill_blank',
        acceptedAnswers: ['surprising'],
        explanationTh: 'เรื่องที่เขาชนะรางวัลเป็นเรื่องที่น่าประหลาดใจ (ต้นเหตุ) จึงใช้ surprising',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง (tired / tiring): "After working for ten hours, she felt ___."',
        type: 'fill_blank',
        acceptedAnswers: ['tired'],
        explanationTh: 'she รู้สึกเหนื่อย จึงใช้ tired (-ed)',
      },
      {
        promptTh: 'ประโยคใดมีความหมายว่า "เขาเป็นคนน่าเบื่อ"?',
        options: [
          { id: 'A', text: 'He is bored.' },
          { id: 'B', text: 'He is boring.' },
          { id: 'C', text: 'He feels bored.' },
          { id: 'D', text: 'He gets bored easily.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'He is boring. หมายถึงตัวเขาทำให้คนอื่นรู้สึกเบื่อ (คนน่าเบื่อ)',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง (disappointed / disappointing): "Our team lost the final match. The result was ___."',
        type: 'fill_blank',
        acceptedAnswers: ['disappointing'],
        explanationTh: 'ผลการแข่งขันเป็นสิ่งที่น่าผิดหวัง จึงใช้ disappointing (-ing)',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์:',
        options: [
          { id: 'A', text: 'The news was shocked.' },
          { id: 'B', text: 'Everyone was shocking by the news.' },
          { id: 'C', text: 'Everyone was shocked by the news.' },
          { id: 'D', text: 'I am interesting in history.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Everyone รู้สึกตกใจ จึงใช้ shocked (-ed)',
      },
    ],
    assessment: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "The instructions were so ___ that nobody understood them."',
        options: [
          { id: 'A', text: 'confuse' },
          { id: 'B', text: 'confused' },
          { id: 'C', text: 'confusing' },
          { id: 'D', text: 'confuses' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'คำสั่ง (instructions) เป็นตัวทำให้สับสน จึงใช้ confusing (-ing)',
        distractorExplanations: {
          A: 'confuse เป็นกริยา ไม่ใช่คำคุณศัพท์',
          B: 'คำสั่งไม่มีความรู้สึกเอง ใช้ confused ไม่ได้',
          D: 'confuses เป็นกริยาผันตามเอกพจน์',
        },
      },
      {
        promptTh: 'เลือกคู่คำที่เติมลงในประโยคได้ถูกต้อง: "The long flight was ___, so all passengers were ___."',
        options: [
          { id: 'A', text: 'tired / tiring' },
          { id: 'B', text: 'tiring / tired' },
          { id: 'C', text: 'tiring / tiring' },
          { id: 'D', text: 'tired / tired' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เที่ยวบินเป็นตัวทำให้เหนื่อย (tiring) ส่วนผู้โดยสารเป็นผู้รู้สึกเหนื่อย (tired)',
        distractorExplanations: {
          A: 'สลับกันทั้งสองช่อง',
          C: 'ผู้โดยสารเป็นผู้รับความรู้สึก ใช้ tired',
          D: 'เที่ยวบินเป็นต้นเหตุ ใช้ tiring',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Participial Adjective ผิดความหมาย/ไวยากรณ์?',
        options: [
          { id: 'A', text: 'She is excited about her birthday.' },
          { id: 'B', text: 'That documentary is very interesting.' },
          { id: 'C', text: 'I am boring because there is nothing to watch.' },
          { id: 'D', text: 'They were surprised to see us.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'เพราะไม่มีอะไรดู ฉันจึง "รู้สึกเบื่อ" (bored) ไม่ใช่ boring',
        distractorExplanations: {
          A: 'ถูกต้อง: excited about',
          B: 'ถูกต้อง: documentary is interesting',
          D: 'ถูกต้อง: surprised to see',
        },
      },
      {
        promptTh: 'ประโยคใดใช้รูป -ing กับ "คน" ได้อย่างถูกต้อง?',
        options: [
          { id: 'A', text: 'She is an amazing singer.' },
          { id: 'B', text: 'He is interesting in science.' },
          { id: 'C', text: 'They are exciting to go to the beach.' },
          { id: 'D', text: 'I am tiring after gym class.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'นักร้องทำให้คนฟังรู้สึกทึ่ง จึงใช้ amazing singer ได้ถูกต้องแม้จะขยายคน',
        distractorExplanations: {
          B: 'ต้องใช้ interested in',
          C: 'ต้องใช้ excited',
          D: 'ต้องใช้ tired',
        },
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Are you ___ with your current job?"',
        options: [
          { id: 'A', text: 'satisfying' },
          { id: 'B', text: 'satisfied' },
          { id: 'C', text: 'satisfy' },
          { id: 'D', text: 'satisfies' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ถามความรู้สึกของ you (รู้สึกพึงพอใจหรือไม่) จึงใช้ satisfied (-ed)',
        distractorExplanations: {
          A: 'satisfying แปลว่า "ที่น่าพึงพอใจ" ใช้กับงาน ไม่ใช่ความรู้สึกของคน',
          C: 'satisfy เป็นกริยา',
          D: 'satisfies เป็นกริยา',
        },
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องที่สุด:',
        options: [
          { id: 'A', text: 'The game was excited, and the fans were exciting.' },
          { id: 'B', text: 'The game was exciting, and the fans were excited.' },
          { id: 'C', text: 'The game was excite, and the fans were excited.' },
          { id: 'D', text: 'The game was exciting, and the fans were excite.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เกมน่าตื่นเต้น (exciting) และแฟนๆ รู้สึกตื่นเต้น (excited)',
        distractorExplanations: {
          A: 'สลับบทบาทต้นเหตุกับผู้รับความรู้สึก',
          C: 'excite เป็นกริยา ไม่ใช่ Adj',
          D: 'excite เป็นกริยา ไม่ใช่ Adj',
        },
      },
    ],
    summary: [
      'Participial Adjective รูป -ing (boring, interesting, exciting) ใช้บอก "ตัวต้นเหตุ" ที่ทำให้เกิดความรู้สึก (แปลว่า น่า...)',
      'Participial Adjective รูป -ed (bored, interested, excited) ใช้บอก "ผู้รับความรู้สึก" (แปลว่า รู้สึก...)',
      'อย่าจำว่าคนใช้ -ed เสมอไป เพราะคนสามารถใช้ -ing ได้หากคนนั้นทำให้ผู้อื่นรู้สึก (เช่น a boring speaker)',
    ],
    summaryEn: 'Participial adjectives ending in -ing describe the cause of a feeling, whereas -ed forms describe the experiencer of that feeling.',
    relatedLessons: ['F-M10-L03', 'F-M01-L04', 'F-M10-L08'],
    nextLessonId: 'F-M10-L08',
  }),

  // =========================================================================
  // F-M10-L08: Infinitive of Purpose
  // =========================================================================
  createFullLesson({
    id: 'F-M10-L08',
    titleEn: 'Infinitive of Purpose (to / in order to + V1)',
    titleTh: 'การใช้ To-infinitive เพื่อบอกจุดประสงค์ (Infinitive of Purpose)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M10-L01', 'F-M02-L07'],
    objectives: [
      {
        th: 'เข้าใจการใช้ to + V1 (และ in order to / so as to) เพื่อบอกเหตุผลหรือจุดประสงค์ของการกระทำ (แปลว่า "เพื่อที่จะ")',
        en: 'Understand how "to + V1" (and "in order to / so as to") expresses purpose ("in order to").',
        bloom: 'recognition',
      },
      {
        th: 'แยกความแตกต่างระหว่างการใช้ "to + V1" (บอกจุดประสงค์หน้ากริยา) กับ "for + Noun/V-ing" (บอกจุดประสงค์/หน้าที่ของสิ่งของ)',
        en: 'Distinguish "to + V1" for action purpose from "for + Noun/V-ing" for object function or noun-based purpose.',
        bloom: 'understanding',
      },
      {
        th: 'สร้างประโยคบอกจุดประสงค์ทั้งรูปบอกเล่าและปฏิเสธ (in order not to / so as not to + V1) ได้ถูกต้อง',
        en: 'Construct purpose clauses in both affirmative and negative forms ("in order not to / so as not to + V1").',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Infinitive of Purpose คือการใช้ To-infinitive (to + V1) ทำหน้าที่เป็นส่วนขยายกริยา/ประโยค (Adverbial) เพื่อตอบคำถามว่า "ทำไปทำไม / เพื่อจุดประสงค์อะไร" (แปลว่า "เพื่อที่จะ...") เช่น "I study to pass the exam." สามารถใช้ "in order to + V1" หรือ "so as to + V1" แทนเพื่อเน้นความเป็นทางการได้',
      en: 'An infinitive of purpose uses "to + base verb" (or the more formal "in order to / so as to + base verb") as an adverbial modifier explaining why an action is performed, as in "I study to pass the exam."',
      altNoteTh: 'ในประโยค "I study to pass the exam." กลุ่ม "to pass the exam" ไม่ใช่กรรมของ study (study ไม่ได้ต้องการกรรมเป็น to V1) แต่เป็น Adverbial Adjunct บอกจุดประสงค์',
    },
    concepts: [
      {
        headingTh: 'ตอบคำถาม "Why?" ด้วย "to + V1" (ห้ามใช้ for + to V1 หรือ for + V1)',
        explanationTh: 'เมื่อต้องการบอกว่าทำกริยาหนึ่งเพื่อจุดประสงค์อะไร ให้ใช้ to + V1 ทันที เช่น "She went to the store to buy milk." ผู้เรียนไทยมักแปลตรงตัวว่า "สำหรับซื้อนม" แล้วเขียนผิดเป็น "for buy milk" หรือ "for buying milk" ซึ่งเป็นข้อผิดพลาดที่ต้องระวัง',
        whyItMattersTh: 'เป็นโครงสร้างบอกจุดประสงค์ที่ใช้บ่อยที่สุดในภาษาอังกฤษทั้งพูดและเขียน',
      },
      {
        headingTh: 'รูปปฏิเสธของจุดประสงค์ต้องใช้ "in order not to" หรือ "so as not to"',
        explanationTh: 'ในรูปบอกเล่าเราใช้ "to + V1" สั้นๆ ได้ แต่ถ้าเป็นจุดประสงค์เชิงปฏิเสธ ("เพื่อที่จะไม่...") ห้ามใช้ "not to + V1" ลอยๆ ท้ายประโยค (เช่น I ran not to be late ❌) ให้ใช้ "in order not to + V1" หรือ "so as not to + V1" แทน (I ran in order not to be late ✅)',
        whyItMattersTh: 'เป็นรายละเอียดสำคัญที่ช่วยให้เขียนประโยคจุดประสงค์เชิงปฏิเสธได้อย่างเป็นธรรมชาติและถูกไวยากรณ์',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ [Main Clause] + to + V1 (หรือ in order to + V1 / so as to + V1) เพื่อบอกจุดประสงค์ของการกระทำ',
        scopeTh: 'สามารถย้าย "To + V1," มาวางต้นประโยคเพื่อเน้นได้ด้วย เช่น "To pass the exam, I study hard."',
      },
      {
        ruleTh: 'ใช้ "for + Noun" สำหรับบอกจุดประสงค์ที่เป็นคำนาม (เช่น for a meeting) แต่ใช้ "to + V1" เมื่อตามด้วยคำกริยาบอกจุดประสงค์ของการกระทำ',
        scopeTh: 'อย่าใช้ "for + V1" หรือ "for + V-ing" เพื่อบอกจุดประสงค์ของการกระทำของบุคคล',
      },
    ],
    patterns: [
      {
        formula: 'S + V (...) + [to / in order to / so as to + V1 (...)]',
        symbols: [
          { symbol: 'S + V (...)', meaningTh: 'การกระทำหลัก เช่น I study, She went out' },
          { symbol: 'to / in order to + V1', meaningTh: 'จุดประสงค์ของการกระทำ (เพื่อที่จะ...)' },
        ],
        usageNoteTh: 'รูปปฏิเสธใช้ "in order not to + V1" หรือ "so as not to + V1"',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I study to pass the exam.',
        translationTh: 'ฉันเรียนเพื่อที่จะสอบผ่าน',
        analysisTh: '"to pass the exam" เป็น Infinitive of Purpose ขยายกริยา study เพื่อบอกจุดประสงค์ (ตอบคำถามว่าเรียนไปทำไม)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Infinitive of purpose' },
          { text: 'pass', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'exam', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She went to the market to buy fruit.',
        translationTh: 'เธอไปตลาดเพื่อซื้อผลไม้',
        analysisTh: 'สังเกต "to the market" (Preposition + Noun บอกสถานที่) ตามด้วย "to buy fruit" (Infinitive of Purpose บอกจุดประสงค์)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'went', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition บอกทิศทาง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'market', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Infinitive of purpose' },
          { text: 'buy', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'fruit', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'To save energy, turn off the lights.',
        translationTh: 'เพื่อประหยัดพลังงาน กรุณาปิดไฟ',
        analysisTh: 'สามารถวาง Infinitive of Purpose ไว้ต้นประโยคแล้วคั่นด้วยเครื่องหมายจุลภาคได้',
        tokens: [
          { text: 'To', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'save', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'energy', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'turn', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'off', wordClass: 'Prt', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'lights', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'He woke up early in order to catch the first train.',
        translationTh: 'เขาตื่นเช้าเพื่อที่จะขึ้นรถไฟขบวนแรกให้ทัน',
        analysisTh: 'ใช้ "in order to + V1" เพื่อเน้นจุดประสงค์ให้ชัดเจนและเป็นทางการมากขึ้น',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'woke', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'up', wordClass: 'Prt', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M' },
          { text: 'order', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'catch', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'first', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'train', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She spoke quietly so as not to wake the baby.',
        translationTh: 'เธอพูดเบาๆ เพื่อที่จะไม่ปลุกทารกให้ตื่น',
        analysisTh: 'จุดประสงค์เชิงปฏิเสธใช้ "so as not to + V1" (หรือ in order not to + V1)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'spoke', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'quietly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
          { text: 'so', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'as', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'wake', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'baby', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Infinitive of Purpose: I study to pass the exam.',
      sentence: 'I study to pass the exam.',
      translationTh: 'ฉันเรียนเพื่อที่จะสอบผ่าน',
      bracketNotation: '[S [NP [Pron I]] [VP [V study] [Clause [Inf to] [VP [V pass] [NP [Det the] [N exam]]]]]]',
    },
    comparisons: [
      {
        structureA: 'to + V1 (จุดประสงค์ของการกระทำ)',
        structureB: 'for + Noun (จุดประสงค์ที่เป็นคำนาม)',
        differenceTh: 'เมื่อตามด้วยคำกริยาเพื่อบอกเหตุผลการกระทำของคน ให้ใช้ to + V1 แต่ถ้าตามด้วยคำนาม ให้ใช้ for + Noun',
        exampleA: 'I came here to learn English. (ไม่ใช้ for learn)',
        exampleB: 'I came here for an English class.',
      },
      {
        structureA: 'to + V1 (ประธานเดียวกัน)',
        structureB: 'so that + S + can/will + V1 (เปลี่ยนประธานได้)',
        differenceTh: 'to + V1 ใช้เมื่อผู้ทำกริยาหลักและผู้ทำจุดประสงค์เป็นคนเดียวกัน ส่วน so that ใช้ได้ทั้งประธานเดียวกันและต่างประธาน',
        exampleA: 'I study hard to get good grades.',
        exampleB: 'I speak slowly so that everyone can understand.',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ "for + V-ing" เพื่อบอกหน้าที่/การใช้งานของ "สิ่งของ" (ไม่ใช่จุดประสงค์การกระทำของคน)',
        detailTh: 'เมื่ออธิบายว่าเครื่องมือหรือสิ่งของชิ้นหนึ่งมีไว้ใช้ทำอะไร สามารถใช้ "be used for + V-ing" หรือ "for + V-ing" ได้ เช่น "A knife is used for cutting." แต่ถ้าพูดถึงคนทำสิ่งใดเพื่อจุดประสงค์ใด ต้องใช้ to + V1',
        registerNoteTh: 'แยกแยะ "หน้าที่ของสิ่งของ" (for + V-ing) กับ "จุดประสงค์ของคน" (to + V1)',
        example: 'This button is for turning on the machine.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I went to the library for study.',
        corrected: 'I went to the library to study.',
        whyTh: 'ห้ามใช้ for + V1 เพื่อบอกจุดประสงค์ ต้องใช้ to + V1 (หรือ in order to study)',
      },
      {
        incorrect: 'She exercises every day for keeping fit.',
        corrected: 'She exercises every day to keep fit.',
        whyTh: 'เมื่อบอกจุดประสงค์ของการกระทำของบุคคล (ทำไปทำไม) ต้องใช้ Infinitive of Purpose (to keep fit) ไม่ใช่ for + V-ing',
      },
      {
        incorrect: 'He left early not to miss the bus.',
        corrected: 'He left early in order not to miss the bus.',
        whyTh: 'จุดประสงค์เชิงปฏิเสธนิยมใช้ "in order not to + V1" หรือ "so as not to + V1" ไม่วาง not to ลอยๆ',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "I called Tom ___ him about the meeting."',
        options: [
          { id: 'A', text: 'for tell' },
          { id: 'B', text: 'to tell' },
          { id: 'C', text: 'telling' },
          { id: 'D', text: 'for telling' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'บอกจุดประสงค์ของการโทรไปหา Tom (เพื่อบอก) จึงใช้ to + V1 -> to tell',
        hints: ['บอกจุดประสงค์ของการกระทำ ใช้ to + V1'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "She went to London ___ a conference."',
        options: [
          { id: 'A', text: 'for' },
          { id: 'B', text: 'to' },
          { id: 'C', text: 'in order to' },
          { id: 'D', text: 'so as to' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'a conference เป็นคำนาม (ไม่ใช่กริยา) จึงใช้ Preposition "for" (for a conference)',
        hints: ['ดูคำที่ตามหลังช่องว่าง: a conference เป็นคำนามหรือคำกริยา?'],
      },
      {
        promptTh: 'เติมรูปที่ถูกต้อง: "We left home early ___ (catch) the morning flight."',
        type: 'fill_blank',
        acceptedAnswers: ['to catch', 'in order to catch', 'so as to catch'],
        explanationTh: 'ใช้ Infinitive of Purpose -> to catch (หรือ in order to catch / so as to catch)',
        hints: ['ใช้ to + กริยารูปฐาน'],
      },
      {
        promptTh: 'เลือกประโยคบอกจุดประสงค์เชิงปฏิเสธที่ถูกต้อง:',
        options: [
          { id: 'A', text: 'He checked the list twice so as not to make a mistake.' },
          { id: 'B', text: 'He checked the list twice for not making a mistake.' },
          { id: 'C', text: 'He checked the list twice in order to not making a mistake.' },
          { id: 'D', text: 'He checked the list twice to not made a mistake.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'so as not to + V1 (make) เป็นรูปปฏิเสธของจุดประสงค์ที่ถูกต้อง',
        hints: ['รูปปฏิเสธคือ in order not to / so as not to + V1'],
      },
      {
        promptTh: 'ในประโยค "I went to the bank to withdraw money." คำว่า "to" ตัวไหนเป็น Infinitive of Purpose?',
        options: [
          { id: 'A', text: 'to ตัวแรก (to the bank)' },
          { id: 'B', text: 'to ตัวที่สอง (to withdraw)' },
          { id: 'C', text: 'ทั้งสองตัว' },
          { id: 'D', text: 'ไม่มีตัวใดเลย' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'to ตัวแรกเป็น Preposition นำหน้าสถานที่ (the bank) ส่วน to ตัวที่สองนำหน้ากริยา withdraw เพื่อบอกจุดประสงค์',
        hints: ['Infinitive of Purpose ต้องตามด้วยกริยา'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมคำเชื่อมจุดประสงค์: "She bought a new notebook ___ (write) down new vocabulary."',
        type: 'fill_blank',
        acceptedAnswers: ['to write', 'in order to write', 'so as to write'],
        explanationTh: 'ใช้ to write (หรือ in order to write / so as to write) เพื่อบอกจุดประสงค์',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง:',
        options: [
          { id: 'A', text: 'He works hard for buy a house.' },
          { id: 'B', text: 'He works hard for buying a house.' },
          { id: 'C', text: 'He works hard to buy a house.' },
          { id: 'D', text: 'He works hard to buying a house.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'บอกจุดประสงค์ของการทำงานหนัก -> to buy a house',
      },
      {
        promptTh: 'เติมรูปปฏิเสธ: "I set an alarm ___ (in order / not / oversleep)."',
        type: 'fill_blank',
        acceptedAnswers: ['in order not to oversleep'],
        explanationTh: 'โครงสร้างปฏิเสธคือ in order not to + V1 -> in order not to oversleep',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "___ healthy, you should eat balanced meals."',
        options: [
          { id: 'A', text: 'For stay' },
          { id: 'B', text: 'To stay' },
          { id: 'C', text: 'Staying' },
          { id: 'D', text: 'For staying' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'วาง "To stay healthy," ไว้ต้นประโยคเพื่อบอกจุดประสงค์ ("เพื่อที่จะมีสุขภาพดี")',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "This app is used ___ translating texts quickly."',
        options: [
          { id: 'A', text: 'for' },
          { id: 'B', text: 'to' },
          { id: 'C', text: 'in order to' },
          { id: 'D', text: 'so as to' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ข้างหลังมี Gerund "translating" และเป็นการบอกหน้าที่ของสิ่งของ (app) จึงใช้ "is used for + V-ing"',
      },
      {
        promptTh: 'แก้ไขส่วนที่ผิด: "We stopped at a cafe for drink some coffee." (พิมพ์เฉพาะคำที่แก้แทน "for drink")',
        type: 'fill_blank',
        acceptedAnswers: ['to drink'],
        explanationTh: 'เปลี่ยน for drink เป็น to drink (Infinitive of Purpose)',
      },
    ],
    assessment: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "He turned on the radio ___ the weather forecast."',
        options: [
          { id: 'A', text: 'for listen to' },
          { id: 'B', text: 'to listen to' },
          { id: 'C', text: 'for listening to' },
          { id: 'D', text: 'listen to' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'บอกจุดประสงค์ของการเปิดวิทยุ (เพื่อฟัง) ใช้ Infinitive of Purpose -> to listen to',
        distractorExplanations: {
          A: 'ห้ามใช้ for + V1 บอกจุดประสงค์',
          C: 'ไม่ใช้ for + V-ing บอกจุดประสงค์การกระทำของบุคคล',
          D: 'ขาดตัวเชื่อม to',
        },
      },
      {
        promptTh: 'ข้อใดใช้ "for" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I went to the gym for exercise.' },
          { id: 'B', text: 'She stayed up late for finish her project.' },
          { id: 'C', text: 'They came to Bangkok for a holiday.' },
          { id: 'D', text: 'He ran fast for catch the bus.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'a holiday เป็นคำนาม จึงใช้ for a holiday ได้ถูกต้อง (ข้ออื่นตามด้วยคำกริยา ต้องใช้ to + V1)',
        distractorExplanations: {
          A: 'exercise ในที่นี้เป็นกริยา ควรใช้ to exercise',
          B: 'finish เป็นกริยา ควรใช้ to finish',
          D: 'catch เป็นกริยา ควรใช้ to catch',
        },
      },
      {
        promptTh: 'เลือกประโยคปฏิเสธบอกจุดประสงค์ที่ถูกต้องตามหลักไวยากรณ์:',
        options: [
          { id: 'A', text: 'Walk softly in order not to disturb the class.' },
          { id: 'B', text: 'Walk softly in order to not disturbing the class.' },
          { id: 'C', text: 'Walk softly for not disturb the class.' },
          { id: 'D', text: 'Walk softly so as to not disturbed the class.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'in order not to + V1 (disturb) ถูกต้องตามโครงสร้าง',
        distractorExplanations: {
          B: 'ห้ามใช้ to + V-ing',
          C: 'ห้ามใช้ for + V1',
          D: 'ห้ามใช้ V2/V3 (disturbed) หลัง to',
        },
      },
      {
        promptTh: 'ประโยคใดมี Infinitive of Purpose?',
        options: [
          { id: 'A', text: 'I want to buy a new phone.' },
          { id: 'B', text: 'She saved money to buy a new phone.' },
          { id: 'C', text: 'He promised to call me.' },
          { id: 'D', text: 'They decided to leave.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"to buy a new phone" ในข้อ B บอกจุดประสงค์ว่าเก็บเงินไปทำไม (เพื่อซื้อโทรศัพท์ใหม่) ส่วนข้ออื่นเป็นกรรมของ want/promise/decide',
        distractorExplanations: {
          A: 'to buy เป็นกรรมของ want',
          C: 'to call เป็นกรรมของ promised',
          D: 'to leave เป็นกรรมของ decided',
        },
      },
      {
        promptTh: 'เติมช่องว่างให้ถูกต้อง: "I use this dictionary ___ new words, and I keep a notebook ___."',
        options: [
          { id: 'A', text: 'to look up / for notes' },
          { id: 'B', text: 'for look up / to notes' },
          { id: 'C', text: 'to looking up / for notes' },
          { id: 'D', text: 'for look up / for notes' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ช่องแรกตามด้วยกริยา look up จึงใช้ to look up; ช่องหลังตามด้วยคำนาม notes จึงใช้ for notes',
        distractorExplanations: {
          B: 'สลับกฎ to + V1 กับ for + Noun',
          C: 'ห้ามใช้ to + V-ing ในโครงสร้างนี้',
          D: 'ห้ามใช้ for + V1',
        },
      },
      {
        promptTh: 'ข้อใดเขียนประโยคได้ความหมายเดียวกับ "I study hard because I want to get a scholarship."?',
        options: [
          { id: 'A', text: 'I study hard for get a scholarship.' },
          { id: 'B', text: 'I study hard in order to get a scholarship.' },
          { id: 'C', text: 'I study hard getting a scholarship.' },
          { id: 'D', text: 'I study hard to getting a scholarship.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"in order to get a scholarship" แสดงจุดประสงค์ได้ตรงความหมายและถูกไวยากรณ์',
        distractorExplanations: {
          A: 'ห้ามใช้ for + V1',
          C: 'getting ลอยๆ ไม่ได้บอกจุดประสงค์',
          D: 'ห้ามใช้ to + V-ing',
        },
      },
    ],
    summary: [
      'ใช้ to + V1 (หรือ in order to / so as to + V1) เพื่อบอกจุดประสงค์ของการกระทำ (แปลว่า เพื่อที่จะ)',
      'ห้ามใช้ for + V1 เพื่อบอกจุดประสงค์ (ใช้ for + Noun ได้ เช่น for a meeting)',
      'จุดประสงค์เชิงปฏิเสธให้ใช้ in order not to + V1 หรือ so as not to + V1',
    ],
    summaryEn: 'Use "to + V1" (or "in order to / so as to + V1") to express action purpose, "for + Noun" for noun purpose, and "in order not to / so as not to + V1" for negative purpose.',
    relatedLessons: ['F-M10-L01', 'F-M10-L06', 'F-M10-L09'],
    nextLessonId: 'F-M10-L09',
  }),

  // =========================================================================
  // F-M10-L09: Gerund vs Infinitive (stop smoking vs stop to smoke)
  // =========================================================================
  createFullLesson({
    id: 'F-M10-L09',
    titleEn: 'Gerund vs Infinitive: Meaning Changes',
    titleTh: 'Gerund ปะทะ To-infinitive: กริยาที่ความหมายเปลี่ยนเมื่อเปลี่ยนรูปตามหลัง',
    difficulty: 'intermediate',
    gradeLevels: [8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M10-L05', 'F-M10-L06', 'F-M10-L08'],
    objectives: [
      {
        th: 'เข้าใจความแตกต่างของความหมายเมื่อกริยา stop, remember, forget, try ตามด้วย Gerund (V-ing) เทียบกับ To-infinitive (to + V1)',
        en: 'Understand how meaning changes when stop, remember, forget, and try are followed by a gerund vs a to-infinitive.',
        bloom: 'recognition',
      },
      {
        th: 'วิเคราะห์ลำดับเวลาและเจตนา (อดีต/เลิกทำ vs อนาคต/หยุดเพื่อไปทำ) เพื่อเลือก V-ing หรือ to + V1 ได้แม่นยำ',
        en: 'Analyze time reference and intention (past/ceasing vs future/purpose) to choose between V-ing and to-infinitive.',
        bloom: 'understanding',
      },
      {
        th: 'ประยุกต์ใช้คู่โครงสร้าง stop smoking/to smoke, remember locking/to lock, try restarting/to restart ในบริบทจริงได้ถูกต้อง',
        en: 'Apply these contrasting patterns accurately in context.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาบางตัวในภาษาอังกฤษสามารถตามด้วยทั้ง Gerund (V-ing) และ To-infinitive (to + V1) ได้ แต่ "ความหมายจะเปลี่ยนไปอย่างสิ้นเชิง" ตัวอย่างสำคัญคือ stop, remember, forget และ try เช่น "stop smoking" หมายถึง เลิกสูบบุหรี่ ส่วน "stop to smoke" หมายถึง หยุด (สิ่งที่ทำอยู่) เพื่อที่จะสูบบุหรี่',
      en: 'Certain verbs can be followed by either a gerund (V-ing) or a to-infinitive (to + V1) with a major shift in meaning. Key verbs include stop, remember, forget, and try (e.g., "stop smoking" = quit smoking vs. "stop to smoke" = pause another activity in order to smoke).',
      altNoteTh: 'หลักจำเชิงเวลา: รูป V-ing มักหมายถึงกิจกรรมที่ "กำลังทำอยู่แล้วหรือทำไปแล้วในอดีต" ส่วนรูป to + V1 มักหมายถึง "สิ่งที่ต้องทำต่อไป หรือจุดประสงค์ที่มุ่งไปข้างหน้า"',
    },
    concepts: [
      {
        headingTh: 'stop + V-ing (เลิกทำ) vs stop + to V1 (หยุดเพื่อจะทำ)',
        explanationTh: 'เมื่อใช้ stop + V-ing (เช่น He stopped smoking.) สิ่งที่ตามหลังคือ "กิจกรรมที่เลิกทำ" แต่เมื่อใช้ stop + to V1 (เช่น He stopped to smoke.) คำว่า to smoke เป็น Infinitive of Purpose หมายถึงหยุดเดิน/หยุดทำงาน "เพื่อที่จะ" สูบบุหรี่',
        whyItMattersTh: 'ความหมายตรงข้ามกันโดยสิ้นเชิง หากเลือกผิดจะสื่อความหมายผิดทันที',
      },
      {
        headingTh: 'remember / forget + V-ing (จำ/ลืมเรื่องที่ทำไปแล้ว) vs + to V1 (จำ/ลืมหน้าที่ที่ต้องทำ)',
        explanationTh: 'remember/forget + V-ing พูดถึงความทรงจำเกี่ยวกับเหตุการณ์ในอดีต ("I remember locking the door." = จำได้ว่าล็อกแล้ว) ส่วน remember/forget + to V1 พูดถึงการจำหรือลืม "สิ่งที่ต้องทำ" ("Remember to lock the door." = อย่าลืมล็อกประตูนะ)',
        whyItMattersTh: 'เป็นหนึ่งในเรื่องที่ออกสอบบ่อยที่สุดในระดับมัธยมและข้อสอบวัดระดับภาษา',
      },
    ],
    rules: [
      {
        ruleTh: 'stop + V-ing = เลิกทำกิจกรรมนั้น / stop + to V1 = หยุดกิจกรรมอื่นเพื่อไปทำสิ่งนี้',
        scopeTh: 'ใช้กับคำกริยา stop ในทุก Tense',
      },
      {
        ruleTh: 'remember / forget + V-ing = จำได้/ลืมเหตุการณ์ที่เกิดขึ้นแล้วในอดีต | remember / forget + to V1 = จำได้/ลืมที่จะทำหน้าที่นั้น',
        scopeTh: 'ใช้เปรียบเทียบลำดับเวลา: เกิดก่อน remember/forget (V-ing) vs เกิดหลัง remember/forget (to V1)',
      },
      {
        ruleTh: 'try + V-ing = ลองทำดูเพื่อแก้ปัญหาหรือทดสอบผล | try + to V1 = พยายามอย่างเต็มที่ (มักใช้เมื่อทำได้ยาก)',
        scopeTh: 'ใช้แยกแยะเจตนาว่าเป็นการ "ลองวิธีใหม่" หรือ "พยายามออกแรง/ฝ่าฟัน"',
      },
    ],
    patterns: [
      {
        formula: 'V + V-ing (quit / past memory / experiment)  vs  V + to V1 (purpose / duty / effort)',
        symbols: [
          { symbol: 'V-ing', meaningTh: 'เลิกทำ / เหตุการณ์ในอดีต / ลองวิธีดู' },
          { symbol: 'to + V1', meaningTh: 'หยุดเพื่อทำ / หน้าที่ที่ต้องทำ / พยายามทำให้สำเร็จ' },
        ],
        usageNoteTh: 'ถามตัวเองเสมอว่าเหตุการณ์นั้น "เกิดขึ้นแล้ว/เลิกทำ" (V-ing) หรือ "กำลังจะทำ/เป็นเป้าหมาย" (to + V1)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'He stopped smoking last year.',
        translationTh: 'เขาเลิกสูบบุหรี่เมื่อปีที่แล้ว',
        analysisTh: 'stopped + V-ing (smoking) หมายถึงเลิกพฤติกรรมการสูบบุหรี่ (หยุดทำสิ่งนั้น)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'stopped', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'smoking', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'O', noteTh: 'Gerund: กิจกรรมที่เลิกทำ' },
          { text: 'last', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'year', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'easy',
        sentence: 'He stopped to smoke.',
        translationTh: 'เขาหยุด (เดิน/ทำงาน) เพื่อสูบบุหรี่',
        analysisTh: 'stopped + to V1 (to smoke) หมายถึงหยุดสิ่งที่ทำอยู่เพื่อที่จะสูบบุหรี่ (Infinitive of Purpose)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'stopped', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'smoke', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'To-infinitive บอกจุดประสงค์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'I remember locking the front door.',
        translationTh: 'ฉันจำได้ว่าฉันล็อกประตูหน้าแล้ว',
        analysisTh: 'remember + V-ing (locking) หมายถึงการล็อกเกิดขึ้นแล้ว และตอนนี้จำภาพเหตุการณ์นั้นได้',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'remember', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'locking', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'V', noteTh: 'เหตุการณ์ในอดีตที่จำได้' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'front', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'door', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Please remember to lock the door before leaving.',
        translationTh: 'กรุณาอย่าลืมล็อกประตูก่อนออกไปนะ',
        analysisTh: 'remember + to V1 (to lock) หมายถึงจำหน้าที่ที่ต้องทำในอนาคต (ยังไม่ได้ล็อก)',
        tokens: [
          { text: 'Please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'remember', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'lock', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'สิ่งที่ต้องทำต่อไป' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'door', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'before', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'leaving', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Try restarting your computer if it freezes.',
        translationTh: 'ลองรีสตาร์ทคอมพิวเตอร์ดูสิถ้ามันค้าง',
        analysisTh: 'try + V-ing (restarting) หมายถึง "ลองใช้วิธีนี้ดู" เพื่อแก้ปัญหา (ต่างจาก try to lift a heavy box = พยายามยก)',
        tokens: [
          { text: 'Try', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'restarting', wordClass: 'V', phraseCategory: 'Clause', grammaticalFunction: 'V', noteTh: 'ลองทำดูเพื่อทดสอบผล' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'computer', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'if', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M' },
          { text: 'it', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'freezes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง stop + To-infinitive: He stopped to smoke.',
      sentence: 'He stopped to smoke.',
      translationTh: 'เขาหยุดเพื่อสูบบุหรี่',
      bracketNotation: '[S [NP [Pron He]] [VP [V stopped] [Clause [Inf to] [VP [V smoke]]]]]',
    },
    comparisons: [
      {
        structureA: 'stop + V-ing',
        structureB: 'stop + to V1',
        differenceTh: 'stop + V-ing คือเลิกทำกิจกรรมนั้นไปเลย ส่วน stop + to V1 คือหยุดสิ่งที่ทำอยู่ชั่วคราวเพื่อไปทำอีกสิ่ง',
        exampleA: 'She stopped talking when the teacher entered. (หยุดพูด)',
        exampleB: 'She stopped to talk to her friend. (หยุดเดินเพื่อคุยกับเพื่อน)',
      },
      {
        structureA: 'remember / forget + V-ing',
        structureB: 'remember / forget + to V1',
        differenceTh: '+ V-ing หมายถึงความทรงจำในอดีต (ทำไปแล้ว) ส่วน + to V1 หมายถึงหน้าที่หรือสิ่งที่ต้องทำ (ยังไม่ได้ทำ ณ เวลานั้น)',
        exampleA: 'I will never forget visiting Japan. (ไม่มีวันลืมตอนที่ไปญี่ปุ่น)',
        exampleB: 'Don’t forget to buy milk! (อย่าลืมซื้อนมนะ)',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา "regret" กับความหมายที่เปลี่ยนตาม V-ing และ to + V1',
        detailTh: 'regret + V-ing แปลว่าเสียใจ/เสียดายกับสิ่งที่ทำไปแล้วในอดีต (เช่น I regret saying that.) ส่วน regret + to V1 มักใช้ในภาษาทางการเวลาแจ้งข่าวร้าย (เช่น We regret to inform you that...)',
        registerNoteTh: 'regret + to tell/inform/say เป็นสำนวนทางการที่ใช้บ่อย',
        example: 'I regret not studying harder for the exam.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'My doctor told me to stop to smoke.',
        corrected: 'My doctor told me to stop smoking.',
        whyTh: 'หมอสั่งให้ "เลิก" สูบบุหรี่ จึงต้องใช้ stop smoking ไม่ใช่ stop to smoke (ซึ่งจะแปลว่าหยุดเพื่อสูบ)',
      },
      {
        incorrect: 'Remember turning off the lights before you leave!',
        corrected: 'Remember to turn off the lights before you leave!',
        whyTh: 'เตือนให้ทำหน้าที่ก่อนออกไป (ยังไม่เกิดขึ้น) ต้องใช้ remember + to V1 (to turn off)',
      },
      {
        incorrect: 'I will never forget to meet my idol last year.',
        corrected: 'I will never forget meeting my idol last year.',
        whyTh: 'เป็นเหตุการณ์ที่เกิดขึ้นแล้วในปีที่แล้ว จึงต้องใช้ forget + V-ing (meeting)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "On the way home, we stopped ___ some gas."',
        options: [
          { id: 'A', text: 'buying' },
          { id: 'B', text: 'to buy' },
          { id: 'C', text: 'buy' },
          { id: 'D', text: 'bought' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'แวะหยุดรถ "เพื่อที่จะ" เติมน้ำมัน จึงใช้ stopped to buy',
        hints: ['หยุดเพื่อไปทำสิ่งนี้ ใช้ stop + to + V1'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Please stop ___ noise! I am trying to study."',
        options: [
          { id: 'A', text: 'to make' },
          { id: 'B', text: 'make' },
          { id: 'C', text: 'making' },
          { id: 'D', text: 'made' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ขอให้ "เลิก" ส่งเสียงดัง จึงใช้ stop + V-ing (making)',
        hints: ['ต้องการให้หยุด/เลิกทำสิ่งนั้น'],
      },
      {
        promptTh: 'เติมรูปที่ถูกต้อง (to bring / bringing): "Did you remember ___ your passport? We need it at the airport."',
        type: 'fill_blank',
        acceptedAnswers: ['to bring'],
        explanationTh: 'ถามว่าไม่ลืมหน้าที่ที่ต้องนำพาสปอร์ตมาใช่ไหม จึงใช้ remember to bring',
        hints: ['เป็นสิ่งที่ต้องทำ (duty/task)'],
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "I clearly remember ___ you at the party two years ago."',
        options: [
          { id: 'A', text: 'to meet' },
          { id: 'B', text: 'meeting' },
          { id: 'C', text: 'meet' },
          { id: 'D', text: 'met' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'two years ago เป็นอดีตที่เกิดขึ้นแล้ว จำเหตุการณ์นั้นได้ -> remember meeting',
        hints: ['เหตุการณ์เกิดขึ้นแล้วในอดีต'],
      },
      {
        promptTh: 'เติมรูปที่ถูกต้อง (adding / to add): "This soup tastes bland. Try ___ a little salt."',
        type: 'fill_blank',
        acceptedAnswers: ['adding'],
        explanationTh: 'แนะนำให้ "ลอง" เติมเกลือดูเพื่อแก้รสชาติ จึงใช้ try + V-ing (adding)',
        hints: ['ลองวิธีใหม่เพื่อทดสอบผล ใช้ try + V-ing'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "He forgot ___ his umbrella, so he got wet."',
        options: [
          { id: 'A', text: 'taking' },
          { id: 'B', text: 'to take' },
          { id: 'C', text: 'take' },
          { id: 'D', text: 'took' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ลืมที่จะหยิบร่มติดตัวมา (ไม่ได้ทำหน้าที่นั้น) -> forgot to take',
      },
      {
        promptTh: 'เติมรูปที่ถูกต้อง (talking / to talk): "When the movie started, everyone stopped ___."',
        type: 'fill_blank',
        acceptedAnswers: ['talking'],
        explanationTh: 'ทุกคนเลิกคุยเมื่อหนังเริ่ม -> stopped talking',
      },
      {
        promptTh: 'เติมรูปที่ถูกต้อง (to open / opening): "The jar is stuck. I am trying ___ it, but it won’t move."',
        type: 'fill_blank',
        acceptedAnswers: ['to open'],
        explanationTh: 'พยายามออกแรงเปิดขวดโหลที่เปิดยาก -> trying to open',
      },
      {
        promptTh: 'ประโยคใดหมายความว่า "เธอจำได้ว่าเคยส่งอีเมลไปแล้ว"?',
        options: [
          { id: 'A', text: 'She remembered to send the email.' },
          { id: 'B', text: 'She remembered sending the email.' },
          { id: 'C', text: 'She forgot sending the email.' },
          { id: 'D', text: 'She forgot to send the email.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'remembered + V-ing (sending) หมายถึงจำเหตุการณ์ในอดีตที่ทำไปแล้วได้',
      },
      {
        promptTh: 'เติมรูปที่ถูกต้อง (eating / to eat): "To lose weight, he stopped ___ late at night."',
        type: 'fill_blank',
        acceptedAnswers: ['eating'],
        explanationTh: 'เลิกกินอาหารดึก -> stopped eating',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "I will never forget ___ the Eiffel Tower for the first time."',
        options: [
          { id: 'A', text: 'to see' },
          { id: 'B', text: 'see' },
          { id: 'C', text: 'seeing' },
          { id: 'D', text: 'saw' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ความทรงจำในอดีตที่ได้เห็นหอไอเฟลครั้งแรก -> forget seeing',
      },
    ],
    assessment: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "We were tired from walking, so we stopped ___ a rest."',
        options: [
          { id: 'A', text: 'taking' },
          { id: 'B', text: 'to take' },
          { id: 'C', text: 'take' },
          { id: 'D', text: 'took' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เหนื่อยจากการเดิน จึงหยุดเดิน "เพื่อที่จะ" พักผ่อน -> stopped to take',
        distractorExplanations: {
          A: 'stopped taking จะแปลว่า "เลิกพักผ่อน" ซึ่งขัดกับบริบท',
          C: 'stop ไม่ตามด้วย Bare Infinitive',
          D: 'ใช้ V2 หลัง stopped ไม่ได้',
        },
      },
      {
        promptTh: 'เลือกคู่คำที่เติมลงในบทสนทนาได้ถูกต้อง: "A: Did you ___ the lights? B: Yes, I remember ___ them off before we left."',
        options: [
          { id: 'A', text: 'turn off / turning' },
          { id: 'B', text: 'turn off / to turn' },
          { id: 'C', text: 'turning off / turning' },
          { id: 'D', text: 'to turn off / to turn' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง Did you ใช้ V1 (turn off); ช่องหลังพูดถึงความทรงจำที่ทำไปแล้วในอดีต จึงใช้ remember turning',
        distractorExplanations: {
          B: 'remember to turn ใช้กับสิ่งที่ต้องทำในอนาคต ไม่ใช่สิ่งที่ทำไปแล้ว',
          C: 'หลัง Did you ต้องใช้ V1 (turn off)',
          D: 'ผิดทั้งสองช่อง',
        },
      },
      {
        promptTh: 'ประโยคใดมีความหมายเหมาะสมที่สุด?',
        options: [
          { id: 'A', text: 'Don’t forget paying the electricity bill tomorrow.' },
          { id: 'B', text: 'He stopped to drink coffee because it gave him a headache.' },
          { id: 'C', text: 'If the room is too warm, try opening the window.' },
          { id: 'D', text: 'I remember to visit Chiang Mai when I was five.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'try opening the window (ลองเปิดหน้าต่างดูเพื่อแก้ปัญหาห้องร้อน) ถูกต้องตามความหมายและไวยากรณ์',
        distractorExplanations: {
          A: 'เตือนสิ่งที่จะทำพรุ่งนี้ ต้องใช้ forget to pay',
          B: 'เลิกดื่มกาแฟเพราะปวดหัว ต้องใช้ stopped drinking',
          D: 'ความทรงจำตอนอายุ 5 ขวบ ต้องใช้ remember visiting',
        },
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "She tried ___ the heavy suitcase, but it was too heavy."',
        options: [
          { id: 'A', text: 'lifting' },
          { id: 'B', text: 'to lift' },
          { id: 'C', text: 'lift' },
          { id: 'D', text: 'lifted' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'พยายามออกแรงยกกระเป๋าที่หนักมาก (เน้นความพยายามที่ทำได้ยาก) -> tried to lift',
        distractorExplanations: {
          A: 'try + V-ing ใช้เมื่อลองทำเป็นทางเลือกแก้ปัญหา',
          C: 'try ไม่ตามด้วย Bare Infinitive',
          D: 'ใช้ V2/V3 ไม่ได้',
        },
      },
      {
        promptTh: 'ความแตกต่างระหว่าง "stop smoking" และ "stop to smoke" คือข้อใด?',
        options: [
          { id: 'A', text: 'ความหมายเหมือนกัน ใช้แทนกันได้' },
          { id: 'B', text: 'stop smoking = เลิกสูบบุหรี่ / stop to smoke = หยุดทำอย่างอื่นเพื่อสูบบุหรี่' },
          { id: 'C', text: 'stop smoking = หยุดเพื่อสูบบุหรี่ / stop to smoke = เลิกสูบบุหรี่' },
          { id: 'D', text: 'stop smoking ใช้กับอดีตเท่านั้น / stop to smoke ใช้กับอนาคตเท่านั้น' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'stop + V-ing คือเลิกทำกิจกรรมนั้น ส่วน stop + to V1 คือหยุดอีกกิจกรรมเพื่อมาทำสิ่งนี้',
        distractorExplanations: {
          A: 'ความหมายต่างกันโดยสิ้นเชิง',
          C: 'ความหมายสลับกัน',
          D: 'ไม่ใช่เรื่อง Tense แต่เป็นเรื่องความหมายของกรรม/จุดประสงค์',
        },
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "I regret ___ you that your application was not successful."',
        options: [
          { id: 'A', text: 'informing' },
          { id: 'B', text: 'to inform' },
          { id: 'C', text: 'inform' },
          { id: 'D', text: 'informed' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'การแจ้งข่าวร้ายอย่างเป็นทางการใช้โครงสร้าง regret + to inform / to tell / to say',
        distractorExplanations: {
          A: 'regret + V-ing ใช้เสียใจกับสิ่งที่ทำไปแล้วในอดีต',
          C: 'regret ไม่ตามด้วย Bare Infinitive',
          D: 'ใช้ V2/V3 ไม่ได้',
        },
      },
    ],
    summary: [
      'stop + V-ing (เลิกทำ) ต่างจาก stop + to V1 (หยุดสิ่งอื่นเพื่อมาทำสิ่งนี้)',
      'remember / forget + V-ing (จำ/ลืมเหตุการณ์ในอดีตที่ทำแล้ว) ต่างจาก + to V1 (จำ/ลืมหน้าที่ที่ต้องทำ)',
      'try + V-ing (ลองวิธีใหม่ดู) ต่างจาก try + to V1 (พยายามอย่างเต็มที่)',
    ],
    summaryEn: 'Verbs like stop, remember, forget, and try change meaning sharply between V-ing (ceasing / past memory / experiment) and to-infinitive (purpose / duty / effort).',
    relatedLessons: ['F-M10-L05', 'F-M10-L06', 'F-M10-L08'],
    nextLessonId: 'F-M11-L01',
  }),
];
