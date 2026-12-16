import { createFullLesson } from '../lessonFactory.ts';
import type { GrammarLesson } from '../../../../lib/grammar/types.ts';

export const F_M02_LESSONS: GrammarLesson[] = [
  // =========================================================================
  // F-M02-L01: Subject
  // =========================================================================
  createFullLesson({
    id: 'F-M02-L01',
    titleEn: 'Subject: Word Class vs Clause Function',
    titleTh: 'ประธาน (Subject): ทั้งกลุ่มคำที่เป็นหัวข้อของประโยค',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M01-L02'],
    objectives: [
      {
        th: 'ระบุ Subject ทั้งหมดของประโยคได้ แม้จะมีส่วนขยายยาว เช่น The boy with a hat',
        en: 'Identify the complete Subject of a sentence, including modifiers such as "The boy with a hat".',
        bloom: 'recognition',
      },
      {
        th: 'แยกความแตกต่างระหว่าง Word Class (เช่น N, Pron, NP) กับ Grammatical Function (S)',
        en: 'Distinguish between word/phrase category (N, Pron, NP) and grammatical function (Subject).',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ประธานและเลือกกริยาให้สอดคล้องกับคำหลักของประธาน (Subject–Verb Agreement) ได้ถูกต้อง',
        en: 'Select the correct verb form matching the head noun of a complex Subject.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Subject (ประธาน) คือหน้าที่ทางไวยากรณ์ (Grammatical Function) ของคำหรือกลุ่มคำที่ทำหน้าที่เป็นหัวข้อหลักหรือผู้กระทำของประโยค มักอยู่หน้ากริยาในประโยคบอกเล่า และมักเป็น Noun Phrase (NP) หรือ Pronoun ทั้งก้อน ไม่ใช่แค่คำนามคำเดียว',
      en: 'A Subject is the grammatical function of the word or phrase (usually an NP or Pronoun) that serves as the topic or doer of the action in a clause and agrees with the main verb.',
      altNoteTh: 'ในประโยคคำสั่ง (Imperative) มักละประธาน you ไว้ในฐานที่เข้าใจ ส่วนในประโยค Existential There (There is a book) คำว่า there ทำหน้าที่เป็น dummy subject เพื่อจัดโครงสร้างประโยค',
    },
    concepts: [
      {
        headingTh: 'ประธานเป็น "ทั้งวลี" ไม่ใช่แค่คำนามตัวเดียว',
        explanationTh: 'เมื่อมีคำนำหน้านาม (Det) คำคุณศัพท์ (Adj) หรือบุพบทวลี (PP) มาขยายคำนามหลัก ทั้งหมดนั้นรวมกันเป็น Noun Phrase (NP) เดียวที่ทำหน้าที่เป็น Subject เช่น ใน "The boy with a hat smiled." ประธานคือ "The boy with a hat" ทั้งหมด ไม่ใช่แค่ "boy"',
        whyItMattersTh: 'ช่วยให้นักเรียนไม่สับสนเวลาผันกริยา: แม้ประธานจะยาวและมีคำนามหลายตัว แต่กริยาจะผันตามคำหลัก (Head) ของ NP ประธานเท่านั้น (ในที่นี้คือ boy เอกพจน์)',
      },
      {
        headingTh: 'ชนิดคำ (Word Class) กับหน้าที่ (Function) เป็นคนละมิติ',
        explanationTh: 'คำนาม (Noun) เป็นชนิดคำ ส่วน Subject (S) เป็นหน้าที่ในประโยค คำนามเดียวกันอาจเป็น Subject ในประโยคหนึ่ง ("Dogs bark.") และเป็น Object ในอีกประโยคหนึ่ง ("I love dogs.") ได้',
        whyItMattersTh: 'การแยก 2 มิตินี้ช่วยให้วิเคราะห์ประโยคซับซ้อนได้อย่างแม่นยำ และเข้าใจว่าทำไม Pronoun หรือ Gerund/Clause ก็เป็น Subject ได้เช่นกัน',
      },
    ],
    rules: [
      {
        ruleTh: 'ในประโยคบอกเล่าภาษาอังกฤษ (Declarative) ประธาน (S) มักวางอยู่หน้ากริยาหลักหรือกลุ่มกริยา',
        scopeTh: 'ใช้กับประโยคบอกเล่าทั่วไป (ยกเว้นประโยคคำถามแบบ inversion หรือโครงสร้างเน้นความ)',
      },
      {
        ruleTh: 'กริยาหลักผันตามคำหลัก (Head) ของ Subject NP ไม่ได้ผันตามคำนามที่อยู่ท้ายส่วนขยาย',
        scopeTh: 'สำคัญมากเมื่อ Subject มีส่วนขยายเป็น PP เช่น "The boy with two hats is..." (is ตาม boy ไม่ใช่ hats)',
      },
    ],
    patterns: [
      {
        formula: '[S: NP / Pron] + [V: Verb / Verb Group] + (...)',
        symbols: [
          { symbol: 'S', meaningTh: 'Subject (หน้าที่ประธาน)' },
          { symbol: 'NP', meaningTh: 'Noun Phrase เช่น The boy with a hat' },
          { symbol: 'Pron', meaningTh: 'Pronoun เช่น She, They' },
          { symbol: 'V', meaningTh: 'Verb หรือ Verb Group' },
        ],
        usageNoteTh: 'ส่วนขยายที่มากับคำนามหลัก (ทั้งหน้าและหลัง) นับรวมอยู่ในก้อน Subject (S) ทั้งหมด',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Birds fly.',
        translationTh: 'นกบิน',
        analysisTh: 'ประธานคือคำนามพหูพจน์คำเดียว (Birds) ซึ่งทำหน้าที่ S และเป็น NP ในระดับวลี',
        tokens: [
          { text: 'Birds', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามทำหน้าที่ประธาน' },
          { text: 'fly', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She studies English.',
        translationTh: 'เธอเรียนภาษาอังกฤษ',
        analysisTh: 'สรรพนาม She ทำหน้าที่เป็น Subject (S) ของประโยค',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามรูปประธาน' },
          { text: 'studies', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The tall girl smiled.',
        translationTh: 'เด็กหญิงตัวสูงคนนั้นยิ้ม',
        analysisTh: 'Subject คือทั้งวลี "The tall girl" (NP) โดยมี girl เป็นคำหลัก และ The, tall เป็นส่วนขยายภายใน NP',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'tall', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'girl', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำหลักของ Subject NP' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The boy with a hat waited.',
        translationTh: 'เด็กชายที่สวมหมวกคนนั้นรออยู่',
        analysisTh: 'Subject คือทั้ง NP "The boy with a hat" โดย with a hat เป็น PP ขยาย boy; waited เป็นกริยาหลัก',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'boy', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head ของ Subject NP' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'hat', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำหลักใน PP ไม่ใช่ประธานประโยค' },
          { text: 'waited', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The students in the library are quiet.',
        translationTh: 'นักเรียนในห้องสมุดเงียบ',
        analysisTh: 'Subject คือ "The students in the library" โดยมีคำหลักคือ students (พหูพจน์) กริยาจึงใช้ are',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำหลักพหูพจน์ กำหนดรูปกริยา are' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'library', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'quiet', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Subject NP ที่มี PP ขยาย: The boy with a hat waited.',
      sentence: 'The boy with a hat waited.',
      translationTh: 'เด็กชายที่สวมหมวกคนนั้นรออยู่',
      bracketNotation: '[S [NP [Det The] [N boy] [PP [P with] [NP [Det a] [N hat]]]] [VP [V waited]]]',
    },
    comparisons: [
      {
        structureA: 'Noun (Word Class)',
        structureB: 'Subject (Grammatical Function)',
        differenceTh: 'Noun คือชนิดของคำ ส่วน Subject คือหน้าที่ในประโยค ประธานอาจเป็น NP ที่มีหลายคำ หรือเป็น Pronoun ก็ได้',
        exampleA: 'hat ใน with a hat เป็น Noun แต่ไม่ใช่ Subject ของประโยค',
        exampleB: 'The boy with a hat ทั้งวลีทำหน้าที่เป็น Subject ของประโยค',
      },
      {
        structureA: 'Subject หน้ากริยา',
        structureB: 'Object หลังกริยา',
        differenceTh: 'คำนามหรือ NP เดียวกันเปลี่ยนหน้าที่ได้เมื่อย้ายตำแหน่งหน้า/หลังกริยา',
        exampleA: 'The boy helped me. (The boy = Subject)',
        exampleB: 'I helped the boy. (the boy = Object)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Dummy Subject (It / There)',
        detailTh: 'บางประโยคใช้ It หรือ There ในตำแหน่ง Subject เพื่อเติมโครงสร้างประโยคให้สมบูรณ์ แม้ไม่ได้หมายถึงผู้กระทำจริง',
        registerNoteTh: 'ใช้ทั่วไปทั้งภาษาพูดและเขียน เช่น บอกเวลา อากาศ หรือการมีอยู่',
        example: 'There are three books on the desk. / It is raining.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Boy with a hat is my friend.',
        corrected: 'The boy with a hat is my friend.',
        whyTh: 'คำนามนับได้เอกพจน์ (boy) เมื่อทำหน้าที่เป็น Subject มักต้องมี Determiner (เช่น The, A) นำหน้า',
      },
      {
        incorrect: 'The boy with two hats are my friend.',
        corrected: 'The boy with two hats is my friend.',
        whyTh: 'กริยาต้องผันตาม Head ของ Subject (boy เอกพจน์) ไม่ใช่คำนามที่อยู่ในส่วนขยาย (hats)',
      },
      {
        incorrect: 'Is raining today.',
        corrected: 'It is raining today.',
        whyTh: 'ประโยคบอกเล่าภาษาอังกฤษต้องมี Subject เสมอ (ห้ามละประธานเหมือนภาษาไทย) จึงต้องใช้ It เป็น Dummy Subject',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "The boy with a hat smiled." อะไรคือ Subject ทั้งหมดของประโยค?',
        options: [
          { id: 'A', text: 'boy' },
          { id: 'B', text: 'The boy' },
          { id: 'C', text: 'The boy with a hat' },
          { id: 'D', text: 'a hat' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Subject คือทั้ง Noun Phrase "The boy with a hat" ซึ่งรวมส่วนขยาย "with a hat" ไว้ด้วย',
        hints: ['ลองถามว่า "ใครยิ้ม?" คำตอบทั้งหมดก่อนถึงกริยา smiled คือประธาน'],
      },
      {
        promptTh: 'ในประโยค "The students in my class work hard." คำใดเป็นคำหลัก (Head) ของ Subject?',
        options: [
          { id: 'A', text: 'students' },
          { id: 'B', text: 'class' },
          { id: 'C', text: 'my' },
          { id: 'D', text: 'The' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'students เป็นคำหลัก (Head) ที่บอกว่าใครทำงานหนัก ส่วน "in my class" เป็น PP มาขยาย students',
        hints: ['สังเกตว่ากริยา work ไม่เติม -s เพราะผันตามคำนามพหูพจน์ตัวหลัก'],
      },
      {
        promptTh: 'ในประโยค "They love music." คำว่า "They" มี Word Class และ Function เป็นอะไร?',
        options: [
          { id: 'A', text: 'Word Class: N / Function: O' },
          { id: 'B', text: 'Word Class: Pron / Function: S' },
          { id: 'C', text: 'Word Class: Det / Function: S' },
          { id: 'D', text: 'Word Class: Pron / Function: V' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'They เป็น Pronoun (ชนิดคำ) และอยู่หน้ากริยา love ทำหน้าที่เป็น Subject (S)',
        hints: ['They ใช้แทนนาม จึงเป็น Pronoun และเป็นหัวข้อของประโยค'],
      },
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: "The girl with blue eyes ___ very kind."',
        options: [
          { id: 'A', text: 'is' },
          { id: 'B', text: 'are' },
          { id: 'C', text: 'were' },
          { id: 'D', text: 'be' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำหลักของ Subject คือ girl (เอกพจน์) จึงใช้ is ส่วน "with blue eyes" เป็นเพียงส่วนขยาย',
        hints: ['อย่าหลงกลคำว่า eyes ที่อยู่ใกล้กริยา ให้ย้อนไปดูคำหลักของประธาน'],
      },
      {
        promptTh: 'คำว่า "hat" ใน "The boy with a hat waited." ทำหน้าที่ระดับประโยคเป็น Subject ใช่หรือไม่?',
        options: [
          { id: 'A', text: 'ใช่ เพราะอยู่ในส่วนประธาน' },
          { id: 'B', text: 'ไม่ใช่ hat เป็นเพียงคำนามในส่วนขยาย (PP) ของประธาน' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'hat เป็นคำนามใน PP "with a hat" ที่ขยาย boy ดังนั้น hat ไม่ใช่ Subject ของประโยค แต่เป็นส่วนหนึ่งภายใน Subject NP',
        hints: ['ใครรออยู่? เด็กชาย ไม่ใช่หมวก'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ระบุ Subject ทั้งหมดในประโยค: "A small dog under the table slept quietly."',
        options: [
          { id: 'A', text: 'dog' },
          { id: 'B', text: 'A small dog' },
          { id: 'C', text: 'A small dog under the table' },
          { id: 'D', text: 'the table' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ทั้งวลี "A small dog under the table" คือ NP ประธานของประโยค ก่อนถึงกริยา slept',
      },
      {
        promptTh: 'ข้อใดมี Pronoun ทำหน้าที่ Subject?',
        options: [
          { id: 'A', text: 'The teacher helped us.' },
          { id: 'B', text: 'We finished our homework.' },
          { id: 'C', text: 'She called him yesterday.' },
          { id: 'D', text: 'Both B and C' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'ทั้ง We (ข้อ B) และ She (ข้อ C) เป็น Pronoun ที่ทำหน้าที่ Subject ส่วน us และ him เป็น Object',
      },
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: "The books on the top shelf ___ mine."',
        options: [
          { id: 'A', text: 'is' },
          { id: 'B', text: 'are' },
          { id: 'C', text: 'was' },
          { id: 'D', text: 'has' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Head ของ Subject NP คือ books (พหูพจน์) จึงใช้ are แม้ shelf จะเป็นเอกพจน์ก็ตาม',
      },
      {
        promptTh: 'ข้อใดแก้ไขประโยค "Is very cold today." ให้ถูกต้องตามไวยากรณ์อังกฤษ?',
        options: [
          { id: 'A', text: 'Are very cold today.' },
          { id: 'B', text: 'It is very cold today.' },
          { id: 'C', text: 'Cold is very today.' },
          { id: 'D', text: 'Today is very coldly.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ภาษาอังกฤษต้องมี Subject เสมอ จึงต้องเติม Dummy Subject "It" หน้า is',
      },
      {
        promptTh: 'ในประโยค "My best friend from Chiang Mai visited me." คำว่า "Chiang Mai" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Subject ของประโยค' },
          { id: 'B', text: 'กรรมของคำบุพบท from ภายในส่วนขยายของ Subject' },
          { id: 'C', text: 'กริยาหลักของประโยค' },
          { id: 'D', text: 'Direct Object ของ visited' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Chiang Mai อยู่ใน PP "from Chiang Mai" ซึ่งทำหน้าที่ขยายคำหลัก friend ภายใน Subject NP',
      },
      {
        promptTh: 'ประโยคใดมีคำนาม "teacher" ทำหน้าที่เป็น Subject?',
        options: [
          { id: 'A', text: 'I asked the teacher a question.' },
          { id: 'B', text: 'She became a teacher.' },
          { id: 'C', text: 'The new teacher explained the rule.' },
          { id: 'D', text: 'We listened to the teacher.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C "The new teacher" อยู่หน้ากริยา explained และเป็นผู้กระทำ จึงเป็น Subject',
      },
    ],
    assessment: [
      {
        promptTh: 'ในประโยค "The boy with a hat smiled." คำว่า "boy" และ "The boy with a hat" ต่างกันอย่างไร?',
        options: [
          { id: 'A', text: 'boy เป็น Noun (Word Class) ส่วน The boy with a hat เป็น Subject (Function)' },
          { id: 'B', text: 'boy เป็น Subject ส่วน The boy with a hat เป็น Object' },
          { id: 'C', text: 'ทั้งคู่เป็นเพียงคำนามเหมือนกัน ไม่มีคำไหนเป็น Subject' },
          { id: 'D', text: 'with a hat เป็นกริยาของประโยค' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'boy เป็นชนิดคำ (Noun) และเป็น Head ส่วนทั้งก้อน "The boy with a hat" ทำหน้าที่เป็น Subject ของประโยค',
        distractorExplanations: {
          B: 'The boy with a hat อยู่หน้ากริยา smiled ไม่ใช่ Object',
          C: 'ในระดับประโยค ประโยคต้องมี Subject ซึ่งคือทั้ง NP ด้านหน้ากริยา',
          D: 'with a hat เป็น Prepositional Phrase (PP) ไม่ใช่กริยา',
        },
      },
      {
        promptTh: 'เลือกประโยคที่ Subject–Verb Agreement ถูกต้อง:',
        options: [
          { id: 'A', text: 'The box of chocolates are on the table.' },
          { id: 'B', text: 'The box of chocolates is on the table.' },
          { id: 'C', text: 'The boxes of chocolate is on the table.' },
          { id: 'D', text: 'Box of chocolates is on the table.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Head ของ Subject NP คือ box (เอกพจน์) จึงต้องใช้กริยา is ส่วน of chocolates เป็น PP ขยาย',
        distractorExplanations: {
          A: 'ใช้ are ตาม chocolates ซึ่งอยู่ใน PP ไม่ใช่ Head ของ Subject',
          C: 'boxes เป็นพหูพจน์ ต้องใช้ are ไม่ใช่ is',
          D: 'ขาด Determiner (The/A) หน้าคำนามนับได้เอกพจน์ box',
        },
      },
      {
        promptTh: 'ประโยคใดวิเคราะห์ Subject ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'ใน "Running in the park is fun." ประธานคือ park' },
          { id: 'B', text: 'ใน "The tall man in a black coat left." ประธานคือ The tall man in a black coat' },
          { id: 'C', text: 'ใน "She gave me a pen." ประธานคือ me' },
          { id: 'D', text: 'ใน "There is a cat." ไม่มี Subject เลย' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ประธานในข้อ B คือทั้ง NP "The tall man in a black coat" ก่อนกริยา left',
        distractorExplanations: {
          A: 'park อยู่ใน PP "in the park"; ประธานทั้งหมดคือ "Running in the park"',
          C: 'me เป็น Indirect Object ส่วนประธานคือ She',
          D: 'There ทำหน้าที่เป็น Dummy Subject ในตำแหน่งประธาน',
        },
      },
      {
        promptTh: 'ข้อใดเป็นคำสั่ง (Imperative) ที่ละ Subject ไว้ในฐานที่เข้าใจ?',
        options: [
          { id: 'A', text: 'Open the window, please.' },
          { id: 'B', text: 'He opened the window.' },
          { id: 'C', text: 'The window is open.' },
          { id: 'D', text: 'It is windy outside.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Open the window เป็นประโยคคำสั่งที่ละประธาน (you) ไว้หน้ากริยา',
        distractorExplanations: {
          B: 'มีประธานชัดเจนคือ He',
          C: 'มีประธานชัดเจนคือ The window',
          D: 'มี Dummy Subject คือ It',
        },
      },
      {
        promptTh: 'คำว่า "dogs" ในประโยคใดไม่ได้ทำหน้าที่เป็น Subject?',
        options: [
          { id: 'A', text: 'Dogs bark loudly.' },
          { id: 'B', text: 'Two brown dogs ran away.' },
          { id: 'C', text: 'Children love friendly dogs.' },
          { id: 'D', text: 'The dogs in the yard are sleeping.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C "friendly dogs" อยู่หลังกริยา love ทำหน้าที่เป็น Object ส่วน Subject คือ Children',
        distractorExplanations: {
          A: 'Dogs อยู่หน้ากริยา bark ทำหน้าที่ Subject',
          B: 'dogs เป็น Head ของ Subject NP "Two brown dogs"',
          D: 'dogs เป็น Head ของ Subject NP "The dogs in the yard"',
        },
      },
      {
        promptTh: 'ในประโยค "What makes a good Subject NP?" ข้อใดกล่าวถูกต้อง?',
        options: [
          { id: 'A', text: 'Subject ต้องมีแค่ 1 คำเสมอ' },
          { id: 'B', text: 'Subject อาจประกอบด้วย Determiner + Modifier + Head Noun + PP ขยาย' },
          { id: 'C', text: 'Subject ต้องเป็น Pronoun เท่านั้น' },
          { id: 'D', text: 'Subject วางหลังกริยาเสมอในประโยคบอกเล่า' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Subject NP สามารถมีส่วนขยายทั้งหน้าและหลังได้ เช่น The (Det) young (Adj) boy (N) with a hat (PP)',
        distractorExplanations: {
          A: 'Subject มักเป็นวลีหลายคำได้',
          C: 'Subject เป็น Noun Phrase หรือ Clause ก็ได้ ไม่จำกัดเฉพาะ Pronoun',
          D: 'ในประโยคบอกเล่าทั่วไป Subject วางหน้ากริยา',
        },
      },
    ],
    summary: [
      'Subject (S) คือหน้าที่ทางไวยากรณ์ของคำหรือกลุ่มคำที่เป็นหัวข้อหลักของประโยค ไม่ใช่ชนิดคำ (Word Class)',
      'Subject มักเป็น Noun Phrase (NP) ทั้งก้อน รวมส่วนขยายหน้าและหลัง เช่น "The boy with a hat"',
      'กริยาหลักผันตามคำหลัก (Head) ของ Subject NP ไม่ได้ผันตามคำนามในส่วนขยาย',
    ],
    summaryEn: 'Subject is a clause-level grammatical function usually realized by an entire Noun Phrase (including its modifiers) or Pronoun, and verb agreement depends on the head noun.',
    relatedLessons: ['F-M01-L01', 'F-M02-L07', 'F-M03-L01'],
    nextLessonId: 'F-M02-L02',
  }),

  // =========================================================================
  // F-M02-L02: Verb (Main Verb & Verb Group)
  // =========================================================================
  createFullLesson({
    id: 'F-M02-L02',
    titleEn: 'Verb Function: Main Verb & Verb Group',
    titleTh: 'หน้าที่กริยา (Verb Element): กริยาหลักและกลุ่มกริยา',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L03', 'F-M02-L01'],
    objectives: [
      {
        th: 'ระบุ Verb Element (V) ในประโยคได้ ทั้งที่เป็นกริยาหลักคำเดียวและกลุ่มกริยา (Verb Group เช่น can speak)',
        en: 'Identify the Verb element in a clause, whether a single main verb or a verb group such as "can speak".',
        bloom: 'recognition',
      },
      {
        th: 'แยกความแตกต่างระหว่าง Word Class (Modal, Aux, V) กับ Clause Function (V)',
        en: 'Distinguish word classes (Modal, Aux, V) from the clause-level Verb function.',
        bloom: 'understanding',
      },
      {
        th: 'เรียงลำดับ Modal / Auxiliary + Main Verb ในกลุ่มกริยาได้อย่างถูกต้อง',
        en: 'Form valid verb groups combining Modal/Auxiliary verbs with the main verb.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Verb (ในระดับหน้าที่ประโยค) คือภาคแสดงกริยาหรือกลุ่มกริยา (Verb Group) ที่แสดงการกระทำ เหตุการณ์ หรือสภาวะของ Subject เช่น speaks, is studying, หรือ can speak โดยกลุ่มกริยาอาจประกอบด้วย Auxiliary/Modal และ Main Verb ทำงานร่วมกันเป็นหน้าที่ V เดียว',
      en: 'The Verb (clause element) is the main verb or verb group (e.g., "can speak", "is reading") that expresses the action, event, or state of the Subject.',
      altNoteTh: 'ในไวยากรณ์ระดับประโยค (Clause Elements) กลุ่มกริยาเช่น "can speak" นับเป็น 1 องค์ประกอบ V ส่วนใน Syntax Tree แบบ Constituency คำว่า VP จะคลุมทั้งกริยาและกรรม/ส่วนขยายที่ตามมาด้วย',
    },
    concepts: [
      {
        headingTh: 'Verb Group: กริยาช่วย + กริยาหลัก = 1 หน้าที่ V',
        explanationTh: 'ในประโยค "These students can speak English." คำว่า can เป็น Modal และ speak เป็น Main Verb (V) แต่ในระดับหน้าที่ประโยค ทั้งคู่รวมกันเป็นกลุ่มกริยา "can speak" ทำหน้าที่ V (Verb Element) ของประโยค',
        whyItMattersTh: 'ทำให้เวลาวิเคราะห์โครงสร้าง SVO นักเรียนไม่แยก can ออกมาเป็นอีกองค์ประกอบหนึ่ง แต่เห็นว่า "These students (S) + can speak (V) + English (O)"',
      },
      {
        headingTh: 'แยก V (Word Class) ออกจาก V (Clause Function) และ VP',
        explanationTh: 'V ใน Word Class หมายถึงคำกริยาหลัก 1 คำ (เช่น speak) ส่วน V ใน Clause Function หมายถึงแกนกริยาทั้งหมด (เช่น can speak, have been working) ขณะที่ VP ในแผนผังต้นไม้มักรวม Object และ Adverbial ที่อยู่ในภาคแสดงด้วย',
        whyItMattersTh: 'ลดความสับสนเมื่อเห็นสัญลักษณ์ V และ VP ในหนังสือหรือบทเรียนระดับสูง',
      },
    ],
    rules: [
      {
        ruleTh: 'หลัง Modal Verb (can, will, must, should) กริยาหลักต้องอยู่ในรูป Base Form (V1 ไม่เติม -s/-ed/-ing)',
        scopeTh: 'ใช้กับ Modal Verbs ทุกตัวในประโยคบอกเล่าและคำถาม',
      },
      {
        ruleTh: 'คำวิเศษณ์บอกความถี่ (เช่น always, never, often) มักแทรกอยู่ระหว่าง Auxiliary/Modal กับ Main Verb',
        scopeTh: 'เช่น "She can always speak clearly." โดยยังถือว่า can และ speak เป็นส่วนของกลุ่มกริยา',
      },
    ],
    patterns: [
      {
        formula: '[S] + [V: (Modal) + (Aux) + Main Verb] + (...)',
        symbols: [
          { symbol: 'Modal', meaningTh: 'กริยาช่วยแสดงทัศนภาวะ เช่น can, will, must' },
          { symbol: 'Aux', meaningTh: 'กริยาช่วยหลัก เช่น is, are, have, do' },
          { symbol: 'Main Verb', meaningTh: 'กริยาหลักที่สื่อความหมายหลักของเหตุการณ์' },
        ],
        usageNoteTh: 'เมื่อมีทั้ง Modal และ Aux ให้วาง Modal นำหน้าเสมอ เช่น will be working, must have gone',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Students read daily.',
        translationTh: 'นักเรียนอ่านหนังสือทุกวัน',
        analysisTh: 'กริยาคำเดียวคือ read (Word Class = V) ทำหน้าที่ V ของประโยค',
        tokens: [
          { text: 'Students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'read', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักคำเดียว' },
          { text: 'daily', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She can speak English.',
        translationTh: 'เธอสามารถพูดภาษาอังกฤษได้',
        analysisTh: 'can (Modal) + speak (V) รวมกันเป็นกลุ่มกริยาทำหน้าที่ V ของประโยค',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal ในกลุ่มกริยา' },
          { text: 'speak', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูปฐานหลัง Modal' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They are studying grammar.',
        translationTh: 'พวกเขากำลังเรียนไวยากรณ์',
        analysisTh: 'are (Aux) + studying (V) รวมกันเป็นกลุ่มกริยาใน Present Continuous',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary ช่วยบอกกาลและพจน์' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูป V-ing' },
          { text: 'grammar', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'He has finished the project.',
        translationTh: 'เขาทำโครงงานเสร็จแล้ว',
        analysisTh: 'has (Aux) + finished (V) รวมกันเป็นกลุ่มกริยาใน Present Perfect',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'finished', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'project', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'We must wait here.',
        translationTh: 'พวกเราต้องรอที่นี่',
        analysisTh: 'must (Modal) + wait (V) เป็นกลุ่มกริยา; here เป็น Adverbial บอกสถานที่',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'must', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'wait', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'here', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Verb Group: These students can speak English.',
      sentence: 'These students can speak English.',
      translationTh: 'นักเรียนเหล่านี้สามารถพูดภาษาอังกฤษได้',
      bracketNotation: '[S [NP [Det These] [N students]] [VP [Modal can] [VP [V speak] [NP [N English]]]]]',
    },
    comparisons: [
      {
        structureA: 'Verb Group (can speak)',
        structureB: 'Full VP (can speak English)',
        differenceTh: 'Verb Group หมายถึงเฉพาะส่วนกริยาช่วยและกริยาหลัก (can speak) ส่วน Full VP ในต้นไม้ไวยากรณ์จะรวมกรรมหรือส่วนขยายที่อยู่ในภาคแสดงด้วย',
        exampleA: 'Verb Group = can speak',
        exampleB: 'Full VP = can speak English',
      },
      {
        structureA: 'have เป็น Main Verb',
        structureB: 'have เป็น Auxiliary',
        differenceTh: 'have ตัวเดียวแปลว่า "มี" เป็น Main Verb แต่ถ้ามี V3 ตามหลังจะทำหน้าที่เป็น Auxiliary ช่วยสร้าง Perfect tense',
        exampleA: 'I have a bike. (have = Main Verb)',
        exampleB: 'I have bought a bike. (have = Aux, bought = Main Verb)',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา be, do, have เป็นได้ทั้ง Aux และ Main Verb',
        detailTh: 'เมื่ออยู่ลำพังโดยไม่มีกริยาหลักอื่นตามหลัง be, do, have จะทำหน้าที่เป็น Main Verb ของประโยคเอง',
        registerNoteTh: 'พบได้บ่อยมากในชีวิตประจำวัน เช่น She is happy. / He does his homework.',
        example: 'She is a doctor. (is = Main Verb) vs She is working. (is = Aux, working = Main Verb)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She can speaks English.',
        corrected: 'She can speak English.',
        whyTh: 'หลัง Modal Verb (can) ต้องใช้กริยารูปฐาน (speak) ห้ามเติม -s แม้ประธานจะเป็นเอกพจน์',
      },
      {
        incorrect: 'They studying now.',
        corrected: 'They are studying now.',
        whyTh: 'รูป V-ing เพียงลำพังไม่สามารถทำหน้าที่เป็น Main Verb แท้ของประโยคได้ ต้องมี Auxiliary (are) มาช่วย',
      },
      {
        incorrect: 'He can to swim very fast.',
        corrected: 'He can swim very fast.',
        whyTh: 'หลัง Modal Verb (can, will, must, should) ไม่ต้องใส่ to หน้ากริยาหลัก',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "These students can speak English." อะไรคือกลุ่มกริยา (Verb Group) ที่ทำหน้าที่ V?',
        options: [
          { id: 'A', text: 'can' },
          { id: 'B', text: 'speak' },
          { id: 'C', text: 'can speak' },
          { id: 'D', text: 'speak English' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'can (Modal) และ speak (Main Verb) ทำงานร่วมกันเป็นกลุ่มกริยา "can speak"',
        hints: ['รวมทั้งกริยาช่วยและกริยาหลัก แต่ยังไม่รวมกรรม English'],
      },
      {
        promptTh: 'ในประโยค "She is reading a novel." คำว่า "is" มี Word Class เป็นอะไร?',
        options: [
          { id: 'A', text: 'Main Verb (V)' },
          { id: 'B', text: 'Primary Auxiliary (Aux)' },
          { id: 'C', text: 'Modal Auxiliary (Modal)' },
          { id: 'D', text: 'Adjective (Adj)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'is ใน "is reading" ช่วยสร้างรูป Continuous จึงเป็น Primary Auxiliary (Aux)',
        hints: ['be, do, have ที่ช่วยกริยาหลักจัดเป็น Primary Auxiliary'],
      },
      {
        promptTh: 'เลือกประโยคที่จัดรูปกลุ่มกริยาหลัง Modal ได้ถูกต้อง:',
        options: [
          { id: 'A', text: 'He must finishes his work.' },
          { id: 'B', text: 'He must to finish his work.' },
          { id: 'C', text: 'He must finish his work.' },
          { id: 'D', text: 'He must finishing his work.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง Modal (must) ต้องใช้กริยารูปฐาน (finish) โดยไม่เติม -s, -ing หรือ to',
        hints: ['Modal + Base Form (V1)'],
      },
      {
        promptTh: 'ในประโยค "I have a red pen." คำว่า "have" ทำหน้าที่เป็นอะไร?',
        options: [
          { id: 'A', text: 'Auxiliary ช่วยสร้าง Perfect' },
          { id: 'B', text: 'Main Verb (กริยาหลัก)' },
          { id: 'C', text: 'Modal Verb' },
          { id: 'D', text: 'Noun' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ไม่มีกริยาอื่นตามหลัง have จึงทำหน้าที่เป็น Main Verb แปลว่า "มี"',
        hints: ['ดูว่ามี V3 ตามหลังหรือไม่'],
      },
      {
        promptTh: 'ข้อใดไม่มีกลุ่มกริยาที่สมบูรณ์ (ขาด Auxiliary)?',
        options: [
          { id: 'A', text: 'We will travel tomorrow.' },
          { id: 'B', text: 'She has arrived.' },
          { id: 'C', text: 'They playing football.' },
          { id: 'D', text: 'He works hard.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'They playing football ขาด Auxiliary "are" หน้า playing',
        hints: ['V-ing อยู่เดี่ยวๆ เป็นกริยาหลักของประโยคไม่ได้'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ระบุกลุ่มกริยาในประโยค: "My brother will buy a new laptop."',
        options: [
          { id: 'A', text: 'will' },
          { id: 'B', text: 'buy' },
          { id: 'C', text: 'will buy' },
          { id: 'D', text: 'buy a new laptop' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'will (Modal) + buy (Main Verb) รวมกันเป็นกลุ่มกริยา "will buy"',
      },
      {
        promptTh: 'ในประโยค "Students have been waiting for an hour." คำใดเป็น Main Verb?',
        options: [
          { id: 'A', text: 'have' },
          { id: 'B', text: 'been' },
          { id: 'C', text: 'waiting' },
          { id: 'D', text: 'hour' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'have และ been เป็น Auxiliary ส่วน waiting เป็น Main Verb ที่บอกการกระทำหลัก',
      },
      {
        promptTh: 'ข้อใดใช้ "do" เป็น Auxiliary (ไม่ใช่ Main Verb)?',
        options: [
          { id: 'A', text: 'I do my homework every evening.' },
          { id: 'B', text: 'Do you like Thai food?' },
          { id: 'C', text: 'She does yoga on Sundays.' },
          { id: 'D', text: 'We did a great job.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ในข้อ B "Do" ช่วยสร้างประโยคคำถามให้กริยาหลัก like จึงเป็น Auxiliary',
      },
      {
        promptTh: 'ประโยคใดถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'She can swims well.' },
          { id: 'B', text: 'She can swimming well.' },
          { id: 'C', text: 'She can swim well.' },
          { id: 'D', text: 'She cans swim well.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'can ไม่เติม -s และตามด้วยกริยารูปฐาน swim',
      },
      {
        promptTh: 'ในประโยค "The train should arrive at noon." ส่วนใดคือ Predicate (VP ทั้งหมด)?',
        options: [
          { id: 'A', text: 'The train' },
          { id: 'B', text: 'should' },
          { id: 'C', text: 'should arrive at noon' },
          { id: 'D', text: 'at noon' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'should arrive เป็น Verb Group และเมื่อรวม Adverbial "at noon" เข้าไปด้วยจะเป็นภาคแสดง VP ทั้งหมด',
      },
      {
        promptTh: 'ข้อใดต่อไปนี้เรียงลำดับ Verb Group ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She is must go now.' },
          { id: 'B', text: 'She must be working now.' },
          { id: 'C', text: 'She working must be now.' },
          { id: 'D', text: 'She be must working now.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ลำดับที่ถูกต้องคือ Modal (must) + Aux (be) + Main Verb (working)',
      },
    ],
    assessment: [
      {
        promptTh: 'วิเคราะห์คำว่า "can speak" ในประโยค "These students can speak English." ได้ถูกต้องที่สุด:',
        options: [
          { id: 'A', text: 'can เป็น Modal และ speak เป็น Main Verb ทั้งคู่รวมเป็น 1 หน้าที่ V (Verb Group)' },
          { id: 'B', text: 'can เป็น Adverb ขยาย speak' },
          { id: 'C', text: 'can เป็น Subject ส่วน speak เป็น Object' },
          { id: 'D', text: 'speak เป็น Noun เพราะตามหลัง can' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'can (Modal) + speak (Main Verb) รวมกันทำหน้าที่ V (Verb Group) ในโครงสร้าง SVO',
        distractorExplanations: {
          B: 'can เป็น Modal Auxiliary ไม่ใช่ Adverb',
          C: 'Subject ของประโยคคือ These students และ Object คือ English',
          D: 'หลัง Modal ต้องเป็นกริยารูปฐาน (Base Verb) ไม่ใช่ Noun',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ "is" เป็น Main Verb (Linking Verb) ไม่ใช่ Auxiliary?',
        options: [
          { id: 'A', text: 'He is watching TV.' },
          { id: 'B', text: 'The cake is baked every morning.' },
          { id: 'C', text: 'My sister is a nurse.' },
          { id: 'D', text: 'She is going to school.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C ไม่มีกริยาอื่นตามหลัง is จึงทำหน้าที่เป็น Main Verb เชื่อมประธานกับ a nurse',
        distractorExplanations: {
          A: 'is ช่วยสร้าง Continuous ให้ watching',
          B: 'is ช่วยสร้าง Passive Voice ให้ baked',
          D: 'is ช่วยสร้าง Continuous ให้ going',
        },
      },
      {
        promptTh: 'ข้อใดมีคำผิดเกี่ยวกับ Verb Group?',
        options: [
          { id: 'A', text: 'They will have finished by five.' },
          { id: 'B', text: 'You should to call your mother.' },
          { id: 'C', text: 'We have been learning English.' },
          { id: 'D', text: 'She does not like coffee.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง Modal Verb "should" ห้ามใส่ "to" ต้องแก้เป็น "You should call your mother."',
        distractorExplanations: {
          A: 'will + have + V3 ถูกต้อง',
          C: 'have + been + V-ing ถูกต้อง',
          D: 'does + not + V1 ถูกต้อง',
        },
      },
      {
        promptTh: 'ในประโยค "She has never seen snow." คำว่า "never" วางอยู่ตรงไหนของโครงสร้าง?',
        options: [
          { id: 'A', text: 'แทรกระหว่าง Auxiliary (has) กับ Main Verb (seen)' },
          { id: 'B', text: 'เป็นส่วนหนึ่งของ Subject' },
          { id: 'C', text: 'เป็น Main Verb ของประโยค' },
          { id: 'D', text: 'เป็น Direct Object' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Adverb (never) สามารถแทรกกลาง Verb Group ระหว่าง has และ seen ได้',
        distractorExplanations: {
          B: 'Subject คือ She',
          C: 'Main Verb คือ seen',
          D: 'Direct Object คือ snow',
        },
      },
      {
        promptTh: 'ข้อใดคือโครงสร้างที่ถูกต้องเมื่อมีทั้ง Modal และ Primary Auxiliary?',
        options: [
          { id: 'A', text: 'Aux + Modal + Main Verb' },
          { id: 'B', text: 'Main Verb + Modal + Aux' },
          { id: 'C', text: 'Modal + Aux + Main Verb' },
          { id: 'D', text: 'Modal + Main Verb + Aux' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Modal ต้องมาก่อน Auxiliary เสมอ เช่น must (Modal) + have (Aux) + gone (Main Verb)',
        distractorExplanations: {
          A: 'Modal ไม่สามารถตามหลัง Aux ได้ (เช่น *is can go ผิด)',
          B: 'Main Verb ต้องอยู่ท้ายสุดของกลุ่มกริยา',
          D: 'Aux ต้องอยู่หน้า Main Verb ไม่ใช่ตามหลัง',
        },
      },
      {
        promptTh: 'ในประโยค "The birds are singing." ถ้าต้องการเปลี่ยนเป็นประโยคที่มี Modal "can" ต้องเขียนอย่างไร?',
        options: [
          { id: 'A', text: 'The birds can singing.' },
          { id: 'B', text: 'The birds can sing.' },
          { id: 'C', text: 'The birds are can sing.' },
          { id: 'D', text: 'The birds can to sing.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใช้ Modal "can" + กริยารูปฐาน "sing"',
        distractorExplanations: {
          A: 'หลัง can ต้องเป็นรูปฐาน sing ไม่ใช่ V-ing',
          C: 'ห้ามวาง are หน้า can',
          D: 'ห้ามใส่ to หลัง can',
        },
      },
    ],
    summary: [
      'Verb Element (V) ในระดับประโยคอาจเป็นกริยาคำเดียว หรือ Verb Group (เช่น can speak, are studying)',
      'Modal และ Auxiliary ช่วยบอกกาล ทัศนภาวะ และรูปแบบประโยค แต่แกนความหมายอยู่ที่ Main Verb',
      'หลัง Modal Verb ต้องใช้ Base Form (V1) เสมอโดยไม่ผันและไม่ใส่ to',
    ],
    summaryEn: 'The clause-level Verb function can be realized by a single main verb or a multi-word verb group (Modal/Aux + Main Verb).',
    relatedLessons: ['F-M01-L03', 'F-M02-L01', 'F-M03-L02'],
    nextLessonId: 'F-M02-L03',
  }),

  // =========================================================================
  // F-M02-L03: Object (Direct & Indirect Object)
  // =========================================================================
  createFullLesson({
    id: 'F-M02-L03',
    titleEn: 'Object: Direct Object (DO) & Indirect Object (IO)',
    titleTh: 'กรรม (Object): กรรมตรง (DO) และกรรมรอง (IO)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M02-L01', 'F-M02-L02'],
    objectives: [
      {
        th: 'แยก Direct Object (DO) และ Indirect Object (IO) ในประโยคเช่น She gave me a gift. ได้ถูกต้อง',
        en: 'Distinguish Direct Object (DO) from Indirect Object (IO) in sentences like "She gave me a gift."',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจความแตกต่างระหว่างโครงสร้าง S + V + IO + DO กับ S + V + DO + to/for + Recipient',
        en: 'Understand the alternation between S + V + IO + DO and S + V + DO + to/for + Recipient.',
        bloom: 'understanding',
      },
      {
        th: 'แปลงรูปประโยคที่มีกรรม 2 ตัวให้ถูกต้องทั้งสองแบบ และใช้รูป Pronoun กรรม (me, him, them) ได้ถูกตำแหน่ง',
        en: 'Transform ditransitive sentences between IO+DO and DO+PP patterns using object pronouns accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Object (กรรม) คือคำนาม นามวลี หรือสรรพนามที่รับผลการกระทำของสกรรมกริยา (Transitive Verb) แบ่งเป็น Direct Object (DO: สิ่งที่ถูกกระทำโดยตรง) และ Indirect Object (IO: ผู้รับสิ่งนั้น เช่น me ใน She gave me a gift)',
      en: 'An Object is the NP or Pronoun that receives the action of a transitive verb: a Direct Object (DO) is directly affected, while an Indirect Object (IO) is the recipient or beneficiary.',
      altNoteTh: 'เมื่อย้ายผู้รับไปไว้หลังบุพบท to หรือ for (เช่น gave a gift to me) คำว่า "to me" จะวิเคราะห์เป็น Prepositional Phrase (PP / Adverbial หรือ Prepositional Object) ไม่ใช่ Indirect Object รูปแบบวางหน้า DO โดยตรง',
    },
    concepts: [
      {
        headingTh: 'วิธีทดสอบ DO vs IO: ถามว่า "ให้อะไร?" กับ "ให้ใคร?"',
        explanationTh: 'ในประโยค "She gave me a gift." กริยาคือ gave; สิ่งที่ถูกส่งมอบโดยตรงคือ a gift (DO) ส่วนผู้รับคือ me (IO) โดย IO จะวางอยู่หน้า DO เสมอเมื่อไม่มีคำบุพบท',
        whyItMattersTh: 'ช่วยให้ไม่สลับตำแหน่งกรรมสองตัว และไม่สับสนว่าคำนามตัวหลังเป็น Object Complement (ดูในบทถัดไป)',
      },
      {
        headingTh: 'กริยาที่รับกรรม 2 ตัว (Ditransitive Verbs)',
        explanationTh: 'กริยาอย่าง give, send, buy, show, tell, teach สามารถรับทั้ง IO และ DO ได้ แต่ต้องระวังว่ากริยาบางคำ (เช่น explain, suggest) ไม่ยอมให้วางคนไว้หน้าสิ่งของตรงๆ (*explain me the rule ผิด ต้องใช้ explain the rule to me)',
        whyItMattersTh: 'ป้องกันข้อผิดพลาดที่พบบ่อยที่สุดของผู้เรียนไทยในการแปลตรงตัวจากภาษาไทย ("อธิบายฉันหน่อย")',
      },
    ],
    rules: [
      {
        ruleTh: 'เมื่อมีทั้ง IO และ DO โดยไม่ใช้บุพบท ต้องเรียงลำดับ S + V + IO (ผู้รับ) + DO (สิ่งของ) เสมอ',
        scopeTh: 'ใช้กับกริยา ditransitive เช่น give, send, buy, show, tell',
      },
      {
        ruleTh: 'สรรพนามที่ทำหน้าที่เป็น Object (ทั้ง DO และ IO) ต้องใช้รูป Object Pronoun (me, you, him, her, it, us, them)',
        scopeTh: 'ห้ามใช้ Subject Pronoun (I, he, she, they) ในตำแหน่งกรรม',
      },
    ],
    patterns: [
      {
        formula: 'S + V + IO + DO',
        symbols: [
          { symbol: 'IO', meaningTh: 'Indirect Object (ผู้รับผล มักเป็นคน)' },
          { symbol: 'DO', meaningTh: 'Direct Object (สิ่งที่ถูกกระทำโดยตรง)' },
        ],
        usageNoteTh: 'สลับเป็น S + V + DO + to/for + Recipient ได้เมื่อต้องการเน้นหรือเมื่อ DO สั้นกว่า',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I love English.',
        translationTh: 'ฉันรักภาษาอังกฤษ',
        analysisTh: 'ประโยคมีกรรมตัวเดียวคือ English ทำหน้าที่ Direct Object (O / DO)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'love', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO', noteTh: 'กรรมตรงตัวเดียว' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She gave me a gift.',
        translationTh: 'เธอให้ของขวัญแก่ฉัน',
        analysisTh: 'me เป็น Indirect Object (ผู้รับ) และ a gift เป็น Direct Object (สิ่งที่ให้)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'gave', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO', noteTh: 'กรรมรอง (ผู้รับ)' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'gift', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head ของ DO "a gift"' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He sent his friend an email.',
        translationTh: 'เขาส่งอีเมลให้เพื่อนของเขา',
        analysisTh: 'his friend เป็น IO และ an email เป็น DO',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'sent', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'his', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'friend', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'email', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Mom bought us warm jackets.',
        translationTh: 'แม่ซื้อเสื้อกันหนาวอุ่นๆ ให้พวกเรา',
        analysisTh: 'us เป็น IO (ผู้รับประโยชน์) และ warm jackets เป็น DO (สิ่งที่ซื้อ)',
        tokens: [
          { text: 'Mom', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'us', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO' },
          { text: 'warm', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'jackets', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She gave a gift to me.',
        translationTh: 'เธอให้ของขวัญแก่ฉัน',
        analysisTh: 'แบบมีบุพบท: a gift เป็น DO และ "to me" เป็น PP บอกผู้รับอยู่หลัง DO',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'gave', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'gift', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท to' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างกรรมคู่ (IO + DO): She gave me a gift.',
      sentence: 'She gave me a gift.',
      translationTh: 'เธอให้ของขวัญแก่ฉัน',
      bracketNotation: '[S [NP [Pron She]] [VP [V gave] [NP [Pron me]] [NP [Det a] [N gift]]]]',
    },
    comparisons: [
      {
        structureA: 'S + V + IO + DO',
        structureB: 'S + V + DO + to/for + NP',
        differenceTh: 'แบบแรกวางผู้รับ (IO) หน้าสิ่งของ (DO) โดยไม่มีบุพบท ส่วนแบบหลังวาง DO ก่อนแล้วตามด้วย PP (to/for + ผู้รับ)',
        exampleA: 'She gave me a gift.',
        exampleB: 'She gave a gift to me.',
      },
      {
        structureA: 'Direct Object (DO)',
        structureB: 'Indirect Object (IO)',
        differenceTh: 'DO คือสิ่งที่ถูกส่งมอบ/กระทำโดยตรง ส่วน IO คือผู้รับสิ่งนั้นหรือผู้ได้รับประโยชน์',
        exampleA: 'a gift (สิ่งที่ให้ = DO)',
        exampleB: 'me (ผู้รับ = IO)',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาอย่าง explain, suggest, describe ใช้โครงสร้าง IO + DO ไม่ได้',
        detailTh: 'แม้ความหมายจะคล้ายการส่งต่อข้อมูล แต่กริยากลุ่มนี้ต้องใช้ S + V + DO + to + person เท่านั้น',
        registerNoteTh: 'พบบ่อยในข้อสอบและการเขียนเชิงวิชาการ',
        example: 'Incorrect: *He explained me the rule. -> Correct: He explained the rule to me.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She gave a gift me.',
        corrected: 'She gave me a gift.',
        whyTh: 'ถ้าไม่มีบุพบท to ต้องวาง IO (me) ไว้หน้า DO (a gift) เสมอ',
      },
      {
        incorrect: 'He explained me the lesson.',
        corrected: 'He explained the lesson to me.',
        whyTh: 'explain ไม่ใช้โครงสร้าง IO + DO ต้องใช้ to + me หลัง DO',
      },
      {
        incorrect: 'They invited I to the party.',
        corrected: 'They invited me to the party.',
        whyTh: 'ตำแหน่ง Object ต้องใช้ Object Pronoun (me) ไม่ใช่ Subject Pronoun (I)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "She gave me a gift." คำว่า "me" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Direct Object (DO)' },
          { id: 'B', text: 'Indirect Object (IO)' },
          { id: 'C', text: 'Subject (S)' },
          { id: 'D', text: 'Subject Complement (SC)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'me เป็นผู้รับของขวัญ จึงทำหน้าที่ Indirect Object (IO)',
        hints: ['ถามว่า "ให้อะไร" = DO, "ให้ใคร" = IO'],
      },
      {
        promptTh: 'ในประโยค "She gave me a gift." คำว่า "a gift" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Direct Object (DO)' },
          { id: 'B', text: 'Indirect Object (IO)' },
          { id: 'C', text: 'Adverbial (A)' },
          { id: 'D', text: 'Head of Subject' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'a gift คือสิ่งที่ถูกให้โดยตรง จึงเป็น Direct Object (DO)',
        hints: ['ให้ "อะไร"?'],
      },
      {
        promptTh: 'ข้อใดเขียนประโยค "ให้" โดยใช้บุพบท to ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'He sent to me a letter.' },
          { id: 'B', text: 'He sent a letter to me.' },
          { id: 'C', text: 'He sent a letter me.' },
          { id: 'D', text: 'He sent I a letter.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'โครงสร้างที่มีบุพบทคือ S + V + DO + to + Recipient = He sent a letter to me.',
        hints: ['วาง DO ก่อน แล้วค่อยตามด้วย to + ผู้รับ'],
      },
      {
        promptTh: 'เลือกประโยคที่ใช้คำสรรพนามในตำแหน่งกรรมถูกต้อง:',
        options: [
          { id: 'A', text: 'The teacher gave we a quiz.' },
          { id: 'B', text: 'The teacher gave us a quiz.' },
          { id: 'C', text: 'The teacher gave our a quiz.' },
          { id: 'D', text: 'The teacher gave they a quiz.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'us เป็นรูป Object Pronoun ของ we จึงใช้ในตำแหน่ง IO ได้ถูกต้อง',
        hints: ['Object Pronouns: me, us, you, him, her, it, them'],
      },
      {
        promptTh: 'ข้อใดใช้กริยา explain ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Please explain me this word.' },
          { id: 'B', text: 'Please explain this word to me.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'explain ต้องใช้ explain + สิ่งที่อธิบาย + to + คน',
        hints: ['explain เป็นข้อยกเว้นของโครงสร้าง S + V + IO + DO'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ระบุ IO และ DO ในประโยค: "Tom showed his friends the photos."',
        options: [
          { id: 'A', text: 'IO = the photos, DO = his friends' },
          { id: 'B', text: 'IO = his friends, DO = the photos' },
          { id: 'C', text: 'IO = Tom, DO = his friends' },
          { id: 'D', text: 'มีเฉพาะ DO ไม่มี IO' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Tom ให้เพื่อนๆ (IO: his friends) ดูรูปถ่าย (DO: the photos)',
      },
      {
        promptTh: 'แปลงประโยค "Dad bought me a new bike." ให้ใช้บุพบท for:',
        options: [
          { id: 'A', text: 'Dad bought a new bike for me.' },
          { id: 'B', text: 'Dad bought for me a new bike.' },
          { id: 'C', text: 'Dad bought a new bike to me.' },
          { id: 'D', text: 'Dad bought me for a new bike.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'bought ใช้คู่กับบุพบท for: Dad bought a new bike for me.',
      },
      {
        promptTh: 'ข้อใดไม่มี Indirect Object?',
        options: [
          { id: 'A', text: 'She told us a funny story.' },
          { id: 'B', text: 'He read a book.' },
          { id: 'C', text: 'I sent him a message.' },
          { id: 'D', text: 'They offered me a seat.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'He read a book มีเฉพาะ Direct Object (a book) ไม่มีผู้รับ (IO)',
      },
      {
        promptTh: 'ประโยคใดเรียงลำดับกรรมถูกต้อง?',
        options: [
          { id: 'A', text: 'She passed the salt me.' },
          { id: 'B', text: 'She passed me the salt.' },
          { id: 'C', text: 'She passed to me the salt.' },
          { id: 'D', text: 'She passed the salt for me.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เรียง S + V + IO (me) + DO (the salt)',
      },
      {
        promptTh: 'ในประโยค "The guide showed the tourists the temple." คำว่า "the temple" มีหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Subject' },
          { id: 'B', text: 'Indirect Object' },
          { id: 'C', text: 'Direct Object' },
          { id: 'D', text: 'Adverbial' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'the temple คือสิ่งที่ถูกนำไปให้ดู จึงเป็น Direct Object (DO)',
      },
      {
        promptTh: 'ข้อใดใช้ Pronoun ในตำแหน่ง Object ไม่ถูกต้อง?',
        options: [
          { id: 'A', text: 'I saw them at the mall.' },
          { id: 'B', text: 'She called him last night.' },
          { id: 'C', text: 'My friend helped I with math.' },
          { id: 'D', text: 'We sent her a postcard.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C ต้องใช้ me แทน I เพราะอยู่หลังกริยา helped',
      },
    ],
    assessment: [
      {
        promptTh: 'ในประโยค "She gave me a gift." ข้อใดวิเคราะห์คำและหน้าที่ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'me = IO, a gift = DO' },
          { id: 'B', text: 'me = DO, a gift = IO' },
          { id: 'C', text: 'me = SC, a gift = OC' },
          { id: 'D', text: 'me = Subject, a gift = Object' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'gave เป็น ditransitive verb: me (ผู้รับ) = IO และ a gift (สิ่งที่ให้) = DO',
        distractorExplanations: {
          B: 'สลับบทบาทระหว่างผู้รับกับสิ่งของ',
          C: 'gave ไม่ใช่ linking verb และ a gift ไม่ได้ขยาย me ให้เป็น OC',
          D: 'Subject ของประโยคคือ She',
        },
      },
      {
        promptTh: 'ข้อใดเขียนถูกต้องตามไวยากรณ์?',
        options: [
          { id: 'A', text: 'Can you suggest me a good restaurant?' },
          { id: 'B', text: 'Can you suggest a good restaurant to me?' },
          { id: 'C', text: 'Can you suggest a good restaurant me?' },
          { id: 'D', text: 'Can you suggest to me a good restaurant?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'suggest ใช้โครงสร้าง suggest + DO + to + person เท่านั้น',
        distractorExplanations: {
          A: 'suggest ไม่ใช้โครงสร้าง IO + DO แบบไม่มี to',
          C: 'วาง DO หน้า IO โดยไม่มีบุพบทไม่ได้',
          D: 'ไม่ควรคั่น to me ไว้หน้า DO สั้นๆ แทนที่จะวางหลัง DO',
        },
      },
      {
        promptTh: 'ประโยคใดที่มีโครงสร้าง S + V + IO + DO?',
        options: [
          { id: 'A', text: 'They named their baby Leo.' },
          { id: 'B', text: 'She made him a cup of tea.' },
          { id: 'C', text: 'He is a good teacher.' },
          { id: 'D', text: 'We walked in the park.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'She (S) made (V) him (IO: ทำให้ใคร) a cup of tea (DO: ทำอะไร)',
        distractorExplanations: {
          A: 'Leo เป็น Object Complement (OC) เพราะ Leo = their baby ไม่ใช่สิ่งของที่ส่งให้',
          C: 'a good teacher เป็น Subject Complement (SC)',
          D: 'in the park เป็น Adverbial (A)',
        },
      },
      {
        promptTh: 'ถ้าเปลี่ยน "I wrote him a letter." เป็นโครงสร้างที่ใช้บุพบท จะได้ข้อใด?',
        options: [
          { id: 'A', text: 'I wrote a letter to him.' },
          { id: 'B', text: 'I wrote a letter him.' },
          { id: 'C', text: 'I wrote to him a letter.' },
          { id: 'D', text: 'I wrote a letter of him.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'S + V + DO + to + Recipient -> I wrote a letter to him.',
        distractorExplanations: {
          B: 'ขาดบุพบท to เมื่อวาง DO ไว้หน้าผู้รับ',
          C: 'ลำดับมาตรฐานคือวาง DO ก่อน PP (to him)',
          D: 'ใช้บุพบท to สำหรับผู้รับ ไม่ใช่ of',
        },
      },
      {
        promptTh: 'ในประโยค "The coach gave the players clear instructions." คำว่า "the players" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Subject' },
          { id: 'B', text: 'Direct Object' },
          { id: 'C', text: 'Indirect Object' },
          { id: 'D', text: 'Object Complement' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'the players เป็นผู้รับคำแนะนำ จึงทำหน้าที่ Indirect Object (IO)',
        distractorExplanations: {
          A: 'Subject คือ The coach',
          B: 'Direct Object คือ clear instructions',
          D: 'the players ไม่ได้เป็นคุณลักษณะหรือชื่อใหม่ของกรรมอื่น',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Pronoun ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'Her gave we a present.' },
          { id: 'B', text: 'She gave us a present.' },
          { id: 'C', text: 'She gave our a present.' },
          { id: 'D', text: 'She gave we a present.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'She (Subject Pronoun) + gave + us (Object Pronoun) + a present',
        distractorExplanations: {
          A: 'Her เป็นรูปกรรม ใช้เป็น Subject ไม่ได้ และ we เป็นรูปประธาน',
          C: 'our เป็น Determiner ต้องมีนามตามหลัง',
          D: 'we เป็นรูปประธาน ใช้เป็น IO ไม่ได้',
        },
      },
    ],
    summary: [
      'Direct Object (DO) คือสิ่งที่ถูกกระทำโดยตรง ส่วน Indirect Object (IO) คือผู้รับผล',
      'เมื่อไม่มีบุพบท ต้องเรียง S + V + IO + DO เช่น She gave me a gift.',
      'กริยาบางคำ (เช่น explain, suggest) ต้องใช้ S + V + DO + to + person เท่านั้น',
    ],
    summaryEn: 'Direct Objects receive the action directly while Indirect Objects are recipients, ordered as S + V + IO + DO (or S + V + DO + to/for + Recipient).',
    relatedLessons: ['F-M02-L01', 'F-M02-L04', 'F-M03-L05'],
    nextLessonId: 'F-M02-L04',
  }),

  // =========================================================================
  // F-M02-L04: Complement (SC & OC)
  // =========================================================================
  createFullLesson({
    id: 'F-M02-L04',
    titleEn: 'Complement: Subject & Object Complement',
    titleTh: 'ส่วนเติมเต็ม (Complement): เติมเต็มประธาน (SC) และกรรม (OC)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M02-L01', 'F-M02-L03'],
    objectives: [
      {
        th: 'แยก Subject Complement (SC เช่น She is happy.) และ Object Complement (OC เช่น They made me happy.) ได้ถูกต้อง',
        en: 'Distinguish Subject Complement (SC) from Object Complement (OC).',
        bloom: 'recognition',
      },
      {
        th: 'แยก Complement ออกจาก Object (O) ได้โดยดูจากชนิดกริยาและความสัมพันธ์ความหมาย (=)',
        en: 'Distinguish Complements from Objects using verb type and coreference/predication.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ Adjective และ Noun Phrase ในตำแหน่ง SC และ OC ได้อย่างถูกต้อง (ไม่ใช้ Adverb แทน Adjective หลัง Linking Verb)',
        en: 'Use Adjective Phrases and Noun Phrases accurately as SC and OC.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Complement (ส่วนเติมเต็ม) คือคำหรือวลีที่จำเป็นต้องมีเพื่อเติมเต็มความหมายของ Subject (Subject Complement: SC หลัง Linking Verb เช่น She is happy) หรือเติมเต็มความหมายของ Object (Object Complement: OC เช่น They made me happy)',
      en: 'A Complement is an obligatory phrase (typically AdjP or NP) that characterizes or identifies the Subject (SC, after a linking verb) or the Object (OC).',
      altNoteTh: 'แตกต่างจาก Object ตรงที่ Complement มักบอกสถานะ คุณลักษณะ หรือตัวตนเดียวกันกับ S หรือ O (เปรียบเสมือนเครื่องหมาย =) ไม่ใช่ผู้ถูกกระทำอีกฝ่ายหนึ่ง',
    },
    concepts: [
      {
        headingTh: 'Subject Complement (SC): S = SC ผ่าน Linking Verb',
        explanationTh: 'หลัง Linking Verbs (เช่น be, become, seem, look, feel, taste) สิ่งที่ตามมาไม่ได้ถูกกระทำ แต่มาบอกลักษณะหรือตัวตนของ Subject เช่น "She is happy." (She = happy) หรือ "She is a doctor." (She = a doctor)',
        whyItMattersTh: 'ช่วยอธิบายว่าทำไมประโยคอย่าง "The soup tastes good." จึงใช้ Adjective (good) ไม่ใช่ Adverb (well)',
      },
      {
        headingTh: 'Object Complement (OC): O = OC หลังกริยาเฉพาะ',
        explanationTh: 'ในประโยค "They made me happy." คำว่า happy ไม่ได้ขยายกริยา made และไม่ใช่สิ่งที่ถูกส่งให้แบบ IO+DO แต่บอกผลหรือสภาพที่เกิดขึ้นกับกรรม "me" (me -> happy) เช่นเดียวกับ "They elected him president." (him = president)',
        whyItMattersTh: 'ทำให้แยกประโยค SVOC (They made me happy) ออกจาก SVOO (She gave me a gift) ได้อย่างเด็ดขาด',
      },
    ],
    rules: [
      {
        ruleTh: 'หลัง Linking Verb (be, seem, become, feel, look, taste, smell, sound) ใช้ Adjective (ไม่ใช่ Adverb) เป็น Subject Complement',
        scopeTh: 'ใช้เมื่อกริยานั้นเชื่อมประธานกับคุณลักษณะ (เช่น feel happy, look tired)',
      },
      {
        ruleTh: 'ในโครงสร้าง SVOC ส่วน OC (AdjP หรือ NP) ต้องวางหลัง Object ทันที เพื่อขยายหรือระบุสถานะของ Object นั้น',
        scopeTh: 'ใช้กับกริยากลุ่ม make, keep, find, consider, call, name, elect',
      },
    ],
    patterns: [
      {
        formula: 'S + Linking Verb + SC  |  S + V + O + OC',
        symbols: [
          { symbol: 'SC', meaningTh: 'Subject Complement (เติมเต็ม S เช่น happy, a teacher)' },
          { symbol: 'OC', meaningTh: 'Object Complement (เติมเต็ม O เช่น happy ใน made me happy)' },
        ],
        usageNoteTh: 'ทดสอบความต่าง: ใน SVOC ลองเชื่อม O + is/became + OC จะได้ความหมายตรงกัน (me -> happy)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She is happy.',
        translationTh: 'เธอมีความสุข',
        analysisTh: 'is เป็น Linking Verb และ happy (AdjP) เป็น Subject Complement (SC) บอกสภาพของ She',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'happy', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'เติมเต็มประธาน She' },
        ],
      },
      {
        level: 'easy',
        sentence: 'He became a doctor.',
        translationTh: 'เขากลายเป็นหมอ',
        analysisTh: 'a doctor (NP) เป็น Subject Complement (SC) ระบุตัวตนของ He หลัง linking verb became',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'became', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'doctor', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head ของ SC NP' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They made me happy.',
        translationTh: 'พวกเขาทำให้ฉันมีความสุข',
        analysisTh: 'me เป็น Object (O) และ happy (AdjP) เป็น Object Complement (OC) บอกผลที่เกิดกับ me',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'made', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ made' },
          { text: 'happy', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'OC', noteTh: 'เติมเต็มกรรม me' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The news kept us calm.',
        translationTh: 'ข่าวสารทำให้พวกเราสงบสติอารมณ์ได้',
        analysisTh: 'us เป็น O และ calm (AdjP) เป็น OC บอกสภาพของ us',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'news', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'kept', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'us', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'calm', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'OC' },
        ],
      },
      {
        level: 'hard',
        sentence: 'They named their cat Lucky.',
        translationTh: 'พวกเขาตั้งชื่อแมวของพวกเขาว่าลัคกี้',
        analysisTh: 'their cat เป็น O และ Lucky (N/NP) เป็น OC ระบุชื่อของ their cat',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'named', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'their', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'cat', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'Lucky', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'OC', noteTh: 'NP ทำหน้าที่ OC' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Object Complement (SVOC): They made me happy.',
      sentence: 'They made me happy.',
      translationTh: 'พวกเขาทำให้ฉันมีความสุข',
      bracketNotation: '[S [NP [Pron They]] [VP [V made] [NP [Pron me]] [AdjP [Adj happy]]]]',
    },
    comparisons: [
      {
        structureA: 'Subject Complement (SC)',
        structureB: 'Object Complement (OC)',
        differenceTh: 'SC เติมเต็ม Subject หลัง linking verb (She is happy) ส่วน OC เติมเต็ม Object (They made me happy)',
        exampleA: 'She is happy. (happy ขยาย She)',
        exampleB: 'They made me happy. (happy ขยาย me)',
      },
      {
        structureA: 'SVOO (IO + DO)',
        structureB: 'SVOC (O + OC)',
        differenceTh: 'ใน SVOO คำนามสองตัวเป็นคนละสิ่ง (me ≠ a gift) ส่วนใน SVOC คำหลังระบุลักษณะ/ตัวตนของกรรมตัวหน้า (him = captain)',
        exampleA: 'She gave me a gift.',
        exampleB: 'They elected him captain.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาประสาทสัมผัส (look, feel, smell, taste) ใช้เป็นทั้ง Action Verb และ Linking Verb',
        detailTh: 'ถ้าใช้ในความหมาย "แสดงสภาพ" จะเป็น Linking Verb ตามด้วย Adj (SC) แต่ถ้าใช้ในความหมาย "กระทำ" จะตามด้วย Object หรือ Adverb',
        registerNoteTh: 'เช่น He looked angry. (ดูโกรธ: SC) vs He looked angrily at me. (จ้องอย่างโกรธเคือง: Adv)',
        example: 'She looks tired. (SC = Adj) vs She looked carefully at the map. (Adv)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She looks happily today.',
        corrected: 'She looks happy today.',
        whyTh: 'looks ในที่นี้เป็น Linking Verb เชื่อมประธานกับสภาพ จึงต้องใช้ Adjective (happy) เป็น SC ไม่ใช่ Adverb (happily)',
      },
      {
        incorrect: 'They made me happily.',
        corrected: 'They made me happy.',
        whyTh: 'happy เป็น Object Complement ขยาย me (Pronoun/Noun) จึงต้องใช้ Adjective ไม่ใช่ Adverb',
      },
      {
        incorrect: 'The soup tastes deliciously.',
        corrected: 'The soup tastes delicious.',
        whyTh: 'tastes เป็น Linking Verb บอกรสชาติของ The soup จึงต้องตามด้วย Adjective (delicious)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "She is happy." คำว่า "happy" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Direct Object (DO)' },
          { id: 'B', text: 'Subject Complement (SC)' },
          { id: 'C', text: 'Object Complement (OC)' },
          { id: 'D', text: 'Adverbial (A)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'happy อยู่หลัง linking verb "is" และบอกสภาพของประธาน She จึงเป็น Subject Complement (SC)',
        hints: ['is เป็น Linking Verb เชื่อมประธานกับสภาพ'],
      },
      {
        promptTh: 'ในประโยค "They made me happy." คำว่า "happy" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Subject Complement (SC)' },
          { id: 'B', text: 'Object Complement (OC)' },
          { id: 'C', text: 'Indirect Object (IO)' },
          { id: 'D', text: 'Head (H)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'happy ตามหลังกรรม me และบอกผลที่เกิดกับ me จึงเป็น Object Complement (OC)',
        hints: ['happy ขยาย They หรือขยาย me?'],
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "This coffee smells ___."',
        options: [
          { id: 'A', text: 'good' },
          { id: 'B', text: 'well' },
          { id: 'C', text: 'goodly' },
          { id: 'D', text: 'nicely' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'smells เป็น Linking Verb จึงใช้ Adjective (good) เป็น SC',
        hints: ['Linking Verb + Adjective'],
      },
      {
        promptTh: 'ข้อใดมี Noun Phrase ทำหน้าที่เป็น Subject Complement (SC)?',
        options: [
          { id: 'A', text: 'He kicked the ball.' },
          { id: 'B', text: 'She became a pilot.' },
          { id: 'C', text: 'They met a pilot.' },
          { id: 'D', text: 'We called him a hero.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'became เป็น Linking Verb และ a pilot = She จึงเป็น Subject Complement',
        hints: ['หาประโยคที่ S = NP หลัง Linking Verb'],
      },
      {
        promptTh: 'ในประโยค "Please keep the room clean." คำว่า "clean" ขยายคำใด?',
        options: [
          { id: 'A', text: 'Please' },
          { id: 'B', text: 'keep' },
          { id: 'C', text: 'the room (Object)' },
          { id: 'D', text: 'ไม่มีคำที่ขยาย' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'clean เป็น Object Complement (OC) บอกสภาพของกรรม "the room"',
        hints: ['ทำให้ "ห้อง" สะอาด'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ระบุหน้าที่ของคำที่ขีดเส้น: "The students seemed [excited]."',
        options: [
          { id: 'A', text: 'Direct Object' },
          { id: 'B', text: 'Subject Complement (SC)' },
          { id: 'C', text: 'Object Complement (OC)' },
          { id: 'D', text: 'Adverbial' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'seemed เป็น Linking Verb ดังนั้น excited จึงเป็น Subject Complement ขยาย The students',
      },
      {
        promptTh: 'ระบุหน้าที่ของคำที่ขีดเส้น: "We found the movie [boring]."',
        options: [
          { id: 'A', text: 'Subject Complement (SC)' },
          { id: 'B', text: 'Object Complement (OC)' },
          { id: 'C', text: 'Indirect Object (IO)' },
          { id: 'D', text: 'Main Verb' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'boring บอกลักษณะของกรรม "the movie" ในโครงสร้าง SVOC',
      },
      {
        promptTh: 'ประโยคใดมีโครงสร้าง SVOC?',
        options: [
          { id: 'A', text: 'She bought her sister a dress.' },
          { id: 'B', text: 'They painted the wall white.' },
          { id: 'C', text: 'The sky turned dark.' },
          { id: 'D', text: 'He sent me a letter.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'They (S) painted (V) the wall (O) white (OC: ทำให้ผนังเป็นสีขาว)',
      },
      {
        promptTh: 'ข้อใดใช้คำถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'You sound tiredly.' },
          { id: 'B', text: 'You sound tired.' },
          { id: 'C', text: 'The music made me sadly.' },
          { id: 'D', text: 'He felt nervously before the test.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'sound เป็น Linking Verb จึงใช้ Adjective (tired) เป็น SC',
      },
      {
        promptTh: 'ในประโยค "They elected Lisa class president." คำว่า "class president" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Indirect Object' },
          { id: 'B', text: 'Direct Object' },
          { id: 'C', text: 'Object Complement (OC)' },
          { id: 'D', text: 'Subject Complement (SC)' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'class president เป็นตำแหน่งของกรรม Lisa (Lisa = class president) จึงเป็น OC',
      },
      {
        promptTh: 'ข้อใดแยกความต่างระหว่าง "She made me a cake." กับ "She made me happy." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'ประโยคแรกเป็น IO + DO ส่วนประโยคหลังเป็น O + OC' },
          { id: 'B', text: 'ทั้งสองประโยคเป็น IO + DO เหมือนกัน' },
          { id: 'C', text: 'ทั้งสองประโยคเป็น O + OC เหมือนกัน' },
          { id: 'D', text: 'ประโยคแรกเป็น O + OC ส่วนประโยคหลังเป็น IO + DO' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'me ≠ a cake (ทำให้ฉันได้เค้ก = IO+DO) ส่วน me -> happy (ทำให้ฉันมีสภาพ happy = O+OC)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเปรียบเทียบ "She is happy." และ "They made me happy." ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'happy ในประโยคแรกเป็น SC (เติมเต็ม She) ส่วนในประโยคหลังเป็น OC (เติมเต็ม me)' },
          { id: 'B', text: 'happy ในทั้งสองประโยคเป็น Adverbial' },
          { id: 'C', text: 'happy ในประโยคแรกเป็น Object ส่วนในประโยคหลังเป็น Subject' },
          { id: 'D', text: 'happy ในประโยคแรกเป็น OC ส่วนในประโยคหลังเป็น SC' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'is เป็น Linking Verb ตามด้วย SC; made me happy เป็นโครงสร้าง SVOC โดย happy เป็น OC',
        distractorExplanations: {
          B: 'happy เป็น AdjP ทำหน้าที่ Complement ไม่ใช่ Adverbial',
          C: 'Adjective ไม่ทำหน้าที่เป็น Subject หรือ Object ในประโยคนี้',
          D: 'สลับตำแหน่ง SC และ OC กัน',
        },
      },
      {
        promptTh: 'ประโยคใดผิดไวยากรณ์เพราะใช้ Adverb แทน Adjective ในตำแหน่ง Complement?',
        options: [
          { id: 'A', text: 'She spoke softly.' },
          { id: 'B', text: 'The food smells wonderfully.' },
          { id: 'C', text: 'He runs fast.' },
          { id: 'D', text: 'They kept the door open.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'smells เป็น Linking Verb ต้องตามด้วย Adjective (wonderful) ไม่ใช่ Adverb (wonderfully)',
        distractorExplanations: {
          A: 'spoke เป็น Action Verb ใช้ Adverb (softly) ถูกต้องแล้ว',
          C: 'runs เป็น Action Verb ใช้ fast ได้ถูกต้อง',
          D: 'open เป็น Adjective ทำหน้าที่ OC ถูกต้องแล้ว',
        },
      },
      {
        promptTh: 'ในประโยค "I consider him my best friend." ส่วนใดคือ Object Complement (OC)?',
        options: [
          { id: 'A', text: 'I' },
          { id: 'B', text: 'him' },
          { id: 'C', text: 'my best friend' },
          { id: 'D', text: 'consider' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'my best friend (NP) ทำหน้าที่ OC ระบุสถานะของกรรม him',
        distractorExplanations: {
          A: 'I เป็น Subject',
          B: 'him เป็น Object',
          D: 'consider เป็น Main Verb',
        },
      },
      {
        promptTh: 'ข้อใดเป็นประโยค SVC (Subject + Verb + Subject Complement)?',
        options: [
          { id: 'A', text: 'He lives in Bangkok.' },
          { id: 'B', text: 'The weather became chilly.' },
          { id: 'C', text: 'She opened the box.' },
          { id: 'D', text: 'They gave him a prize.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'The weather (S) became (V: linking) chilly (SC)',
        distractorExplanations: {
          A: 'in Bangkok เป็น Adverbial บอกสถานที่ (SVA)',
          C: 'the box เป็น Direct Object (SVO)',
          D: 'him เป็น IO และ a prize เป็น DO (SVOO)',
        },
      },
      {
        promptTh: 'ประโยคใดมี Noun Phrase ทำหน้าที่เป็น Object Complement (OC)?',
        options: [
          { id: 'A', text: 'They called the dog Max.' },
          { id: 'B', text: 'Max is a friendly dog.' },
          { id: 'C', text: 'I bought a friendly dog.' },
          { id: 'D', text: 'The dog slept peacefully.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Max (NP) เป็นชื่อที่ตั้งให้กรรม the dog จึงเป็น OC',
        distractorExplanations: {
          B: 'a friendly dog เป็น SC',
          C: 'a friendly dog เป็น DO',
          D: 'peacefully เป็น Adverbial',
        },
      },
      {
        promptTh: 'เพราะเหตุใด "happy" ใน "They made me happy." จึงไม่ใช่นามหรือกรรมรอง?',
        options: [
          { id: 'A', text: 'เพราะ happy เป็น Adjective ที่บอกสภาพที่เกิดขึ้นกับกรรม me' },
          { id: 'B', text: 'เพราะ happy เป็นกริยาช่วย' },
          { id: 'C', text: 'เพราะ happy ขยายประธาน They' },
          { id: 'D', text: 'เพราะ happy เป็นคำนาม' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'happy เป็น AdjP ที่ทำหน้าที่ Object Complement (OC) บอกสภาพของกรรม me',
        distractorExplanations: {
          B: 'happy ไม่ใช่กริยาช่วย',
          C: 'ในความหมายนี้ ผู้ที่ happy คือ me ไม่ใช่ They',
          D: 'happy เป็น Adjective ไม่ใช่คำนาม',
        },
      },
    ],
    summary: [
      'Subject Complement (SC) อยู่หลัง Linking Verb เพื่อเติมเต็มประธาน (She is happy.)',
      'Object Complement (OC) อยู่หลัง Object เพื่อเติมเต็มกรรม (They made me happy.)',
      'Complement มักเป็น AdjP หรือ NP ไม่ใช่ Adverb',
    ],
    summaryEn: 'Complements complete the meaning of a Subject (SC after linking verbs) or an Object (OC in SVOC patterns), typically realized by AdjP or NP.',
    relatedLessons: ['F-M02-L03', 'F-M03-L03', 'F-M03-L06'],
    nextLessonId: 'F-M02-L05',
  }),

  // =========================================================================
  // F-M02-L05: Modifier
  // =========================================================================
  createFullLesson({
    id: 'F-M02-L05',
    titleEn: 'Modifier: Beyond Adjectives',
    titleTh: 'ส่วนขยาย (Modifier): ไม่จำกัดเฉพาะ Adjective',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L04', 'F-M01-L05', 'F-M02-L01'],
    objectives: [
      {
        th: 'เข้าใจว่า Modifier (M) เป็นหน้าที่ทางไวยากรณ์ในการขยายคำหลัก (Head) ซึ่งไม่จำกัดเฉพาะ Adjective',
        en: 'Understand that Modifier (M) is a grammatical function not limited to Adjectives.',
        bloom: 'recognition',
      },
      {
        th: 'ระบุชนิดคำ/วลีต่างๆ ที่ทำหน้าที่ Modifier ได้ เช่น Adj (beautiful girl), Adv (very tall), N, และ PP',
        en: 'Identify various categories functioning as Modifiers: Adj, Adv, Noun, and PP.',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะว่าส่วนใดเป็น Modifier และส่วนใดเป็น Head ภายในวลีได้อย่างแม่นยำ',
        en: 'Distinguish Modifiers from the Head inside Noun Phrases and Adjective Phrases.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Modifier (ส่วนขยาย) คือหน้าที่ทางไวยากรณ์ (Function) ของคำหรือวลีที่ช่วยขยายความหมายของคำหลัก (Head) โดย Modifier ไม่จำกัดเฉพาะ Adjective เท่านั้น แต่อาจเป็น Adverb (very ใน very tall), Noun (school ใน school bus) หรือ Prepositional Phrase (with a hat ใน the boy with a hat) ก็ได้',
      en: 'A Modifier is a grammatical function of a word or phrase that adds descriptive or specifying information to a Head; it can be an Adj, Adv, Noun, or PP.',
      altNoteTh: 'คำนำหน้านาม (Determiner เช่น the, a, my) มักแยกเรียกเป็น Determiner หรือจัดเป็นตัวกำหนดนามหน้า Modifier เพื่อความชัดเจนของลำดับคำใน NP',
    },
    concepts: [
      {
        headingTh: 'Modifier เป็น "หน้าที่" ไม่ใช่ "ชนิดคำ"',
        explanationTh: 'นักเรียนมักจำผิดว่า "ตัวขยาย = Adjective" แต่ความจริง Adjective เป็นเพียงหนึ่งในหลายชนิดคำที่ทำหน้าที่ Modifier ได้ เช่น ใน "very tall" คำว่า very (Adv) ขยาย tall (Adj); ใน "beautiful girl" คำว่า beautiful (Adj) ขยาย girl (N)',
        whyItMattersTh: 'เมื่อเจอ Noun หรือ PP มาขยายคำนาม (เช่น coffee shop, girl with long hair) จะไม่เผลอเรียกคำเหล่านั้นว่า Adjective',
      },
      {
        headingTh: 'Pre-modifier (ขยายหน้า) และ Post-modifier (ขยายหลัง)',
        explanationTh: 'Modifier ที่เป็นคำเดี่ยวอย่าง Adj หรือ Noun มักวางหน้า Head (Pre-modifier: beautiful girl) ส่วน Modifier ที่เป็นวลียาวอย่าง PP มักวางหลัง Head (Post-modifier: the girl with long hair)',
        whyItMattersTh: 'ช่วยให้วางตำแหน่งส่วนขยายในภาษาอังกฤษได้เป็นธรรมชาติ ไม่สลับหน้าหลังแบบภาษาไทย',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ Adjective ขยาย Noun (beautiful girl) และใช้ Adverb ขยาย Adjective หรือ Adverb อื่น (very tall, extremely fast)',
        scopeTh: 'กฎพื้นฐานของการเลือกชนิดคำให้ตรงกับคำหลักที่ถูกขยาย',
      },
      {
        ruleTh: 'Modifier เป็นส่วนขยายที่ตัดออกได้โดยโครงสร้างหลักของวลียังคงเป็นชนิดเดิม (วลีที่มี Head เป็น N ยังคงเป็น NP)',
        scopeTh: 'ใช้ทดสอบแยก Modifier ออกจาก Head',
      },
    ],
    patterns: [
      {
        formula: '(Pre-modifier) + Head + (Post-modifier)',
        symbols: [
          { symbol: 'Pre-modifier', meaningTh: 'ส่วนขยายหน้าคำหลัก เช่น beautiful, very, school' },
          { symbol: 'Head', meaningTh: 'คำหลักของวลี เช่น girl, tall, bus' },
          { symbol: 'Post-modifier', meaningTh: 'ส่วนขยายหลังคำหลัก เช่น with long hair' },
        ],
        usageNoteTh: 'ใน AdjP เช่น "very tall": very เป็น Modifier (Adv) และ tall เป็น Head (Adj)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'A beautiful girl sang.',
        translationTh: 'เด็กหญิงที่สวยงามคนหนึ่งร้องเพลง',
        analysisTh: 'beautiful (Adj) ทำหน้าที่ Pre-modifier ขยายคำหลัก girl (N)',
        tokens: [
          { text: 'A', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'beautiful', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adj ทำหน้าที่ Modifier' },
          { text: 'girl', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'sang', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'easy',
        sentence: 'He is very tall.',
        translationTh: 'เขาสูงมาก',
        analysisTh: 'ใน AdjP "very tall": very (Adv) ทำหน้าที่ Modifier ขยายคำหลัก tall (Adj)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M', noteTh: 'Adv ขยาย Adj tall' },
          { text: 'tall', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We rode the school bus.',
        translationTh: 'พวกเรานั่งรถโรงเรียน',
        analysisTh: 'school ยังคงเป็น Noun แต่ทำหน้าที่ Modifier ขยายคำหลัก bus',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'rode', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun ทำหน้าที่ Modifier' },
          { text: 'bus', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The girl with long hair smiled.',
        translationTh: 'เด็กหญิงที่มีผมยาวคนนั้นยิ้ม',
        analysisTh: 'with long hair เป็น PP ทำหน้าที่ Post-modifier ขยาย girl; และภายใน PP มี long (Adj) ขยาย hair (N)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'girl', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M' },
          { text: 'long', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'hair', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She speaks extremely clearly.',
        translationTh: 'เธอพูดได้ชัดเจนอย่างยิ่ง',
        analysisTh: 'extremely (Adv) ทำหน้าที่ Modifier ขยาย clearly (Adv) ภายใน AdvP',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'speaks', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'extremely', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'Adv ขยาย Adv' },
          { text: 'clearly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง AdjP ที่มี Adv ขยาย Adj: He is very tall.',
      sentence: 'He is very tall.',
      translationTh: 'เขาสูงมาก',
      bracketNotation: '[S [NP [Pron He]] [VP [V is] [AdjP [Adv very] [Adj tall]]]]',
    },
    comparisons: [
      {
        structureA: 'Adjective (Word Class)',
        structureB: 'Modifier (Grammatical Function)',
        differenceTh: 'Adjective เป็นชนิดคำชนิดหนึ่ง ส่วน Modifier เป็นหน้าที่ขยาย ซึ่งอาจทำโดย Adj, Adv, Noun หรือ PP ก็ได้',
        exampleA: 'beautiful (Adj) ใน beautiful girl',
        exampleB: 'very (Adv) ใน very tall / school (N) ใน school bus',
      },
      {
        structureA: 'Pre-modifier (หน้า Head)',
        structureB: 'Post-modifier (หลัง Head)',
        differenceTh: 'คำขยายเดี่ยววางหน้าคำหลัก แต่วลีบุพบท (PP) ที่ขยายคำนามวางหลังคำหลัก',
        exampleA: 'a beautiful girl',
        exampleB: 'a girl with long hair',
      },
    ],
    exceptions: [
      {
        titleTh: 'Adjective ขยาย Indefinite Pronouns (something, anyone) ต้องวางด้านหลัง',
        detailTh: 'แม้ปกติ Adjective จะวางหน้าคำนาม แต่เมื่อขยายคำสรรพนามไม่ชี้เฉพาะเช่น something, nothing, anyone ต้องวาง Adj ไว้ด้านหลัง',
        registerNoteTh: 'ใช้ทั่วไป เช่น something new, anyone else',
        example: 'I want something cold to drink. (ไม่ใช่ *cold something)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He is real tall.',
        corrected: 'He is really tall.',
        whyTh: 'คำที่ขยาย Adjective (tall) ต้องใช้ Adverb (really) ไม่ใช่ Adjective (real) ในภาษาเขียนมาตรฐาน',
      },
      {
        incorrect: 'She is a girl beautiful.',
        corrected: 'She is a beautiful girl.',
        whyTh: 'Adjective คำเดี่ยวต้องวางหน้าคำนามหลัก (beautiful girl) ไม่ใช่วางหลังแบบภาษาไทย',
      },
      {
        incorrect: 'I need new something.',
        corrected: 'I need something new.',
        whyTh: 'เมื่อขยาย indefinite pronoun (something, anything) ต้องวาง Adjective ไว้ด้านหลัง',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในวลี "very tall" คำว่า "very" มี Word Class และ Function เป็นอะไร?',
        options: [
          { id: 'A', text: 'Word Class: Adj / Function: Head' },
          { id: 'B', text: 'Word Class: Adv / Function: Modifier' },
          { id: 'C', text: 'Word Class: N / Function: Modifier' },
          { id: 'D', text: 'Word Class: Det / Function: Subject' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'very เป็น Adverb (ชนิดคำ) และทำหน้าที่ Modifier ขยาย Adjective "tall"',
        hints: ['คำที่ขยาย Adjective ได้คือ Adverb'],
      },
      {
        promptTh: 'ในวลี "beautiful girl" คำใดทำหน้าที่เป็น Modifier?',
        options: [
          { id: 'A', text: 'beautiful' },
          { id: 'B', text: 'girl' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'beautiful (Adj) ขยายคำหลัก girl (N) ดังนั้น beautiful เป็น Modifier',
        hints: ['ตัดคำไหนออกแล้วยังคงความหมายหลักว่า "เด็กหญิง"?'],
      },
      {
        promptTh: 'ข้อใดแสดงให้เห็นว่า Modifier ไม่จำเป็นต้องเป็น Adjective เสมอไป?',
        options: [
          { id: 'A', text: 'red apple (red = Adj)' },
          { id: 'B', text: 'very happy (very = Adv)' },
          { id: 'C', text: 'tall building (tall = Adj)' },
          { id: 'D', text: 'cold water (cold = Adj)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใน "very happy" ตัวขยายคือ very ซึ่งเป็น Adverb ไม่ใช่ Adjective',
        hints: ['มองหาตัวอย่างที่ตัวขยายเป็น Adverb'],
      },
      {
        promptTh: 'ในประโยค "The book on the desk is mine." ส่วนใดทำหน้าที่ Post-modifier ขยาย "book"?',
        options: [
          { id: 'A', text: 'The' },
          { id: 'B', text: 'on the desk' },
          { id: 'C', text: 'is' },
          { id: 'D', text: 'mine' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'on the desk เป็น Prepositional Phrase (PP) วางหลัง book เพื่อขยายความว่าหนังสือเล่มไหน',
        hints: ['Post-modifier วางอยู่หลังคำหลัก'],
      },
      {
        promptTh: 'เลือกวลีที่เรียงลำดับ Modifier ได้ถูกต้อง:',
        options: [
          { id: 'A', text: 'something interesting' },
          { id: 'B', text: 'interesting something' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำขยายของ indefinite pronoun (something) ต้องวางด้านหลังเสมอ',
        hints: ['something / anything / nothing + Adj'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ระบุคำหลัก (Head) และส่วนขยาย (Modifier) ของ "extremely hot":',
        options: [
          { id: 'A', text: 'Modifier = hot, Head = extremely' },
          { id: 'B', text: 'Modifier = extremely (Adv), Head = hot (Adj)' },
          { id: 'C', text: 'ทั้งคู่เป็น Head' },
          { id: 'D', text: 'ทั้งคู่เป็น Adjective' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'extremely (Adv) ขยาย hot (Adj) ดังนั้น extremely = Modifier และ hot = Head',
      },
      {
        promptTh: 'ในวลี "a coffee cup" คำว่า "coffee" มี Word Class และ Function เป็นอะไร?',
        options: [
          { id: 'A', text: 'Word Class: Adj / Function: Head' },
          { id: 'B', text: 'Word Class: N / Function: Modifier' },
          { id: 'C', text: 'Word Class: N / Function: Head' },
          { id: 'D', text: 'Word Class: Adv / Function: Modifier' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'coffee เป็น Noun ที่มาขยาย cup จึงทำหน้าที่เป็น Modifier โดยยังคงเป็น Noun',
      },
      {
        promptTh: 'ประโยคใดใช้ Modifier ผิดชนิดคำ?',
        options: [
          { id: 'A', text: 'The test was surprisingly easy.' },
          { id: 'B', text: 'She wore a bright yellow dress.' },
          { id: 'C', text: 'This bag is extreme heavy.' },
          { id: 'D', text: 'He is a very polite boy.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ต้องใช้ Adverb "extremely" เพื่อขยาย Adjective "heavy"',
      },
      {
        promptTh: 'ในวลี "the students in Room 5" ส่วนขยายคืออะไร?',
        options: [
          { id: 'A', text: 'students' },
          { id: 'B', text: 'in Room 5 (PP)' },
          { id: 'C', text: 'Room' },
          { id: 'D', text: 'the' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'in Room 5 เป็น Prepositional Phrase ที่ทำหน้าที่ขยายคำหลัก students',
      },
      {
        promptTh: 'ข้อใดต่อไปนี้ถูกต้องเมื่อขยาย "nothing"?',
        options: [
          { id: 'A', text: 'There is special nothing here.' },
          { id: 'B', text: 'There is nothing special here.' },
          { id: 'C', text: 'There is nothing specially here.' },
          { id: 'D', text: 'There is specially nothing here.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'nothing + Adjective (special) วาง Adjective หลัง indefinite pronoun',
      },
      {
        promptTh: 'ข้อใดกล่าวถึง Modifier ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'Modifier ต้องเป็น Adjective เท่านั้น' },
          { id: 'B', text: 'Modifier ต้องวางหน้าคำหลักเสมอ' },
          { id: 'C', text: 'Modifier คือหน้าที่ขยายคำหลัก ซึ่งทำได้โดย Adj, Adv, N หรือ PP' },
          { id: 'D', text: 'Modifier เป็นคำหลักของประโยค' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Modifier เป็นหน้าที่ (Function) ที่เกิดได้จากหลาย Word Class และ Phrase Category',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อความใดถูกต้องเกี่ยวกับ "beautiful girl" และ "very tall"?',
        options: [
          { id: 'A', text: 'beautiful (Adj) และ very (Adv) ต่างทำหน้าที่เป็น Modifier ให้คำหลักของวลีตนเอง' },
          { id: 'B', text: 'ทั้ง beautiful และ very เป็น Adjective เหมือนกัน' },
          { id: 'C', text: 'girl เป็น Modifier ของ beautiful' },
          { id: 'D', text: 'very เป็น Head ของ very tall' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'beautiful (Adj) ขยาย girl (N) และ very (Adv) ขยาย tall (Adj) ทั้งคู่จึงทำหน้าที่ Modifier',
        distractorExplanations: {
          B: 'very เป็น Adverb ไม่ใช่ Adjective',
          C: 'girl เป็น Head ของ NP ส่วน beautiful เป็น Modifier',
          D: 'tall เป็น Head ของ AdjP ส่วน very เป็น Modifier',
        },
      },
      {
        promptTh: 'คำว่า "very" ใน "She runs very fast." มี Word Class และ Function เป็นอะไร?',
        options: [
          { id: 'A', text: 'Word Class: Adj / Function: Complement' },
          { id: 'B', text: 'Word Class: Adv / Function: Modifier (ขยาย Adv fast)' },
          { id: 'C', text: 'Word Class: Adv / Function: Subject' },
          { id: 'D', text: 'Word Class: N / Function: Object' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'very เป็น Adverb ที่ขยาย Adverb fast ภายใน AdvP "very fast"',
        distractorExplanations: {
          A: 'very ไม่ใช่ Adjective และ runs ไม่ใช่ linking verb',
          C: 'Subject คือ She',
          D: 'very ไม่ใช่ Noun',
        },
      },
      {
        promptTh: 'ข้อใดเรียงลำดับส่วนขยายผิดหลักไวยากรณ์อังกฤษ?',
        options: [
          { id: 'A', text: 'a house with a red roof' },
          { id: 'B', text: 'a very interesting book' },
          { id: 'C', text: 'someone important' },
          { id: 'D', text: 'a girl with smart' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'smart เป็น Adjective เดี่ยว ไม่ใช้ตามหลัง with ในโครงสร้างนี้ ต้องพูดว่า a smart girl',
        distractorExplanations: {
          A: 'PP "with a red roof" วางหลัง house ถูกต้อง',
          B: 'Adv "very" + Adj "interesting" + N "book" ถูกต้อง',
          C: 'indefinite pronoun + Adj ถูกต้อง',
        },
      },
      {
        promptTh: 'ในประโยค "The tall man near the door is my uncle." มี Modifier กี่ประเภทใน Subject NP?',
        options: [
          { id: 'A', text: 'มีทั้ง Adj (tall) และ PP (near the door) ขยายคำหลัก man' },
          { id: 'B', text: 'มีเฉพาะ Adj (tall) เท่านั้น' },
          { id: 'C', text: 'มีเฉพาะ PP (near the door) เท่านั้น' },
          { id: 'D', text: 'ไม่มี Modifier เลย' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'man มี Pre-modifier คือ tall (Adj) และ Post-modifier คือ near the door (PP)',
        distractorExplanations: {
          B: 'near the door ก็ขยาย man เช่นกัน',
          C: 'tall ขยาย man ด้วย',
          D: 'Subject NP มีทั้งส่วนขยายหน้าและหลัง',
        },
      },
      {
        promptTh: 'เหตุใดการเรียนรู้เรื่อง Modifier จึงต้องแยกจาก Adjective?',
        options: [
          { id: 'A', text: 'เพราะคำนาม กริยาวิเศษณ์ และบุพบทวลีก็ทำหน้าที่ขยายได้เช่นกัน' },
          { id: 'B', text: 'เพราะ Adjective ไม่สามารถขยายคำนามได้' },
          { id: 'C', text: 'เพราะ Modifier ใช้ได้เฉพาะท้ายประโยค' },
          { id: 'D', text: 'เพราะทุกคำในประโยคเป็น Modifier' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Modifier เป็นหน้าที่ (Function) ส่วน Adjective เป็นชนิดคำ (Word Class) ซึ่งเป็นเพียงผู้ทำหน้าที่หนึ่งเท่านั้น',
        distractorExplanations: {
          B: 'Adjective ขยายคำนามได้ตามปกติ',
          C: 'Modifier อยู่ในตำแหน่งหน้าหรือหลัง Head ของวลีได้',
          D: 'Head, Verb, Subject ไม่ใช่ Modifier',
        },
      },
      {
        promptTh: 'เลือกประโยคที่แก้ไขข้อผิดพลาด "*This task is real difficult." ได้ถูกต้อง:',
        options: [
          { id: 'A', text: 'This task is really difficult.' },
          { id: 'B', text: 'This task is real difficulty.' },
          { id: 'C', text: 'This task is really difficulty.' },
          { id: 'D', text: 'This task really is difficulty.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ต้องใช้ Adverb "really" เพื่อขยาย Adjective "difficult"',
        distractorExplanations: {
          B: 'difficulty เป็น Noun ไม่ใช่ SC บอกลักษณะของ task',
          C: 'really (Adv) ไม่ใช้ขยาย Noun difficulty',
          D: 'difficulty ไม่เหมาะเป็น SC ของ task ในความหมายนี้',
        },
      },
    ],
    summary: [
      'Modifier (M) คือหน้าที่ขยายคำหลัก (Head) ไม่ใช่ชื่อของชนิดคำ',
      'Modifier เป็นได้ทั้ง Adj (beautiful girl), Adv (very tall), Noun (school bus) และ PP (girl with long hair)',
      'คำขยายเดี่ยวมักวางหน้า Head ส่วน PP ขยายนามวางหลัง Head',
    ],
    summaryEn: 'Modifier is a grammatical function of adding detail to a Head, realized by Adjectives, Adverbs, Nouns, or Prepositional Phrases.',
    relatedLessons: ['F-M01-L04', 'F-M01-L05', 'F-M02-L08'],
    nextLessonId: 'F-M02-L06',
  }),

  // =========================================================================
  // F-M02-L06: Adverbial
  // =========================================================================
  createFullLesson({
    id: 'F-M02-L06',
    titleEn: 'Adverbial: Time, Place, Reason & Manner',
    titleTh: 'ส่วนขยายกริยา/ประโยค (Adverbial): เวลา สถานที่ เหตุผล วิธีการ',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L05', 'F-M01-L07', 'F-M02-L02'],
    objectives: [
      {
        th: 'ระบุ Adverbial (A) ที่บอกเวลา สถานที่ เหตุผล หรือวิธีการ (เช่น yesterday, with friends) ได้ถูกต้อง',
        en: 'Identify Adverbials (A) expressing time, place, reason, or manner (e.g., yesterday, with friends).',
        bloom: 'recognition',
      },
      {
        th: 'แยกความแตกต่างระหว่าง Adverb (Word Class) กับ Adverbial (Grammatical Function)',
        en: 'Distinguish Adverb (word class) from Adverbial (clause function, which can be Adv, PP, or NP).',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะ Adverbial ที่จำเป็นต่อโครงสร้างประโยค (เช่น SVA) กับ Adverbial เสริม (Optional) ได้',
        en: 'Distinguish obligatory Adverbials (in SVA/SVOA) from optional Adverbials.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Adverbial (ส่วนขยายกริยาหรือประโยค) คือหน้าที่ระดับประโยค (Clause Function: A) ที่ให้ข้อมูลเสริมเรื่องเวลา สถานที่ เหตุผล วิธีการ หรือผู้ร่วมกระทำ เช่น yesterday, in Bangkok, with friends, หรือ because of the rain โดย Adverbial ไม่จำเป็นต้องเป็น Adverb เสมอไป แต่อาจเป็น PP หรือ NP ก็ได้',
      en: 'An Adverbial (A) is a clause-level function that provides circumstantial information such as time, place, reason, or manner; it may be realized by an AdvP, PP, NP, or Clause.',
      altNoteTh: 'Adverbial ส่วนใหญ่เป็นส่วนเสริม (Optional) ตัดออกแล้วประโยคยังสมบูรณ์ เช่น I study (with friends). แต่บางกริยาอย่าง live, put, stay ต้องการ Adverbial เพื่อความสมบูรณ์ (SVA / SVOA) เช่น He lives in Bangkok.',
    },
    concepts: [
      {
        headingTh: 'Adverb ≠ Adverbial: หน้าที่ A ทำได้หลายชนิดคำและวลี',
        explanationTh: 'Adverb (เช่น yesterday, quickly) เป็นชนิดคำหนึ่ง แต่ Adverbial เป็นหน้าที่ในประโยค ซึ่งนอกจาก AdvP แล้ว ยังมักเป็น Prepositional Phrase (with friends, at school, because of rain) หรือ Noun Phrase บอกเวลา (this morning, every day) ได้ด้วย',
        whyItMattersTh: 'ทำให้ไม่สับสนเมื่อเห็นวลีอย่าง "with friends" หรือ "this morning" ทำหน้าที่บอกรายละเอียดของกริยา',
      },
      {
        headingTh: '4 ความหมายหลักของ Adverbial: เวลา สถานที่ เหตุผล วิธีการ',
        explanationTh: 'สามารถถามเพื่อหา Adverbial ได้ด้วยคำถาม: When? (เวลา: yesterday), Where? (สถานที่: in the library), Why? (เหตุผล: for a test / because of rain), และ How / With whom? (วิธีการ/ร่วมกับใคร: carefully / with friends)',
        whyItMattersTh: 'ช่วยให้จับใจความประโยคยาวๆ ได้เร็วขึ้นโดยแยกแกนหลัก (S+V+O) ออกจากฉากหลัง (A)',
      },
    ],
    rules: [
      {
        ruleTh: 'Adverbial หลายตัวที่อยู่ท้ายประโยค เรียงตามลำดับมาตรฐาน Manner (วิธีการ) -> Place (สถานที่) -> Time (เวลา)',
        scopeTh: 'เช่น "She studied quietly (M) in the library (P) yesterday (T)."',
      },
      {
        ruleTh: 'Adverbial บอกเวลา (เช่น yesterday, today) สามารถย้ายไปวางต้นประโยคเพื่อเน้นเวลาได้ (โดยมักคั่นด้วยจุลภาค)',
        scopeTh: 'เช่น "Yesterday, we studied English with friends."',
      },
    ],
    patterns: [
      {
        formula: 'S + V + (O) + [A: AdvP / PP / NP]',
        symbols: [
          { symbol: 'A', meaningTh: 'Adverbial (เวลา สถานที่ เหตุผล วิธีการ)' },
          { symbol: 'AdvP', meaningTh: 'เช่น yesterday, very quickly' },
          { symbol: 'PP', meaningTh: 'เช่น with friends, in Bangkok, for fun' },
          { symbol: 'NP', meaningTh: 'เช่น this morning, every day' },
        ],
        usageNoteTh: 'ในโครงสร้างพื้นฐาน SVO + A ส่วน A มักเป็นข้อมูลเสริมที่ย้ายตำแหน่งได้',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'We arrived yesterday.',
        translationTh: 'พวกเรามาถึงเมื่อวานนี้',
        analysisTh: 'yesterday (Adv/AdvP) ทำหน้าที่ Adverbial บอกเวลา (Time)',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'yesterday', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverbial บอกเวลา' },
        ],
      },
      {
        level: 'easy',
        sentence: 'He lives in Bangkok.',
        translationTh: 'เขาอาศัยอยู่ในกรุงเทพฯ',
        analysisTh: 'in Bangkok (PP) ทำหน้าที่ Adverbial บอกสถานที่ (Place) แบบจำเป็นในโครงสร้าง SVA',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'lives', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'Bangkok', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท in' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They study with friends.',
        translationTh: 'พวกเขาอ่านหนังสือกับเพื่อนๆ',
        analysisTh: 'with friends (PP) ทำหน้าที่ Adverbial ขยายกริยา study (บอกผู้ร่วมกระทำ/วิธีการ)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'PP ทำหน้าที่ Adverbial' },
          { text: 'friends', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She spoke clearly during the meeting.',
        translationTh: 'เธอพูดอย่างชัดเจนระหว่างการประชุม',
        analysisTh: 'มี Adverbial 2 ชุด: clearly (AdvP: Manner) และ during the meeting (PP: Time)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'spoke', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'clearly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
          { text: 'during', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'meeting', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'We stayed home because of the rain.',
        translationTh: 'พวกเราอยู่บ้านเพราะฝนตก',
        analysisTh: 'home (Adv: Place) และ because of the rain (PP: Reason) ทำหน้าที่ Adverbial',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'stayed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'home', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
          { text: 'because', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'rain', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Adverbial (PP): They study with friends.',
      sentence: 'They study with friends.',
      translationTh: 'พวกเขาเรียนหนังสือกับเพื่อนๆ',
      bracketNotation: '[S [NP [Pron They]] [VP [V study] [PP [P with] [NP [N friends]]]]]',
    },
    comparisons: [
      {
        structureA: 'Adverb (Word Class)',
        structureB: 'Adverbial (Grammatical Function)',
        differenceTh: 'Adverb เป็นชนิดของคำ (เช่น yesterday, quickly) ส่วน Adverbial เป็นหน้าที่ระดับประโยค ซึ่งอาจเป็น Adv, PP (with friends) หรือ NP (every day) ก็ได้',
        exampleA: 'yesterday (Adv) ทำหน้าที่ A',
        exampleB: 'with friends (PP) ทำหน้าที่ A',
      },
      {
        structureA: 'Optional Adverbial',
        structureB: 'Obligatory Adverbial',
        differenceTh: 'Optional Adverbial ตัดออกแล้วประโยคยังสมบูรณ์ ส่วน Obligatory Adverbial (เช่น หลัง live, put) ตัดออกแล้วประโยคขาดความสมบูรณ์',
        exampleA: 'We arrived (yesterday).',
        exampleB: 'He lives in Bangkok. (*He lives. ไม่สมบูรณ์ในความหมายนี้)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Noun Phrase บอกเวลา/ความถี่สามารถทำหน้าที่ Adverbial โดยไม่ต้องมี Preposition',
        detailTh: 'คำนามวลีอย่าง yesterday, today, tomorrow, every day, last week, next year ทำหน้าที่ Adverbial ได้โดยตรงไม่ต้องใส่ in/on/at',
        registerNoteTh: 'ห้ามใส่ *on yesterday หรือ *in every day',
        example: 'She called me last night. (last night = NP ทำหน้าที่ Adverbial)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I will meet you on tomorrow.',
        corrected: 'I will meet you tomorrow.',
        whyTh: 'tomorrow, yesterday, today ไม่ใช้คำบุพบท in/on/at นำหน้า',
      },
      {
        incorrect: 'She speaks English very good.',
        corrected: 'She speaks English very well.',
        whyTh: 'ส่วนขยายกริยา speaks (Adverbial บอกวิธีการ) ต้องใช้ Adverb (well) ไม่ใช่ Adjective (good)',
      },
      {
        incorrect: 'He put the book.',
        corrected: 'He put the book on the table.',
        whyTh: 'กริยา put ต้องการ Obligatory Adverbial บอกสถานที่ (SVOA) จึงละส่วนสถานที่ไม่ได้',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "I met my friend yesterday." คำว่า "yesterday" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Direct Object' },
          { id: 'B', text: 'Adverbial (บอกเวลา)' },
          { id: 'C', text: 'Subject Complement' },
          { id: 'D', text: 'Indirect Object' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'yesterday ตอบคำถามว่า "เมื่อไร?" จึงทำหน้าที่ Adverbial บอกเวลา',
        hints: ['ตอบคำถาม When?'],
      },
      {
        promptTh: 'ในประโยค "They study with friends." วลี "with friends" มี Phrase Category และ Function เป็นอะไร?',
        options: [
          { id: 'A', text: 'Phrase: NP / Function: Object' },
          { id: 'B', text: 'Phrase: PP / Function: Adverbial' },
          { id: 'C', text: 'Phrase: AdjP / Function: SC' },
          { id: 'D', text: 'Phrase: VP / Function: V' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'with friends ขึ้นต้นด้วยบุพบท with จึงเป็น Prepositional Phrase (PP) ทำหน้าที่ Adverbial ขยายกริยา study',
        hints: ['with เป็น Preposition'],
      },
      {
        promptTh: 'ข้อใดเป็น Adverbial บอกวิธีการ (Manner)?',
        options: [
          { id: 'A', text: 'in Bangkok' },
          { id: 'B', text: 'yesterday' },
          { id: 'C', text: 'carefully' },
          { id: 'D', text: 'because of the rain' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'carefully ตอบคำถาม How? (อย่างไร) จึงเป็น Adverbial บอกวิธีการ',
        hints: ['ถามว่า "ทำอย่างไร?"'],
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์:',
        options: [
          { id: 'A', text: 'We played football on yesterday.' },
          { id: 'B', text: 'We played football yesterday.' },
          { id: 'C', text: 'We played yesterday football.' },
          { id: 'D', text: 'Yesterday played we football.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'yesterday ไม่ใช้ on นำหน้า และไม่แทรกระหว่างกริยากับกรรม',
        hints: ['S + V + O + Time Adverbial'],
      },
      {
        promptTh: 'ในประโยคใดที่ Adverbial "in Chiang Mai" เป็นส่วนที่จำเป็น (Obligatory)?',
        options: [
          { id: 'A', text: 'She lives in Chiang Mai.' },
          { id: 'B', text: 'She met a friend in Chiang Mai.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กริยา live (อาศัยอยู่) ต้องการสถานที่เพื่อให้ประโยคสมบูรณ์ (SVA)',
        hints: ['ลองตัด "in Chiang Mai" ออกแล้วดูว่าประโยคไหนฟังดูขาดส่วนสำคัญ'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ระบุชนิดความหมายของ Adverbial ใน "She stayed inside because of the storm."',
        options: [
          { id: 'A', text: 'inside = Time, because of the storm = Manner' },
          { id: 'B', text: 'inside = Place, because of the storm = Reason' },
          { id: 'C', text: 'inside = Reason, because of the storm = Place' },
          { id: 'D', text: 'ทั้งคู่เป็น Object' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'inside บอกสถานที่ (Where?) และ because of the storm บอกเหตุผล (Why?)',
      },
      {
        promptTh: 'ข้อใดเรียงลำดับ Adverbial ท้ายประโยคได้เป็นธรรมชาติที่สุด (Manner -> Place -> Time)?',
        options: [
          { id: 'A', text: 'He worked yesterday in the office quietly.' },
          { id: 'B', text: 'He worked quietly in the office yesterday.' },
          { id: 'C', text: 'He worked in the office yesterday quietly.' },
          { id: 'D', text: 'He worked yesterday quietly in the office.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ลำดับมาตรฐานคือ Manner (quietly) -> Place (in the office) -> Time (yesterday)',
      },
      {
        promptTh: 'ประโยคใดมี Noun Phrase ทำหน้าที่เป็น Adverbial?',
        options: [
          { id: 'A', text: 'She walks to school every morning.' },
          { id: 'B', text: 'She walks slowly.' },
          { id: 'C', text: 'She walks in the park.' },
          { id: 'D', text: 'She walks with her dog.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'every morning เป็น Noun Phrase (Det + N) ที่ทำหน้าที่ Adverbial บอกความถี่/เวลา',
      },
      {
        promptTh: 'ข้อใดใช้ Adverbial ผิด?',
        options: [
          { id: 'A', text: 'They arrived at 8 a.m.' },
          { id: 'B', text: 'She sang beautifully.' },
          { id: 'C', text: 'We will go on next Monday.' },
          { id: 'D', text: 'He lives near the station.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หน้า next Monday ไม่ต้องใส่บุพบท on ต้องใช้ "next Monday"',
      },
      {
        promptTh: 'ในประโยค "On Sundays, my family eats together." ส่วนใดคือ Adverbial?',
        options: [
          { id: 'A', text: 'On Sundays และ together' },
          { id: 'B', text: 'my family' },
          { id: 'C', text: 'eats' },
          { id: 'D', text: 'เฉพาะ Sundays' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'On Sundays (PP: เวลา) และ together (Adv: วิธีการ/ร่วมกัน) ต่างทำหน้าที่ Adverbial',
      },
      {
        promptTh: 'ความแตกต่างระหว่าง "happy" ใน "She is happy." กับ "happily" ใน "She smiled happily." คือข้อใด?',
        options: [
          { id: 'A', text: 'happy เป็น SC (Adj) ส่วน happily เป็น Adverbial (Adv)' },
          { id: 'B', text: 'ทั้งคู่เป็น Adverbial' },
          { id: 'C', text: 'ทั้งคู่เป็น Subject Complement' },
          { id: 'D', text: 'happy เป็น Object ส่วน happily เป็น Subject' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'happy อยู่หลัง linking verb is จึงเป็น SC; happily ขยาย action verb smiled จึงเป็น Adverbial',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดอธิบายความต่างระหว่าง Adverb กับ Adverbial ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'Adverb เป็นชนิดคำ ส่วน Adverbial เป็นหน้าที่ซึ่งทำได้โดย Adv, PP หรือ NP' },
          { id: 'B', text: 'Adverbial ต้องเป็นคำที่ลงท้ายด้วย -ly เสมอ' },
          { id: 'C', text: 'Adverb และ Adverbial คือสิ่งเดียวกัน ใช้แทนกันได้ทุกกรณี' },
          { id: 'D', text: 'Prepositional Phrase ไม่สามารถทำหน้าที่ Adverbial ได้' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Adverbial เป็นหน้าที่ (Function) ที่เกิดได้จาก AdvP, PP (เช่น with friends) หรือ NP บอกเวลา',
        distractorExplanations: {
          B: 'Adverbial จำนวนมากไม่ลงท้ายด้วย -ly เช่น yesterday, with friends',
          C: 'Word Class และ Function เป็นคนละระดับของการวิเคราะห์',
          D: 'PP ทำหน้าที่ Adverbial ได้บ่อยมาก เช่น in Bangkok, with friends',
        },
      },
      {
        promptTh: 'ในประโยค "These students study English with their friends every afternoon." มี Adverbial กี่ส่วน?',
        options: [
          { id: 'A', text: '1 ส่วน คือ English' },
          { id: 'B', text: '2 ส่วน คือ with their friends (PP) และ every afternoon (NP)' },
          { id: 'C', text: 'ไม่มี Adverbial เลย' },
          { id: 'D', text: '1 ส่วน คือ These students' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'with their friends บอกผู้ร่วมกระทำ/วิธีการ และ every afternoon บอกเวลา ทั้งคู่เป็น Adverbial',
        distractorExplanations: {
          A: 'English เป็น Direct Object ของ study',
          C: 'มีส่วนขยายกริยาทั้ง PP และ NP บอกเวลา',
          D: 'These students เป็น Subject',
        },
      },
      {
        promptTh: 'ประโยคใดมี Error เกี่ยวกับการใช้ Adverbial?',
        options: [
          { id: 'A', text: 'She arrived in Bangkok yesterday.' },
          { id: 'B', text: 'He plays the piano very good.' },
          { id: 'C', text: 'We studied hard for the exam.' },
          { id: 'D', text: 'They met at the coffee shop.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ต้องใช้ Adverb "well" แทน "good" เพื่อทำหน้าที่ Adverbial ขยายกริยา plays',
        distractorExplanations: {
          A: 'in Bangkok (Place) + yesterday (Time) ถูกต้อง',
          C: 'hard (Adv) + for the exam (Reason/Purpose) ถูกต้อง',
          D: 'at the coffee shop (Place) ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดเป็นโครงสร้าง SVA (มี Obligatory Adverbial)?',
        options: [
          { id: 'A', text: 'The meeting lasted for two hours.' },
          { id: 'B', text: 'The students are in the classroom.' },
          { id: 'C', text: 'She slept soundly.' },
          { id: 'D', text: 'He opened the door quietly.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'The students (S) are (V) in the classroom (A: บอกที่อยู่หลัง be ซึ่งเป็น Adverbial จำเป็น)',
        distractorExplanations: {
          A: 'lasted รับส่วนขยายระยะเวลา',
          C: 'soundly เป็น Optional Adverbial (She slept. สมบูรณ์แล้ว)',
          D: 'เป็น SVO + Optional A (quietly)',
        },
      },
      {
        promptTh: 'ถ้าย้าย Adverbial "yesterday" ไปไว้ต้นประโยค ข้อใดเขียนถูกต้อง?',
        options: [
          { id: 'A', text: 'Yesterday, we visited the museum.' },
          { id: 'B', text: 'On yesterday, we visited the museum.' },
          { id: 'C', text: 'Yesterday we did visited the museum.' },
          { id: 'D', text: 'We yesterday the museum visited.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Yesterday, + S + V + O ถูกต้องตามหลักการวาง Time Adverbial ต้นประโยค',
        distractorExplanations: {
          B: 'ห้ามใส่ on หน้า yesterday',
          C: 'did + visited ใช้รูป V2 ซ้ำซ้อน',
          D: 'เรียงลำดับ S O V ผิดหลักภาษาอังกฤษ',
        },
      },
      {
        promptTh: 'ในประโยค "I stayed home because I was sick." ส่วนใดทำหน้าที่ Adverbial บอกเหตุผล?',
        options: [
          { id: 'A', text: 'I' },
          { id: 'B', text: 'home' },
          { id: 'C', text: 'because I was sick' },
          { id: 'D', text: 'stayed' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'because I was sick เป็นอนุประโยค (Clause) ที่ทำหน้าที่ Adverbial บอกเหตุผล (Reason)',
        distractorExplanations: {
          A: 'I เป็น Subject',
          B: 'home เป็น Adverbial บอกสถานที่',
          D: 'stayed เป็น Main Verb',
        },
      },
    ],
    summary: [
      'Adverbial (A) คือหน้าที่บอกเวลา สถานที่ เหตุผล หรือวิธีการของกริยา/ประโยค',
      'Adverbial ทำได้โดย AdvP (yesterday), PP (with friends), NP (every day) หรือ Clause',
      'กริยาบางคำ (เช่น live, be ในความหมายอยู่, put) ต้องการ Adverbial เพื่อความสมบูรณ์ของประโยค',
    ],
    summaryEn: 'Adverbials express time, place, reason, or manner at the clause level and can be realized by AdvPs, PPs, NPs, or Clauses.',
    relatedLessons: ['F-M01-L05', 'F-M02-L05', 'F-M02-L09'],
    nextLessonId: 'F-M02-L07',
  }),

  // =========================================================================
  // F-M02-L07: Head (Word of the Phrase)
  // =========================================================================
  createFullLesson({
    id: 'F-M02-L07',
    titleEn: 'Head: The Core Word of a Phrase',
    titleTh: 'คำหลักของวลี (Head): teacher ใน the new teacher',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M02-L01', 'F-M02-L05'],
    objectives: [
      {
        th: 'ระบุคำหลัก (Head: H) ของวลีได้ เช่น teacher ใน the new teacher และ tall ใน very tall',
        en: 'Identify the Head (H) of a phrase, such as "teacher" in "the new teacher" and "tall" in "very tall".',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจว่า Head เป็นตัวกำหนดชนิดของวลี (NP, AdjP, AdvP, PP) และกำหนดการผันกริยาเมื่ออยู่ใน Subject',
        en: 'Understand how the Head determines phrase category (NP, AdjP, AdvP, PP) and subject-verb agreement.',
        bloom: 'understanding',
      },
      {
        th: 'แยก Head ออกจาก Modifiers และ Prepositional Complements ในวลีซับซ้อนได้',
        en: 'Distinguish the Head from modifiers and embedded complements in complex phrases.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Head (คำหลักของวลี) คือคำที่เป็นแกนกลางของวลี ทำหน้าที่กำหนดชนิดของวลีนั้น (เช่น teacher เป็น Noun ดังนั้น "the new teacher" จึงเป็น Noun Phrase) และมักเป็นคำเดียวที่แทนทั้งวลีได้ในเชิงโครงสร้าง',
      en: 'The Head is the central, obligatory word of a phrase that determines the phrase category (e.g., the Noun "teacher" makes "the new teacher" a Noun Phrase).',
      altNoteTh: 'ใน Prepositional Phrase (PP) เช่น "with friends" คำว่า with (Preposition) เป็น Head ของ PP ส่วน friends เป็น Head ของ NP ที่ตามหลัง with',
    },
    concepts: [
      {
        headingTh: 'Head กำหนด "ชื่อ" และ "ตัวตน" ของวลี',
        explanationTh: 'ถ้าคำหลักเป็น Noun วลีนั้นจะเป็น Noun Phrase (NP) เช่น the new teacher; ถ้าคำหลักเป็น Adjective วลีนั้นจะเป็น Adjective Phrase (AdjP) เช่น very tall; ถ้าคำหลักเป็น Adverb วลีนั้นจะเป็น Adverb Phrase (AdvP) เช่น extremely fast',
        whyItMattersTh: 'ทำให้ระบุ Phrase Category ของกลุ่มคำใดๆ ได้ทันทีเพียงหาคำหลักให้เจอ',
      },
      {
        headingTh: 'แบบทดสอบตัดส่วนขยาย (Omission Test) เพื่อหา Head',
        explanationTh: 'ใน "the new teacher" ถ้าตัด new ออก เหลือ "the teacher" ยังเป็นบุคคลเดิม; แต่ถ้าตัด teacher ออก เหลือ "the new" จะขาดคำหลักที่บอกว่าสิ่งนั้นคืออะไร ดังนั้น teacher คือ Head',
        whyItMattersTh: 'เป็นวิธีที่รวดเร็วและแม่นยำในการหา Head ทั้งในวลีสั้นและวลีที่มี Noun Modifier ซ้อนกันหลายชั้น',
      },
    ],
    rules: [
      {
        ruleTh: 'ในภาษาอังกฤษ คำหลัก (Head) ของ Noun Phrase ที่ไม่มีส่วนขยายหลัง มักอยู่ตำแหน่งท้ายสุดของวลี',
        scopeTh: 'เช่น the new [teacher], a big red [bus], school football team [coach]',
      },
      {
        ruleTh: 'เมื่อมี PP ขยายหลังคำนาม (เช่น the teacher in Room 2) Head ของ NP ทั้งก้อนยังเป็นคำนามตัวหน้า (teacher) ไม่ใช่คำนามใน PP (Room 2)',
        scopeTh: 'ใช้กำหนด Subject–Verb Agreement และความหมายหลักของวลี',
      },
    ],
    patterns: [
      {
        formula: '[NP (Det) + (Modifiers) + Head(N) + (Post-modifiers)]',
        symbols: [
          { symbol: 'Det', meaningTh: 'Determiner เช่น the, a, my' },
          { symbol: 'Modifiers', meaningTh: 'Adj หรือ Noun Modifier เช่น new, school' },
          { symbol: 'Head(N)', meaningTh: 'คำนามหลัก เช่น teacher' },
          { symbol: 'Post-modifiers', meaningTh: 'PP ขยายหลัง เช่น from Chiang Mai' },
        ],
        usageNoteTh: 'ใน AdjP: [Adv(M) + Adj(H)] เช่น very tall (tall = Head)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The new teacher smiled.',
        translationTh: 'คุณครูคนใหม่ยิ้ม',
        analysisTh: 'ใน Subject NP "The new teacher": teacher (N) เป็น Head ส่วน The และ new ขยาย teacher',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head ของ NP' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'easy',
        sentence: 'This book is very interesting.',
        translationTh: 'หนังสือเล่มนี้น่าสนใจมาก',
        analysisTh: 'ใน AdjP "very interesting": interesting (Adj) เป็น Head และ very (Adv) เป็น Modifier',
        tokens: [
          { text: 'This', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'interesting', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'H', noteTh: 'Head ของ AdjP' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She ran quite quickly.',
        translationTh: 'เธอวิ่งค่อนข้างเร็ว',
        analysisTh: 'ใน AdvP "quite quickly": quickly (Adv) เป็น Head และ quite (Adv) เป็น Modifier',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'ran', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'quite', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'quickly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'H', noteTh: 'Head ของ AdvP' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The new teacher in Room 4 is kind.',
        translationTh: 'คุณครูคนใหม่ในห้อง 4 ใจดี',
        analysisTh: 'Head ของ Subject NP ทั้งก้อนคือ teacher (ไม่ใช่ Room) เพราะเรากำลังพูดถึงคุณครู',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head หลักของ Subject NP' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M' },
          { text: 'Room', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: '4', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'kind', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Two old wooden chairs broke.',
        translationTh: 'เก้าอี้ไม้เก่าสองตัวพัง',
        analysisTh: 'chairs (N) เป็น Head ของ NP "Two old wooden chairs" กำหนดรูปพหูพจน์ของวลี',
        tokens: [
          { text: 'Two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'old', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'wooden', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'chairs', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head พหูพจน์ของ NP' },
          { text: 'broke', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง NP ที่มี Head คือ teacher: The new teacher smiled.',
      sentence: 'The new teacher smiled.',
      translationTh: 'คุณครูคนใหม่ยิ้ม',
      bracketNotation: '[S [NP [Det The] [Adj new] [N teacher]] [VP [V smiled]]]',
    },
    comparisons: [
      {
        structureA: 'Head ในภาษาอังกฤษ',
        structureB: 'Head ในภาษาไทย',
        differenceTh: 'ในวลีคำนามที่มีคุณศัพท์ขยาย ภาษาไทยวาง Head ไว้หน้า ("ครูคนใหม่") แต่ภาษาอังกฤษวาง Head ไว้หลัง ("the new teacher")',
        exampleA: 'the new teacher (Head = teacher อยู่ท้าย)',
        exampleB: 'คุณครูคนใหม่ (คำหลัก = คุณครู อยู่หน้า)',
      },
      {
        structureA: 'Head ของ NP (teacher)',
        structureB: 'Head ของ PP (in)',
        differenceTh: 'ใน PP เช่น "in the room" คำบุพบท in เป็น Head ของ PP ส่วน room เป็น Head ของ NP ที่ซ้อนอยู่ข้างใน',
        exampleA: 'the new teacher -> NP (Head: teacher)',
        exampleB: 'in the room -> PP (Head: in)',
      },
    ],
    exceptions: [
      {
        titleTh: 'วลีที่มี Head อยู่หน้าเมื่อมี Post-modifier (เช่น PP หรือ Relative Clause)',
        detailTh: 'เมื่อส่วนขยายเป็น PP หรือ Clause คำหลัก (Head) จะอยู่ด้านหน้าส่วนขยายนั้น เช่น "the teacher with glasses" (Head = teacher)',
        registerNoteTh: 'ต่างจาก Pre-modifier (Adj/N) ที่วางหน้า Head',
        example: 'the new teacher with glasses -> Head คือ teacher อยู่ตรงกลางระหว่าง pre-modifier กับ post-modifier',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The teacher new is here.',
        corrected: 'The new teacher is here.',
        whyTh: 'ผู้เรียนไทยมักวาง Head (teacher) ไว้หน้า Adj (new) ตามโครงสร้างภาษาไทย',
      },
      {
        incorrect: 'The list of names are long.',
        corrected: 'The list of names is long.',
        whyTh: 'Head ของ Subject NP คือ list (เอกพจน์) ไม่ใช่ names ที่อยู่ใน PP จึงต้องใช้ is',
      },
      {
        incorrect: 'The new teachers is kind.',
        corrected: 'The new teachers are kind.',
        whyTh: 'Head คือ teachers (พหูพจน์) กริยาจึงต้องเป็น are',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในวลี "the new teacher" คำใดเป็นคำหลัก (Head)?',
        options: [
          { id: 'A', text: 'the' },
          { id: 'B', text: 'new' },
          { id: 'C', text: 'teacher' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'teacher เป็นคำนามหลักที่บอกว่าบุคคลนี้คือใคร ส่วน the และ new เป็นตัวกำหนดและส่วนขยาย',
        hints: ['สิ่งที่ถูกพูดถึงคือ "อะไร/ใคร"?'],
      },
      {
        promptTh: 'ในวลี "very happy" คำใดเป็น Head และวลีนี้เป็น Phrase ชนิดใด?',
        options: [
          { id: 'A', text: 'Head = very (AdvP)' },
          { id: 'B', text: 'Head = happy (AdjP)' },
          { id: 'C', text: 'Head = happy (NP)' },
          { id: 'D', text: 'Head = very (AdjP)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'happy (Adj) เป็น Head จึงทำให้ทั้งวลี "very happy" เป็น Adjective Phrase (AdjP)',
        hints: ['ชนิดของ Head กำหนดชนิดของวลี'],
      },
      {
        promptTh: 'ในวลี "the tall boy in a blue shirt" คำใดเป็น Head ของ NP ทั้งหมด?',
        options: [
          { id: 'A', text: 'tall' },
          { id: 'B', text: 'boy' },
          { id: 'C', text: 'blue' },
          { id: 'D', text: 'shirt' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'boy เป็น Head ของ NP ทั้งหมด ส่วน "in a blue shirt" เป็น PP ขยาย boy',
        hints: ['วลีนี้หมายถึง "เด็กชาย" หรือ "เสื้อ"?'],
      },
      {
        promptTh: 'เลือกกริยาให้ตรงกับ Head: "The color of these flowers ___ bright."',
        options: [
          { id: 'A', text: 'is' },
          { id: 'B', text: 'are' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Head ของ Subject NP คือ color (เอกพจน์) ไม่ใช่ flowers จึงใช้ is',
        hints: ['ตัด "of these flowers" ออกเพื่อเช็ค Head'],
      },
      {
        promptTh: 'ในวลี "extremely fast" (เช่น runs extremely fast) คำใดเป็น Head?',
        options: [
          { id: 'A', text: 'extremely' },
          { id: 'B', text: 'fast' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'fast (Adv) เป็น Head ส่วน extremely (Adv) เป็น Modifier ขยายระดับความเร็ว',
        hints: ['runs fast ยังสมบูรณ์ แต่ *runs extremely ไม่สมบูรณ์'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ระบุ Head ของวลี "a big wooden table":',
        options: [
          { id: 'A', text: 'big' },
          { id: 'B', text: 'wooden' },
          { id: 'C', text: 'table' },
          { id: 'D', text: 'a' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'table เป็น Head (N) ของ Noun Phrase นี้ ส่วน big และ wooden เป็น Adj ขยาย table',
      },
      {
        promptTh: 'วลีใดเป็น Adjective Phrase (AdjP)?',
        options: [
          { id: 'A', text: 'the new teacher' },
          { id: 'B', text: 'so quiet' },
          { id: 'C', text: 'in the garden' },
          { id: 'D', text: 'yesterday morning' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'so quiet มี Head คือ quiet (Adj) จึงเป็น AdjP',
      },
      {
        promptTh: 'ในประโยค "The apples in the basket are fresh." คำว่า "apples" และ "basket" ต่างกันอย่างไร?',
        options: [
          { id: 'A', text: 'apples เป็น Head ของ Subject NP ส่วน basket เป็น Head ของ NP ใน PP ขยาย' },
          { id: 'B', text: 'basket เป็น Head ของ Subject NP' },
          { id: 'C', text: 'ทั้งคู่เป็น Subject ระดับประโยค' },
          { id: 'D', text: 'apples เป็น Modifier ของ basket' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'apples เป็น Head ของ Subject NP ทั้งก้อน จึงกำหนดกริยาพหูพจน์ are',
      },
      {
        promptTh: 'ถ้าตัดคำขยายออกทั้งหมดจาก "the three cute little kittens" จะเหลือคำหลัก (Head) คือคำใด?',
        options: [
          { id: 'A', text: 'cute' },
          { id: 'B', text: 'little' },
          { id: 'C', text: 'three' },
          { id: 'D', text: 'kittens' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'kittens เป็น Head ของ NP',
      },
      {
        promptTh: 'เลือกประโยคที่เรียง Head และ Modifier ได้ถูกต้อง:',
        options: [
          { id: 'A', text: 'She bought a dress blue.' },
          { id: 'B', text: 'She bought a blue dress.' },
          { id: 'C', text: 'She bought blue a dress.' },
          { id: 'D', text: 'She bought dress a blue.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Det (a) + Adj (blue) + Head N (dress)',
      },
      {
        promptTh: 'ในวลี "on the table" คำใดเป็น Head ของ Prepositional Phrase (PP)?',
        options: [
          { id: 'A', text: 'on' },
          { id: 'B', text: 'the' },
          { id: 'C', text: 'table' },
          { id: 'D', text: 'ไม่มี Head' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำบุพบท on เป็น Head ของ PP "on the table" ส่วน table เป็น Head ของ NP ด้านใน',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดสรุปบทบาทของ Head ในวลีได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'Head เป็นแกนกลางที่กำหนดชนิดของวลี และกำหนดพจน์เมื่อวลีนั้นเป็น Subject' },
          { id: 'B', text: 'Head คือคำแรกของวลีเสมอ' },
          { id: 'C', text: 'Head ต้องเป็นคำนามเท่านั้น' },
          { id: 'D', text: 'Head ตัดออกได้โดยความหมายหลักไม่เปลี่ยน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Head กำหนดชนิดของวลี (เช่น N -> NP, Adj -> AdjP) และกำหนด Subject–Verb Agreement',
        distractorExplanations: {
          B: 'ในภาษาอังกฤษ Head ของ NP มักอยู่ท้าย Pre-modifiers เช่น the new teacher',
          C: 'Head ของ AdjP คือ Adj, ของ AdvP คือ Adv, ของ PP คือ P',
          D: 'Modifier ต่างหากที่ตัดออกได้ ส่วน Head เป็นคำหลักที่ขาดไม่ได้',
        },
      },
      {
        promptTh: 'ในประโยค "The price of these smartphones has increased." เหตุใดจึงใช้ "has" ไม่ใช่ "have"?',
        options: [
          { id: 'A', text: 'เพราะ Head ของ Subject NP คือ price (เอกพจน์)' },
          { id: 'B', text: 'เพราะ smartphones เป็นคำนามนับไม่ได้' },
          { id: 'C', text: 'เพราะ increased เป็นคำนาม' },
          { id: 'D', text: 'เพราะ of บังคับให้ใช้ has เสมอ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'price เป็น Head เอกพจน์ของ "The price of these smartphones" ส่วน of these smartphones เป็น PP ขยาย',
        distractorExplanations: {
          B: 'smartphones เป็นพหูพจน์ แต่มันไม่ใช่ Head ของ Subject',
          C: 'increased เป็น V3 ในกลุ่มกริยา has increased',
          D: 'กริยาผันตาม Head ของ Subject (เช่น The prices of this phone have...)',
        },
      },
      {
        promptTh: 'วิเคราะห์วลี "the very kind teacher": คำใดเป็น Head ของ NP และคำใดเป็น Head ของ AdjP?',
        options: [
          { id: 'A', text: 'Head ของ NP = teacher, Head ของ AdjP = kind' },
          { id: 'B', text: 'Head ของ NP = kind, Head ของ AdjP = very' },
          { id: 'C', text: 'Head ของ NP = the, Head ของ AdjP = teacher' },
          { id: 'D', text: 'Head ของ NP = very, Head ของ AdjP = kind' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'very kind เป็น AdjP (Head = kind) ที่มาขยายคำหลักของ NP คือ teacher',
        distractorExplanations: {
          B: 'kind เป็น Adj ไม่ใช่ Head ของ NP และ very เป็น Modifier ของ kind',
          C: 'the เป็น Determiner ไม่ใช่ Head',
          D: 'very เป็น Adverb ไม่ใช่ Head ของ NP',
        },
      },
      {
        promptTh: 'วลีใดต่อไปนี้มี Head เป็นคำนาม (N)?',
        options: [
          { id: 'A', text: 'extremely happy' },
          { id: 'B', text: 'very slowly' },
          { id: 'C', text: 'a quiet room' },
          { id: 'D', text: 'under the bed' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'a quiet room เป็น NP ที่มี room (N) เป็น Head',
        distractorExplanations: {
          A: 'Head คือ happy (Adj) -> AdjP',
          B: 'Head คือ slowly (Adv) -> AdvP',
          D: 'Head ของ PP คือ under (P)',
        },
      },
      {
        promptTh: 'ในประโยค "The new teacher from Japan arrived early." คำใดคือ Head ของ Subject?',
        options: [
          { id: 'A', text: 'new' },
          { id: 'B', text: 'teacher' },
          { id: 'C', text: 'Japan' },
          { id: 'D', text: 'early' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'teacher เป็น Head ของ Subject NP "The new teacher from Japan"',
        distractorExplanations: {
          A: 'new เป็น Pre-modifier (Adj)',
          C: 'Japan อยู่ใน PP "from Japan" ซึ่งเป็น Post-modifier',
          D: 'early เป็น Adverbial ของกริยา arrived',
        },
      },
      {
        promptTh: 'ข้อใดใช้การทดสอบหา Head (Omission Test) ได้ถูกต้องสำหรับ "a bright red apple"?',
        options: [
          { id: 'A', text: 'ตัด bright และ red ออก เหลือ "an apple" ยังคงความหมายหลักว่าคือแอปเปิล -> apple คือ Head' },
          { id: 'B', text: 'ตัด apple ออก เหลือ "a bright red" ยังสมบูรณ์ -> red คือ Head' },
          { id: 'C', text: 'ตัด a และ apple ออก เหลือ "bright red" -> bright คือ Head' },
          { id: 'D', text: 'ไม่สามารถตัดคำใดออกได้เลย' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เมื่อตัดตัวขยายออก คำที่ยังรักษาตัวตนหลักของวลีไว้ได้คือ Head (apple)',
        distractorExplanations: {
          B: 'a bright red ขาดคำนามหลัก',
          C: 'bright red เปลี่ยนจากสิ่งของ (NP) เป็นสี (AdjP)',
          D: 'Modifier ตัดออกได้เพื่อทดสอบหา Head',
        },
      },
    ],
    summary: [
      'Head (H) คือคำหลักที่เป็นแกนกลางของวลีและกำหนดชนิดของวลีนั้น (N -> NP, Adj -> AdjP)',
      'ใน NP เช่น "the new teacher" คำว่า teacher อยู่ท้ายส่วนขยายหน้าและเป็น Head',
      'Subject–Verb Agreement ผันตาม Head ของ Subject NP เสมอ',
    ],
    summaryEn: 'The Head is the core word that determines a phrase category and governs subject-verb agreement.',
    relatedLessons: ['F-M02-L01', 'F-M02-L05', 'F-M02-L08'],
    nextLessonId: 'F-M02-L08',
  }),

  // =========================================================================
  // F-M02-L08: Noun as a Modifier
  // =========================================================================
  createFullLesson({
    id: 'F-M02-L08',
    titleEn: 'Noun as a Modifier (Noun + Noun)',
    titleTh: 'คำนามทำหน้าที่ขยายคำนาม (Noun as a Modifier)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M02-L07'],
    objectives: [
      {
        th: 'จำแนก Noun Modifier และ Head Noun ในโครงสร้าง N + N ได้ เช่น Christmas tree, school bus, coffee shop',
        en: 'Distinguish the Noun Modifier from the Head Noun in N + N constructions such as "school bus".',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายได้ว่า Word Class กับ Function ต่างกัน: Noun ที่ทำหน้าที่ขยายยังคงเป็น Noun (N) ไม่เปลี่ยนเป็น Adjective',
        en: 'Explain that a noun functioning as a modifier retains its word class (Noun), not Adjective.',
        bloom: 'understanding',
      },
      {
        th: 'สร้างและผันพหูพจน์ของโครงสร้าง Noun + Noun (รวมถึงสายยาวเช่น school football team coach) ได้ถูกต้อง',
        en: 'Form and pluralize Noun + Noun phrases (including multi-noun chains like "school football team coach") accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Noun as a Modifier (หรือ Noun Adjunct) คือคำนามที่ทำหน้าที่ขยายคำนามอีกคำหนึ่งที่อยู่ด้านหลัง เช่น Christmas tree, school bus, coffee shop โดยคำนามตัวหน้าทำหน้าที่ Modifier (M) แต่ยังคงมีชนิดคำเป็น Noun (N) ตามการวิเคราะห์หลักสูตรนี้',
      en: 'A noun modifier is a noun used to modify another noun (the Head). It functions as a Modifier while remaining a Noun in word class.',
      altNoteTh: 'พจนานุกรมหรือหนังสือบางเล่มอาจเรียกคำนามตำแหน่งนี้ว่า attributive noun หรือจัดกลุ่มการใช้งานคล้าย adjective แต่ในระบบไวยากรณ์เชิงโครงสร้างเราจะแยก Word Class (N) ออกจาก Function (M) อย่างชัดเจน',
    },
    concepts: [
      {
        headingTh: 'คำนามขยายนามได้โดยไม่ต้องเปลี่ยนเป็น Adjective',
        explanationTh: 'ใน "school bus" คำว่า school ยังคงเป็น Noun (N) ไม่ได้กลายเป็น Adjective แต่มาทำหน้าที่ Modifier (M) ขยายคำหลัก bus (N/H) เพื่อระบุว่าเป็นรถประเภทใด (รถโรงเรียน) เช่นเดียวกับ Christmas tree, coffee shop, football player',
        whyItMattersTh: 'ทดสอบได้ง่าย: Adjective แท้ใช้ขยายหลัง linking verb หรือเติม very ได้ (*The bus is very school. ผิด!) แต่ Noun Modifier ทำแบบนั้นไม่ได้',
      },
      {
        headingTh: 'Noun Modifier ซ้อนหลายชั้น (Multi-Noun Chains)',
        explanationTh: 'ภาษาอังกฤษสามารถเรียงคำนามขยายต่อกันได้หลายคำ เช่น "school football team coach" โดยคำหลัก (Head) จะอยู่ตัวสุดท้ายคือ coach ส่วน "school football team" ทั้งหมดทำหน้าที่ขยายบอกว่าโค้ชของทีมไหน (ต้องมีความสัมพันธ์เชิงความหมาย ไม่ใช่เรียงสุ่ม)',
        whyItMattersTh: 'ช่วยให้อ่านชื่อตำแหน่ง ชื่อสถานที่ และพาดหัวข่าวภาษาอังกฤษเข้าใจได้ทันทีจากขวาไปซ้าย',
      },
    ],
    rules: [
      {
        ruleTh: 'โครงสร้าง N (Modifier) + N (Head): คำหลักอยู่ท้ายสุด และเมื่อทำเป็นพหูพจน์ ให้เติม -s/-es ที่ Head Noun เท่านั้น',
        scopeTh: 'เช่น school bus -> school buses (ไม่ใช่ *schools bus), coffee shop -> coffee shops',
      },
      {
        ruleTh: 'Noun Modifier โดยทั่วไปอยู่ในรูปเอกพจน์ (Singular) แม้จะหมายถึงสิ่งของจำนวนมาก',
        scopeTh: 'เช่น shoe shop (ร้านขายรองเท้า ไม่ใช่ *shoes shop), toothbrush (ไม่ใช่ *teethbrush)',
      },
    ],
    patterns: [
      {
        formula: '[NP (Det) + N(Modifier) + ... + N(Head)]',
        symbols: [
          { symbol: 'N(Modifier)', meaningTh: 'คำนามตัวหน้า/กลาง ทำหน้าที่ขยาย เช่น school, coffee, Christmas' },
          { symbol: 'N(Head)', meaningTh: 'คำนามตัวท้ายสุดที่เป็นแกนหลัก เช่น bus, shop, tree, coach' },
        ],
        usageNoteTh: 'ความหมายอ่านจากท้ายมาหน้า: coffee shop = ร้านกาแฟ, school football team coach = ผู้ฝึกสอนทีมฟุตบอลโรงเรียน',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The school bus arrived.',
        translationTh: 'รถโรงเรียนมาถึงแล้ว',
        analysisTh: 'school (N) ทำหน้าที่ Modifier ขยาย bus (N/H)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun ทำหน้าที่ Modifier' },
          { text: 'bus', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head Noun' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'easy',
        sentence: 'We met at a coffee shop.',
        translationTh: 'พวกเราพบกันที่ร้านกาแฟแห่งหนึ่ง',
        analysisTh: 'coffee (N) ขยาย shop (N/H) ภายใน NP ของ PP "at a coffee shop"',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'met', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'coffee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'shop', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They decorated the Christmas tree.',
        translationTh: 'พวกเขาตกแต่งต้นคริสต์มาส',
        analysisTh: 'Christmas (N) ทำหน้าที่ Modifier ขยาย tree (N/H)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'decorated', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'Christmas', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun ขยาย tree' },
          { text: 'tree', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'A football player ran past.',
        translationTh: 'นักฟุตบอลคนหนึ่งวิ่งผ่านไป',
        analysisTh: 'football (N) ทำหน้าที่ Modifier ขยาย player (N/H)',
        tokens: [
          { text: 'A', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'football', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'player', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'ran', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'past', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The school football team coach cheered.',
        translationTh: 'ผู้ฝึกสอนทีมฟุตบอลโรงเรียนส่งเสียงเชียร์',
        analysisTh: 'coach (N) เป็น Head ท้ายสุด ส่วน school, football, team ล้วนเป็น Noun ที่ขยายต่อกันเป็นลำดับชั้น',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'football', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'team', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'coach', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head Noun อยู่ท้ายสุด' },
          { text: 'cheered', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Noun + Noun: The school bus arrived.',
      sentence: 'The school bus arrived.',
      translationTh: 'รถโรงเรียนมาถึงแล้ว',
      bracketNotation: '[S [NP [Det The] [N school] [N bus]] [VP [V arrived]]]',
    },
    comparisons: [
      {
        structureA: 'Adj + N (beautiful tree)',
        structureB: 'N + N (Christmas tree)',
        differenceTh: 'beautiful tree ใช้ Adjective ขยาย Noun; ส่วน Christmas tree ใช้ Noun ขยาย Noun ทั้งคู่ทำหน้าที่ Modifier แต่ Word Class ต่างกัน',
        exampleA: 'a beautiful tree (Adj + N)',
        exampleB: 'a Christmas tree (N + N)',
      },
      {
        structureA: 'N + N (Christmas tree)',
        structureB: 'N + PP (tree with lights)',
        differenceTh: 'ทั้งสองแบบขยายคำหลัก tree แต่ N+N วาง Noun Modifier ไว้หน้า Head ส่วน N+PP วาง Prepositional Phrase ไว้หลัง Head',
        exampleA: 'Christmas tree (Pre-modifier)',
        exampleB: 'tree with lights (Post-modifier)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Plural Noun Modifiers ที่ใช้ตามธรรมเนียม (sports car, clothes shop)',
        detailTh: 'แม้ปกติ Noun Modifier จะเป็นเอกพจน์ (shoe shop, book fair) แต่มีบางคำที่ใช้รูปพหูพจน์ตามธรรมเนียมภาษาอังกฤษ จึงไม่ควรสอนว่า plural modifier ผิดทุกกรณี',
        registerNoteTh: 'ตัวอย่างที่พบบ่อย: sports car, clothes shop, news report, glasses case',
        example: 'He drives a sports car. / She works at a clothes shop.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'There are two schools buses outside.',
        corrected: 'There are two school buses outside.',
        whyTh: 'ให้เติมพหูพจน์ (-es) ที่ Head Noun (buses) เท่านั้น ส่วน Noun Modifier (school) คงรูปเอกพจน์',
      },
      {
        incorrect: 'I bought a shoes shop gift.',
        corrected: 'I bought a gift from a shoe shop.',
        whyTh: 'ร้านขายรองเท้าใช้ Noun Modifier รูปเอกพจน์คือ shoe shop ไม่ใช่ *shoes shop',
      },
      {
        incorrect: 'Football in "football player" is an Adjective.',
        corrected: 'Football in "football player" is a Noun functioning as a Modifier.',
        whyTh: 'อย่าจัด football เป็น Adjective เพียงเพราะมันทำหน้าที่ขยาย player; ชนิดคำยังเป็น Noun (N)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในวลี "coffee cup" คำหลัก (Head) คือคำใด และคำใดทำหน้าที่ Modifier?',
        options: [
          { id: 'A', text: 'Head = coffee, Modifier = cup' },
          { id: 'B', text: 'Head = cup, Modifier = coffee' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'coffee cup คือ "ถ้วย" สำหรับใส่กาแฟ ดังนั้น cup เป็น Head และ coffee เป็น Noun Modifier',
        hints: ['สิ่งนี้เป็นสิ่งของชนิดใด? (กาแฟ หรือ ถ้วย?)'],
      },
      {
        promptTh: 'ในวลี "football player" คำว่า "football" มี Word Class และ Function เป็นอะไร?',
        options: [
          { id: 'A', text: 'Adj / Modifier' },
          { id: 'B', text: 'N / Modifier' },
          { id: 'C', text: 'V / Modifier' },
          { id: 'D', text: 'N / Head' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'football เป็น Noun (N) ที่ทำหน้าที่ขยาย player จึงเป็น N / Modifier',
        hints: ['หน้าที่ขยายไม่เปลี่ยนชนิดคำของ Noun'],
      },
      {
        promptTh: 'ทำรูปพหูพจน์ของ "a school bus" ให้ถูกต้อง:',
        options: [
          { id: 'A', text: 'two schools bus' },
          { id: 'B', text: 'two school buses' },
          { id: 'C', text: 'two schools buses' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เติมพหูพจน์ที่ Head Noun (buses) เท่านั้น ส่วน school คงรูปเอกพจน์',
        hints: ['ผันพจน์ที่คำหลักตัวท้าย'],
      },
      {
        promptTh: 'ในวลี "school football team coach" คำใดเป็น Head Noun?',
        options: [
          { id: 'A', text: 'school' },
          { id: 'B', text: 'football' },
          { id: 'C', text: 'team' },
          { id: 'D', text: 'coach' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'Head Noun อยู่ท้ายสุดคือ coach (ผู้ฝึกสอน)',
        hints: ['คนหรือสิ่งที่ถูกพูดถึงจริงๆ คือคำสุดท้าย'],
      },
      {
        promptTh: 'ข้อใดเป็นตัวอย่างโครงสร้าง N + N (Noun Modifier + Head)?',
        options: [
          { id: 'A', text: 'beautiful tree' },
          { id: 'B', text: 'Christmas tree' },
          { id: 'C', text: 'very tall' },
          { id: 'D', text: 'tree with lights' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Christmas (N) + tree (N) เป็นโครงสร้าง N + N',
        hints: ['มองหาคำนาม 2 คำเรียงต่อกัน'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'แยก Modifier และ Head ในวลี "computer room":',
        options: [
          { id: 'A', text: 'Modifier = computer (N), Head = room (N)' },
          { id: 'B', text: 'Modifier = room (N), Head = computer (N)' },
          { id: 'C', text: 'Modifier = computer (Adj), Head = room (N)' },
          { id: 'D', text: 'ทั้งคู่เป็น Head' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'computer room คือห้องสำหรับคอมพิวเตอร์: room เป็น Head และ computer (N) เป็น Modifier',
      },
      {
        promptTh: 'แยก Modifier และ Head ในวลี "banana cake":',
        options: [
          { id: 'A', text: 'Modifier = cake, Head = banana' },
          { id: 'B', text: 'Modifier = banana (N), Head = cake (N)' },
          { id: 'C', text: 'Modifier = banana (Adj), Head = cake (N)' },
          { id: 'D', text: 'banana เป็น Verb' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'banana (N) ขยายคำหลัก cake (N)',
      },
      {
        promptTh: 'ข้อใดใช้รูปพหูพจน์ของ Noun + Noun ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'three coffees shops' },
          { id: 'B', text: 'three coffee shops' },
          { id: 'C', text: 'three coffees shop' },
          { id: 'D', text: 'three shop coffees' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ผันพหูพจน์ที่ Head (shops) ส่วน Noun Modifier (coffee) คงรูปเอกพจน์',
      },
      {
        promptTh: 'วลีใดต่อไปนี้ใช้ Plural Noun Modifier ที่ถูกต้องตามธรรมเนียมภาษาอังกฤษ?',
        options: [
          { id: 'A', text: 'sports car' },
          { id: 'B', text: 'shoes shop' },
          { id: 'C', text: 'apples pie' },
          { id: 'D', text: 'books shelf' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'sports car เป็นข้อยกเว้นที่ใช้ sports รูปพหูพจน์ตามธรรมเนียม (ส่วนที่เหลือใช้ shoe shop, apple pie, bookshelf)',
      },
      {
        promptTh: 'ข้อใดทดสอบได้ว่า "school" ใน "school bag" ไม่ใช่ Adjective แท้?',
        options: [
          { id: 'A', text: 'ไม่สามารถเติม very หรือใช้หลัง linking verb แบบ *The bag is very school. ได้' },
          { id: 'B', text: 'school แปลว่าโรงเรียนจึงเป็นคำกริยา' },
          { id: 'C', text: 'school อยู่หน้า bag จึงต้องเป็น Adjective' },
          { id: 'D', text: 'bag เป็น Adjective' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Adjective แท้รับคำขยาย very และอยู่หลัง linking verb ได้ (The bag is very big.) แต่ Noun Modifier ทำไม่ได้',
      },
      {
        promptTh: 'ความหมายของ "history teacher" ต่างจาก "teacher history" อย่างไร?',
        options: [
          { id: 'A', text: 'history teacher = ครูสอนวิชาประวัติศาสตร์ (Head: teacher), teacher history = ประวัติของครู (Head: history)' },
          { id: 'B', text: 'ทั้งสองวลีมีความหมายเหมือนกันทุกประการ' },
          { id: 'C', text: 'history teacher มี Head คือ history' },
          { id: 'D', text: 'teacher history ใช้ไม่ได้ในภาษาอังกฤษ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำสุดท้ายเป็น Head เสมอ การสลับตำแหน่งจึงเปลี่ยนความหมายหลักของวลีทันที',
      },
    ],
    assessment: [
      {
        promptTh: 'คำว่า "football" ใน "football player" เป็นอะไร?',
        options: [
          { id: 'A', text: 'Adj / Modifier' },
          { id: 'B', text: 'N / Modifier' },
          { id: 'C', text: 'V / Modifier' },
          { id: 'D', text: 'N / Head' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'football ยังคงเป็น Noun (N) ในระดับ Word Class แต่ทำหน้าที่ Modifier ขยายคำหลัก player',
        distractorExplanations: {
          A: 'หน้าที่ขยายไม่ได้เปลี่ยนชนิดคำจาก Noun เป็น Adjective',
          C: 'football ไม่ใช่กริยาในบริบทนี้',
          D: 'player ต่างหากที่เป็น Head ของวลีนี้',
        },
      },
      {
        promptTh: 'ข้อใดแก้ไขประโยค "*I saw two schools buses." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I saw two school buses.' },
          { id: 'B', text: 'I saw two schools bus.' },
          { id: 'C', text: 'I saw a school buses.' },
          { id: 'D', text: 'I saw two bus schools.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Noun Modifier (school) ใช้รูปเอกพจน์ และเติม -es ที่ Head (buses)',
        distractorExplanations: {
          B: 'เติม -s ผิดตัว ไปเติมที่ modifier แทน head',
          C: 'a (เอกพจน์) ขัดกับ buses (พหูพจน์)',
          D: 'bus schools เปลี่ยนความหมายเป็นโรงเรียนสอนขับรถบัส',
        },
      },
      {
        promptTh: 'ในวลี "school football team coach" คำใดเป็นคำหลัก (Head) และคำที่เหลือทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Head = coach (N); school, football, team เป็น Noun Modifiers' },
          { id: 'B', text: 'Head = school (N); คำที่เหลือเป็น Modifiers' },
          { id: 'C', text: 'Head = team (N); coach เป็น Adverbial' },
          { id: 'D', text: 'ทุกคำเป็น Adjective' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ในสาย N+N+N+N คำนามตัวสุดท้าย (coach) เป็น Head และคำนามด้านหน้าทำหน้าที่ขยายเป็นลำดับ',
        distractorExplanations: {
          B: 'school อยู่หน้าสุด เป็นส่วนขยาย ไม่ใช่ Head',
          C: 'coach เป็น Head ของ NP ไม่ใช่ Adverbial',
          D: 'ทั้ง 4 คำเป็น Noun ทั้งหมด',
        },
      },
      {
        promptTh: 'เปรียบเทียบ "beautiful tree", "Christmas tree" และ "tree with lights": ข้อใดกล่าวถูกต้อง?',
        options: [
          { id: 'A', text: 'ทั้งสามมี Head เป็น tree (N) แต่ส่วนขยายมีชนิดต่างกันคือ Adj, N และ PP ตามลำดับ' },
          { id: 'B', text: 'ทั้งสามใช้ Adjective ขยายเหมือนกัน' },
          { id: 'C', text: 'Christmas เป็นคำกริยาขยาย tree' },
          { id: 'D', text: 'with lights เป็น Head ของ tree with lights' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'beautiful (Adj), Christmas (N), และ with lights (PP) ต่างขยายคำหลัก tree (N)',
        distractorExplanations: {
          B: 'Christmas เป็น Noun และ with lights เป็น PP ไม่ใช่ Adjective',
          C: 'Christmas เป็น Noun',
          D: 'tree เป็น Head ส่วน with lights เป็น Post-modifier',
        },
      },
      {
        promptTh: 'ข้อใดกล่าวถึง Exception ของ Noun Modifier ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Plural modifier ผิดทุกกรณีในภาษาอังกฤษ' },
          { id: 'B', text: 'โดยทั่วไปใช้รูป singular แต่มีข้อยกเว้นที่ใช้ plural ตามธรรมเนียม เช่น sports car' },
          { id: 'C', text: 'Noun Modifier ต้องเติม -s เสมอเมื่อมีจำนวนมาก' },
          { id: 'D', text: 'Noun Modifier วางหลัง Head Noun เสมอ' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'แม้ส่วนใหญ่เป็น singular (shoe shop) แต่มีคำที่ใช้ plural ตามธรรมเนียม (sports car, clothes shop)',
        distractorExplanations: {
          A: 'sports car, clothes shop เป็นรูปที่ถูกต้องตามธรรมเนียม',
          C: 'ส่วนใหญ่ไม่เติม -s เช่น a five-star hotel, toothbrushes',
          D: 'Noun Modifier วางหน้า Head Noun',
        },
      },
      {
        promptTh: 'ข้อใดมี Noun Modifier อยู่ในตำแหน่ง Direct Object?',
        options: [
          { id: 'A', text: 'The school bus is late.' },
          { id: 'B', text: 'She opened a coffee shop.' },
          { id: 'C', text: 'He is a football player.' },
          { id: 'D', text: 'We walked to the train station.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'a coffee shop อยู่หลังสกรรมกริยา opened ทำหน้าที่ Direct Object โดยมี coffee เป็น Noun Modifier',
        distractorExplanations: {
          A: 'The school bus ทำหน้าที่ Subject',
          C: 'a football player ทำหน้าที่ Subject Complement หลัง is',
          D: 'the train station เป็นกรรมของบุพบท to ใน Adverbial PP',
        },
      },
    ],
    summary: [
      'Word class ≠ grammatical function: คำนามที่ทำหน้าที่ขยายคำนามอื่นยังคงเป็น Noun (N)',
      'ในโครงสร้าง N + N คำหลัก (Head) อยู่ท้ายสุด เช่น school bus, coffee shop, school football team coach',
      'เมื่อทำเป็นพหูพจน์ให้ผันที่ Head Noun เท่านั้น (school buses) ยกเว้นคำที่ใช้ plural ตามธรรมเนียมเช่น sports car',
    ],
    summaryEn: 'A noun modifying another noun stays a Noun in word class while functioning as a Modifier, with the Head Noun at the end.',
    relatedLessons: ['F-M01-L01', 'F-M02-L05', 'F-M02-L07'],
    nextLessonId: 'F-M02-L09',
  }),

  // =========================================================================
  // F-M02-L09: Position vs Function
  // =========================================================================
  createFullLesson({
    id: 'F-M02-L09',
    titleEn: 'Position vs Function: Structural Attachment',
    titleTh: 'ตำแหน่งกับหน้าที่ (Position vs Function): วลีเดียวกันทำหน้าที่ต่างกันตามการยึดเกาะ',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M02-L05', 'F-M02-L06', 'F-M02-L07'],
    objectives: [
      {
        th: 'แยกหน้าที่ของวลีรูปแบบเดียวกัน (เช่น PP) ตามตำแหน่งและการยึดเกาะโครงสร้างได้: with long hair ขยาย girl vs with friends ขยาย study',
        en: 'Distinguish the function of identical phrase types (e.g., PP) by structural attachment: "with long hair" modifying "girl" vs "with friends" modifying "study".',
        bloom: 'recognition',
      },
      {
        th: 'ใช้การทดสอบการย้ายตำแหน่ง (Movement Test) และการแทนที่ด้วย Pronoun (Pronoun Substitution) เพื่อพิสูจน์ว่าวลีนั้นอยู่ใน NP หรือ VP',
        en: 'Use movement and pronoun substitution tests to determine whether a PP attaches to an NP or a VP.',
        bloom: 'understanding',
      },
      {
        th: 'วิเคราะห์ประโยคที่มีความกำกวมเชิงโครงสร้าง (Structural Ambiguity) และเขียนประโยคให้ชัดเจนไม่สับสนได้',
        en: 'Analyze structural ambiguity and write unambiguous sentences by placing modifiers accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Position vs Function คือหลักการวิเคราะห์ว่าวลีชนิดเดียวกัน (เช่น Prepositional Phrase: PP) สามารถทำหน้าที่ต่างกันได้ขึ้นอยู่กับว่ามันยึดเกาะ (attach) อยู่กับคำใดในโครงสร้าง เช่น "with long hair" ใน "the girl with long hair" เป็น Modifier ขยายคำนาม girl (อยู่ใน NP) ส่วน "with friends" ใน "study with friends" เป็น Adverbial ขยายกริยา study (อยู่ใน VP)',
      en: 'Position vs Function explains how phrases of the same category (such as a PP) perform different grammatical functions depending on their structural attachment (NP-internal Modifier vs VP-level Adverbial).',
      altNoteTh: 'ในบางประโยค PP ท้ายประโยคอาจตีความได้ 2 แบบ (Structural Ambiguity) เช่น "I saw the boy with glasses." (เด็กชายสวมแว่น หรือ ฉันใช้แว่นส่องดูเด็กชาย) ซึ่งแสดงให้เห็นใน Syntax Tree ทางเลือกได้',
    },
    concepts: [
      {
        headingTh: 'PP ขยายนาม (อยู่ใน NP) vs PP ขยายกริยา (อยู่ใน VP)',
        explanationTh: 'ดู 2 ตัวอย่างนี้: (1) "The girl with long hair smiled." -> with long hair อยู่ติดกับ girl และช่วยระบุว่าเด็กหญิงคนไหน จึงเป็น Modifier ภายใน Subject NP; (2) "They study with friends." -> with friends ไม่ได้บอกว่า "study แบบไหนของ friends" แต่บอกวิธีการเรียนของ They จึงเป็น Adverbial ภายใน VP',
        whyItMattersTh: 'ป้องกันการจับกลุ่มคำผิดเวลาแปลหรือวิเคราะห์ประโยค โดยเฉพาะเมื่อ PP อยู่หลัง Object',
      },
      {
        headingTh: '2 วิธีทดสอบ: แทนที่ด้วย Pronoun และย้ายตำแหน่ง',
        explanationTh: 'วิธีที่ 1 (Pronoun Substitution): ถ้าแทน "the girl with long hair" ด้วย "she" ได้ทั้งก้อน แสดงว่า with long hair เป็นส่วนหนึ่งของ NP นั้น; วิธีที่ 2 (Movement): ถ้า PP เป็น Adverbial (เช่น with friends) มักย้ายไปหน้าประโยคได้ ("With friends, they study better.") แต่ส่วนขยายนาม ("*With long hair, the girl smiled.") ย้ายแยกจากนามได้ยากกว่า',
        whyItMattersTh: 'เป็นเครื่องมือทดสอบที่นักเรียนใช้ตรวจสอบด้วยตัวเองได้ทันทีโดยไม่ต้องเดา',
      },
    ],
    rules: [
      {
        ruleTh: 'ถ้า PP ทำหน้าที่ขยายคำนาม (Modifier in NP) มันต้องวางติดหลังคำนามนั้น และถูกแทนที่ไปพร้อมกับคำนามเมื่อเปลี่ยนเป็น Pronoun',
        scopeTh: 'เช่น "I know [the girl with long hair]." -> "I know [her]."',
      },
      {
        ruleTh: 'ถ้า PP ทำหน้าที่ขยายกริยา/เหตุการณ์ (Adverbial in VP) มันยังคงอยู่ได้แม้เปลี่ยน Object ข้างหน้าเป็น Pronoun',
        scopeTh: 'เช่น "I study [English] with friends." -> "I study [it] with friends."',
      },
    ],
    patterns: [
      {
        formula: '[NP N + PP(Modifier)]  vs  [VP V + (NP) + PP(Adverbial)]',
        symbols: [
          { symbol: 'PP(Modifier)', meaningTh: 'ยึดเกาะกับ Noun ภายใน NP (เช่น with long hair ขยาย girl)' },
          { symbol: 'PP(Adverbial)', meaningTh: 'ยึดเกาะกับ Verb ภายใน VP (เช่น with friends ขยาย study)' },
        ],
        usageNoteTh: 'สังเกตตำแหน่งใน Syntax Tree: PP แรกอยู่ใต้กิ่ง NP ส่วน PP หลังอยู่ใต้กิ่ง VP',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The girl with long hair smiled.',
        translationTh: 'เด็กหญิงที่มีผมยาวคนนั้นยิ้ม',
        analysisTh: 'with long hair (PP) ยึดเกาะกับ girl ภายใน Subject NP ทำหน้าที่ Modifier (M)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'girl', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'PP ขยายคำนาม girl' },
          { text: 'long', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'hair', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'easy',
        sentence: 'We study with friends.',
        translationTh: 'พวกเราเรียนหนังสือกับเพื่อนๆ',
        analysisTh: 'with friends (PP) ยึดเกาะกับกริยา study ภายใน VP ทำหน้าที่ Adverbial (A)',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'PP ขยายกริยา study' },
          { text: 'friends', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'I met the girl with long hair.',
        translationTh: 'ฉันพบเด็กหญิงที่มีผมยาวคนนั้น',
        analysisTh: 'with long hair อยู่ใน Object NP "the girl with long hair" (แทนทั้งก้อนด้วย her ได้)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'met', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'girl', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'ขยาย girl ใน Object NP' },
          { text: 'long', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'hair', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'I study English with friends.',
        translationTh: 'ฉันเรียนภาษาอังกฤษกับเพื่อนๆ',
        analysisTh: 'with friends ไม่ได้ขยายคำว่า English (ไม่ใช่ภาษาอังกฤษที่มีเพื่อน) แต่ขยายกิจกรรม study (Adverbial ใน VP)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Adverbial ขยายกิจกรรม study' },
          { text: 'friends', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She saw the boy with a telescope.',
        translationTh: 'เธอเห็นเด็กชาย (ที่ถือกล้อง / โดยใช้กล้อง)',
        analysisTh: 'ตัวอย่างความกำกวมเชิงโครงสร้าง: ถ้า with a telescope ขยาย boy = NP Modifier; ถ้าขยาย saw = VP Adverbial',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'saw', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'boy', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'ขึ้นกับโครงสร้างที่เลือกตีความ' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'telescope', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'ความกำกวมเชิงโครงสร้างของ PP: She saw the boy with a telescope.',
      sentence: 'She saw the boy with a telescope.',
      translationTh: 'เธอเห็นเด็กชายที่ถือกล้อง / เธอใช้กล้องส่องเห็นเด็กชาย',
      bracketNotation: '[S [NP [Pron She]] [VP [V saw] [NP [Det the] [N boy] [PP [P with] [NP [Det a] [N telescope]]]]]]',
      alternatives: [
        {
          interpretationTh: 'ตีความว่า with a telescope เป็น Adverbial ขยายกริยา saw (ใช้กล้องส่องดู)',
          bracketNotation: '[S [NP [Pron She]] [VP [V saw] [NP [Det the] [N boy]] [PP [P with] [NP [Det a] [N telescope]]]]]',
        },
      ],
    },
    comparisons: [
      {
        structureA: 'with long hair (ใน the girl with long hair)',
        structureB: 'with friends (ใน study with friends)',
        differenceTh: 'ทั้งคู่ขึ้นต้นด้วย with (PP) เหมือนกัน แต่วลีแรกขยายคำนาม girl (NP-internal Modifier) ส่วนวลีหลังขยายกริยา study (VP-level Adverbial)',
        exampleA: 'The girl with long hair smiled. -> She smiled.',
        exampleB: 'I study English with friends. -> I study it with friends.',
      },
      {
        structureA: 'Subject-position NP',
        structureB: 'Predicate-position Adverbial',
        differenceTh: 'ตำแหน่งหน้ากริยาใน Subject NP เป็นส่วนขยายของคำนาม ส่วนตำแหน่งท้ายประโยคหลังกริยาต้องดูความหมายและการทดสอบ Pronoun ว่าขยาย N หรือ V',
        exampleA: 'The students in the library are quiet. (ขยาย students)',
        exampleB: 'The students are reading in the library. (ขยาย are reading)',
      },
    ],
    exceptions: [
      {
        titleTh: 'ความกำกวมเชิงโครงสร้าง (Structural Ambiguity) เมื่อ PP วางหลัง Object',
        detailTh: 'เมื่อมีโครงสร้าง V + NP + PP บางครั้ง PP สามารถยึดเกาะได้ทั้งกับ NP (ขยายนาม) และกับ VP (ขยายกริยา) ทำให้เกิด 2 ความหมายที่ต่างกัน',
        registerNoteTh: 'ควรวางคำขยายให้ชัดเจนในงานเขียนทางการเพื่อป้องกันการตีความผิด',
        example: 'He hit the man with a stick. (ผู้ชายถือไม้ vs เขาใช้ไม้ตีผู้ชาย)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'In "study with friends", "with friends" modifies "study" so it is a Noun.',
        corrected: 'In "study with friends", "with friends" is a PP functioning as an Adverbial.',
        whyTh: 'อย่าสับสนระหว่างชนิดวลี (PP) กับหน้าที่ขยายกริยา (Adverbial) และอย่าคิดว่าเป็น Noun เพียงเพราะมีคำว่า friends',
      },
      {
        incorrect: 'In "the girl with long hair", "with long hair" is an Adverbial.',
        corrected: 'In "the girl with long hair", "with long hair" is a PP functioning as a Modifier of "girl".',
        whyTh: 'with long hair ขยายคำนาม girl ไม่ได้ขยายกริยา จึงเป็น Modifier ใน NP ไม่ใช่ Adverbial',
      },
      {
        incorrect: 'She met with long hair the girl.',
        corrected: 'She met the girl with long hair.',
        whyTh: 'PP ที่ขยายคำนาม (Post-modifier) ต้องวางติดด้านหลังคำนามที่มันขยายเสมอ ห้ามย้ายไปคั่นหน้าคำนาม',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "The girl with long hair smiled." วลี "with long hair" ขยายคำใด?',
        options: [
          { id: 'A', text: 'smiled (ขยายกริยา)' },
          { id: 'B', text: 'girl (ขยายคำนาม)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'with long hair บอกลักษณะของเด็กหญิง จึงเป็น Modifier ขยายคำนาม girl ภายใน Subject NP',
        hints: ['ใครมีผมยาว? เด็กหญิง หรือ การยิ้ม?'],
      },
      {
        promptTh: 'ในประโยค "Students study with friends." วลี "with friends" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Modifier ขยาย Students' },
          { id: 'B', text: 'Adverbial ขยายกิจกรรม study' },
          { id: 'C', text: 'Direct Object' },
          { id: 'D', text: 'Subject Complement' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'with friends บอกว่าเรียนร่วมกับใคร จึงเป็น Adverbial ขยายกริยา study',
        hints: ['อยู่หลังกริยา study และบอกลักษณะการทำกิจกรรม'],
      },
      {
        promptTh: 'ใช้ Pronoun Substitution Test กับ "I know the girl with long hair." จะได้ประโยคใด?',
        options: [
          { id: 'A', text: 'I know her.' },
          { id: 'B', text: 'I know her with long hair.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'because "the girl with long hair" เป็น NP เดียวกัน จึงแทนทั้งก้อนด้วย her ได้เลย',
        hints: ['her แทนทั้ง NP ที่มีส่วนขยาย'],
      },
      {
        promptTh: 'ใช้ Pronoun Substitution Test กับ "I study English with friends." เมื่อแทน English ด้วย it จะได้ข้อใด?',
        options: [
          { id: 'A', text: 'I study it.' },
          { id: 'B', text: 'I study it with friends.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'with friends ไม่ได้อยู่ใน NP ของ English ดังนั้นเมื่อแทน English ด้วย it ส่วน with friends ยังคงอยู่',
        hints: ['with friends ขยาย study ไม่ได้ขยาย English'],
      },
      {
        promptTh: 'เหตุใดประโยค "She saw the boy with a telescope." จึงมีความหมายได้ 2 แบบ?',
        options: [
          { id: 'A', text: 'เพราะ with a telescope สามารถยึดเกาะได้ทั้งกับ boy (NP) และกับ saw (VP)' },
          { id: 'B', text: 'เพราะ telescope เป็นได้ทั้งกริยาและคำนาม' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'PP ท้ายประโยคอาจขยายนาม boy (เด็กชายที่ถือกล้อง) หรือขยายกริยา saw (ใช้กล้องส่องดู)',
        hints: ['ดูที่การยึดเกาะ (Attachment) กับ NP หรือ VP'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ในประโยค "The man in a black suit opened the door." วลี "in a black suit" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Adverbial ขยาย opened' },
          { id: 'B', text: 'Modifier ขยาย man ภายใน Subject NP' },
          { id: 'C', text: 'Object Complement' },
          { id: 'D', text: 'Indirect Object' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'in a black suit อยู่หลัง man ใน Subject NP เพื่อระบุว่าผู้ชายคนไหน',
      },
      {
        promptTh: 'ในประโยค "She cut the bread with a sharp knife." วลี "with a sharp knife" ขยายคำใด?',
        options: [
          { id: 'A', text: 'bread (ขนมปังที่มีมีด)' },
          { id: 'B', text: 'cut (ใช้มีดตัด - Adverbial)' },
          { id: 'C', text: 'She (ตัวเธอ)' },
          { id: 'D', text: 'เป็น Subject' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'with a sharp knife บอกเครื่องมือที่ใช้ในการตัด จึงเป็น Adverbial ขยาย cut',
      },
      {
        promptTh: 'ข้อใดเป็น PP ที่ทำหน้าที่ขยายคำนาม (Modifier in NP)?',
        options: [
          { id: 'A', text: 'We ate lunch at noon.' },
          { id: 'B', text: 'The café near my house is cozy.' },
          { id: 'C', text: 'They walked along the river.' },
          { id: 'D', text: 'He spoke with confidence.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'near my house ขยายคำนาม café ใน Subject NP "The café near my house"',
      },
      {
        promptTh: 'ข้อใดใช้การทดสอบเพื่อพิสูจน์ว่า "in the library" ใน "She read a book in the library." เป็น Adverbial?',
        options: [
          { id: 'A', text: 'แทน a book ด้วย it -> "She read it in the library." ยังถูกต้องและเป็นธรรมชาติ' },
          { id: 'B', text: 'แทน a book in the library ด้วย him' },
          { id: 'C', text: 'ย้าย library มาหน้า She' },
          { id: 'D', text: 'ตัด read ออก' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เมื่อแทน Object ด้วย it แล้ว PP "in the library" ยังอยู่ต่อได้ แสดงว่าไม่ได้อยู่ใน Object NP แต่เป็น Adverbial ของ read',
      },
      {
        promptTh: 'ในประโยค "I ordered a pizza with extra cheese." วลี "with extra cheese" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Modifier ขยาย pizza (พิซซ่าที่ใส่ชีสเพิ่ม)' },
          { id: 'B', text: 'Adverbial บอกเวลา' },
          { id: 'C', text: 'Subject Complement' },
          { id: 'D', text: 'Indirect Object' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'extra cheese เป็นส่วนประกอบของ pizza ดังนั้น PP นี้จึงขยายคำนาม pizza ภายใน Object NP',
      },
      {
        promptTh: 'ข้อใดเปรียบเทียบ "with long hair" และ "with friends" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'ทั้งคู่เป็น PP แต่ with long hair ขยายนาม (M) ส่วน with friends ใน study with friends ขยายกริยา (A)' },
          { id: 'B', text: 'with long hair เป็น AdjP ส่วน with friends เป็น NP' },
          { id: 'C', text: 'ทั้งคู่ทำหน้าที่ Adverbial เหมือนกัน' },
          { id: 'D', text: 'ทั้งคู่ทำหน้าที่ Subject เหมือนกัน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'แม้เป็น PP รูปแบบเดียวกัน แต่ตำแหน่งและการยึดเกาะทำให้หน้าที่ต่างกัน (Modifier vs Adverbial)',
      },
    ],
    assessment: [
      {
        promptTh: 'เปรียบเทียบ (1) "The girl with long hair smiled." และ (2) "They study with friends." ข้อใดวิเคราะห์ถูกต้อง?',
        options: [
          { id: 'A', text: '(1) with long hair ขยาย girl (Modifier ใน NP); (2) with friends ขยาย study (Adverbial ใน VP)' },
          { id: 'B', text: 'ทั้ง (1) และ (2) เป็น Adverbial ทั้งคู่เพราะขึ้นต้นด้วย with' },
          { id: 'C', text: 'ทั้ง (1) และ (2) เป็น Modifier ขยาย Subject' },
          { id: 'D', text: '(1) เป็น Adverbial; (2) เป็น Modifier ขยาย They' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'PP เดียวกันทำหน้าที่ต่างกันตามโครงสร้างที่ยึดเกาะ: (1) ยึดกับ girl (NP), (2) ยึดกับ study (VP)',
        distractorExplanations: {
          B: 'คำขึ้นต้นด้วย with เป็นเพียงตัวบอกว่าวลีเป็น PP ไม่ได้แปลว่าเป็น Adverbial เสมอไป',
          C: 'ใน (2) with friends ไม่ได้บอกลักษณะของ They แต่บอกลักษณะการเรียน',
          D: 'สลับหน้าที่ระหว่างสองประโยค',
        },
      },
      {
        promptTh: 'ถ้าเปลี่ยน Object ใน "She drank tea with lemon." และ "She drank tea with her sister." ด้วย "it" ข้อใดแสดงความต่างของหน้าที่ PP ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'with lemon แทนรวมไปกับ tea เป็น it ได้ (She drank it.); ส่วน with her sister คงอยู่หลัง it (She drank it with her sister.)' },
          { id: 'B', text: 'ทั้งสองประโยคต้องตัด PP ออกเหมือนกัน' },
          { id: 'C', text: 'with her sister ขยาย tea จึงรวมเป็น it' },
          { id: 'D', text: 'with lemon ขยาย drank จึงเป็น Adverbial' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'tea with lemon เป็น NP เดียวกัน (แทนด้วย it ได้) ส่วน with her sister เป็น Adverbial นอก Object NP จึงเหลืออยู่หลัง it',
        distractorExplanations: {
          B: 'with her sister ไม่ใช่ส่วนขยายของ tea จึงไม่ถูกแทนที่ด้วย it',
          C: 'her sister ไม่ใช่ส่วนผสมของชา',
          D: 'lemon เป็นส่วนประกอบของ tea จึงขยาย noun tea',
        },
      },
      {
        promptTh: 'ประโยคใดที่มีความกำกวมเชิงโครงสร้าง (Structural Ambiguity) ของ PP?',
        options: [
          { id: 'A', text: 'The boy with a hat smiled.' },
          { id: 'B', text: 'He watched the bird with binoculars.' },
          { id: 'C', text: 'They arrived yesterday.' },
          { id: 'D', text: 'She is very happy.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'with binoculars อาจแปลว่า "ใช้กล้องส่องทางไกลดูนก" (Adverbial) หรือ "นกที่มีกล้อง" (NP Modifier)',
        distractorExplanations: {
          A: 'with a hat อยู่หน้ากริยาใน Subject NP จึงขยาย boy อย่างชัดเจน',
          C: 'yesterday เป็น Time Adverbial ไม่กำกวม',
          D: 'very happy เป็น AdjP ทำหน้าที่ SC ไม่กำกวม',
        },
      },
      {
        promptTh: 'ในประโยค "The students in the lab tested the water from the river." มี PP กี่ตัวและทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: '2 ตัว คือ in the lab (ขยาย students) และ from the river (ขยาย water)' },
          { id: 'B', text: '2 ตัว และทั้งคู่เป็น Adverbial' },
          { id: 'C', text: '1 ตัว คือ from the river' },
          { id: 'D', text: 'ไม่มี PP ในประโยคนี้' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'in the lab อยู่ใน Subject NP ขยาย students และ from the river อยู่ใน Object NP ขยาย water',
        distractorExplanations: {
          B: 'in the lab อยู่หน้ากริยาใน Subject NP จึงเป็น Modifier ของ students',
          C: 'in the lab ก็เป็น PP เช่นกัน',
          D: 'ทั้ง in the lab และ from the river เป็น PP',
        },
      },
      {
        promptTh: 'เหตุใดการเรียง "*She met with long hair the girl." จึงผิด?',
        options: [
          { id: 'A', text: 'เพราะ PP ที่เป็น Post-modifier ของนาม ต้องวางติดหลังนามที่มันขยาย ห้ามแยกไปไว้หน้านาม' },
          { id: 'B', text: 'เพราะ long hair ใช้กับ met ไม่ได้' },
          { id: 'C', text: 'เพราะ met ต้องตามด้วย Adjective' },
          { id: 'D', text: 'เพราะ girl ต้องอยู่หน้า She' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'PP ขยายนามเป็น Post-modifier จึงต้องวางตามหลังคำนามหลัก (the girl with long hair)',
        distractorExplanations: {
          B: 'ใช้ได้ถ้าวางถูกตำแหน่งหลัง the girl',
          C: 'met เป็น transitive verb ตามด้วย Object NP',
          D: 'She เป็น Subject อยู่หน้ากริยาถูกต้องแล้ว',
        },
      },
      {
        promptTh: 'ข้อใดสรุปบทเรียน F-M02 (Word Class vs Grammatical Function) ได้ครบถ้วนที่สุด?',
        options: [
          { id: 'A', text: 'ชนิดคำ (เช่น N, Adj, PP) บอกว่าคำ/วลีเป็นอะไร ส่วนหน้าที่ (S, V, O, C, M, A, H) บอกบทบาทในตำแหน่งโครงสร้างนั้นๆ' },
          { id: 'B', text: 'คำนามทุกคำต้องทำหน้าที่ Subject เท่านั้น' },
          { id: 'C', text: 'วลีชนิดเดียวกันต้องทำหน้าที่เหมือนกันเสมอ' },
          { id: 'D', text: 'Adjective เท่านั้นที่ทำหน้าที่ Modifier ได้' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'การแยก Word Class/Phrase Category ออกจาก Grammatical Function ช่วยให้วิเคราะห์โครงสร้างประโยคได้แม่นยำไม่สับสน',
        distractorExplanations: {
          B: 'คำนามทำหน้าที่ S, O, SC, OC, M, H หรือกรรมของบุพบทได้',
          C: 'PP เดียวกันทำได้ทั้ง M (with long hair) และ A (with friends)',
          D: 'Adv, Noun และ PP ก็ทำหน้าที่ Modifier ได้เช่นกัน',
        },
      },
    ],
    summary: [
      'Position vs Function: วลีชนิดเดียวกัน (เช่น PP) ทำหน้าที่ต่างกันตามจุดที่ยึดเกาะในโครงสร้าง',
      'PP ขยายนาม (with long hair ใน the girl with long hair) อยู่ใน NP ทำหน้าที่ Modifier; PP ขยายกริยา (with friends ใน study with friends) อยู่ใน VP ทำหน้าที่ Adverbial',
      'ใช้ Pronoun Substitution และ Movement Test เพื่อแยก NP-internal Modifier ออกจาก VP-level Adverbial ได้',
    ],
    summaryEn: 'Identical phrase categories (like PPs) take different grammatical functions depending on whether they attach inside an NP (Modifier) or a VP (Adverbial).',
    relatedLessons: ['F-M02-L05', 'F-M02-L06', 'F-M03-L01'],
    nextLessonId: 'F-M03-L01',
  }),
];
