import { createFullLesson } from '../lessonFactory.ts';
import type { GrammarLesson } from '../../../../lib/grammar/types.ts';

export const A_M01_LESSONS: GrammarLesson[] = [
  // =========================================================================
  // A-M01-L01: Lexical and Function Words
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L01',
    titleEn: 'Lexical and Function Words',
    titleTh: 'คำเนื้อหา (Lexical Words) และคำไวยากรณ์ (Function Words)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01'],
    objectives: [
      {
        th: 'จำแนกคำเนื้อหา (Lexical Words) และคำไวยากรณ์ (Function Words) ออกจากกันได้จากความหมายและบทบาทในประโยค',
        en: 'Distinguish lexical words from function words based on semantic content and grammatical role.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายความแตกต่างระหว่างความหมายเชิงเนื้อหา (Content Meaning) กับความหมายเชิงไวยากรณ์ (Grammatical Meaning) ได้',
        en: 'Explain the difference between content meaning and grammatical meaning.',
        bloom: 'understanding',
      },
      {
        th: 'วิเคราะห์ชนิดคำในประโยคภาษาอังกฤษระดับสูงโดยแยกกลุ่ม Lexical และ Function ได้อย่างแม่นยำ',
        en: 'Analyze word classes in sentences by categorizing tokens into lexical and function groups accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำในภาษาอังกฤษแบ่งเป็น 2 กลุ่มใหญ่ตามบทบาท: คำเนื้อหา (Lexical/Content Words) คือคำที่สื่อความหมายหลักเกี่ยวกับคน สิ่งของ การกระทำ และคุณสมบัติ (N, V, Adj, Adv) ส่วนคำไวยากรณ์ (Function Words) คือคำที่ทำหน้าที่เชื่อมโครงสร้าง แสดงความสัมพันธ์ หรือกำหนดขอบเขตทางไวยากรณ์ (Det, Pron, Aux, Modal, P, Conj, Comp, Inf, Prt)',
      en: 'English words fall into two broad categories: lexical (content) words carry primary semantic meaning (N, V, Adj, Adv), whereas function words serve structural and grammatical roles (Det, Pron, Aux, Modal, P, Conj, Comp, Inf, Prt).',
      altNoteTh: 'คำบุพบท (Preposition) บางคำ เช่น under หรือ before มีความหมายเชิงพื้นที่/เวลาค่อนข้างชัดเจน แต่ในทางไวยากรณ์ยังคงจัดอยู่ในกลุ่ม Function Words เพราะทำหน้าที่เชื่อมโครงสร้าง',
    },
    concepts: [
      {
        headingTh: '1. ความหมายเชิงเนื้อหา (Content Meaning) ใน Lexical Words',
        explanationTh: 'Lexical Words ได้แก่ Noun (book, freedom), Main Verb (study, analyze), Adjective (academic, clear) และ Adverb (rapidly, carefully) คำกลุ่มนี้เป็นแกนหลักของข้อมูลในประโยค หากตัดคำเหล่านี้ออก ประโยคจะสูญเสียสาระสำคัญทันที และคำกลุ่มนี้มักได้รับเสียงเน้นหนัก (stress) ในการพูด',
        whyItMattersTh: 'การจับใจความเวลาอ่านบทความวิชาการทำได้เร็วขึ้นเมื่อเรามองเห็น Lexical Words ซึ่งเป็นตัวแบกความหมายหลักของประโยค',
      },
      {
        headingTh: '2. ความหมายเชิงไวยากรณ์ (Grammatical Meaning) ใน Function Words',
        explanationTh: 'Function Words ได้แก่ Determiner (the, this, every), Pronoun (she, they), Auxiliary/Modal (has, will, must), Preposition (in, of), Conjunction (and, although), Complementizer (that, whether), Infinitive Marker (to) และ Particle (up ใน give up) คำกลุ่มนี้เปรียบเสมือนปูนที่เชื่อมก้อนอิฐให้เป็นโครงสร้างประโยคที่สมบูรณ์',
        whyItMattersTh: 'ข้อสอบไวยากรณ์ระดับ ม.ปลาย และ GAT/TGAT/A-Level มักทดสอบ Function Words เพราะเป็นตัวกำหนดความถูกต้องของโครงสร้าง Tense, Agreement และการเชื่อมอนุประโยค',
      },
    ],
    rules: [
      {
        ruleTh: 'คำเนื้อหา (N, V, Adj, Adv) ทำหน้าที่เป็นคำหลัก (Head) ของวลีหลัก NP, VP, AdjP, AdvP และสามารถสื่อความหมายอิสระได้แม้อยู่ลำพัง',
        scopeTh: 'ใช้กับคำในหมวด Noun, Main Verb, Adjective และ Adverb ทั่วไป',
      },
      {
        ruleTh: 'คำไวยากรณ์ (Det, Pron, Aux, Modal, P, Conj, Comp, Inf, Prt) ทำหน้าที่ระบุความชี้เฉพาะ เชื่อมหน่วยคำ หรือบอกทัศนภาวะ/กาล ไม่สามารถตัดทิ้งโดยไม่กระทบความถูกต้องทางไวยากรณ์',
        scopeTh: 'ใช้ในโครงสร้างวลีและประโยคภาษาอังกฤษมาตรฐานทุกประเภท',
      },
      {
        ruleTh: 'คำรูปเดียวกันอาจเป็นได้ทั้ง Lexical หรือ Function ขึ้นอยู่กับบริบท เช่น have เป็น Aux ใน "I have studied" (Function) แต่เป็น Main Verb ใน "I have a book" (Lexical)',
        scopeTh: 'ใช้กับคำกริยาหลักที่ทำหน้าที่เป็นกริยาช่วยได้ (be, do, have)',
      },
    ],
    patterns: [
      {
        formula: '[Function: Det] + [Lexical: Adj] + [Lexical: N] + [Function: Aux/Modal] + [Lexical: V]',
        symbols: [
          { symbol: 'Det', meaningTh: 'คำกำหนดนาม (Function Word)' },
          { symbol: 'Adj / N / V', meaningTh: 'คำเนื้อหา (Lexical Words)' },
          { symbol: 'Aux / Modal', meaningTh: 'กริยาช่วย (Function Word)' },
        ],
        usageNoteTh: 'โครงสร้างประโยคมาตรฐานเป็นการสลับประสานระหว่าง Function Words ที่วางโครงและ Lexical Words ที่เติมเนื้อหา',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The student reads a book.',
        translationTh: 'นักเรียนอ่านหนังสือหนึ่งเล่ม',
        analysisTh: 'student, reads, book เป็น Lexical Words ส่วน The และ a เป็น Function Words (Determiner)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Function Word (Determiner)' },
          { text: 'student', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Lexical Word (Noun)' },
          { text: 'reads', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Lexical Word (Main Verb)' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Function Word (Determiner)' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Lexical Word (Noun)' },
        ],
      },
      {
        level: 'easy',
        sentence: 'They will arrive tomorrow.',
        translationTh: 'พวกเขาจะมาถึงพรุ่งนี้',
        analysisTh: 'They (Pron) และ will (Modal) เป็น Function Words ขณะที่ arrive (V) และ tomorrow (Adv) เป็น Lexical Words',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Function Word (Pronoun)' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Function Word (Modal Auxiliary)' },
          { text: 'arrive', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Lexical Word (Main Verb)' },
          { text: 'tomorrow', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Lexical Word (Adverb)' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She has written an insightful essay.',
        translationTh: 'เธอได้เขียนเรียงความที่ลึกซึ้งหนึ่งฉบับ',
        analysisTh: 'She (Pron), has (Aux), an (Det) เป็น Function Words ส่วน written (V), insightful (Adj), essay (N) เป็น Lexical Words',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Function Word (Pronoun)' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Function Word (Auxiliary)' },
          { text: 'written', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Lexical Word (Main Verb)' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Function Word (Determiner)' },
          { text: 'insightful', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Lexical Word (Adjective)' },
          { text: 'essay', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Lexical Word (Noun)' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Although it rained, we walked through the park.',
        translationTh: 'แม้ว่าฝนจะตก พวกเราก็เดินผ่านสวนสาธารณะ',
        analysisTh: 'Although (Conj), it (Pron), we (Pron), through (P), the (Det) เป็น Function Words ส่วน rained (V), walked (V), park (N) เป็น Lexical Words',
        tokens: [
          { text: 'Although', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Function Word (Subordinating Conjunction)' },
          { text: 'it', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Function Word (Dummy Pronoun)' },
          { text: 'rained', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Lexical Word (Main Verb)' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Function Word (Pronoun)' },
          { text: 'walked', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Lexical Word (Main Verb)' },
          { text: 'through', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Function Word (Preposition)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Function Word (Determiner)' },
          { text: 'park', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Lexical Word (Noun)' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Researchers must verify that the data remain accurate.',
        translationTh: 'นักวิจัยต้องตรวจสอบว่าข้อมูลยังคงมีความถูกต้อง',
        analysisTh: 'must (Modal), that (Comp), the (Det) เป็น Function Words ส่วน Researchers (N), verify (V), data (N), remain (V), accurate (Adj) เป็น Lexical Words',
        tokens: [
          { text: 'Researchers', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Lexical Word (Noun)' },
          { text: 'must', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Function Word (Modal)' },
          { text: 'verify', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Lexical Word (Main Verb)' },
          { text: 'that', wordClass: 'Comp', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Function Word (Complementizer)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Function Word (Determiner)' },
          { text: 'data', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Lexical Word (Noun)' },
          { text: 'remain', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Lexical Word (Linking Verb)' },
          { text: 'accurate', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Lexical Word (Adjective)' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคแสดงการทำงานร่วมกันของ Lexical และ Function Words',
      sentence: 'The student reads a book.',
      translationTh: 'นักเรียนอ่านหนังสือหนึ่งเล่ม',
      bracketNotation: '[S [NP [Det The] [N student]] [VP [V reads] [NP [Det a] [N book]]]]',
    },
    comparisons: [
      {
        structureA: 'Lexical Words (คำเนื้อหา)',
        structureB: 'Function Words (คำไวยากรณ์)',
        differenceTh: 'Lexical Words สื่อความหมายหลัก (คน การกระทำ คุณสมบัติ) และมักรับ stress ในการออกเสียง ส่วน Function Words สื่อความสัมพันธ์ทางไวยากรณ์ เชื่อมโครงสร้าง และมักไม่ออกเสียงเน้น',
        exampleA: 'book, analyze, brilliant, quickly',
        exampleB: 'the, she, must, through, that',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา be, do, have ที่สลับบทบาทระหว่าง Lexical และ Function',
        detailTh: 'เมื่อใช้เป็นกริยาช่วย (Auxiliary) เช่น "She is reading." คำว่า is เป็น Function Word แต่เมื่อใช้เป็นกริยาหลัก เช่น "She is a doctor." หรือ "She has two cats." คำว่า is และ has ทำหน้าที่เป็น Lexical Verb',
        registerNoteTh: 'ข้อสอบวิเคราะห์โครงสร้างมักนำประโยคที่มี have/do สองตัวติดกัน เช่น "Do you do homework?" มาทดสอบ',
        example: 'She has (Aux/Function) finished vs She has (Main V/Lexical) a laptop.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Student read book in library.',
        corrected: 'The student reads a book in the library.',
        whyTh: 'การละ Function Words (โดยเฉพาะ Determiner อย่าง the, a) หน้าคำนามนับได้เอกพจน์ทำให้ประโยคผิดหลักไวยากรณ์ภาษาอังกฤษ',
      },
      {
        incorrect: 'จัดคำว่า "the" หรือ "must" เป็น Lexical Word เพราะเห็นว่ามีความหมาย',
        corrected: 'จัด "the" (Det) และ "must" (Modal) เป็น Function Words',
        whyTh: 'ความหมายของ the (ความชี้เฉพาะ) และ must (ความจำเป็นเชิงทัศนภาวะ) เป็นความหมายเชิงไวยากรณ์ (Grammatical Meaning) ไม่ใช่ความหมายเชิงเนื้อหา',
      },
      {
        incorrect: 'เข้าใจว่า Preposition ทุกคำเป็น Lexical Word',
        corrected: 'จัด Preposition (เช่น in, on, of, through) เป็น Function Words',
        whyTh: 'แม้บางคำจะบอกทิศทางหรือตำแหน่งได้ แต่หน้าที่หลักของ Preposition คือเชื่อมคำนามเข้ากับโครงสร้างอื่นในประโยค จึงเป็น Function Word',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำใดต่อไปนี้เป็น Lexical Word (คำเนื้อหา)?',
        options: [
          { id: 'A', text: 'although' },
          { id: 'B', text: 'research' },
          { id: 'C', text: 'must' },
          { id: 'D', text: 'these' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'research เป็นคำนาม (หรือกริยา) ที่สื่อความหมายเชิงเนื้อหาชัดเจน ส่วน although (Conj), must (Modal), these (Det) ล้วนเป็น Function Words',
        hints: ['มองหาคำที่อยู่ในกลุ่ม Noun, Main Verb, Adjective หรือ Adverb'],
      },
      {
        promptTh: 'คำใดต่อไปนี้เป็น Function Word (คำไวยากรณ์)?',
        options: [
          { id: 'A', text: 'book' },
          { id: 'B', text: 'analyze' },
          { id: 'C', text: 'whether' },
          { id: 'D', text: 'rapidly' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'whether เป็น Complementizer/Conjunction ที่ใช้เชื่อมอนุประโยค จึงเป็น Function Word',
        hints: ['คำไวยากรณ์มักใช้เชื่อมโครงสร้างหรือระบุความสัมพันธ์ เช่น Det, Pron, P, Conj, Comp'],
      },
      {
        promptTh: 'ในประโยค "She has a new car." คำว่า "has" จัดเป็นกลุ่มใด?',
        options: [
          { id: 'A', text: 'Lexical Word (Main Verb)' },
          { id: 'B', text: 'Function Word (Auxiliary)' },
          { id: 'C', text: 'Function Word (Modal)' },
          { id: 'D', text: 'Function Word (Determiner)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ในประโยคนี้ has เป็นกริยาหลักที่แปลว่า "มี" (ไม่ได้ช่วยกริยาตัวอื่น) จึงเป็น Lexical Word',
        hints: ['ดูว่ามีกริยาหลักตัวอื่นตามหลัง has หรือไม่'],
      },
      {
        promptTh: 'ในประโยค "The report was published yesterday." มี Lexical Words กี่คำ? (ตอบเป็นตัวเลข)',
        acceptedAnswers: ['3'],
        explanationTh: 'มี 3 คำคือ report (N), published (V) และ yesterday (Adv) ส่วน The (Det) และ was (Aux) เป็น Function Words',
        hints: ['นับเฉพาะคำในกลุ่ม N, Main Verb, Adj, Adv โดยไม่รวม The และ was'],
      },
      {
        promptTh: 'ข้อใดประกอบด้วย Function Words ทั้งหมด?',
        options: [
          { id: 'A', text: 'the, will, through, they' },
          { id: 'B', text: 'a, book, in, she' },
          { id: 'C', text: 'must, study, very, that' },
          { id: 'D', text: 'if, we, quickly, under' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'the (Det), will (Modal), through (P), they (Pron) ล้วนเป็น Function Words ทั้งหมด',
        hints: ['ตัดตัวเลือกที่มีคำนาม กริยาหลัก หรือกริยาวิเศษณ์ (เช่น book, study, quickly) ออก'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ในประโยค "Students must submit the assignment before Friday." คำว่า "before" จัดเป็นกลุ่มใด?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Function Word (Preposition)' },
          { id: 'B', text: 'Lexical Word (Adverb)' },
          { id: 'C', text: 'Lexical Word (Noun)' },
          { id: 'D', text: 'Function Word (Determiner)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'before ตามด้วยนามวลี Friday ทำหน้าที่เป็น Preposition จึงเป็น Function Word',
      },
      {
        promptTh: 'ประโยค "We did not expect that outcome." คำว่า "did" ทำหน้าที่เป็นอะไร?',
        options: [
          { id: 'A', text: 'Function Word (Auxiliary)' },
          { id: 'B', text: 'Lexical Word (Main Verb)' },
          { id: 'C', text: 'Function Word (Modal)' },
          { id: 'D', text: 'Lexical Word (Adverb)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'did ช่วยสร้างประโยคปฏิเสธให้กับกริยาหลัก expect จึงเป็น Auxiliary (Function Word)',
      },
      {
        promptTh: 'ระบุคำที่เป็น Function Word ในประโยค "Bright stars shone above." (พิมพ์คำตอบ)',
        acceptedAnswers: ['above'],
        explanationTh: 'Bright (Adj), stars (N), shone (V) เป็น Lexical Words ส่วน above (P/Adv particle เชิงตำแหน่ง) เป็นคำเดียวที่ทำหน้าที่เชิงโครงสร้าง',
      },
      {
        promptTh: 'ข้อใดกล่าวถึง Lexical Words ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'ไม่สามารถสร้างคำใหม่เพิ่มในภาษาได้ง่าย' },
          { id: 'B', text: 'แบกความหมายเชิงเนื้อหาและเป็นแกนหลักของข้อมูลในประโยค' },
          { id: 'C', text: 'ประกอบด้วย Pronoun, Preposition และ Conjunction' },
          { id: 'D', text: 'ไม่ออกเสียงเน้นหนักในการพูดภาษาอังกฤษ' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Lexical Words สื่อความหมายเชิงเนื้อหา (Content Meaning) และมักรับ stress ในประโยค',
      },
      {
        promptTh: 'ในประโยค "I know that she is honest." คำว่า "that" จัดเป็นกลุ่มใด?',
        options: [
          { id: 'A', text: 'Function Word (Complementizer)' },
          { id: 'B', text: 'Lexical Word (Adverb)' },
          { id: 'C', text: 'Lexical Word (Noun)' },
          { id: 'D', text: 'Lexical Word (Adjective)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'that ในที่นี้นำหน้าอนุประโยคเติมเต็ม (Complement Clause) จึงเป็น Complementizer ซึ่งเป็น Function Word',
      },
      {
        promptTh: 'ในประโยค "Do you do yoga daily?" คำว่า "Do" ตัวแรกและ "do" ตัวที่สองต่างกันอย่างไร?',
        options: [
          { id: 'A', text: 'ตัวแรกเป็น Function (Aux) ตัวที่สองเป็น Lexical (Main V)' },
          { id: 'B', text: 'ตัวแรกเป็น Lexical (Main V) ตัวที่สองเป็น Function (Aux)' },
          { id: 'C', text: 'ทั้งคู่เป็น Function Word' },
          { id: 'D', text: 'ทั้งคู่เป็น Lexical Word' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Do ตัวแรกช่วยสร้างประโยคคำถาม (Auxiliary/Function) ส่วน do ตัวที่สองแปลว่า "ทำ/เล่น" (Main Verb/Lexical)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดจับคู่กลุ่มคำกับตัวอย่างของ Function Words ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'Determiner: every, Auxiliary: have, Complementizer: whether' },
          { id: 'B', text: 'Noun: freedom, Pronoun: them, Preposition: under' },
          { id: 'C', text: 'Modal: should, Adverb: carefully, Conjunction: because' },
          { id: 'D', text: 'Infinitive Marker: to, Particle: off, Adjective: clear' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'every (Det), have (Aux), whether (Comp) ล้วนเป็น Function Words ทั้งหมด',
        distractorExplanations: {
          B: 'freedom เป็น Lexical Word (Noun)',
          C: 'carefully เป็น Lexical Word (Adverb)',
          D: 'clear เป็น Lexical Word (Adjective)',
        },
      },
      {
        promptTh: 'เหตุใดหัวข้อข่าวภาษาอังกฤษ (Headlines) เช่น "Mayor Approves New Budget" จึงมักละคำในกลุ่ม Function Words?',
        options: [
          { id: 'A', text: 'เพราะ Function Words ไม่มีความหมายเลยแม้แต่ในเชิงไวยากรณ์' },
          { id: 'B', text: 'เพราะ Lexical Words แบกสาระสำคัญหลักของข่าวไว้ครบถ้วนและประหยัดพื้นที่' },
          { id: 'C', text: 'เพราะคำนามพาดหัวข่าวไม่ถือเป็น Lexical Words' },
          { id: 'D', text: 'เพราะไวยากรณ์อังกฤษห้ามใช้ Determiner ในพาดหัวข่าว' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Lexical Words สื่อความหมายหลัก (Mayor, Approves, New, Budget) ทำให้ผู้อ่านเข้าใจสาระได้แม้ละคำอย่าง the หรือ a เพื่อความกระชับ',
        distractorExplanations: {
          A: 'Function Words มีความหมายเชิงไวยากรณ์ เพียงแต่ไม่ใช่เนื้อหาหลัก',
          C: 'Mayor และ Budget เป็น Lexical Words (Noun)',
          D: 'เป็นเพียงรูปแบบการย่อในพาดหัวข่าว ไม่ใช่ข้อห้ามทางไวยากรณ์',
        },
      },
      {
        promptTh: 'ประโยค "The committee has decided to postpone the meeting." มี Function Words กี่คำ?',
        options: [
          { id: 'A', text: '2 คำ' },
          { id: 'B', text: '3 คำ' },
          { id: 'C', text: '4 คำ' },
          { id: 'D', text: '5 คำ' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'มี 4 คำ ได้แก่ The (Det), has (Aux), to (Infinitive Marker), และ the (Det) ส่วน committee, decided, postpone, meeting เป็น Lexical Words',
        distractorExplanations: {
          A: 'ขาด has และ to หรือ the ตัวหลัง',
          B: 'มักลืมนับ to (Infinitive Marker) ซึ่งเป็น Function Word',
          D: 'นับเกินโดยรวม Lexical Word เข้ามาด้วย',
        },
      },
      {
        promptTh: 'ในข้อใดคำที่ขีดเส้นใต้ ("have") ทำหน้าที่เป็น Lexical Word?',
        options: [
          { id: 'A', text: 'They *have* completed the experiment.' },
          { id: 'B', text: 'We *have* to submit the form today.' },
          { id: 'C', text: 'The students *have* sufficient resources.' },
          { id: 'D', text: 'She might *have* forgotten the deadline.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C คำว่า have แปลว่า "มี" เป็น Main Verb (Lexical Word) ที่มีกรรมคือ sufficient resources',
        distractorExplanations: {
          A: 'have เป็น Auxiliary สร้าง Present Perfect',
          B: 'have to ทำหน้าที่กริยาช่วยแสดงความจำเป็น (semi-modal)',
          D: 'have เป็น Auxiliary ในโครงสร้าง modal + have + V3',
        },
      },
      {
        promptTh: 'ข้อใดแสดงความแตกต่างระหว่าง Content Meaning กับ Grammatical Meaning ได้ชัดเจนที่สุด?',
        options: [
          { id: 'A', text: 'คำว่า "books" กับ "book" ต่างกันที่รูป -s ซึ่งสื่อ Grammatical Meaning (พหูพจน์)' },
          { id: 'B', text: 'คำว่า "table" กับ "chair" ต่างกันที่ Grammatical Meaning' },
          { id: 'C', text: 'คำว่า "run" กับ "walk" ต่างกันที่ Function Word' },
          { id: 'D', text: 'คำว่า "the" กับ "book" มี Content Meaning เท่ากัน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'แก่นคำ book สื่อ Content Meaning (หนังสือ) ส่วนหน่วยคำ -s หรือคำอย่าง the/a สื่อ Grammatical Meaning (พหูพจน์/ความชี้เฉพาะ)',
        distractorExplanations: {
          B: 'table และ chair ต่างกันที่ Content Meaning',
          C: 'run และ walk เป็น Lexical Verbs ทั้งคู่ ต่างกันที่ Content Meaning',
          D: 'the มี Grammatical Meaning ส่วน book มี Content Meaning',
        },
      },
      {
        promptTh: 'หากต้องการเปลี่ยนประโยคให้เป็นภาษาเขียนเชิงวิชาการที่สมบูรณ์ ควรจัดการ Function Words อย่างไร?',
        options: [
          { id: 'A', text: 'ตัด Determiner และ Auxiliary ออกให้มากที่สุดเพื่อความกระชับ' },
          { id: 'B', text: 'ใช้ Function Words ให้ครบถ้วนตามโครงสร้างเพื่อความชัดเจนของความสัมพันธ์ทางไวยากรณ์' },
          { id: 'C', text: 'ใช้ Function Words แทนที่ Lexical Words ทั้งหมด' },
          { id: 'D', text: 'ใช้เฉพาะ Preposition โดยไม่ต้องใช้ Conjunction' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'งานเขียนวิชาการต้องการความชัดเจนของตรรกะและความสัมพันธ์ระหว่างประโยค ซึ่งอาศัย Function Words ที่ครบถ้วนและแม่นยำ',
        distractorExplanations: {
          A: 'การตัดออกทำให้ผิดไวยากรณ์และอ่านคลุมเครือ',
          C: 'ไม่สามารถสื่อสารเนื้อหาได้หากไม่มี Lexical Words',
          D: 'Conjunction และ Complementizer จำเป็นต่อประโยคซับซ้อนในงานวิชาการ',
        },
      },
    ],
    summary: [
      'Lexical Words (N, V, Adj, Adv) สื่อความหมายเชิงเนื้อหาหลักและเป็นแกนของสาระในประโยค',
      'Function Words (Det, Pron, Aux, Modal, P, Conj, Comp, Inf, Prt) สื่อความหมายเชิงไวยากรณ์และเชื่อมโครงสร้างประโยค',
      'กริยาอย่าง be, do, have เป็นได้ทั้ง Lexical (เมื่อเป็นกริยาหลัก) และ Function (เมื่อเป็นกริยาช่วย)',
    ],
    summaryEn: 'Lexical words (N, V, Adj, Adv) carry core content meaning, whereas function words (Det, Pron, Aux, Modal, P, Conj, Comp, Inf, Prt) encode grammatical relationships and structure.',
    relatedLessons: ['A-M01-L02', 'A-M01-L03', 'F-M01-L01'],
    nextLessonId: 'A-M01-L02',
  }),

  // =========================================================================
  // A-M01-L02: Open and Closed Word Classes
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L02',
    titleEn: 'Open and Closed Word Classes',
    titleTh: 'หมวดคำเปิด (Open Classes) และหมวดคำปิด (Closed Classes)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L01'],
    objectives: [
      {
        th: 'อธิบายเกณฑ์การแบ่งหมวดคำเปิด (Open Classes) กับหมวดคำปิด (Closed Classes) ได้',
        en: 'Explain the criteria distinguishing open word classes from closed word classes.',
        bloom: 'understanding',
      },
      {
        th: 'จำแนกได้ว่าชนิดคำใดอยู่ใน Open Classes (N, V, Adj, Adv) และชนิดคำใดอยู่ใน Closed Classes',
        en: 'Classify English word classes into open classes and closed classes accurately.',
        bloom: 'recognition',
      },
      {
        th: 'วิเคราะห์แนวโน้มการเพิ่มสมาชิกใหม่ในภาษาอังกฤษ (เช่น คำศัพท์เทคโนโลยีและคำยืม) ว่าเกิดในหมวดใด',
        en: 'Analyze how new vocabulary enters English predominantly through open word classes.',
        bloom: 'analysis',
      },
    ],
    definition: {
      th: 'หมวดคำเปิด (Open Word Classes) คือหมวดคำที่รับสมาชิกใหม่เข้ามาในภาษาได้ตลอดเวลา ได้แก่ Noun, Main Verb, Adjective และ Adverb ส่วนหมวดคำปิด (Closed Word Classes) คือหมวดคำที่มีจำนวนสมาชิกค่อนข้างคงที่ ไม่ค่อยเพิ่มคำใหม่ ได้แก่ Pronoun, Determiner, Auxiliary, Modal, Preposition, Conjunction, Complementizer, Infinitive Marker และ Particle',
      en: 'Open word classes (N, V, Adj, Adv) readily admit new members over time, whereas closed word classes (Pron, Det, Aux, Modal, P, Conj, Comp, Inf, Prt) have a relatively fixed membership.',
      altNoteTh: 'ในทางปฏิบัติ Open Classes สอดคล้องกับ Lexical Words และ Closed Classes สอดคล้องกับ Function Words ยกเว้นคำอุทาน (Interjection) ที่แม้ไม่เชื่อมโครงสร้างแต่มีคำใหม่เกิดขึ้นได้บ้างในภาษาพูด',
    },
    concepts: [
      {
        headingTh: '1. แนวโน้มการเพิ่มสมาชิกใหม่ใน Open Classes',
        explanationTh: 'เมื่อโลกมีเทคโนโลยี วัฒนธรรม หรือแนวคิดใหม่ ภาษาอังกฤษจะสร้างคำใหม่ในหมวด Noun (เช่น podcast, cryptocurrency), Verb (เช่น google, livestream), Adjective (เช่น viral, sustainable) และ Adverb (เช่น digitally, sustainably) อยู่เสมอ เราจึงไม่สามารถนับจำนวนคำทั้งหมดในหมวดเปิดได้แบบตายตัว',
        whyItMattersTh: 'ช่วยให้เข้าใจว่าทำไมคำศัพท์ใหม่จากโซเชียลมีเดียหรือเทคโนโลยีจึงมักเป็น Noun หรือ Verb และสามารถผันรูปหรือสร้างคำต่อเนื่องได้ตามกฎภาษา',
      },
      {
        headingTh: '2. ความเสถียรของสมาชิกใน Closed Classes',
        explanationTh: 'หมวดคำปิดทำหน้าที่เป็นโครงกระดูกทางไวยากรณ์ของภาษา เช่น Pronoun (I, you, they), Determiner (the, a, this, every) หรือ Preposition (in, on, at, by) สมาชิกในกลุ่มนี้แทบไม่เปลี่ยนแปลงตลอดหลายร้อยปี (การเปลี่ยนแปลงเกิดขึ้นช้ามาก เช่น การใช้ singular they)',
        whyItMattersTh: 'เนื่องจากสมาชิกมีจำนวนจำกัด เราจึงสามารถเรียนรู้และจดจำชุดคำใน Closed Classes ได้ครบถ้วนเพื่อใช้เป็นหลักยึดในการวิเคราะห์ประโยคที่ซับซ้อน',
      },
    ],
    rules: [
      {
        ruleTh: 'Noun, Main Verb, Adjective และ Adverb เป็น Open Classes ที่สามารถรับคำใหม่ผ่านการประสมคำ การเติมหน่วยคำ หรือการยืมคำจากภาษาอื่น',
        scopeTh: 'ใช้กับการสร้างและจำแนกคำศัพท์ใหม่ในภาษาอังกฤษ',
      },
      {
        ruleTh: 'Pronoun, Determiner, Auxiliary, Modal, Preposition และ Conjunction เป็น Closed Classes ที่มีรายการคำจำกัดและเปลี่ยนแปลงช้ามาก',
        scopeTh: 'ใช้ในการวิเคราะห์โครงสร้างไวยากรณ์พื้นฐานของภาษา',
      },
    ],
    patterns: [
      {
        formula: 'New Concept -> Open Class (N / V / Adj / Adv) + Fixed Frame (Closed Class)',
        symbols: [
          { symbol: 'Open Class', meaningTh: 'หมวดคำที่ขยายสมาชิกได้ (เช่น smartphone, stream, viral)' },
          { symbol: 'Closed Class', meaningTh: 'หมวดคำโครงสร้างที่คงที่ (เช่น the, will, on, that)' },
        ],
        usageNoteTh: 'แม้คำศัพท์ใหม่จะเป็น Open Class แต่เมื่อนำมาใช้ในประโยคยังคงต้องอาศัยกรอบของ Closed Class กำกับเสมอ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'People stream movies online.',
        translationTh: 'ผู้คนสตรีมภาพยนตร์ทางออนไลน์',
        analysisTh: 'ทุกคำในประโยคนี้อยู่ใน Open Classes (N, V, N, Adv) โดย stream และ online เป็นคำที่ขยายความหมายในยุคดิจิทัล',
        tokens: [
          { text: 'People', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Open Class (Noun)' },
          { text: 'stream', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Open Class (Verb - ความหมายยุคใหม่)' },
          { text: 'movies', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Open Class (Noun)' },
          { text: 'online', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Open Class (Adverb)' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She bought a new smartphone.',
        translationTh: 'เธอซื้อสมาร์ตโฟนเครื่องใหม่',
        analysisTh: 'She (Pron) และ a (Det) เป็น Closed Classes ส่วน bought (V), new (Adj), smartphone (N) เป็น Open Classes',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Closed Class (Pronoun)' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Open Class (Verb)' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Closed Class (Determiner)' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Open Class (Adjective)' },
          { text: 'smartphone', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Open Class (Noun ใหม่)' },
        ],
      },
      {
        level: 'medium',
        sentence: 'That podcast became viral within days.',
        translationTh: 'พอดแคสต์นั้นกลายเป็นกระแสไวรัลภายในไม่กี่วัน',
        analysisTh: 'That (Det) และ within (P) เป็น Closed Classes ขณะที่ podcast (N), became (V), viral (Adj), days (N) เป็น Open Classes',
        tokens: [
          { text: 'That', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Closed Class (Determiner)' },
          { text: 'podcast', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Open Class (Noun ใหม่)' },
          { text: 'became', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Open Class (Linking Verb)' },
          { text: 'viral', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Open Class (Adjective)' },
          { text: 'within', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Closed Class (Preposition)' },
          { text: 'days', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Open Class (Noun)' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Each participant must upload their video.',
        translationTh: 'ผู้เข้าร่วมแต่ละคนต้องอัปโหลดวิดีโอของตน',
        analysisTh: 'Each (Det), must (Modal), their (Det) เป็น Closed Classes ส่วน participant (N), upload (V), video (N) เป็น Open Classes',
        tokens: [
          { text: 'Each', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Closed Class (Determiner)' },
          { text: 'participant', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Open Class (Noun)' },
          { text: 'must', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Closed Class (Modal)' },
          { text: 'upload', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Open Class (Verb)' },
          { text: 'their', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Closed Class (Possessive Det)' },
          { text: 'video', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Open Class (Noun)' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Although algorithms evolve rapidly, human judgment remains essential.',
        translationTh: 'แม้ว่าอัลกอริทึมจะพัฒนาอย่างรวดเร็ว แต่วิจารณญาณของมนุษย์ยังคงจำเป็น',
        analysisTh: 'Although เป็นคำเดียวที่อยู่ใน Closed Class (Conj) ที่เหลือทั้ง 7 คำเป็น Open Classes ทั้งหมด',
        tokens: [
          { text: 'Although', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Closed Class (Conjunction)' },
          { text: 'algorithms', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Open Class (Noun)' },
          { text: 'evolve', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Open Class (Verb)' },
          { text: 'rapidly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Open Class (Adverb)' },
          { text: 'human', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Open Class (Adjective)' },
          { text: 'judgment', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Open Class (Noun)' },
          { text: 'remains', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Open Class (Linking Verb)' },
          { text: 'essential', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Open Class (Adjective)' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มีทั้ง Open Class (smartphone) และ Closed Class (She, a)',
      sentence: 'She bought a new smartphone.',
      translationTh: 'เธอซื้อสมาร์ตโฟนเครื่องใหม่',
      bracketNotation: '[S [NP [Pron She]] [VP [V bought] [NP [Det a] [Adj new] [N smartphone]]]]',
    },
    comparisons: [
      {
        structureA: 'Open Word Classes (หมวดคำเปิด)',
        structureB: 'Closed Word Classes (หมวดคำปิด)',
        differenceTh: 'Open Classes (N, V, Adj, Adv) รับคำใหม่เข้าพจนานุกรมได้ตลอดเวลาและมีสมาชิกนับไม่ถ้วน ส่วน Closed Classes (Det, Pron, Aux, Modal, P, Conj) มีสมาชิกจำกัดและแทบไม่เพิ่มคำใหม่',
        exampleA: 'hashtag (N), google (V), eco-friendly (Adj), digitally (Adv)',
        exampleB: 'the (Det), whom (Pron), should (Modal), despite (P)',
      },
    ],
    exceptions: [
      {
        titleTh: 'วิวัฒนาการที่เกิดขึ้นได้ยากใน Closed Classes (เช่น Singular "they")',
        detailTh: 'แม้ Closed Classes จะปิดรับคำใหม่ แต่การใช้งานของสมาชิกเดิมอาจขยายขอบเขตได้ เช่น การใช้ they/them/their เพื่ออ้างถึงบุคคลที่ไม่ระบุเพศสภาพหรือบุคคลเอกพจน์ทั่วไป ซึ่งปัจจุบันได้รับการยอมรับในพจนานุกรมและคู่มือวิชาการ',
        registerNoteTh: 'เป็นที่ยอมรับในงานเขียนสมัยใหม่ (APA, MLA, Chicago)',
        example: 'Every student must submit their assignment on time.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'จัดคำว่า "Preposition" เป็น Open Class เพราะมีคำบุพบทหลายคำในภาษาอังกฤษ',
        corrected: 'จัด Preposition เป็น Closed Class',
        whyTh: 'แม้คำบุพบทจะมีหลายสิบคำ (in, on, under, notwithstanding) แต่จำนวนก็ยังจำกัดและแทบไม่เกิดคำบุพบทใหม่ในยุคปัจจุบัน',
      },
      {
        incorrect: 'คิดว่าคำกริยาอย่าง "upload" หรือ "download" ไม่สามารถเติม -ed ได้เพราะเป็นคำใหม่',
        corrected: 'upload -> uploaded, download -> downloaded',
        whyTh: 'เพราะ Verb เป็น Open Class คำกริยาที่เกิดใหม่ในภาษาอังกฤษจะรับรูปแบบการผันปกติ (-s, -ed, -ing) ได้ทันที',
      },
      {
        incorrect: 'สับสนว่า Determiner และ Adjective อยู่ในหมวดเปิดเหมือนกัน',
        corrected: 'Adjective เป็น Open Class แต่ Determiner เป็น Closed Class',
        whyTh: 'เราสร้างคำคุณศัพท์ใหม่ได้เรื่อย ๆ (เช่น AI-driven) แต่ไม่สามารถสร้างคำกำหนดนามใหม่มาแทน the หรือ every ได้',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ข้อใดเป็นหมวดคำเปิด (Open Word Classes) ทั้งหมด?',
        options: [
          { id: 'A', text: 'Noun, Verb, Adjective, Adverb' },
          { id: 'B', text: 'Noun, Pronoun, Determiner, Verb' },
          { id: 'C', text: 'Verb, Auxiliary, Modal, Adverb' },
          { id: 'D', text: 'Preposition, Conjunction, Adjective, Noun' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Open Word Classes มี 4 หมวดหลักคือ Noun, Main Verb, Adjective และ Adverb',
        hints: ['หมวดคำเปิดตรงกับกลุ่ม Lexical Words ทั้ง 4 ชนิด'],
      },
      {
        promptTh: 'คำว่า "cryptocurrency" เมื่อถูกบัญญัติขึ้นใหม่ในภาษาอังกฤษ เข้ามาอยู่ในหมวดใด?',
        options: [
          { id: 'A', text: 'Open Class (Noun)' },
          { id: 'B', text: 'Closed Class (Determiner)' },
          { id: 'C', text: 'Closed Class (Pronoun)' },
          { id: 'D', text: 'Closed Class (Preposition)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'cryptocurrency เป็นคำนาม (Noun) ซึ่งเป็น Open Class จึงรับคำศัพท์ใหม่ทางเทคโนโลยีได้ทันที',
        hints: ['คำศัพท์เทคโนโลยีที่เป็นชื่อสิ่งของหรือแนวคิดมักเป็นคำนาม'],
      },
      {
        promptTh: 'คำใดต่อไปนี้อยู่ใน Closed Word Class?',
        options: [
          { id: 'A', text: 'podcast' },
          { id: 'B', text: 'sustainable' },
          { id: 'C', text: 'neither' },
          { id: 'D', text: 'livestream' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'neither เป็น Determiner/Pronoun/Conjunction ซึ่งอยู่ใน Closed Class ที่มีสมาชิกคงที่',
        hints: ['มองหาคำที่ไม่ใช่ N, V, Adj, Adv'],
      },
      {
        promptTh: 'ในประโยค "They will livestream the concert." มีคำใน Closed Class กี่คำ? (ตอบเป็นตัวเลข)',
        acceptedAnswers: ['3'],
        explanationTh: 'มี 3 คำคือ They (Pron), will (Modal) และ the (Det) ส่วน livestream (V) และ concert (N) เป็น Open Class',
        hints: ['นับคำที่อยู่ในกลุ่ม Pron, Modal และ Det'],
      },
      {
        promptTh: 'เหตุใด Pronoun จึงจัดเป็น Closed Class?',
        options: [
          { id: 'A', text: 'เพราะใช้แทนคำนามไม่ได้' },
          { id: 'B', text: 'เพราะมีสมาชิกค่อนข้างคงที่ ไม่ค่อยมีการสร้างสรรพนามใหม่' },
          { id: 'C', text: 'เพราะมีความหมายเชิงเนื้อหาชัดเจน' },
          { id: 'D', text: 'เพราะเป็นคำที่ต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่เสมอ' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Pronoun มีชุดคำจำกัด (I, you, we, they, he, she, it ฯลฯ) และไม่เปิดรับคำใหม่เข้ามาง่าย ๆ เหมือน Noun',
        hints: ['นึกถึงนิยามของคำว่า "Closed" (ปิดรับสมาชิกใหม่)'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'คำว่า "google" ในประโยค "Let me google that information." แสดงถึงปรากฏการณ์ใด?',
        options: [
          { id: 'A', text: 'การเพิ่มสมาชิกใน Open Class (Verb)' },
          { id: 'B', text: 'การเพิ่มสมาชิกใน Closed Class (Auxiliary)' },
          { id: 'C', text: 'การใช้ Pronoun แทนคำนาม' },
          { id: 'D', text: 'การลดรูป Preposition' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำว่า google ถูกนำมาใช้เป็น Verb (Open Class) แสดงให้เห็นว่าหมวด Verb เปิดรับคำใหม่ได้เสมอ',
      },
      {
        promptTh: 'ในประโยค "Every student submitted a digital portfolio." คำว่า "Every" และ "digital" อยู่หมวดใดตามลำดับ?',
        options: [
          { id: 'A', text: 'Closed Class / Open Class' },
          { id: 'B', text: 'Open Class / Closed Class' },
          { id: 'C', text: 'Closed Class / Closed Class' },
          { id: 'D', text: 'Open Class / Open Class' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Every เป็น Determiner (Closed Class) ส่วน digital เป็น Adjective (Open Class)',
      },
      {
        promptTh: 'ข้อใดเป็น Closed Class ทั้งหมด?',
        options: [
          { id: 'A', text: 'whom, through, although, must' },
          { id: 'B', text: 'they, algorithm, via, every' },
          { id: 'C', text: 'can, study, this, after' },
          { id: 'D', text: 'if, quickly, both, she' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'whom (Pron), through (P), although (Conj), must (Modal) ล้วนเป็น Closed Class ทั้งหมด',
      },
      {
        promptTh: 'ระบุคำที่เป็น Open Class เพียงคำเดียวในกลุ่มนี้: "these, during, virtual, whether" (พิมพ์คำตอบ)',
        acceptedAnswers: ['virtual'],
        explanationTh: 'virtual เป็น Adjective (Open Class) ส่วน these (Det), during (P), whether (Comp) เป็น Closed Class',
      },
      {
        promptTh: 'ข้อใดกล่าวไม่ถูกต้องเกี่ยวกับ Open และ Closed Classes?',
        options: [
          { id: 'A', text: 'คำยืมจากภาษาอื่นส่วนใหญ่มักเข้าสู่หมวด Noun หรือ Verb' },
          { id: 'B', text: 'คำกริยาช่วย (Modal) สามารถสร้างคำใหม่ได้ง่ายในภาษาพูด' },
          { id: 'C', text: 'Open Classes สอดคล้องกับ Lexical Words' },
          { id: 'D', text: 'Closed Classes มีบทบาทหลักในการสร้างโครงสร้างประโยค' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Modal Auxiliary เป็น Closed Class จึงไม่สร้างคำใหม่ได้ง่าย',
      },
      {
        promptTh: 'ในประโยค "We must adapt to new technologies." คำว่า "adapt" และ "technologies" มีโอกาสรับคำใหม่ในหมวดของตนหรือไม่?',
        options: [
          { id: 'A', text: 'มีโอกาสทั้งคู่ เพราะเป็น Verb และ Noun (Open Classes)' },
          { id: 'B', text: 'ไม่มีโอกาสทั้งคู่ เพราะเป็นคำมาตรฐาน' },
          { id: 'C', text: 'เฉพาะ adapt เท่านั้น' },
          { id: 'D', text: 'เฉพาะ technologies เท่านั้น' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'adapt เป็น Verb และ technologies เป็น Noun ทั้งสองหมวดเป็น Open Classes จึงรับคำใหม่ในภาษาได้ตลอดเวลา',
      },
    ],
    assessment: [
      {
        promptTh: 'เหตุใดนักภาษาศาสตร์จึงจัด Determiner (เช่น a, the, each) แยกออกจาก Adjective แม้จะวางหน้าคำนามเหมือนกัน?',
        options: [
          { id: 'A', text: 'Determiner เป็น Closed Class ที่บอกความชี้เฉพาะ/ปริมาณ ส่วน Adjective เป็น Open Class ที่บอกคุณสมบัติ' },
          { id: 'B', text: 'Determiner เป็น Open Class ส่วน Adjective เป็น Closed Class' },
          { id: 'C', text: 'Determiner สามารถเติม -er/-est เพื่อเปรียบเทียบขั้นกว่าได้เหมือน Adjective' },
          { id: 'D', text: 'Determiner ไม่มีหน้าที่ทางไวยากรณ์ในนามวลี' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Determiner อยู่ในหมวดคำปิด (Closed Class) และระบุความชี้เฉพาะ/จำนวน ส่วน Adjective อยู่ในหมวดคำเปิด (Open Class) และบอกคุณลักษณะ',
        distractorExplanations: {
          B: 'สลับหมวดกัน Determiner คือ Closed และ Adjective คือ Open',
          C: 'Determiner เปรียบเทียบขั้นกว่า (-er/-est) ไม่ได้',
          D: 'Determiner มีหน้าที่สำคัญในการกำหนดขอบเขตของนามวลี',
        },
      },
      {
        promptTh: 'ข้อใดแสดงการเข้าสู่ภาษาของคำศัพท์ใหม่ในฐานะ Open Class ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'การเกิดคำนาม "selfie" และกริยา "unfriend"' },
          { id: 'B', text: 'การเกิดคำบุพบทใหม่ 20 คำต่อปีในโซเชียลมีเดีย' },
          { id: 'C', text: 'การเพิ่ม Modal Auxiliary ใหม่แทนที่ will' },
          { id: 'D', text: 'การสร้าง Determiner ใหม่แทนคำว่า the' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'selfie (N) และ unfriend (V) เป็นตัวอย่างจริงของคำใหม่ที่เกิดขึ้นใน Open Classes',
        distractorExplanations: {
          B: 'Preposition เป็น Closed Class ไม่เพิ่มคำใหม่ปีละมากๆ',
          C: 'Modal เป็น Closed Class',
          D: 'Determiner เป็น Closed Class',
        },
      },
      {
        promptTh: 'ในประโยค "Although the app crashed, users remained calm." ข้อใดจำแนก Open vs Closed ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Closed: Although, the | Open: app, crashed, users, remained, calm' },
          { id: 'B', text: 'Closed: Although, the, calm | Open: app, crashed, users, remained' },
          { id: 'C', text: 'Closed: the, users | Open: Although, app, crashed, remained, calm' },
          { id: 'D', text: 'Closed: Although, remained | Open: the, app, crashed, users, calm' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Although (Conj) และ the (Det) เป็น Closed Classes ส่วน app, users (N), crashed, remained (V), calm (Adj) เป็น Open Classes',
        distractorExplanations: {
          B: 'calm เป็น Adjective จึงเป็น Open Class',
          C: 'users เป็น Noun (Open) ส่วน Although เป็น Conj (Closed)',
          D: 'remained เป็น Linking Verb (Open) ส่วน the เป็น Det (Closed)',
        },
      },
      {
        promptTh: 'คำว่า "despite" ในประโยค "Despite the delay, we succeeded." อยู่ในหมวดใด?',
        options: [
          { id: 'A', text: 'Closed Class (Preposition)' },
          { id: 'B', text: 'Open Class (Adverb)' },
          { id: 'C', text: 'Open Class (Adjective)' },
          { id: 'D', text: 'Open Class (Noun)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'despite เป็น Preposition ตามด้วยนามวลี the delay จึงอยู่ใน Closed Class',
        distractorExplanations: {
          B: 'despite ไม่ใช่ Adverb เพราะต้องตามด้วยกรรม (NP)',
          C: 'despite ไม่ได้ขยายนามในฐานะคุณศัพท์',
          D: 'despite ไม่ใช่คำนาม',
        },
      },
      {
        promptTh: 'ลักษณะใดต่อไปนี้เป็นสมบัติเฉพาะของ Closed Word Classes?',
        options: [
          { id: 'A', text: 'มีแนวโน้มรับคำยืมจากภาษาต่างประเทศได้ง่าย' },
          { id: 'B', text: 'มักทำหน้าที่ทางไวยากรณ์ (Function Words) และมีจำนวนจำกัด' },
          { id: 'C', text: 'สามารถเติม prefix/suffix เพื่อสร้างคำใหม่ได้ไม่จำกัด' },
          { id: 'D', text: 'เป็นคำที่รับเสียงเน้นหนักหลักในประโยคเสมอ' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Closed Classes มีจำนวนสมาชิกจำกัดและทำหน้าที่เชิงโครงสร้างไวยากรณ์ (Function Words)',
        distractorExplanations: {
          A: 'เป็นสมบัติของ Open Classes',
          C: 'เป็นสมบัติของ Open Classes (Derivation)',
          D: 'Closed Classes มักไม่ออกเสียงเน้นหนักในการพูดปกติ',
        },
      },
      {
        promptTh: 'ถ้าคำใหม่ "deepfake" ถูกนำมาใช้เป็นคำนามในข่าว เทคโนโลยีนี้จะสามารถเติม -s เป็น "deepfakes" ได้เพราะเหตุใด?',
        options: [
          { id: 'A', text: 'เพราะ Noun เป็น Open Class ที่รับรูปแบบพหูพจน์ตามระบบไวยากรณ์ได้ทันที' },
          { id: 'B', text: 'เพราะ Noun เป็น Closed Class' },
          { id: 'C', text: 'เพราะคำศัพท์เทคโนโลยีทุกคำต้องเป็นพหูพจน์เสมอ' },
          { id: 'D', text: 'เพราะ deepfake เป็น Pronouns' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เมื่อคำใหม่เข้าสู่ Open Class (Noun) ก็จะทำงานตามกฎไวยากรณ์ของหมวดนั้นได้ทันที เช่น การเติม -s เป็นพหูพจน์',
        distractorExplanations: {
          B: 'Noun เป็น Open Class ไม่ใช่ Closed Class',
          C: 'สามารถเป็นได้ทั้งเอกพจน์ (a deepfake) และพหูพจน์ (deepfakes)',
          D: 'deepfake เป็นคำนาม ไม่ใช่สรรพนาม',
        },
      },
    ],
    summary: [
      'Open Classes (N, V, Adj, Adv) เปิดรับคำศัพท์ใหม่เข้าภาษาได้ตลอดเวลา เช่น podcast, viral, livestream',
      'Closed Classes (Pron, Det, Aux, Modal, P, Conj, Comp, Inf, Prt) มีสมาชิกจำกัดและคงที่',
      'การรู้สมาชิกใน Closed Classes ช่วยให้วางโครงประโยคและวิเคราะห์ไวยากรณ์ได้แม่นยำขึ้น',
    ],
    summaryEn: 'Open classes (N, V, Adj, Adv) readily accept new words, while closed classes (Pron, Det, Aux, Modal, P, Conj, Comp, Inf, Prt) have relatively fixed memberships.',
    relatedLessons: ['A-M01-L01', 'A-M01-L09', 'A-M01-L11'],
    nextLessonId: 'A-M01-L03',
  }),

  // =========================================================================
  // A-M01-L03: Word Class Ambiguity
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L03',
    titleEn: 'Word Class Ambiguity in Context',
    titleTh: 'ความกำกวมของชนิดคำ (Word Class Ambiguity: light, round, right)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L01', 'A-M01-L02'],
    objectives: [
      {
        th: 'อธิบายได้ว่าเหตุใดคำภาษาอังกฤษหนึ่งคำจึงสามารถสังกัดได้หลายชนิดคำ (Multiple Word Classes)',
        en: 'Explain why a single English word form can belong to multiple word classes.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้หลักฐานเชิงตำแหน่ง (Distribution) และรูปคำ (Morphology) วิเคราะห์ชนิดคำของ light, round, right ในบริบทต่าง ๆ ได้',
        en: 'Use distributional and morphological evidence to identify the word class of light, round, and right in context.',
        bloom: 'analysis',
      },
      {
        th: 'วิเคราะห์ประโยคที่มีความกำกวมเชิงชนิดคำและเลือกคำแปลที่สอดคล้องกับโครงสร้างได้',
        en: 'Disambiguate sentences with word-class ambiguity and match them with accurate interpretations.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'ความกำกวมของชนิดคำ (Word Class Ambiguity) คือภาวะที่รูปคำเดียวกันสามารถทำหน้าที่เป็นชนิดคำต่างกันได้ขึ้นอยู่กับบริบททางวากยสัมพันธ์ เช่น light (N, V, Adj), round (N, V, Adj, Adv, P) และ right (N, V, Adj, Adv) ดังนั้นจึงไม่สามารถตัดสินชนิดคำจากรูปคำโดด ๆ โดยไม่ดูตำแหน่งในประโยคได้',
      en: 'Word class ambiguity occurs when a single word form belongs to multiple grammatical categories depending on its syntactic context (e.g., light, round, right).',
      altNoteTh: 'การทดสอบชนิดคำให้ดู 2 เกณฑ์ร่วมกัน: (1) ตำแหน่งในวลี (เช่น หลัง Det มักเป็น N หรือ Adj) และ (2) การผันรูปที่รับได้ (เช่น เติม -s/-ed ได้ถ้าเป็น V, เติม -er/-est ได้ถ้าเป็น Adj)',
    },
    concepts: [
      {
        headingTh: '1. เกณฑ์การตัดสินชนิดคำจากบริบท (Syntactic Distribution)',
        explanationTh: 'ในภาษาอังกฤษ ตำแหน่งของคำบอกชนิดคำได้แม่นยำกว่าการท่องความหมาย เช่น ใน "a light bag" คำว่า light อยู่ระหว่าง Determiner (a) กับ Noun (bag) จึงเป็น Adjective แต่ใน "Turn on the light." คำว่า light เป็นคำหลักหลัง the จึงเป็น Noun และใน "We light the candle." คำว่า light อยู่หลังประธานและมีกรรมรองรับ จึงเป็น Verb',
        whyItMattersTh: 'ช่วยลดความผิดพลาดเวลาเจอคำที่ไม่คุ้นหรือคำหลายหน้าที่ในข้อสอบ Reading และ Error Identification',
      },
      {
        headingTh: '2. ตัวอย่างคลาสสิก: round และ right กับความหลากหลายทางไวยากรณ์',
        explanationTh: 'คำว่า round เป็นได้ถึง 5 ชนิดคำ: Adj (a round table), N (the final round), V (round the corner), P (walk round the park) และ Adv (turn round) ส่วนคำว่า right เป็นได้ทั้ง Adj (the right answer), Adv (turn right / right now), N (human rights) และ V (right a wrong)',
        whyItMattersTh: 'ฝึกให้ผู้เรียนไม่ยึดติดว่า "คำนี้แปลว่าอย่างนี้ต้องเป็น Adj เท่านั้น" แต่ให้วิเคราะห์โครงสร้างจริงของประโยคที่ปรากฏอยู่ตรงหน้า',
      },
    ],
    rules: [
      {
        ruleTh: 'ห้ามระบุชนิดคำจากรูปคำเพียงลำพัง ต้องตรวจสอบตำแหน่งในวลี (หลัง Det, หลัง Aux, หน้า NP) และคำที่อยู่รอบข้างเสมอ',
        scopeTh: 'ใช้กับคำพ้องรูปที่มีหลายหน้าที่ เช่น light, round, right, fast, well',
      },
      {
        ruleTh: 'คำที่ตามด้วย NP ในฐานะกรรมของความสัมพันธ์เชิงพื้นที่/ทิศทาง (เช่น round the corner) เป็น Preposition (P) แต่ถ้าไม่มี NP ตามหลัง (เช่น look round) มักเป็น Adverb หรือ Particle',
        scopeTh: 'ใช้แยก Preposition ออกจาก Adverb ในคำอย่าง round, around, down',
      },
    ],
    patterns: [
      {
        formula: 'Det + [Adj] + N  vs  NP + [V] + NP  vs  [P] + NP',
        symbols: [
          { symbol: 'Det + [Adj] + N', meaningTh: 'ตำแหน่งขยายนามหน้า N เป็น Adjective (a light box)' },
          { symbol: 'NP + [V] + NP', meaningTh: 'ตำแหน่งกริยาหลักหลังประธานเป็น Verb (They light the fire)' },
          { symbol: '[P] + NP', meaningTh: 'ตำแหน่งนำหน้านามวลีบอกทิศทาง/ตำแหน่งเป็น Preposition (round the corner)' },
        ],
        usageNoteTh: 'ใช้กรอบตำแหน่ง 3 แบบนี้ทดสอบคำกำกวมก่อนสรุปชนิดคำ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Please carry this light box.',
        translationTh: 'กรุณาถือกล่องที่เบาใบนี้',
        analysisTh: 'light อยู่ระหว่าง Determiner (this) และ Noun (box) ขยายความหมายว่า "เบา" จึงเป็น Adjective',
        tokens: [
          { text: 'Please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'Politeness adverb' },
          { text: 'carry', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปคำสั่ง' },
          { text: 'this', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'light', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective ขยาย box' },
          { text: 'box', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามหลัก' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Bright light filled the room.',
        translationTh: 'แสงสว่างจ้าส่องเต็มห้อง',
        analysisTh: 'light เป็นคำหลักของนามวลีประธาน ถูกขยายด้วย Adj (Bright) จึงเป็น Noun',
        tokens: [
          { text: 'Bright', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective ขยาย light' },
          { text: 'light', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Noun ทำหน้าที่ประธาน' },
          { text: 'filled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'room', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามหลักของกรรม' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We light the candles every evening.',
        translationTh: 'พวกเราจุดเทียนทุกเย็น',
        analysisTh: 'light อยู่หลังประธาน We และมีกรรมคือ the candles จึงเป็น Main Verb (V)',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'light', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb แปลว่า จุดไฟ' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'candles', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'every', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'evening', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'คำนามบอกเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The runner sprinted round the track.',
        translationTh: 'นักวิ่งวิ่งอ้อมรอบลู่วิ่ง',
        analysisTh: 'round นำหน้านามวลี the track เพื่อบอกทิศทางรอบๆ จึงทำหน้าที่เป็น Preposition (P)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'runner', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามประธาน' },
          { text: 'sprinted', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'round', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition นำหน้า the track' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'track', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Citizens must protect their basic rights right now.',
        translationTh: 'พลเมืองต้องปกป้องสิทธิขั้นพื้นฐานของตนในตอนนี้เลย',
        analysisTh: 'rights ตัวแรกเป็น Noun พหูพจน์ (กรรมของ protect) ส่วน right ตัวที่สองเป็น Adverb ขยาย now',
        tokens: [
          { text: 'Citizens', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามประธาน' },
          { text: 'must', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal Auxiliary' },
          { text: 'protect', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'their', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive Determiner' },
          { text: 'basic', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'rights', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Noun พหูพจน์ แปลว่า สิทธิ' },
          { text: 'right', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'Adverb ขยาย now (ทันที/เลย)' },
          { text: 'now', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb บอกเวลา' },
        ],
      },
    ],
    tree: {
      titleTh: 'การวิเคราะห์ชนิดคำจากตำแหน่งในโครงสร้างประโยค (round เป็น P)',
      sentence: 'The runner sprinted round the track.',
      translationTh: 'นักวิ่งวิ่งอ้อมรอบลู่วิ่ง',
      bracketNotation: '[S [NP [Det The] [N runner]] [VP [V sprinted] [PP [P round] [NP [Det the] [N track]]]]]',
    },
    comparisons: [
      {
        structureA: 'right (Adjective)',
        structureB: 'right (Adverb)',
        differenceTh: 'right ที่เป็น Adjective จะขยายคำนามหรืออยู่หลัง Linking Verb (แปลว่า ถูกต้อง/ด้านขวา) ส่วน right ที่เป็น Adverb จะขยายกริยา หรือขยาย Adverb/Preposition อื่น (แปลว่า ไปทางขวา / ตรง / ทันที)',
        exampleA: 'You chose the right answer.',
        exampleB: 'Turn right at the corner. / Put it right here.',
      },
      {
        structureA: 'round (Preposition)',
        structureB: 'round (Adjective / Noun)',
        differenceTh: 'round ที่เป็น Preposition ต้องมี NP ตามหลังเป็นกรรม (round the corner) ส่วน Adjective จะวางหน้า N (a round ball) และ Noun จะเป็นหัวของ NP (the first round)',
        exampleA: 'They walked round the lake.',
        exampleB: 'She bought a round mirror. / He won the second round.',
      },
    ],
    exceptions: [
      {
        titleTh: 'รูปอดีตที่ไม่สม่ำเสมอของกริยา light',
        detailTh: 'เมื่อ light เป็นกริยา (จุดไฟ) รูปอดีตและกริยาช่อง 3 ใช้ได้ทั้ง lit และ lighted โดยทั่วไปนิยม lit ในตำแหน่งกริยาหลัก (She lit the lamp.) แต่นิยม lighted เมื่อใช้เป็นคุณศัพท์หน้านาม (a lighted candle)',
        registerNoteTh: 'ทั้งสองรูปถูกต้องตามมาตรฐานสากล',
        example: 'She lit a candle. / She held a lighted candle.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The box is very lightly.',
        corrected: 'The box is very light.',
        whyTh: 'หลัง Linking Verb (is) ต้องใช้ Adjective (light = เบา) ไม่ใช่ Adverb (lightly = อย่างเบา ๆ)',
      },
      {
        incorrect: 'Turn right at the corner. (วิเคราะห์ right ว่าเป็น Adjective)',
        corrected: 'right ในประโยคนี้เป็น Adverb (ขยายกริยา Turn)',
        whyTh: 'right ไม่ได้ขยายคำนาม แต่บอกทิศทางของการเลี้ยว (Turn) จึงเป็น Adverb',
      },
      {
        incorrect: 'มองคำว่า "round" ใน "a round table" เป็น Preposition',
        corrected: 'round ใน "a round table" เป็น Adjective',
        whyTh: 'round อยู่หลัง Determiner (a) และขยายรูปร่างของ table จึงเป็น Adjective ไม่ใช่ Preposition',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "Turn on the light before you leave." คำว่า "light" เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Noun (N)' },
          { id: 'B', text: 'Verb (V)' },
          { id: 'C', text: 'Adjective (Adj)' },
          { id: 'D', text: 'Adverb (Adv)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'light ตามหลัง Determiner (the) และเป็นกรรมของวลีกริยา Turn on จึงเป็น Noun',
        hints: ['สังเกตคำว่า the ที่นำหน้าอยู่'],
      },
      {
        promptTh: 'ในประโยค "The moon looks round tonight." คำว่า "round" เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Noun (N)' },
          { id: 'B', text: 'Preposition (P)' },
          { id: 'C', text: 'Adjective (Adj)' },
          { id: 'D', text: 'Verb (V)' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'round อยู่หลัง Linking Verb (looks) เพื่อบอกลักษณะของ The moon จึงเป็น Adjective (Subject Complement)',
        hints: ['looks ในที่นี้เป็น Linking Verb ที่ต้องตามด้วยส่วนเติมเต็มบอกลักษณะ'],
      },
      {
        promptTh: 'ในประโยค "Please stay right here." คำว่า "right" ขยายคำใดและเป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Adverb ขยาย here' },
          { id: 'B', text: 'Adjective ขยาย stay' },
          { id: 'C', text: 'Noun เป็นกรรมของ stay' },
          { id: 'D', text: 'Preposition นำหน้า here' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'here เป็น Adverb บอกสถานที่ และ right ขยายเน้นความหมายว่า "ตรงนี้เลย" จึงเป็น Adverb',
        hints: ['คำที่ขยาย Adverb ได้คือ Adverb'],
      },
      {
        promptTh: 'ในประโยค "They will light the campfire soon." คำว่า "light" เป็นชนิดคำใด? (ตอบเป็นตัวย่อ เช่น N, V, Adj)',
        acceptedAnswers: ['V', 'Verb', 'Main Verb'],
        explanationTh: 'light ตามหลัง Modal Auxiliary (will) และมีกรรม the campfire จึงเป็น Main Verb (V)',
        hints: ['คำที่ตามหลัง Modal (will) มักเป็นกริยาหลักรูปฐาน'],
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "right" เป็น Noun?',
        options: [
          { id: 'A', text: 'Everyone has the right to speak.' },
          { id: 'B', text: 'That is the right decision.' },
          { id: 'C', text: 'She turned right immediately.' },
          { id: 'D', text: 'He arrived right on time.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'the right to speak มี the นำหน้าและทำหน้าที่กรรมของ has จึงเป็น Noun (แปลว่า สิทธิ)',
        hints: ['มองหาข้อที่ right เป็นหัวของนามวลีหลัง the โดยไม่มีคำนามอื่นตามหลัง'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้คำว่า "round" เป็น Verb?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'The ship rounded the cape safely.' },
          { id: 'B', text: 'We sat at a round table.' },
          { id: 'C', text: 'He won the third round.' },
          { id: 'D', text: 'She walked round the garden.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'rounded เติม -ed แสดงอดีตกาลและอยู่หลังประธาน The ship จึงเป็น Verb (แปลว่า อ้อมผ่าน)',
      },
      {
        promptTh: 'ในประโยค "She wears light colors in summer." คำว่า "light" เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Adjective' },
          { id: 'B', text: 'Noun' },
          { id: 'C', text: 'Verb' },
          { id: 'D', text: 'Adverb' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'light ขยายคำนาม colors (สีอ่อน/สีสว่าง) จึงเป็น Adjective',
      },
      {
        promptTh: 'ในประโยค "The leaders tried to right the injustice." คำว่า "right" เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Verb (V)' },
          { id: 'B', text: 'Adjective (Adj)' },
          { id: 'C', text: 'Adverb (Adv)' },
          { id: 'D', text: 'Noun (N)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'right ตามหลัง infinitive marker "to" และมีกรรม the injustice จึงเป็น Verb แปลว่า "แก้ไขให้ถูกต้อง"',
      },
      {
        promptTh: 'ระบุชนิดคำของ "round" ในประโยค "The boxers entered the ring for the final round." (พิมพ์คำตอบภาษาอังกฤษ)',
        acceptedAnswers: ['N', 'Noun'],
        explanationTh: 'round อยู่หลัง Determiner (the) และ Adjective (final) ทำหน้าที่เป็นหัวของ NP จึงเป็น Noun (ยกที่/รอบ)',
      },
      {
        promptTh: 'ประโยคใดที่มีคำว่า "light" ทำหน้าที่เป็น Noun?',
        options: [
          { id: 'A', text: 'Natural light improves concentration.' },
          { id: 'B', text: 'Please light the stove carefully.' },
          { id: 'C', text: 'This backpack feels surprisingly light.' },
          { id: 'D', text: 'We had a light breakfast.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Natural light เป็นนามวลีประธาน โดยมี Natural (Adj) ขยาย light (N)',
      },
      {
        promptTh: 'ในประโยค "The ball rolled right under the sofa." คำว่า "right" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Adverb ขยายบุพบทวลี under the sofa' },
          { id: 'B', text: 'Adjective ขยาย ball' },
          { id: 'C', text: 'Noun เป็นกรรมของ rolled' },
          { id: 'D', text: 'Preposition คู่กับ under' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'right ขยายเน้นความหมายของ Prepositional Phrase "under the sofa" (เข้าไปใต้โซฟาพอดี) จึงเป็น Adverb',
      },
    ],
    assessment: [
      {
        promptTh: 'คำว่า "round" ในสองประโยคนี้ต่างกันอย่างไร?\n(1) She looked round in surprise.\n(2) She walked round the building.',
        options: [
          { id: 'A', text: '(1) เป็น Adverb/Particle และ (2) เป็น Preposition' },
          { id: 'B', text: '(1) เป็น Preposition และ (2) เป็น Adverb' },
          { id: 'C', text: 'ทั้งคู่เป็น Adjective' },
          { id: 'D', text: 'ทั้งคู่เป็น Noun' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ใน (1) ไม่มี NP ตามหลัง round จึงเป็น Adverb/Particle ส่วนใน (2) มี NP (the building) ตามหลังเป็นกรรมจึงเป็น Preposition',
        distractorExplanations: {
          B: 'สลับกัน ประโยค (2) มีกรรม the building รองรับจึงเป็น Preposition',
          C: 'round ไม่ได้ขยายคำนามในทั้งสองประโยค',
          D: 'round ไม่ได้เป็นประธานหรือกรรมในทั้งสองประโยค',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "right" ในฐานะ Adverb ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The train arrived right on schedule.' },
          { id: 'B', text: 'Your calculation is completely right.' },
          { id: 'C', text: 'He defended his legal right.' },
          { id: 'D', text: 'Always choose the right path.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'right ขยายบุพบทวลี on schedule (ตรงเวลาเป๊ะ) จึงเป็น Adverb',
        distractorExplanations: {
          B: 'right หลัง Linking Verb is เป็น Adjective',
          C: 'right หลัง his legal เป็น Noun',
          D: 'right หน้า path เป็น Adjective',
        },
      },
      {
        promptTh: 'หลักฐานทางสัณฐานวิทยา (Morphology) ข้อใดยืนยันได้ว่า "light" ในประโยคหนึ่งเป็น Verb?',
        options: [
          { id: 'A', text: 'สามารถผันเป็น lights (เอกพจน์บุรุษที่ 3) หรือ lighted/lit (อดีต) ได้' },
          { id: 'B', text: 'สามารถเติม -er เป็น lighter ได้' },
          { id: 'C', text: 'สามารถวางหลังคำว่า a หรือ the ได้' },
          { id: 'D', text: 'สามารถเติม -ly เป็น lightly ได้' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'การรับรูปผันกริยา (-s, -ed, -ing) เป็นคุณสมบัติของ Verb',
        distractorExplanations: {
          B: 'การเติม -er เป็นคุณสมบัติของ Adjective (lighter = เบากว่า)',
          C: 'การวางหลัง a/the เป็นตำแหน่งของ Noun (หรือ Adj หน้า N)',
          D: 'การเติม -ly เป็นการสร้าง Adverb จาก Adjective',
        },
      },
      {
        promptTh: 'ประโยค "They light the dark stage." กับ "They stage the light show." คำว่า "light" มีชนิดคำเป็นอะไรตามลำดับ?',
        options: [
          { id: 'A', text: 'Verb / Noun (ทำหน้าที่ขยาย show)' },
          { id: 'B', text: 'Noun / Verb' },
          { id: 'C', text: 'Adjective / Verb' },
          { id: 'D', text: 'Verb / Adjective' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ประโยคแรก light อยู่หลังประธาน They จึงเป็น Verb ส่วนประโยคที่สอง light show หมายถึงการแสดงแสงสี โดย light เป็น Noun (Noun Modifier) ขยาย show',
        distractorExplanations: {
          B: 'สลับลำดับกัน',
          C: 'ประโยคแรก light ไม่ใช่ Adjective เพราะไม่มีกริยาตัวอื่น',
          D: 'ใน "light show" แปลว่า การแสดงแสง (ไม่ใช่การแสดงที่น้ำหนักเบา) จึงเป็น Noun ขยาย Noun',
        },
      },
      {
        promptTh: 'หากพบคำที่ไม่รู้จักในประโยค "The committee will _____ the proposal." ตำแหน่งช่องว่างต้องเป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Main Verb (รูปฐาน)' },
          { id: 'B', text: 'Noun' },
          { id: 'C', text: 'Adjective' },
          { id: 'D', text: 'Preposition' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ตำแหน่งหลัง Modal Auxiliary (will) และหน้ากรรม (the proposal) บังคับให้เป็น Main Verb รูปฐาน',
        distractorExplanations: {
          B: 'หลัง will ไม่สามารถวาง Noun เป็นกริยาหลักได้',
          C: 'ไม่มีกริยาหลักรองรับ Adjective',
          D: 'ประโยคจะขาดกริยาหลักทันที',
        },
      },
      {
        promptTh: 'คำว่า "round" ในข้อใดเป็น Adjective?',
        options: [
          { id: 'A', text: 'The artist painted a round frame.' },
          { id: 'B', text: 'The earth moves round the sun.' },
          { id: 'C', text: 'She passed the first round.' },
          { id: 'D', text: 'They turned round quickly.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'round อยู่ระหว่าง a และ frame เพื่อบอกลักษณะทรงกลมของกรอบรูป จึงเป็น Adjective',
        distractorExplanations: {
          B: 'round เป็น Preposition หน้า the sun',
          C: 'round เป็น Noun หลัง the first',
          D: 'round เป็น Adverb/Particle หลัง turned',
        },
      },
    ],
    summary: [
      'คำรูปเดียวในภาษาอังกฤษสามารถสังกัดหลายชนิดคำได้ เช่น light, round, right',
      'การระบุชนิดคำต้องอาศัยตำแหน่งในโครงสร้าง (Distribution) และการผันรูป (Morphology) ร่วมกัน',
      'คำเดียวกันอาจเป็น Preposition เมื่อมี NP ตามหลัง และเป็น Adverb/Particle เมื่อไม่มี NP ตามหลัง',
    ],
    summaryEn: 'A single word form such as light, round, or right can belong to multiple word classes; syntactic distribution and morphological inflection determine its exact class in context.',
    relatedLessons: ['A-M01-L01', 'A-M01-L06', 'A-M01-L11'],
    nextLessonId: 'A-M01-L04',
  }),

  // =========================================================================
  // A-M01-L04: Complementizers
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L04',
    titleEn: 'Complementizers (that, whether, if)',
    titleTh: 'คำเชื่อมอนุประโยคเติมเต็ม (Complementizers: that, whether, if)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L01', 'A-M01-L02'],
    objectives: [
      {
        th: 'อธิบายหน้าที่ของ Complementizer (Comp) ในการนำหน้าอนุประโยคเติมเต็ม (Complement Clause / CP) ได้',
        en: 'Explain the role of complementizers (Comp) in introducing complement clauses (CP).',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะการใช้งานระหว่าง that (ประโยคบอกเล่า), whether และ if (ประโยคคำถามทางอ้อม/ทางเลือก) ได้ถูกต้อง',
        en: 'Distinguish the usage of that, whether, and if in embedded clauses.',
        bloom: 'analysis',
      },
      {
        th: 'เลือกใช้และละเว้น Complementizer ในประโยคซ้อนภาษาอังกฤษได้อย่างเหมาะสมตามระดับภาษา',
        en: 'Use and omit complementizers appropriately in complex English sentences.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Complementizer (ตัวย่อ Comp) คือ Function Word ที่วางหน้าอนุประโยคย่อย (Embedded Clause) เพื่อเปลี่ยนอนุประโยคนั้นให้เป็นส่วนเติมเต็ม (Complement) ของกริยา คำนาม หรือคำคุณศัพท์ เช่น that ใน "I know that he is tired." และ whether / if ใน "I wonder whether he will come."',
      en: 'A complementizer (Comp) is a function word (e.g., that, whether, if) that introduces a subordinate complement clause, forming a Complementizer Phrase (CP).',
      altNoteTh: 'ในไวยากรณ์ดั้งเดิมมักเรียกรวมว่า Subordinating Conjunction แต่ในวากยสัมพันธ์สมัยใหม่แยก "that, whether, if" (ที่ไม่มีความหมายบอกเวลา/เหตุผล) ออกเป็น Complementizer (Comp) เพื่อแยกจาก Adverbial Subordinator อย่าง because, although',
    },
    concepts: [
      {
        headingTh: '1. โครงสร้าง CP = Comp + TP/S',
        explanationTh: 'เมื่อเราต้องการนำประโยคทั้งประโยค (เช่น "he is tired") ไปเป็นกรรมของกริยาอย่าง know, believe, realize เราต้องใช้ Complementizer อย่าง "that" มาครอบหัวประโยคย่อยให้กลายเป็นหน่วยเดียวเรียกว่า CP (Complementizer Phrase) เพื่อวางในตำแหน่งกรรมของประโยคหลักได้',
        whyItMattersTh: 'ช่วยให้เข้าใจโครงสร้างประโยคซ้อน (Complex Sentences) และเขียน Noun Clause ได้โดยไม่สับสนลำดับคำ',
      },
      {
        headingTh: '2. ความแตกต่างระหว่าง that กับ whether / if',
        explanationTh: 'that ใช้กับข้อความที่ผู้พูดถือเป็นข้อเท็จจริงหรือคำกล่าว (Declarative Complement) เช่น "She knows that the test is tomorrow." ส่วน whether และ if ใช้กับความไม่แน่นอนหรือคำถามทางอ้อม (Interrogative Complement) เช่น "She asked whether/if the test was postponed." โดย whether ใช้ได้กว้างกว่า if เช่น ใช้หลัง Preposition (about whether...) และใช้หน้า "or not" ติดกัน (whether or not) ได้',
        whyItMattersTh: 'ข้อสอบระดับ ม.ปลาย มักหลอกให้ใช้ that หลังกริยาที่ต้องการความไม่แน่นอนอย่าง wonder/doubt หรือใช้ if ในตำแหน่งประธานต้นประโยคซึ่งไม่เป็นมาตรฐาน',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ Complementizer "that" นำหน้าอนุประโยคบอกเล่าหลังกริยาแสดงความคิด/การรับรู้ (know, think, believe, realize, say) และสามารถละ "that" ได้เมื่ออยู่ตำแหน่งกรรมในภาษาไม่เป็นทางการ',
        scopeTh: 'ใช้กับ Declarative Complement Clause ในตำแหน่งกรรมของกริยา (เช่น I know (that) he is tired.)',
      },
      {
        ruleTh: 'ห้ามละ "that" เมื่อ Complement Clause ทำหน้าที่เป็นประธานต้นประโยค เช่น "That he failed surprised everyone."',
        scopeTh: 'ใช้กับ Subject Clause ที่ขึ้นต้นประโยค',
      },
      {
        ruleTh: 'ใช้ "whether" (ไม่ใช้ "if") ในตำแหน่งประธานต้นประโยค หลัง Preposition (about whether...) และเมื่อวาง "or not" ติดกันทันที (whether or not)',
        scopeTh: 'ใช้กับ Interrogative Complement Clause',
      },
    ],
    patterns: [
      {
        formula: 'Subject + Verb + [CP [Comp that / whether / if] + [S Subject + Verb ...]]',
        symbols: [
          { symbol: 'CP', meaningTh: 'วลีอนุประโยคเติมเต็ม (Complementizer Phrase)' },
          { symbol: 'Comp', meaningTh: 'คำเชื่อมอนุประโยค (that, whether, if)' },
        ],
        usageNoteTh: 'อนุประโยคหลัง that/whether/if ต้องเรียงลำดับแบบประโยคบอกเล่า (Subject + Verb) ไม่สลับกริยาช่วยมาหน้าประธานเหมือนคำถามตรง',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I know that he is tired.',
        translationTh: 'ฉันรู้ว่าเขาเหนื่อย',
        analysisTh: 'that เป็น Complementizer นำหน้าอนุประโยค he is tired ซึ่งเป็นกรรมของกริยา know',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานประโยคหลัก' },
          { text: 'know', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'that', wordClass: 'Comp', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Complementizer' },
          { text: 'he', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'tired', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Subject Complement' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She asked if the library was open.',
        translationTh: 'เธอถามว่าห้องสมุดเปิดหรือไม่',
        analysisTh: 'if เป็น Complementizer แสดงคำถามทางอ้อมหลังกริยา asked และตามด้วยลำดับคำแบบบอกเล่า (the library was open)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'asked', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'if', wordClass: 'Comp', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Complementizer (คำถามทางอ้อม)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'library', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'was', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'open', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Subject Complement' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We wonder whether the train will arrive on time.',
        translationTh: 'พวกเราสงสัยว่ารถไฟจะมาถึงตรงเวลาหรือไม่',
        analysisTh: 'wonder แสดงความสงสัย จึงใช้ Complementizer whether (หรือ if) นำหน้าอนุประโยค',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'wonder', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาแสดงความสงสัย' },
          { text: 'whether', wordClass: 'Comp', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Complementizer' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'train', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal Auxiliary' },
          { text: 'arrive', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'time', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Whether she accepts the offer depends on the salary.',
        translationTh: 'การที่เธอจะรับข้อเสนอหรือไม่ขึ้นอยู่กับเงินเดือน',
        analysisTh: 'อนุประโยค Whether she accepts the offer ทำหน้าที่เป็นประธานของประโยค จึงต้องใช้ whether (ห้ามใช้ if)',
        tokens: [
          { text: 'Whether', wordClass: 'Comp', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Complementizer ต้นประโยค' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'accepts', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาอนุประโยค' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'offer', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมอนุประโยค' },
          { text: 'depends', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักของประโยค' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'salary', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The committee discussed whether or not the policy remains effective.',
        translationTh: 'คณะกรรมการหารือกันว่านโยบายดังกล่าวยังคงมีประสิทธิภาพอยู่หรือไม่',
        analysisTh: 'วาง or not ติดหลัง Complementizer ได้เฉพาะ whether เท่านั้น ไม่ใช้ if or not',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'committee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'discussed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'whether', wordClass: 'Comp', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Complementizer' },
          { text: 'or', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Conjunction' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'Negation' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'policy', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'remains', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'effective', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Subject Complement' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง CP ที่มี Complementizer "that" นำหน้าอนุประโยคเติมเต็ม',
      sentence: 'I know that he is tired.',
      translationTh: 'ฉันรู้ว่าเขาเหนื่อย',
      bracketNotation: '[S [NP [Pron I]] [VP [V know] [CP [Comp that] [S [NP [Pron he]] [VP [V is] [AdjP [Adj tired]]]]]]]',
    },
    comparisons: [
      {
        structureA: 'Complementizer "that" vs "whether"',
        structureB: 'Adverbial Conjunction (if เงื่อนไข)',
        differenceTh: 'if ที่เป็น Complementizer แปลว่า "หรือไม่" ในกรรมของกริยา (I wonder if he will come) ส่วน if ที่เป็น Conditional Conjunction แปลว่า "ถ้า" ในอนุประโยคเงื่อนไข (If it rains, we stay home)',
        exampleA: 'She asked if (whether) I was ready.',
        exampleB: 'If you study hard, you will pass.',
      },
    ],
    exceptions: [
      {
        titleTh: 'การไม่ละ "that" หลังคำกริยาบางกลุ่มหรือในงานเขียนวิชาการ',
        detailTh: 'แม้ "that" จะละได้หลังกริยาทั่วไปอย่าง say, think, know แต่หลังกริยาที่บอกลักษณะการสื่อสารเฉพาะ (เช่น whisper, complain, state) หรือหลังคำนาม (the fact that...) และในงานเขียนเชิงวิชาการ นิยมคงคำว่า that ไว้เพื่อความชัดเจน',
        registerNoteTh: 'ในงานเขียนวิชาการ (Academic Writing) แนะนำให้คง "that" ไว้เสมอเมื่ออาจเกิดความกำกวม',
        example: 'She whispered that the door was unlocked. / The fact that he arrived early surprised us.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'If he will join us is still uncertain.',
        corrected: 'Whether he will join us is still uncertain.',
        whyTh: 'ห้ามใช้ "if" นำหน้าอนุประโยคในตำแหน่งประธานต้นประโยค ต้องใช้ "whether" เท่านั้น',
      },
      {
        incorrect: 'She asked me whether did I finish the report.',
        corrected: 'She asked me whether I finished the report.',
        whyTh: 'อนุประโยคหลัง Complementizer (whether/if) เป็นคำถามทางอ้อม ต้องเรียงแบบ Subject + Verb ไม่ใช้ do-support สลับหน้าประธาน',
      },
      {
        incorrect: 'He is worried about if he will pass.',
        corrected: 'He is worried about whether he will pass.',
        whyTh: 'หลัง Preposition (เช่น about, on) ต้องใช้ whether ไม่ใช้ if',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำว่า "that" ในประโยค "Scientists proved that the theory was valid." ทำหน้าที่เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Complementizer (Comp)' },
          { id: 'B', text: 'Determiner (Det)' },
          { id: 'C', text: 'Preposition (P)' },
          { id: 'D', text: 'Adverb (Adv)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'that นำหน้าอนุประโยคเติมเต็มหลังกริยา proved จึงเป็น Complementizer (Comp)',
        hints: ['ดูว่าหลัง that เป็นนามเดี่ยวหรือเป็นประโยค (Subject + Verb)'],
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "____ she will attend the conference has not been confirmed." (ใช้ whether หรือ if)',
        acceptedAnswers: ['Whether', 'whether'],
        explanationTh: 'อนุประโยคนี้อยู่ในตำแหน่งประธานต้นประโยค จึงต้องใช้ Whether (ไม่ใช้ If)',
        hints: ['ในตำแหน่ง Subject Clause ต้นประโยค ใช้ได้เฉพาะคำเดียวระหว่าง whether กับ if'],
      },
      {
        promptTh: 'ข้อใดใช้ "whether" และ "if" ไม่ถูกต้อง?',
        options: [
          { id: 'A', text: 'I do not know if she likes coffee.' },
          { id: 'B', text: 'We talked about whether we should move.' },
          { id: 'C', text: 'They asked whether or not we were ready.' },
          { id: 'D', text: 'It depends on if the weather improves.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'หลัง Preposition (on) ต้องใช้ whether ไม่สามารถใช้ if ได้',
        hints: ['ตรวจสอบคำที่วางหลังคำบุพบท (about, on)'],
      },
      {
        promptTh: 'ข้อใดสามารถละ "that" ได้โดยไม่ผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'That he lied disappointed everyone.' },
          { id: 'B', text: 'I believe that she is honest.' },
          { id: 'C', text: 'The idea that time travels backwards is fascinating.' },
          { id: 'D', text: 'He complained that the room was cold.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลังกริยาทั่วไปอย่าง believe ในตำแหน่งกรรม สามารถละ that เป็น "I believe she is honest." ได้อย่างเป็นธรรมชาติ',
        hints: ['การละ that มักทำในตำแหน่งกรรมของกริยาสามัญอย่าง know, think, believe'],
      },
      {
        promptTh: 'จงเลือกประโยคที่มีลำดับคำหลัง Complementizer ถูกต้อง',
        options: [
          { id: 'A', text: 'Please tell me whether is the museum open.' },
          { id: 'B', text: 'Please tell me whether the museum is open.' },
          { id: 'C', text: 'Please tell me that is the museum open.' },
          { id: 'D', text: 'Please tell me if is open the museum.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง whether ต้องเรียง Subject (the museum) + Verb (is)',
        hints: ['คำถามทางอ้อมใช้ลำดับคำแบบประโยคบอกเล่า'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ในประโยค "I doubt ____ he will agree." ควรเลือกใช้คำใดจึงจะเหมาะสมที่สุด?',
        options: [
          { id: 'A', text: 'whether / if' },
          { id: 'B', text: 'who' },
          { id: 'C', text: 'which' },
          { id: 'D', text: 'whom' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กริยา doubt (สงสัย/ไม่แน่ใจ) สื่อความไม่แน่นอน จึงนิยมใช้ whether หรือ if',
      },
      {
        promptTh: 'คำว่า "if" ในประโยคใดเป็น Complementizer (ไม่ใช่ Conditional Conjunction)?',
        options: [
          { id: 'A', text: 'Call me if you need help.' },
          { id: 'B', text: 'Check if the door is locked.' },
          { id: 'C', text: 'If it rains, the match will stop.' },
          { id: 'D', text: 'I will go if you go.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ในข้อ B คำว่า if แปลว่า "ว่า...หรือไม่" เป็นกรรมของ Check จึงเป็น Complementizer ส่วนข้ออื่นแปลว่า "ถ้า"',
      },
      {
        promptTh: 'แก้ประโยคที่ผิดให้ถูกต้อง: "She asked that whether I had finished." (พิมพ์คำที่ควรตัดออก)',
        acceptedAnswers: ['that'],
        explanationTh: 'ห้ามวาง Complementizer สองตัวซ้อนกัน (that whether) ต้องตัด that ออก',
      },
      {
        promptTh: 'ประโยคใดใช้โครงสร้าง Complementizer Clause เป็น Subject ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'That the project succeeded amazed the team.' },
          { id: 'B', text: 'The project succeeded amazed the team.' },
          { id: 'C', text: 'If the project succeeded amazed the team.' },
          { id: 'D', text: 'Whether or that the project succeeded amazed the team.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Subject Clause ที่เป็นข้อความบอกเล่าต้องขึ้นต้นด้วย That (ห้ามละ)',
      },
      {
        promptTh: 'ในประโยค "There is no doubt that practice helps." คำว่า "that" ทำหน้าที่นำหน้าอนุประโยคขยายคำใด?',
        options: [
          { id: 'A', text: 'doubt (Noun)' },
          { id: 'B', text: 'There (Pronoun)' },
          { id: 'C', text: 'is (Verb)' },
          { id: 'D', text: 'no (Determiner)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'that practice helps เป็น Noun Complement Clause ที่เติมเต็มความหมายของคำนาม doubt',
      },
      {
        promptTh: 'ข้อใดใช้ "whether or not" ได้ถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'We must decide whether or not to apply.' },
          { id: 'B', text: 'We must decide if or not to apply.' },
          { id: 'C', text: 'We must decide that or not to apply.' },
          { id: 'D', text: 'We must decide if to apply or not.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'whether สามารถตามด้วย or not หรือตามด้วย to-infinitive ได้ ส่วน if ใช้หน้า to-infinitive หรือ or not ติดกันไม่ได้',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดถูกต้องตามหลักการใช้ Complementizer ทั้งโครงสร้างและระดับภาษา?',
        options: [
          { id: 'A', text: 'Whether the policy works depends on enforcement.' },
          { id: 'B', text: 'If the policy works depends on enforcement.' },
          { id: 'C', text: 'The policy works depends on enforcement.' },
          { id: 'D', text: 'That whether the policy works depends on enforcement.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ใช้ Whether นำหน้าอนุประโยคในตำแหน่งประธานได้อย่างถูกต้อง',
        distractorExplanations: {
          B: 'ห้ามใช้ if ในตำแหน่งประธานต้นประโยค',
          C: 'ขาด Complementizer ทำให้มีกริยาแท้สองตัวซ้อนกัน',
          D: 'ห้ามวาง that และ whether ซ้อนกัน',
        },
      },
      {
        promptTh: 'ประโยคใดมี Complementizer "that" ทำหน้าที่แตกต่างจาก Determiner "that"?',
        options: [
          { id: 'A', text: 'She realized that the rumor was false.' },
          { id: 'B', text: 'That book belongs to my sister.' },
          { id: 'C', text: 'I prefer that blue jacket.' },
          { id: 'D', text: 'Look at that tall building.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ในข้อ A คำว่า that นำหน้าอนุประโยค (the rumor was false) จึงเป็น Complementizer ส่วนข้อ B, C, D นำหน้าคำนามจึงเป็น Determiner',
        distractorExplanations: {
          B: 'that นำหน้า book เป็น Determiner',
          C: 'that นำหน้า blue jacket เป็น Determiner',
          D: 'that นำหน้า tall building เป็น Determiner',
        },
      },
      {
        promptTh: 'เหตุใดประโยค "He told me that he was busy." จึงวิเคราะห์เป็นโครงสร้าง CP ได้?',
        options: [
          { id: 'A', text: 'เพราะ Complementizer "that" เป็นคำหลัก (Head) ของอนุประโยคเติมเต็ม' },
          { id: 'B', text: 'เพราะ "he" เป็น Complementizer' },
          { id: 'C', text: 'เพราะ "that" เป็น Preposition' },
          { id: 'D', text: 'เพราะ "told" อยู่ในอนุประโยคย่อย' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ในวากยสัมพันธ์สมัยใหม่ Complementizer (that) เป็น Head ที่ฉายโครงสร้างออกมาเป็น CP (Complementizer Phrase)',
        distractorExplanations: {
          B: 'he เป็น Pronoun ทำหน้าที่ประธานอนุประโยค',
          C: 'that ไม่ใช่ Preposition',
          D: 'told เป็นกริยาของประโยคหลัก',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Complementizer หลังคำบุพบทได้อย่างถูกต้อง?',
        options: [
          { id: 'A', text: 'The decision hinges on whether the budget is approved.' },
          { id: 'B', text: 'The decision hinges on if the budget is approved.' },
          { id: 'C', text: 'The decision hinges on that the budget is approved.' },
          { id: 'D', text: 'The decision hinges on what the budget is approved.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง Preposition (on) สามารถใช้ whether ได้ แต่ไม่ใช้ if หรือ that',
        distractorExplanations: {
          B: 'ไม่ใช้ if หลัง Preposition',
          C: 'ไม่ใช้ that หลัง Preposition โดยตรง',
          D: 'what ใช้เมื่อขาดองค์ประกอบนามในประโยค แต่ประโยคนี้สมบูรณ์แล้ว',
        },
      },
      {
        promptTh: 'จงเปลี่ยนคำถามตรง "Did she submit the paper?" ให้เป็นประโยคที่มี Complementizer อย่างถูกต้อง',
        options: [
          { id: 'A', text: 'I want to know whether she submitted the paper.' },
          { id: 'B', text: 'I want to know whether did she submit the paper.' },
          { id: 'C', text: 'I want to know that did she submit the paper.' },
          { id: 'D', text: 'I want to know if she did submitted the paper.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เปลี่ยนคำถาม yes/no เป็นคำถามทางอ้อมด้วย whether และเรียงเป็น Subject + Verb (she submitted)',
        distractorExplanations: {
          B: 'ยังคงสลับ did ไว้หน้าประธานแบบคำถามตรงซึ่งผิด',
          C: 'ใช้ that กับคำถามไม่ได้ และยังสลับ did หน้าประธาน',
          D: 'did ใช้คู่กับ V2 (submitted) ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดแสดงความหมายของประโยค "I heard that she resigned." ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'that เป็น Complementizer นำหน้ากรรมของ heard' },
          { id: 'B', text: 'that เป็น Relative Pronoun ขยาย I' },
          { id: 'C', text: 'that เป็น Determiner ขยาย she' },
          { id: 'D', text: 'that เป็น Adverb ขยาย resigned' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'that นำหน้าอนุประโยค she resigned เพื่อทำหน้าที่เป็นกรรมของ heard จึงเป็น Complementizer',
        distractorExplanations: {
          B: 'that ไม่ได้แทนคำนามใด ๆ และไม่ได้ขยาย I',
          C: 'Determiner ไม่สามารถวางหน้า Pronoun อย่าง she ได้',
          D: 'that ไม่ได้ขยายกริยา resigned',
        },
      },
    ],
    summary: [
      'Complementizer (Comp) ได้แก่ that, whether, if ทำหน้าที่นำหน้าอนุประโยคเติมเต็ม (CP)',
      'that ใช้กับข้อความบอกเล่า ส่วน whether/if ใช้กับความไม่แน่นอนหรือคำถามทางอ้อม',
      'ใช้ whether เท่านั้นในตำแหน่งประธานต้นประโยค หลัง Preposition และหน้า or not / to-infinitive',
    ],
    summaryEn: 'Complementizers (that, whether, if) introduce subordinate complement clauses (CP); whether is required in subject position, after prepositions, and before or not or to-infinitives.',
    relatedLessons: ['A-M01-L01', 'A-M01-L08', 'A-M03-L01'],
    nextLessonId: 'A-M01-L05',
  }),

  // =========================================================================
  // A-M01-L05: Infinitive Marker
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L05',
    titleEn: 'Infinitive Marker (to study vs to school)',
    titleTh: 'ตัวชี้รูปกริยาไม่แท้ (Infinitive Marker: to study เทียบกับ to school)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L01', 'A-M01-L03'],
    objectives: [
      {
        th: 'แยกแยะคำว่า "to" ที่เป็น Infinitive Marker (Inf) ออกจาก "to" ที่เป็น Preposition (P) ได้อย่างแม่นยำ',
        en: 'Distinguish the infinitive marker "to" (Inf) from the preposition "to" (P).',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายเหตุผลทางวากยสัมพันธ์ที่กำหนดรูปคำตามหลัง "to" (V-base vs Noun/V-ing) ได้',
        en: 'Explain the syntactic constraints determining whether "to" is followed by a base verb or a noun/gerund.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้รูปกริยา V-base หรือ Gerund (V-ing) หลังสำนวนที่มี "to" (เช่น look forward to, be used to) ได้ถูกต้อง',
        en: 'Choose accurately between base verbs and gerunds after expressions containing "to" (e.g., look forward to, be used to).',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Infinitive Marker (ตัวย่อ Inf) คือ Function Word "to" ที่วางหน้ากริยารูปฐาน (Base Form) เพื่อสร้าง To-infinitive Phrase (เช่น to study, to understand) ซึ่งต่างจาก Preposition "to" (P) ที่ต้องตามด้วยนามวลี (NP) หรือ Gerund (V-ing) เพื่อบอกทิศทางหรือผู้รับ (เช่น to school, to studying)',
      en: 'The infinitive marker "to" (Inf) is a function word preceding a base verb to form a to-infinitive (e.g., to study), distinct from the preposition "to" (P) which takes a noun phrase or gerund complement (e.g., to school).',
      altNoteTh: 'ในทฤษฎีวากยสัมพันธ์เชิงกำเนิด (Generative Syntax) มักจัด Infinitive "to" อยู่ในตำแหน่ง T (Tense/Inflection head ที่เป็น [-finite]) แต่ในระบบการสอนใช้ป้ายกำกับ Inf เพื่อแยกจาก Preposition P อย่างชัดเจน',
    },
    concepts: [
      {
        headingTh: '1. เกณฑ์แยก Infinitive Marker (to + V-base) vs Preposition (to + NP)',
        explanationTh: 'วิธีทดสอบที่เร็วที่สุดคือดูคำที่ตามหลัง "to": หากตามด้วยกริยารูปฐาน (เช่น to study, to go) คำว่า to คือ Infinitive Marker (Inf) แต่หากตามด้วยคำนาม สรรพนาม หรือ V-ing ที่ทำหน้าที่นาม (เช่น to school, to me, to swimming) คำว่า to คือ Preposition (P) เสมอ',
        whyItMattersTh: 'ช่วยป้องกันข้อผิดพลาดที่พบบ่อยที่สุดในข้อสอบระดับมัธยมปลาย คือการใช้ V-base หลังสำนวนที่ "to" เป็น Preposition เช่น look forward to seeing (ไม่ใช่ see)',
      },
      {
        headingTh: '2. โครงสร้างย่อยของ To-infinitive และโครงสร้างเทียบเคียง',
        explanationTh: 'To-infinitive (Inf + V) สามารถทำหน้าที่เป็นได้ทั้งกรรมของกริยา (want to study), ประธาน (To err is human), ส่วนขยายนาม (a plan to travel) หรือบอกวัตถุประสงค์ (came to help) ขณะที่ PP ที่ขึ้นต้นด้วย to (to school) จะทำหน้าที่บอกทิศทาง/เป้าหมายของกริยาเคลื่อนที่หรือผู้รับ',
        whyItMattersTh: 'ทำให้สามารถวาดโครงสร้างวลีได้อย่างถูกต้องว่า [VP [Inf to] [V study]] ต่างจาก [PP [P to] [NP [N school]]]',
      },
    ],
    rules: [
      {
        ruleTh: 'Infinitive Marker "to" (Inf) ต้องตามด้วยกริยารูปฐาน (Base Verb / V1 ไม่ผัน -s, -ed, -ing) เสมอ',
        scopeTh: 'ใช้ในโครงสร้าง To-infinitive (want to study, try to explain)',
      },
      {
        ruleTh: 'Preposition "to" (P) ต้องตามด้วย Noun Phrase (NP) หรือ Gerund (V-ing) เสมอ ห้ามตามด้วยกริยาไม่ผันในฐานะกรรม',
        scopeTh: 'ใช้หลังกริยาบอกทิศทาง (go to school) และสำนวนเฉพาะ (look forward to, be used to, object to, be committed to)',
      },
    ],
    patterns: [
      {
        formula: '[VP [Inf to] + V-base]  vs  [PP [P to] + NP / V-ing]',
        symbols: [
          { symbol: 'Inf', meaningTh: 'ตัวชี้รูปกริยาไม่แท้ (Infinitive Marker)' },
          { symbol: 'P', meaningTh: 'คำบุพบท (Preposition)' },
          { symbol: 'V-base', meaningTh: 'กริยารูปฐานไม่ผัน' },
        ],
        usageNoteTh: 'หากลองแทนที่สิ่งที่ตามหลัง to ด้วยคำว่า "it" หรือ "something" ได้ แสดงว่า to ตัวนั้นเป็น Preposition (จึงต้องตามด้วย N/V-ing)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Students want to study abroad.',
        translationTh: 'นักเรียนต้องการไปเรียนต่อต่างประเทศ',
        analysisTh: 'to ตามด้วยกริยารูปฐาน study จึงเป็น Infinitive Marker (Inf)',
        tokens: [
          { text: 'Students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'want', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive Marker' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาไม่แท้รูปฐาน' },
          { text: 'abroad', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb บอกสถานที่' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Students walk to school daily.',
        translationTh: 'นักเรียนเดินไปโรงเรียนทุกวัน',
        analysisTh: 'to ตามด้วยคำนาม school เพื่อบอกทิศทาง จึงเป็น Preposition (P)',
        tokens: [
          { text: 'Students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'walk', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition บอกทิศทาง' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
          { text: 'daily', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb บอกความถี่' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She looks forward to meeting her mentor.',
        translationTh: 'เธอตั้งตารอที่จะได้พบอาจารย์ที่ปรึกษาของเธอ',
        analysisTh: 'to ในสำนวน look forward to เป็น Preposition (P) จึงตามด้วย Gerund phrase (meeting her mentor)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'looks', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'forward', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'Adverb ในสำนวน' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition (ไม่ใช่ Inf)' },
          { text: 'meeting', wordClass: 'V', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Gerund ทำหน้าที่กรรมของบุพบท' },
          { text: 'her', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive Determiner' },
          { text: 'mentor', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ meeting' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He used to live near the station.',
        translationTh: 'เขาเคยอาศัยอยู่ใกล้สถานี',
        analysisTh: 'used to (เคยทำในอดีต) มี to เป็น Infinitive Marker ตามด้วยกริยารูปฐาน live',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'used', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาในโครงสร้างอดีต' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive Marker' },
          { text: 'live', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'near', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'station', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Researchers are committed to improving public health.',
        translationTh: 'นักวิจัยมุ่งมั่นที่จะพัฒนาสาธารณสุข',
        analysisTh: 'be committed to มี to เป็น Preposition จึงต้องตามด้วย Gerund (improving)',
        tokens: [
          { text: 'Researchers', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'committed', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Adjective' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'improving', wordClass: 'V', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Gerund (กรรมของ to)' },
          { text: 'public', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'health', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ improving' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างวลีของ Infinitive Marker (to study) ใน VP',
      sentence: 'Students want to study abroad.',
      translationTh: 'นักเรียนต้องการไปเรียนต่อต่างประเทศ',
      bracketNotation: '[S [NP [N Students]] [VP [V want] [VP [Inf to] [V study] [AdvP [Adv abroad]]]]]',
    },
    comparisons: [
      {
        structureA: 'used to + V-base (Infinitive Marker)',
        structureB: 'be used to + NP / V-ing (Preposition)',
        differenceTh: 'used to + V-base แปลว่า "เคยทำในอดีต" โดย to เป็น Infinitive Marker ส่วน be/get used to + N/V-ing แปลว่า "คุ้นเคยกับ" โดย to เป็น Preposition',
        exampleA: 'I used to wake up at 5 a.m.',
        exampleB: 'I am used to waking up at 5 a.m.',
      },
    ],
    exceptions: [
      {
        titleTh: 'การละ Infinitive Marker "to" (Bare Infinitive) และ Split Infinitive',
        detailTh: 'หลัง Modal (can, must) และกริยาอย่าง let, make, help มักละ to (Bare Infinitive) ส่วนการแทรก Adverb ระหว่าง to กับ V-base (Split Infinitive เช่น to boldly go) เป็นที่ยอมรับในภาษาอังกฤษสมัยใหม่หากช่วยเพิ่มความชัดเจน',
        registerNoteTh: 'ในงานเขียนวิชาการที่เคร่งครัดมากบางแห่งอาจเลี่ยง Split Infinitive แต่ไม่ถือว่าผิดไวยากรณ์',
        example: 'She made him apologize. / We plan to carefully review the results.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I look forward to meet you next week.',
        corrected: 'I look forward to meeting you next week.',
        whyTh: 'to ในสำนวน look forward to เป็น Preposition ไม่ใช่ Infinitive Marker จึงต้องตามด้วย V-ing (meeting)',
      },
      {
        incorrect: 'She is used to live in a big city.',
        corrected: 'She is used to living in a big city.',
        whyTh: 'เมื่อมี be/get นำหน้า (be used to) คำว่า to เป็น Preposition ต้องตามด้วย N หรือ V-ing',
      },
      {
        incorrect: 'He decided to studies medicine.',
        corrected: 'He decided to study medicine.',
        whyTh: 'หลัง Infinitive Marker "to" ต้องใช้กริยารูปฐาน (study) ห้ามเติม -s/-ed/-ing',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำว่า "to" ในประโยค "They drove to Chiang Mai." เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Preposition (P)' },
          { id: 'B', text: 'Infinitive Marker (Inf)' },
          { id: 'C', text: 'Particle (Prt)' },
          { id: 'D', text: 'Complementizer (Comp)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'to ตามด้วยชื่อเฉพาะสถานที่ (Chiang Mai) เพื่อบอกปลายทาง จึงเป็น Preposition',
        hints: ['ดูคำที่ตามหลัง to ว่าเป็นคำนามหรือกริยา'],
      },
      {
        promptTh: 'คำว่า "to" ในประโยค "They plan to visit Chiang Mai." เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Infinitive Marker (Inf)' },
          { id: 'B', text: 'Preposition (P)' },
          { id: 'C', text: 'Auxiliary (Aux)' },
          { id: 'D', text: 'Adverb (Adv)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'to ตามด้วยกริยารูปฐาน visit จึงเป็น Infinitive Marker (Inf)',
        hints: ['visit เป็นกริยารูปฐาน'],
      },
      {
        promptTh: 'เติมรูปคำที่ถูกต้อง: "We are looking forward to ____ (see) your presentation."',
        acceptedAnswers: ['seeing'],
        explanationTh: 'to ใน look forward to เป็น Preposition จึงต้องตามด้วย Gerund (seeing)',
        hints: ['look forward to + something / V-ing'],
      },
      {
        promptTh: 'ข้อใดใช้ "to" เป็น Preposition?',
        options: [
          { id: 'A', text: 'She prefers to work alone.' },
          { id: 'B', text: 'He objected to paying the extra fee.' },
          { id: 'C', text: 'We hope to finish early.' },
          { id: 'D', text: 'It is important to read daily.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'object to มี to เป็น Preposition จึงตามด้วย Gerund (paying)',
        hints: ['มองหาข้อที่หลัง to เป็น V-ing หรือคำนาม'],
      },
      {
        promptTh: 'ประโยคใดใช้โครงสร้าง "used to" ได้ถูกต้องตามความหมาย "เคยทำในอดีต"?',
        options: [
          { id: 'A', text: 'He used to playing football after school.' },
          { id: 'B', text: 'He used to play football after school.' },
          { id: 'C', text: 'He is used to play football after school.' },
          { id: 'D', text: 'He use to played football after school.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'used to + V-base (play) แปลว่าเคยทำในอดีต โดยมี to เป็น Infinitive Marker',
        hints: ['ความหมาย "เคยทำ" ไม่มี verb to be นำหน้า และตามด้วย V-base'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She is accustomed to drive in heavy traffic.' },
          { id: 'B', text: 'She is accustomed to driving in heavy traffic.' },
          { id: 'C', text: 'She is accustomed to drove in heavy traffic.' },
          { id: 'D', text: 'She is accustomed driving in heavy traffic.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'be accustomed to มี to เป็น Preposition จึงต้องตามด้วย Gerund (driving)',
      },
      {
        promptTh: 'ในประโยค "I went to the store to buy milk." คำว่า "to" ตัวแรกและตัวที่สองคือชนิดคำใดตามลำดับ?',
        options: [
          { id: 'A', text: 'Preposition / Infinitive Marker' },
          { id: 'B', text: 'Infinitive Marker / Preposition' },
          { id: 'C', text: 'Preposition / Preposition' },
          { id: 'D', text: 'Infinitive Marker / Infinitive Marker' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'to the store มี NP ตามหลังจึงเป็น Preposition ส่วน to buy มี V-base ตามหลังจึงเป็น Infinitive Marker',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "In addition to ____ (write) reports, she manages the budget."',
        acceptedAnswers: ['writing'],
        explanationTh: 'in addition to มี to เป็น Preposition จึงต้องตามด้วย Gerund (writing)',
      },
      {
        promptTh: 'ข้อใด "to" เป็น Infinitive Marker ทั้งสองตำแหน่ง?',
        options: [
          { id: 'A', text: 'She tried to persuade him to stay.' },
          { id: 'B', text: 'He walked to the desk to sign.' },
          { id: 'C', text: 'They objected to moving to Bangkok.' },
          { id: 'D', text: 'I am used to waking up to alarms.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้ง to persuade และ to stay ต่างตามด้วยกริยารูปฐาน จึงเป็น Infinitive Marker ทั้งคู่',
      },
      {
        promptTh: 'เหตุใดคำว่า "to" ใน "dedicated to helping others" จึงเป็น Preposition?',
        options: [
          { id: 'A', text: 'เพราะตามด้วย Gerund (helping) ซึ่งทำหน้าที่เหมือนคำนาม' },
          { id: 'B', text: 'เพราะตามด้วยกริยารูปฐาน' },
          { id: 'C', text: 'เพราะวางอยู่หน้าประโยค' },
          { id: 'D', text: 'เพราะเป็น Modal Auxiliary' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Preposition สามารถรับ Noun Phrase หรือ Gerund (V-ing) เป็นกรรมได้',
      },
      {
        promptTh: 'ข้อใดใช้รูปกริยาหลัง "to" ผิดพลาด?',
        options: [
          { id: 'A', text: 'We aim to reduce plastic waste.' },
          { id: 'B', text: 'The team is committed to reduce plastic waste.' },
          { id: 'C', text: 'They promised to reduce plastic waste.' },
          { id: 'D', text: 'It is wise to reduce plastic waste.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'be committed to ต้องตามด้วย V-ing (reducing) เพราะ to เป็น Preposition',
      },
    ],
    assessment: [
      {
        promptTh: 'การทดสอบใดช่วยยืนยันได้แม่นยำว่า "to" ในสำนวน "contribute to" เป็น Preposition ไม่ใช่ Infinitive Marker?',
        options: [
          { id: 'A', text: 'สามารถแทนที่ส่วนหลัง to ด้วยคำนามหรือสรรพนามได้ เช่น contribute to success / it' },
          { id: 'B', text: 'สามารถเติม -ed ที่คำว่า to ได้' },
          { id: 'C', text: 'สามารถสลับ to ไปไว้หน้าประธานได้' },
          { id: 'D', text: 'สามารถตัดคำว่า to ทิ้งได้เสมอ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หากหลัง to วางคำนาม/สรรพนามได้ (contribute to the project) แสดงว่า to เป็น Preposition จึงต้องใช้ V-ing เมื่อเป็นกริยา',
        distractorExplanations: {
          B: 'to ไม่มีการผันรูป',
          C: 'ไม่ช่วยแยกหน้าที่ของ to',
          D: 'ห้ามตัด Preposition to ทิ้ง',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องตามหลักไวยากรณ์ทั้งหมด?',
        options: [
          { id: 'A', text: 'Before moving here, he was not used to commuting by train.' },
          { id: 'B', text: 'Before moving here, he was not used to commute by train.' },
          { id: 'C', text: 'Before moving here, he did not used to commuting by train.' },
          { id: 'D', text: 'Before moving here, he was not use to commute by train.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'was not used to + V-ing (commuting) แปลว่า "ไม่คุ้นเคยกับการเดินทางโดยรถไฟ"',
        distractorExplanations: {
          B: 'หลัง be used to ต้องเป็น V-ing',
          C: 'did not used to ผิดทั้งรูป did+V1 และ used to+V-ing',
          D: 'ขาด -d ที่ used และต้องใช้ commuting',
        },
      },
      {
        promptTh: 'ในประโยค "The key to solving this problem is patience." คำว่า "to" และ "solving" คืออะไรตามลำดับ?',
        options: [
          { id: 'A', text: 'Preposition / Gerund' },
          { id: 'B', text: 'Infinitive Marker / Main Verb' },
          { id: 'C', text: 'Particle / Adjective' },
          { id: 'D', text: 'Preposition / Base Verb' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'สำนวน the key to ใช้ Preposition to จึงตามด้วย Gerund (solving)',
        distractorExplanations: {
          B: 'solving ไม่ใช่กริยารูปฐาน จึงไม่ใช่ Infinitive Marker',
          C: 'to ไม่ใช่ Particle ในที่นี้',
          D: 'solving เป็นรูป -ing (Gerund) ไม่ใช่ Base Verb',
        },
      },
      {
        promptTh: 'ข้อใดมี Infinitive Marker "to" ทำหน้าที่บอกวัตถุประสงค์ (Infinitive of Purpose)?',
        options: [
          { id: 'A', text: 'She stayed late to finish the report.' },
          { id: 'B', text: 'She drove to the office.' },
          { id: 'C', text: 'She confessed to breaking the vase.' },
          { id: 'D', text: 'She gave the key to her brother.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'to finish แปลว่า "เพื่อที่จะทำรายงานให้เสร็จ" เป็น Infinitive Marker + V-base',
        distractorExplanations: {
          B: 'to the office เป็น PP บอกปลายทาง',
          C: 'confess to + V-ing เป็น Preposition',
          D: 'to her brother เป็น PP บอกผู้รับ',
        },
      },
      {
        promptTh: 'ประโยคใดใช้โครงสร้าง Parallelism ของ To-infinitive ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'We need to analyze the data and to present the findings.' },
          { id: 'B', text: 'We need to analyze the data and presenting the findings.' },
          { id: 'C', text: 'We need analyzing the data and to present the findings.' },
          { id: 'D', text: 'We need to analyzing the data and to present the findings.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้งสองส่วนเป็น To-infinitive (to analyze ... and (to) present ...) ที่คู่ขนานกัน',
        distractorExplanations: {
          B: 'ไม่คู่ขนานระหว่าง to analyze กับ presenting',
          C: 'need ในความหมายจำเป็นต้องใช้ to-infinitive และไม่คู่ขนาน',
          D: 'ห้ามใช้ to + V-ing ในโครงสร้าง Infinitive Marker',
        },
      },
      {
        promptTh: 'วลีใดต่อไปนี้จัดเป็น [PP [P to] [NP ...]] ไม่ใช่ [VP [Inf to] [V ...]]?',
        options: [
          { id: 'A', text: 'to the university' },
          { id: 'B', text: 'to understand clearly' },
          { id: 'C', text: 'to write a thesis' },
          { id: 'D', text: 'to verify the source' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'to the university มี NP (the university) เป็นกรรมของ Preposition to จึงเป็น Prepositional Phrase (PP)',
        distractorExplanations: {
          B: 'understand เป็นกริยารูปฐาน',
          C: 'write เป็นกริยารูปฐาน',
          D: 'verify เป็นกริยารูปฐาน',
        },
      },
    ],
    summary: [
      'Infinitive Marker "to" (Inf) ตามด้วยกริยารูปฐาน (V-base) เช่น to study, to help',
      'Preposition "to" (P) ตามด้วยคำนาม (NP) หรือ Gerund (V-ing) เช่น to school, look forward to seeing',
      'แยก used to + V-base (เคยทำ) ออกจาก be used to + N/V-ing (คุ้นเคยกับ) ให้แม่นยำ',
    ],
    summaryEn: 'The infinitive marker "to" (Inf) takes a base verb (to study), whereas the preposition "to" (P) takes a noun phrase or gerund (to school, look forward to seeing).',
    relatedLessons: ['A-M01-L03', 'A-M01-L06', 'A-M04-L01'],
    nextLessonId: 'A-M01-L06',
  }),

  // =========================================================================
  // A-M01-L06: Grammatical Particles
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L06',
    titleEn: 'Grammatical Particles (Phrasal Verbs vs Prepositions)',
    titleTh: 'อนุภาคทางไวยากรณ์ (Grammatical Particles: give up, turn off เทียบกับ Preposition)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L03', 'A-M01-L05'],
    objectives: [
      {
        th: 'อธิบายความหมายและหน้าที่ของ Grammatical Particle (Prt) ใน Phrasal Verb (เช่น give up, turn off) ได้',
        en: 'Explain the function of grammatical particles (Prt) in phrasal verbs such as give up and turn off.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้การทดสอบการย้ายตำแหน่งกรรม (Particle Movement) แยก Particle ออกจาก Preposition ได้',
        en: 'Use particle movement tests to distinguish a particle (Prt) from a preposition (P).',
        bloom: 'analysis',
      },
      {
        th: 'วางตำแหน่งกรรมที่เป็น Noun Phrase และ Pronoun ในประโยคที่มี Phrasal Verb ได้อย่างถูกต้อง',
        en: 'Place noun phrase and pronoun objects accurately with separable phrasal verbs.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Grammatical Particle (ตัวย่อ Prt) คือ Function Word ที่จับคู่กับกริยาหลักเพื่อสร้าง Phrasal Verb โดยมักทำให้ความหมายเปลี่ยนไปจากกริยาเดิม (เช่น give up = ยอมแพ้, turn off = ปิด) ซึ่งแตกต่างจาก Preposition (P) ที่ทำหน้าที่เป็นหัวของบุพบทวลี (PP) และจับคู่กับคำนามที่ตามหลัง',
      en: 'A grammatical particle (Prt) is a function word that combines with a verb to form a phrasal verb with idiomatic or aspectual meaning (e.g., give up, turn off), unlike a preposition (P) which heads a prepositional phrase.',
      altNoteTh: 'คำรูปเดียวกันอย่าง up, off, out, in, on สามารถเป็นได้ทั้ง Particle (turn off the light) และ Preposition (jump off the wall) ขึ้นอยู่กับว่ายึดติดกับกริยาหรือยึดติดกับนามวลี',
    },
    concepts: [
      {
        headingTh: '1. เกณฑ์การแยก Particle (Prt) ออกจาก Preposition (P)',
        explanationTh: 'การทดสอบที่ชัดเจนที่สุดคือ "การย้ายตำแหน่ง" (Particle Shift): ใน "She turned off the light." เราสามารถย้าย off ไปหลังกรรมเป็น "She turned the light off." ได้ และเมื่อกรรมเป็นสรรพนาม ต้องวางไว้ตรงกลางเสมอ ("She turned it off." ไม่ใช่ *"She turned off it.") แต่ถ้าเป็น Preposition เช่น "She ran up the hill." เราไม่สามารถย้าย up ไปหลัง the hill ได้ (*"She ran the hill up." ผิด)',
        whyItMattersTh: 'ช่วยให้รู้ว่าคำอย่าง off/up ตัวไหนเป็นส่วนหนึ่งของกริยา (Phrasal Verb) และตัวไหนเป็นบุพบทนำหน้าสถานที่',
      },
      {
        headingTh: '2. ความสัมพันธ์เชิงความหมาย (Idiomatic Meaning)',
        explanationTh: 'Particle มักเปลี่ยนความหมายของกริยาหลักไปจากความหมายตรงตัว เช่น give (ให้) + up (ขึ้น) = ยอมแพ้/เลิก, put (วาง) + off (ออก) = เลื่อนออกไป ขณะที่ Preposition มักรักษาความหมายเชิงพื้นที่หรือทิศทางตามตัวอักษร เช่น walk up the stairs (เดินขึ้นบันได)',
        whyItMattersTh: 'ในข้อสอบ Reading การมองออกว่า Verb + Particle เป็นหน่วยความหมายเดียวกันจะช่วยให้แปลประโยคไม่ผิดพลาด',
      },
    ],
    rules: [
      {
        ruleTh: 'Separable Phrasal Verb (V + Prt) สามารถวางกรรมที่เป็น Noun Phrase ไว้หลัง Particle หรือคั่นกลางระหว่าง V กับ Prt ก็ได้ (turn off the TV / turn the TV off)',
        scopeTh: 'ใช้กับสกรรมกริยาวลีที่แยกได้ (เช่น turn off, pick up, put off)',
      },
      {
        ruleTh: 'หากกรรมของ Separable Phrasal Verb เป็นคำสรรพนาม (it, them, him, her) ต้องวางสรรพนามคั่นกลางระหว่าง Verb กับ Particle เสมอ (turn it off)',
        scopeTh: 'กฎบังคับสำหรับกรรมสรรพนามใน Separable Phrasal Verb',
      },
      {
        ruleTh: 'Preposition (P) ห้ามย้ายไปวางหลังกรรมเด็ดขาด (ยกเว้นโครงสร้างคำถามหรือ Relative Clause) และหากกรรมเป็นสรรพนามก็ยังคงวางหลัง Preposition (look at it)',
        scopeTh: 'ใช้กับ Prepositional Verb (look at, listen to, depend on)',
      },
    ],
    patterns: [
      {
        formula: 'V + Prt + NP  <=>  V + NP + Prt  |  V + Pron + Prt (บังคับ)',
        symbols: [
          { symbol: 'V', meaningTh: 'กริยาหลัก' },
          { symbol: 'Prt', meaningTh: 'อนุภาค (Particle)' },
          { symbol: 'Pron', meaningTh: 'สรรพนามกรรม (it, them)' },
        ],
        usageNoteTh: 'จำง่ายๆ ว่า Pronoun สั้นและเบา จึงต้องแทรกกลางระหว่าง Verb กับ Particle เสมอ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Never give up.',
        translationTh: 'อย่ายอมแพ้เด็ดขาด',
        analysisTh: 'up เป็น Intransitive Particle ที่รวมกับ give เป็นความหมายใหม่ว่า "ยอมแพ้"',
        tokens: [
          { text: 'Never', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb ปฏิเสธ' },
          { text: 'give', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'up', wordClass: 'Prt', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Grammatical Particle' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Please turn off the lights.',
        translationTh: 'กรุณาปิดไฟด้วย',
        analysisTh: 'off เป็น Particle ใน Phrasal Verb "turn off" (สามารถพูดว่า turn the lights off ได้)',
        tokens: [
          { text: 'Please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'Politeness adverb' },
          { text: 'turn', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'off', wordClass: 'Prt', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Particle (ย้ายหลัง the lights ได้)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'lights', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She turned it off immediately.',
        translationTh: 'เธอปิดมันทันที',
        analysisTh: 'เมื่อกรรมเป็นสรรพนาม it ต้องวางคั่นกลางระหว่าง turned กับ Particle off',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'turned', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'it', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'สรรพนามกรรมคั่นกลาง' },
          { text: 'off', wordClass: 'Prt', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Particle' },
          { text: 'immediately', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The cat jumped off the roof.',
        translationTh: 'แมวกระโดดลงจากหลังคา',
        analysisTh: 'off ในประโยคนี้เป็น Preposition (P) นำหน้า NP the roof เพื่อบอกทิศทาง (ไม่สามารถพูดว่า *jumped the roof off)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'cat', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'jumped', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'off', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition บอกทิศทาง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'roof', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The manager put off the urgent meeting until Monday.',
        translationTh: 'ผู้จัดการเลื่อนการประชุมเร่งด่วนออกไปจนถึงวันจันทร์',
        analysisTh: 'put off เป็น Separable Phrasal Verb (เลื่อนออกไป) โดย off เป็น Particle ส่วน until เป็น Preposition',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'manager', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'put', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'off', wordClass: 'Prt', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Particle' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'urgent', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'meeting', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'until', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'Monday', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง VP ที่มี Verb + Particle (turn off) แตกต่างจาก PP',
      sentence: 'Please turn off the lights.',
      translationTh: 'กรุณาปิดไฟด้วย',
      bracketNotation: '[S [AdvP [Adv Please]] [VP [V turn] [Prt off] [NP [Det the] [N lights]]]]',
    },
    comparisons: [
      {
        structureA: 'Verb + Particle (Phrasal Verb)',
        structureB: 'Verb + Prepositional Phrase (V + PP)',
        differenceTh: 'Particle ยึดติดกับกริยาและย้ายไปหลังกรรมได้ (turn the TV off / turn it off) ส่วน Preposition ยึดติดกับนามวลีใน PP และย้ายไปหลังกรรมไม่ได้ (look at it)',
        exampleA: 'She turned the radio off. / She turned it off.',
        exampleB: 'She looked at the painting. / She looked at it.',
      },
    ],
    exceptions: [
      {
        titleTh: 'Inseparable Phrasal Verbs และ Three-word Phrasal Verbs',
        detailTh: 'กริยาวลีบางกลุ่มมีคำที่เป็น Preposition ผสมอยู่จึงแยกไม่ได้ เช่น look after (ดูแล), run into (พบโดยบังเอิญ) และแบบ 3 คำ เช่น look forward to, put up with ซึ่งต้องวางกรรมไว้ท้ายสุดเสมอแม้จะเป็นสรรพนาม (look after it)',
        registerNoteTh: 'ในพจนานุกรมมักระบุไว้ด้วยสัญลักษณ์ [separable] หรือ [inseparable]',
        example: 'She looks after her brother. / She looks after him.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The music is too loud; please turn off it.',
        corrected: 'The music is too loud; please turn it off.',
        whyTh: 'เมื่อกรรมของ Separable Phrasal Verb เป็นสรรพนาม (it, them) ต้องวางไว้ระหว่าง Verb กับ Particle เสมอ',
      },
      {
        incorrect: 'He climbed the stairs up quickly.',
        corrected: 'He climbed up the stairs quickly.',
        whyTh: 'up ใน climbed up the stairs เป็น Preposition ไม่ใช่ Particle จึงห้ามย้ายไปหลังกรรม the stairs',
      },
      {
        incorrect: 'She picked up them from the floor.',
        corrected: 'She picked them up from the floor.',
        whyTh: 'pick up เป็น Separable Phrasal Verb เมื่อใช้กรรมสรรพนาม them ต้องคั่นกลางเป็น picked them up',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำว่า "up" ในประโยค "Don’t give up your dream." เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Grammatical Particle (Prt)' },
          { id: 'B', text: 'Preposition (P)' },
          { id: 'C', text: 'Noun (N)' },
          { id: 'D', text: 'Determiner (Det)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'give up เป็น Phrasal Verb แปลว่า ยอมแพ้/ละทิ้ง โดย up เป็น Particle (สามารถพูดว่า give your dream up ได้)',
        hints: ['ดูว่า up เปลี่ยนความหมายของ give และย้ายไปหลังกรรมได้หรือไม่'],
      },
      {
        promptTh: 'ข้อใดวางตำแหน่งกรรมสรรพนามได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Please put off it until tomorrow.' },
          { id: 'B', text: 'Please put it off until tomorrow.' },
          { id: 'C', text: 'Please it put off until tomorrow.' },
          { id: 'D', text: 'Please off put it until tomorrow.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'put off เป็น Separable Phrasal Verb จึงต้องวางสรรพนาม it คั่นกลางเป็น put it off',
        hints: ['กรรมที่เป็น Pronoun ต้องอยู่ระหว่าง Verb กับ Particle'],
      },
      {
        promptTh: 'ในประโยค "He walked up the hill." คำว่า "up" เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Preposition (P)' },
          { id: 'B', text: 'Particle (Prt)' },
          { id: 'C', text: 'Modal (Modal)' },
          { id: 'D', text: 'Conjunction (Conj)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'up บอกทิศทางขึ้นเขาและนำหน้านามวลี the hill โดยไม่สามารถย้ายเป็น *walked the hill up จึงเป็น Preposition',
        hints: ['ลองทดสอบย้ายคำว่า up ไปไว้หลัง the hill ดูว่าถูกไวยากรณ์หรือไม่'],
      },
      {
        promptTh: 'แก้ไขประโยคให้ถูกต้อง: "I forgot to turn off them before leaving." (พิมพ์เฉพาะวลีกริยา+กรรม+อนุภาค 3 คำ)',
        acceptedAnswers: ['turn them off'],
        explanationTh: 'กรรมสรรพนาม them ต้องวางคั่นกลางระหว่าง turn และ off',
        hints: ['สลับตำแหน่ง them กับ off'],
      },
      {
        promptTh: 'ข้อใดสามารถย้ายตำแหน่งคำที่ขีดเส้นใต้ไปไว้หลังกรรมได้?',
        options: [
          { id: 'A', text: 'She looked *at* the painting.' },
          { id: 'B', text: 'She picked *up* the package.' },
          { id: 'C', text: 'She depended *on* her friends.' },
          { id: 'D', text: 'She jumped *over* the fence.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'picked up เป็น Phrasal Verb ที่ up เป็น Particle จึงย้ายเป็น She picked the package up ได้',
        hints: ['ข้ออื่น ๆ เป็น Preposition ที่ยึดติดกับคำนามหลังมัน'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ในคู่ประโยคต่อไปนี้ ข้อใดคำว่า "off" เป็น Particle (Prt)?',
        options: [
          { id: 'A', text: 'The workers called off the strike.' },
          { id: 'B', text: 'The cup fell off the table.' },
          { id: 'C', text: 'Keep off the grass.' },
          { id: 'D', text: 'He stepped off the bus.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'called off แปลว่า "ยกเลิก" เป็น Phrasal Verb ที่แยกได้ (called the strike off) ส่วนข้อ B-D เป็น Preposition บอกตำแหน่ง/ทิศทาง',
      },
      {
        promptTh: 'ประโยคใดใช้ Inseparable Prepositional Verb ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Who will look after the dog?' },
          { id: 'B', text: 'Who will look the dog after?' },
          { id: 'C', text: 'Who will look it after?' },
          { id: 'D', text: 'Who will after look the dog?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'look after (ดูแล) แยกไม่ได้ จึงต้องวางกรรมไว้หลัง after เสมอ',
      },
      {
        promptTh: 'เติมคำให้สมบูรณ์: "This jacket is warm; don’t take ____ (it / off) yet." (พิมพ์ 2 คำต่อจาก take)',
        acceptedAnswers: ['it off'],
        explanationTh: 'take off เป็น Separable Phrasal Verb เมื่อกรรมเป็นสรรพนาม it ต้องใช้ take it off',
      },
      {
        promptTh: 'ข้อใดแสดงความแตกต่างระหว่าง "run up a bill" (ก่อหนี้) กับ "run up a hill" (วิ่งขึ้นเขา)?',
        options: [
          { id: 'A', text: 'อันแรก up เป็น Particle (สร้างความหมายใหม่) อันหลัง up เป็น Preposition (บอกทิศทาง)' },
          { id: 'B', text: 'อันแรก up เป็น Preposition อันหลัง up เป็น Particle' },
          { id: 'C', text: 'ทั้งคู่เป็น Preposition' },
          { id: 'D', text: 'ทั้งคู่เป็น Particle' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'run up a bill มีความหมายเชิงสำนวนว่าก่อหนี้สะสม (สามารถพูดว่า run a bill up ได้) ส่วน run up a hill บอกทิศทางขึ้นเขา (Preposition)',
      },
      {
        promptTh: 'ประโยคใดผิดหลักการวางตำแหน่ง Particle?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Please fill out this form.' },
          { id: 'B', text: 'Please fill this form out.' },
          { id: 'C', text: 'Please fill it out.' },
          { id: 'D', text: 'Please fill out it.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'ห้ามวางสรรพนาม it หลัง Particle out ใน Separable Phrasal Verb ต้องใช้ fill it out',
      },
      {
        promptTh: 'ข้อใดเป็นคำอธิบายที่ถูกต้องของ "turn down" ใน "She turned down the job offer."?',
        options: [
          { id: 'A', text: 'turn (V) + down (Prt) หมายถึง ปฏิเสธ' },
          { id: 'B', text: 'turn (V) + down (P) หมายถึง เลี้ยวลงไป' },
          { id: 'C', text: 'turn (Aux) + down (Adv)' },
          { id: 'D', text: 'turn (V) + down (Adj)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'turn down มีความหมายเชิงสำนวนว่า "ปฏิเสธ" โดยมี down เป็น Particle',
      },
    ],
    assessment: [
      {
        promptTh: 'เหตุใดประโยค "He looked up the word." จึงมีโครงสร้างวากยสัมพันธ์ต่างจาก "He looked up the chimney."?',
        options: [
          { id: 'A', text: 'ประโยคแรก up เป็น Particle ที่รวมกับ looked ส่วนประโยคหลัง up เป็น Preposition ที่รวมกับ the chimney' },
          { id: 'B', text: 'ประโยคแรก up เป็น Preposition ส่วนประโยคหลัง up เป็น Particle' },
          { id: 'C', text: 'ทั้งสองประโยค up เป็น Adverb เหมือนกัน' },
          { id: 'D', text: 'ทั้งสองประโยคสามารถย้าย up ไปท้ายประโยคได้' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'looked up the word (ค้นคำศัพท์) ย้ายเป็น looked the word up ได้ (up = Particle) ส่วน looked up the chimney (มองขึ้นไปในปล่องไฟ) ย้ายไม่ได้ (up = Preposition)',
        distractorExplanations: {
          B: 'สลับบทบาทกัน',
          C: 'up ใน chimney เป็น Preposition ที่ต้องมีกรรม',
          D: '*looked the chimney up ผิดไวยากรณ์',
        },
      },
      {
        promptTh: 'ข้อใดต่อไปนี้ใช้ Separable Phrasal Verb ได้ถูกต้องทุกประโยค?',
        options: [
          { id: 'A', text: 'Pick up the trash. / Pick the trash up. / Pick it up.' },
          { id: 'B', text: 'Pick up the trash. / Pick up it. / Pick the trash up.' },
          { id: 'C', text: 'Look after the baby. / Look the baby after. / Look her after.' },
          { id: 'D', text: 'Turn off the fan. / Turn it off. / Turn off it.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'pick up เป็น Separable Phrasal Verb ที่วาง NP ได้ทั้งหลังและกลาง และวาง Pronoun (it) ไว้ตรงกลาง',
        distractorExplanations: {
          B: 'Pick up it ผิดไวยากรณ์',
          C: 'look after แยกไม่ได้',
          D: 'Turn off it ผิดไวยากรณ์',
        },
      },
      {
        promptTh: 'หากกรรมของ Separable Phrasal Verb เป็นนามวลีที่ยาวมาก เช่น "the documents that the director signed yesterday" ควรวางตำแหน่งใดจึงจะสื่อสารชัดเจนที่สุด?',
        options: [
          { id: 'A', text: 'วาง Particle ไว้หน้า NP ยาวนั้น (hand in the documents that...)' },
          { id: 'B', text: 'วาง Particle ไว้ท้ายสุดหลังอนุประโยคยาวเสมอ' },
          { id: 'C', text: 'ตัด Particle ทิ้ง' },
          { id: 'D', text: 'ย้าย Particle ไปหน้าประธาน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ตามหลัก End-Weight เมื่อกรรมเป็น NP ยาวมาก ควรวาง Verb + Particle ติดกันไว้ก่อน แล้วตามด้วย NP ยาวเพื่อไม่ให้ผู้อ่านลืมว่า Particle คู่กับกริยาใด',
        distractorExplanations: {
          B: 'การทิ้ง Particle ไว้ไกลมากทำให้ประโยคอ่านยาก',
          C: 'การตัด Particle ทำให้ความหมายเปลี่ยนหรือผิด',
          D: 'ผิดโครงสร้างภาษาอังกฤษ',
        },
      },
      {
        promptTh: 'คำว่า "on" ในข้อใดเป็น Preposition (ไม่ใช่ Particle)?',
        options: [
          { id: 'A', text: 'Put on your coat.' },
          { id: 'B', text: 'Turn on the projector.' },
          { id: 'C', text: 'Sit on the chair.' },
          { id: 'D', text: 'Try on the shoes.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Sit on the chair บอกตำแหน่งบนเก้าอี้ และไม่สามารถย้ายเป็น *Sit the chair on ได้ จึงเป็น Preposition',
        distractorExplanations: {
          A: 'Put your coat on ได้ (Particle)',
          B: 'Turn the projector on ได้ (Particle)',
          D: 'Try the shoes on ได้ (Particle)',
        },
      },
      {
        promptTh: 'การทดสอบใดที่แสดงให้เห็นว่า "up the stairs" ใน "She ran up the stairs." เป็นกลุ่มคำเดียวกัน (Constituent)?',
        options: [
          { id: 'A', text: 'สามารถย้ายทั้งกลุ่มมาไว้หน้าประโยคเพื่อเน้นได้ เช่น "Up the stairs she ran."' },
          { id: 'B', text: 'สามารถย้ายคำว่า up ไปไว้หลัง the stairs ได้' },
          { id: 'C', text: 'สามารถแทนที่ up ด้วยคำนามได้' },
          { id: 'D', text: 'สามารถแทรกสรรพนามระหว่าง ran กับ up ได้' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'PP (up the stairs) เป็นหน่วยโครงสร้างเดียวกัน จึงย้ายทั้ง PP ไปข้างหน้าได้ (Preposing) ต่างจาก Particle ที่ต้องอยู่กับกริยา',
        distractorExplanations: {
          B: 'ทำไม่ได้สำหรับ Preposition',
          C: 'ทำไม่ได้',
          D: 'ทำไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดมีคำที่เป็น Grammatical Particle (Prt)?',
        options: [
          { id: 'A', text: 'We finally figured out the answer.' },
          { id: 'B', text: 'She walked out of the room.' },
          { id: 'C', text: 'He looked through the window.' },
          { id: 'D', text: 'The bird flew over the tree.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'figured out แปลว่า "คิดออก/แก้ปัญหาได้" โดย out เป็น Particle (สามารถพูดว่า figured the answer out ได้)',
        distractorExplanations: {
          B: 'out of เป็น Complex Preposition',
          C: 'through the window เป็น PP บอกทิศทาง',
          D: 'over the tree เป็น PP บอกทิศทาง',
        },
      },
    ],
    summary: [
      'Grammatical Particle (Prt) จับคู่กับ Verb เป็น Phrasal Verb ที่มักเกิดความหมายใหม่ (เช่น give up, turn off)',
      'Particle ใน Separable Phrasal Verb ย้ายไปหลัง NP ได้ และบังคับวางสรรพนามคั่นกลาง (turn it off)',
      'Preposition (P) รวมตัวกับ NP เป็น PP และไม่สามารถย้ายไปไว้หลังกรรมได้',
    ],
    summaryEn: 'Grammatical particles (Prt) combine with verbs to form phrasal verbs (give up, turn off) and allow particle shift (mandatory with pronoun objects like turn it off), whereas prepositions (P) head PPs.',
    relatedLessons: ['A-M01-L03', 'A-M01-L05', 'A-M02-L01'],
    nextLessonId: 'A-M01-L07',
  }),

  // =========================================================================
  // A-M01-L07: Advanced Determiners
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L07',
    titleEn: 'Advanced Determiners (either, neither, each, every, both)',
    titleTh: 'คำกำหนดนามขั้นสูง (Advanced Determiners: either, neither, each, every, both)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L01', 'F-M01-L08'],
    objectives: [
      {
        th: 'อธิบายความหมายและข้อจำกัดทางจำนวน (2 สิ่ง vs 3+ สิ่ง) ของ either, neither, both, each และ every ได้',
        en: 'Explain the semantic and numerical constraints (two vs three or more) of either, neither, both, each, and every.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้รูปคำนาม (เอกพจน์/พหูพจน์) และกริยาให้สอดคล้องกับ Determiner แต่ละตัวได้ถูกต้อง',
        en: 'Match singular/plural nouns and verbs accurately with each advanced determiner.',
        bloom: 'application',
      },
      {
        th: 'แยกแยะการใช้งานคำเหล่านั้นในฐานะ Determiner (วางหน้านาม) กับ Pronoun (ใช้เดี่ยว/ตามด้วย of) ได้',
        en: 'Distinguish between determiner uses (pre-nominal) and pronoun uses (standalone or + of) for words like either, neither, each, and both.',
        bloom: 'analysis',
      },
    ],
    definition: {
      th: 'Advanced Determiners ได้แก่คำกำหนดนามเชิงแจกแจงและเชิงคู่ (Distributive & Dual Determiners) เช่น either, neither, both (ใช้กับของ 2 สิ่ง) และ each, every (แจกแจงทีละหน่วย) ซึ่งมีกฎเฉพาะในการจับคู่กับคำนามเอกพจน์/พหูพจน์ และการผันกริยาให้สอดคล้องกับประธาน',
      en: 'Advanced determiners include distributive and dual determiners—either, neither, both, each, and every—which govern noun number (singular vs plural) and subject-verb agreement.',
      altNoteTh: 'คำว่า both, either, neither, each สามารถใช้เป็น Pronoun ได้เมื่อไม่ตามด้วยคำนามทันที (เช่น Each of the students... / Both are ready) แต่ "every" เป็น Determiner เท่านั้น ห้ามใช้เป็น Pronoun เดี่ยว ๆ (*Every of them ผิด ต้องใช้ Every one of them)',
    },
    concepts: [
      {
        headingTh: '1. กลุ่มระบุจำนวน 2 สิ่ง: both, either, neither',
        explanationTh: 'both ใช้เมื่อหมายถึง "ทั้งสอง" และบังคับตามด้วยคำนามพหูพจน์ + กริยาพหูพจน์ (both books are) ส่วน either (อันใดอันหนึ่งจากสอง) และ neither (ไม่เอาทั้งสอง) เมื่อใช้เป็น Determiner ต้องตามด้วยคำนามนับได้เอกพจน์ + กริยาเอกพจน์ (either book is / neither book is)',
        whyItMattersTh: 'ข้อสอบ Error Identification และ Sentence Completion นิยมนำ neither/either มาหลอกให้ใช้กับนามพหูพจน์โดยตรง (*neither books) หรือใช้กริยาพหูพจน์',
      },
      {
        headingTh: '2. กลุ่มแจกแจง: each vs every',
        explanationTh: 'ทั้ง each และ every ตามด้วยคำนามนับได้เอกพจน์ + กริยาเอกพจน์เสมอ (each student has / every student has) ข้อต่างคือ each ใช้ได้ตั้งแต่ 2 สิ่งขึ้นไปและเน้นทีละหน่วยแยกกัน (และใช้เป็น Pronoun: each of... ได้) ส่วน every ใช้กับ 3 สิ่งขึ้นไปเพื่อมองภาพรวมทั้งหมด และเป็น Determiner เท่านั้น',
        whyItMattersTh: 'ช่วยให้เลือกใช้ each กับ every ได้ถูกต้องตามบริบทจำนวน (เช่น มือ 2 ข้าง ใช้ each hand ไม่ใช่ every hand) และไม่พลาดเรื่อง Subject-Verb Agreement',
      },
    ],
    rules: [
      {
        ruleTh: 'each, every, either, neither (เมื่อทำหน้าที่ Determiner) ต้องตามด้วยคำนามนับได้เอกพจน์ และใช้กริยาเอกพจน์เสมอ',
        scopeTh: 'ใช้กับโครงสร้าง Det + Singular Countable Noun',
      },
      {
        ruleTh: 'both (เมื่อทำหน้าที่ Determiner) ต้องตามด้วยคำนามนับได้พหูพจน์ และใช้กริยาพหูพจน์เสมอ',
        scopeTh: 'ใช้กับสิ่งของหรือบุคคลจำนวน 2 หน่วยเท่านั้น',
      },
      {
        ruleTh: 'โครงสร้าง [each / either / neither + of + the/these/my + Plural Noun] ใช้ได้ในฐานะ Pronoun และตามหลักไวยากรณ์มาตรฐานใช้กริยาเอกพจน์ (ทั้งนี้ either/neither of + Plural N ในภาษาพูดอาจพบกริยาพหูพจน์ได้บ้าง แต่ในข้อสอบให้ใช้กริยาเอกพจน์)',
        scopeTh: 'ใช้กับโครงสร้าง Partitive (of + Definite Plural NP)',
      },
    ],
    patterns: [
      {
        formula: '[Det each / every / either / neither] + N(sg) + V(sg)  vs  [Det both] + N(pl) + V(pl)',
        symbols: [
          { symbol: 'N(sg) / V(sg)', meaningTh: 'คำนามเอกพจน์ / กริยาเอกพจน์' },
          { symbol: 'N(pl) / V(pl)', meaningTh: 'คำนามพหูพจน์ / กริยาพหูพจน์' },
        ],
        usageNoteTh: 'อย่าให้คำนามพหูพจน์ที่อยู่หลัง "of" มาหลอกให้ผันกริยาเป็นพหูพจน์ในประโยคอย่าง "Each of the players has..."',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Both candidates have strong experience.',
        translationTh: 'ผู้สมัครทั้งสองคนมีประสบการณ์ที่แข็งแกร่ง',
        analysisTh: 'Both เป็น Determiner สำหรับ 2 สิ่ง ตามด้วยนามพหูพจน์ candidates และกริยาพหูพจน์ have',
        tokens: [
          { text: 'Both', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Dual Determiner (พหูพจน์)' },
          { text: 'candidates', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'นามนับได้พหูพจน์' },
          { text: 'have', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาพหูพจน์' },
          { text: 'strong', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'experience', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'นามนับไม่ได้' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Every student needs a valid card.',
        translationTh: 'นักเรียนทุกคนจำเป็นต้องมีบัตรที่ยังไม่หมดอายุ',
        analysisTh: 'Every เป็น Determiner ตามด้วยนามเอกพจน์ student และกริยาเอกพจน์ needs',
        tokens: [
          { text: 'Every', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Distributive Determiner' },
          { text: 'student', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'นามนับได้เอกพจน์' },
          { text: 'needs', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเอกพจน์' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'valid', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'card', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'นามนับได้เอกพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Neither option seems practical right now.',
        translationTh: 'ไม่มีทางเลือกใดในสองทางนี้ที่ดูเป็นไปได้ในตอนนี้',
        analysisTh: 'Neither ตามด้วยนามเอกพจน์ option และกริยาเอกพจน์ seems',
        tokens: [
          { text: 'Neither', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Negative Dual Determiner' },
          { text: 'option', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'นามเอกพจน์' },
          { text: 'seems', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb เอกพจน์' },
          { text: 'practical', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Adjective' },
          { text: 'right', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'Adverb' },
          { text: 'now', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb' },
        ],
      },
      {
        level: 'medium',
        sentence: 'You may choose either side of the street.',
        translationTh: 'คุณสามารถเลือกฝั่งใดฝั่งหนึ่งของถนนได้',
        analysisTh: 'either ตามด้วยนามเอกพจน์ side เพื่อสื่อถึงทางเลือก 1 ใน 2 ฝั่ง',
        tokens: [
          { text: 'You', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'may', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal' },
          { text: 'choose', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'either', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner (1 ใน 2)' },
          { text: 'side', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'นามเอกพจน์' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'street', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Each of the participants receives a certificate.',
        translationTh: 'ผู้เข้าร่วมแต่ละคนได้รับประกาศนียบัตรหนึ่งใบ',
        analysisTh: 'Each ในที่นี้เป็น Pronoun (ตามด้วย of + the participants) และเป็นประธานเอกพจน์ จึงใช้กริยา receives',
        tokens: [
          { text: 'Each', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Indefinite Pronoun (เอกพจน์)' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'participants', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'นามพหูพจน์หลัง of' },
          { text: 'receives', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเอกพจน์ตาม Each' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'certificate', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง NP ที่มี Advanced Determiner (Neither) + Singular Noun',
      sentence: 'Neither option seems practical.',
      translationTh: 'ไม่มีทางเลือกใดที่ดูเป็นไปได้',
      bracketNotation: '[S [NP [Det Neither] [N option]] [VP [V seems] [AdjP [Adj practical]]]]',
    },
    comparisons: [
      {
        structureA: 'each (2+ หน่วย, เน้นทีละคน, ใช้เป็น Pronoun ได้)',
        structureB: 'every (3+ หน่วย, เน้นภาพรวมทั้งหมด, ใช้เป็น Determiner เท่านั้น)',
        differenceTh: 'each ใช้กับ 2 สิ่งได้ (each eye, each hand) และใช้ในโครงสร้าง each of... ได้ ส่วน every ใช้กับ 3 สิ่งขึ้นไปและห้ามใช้ *every of... (ต้องเป็น every one of...)',
        exampleA: 'She held a bag in each hand. / Each of them arrived.',
        exampleB: 'Every member of the club voted. / Every one of them arrived.',
      },
    ],
    exceptions: [
      {
        titleTh: 'neither ... nor และ either ... or ในฐานะ Correlative Conjunction',
        detailTh: 'เมื่อ either/neither ไม่ได้อยู่หน้านามโดยตรง แต่จับคู่กับ or/nor เพื่อเชื่อมประธานสองตัว (เช่น Neither the teacher nor the students...) กริยาจะผันตามประธานตัวที่อยู่ใกล้กริยามากกว่า (Proximity Rule)',
        registerNoteTh: 'ต่างจากการใช้ neither/either เป็น Determiner เดี่ยวซึ่งใช้กริยาเอกพจน์เสมอ',
        example: 'Neither the manager nor the employees were informed.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Every of the students passed the exam.',
        corrected: 'Every one of the students passed the exam.',
        whyTh: 'every เป็น Determiner เท่านั้น ไม่สามารถใช้เป็น Pronoun นำหน้า of ได้ ต้องเติม one เป็น every one of หรือใช้ each of',
      },
      {
        incorrect: 'Neither answers are correct.',
        corrected: 'Neither answer is correct.',
        whyTh: 'Neither เมื่อเป็น Determiner ต้องตามด้วยคำนามเอกพจน์ (answer) และกริยาเอกพจน์ (is)',
      },
      {
        incorrect: 'She wore a ring on every hand.',
        corrected: 'She wore a ring on each hand.',
        whyTh: 'คนเรามี 2 มือ จึงต้องใช้ each (สำหรับ 2 สิ่งขึ้นไป) ไม่ใช่ every (สำหรับ 3 สิ่งขึ้นไป)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เติมคำกริยาที่ถูกต้อง: "Each of the books ____ (cost / costs) 300 baht."',
        acceptedAnswers: ['costs'],
        explanationTh: 'ประธานหลักคือ Each (เอกพจน์) จึงต้องใช้กริยาเอกพจน์ costs แม้หลัง of จะเป็น books พหูพจน์ก็ตาม',
        hints: ['ตัดส่วนขยายหลัง of ออกชั่วคราวแล้วดูคำหลักของประธาน (Each)'],
      },
      {
        promptTh: 'ข้อใดใช้ Determiner ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Neither candidate was qualified.' },
          { id: 'B', text: 'Neither candidates were qualified.' },
          { id: 'C', text: 'Every of the candidates was qualified.' },
          { id: 'D', text: 'Both candidate was qualified.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Neither + นามเอกพจน์ (candidate) + กริยาเอกพจน์ (was) ถูกต้องตามกฎ',
        hints: ['Neither และ Every ใช้กับนามเอกพจน์ ส่วน Both ใช้กับนามพหูพจน์'],
      },
      {
        promptTh: 'ควรเลือกใช้คำใดในประโยค "The tennis player held the racket with ____ hands."?',
        options: [
          { id: 'A', text: 'both' },
          { id: 'B', text: 'every' },
          { id: 'C', text: 'each' },
          { id: 'D', text: 'neither' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำนามที่ตามมาคือ hands (พหูพจน์) จึงต้องใช้ both ที่คู่กับคำนามพหูพจน์',
        hints: ['สังเกตรูปพหูพจน์ของคำว่า hands'],
      },
      {
        promptTh: 'ประโยคใดใช้ "each" และ "every" ได้ถูกต้องตามความหมายของจำนวน?',
        options: [
          { id: 'A', text: 'There are trees on every side of the street.' },
          { id: 'B', text: 'There are trees on each side of the street.' },
          { id: 'C', text: 'Every of my two brothers lives abroad.' },
          { id: 'D', text: 'Each of the 500 stars are bright.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ถนนมี 2 ฝั่ง จึงใช้ each side (ไม่ใช้ every side เพราะ every ใช้กับ 3 สิ่งขึ้นไป)',
        hints: ['ถนนมีสองข้าง (2 หน่วย)'],
      },
      {
        promptTh: 'ในประโยค "You can take either bus; both go to the station." คำว่า "either" และ "both" เป็นชนิดคำใดตามลำดับ?',
        options: [
          { id: 'A', text: 'Determiner / Pronoun' },
          { id: 'B', text: 'Pronoun / Determiner' },
          { id: 'C', text: 'Determiner / Determiner' },
          { id: 'D', text: 'Pronoun / Pronoun' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'either วางหน้าคำนาม bus จึงเป็น Determiner ส่วน both อยู่เดี่ยว ๆ หน้ากริยา go จึงเป็น Pronoun',
        hints: ['ดูว่ามีคำนามตามหลังคำนั้นทันทีหรือไม่'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลัก Subject-Verb Agreement',
        options: [
          { id: 'A', text: 'Every citizen have the right to vote.' },
          { id: 'B', text: 'Every citizen has the right to vote.' },
          { id: 'C', text: 'Every citizens has the right to vote.' },
          { id: 'D', text: 'Every of the citizens has the right to vote.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Every + นามเอกพจน์ (citizen) + กริยาเอกพจน์ (has)',
      },
      {
        promptTh: 'แก้ไขคำที่ผิดในประโยค: "Neither of the two reports are complete." (พิมพ์เฉพาะคำกริยาที่ถูกต้องในมาตรฐานทางการ)',
        acceptedAnswers: ['is'],
        explanationTh: 'ในไวยากรณ์มาตรฐานทางการ Neither of + Plural Noun ใช้กริยาเอกพจน์ is',
      },
      {
        promptTh: 'ข้อใดใช้ "either" ไม่ถูกต้อง?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Either solution is acceptable.' },
          { id: 'B', text: 'Either of the solutions is acceptable.' },
          { id: 'C', text: 'Either solutions are acceptable.' },
          { id: 'D', text: 'We can choose either one.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'เมื่อใช้ either เป็น Determiner หน้านามโดยตรง ต้องตามด้วยนามเอกพจน์ (Either solution) ห้ามเป็นพหูพจน์',
      },
      {
        promptTh: 'ประโยคใดมีความหมายว่า "ไม่ทั้งคู่ (0 จาก 2)"?',
        options: [
          { id: 'A', text: 'Both roads lead to the village.' },
          { id: 'B', text: 'Either road leads to the village.' },
          { id: 'C', text: 'Neither road leads to the village.' },
          { id: 'D', text: 'Each road leads to the village.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Neither มีความหมายเชิงปฏิเสธว่า "ไม่ทั้งสองอย่าง"',
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "every" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She checked every of the emails.' },
          { id: 'B', text: 'She checked every email in her inbox.' },
          { id: 'C', text: 'She checked every emails in her inbox.' },
          { id: 'D', text: 'She checked every in her inbox.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'every ต้องวางหน้าคำนามนับได้เอกพจน์ (every email) เสมอ',
      },
      {
        promptTh: 'หากต้องการพูดถึงรองเท้า 1 คู่ (2 ข้าง) ควรใช้ข้อใด?',
        options: [
          { id: 'A', text: 'Every shoe fits comfortably.' },
          { id: 'B', text: 'Each shoe fits comfortably.' },
          { id: 'C', text: 'Both shoe fit comfortably.' },
          { id: 'D', text: 'Neither shoes fit comfortably.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'รองเท้ามี 2 ข้าง จึงใช้ Each shoe (ใช้ Every ไม่ได้เพราะมีแค่ 2, ส่วน Both ต้องตามด้วย shoes พหูพจน์)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดถูกต้องตามหลักไวยากรณ์ทั้งหมด?',
        options: [
          { id: 'A', text: 'Both of the applicants were invited, and each has a strong portfolio.' },
          { id: 'B', text: 'Both of the applicants was invited, and each have a strong portfolio.' },
          { id: 'C', text: 'Every of the applicants was invited, and neither have a strong portfolio.' },
          { id: 'D', text: 'Either applicants were invited, and both has a strong portfolio.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Both of the applicants ใช้กริยาพหูพจน์ (were) และ each ใช้กริยาเอกพจน์ (has)',
        distractorExplanations: {
          B: 'Both ใช้กริยาพหูพจน์ ส่วน each ใช้กริยาเอกพจน์',
          C: 'ห้ามใช้ Every of และ neither ใช้กริยาเอกพจน์',
          D: 'Either หน้านามต้องเป็นเอกพจน์ และ both ต้องใช้กริยาพหูพจน์',
        },
      },
      {
        promptTh: 'เปรียบเทียบ "Every student brought a laptop." กับ "Each student brought a laptop." ข้อใดสรุปความแตกต่างได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'every มองกลุ่มนักเรียนรวมกันทั้งหมด (3+ คน) ส่วน each เน้นมองทีละคนแยกกัน' },
          { id: 'B', text: 'every ใช้กริยาพหูพจน์ ส่วน each ใช้กริยาเอกพจน์' },
          { id: 'C', text: 'every ใช้กับ 2 คนได้ ส่วน each ใช้กับ 3 คนขึ้นไปเท่านั้น' },
          { id: 'D', text: 'every เป็น Pronoun ส่วน each เป็น Determiner เท่านั้น' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'every มองภาพรวมทั้งกลุ่ม (ตั้งแต่ 3 ขึ้นไป) ขณะที่ each เน้นแยกทีละหน่วย (ตั้งแต่ 2 ขึ้นไป)',
        distractorExplanations: {
          B: 'ทั้งคู่ใช้กริยาเอกพจน์',
          C: 'สลับกัน each ใช้กับ 2 คนได้ แต่ every ต้อง 3 ขึ้นไป',
          D: 'every เป็น Determiner เท่านั้น ส่วน each เป็นได้ทั้ง Determiner และ Pronoun',
        },
      },
      {
        promptTh: 'ข้อใดใช้ "every" กับคำบอกเวลาได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The bus arrives every ten minutes.' },
          { id: 'B', text: 'The bus arrives each ten minutes.' },
          { id: 'C', text: 'The bus arrives neither ten minutes.' },
          { id: 'D', text: 'The bus arrives both ten minutes.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ข้อยกเว้นสำคัญ: every สามารถวางหน้าตัวเลข + นามพหูพจน์เพื่อบอกความถี่เป็นช่วงเวลาได้ (every ten minutes, every two weeks)',
        distractorExplanations: {
          B: 'ไม่ใช้ each กับช่วงเวลาในลักษณะความถี่เป็นชุด',
          C: 'neither ไม่ใช้บอกความถี่',
          D: 'both ไม่ใช้บอกความถี่',
        },
      },
      {
        promptTh: 'ประโยคใดใช้โครงสร้าง Determiner + Noun ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Neither proposal addresses the budget issue.' },
          { id: 'B', text: 'Neither proposals address the budget issue.' },
          { id: 'C', text: 'Both proposal address the budget issue.' },
          { id: 'D', text: 'Each proposals addresses the budget issue.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Neither + นามเอกพจน์ (proposal) + กริยาเอกพจน์ (addresses)',
        distractorExplanations: {
          B: 'Neither หน้านามต้องเป็นเอกพจน์',
          C: 'Both หน้านามต้องเป็นพหูพจน์ (proposals)',
          D: 'Each หน้านามต้องเป็นเอกพจน์ (proposal)',
        },
      },
      {
        promptTh: 'ในประโยค "I offered him coffee or tea, but he wanted neither." คำว่า "neither" ทำหน้าที่เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Pronoun (Pron)' },
          { id: 'B', text: 'Determiner (Det)' },
          { id: 'C', text: 'Conjunction (Conj)' },
          { id: 'D', text: 'Adverb (Adv)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'neither อยู่ท้ายประโยคโดยไม่มีคำนามตามหลัง ทำหน้าที่เป็นกรรมของ wanted จึงเป็น Pronoun',
        distractorExplanations: {
          B: 'Determiner ต้องมีคำนามตามหลัง',
          C: 'ไม่ได้เชื่อมคำหรือประโยค',
          D: 'ทำหน้าที่เป็นกรรม ไม่ใช่ส่วนขยายกริยา',
        },
      },
      {
        promptTh: 'ข้อใดใช้ได้ถูกต้องในภาษาอังกฤษมาตรฐาน?',
        options: [
          { id: 'A', text: 'Every one of the team members is responsible.' },
          { id: 'B', text: 'Every of the team members is responsible.' },
          { id: 'C', text: 'Each of the team members are responsible.' },
          { id: 'D', text: 'Both of the team member is responsible.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Every one of + Plural N + Singular V (is) ถูกต้องตามมาตรฐาน',
        distractorExplanations: {
          B: 'ห้ามใช้ Every of โดยไม่มี one',
          C: 'Each of ต้องใช้กริยาเอกพจน์ is',
          D: 'Both of ต้องตามด้วยนามพหูพจน์ (members) และกริยาพหูพจน์ (are)',
        },
      },
    ],
    summary: [
      'either, neither, each, every (เมื่อเป็น Determiner) ตามด้วยนามเอกพจน์และกริยาเอกพจน์เสมอ',
      'both ตามด้วยนามพหูพจน์และกริยาพหูพจน์ (ใช้กับ 2 สิ่ง)',
      'every เป็น Determiner เท่านั้น (ใช้ทุกครั้งต้องมีนามหรือ one ตามหลัง เช่น every one of...) ส่วน each, either, neither เป็น Pronoun ได้',
    ],
    summaryEn: 'As determiners, either, neither, each, and every take singular countable nouns and singular verbs, while both takes plural nouns and plural verbs; unlike the others, every cannot stand alone as a pronoun.',
    relatedLessons: ['A-M01-L01', 'F-M01-L08', 'A-M02-L02'],
    nextLessonId: 'A-M01-L08',
  }),

  // =========================================================================
  // A-M01-L08: Relative Words
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L08',
    titleEn: 'Relative Words (who, whom, whose, where; relative that)',
    titleTh: 'คำเชื่อมอนุประโยคคุณศัพท์ (Relative Words: who, whom, whose, where และ relative that)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L04', 'A-M01-L07'],
    objectives: [
      {
        th: 'จำแนกหน้าที่และบริบทการใช้ Relative Words ได้แก่ who, whom, whose, which, where และ relative that ได้',
        en: 'Identify the functions and selection rules of relative words: who, whom, whose, which, where, and relative that.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายความแตกต่างเชิงกรอบทฤษฎีของ relative "that" (Relative Pronoun vs Relative Complementizer) ได้',
        en: 'Explain the framework-dependent classification of relative "that" (relative pronoun vs complementizer).',
        bloom: 'understanding',
      },
      {
        th: 'สร้างและแก้ไขประโยคที่มี Relative Clause (ทั้ง Restrictive และ Non-restrictive) ได้อย่างถูกต้อง',
        en: 'Construct and edit sentences containing restrictive and non-restrictive relative clauses accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Relative Words คือคำที่นำหน้าอนุประโยคขยายนาม (Relative Clause) เพื่อเชื่อมโยงกับคำนามหลัก (Antecedent) ได้แก่ Relative Pronouns (who, whom, which), Relative Determiner (whose), Relative Adverbs (where, when, why) และคำว่า "that" ใน Relative Clause',
      en: 'Relative words introduce relative clauses modifying a noun antecedent, comprising relative pronouns (who, whom, which), the relative determiner (whose), relative adverbs (where, when, why), and relative "that".',
      altNoteTh: 'ข้อควรรู้เชิงทฤษฎี: คำว่า relative "that" (เช่น the book that I read) มีการจำแนกต่างกันตามกรอบภาษาศาสตร์ — ไวยากรณ์ดั้งเดิมจัดเป็น Relative Pronoun แต่ไวยากรณ์เชิงโครงสร้างสมัยใหม่ (เช่น Huddleston & Pullum, Generative Syntax) จัดเป็น Complementizer (Comp) หรือ Subordinator เพราะผันรูปไม่ได้และตามหลัง Preposition โดยตรงไม่ได้ (*the pen with that I wrote)',
    },
    concepts: [
      {
        headingTh: '1. การเลือกใช้ who, whom, whose และ where',
        explanationTh: 'who ใช้แทนคนในตำแหน่งประธาน (หรือกรรมในภาษาไม่เป็นทางการ) ส่วน whom ใช้แทนคนในตำแหน่งกรรม (และบังคับใช้หลัง Preposition เช่น to whom) สำหรับ whose เป็น Relative Determiner แสดงความเป็นเจ้าของโดยต้องมีคำนามตามหลังทันที (the student whose laptop...) และ where เป็น Relative Adverb แทนสถานที่เมื่ออนุประโยคหลังสมบูรณ์แล้ว (the city where I live)',
        whyItMattersTh: 'ข้อสอบมักทดสอบการแยก which vs where (ต้องดูว่าอนุประโยคหลังขาดกรรมหรือไม่) และ who vs whom หลัง Preposition',
      },
      {
        headingTh: '2. สถานะพิเศษของ relative "that" ตามกรอบไวยากรณ์',
        explanationTh: 'ในบทเรียนระดับโรงเรียนมักเรียก "that" ใน "the book that I read" ว่า Relative Pronoun แต่หากสังเกตให้ลึกจะพบว่า "that" ต่างจาก who/which คือ (1) ไม่สามารถวางหลัง Preposition ได้ (*the house in that I live ผิด ต้องเป็น in which) และ (2) ใช้ใน Non-restrictive Relative Clause หลังเครื่องหมายจุลภาคไม่ได้ (*Bangkok, that is...) นักภาษาศาสตร์สมัยใหม่จึงวิเคราะห์ relative "that" เป็น Complementizer (Comp) เช่นเดียวกับ that ใน "I know that..."',
        whyItMattersTh: 'การเข้าใจมุมมองทั้งสองกรอบช่วยให้อธิบายได้ทันทีว่าทำไมถึงวาง Preposition หน้า "that" ไม่ได้ และทำไมถึงใช้หลัง comma ไม่ได้',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ "whom" (ไม่ใช้ who/that) ทันทีหลัง Preposition เมื่ออ้างถึงบุคคล (เช่น the professor to whom I spoke) และใช้ "which" หลัง Preposition เมื่ออ้างถึงสิ่งของ (the topic on which we agree)',
        scopeTh: 'ใช้ในโครงสร้าง Formal Relative Clause (Preposition + Relative Pronoun)',
      },
      {
        ruleTh: 'ใช้ "where" เมื่ออนุประโยคตามหลังมีโครงสร้างครบถ้วนแล้ว (S + V (+ O)) แต่ใช้ "which/that" เมื่ออนุประโยคตามหลังขาดประธานหรือกรรมของกริยา/บุพบท',
        scopeTh: 'ใช้แยก Relative Adverb (where) ออกจาก Relative Pronoun (which)',
      },
      {
        ruleTh: 'ห้ามใช้ "that" ใน Non-restrictive Relative Clause (หลังเครื่องหมายจุลภาค) ต้องใช้ who, whom, which, whose หรือ where เท่านั้น',
        scopeTh: 'ใช้กับอนุประโยคขยายนามแบบให้ข้อมูลเพิ่มเติม (มี comma คั่น)',
      },
    ],
    patterns: [
      {
        formula: 'NP (Antecedent) + [CP [Comp/Pron who/which/that/where] + Clause]',
        symbols: [
          { symbol: 'Antecedent', meaningTh: 'คำนามหลักที่ถูกขยาย' },
          { symbol: 'Comp/Pron', meaningTh: 'คำเชื่อมอนุประโยค (that จัดเป็น Comp ในกรอบสมัยใหม่)' },
        ],
        usageNoteTh: 'ตรวจสอบช่องว่างใน Clause ด้านหลังเสมอ: ถ้าขาด N ให้ใช้ who/whom/which/that ถ้าครบแล้วและบอกสถานที่ให้ใช้ where',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The teacher who helped me retired.',
        translationTh: 'คุณครูที่ช่วยฉันเกษียณอายุแล้ว',
        analysisTh: 'who แทนบุคคล (The teacher) และทำหน้าที่เป็นประธานของกริยา helped ใน Relative Clause',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามหลัก (Antecedent)' },
          { text: 'who', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Relative Pronoun (ประธาน)' },
          { text: 'helped', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาใน Relative Clause' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรม' },
          { text: 'retired', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักของประโยค' },
        ],
      },
      {
        level: 'easy',
        sentence: 'This is the café where we met.',
        translationTh: 'นี่คือคาเฟ่ที่พวกเราพบกัน',
        analysisTh: 'อนุประโยค we met สมบูรณ์แล้ว (ไม่ต้องมีกรรม) จึงใช้ Relative Adverb "where" แทนสถานที่ (in the café)',
        tokens: [
          { text: 'This', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Demonstrative Pronoun' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'café', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'SC', noteTh: 'Antecedent สถานที่' },
          { text: 'where', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Relative Adverb' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'met', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาอกรรมในบริบทนี้' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The student whose essay won the prize is absent.',
        translationTh: 'นักเรียนที่เรียงความของเขาชนะรางวัลวันนี้ไม่มาเรียน',
        analysisTh: 'whose เป็น Relative Determiner แสดงความเป็นเจ้าของหน้านาม essay',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'student', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Antecedent' },
          { text: 'whose', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Relative Determiner (ความเป็นเจ้าของ)' },
          { text: 'essay', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'นามที่ถูกครอบครอง' },
          { text: 'won', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาใน Relative Clause' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'prize', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรม' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb หลัก' },
          { text: 'absent', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Subject Complement' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The book that she recommended was insightful.',
        translationTh: 'หนังสือที่เธอแนะนำนั้นลึกซึ้งมาก',
        analysisTh: 'that นำหน้า Relative Clause (กรอบสมัยใหม่จัดเป็น Comp ใน CP ส่วนกรอบดั้งเดิมจัดเป็น Relative Pronoun)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Antecedent' },
          { text: 'that', wordClass: 'Comp', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Relative Complementizer (หรือ Relative Pron ในกรอบดั้งเดิม)' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'recommended', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาอนุประโยค' },
          { text: 'was', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb หลัก' },
          { text: 'insightful', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Subject Complement' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The researcher to whom I wrote replied promptly.',
        translationTh: 'นักวิจัยที่ฉันเขียนจดหมายไปหานั้นตอบกลับอย่างรวดเร็ว',
        analysisTh: 'เมื่อวาง Preposition "to" ไว้หน้า Relative Word สำหรับคน ต้องใช้รูปกรรม "whom" เท่านั้น',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'researcher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Antecedent' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'whom', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Relative Pronoun รูปกรรม' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'wrote', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาอนุประโยค' },
          { text: 'replied', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'promptly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง NP ที่มี Relative Clause (ใช้ Complementizer "that" ในกรอบสมัยใหม่)',
      sentence: 'The book that she recommended was insightful.',
      translationTh: 'หนังสือที่เธอแนะนำนั้นลึกซึ้งมาก',
      bracketNotation: '[S [NP [Det The] [N book] [CP [Comp that] [S [NP [Pron she]] [VP [V recommended]]]]] [VP [V was] [AdjP [Adj insightful]]]]',
    },
    comparisons: [
      {
        structureA: 'where (Relative Adverb)',
        structureB: 'which / that (Relative Word สำหรับสิ่งของ/สถานที่)',
        differenceTh: 'ใช้ where เมื่อสถานที่ทำหน้าที่เป็นส่วนขยาย (ในที่นั้น) และอนุประโยคหลังมี S + V (+ O) ครบแล้ว แต่ใช้ which/that เมื่อสถานที่นั้นทำหน้าที่เป็นประธานหรือกรรมในอนุประโยค',
        exampleA: 'This is the museum where we saw the exhibit.',
        exampleB: 'This is the museum which/that opened last month.',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ "whom" ลดลงในภาษาพูด แต่ยังจำเป็นหลัง Preposition',
        detailTh: 'ในภาษาพูดสมัยใหม่ นิยมใช้ who หรือ that แทน whom ในตำแหน่งกรรมตรง (The person who/that I met) แต่ทันทีที่มี Preposition วางอยู่ข้างหน้า ต้องใช้ whom เท่านั้น (The person with whom I spoke)',
        registerNoteTh: 'ในข้อสอบวิชาการระดับ ม.ปลาย และงานเขียนทางการ ยังคงทดสอบความแตกต่างของ who (S) กับ whom (O) อยู่เสมอ',
        example: 'Informal: The friend who I called. / Formal: The friend to whom I spoke.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The city where I visited last year was Kyoto.',
        corrected: 'The city which (or that) I visited last year was Kyoto.',
        whyTh: 'กริยา visited เป็นสกรรมกริยาที่ต้องการกรรม (visited the city) อนุประโยคหลังจึงขาดกรรม ต้องใช้ which/that ไม่ใช่ where',
      },
      {
        incorrect: 'The professor to who I sent the email replied.',
        corrected: 'The professor to whom I sent the email replied.',
        whyTh: 'หลัง Preposition (to) ต้องใช้ Relative Pronoun รูปกรรมคือ whom ห้ามใช้ who หรือ that',
      },
      {
        incorrect: 'Bangkok, that is the capital of Thailand, is vibrant.',
        corrected: 'Bangkok, which is the capital of Thailand, is vibrant.',
        whyTh: 'หลังเครื่องหมายจุลภาคใน Non-restrictive Relative Clause ห้ามใช้ that ต้องใช้ which',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "The woman ____ car was stolen called the police."',
        options: [
          { id: 'A', text: 'who' },
          { id: 'B', text: 'whom' },
          { id: 'C', text: 'whose' },
          { id: 'D', text: 'where' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'whose แสดงความเป็นเจ้าของหน้านาม car (รถของเธอ)',
        hints: ['สังเกตคำนาม car ที่ตามหลังช่องว่างมาทันที'],
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "This is the lab ____ the scientists conducted the test."',
        options: [
          { id: 'A', text: 'where' },
          { id: 'B', text: 'which' },
          { id: 'C', text: 'who' },
          { id: 'D', text: 'whom' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'อนุประโยค the scientists conducted the test มีประธาน กริยา และกรรมครบแล้ว จึงใช้ Relative Adverb "where"',
        hints: ['ตรวจสอบว่ากริยา conducted มีกรรม (the test) อยู่แล้วหรือไม่'],
      },
      {
        promptTh: 'ข้อใดใช้ Relative Word หลัง Preposition ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The colleague with whom I worked was helpful.' },
          { id: 'B', text: 'The colleague with who I worked was helpful.' },
          { id: 'C', text: 'The colleague with that I worked was helpful.' },
          { id: 'D', text: 'The colleague with whose I worked was helpful.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง Preposition (with) สำหรับบุคคล ต้องใช้ whom เท่านั้น',
        hints: ['with + รูปกรรมของสรรพนามบุคคล'],
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "The library ____ stands near the gate is 100 years old." (ใช้ which หรือ where)',
        acceptedAnswers: ['which', 'that'],
        explanationTh: 'กริยา stands ขาดประธาน จึงต้องใช้ Relative Pronoun (which หรือ that) ทำหน้าที่ประธานแทน library',
        hints: ['ช่องว่างนี้อยู่หน้ากริยา stands ทันที จึงทำหน้าที่เป็นประธาน'],
      },
      {
        promptTh: 'เหตุใดนักภาษาศาสตร์สมัยใหม่จึงจัด relative "that" เป็น Complementizer มากกว่า Pronoun?',
        options: [
          { id: 'A', text: 'เพราะ "that" วางหลัง Preposition ไม่ได้ และใช้ใน Non-restrictive Clause ไม่ได้' },
          { id: 'B', text: 'เพราะ "that" ใช้กับคนไม่ได้เลย' },
          { id: 'C', text: 'เพราะ "that" ไม่มี Antecedent' },
          { id: 'D', text: 'เพราะ "that" เป็นคำกริยาวิเศษณ์' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'relative "that" ไม่รับ Preposition นำหน้า (*in that) และไม่เกิดหลัง comma จึงมีพฤติกรรมเหมือน Complementizer มากกว่า Pronoun',
        hints: ['นึกถึงข้อจำกัดของ that เมื่อเทียบกับ which/whom'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้ Non-restrictive Relative Clause ได้ถูกต้อง?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'My sister, who lives in Chiang Mai, is an architect.' },
          { id: 'B', text: 'My sister, that lives in Chiang Mai, is an architect.' },
          { id: 'C', text: 'My sister, whom lives in Chiang Mai, is an architect.' },
          { id: 'D', text: 'My sister, whose lives in Chiang Mai, is an architect.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง comma ใช้ who (ประธานแทนคน) ได้ แต่ห้ามใช้ that',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "The town ____ I grew up has changed dramatically."',
        acceptedAnswers: ['where'],
        explanationTh: 'I grew up สมบูรณ์แล้ว (grew up เป็นอกรรมกริยา) จึงใช้ where (= in which)',
      },
      {
        promptTh: 'ข้อใดใช้ "whose" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The company whose products we bought went global.' },
          { id: 'B', text: 'The company who’s products we bought went global.' },
          { id: 'C', text: 'The company which products we bought went global.' },
          { id: 'D', text: 'The company whom products we bought went global.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'whose แสดงความเป็นเจ้าของ (ใช้ได้ทั้งกับคนและสิ่งของ/องค์กร) ส่วน who’s ย่อมาจาก who is/has',
      },
      {
        promptTh: 'ในประโยค "The candidate whom the committee selected declined the offer." คำว่า "whom" ทำหน้าที่อะไรในอนุประโยค?',
        options: [
          { id: 'A', text: 'กรรมของกริยา selected' },
          { id: 'B', text: 'ประธานของ selected' },
          { id: 'C', text: 'ประธานของ declined' },
          { id: 'D', text: 'ตัวแสดงความเป็นเจ้าของ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'the committee เป็นประธานของ selected ส่วน whom แทน the candidate ซึ่งเป็นกรรมของ selected',
      },
      {
        promptTh: 'ข้อใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'The house in which I grew up was sold.' },
          { id: 'B', text: 'The house where I grew up was sold.' },
          { id: 'C', text: 'The house in that I grew up was sold.' },
          { id: 'D', text: 'The house that I grew up in was sold.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ห้ามวาง Preposition (in) ไว้หน้า "that" โดยตรง (*in that ผิด)',
      },
      {
        promptTh: 'เปลี่ยนประโยคให้เป็นทางการขึ้น: "The person who I spoke to was the dean."',
        options: [
          { id: 'A', text: 'The person to whom I spoke was the dean.' },
          { id: 'B', text: 'The person to who I spoke was the dean.' },
          { id: 'C', text: 'The person to that I spoke was the dean.' },
          { id: 'D', text: 'The person whom to I spoke was the dean.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เมื่อย้าย Preposition (to) มาไว้หน้า Relative Word ต้องเปลี่ยนเป็นรูปกรรม whom',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Relative Word ถูกต้องทั้งสองประโยค?',
        options: [
          { id: 'A', text: 'The hotel where we stayed was clean. / The hotel that we booked was clean.' },
          { id: 'B', text: 'The hotel which we stayed was clean. / The hotel where we booked was clean.' },
          { id: 'C', text: 'The hotel where we stayed was clean. / The hotel where we booked was clean.' },
          { id: 'D', text: 'The hotel that we stayed was clean. / The hotel which we booked was clean.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'stayed เป็นอกรรมกริยา (อยู่ครบ) จึงใช้ where ส่วน booked เป็นสกรรมกริยาที่ขาดกรรม จึงใช้ that/which',
        distractorExplanations: {
          B: 'สลับกัน stay ต้องมี in (in which/where) ส่วน book ต้องการกรรมตรง',
          C: 'we booked ขาดกรรมตรง ใช้ where ไม่ได้',
          D: 'we stayed ขาดบุพบท in หากใช้ that ต้องเป็น that we stayed in',
        },
      },
      {
        promptTh: 'ประโยคใดถูกต้องตามมาตรฐานภาษาอังกฤษเชิงวิชาการ?',
        options: [
          { id: 'A', text: 'The authors whose theories we examined will speak today.' },
          { id: 'B', text: 'The authors who’s theories we examined will speak today.' },
          { id: 'C', text: 'The authors whom theories we examined will speak today.' },
          { id: 'D', text: 'The authors, that theories we examined, will speak today.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'whose + theories (Noun) แสดงความเป็นเจ้าของได้ถูกต้อง',
        distractorExplanations: {
          B: 'who’s = who is / who has ไม่ใช่คำแสดงความเป็นเจ้าของ',
          C: 'whom ไม่ได้แสดงความเป็นเจ้าของหน้านาม',
          D: 'ใช้ that หลัง comma และหน้านามแบบนี้ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดอธิบายสถานะของ "that" ใน "The theory that she proposed is groundbreaking." ตามกรอบวากยสัมพันธ์สมัยใหม่ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'เป็น Complementizer (Comp) ที่นำหน้า Relative Clause' },
          { id: 'B', text: 'เป็น Demonstrative Determiner ขยาย she' },
          { id: 'C', text: 'เป็น Relative Adverb บอกสถานที่' },
          { id: 'D', text: 'เป็น Preposition นำหน้า she' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ในกรอบวากยสัมพันธ์สมัยใหม่ relative that จัดเป็น Complementizer (Comp) เช่นเดียวกับ that ใน Complement Clause',
        distractorExplanations: {
          B: 'Determiner ไม่วางหน้าสรรพนาม she',
          C: 'that ไม่ใช่ Adverb บอกสถานที่',
          D: 'that ไม่ใช่ Preposition',
        },
      },
      {
        promptTh: 'ข้อใดสามารถละ Relative Word ได้โดยประโยคยังคงถูกไวยากรณ์?',
        options: [
          { id: 'A', text: 'The movie that we watched yesterday was inspiring.' },
          { id: 'B', text: 'The director who won the award gave a speech.' },
          { id: 'C', text: 'The actor whose performance amazed us is here.' },
          { id: 'D', text: 'Tokyo, which I visited in spring, is lively.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ใน Restrictive Relative Clause เมื่อ Relative Word ทำหน้าที่เป็นกรรมของอนุประโยค (watched [the movie]) สามารถละออกได้เป็น "The movie we watched yesterday..."',
        distractorExplanations: {
          B: 'who เป็นประธานของ won จึงละไม่ได้',
          C: 'whose แสดงความเป็นเจ้าของ ละไม่ได้',
          D: 'Non-restrictive Clause (มี comma) ห้ามละ Relative Pronoun',
        },
      },
      {
        promptTh: 'เลือกประโยคที่ไม่มีข้อผิดพลาดทางไวยากรณ์',
        options: [
          { id: 'A', text: 'Dr. Somchai, to whom we owe our gratitude, is retiring.' },
          { id: 'B', text: 'Dr. Somchai, to who we owe our gratitude, is retiring.' },
          { id: 'C', text: 'Dr. Somchai, to that we owe our gratitude, is retiring.' },
          { id: 'D', text: 'Dr. Somchai, whom we owe our gratitude, is retiring.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง Preposition "to" ใช้ "whom" ได้ถูกต้องทั้งใน Non-restrictive Clause',
        distractorExplanations: {
          B: 'ห้ามใช้ who หลัง Preposition',
          C: 'ห้ามใช้ that หลัง Preposition และหลัง comma',
          D: 'ขาด Preposition to (owe something to someone)',
        },
      },
      {
        promptTh: 'คำว่า "whose" ในประโยค "A country whose economy relies on tourism..." ทำหน้าที่เป็นชนิดคำใด?',
        options: [
          { id: 'A', text: 'Relative Determiner (Det)' },
          { id: 'B', text: 'Relative Adverb (Adv)' },
          { id: 'C', text: 'Preposition (P)' },
          { id: 'D', text: 'Modal Auxiliary (Modal)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'whose วางหน้านาม economy เพื่อระบุความเป็นเจ้าของ จึงเป็น Relative Determiner',
        distractorExplanations: {
          B: 'ไม่ได้บอกเวลา สถานที่ หรือเหตุผล',
          C: 'ไม่ใช่คำบุพบท',
          D: 'ไม่ใช่กริยาช่วย',
        },
      },
    ],
    summary: [
      'who (ประธานบุคคล), whom (กรรมบุคคล/หลัง Preposition), whose (ความเป็นเจ้าของ + นาม), where (สถานที่เมื่ออนุประโยคหลังครบ)',
      'relative "that" จัดเป็น Relative Pronoun ในกรอบดั้งเดิม แต่ในกรอบสมัยใหม่จัดเป็น Complementizer (Comp) เพราะวางหลัง Preposition และ comma ไม่ได้',
      'แยก which vs where โดยตรวจว่าอนุประโยคด้านหลังขาดประธาน/กรรมหรือไม่',
    ],
    summaryEn: 'Relative words include who, whom, whose, which, where, and relative that; modern syntax classifies relative that as a complementizer rather than a pronoun because it cannot follow prepositions or appear in non-restrictive clauses.',
    relatedLessons: ['A-M01-L04', 'A-M02-L06', 'A-M03-L04'],
    nextLessonId: 'A-M01-L09',
  }),

  // =========================================================================
  // A-M01-L09: Word Formation
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L09',
    titleEn: 'Word Formation and Affixation (happy -> happiness)',
    titleTh: 'การสร้างคำและหน่วยคำเติม (Word Formation & Affixation: happy -> happiness)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L02', 'A-M01-L03'],
    objectives: [
      {
        th: 'จำแนกความแตกต่างระหว่างหน่วยคำเติมหน้า (Prefix) กับหน่วยคำเติมท้าย (Suffix) ในการสร้างคำใหม่ได้',
        en: 'Distinguish prefixes from suffixes in English derivational morphology.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายผลกระทบของ Derivational Affix ที่เปลี่ยนความหมายหรือเปลี่ยนชนิดคำ (เช่น happy -> happiness) ได้',
        en: 'Explain how derivational affixes alter word meaning or word class (e.g., happy -> happiness).',
        bloom: 'understanding',
      },
      {
        th: 'วิเคราะห์โครงสร้างคำและเลือกใช้คำที่เติมหน่วยคำให้สอดคล้องกับตำแหน่งทางไวยากรณ์ในประโยคได้',
        en: 'Analyze morphological structure and select the appropriately derived word form for a syntactic slot.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'การสร้างคำด้วยการเติมหน่วยคำ (Affixation) คือกระบวนการนำหน่วยคำเติม (Affix) มาประกอบกับรากคำ (Root/Stem) เพื่อสร้างคำศัพท์ใหม่ โดย Prefix (อุปสรรค) เติมข้างหน้าเพื่อเปลี่ยนความหมาย (เช่น un- + happy -> unhappy) ส่วน Suffix (ปัจจัย) เติมข้างหลังเพื่อเปลี่ยนชนิดคำหรือสร้างคำใหม่ (เช่น happy + -ness -> happiness)',
      en: 'Affixation is a word-formation process that attaches prefixes or suffixes to a base/root to create new words: prefixes typically modify meaning (unhappy), whereas derivational suffixes often change word class (happy -> happiness).',
      altNoteTh: 'ควรแยก Derivational Suffix (เปลี่ยนชนิดคำ/สร้างคำใหม่ เช่น -ness, -ment, -ly, -ize) ออกจาก Inflectional Suffix (ผันรูปไวยากรณ์โดยไม่เปลี่ยนชนิดคำ เช่น -s พหูพจน์, -ed อดีต, -er ขั้นกว่า)',
    },
    concepts: [
      {
        headingTh: '1. Prefix (เปลี่ยนความหมาย) vs Derivational Suffix (เปลี่ยนชนิดคำ)',
        explanationTh: 'โดยทั่วไป Prefix (เช่น un-, dis-, re-, pre-, mis-) จะเปลี่ยนความหมายของคำ (เช่น ปฏิเสธ ทำซ้ำ ล่วงหน้า) โดยมักคงชนิดคำเดิมไว้: happy (Adj) -> unhappy (Adj) ส่วน Derivational Suffix (เช่น -ness, -ity, -ful, -less, -ify, -ly) มักเปลี่ยนชนิดคำของฐาน เช่น beauty (N) -> beautiful (Adj) -> beautifully (Adv)',
        whyItMattersTh: 'ข้อสอบ Error Identification และ Cloze Test วัดความรู้เรื่อง Word Family (การเลือก N, V, Adj, Adv ให้ถูกช่อง) เป็นประจำ',
      },
      {
        headingTh: '2. ลำดับชั้นการเติมหน่วยคำ (Morphological Layering)',
        explanationTh: 'คำที่ซับซ้อนมักเกิดจากการเติมหน่วยคำเป็นชั้น ๆ เช่น จากรากคำ act (V) -> active (Adj) -> activate (V) -> activation (N) หรือจาก happy (Adj) -> unhappy (Adj) -> unhappiness (N) การเข้าใจลำดับชั้นช่วยให้อนุมานความหมายและชนิดคำของคำศัพท์ที่ไม่เคยเห็นมาก่อนได้',
        whyItMattersTh: 'ช่วยเพิ่มคลังคำศัพท์วิชาการได้อย่างรวดเร็วโดยไม่ต้องท่องจำแยกเป็นคำ ๆ',
      },
    ],
    rules: [
      {
        ruleTh: 'คำลงท้ายด้วย -ness, -ity, -tion/-sion, -ment, -ance/-ence เป็นตัวบ่งชี้ชนิดคำ Noun (คำนาม)',
        scopeTh: 'ใช้ระบุและสร้างคำนามจากคำคุณศัพท์หรือคำกริยา',
      },
      {
        ruleTh: 'คำลงท้ายด้วย -ful, -less, -ous, -ive, -able/-ible, -al, -ic เป็นตัวบ่งชี้ชนิดคำ Adjective (คำคุณศัพท์)',
        scopeTh: 'ใช้ระบุและสร้างคำคุณศัพท์เพื่อวางหน้านามหรือหลัง Linking Verb',
      },
      {
        ruleTh: 'คำลงท้ายด้วย -ize/-ise, -ify, -ate, -en เป็นตัวบ่งชี้ชนิดคำ Verb (คำกริยา) และ -ly (เมื่อเติมหลัง Adj) เป็นตัวบ่งชี้ Adverb',
        scopeTh: 'ใช้ระบุและสร้างคำกริยาและคำกริยาวิเศษณ์',
      },
    ],
    patterns: [
      {
        formula: '[Prefix (meaning)] + Root + [Derivational Suffix (word class)]',
        symbols: [
          { symbol: 'Prefix', meaningTh: 'หน่วยคำเติมหน้า เช่น un-, re-, mis-' },
          { symbol: 'Root', meaningTh: 'รากคำหลัก เช่น happy, create, nation' },
          { symbol: 'Suffix', meaningTh: 'หน่วยคำเติมท้าย เช่น -ness, -ive, -ly' },
        ],
        usageNoteTh: 'ในกรณีเติม Suffix ที่เปลี่ยนชนิดคำ เช่น happy -> happiness ต้องเปลี่ยน y เป็น i ก่อนเติม -ness',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'True happiness comes from gratitude.',
        translationTh: 'ความสุขที่แท้จริงเกิดจากความกตัญญู',
        analysisTh: 'happiness เกิดจาก Adjective "happy" + Suffix "-ness" กลายเป็น Abstract Noun',
        tokens: [
          { text: 'True', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'happiness', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Derived Noun (happy + -ness)' },
          { text: 'comes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'from', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'gratitude', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Abstract Noun' },
        ],
      },
      {
        level: 'easy',
        sentence: 'The careless driver caused an accident.',
        translationTh: 'คนขับที่ประมาทก่อให้เกิดอุบัติเหตุ',
        analysisTh: 'careless เกิดจาก Noun "care" + Suffix "-less" (ปราศจาก) กลายเป็น Adjective',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'careless', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Derived Adj (care + -less)' },
          { text: 'driver', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Derived Noun (drive + -er)' },
          { text: 'caused', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'accident', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She explained the complex concept clearly.',
        translationTh: 'เธออธิบายแนวคิดที่ซับซ้อนได้อย่างชัดเจน',
        analysisTh: 'clearly เกิดจาก Adj "clear" + Suffix "-ly" เป็น Adverb ขยายกริยา explained',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'explained', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'complex', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'concept', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'clearly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Derived Adv (clear + -ly)' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They must modernize the outdated system.',
        translationTh: 'พวกเขาต้องปรับปรุงระบบที่ล้าสมัยให้ทันสมัย',
        analysisTh: 'modernize เกิดจาก Adj "modern" + Suffix "-ize" กลายเป็น Verb (ทำให้ทันสมัย)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'must', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal' },
          { text: 'modernize', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Derived Verb (modern + -ize)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'outdated', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'system', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Unexpectedly, the reorganization improved productivity.',
        translationTh: 'อย่างไม่คาดคิด การปรับโครงสร้างองค์กรช่วยเพิ่มผลิตภาพ',
        analysisTh: 'Unexpectedly (un- + expect + -ed + -ly) และ reorganization (re- + organize + -ation) แสดงการซ้อนหน่วยคำหลายชั้น',
        tokens: [
          { text: 'Unexpectedly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Multi-affix Adverb' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'reorganization', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Multi-affix Noun' },
          { text: 'improved', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'productivity', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Derived Noun (productive + -ity)' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มีคำนามจากการเติม Suffix (-ness)',
      sentence: 'True happiness comes from gratitude.',
      translationTh: 'ความสุขที่แท้จริงเกิดจากความกตัญญู',
      bracketNotation: '[S [NP [Adj True] [N happiness]] [VP [V comes] [PP [P from] [NP [N gratitude]]]]]',
    },
    comparisons: [
      {
        structureA: 'Derivational Affix (การสร้างคำใหม่)',
        structureB: 'Inflectional Affix (การผันรูปไวยากรณ์)',
        differenceTh: 'Derivational Affix (เช่น un-, -ness, -ize) สร้างคำใหม่และมักเปลี่ยนชนิดคำ ส่วน Inflectional Affix (เช่น -s พหูพจน์, -ed อดีต, -er ขั้นกว่า) ไม่เปลี่ยนชนิดคำและเป็นเพียงรูปผันทางไวยากรณ์',
        exampleA: 'happy (Adj) -> happiness (N)',
        exampleB: 'happy (Adj) -> happier (Adj)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Prefix ที่เปลี่ยนชนิดคำได้ (en-/em- และ a-) และคำลงท้าย -ly ที่เป็น Adjective',
        detailTh: 'แม้ Prefix ส่วนใหญ่ไม่เปลี่ยนชนิดคำ แต่ en-/em- สามารถเปลี่ยน Noun/Adj เป็น Verb ได้ (large -> enlarge, power -> empower) นอกจากนี้ คำลงท้าย -ly ที่เติมหลัง Noun (ไม่ใช่ Adj) จะเป็น Adjective ไม่ใช่ Adverb เช่น friendly, lovely, costly',
        registerNoteTh: 'พบบ่อยในข้อสอบ Error Identification (เช่น *She smiled friendly ต้องใช้ in a friendly way)',
        example: 'enlarge (V), friendly (Adj), daily (Adj/Adv)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She spoke to us very friendly.',
        corrected: 'She spoke to us in a friendly way.',
        whyTh: 'friendly ลงท้ายด้วย -ly แต่มาจาก Noun (friend + -ly) จึงเป็น Adjective ไม่ใช่ Adverb ขยายกริยา spoke',
      },
      {
        incorrect: 'We need to creative a new plan.',
        corrected: 'We need to create a new plan.',
        whyTh: 'หลัง Infinitive Marker "to" ต้องใช้ Verb (create) ไม่ใช่ Adjective (creative)',
      },
      {
        incorrect: 'His happyness was obvious to everyone.',
        corrected: 'His happiness was obvious to everyone.',
        whyTh: 'คำคุณศัพท์ที่ลงท้ายด้วยพยัญชนะ + y (happy) เมื่อเติม -ness ต้องเปลี่ยน y เป็น i (happiness)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำใดต่อไปนี้เกิดจากการเติม Derivational Suffix เพื่อเปลี่ยนจาก Adjective เป็น Noun?',
        options: [
          { id: 'A', text: 'kindness' },
          { id: 'B', text: 'unkind' },
          { id: 'C', text: 'kinder' },
          { id: 'D', text: 'kindly' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'kind (Adj) + -ness -> kindness (Noun)',
        hints: ['มองหา Suffix ที่สร้างคำนาม เช่น -ness, -ity'],
      },
      {
        promptTh: 'ข้อใดเป็นคำกริยาที่สร้างจาก Adjective "simple" ด้วยการเติม Suffix?',
        options: [
          { id: 'A', text: 'simplicity' },
          { id: 'B', text: 'simplify' },
          { id: 'C', text: 'simply' },
          { id: 'D', text: 'simplistic' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Suffix -ify ใช้สร้าง Verb (simplify = ทำให้ง่ายขึ้น)',
        hints: ['Suffix สร้างกริยามักลงท้ายด้วย -ify, -ize, -ate'],
      },
      {
        promptTh: 'เติมรูปคำที่ถูกต้องของ "accurate": "The scientist checked the ____ of the measurements."',
        acceptedAnswers: ['accuracy'],
        explanationTh: 'ตำแหน่งหลัง "the" และหน้า "of" ต้องการ Noun จึงใช้ accuracy (ความแม่นยำ)',
        hints: ['ต้องการคำนามของ accurate (ลงท้ายด้วย -cy)'],
      },
      {
        promptTh: 'คำว่า "empower" ได้ Prefix ใดมาเปลี่ยนชนิดคำจาก Noun (power) เป็น Verb?',
        options: [
          { id: 'A', text: 'em-' },
          { id: 'B', text: 'power' },
          { id: 'C', text: '-er' },
          { id: 'D', text: 'ไม่มี Prefix' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Prefix em-/en- สามารถเปลี่ยน Noun/Adj ให้เป็น Verb (empower = มอบอำนาจ)',
        hints: ['ดูส่วนหน้าของคำว่า power'],
      },
      {
        promptTh: 'คำใดต่อไปนี้เป็น Adjective แม้จะลงท้ายด้วย -ly?',
        options: [
          { id: 'A', text: 'quickly' },
          { id: 'B', text: 'costly' },
          { id: 'C', text: 'carefully' },
          { id: 'D', text: 'silently' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'costly มาจาก Noun (cost) + -ly จึงเป็น Adjective (แปลว่า มีราคาแพง/สิ้นเปลือง)',
        hints: ['ดูว่ารากคำตัวใดเป็น Noun (ไม่ใช่ Adjective)'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมรูปคำที่ถูกต้องของ "decide": "The team made a quick ____."',
        acceptedAnswers: ['decision'],
        explanationTh: 'หลัง a quick (Det + Adj) ต้องเป็น Noun คือ decision',
      },
      {
        promptTh: 'คำว่า "unbelievable" มีหน่วยคำ (Morphemes) กี่ส่วน และเรียงลำดับอย่างไร?',
        options: [
          { id: 'A', text: '3 ส่วน: un- (Prefix) + believe (Root) + -able (Suffix)' },
          { id: 'B', text: '2 ส่วน: un- + believable' },
          { id: 'C', text: '3 ส่วน: un- + be + lievable' },
          { id: 'D', text: '4 ส่วน: un + be + lieve + able' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'un- (ไม่) + believe (เชื่อ) + -able (สามารถ...ได้) = ไม่น่าเชื่อ',
      },
      {
        promptTh: 'ข้อใดใช้คำผิดชนิดคำในตำแหน่งประโยค?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Her explanation was remarkably clear.' },
          { id: 'B', text: 'We must protect our natural resources.' },
          { id: 'C', text: 'The company plans to expansion its market.' },
          { id: 'D', text: 'Regular exercise improves flexibility.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง plans to ต้องใช้ Verb (expand) ไม่ใช่ Noun (expansion)',
      },
      {
        promptTh: 'กลุ่มคำใดเป็น Noun ทั้งหมดจากการเติม Suffix?',
        options: [
          { id: 'A', text: 'darkness, equality, achievement' },
          { id: 'B', text: 'creative, darkness, organize' },
          { id: 'C', text: 'happiness, simplify, reliable' },
          { id: 'D', text: 'freedom, quickly, careful' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: '-ness, -ity, -ment ล้วนเป็น Nominal Suffix ที่สร้าง Noun ทั้งหมด',
      },
      {
        promptTh: 'เติมรูปคำที่ถูกต้องของ "effect": "The new medicine works ____ in clinical trials."',
        acceptedAnswers: ['effectively'],
        explanationTh: 'ตำแหน่งนี้ขยายกริยา works จึงต้องใช้ Adverb (effectively)',
      },
      {
        promptTh: 'ความหมายของ Prefix "mis-" ในคำว่า "misunderstand" และ "mislead" คือข้อใด?',
        options: [
          { id: 'A', text: 'ผิดพลาด / ไม่ถูกต้อง' },
          { id: 'B', text: 'ทำซ้ำอีกครั้ง' },
          { id: 'C', text: 'ล่วงหน้า / ก่อน' },
          { id: 'D', text: 'เกินกว่าปกติ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'mis- หมายถึง wrongly / badly (ผิดพลาด)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเลือกใช้สมาชิกใน Word Family ของคำว่า "create" ได้ถูกต้องตามตำแหน่งไวยากรณ์?',
        options: [
          { id: 'A', text: 'Creative thinkers often create innovative solutions with great creativity.' },
          { id: 'B', text: 'Creativity thinkers often creative innovative solutions with great create.' },
          { id: 'C', text: 'Create thinkers often creativity innovative solutions with great creative.' },
          { id: 'D', text: 'Creatively thinkers often create innovative solutions with great creative.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Creative (Adj ขยาย thinkers) / create (V) / creativity (N หลัง great)',
        distractorExplanations: {
          B: 'ใช้สลับชนิดคำทั้งหมด',
          C: 'create เป็นกริยา ไม่วางขยาย thinkers แบบนี้',
          D: 'Creatively เป็น Adverb ไม่ขยายคำนาม thinkers',
        },
      },
      {
        promptTh: 'ข้อใดแสดงความแตกต่างระหว่าง Derivational Suffix กับ Inflectional Suffix ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'develop -> development เป็น Derivation (เปลี่ยน V เป็น N) ส่วน develop -> developed เป็น Inflection' },
          { id: 'B', text: 'develop -> developed เป็น Derivation ส่วน develop -> development เป็น Inflection' },
          { id: 'C', text: 'ทั้งคู่เป็น Derivation' },
          { id: 'D', text: 'ทั้งคู่เป็น Inflection' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: '-ment เปลี่ยน Verb เป็น Noun (Derivation) ขณะที่ -ed ผันเป็นรูปอดีตของ Verb เดิม (Inflection)',
        distractorExplanations: {
          B: 'สลับนิยามกัน',
          C: '-ed เป็น Inflectional Suffix',
          D: '-ment เป็น Derivational Suffix',
        },
      },
      {
        promptTh: 'หากเห็นคำว่า "biodiversity" ในบทความวิชาการ การแยกหน่วยคำข้อใดช่วยให้เดาความหมายได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'bio- (ชีวิต) + diverse (หลากหลาย) + -ity (ภาวะ/คำนาม)' },
          { id: 'B', text: 'bi- (สอง) + odiver + -sity' },
          { id: 'C', text: 'bio- (สอง) + diversity (ความเดียว)' },
          { id: 'D', text: 'biodi- + versity (บทกวี)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'bio- (สิ่งมีชีวิต) + diverse (หลากหลาย) + -ity (Noun) = ความหลากหลายทางชีวภาพ',
        distractorExplanations: {
          B: 'bi- แปลว่าสอง แต่ bio- แปลว่าชีวิต',
          C: 'สลับความหมาย bio- และ diverse',
          D: 'แยกหน่วยคำไม่ถูกต้อง',
        },
      },
      {
        promptTh: 'ประโยคใดมีข้อผิดพลาดเกี่ยวกับการใช้ Word Form?',
        options: [
          { id: 'A', text: 'The manager appreciated the employee’s punctual.' },
          { id: 'B', text: 'The manager appreciated the employee’s punctuality.' },
          { id: 'C', text: 'The punctual employee arrived before nine.' },
          { id: 'D', text: 'She always arrives punctually.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง Possessive (the employee’s) ต้องเป็น Noun (punctuality) ไม่ใช่ Adjective (punctual)',
        distractorExplanations: {
          B: 'punctuality เป็น Noun ถูกต้อง',
          C: 'punctual เป็น Adj ขยาย employee ถูกต้อง',
          D: 'punctually เป็น Adv ขยาย arrives ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดเรียงลำดับการสร้างคำของ "unreliability" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'rely (V) -> reliable (Adj) -> unreliable (Adj) -> unreliability (N)' },
          { id: 'B', text: 'rely (V) -> unrely (V) -> unreliability (N)' },
          { id: 'C', text: 'reliable (N) -> unreliable (V) -> unreliability (Adj)' },
          { id: 'D', text: 'rely (Adj) -> reliability (V) -> unreliability (N)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'rely (V) -> reliable (Adj) -> unreliable (Adj) -> unreliability (N) (สังเกตว่า un- ไม่เกาะกับกริยา *unrely)',
        distractorExplanations: {
          B: 'ไม่มีคำว่า *unrely',
          C: 'ระบุชนิดคำผิดทั้งหมด',
          D: 'rely เป็น Verb ไม่ใช่ Adjective',
        },
      },
      {
        promptTh: 'คำว่า "enliven" (ทำให้มีชีวิตชีวา) ประกอบด้วยหน่วยคำใดบ้าง?',
        options: [
          { id: 'A', text: 'en- (Prefix) + live (Root) + -en (Suffix)' },
          { id: 'B', text: 'en- (Suffix) + liven (Root)' },
          { id: 'C', text: 'enli- (Prefix) + ven (Root)' },
          { id: 'D', text: 'live (Prefix) + -en (Suffix)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'มีทั้ง Prefix en- และ Verb-forming Suffix -en ประกบรากคำ live',
        distractorExplanations: {
          B: 'en- อยู่หน้าจึงเป็น Prefix ไม่ใช่ Suffix',
          C: 'แยกหน่วยคำผิด',
          D: 'live เป็นรากคำ ไม่ใช่ Prefix',
        },
      },
    ],
    summary: [
      'Prefix เติมหน้ารากคำเพื่อเปลี่ยนความหมาย (เช่น un-, re-, mis-) โดยมักคงชนิดคำเดิม',
      'Derivational Suffix เติมท้ายรากคำเพื่อสร้างคำใหม่และมักเปลี่ยนชนิดคำ (เช่น happy -> happiness, modern -> modernize)',
      'การรู้ Suffix ประจำชนิดคำ (N, V, Adj, Adv) ช่วยให้เลือกใช้คำได้ตรงตามตำแหน่งโครงสร้างประโยค',
    ],
    summaryEn: 'Affixation forms new words by attaching prefixes (usually altering meaning) and derivational suffixes (often changing word class, such as happy -> happiness).',
    relatedLessons: ['A-M01-L02', 'A-M01-L10', 'A-M01-L11'],
    nextLessonId: 'A-M01-L10',
  }),

  // =========================================================================
  // A-M01-L10: Nominalization
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L10',
    titleEn: 'Nominalization and Register Impact (develop -> development)',
    titleTh: 'การเปลี่ยนเป็นคำนาม (Nominalization: develop -> development และผลต่อระดับภาษา)',
    difficulty: 'advanced',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L09'],
    objectives: [
      {
        th: 'อธิบายความหมายของ Nominalization (การเปลี่ยนกริยาหรือคุณศัพท์ให้เป็นคำนาม) ได้',
        en: 'Define nominalization as turning verbs or adjectives into noun phrases.',
        bloom: 'understanding',
      },
      {
        th: 'วิเคราะห์ผลกระทบของ Nominalization ต่อระดับภาษา (Register) ความกระชับ และความเป็นทางการในงานเขียนวิชาการได้',
        en: 'Analyze the impact of nominalization on register, conciseness, and formality in academic writing.',
        bloom: 'analysis',
      },
      {
        th: 'ปรับเปลี่ยนประโยคภาษาพูดทั่วไปให้เป็นประโยคเชิงวิชาการโดยใช้ Nominalization อย่างเหมาะสม (ไม่เยิ่นเย้อเกินจำเป็น) ได้',
        en: 'Transform everyday clauses into academic sentences using nominalization appropriately without unnecessary wordiness.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Nominalization คือกระบวนการเปลี่ยนคำกริยา (เช่น develop, analyze) หรือคำคุณศัพท์ (เช่น complex, transparent) ให้กลายเป็นคำนาม (เช่น development, analysis, complexity, transparency) เพื่อนำแนวคิดหรือเหตุการณ์ทั้งเหตุการณ์มาวางในตำแหน่งประธานหรือกรรมของประโยค ซึ่งมีผลโดยตรงต่อการยกระดับภาษา (Register) ให้เป็นทางการและเชิงวิชาการมากขึ้น',
      en: 'Nominalization is the grammatical process of converting verbs or adjectives into nouns (e.g., develop -> development, complex -> complexity), enabling whole processes or states to function as noun phrase participants and raising the register toward formal academic style.',
      altNoteTh: 'ในทางวากยสัมพันธ์เชิงหน้าที่ (Systemic Functional Linguistics) เรียก Nominalization ว่าเป็น "Grammatical Metaphor" เพราะทำให้ "กระบวนการ" (Process/Verb) กลายเป็น "สิ่งของ/แนวคิด" (Thing/Noun) เพื่อนำไปวิเคราะห์ต่อยอดในประโยคได้',
    },
    concepts: [
      {
        headingTh: '1. Nominalization กับการยกระดับภาษา (Academic Register)',
        explanationTh: 'เปรียบเทียบ (1) "Because the economy developed rapidly, living standards improved." กับ (2) "The rapid development of the economy improved living standards." ประโยคที่ 2 ใช้ Nominalization (development) ทำให้ทั้งเหตุการณ์กลายเป็นนามวลีเดียวที่เป็นประธานของ improved ส่งผลให้โทนภาษาดูเป็นกลาง เป็นทางการ และเน้นแนวคิดมากกว่าตัวผู้กระทำ',
        whyItMattersTh: 'เป็นหัวใจของการเขียนเรียงความวิชาการ รายงานวิจัย และข้อสอบ Writing ระดับ ม.ปลาย-มหาวิทยาลัย (เช่น IELTS, TGAT, A-Level)',
      },
      {
        headingTh: '2. ข้อควรระวัง: Over-nominalization (การใช้คำนามพร่ำเพรื่อ)',
        explanationTh: 'แม้ Nominalization จะช่วยยกระดับความเป็นทางการ แต่หากใช้ร่วมกับกริยาที่อ่อนแรง (Empty Verbs เช่น make, do, give) โดยไม่จำเป็น เช่น "We made a decision to..." แทนที่จะพูดว่า "We decided to..." จะทำให้ประโยคเยิ่นเย้อและอ่านยาก จึงควรใช้ Nominalization เมื่อต้องการสรุปข้อมูลเก่าเป็นหัวเรื่อง หรือสร้างความเชื่อมโยงเชิงเหตุผลระหว่างแนวคิด',
        whyItMattersTh: 'ช่วยให้นักเรียนเขียนภาษาอังกฤษวิชาการได้ทั้ง "เป็นทางการ" และ "อ่านเข้าใจง่าย" ไปพร้อมกัน',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ Nominalization เพื่อย่ออนุประโยคเหตุผล/เวลาให้เป็นนามวลี (เช่น Because they failed -> Their failure...) เมื่อต้องการโฟกัสที่ผลลัพธ์หรือความสัมพันธ์เชิงตรรกะ',
        scopeTh: 'ใช้ในงานเขียนวิชาการ บทความวิเคราะห์ และรายงาน',
      },
      {
        ruleTh: 'หลัง Nominalization ที่มาจากสกรรมกริยา มักเชื่อมกับกรรมเดิมด้วย Preposition "of" (เช่น develop the city -> the development of the city)',
        scopeTh: 'ใช้สร้างโครงสร้าง NP + PP หลังคำนามนามธรรม',
      },
    ],
    patterns: [
      {
        formula: '[Clause: S + V + O]  =>  [NP: Det + Nominalized N + [PP of + O]]',
        symbols: [
          { symbol: 'Nominalized N', meaningTh: 'คำนามที่แปลงจาก V/Adj เช่น development, implementation' },
          { symbol: 'PP (of + O)', meaningTh: 'บุพบทวลีที่รับบทบาทกรรมเดิม' },
        ],
        usageNoteTh: 'การใส่ Adjective หน้า Nominalized Noun (เช่น rapid development) มาจากการแปลง Adverb (developed rapidly)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The development of clean energy takes time.',
        translationTh: 'การพัฒนาพลังงานสะอาดต้องใช้เวลา',
        analysisTh: 'development (จากการแปลงกริยา develop) เป็นหัวของ NP ประธาน เชื่อมกรรมเดิมด้วย of clean energy',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'development', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Nominalized Noun (develop -> development)' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition เชื่อมกรรมเดิม' },
          { text: 'clean', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'energy', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ of' },
          { text: 'takes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'time', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Her prompt arrival pleased the committee.',
        translationTh: 'การมาถึงอย่างตรงเวลาของเธอทำให้คณะกรรมการพอใจ',
        analysisTh: 'arrival (จาก arrive) + prompt (จาก Adverb promptly) กลายเป็นนามวลีประธานที่มีระดับภาษาทางการขึ้น',
        tokens: [
          { text: 'Her', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive Determiner' },
          { text: 'prompt', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective (เดิมคือ Adv promptly)' },
          { text: 'arrival', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Nominalized Noun (arrive -> arrival)' },
          { text: 'pleased', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'committee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The rapid expansion of urban areas strains infrastructure.',
        translationTh: 'การขยายตัวอย่างรวดเร็วของเขตเมืองสร้างภาระต่อโครงสร้างพื้นฐาน',
        analysisTh: 'ขยายมาจาก "Urban areas expanded rapidly, which strained infrastructure." โดยใช้ expansion แทนกริยา expanded',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'rapid', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'expansion', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Nominalized Noun (expand -> expansion)' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'urban', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'areas', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ of' },
          { text: 'strains', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักเอกพจน์' },
          { text: 'infrastructure', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Data transparency increases public trust.',
        translationTh: 'ความโปร่งใสของข้อมูลช่วยเพิ่มความไว้วางใจของสาธารณชน',
        analysisTh: 'transparency เป็น Nominalization จาก Adjective "transparent" เพื่อสื่อแนวคิดเชิงนามธรรมแบบกระชับ',
        tokens: [
          { text: 'Data', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun Modifier' },
          { text: 'transparency', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Nominalized Noun (transparent -> transparency)' },
          { text: 'increases', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'public', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'trust', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Careful implementation of the policy prevented widespread failure.',
        translationTh: 'การนำนโยบายไปปฏิบัติอย่างรอบคอบช่วยป้องกันความล้มเหลวในวงกว้าง',
        analysisTh: 'มี Nominalization สองจุดคือ implementation (จาก implement) และ failure (จาก fail) ทำให้ประโยคเดียวสื่อความสัมพันธ์เหตุ-ผลได้ครบ',
        tokens: [
          { text: 'Careful', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'implementation', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Nominalized Noun (implement -> implementation)' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'policy', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ of' },
          { text: 'prevented', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'widespread', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'failure', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Nominalized Noun (fail -> failure)' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง NP ของ Nominalization ที่มี PP (of clean energy) รองรับกรรมเดิม',
      sentence: 'The development of clean energy takes time.',
      translationTh: 'การพัฒนาพลังงานสะอาดต้องใช้เวลา',
      bracketNotation: '[S [NP [Det The] [N development] [PP [P of] [NP [Adj clean] [N energy]]]] [VP [V takes] [NP [N time]]]]',
    },
    comparisons: [
      {
        structureA: 'Verbal Style (เน้นการกระทำ/ภาษาพูด)',
        structureB: 'Nominalized Style (เน้นแนวคิด/ภาษาวิชาการ)',
        differenceTh: 'Verbal Style ใช้กริยาและอนุประโยคหลายตัว เล่าเรื่องตรงไปตรงมาและมีชีวิตชีวา ส่วน Nominalized Style ย่อเหตุการณ์เป็นนามวลี ทำให้ระดับภาษาเป็นทางการ กระชับ และเชื่อมโยงเหตุผลในประโยคเดียวได้',
        exampleA: 'Because the population grew rapidly, housing prices rose.',
        exampleB: 'The rapid growth of the population caused a rise in housing prices.',
      },
    ],
    exceptions: [
      {
        titleTh: 'Nominalization แบบ Zero-derivation และ Gerund',
        detailTh: 'นอกจากการเติม Suffix (-tion, -ment, -ity) แล้ว การใช้ Gerund (V-ing) เช่น "Developing clean energy takes time." หรือคำนามรูปเดียวกับกริยา (a rise, a decrease) ก็ถือเป็นรูปแบบหนึ่งของ Nominalization เช่นกัน โดย Gerund จะรักษาความเป็นกริยามากกว่า (รับกรรมตรงได้โดยไม่ต้องมี of)',
        registerNoteTh: 'Gerund มักใช้ในโทนกึ่งทางการถึงทางการ ส่วน Suffix Nominalization (development) ให้โทนวิชาการสูงสุด',
        example: 'Developing the system (Gerund) vs The development of the system (Suffix Nominalization)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The develop of the city was very fast.',
        corrected: 'The development of the city was very fast.',
        whyTh: 'หลัง Determiner "The" และหน้า "of" ต้องเปลี่ยนกริยา develop ให้เป็นรูปคำนาม (development)',
      },
      {
        incorrect: 'The rapidly growth of technology changed our lives.',
        corrected: 'The rapid growth of technology changed our lives.',
        whyTh: 'เมื่อแปลงกริยาเป็นคำนาม (growth) คำขยายที่เคยเป็น Adverb (rapidly) ต้องเปลี่ยนเป็น Adjective (rapid) เพื่อขยายคำนาม',
      },
      {
        incorrect: 'We conducted an investigation of the problem. (ใช้ในบริบทสนทนาทั่วไปที่ต้องการความกระชับ)',
        corrected: 'We investigated the problem.',
        whyTh: 'การใช้ Over-nominalization กับกริยาอ่อน (conducted an investigation) ในบริบทที่ไม่ต้องการเน้นแนวคิดนามธรรม ทำให้ประโยคเยิ่นเย้อโดยไม่จำเป็น',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ข้อใดคือรูป Nominalization ของกริยา "analyze"?',
        options: [
          { id: 'A', text: 'analysis' },
          { id: 'B', text: 'analytical' },
          { id: 'C', text: 'analytically' },
          { id: 'D', text: 'analyzing (Adjective)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'analysis เป็นคำนามที่แปลงมาจากกริยา analyze',
        hints: ['มองหาคำที่เป็น Noun'],
      },
      {
        promptTh: 'หากแปลงประโยค "They decided to cancel the event." เป็นรูป Nominalization ในตำแหน่งประธาน ข้อใดถูกต้อง?',
        options: [
          { id: 'A', text: 'Their decision to cancel the event...' },
          { id: 'B', text: 'Their decide to cancel the event...' },
          { id: 'C', text: 'Their decisive to cancel the event...' },
          { id: 'D', text: 'Their decided to cancel the event...' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'decision เป็นรูป Nominalization ของ decide',
        hints: ['เปลี่ยน decided (V) เป็นคำนามหลัง Their'],
      },
      {
        promptTh: 'เติมคำนามที่ถูกต้องจาก Adjective "complex": "The ____ of the issue requires careful study."',
        acceptedAnswers: ['complexity'],
        explanationTh: 'หลัง The และหน้า of ต้องใช้ Noun ของ complex คือ complexity',
        hints: ['เติม -ity ท้ายคำว่า complex'],
      },
      {
        promptTh: 'ข้อใดแสดงผลกระทบหลักของ Nominalization ต่อระดับภาษา (Register)?',
        options: [
          { id: 'A', text: 'ทำให้ภาษาเป็นทางการมากขึ้นและเหมาะกับงานเขียนวิชาการ' },
          { id: 'B', text: 'ทำให้ภาษาดูเป็นกันเองเหมือนบทสนทนาในชีวิตประจำวัน' },
          { id: 'C', text: 'ทำให้ประโยคขาดประธาน' },
          { id: 'D', text: 'บังคับให้ใช้รูปอดีตกาลเสมอ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Nominalization เป็นกลไกสำคัญที่ทำให้ภาษาเขียนมีโทนเป็นทางการและเป็นกลาง (Academic Register)',
        hints: ['นึกถึงบทความวิจัยและรายงานทางการ'],
      },
      {
        promptTh: 'แปลงวลี "improved dramatically" ให้เป็นรูป Nominalization (Adj + N) ได้อย่างไร?',
        options: [
          { id: 'A', text: 'a dramatic improvement' },
          { id: 'B', text: 'a dramatically improvement' },
          { id: 'C', text: 'a dramatic improve' },
          { id: 'D', text: 'an improvement dramatically' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Adverb (dramatically) เปลี่ยนเป็น Adjective (dramatic) และ Verb (improved) เปลี่ยนเป็น Noun (improvement)',
        hints: ['คำขยายหน้าคำนามต้องเป็น Adjective'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้ Nominalization เพื่อเชื่อมเหตุและผลในงานเขียนวิชาการได้ดีที่สุด?',
        options: [
          { id: 'A', text: 'The introduction of strict laws reduced pollution.' },
          { id: 'B', text: 'They introduced strict laws and so it reduced pollution.' },
          { id: 'C', text: 'Strict laws were introduced by them, reducing it.' },
          { id: 'D', text: 'Because introducing strict laws, pollution reduced.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'The introduction of strict laws ย่ออนุประโยคเหตุการณ์เป็นประธานที่กระชับและเป็นทางการ',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "The effectively implementation of the plan took six months." (พิมพ์เฉพาะคำที่ถูกต้อง)',
        acceptedAnswers: ['effective'],
        explanationTh: 'implementation เป็น Noun จึงต้องขยายด้วย Adjective (effective) ไม่ใช่ Adverb (effectively)',
      },
      {
        promptTh: 'ประโยคใดมีลักษณะ Over-nominalization ที่ควรปรับให้กระชับขึ้นสำหรับงานเขียนทั่วไป?',
        options: [
          { id: 'A', text: 'We made an agreement to meet at noon.' },
          { id: 'B', text: 'We agreed to meet at noon.' },
          { id: 'C', text: 'The meeting started on time.' },
          { id: 'D', text: 'She presented her findings clearly.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'made an agreement to meet เยิ่นเย้อกว่า agreed to meet โดยไม่ได้เพิ่มคุณค่าเชิงวิชาการ',
      },
      {
        promptTh: 'เติมรูป Nominalization ของ "fail": "The ____ of the experiment taught us a valuable lesson."',
        acceptedAnswers: ['failure'],
        explanationTh: 'รูปคำนามของ fail คือ failure',
      },
      {
        promptTh: 'ในประโยค "The rapid development of AI transforms industries." คำว่า "development" เดิมมาจากชนิดคำใด และทำหน้าที่อะไรในประโยคนี้?',
        options: [
          { id: 'A', text: 'มาจาก Verb (develop) และทำหน้าที่เป็นหัวของ NP ประธาน' },
          { id: 'B', text: 'มาจาก Adjective และทำหน้าที่เป็นกรรม' },
          { id: 'C', text: 'มาจาก Adverb และทำหน้าที่เป็นส่วนขยาย' },
          { id: 'D', text: 'มาจาก Noun เดิม และทำหน้าที่เป็นกริยา' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'develop (V) ถูกแปลงเป็น development (N) เพื่อเป็นคำหลักของนามวลีประธาน',
      },
      {
        promptTh: 'ข้อใดแปลง "Because the climate changed rapidly, crops failed." เป็น Nominalized Style ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Rapid climate change led to crop failure.' },
          { id: 'B', text: 'Rapidly climate change led to crop fail.' },
          { id: 'C', text: 'Climate changing rapid led to failed crops.' },
          { id: 'D', text: 'Because rapid climate change, crop failure.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เปลี่ยน changed rapidly -> Rapid climate change และ crops failed -> crop failure เชื่อมด้วยกริยา led to',
      },
    ],
    assessment: [
      {
        promptTh: 'เหตุใดบทความวิชาการและข่าวเศรษฐกิจจึงนิยมใช้ Nominalization (เช่น "The privatization of state enterprises...")?',
        options: [
          { id: 'A', text: 'ช่วยรวมกระบวนการซับซ้อนให้เป็นหัวข้อเดียวเพื่อนำไปวิเคราะห์หรือเชื่อมเหตุผลต่อได้ และสร้างโทนที่เป็นกลาง' },
          { id: 'B', text: 'เพราะภาษาอังกฤษวิชาการห้ามใช้กริยาแท้ในประโยค' },
          { id: 'C', text: 'เพื่อหลีกเลี่ยงการใช้คำบุพบทในประโยค' },
          { id: 'D', text: 'เพื่อให้ประโยคมีระดับภาษาเป็นกันเองมากขึ้น' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Nominalization ช่วยบรรจุข้อมูลทั้งเหตุการณ์ไว้ใน NP เดียวเพื่อวางเป็น Theme/Subject และลดการระบุตัวบุคคล ทำให้โทนเป็นกลางและเป็นทางการ',
        distractorExplanations: {
          B: 'ทุกประโยคสมบูรณ์ยังต้องมีกริยาแท้เสมอ',
          C: 'Nominalization มักเพิ่มการใช้บุพบท of ด้วยซ้ำ',
          D: 'Nominalization ทำให้ภาษาเป็นทางการมากขึ้น ไม่ใช่เป็นกันเอง',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Nominalization ร่วมกับคำขยายและบุพบทได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'The careful evaluation of student performance takes effort.' },
          { id: 'B', text: 'The carefully evaluation of student performance takes effort.' },
          { id: 'C', text: 'The careful evaluate of student performance takes effort.' },
          { id: 'D', text: 'The careful evaluation student performance takes effort.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'careful (Adj) + evaluation (Nominalized N) + of student performance (PP) ถูกต้องตามโครงสร้าง',
        distractorExplanations: {
          B: 'carefully เป็น Adverb ไม่ขยาย Noun evaluation',
          C: 'evaluate เป็น Verb ไม่วางหลัง The careful',
          D: 'ขาด Preposition of เชื่อมกรรมเดิม',
        },
      },
      {
        promptTh: 'ประโยคใดเป็นการใช้ Empty Verb + Nominalization ที่ควรปรับเป็น Verb ตรงเพื่อความกระชับ?',
        options: [
          { id: 'A', text: 'The committee will conduct a review of the application.' },
          { id: 'B', text: 'The committee reviewed the application thoroughly.' },
          { id: 'C', text: 'Careful review of the application revealed two errors.' },
          { id: 'D', text: 'The application passed the final review.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'conduct a review of สามารถเขียนให้กระชับและมีพลังกว่าด้วย review (The committee will review...)',
        distractorExplanations: {
          B: 'ใช้กริยาตรง reviewed กระชับอยู่แล้ว',
          C: 'ใช้ Nominalization เป็นประธานเพื่อเชื่อมกับ revealed อย่างเหมาะสม',
          D: 'ใช้ review เป็นกรรมของ passed อย่างเป็นธรรมชาติ',
        },
      },
      {
        promptTh: 'ข้อใดจับคู่คำเดิมกับรูป Nominalization ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'develop -> development, stable -> stability, refuse -> refusal' },
          { id: 'B', text: 'develop -> developingly, stable -> stably, refuse -> refuseness' },
          { id: 'C', text: 'develop -> develoption, stable -> stabilize, refuse -> refusal' },
          { id: 'D', text: 'develop -> development, stable -> stability, refuse -> refusion' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'development, stability และ refusal ล้วนเป็นรูปคำนามมาตรฐาน',
        distractorExplanations: {
          B: 'เป็น Adverb และคำที่ไม่มีอยู่จริง',
          C: 'stabilize เป็น Verb และ *develoption ไม่มีอยู่จริง',
          D: '*refusion ไม่ใช่รูปมาตรฐานของ refuse',
        },
      },
      {
        promptTh: 'ในประโยค "Lack of sleep impairs concentration." คำใดเป็น Nominalization?',
        options: [
          { id: 'A', text: 'concentration (จาก concentrate)' },
          { id: 'B', text: 'impairs' },
          { id: 'C', text: 'of' },
          { id: 'D', text: 'ไม่มีคำใดเลย' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'concentration มาจากกริยา concentrate + -ion',
        distractorExplanations: {
          B: 'impairs เป็นกริยาหลัก',
          C: 'of เป็น Preposition',
          D: 'มีคำว่า concentration',
        },
      },
      {
        promptTh: 'เมื่อเปลี่ยน "People consume too much sugar, which causes health problems." เป็นประโยคเชิงวิชาการ ข้อใดเหมาะสมที่สุด?',
        options: [
          { id: 'A', text: 'Excessive sugar consumption leads to health problems.' },
          { id: 'B', text: 'Excessively sugar consume leads to health problems.' },
          { id: 'C', text: 'Too much sugar consuming is health problems.' },
          { id: 'D', text: 'The consume of sugar excessive causes health problems.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Excessive sugar consumption (Adj + N + Nominalized N) กระชับ เป็นทางการ และถูกหลักไวยากรณ์',
        distractorExplanations: {
          B: 'ใช้ Adverb และ Verb ผิดตำแหน่ง',
          C: 'โครงสร้างผิดความหมายและไม่เป็นธรรมชาติ',
          D: 'consume เป็น Verb และวาง Adjective หลังคำนามไม่ถูกต้อง',
        },
      },
    ],
    summary: [
      'Nominalization คือการเปลี่ยน V หรือ Adj เป็น Noun (เช่น develop -> development, complex -> complexity)',
      'ช่วยยกระดับภาษา (Register) ให้เป็นทางการ กระชับ และเหมาะกับงานเขียนวิชาการ โดยใช้ Adj ขยายและเชื่อมกรรมเดิมด้วย of',
      'หลีกเลี่ยง Over-nominalization กับกริยาอ่อน (เช่น make a decision -> decide) เมื่อไม่จำเป็นต้องย่อเป็นหัวข้อ',
    ],
    summaryEn: 'Nominalization converts verbs or adjectives into nouns (develop -> development), raising register formality and packaging clauses into noun phrases for academic prose, though overuse with weak verbs should be avoided.',
    relatedLessons: ['A-M01-L09', 'A-M01-L11', 'A-M02-L02'],
    nextLessonId: 'A-M01-L11',
  }),

  // =========================================================================
  // A-M01-L11: Conversion
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L11',
    titleEn: 'Conversion / Zero Derivation (email N -> email V)',
    titleTh: 'การเปลี่ยนหน้าที่คำโดยไม่เปลี่ยนรูป (Conversion: email N -> email V)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L02', 'A-M01-L03', 'A-M01-L09'],
    objectives: [
      {
        th: 'อธิบายความหมายของ Conversion (Zero Derivation) และแยกออกจาก Affixation ได้',
        en: 'Explain conversion (zero derivation) and distinguish it from affixation.',
        bloom: 'understanding',
      },
      {
        th: 'ระบุชนิดคำของคำที่ผ่านกระบวนการ Conversion (เช่น email, Google, water, clean) จากบริบทและรูปผันได้',
        en: 'Identify the word class of converted words (e.g., email, Google, water, clean) using syntactic context and inflection.',
        bloom: 'analysis',
      },
      {
        th: 'ใช้คำที่ผ่าน Conversion (N -> V, V -> N, Adj -> V) ในประโยคภาษาอังกฤษได้อย่างถูกต้องตามธรรมชาติ',
        en: 'Use converted words across categories (N -> V, V -> N, Adj -> V) naturally and accurately in sentences.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Conversion (หรือ Zero Derivation) คือกระบวนการสร้างคำใหม่โดยย้ายคำจากชนิดคำหนึ่งไปยังอีกชนิดคำหนึ่ง "โดยไม่เติม Prefix หรือ Suffix ใด ๆ" เช่น email (Noun: จดหมายอิเล็กทรอนิกส์) -> email (Verb: ส่งอีเมล), water (N) -> water (V: รดน้ำ), empty (Adj) -> empty (V: เทออกให้ว่าง)',
      en: 'Conversion (zero derivation) is a word-formation process that assigns an existing word to a new word class without adding any derivational affix (e.g., email N -> email V).',
      altNoteTh: 'แม้ Conversion จะไม่เติม Derivational Affix แต่เมื่อคำย้ายไปอยู่หมวดใหม่แล้ว จะรับ Inflectional Affix ของหมวดใหม่ได้ทันที เช่น email (V) -> emailed, emailing',
    },
    concepts: [
      {
        headingTh: '1. รูปแบบหลักของ Conversion ในภาษาอังกฤษ',
        explanationTh: 'ภาษาอังกฤษมีความยืดหยุ่นสูงมากในการทำ Conversion โดยมี 4 รูปแบบที่พบบ่อย: (1) N -> V (email, text, bottle, water, chair), (2) V -> N (a guess, a walk, a download), (3) Adj -> V (clean, empty, dry), และ (4) Adj -> N (the poor, a regular)',
        whyItMattersTh: 'ช่วยให้เข้าใจคำศัพท์ยุคใหม่และสำนวนจริงในชีวิตประจำวัน เช่น "I’ll text you", "She chaired the meeting", "Let’s take a walk"',
      },
      {
        headingTh: '2. สัญญาณทางไวยากรณ์ที่ยืนยันการเปลี่ยนชนิดคำ',
        explanationTh: 'เมื่อคำนาม email ถูกแปลงเป็นกริยา คำนั้นจะ (1) วางหลัง Modal/Aux หรือประธานได้ (She will email me), (2) ผันรูปอดีต/เอกพจน์ของกริยาได้ (She emailed me / He emails daily), และ (3) รับกรรมตรงได้ทันที',
        whyItMattersTh: 'ช่วยให้แยกแยะ Conversion ในข้อสอบได้ทันทีโดยไม่สับสนว่าคำที่คุ้นเคยว่าเป็นคำนามทำไมถึงเติม -ed',
      },
    ],
    rules: [
      {
        ruleTh: 'คำที่ผ่าน Conversion (Zero Derivation) ต้องไม่เติม Derivational Affix แต่สามารถรับ Inflectional Affix (-s, -ed, -ing) ของชนิดคำใหม่ได้',
        scopeTh: 'ใช้กับคำแปลงทุกประเภท (N <-> V, Adj -> V)',
      },
      {
        ruleTh: 'คำสองพยางค์บางคู่ที่ผ่าน Conversion มีการเปลี่ยนตำแหน่งการลงเสียงเน้น (Stress Shift) เช่น Noun เน้นพยางค์หน้า (REcord, PREsent, IMport) ส่วน Verb เน้นพยางค์หลัง (reCORD, preSENT, imPORT)',
        scopeTh: 'ใช้ในการออกเสียงและแยกชนิดคำของคำสองพยางค์หลายคู่ในภาษาอังกฤษ',
      },
    ],
    patterns: [
      {
        formula: 'Base Word (Class A) --[Zero Affix]--> New Word (Class B) + [Inflection of Class B]',
        symbols: [
          { symbol: 'Class A -> Class B', meaningTh: 'การเปลี่ยนหมวดคำโดยตรง เช่น N -> V หรือ V -> N' },
          { symbol: 'Inflection', meaningTh: 'การผันรูปตามหมวดใหม่ เช่น emailed, downloads' },
        ],
        usageNoteTh: 'สังเกตคำนำหน้า (a/the) สำหรับ N และรูปผัน (-ed/-ing) หรือ Modal สำหรับ V เพื่อระบุชนิดคำปัจจุบัน',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Please email the report tonight.',
        translationTh: 'กรุณาส่งรายงานทางอีเมลคืนนี้',
        analysisTh: 'email (เดิมเป็น Noun) ถูกใช้เป็น Main Verb หลัง Please ในรูปประโยคคำสั่ง (N -> V Conversion)',
        tokens: [
          { text: 'Please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'Politeness adverb' },
          { text: 'email', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Converted Verb (N -> V)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'report', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'tonight', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb บอกเวลา' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I received your email this morning.',
        translationTh: 'ฉันได้รับอีเมลของคุณเมื่อเช้านี้',
        analysisTh: 'email ในประโยคนี้เป็น Noun ตามหลัง Determiner your และเป็นกรรมของ received',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'received', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive Determiner' },
          { text: 'email', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Noun เดิม' },
          { text: 'this', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'morning', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'คำนามบอกเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She watered the garden before noon.',
        translationTh: 'เธอรดน้ำสวนก่อนเที่ยง',
        analysisTh: 'water (เดิมเป็น Uncountable Noun) ถูกแปลงเป็น Verb และผันรูปอดีตเป็น watered',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'watered', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Converted Verb + -ed' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'garden', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'before', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'noon', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Let us take a quick look at the data.',
        translationTh: 'เรามาดูข้อมูลกันอย่างรวดเร็วสักหน่อย',
        analysisTh: 'look (เดิมเป็น Verb) ถูกแปลงเป็น Countable Noun หลัง a quick (V -> N Conversion)',
        tokens: [
          { text: 'Let', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'us', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรม' },
          { text: 'take', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Bare Infinitive' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'quick', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'look', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Converted Noun (V -> N)' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'data', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Professor Lee will chair the annual conference.',
        translationTh: 'ศาสตราจารย์ลีจะเป็นประธานในการประชุมประจำปี',
        analysisTh: 'chair (เก้าอี้/ตำแหน่งประธาน) ถูกแปลงเป็น Verb แปลว่า "ทำหน้าที่ประธานในที่ประชุม" หลัง Modal will',
        tokens: [
          { text: 'Professor', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Title Noun' },
          { text: 'Lee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Proper Noun ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal Auxiliary' },
          { text: 'chair', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Converted Verb (N -> V)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'annual', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'conference', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่ใช้คำผ่าน Conversion (watered จาก N -> V)',
      sentence: 'She watered the garden before noon.',
      translationTh: 'เธอรดน้ำสวนก่อนเที่ยง',
      bracketNotation: '[S [NP [Pron She]] [VP [V watered] [NP [Det the] [N garden]] [PP [P before] [NP [N noon]]]]]',
    },
    comparisons: [
      {
        structureA: 'Conversion (Zero Derivation)',
        structureB: 'Affixation (Derivation)',
        differenceTh: 'Conversion ย้ายชนิดคำโดยไม่เติม Prefix/Suffix ใด ๆ (email N -> email V, clean Adj -> clean V) ส่วน Affixation ต้องเติมหน่วยคำเพื่อเปลี่ยนชนิดคำ (modern Adj -> modernize V)',
        exampleA: 'empty (Adj) -> empty the box (V)',
        exampleB: 'pure (Adj) -> purify the water (V)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Conversion กับเสียงเน้นคำ (Stress Shift) และการเปลี่ยนเสียงพยัญชนะท้าย',
        detailTh: 'คำสองพยางค์หลายคู่เปลี่ยนตำแหน่ง stress เมื่อเปลี่ยนจาก N เป็น V (เช่น CONduct N vs conDUCT V, PROject N vs proJECT V) และบางคู่เปลี่ยนเสียงพยัญชนะท้ายในรูปเขียนด้วย เช่น advice (N, /s/) vs advise (V, /z/), belief (N) vs believe (V) ซึ่งกรณีหลังถือเป็นกึ่งการแปลงเสียง (Voicing)',
        registerNoteTh: 'พบบ่อยในข้อสอบ Pronunciation และ Speaking',
        example: 'a PREsent (N) vs to preSENT (V); a REcord (N) vs to reCORD (V)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She email me the file yesterday.',
        corrected: 'She emailed me the file yesterday.',
        whyTh: 'เมื่อ email ทำหน้าที่เป็นกริยาในอดีต (yesterday) ต้องผันรูปอดีตเป็น emailed ตามกฎกริยาปกติ',
      },
      {
        incorrect: 'He gave a good advise.',
        corrected: 'He gave good advice.',
        whyTh: 'advice (N) กับ advise (V) ไม่ใช่ Conversion รูปเดียวกัน แต่สะกดต่างกัน (และ advice นับไม่ได้)',
      },
      {
        incorrect: 'เข้าใจว่าคำว่า "text" ใช้ได้เฉพาะเป็นคำนามเท่านั้น',
        corrected: 'I will text you when I arrive. (ใช้เป็น Verb ได้)',
        whyTh: 'text ผ่านกระบวนการ N -> V Conversion และใช้แพร่หลายในความหมายว่า "ส่งข้อความ"',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ข้อใดเป็นตัวอย่างของ Conversion (Zero Derivation)?',
        options: [
          { id: 'A', text: 'email (N) -> email (V)' },
          { id: 'B', text: 'happy (Adj) -> happiness (N)' },
          { id: 'C', text: 'modern (Adj) -> modernize (V)' },
          { id: 'D', text: 'develop (V) -> development (N)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'email เปลี่ยนจาก Noun เป็น Verb โดยไม่เติม Prefix หรือ Suffix ใด ๆ จึงเป็น Conversion',
        hints: ['มองหาคู่ที่รูปฐานเหมือนกันทุกตัวอักษรโดยไม่มี Suffix'],
      },
      {
        promptTh: 'ในประโยค "Please empty the trash bin." คำว่า "empty" ผ่าน Conversion แบบใด?',
        options: [
          { id: 'A', text: 'Adjective -> Verb' },
          { id: 'B', text: 'Noun -> Adjective' },
          { id: 'C', text: 'Verb -> Noun' },
          { id: 'D', text: 'Adverb -> Verb' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'empty เดิมเป็น Adjective (ว่างเปล่า) ถูกนำมาใช้เป็น Verb (เทออกให้ว่าง)',
        hints: ['นึกถึงชนิดคำปกติของ empty ใน "an empty box"'],
      },
      {
        promptTh: 'เติมรูปผันที่ถูกต้องของคำแปลง "text": "She ____ (text) her friend an hour ago."',
        acceptedAnswers: ['texted'],
        explanationTh: 'เมื่อ text เป็น Verb ในอดีต (an hour ago) จะผันรูปปกติเป็น texted',
        hints: ['เติม -ed สำหรับอดีตกาล'],
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "download" ที่ผ่าน Conversion จาก Verb เป็น Noun?',
        options: [
          { id: 'A', text: 'The download finished in ten seconds.' },
          { id: 'B', text: 'Please download this file.' },
          { id: 'C', text: 'We are downloading the update.' },
          { id: 'D', text: 'She downloaded three songs.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'The download มี The นำหน้าและเป็นประธานของ finished จึงเป็น Noun',
        hints: ['มองหาข้อที่มี Determiner (The) นำหน้า'],
      },
      {
        promptTh: 'คำว่า "record" ในข้อใดออกเสียงเน้นที่พยางค์แรก (RE-cord)?',
        options: [
          { id: 'A', text: 'She broke the world record.' },
          { id: 'B', text: 'We will record the lecture.' },
          { id: 'C', text: 'Please record your voice.' },
          { id: 'D', text: 'They recorded a new song.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'world record เป็น Noun จึงเน้นพยางค์แรก (RE-cord) ส่วนข้ออื่นเป็น Verb เน้นพยางค์หลัง (re-CORD)',
        hints: ['Noun เน้นพยางค์หน้า Verb เน้นพยางค์หลัง'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ในประโยค "Who will host the ceremony?" คำว่า "host" ผ่านกระบวนการใด?',
        options: [
          { id: 'A', text: 'Conversion (Noun -> Verb)' },
          { id: 'B', text: 'Affixation (Suffixation)' },
          { id: 'C', text: 'Compounding' },
          { id: 'D', text: 'Nominalization ด้วย -tion' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'host (เจ้าภาพ/พิธีกร N) ถูกใช้เป็นกริยา (เป็นเจ้าภาพ V) โดยไม่เปลี่ยนรูป',
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "bottle" เป็น Verb ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The factory bottles fresh juice every morning.' },
          { id: 'B', text: 'She bought a glass bottle.' },
          { id: 'C', text: 'Two bottles fell on the floor.' },
          { id: 'D', text: 'Put the bottle on the shelf.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'bottles ในข้อ A อยู่หลังประธาน The factory และมีกรรม fresh juice จึงเป็น Verb (บรรจุขวด)',
      },
      {
        promptTh: 'ระบุชนิดคำของ "guess" ในประโยค "That was a brilliant guess." (พิมพ์คำตอบ)',
        acceptedAnswers: ['N', 'Noun'],
        explanationTh: 'guess หลัง a brilliant ทำหน้าที่เป็น Noun (V -> N Conversion)',
      },
      {
        promptTh: 'ประโยคใดมีการเปลี่ยนรูปคำผิดเมื่อใช้ในฐานะ Verb?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'He googled the answer immediately.' },
          { id: 'B', text: 'She dry her hair with a towel.' },
          { id: 'C', text: 'They booked a hotel room online.' },
          { id: 'D', text: 'We cleaned the laboratory yesterday.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ประธานเอกพจน์ She ต้องใช้ dries (หรือ dried ในอดีต) ไม่ใช่ dry รูปฐาน',
      },
      {
        promptTh: 'คำว่า "clean" ในประโยคใดไม่ได้ผ่าน Conversion เป็น Verb?',
        options: [
          { id: 'A', text: 'We clean the classroom every Friday.' },
          { id: 'B', text: 'She cleaned the desk.' },
          { id: 'C', text: 'The classroom looks clean.' },
          { id: 'D', text: 'Please clean your shoes.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'looks clean เป็น Adjective เดิมหลัง Linking Verb ไม่ใช่ Verb',
      },
      {
        promptTh: 'ข้อใดเป็นคู่ Conversion แบบ V -> N ทั้งหมด?',
        options: [
          { id: 'A', text: 'a walk, a run, a guess' },
          { id: 'B', text: 'to email, to water, to chair' },
          { id: 'C', text: 'happiness, decision, arrival' },
          { id: 'D', text: 'greenhouse, textbook, laptop' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'a walk, a run, a guess เป็นคำนามที่แปลงมาจากกริยา walk, run, guess โดยไม่เติม Suffix',
      },
    ],
    assessment: [
      {
        promptTh: 'ความแตกต่างสำคัญระหว่าง Conversion กับ Nominalization ด้วย Suffix (เช่น -ment) คือข้อใด?',
        options: [
          { id: 'A', text: 'Conversion ไม่เติม Derivational Affix แต่ Suffix Nominalization เติมหน่วยคำท้ายเปลี่ยนชนิดคำ' },
          { id: 'B', text: 'Conversion เปลี่ยนเฉพาะ Noun เป็น Adj เท่านั้น' },
          { id: 'C', text: 'Conversion ห้ามผันรูป -s หรือ -ed เด็ดขาด' },
          { id: 'D', text: 'Suffix Nominalization ไม่เปลี่ยนชนิดคำ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Conversion ใช้รูปฐานเดิมโดยไม่เติม Affix (Zero Derivation) ส่วน Suffix Nominalization เติมหน่วยคำ เช่น -ment, -tion',
        distractorExplanations: {
          B: 'Conversion เกิดได้ทั้ง N->V, V->N, Adj->V ฯลฯ',
          C: 'เมื่อเปลี่ยนหมวดแล้ว สามารถรับ Inflectional Affix (-s, -ed) ของหมวดใหม่ได้',
          D: 'Suffix Nominalization เปลี่ยน V/Adj เป็น N',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "bookmark" ในฐานะ Converted Verb ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I bookmarked the research article for later.' },
          { id: 'B', text: 'She placed a paper bookmark inside the novel.' },
          { id: 'C', text: 'This colorful bookmark was a gift.' },
          { id: 'D', text: 'Where is my bookmark?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'bookmarked เติม -ed และมีกรรม the research article จึงเป็น Verb (คั่นหน้า/บันทึกเว็บ)',
        distractorExplanations: {
          B: 'bookmark เป็น Noun',
          C: 'bookmark เป็น Noun',
          D: 'bookmark เป็น Noun',
        },
      },
      {
        promptTh: 'คำสองพยางค์ในข้อใดใช้ Stress Shift แยก Noun ออกจาก Verb?',
        options: [
          { id: 'A', text: 'import (IM-port N vs im-PORT V)' },
          { id: 'B', text: 'email (E-mail N vs e-MAIL V)' },
          { id: 'C', text: 'water (WA-ter N vs wa-TER V)' },
          { id: 'D', text: 'answer (AN-swer N vs an-SWER V)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'import/export/record/present มี Stress Shift ชัดเจนระหว่าง N (พยางค์หน้า) และ V (พยางค์หลัง) ส่วน email, water, answer เน้นพยางค์หน้าทั้งคู่',
        distractorExplanations: {
          B: 'email เน้นพยางค์หน้าทั้ง N และ V',
          C: 'water เน้นพยางค์หน้าทั้ง N และ V',
          D: 'answer เน้นพยางค์หน้าทั้ง N และ V',
        },
      },
      {
        promptTh: 'ประโยค "The rich should support the poor." แสดง Conversion แบบใด?',
        options: [
          { id: 'A', text: 'Adjective -> Noun (กลุ่มบุคคล)' },
          { id: 'B', text: 'Noun -> Verb' },
          { id: 'C', text: 'Verb -> Adjective' },
          { id: 'D', text: 'Preposition -> Noun' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'the + Adjective (rich, poor) ทำหน้าที่เป็นหัวของ NP แทนกลุ่มคน (คนรวย/คนจน) ใช้กริยาพหูพจน์',
        distractorExplanations: {
          B: 'rich และ poor เดิมเป็น Adjective ไม่ใช่ Noun',
          C: 'ไม่ได้ทำหน้าที่ขยายนาม',
          D: 'ไม่ใช่ Preposition',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำแปลง "narrow" (Adj -> V) ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'We narrowed down the list of candidates.' },
          { id: 'B', text: 'They walked along a narrow street.' },
          { id: 'C', text: 'The bridge is too narrow for trucks.' },
          { id: 'D', text: 'He won by a narrow margin.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'narrowed down ผันรูปอดีตของ Verb แปลว่า "คัดกรองให้แคบลง"',
        distractorExplanations: {
          B: 'narrow เป็น Adj ขยาย street',
          C: 'narrow เป็น Adj หลัง is',
          D: 'narrow เป็น Adj ขยาย margin',
        },
      },
      {
        promptTh: 'เหตุใด Conversion จึงเกิดบ่อยในภาษาอังกฤษยุคดิจิทัล (เช่น message -> to message, screenshot -> to screenshot)?',
        options: [
          { id: 'A', text: 'เพราะภาษาอังกฤษมีระบบผันรูปท้ายคำน้อย จึงย้ายคำใน Open Class ข้ามหมวดได้สะดวกและกระชับ' },
          { id: 'B', text: 'เพราะคำศัพท์เทคโนโลยีห้ามเติม Suffix -ize' },
          { id: 'C', text: 'เพราะคำเหล่านี้เป็น Closed Class' },
          { id: 'D', text: 'เพราะไวยากรณ์อังกฤษห้ามใช้กริยาคำเดิมซ้ำ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'การที่ภาษาอังกฤษแทบไม่มีรูปผันประจำหมวดคำตายตัวทำให้ N -> V Conversion เกิดขึ้นได้รวดเร็วและประหยัดคำ',
        distractorExplanations: {
          B: 'ไม่เป็นความจริง คำบางคำก็เติม -ize ได้',
          C: 'คำเหล่านี้อยู่ใน Open Class (N, V)',
          D: 'ไม่เป็นความจริง',
        },
      },
    ],
    summary: [
      'Conversion (Zero Derivation) คือการเปลี่ยนชนิดคำโดยไม่เติม Prefix/Suffix เช่น email (N) -> email (V)',
      'คำที่ย้ายหมวดแล้วจะรับโครงสร้างและรูปผันไวยากรณ์ (-s, -ed, -ing, a/the) ของหมวดใหม่ได้ทันที',
      'คำสองพยางค์บางคู่ (เช่น record, present, import) เปลี่ยน Stress จากพยางค์หน้า (N) เป็นพยางค์หลัง (V)',
    ],
    summaryEn: 'Conversion (zero derivation) shifts a word to another class without affixes (email N -> email V); converted words immediately adopt the inflectional and syntactic behavior of the new class.',
    relatedLessons: ['A-M01-L02', 'A-M01-L03', 'A-M01-L09'],
    nextLessonId: 'A-M01-L12',
  }),

  // =========================================================================
  // A-M01-L12: Compound Words
  // =========================================================================
  createFullLesson({
    id: 'A-M01-L12',
    titleEn: 'Compound Words: Meaning and Head (greenhouse, textbook)',
    titleTh: 'คำประสม (Compound Words: greenhouse, textbook — ความหมายและคำหลัก Head)',
    difficulty: 'upper_intermediate',
    gradeLevels: [10, 11, 12],
    estimatedMinutes: 15,
    prerequisites: ['A-M01-L02', 'A-M01-L09', 'A-M01-L11'],
    objectives: [
      {
        th: 'อธิบายโครงสร้างของ Compound Word และระบุคำหลัก (Right-hand Head) ที่กำหนดชนิดคำและความหมายหลักได้',
        en: 'Explain compound word structure and identify the right-hand head that determines word class and core meaning.',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะความแตกต่างระหว่าง Compound Noun (เช่น greenhouse) กับ Adj + N Phrase (เช่น green house) จาก Stress และความหมายได้',
        en: 'Distinguish compound nouns (e.g., greenhouse) from Adj + N phrases (e.g., green house) by stress and semantics.',
        bloom: 'analysis',
      },
      {
        th: 'จำแนก Endocentric Compounds (เช่น textbook) กับ Exocentric Compounds (เช่น pickpocket) และผันรูปพหูพจน์ได้ถูกต้อง',
        en: 'Distinguish endocentric from exocentric compounds and form compound plurals accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Compound Word (คำประสม) คือคำใหม่ที่เกิดจากการนำคำอิสระตั้งแต่ 2 คำขึ้นไปมารวมกันเป็นหน่วยคำเดียว เช่น greenhouse (เรือนกระจก), textbook (หนังสือเรียน), bittersweet (หวานอมขมกลืน) โดยในภาษาอังกฤษ คำขวาสุดมักเป็นคำหลัก (Right-hand Head) ที่กำหนดชนิดคำ รูปพหูพจน์ และประเภทความหมายหลักของคำประสมนั้น',
      en: 'A compound word combines two or more independent words into a single lexical item (e.g., greenhouse, textbook); in English, the rightmost element is typically the head that determines the compound’s word class and grammatical properties.',
      altNoteTh: 'คำประสมเขียนได้ 3 รูปแบบ: เขียนติดกัน (Closed: textbook, greenhouse), มีขีดกลาง (Hyphenated: well-known, mother-in-law) และเขียนแยกกัน (Open: ice cream, high school) ซึ่งรูปแบบการเขียนขึ้นอยู่กับความนิยมทางพจนานุกรม ไม่ใช่ตัวตัดสินว่าเป็นคำประสมหรือไม่',
    },
    concepts: [
      {
        headingTh: '1. กฎคำหลักทางขวา (Right-hand Head Rule) และความหมาย',
        explanationTh: 'ในคำประสมภาษาอังกฤษ เช่น textbook (N + N -> N) หรือ greenhouse (Adj + N -> N) คำทางขวา (book, house) คือ Head จึงเป็นตัวกำหนดว่าคำประสมทั้งหมดเป็น Noun และเวลาเติมพหูพจน์ก็เติมที่ Head (textbooks, greenhouses) ส่วนคำทางซ้ายทำหน้าที่จำกัดความหมาย (Modifier)',
        whyItMattersTh: 'ช่วยให้รู้ชนิดคำของคำประสมที่แปลกใหม่ได้ทันที เช่น babysit (N + V -> V เพราะ sit เป็น Head), worldwide (N + Adj -> Adj)',
      },
      {
        headingTh: '2. Compound (greenhouse) vs Phrase (green house) และ Endocentric vs Exocentric',
        explanationTh: 'greenhouse (คำประสม) ลงเสียงเน้นที่พยางค์แรก (GREENhouse) และมีความหมายเฉพาะทาง (เรือนกระจกปลูกพืช ไม่จำเป็นต้องมีสีเขียว) ส่วน green house (Adj + N Phrase) ลงเสียงเน้นหนักที่คำหลัง (green HOUSE) แปลตรงตัวว่าบ้านที่ทาสีเขียว นอกจากนี้ คำประสมส่วนใหญ่เป็น Endocentric (textbook เป็นชนิดหนึ่งของ book) แต่บางคำเป็น Exocentric (pickpocket ไม่ใช่ชนิดหนึ่งของ pocket แต่คือคนล้วงกระเป๋า)',
        whyItMattersTh: 'ช่วยแยกความหมายเชิงสำนวนของคำประสมออกจากวลีทั่วไป และช่วยเรื่องการออกเสียงเน้นหนักในข้อสอบ Speaking/Listening',
      },
    ],
    rules: [
      {
        ruleTh: 'คำหลัก (Head) ของคำประสมภาษาอังกฤษมักอยู่ทางขวาสุด (Right-hand Head) และเป็นผู้กำหนดชนิดคำรวมถึงตำแหน่งการเติม -s พหูพจน์ (เช่น textbooks, greenhouses)',
        scopeTh: 'ใช้กับคำประสมมาตรฐานส่วนใหญ่ในภาษาอังกฤษ',
      },
      {
        ruleTh: 'คำประสมที่มี Prepositional Phrase เชื่อมคำนามหลักไว้ทางซ้าย เช่น mother-in-law, passer-by จะเติมรูปพหูพจน์ที่คำหลัก (mothers-in-law, passers-by)',
        scopeTh: 'ใช้กับ Phrasal Compounds ที่มีคำหลักอยู่ด้านหน้า',
      },
    ],
    patterns: [
      {
        formula: '[Modifier (N / Adj / V)] + [Head (determines Word Class & Plural)]',
        symbols: [
          { symbol: 'Modifier', meaningTh: 'คำขยายทางซ้าย (มักรับ Primary Stress ใน Compound Noun)' },
          { symbol: 'Head', meaningTh: 'คำหลักทางขวาที่กำหนดชนิดคำและรับ -s พหูพจน์' },
        ],
        usageNoteTh: 'ตัวอย่าง: black (Adj) + board (N, Head) -> blackboard (N); soft (Adj) + ware (N, Head) -> software (N)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Students brought their new textbooks.',
        translationTh: 'นักเรียนนำหนังสือเรียนเล่มใหม่ของพวกเขามาด้วย',
        analysisTh: 'textbooks เป็น Compound Noun (text + book) ที่มี book เป็น Head จึงเป็น Noun และเติม -s ที่ book',
        tokens: [
          { text: 'Students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'brought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'their', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'textbooks', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Compound Noun (Head = book)' },
        ],
      },
      {
        level: 'easy',
        sentence: 'The botanist works inside a greenhouse.',
        translationTh: 'นักพฤกษศาสตร์ทำงานอยู่ภายในเรือนกระจก',
        analysisTh: 'greenhouse เป็น Compound Noun (green + house) ที่มีความหมายเฉพาะทาง (เรือนกระจก) ต่างจาก green house (บ้านสีเขียว)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'botanist', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'works', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'inside', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'greenhouse', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Compound Noun (Head = house)' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They painted the old green house yesterday.',
        translationTh: 'พวกเขาทาสีบ้านสีเขียวหลังเก่าเมื่อวานนี้',
        analysisTh: 'green house ในที่นี้เขียนแยกและมี Adj (old) ขยายความหมายตรงตัวว่า "บ้านที่มีสีเขียว" จึงเป็น Adj + N Phrase ไม่ใช่ Compound',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'painted', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'old', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'green', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective บอกสี' },
          { text: 'house', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Noun หลัก' },
          { text: 'yesterday', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The well-known author published another bestseller.',
        translationTh: 'นักเขียนผู้มีชื่อเสียงตีพิมพ์หนังสือขายดีอีกเล่มหนึ่ง',
        analysisTh: 'well-known เป็น Hyphenated Compound Adjective (Head = known) และ bestseller เป็น Closed Compound Noun (Head = seller)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'well-known', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Compound Adjective' },
          { text: 'author', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'published', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'another', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'bestseller', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Compound Noun' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Two passers-by helped the injured cyclist.',
        translationTh: 'ผู้ที่เดินผ่านไปมาสองคนช่วยเหลือนักปั่นจักรยานที่บาดเจ็บ',
        analysisTh: 'passers-by เป็น Phrasal Compound Noun ที่มีคำหลักอยู่ทางซ้าย (passer) จึงเติมพหูพจน์ที่ passers',
        tokens: [
          { text: 'Two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Numeral Determiner' },
          { text: 'passers-by', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Plural Compound Noun (Head = passer)' },
          { text: 'helped', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'injured', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'cyclist', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Compound Noun (textbooks) เป็นกรรมตรง',
      sentence: 'Students brought their new textbooks.',
      translationTh: 'นักเรียนนำหนังสือเรียนเล่มใหม่ของพวกเขามาด้วย',
      bracketNotation: '[S [NP [N Students]] [VP [V brought] [NP [Det their] [Adj new] [N textbooks]]]]',
    },
    comparisons: [
      {
        structureA: 'Compound Noun (greenhouse, blackbird)',
        structureB: 'Adj + N Phrase (green house, black bird)',
        differenceTh: 'Compound Noun เน้นเสียงหนักที่พยางค์แรก (GREENhouse) และมีความหมายเฉพาะที่ไม่แยกเป็นส่วน ๆ ส่วน Adj + N Phrase เน้นเสียงหนักที่คำนามหลัง (green HOUSE) และแปลตรงตัวตามสี/ลักษณะ',
        exampleA: 'A blackbird (นกแบล็กเบิร์ด) is singing in the greenhouse (เรือนกระจก).',
        exampleB: 'A black bird (นกสีดำตัวใดก็ได้) landed on the green house (บ้านสีเขียว).',
      },
    ],
    exceptions: [
      {
        titleTh: 'Exocentric Compounds (คำประสมที่ความหมายไม่ได้อยู่ใน Head)',
        detailTh: 'คำประสมบางคำ เช่น pickpocket (นักล้วงกระเป๋า), redhead (คนผมแดง), scarecrow (หุ่นไล่กา) ไม่ได้หมายถึงชนิดหนึ่งของ pocket, head หรือ crow แต่หมายถึงบุคคล/สิ่งอื่นที่เป็นเจ้าของลักษณะนั้น (Head เชิงความหมายอยู่ภายนอก) แต่รูปพหูพจน์ยังคงเติม -s ท้ายคำตามปกติ (pickpockets, redheads)',
        registerNoteTh: 'ในทางภาษาศาสตร์เรียกอีกชื่อว่า Bahuvrihi Compounds',
        example: 'Two pickpockets were arrested near the station.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She has two sister-in-laws.',
        corrected: 'She has two sisters-in-law.',
        whyTh: 'ในคำประสมที่มี Prepositional Phrase (sister-in-law) คำหลักคือ sister จึงต้องเติม -s ที่คำว่า sisters',
      },
      {
        incorrect: 'We saw a very greenhouse in the garden.',
        corrected: 'We saw a very large greenhouse in the garden.',
        whyTh: 'greenhouse เป็น Compound Noun จึงไม่สามารถใช้ very มาขยายโดยตรงได้เหมือน Adj + N Phrase (หรือแม้แต่ใน green house ก็ขยายแค่ green)',
      },
      {
        incorrect: 'He bought three textsbook for the semester.',
        corrected: 'He bought three textbooks for the semester.',
        whyTh: 'ตัวขยาย (text) ใน Compound Noun ไม่เติม -s ต้องเติมพหูพจน์ที่ Head ทางขวา (book -> textbooks)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำใดเป็น Head (คำหลัก) ของคำประสม "textbook" และกำหนดชนิดคำว่าอย่างไร?',
        options: [
          { id: 'A', text: 'book (กำหนดว่าเป็น Noun)' },
          { id: 'B', text: 'text (กำหนดว่าเป็น Verb)' },
          { id: 'C', text: 'ทั้งสองคำเท่ากัน' },
          { id: 'D', text: 'ไม่มี Head' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ตามกฎ Right-hand Head Rule คำทางขวา (book) เป็น Head จึงกำหนดให้ textbook เป็น Noun',
        hints: ['ในภาษาอังกฤษ Head ของคำประสมมักอยู่ทางซ้ายหรือทางขวา?'],
      },
      {
        promptTh: 'ข้อใดคือความหมายของ "greenhouse" เทียบกับ "green house"?',
        options: [
          { id: 'A', text: 'greenhouse = เรือนกระจกปลูกพืช / green house = บ้านสีเขียว' },
          { id: 'B', text: 'greenhouse = บ้านสีเขียว / green house = เรือนกระจก' },
          { id: 'C', text: 'ทั้งคู่มีความหมายเหมือนกันทุกประการ' },
          { id: 'D', text: 'greenhouse เป็น Adjective ส่วน green house เป็น Verb' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'greenhouse เป็น Compound Noun มีความหมายเฉพาะว่าเรือนกระจก ส่วน green house เป็นวลีที่แปลตรงตัวว่าบ้านสีเขียว',
        hints: ['คำประสมมักเกิดความหมายเฉพาะทางที่มากกว่าผลรวมของคำย่อย'],
      },
      {
        promptTh: 'พิมพ์รูปพหูพจน์ที่ถูกต้องของคำประสม "mother-in-law"',
        acceptedAnswers: ['mothers-in-law'],
        explanationTh: 'คำหลักคือ mother จึงเติม -s ที่คำว่า mothers',
        hints: ['หาคำนามหลักที่อยู่หน้า -in-law'],
      },
      {
        promptTh: 'คำประสมใดเป็น Exocentric Compound (ความหมายหลักไม่ได้หมายถึงชนิดหนึ่งของคำขวา)?',
        options: [
          { id: 'A', text: 'pickpocket (นักล้วงกระเป๋า)' },
          { id: 'B', text: 'textbook (หนังสือเรียน)' },
          { id: 'C', text: 'bedroom (ห้องนอน)' },
          { id: 'D', text: 'apple pie (พายแอปเปิล)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'pickpocket ไม่ใช่ชนิดหนึ่งของกระเป๋า (pocket) แต่หมายถึง "คน" ที่ล้วงกระเป๋า จึงเป็น Exocentric Compound',
        hints: ['ตรวจสอบว่า "X เป็นชนิดหนึ่งของ Y" จริงหรือไม่ (เช่น textbook เป็นชนิดหนึ่งของ book)'],
      },
      {
        promptTh: 'คำประสม "babysit" (N + V) มีชนิดคำโดยรวมเป็นอะไร?',
        options: [
          { id: 'A', text: 'Verb (V) ตาม Head ทางขวา (sit)' },
          { id: 'B', text: 'Noun (N) ตามคำทางซ้าย (baby)' },
          { id: 'C', text: 'Adjective (Adj)' },
          { id: 'D', text: 'Adverb (Adv)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'sit เป็น Head ทางขวาและเป็น Verb จึงทำให้ babysit เป็น Verb (เช่น She babysat my kids.)',
        hints: ['ดูชนิดคำของคำที่อยู่ทางขวาสุด'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดเติมรูปพหูพจน์ของ Compound Noun ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'textbooks, greenhouses, passers-by' },
          { id: 'B', text: 'textsbook, greenshouse, passer-bys' },
          { id: 'C', text: 'textbooks, greenshouse, passers-by' },
          { id: 'D', text: 'textsbook, greenhouses, passer-bys' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'textbooks และ greenhouses เติมที่ Head ทางขวา ส่วน passers-by เติมที่ Head ทางซ้าย (passer)',
      },
      {
        promptTh: 'คำว่า "darkroom" (ห้องล้างฟิล์ม) กับ "dark room" (ห้องที่มืด) ต่างกันอย่างไรในการออกเสียง?',
        options: [
          { id: 'A', text: 'darkroom เน้นพยางค์แรก (DARKroom) ส่วน dark room เน้นคำหลัง (dark ROOM)' },
          { id: 'B', text: 'darkroom เน้นคำหลัง (darkROOM) ส่วน dark room เน้นพยางค์แรก (DARK room)' },
          { id: 'C', text: 'ออกเสียงเน้นเท่ากันทั้งคู่' },
          { id: 'D', text: 'darkroom ไม่ออกเสียงเน้นเลย' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Compound Noun มาตรฐานจะเน้นเสียงหนักที่คำแรก ส่วน Adj + N Phrase จะเน้นหนักที่คำนามตัวหลัง',
      },
      {
        promptTh: 'ระบุชนิดคำของ Compound Word "worldwide" ในประโยค "The product gained worldwide recognition." (พิมพ์คำตอบ)',
        acceptedAnswers: ['Adj', 'Adjective'],
        explanationTh: 'world (N) + wide (Adj, Head) -> worldwide เป็น Adjective ขยาย recognition',
      },
      {
        promptTh: 'ข้อใดเป็น Endocentric Compound (X เป็นชนิดหนึ่งของ Y)?',
        options: [
          { id: 'A', text: 'notebook (สมุดบันทึก)' },
          { id: 'B', text: 'scarecrow (หุ่นไล่กา)' },
          { id: 'C', text: 'redhead (คนผมแดง)' },
          { id: 'D', text: 'spoilsport (คนทำลายบรรยากาศ)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'notebook เป็นชนิดหนึ่งของ book จึงเป็น Endocentric Compound ส่วนข้ออื่นหมายถึงสิ่ง/คนที่อยู่นอก Head',
      },
      {
        promptTh: 'ข้อใดใช้คำประสมผิดรูป?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She is a well-known researcher.' },
          { id: 'B', text: 'We attended a three-hours workshop.' },
          { id: 'C', text: 'They bought two laptops.' },
          { id: 'D', text: 'He is my brother-in-law.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'คำประสมที่ทำหน้าที่เป็น Adjective ขยายนาม (three-hour workshop) ห้ามเติม -s ที่คำว่า hour',
      },
      {
        promptTh: 'คำประสม "ice cream" และ "high school" จัดเป็นรูปแบบการเขียนแบบใด?',
        options: [
          { id: 'A', text: 'Open Compound (เขียนเว้นวรรคแต่ทำงานเป็นหน่วยคำเดียว)' },
          { id: 'B', text: 'Closed Compound' },
          { id: 'C', text: 'Hyphenated Compound' },
          { id: 'D', text: 'ไม่ใช่คำประสม' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เขียนแยกกันด้วยช่องว่างแต่มีความหมายรวมเป็นหน่วยเดียว จึงเรียกว่า Open Compound',
      },
    ],
    assessment: [
      {
        promptTh: 'เหตุใดคำว่า "greenhouse" จึงจัดเป็น Compound Word ไม่ใช่เพียง Adjective + Noun Phrase ธรรมดา?',
        options: [
          { id: 'A', text: 'มี Primary Stress ที่พยางค์แรก มีความหมายเฉพาะทาง (เรือนกระจก) และแทรกคำขยายอื่นตรงกลางไม่ได้' },
          { id: 'B', text: 'เพราะคำว่า green ไม่ใช่ Adjective' },
          { id: 'C', text: 'เพราะคำว่า house เป็น Verb' },
          { id: 'D', text: 'เพราะไม่สามารถเติมพหูพจน์ได้' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Compound Noun มีเอกภาพทั้งด้านเสียง (Stress ที่พยางค์แรก) ความหมาย (Idiomatic/Specialized) และโครงสร้าง (แทรกคำอย่าง very ตรงกลางไม่ได้)',
        distractorExplanations: {
          B: 'green เดิมเป็น Adjective',
          C: 'house เป็น Noun',
          D: 'greenhouse เติมพหูพจน์เป็น greenhouses ได้',
        },
      },
      {
        promptTh: 'ข้อใดใช้หลัก Right-hand Head Rule อธิบายชนิดคำของ Compound Word ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'sky (N) + blue (Adj) -> sky-blue (Adj) เพราะ blue เป็น Head' },
          { id: 'B', text: 'sky (N) + blue (Adj) -> sky-blue (N) เพราะ sky เป็น Head' },
          { id: 'C', text: 'under (P) + take (V) -> undertake (P)' },
          { id: 'D', text: 'snow (N) + white (Adj) -> snow-white (N)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำทางขวา (blue = Adj) เป็น Head จึงกำหนดให้ sky-blue เป็น Adjective',
        distractorExplanations: {
          B: 'Head อยู่ทางขวา ไม่ใช่ทางซ้าย',
          C: 'take เป็น V จึงเป็น Verb (undertake)',
          D: 'white เป็น Adj จึงเป็น Adjective (snow-white)',
        },
      },
      {
        promptTh: 'ประโยคใดใช้รูปพหูพจน์ของ Compound Noun ผิดหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'The editors-in-chief approved the article.' },
          { id: 'B', text: 'Two runners-up received medals.' },
          { id: 'C', text: 'Three passer-bys witnessed the event.' },
          { id: 'D', text: 'All textbooks must be returned.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'คำหลักของ passer-by คือ passer จึงต้องเป็น passers-by ไม่ใช่ *passer-bys',
        distractorExplanations: {
          A: 'editors-in-chief เติมที่ editor ถูกต้อง',
          B: 'runners-up เติมที่ runner ถูกต้อง',
          D: 'textbooks เติมที่ book ถูกต้อง',
        },
      },
      {
        promptTh: 'ความแตกต่างระหว่าง Endocentric กับ Exocentric Compound คือข้อใด?',
        options: [
          { id: 'A', text: 'Endocentric มีความหมายเป็นประเภทย่อยของ Head (textbook เป็น book) ส่วน Exocentric ความหมายอยู่นอก Head (pickpocket ไม่ใช่ pocket)' },
          { id: 'B', text: 'Endocentric เขียนติดกัน ส่วน Exocentric มีขีดกลางเสมอ' },
          { id: 'C', text: 'Endocentric เป็น Noun ส่วน Exocentric เป็น Verb เสมอ' },
          { id: 'D', text: 'ไม่มีความแตกต่างกัน' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Endocentric (Head อยู่ภายในความหมาย เช่น textbook, greenhouse ที่เป็นชนิดของ house/เรือน) vs Exocentric (Head อยู่ภายนอก เช่น pickpocket = คน)',
        distractorExplanations: {
          B: 'ไม่เกี่ยวกับการเว้นวรรคหรือขีดกลาง',
          C: 'Exocentric ส่วนใหญ่เป็น Noun (เช่น pickpocket, redhead)',
          D: 'ต่างกันชัดเจนในเชิงความหมาย',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Hyphenated Compound Adjective ขยายคำนามได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She proposed a long-term solution.' },
          { id: 'B', text: 'She proposed a long-terms solution.' },
          { id: 'C', text: 'She proposed a ten-pages report.' },
          { id: 'D', text: 'She proposed a five-years plan.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'a long-term solution ใช้รูปเอกพจน์ใน Compound Modifier หน้าคำนามอย่างถูกต้อง',
        distractorExplanations: {
          B: 'ห้ามเติม -s ที่ long-term',
          C: 'ต้องใช้ ten-page report',
          D: 'ต้องใช้ five-year plan',
        },
      },
      {
        promptTh: 'หากพบคำประสม "smartphone" และ "download" ข้อใดสรุปได้ถูกต้องเกี่ยวกับบทเรียนนี้ทั้งหมด?',
        options: [
          { id: 'A', text: 'คำประสมทั้งสองมี Head ทางขวาที่กำหนดชนิดคำ และอยู่ใน Open Class ที่รับคำศัพท์ยุคใหม่ได้' },
          { id: 'B', text: 'ทั้งสองคำอยู่ใน Closed Class' },
          { id: 'C', text: 'คำแรกเป็น Head ของทั้งสองคำ' },
          { id: 'D', text: 'ไม่สามารถเติมรูปพหูพจน์ได้' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'smartphone (Head = phone, N) และ download (Head = load, V/N) ต่างเป็นคำประสมใน Open Class ที่สะท้อนพลังการสร้างคำใหม่ของภาษาอังกฤษ',
        distractorExplanations: {
          B: 'N และ V เป็น Open Class',
          C: 'Head อยู่ทางขวา',
          D: 'smartphones และ downloads เติมพหูพจน์ได้',
        },
      },
    ],
    summary: [
      'Compound Word รวมคำอิสระ 2+ คำเป็นหน่วยเดียว โดยคำทางขวา (Right-hand Head) กำหนดชนิดคำและรูปพหูพจน์ (เช่น textbook -> textbooks)',
      'Compound Noun (GREENhouse) ต่างจาก Adj + N Phrase (green HOUSE) ทั้งที่ตำแหน่ง Stress และความหมายเฉพาะทาง',
      'Endocentric Compound มีความหมายเป็นชนิดย่อยของ Head (textbook) ส่วน Exocentric Compound ความหมายอยู่นอก Head (pickpocket)',
    ],
    summaryEn: 'Compound words combine independent words into one lexical item; the right-hand head typically determines word class and pluralization (textbooks), while stress and specialized meaning distinguish compounds (greenhouse) from phrases (green house).',
    relatedLessons: ['A-M01-L02', 'A-M01-L09', 'A-M02-L01'],
    nextLessonId: 'A-M02-L01',
  }),
];
