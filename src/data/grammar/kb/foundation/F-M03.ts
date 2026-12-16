import type { GrammarLesson } from '../../../../lib/grammar/types.ts';
import { createFullLesson } from '../lessonFactory.ts';

export const F_M03_LESSONS: GrammarLesson[] = [
  // ============================================================================
  // F-M03-L01: SV Pattern (Subject + Intransitive Verb)
  // ============================================================================
  createFullLesson({
    id: 'F-M03-L01',
    titleEn: 'SV Pattern: Subject + Intransitive Verb',
    titleTh: 'โครงสร้าง SV: ประธาน + กริยาอกรรม',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M02-L01'],
    objectives: [
      {
        th: 'ระบุโครงสร้างหลัก Subject + Intransitive Verb (SV) ในประโยคพื้นฐานได้',
        en: 'Identify the core Subject + Intransitive Verb (SV) pattern in basic clauses.',
        bloom: 'recognition',
      },
      {
        th: 'แยกกริยาอกรรม (intransitive verb) ที่สมบูรณ์ในตัวเองออกจากกริยาที่ต้องมีกรรมหรือส่วนเติมเต็มได้',
        en: 'Distinguish complete intransitive verbs from verbs requiring objects or complements.',
        bloom: 'understanding',
      },
      {
        th: 'วิเคราะห์ประโยคที่มีส่วนขยายเสริม (optional adverbial) เช่น Birds fly every day ว่าเป็น SV + (A) ได้อย่างถูกต้อง',
        en: 'Analyze clauses with optional adverbials such as "Birds fly every day" as SV + optional (A).',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'โครงสร้าง SV คือรูปแบบประโยคพื้นฐานที่ประกอบด้วยประธาน (Subject: S) และกริยาอกรรม (Intransitive Verb: V) ซึ่งสื่อความหมายได้สมบูรณ์โดยไม่ต้องมีกรรม (Object) หรือส่วนเติมเต็ม (Complement) ต่อท้าย',
      en: 'The SV pattern is a basic clause structure consisting of a Subject (S) and an Intransitive Verb (V) that expresses a complete core proposition without requiring an object or complement.',
      altNoteTh: 'หากมีส่วนขยายบอกเวลา สถานที่ หรือความถี่ที่ตัดออกได้โดยประโยคยังสมบูรณ์ (เช่น every day, loudly) เราถือว่าแกนหลักยังคงเป็น SV โดยมี optional adverbial (A) เสริมเข้ามา',
    },
    concepts: [
      {
        headingTh: 'กริยาอกรรม (Intransitive Verb) ไม่ต้องการกรรม',
        explanationTh: 'กริยาอย่าง fly, sleep, arrive, laugh, happen สามารถจบความหมายในตัวเองได้ทันทีหลังมีประธาน เช่น "Birds fly." ไม่ต้องถามต่อว่า "บินอะไร" เพราะกริยาไม่ได้ส่งผ่านการกระทำไปยังผู้รับกรรม',
        whyItMattersTh: 'ช่วยให้ผู้เรียนไม่เผลอเติมกรรมหลังกริยาอกรรมตรงๆ (เช่น *arrive Bangkok) และเลือกใช้บุพบทเชื่อมเมื่ออยากบอกรายละเอียดเพิ่มเติม',
      },
      {
        headingTh: 'SV กับ Optional Adverbial (ส่วนขยายเสริมที่ละได้)',
        explanationTh: 'ในประโยค "Birds fly every day." คำว่า every day ทำหน้าที่เป็น Adverbial บอกความถี่ แต่ถ้าตัดคำว่า every day ออก ประโยค "Birds fly." ก็ยังสมบูรณ์ทั้งไวยากรณ์และความหมาย ดังนั้นแกนหลักของประโยคยังเป็น SV ไม่ใช่ SVA',
        whyItMattersTh: 'การแยกแกนหลัก (core pattern) ออกจากส่วนขยายเสริม (optional A) ทำให้วิเคราะห์โครงสร้างประโยคยาวๆ ได้แม่นยำและไม่สับสนกับโครงสร้าง SVA ที่กริยาบังคับต้องมี A',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้าง SV ต้องมีอย่างน้อย 1 Subject (NP/Pron) และ 1 Finite Verb ที่เป็น intransitive verb โดยสอดคล้องกันด้านพจน์ (Subject-Verb Agreement)',
        scopeTh: 'ใช้กับประโยคบอกเล่าพื้นฐานในทุก Tense เช่น The baby slept., My friends have arrived.',
      },
      {
        ruleTh: 'ส่วนขยายที่เพิ่มหลังกริยาในโครงสร้าง SV (เช่น yesterday, in the park, quickly) เป็น Optional Adverbial (A) ซึ่งตัดออกได้โดยไม่ทำให้กริยาเสียความหมายหลัก',
        scopeTh: 'ใช้แยก SV + (A) ออกจาก SVA (เช่น live, stay, put ที่ละส่วนบอกสถานที่ไม่ได้)',
      },
    ],
    patterns: [
      {
        formula: 'S + V(intransitive) + (A_optional)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน (Subject: NP หรือ Pronoun)' },
          { symbol: 'V', meaningTh: 'กริยาอกรรม (Intransitive Verb)' },
          { symbol: '(A_optional)', meaningTh: 'ส่วนขยายเสริม (Optional Adverbial) เช่น เวลา วิธี สถานที่' },
        ],
        usageNoteTh: 'วงเล็บรอบ (A_optional) แสดงว่ามีหรือไม่มีก็ได้ แกนหลักยังคงเป็น SV',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Birds fly.',
        translationTh: 'นกบิน',
        analysisTh: 'แกนหลัก SV แท้: Birds (S) + fly (V อกรรม) สมบูรณ์ใน 2 คำ',
        tokens: [
          { text: 'Birds', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'fly', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาอกรรม' },
        ],
      },
      {
        level: 'easy',
        sentence: 'The baby cried.',
        translationTh: 'ทารกร้องไห้',
        analysisTh: 'The baby เป็น NP ทำหน้าที่ S และ cried เป็นกริยาอกรรมรูปอดีตทำหน้าที่ V',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำนำหน้านาม' },
          { text: 'baby', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำหลักของประธาน' },
          { text: 'cried', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาอกรรม' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Birds fly every day.',
        translationTh: 'นกบินทุกวัน',
        analysisTh: 'แกนหลักยังคงเป็น SV (Birds fly) ส่วน every day เป็น Optional Adverbial บอกเวลา/ความถี่ที่ละได้',
        tokens: [
          { text: 'Birds', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'fly', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'every', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ส่วนหนึ่งของวลีบอกเวลา' },
          { text: 'day', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'Optional Adverbial' },
        ],
      },
      {
        level: 'medium',
        sentence: 'My sister laughed loudly.',
        translationTh: 'น้องสาวของฉันหัวเราะเสียงดัง',
        analysisTh: 'laughed เป็นกริยาอกรรม ส่วน loudly เป็น AdvP ขยายกริยาแบบ optional',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'sister', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'laughed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'loudly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Optional Adverbial บอกอาการ' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The train has arrived on time.',
        translationTh: 'รถไฟมาถึงตรงเวลาแล้ว',
        analysisTh: 'has arrived เป็น verb group ของกริยาอกรรม arrive ส่วน on time เป็น PP ทำหน้าที่ Optional Adverbial',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'train', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักอกรรม' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'time', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างต้นไม้แบบย่อของประโยค SV + (A)',
      sentence: 'Birds fly every day.',
      translationTh: 'นกบินทุกวัน',
      mode: 'simplified',
      bracketNotation: '[S [NP [N Birds]] [VP [V fly] [NP [Det every] [N day]]]]',
    },
    comparisons: [
      {
        structureA: 'SV + (Optional A)',
        structureB: 'SVA (Obligatory A)',
        differenceTh: 'ใน SV ส่วนขยาย (A) ตัดออกได้โดยประโยคยังสมบูรณ์ เช่น Birds fly (every day). แต่ใน SVA ส่วนขยาย (A) จำเป็นต่อความหมายของกริยา ตัดออกไม่ได้ เช่น He lives in Bangkok. (*He lives. ไม่สมบูรณ์ในความหมายอาศัยอยู่ที่ไหน)',
        exampleA: 'Birds fly every day.',
        exampleB: 'He lives in Bangkok.',
      },
      {
        structureA: 'SV (Intransitive)',
        structureB: 'SVO (Transitive)',
        differenceTh: 'SV จบที่กริยา ไม่รับกรรมตรง (Noun/Pronoun) ต่อท้ายทันที ส่วน SVO ต้องมีกรรมมารับการกระทำของกริยา',
        exampleA: 'She slept.',
        exampleB: 'She read a book.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาที่ใช้ได้ทั้งแบบ SV (อกรรม) และ SVO (สกรรม)',
        detailTh: 'กริยาหลายคำในภาษาอังกฤษเปลี่ยน valency ได้ตามบริบท เช่น run, eat, study, read, sing เมื่อไม่ระบุกรรมจะเป็น SV แต่เมื่อมีกรรมจะเป็น SVO',
        registerNoteTh: 'พบได้ทั่วไปทั้งภาษาพูดและเขียน (ambitransitive verbs)',
        example: 'She sings well. (SV + A) vs. She sings a song. (SVO)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The train arrived the station.',
        corrected: 'The train arrived at the station.',
        whyTh: 'arrive เป็นกริยาอกรรม รับกรรมตรงเลยไม่ได้ ต้องใช้บุพบท at/in เชื่อมเป็น Adverbial (PP)',
      },
      {
        incorrect: 'An accident was happened yesterday.',
        corrected: 'An accident happened yesterday.',
        whyTh: 'happen เป็นกริยาอกรรม ไม่มีกรรม จึงไม่สามารถทำเป็น Passive Voice (be + V3) ได้',
      },
      {
        incorrect: 'Fly birds in the sky.',
        corrected: 'Birds fly in the sky.',
        whyTh: 'ประโยคบอกเล่าภาษาอังกฤษเรียงลำดับ S + V ไม่สลับเอา V ขึ้นหน้า S แบบภาษาไทยบางบริบท',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ประโยคใดต่อไปนี้เป็นโครงสร้าง SV แท้ (มีเพียง S และ V)?',
        options: [
          { id: 'A', text: 'Dogs bark.' },
          { id: 'B', text: 'Dogs chase cats.' },
          { id: 'C', text: 'Dogs are cute.' },
          { id: 'D', text: 'Dogs live here.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Dogs (S) + bark (V อกรรม) ไม่มีกรรมหรือส่วนเติมเต็ม',
        hints: ['มองหาประโยคที่มีแค่ประธาน + กริยาที่จบความหมายได้เอง'],
      },
      {
        promptTh: 'ในประโยค "Students studied quietly." คำว่า "quietly" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'Direct Object (DO)' },
          { id: 'B', text: 'Subject Complement (SC)' },
          { id: 'C', text: 'Optional Adverbial (A)' },
          { id: 'D', text: 'Subject (S)' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'quietly ขยายกริยา studied เพื่อบอกอาการ สามารถตัดออกได้โดยประโยค Students studied. ยังสมบูรณ์',
        hints: ['ลองตัดคำว่า quietly ออกแล้วดูว่าประโยคยังสมบูรณ์หรือไม่'],
      },
      {
        promptTh: 'ข้อใดวิเคราะห์โครงสร้างแกนหลักของประโยค "Birds fly every day." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'SVO' },
          { id: 'B', text: 'SVC' },
          { id: 'C', text: 'SV + optional A' },
          { id: 'D', text: 'SVA (obligatory)' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'every day เป็นส่วนขยายเวลาที่ตัดออกได้ แกนหลักของกริยา fly จึงยังเป็น SV พร้อม optional A',
        hints: ['ถามตัวเองว่าถ้าไม่มี every day กริยา fly ยังสมบูรณ์ไหม'],
      },
      {
        promptTh: 'เติมคำให้ประโยค SV + optional A ถูกต้อง: "The bus arrived ___ time."',
        type: 'fill_blank',
        acceptedAnswers: ['on', 'in'],
        explanationTh: 'arrive เป็นกริยาอกรรม ใช้คู่กับบุพบท เช่น on time (ตรงเวลา) หรือ in time (ทันเวลา)',
        hints: ['ใช้คำบุพบท 1 คำหน้า time'],
      },
      {
        promptTh: 'ประโยคใดใช้กริยาอกรรมผิดไวยากรณ์ (ใส่กรรมตรงหลังกริยาอกรรม)?',
        options: [
          { id: 'A', text: 'She smiled happily.' },
          { id: 'B', text: 'We arrived Bangkok late.' },
          { id: 'C', text: 'The sun rises in the east.' },
          { id: 'D', text: 'They waited outside.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'arrive ต้องตามด้วย at/in เช่น arrived in Bangkok ไม่ใส่ Bangkok เป็นกรรมตรง',
        hints: ['สังเกตคำว่า arrived ที่ตามด้วยชื่อเมืองทันทีโดยไม่มีบุพบท'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่มีโครงสร้างแกนหลักเป็น SV',
        options: [
          { id: 'A', text: 'My phone rang twice.' },
          { id: 'B', text: 'She bought a new phone.' },
          { id: 'C', text: 'The phone looks expensive.' },
          { id: 'D', text: 'He put the phone away.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'My phone (S) + rang (V อกรรม) + twice (optional A)',
      },
      {
        promptTh: 'ในประโยค "A strange thing happened last night." กริยา "happened" เป็นกริยาชนิดใด?',
        options: [
          { id: 'A', text: 'Intransitive verb' },
          { id: 'B', text: 'Transitive verb' },
          { id: 'C', text: 'Linking verb' },
          { id: 'D', text: 'Ditransitive verb' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'happen เป็นกริยาอกรรม ไม่รับกรรม และ last night เป็น optional adverbial บอกเวลา',
      },
      {
        promptTh: 'ข้อใดแก้ประโยคผิด "*The meeting will be happened tomorrow." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The meeting will happen tomorrow.' },
          { id: 'B', text: 'The meeting is happened tomorrow.' },
          { id: 'C', text: 'The meeting will happen it tomorrow.' },
          { id: 'D', text: 'Happened the meeting tomorrow.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'happen เป็นกริยาอกรรม ใช้ในรูป Active Voice เท่านั้น (will happen)',
      },
      {
        promptTh: 'ระบุคำที่เป็น Subject ของประโยค: "All the tired runners stopped near the gate."',
        type: 'fill_blank',
        acceptedAnswers: ['All the tired runners', 'runners'],
        explanationTh: 'All the tired runners เป็นนามวลีประธานทั้งหมด โดยมี runners เป็นคำหลัก',
      },
      {
        promptTh: 'ประโยคใดมี Optional Adverbial ที่เป็น Prepositional Phrase (PP)?',
        options: [
          { id: 'A', text: 'Children played in the garden.' },
          { id: 'B', text: 'Children played games.' },
          { id: 'C', text: 'Children looked tired.' },
          { id: 'D', text: 'Children laughed.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'in the garden เป็น PP ขยายสถานที่ของ played (SV + optional A)',
      },
      {
        promptTh: 'ประโยคใด "ไม่ใช่" โครงสร้าง SV?',
        options: [
          { id: 'A', text: 'Rain fell heavily.' },
          { id: 'B', text: 'The glass broke suddenly.' },
          { id: 'C', text: 'She became a doctor.' },
          { id: 'D', text: 'Everyone cheered.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'She became a doctor. เป็น SVC เพราะ became เป็น linking verb และ a doctor เป็น Subject Complement',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดวิเคราะห์ประโยค "Birds fly every day." ได้แม่นยำที่สุดตามกรอบ 7 รูปแบบประโยค?',
        options: [
          { id: 'A', text: 'SV พร้อม optional adverbial (every day)' },
          { id: 'B', text: 'SVO เพราะ every day เป็นคำนามต่อท้ายกริยา' },
          { id: 'C', text: 'SVA เพราะ fly บังคับให้มี every day เสมอ' },
          { id: 'D', text: 'SVC เพราะ every day ขยาย Birds' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'fly เป็นกริยาอกรรมที่ไม่บังคับส่วนขยายเวลา every day จึงเป็น optional A และแกนหลักยังเป็น SV',
        distractorExplanations: {
          B: 'แม้ day จะเป็นคำนาม แต่ every day ทำหน้าที่บอกเวลา (Adverbial) ไม่ใช่ผู้ถูกกระทำ (Object)',
          C: 'Birds fly. สมบูรณ์อยู่แล้วโดยไม่ต้องมี every day จึงไม่ใช่ obligatory A',
          D: 'every day บอกเวลาของการบิน ไม่ได้ระบุคุณสมบัติของ Birds',
        },
      },
      {
        promptTh: 'ข้อใดใช้โครงสร้าง SV ได้ถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'The guests arrived at the hotel early.' },
          { id: 'B', text: 'The guests arrived the hotel early.' },
          { id: 'C', text: 'The guests were arrived early.' },
          { id: 'D', text: 'Arrived the guests early.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'arrive เป็นกริยาอกรรม จึงต้องใช้บุพบท at เชื่อมสถานที่ (at the hotel) และไม่ใช้รูป passive',
        distractorExplanations: {
          B: 'arrive รับกรรมตรง (the hotel) ทันทีไม่ได้',
          C: 'arrive เป็นกริยาอกรรม ไม่ทำเป็น passive (were arrived)',
          D: 'ประโยคบอกเล่าต้องวาง Subject หน้า Verb',
        },
      },
      {
        promptTh: 'ในประโยคใดที่คำว่า "runs" ถูกใช้ในโครงสร้าง SV (อกรรม)?',
        options: [
          { id: 'A', text: 'He runs every morning.' },
          { id: 'B', text: 'He runs a small café.' },
          { id: 'C', text: 'He runs a marathon tomorrow.' },
          { id: 'D', text: 'He runs the new software.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ในข้อ A runs หมายถึงวิ่ง โดย every morning เป็น optional adverbial บอกเวลา ไม่มีกรรม',
        distractorExplanations: {
          B: 'a small café เป็นกรรมตรง (บริหารร้านกาแฟ) เป็น SVO',
          C: 'a marathon เป็นกรรมตรงของ runs ในประโยคนี้ เป็น SVO',
          D: 'the new software เป็นกรรมตรง (รันซอฟต์แวร์) เป็น SVO',
        },
      },
      {
        promptTh: 'ข้อใดเป็นประโยคที่สมบูรณ์ในรูปแบบ SV โดยไม่ต้องการคำต่อท้าย?',
        options: [
          { id: 'A', text: 'The sun disappeared.' },
          { id: 'B', text: 'She put.' },
          { id: 'C', text: 'They gave.' },
          { id: 'D', text: 'He became.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'disappear เป็นกริยาอกรรมแท้ ประโยค "The sun disappeared." สมบูรณ์ทันที',
        distractorExplanations: {
          B: 'put เป็นกริยาที่ต้องการทั้งกรรมและสถานที่ (SVOA)',
          C: 'give เป็นกริยาที่ต้องการกรรม (SVO หรือ S V IO DO)',
          D: 'become เป็น linking verb ต้องมีส่วนเติมเต็ม (SVC)',
        },
      },
      {
        promptTh: 'จงวิเคราะห์หน้าที่ของ "in the library" ใน "The students slept in the library."',
        options: [
          { id: 'A', text: 'Optional Adverbial (A) ในโครงสร้าง SV + (A)' },
          { id: 'B', text: 'Direct Object (DO) ของ slept' },
          { id: 'C', text: 'Subject Complement (SC)' },
          { id: 'D', text: 'Indirect Object (IO)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'slept เป็นกริยาอกรรม และ in the library บอกสถานที่แบบตัดออกได้ จึงเป็น Optional A',
        distractorExplanations: {
          B: 'slept ไม่รับกรรมตรง และ in the library เป็น PP บอกสถานที่',
          C: 'slept ไม่ใช่ linking verb และ in the library ไม่ได้ระบุสถานะประธาน',
          D: 'Indirect Object ใช้กับกริยาให้/ส่ง (ditransitive) เท่านั้น',
        },
      },
      {
        promptTh: 'ข้อใดแสดงความแตกต่างระหว่าง SV และ SVC ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'SV จบที่กริยาอกรรม ส่วน SVC ต้องมีส่วนเติมเต็มมาขยายประธาน' },
          { id: 'B', text: 'SV ใช้เฉพาะในอดีต ส่วน SVC ใช้ในปัจจุบันเท่านั้น' },
          { id: 'C', text: 'SV มีกรรม 1 ตัว ส่วน SVC มีกรรม 2 ตัว' },
          { id: 'D', text: 'SV ไม่มีประธาน ส่วน SVC มีประธาน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'SV ใช้กริยาอกรรมที่สมบูรณ์ในตัวเอง ส่วน SVC ใช้ linking verb เชื่อมประธานกับ Subject Complement',
        distractorExplanations: {
          B: 'ทั้งสองโครงสร้างใช้ได้ในทุก Tense',
          C: 'ทั้ง SV และ SVC ไม่มีกรรม (Object)',
          D: 'ประโยคมาตรฐานภาษาอังกฤษทั้ง SV และ SVC ต้องมีประธาน',
        },
      },
    ],
    summary: [
      'โครงสร้าง SV ประกอบด้วย Subject + Intransitive Verb ที่สมบูรณ์โดยไม่ต้องมีกรรม',
      'ส่วนขยายเวลา สถานที่ หรืออาการที่ตัดออกได้ (เช่น every day ใน Birds fly every day.) เป็น Optional Adverbial ทำให้แกนหลักยังคงเป็น SV',
      'กริยาอกรรมแท้ (เช่น arrive, happen, sleep) ห้ามใส่กรรมตรงต่อท้าย และห้ามผันเป็น Passive Voice',
    ],
    summaryEn: 'The SV pattern pairs a Subject with an Intransitive Verb; optional adverbials (like "every day") do not change the core SV pattern.',
    relatedLessons: ['F-M03-L02', 'F-M03-L04', 'F-M02-L01'],
    nextLessonId: 'F-M03-L02',
  }),

  // ============================================================================
  // F-M03-L02: SVO Pattern (Subject + Monotransitive Verb + Direct Object)
  // ============================================================================
  createFullLesson({
    id: 'F-M03-L02',
    titleEn: 'SVO Pattern: Subject + Verb + Direct Object',
    titleTh: 'โครงสร้าง SVO: ประธาน + กริยาสกรรม + กรรมตรง',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M03-L01'],
    objectives: [
      {
        th: 'ระบุ Subject, Transitive Verb และ Direct Object (SVO) ในประโยคได้',
        en: 'Identify Subject, Transitive Verb, and Direct Object in SVO clauses.',
        bloom: 'recognition',
      },
      {
        th: 'ทดสอบความเป็น Direct Object ด้วยการถาม "what/whom" และการผันเป็น Passive Voice ได้',
        en: 'Test for Direct Objects using "what/whom" questions and passive voice transformation.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้รูปกรรมของสรรพนาม (object pronouns) และกริยาสกรรมให้ถูกต้องโดยไม่ใส่บุพบทเกิน',
        en: 'Use object pronouns and transitive verbs accurately without inserting redundant prepositions.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'โครงสร้าง SVO คือรูปแบบประโยคที่ประธาน (S) กระทำกริยาสกรรม (Monotransitive Verb: V) ส่งผลไปยังกรรมตรง (Direct Object: O) เพียงหนึ่งหน่วย ซึ่งจำเป็นต้องมีเพื่อให้ประโยคสมบูรณ์',
      en: 'The SVO pattern consists of a Subject (S), a monotransitive Verb (V), and a single Direct Object (O) that receives the action and completes the verb.',
      altNoteTh: 'ในกรอบ 7 รูปแบบประโยค อาจเขียนแทนกรรมเดี่ยวด้วย O หรือ DO ก็ได้ เมื่อมีกรรมเพียงตัวเดียว',
    },
    concepts: [
      {
        headingTh: 'กริยาสกรรม (Transitive Verb) ต้องการผู้รับกรรม',
        explanationTh: 'กริยาอย่าง love, eat, buy, discuss, visit ต้องการคำนาม นามวลี หรือสรรพนามมารับผลของการกระทำ เช่น "I love English." ถ้าพูดเพียง "I love." ประโยคจะขาดข้อมูลหลักว่า "รักอะไร"',
        whyItMattersTh: 'กริยาสกรรมภาษาอังกฤษหลายคำไม่ใช้บุพบทคั่นก่อนกรรม เช่น discuss the plan (ไม่ใช่ *discuss about the plan)',
      },
      {
        headingTh: 'การทดสอบ Direct Object ด้วย Passive Voice',
        explanationTh: 'กรรมตรง (O) ในโครงสร้าง SVO สามารถย้ายมาเป็นประธานของประโยค Passive ได้ เช่น "I love English." -> "English is loved (by me)." ซึ่งช่วยแยก O ออกจาก Subject Complement (SC) ใน SVC ที่ผันเป็น Passive ไม่ได้',
        whyItMattersTh: 'เป็นวิธีตรวจสอบทางไวยากรณ์ที่ชัดเจนกว่าการแปลความหมายเพียงอย่างเดียว',
      },
    ],
    rules: [
      {
        ruleTh: 'คำสรรพนามที่ทำหน้าที่เป็น Object (O) ต้องใช้รูปกรรม (me, you, him, her, it, us, them) ห้ามใช้รูปประธาน',
        scopeTh: 'ใช้กับสรรพนามหลังกริยาสกรรมทุกตัว เช่น She saw him. (ไม่ใช่ *She saw he.)',
      },
      {
        ruleTh: 'กริยาสกรรมโดยตรง เช่น discuss, enter, marry, visit, approach, attend ให้ตามด้วย Object ทันทีโดยไม่ใส่บุพบท',
        scopeTh: 'ยกเว้นเมื่อคำนั้นถูกใช้เป็นคำนาม เช่น a discussion about the plan',
      },
    ],
    patterns: [
      {
        formula: 'S + V(transitive) + O(NP / Pron)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธานผู้กระทำ' },
          { symbol: 'V', meaningTh: 'กริยาสกรรม (Transitive Verb)' },
          { symbol: 'O', meaningTh: 'กรรมตรง (Direct Object: นามวลีหรือสรรพนามรูปกรรม)' },
        ],
        usageNoteTh: 'อาจมี Optional Adverbial ต่อท้ายได้ เช่น I study English every night. แกนหลักยังคงเป็น SVO',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I love English.',
        translationTh: 'ฉันรักภาษาอังกฤษ',
        analysisTh: 'I (S) + love (V สกรรม) + English (O) เป็นโครงสร้าง SVO มาตรฐาน',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'love', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She bought a bag.',
        translationTh: 'เธอซื้อกระเป๋าใบหนึ่ง',
        analysisTh: 'a bag เป็น NP ทำหน้าที่กรรมตรงของกริยา bought',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'bag', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We visited them yesterday.',
        translationTh: 'พวกเราไปเยี่ยมพวกเขาเมื่อวานนี้',
        analysisTh: 'them เป็นสรรพนามรูปกรรม (O) และ yesterday เป็น Optional Adverbial บอกเวลา',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'visited', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'them', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'yesterday', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The team discussed the new plan.',
        translationTh: 'ทีมงานได้หารือเรื่องแผนใหม่',
        analysisTh: 'discuss เป็นกริยาสกรรมที่รับ the new plan เป็นกรรมตรงทันทีโดยไม่มี about',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'team', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'discussed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'plan', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Our teacher can explain difficult grammar rules clearly.',
        translationTh: 'ครูของเราสามารถอธิบายกฎไวยากรณ์ที่ยากได้อย่างชัดเจน',
        analysisTh: 'แกนหลักคือ SVO: Our teacher (S) + can explain (V) + difficult grammar rules (O) + clearly (optional A)',
        tokens: [
          { text: 'Our', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'explain', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'difficult', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'grammar', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun Modifier ขยาย rules' },
          { text: 'rules', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'clearly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างต้นไม้แบบย่อของประโยค SVO',
      sentence: 'I love English.',
      translationTh: 'ฉันรักภาษาอังกฤษ',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron I]] [VP [V love] [NP [N English]]]]',
    },
    comparisons: [
      {
        structureA: 'SVO (Subject + Verb + Object)',
        structureB: 'SVC (Subject + Linking Verb + Complement)',
        differenceTh: 'ใน SVO กรรม (O) เป็นคนละสิ่งกับประธาน (ยกเว้น reflexive) และมักผันเป็น Passive ได้ แต่ใน SVC ส่วนเติมเต็ม (SC) อธิบาย/ระบุตัวตนของประธานเองและผันเป็น Passive ไม่ได้',
        exampleA: 'She teaches students.',
        exampleB: 'She is a teacher.',
      },
    ],
    exceptions: [
      {
        titleTh: 'Stative Transitive Verbs ที่ไม่นิยมใช้ใน Passive หรือ Continuous',
        detailTh: 'กริยาสกรรมบางคำเช่น have (ครอบครอง), fit, suit, resemble, lack เป็น SVO ตามโครงสร้าง แต่มักไม่ผันเป็น Passive Voice (เช่น ไม่พูดว่า *A car is had by me.)',
        registerNoteTh: 'ข้อจำกัดเชิงความหมายของกริยาบอกสภาพ (stative verbs)',
        example: 'She has a bicycle. (SVO) / He resembles his father. (SVO)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'We discussed about the problem.',
        corrected: 'We discussed the problem.',
        whyTh: 'discuss เป็นกริยาสกรรม รับกรรมตรงทันที ไม่ต้องใส่ about',
      },
      {
        incorrect: 'She entered into the room quietly.',
        corrected: 'She entered the room quietly.',
        whyTh: 'enter (เข้าไปในสถานที่) เป็นกริยาสกรรม ใช้ entered the room ได้เลย (enter into ใช้ในสำนวนเชิงนามธรรม เช่น enter into an agreement)',
      },
      {
        incorrect: 'I saw he at the mall.',
        corrected: 'I saw him at the mall.',
        whyTh: 'หลังกริยาสกรรม saw ต้องใช้สรรพนามรูปกรรม (him) ไม่ใช่รูปประธาน (he)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำใดทำหน้าที่เป็น Direct Object ในประโยค "I love English."?',
        options: [
          { id: 'A', text: 'I' },
          { id: 'B', text: 'love' },
          { id: 'C', text: 'English' },
          { id: 'D', text: 'ไม่มีกรรม' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'English เป็นคำนามที่รับการกระทำของกริยา love (รักอะไร? -> รักภาษาอังกฤษ)',
        hints: ['ถามว่า love what?'],
      },
      {
        promptTh: 'เลือกประโยคที่ใช้กริยาสกรรมถูกต้องโดยไม่ใส่บุพบทเกิน',
        options: [
          { id: 'A', text: 'They discussed about the homework.' },
          { id: 'B', text: 'They discussed the homework.' },
          { id: 'C', text: 'They discussed to the homework.' },
          { id: 'D', text: 'They discussed with the homework.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'discuss เป็นกริยาสกรรมโดยตรง ตามด้วยกรรม the homework ทันที',
        hints: ['discuss แปลว่า ถกเถียงเรื่อง... โดยไม่ต้องมี about'],
      },
      {
        promptTh: 'เติมสรรพนามรูปกรรมที่ถูกต้อง: "My friends invited ___ to the party."',
        type: 'fill_blank',
        acceptedAnswers: ['me', 'us', 'him', 'her', 'them'],
        explanationTh: 'หลังกริยาสกรรม invited ต้องใช้สรรพนามรูปกรรม เช่น me, us, him, her, them',
        hints: ['ใช้สรรพนามรูปกรรม (object pronoun) เช่น me หรือ them'],
      },
      {
        promptTh: 'ประโยคใดเป็นโครงสร้าง SVO?',
        options: [
          { id: 'A', text: 'The cat chased a mouse.' },
          { id: 'B', text: 'The cat slept soundly.' },
          { id: 'C', text: 'The cat is cute.' },
          { id: 'D', text: 'The cat sat on the mat.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'The cat (S) + chased (V) + a mouse (O)',
        hints: ['มองหากริยาที่ส่งผลไปยังคำนามอีกคำหนึ่ง'],
      },
      {
        promptTh: 'ข้อใดผันประโยค SVO "The chef cooked dinner." เป็น Passive ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Dinner was cooked by the chef.' },
          { id: 'B', text: 'The chef was cooked dinner.' },
          { id: 'C', text: 'Dinner cooked the chef.' },
          { id: 'D', text: 'Cooked was dinner by the chef.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กรรมตรง dinner ย้ายมาเป็นประธานของประโยค Passive',
        hints: ['นำ Object (dinner) มาขึ้นต้นเป็นประธาน'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่มีโครงสร้าง SVO + optional A',
        options: [
          { id: 'A', text: 'He reads novels every weekend.' },
          { id: 'B', text: 'He sleeps every weekend.' },
          { id: 'C', text: 'He feels tired every weekend.' },
          { id: 'D', text: 'He stays home every weekend.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'He (S) + reads (V) + novels (O) + every weekend (optional A)',
      },
      {
        promptTh: 'ข้อใดใช้คำกริยาผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'She married him last year.' },
          { id: 'B', text: 'She married with him last year.' },
          { id: 'C', text: 'They visited Chiang Mai last month.' },
          { id: 'D', text: 'We attended the meeting.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ในโครงสร้าง SVO ใช้ marry + Object ทันที ไม่ใส่ with',
      },
      {
        promptTh: 'คำว่า "grammar" ใน "I study English grammar." ทำหน้าที่ระดับคำและระดับประโยคอย่างไร?',
        options: [
          { id: 'A', text: 'เป็น Noun และเป็น Head ของ Direct Object' },
          { id: 'B', text: 'เป็น Adjective และเป็น Subject' },
          { id: 'C', text: 'เป็น Adverb ขยาย study' },
          { id: 'D', text: 'เป็น Verb ช่วย' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'English grammar เป็น NP ทำหน้าที่ O โดยมี grammar เป็นคำนามหลัก',
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: "Please answer ___ question carefully."',
        type: 'fill_blank',
        acceptedAnswers: ['the', 'this', 'that', 'my', 'every'],
        explanationTh: 'answer เป็นกริยาสกรรม ไม่ต้องใส่ to ก่อน the question',
      },
      {
        promptTh: 'ประโยคใด "ไม่ใช่" โครงสร้าง SVO?',
        options: [
          { id: 'A', text: 'Lisa likes jazz music.' },
          { id: 'B', text: 'Tom kicked the ball.' },
          { id: 'C', text: 'Anna became a nurse.' },
          { id: 'D', text: 'They watched a movie.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Anna became a nurse. เป็น SVC เพราะ became เป็น linking verb',
      },
      {
        promptTh: 'ในประโยค "The dog bit the postman." คำใดคือ Direct Object?',
        options: [
          { id: 'A', text: 'The dog' },
          { id: 'B', text: 'bit' },
          { id: 'C', text: 'the postman' },
          { id: 'D', text: 'dog bit' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'the postman เป็นผู้ถูกกัด จึงเป็น Direct Object',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดถูกต้องตามหลักการใช้กริยาสกรรม (SVO) ทุกคำ?',
        options: [
          { id: 'A', text: 'We discussed the new schedule and visited the museum.' },
          { id: 'B', text: 'We discussed about the new schedule and visited to the museum.' },
          { id: 'C', text: 'We discussed the new schedule and arrived the museum.' },
          { id: 'D', text: 'We entered into the museum and discussed about art.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้ง discuss และ visit เป็นกริยาสกรรมที่รับกรรมตรงทันทีโดยไม่ใส่ about หรือ to',
        distractorExplanations: {
          B: 'discuss ไม่ใช้ about และ visit ไม่ใช้ to ก่อนสถานที่',
          C: 'arrive เป็นกริยาอกรรม ต้องมี at/in ก่อน the museum',
          D: 'enter (เข้าไปในสถานที่) ไม่ใช้ into และ discuss ไม่ใช้ about',
        },
      },
      {
        promptTh: 'เหตุใด "She resembles her mother." จึงเป็น SVO แต่ไม่นิยมผันเป็น Passive?',
        options: [
          { id: 'A', text: 'เพราะ resemble เป็น stative transitive verb ที่บอกความคล้ายคลึง ไม่ใช่การกระทำ' },
          { id: 'B', text: 'เพราะ her mother เป็น Subject Complement' },
          { id: 'C', text: 'เพราะ resemble เป็นกริยาอกรรม' },
          { id: 'D', text: 'เพราะไม่มีประธาน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'resemble มีกรรมตรง (her mother) แต่เป็นกริยาบอกสภาพ จึงมีข้อจำกัดในการทำ Passive',
        distractorExplanations: {
          B: 'resemble ไม่ใช่ linking verb แต่เป็น transitive verb ที่ไม่ค่อยใช้รูป passive',
          C: 'resemble ต้องมีกรรมต่อท้าย จึงเป็นสกรรม ไม่ใช่อกรรม',
          D: 'She คือประธานของประโยค',
        },
      },
      {
        promptTh: 'ประโยคใดมีโครงสร้างแกนหลักเป็น SVO แม้จะมีคำขยายหลายคำ?',
        options: [
          { id: 'A', text: 'My younger brother always drinks warm milk before bed.' },
          { id: 'B', text: 'My younger brother always sleeps early before ten.' },
          { id: 'C', text: 'My younger brother always looks happy at school.' },
          { id: 'D', text: 'My younger brother is in his room now.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'My younger brother (S) + drinks (V) + warm milk (O) ส่วน always และ before bed เป็น optional A',
        distractorExplanations: {
          B: 'sleeps เป็นกริยาอกรรม (SV + A)',
          C: 'looks happy เป็น SVC',
          D: 'is in his room เป็น SVA',
        },
      },
      {
        promptTh: 'ข้อใดใช้สรรพนามในตำแหน่ง Object ของโครงสร้าง SVO ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The coach praised my teammates and me.' },
          { id: 'B', text: 'The coach praised my teammates and I.' },
          { id: 'C', text: 'The coach praised we after the match.' },
          { id: 'D', text: 'The coach praised they loudly.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลังกริยาสกรรม praised สรรพนามต้องอยู่ในรูปกรรม (me)',
        distractorExplanations: {
          B: 'I เป็นรูปประธาน ใช้หลังกริยาสกรรม praised ไม่ถูกต้องในไวยากรณ์มาตรฐาน',
          C: 'we เป็นรูปประธาน ควรใช้ us',
          D: 'they เป็นรูปประธาน ควรใช้ them',
        },
      },
      {
        promptTh: 'วิธีใดช่วยแยก "O" ใน SVO ออกจาก "SC" ใน SVC ได้แม่นยำที่สุด?',
        options: [
          { id: 'A', text: 'ดูว่ากริยาเชื่อมลักษณะกับประธาน (SVC) หรือส่งผลไปยังสิ่งอื่น/ผัน Passive ได้ (SVO)' },
          { id: 'B', text: 'นับจำนวนคำหลังกริยา ถ้ามี 1 คำเป็น SC ถ้ามี 2 คำเป็น O' },
          { id: 'C', text: 'ดูว่าคำหลังกริยาเป็นคำนามหรือไม่ ถ้าเป็นคำนามต้องเป็น O เสมอ' },
          { id: 'D', text: 'ดูว่าประโยคอยู่ใน Tense อดีตหรือไม่' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำนามหลัง linking verb (เช่น is a teacher) ก็เป็น SC ได้ ไม่ใช่ O ดังนั้นต้องดูชนิดกริยาและความสัมพันธ์กับประธาน',
        distractorExplanations: {
          B: 'จำนวนคำไม่ได้กำหนดหน้าที่ทางไวยากรณ์',
          C: 'คำนามสามารถทำหน้าที่ SC ได้ในประโยค SVC เช่น She is a doctor.',
          D: 'Tense ไม่ได้เป็นตัวแยก SVO กับ SVC',
        },
      },
      {
        promptTh: 'ข้อใดเป็นตัวอย่างที่ถูกต้องของประโยค SVO?',
        options: [
          { id: 'A', text: 'I love English.' },
          { id: 'B', text: 'Birds fly.' },
          { id: 'C', text: 'She is happy.' },
          { id: 'D', text: 'He lives in Bangkok.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'I (S) + love (V) + English (O) เป็น SVO',
        distractorExplanations: {
          B: 'Birds fly. เป็น SV',
          C: 'She is happy. เป็น SVC',
          D: 'He lives in Bangkok. เป็น SVA',
        },
      },
    ],
    summary: [
      'โครงสร้าง SVO ประกอบด้วย Subject + Transitive Verb + Direct Object (1 กรรม)',
      'กริยาสกรรมอย่าง discuss, enter, visit, marry รับกรรมตรงทันทีโดยไม่ใส่บุพบทเกิน',
      'สรรพนามในตำแหน่ง Object ต้องใช้รูปกรรม (me, him, her, us, them) และส่วนใหญ่สามารถทดสอบด้วยการผันเป็น Passive Voice ได้',
    ],
    summaryEn: 'The SVO pattern pairs a Subject with a transitive Verb and a Direct Object; use object pronouns and avoid redundant prepositions.',
    relatedLessons: ['F-M03-L01', 'F-M03-L03', 'F-M03-L05'],
    nextLessonId: 'F-M03-L03',
  }),

  // ============================================================================
  // F-M03-L03: SVC Pattern (Subject + Linking Verb + Subject Complement)
  // ============================================================================
  createFullLesson({
    id: 'F-M03-L03',
    titleEn: 'SVC Pattern: Subject + Linking Verb + Subject Complement',
    titleTh: 'โครงสร้าง SVC: ประธาน + กริยาเชื่อม + ส่วนเติมเต็มประธาน',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M03-L02'],
    objectives: [
      {
        th: 'ระบุโครงสร้าง Subject + Linking Verb + Subject Complement (SVC) ได้อย่างถูกต้อง',
        en: 'Identify the Subject + Linking Verb + Subject Complement (SVC) clause pattern.',
        bloom: 'recognition',
      },
      {
        th: 'แยก Subject Complement (SC) ออกจาก Direct Object (O) ในโครงสร้าง SVO ได้',
        en: 'Distinguish Subject Complements (SC) from Direct Objects (O) in SVO clauses.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ Adjective (ไม่ใช่ Adverb) หลัง Linking Verb เช่น feel, look, seem, taste, become ได้ถูกต้อง',
        en: 'Select adjectives rather than adverbs after linking verbs such as feel, look, seem, taste, and become.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'โครงสร้าง SVC คือประโยคที่ใช้กริยาเชื่อม (Linking Verb / Copula) เชื่อมประธาน (S) เข้ากับส่วนเติมเต็มประธาน (Subject Complement: SC) เพื่อบอกคุณสมบัติ สภาวะ หรือระบุตัวตนของประธาน',
      en: 'The SVC pattern uses a Linking Verb (copula) to connect the Subject (S) to a Subject Complement (SC) that describes or identifies the subject.',
      altNoteTh: 'SC มักเป็น Adjective Phrase (เช่น happy, very tired) หรือ Noun Phrase (เช่น a doctor) ไม่ใช่กรรมผู้ถูกกระทำ',
    },
    concepts: [
      {
        headingTh: 'Linking Verb ทำหน้าที่เหมือนเครื่องหมายเท่ากับ (=)',
        explanationTh: 'ในประโยค "She is happy." หรือ "He became a doctor." กริยา is และ became ไม่ได้แสดงการกระทำที่ส่งไปหาคนอื่น แต่เชื่อมให้เห็นว่า She = happy และ He = a doctor ดังนั้น happy และ a doctor จึงเป็น Subject Complement (SC)',
        whyItMattersTh: 'ช่วยให้ไม่สับสนเมื่อเจอคำนามหลังกริยา (เช่น a doctor) ว่าเป็นกรรม ทั้งที่จริงเป็น SC และไม่สามารถผันเป็น Passive Voice ได้',
      },
      {
        headingTh: 'SVC ใช้ Adjective ไม่ใช่ Adverb',
        explanationTh: 'หลังกริยาเชื่อมสัมผัสหรือสภาพ เช่น look, feel, smell, taste, sound, seem, become ต้องใช้ Adjective (เช่น The soup smells delicious.) ไม่ใช่ Adverb (*smells deliciously) เพราะคำนั้นขยายคำนามประธาน (soup) ไม่ได้ขยายวิธีการดม',
        whyItMattersTh: 'เป็นจุดที่ผู้เรียนไทยพลาดบ่อยมากเพราะแปลตรงตัวว่า "ดู...อย่าง..." หรือ "รสชาติ...อย่าง..."',
      },
    ],
    rules: [
      {
        ruleTh: 'Linking Verbs ที่พบบ่อย ได้แก่ be (is/am/are/was/were), become, seem, appear, remain, stay และกริยาสัมผัส look, feel, sound, smell, taste',
        scopeTh: 'ใช้ในโครงสร้าง S + Linking Verb + SC',
      },
      {
        ruleTh: 'หลัง Linking Verb ให้ใช้ Adjective หรือ Noun Phrase เป็น SC ห้ามใช้ Adverb บอกอาการ (-ly)',
        scopeTh: 'ยกเว้นเมื่อกริยาตัวนั้นถูกใช้เป็น Action Verb ในบริบทอื่น เช่น She looked carefully at the map. (SVA/SV+A)',
      },
    ],
    patterns: [
      {
        formula: 'S + V(linking) + SC(AdjP / NP)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน' },
          { symbol: 'V(linking)', meaningTh: 'กริยาเชื่อม (be, become, seem, feel, look ฯลฯ)' },
          { symbol: 'SC', meaningTh: 'ส่วนเติมเต็มประธาน (Adjective Phrase หรือ Noun Phrase)' },
        ],
        usageNoteTh: 'ตรวจสอบได้โดยลองแทนกริยาด้วย be (=) หากความหมายหลักยังคงใกล้เคียง แสดงว่าเป็น SVC',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She is happy.',
        translationTh: 'เธอมีความสุข',
        analysisTh: 'She (S) + is (V เชื่อม) + happy (SC ที่เป็น AdjP)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'be ในฐานะกริยาหลักเชื่อมความ' },
          { text: 'happy', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
        ],
      },
      {
        level: 'easy',
        sentence: 'My father is a teacher.',
        translationTh: 'พ่อของฉันเป็นครู',
        analysisTh: 'a teacher เป็น NP ทำหน้าที่ SC ระบุอาชีพของ My father (ไม่ใช่นามกรรม)',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'father', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'SC' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The soup tastes delicious.',
        translationTh: 'ซุปนี้รสชาติอร่อย',
        analysisTh: 'tastes เป็น linking verb จึงใช้ Adjective (delicious) เป็น SC',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'soup', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'tastes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'delicious', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The students seemed very tired.',
        translationTh: 'นักเรียนดูเหนื่อยมาก',
        analysisTh: 'very tired เป็น AdjP ขยายความรู้สึกของประธาน The students',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'seemed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M', noteTh: 'ขยาย Adjective tired' },
          { text: 'tired', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
        ],
      },
      {
        level: 'hard',
        sentence: 'That quiet boy eventually became the team captain.',
        translationTh: 'เด็กชายเงียบขรึมคนนั้นได้กลายเป็นกัปตันทีมในที่สุด',
        analysisTh: 'eventually เป็น Optional A ส่วนแกนหลักคือ SVC: That quiet boy (S) + became (V) + the team captain (SC)',
        tokens: [
          { text: 'That', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'quiet', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'boy', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'eventually', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
          { text: 'became', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'team', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'captain', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'SC' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างต้นไม้แบบย่อของประโยค SVC',
      sentence: 'She is happy.',
      translationTh: 'เธอมีความสุข',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [V is] [AdjP [Adj happy]]]]',
    },
    comparisons: [
      {
        structureA: 'SVC (Linking Verb + SC)',
        structureB: 'SVO (Transitive Verb + O)',
        differenceTh: 'ใน SVC ส่วนหลังกริยา (SC) ขยาย/ระบุตัวประธานและผัน Passive ไม่ได้ (เช่น *A doctor was become by him. ผิด) ส่วนใน SVO กรรม (O) เป็นคนละหน่วยกับประธานและผัน Passive ได้',
        exampleA: 'He became a doctor.',
        exampleB: 'He met a doctor.',
      },
      {
        structureA: 'SVC (Action vs Linking: taste)',
        structureB: 'SVO (Action: taste)',
        differenceTh: 'เมื่อ taste เป็น Linking Verb จะตามด้วย Adj (SC) แต่เมื่อเป็น Action Verb (ชิม) จะตามด้วยกรรมตรง (O)',
        exampleA: 'The cake tastes sweet. (SVC)',
        exampleB: 'The chef tasted the cake. (SVO)',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา be ตามด้วยสถานที่/เวลา เป็น SVA ไม่ใช่ SVC',
        detailTh: 'be ไม่ได้เป็น SVC เสมอไป หากหลัง be เป็นสถานที่หรือเวลา (เช่น is in the room, is at 5 p.m.) จะจัดเป็นโครงสร้าง SVA เพราะส่วนต่อท้ายบอกตำแหน่ง/เวลา ไม่ใช่คุณสมบัติหรือตัวตนของประธาน',
        registerNoteTh: 'หลักการจำแนกในกรอบ 7 patterns',
        example: 'She is happy. (SVC) vs. She is in Bangkok. (SVA)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The flowers smell sweetly.',
        corrected: 'The flowers smell sweet.',
        whyTh: 'smell เป็น linking verb ขยายคำนาม The flowers จึงต้องใช้ Adjective (sweet) ไม่ใช่ Adverb (sweetly)',
      },
      {
        incorrect: 'She very happy today.',
        corrected: 'She is very happy today.',
        whyTh: 'ประโยคภาษาอังกฤษต้องมีกริยา (is) เสมอ ไม่สามารถเชื่อมประธานกับ Adjective โดยไม่มี Linking Verb แบบภาษาไทย',
      },
      {
        incorrect: 'A good teacher was become by him.',
        corrected: 'He became a good teacher.',
        whyTh: 'become เป็น linking verb ไม่มีกรรม จึงไม่สามารถเปลี่ยนเป็น Passive Voice ได้',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "She is happy." คำว่า "happy" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'Direct Object (O)' },
          { id: 'B', text: 'Subject Complement (SC)' },
          { id: 'C', text: 'Adverbial (A)' },
          { id: 'D', text: 'Indirect Object (IO)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'happy ขยาย/บอกสภาพของประธาน She หลัง linking verb is จึงเป็น Subject Complement',
        hints: ['happy บอกคุณสมบัติของใครในประโยค?'],
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "Your idea sounds ___."',
        options: [
          { id: 'A', text: 'great' },
          { id: 'B', text: 'greatly' },
          { id: 'C', text: 'greatness' },
          { id: 'D', text: 'greatly to' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'sound เป็น linking verb จึงต้องตามด้วย Adjective (great)',
        hints: ['หลัง linking verb ใช้ Adjective'],
      },
      {
        promptTh: 'ประโยคใดเป็นโครงสร้าง SVC?',
        options: [
          { id: 'A', text: 'He became an engineer.' },
          { id: 'B', text: 'He hired an engineer.' },
          { id: 'C', text: 'He talked to an engineer.' },
          { id: 'D', text: 'An engineer arrived.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'He = an engineer เชื่อมด้วย linking verb became',
        hints: ['ลองแทนกริยาด้วยเครื่องหมาย = (He = an engineer)'],
      },
      {
        promptTh: 'แก้ประโยคผิดให้มี Linking Verb ครบถ้วน: "My brother ___ tall." (ใช้รูปปัจจุบัน)',
        type: 'fill_blank',
        acceptedAnswers: ['is', 'looks', 'seems', 'appears'],
        explanationTh: 'ภาษาอังกฤษต้องมี linking verb เช่น is, looks, seems หน้า Adjective tall',
        hints: ['เติม is หรือกริยาเชื่อมเอกพจน์ปัจจุบัน 1 คำ'],
      },
      {
        promptTh: 'ประโยคใดที่คำว่า "looked" ถูกใช้เป็น Linking Verb (SVC)?',
        options: [
          { id: 'A', text: 'The sky looked dark.' },
          { id: 'B', text: 'She looked at the sky.' },
          { id: 'C', text: 'He looked carefully for his keys.' },
          { id: 'D', text: 'They looked up the word.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'The sky looked dark. = ท้องฟ้าดูมืด (dark เป็น Adjective ขยาย sky)',
        hints: ['เลือกข้อที่ looked ตามด้วย Adjective บอกสภาพของประธาน'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้รูปคำหลัง Linking Verb ถูกต้อง?',
        options: [
          { id: 'A', text: 'This coffee smells wonderful.' },
          { id: 'B', text: 'This coffee smells wonderfully.' },
          { id: 'C', text: 'This coffee is smell wonderful.' },
          { id: 'D', text: 'This coffee smelling wonderful.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'smells เป็น linking verb ใช้คู่กับ Adjective wonderful',
      },
      {
        promptTh: 'เปรียบเทียบ: ข้อใดเป็น SVC และข้อใดเป็น SVO?',
        options: [
          { id: 'A', text: 'She is a doctor. (SVC) / She saw a doctor. (SVO)' },
          { id: 'B', text: 'She saw a doctor. (SVC) / She is a doctor. (SVO)' },
          { id: 'C', text: 'ทั้งสองประโยคเป็น SVO' },
          { id: 'D', text: 'ทั้งสองประโยคเป็น SVC' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'is เชื่อม She = a doctor (SVC) ส่วน saw มีกรรมถูกมองคือ a doctor (SVO)',
      },
      {
        promptTh: 'เลือกประโยคที่มี Subject Complement เป็น Noun Phrase',
        options: [
          { id: 'A', text: 'Nadia remained calm.' },
          { id: 'B', text: 'Nadia became a pilot.' },
          { id: 'C', text: 'Nadia lives in Phuket.' },
          { id: 'D', text: 'Nadia flew a plane.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'a pilot เป็น Noun Phrase ที่ทำหน้าที่ SC หลัง linking verb became',
      },
      {
        promptTh: 'เติม Adjective ที่เหมาะสม: "After the long walk, everyone felt ___."',
        type: 'fill_blank',
        acceptedAnswers: ['tired', 'exhausted', 'hungry', 'thirsty', 'happy', 'good'],
        explanationTh: 'felt เป็น linking verb ตามด้วย Adjective เช่น tired หรือ exhausted',
      },
      {
        promptTh: 'ข้อใด "ไม่ใช่" โครงสร้าง SVC?',
        options: [
          { id: 'A', text: 'The milk turned sour.' },
          { id: 'B', text: 'He grew impatient.' },
          { id: 'C', text: 'She is in the kitchen.' },
          { id: 'D', text: 'They look cheerful.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'in the kitchen บอกสถานที่หลัง is จึงเป็น SVA ไม่ใช่ SVC',
      },
      {
        promptTh: 'เหตุใดประโยค "*I am agree with you." จึงผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'agree เป็นกริยาแท้ ไม่ใช่ Adjective จึงไม่ต้องใส่ am ด้านหน้า' },
          { id: 'B', text: 'agree ต้องใช้กับ is เสมอ' },
          { id: 'C', text: 'agree เป็นคำนาม' },
          { id: 'D', text: 'with you ต้องอยู่หน้า agree' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'agree เป็น Verb (I agree with you.) ไม่ใช่ Adjective',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดวิเคราะห์หน้าที่ของ "a leader" ใน "He became a leader." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Subject Complement (SC) เพราะระบุบทบาทของประธาน He' },
          { id: 'B', text: 'Direct Object (O) เพราะเป็นคำนามหลังกริยา' },
          { id: 'C', text: 'Indirect Object (IO) เพราะเป็นคน' },
          { id: 'D', text: 'Adverbial (A) เพราะบอกลักษณะ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'became เป็น linking verb และ He = a leader ดังนั้น a leader คือ SC',
        distractorExplanations: {
          B: 'คำนามหลัง linking verb ไม่ใช่กรรม และผันเป็น Passive ไม่ได้',
          C: 'IO ใช้กับกริยาให้/ส่งที่มีกรรมสองตัว',
          D: 'a leader ระบุตัวตนของประธาน ไม่ใช่ส่วนขยายกริยา',
        },
      },
      {
        promptTh: 'ข้อใดใช้โครงสร้าง SVC ถูกต้องสมบูรณ์?',
        options: [
          { id: 'A', text: 'The weather remained cold all week.' },
          { id: 'B', text: 'The weather remained coldly all week.' },
          { id: 'C', text: 'The weather cold all week.' },
          { id: 'D', text: 'Cold was remained by the weather.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'remained เป็น linking verb ตามด้วย Adjective (cold) เป็น SC และ all week เป็น optional A',
        distractorExplanations: {
          B: 'coldly เป็น Adverb ใช้เป็น SC หลัง linking verb ไม่ได้',
          C: 'ประโยคขาดกริยาหลัก (linking verb)',
          D: 'remain เป็น linking verb ทำเป็น Passive ไม่ได้',
        },
      },
      {
        promptTh: 'คู่ประโยคใดแสดงความต่างระหว่าง "Linking Verb (SVC)" กับ "Transitive Verb (SVO)" ได้ชัดเจนที่สุด?',
        options: [
          { id: 'A', text: 'She grew tired. (SVC) vs. She grew tomatoes. (SVO)' },
          { id: 'B', text: 'She slept well. (SVC) vs. She ran fast. (SVO)' },
          { id: 'C', text: 'She is here. (SVC) vs. She lives here. (SVO)' },
          { id: 'D', text: 'She gave me a pen. (SVC) vs. She made me sad. (SVO)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'grew tired = กลายเป็นเหนื่อย (SVC) ส่วน grew tomatoes = ปลูกมะเขือเทศ (SVO)',
        distractorExplanations: {
          B: 'ทั้งสองประโยคเป็น SV + optional A',
          C: 'ทั้งสองประโยคเป็น SVA',
          D: 'ประโยคแรกเป็น S V IO DO และประโยคหลังเป็น SVOC',
        },
      },
      {
        promptTh: 'ในประโยค "The music sounded loud." คำว่า "loud" ขยายคำใดโดยตรง?',
        options: [
          { id: 'A', text: 'The music (Subject)' },
          { id: 'B', text: 'sounded (Verb) เพียงอย่างเดียว' },
          { id: 'C', text: 'ไม่มีคำถูกขยาย' },
          { id: 'D', text: 'ขยายประโยคถัดไป' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'loud เป็น Adjective ในตำแหน่ง SC ทำหน้าที่บอกคุณสมบัติของประธาน The music',
        distractorExplanations: {
          B: 'ถ้าขยายกริยาจะต้องใช้ Adverb แต่ใน SVC คำคุณศัพท์ขยายประธานผ่าน linking verb',
          C: 'Adjective ใน SC เชื่อมโยงกับประธานเสมอ',
          D: 'ไม่เกี่ยวข้องกับประโยคอื่น',
        },
      },
      {
        promptTh: 'ข้อใดเป็นข้อผิดพลาดที่เกิดจากการลืม Linking Verb?',
        options: [
          { id: 'A', text: 'The test very difficult.' },
          { id: 'B', text: 'The test was very difficult.' },
          { id: 'C', text: 'The test seemed difficult.' },
          { id: 'D', text: 'The test became more difficult.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ประโยค A ไม่มีคำกริยา (ขาด was/is) ระหว่างประธานและ AdjP',
        distractorExplanations: {
          B: 'มี was เป็น linking verb ถูกต้อง',
          C: 'มี seemed เป็น linking verb ถูกต้อง',
          D: 'มี became เป็น linking verb ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดเป็น SVC ทั้งหมด?',
        options: [
          { id: 'A', text: 'He is honest. / They became friends.' },
          { id: 'B', text: 'He is honest. / He lives in Tokyo.' },
          { id: 'C', text: 'They became friends. / They met friends.' },
          { id: 'D', text: 'Birds fly. / She looks happy.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'honest (AdjP) และ friends (NP) ต่างเป็น SC หลัง linking verb (is, became)',
        distractorExplanations: {
          B: 'He lives in Tokyo. เป็น SVA',
          C: 'They met friends. เป็น SVO',
          D: 'Birds fly. เป็น SV',
        },
      },
    ],
    summary: [
      'โครงสร้าง SVC ใช้ Linking Verb (เช่น be, become, seem, feel, look, taste) เชื่อมประธานกับ Subject Complement (SC)',
      'SC เป็นได้ทั้ง Adjective Phrase (happy) และ Noun Phrase (a teacher) และไม่สามารถผันเป็น Passive Voice ได้',
      'ห้ามใช้ Adverb (-ly) เป็น SC หลัง linking verb และห้ามละ linking verb หน้า Adjective',
    ],
    summaryEn: 'The SVC pattern connects a Subject via a linking verb to an Adjective or Noun Phrase complement; never omit the linking verb or use an adverb as SC.',
    relatedLessons: ['F-M03-L02', 'F-M03-L04', 'F-M03-L06'],
    nextLessonId: 'F-M03-L04',
  }),

  // ============================================================================
  // F-M03-L04: SVA Pattern (Subject + Verb + Obligatory Adverbial)
  // ============================================================================
  createFullLesson({
    id: 'F-M03-L04',
    titleEn: 'SVA Pattern: Subject + Verb + Obligatory Adverbial',
    titleTh: 'โครงสร้าง SVA: ประธาน + กริยา + ส่วนขยายจำเป็น',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M03-L01', 'F-M03-L03'],
    objectives: [
      {
        th: 'ระบุโครงสร้าง Subject + Verb + Obligatory Adverbial (SVA) ได้',
        en: 'Identify the Subject + Verb + Obligatory Adverbial (SVA) clause pattern.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายได้ว่าเหตุใด A ใน SVA จึงเป็นองค์ประกอบจำเป็นที่ผูกกับ valency ของกริยา ต่างจาก optional adverbial ใน SV',
        en: 'Explain why A in SVA is an obligatory element tied to verb valency, unlike optional adverbials in SV.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ Prepositional Phrase หรือ Adverb ที่เหมาะสมกับกริยา SVA เช่น live, stay, be, last ได้ถูกต้อง',
        en: 'Use appropriate prepositional phrases or adverbs with SVA verbs such as live, stay, be, and last.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'โครงสร้าง SVA คือประโยคที่กริยาบังคับให้ต้องมีส่วนขยายบอกสถานที่ ทิศทาง หรือระยะเวลา (Obligatory Adverbial: A) เพื่อให้ความหมายของกริยาสมบูรณ์ เช่น "He lives in Bangkok."',
      en: 'The SVA pattern occurs when a verb requires an obligatory Adverbial (A)—typically expressing location, direction, or duration—to complete its valency, as in "He lives in Bangkok."',
      altNoteTh: 'A ในกรอบ 7 patterns หมายถึงองค์ประกอบที่ผูกกับ valency ของกริยา ไม่ใช่ส่วนขยายทั่วไปที่ตัดทิ้งได้',
    },
    concepts: [
      {
        headingTh: 'Verb Valency: กริยาที่บังคับต้องมี Adverbial',
        explanationTh: 'กริยาอย่าง live (อาศัยอยู่), reside, be (อยู่ที่/เกิดขึ้นเวลา), stay (พักอยู่ที่), last (กินเวลา) หากตัดส่วนบอกสถานที่หรือเวลาออก เช่น "*He lives." (ในความหมายอาศัยอยู่ที่ไหน) หรือ "*The meeting is." ประโยคจะขาดข้อมูลจำเป็นตามโครงสร้างของกริยา',
        whyItMattersTh: 'ช่วยให้ผู้เรียนแยก "SV + optional A" (เช่น Birds fly every day.) ออกจาก "SVA" (เช่น He lives in Bangkok.) ได้อย่างมีหลักการ',
      },
      {
        headingTh: 'รูปของ A ใน SVA มักเป็น PP หรือ AdvP',
        explanationTh: 'ส่วน A ในโครงสร้าง SVA ส่วนใหญ่เป็น Prepositional Phrase (เช่น in Bangkok, on the desk, for two hours) หรือ Adverb (เช่น here, there, upstairs, abroad) ไม่ใช่ Noun Phrase โดดๆ',
        whyItMattersTh: 'ป้องกันข้อผิดพลาดจากการเอาชื่อสถานที่มาต่อหลัง live หรือ be โดยตรง เช่น *He lives Bangkok.',
      },
    ],
    rules: [
      {
        ruleTh: 'กริยากลุ่ม SVA (เช่น be [อยู่ที่], live, stay, remain [อยู่ที่], last, go [มุ่งหน้าไปยัง]) ต้องมี Adverbial (PP หรือ AdvP) ต่อท้ายจึงจะสมบูรณ์',
        scopeTh: 'ใช้เมื่อกริยาต้องการข้อมูลสถานที่ ทิศทาง หรือระยะเวลา',
      },
      {
        ruleTh: 'เมื่อใช้กริยา live, stay, be กับชื่อสถานที่ ให้ใช้บุพบท (in, at, on) เว้นแต่เป็นคำวิเศษณ์บอกสถานที่โดยเฉพาะ (here, there, home, abroad)',
        scopeTh: 'เช่น live in Bangkok แต่ live here / stay home',
      },
    ],
    patterns: [
      {
        formula: 'S + V + A(obligatory: PP / AdvP)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน' },
          { symbol: 'V', meaningTh: 'กริยาที่ต้องการ Adverbial (เช่น be, live, stay, last)' },
          { symbol: 'A', meaningTh: 'Adverbial จำเป็น (บอกสถานที่ ทิศทาง หรือระยะเวลา)' },
        ],
        usageNoteTh: 'ทดสอบความจำเป็นของ A ด้วยการลองลบออก: ถ้าประโยคฟังดูขาดความหมายหลัก แสดงว่า A เป็นองค์ประกอบจำเป็น (SVA)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'He lives in Bangkok.',
        translationTh: 'เขาอาศัยอยู่ในกรุงเทพฯ',
        analysisTh: 'live (อาศัยอยู่) บังคับต้องมีสถานที่ในบริบทนี้ จึงเป็น SVA โดยมี in Bangkok (PP) เป็น A',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'lives', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'Bangkok', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'easy',
        sentence: 'The keys are here.',
        translationTh: 'กุญแจอยู่ที่นี่',
        analysisTh: 'be ในความหมาย "อยู่ที่" บังคับต้องมี A (here เป็น AdvP)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'keys', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'here', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Our class lasts for two hours.',
        translationTh: 'คาบเรียนของเรากินเวลาสองชั่วโมง',
        analysisTh: 'last (กินเวลา) ต้องการส่วนบอกระยะเวลา (for two hours) มาเติมเต็มโครงสร้าง',
        tokens: [
          { text: 'Our', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'class', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'lasts', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'hours', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She stayed at home.',
        translationTh: 'เธออยู่บ้าน',
        analysisTh: 'stayed (พักอยู่/อยู่ต่อ) ใช้ร่วมกับ PP (at home) หรือ Adv (home)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'stayed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'home', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The museum is near the central station.',
        translationTh: 'พิพิธภัณฑ์อยู่ใกล้สถานีกลาง',
        analysisTh: 'is บอกตำแหน่งที่ตั้ง จึงต้องมี PP (near the central station) เป็น obligatory A',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'museum', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'near', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'central', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'station', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างต้นไม้แบบย่อของประโยค SVA',
      sentence: 'He lives in Bangkok.',
      translationTh: 'เขาอาศัยอยู่ในกรุงเทพฯ',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron He]] [VP [V lives] [PP [P in] [NP [N Bangkok]]]]]',
    },
    comparisons: [
      {
        structureA: 'SVA (Obligatory A)',
        structureB: 'SV + (Optional A)',
        differenceTh: 'ใน SVA กริยาต้องการ A จึงตัดออกไม่ได้ (*He is. / *He lives. ในความหมายอาศัย) แต่ใน SV ส่วนขยาย A ตัดออกได้โดยประโยคยังสมบูรณ์ (Birds fly.)',
        exampleA: 'He lives in Bangkok.',
        exampleB: 'Birds fly every day.',
      },
      {
        structureA: 'SVA (be + Location)',
        structureB: 'SVC (be + Quality/Identity)',
        differenceTh: 'be + สถานที่/เวลา เป็น SVA แต่ be + Adjective/Noun ระบุคุณสมบัติ/ตัวตน เป็น SVC',
        exampleA: 'She is in the library. (SVA)',
        exampleB: 'She is smart. (SVC)',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา live ในความหมาย "มีชีวิตอยู่" เป็น SV',
        detailTh: 'หาก live ไม่ได้แปลว่า "อาศัยอยู่ที่..." แต่แปลว่า "ยังมีชีวิตอยู่" เช่น "He still lives." จะไม่ต้องการสถานที่และจัดเป็น SV',
        registerNoteTh: 'มักพบในบริบทวรรณกรรมหรือความหมายเชิงชีวภาพ',
        example: 'My grandmother lived to be ninety. / Long live the king. (SV sense)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He lives Bangkok.',
        corrected: 'He lives in Bangkok.',
        whyTh: 'Bangkok เป็นคำนามชื่อเมือง ต้องมีบุพบท in นำหน้าเพื่อทำหน้าที่เป็น Adverbial (PP)',
      },
      {
        incorrect: 'She stayed at here.',
        corrected: 'She stayed here.',
        whyTh: 'here และ there เป็น Adverb อยู่แล้ว ห้ามใส่บุพบท at/in นำหน้า',
      },
      {
        incorrect: 'The meeting is.',
        corrected: 'The meeting is in Room 204.',
        whyTh: 'กริยา be ในความหมาย "จัดขึ้น/อยู่ที่" ต้องมี Adverbial บอกสถานที่หรือเวลาต่อท้ายเสมอ',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ประโยคใดเป็นโครงสร้าง SVA?',
        options: [
          { id: 'A', text: 'He lives in Bangkok.' },
          { id: 'B', text: 'Birds fly every day.' },
          { id: 'C', text: 'She is happy.' },
          { id: 'D', text: 'I love English.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'He (S) + lives (V) + in Bangkok (obligatory A)',
        hints: ['มองหากริยาที่บังคับให้บอกสถานที่'],
      },
      {
        promptTh: 'เลือกประโยคที่ใช้คำบอกสถานที่หลัง "stayed" ได้ถูกต้อง',
        options: [
          { id: 'A', text: 'They stayed in there.' },
          { id: 'B', text: 'They stayed there.' },
          { id: 'C', text: 'They stayed at there.' },
          { id: 'D', text: 'They stayed Chiang Mai.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'there เป็น Adverb บอกสถานที่ ไม่ต้องมีบุพบทนำหน้า',
        hints: ['there ไม่ใช้คู่กับ in หรือ at'],
      },
      {
        promptTh: 'เติมบุพบทที่ถูกต้อง: "My aunt lives ___ Chiang Mai."',
        type: 'fill_blank',
        acceptedAnswers: ['in'],
        explanationTh: 'ใช้ in กับชื่อเมืองหรือจังหวัด',
        hints: ['ใช้บุพบทสำหรับเมือง (1 คำ)'],
      },
      {
        promptTh: 'เหตุใด "in the office" ใน "She is in the office." จึงจัดเป็น A (SVA) ไม่ใช่ SC (SVC)?',
        options: [
          { id: 'A', text: 'เพราะ in the office บอกตำแหน่ง/สถานที่ ไม่ใช่คุณสมบัติหรือตัวตนของ She' },
          { id: 'B', text: 'เพราะ in the office เป็นกรรมตรง' },
          { id: 'C', text: 'เพราะ is เป็นกริยาอกรรม' },
          { id: 'D', text: 'เพราะ office เป็นคำกริยา' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ส่วนบอกสถานที่/เวลาหลัง be จัดเป็น Adverbial (SVA)',
        hints: ['ลองแยกความหมายระหว่าง "เป็นใคร/เป็นอย่างไร" กับ "อยู่ที่ไหน"'],
      },
      {
        promptTh: 'ข้อใดเป็น A แบบบังคับ (obligatory) ไม่ใช่ optional?',
        options: [
          { id: 'A', text: 'The concert lasted for three hours.' },
          { id: 'B', text: 'She sang for three hours.' },
          { id: 'C', text: 'He slept for three hours.' },
          { id: 'D', text: 'They danced for three hours.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'last (กินเวลา) บังคับต้องบอกระยะเวลา ส่วน sang, slept, danced ละ for three hours ได้',
        hints: ['ลองตัด "for three hours" ออกแล้วดูว่าประโยคไหนไม่สมบูรณ์'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์สำหรับ SVA',
        options: [
          { id: 'A', text: 'The post office is across the street.' },
          { id: 'B', text: 'The post office across the street.' },
          { id: 'C', text: 'The post office lives across the street.' },
          { id: 'D', text: 'The post office is.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'The post office (S) + is (V) + across the street (A)',
      },
      {
        promptTh: 'ข้อใดใช้ SVA กับ Adverb ที่ถูกต้องโดยไม่ต้องมีบุพบท?',
        options: [
          { id: 'A', text: 'He went abroad last year.' },
          { id: 'B', text: 'He went to abroad last year.' },
          { id: 'C', text: 'He lives in abroad.' },
          { id: 'D', text: 'He stayed at abroad.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'abroad เป็น Adverb อยู่แล้ว ไม่ใช้ to/in/at นำหน้า',
      },
      {
        promptTh: 'ประโยคใดเป็น "SV + optional A" (ไม่ใช่ SVA)?',
        options: [
          { id: 'A', text: 'The children played in the yard.' },
          { id: 'B', text: 'The children are in the yard.' },
          { id: 'C', text: 'The children live in this town.' },
          { id: 'D', text: 'The children stayed at a hotel.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'played สมบูรณ์ได้โดยไม่ต้องมีสถานที่ (The children played.) จึงเป็น SV + optional A',
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: "The exam will last ___ two hours."',
        type: 'fill_blank',
        acceptedAnswers: ['for', 'about', 'around', 'nearly'],
        explanationTh: 'สามารถใช้ for two hours (หรือ about/around two hours) เพื่อบอกระยะเวลา',
      },
      {
        promptTh: 'ในประโยค "My cousin resides in London." คำว่า "in London" เป็นวลีชนิดใดและทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'PP ทำหน้าที่ Adverbial (A)' },
          { id: 'B', text: 'NP ทำหน้าที่ Direct Object (O)' },
          { id: 'C', text: 'AdjP ทำหน้าที่ Subject Complement (SC)' },
          { id: 'D', text: 'VP ทำหน้าที่ Verb (V)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'in London เป็น Prepositional Phrase ทำหน้าที่ Adverbial จำเป็นของกริยา resides',
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'They live in Thailand.' },
          { id: 'B', text: 'They live Thailand.' },
          { id: 'C', text: 'They live near the river.' },
          { id: 'D', text: 'They live here.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'live ต้องมีบุพบท (in) หน้าชื่อประเทศ Thailand',
      },
    ],
    assessment: [
      {
        promptTh: 'เหตุใด "Birds fly every day." จึงเป็น SV + (A) แต่ "He lives in Bangkok." จึงเป็น SVA?',
        options: [
          { id: 'A', text: 'เพราะ live ต้องการสถานที่ตาม valency ของกริยา ส่วน fly สมบูรณ์ได้โดยไม่ต้องมี every day' },
          { id: 'B', text: 'เพราะ every day เป็นกรรม ส่วน in Bangkok ไม่ใช่กรรม' },
          { id: 'C', text: 'เพราะ Bangkok เป็นคำนามเฉพาะ ส่วน day ไม่ใช่' },
          { id: 'D', text: 'เพราะ fly เป็น linking verb ส่วน live ไม่ใช่' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'โครงสร้าง SVA เกิดจากกริยาที่บังคับให้มี Adverbial เพื่อความสมบูรณ์ของประโยค',
        distractorExplanations: {
          B: 'ทั้ง every day และ in Bangkok ต่างเป็น Adverbial ไม่ใช่กรรม',
          C: 'ความเป็นคำนามเฉพาะไม่เกี่ยวข้องกับการเป็น SVA หรือ SV',
          D: 'ทั้ง fly และ live ในที่นี้ไม่ใช่ linking verb',
        },
      },
      {
        promptTh: 'ข้อใดต่อไปนี้เป็นโครงสร้าง SVA ทั้งคู่?',
        options: [
          { id: 'A', text: 'The books are on the shelf. / My friend lives in Chiang Mai.' },
          { id: 'B', text: 'The books are heavy. / My friend lives in Chiang Mai.' },
          { id: 'C', text: 'The books fell down. / My friend bought a house.' },
          { id: 'D', text: 'She is a nurse. / She works hard.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้ง are on the shelf และ lives in Chiang Mai มี A ที่จำเป็นต่อกริยา',
        distractorExplanations: {
          B: 'The books are heavy. เป็น SVC',
          C: 'My friend bought a house. เป็น SVO',
          D: 'She is a nurse. เป็น SVC และ She works hard. เป็น SV + optional A',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Adverbial บอกสถานที่ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'She stayed here, while her brother lived in Phuket.' },
          { id: 'B', text: 'She stayed at here, while her brother lived Phuket.' },
          { id: 'C', text: 'She stayed in here, while her brother lived at Phuket.' },
          { id: 'D', text: 'She stayed to here, while her brother lived on Phuket.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'here ไม่ใช้บุพบทนำหน้า ส่วนเมือง/จังหวัด (Phuket) ใช้ in',
        distractorExplanations: {
          B: 'at here ผิด และ lived Phuket ขาด in',
          C: 'in here ไม่ใช่รูปแบบมาตรฐานสำหรับ stay here',
          D: 'to here และ on Phuket ไม่ถูกต้องในบริบทการอยู่อาศัย',
        },
      },
      {
        promptTh: 'ในประโยค "The conference will be at 9 a.m." โครงสร้างประโยคคือข้อใด?',
        options: [
          { id: 'A', text: 'SVA' },
          { id: 'B', text: 'SVC' },
          { id: 'C', text: 'SVO' },
          { id: 'D', text: 'SV' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'will be ตามด้วย PP บอกเวลา (at 9 a.m.) ที่จำเป็นต่อประโยค จึงเป็น SVA',
        distractorExplanations: {
          B: 'at 9 a.m. บอกเวลา ไม่ได้ระบุคุณสมบัติหรือตัวตนของ conference',
          C: 'ไม่มีกรรมในประโยคนี้',
          D: 'ตัด at 9 a.m. ออกแล้วประโยคจะไม่สมบูรณ์',
        },
      },
      {
        promptTh: 'ข้อใดอธิบาย "A" ในโครงสร้าง 7 รูปแบบประโยคได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'Adverbial ที่จำเป็นต่อ valency ของกริยาใน SVA และ SVOA' },
          { id: 'B', text: 'Adjective ทุกคำที่วางหน้าคำนาม' },
          { id: 'C', text: 'คำขยายเสริมทุกชนิดที่ไม่สำคัญ' },
          { id: 'D', text: 'คำนามที่เป็นผู้รับผลโดยตรง' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ใน 7 core patterns สัญลักษณ์ A หมายถึง obligatory adverbial ที่กริยาต้องการ',
        distractorExplanations: {
          B: 'Adjective หน้าคำนามเป็น Modifier (M) ไม่ใช่ A',
          C: 'คำขยายที่ตัดได้เป็น optional adverbial ไม่ใช่แกนของ SVA/SVOA',
          D: 'คำนามผู้รับผลโดยตรงคือ Direct Object (O/DO)',
        },
      },
      {
        promptTh: 'หากต้องการเปลี่ยน "*They live London." ให้ถูกต้อง ต้องทำอย่างไร?',
        options: [
          { id: 'A', text: 'เติมบุพบท in หน้า London เป็น They live in London.' },
          { id: 'B', text: 'เติมคำว่า is หน้า live' },
          { id: 'C', text: 'เปลี่ยน live เป็น living' },
          { id: 'D', text: 'ย้าย London ไปหน้า They' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'London ต้องอยู่ในรูป PP (in London) เพื่อทำหน้าที่ Adverbial',
        distractorExplanations: {
          B: 'is live ผิดหลักไวยากรณ์ (กริยาแท้ซ้อนกัน)',
          C: 'living ไม่มีกริยาช่วยทำให้ประโยคไม่สมบูรณ์',
          D: 'การย้ายตำแหน่งไม่ทำให้โครงสร้าง SVA ถูกต้อง',
        },
      },
    ],
    summary: [
      'โครงสร้าง SVA ประกอบด้วย Subject + Verb + Obligatory Adverbial ซึ่งผูกกับ valency ของกริยา (เช่น live, stay, be, last)',
      'A ใน SVA ตัดออกไม่ได้ ต่างจาก optional adverbial ใน SV + (A) อย่าง Birds fly every day.',
      'A มักอยู่ในรูป Prepositional Phrase (in Bangkok) หรือ Adverb (here, abroad) โดยห้ามใส่บุพบทหน้า here/there/abroad',
    ],
    summaryEn: 'The SVA pattern requires an obligatory Adverbial (PP or AdvP) tied to verb valency, unlike optional adverbials in SV.',
    relatedLessons: ['F-M03-L01', 'F-M03-L03', 'F-M03-L07'],
    nextLessonId: 'F-M03-L05',
  }),

  // ============================================================================
  // F-M03-L05: S V IO DO Pattern (Ditransitive Verb + Indirect & Direct Object)
  // ============================================================================
  createFullLesson({
    id: 'F-M03-L05',
    titleEn: 'S V IO DO Pattern: Ditransitive Verbs',
    titleTh: 'โครงสร้าง S V IO DO: กริยากรรมคู่ (กรรมรอง + กรรมตรง)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 18,
    prerequisites: ['F-M03-L02'],
    objectives: [
      {
        th: 'ระบุ Indirect Object (IO) และ Direct Object (DO) ในประโยคกรรมคู่ได้',
        en: 'Identify Indirect Objects (IO) and Direct Objects (DO) in ditransitive clauses.',
        bloom: 'recognition',
      },
      {
        th: 'แปลงโครงสร้าง S V IO DO เป็นรูปแบบบุพบท S V DO + to/for + Recipient/Beneficiary ได้อย่างถูกต้อง',
        en: 'Alternate between S V IO DO and the prepositional S V DO + to/for + Recipient/Beneficiary pattern.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้บุพบท to หรือ for และหลีกเลี่ยงการใช้กรรมคู่ผิดกับกริยาอย่าง explain หรือ suggest ได้',
        en: 'Choose correctly between "to" and "for" and avoid invalid double-object usage with verbs like explain or suggest.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'โครงสร้าง S V IO DO คือประโยคที่ใช้กริยากรรมคู่ (Ditransitive Verb) ซึ่งต้องการกรรม 2 หน่วย คือ กรรมรอง (Indirect Object: IO ผู้รับ) ตามด้วยกรรมตรง (Direct Object: DO สิ่งที่ถูกส่งมอบหรือทำให้)',
      en: 'The S V IO DO pattern uses a ditransitive verb that takes two objects: an Indirect Object (IO, the recipient or beneficiary) followed by a Direct Object (DO, the thing transferred or made).',
      altNoteTh: 'โครงสร้างนี้มักสลับรูปแบบเป็น S + V + DO + to/for + NP ได้ (Dative Alternation) เช่น She gave a gift to me.',
    },
    concepts: [
      {
        headingTh: 'ลำดับ IO มาก่อน DO เสมอเมื่อไม่มีบุพบท',
        explanationTh: 'ใน "She gave me a gift." ผู้รับ (me = IO) จะอยู่ติดกริยา และสิ่งของ (a gift = DO) จะอยู่ถัดไป หากต้องการสลับเอาสิ่งของมาไว้หน้าผู้รับ ต้องใส่บุพบท to หรือ for คั่น เช่น "She gave a gift to me."',
        whyItMattersTh: 'หากพูดว่า "*She gave a gift me." จะผิดไวยากรณ์ทันที และเมื่อ DO เป็นสรรพนาม (เช่น it, them) ภาษาอังกฤษนิยมใช้แบบมีบุพบท เช่น "She gave it to me." มากกว่า',
      },
      {
        headingTh: 'การเลือกใช้ to กับ for ใน Dative Alternation',
        explanationTh: 'กริยากลุ่มส่งมอบ/สื่อสาร (give, send, lend, show, tell, teach) ใช้คู่กับ to ส่วนกริยากลุ่มทำให้/ซื้อให้เพื่อประโยชน์ (buy, make, cook, get, find) ใช้คู่กับ for เช่น "He bought a book for me."',
        whyItMattersTh: 'ช่วยให้แปลงประโยคและเขียนตอบคำถามไวยากรณ์ได้ถูกต้องทั้งสองแบบ',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้าง S V IO DO เรียงลำดับเป็น S + V + IO (ผู้รับ) + DO (สิ่งของ) โดยไม่มี to/for คั่นหน้า IO',
        scopeTh: 'ใช้ได้กับกริยากรรมคู่ เช่น give, send, offer, show, tell, teach, buy, make, cook',
      },
      {
        ruleTh: 'เมื่อย้ายผู้รับไปไว้หลัง DO ต้องใช้บุพบท to (กลุ่มส่งมอบ) หรือ for (กลุ่มทำให้/ซื้อให้)',
        scopeTh: 'เช่น gave me a gift <-> gave a gift to me; bought me a gift <-> bought a gift for me',
      },
    ],
    patterns: [
      {
        formula: 'S + V(ditransitive) + IO + DO',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน' },
          { symbol: 'V', meaningTh: 'กริยากรรมคู่ (Ditransitive Verb)' },
          { symbol: 'IO', meaningTh: 'กรรมรอง (ผู้รับ/ผู้ได้รับประโยชน์)' },
          { symbol: 'DO', meaningTh: 'กรรมตรง (สิ่งที่ถูกให้/ส่ง/ทำ)' },
        ],
        usageNoteTh: 'สามารถสลับเป็น S + V + DO + [PP: to/for + NP] ได้ (ในโครงสร้างสลับนั้น to/for + NP จัดเป็น Prepositional Object หรือ Adverbial ตามกรอบ)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She gave me a gift.',
        translationTh: 'เธอให้ของขวัญแก่ฉัน',
        analysisTh: 'me เป็น IO (ผู้รับ) และ a gift เป็น DO (สิ่งที่ให้)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'gave', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'gift', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO' },
        ],
      },
      {
        level: 'easy',
        sentence: 'He sent his friend an email.',
        translationTh: 'เขาส่งอีเมลให้เพื่อนของเขา',
        analysisTh: 'his friend (IO) + an email (DO) สลับเป็น sent an email to his friend ได้',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'sent', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'his', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'friend', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'IO' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'email', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Mom bought me a new coat.',
        translationTh: 'แม่ซื้อเสื้อโค้ทตัวใหม่ให้ฉัน',
        analysisTh: 'bought เป็นกริยากลุ่ม for: สามารถเขียนเป็น Mom bought a new coat for me.',
        tokens: [
          { text: 'Mom', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'coat', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The teacher showed the class a video.',
        translationTh: 'ครูเปิดวิดีโอให้นักเรียนทั้งห้องดู',
        analysisTh: 'the class เป็น IO และ a video เป็น DO',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'showed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'class', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'IO' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'video', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO' },
        ],
      },
      {
        level: 'hard',
        sentence: 'My uncle cooked us a delicious dinner.',
        translationTh: 'คุณลุงทำอาหารเย็นแสนอร่อยให้พวกเรากิน',
        analysisTh: 'us (IO) + a delicious dinner (DO) เมื่อแปลงเป็นแบบมีบุพบทจะใช้ for (cooked a delicious dinner for us)',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'uncle', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'cooked', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'us', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'delicious', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'dinner', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างต้นไม้แบบย่อของประโยค S V IO DO',
      sentence: 'She gave me a gift.',
      translationTh: 'เธอให้ของขวัญฉัน',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [V gave] [NP [Pron me]] [NP [Det a] [N gift]]]]',
    },
    comparisons: [
      {
        structureA: 'S V IO DO (Double Object)',
        structureB: 'S V DO + to/for + NP',
        differenceTh: 'แบบ IO DO วางผู้รับไว้หน้าสิ่งของโดยไม่มีบุพบท ส่วนแบบสลับวางสิ่งของไว้หน้าและใช้ to/for นำหน้าผู้รับ',
        exampleA: 'She gave me a gift.',
        exampleB: 'She gave a gift to me.',
      },
      {
        structureA: 'S V IO DO (two different entities)',
        structureB: 'SVOC (Object + Complement)',
        differenceTh: 'ใน S V IO DO คำนามสองตัว (me และ a gift) เป็นคนละสิ่งกัน (me != a gift) แต่ใน SVOC ส่วนหลังเป็นคุณสมบัติหรือบทบาทของกรรม (me = happy)',
        exampleA: 'She gave me a gift.',
        exampleB: 'She made me a star.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาอย่าง explain, suggest, describe, introduce ใช้โครงสร้าง S V IO DO ไม่ได้',
        detailTh: 'กริยาเหล่านี้รับกรรมคู่แบบไร้บุพบทไม่ได้ (ห้ามพูดว่า *explain me the rule หรือ *suggest me a book) ต้องใช้แบบมี to เสมอ: explain the rule to me / suggest a book to me',
        registerNoteTh: 'ข้อผิดพลาดยอดนิยมของผู้เรียนภาษาอังกฤษระดับต้น-กลาง',
        example: 'She explained the grammar rule to us. (ไม่ใช่ *She explained us the grammar rule.)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Please explain me this question.',
        corrected: 'Please explain this question to me.',
        whyTh: 'explain ไม่ใช้ในโครงสร้าง S V IO DO ต้องวาง DO ก่อนแล้วตามด้วย to + ผู้รับ',
      },
      {
        incorrect: 'He gave a book me.',
        corrected: 'He gave me a book.',
        whyTh: 'เมื่อไม่ใช้บุพบท to ต้องวาง IO (me) ไว้หน้า DO (a book) เสมอ',
      },
      {
        incorrect: 'She bought a pen to me.',
        corrected: 'She bought a pen for me.',
        whyTh: 'buy อยู่ในกลุ่มกริยาที่ทำเพื่อผู้อื่น จึงใช้บุพบท for (ไม่ใช่ to)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "She gave me a gift." คำใดคือ Indirect Object (IO)?',
        options: [
          { id: 'A', text: 'She' },
          { id: 'B', text: 'me' },
          { id: 'C', text: 'a gift' },
          { id: 'D', text: 'gave' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'me เป็นผู้รับของขวัญ จึงทำหน้าที่ Indirect Object (IO)',
        hints: ['IO คือผู้ที่ได้รับสิ่งของ'],
      },
      {
        promptTh: 'แปลงประโยค "He bought his sister a watch." เป็นแบบมีบุพบทได้อย่างไร?',
        options: [
          { id: 'A', text: 'He bought a watch for his sister.' },
          { id: 'B', text: 'He bought a watch to his sister.' },
          { id: 'C', text: 'He bought his sister to a watch.' },
          { id: 'D', text: 'He bought a watch with his sister.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กริยา buy ใช้คู่กับบุพบท for (ซื้อให้เพื่อประโยชน์ของใคร)',
        hints: ['buy ใช้คู่กับ to หรือ for?'],
      },
      {
        promptTh: 'เติมบุพบทที่ถูกต้อง: "Can you lend this pen ___ me?"',
        type: 'fill_blank',
        acceptedAnswers: ['to'],
        explanationTh: 'lend (ให้ยืม/ส่งต่อ) ใช้คู่กับบุพบท to',
        hints: ['lend เป็นกริยากลุ่มส่งมอบ เหมือน give และ send'],
      },
      {
        promptTh: 'ข้อใดใช้กริยา explain ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The teacher explained us the lesson.' },
          { id: 'B', text: 'The teacher explained the lesson to us.' },
          { id: 'C', text: 'The teacher explained to us.' },
          { id: 'D', text: 'The teacher explained the lesson for us.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'explain ต้องตามด้วย DO (the lesson) + to + ผู้รับ (to us)',
        hints: ['explain ไม่ใช้ในรูป S V IO DO'],
      },
      {
        promptTh: 'ประโยคใดเป็นโครงสร้าง S V IO DO?',
        options: [
          { id: 'A', text: 'They offered me a job.' },
          { id: 'B', text: 'They elected me president.' },
          { id: 'C', text: 'They saw me yesterday.' },
          { id: 'D', text: 'They made me angry.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'me (IO) และ a job (DO) เป็นคนละหน่วยกัน (ฉันได้รับงาน)',
        hints: ['เลือกข้อที่กรรมสองตัวไม่ได้เป็นสิ่งเดียวกันหรือเป็นคำคุณศัพท์'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่มีโครงสร้าง S V IO DO ถูกต้อง',
        options: [
          { id: 'A', text: 'My friend sent me a postcard.' },
          { id: 'B', text: 'My friend sent a postcard me.' },
          { id: 'C', text: 'My friend suggested me a movie.' },
          { id: 'D', text: 'My friend described me the place.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'sent ใช้ในโครงสร้าง S V IO DO ได้ และเรียง me (IO) ก่อน a postcard (DO)',
      },
      {
        promptTh: 'กริยาใดต่อไปนี้ใช้บุพบท "for" เมื่อแปลงจาก S V IO DO?',
        options: [
          { id: 'A', text: 'cook' },
          { id: 'B', text: 'send' },
          { id: 'C', text: 'teach' },
          { id: 'D', text: 'show' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'cook ใช้ for (cook dinner for someone) ส่วน send, teach, show ใช้ to',
      },
      {
        promptTh: 'ข้อใดแปลง "She taught the students math." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She taught math to the students.' },
          { id: 'B', text: 'She taught math for the students.' },
          { id: 'C', text: 'She taught to the students math.' },
          { id: 'D', text: 'She taught math the students.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'teach ใช้คู่กับ to ในรูปแบบสลับ: taught + DO + to + recipient',
      },
      {
        promptTh: 'เติมคำให้ประโยค S V IO DO สมบูรณ์: "Dad made ___ a wooden toy."',
        type: 'fill_blank',
        acceptedAnswers: ['me', 'us', 'him', 'her', 'them'],
        explanationTh: 'ต้องเติมสรรพนามรูปกรรม (IO) หน้า a wooden toy',
      },
      {
        promptTh: 'ในประโยค "I wrote him a long letter." คำว่า "a long letter" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'Direct Object (DO)' },
          { id: 'B', text: 'Indirect Object (IO)' },
          { id: 'C', text: 'Object Complement (OC)' },
          { id: 'D', text: 'Subject Complement (SC)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'a long letter เป็นสิ่งที่ถูกเขียนขึ้น (DO) ส่วน him คือผู้รับ (IO)',
      },
      {
        promptTh: 'ประโยคใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'She gave it to me.' },
          { id: 'B', text: 'She gave me a pen.' },
          { id: 'C', text: 'He suggested a good café to us.' },
          { id: 'D', text: 'He suggested us a good café.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'suggest ใช้รูป S V IO DO ไม่ได้ ต้องเป็น suggested a good café to us',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้โครงสร้าง S V IO DO และรูปสลับบุพบทได้ถูกต้องทั้งคู่?',
        options: [
          { id: 'A', text: 'He gave me a book. / He gave a book to me.' },
          { id: 'B', text: 'He bought me a book. / He bought a book to me.' },
          { id: 'C', text: 'He explained me the rule. / He explained the rule to me.' },
          { id: 'D', text: 'He gave a book me. / He gave to me a book.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'give ใช้กับ S V IO DO และสลับเป็น DO + to + IO ได้ถูกต้อง',
        distractorExplanations: {
          B: 'buy ต้องใช้บุพบท for (bought a book for me)',
          C: 'explain ใช้รูป S V IO DO ไม่ได้',
          D: 'ลำดับคำใน He gave a book me. ผิดไวยากรณ์',
        },
      },
      {
        promptTh: 'ประโยคใดใช้กริยาที่มีข้อจำกัด (ห้ามใช้ S V IO DO) ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She described the painting to the visitors.' },
          { id: 'B', text: 'She described the visitors the painting.' },
          { id: 'C', text: 'She suggested me the new restaurant.' },
          { id: 'D', text: 'She explained us the homework.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'describe, suggest, explain ต้องใช้โครงสร้าง S V DO + to + NP เสมอ',
        distractorExplanations: {
          B: 'describe ไม่รับ IO + DO โดยตรง',
          C: 'suggest ไม่รับ IO + DO โดยตรง',
          D: 'explain ไม่รับ IO + DO โดยตรง',
        },
      },
      {
        promptTh: 'ข้อใดแยกความแตกต่างระหว่าง "S V IO DO" กับ "SVOC" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'ใน S V IO DO กรรมทั้งสองเป็นคนละสิ่งกัน แต่ใน SVOC ส่วนหลังขยายหรือระบุตัวตนของกรรม' },
          { id: 'B', text: 'S V IO DO มีกรรม 1 ตัว ส่วน SVOC มีกรรม 2 ตัว' },
          { id: 'C', text: 'S V IO DO ใช้กับกริยา be เท่านั้น' },
          { id: 'D', text: 'SVOC แปลงเป็น to/for ได้เสมอ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'She gave me a gift (me != a gift) เป็น IO+DO; They made me happy (me = happy) เป็น O+OC',
        distractorExplanations: {
          B: 'S V IO DO มีกรรม 2 หน่วย ส่วน SVOC มีกรรม 1 หน่วย + ส่วนเติมเต็มกรรม 1 หน่วย',
          C: 'be ไม่ใช่กริยากรรมคู่',
          D: 'SVOC ไม่สามารถแปลงเป็น to/for แบบ IO+DO ได้',
        },
      },
      {
        promptTh: 'ในประโยค "My dad made me a sandwich." ถ้าแปลงเป็นแบบมีบุพบท ข้อใดถูกต้อง?',
        options: [
          { id: 'A', text: 'My dad made a sandwich for me.' },
          { id: 'B', text: 'My dad made a sandwich to me.' },
          { id: 'C', text: 'My dad made me for a sandwich.' },
          { id: 'D', text: 'My dad made a sandwich by me.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'make (ทำสิ่งของให้ใคร) ใช้บุพบท for',
        distractorExplanations: {
          B: 'make ในความหมายสร้าง/ทำให้ ใช้ for ไม่ใช่ to',
          C: 'ลำดับของ DO และผู้รับสลับผิด',
          D: 'by me แปลว่าทำโดยฉัน ซึ่งเปลี่ยนความหมายเป็น Passive',
        },
      },
      {
        promptTh: 'ข้อใดวิเคราะห์ประโยค "The guide showed us the temple." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'S (The guide) + V (showed) + IO (us) + DO (the temple)' },
          { id: 'B', text: 'S (The guide) + V (showed) + O (us) + OC (the temple)' },
          { id: 'C', text: 'S (The guide) + V (showed) + O (us) + A (the temple)' },
          { id: 'D', text: 'S (The guide) + V (showed) + SC (us the temple)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'us เป็นผู้รับชม (IO) และ the temple เป็นสิ่งที่ถูกแสดงให้ดู (DO)',
        distractorExplanations: {
          B: 'us ไม่ได้กลายเป็น the temple จึงไม่ใช่ O + OC',
          C: 'the temple เป็นนามวลีกรรมตรง ไม่ใช่ Adverbial บอกสถานที่',
          D: 'showed ไม่ใช่ linking verb',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "show" ในโครงสร้าง S V IO DO ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Please show me your ticket.' },
          { id: 'B', text: 'Please show your ticket me.' },
          { id: 'C', text: 'Please show to me your ticket.' },
          { id: 'D', text: 'Please show me for your ticket.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'show + IO (me) + DO (your ticket) เรียงลำดับถูกต้อง',
        distractorExplanations: {
          B: 'ห้ามวาง DO ก่อน IO โดยไม่มีบุพบท to',
          C: 'เมื่อมี to ต้องวาง your ticket ก่อน to me',
          D: 'show ไม่ใช้ for กับ DO',
        },
      },
    ],
    summary: [
      'โครงสร้าง S V IO DO ใช้กับกริยากรรมคู่ โดยวาง IO (ผู้รับ) ไว้หน้า DO (สิ่งของ) เสมอ',
      'สามารถสลับเป็น S + V + DO + to/for + ผู้รับ ได้ โดยใช้ to กับกลุ่มส่งมอบ (give, send) และ for กับกลุ่มทำให้ (buy, make, cook)',
      'กริยาอย่าง explain, suggest, describe ห้ามใช้รูป S V IO DO ต้องใช้ DO + to + ผู้รับ เสมอ',
    ],
    summaryEn: 'Ditransitive verbs follow S + V + IO + DO and alternate with S + V + DO + to/for + NP, except verbs like explain and suggest.',
    relatedLessons: ['F-M03-L02', 'F-M03-L06'],
    nextLessonId: 'F-M03-L06',
  }),

  // ============================================================================
  // F-M03-L06: SVOC Pattern (Subject + Complex Transitive Verb + Object + OC)
  // ============================================================================
  createFullLesson({
    id: 'F-M03-L06',
    titleEn: 'SVOC Pattern: Object + Object Complement',
    titleTh: 'โครงสร้าง SVOC: ประธาน + กริยา + กรรม + ส่วนเติมเต็มกรรม',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 18,
    prerequisites: ['F-M03-L03', 'F-M03-L05'],
    objectives: [
      {
        th: 'ระบุ Subject, Verb, Object และ Object Complement (SVOC) ในประโยคได้',
        en: 'Identify Subject, Verb, Object, and Object Complement (OC) in SVOC clauses.',
        bloom: 'recognition',
      },
      {
        th: 'แยกความแตกต่างระหว่าง SVOC (O + OC) กับ S V IO DO (IO + DO) ได้อย่างชัดเจน',
        en: 'Distinguish SVOC (O + OC) from ditransitive S V IO DO clauses.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ Adjective หรือ Noun Phrase เป็น Object Complement หลังกริยาอย่าง make, call, name, keep, find ได้ถูกต้อง',
        en: 'Use adjective or noun phrases accurately as Object Complements after verbs like make, call, name, keep, and find.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'โครงสร้าง SVOC คือประโยคที่ประกอบด้วยประธาน (S), กริยา (Complex Transitive Verb: V), กรรม (O) และส่วนเติมเต็มกรรม (Object Complement: OC) ซึ่งทำหน้าที่อธิบายสภาพหรือระบุตำแหน่ง/ชื่อของกรรม (O)',
      en: 'The SVOC pattern consists of a Subject (S), a complex transitive Verb (V), a Direct Object (O), and an Object Complement (OC) that describes or renames the object.',
      altNoteTh: 'ความสัมพันธ์ระหว่าง O และ OC เหมือนประโยค SVC ย่อยๆ เช่น ใน "They made me happy." มีนัยว่า "I became happy."',
    },
    concepts: [
      {
        headingTh: 'O = OC (ทดสอบด้วย Linking Verb ในใจ)',
        explanationTh: 'ในประโยค "They made me happy." หรือ "They elected her president." ส่วนหลัง (happy, president) ขยายหรือระบุตัวตนของกรรม (me, her) ไม่ใช่สิ่งของอีกชิ้นที่ถูกส่งให้กรรม ดังนั้นลองทดสอบได้ว่า "me -> happy" หรือ "her = president"',
        whyItMattersTh: 'เป็นกุญแจสำคัญในการแยก SVOC ออกจาก S V IO DO โดยเฉพาะเมื่อ OC เป็นคำนาม เช่น "They made him captain." (SVOC) vs "They made him a cake." (S V IO DO)',
      },
      {
        headingTh: 'OC ใช้ Adjective ไม่ใช่ Adverb',
        explanationTh: 'เมื่อต้องการบอกว่าการกระทำทำให้กรรมมีสภาพอย่างไร (เช่น keep the room clean, make me happy, paint the wall blue) ต้องใช้ Adjective เป็น OC ห้ามใช้ Adverb (-ly) เช่น *keep the room cleanly',
        whyItMattersTh: 'Adjective ในตำแหน่ง OC ขยายคำนามกรรม (room, me, wall) ไม่ได้ขยายกริยา',
      },
    ],
    rules: [
      {
        ruleTh: 'กริยาที่พบบ่อยใน SVOC ได้แก่ make, keep, leave, find, consider, call, name, elect, paint',
        scopeTh: 'ใช้ในรูปแบบ S + V + O + OC (โดย OC เป็น AdjP หรือ NP)',
      },
      {
        ruleTh: 'หาก OC เป็นคำคุณศัพท์ ต้องใช้รูป Adjective (เช่น happy, clean, open) และหากเป็นคำนามระบุตำแหน่งเฉพาะหนึ่งเดียว (เช่น president, captain) มักไม่ใส่ article',
        scopeTh: 'เช่น They elected him president. / Keep the door closed.',
      },
    ],
    patterns: [
      {
        formula: 'S + V + O + OC(AdjP / NP)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน' },
          { symbol: 'V', meaningTh: 'กริยาที่ต้องการทั้ง O และ OC (Complex Transitive)' },
          { symbol: 'O', meaningTh: 'กรรม (Object)' },
          { symbol: 'OC', meaningTh: 'ส่วนเติมเต็มกรรม (Adjective Phrase หรือ Noun Phrase)' },
        ],
        usageNoteTh: 'ทดสอบความต่างจาก IO+DO: ใน SVOC เรา "ไม่สามารถ" แปลงเป็น to/for ได้ (เช่น *They made happy to me. ผิด)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'They made me happy.',
        translationTh: 'พวกเขาทำให้ฉันมีความสุข',
        analysisTh: 'me (O) + happy (OC เป็น AdjP บอกสภาพของ me)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'made', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'happy', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'OC' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Please keep the room clean.',
        translationTh: 'กรุณารักษาห้องให้สะอาด',
        analysisTh: 'the room (O) + clean (OC เป็น AdjP ขยาย the room)',
        tokens: [
          { text: 'Please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำสุภาพ' },
          { text: 'keep', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'room', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'clean', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'OC' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We elected Lisa team leader.',
        translationTh: 'พวกเราเลือกริซ่าเป็นหัวหน้าทีม',
        analysisTh: 'team leader เป็น NP ทำหน้าที่ OC ระบุตำแหน่งของ Lisa (O)',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'elected', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'Lisa', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'team', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'leader', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'OC' },
        ],
      },
      {
        level: 'medium',
        sentence: 'I found the movie very boring.',
        translationTh: 'ฉันพบว่าหนังเรื่องนี้น่าเบื่อมาก',
        analysisTh: 'find ในความหมาย "รู้สึกว่า/พบว่า" ใช้ SVOC: the movie (O) + very boring (OC)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'found', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'movie', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'boring', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'OC' },
        ],
      },
      {
        level: 'hard',
        sentence: 'They painted the old fence bright white.',
        translationTh: 'พวกเขาทาสีรั้วเก่าเป็นสีขาวสว่าง',
        analysisTh: 'the old fence (O) + bright white (OC เป็น AdjP บอกสีที่เป็นผลลัพธ์)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'painted', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'old', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'fence', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'bright', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'white', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'OC' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างต้นไม้แบบย่อของประโยค SVOC',
      sentence: 'They made me happy.',
      translationTh: 'พวกเขาทำให้ฉันมีความสุข',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron They]] [VP [V made] [NP [Pron me]] [AdjP [Adj happy]]]]',
    },
    comparisons: [
      {
        structureA: 'SVOC (O + OC)',
        structureB: 'S V IO DO (IO + DO)',
        differenceTh: 'ใน SVOC กรรมกับส่วนเติมเต็มมีความสัมพันธ์แบบเป็นสิ่งเดียวกันหรือบอกสภาพของกรรม (him = captain) และแปลงเป็น to/for ไม่ได้ ส่วนใน IO+DO เป็นคนละสิ่งกัน (him != a cake) และแปลงเป็น for him ได้',
        exampleA: 'They made him captain. (SVOC)',
        exampleB: 'They made him a cake. (S V IO DO)',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา call, name, consider ไม่ต้องใส่ as หรือ to be ก่อน OC',
        detailTh: 'โดยทั่วไป "They named the baby Leo." หรือ "We call him Max." ใช้ NP เป็น OC ทันทีโดยไม่ใส่ as (ต่างจาก regard ... as)',
        registerNoteTh: 'consider ... (to be) สามารถใส่หรือไม่ใส่ to be ก็ได้ แต่ใน SVOC มาตรฐานนิยมไม่ใส่',
        example: 'They named their dog Milo. (ไม่ใช่ *They named their dog as Milo.)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The news made everyone sadly.',
        corrected: 'The news made everyone sad.',
        whyTh: 'หลัง everyone (O) ต้องใช้ Adjective (sad) เป็น OC ไม่ใช่ Adverb (sadly)',
      },
      {
        incorrect: 'They called him as a genius.',
        corrected: 'They called him a genius.',
        whyTh: 'กริยา call ตามด้วย O + OC ทันที ไม่ต้องใส่ as',
      },
      {
        incorrect: 'I found the book was easily.',
        corrected: 'I found the book easy.',
        whyTh: 'ในโครงสร้าง SVOC ใช้ Adjective (easy) เป็น OC ทันที ไม่ใช้ Adverb (easily)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "They made me happy." คำว่า "happy" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'Direct Object (DO)' },
          { id: 'B', text: 'Object Complement (OC)' },
          { id: 'C', text: 'Subject Complement (SC)' },
          { id: 'D', text: 'Adverbial (A)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'happy บอกสภาพของกรรม me จึงเป็น Object Complement (OC)',
        hints: ['happy ขยายประธาน They หรือขยายกรรม me?'],
      },
      {
        promptTh: 'ประโยคใดเป็นโครงสร้าง SVOC (ไม่ใช่ S V IO DO)?',
        options: [
          { id: 'A', text: 'They made him team captain.' },
          { id: 'B', text: 'They made him a sandwich.' },
          { id: 'C', text: 'They gave him a trophy.' },
          { id: 'D', text: 'They sent him a letter.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'him = team captain (ตำแหน่งของเขา) จึงเป็น O + OC',
        hints: ['ข้อไหนที่คำนามสองตัวหมายถึงคนคนเดียวกัน?'],
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "Coffee keeps me ___."',
        options: [
          { id: 'A', text: 'awake' },
          { id: 'B', text: 'awakenly' },
          { id: 'C', text: 'to awake' },
          { id: 'D', text: 'wakingly' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'awake เป็น Adjective ทำหน้าที่ OC บอกสภาพของ me',
        hints: ['keep + O + Adjective'],
      },
      {
        promptTh: 'เติม Adjective ที่ถูกต้อง: "Please leave the window ___."',
        type: 'fill_blank',
        acceptedAnswers: ['open', 'closed', 'shut'],
        explanationTh: 'leave + the window + Adjective (open/closed) เป็น SVOC',
        hints: ['เติมคำคุณศัพท์ที่บอกสภาพประตู/หน้าต่าง เช่น open หรือ closed'],
      },
      {
        promptTh: 'ข้อใดเป็นคู่ความหมายเดียวกันกับ "I found the exam difficult."?',
        options: [
          { id: 'A', text: 'I felt that the exam was difficult.' },
          { id: 'B', text: 'I found the exam in a difficult place.' },
          { id: 'C', text: 'I looked for the exam carefully.' },
          { id: 'D', text: 'The exam found me difficult.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'find + O + Adj (OC) มีความหมายว่า รู้สึก/พบว่า O มีลักษณะเป็น Adj',
        hints: ['ความสัมพันธ์ระหว่าง the exam กับ difficult คือ "the exam was difficult"'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่มีโครงสร้าง SVOC ถูกต้อง',
        options: [
          { id: 'A', text: 'She painted her bedroom blue.' },
          { id: 'B', text: 'She painted her bedroom bluely.' },
          { id: 'C', text: 'She painted blue her bedroom.' },
          { id: 'D', text: 'She painted her bedroom to blue.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'her bedroom (O) + blue (OC)',
      },
      {
        promptTh: 'เปรียบเทียบ: ข้อใดเป็น SVOC และข้อใดเป็น S V IO DO?',
        options: [
          { id: 'A', text: 'We called her a hero. (SVOC) / We bought her a gift. (S V IO DO)' },
          { id: 'B', text: 'We bought her a gift. (SVOC) / We called her a hero. (S V IO DO)' },
          { id: 'C', text: 'ทั้งสองประโยคเป็น SVOC' },
          { id: 'D', text: 'ทั้งสองประโยคเป็น S V IO DO' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'her = a hero (SVOC) ส่วน her != a gift (S V IO DO)',
      },
      {
        promptTh: 'ข้อใดใช้กริยา call ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Everyone calls him Andy.' },
          { id: 'B', text: 'Everyone calls him as Andy.' },
          { id: 'C', text: 'Everyone calls Andy to him.' },
          { id: 'D', text: 'Everyone calls him for Andy.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'call + O + OC ไม่ใช้ as, to หรือ for คั่น',
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: "The joke made the audience ___." (ใช้ Adjective)',
        type: 'fill_blank',
        acceptedAnswers: ['happy', 'excited', 'cheerful', 'glad'],
        explanationTh: 'ในโครงสร้าง SVOC ใช้ Adjective เช่น happy เป็น OC',
      },
      {
        promptTh: 'ประโยคใด "ไม่ใช่" โครงสร้าง SVOC?',
        options: [
          { id: 'A', text: 'The noise drove me crazy.' },
          { id: 'B', text: 'He kept the engine running.' },
          { id: 'C', text: 'She put the keys on the desk.' },
          { id: 'D', text: 'They consider him honest.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'She put the keys on the desk. เป็น SVOA เพราะ on the desk บอกสถานที่ ไม่ใช่คุณสมบัติของ keys',
      },
      {
        promptTh: 'ในประโยค "We named our cat Luna." คำว่า "Luna" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'Object Complement (OC)' },
          { id: 'B', text: 'Indirect Object (IO)' },
          { id: 'C', text: 'Direct Object (DO)' },
          { id: 'D', text: 'Subject Complement (SC)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Luna เป็นชื่อที่ตั้งให้กรรม (our cat) จึงเป็น Object Complement',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดวิเคราะห์โครงสร้างประโยค "They made him chairman." ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'SVOC เพราะ chairman ระบุตำแหน่งของกรรม him (him = chairman)' },
          { id: 'B', text: 'S V IO DO เพราะมีคำนาม/สรรพนาม 2 ตัวหลัง made' },
          { id: 'C', text: 'SVC เพราะ made เป็น linking verb' },
          { id: 'D', text: 'SVOA เพราะ chairman บอกสถานที่' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'him กับ chairman หมายถึงบุคคลเดียวกัน ดังนั้น him คือ O และ chairman คือ OC',
        distractorExplanations: {
          B: 'แม้มีนาม/สรรพนาม 2 หน่วย แต่ไม่ได้ส่งมอบสิ่งของ จึงไม่ใช่ IO + DO',
          C: 'made ในที่นี้มีกรรม (him) จึงเป็น complex transitive ไม่ใช่ linking verb',
          D: 'chairman เป็นคำนามระบุตำแหน่ง ไม่ใช่ Adverbial',
        },
      },
      {
        promptTh: 'ข้อใดใช้ไวยากรณ์ของโครงสร้าง SVOC ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Good habits keep your body healthy.' },
          { id: 'B', text: 'Good habits keep your body healthily.' },
          { id: 'C', text: 'Good habits keep healthy your body.' },
          { id: 'D', text: 'Good habits keep your body as healthy.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'keep + your body (O) + healthy (AdjP เป็น OC)',
        distractorExplanations: {
          B: 'healthily เป็น Adverb ใช้เป็น OC ขยาย your body ไม่ได้',
          C: 'ลำดับคำต้องวาง O ก่อน OC',
          D: 'keep ไม่ใช้ as ก่อน Adjective ในตำแหน่ง OC',
        },
      },
      {
        promptTh: 'ประโยคใดในตัวเลือกต่อไปนี้ที่มีโครงสร้างเหมือนกับ "They made me happy."?',
        options: [
          { id: 'A', text: 'We consider the plan realistic.' },
          { id: 'B', text: 'We sent the team a message.' },
          { id: 'C', text: 'We placed the box on the floor.' },
          { id: 'D', text: 'We became very excited.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'We (S) + consider (V) + the plan (O) + realistic (OC) เป็น SVOC',
        distractorExplanations: {
          B: 'เป็น S V IO DO',
          C: 'เป็น SVOA',
          D: 'เป็น SVC',
        },
      },
      {
        promptTh: 'เหตุใด "They made him a coat." จึงเป็น S V IO DO แต่ "They made him angry." จึงเป็น SVOC?',
        options: [
          { id: 'A', text: 'coat เป็นสิ่งของที่ทำให้เขา (คนละสิ่งกับ him) ส่วน angry เป็นสภาพของตัวเขาเอง' },
          { id: 'B', text: 'เพราะ coat เป็นคำนาม ส่วน angry เป็นคำนามไม่ได้' },
          { id: 'C', text: 'เพราะ made ในประโยคแรกเป็นอดีต ประโยคหลังเป็นปัจจุบัน' },
          { id: 'D', text: 'เพราะ him ในประโยคแรกเป็นประธาน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ความสัมพันธ์ระหว่างหน่วยหลังกริยาเป็นตัวกำหนดว่าเป็น IO+DO หรือ O+OC',
        distractorExplanations: {
          B: 'คำนามก็เป็น OC ได้ เช่น made him captain',
          C: 'made เป็นอดีตกาลทั้งสองประโยค',
          D: 'him เป็นรูปกรรมทั้งสองประโยค',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "name" ในโครงสร้าง SVOC ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'They named the ship Horizon.' },
          { id: 'B', text: 'They named the ship as Horizon.' },
          { id: 'C', text: 'They named Horizon to the ship.' },
          { id: 'D', text: 'They named Horizon for the ship.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'name + O (the ship) + OC (Horizon) ไม่ต้องมี as',
        distractorExplanations: {
          B: 'name ไม่ใช้ as นำหน้าชื่อใน SVOC',
          C: 'สลับตำแหน่ง O กับ OC ผิด',
          D: 'ไม่ใช้ for เชื่อม OC',
        },
      },
      {
        promptTh: 'หากเปลี่ยน "They elected her president." เป็น Passive Voice จะได้ประโยคใด?',
        options: [
          { id: 'A', text: 'She was elected president.' },
          { id: 'B', text: 'President was elected her.' },
          { id: 'C', text: 'Her was elected president.' },
          { id: 'D', text: 'She elected president.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กรรม (her) ย้ายมาเป็นประธาน (She) ส่วน OC (president) ยังคงอยู่หลังกริยา',
        distractorExplanations: {
          B: 'president เป็น OC ไม่ใช่กรรมที่ย้ายมาเป็นประธาน',
          C: 'รูปประธานต้องใช้ She ไม่ใช่ Her',
          D: 'ขาดกริยาช่วย was ทำให้กลายเป็น Active Voice ที่ความหมายผิด',
        },
      },
    ],
    summary: [
      'โครงสร้าง SVOC ประกอบด้วย Subject + Verb + Object + Object Complement (O = OC)',
      'OC ทำหน้าที่บอกสภาพ (AdjP เช่น happy, clean) หรือระบุชื่อ/ตำแหน่ง (NP เช่น president) ของกรรม',
      'แยก SVOC ออกจาก S V IO DO ด้วยการเช็กว่า O กับส่วนต่อท้ายเป็นสิ่งเดียวกัน/สภาพของกรรมหรือไม่ และแปลงเป็น to/for ไม่ได้',
    ],
    summaryEn: 'The SVOC pattern links an Object to an Object Complement (AdjP or NP) describing or renaming the object, distinct from S V IO DO.',
    relatedLessons: ['F-M03-L03', 'F-M03-L05', 'F-M03-L07'],
    nextLessonId: 'F-M03-L07',
  }),

  // ============================================================================
  // F-M03-L07: SVOA Pattern (Subject + Verb + Object + Obligatory Adverbial)
  // ============================================================================
  createFullLesson({
    id: 'F-M03-L07',
    titleEn: 'SVOA Pattern: Object + Obligatory Adverbial',
    titleTh: 'โครงสร้าง SVOA: ประธาน + กริยา + กรรม + ส่วนขยายจำเป็น',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 18,
    prerequisites: ['F-M03-L04', 'F-M03-L06'],
    objectives: [
      {
        th: 'ระบุโครงสร้าง Subject + Verb + Object + Obligatory Adverbial (SVOA) ในประโยคได้',
        en: 'Identify the Subject + Verb + Object + Obligatory Adverbial (SVOA) clause pattern.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายเหตุผลที่กริยาอย่าง put, place, keep, send ต้องการส่วนขยายสถานที่/ทิศทางหลังกรรมได้',
        en: 'Explain why verbs like put, place, keep, and send require a locative or directional adverbial after the object.',
        bloom: 'understanding',
      },
      {
        th: 'แยกโครงสร้าง SVOA ออกจาก SVOC และ SVO + optional A ได้อย่างแม่นยำ',
        en: 'Distinguish SVOA from SVOC and SVO + optional adverbial.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'โครงสร้าง SVOA คือประโยคที่กริยาต้องการทั้งกรรมตรง (O) และส่วนขยายบอกสถานที่หรือทิศทางที่จำเป็น (Obligatory Adverbial: A) ต่อท้าย เช่น "He put the book on the table."',
      en: 'The SVOA pattern consists of a Subject (S), a Verb (V), a Direct Object (O), and an obligatory Adverbial (A)—usually locative or directional—required to complete the verb, as in "He put the book on the table."',
      altNoteTh: 'หากตัด A ออก (เช่น *He put the book.) ประโยคจะไม่สมบูรณ์ตาม valency ของกริยา put',
    },
    concepts: [
      {
        headingTh: 'กริยา put และ place บังคับต้องมีตำแหน่ง (Locative A)',
        explanationTh: 'ในประโยค "He put the book on the table." กริยา put ไม่ได้ต้องการแค่ "วางอะไร" (the book) แต่ต้องการ "วางไว้ที่ไหน" (on the table) ด้วย หากตัด on the table ออก ประโยค "*He put the book." จะผิดความหมายและไวยากรณ์',
        whyItMattersTh: 'ช่วยให้ผู้เรียนไม่เผลอแต่งประโยคที่มีแค่ S+V+O กับกริยาอย่าง put, place, set (เช่น *Put your bag.) โดยไม่ระบุตำแหน่ง',
      },
      {
        headingTh: 'แยก SVOA ออกจาก SVOC และ SVO + (A)',
        explanationTh: '1) SVOC: "They kept the room clean." (clean เป็น Adj บอกสภาพของ room)\n2) SVOA: "They kept the milk in the fridge." (in the fridge เป็น PP บอกตำแหน่งที่เก็บ และตัดออกไม่ได้)\n3) SVO + (A): "He read the book in the library." (read ไม่บังคับให้มีสถานที่ ตัด in the library ออกได้)',
        whyItMattersTh: 'สรุปภาพรวมการแยกแยะโครงสร้างประโยคพื้นฐานทั้ง 7 รูปแบบได้ครบถ้วน',
      },
    ],
    rules: [
      {
        ruleTh: 'กริยาอย่าง put, place, lay, set (วาง) และ keep/leave (เก็บ/ทิ้งไว้ในสถานที่) ในโครงสร้าง SVOA ต้องมีทั้ง Object และ Locative Adverbial (PP หรือ Adv)',
        scopeTh: 'เช่น put it here, place the vase on the shelf, leave the keys in the drawer',
      },
      {
        ruleTh: 'ส่วน A ใน SVOA มักเป็น Prepositional Phrase บอกตำแหน่ง/ทิศทาง (on the table, into the box) หรือ Adverb (here, there, away, down)',
        scopeTh: 'ต้องวาง A ต่อท้าย Object เว้นแต่กรณี Object ยาวมากอาจขยับได้ในภาษาขั้นสูง แต่ระดับพื้นฐานเรียง S + V + O + A เสมอ',
      },
    ],
    patterns: [
      {
        formula: 'S + V + O + A(obligatory: PP / AdvP)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน' },
          { symbol: 'V', meaningTh: 'กริยาที่ต้องการทั้งกรรมและสถานที่ (เช่น put, place, keep)' },
          { symbol: 'O', meaningTh: 'กรรมตรง' },
          { symbol: 'A', meaningTh: 'Adverbial บอกสถานที่/ทิศทางที่จำเป็น (ตัดออกไม่ได้)' },
        ],
        usageNoteTh: 'ตรวจสอบด้วยการตัด A ออก: ถ้ากริยาฟังดูไม่สมบูรณ์ (เช่น *He put the book.) แสดงว่าเป็น SVOA',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'He put the book on the table.',
        translationTh: 'เขาวางหนังสือไว้บนโต๊ะ',
        analysisTh: 'He (S) + put (V) + the book (O) + on the table (obligatory A)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'put', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'table', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Put your bag here.',
        translationTh: 'วางกระเป๋าของคุณไว้ที่นี่',
        analysisTh: 'ประโยคคำสั่ง (ละประธาน you) มี put (V) + your bag (O) + here (obligatory A)',
        tokens: [
          { text: 'Put', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'bag', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'here', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She placed the flowers in a glass vase.',
        translationTh: 'เธอจัดวางดอกไม้ลงในแจกันแก้ว',
        analysisTh: 'placed ต้องการทั้งกรรม (the flowers) และสถานที่ (in a glass vase)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'placed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'flowers', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'glass', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun Modifier ขยาย vase' },
          { text: 'vase', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We keep fresh milk in the refrigerator.',
        translationTh: 'พวกเราเก็บนมสดไว้ในตู้เย็น',
        analysisTh: 'keep ในความหมาย "เก็บรักษาไว้ที่..." ใช้โครงสร้าง SVOA',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'keep', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'fresh', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'milk', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'refrigerator', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The driver parked the van behind the school building.',
        translationTh: 'คนขับจอดรถตู้ไว้ด้านหลังอาคารเรียน',
        analysisTh: 'the van (O) + behind the school building (PP ทำหน้าที่ A บอกตำแหน่ง)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'driver', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'parked', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'van', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'behind', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'building', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างต้นไม้แบบย่อของประโยค SVOA',
      sentence: 'He put the book on the table.',
      translationTh: 'เขาวางหนังสือไว้บนโต๊ะ',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron He]] [VP [V put] [NP [Det the] [N book]] [PP [P on] [NP [Det the] [N table]]]]]',
    },
    comparisons: [
      {
        structureA: 'SVOA (Object + Obligatory Locative A)',
        structureB: 'SVOC (Object + Object Complement)',
        differenceTh: 'ใน SVOA ส่วนท้ายเป็นสถานที่/ทิศทาง (PP/Adv) ที่บอกว่ากรรมอยู่ที่ไหน ส่วนใน SVOC ส่วนท้ายเป็น Adjective/Noun ที่บอกสภาพหรือชื่อของกรรม',
        exampleA: 'He put the book on the table. (SVOA)',
        exampleB: 'He kept the book clean. (SVOC)',
      },
      {
        structureA: 'SVOA (Obligatory A)',
        structureB: 'SVO + (Optional A)',
        differenceTh: 'ใน SVOA ตัด A ออกแล้วกริยาไม่สมบูรณ์ (*He put the book.) แต่ใน SVO + (A) ตัด A ออกได้ (He read the book.)',
        exampleA: 'He put the book on the table.',
        exampleB: 'He read the book on the sofa.',
      },
    ],
    exceptions: [
      {
        titleTh: 'Phrasal Verb อย่าง put away / put down มี Adverbial Particle อยู่แล้ว',
        detailTh: 'เมื่อใช้ put กับ particle เช่น "He put his toys away." คำว่า away ทำหน้าที่เป็นส่วนบอกทิศทาง/ตำแหน่งจบความหมายของกริยาได้ในตัว ไม่ต้องเติม PP ต่อท้ายอีก',
        registerNoteTh: 'พบมากในภาษาพูดประจำวัน',
        example: 'She put the phone down. / Please put your books away.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He put the book.',
        corrected: 'He put the book on the desk.',
        whyTh: 'กริยา put บังคับต้องมีส่วนบอกสถานที่หรือทิศทาง (A) ต่อท้ายกรรมเสมอ',
      },
      {
        incorrect: 'She put on the table the book.',
        corrected: 'She put the book on the table.',
        whyTh: 'ในโครงสร้าง SVOA มาตรฐาน ต้องวาง Object (the book) ไว้หน้า Adverbial (on the table)',
      },
      {
        incorrect: 'Put the box in here.',
        corrected: 'Put the box here.',
        whyTh: 'here เป็น Adverb บอกตำแหน่งอยู่แล้ว ไม่นิยมใส่บุพบท in นำหน้าในบริบททั่วไป',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ประโยคใดเป็นโครงสร้าง SVOA?',
        options: [
          { id: 'A', text: 'He put the book on the table.' },
          { id: 'B', text: 'They made me happy.' },
          { id: 'C', text: 'She gave me a gift.' },
          { id: 'D', text: 'He lives in Bangkok.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'He (S) + put (V) + the book (O) + on the table (obligatory A)',
        hints: ['มองหาประโยคที่มีทั้งกรรมและสถานที่ที่ขาดไม่ได้'],
      },
      {
        promptTh: 'ข้อใด "ไม่สมบูรณ์" เพราะขาด Obligatory Adverbial?',
        options: [
          { id: 'A', text: 'She placed the cup.' },
          { id: 'B', text: 'She washed the cup.' },
          { id: 'C', text: 'She broke the cup.' },
          { id: 'D', text: 'She bought the cup.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'placed (วาง) ต้องการสถานที่ต่อท้าย เช่น placed the cup on the saucer',
        hints: ['กริยาใดที่แปลว่า "วาง" แล้วต้องบอกว่าวางที่ไหน?'],
      },
      {
        promptTh: 'เติมบุพบทให้ประโยค SVOA สมบูรณ์: "Please put the milk ___ the fridge."',
        type: 'fill_blank',
        acceptedAnswers: ['in', 'into'],
        explanationTh: 'in หรือ into ใช้บอกตำแหน่ง/ทิศทางด้านในตู้เย็น',
        hints: ['เติมบุพบท 1 คำที่แปลว่า ใน หรือ เข้าไปใน'],
      },
      {
        promptTh: 'ในประโยค "We kept the documents in a safe." ส่วน "in a safe" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'Obligatory Adverbial (A)' },
          { id: 'B', text: 'Object Complement (OC)' },
          { id: 'C', text: 'Indirect Object (IO)' },
          { id: 'D', text: 'Subject Complement (SC)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'in a safe บอกสถานที่เก็บของกรรม (the documents) ในโครงสร้าง SVOA',
        hints: ['in a safe เป็น PP บอกตำแหน่ง'],
      },
      {
        promptTh: 'ข้อใดเรียงลำดับคำในประโยค SVOA ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She laid the baby on the bed.' },
          { id: 'B', text: 'She laid on the bed the baby.' },
          { id: 'C', text: 'On the bed she laid.' },
          { id: 'D', text: 'She the baby laid on the bed.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เรียงตามสูตร S + V + O + A',
        hints: ['วาง Object ก่อน Adverbial'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'แยกความต่าง: ข้อใดเป็น SVOA และข้อใดเป็น SVOC?',
        options: [
          { id: 'A', text: 'Keep the keys in your pocket. (SVOA) / Keep the keys safe. (SVOC)' },
          { id: 'B', text: 'Keep the keys safe. (SVOA) / Keep the keys in your pocket. (SVOC)' },
          { id: 'C', text: 'ทั้งสองประโยคเป็น SVOA' },
          { id: 'D', text: 'ทั้งสองประโยคเป็น SVOC' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'in your pocket บอกตำแหน่ง (A) ส่วน safe เป็น Adjective บอกสภาพ (OC)',
      },
      {
        promptTh: 'ประโยคใดเป็น "SVO + optional A" (ไม่ใช่ SVOA)?',
        options: [
          { id: 'A', text: 'He read the newspaper on the train.' },
          { id: 'B', text: 'He put the newspaper on the seat.' },
          { id: 'C', text: 'She placed the vase on the table.' },
          { id: 'D', text: 'They kept the money in the bank.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'He read the newspaper. สมบูรณ์ได้โดยไม่ต้องมี on the train จึงเป็น SVO + optional A',
      },
      {
        promptTh: 'ข้อใดเป็นตัวอย่างการละ Adverbial ที่ทำให้ประโยคผิดความหมาย/ไม่สมบูรณ์?',
        options: [
          { id: 'A', text: 'Put the plate.' },
          { id: 'B', text: 'Wash the plate.' },
          { id: 'C', text: 'Dry the plate.' },
          { id: 'D', text: 'Hold the plate.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'put เป็นกริยา SVOA ต้องระบุตำแหน่ง เช่น Put the plate down / on the table',
      },
      {
        promptTh: 'เติม Adverb ที่เหมาะสม: "It is raining. Please bring the chairs ___."',
        type: 'fill_blank',
        acceptedAnswers: ['inside', 'in'],
        explanationTh: 'bring + the chairs (O) + inside (A) เป็นโครงสร้าง SVOA',
      },
      {
        promptTh: 'ในประโยค "He tossed the ball over the fence." คำว่า "over the fence" เป็นวลีชนิดใด?',
        options: [
          { id: 'A', text: 'Prepositional Phrase (PP) ทำหน้าที่ A' },
          { id: 'B', text: 'Noun Phrase (NP) ทำหน้าที่ DO' },
          { id: 'C', text: 'Adjective Phrase (AdjP) ทำหน้าที่ OC' },
          { id: 'D', text: 'Verb Phrase (VP) ทำหน้าที่ V' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'over the fence เป็น PP บอกทิศทางของ the ball',
      },
      {
        promptTh: 'ข้อใดเรียงรูปแบบประโยคพื้นฐานทั้ง 7 แบบของ F-M03 ได้ครบถ้วน?',
        options: [
          { id: 'A', text: 'SV, SVO, SVC, SVA, S V IO DO, SVOC, SVOA' },
          { id: 'B', text: 'SV, SVO, SVC, SVA, S V DO, SVOO, SVOC' },
          { id: 'C', text: 'SV, SOV, SVC, SVA, SVO, SVOC, SVAO' },
          { id: 'D', text: 'S, SV, SVO, SVC, SVA, SVOC, SVOA' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: '7 รูปแบบพื้นฐานคือ SV, SVO, SVC, SVA, S V IO DO, SVOC, SVOA',
      },
    ],
    assessment: [
      {
        promptTh: 'เหตุใด "He put the book on the table." จึงจัดเป็น SVOA ไม่ใช่ SVO + optional A?',
        options: [
          { id: 'A', text: 'เพราะกริยา put บังคับให้มีส่วนบอกสถานที่ (on the table) ตาม valency ของกริยา' },
          { id: 'B', text: 'เพราะ on the table เป็นคำนาม' },
          { id: 'C', text: 'เพราะ the book เป็น Indirect Object' },
          { id: 'D', text: 'เพราะ put เป็น linking verb' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ถ้าตัด on the table ออก ประโยค "*He put the book." จะไม่สมบูรณ์ จึงเป็น obligatory A (SVOA)',
        distractorExplanations: {
          B: 'on the table เป็น Prepositional Phrase ไม่ใช่คำนาม',
          C: 'the book เป็น Direct Object',
          D: 'put เป็น complex transitive verb ที่ต้องการ O + A ไม่ใช่ linking verb',
        },
      },
      {
        promptTh: 'ข้อใดจับคู่ประโยคกับโครงสร้างหลักได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Put the box there. -> SVOA / She stayed there. -> SVA' },
          { id: 'B', text: 'Put the box there. -> SVOC / She stayed there. -> SV' },
          { id: 'C', text: 'Put the box there. -> S V IO DO / She stayed there. -> SVC' },
          { id: 'D', text: 'Put the box there. -> SVO / She stayed there. -> SVO' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Put the box there มีทั้ง O และ A (SVOA) ส่วน She stayed there ไม่มี O มีแต่ A (SVA)',
        distractorExplanations: {
          B: 'there บอกสถานที่ ไม่ใช่ OC และ stay ต้องมีสถานที่',
          C: 'there ไม่ใช่ DO และ stay ไม่ใช่ linking verb ในความหมายพักอยู่',
          D: 'ทั้งสองประโยคมี Adverbial บังคับอยู่ท้ายประโยค',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำกริยา "put" ถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'Please put your signature on the bottom line.' },
          { id: 'B', text: 'Please put your signature.' },
          { id: 'C', text: 'Please put on the bottom line your signature.' },
          { id: 'D', text: 'Please put to your signature on the line.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'put + your signature (O) + on the bottom line (A) ครบถ้วนและเรียงลำดับถูกต้อง',
        distractorExplanations: {
          B: 'ขาดส่วนบอกสถานที่ (A)',
          C: 'วาง A หน้า O ทำให้ลำดับคำผิด',
          D: 'ไม่ใช้ to หน้ากรรมตรง your signature',
        },
      },
      {
        promptTh: 'ประโยคใดมีโครงสร้างเป็น SVOC ไม่ใช่ SVOA?',
        options: [
          { id: 'A', text: 'They left the door unlocked.' },
          { id: 'B', text: 'They left the keys on the counter.' },
          { id: 'C', text: 'They placed the laptop on the desk.' },
          { id: 'D', text: 'They sent the package to Chiang Mai.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'unlocked เป็น Adjective บอกสภาพของกรรม the door (SVOC) ส่วนข้ออื่นเป็นสถานที่/ทิศทาง (A)',
        distractorExplanations: {
          B: 'on the counter เป็น PP บอกสถานที่ (SVOA)',
          C: 'on the desk เป็น PP บอกสถานที่ (SVOA)',
          D: 'to Chiang Mai เป็น PP บอกทิศทาง/ปลายทาง',
        },
      },
      {
        promptTh: 'หากต้องการเปลี่ยน "He put the book on the table." เป็น Passive Voice จะได้ประโยคใด?',
        options: [
          { id: 'A', text: 'The book was put on the table (by him).' },
          { id: 'B', text: 'The table was put the book.' },
          { id: 'C', text: 'On the table was put the book.' },
          { id: 'D', text: 'The book was put.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กรรมตรง (the book) ย้ายมาเป็นประธาน และยังคงต้องเก็บ obligatory A (on the table) ไว้',
        distractorExplanations: {
          B: 'the table อยู่ใน PP ไม่ใช่กรรมตรงของ put',
          C: 'PP ไม่สามารถเป็นประธานของ Passive Voice ได้',
          D: 'ขาด on the table ทำให้ประโยคไม่สมบูรณ์',
        },
      },
      {
        promptTh: 'ข้อใดสรุปภาพรวม 7 Basic Sentence Patterns ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'ทุกประโยคต้องมี S และ V ส่วน O, IO, DO, SC, OC, A ขึ้นกับ valency ของกริยาหลัก' },
          { id: 'B', text: 'ทุกประโยคต้องมี O และ A เสมอ' },
          { id: 'C', text: 'กริยาทุกตัวใช้ได้แค่รูปแบบเดียวเท่านั้น' },
          { id: 'D', text: 'A ใน 7 patterns หมายถึงคำคุณศัพท์ขยายนาม' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ชนิดและ valency ของกริยาหลักเป็นตัวกำหนดว่าประโยคต้องมีองค์ประกอบใดบ้างหลังกริยา',
        distractorExplanations: {
          B: 'โครงสร้าง SV และ SVC ไม่มีทั้ง O และ A',
          C: 'กริยาจำนวนมากใช้ได้หลายรูปแบบตามความหมาย (เช่น make, keep, grow)',
          D: 'A หมายถึง Adverbial ไม่ใช่ Adjective',
        },
      },
    ],
    summary: [
      'โครงสร้าง SVOA ประกอบด้วย Subject + Verb + Object + Obligatory Adverbial (มักบอกสถานที่หรือทิศทาง เช่น put ... on the table)',
      'A ใน SVOA ตัดออกไม่ได้ เพราะผูกกับความหมายจำเป็นของกริยา ต่างจาก SVO + optional A',
      'แยก SVOA (O + สถานที่) ออกจาก SVOC (O + สภาพ/ตำแหน่งของกรรม) เพื่อวิเคราะห์ 7 รูปแบบประโยคได้ครบถ้วน',
    ],
    summaryEn: 'The SVOA pattern pairs a transitive Object with an obligatory locative or directional Adverbial required by verbs like put, place, and keep.',
    relatedLessons: ['F-M03-L04', 'F-M03-L06', 'F-M04-L01'],
    nextLessonId: 'F-M04-L01',
  }),
];
