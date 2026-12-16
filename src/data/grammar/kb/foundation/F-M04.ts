import { createFullLesson } from '../lessonFactory.ts';
import type { GrammarLesson } from '../../../../lib/grammar/types.ts';

export const F_M04_LESSONS: GrammarLesson[] = [
  // =========================================================================
  // F-M04-L01: Noun Phrase (NP)
  // =========================================================================
  createFullLesson({
    id: 'F-M04-L01',
    titleEn: 'Noun Phrase (NP)',
    titleTh: 'นามวลี (Noun Phrase: NP)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M02-L01'],
    objectives: [
      {
        th: 'ระบุคำหลัก (Head Noun) และคำกำหนดนาม (Determiner) ภายในนามวลี (NP) ได้',
        en: 'Identify the head noun and determiner inside a noun phrase (NP).',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายได้ว่าเหตุใดคำนามคำเดียวหรือคำสรรพนามจึงสามารถเป็น NP ทั้งก้อนได้',
        en: 'Explain why a single noun or pronoun can function as a complete NP.',
        bloom: 'understanding',
      },
      {
        th: 'สร้างและใช้นามวลีในตำแหน่งประธาน (S) และกรรม (O) ของประโยคได้อย่างถูกต้อง',
        en: 'Construct and use noun phrases accurately in subject and object positions.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'นามวลี (Noun Phrase: NP) คือกลุ่มคำที่มีคำนาม (Noun) หรือคำสรรพนาม (Pronoun) เป็นคำหลัก (Head) และอาจมีคำกำหนดนาม (Determiner) เช่น a, the, my หรือส่วนขยายอื่นประกอบอยู่ด้วย โดยทั้งกลุ่มทำหน้าที่เสมือนคำนามหนึ่งหน่วยในประโยค',
      en: 'A Noun Phrase (NP) is a phrase headed by a noun (or pronoun), optionally accompanied by determiners (e.g., a, the, my) and modifiers, functioning as a single nominal unit in a sentence.',
      altNoteTh: 'ในระดับมัธยมต้นบางตำราอาจเรียกรวมทั้ง Det และ Adj ว่า "คำขยายนาม" แต่ในระบบโครงสร้างวลี เราแยก Determiner (Det) ออกจาก Adjective (Adj) อย่างชัดเจน',
    },
    concepts: [
      {
        headingTh: 'คำหลัก (Head Noun) คือหัวใจของ NP',
        explanationTh:
          'ในนามวลีเช่น "the beautiful girl" คำว่า "girl" คือคำหลัก (Head Noun) ที่กำหนดความหมายหลักและจำนวนเอกพจน์/พหูพจน์ของวลีทั้งก้อน ส่วน "the" และ "beautiful" เป็นส่วนประกอบที่มาช่วยระบุและขยาย "girl" ดังนั้นการผันกริยา (Subject-Verb Agreement) จะต้องอิงตาม Head Noun เสมอ',
        whyItMattersTh:
          'ช่วยให้ผู้เรียนหาประธานที่แท้จริงของประโยคยาว ๆ ได้แม่นยำ และเลือกใช้กริยาเอกพจน์หรือพหูพจน์ได้ไม่ผิดพลาด',
      },
      {
        headingTh: 'NP ไม่จำเป็นต้องมีหลายคำเสมอไป',
        explanationTh:
          'แม้คำว่า "วลี" ในภาษาไทยมักชวนให้คิดถึงกลุ่มคำ 2 คำขึ้นไป แต่ในไวยากรณ์เชิงโครงสร้าง คำนามนับไม่ได้พหูพจน์ ชื่อเฉพาะ หรือคำสรรพนามเพียงคำเดียว เช่น "Water", "Bangkok", "Students", "She" ก็ถือเป็น NP ที่มีเพียง Head เพียงตัวเดียว',
        whyItMattersTh:
          'ทำให้การแบ่งโครงสร้างประโยคเป็น [S] [V] [O] มีความสม่ำเสมอ เพราะทุกตำแหน่งของประธานและกรรมล้วนบรรจุ NP ทั้งสิ้น',
      },
    ],
    rules: [
      {
        ruleTh: 'คำนามเอกพจน์ที่นับได้ (Singular Countable Noun) โดยทั่วไปต้องมี Determiner นำหน้าเพื่อสร้าง NP ที่สมบูรณ์',
        scopeTh: 'ใช้ในประโยคทั่วไป เช่น "a book", "the girl", "my pen" (ยกเว้นชื่อเฉพาะหรือสำนวนเฉพาะ)',
      },
      {
        ruleTh: 'โครงสร้างพื้นฐานของ NP ในภาษาอังกฤษเรียงลำดับเป็น Determiner + (Adjective) + Head Noun',
        scopeTh: 'คำกำหนดนาม (a, the, this, my) ต้องอยู่หน้าสุดก่อนคำคุณศัพท์เสมอ เช่น "the beautiful girl" ไม่ใช่ *"beautiful the girl"',
      },
    ],
    patterns: [
      {
        formula: 'NP → (Det) + (Adj)* + N',
        symbols: [
          { symbol: 'NP', meaningTh: 'นามวลี (Noun Phrase)' },
          { symbol: '(Det)', meaningTh: 'คำกำหนดนาม เช่น a, an, the, my, this (มีหรือไม่มีก็ได้ตามชนิดคำนาม)' },
          { symbol: '(Adj)*', meaningTh: 'คำคุณศัพท์ขยายนาม (ใส่ได้ศูนย์คำหรือมากกว่า)' },
          { symbol: 'N', meaningTh: 'คำนามหลัก (Head Noun)' },
        ],
        usageNoteTh: 'นอกจากโครงสร้างหลักนี้ NP ยังอาจเป็น Pronoun เดี่ยว (เช่น he, them) ได้ด้วย',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The girl smiled.',
        translationTh: 'เด็กหญิงคนนั้นยิ้ม',
        analysisTh: '"The girl" เป็น NP ทำหน้าที่ประธาน (S) ประกอบด้วย Det (The) + Head Noun (girl)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำกำหนดนามชี้เฉพาะ' },
          { text: 'girl', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head Noun ของ NP ประธาน' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาอกรรม' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I bought a new book.',
        translationTh: 'ฉันซื้อหนังสือเล่มใหม่หนึ่งเล่ม',
        analysisTh: 'มี 2 NP ได้แก่ "I" (Pron เดี่ยวทำหน้าที่ S) และ "a new book" (Det + Adj + N ทำหน้าที่ O)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามเป็น NP เดี่ยว' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head Noun ของ NP กรรม' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The beautiful girl won the prize.',
        translationTh: 'เด็กหญิงผู้สวยงามคนนั้นชนะรางวัล',
        analysisTh: 'NP ประธานคือ "The beautiful girl" (Head = girl) และ NP กรรมคือ "the prize" (Head = prize)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'beautiful', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'girl', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'won', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'prize', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'My two cats love fresh fish.',
        translationTh: 'แมวสองตัวของฉันชอบปลาสด',
        analysisTh: '"My two cats" เป็น NP พหูพจน์ (Head = cats) ส่วน "fresh fish" เป็น NP ไม่มี Det นำหน้า',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'จำนวนนับในตำแหน่งขยายหลัง Possessive Det' },
          { text: 'cats', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'love', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'fresh', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'fish', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Those tall trees protect the old house.',
        translationTh: 'ต้นไม้สูงเหล่านั้นปกป้องบ้านหลังเก่า',
        analysisTh: 'ทั้งประธานและกรรมเป็น NP ที่มี 3 องค์ประกอบ (Det + Adj + N) โดย Head ของทั้งสองคือ trees และ house',
        tokens: [
          { text: 'Those', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'tall', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'trees', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'protect', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'old', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'house', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง NP: the beautiful girl ในประโยค',
      sentence: 'The beautiful girl smiled.',
      translationTh: 'เด็กหญิงผู้สวยงามคนนั้นยิ้ม',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [Adj beautiful] [N girl]] [VP [V smiled]]]',
    },
    comparisons: [
      {
        structureA: 'Single Noun (N)',
        structureB: 'Noun Phrase (NP)',
        differenceTh: 'N เป็นชนิดของคำ (Word Class) เพียงคำเดียว ส่วน NP เป็นระดับวลี (Phrase) ที่อาจมีแค่ N คำเดียว หรือมี Det/Adj มารวมเป็นก้อนเดียวกัน',
        exampleA: 'girl (Word Class = N)',
        exampleB: 'the beautiful girl (Phrase = NP)',
      },
    ],
    exceptions: [
      {
        titleTh: 'NP ที่ไม่มี Determiner (Bare NP)',
        detailTh: 'คำนามพหูพจน์ทั่วไป คำนามนับไม่ได้ และชื่อเฉพาะ สามารถเป็น NP ได้โดยไม่ต้องมี a/an/the นำหน้าเมื่อกล่าวถึงโดยทั่วไป',
        registerNoteTh: 'ใช้ได้ทั้งภาษาพูดและภาษาเขียนที่เป็นทางการ',
        example: 'Cats like milk. / Bangkok is busy.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Beautiful the girl is kind.',
        corrected: 'The beautiful girl is kind.',
        whyTh: 'วาง Adjective ไว้หน้า Determiner ซึ่งผิดลำดับของ NP ในภาษาอังกฤษ (ต้องวาง Det ก่อน Adj เสมอ)',
      },
      {
        incorrect: 'She bought red apple.',
        corrected: 'She bought a red apple.',
        whyTh: 'apple เป็นคำนามนับได้เอกพจน์ จึงต้องมี Determiner (เช่น a) นำหน้าเพื่อสร้าง NP ที่สมบูรณ์',
      },
      {
        incorrect: 'The my bag is heavy.',
        corrected: 'My bag is heavy.',
        whyTh: 'Central Determiner อย่าง article (the) และ possessive determiner (my) ใช้ซ้อนกันหน้าคำนามเดียวกันไม่ได้',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ข้อใดคือ Head Noun ของนามวลี "the tall boy"?',
        options: [
          { id: 'A', text: 'the' },
          { id: 'B', text: 'tall' },
          { id: 'C', text: 'boy' },
          { id: 'D', text: 'the tall' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: '"boy" เป็นคำนามหลัก (Head Noun) ส่วน "the" เป็น Determiner และ "tall" เป็น Adjective ที่มาขยาย boy',
        hints: ['Head Noun ต้องเป็นคำนาม (Noun) ที่เป็นแกนความหมายหลักของวลี'],
      },
      {
        promptTh: 'ในประโยค "My sister read a comic book." นามวลี (NP) ที่ทำหน้าที่กรรมคือข้อใด?',
        options: [
          { id: 'A', text: 'My sister' },
          { id: 'B', text: 'read a comic' },
          { id: 'C', text: 'a comic book' },
          { id: 'D', text: 'book' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'กรรมของกริยา read คือ NP ทั้งก้อน ได้แก่ "a comic book" (ไม่ใช่แค่คำว่า book คำเดียว)',
        hints: ['ลองถามว่า "อ่านอะไร?" คำตอบทั้งกลุ่มคำคือ NP กรรม'],
      },
      {
        promptTh: 'คำว่า "the" ในวลี "the old house" จัดเป็นชนิดของคำ (Word Class) ใด?',
        options: [
          { id: 'A', text: 'Noun (N)' },
          { id: 'B', text: 'Determiner (Det)' },
          { id: 'C', text: 'Adjective (Adj)' },
          { id: 'D', text: 'Pronoun (Pron)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'the, a, an, this, my จัดอยู่ในหมวด Determiner (Det) ที่วางหน้าสุดของ NP',
        hints: ['คำที่ใช้นำหน้านามเพื่อระบุความชี้เฉพาะเรียกว่าอะไร'],
      },
      {
        promptTh: 'จงเรียงคำต่อไปนี้ให้เป็น NP ที่ถูกต้อง: "cat / a / cute"',
        type: 'fill_blank',
        acceptedAnswers: ['a cute cat'],
        explanationTh: 'ลำดับที่ถูกต้องของ NP คือ Determiner (a) + Adjective (cute) + Head Noun (cat)',
        hints: ['เริ่มด้วย Determiner ตามด้วย Adjective และปิดท้ายด้วย Head Noun'],
      },
      {
        promptTh: 'ในประโยค "They like music." มี NP ทั้งหมดกี่ก้อน?',
        options: [
          { id: 'A', text: '1 ก้อน' },
          { id: 'B', text: '2 ก้อน' },
          { id: 'C', text: '3 ก้อน' },
          { id: 'D', text: 'ไม่มี NP' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มี 2 NP คือ "They" (สรรพนามเป็น NP ประธาน) และ "music" (คำนามนับไม่ได้เป็น NP กรรม)',
        hints: ['นับทั้งประธานและกรรมที่เป็นหน่วยนามในประโยค'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดเรียงลำดับองค์ประกอบของ NP ได้ถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'small a dog' },
          { id: 'B', text: 'a small dog' },
          { id: 'C', text: 'dog a small' },
          { id: 'D', text: 'the my dog' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ต้องวาง Determiner (a) ไว้หน้า Adjective (small) และตามด้วย Head Noun (dog)',
      },
      {
        promptTh: 'ในประโยค "The young students passed the hard exam." Head Noun ของ NP ประธานคือคำใด?',
        options: [
          { id: 'A', text: 'young' },
          { id: 'B', text: 'students' },
          { id: 'C', text: 'exam' },
          { id: 'D', text: 'The' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'NP ประธานคือ "The young students" ซึ่งมีคำนามหลักคือ "students"',
      },
      {
        promptTh: 'ประโยคใดใช้นามวลี (NP) ได้ถูกต้องสมบูรณ์?',
        options: [
          { id: 'A', text: 'He bought new car yesterday.' },
          { id: 'B', text: 'He bought a new car yesterday.' },
          { id: 'C', text: 'He bought new a car yesterday.' },
          { id: 'D', text: 'He bought the my car yesterday.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'car เป็นนามนับได้เอกพจน์ ต้องมี Determiner (a) นำหน้าหน้าคำคุณศัพท์ new',
      },
      {
        promptTh: 'จงเติม Determiner ที่เหมาะสมลงใน NP: "___ honest man helped us."',
        type: 'fill_blank',
        acceptedAnswers: ['an', 'the'],
        allowAmbiguousMultipleAnswers: true,
        explanationTh: 'honest ออกเสียงขึ้นต้นด้วยสระ (/ɒ/) จึงใช้ "an" หรือใช้ "the" เมื่อชี้เฉพาะ',
      },
      {
        promptTh: 'คำใดในประโยค "Her little brother loves sweet mangoes." ไม่ได้อยู่ใน NP เดียวกับ "brother"?',
        options: [
          { id: 'A', text: 'Her' },
          { id: 'B', text: 'little' },
          { id: 'C', text: 'brother' },
          { id: 'D', text: 'sweet' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: '"Her little brother" เป็น NP ประธาน ส่วน "sweet" อยู่ใน NP กรรม ("sweet mangoes")',
      },
      {
        promptTh: 'ข้อใดกล่าวถูกต้องเกี่ยวกับ "She" ในประโยค "She plays tennis."?',
        options: [
          { id: 'A', text: 'เป็น Pron ที่ทำหน้าที่เป็น NP ประธานได้ด้วยตนเอง' },
          { id: 'B', text: 'ไม่ใช่ NP เพราะมีคำเดียว' },
          { id: 'C', text: 'ต้องมี the นำหน้าเสมอ' },
          { id: 'D', text: 'เป็น Head Noun ประเภทคำนามเฉพาะ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'คำสรรพนาม (Pron) สามารถทำหน้าที่เป็น NP ทั้งก้อนได้โดยไม่ต้องมี Determiner หรือส่วนขยาย',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดระบุ NP ทั้งก้อนในประโยค "A clever fox tricked the proud crow." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'clever fox และ proud crow' },
          { id: 'B', text: 'A clever fox และ the proud crow' },
          { id: 'C', text: 'fox และ crow เท่านั้น' },
          { id: 'D', text: 'A clever และ the proud' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'NP ต้องนับรวม Determiner, Adjective และ Head Noun เข้าด้วยกันเป็นหน่วยเดียว',
        distractorExplanations: {
          A: 'ขาด Determiner (A และ the) ซึ่งเป็นส่วนหนึ่งของ NP',
          C: 'ระบุเฉพาะ Head Noun ยังไม่ครอบคลุมทั้งวลี',
          D: 'ขาด Head Noun (fox และ crow) วลีจึงไม่สมบูรณ์',
        },
      },
      {
        promptTh: 'ข้อใดผิดหลักโครงสร้าง Noun Phrase?',
        options: [
          { id: 'A', text: 'these interesting stories' },
          { id: 'B', text: 'my favorite song' },
          { id: 'C', text: 'happy the children' },
          { id: 'D', text: 'fresh cold water' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Det (the) ต้องมาก่อน Adj (happy) เป็น "the happy children"',
        distractorExplanations: {
          A: 'ถูกต้อง: Det (these) + Adj (interesting) + N (stories)',
          B: 'ถูกต้อง: Det (my) + Adj (favorite) + N (song)',
          D: 'ถูกต้อง: water เป็นนามนับไม่ได้ จึงไม่มี Det ได้',
        },
      },
      {
        promptTh: 'หากเปลี่ยน Head Noun ของ "the big red apple" ให้เป็นพหูพจน์ จะได้ NP ใด?',
        options: [
          { id: 'A', text: 'the big red apples' },
          { id: 'B', text: 'the bigs red apples' },
          { id: 'C', text: 'a big red apples' },
          { id: 'D', text: 'the big reds apple' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ในภาษาอังกฤษ เฉพาะ Head Noun (apple → apples) เท่านั้นที่ผันเป็นพหูพจน์ ส่วน Adjective ไม่เติม -s',
        distractorExplanations: {
          B: 'Adjective (big) ไม่เติม -s เมื่อขยายนามพหูพจน์',
          C: 'a ใช้กับนามเอกพจน์เท่านั้น ไม่ใช้กับ apples',
          D: 'red เป็น Adj ไม่เติม -s และต้องเปลี่ยนที่ apple',
        },
      },
      {
        promptTh: 'โครงสร้างใดต่อไปนี้ตรงกับ NP "an old wooden box"?',
        options: [
          { id: 'A', text: 'Det + N + Adj + N' },
          { id: 'B', text: 'Det + Adj + Adj + N' },
          { id: 'C', text: 'Pron + Adj + Adj + N' },
          { id: 'D', text: 'Det + Adv + Adj + N' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'an (Det) + old (Adj) + wooden (Adj) + box (N)',
        distractorExplanations: {
          A: 'old เป็น Adj ไม่ใช่ N',
          C: 'an เป็น Det (article) ไม่ใช่ Pron',
          D: 'old เป็น Adj ขยาย box ไม่ใช่ Adv',
        },
      },
      {
        promptTh: 'ประโยคใดมี NP ที่ไม่มี Determiner แต่ถูกต้องตามไวยากรณ์?',
        options: [
          { id: 'A', text: 'Boy plays football.' },
          { id: 'B', text: 'Honesty builds trust.' },
          { id: 'C', text: 'Cat sleeps on sofa.' },
          { id: 'D', text: 'Teacher gave homework.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Honesty และ trust เป็นนามนับไม่ได้แบบนามธรรม จึงเป็น NP ได้โดยไม่ต้องมี Det',
        distractorExplanations: {
          A: 'Boy เป็นนามนับได้เอกพจน์ ต้องมี Det เช่น The boy / A boy',
          C: 'Cat และ sofa เป็นนามนับได้เอกพจน์ ต้องมี Det',
          D: 'Teacher เป็นนามนับได้เอกพจน์ ต้องมี Det เช่น The teacher',
        },
      },
      {
        promptTh: 'ข้อใดวิเคราะห์หน้าที่ของคำใน "his blue jacket" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'his = Head, blue = Modifier, jacket = Modifier' },
          { id: 'B', text: 'his = Det, blue = Adj, jacket = Head Noun' },
          { id: 'C', text: 'his = Pron, blue = Adv, jacket = Head Noun' },
          { id: 'D', text: 'his = Det, blue = Head, jacket = Modifier' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'his ทำหน้าที่ Det, blue เป็น Adj ขยายนาม และ jacket เป็น Head Noun ของ NP',
        distractorExplanations: {
          A: 'Head ต้องเป็น jacket ไม่ใช่ his',
          C: 'his หน้าคำนามเป็น Possessive Det และ blue ขยายนามเป็น Adj ไม่ใช่ Adv',
          D: 'blue เป็นคำคุณศัพท์ขยายนาม ไม่ใช่ Head ของ NP',
        },
      },
    ],
    summary: [
      'Noun Phrase (NP) มีคำนาม (Head Noun) หรือสรรพนามเป็นแกนหลักของวลี',
      'ลำดับพื้นฐานของ NP คือ Determiner + (Adjective) + Head Noun เช่น the beautiful girl',
      'NP ทำหน้าที่หลักเป็นประธาน (S) หรือกรรม (O) ในประโยค และกำหนดการผันกริยาตาม Head Noun',
    ],
    summaryEn: 'A Noun Phrase (NP) is centered on a head noun or pronoun, typically ordered as Det + (Adj)* + N.',
    relatedLessons: ['F-M04-L02', 'F-M04-L06', 'F-M05-L01'],
    nextLessonId: 'F-M04-L02',
  }),

  // =========================================================================
  // F-M04-L02: Verb Phrase (VP)
  // =========================================================================
  createFullLesson({
    id: 'F-M04-L02',
    titleEn: 'Verb Phrase (VP)',
    titleTh: 'กริยาวลี (Verb Phrase: VP)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M04-L01', 'F-M02-L03'],
    objectives: [
      {
        th: 'แยกความแตกต่างระหว่างกลุ่มคำกริยา (Verb Group) กับกริยาวลี (VP) ในระดับโครงสร้างประโยคได้',
        en: 'Distinguish between a verb group and a full Verb Phrase (VP) in constituent structure.',
        bloom: 'understanding',
      },
      {
        th: 'ระบุองค์ประกอบภายใน VP เช่น Modal, Auxiliary, Main Verb และกรรมหรือส่วนเติมเต็มได้',
        en: 'Identify constituents inside a VP including modals, auxiliaries, main verbs, and complements.',
        bloom: 'recognition',
      },
      {
        th: 'วิเคราะห์และสร้าง VP เพื่อทำหน้าที่ภาคแสดง (Predicate) ของประโยคได้อย่างถูกต้อง',
        en: 'Analyze and construct VPs functioning as the predicate of a clause.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาวลี (Verb Phrase: VP) ในไวยากรณ์เชิงโครงสร้าง คือวลีที่มีกริยาหลัก (Main Verb) เป็นหัวใจ พร้อมด้วยกริยาช่วย (Modal/Auxiliary) และส่วนเติมเต็มหรือกรรม (เช่น NP, PP, AdjP) ที่กริยานั้นต้องการ เพื่อทำหน้าที่ภาคแสดง (Predicate) ของประโยค',
      en: 'In constituent grammar, a Verb Phrase (VP) is headed by a main verb and includes any auxiliary/modal verbs plus its required objects, complements, or modifiers, forming the predicate of a sentence.',
      altNoteTh: 'ในตำราไวยากรณ์ดั้งเดิมบางเล่ม คำว่า "Verb Phrase" หมายถึงเฉพาะกลุ่มกริยาช่วย+กริยาหลัก (เช่น can speak) ซึ่งในบทนี้เราจะเรียกว่า "Verb Group" เพื่อไม่ให้สับสนกับ VP ทั้งภาคแสดง (can speak English)',
    },
    concepts: [
      {
        headingTh: 'Verb Group (กลุ่มกริยา) vs. VP (กริยาวลีทั้งภาคแสดง)',
        explanationTh:
          'ในประโยค "She can speak English." คำว่า "can speak" เป็นเพียงกลุ่มกริยา (Verb Group = Modal + V) แต่เมื่อมองเป็นโครงสร้างประโยค S → NP + VP ตัว VP จะครอบคลุมทั้ง "can speak English" เพราะ "English" เป็นกรรมที่ถูกกริยา speak บังคับให้มีอยู่ในภาคแสดงด้วย',
        whyItMattersTh:
          'ทำให้การแบ่งประโยคเป็นก้อนประธาน (NP) และก้อนภาคแสดง (VP) ตรงกับโครงสร้างวากยสัมพันธ์สากลและแผนภูมิต้นไม้ (Syntax Tree)',
      },
      {
        headingTh: 'ชนิดของกริยาเป็นตัวกำหนดไส้ในของ VP',
        explanationTh:
          'ถ้ากริยาหลักเป็นอกรรมกริยา (เช่น sleep) VP ก็จะมีแค่กริยา ("slept") หรือมีคำขยาย ("slept soundly") แต่ถ้าเป็นสกรรมกริยา (เช่น speak, buy) VP ต้องมี NP กรรมตามมาด้วย ("can speak English")',
        whyItMattersTh:
          'เชื่อมโยงความรู้เรื่อง Sentence Patterns (F-M03) เข้ากับโครงสร้างวลีได้ทันที',
      },
    ],
    rules: [
      {
        ruleTh: 'หลัง Modal Verb (can, will, must, should) กริยาตัวถัดไปต้องอยู่ในรูป Base Form (V1 ไม่เติม -s/-ed/-ing)',
        scopeTh: 'ใช้กับทุกประธาน เช่น "She can speak English." ไม่ใช่ *"She can speaks English."',
      },
      {
        ruleTh: 'ทุกประโยคบอกเล่าพื้นฐานแบ่งออกเป็น 2 ส่วนหลัก คือ NP (Subject) + VP (Predicate)',
        scopeTh: 'ใช้เป็นแกนหลักในการวิเคราะห์โครงสร้างประโยคระดับมัธยมต้น',
      },
    ],
    patterns: [
      {
        formula: 'VP → (Modal) + (Aux)* + V + (NP / AdjP / PP)*',
        symbols: [
          { symbol: 'VP', meaningTh: 'กริยาวลี (ภาคแสดงทั้งหมด)' },
          { symbol: '(Modal)', meaningTh: 'กริยาช่วยแสดงทัศนภาวะ เช่น can, will, must' },
          { symbol: '(Aux)*', meaningTh: 'กริยาช่วยหลัก เช่น be, have, do' },
          { symbol: 'V', meaningTh: 'กริยาหลัก (Head Verb)' },
          { symbol: '(NP / AdjP / PP)*', meaningTh: 'กรรม ส่วนเติมเต็ม หรือส่วนขยายใน VP' },
        ],
        usageNoteTh: 'กลุ่ม (Modal) + (Aux)* + V คือส่วน Verb Group ภายใน VP',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Birds fly.',
        translationTh: 'นกบิน',
        analysisTh: 'VP มีเพียงกริยาหลักตัวเดียวคือ "fly" (อกรรมกริยา)',
        tokens: [
          { text: 'Birds', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'fly', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'H', noteTh: 'Head Verb และเป็น VP ทั้งก้อน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Tom reads books.',
        translationTh: 'ทอมอ่านหนังสือ',
        analysisTh: 'VP คือ "reads books" ประกอบด้วย Head Verb (reads) + NP กรรม (books)',
        tokens: [
          { text: 'Tom', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'reads', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'H' },
          { text: 'books', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'NP กรรมภายใน VP' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Nida can speak English.',
        translationTh: 'นิดาสามารถพูดภาษาอังกฤษได้',
        analysisTh: 'Verb Group คือ "can speak" (Modal + V) ส่วน VP ทั้งก้อนคือ "can speak English"',
        tokens: [
          { text: 'Nida', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'กริยาช่วย Modal' },
          { text: 'speak', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'H', noteTh: 'กริยาหลักรูป Base Form' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The students are studying hard.',
        translationTh: 'นักเรียนกำลังเรียนอย่างตั้งใจ',
        analysisTh: 'VP คือ "are studying hard" มี Aux (are) + V (studying) + AdvP (hard)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'กริยาช่วยสร้าง Continuous' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'H' },
          { text: 'hard', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
      {
        level: 'hard',
        sentence: 'My brother will buy a new bike tomorrow.',
        translationTh: 'พี่ชายของฉันจะซื้อจักรยานคันใหม่พรุ่งนี้',
        analysisTh: 'VP คือ "will buy a new bike tomorrow" รวม Modal + V + NP กรรม + AdvP บอกเวลา',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'brother', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'buy', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'H' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'bike', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'tomorrow', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง VP: can speak English',
      sentence: 'Nida can speak English.',
      translationTh: 'นิดาสามารถพูดภาษาอังกฤษได้',
      mode: 'simplified',
      bracketNotation: '[S [NP [N Nida]] [VP [Modal can] [V speak] [NP [N English]]]]',
    },
    comparisons: [
      {
        structureA: 'Verb Group (can speak)',
        structureB: 'Verb Phrase / VP (can speak English)',
        differenceTh: 'Verb Group นับเฉพาะกริยาช่วยและกริยาหลักที่เรียงต่อกัน ส่วน VP ในโครงสร้างประโยคครอบคลุมกริยาและกรรม/ส่วนเติมเต็มทั้งหมดในภาคแสดง',
        exampleA: 'can speak (เฉพาะกริยาช่วย + กริยาหลัก)',
        exampleB: 'can speak English (ทั้งภาคแสดงของประโยค)',
      },
    ],
    exceptions: [
      {
        titleTh: 'be, do, have ทำหน้าที่ได้ทั้ง Aux และ Main Verb',
        detailTh: 'เมื่อใช้ร่วมกับกริยาอื่น เช่น "is sleeping" คำว่า is เป็น Aux แต่เมื่อใช้เดี่ยวเช่น "She is happy." คำว่า is เป็น Main Verb (V) และเป็นหัวใจของ VP',
        example: 'She is happy. (is = Main Verb) vs. She is reading. (is = Aux, reading = Main Verb)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She can speaks English.',
        corrected: 'She can speak English.',
        whyTh: 'หลัง Modal Verb (can) ต้องใช้กริยารูปฐาน (Base Form) ไม่เติม -s แม้ประธานจะเป็นเอกพจน์บุรุษที่ 3',
      },
      {
        incorrect: 'They are play football.',
        corrected: 'They are playing football.',
        whyTh: 'กริยาช่วย be (are) ในรูปกำลังกระทำต้องตามด้วยกริยาเติม -ing (Present Participle) ไม่ใช่ V1 เปล่า',
      },
      {
        incorrect: 'He does not likes coffee.',
        corrected: 'He does not like coffee.',
        whyTh: 'เมื่อใช้ Aux "does" ช่วยสร้างปฏิเสธแล้ว กริยาหลักต้องกลับเป็น Base Form (like) ไม่เติม -s ซ้ำ',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "Malee can speak English." ส่วนใดคือ VP (ภาคแสดง) ทั้งก้อน?',
        options: [
          { id: 'A', text: 'Malee' },
          { id: 'B', text: 'can speak' },
          { id: 'C', text: 'can speak English' },
          { id: 'D', text: 'English' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'VP ในโครงสร้างประโยค S → NP + VP ครอบคลุมกริยาและกรรมทั้งหมดคือ "can speak English"',
        hints: ['VP คือภาคแสดงทั้งหมดที่ตามหลังประธาน NP'],
      },
      {
        promptTh: 'คำว่า "can" ใน "can speak English" จัดเป็น Word Class ใด?',
        options: [
          { id: 'A', text: 'Main Verb (V)' },
          { id: 'B', text: 'Modal Auxiliary (Modal)' },
          { id: 'C', text: 'Adverb (Adv)' },
          { id: 'D', text: 'Determiner (Det)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'can เป็น Modal Auxiliary ที่ช่วยบอกความสามารถและบังคับให้กริยาหลักอยู่ในรูป Base Form',
        hints: ['can, will, must อยู่ในกลุ่มกริยาช่วยชนิดใด'],
      },
      {
        promptTh: 'ในประโยค "The dog chased the cat." กริยาหลัก (Head Verb) ของ VP คือคำใด?',
        options: [
          { id: 'A', text: 'dog' },
          { id: 'B', text: 'chased' },
          { id: 'C', text: 'the' },
          { id: 'D', text: 'cat' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"chased" เป็นกริยาหลักที่แสดงการกระทำและเป็นหัวใจของ VP "chased the cat"',
        hints: ['หาคำที่แสดงการกระทำหลักของประโยค'],
      },
      {
        promptTh: 'จงเติมรูปกริยาที่ถูกต้อง: "My friend will ___ (visit) Chiang Mai next week."',
        type: 'fill_blank',
        acceptedAnswers: ['visit'],
        explanationTh: 'หลัง Modal Verb "will" ต้องใช้ Base Form คือ "visit"',
        hints: ['หลัง will ใช้กริยารูปเดิมไม่เติมอะไร'],
      },
      {
        promptTh: 'ข้อใดคือ Verb Group ในประโยค "They have finished their homework."?',
        options: [
          { id: 'A', text: 'have finished' },
          { id: 'B', text: 'finished their homework' },
          { id: 'C', text: 'have finished their homework' },
          { id: 'D', text: 'their homework' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Verb Group นับเฉพาะกริยาช่วย (have) + กริยาหลัก (finished) ส่วน "have finished their homework" คือ VP ทั้งก้อน',
        hints: ['Verb Group หมายถึงเฉพาะกลุ่มคำกริยา ไม่รวมกรรม'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ประโยคใดมี VP ที่ถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'He must finishes the work.' },
          { id: 'B', text: 'He must finish the work.' },
          { id: 'C', text: 'He must finishing the work.' },
          { id: 'D', text: 'He must to finish the work.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง Modal "must" ใช้กริยา Base Form (finish) โดยไม่มี to และไม่เติม -s/-ing',
      },
      {
        promptTh: 'ในประโยค "She is a good teacher." คำว่า "is" ทำหน้าที่เป็นอะไร?',
        options: [
          { id: 'A', text: 'Main Verb (Linking Verb)' },
          { id: 'B', text: 'Modal Verb' },
          { id: 'C', text: 'Determiner' },
          { id: 'D', text: 'Adjective' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เมื่อไม่มีกริยาอื่นตามมา "is" ทำหน้าที่เป็นกริยาหลัก (Linking Verb) เชื่อมประธานกับส่วนเติมเต็ม',
      },
      {
        promptTh: 'ข้อใดแบ่ง NP ประธาน และ VP ภาคแสดง ของประโยค "Two cute puppies are sleeping on the mat." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'NP: Two cute / VP: puppies are sleeping on the mat' },
          { id: 'B', text: 'NP: Two cute puppies / VP: are sleeping on the mat' },
          { id: 'C', text: 'NP: Two cute puppies are / VP: sleeping on the mat' },
          { id: 'D', text: 'NP: puppies / VP: are sleeping' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'NP ประธานคือ "Two cute puppies" และ VP ภาคแสดงทั้งหมดคือ "are sleeping on the mat"',
      },
      {
        promptTh: 'เติมกริยาให้ถูกต้อง: "Somchai does not ___ (eat) spicy food."',
        type: 'fill_blank',
        acceptedAnswers: ['eat'],
        explanationTh: 'หลัง Aux "does not" ใช้กริยารูปฐาน (eat)',
      },
      {
        promptTh: 'ข้อใดเป็นตัวอย่างของ VP ที่มีเพียงกริยาตัวเดียว (Intransitive VP)?',
        options: [
          { id: 'A', text: 'ate an apple' },
          { id: 'B', text: 'cried' },
          { id: 'C', text: 'can play guitar' },
          { id: 'D', text: 'wrote a letter' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'cried เป็นอกรรมกริยาที่ไม่ต้องการกรรม จึงสามารถเป็น VP เพียงคำเดียวได้',
      },
      {
        promptTh: 'ในประโยค "We should help our friends." คำใดเป็นกรรมภายใน VP?',
        options: [
          { id: 'A', text: 'We' },
          { id: 'B', text: 'should' },
          { id: 'C', text: 'help' },
          { id: 'D', text: 'our friends' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: '"our friends" เป็น NP ที่ทำหน้าที่กรรมของกริยา help ภายใน VP "should help our friends"',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดอธิบายความแตกต่างระหว่าง Verb Group และ VP ในประโยค "She can speak English." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Verb Group คือ "can speak" ส่วน VP คือ "can speak English"' },
          { id: 'B', text: 'Verb Group คือ "English" ส่วน VP คือ "can speak"' },
          { id: 'C', text: 'Verb Group และ VP คือ "can speak" เหมือนกันเสมอ' },
          { id: 'D', text: 'Verb Group คือ "She can" ส่วน VP คือ "speak English"' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Verb Group รวมเฉพาะกริยาช่วย+กริยาหลัก (can speak) ขณะที่ VP รวมกรรม/ส่วนเติมเต็มในภาคแสดงด้วย (can speak English)',
        distractorExplanations: {
          B: 'English เป็น NP กรรม ไม่ใช่ Verb Group',
          C: 'ในไวยากรณ์เชิงโครงสร้าง VP รวมกรรมและส่วนเติมเต็มด้วย',
          D: 'She เป็น NP ประธาน ไม่ได้อยู่ใน Verb Group',
        },
      },
      {
        promptTh: 'ประโยคใดมีโครงสร้าง VP แบบ Modal + V + NP?',
        options: [
          { id: 'A', text: 'The baby slept peacefully.' },
          { id: 'B', text: 'Students must wear uniforms.' },
          { id: 'C', text: 'She is very happy.' },
          { id: 'D', text: 'They walked to school.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'must (Modal) + wear (V) + uniforms (NP)',
        distractorExplanations: {
          A: 'ไม่มี Modal และ slept เป็น V + AdvP',
          C: 'is เป็น V (Linking) + AdjP ไม่ใช่ Modal',
          D: 'walked เป็น V + PP ไม่มี Modal',
        },
      },
      {
        promptTh: 'ข้อใดผิดไวยากรณ์เกี่ยวกับกริยาช่วยใน VP?',
        options: [
          { id: 'A', text: 'They can swim fast.' },
          { id: 'B', text: 'She is reading a novel.' },
          { id: 'C', text: 'He will goes home early.' },
          { id: 'D', text: 'We have seen that movie.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง Modal "will" ต้องใช้ Base Form "go" ไม่ใช่ "goes"',
        distractorExplanations: {
          A: 'ถูกต้อง: can + swim (Base Form)',
          B: 'ถูกต้อง: is + reading (V-ing)',
          D: 'ถูกต้อง: have + seen (V3)',
        },
      },
      {
        promptTh: 'ในโครงสร้าง [S [NP [N Lisa]] [VP [Aux is] [V writing] [NP [Det a] [N note]]]] ส่วนที่เป็น NP กรรมซ้อนอยู่ใน VP คือข้อใด?',
        options: [
          { id: 'A', text: 'Lisa' },
          { id: 'B', text: 'is writing' },
          { id: 'C', text: 'a note' },
          { id: 'D', text: 'writing a' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: '"a note" เป็น NP ที่อยู่ภายใต้กิ่งของ VP เพื่อเป็นกรรมของ writing',
        distractorExplanations: {
          A: 'Lisa เป็น NP ประธาน ไม่ได้อยู่ใต้ VP',
          B: 'is writing เป็นกริยาช่วยและกริยาหลัก ไม่ใช่ NP',
          D: 'ไม่ใช่กลุ่มคำที่เป็นวลีสมบูรณ์',
        },
      },
      {
        promptTh: 'หากต้องการเปลี่ยน VP "plays the piano" ให้เป็นรูปมี Modal "can" จะได้ข้อใด?',
        options: [
          { id: 'A', text: 'can plays the piano' },
          { id: 'B', text: 'can playing the piano' },
          { id: 'C', text: 'can play the piano' },
          { id: 'D', text: 'cans play the piano' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Modal "can" ไม่เติม -s และบังคับให้กริยาหลักกลับเป็น Base Form "play"',
        distractorExplanations: {
          A: 'กริยาหลัง Modal ห้ามเติม -s',
          B: 'กริยาหลัง Modal ไม่ใช้รูป -ing',
          D: 'Modal Verb ไม่ผันเติม -s',
        },
      },
      {
        promptTh: 'ข้อใดคือส่วนประกอบของ VP ในประโยค "The chef cooked a delicious meal."?',
        options: [
          { id: 'A', text: 'Head Verb (cooked) + NP (a delicious meal)' },
          { id: 'B', text: 'NP (The chef) + Head Verb (cooked)' },
          { id: 'C', text: 'Det (a) + Adj (delicious) + N (meal)' },
          { id: 'D', text: 'Aux (cooked) + NP (a delicious meal)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'VP คือ "cooked a delicious meal" ซึ่งประกอบด้วยกริยาหลัก cooked และ NP กรรม a delicious meal',
        distractorExplanations: {
          B: 'The chef เป็น NP ประธาน อยู่นอก VP',
          C: 'กล่าวถึงเฉพาะ NP กรรม ขาดกริยาหลัก',
          D: 'cooked เป็น Main Verb ไม่ใช่ Aux',
        },
      },
    ],
    summary: [
      'Verb Phrase (VP) คือภาคแสดงของประโยคที่มี Main Verb เป็นหัวใจ พร้อมกริยาช่วยและกรรม/ส่วนเติมเต็ม',
      'Verb Group หมายถึงเฉพาะกลุ่มกริยา (เช่น can speak) ส่วน VP นับรวมส่วนที่กริยาต้องการทั้งหมด (เช่น can speak English)',
      'หลัง Modal Verb (can, will, must, should) กริยาหลักต้องเป็น Base Form เสมอ',
    ],
    summaryEn: 'A Verb Phrase (VP) is the predicate headed by a main verb, encompassing auxiliaries and complements.',
    relatedLessons: ['F-M04-L01', 'F-M04-L08', 'F-M06-L01'],
    nextLessonId: 'F-M04-L03',
  }),

  // =========================================================================
  // F-M04-L03: Adjective Phrase (AdjP)
  // =========================================================================
  createFullLesson({
    id: 'F-M04-L03',
    titleEn: 'Adjective Phrase (AdjP)',
    titleTh: 'คุณศัพท์วลี (Adjective Phrase: AdjP)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M04-L01', 'F-M02-L04'],
    objectives: [
      {
        th: 'ระบุคำคุณศัพท์หลัก (Head Adjective) และคำวิเศษณ์บอกระดับ (Degree Adverb) ใน AdjP ได้',
        en: 'Identify the head adjective and degree adverb modifiers inside an AdjP.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะตำแหน่งของ AdjP ทั้งหน้าคำนาม (Attributive) และหลัง Linking Verb (Predicative) ได้',
        en: 'Distinguish attributive and predicative positions of an AdjP.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ AdjP ขยายคำนามและเติมเต็มประธานในประโยคได้อย่างถูกต้อง',
        en: 'Use AdjPs accurately to modify nouns and serve as subject complements.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คุณศัพท์วลี (Adjective Phrase: AdjP) คือวลีที่มีคำคุณศัพท์ (Adjective) เป็นคำหลัก (Head) และอาจมีคำกริยาวิเศษณ์บอกระดับ (เช่น very, quite, extremely) มาขยายข้างหน้า หรือมี Prepositional Phrase มาขยายข้างหลัง เพื่อทำหน้าที่บรรยายลักษณะของคำนาม',
      en: 'An Adjective Phrase (AdjP) is a phrase headed by an adjective, optionally modified by degree adverbs (e.g., very, quite, extremely) or post-modifiers, functioning to describe a noun or serve as a complement.',
    },
    concepts: [
      {
        headingTh: 'Adjective เป็น Head ของ AdjP',
        explanationTh:
          'ในวลี "very beautiful" คำที่กำหนดชนิดของวลีคือ "beautiful" (Adj) ไม่ใช่ "very" (Adv) เพราะ "very" มาช่วยเพิ่มระดับความเข้มของความหมายให้ "beautiful" เท่านั้น ดังนั้นวลีทั้งก้อนจึงเป็น AdjP ไม่ใช่ AdvP',
        whyItMattersTh:
          'ป้องกันความสับสนที่พบบ่อยเมื่อเห็นคำลงท้ายด้วย -ly หรือคำอย่าง very/so นำหน้า Adjective แล้วเผลอคิดว่าเป็น AdvP',
      },
      {
        headingTh: 'ตำแหน่งการใช้ AdjP ในประโยค',
        explanationTh:
          'AdjP ใช้ได้ 2 ตำแหน่งหลัก คือ (1) หน้าคำนามภายใน NP เช่น "a [very beautiful] flower" และ (2) หลัง Linking Verb (เช่น is, seem, look) ในตำแหน่ง Subject Complement เช่น "The flower is [very beautiful]."',
        whyItMattersTh:
          'ช่วยให้วาง AdjP ในประโยคได้ถูกที่ และรู้ว่าหลัง Linking Verb ต้องใช้ AdjP ไม่ใช่ AdvP',
      },
    ],
    rules: [
      {
        ruleTh: 'คำขยายระดับ (Degree Adverb เช่น very, really, too, quite) ต้องวางไว้หน้า Head Adjective',
        scopeTh: 'ใช้กับคุณศัพท์ทั่วไป เช่น "very tall", "quite easy" (ยกเว้นคำว่า enough ที่วางหลัง Adj เช่น "tall enough")',
      },
      {
        ruleTh: 'หลัง Linking Verb (be, seem, feel, look, become) ต้องใช้ AdjP เป็นส่วนเติมเต็มประธาน (SC)',
        scopeTh: 'เช่น "She looks very happy." ไม่ใช่ *"She looks very happily."',
      },
    ],
    patterns: [
      {
        formula: 'AdjP → (Adv)* + Adj + (PP)*',
        symbols: [
          { symbol: 'AdjP', meaningTh: 'คุณศัพท์วลี (Adjective Phrase)' },
          { symbol: '(Adv)*', meaningTh: 'กริยาวิเศษณ์บอกระดับ เช่น very, extremely, quite' },
          { symbol: 'Adj', meaningTh: 'คำคุณศัพท์หลัก (Head Adjective)' },
          { symbol: '(PP)*', meaningTh: 'บุพบทวลีขยายความเพิ่มเติม เช่น good at math' },
        ],
        usageNoteTh: 'คำคุณศัพท์คำเดียว (เช่น happy) ก็ถือเป็น AdjP ที่ไม่มีส่วนขยายได้เช่นกัน',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The room is clean.',
        translationTh: 'ห้องนี้สะอาด',
        analysisTh: '"clean" เป็น AdjP ที่มีเพียง Head Adjective คำเดียว ทำหน้าที่ Subject Complement หลัง is',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'room', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'clean', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'H', noteTh: 'Head Adjective และเป็น SC' },
        ],
      },
      {
        level: 'easy',
        sentence: 'This soup is very hot.',
        translationTh: 'ซุปนี้ร้อนมาก',
        analysisTh: '"very hot" เป็น AdjP ประกอบด้วย Adv (very) + Head Adj (hot)',
        tokens: [
          { text: 'This', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'soup', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M', noteTh: 'Degree Adverb ขยาย hot' },
          { text: 'hot', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She wore a really beautiful dress.',
        translationTh: 'เธอสวมชุดที่สวยมาก',
        analysisTh: 'AdjP "really beautiful" ซ้อนอยู่หน้า Head Noun "dress" ภายใน NP กรรม',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'wore', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'really', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'beautiful', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'H' },
          { text: 'dress', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The test seemed quite difficult.',
        translationTh: 'ข้อสอบดูเหมือนจะค่อนข้างยาก',
        analysisTh: 'หลัง Linking Verb "seemed" ใช้ AdjP "quite difficult" (Head = difficult)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'test', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'seemed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'quite', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'difficult', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'My cousin is very proud of his team.',
        translationTh: 'ลูกพี่ลูกน้องของฉันภูมิใจในทีมของเขามาก',
        analysisTh: 'AdjP "very proud of his team" มีทั้งคำขยายหน้า (very) และ PP ขยายหลัง (of his team)',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'cousin', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M' },
          { text: 'proud', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'H' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'his', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'team', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง AdjP: very beautiful',
      sentence: 'The flower is very beautiful.',
      translationTh: 'ดอกไม้ดอกนั้นสวยมาก',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N flower]] [VP [V is] [AdjP [Adv very] [Adj beautiful]]]]',
    },
    comparisons: [
      {
        structureA: 'AdjP (very beautiful)',
        structureB: 'AdvP (very quickly)',
        differenceTh: 'แม้ทั้งคู่จะขึ้นต้นด้วยคำว่า very เหมือนกัน แต่ AdjP มี Head เป็น Adjective เพื่อขยายนาม/เป็น SC ส่วน AdvP มี Head เป็น Adverb เพื่อขยายกริยา',
        exampleA: 'She is very beautiful. (AdjP)',
        exampleB: 'She runs very quickly. (AdvP)',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำว่า enough วางหลัง Head Adjective',
        detailTh: 'แม้ Degree Adverb ส่วนใหญ่จะวางหน้า Adj (เช่น very warm) แต่ "enough" เมื่อขยาย Adj ต้องวางไว้ข้างหลังเสมอ',
        example: 'The water is warm enough. (ไม่ใช่ *enough warm)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The cake smells very well.',
        corrected: 'The cake smells very good.',
        whyTh: 'smells ในที่นี้เป็น Linking Verb ต้องตามด้วย AdjP (very good) ไม่ใช่ AdvP (very well)',
      },
      {
        incorrect: 'He is enough tall to reach the shelf.',
        corrected: 'He is tall enough to reach the shelf.',
        whyTh: 'enough ต้องวางหลัง Head Adjective (tall enough) ไม่วางข้างหน้า',
      },
      {
        incorrect: 'She has a very beautifully voice.',
        corrected: 'She has a very beautiful voice.',
        whyTh: 'voice เป็นคำนาม จึงต้องใช้ AdjP (very beautiful) ขยาย ไม่ใช้ Adverb (beautifully)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำใดเป็น Head ของวลี "extremely cold"?',
        options: [
          { id: 'A', text: 'extremely' },
          { id: 'B', text: 'cold' },
          { id: 'C', text: 'both' },
          { id: 'D', text: 'neither' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"cold" เป็น Adjective ที่เป็นแกนหลัก ส่วน "extremely" เป็น Adverb ที่มาบอกระดับของ cold',
        hints: ['ถามตัวเองว่าคำไหนบอกลักษณะของสิ่งของ คำนั้นคือ Head'],
      },
      {
        promptTh: 'วลี "very beautiful" จัดเป็นวลีประเภทใด?',
        options: [
          { id: 'A', text: 'NP' },
          { id: 'B', text: 'VP' },
          { id: 'C', text: 'AdjP' },
          { id: 'D', text: 'AdvP' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'เพราะมี Head เป็น Adjective (beautiful) วลีทั้งก้อนจึงเป็น AdjP',
        hints: ['ดูชนิดของคำหลักตัวท้าย (beautiful)'],
      },
      {
        promptTh: 'ในประโยค "The movie was quite boring." AdjP คือส่วนใด?',
        options: [
          { id: 'A', text: 'The movie' },
          { id: 'B', text: 'was quite' },
          { id: 'C', text: 'quite boring' },
          { id: 'D', text: 'quite' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: '"quite boring" เป็น AdjP ที่ทำหน้าที่ Subject Complement หลัง was',
        hints: ['รวมคำบอกระดับเข้ากับคำคุณศัพท์หลัก'],
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: "This bag is ___ (good) enough for school."',
        type: 'fill_blank',
        acceptedAnswers: ['good'],
        explanationTh: 'หลัง Linking Verb "is" และหน้า "enough" ต้องใช้คำคุณศัพท์รูปปกติคือ "good"',
        hints: ['ใช้ Adjective ไม่ใช่ Adverb (well)'],
      },
      {
        promptTh: 'ข้อใดใช้ AdjP วางหน้าคำนามได้อย่างถูกต้อง?',
        options: [
          { id: 'A', text: 'a very smart student' },
          { id: 'B', text: 'very a smart student' },
          { id: 'C', text: 'a smart very student' },
          { id: 'D', text: 'a very smartly student' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ลำดับคือ Det (a) + AdjP [Adv (very) + Adj (smart)] + N (student)',
        hints: ['Det อยู่หน้าสุด ตามด้วย Adv + Adj แล้วจึงเป็น N'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ประโยคใดใช้ AdjP หลัง Linking Verb ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The flowers look very beautifully.' },
          { id: 'B', text: 'The flowers look very beautiful.' },
          { id: 'C', text: 'The flowers look beautiful very.' },
          { id: 'D', text: 'The flowers look beauty.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง Linking Verb "look" ต้องใช้ AdjP (very beautiful) ไม่ใช่ AdvP',
      },
      {
        promptTh: 'ในประโยค "She is afraid of spiders." ส่วนขยายที่ตามหลัง Head Adjective "afraid" คือวลีใด?',
        options: [
          { id: 'A', text: 'NP' },
          { id: 'B', text: 'VP' },
          { id: 'C', text: 'PP' },
          { id: 'D', text: 'AdvP' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: '"of spiders" เป็น Prepositional Phrase (PP) ที่ขยาย Adj "afraid" ภายใน AdjP',
      },
      {
        promptTh: 'ข้อใดวางตำแหน่งของ "enough" ใน AdjP ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'enough strong' },
          { id: 'B', text: 'strong enough' },
          { id: 'C', text: 'very strong enough' },
          { id: 'D', text: 'enough strongly' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'enough ต้องวางหลัง Head Adjective เสมอ เช่น strong enough',
      },
      {
        promptTh: 'จงเขียน AdjP จากคำที่กำหนด: "expensive / too"',
        type: 'fill_blank',
        acceptedAnswers: ['too expensive'],
        explanationTh: 'Degree Adverb (too) วางหน้า Head Adjective (expensive)',
      },
      {
        promptTh: 'ในประโยค "A rather small bird landed on the branch." AdjP คือข้อใด?',
        options: [
          { id: 'A', text: 'A rather small' },
          { id: 'B', text: 'rather small' },
          { id: 'C', text: 'rather small bird' },
          { id: 'D', text: 'on the branch' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"rather small" เป็น AdjP ที่ขยายคำนาม bird (ส่วน "A" เป็น Det ของ NP)',
      },
      {
        promptTh: 'คำว่า "so" ใน "so kind" ทำหน้าที่ใดในโครงสร้าง AdjP?',
        options: [
          { id: 'A', text: 'Head Adjective' },
          { id: 'B', text: 'Determiner' },
          { id: 'C', text: 'Degree Modifier (Adv)' },
          { id: 'D', text: 'Preposition' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'so เป็น Adverb บอกระดับที่วางหน้า Head Adjective (kind)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็น AdjP ทั้งหมด?',
        options: [
          { id: 'A', text: 'very happy, quite easy, too loud' },
          { id: 'B', text: 'very quickly, quite well, too fast' },
          { id: 'C', text: 'the happy boy, a loud noise' },
          { id: 'D', text: 'in the park, on the desk' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'happy, easy, loud ล้วนเป็น Adjective จึงเป็น Head ของ AdjP ทั้งหมด',
        distractorExplanations: {
          B: 'quickly, well, fast (ในบริบทกริยา) เป็น Adverb วลีเหล่านี้จึงเป็น AdvP',
          C: 'the happy boy และ a loud noise มีคำนามเป็น Head จึงเป็น NP',
          D: 'in the park และ on the desk ขึ้นต้นด้วย Preposition จึงเป็น PP',
        },
      },
      {
        promptTh: 'เหตุใด "extremely beautiful" จึงเป็น AdjP ไม่ใช่ AdvP แม้คำแรกลงท้ายด้วย -ly?',
        options: [
          { id: 'A', text: 'เพราะคำหลัก (Head) ของวลีคือ beautiful ซึ่งเป็น Adjective' },
          { id: 'B', text: 'เพราะ extremely เป็น Adjective' },
          { id: 'C', text: 'เพราะวลีที่ขึ้นต้นด้วยคำลงท้าย -ly ทุกคำเป็น AdjP' },
          { id: 'D', text: 'เพราะมีคำเพียง 2 คำ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ชนิดของวลีตั้งชื่อตาม Head เสมอ เมื่อ beautiful เป็น Adj วลีจึงเป็น AdjP',
        distractorExplanations: {
          B: 'extremely เป็น Adverb ขยายระดับ ไม่ใช่ Adjective',
          C: 'ไม่จริง เช่น extremely quickly มี Head เป็น Adv จึงเป็น AdvP',
          D: 'จำนวนคำไม่ได้เป็นตัวกำหนดชนิดของวลี',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ AdjP ผิดตำแหน่งหรือผิดชนิดคำ?',
        options: [
          { id: 'A', text: 'The soup tastes surprisingly good.' },
          { id: 'B', text: 'She felt very nervous before the show.' },
          { id: 'C', text: 'He is a really friendly neighbor.' },
          { id: 'D', text: 'Your idea sounds completely well.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'sounds เป็น Linking Verb ต้องตามด้วย Adj (good) ไม่ใช่ Adv (well ในความหมายดี)',
        distractorExplanations: {
          A: 'ถูกต้อง: tastes + AdjP (surprisingly good)',
          B: 'ถูกต้อง: felt + AdjP (very nervous)',
          C: 'ถูกต้อง: friendly เป็น Adj ขยาย neighbor',
        },
      },
      {
        promptTh: 'ในประโยค "The box is heavy enough to carry." โครงสร้างภายในของ "heavy enough" คือข้อใด?',
        options: [
          { id: 'A', text: 'Adv + Adj' },
          { id: 'B', text: 'Adj + Adv' },
          { id: 'C', text: 'N + Adv' },
          { id: 'D', text: 'Det + Adj' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'heavy (Adj) ตามด้วย enough (Adv บอกระดับที่วางหลัง Adj)',
        distractorExplanations: {
          A: 'enough วางหลัง Adj ไม่ใช่วางหน้า',
          C: 'heavy เป็น Adjective ไม่ใช่ Noun',
          D: 'heavy เป็น Adj และ enough เป็น Adv ไม่ใช่ Det',
        },
      },
      {
        promptTh: 'ข้อใดมี AdjP ทำหน้าที่ขยายคำนามอยู่ภายใน NP?',
        options: [
          { id: 'A', text: 'She ran very fast.' },
          { id: 'B', text: 'They bought a fairly cheap car.' },
          { id: 'C', text: 'He arrived quite late.' },
          { id: 'D', text: 'We walked across the bridge.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'AdjP "fairly cheap" ขยายคำนาม "car" อยู่ภายใน NP "a fairly cheap car"',
        distractorExplanations: {
          A: 'very fast เป็น AdvP ขยายกริยา ran',
          C: 'quite late เป็น AdvP ขยายกริยา arrived',
          D: 'across the bridge เป็น PP',
        },
      },
      {
        promptTh: 'ข้อใดคือ Head ของ AdjP ในประโยค "This exercise is super easy for beginners."?',
        options: [
          { id: 'A', text: 'super' },
          { id: 'B', text: 'easy' },
          { id: 'C', text: 'for' },
          { id: 'D', text: 'beginners' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"easy" เป็น Head Adjective โดยมี "super" ขยายข้างหน้า และ "for beginners" (PP) ขยายข้างหลัง',
        distractorExplanations: {
          A: 'super เป็น Adverb บอกระดับ',
          C: 'for เป็น Preposition นำหน้า PP',
          D: 'beginners เป็น Noun อยู่ใน PP',
        },
      },
    ],
    summary: [
      'Adjective Phrase (AdjP) มี Adjective เป็นคำหลัก (Head) เช่น very beautiful',
      'Degree Adverb (very, quite, extremely) วางหน้า Head Adjective ยกเว้น enough ที่วางข้างหลัง',
      'AdjP ใช้ได้ทั้งหน้าคำนามใน NP และหลัง Linking Verb ในตำแหน่ง Subject Complement',
    ],
    summaryEn: 'An Adjective Phrase (AdjP) is headed by an adjective and can appear before nouns or after linking verbs.',
    relatedLessons: ['F-M04-L01', 'F-M04-L04', 'F-M09-L01'],
    nextLessonId: 'F-M04-L04',
  }),

  // =========================================================================
  // F-M04-L04: Adverb Phrase (AdvP)
  // =========================================================================
  createFullLesson({
    id: 'F-M04-L04',
    titleEn: 'Adverb Phrase (AdvP)',
    titleTh: 'กริยาวิเศษณ์วลี (Adverb Phrase: AdvP)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M04-L03', 'F-M02-L05'],
    objectives: [
      {
        th: 'ระบุคำกริยาวิเศษณ์หลัก (Head Adverb) และคำขยายระดับภายใน AdvP ได้',
        en: 'Identify the head adverb and its modifiers inside an AdvP.',
        bloom: 'recognition',
      },
      {
        th: 'แยกความแตกต่างระหว่าง AdvP กับ AdjP ในบริบทของประโยคได้',
        en: 'Distinguish AdvPs from AdjPs in sentence contexts.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ AdvP ขยายกริยาหรือทั้งประโยคได้อย่างถูกต้องตามตำแหน่งในภาษาอังกฤษ',
        en: 'Use AdvPs to modify verbs or clauses in appropriate positions.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาวิเศษณ์วลี (Adverb Phrase: AdvP) คือวลีที่มีคำกริยาวิเศษณ์ (Adverb) เป็นคำหลัก (Head) และอาจมีคำกริยาวิเศษณ์บอกระดับ (เช่น very, extremely, quite) มาขยายข้างหน้า เพื่อทำหน้าที่บอกลักษณะ เวลา สถานที่ หรือความถี่ของการกระทำ',
      en: 'An Adverb Phrase (AdvP) is a phrase headed by an adverb, optionally preceded by degree adverbs (e.g., very, extremely, quite), functioning to modify a verb, adjective, another adverb, or an entire clause.',
    },
    concepts: [
      {
        headingTh: 'Adverb เป็น Head ของ AdvP',
        explanationTh:
          'ในวลี "extremely quickly" ทั้งสองคำเป็น Adverb แต่คำหลัก (Head) คือ "quickly" เพราะเป็นคำที่บอกลักษณะการกระทำ (ทำอย่างไร) ส่วน "extremely" เป็นเพียงตัวบอกระดับว่ามากน้อยเพียงใด เช่นเดียวกับ AdjP คำเดียวเช่น "quickly" หรือ "yesterday" ก็เป็น AdvP ได้',
        whyItMattersTh:
          'ช่วยให้เข้าใจว่าทำไม AdvP จึงมักทำหน้าที่ Adverbial (A) ในโครงสร้างประโยค เช่น She ran [extremely quickly].',
      },
      {
        headingTh: 'AdvP ไม่ได้มีแค่คำที่ลงท้ายด้วย -ly',
        explanationTh:
          'แม้ Adverb แสดงอาการจำนวนมากจะลงท้ายด้วย -ly (quickly, carefully) แต่ยังมี Adverb กลุ่มสำคัญที่ไม่ลงท้ายด้วย -ly เช่น fast, hard, well, often, always, yesterday, here ซึ่งล้วนเป็น Head ของ AdvP ได้ทั้งสิ้น',
        whyItMattersTh:
          'ป้องกันความเข้าใจผิดว่าทุก AdvP ต้องมีคำลงท้าย -ly และระวังคำลงท้าย -ly ที่เป็น Adjective อย่าง friendly',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ AdvP (ไม่ใช่ AdjP) เมื่อต้องการขยายกริยาแสดงการกระทำ (Action Verb)',
        scopeTh: 'เช่น "He speaks clearly." หรือ "They worked very hard." ไม่ใช่ *"He speaks clear."',
      },
      {
        ruleTh: 'วาง Adverb ขยายกริยาทั่วไปไว้หลังกริยาหรือหลังกรรม ไม่แทรกกลางระหว่าง Action Verb กับกรรม',
        scopeTh: 'ใช้ "She speaks English fluently." ไม่ใช่ *"She speaks fluently English."',
      },
    ],
    patterns: [
      {
        formula: 'AdvP → (Adv_degree)* + Adv_head',
        symbols: [
          { symbol: 'AdvP', meaningTh: 'กริยาวิเศษณ์วลี (Adverb Phrase)' },
          { symbol: '(Adv_degree)*', meaningTh: 'กริยาวิเศษณ์บอกระดับ เช่น very, extremely, quite, rather' },
          { symbol: 'Adv_head', meaningTh: 'คำกริยาวิเศษณ์หลัก (Head Adverb)' },
        ],
        usageNoteTh: 'AdvP มักทำหน้าที่เป็นส่วนขยาย Adverbial (A) ภายใน VP หรือระดับประโยค',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The train arrived early.',
        translationTh: 'รถไฟมาถึงเร็ว',
        analysisTh: '"early" เป็น AdvP คำเดียว ทำหน้าที่ Adverbial (A) ขยายกริยา arrived',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'train', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Head Adverb บอกเวลา' },
        ],
      },
      {
        level: 'easy',
        sentence: 'He answered very politely.',
        translationTh: 'เขาตอบอย่างสุภาพมาก',
        analysisTh: 'AdvP "very politely" มี very ขยาย Head Adverb "politely"',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'answered', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'politely', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The cheetah ran extremely quickly.',
        translationTh: 'เสือชีตาห์วิ่งอย่างรวดเร็วมาก',
        analysisTh: '"extremely quickly" เป็น AdvP ทำหน้าที่ขยายกริยา ran โดยมี quickly เป็น Head',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'cheetah', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'ran', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'extremely', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'quickly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Our team played quite well.',
        translationTh: 'ทีมของเราเล่นได้ค่อนข้างดี',
        analysisTh: 'well เป็น Adverb (รูปขยายกริยาของ good) จึงเป็น Head ของ AdvP "quite well"',
        tokens: [
          { text: 'Our', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'team', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'played', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'quite', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'well', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She solves math problems remarkably fast.',
        translationTh: 'เธอแก้โจทย์คณิตศาสตร์ได้เร็วอย่างน่าทึ่ง',
        analysisTh: 'AdvP "remarkably fast" วางหลังกรรม "math problems" ไม่แทรกกลางระหว่าง solves กับกรรม',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'solves', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'math', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'problems', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'remarkably', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'fast', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง AdvP: extremely quickly',
      sentence: 'The cheetah ran extremely quickly.',
      translationTh: 'เสือชีตาห์วิ่งอย่างรวดเร็วมาก',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N cheetah]] [VP [V ran] [AdvP [Adv extremely] [Adv quickly]]]]',
    },
    comparisons: [
      {
        structureA: 'AdvP (quite well)',
        structureB: 'AdjP (quite good)',
        differenceTh: 'AdvP ใช้ขยายกริยาแสดงการกระทำ (played quite well) ส่วน AdjP ใช้ขยายนามหรือวางหลัง Linking Verb (is quite good)',
        exampleA: 'She sings quite well. (AdvP ขยาย sings)',
        exampleB: 'Her voice is quite good. (AdjP หลัง is)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Flat Adverbs: fast, hard, late, early',
        detailTh: 'คำเหล่านี้มีรูปเหมือน Adjective แต่ทำหน้าที่เป็น Adverb ได้โดยไม่เติม -ly (เช่น run fast, work hard) และความหมายของ hardly/lately จะเปลี่ยนไปคนละความหมาย',
        example: 'He works hard. (ขยัน) vs. He hardly works. (แทบไม่ทำงาน)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She speaks English very good.',
        corrected: 'She speaks English very well.',
        whyTh: 'speaks เป็นกริยาแสดงการกระทำ ต้องใช้ AdvP "very well" ขยาย ไม่ใช้ AdjP "very good"',
      },
      {
        incorrect: 'He drove very fastly.',
        corrected: 'He drove very fast.',
        whyTh: 'ไม่มีคำว่า *fastly ในภาษาอังกฤษมาตรฐาน คำว่า fast เป็นได้ทั้ง Adj และ Adv',
      },
      {
        incorrect: 'They finished quickly their lunch.',
        corrected: 'They finished their lunch quickly.',
        whyTh: 'ไม่ควรแทรก Adverb บอกอาการไว้ระหว่างกริยา (finished) กับกรรม (their lunch)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'วลี "extremely quickly" จัดเป็นวลีประเภทใด?',
        options: [
          { id: 'A', text: 'NP' },
          { id: 'B', text: 'VP' },
          { id: 'C', text: 'AdjP' },
          { id: 'D', text: 'AdvP' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'มี Head เป็น Adverb (quickly) จึงเป็น AdvP',
        hints: ['ดูคำหลักตัวท้าย "quickly" ว่าเป็นคำชนิดใด'],
      },
      {
        promptTh: 'ในประโยค "The students listened very carefully." คำใดเป็น Head ของ AdvP?',
        options: [
          { id: 'A', text: 'students' },
          { id: 'B', text: 'listened' },
          { id: 'C', text: 'very' },
          { id: 'D', text: 'carefully' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: '"carefully" เป็น Head Adverb โดยมี "very" มาขยายระดับ',
        hints: ['คำที่บอกลักษณะการฟังคือคำหลักของ AdvP'],
      },
      {
        promptTh: 'จงเลือกคำที่ถูกต้อง: "My sister dances very ___."',
        options: [
          { id: 'A', text: 'graceful' },
          { id: 'B', text: 'gracefully' },
          { id: 'C', text: 'grace' },
          { id: 'D', text: 'graces' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ขยายกริยา dances ต้องใช้ Adverb (gracefully) เพื่อสร้าง AdvP',
        hints: ['dances เป็นกริยาแสดงการกระทำ ต้องใช้ Adverb'],
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: "He ran very ___ (fast) to catch the bus."',
        type: 'fill_blank',
        acceptedAnswers: ['fast'],
        explanationTh: 'fast เป็น Adverb อยู่แล้ว ไม่เติม -ly',
        hints: ['คำนี้ใช้รูปเดิมทั้งเป็น Adj และ Adv'],
      },
      {
        promptTh: 'ข้อใดวางตำแหน่ง AdvP ได้ถูกต้องในประโยค?',
        options: [
          { id: 'A', text: 'She wrote carefully the letter.' },
          { id: 'B', text: 'She wrote the letter carefully.' },
          { id: 'C', text: 'She carefully the letter wrote.' },
          { id: 'D', text: 'Carefully the letter she wrote.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'วาง AdvP (carefully) หลังกรรม (the letter) เป็นตำแหน่งธรรมชาติและถูกต้องที่สุด',
        hints: ['ไม่แทรก Adverb ระหว่างกริยากับกรรม'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ในประโยค "They always arrive on time." คำว่า "always" เป็นวลีชนิดใด?',
        options: [
          { id: 'A', text: 'NP' },
          { id: 'B', text: 'AdjP' },
          { id: 'C', text: 'AdvP' },
          { id: 'D', text: 'PP' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'always เป็น Adverb บอกความถี่ จึงเป็น AdvP ที่มี 1 คำได้',
      },
      {
        promptTh: 'ข้อใดใช้ AdvP ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'He plays piano very good.' },
          { id: 'B', text: 'He plays piano very well.' },
          { id: 'C', text: 'He plays very well piano.' },
          { id: 'D', text: 'He very good plays piano.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใช้ AdvP "very well" ขยายกริยา plays และวางหลังกรรม piano',
      },
      {
        promptTh: 'วลีใดต่อไปนี้เป็น AdvP?',
        options: [
          { id: 'A', text: 'quite friendly' },
          { id: 'B', text: 'quite slowly' },
          { id: 'C', text: 'a slow car' },
          { id: 'D', text: 'with great care' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'slowly เป็น Adverb ดังนั้น "quite slowly" จึงเป็น AdvP (ส่วน friendly เป็น Adj, care เป็น N ใน PP)',
      },
      {
        promptTh: 'จงเติมคำให้ถูกต้อง: "Please speak ___ (clear) so everyone can hear."',
        type: 'fill_blank',
        acceptedAnswers: ['clearly'],
        explanationTh: 'ขยายกริยา speak จึงใช้ Adverb "clearly"',
      },
      {
        promptTh: 'ข้อใดมี AdvP ที่ใช้คำขยายระดับซ้อนหน้า Head Adverb?',
        options: [
          { id: 'A', text: 'The wind blew hard.' },
          { id: 'B', text: 'The wind blew rather hard.' },
          { id: 'C', text: 'The hard wind blew.' },
          { id: 'D', text: 'The wind was rather strong.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"rather hard" มี rather (Adv) ขยาย hard (Adv) ที่ขยายกริยา blew',
      },
      {
        promptTh: 'ในประโยค "We will meet there." คำว่า "there" เป็นอะไร?',
        options: [
          { id: 'A', text: 'Adverb (และเป็น AdvP)' },
          { id: 'B', text: 'Preposition (PP)' },
          { id: 'C', text: 'Adjective (AdjP)' },
          { id: 'D', text: 'Determiner' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'there บอกสถานที่โดยไม่ต้องมีคำนามตามหลัง จึงเป็น Adverb (และทำหน้าที่เป็น AdvP)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดแยก AdjP ออกจาก AdvP ได้ถูกต้อง?',
        options: [
          { id: 'A', text: '"very friendly" เป็น AdjP และ "very quickly" เป็น AdvP' },
          { id: 'B', text: '"very friendly" เป็น AdvP เพราะลงท้ายด้วย -ly' },
          { id: 'C', text: '"very fast" เป็น AdjP เสมอไม่ว่าจะอยู่ที่ใด' },
          { id: 'D', text: '"very well" เป็น AdjP เมื่อขยายกริยา' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'friendly เป็น Adjective (ขยายนาม) จึงเป็น AdjP ส่วน quickly เป็น Adverb จึงเป็น AdvP',
        distractorExplanations: {
          B: 'คำลงท้าย -ly อย่าง friendly, lovely เป็น Adjective ไม่ใช่ Adverb',
          C: 'ใน "run very fast" คำว่า fast เป็น AdvP ไม่ใช่ AdjP',
          D: 'เมื่อขยายกริยา (sing very well) คำว่า very well เป็น AdvP',
        },
      },
      {
        promptTh: 'ประโยคใดผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'She finished the test surprisingly quickly.' },
          { id: 'B', text: 'The team worked extremely hard.' },
          { id: 'C', text: 'He drives too fastly on this road.' },
          { id: 'D', text: 'They arrived quite early.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'fast ไม่เติม -ly ต้องใช้ "too fast"',
        distractorExplanations: {
          A: 'ถูกต้อง: AdvP "surprisingly quickly" ขยาย finished',
          B: 'ถูกต้อง: hard เป็น Adverb ที่ถูกต้อง',
          D: 'ถูกต้อง: early เป็น Adverb บอกเวลา',
        },
      },
      {
        promptTh: 'ข้อใดวาง AdvP ผิดตำแหน่ง?',
        options: [
          { id: 'A', text: 'He read the instructions carefully.' },
          { id: 'B', text: 'He carefully read the instructions.' },
          { id: 'C', text: 'He read carefully the instructions.' },
          { id: 'D', text: 'Carefully, he read the instructions.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ไม่แทรก Adverb ระหว่างกริยา (read) กับกรรม (the instructions)',
        distractorExplanations: {
          A: 'ถูกต้อง: วางท้ายประโยคหลังกรรม',
          B: 'ถูกต้อง: วางหน้ากริยาหลักได้',
          D: 'ถูกต้อง: วางต้นประโยคเพื่อเน้นได้',
        },
      },
      {
        promptTh: 'ในประโยค "The river flows remarkably smoothly." คำว่า "remarkably" ขยายคำใดโดยตรง?',
        options: [
          { id: 'A', text: 'river' },
          { id: 'B', text: 'flows' },
          { id: 'C', text: 'smoothly' },
          { id: 'D', text: 'The' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'remarkably เป็น Degree Adverb ขยาย "smoothly" เพื่อรวมกันเป็น AdvP แล้วทั้งก้อนค่อยขยาย flows',
        distractorExplanations: {
          A: 'ไม่ขยายคำนาม river',
          B: 'flows ถูกขยายโดย AdvP ทั้งก้อน (remarkably smoothly)',
          D: 'ไม่ขยาย Determiner',
        },
      },
      {
        promptTh: 'คำว่า "hardly" ใน "She hardly slept last night." มีความหมายอย่างไร?',
        options: [
          { id: 'A', text: 'นอนหลับอย่างหนัก' },
          { id: 'B', text: 'แทบจะไม่ได้นอนหลับ' },
          { id: 'C', text: 'นอนหลับอย่างรวดเร็ว' },
          { id: 'D', text: 'นอนหลับสาย' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'hardly แปลว่า "แทบจะไม่" ต่างจาก hard ที่แปลว่า "อย่างหนัก/ตั้งใจ"',
        distractorExplanations: {
          A: 'ความหมายนั้นใช้ hard เช่น sleep hard (หรือ deeply)',
          C: 'ความหมายไม่เกี่ยวข้องกับความเร็ว',
          D: 'ความหมายไม่เกี่ยวข้องกับเวลา',
        },
      },
      {
        promptTh: 'ข้อใดเป็น AdvP ทั้งหมด?',
        options: [
          { id: 'A', text: 'extremely quickly, quite well, too often' },
          { id: 'B', text: 'extremely beautiful, quite happy, too cold' },
          { id: 'C', text: 'in the morning, at school, with friends' },
          { id: 'D', text: 'the fast runner, a hard question' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'quickly, well, often ล้วนเป็น Adverb จึงเป็น Head ของ AdvP',
        distractorExplanations: {
          B: 'beautiful, happy, cold เป็น Adjective (AdjP)',
          C: 'ขึ้นต้นด้วย Preposition (PP)',
          D: 'มีคำนามเป็น Head (NP)',
        },
      },
    ],
    summary: [
      'Adverb Phrase (AdvP) มี Adverb เป็นคำหลัก (Head) เช่น extremely quickly',
      'AdvP ใช้ขยายกริยาแสดงการกระทำ คุณศัพท์ กริยาวิเศษณ์อื่น หรือทั้งประโยค',
      'ระวัง Flat Adverbs (fast, hard, early, late) ที่ไม่ต้องเติม -ly และอย่าแทรก AdvP ระหว่างกริยากับกรรม',
    ],
    summaryEn: 'An Adverb Phrase (AdvP) is headed by an adverb and modifies verbs, adjectives, other adverbs, or clauses.',
    relatedLessons: ['F-M04-L03', 'F-M04-L05', 'F-M09-L02'],
    nextLessonId: 'F-M04-L05',
  }),

  // =========================================================================
  // F-M04-L05: Prepositional Phrase (PP)
  // =========================================================================
  createFullLesson({
    id: 'F-M04-L05',
    titleEn: 'Prepositional Phrase (PP)',
    titleTh: 'บุพบทวลี (Prepositional Phrase: PP)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M04-L01', 'F-M02-L06'],
    objectives: [
      {
        th: 'ระบุคำบุพบทหลัก (Head Preposition) และส่วนเติมเต็มนามวลี (NP Complement) ใน PP ได้',
        en: 'Identify the head preposition and NP complement inside a prepositional phrase (PP).',
        bloom: 'recognition',
      },
      {
        th: 'จำแนกหน้าที่ของ PP เมื่อใช้ขยายคำนาม (ใน NP) และขยายกริยา (ใน VP) ได้',
        en: 'Distinguish between adjectival (noun-modifying) and adverbial (verb-modifying) functions of a PP.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ PP บอกเวลา สถานที่ และความสัมพันธ์ในประโยคได้อย่างถูกต้อง',
        en: 'Use PPs accurately to express time, place, and accompaniment in sentences.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'บุพบทวลี (Prepositional Phrase: PP) คือวลีที่ขึ้นต้นด้วยคำบุพบท (Preposition: P) เป็นคำหลัก และต้องมีส่วนเติมเต็ม (Complement) ซึ่งโดยทั่วไปคือ นามวลี (NP) ตามหลังเสมอ เช่น with my friends, on the table',
      en: 'A Prepositional Phrase (PP) is headed by a preposition (P) followed by an obligatory complement, typically a noun phrase (NP), such as "with my friends" or "on the table".',
    },
    concepts: [
      {
        headingTh: 'PP ต้องมี Preposition + Complement เสมอ',
        explanationTh:
          'ต่างจาก NP หรือ AdjP ที่อาจมีคำเดียวได้ แต่ Preposition ใน PP ทำหน้าที่เชื่อมจึงต้องมีกรรมหรือส่วนเติมเต็ม (Complement) ตามหลังเสมอ เช่น [PP [P with] [NP my friends]] โดยทั้ง NP ที่ตามหลังนั้นจะอยู่ใต้กิ่งของ PP และถ้าเป็นสรรพนามต้องใช้รูปกรรม (with me, for them)',
        whyItMattersTh:
          'ช่วยให้ไม่เผลอทิ้ง Preposition ลอยเดี่ยวในประโยคบอกเล่าปกติ และเลือกใช้สรรพนามรูปกรรมหลังบุพบทได้ถูกต้อง',
      },
      {
        headingTh: 'PP ทำหน้าที่ได้ 2 แบบใหญ่ ๆ',
        explanationTh:
          '1) ขยายคำนาม (Adjectival PP): วางหลังคำนาม เช่น "the girl [with long hair]" (อยู่ภายใน NP) และ 2) ขยายกริยา/บอกเวลาสถานที่ (Adverbial PP): วางใน VP เช่น "walked [with my friends]" หรือ "slept [on the sofa]"',
        whyItMattersTh:
          'เป็นพื้นฐานสำคัญในการอ่านประโยคยาว ๆ และการวาดแผนภูมิต้นไม้ (Syntax Tree) ในบทที่ 8',
      },
    ],
    rules: [
      {
        ruleTh: 'หลังคำบุพบท (P) หากใช้คำสรรพนาม (Pronoun) ต้องใช้รูปกรรม (Object Pronoun: me, you, him, her, us, them)',
        scopeTh: 'ใช้เสมอ เช่น "with him", "between you and me" ไม่ใช่ *"between you and I"',
      },
      {
        ruleTh: 'PP ไม่สามารถทำหน้าที่เป็นประธาน (Subject) หลักของประโยคพื้นฐานแบบเดียวกับ NP ได้ และไม่นับ NP ข้างใน PP เป็นประธานสำหรับผันกริยา',
        scopeTh: 'เช่น "The box of apples is heavy." กริยา "is" ผันตาม "box" ไม่ใช่ "apples" ที่อยู่ใน PP',
      },
    ],
    patterns: [
      {
        formula: 'PP → P + NP',
        symbols: [
          { symbol: 'PP', meaningTh: 'บุพบทวลี (Prepositional Phrase)' },
          { symbol: 'P', meaningTh: 'คำบุพบทหลัก เช่น with, in, on, at, for, to' },
          { symbol: 'NP', meaningTh: 'นามวลีที่ทำหน้าที่ส่วนเติมเต็มของบุพบท (Prepositional Complement)' },
        ],
        usageNoteTh: 'NP ที่อยู่หลัง P อาจเป็นคำนามเดี่ยว สรรพนามรูปกรรม หรือ NP ที่ซับซ้อนก็ได้',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The cat is under the bed.',
        translationTh: 'แมวอยู่ใต้เตียง',
        analysisTh: '"under the bed" เป็น PP ประกอบด้วย P (under) + NP (the bed)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'cat', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'under', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H', noteTh: 'Head Preposition' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'bed', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I went to the park with my friends.',
        translationTh: 'ฉันไปสวนสาธารณะกับเพื่อน ๆ ของฉัน',
        analysisTh: 'มี 2 PP ใน VP คือ "to the park" (ทิศทาง) และ "with my friends" (ผู้ร่วมกระทำ)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'went', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'park', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'my', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'friends', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The book on the desk belongs to me.',
        translationTh: 'หนังสือบนโต๊ะเป็นของฉัน',
        analysisTh: 'PP แรก "on the desk" ขยายนาม book (อยู่ใน NP ประธาน) ส่วน PP หลัง "to me" อยู่ใน VP',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'desk', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'belongs', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'สรรพนามรูปกรรมหลัง P' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She studies English in the morning.',
        translationTh: 'เธอเรียนภาษาอังกฤษในตอนเช้า',
        analysisTh: '"in the morning" เป็น PP บอกเวลา ทำหน้าที่ Adverbial (A) ใน VP',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'studies', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'morning', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'A basket of fresh apples sits on the wooden table.',
        translationTh: 'ตะกร้าแอปเปิลสดวางอยู่บนโต๊ะไม้',
        analysisTh: 'Head ของประธานคือ "basket" (เอกพจน์) ไม่ใช่ "apples" ใน PP "of fresh apples" กริยาจึงเติม -s (sits)',
        tokens: [
          { text: 'A', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'basket', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'fresh', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'apples', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'sits', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'wooden', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'table', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง PP: with my friends',
      sentence: 'She walked with my friends.',
      translationTh: 'เธอเดินไปกับเพื่อน ๆ ของฉัน',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [V walked] [PP [P with] [NP [Det my] [N friends]]]]]',
    },
    comparisons: [
      {
        structureA: 'Prepositional Phrase (to school)',
        structureB: 'To-infinitive (to study)',
        differenceTh: 'to + NP (เช่น to school, to my friends) เป็น Preposition + NP จึงเป็น PP แต่ to + Base Verb (เช่น to study) เป็น Infinitive Marker ไม่ใช่ PP',
        exampleA: 'I walked to school. (PP)',
        exampleB: 'I want to study. (Infinitive)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Preposition Stranding ในประโยคคำถาม',
        detailTh: 'แม้ในประโยคบอกเล่า PP จะวาง P หน้า NP เสมอ แต่ในประโยคคำถาม WH ในภาษาอังกฤษที่ใช้จริง นิยมวางบุพบทไว้ท้ายประโยคได้',
        registerNoteTh: 'พบมากในภาษาพูดและภาษาเขียนทั่วไป (ภาษาทางการอาจใช้ With whom...)',
        example: 'Who did you go with?',
      },
    ],
    commonErrors: [
      {
        incorrect: 'This gift is for he.',
        corrected: 'This gift is for him.',
        whyTh: 'หลังคำบุพบท (for) ต้องใช้สรรพนามรูปกรรม (him) ไม่ใช้รูปประธาน (he)',
      },
      {
        incorrect: 'The box of chocolates are on the table.',
        corrected: 'The box of chocolates is on the table.',
        whyTh: 'ประธานหลักคือ "The box" (เอกพจน์) ส่วน "chocolates" เป็นเพียงกรรมของบุพบท of ใน PP จึงไม่ใช้ผันกริยา',
      },
      {
        incorrect: 'I arrived to Bangkok yesterday.',
        corrected: 'I arrived in Bangkok yesterday.',
        whyTh: 'กริยา arrive ใช้คู่กับบุพบท in (เมือง/ประเทศ) หรือ at (สถานที่เฉพาะ) ไม่ใช้ to',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในวลี "with my friends" คำใดคือ Head ของ PP?',
        options: [
          { id: 'A', text: 'with' },
          { id: 'B', text: 'my' },
          { id: 'C', text: 'friends' },
          { id: 'D', text: 'my friends' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Prepositional Phrase มี Preposition (with) เป็นคำหลัก และมี NP (my friends) เป็นส่วนเติมเต็ม',
        hints: ['ชื่อวลีคือ Prepositional Phrase ดังนั้น Head ต้องเป็น Preposition'],
      },
      {
        promptTh: 'โครงสร้างภายในของ PP "with my friends" คือข้อใด?',
        options: [
          { id: 'A', text: 'P + AdjP' },
          { id: 'B', text: 'P + NP' },
          { id: 'C', text: 'Det + NP' },
          { id: 'D', text: 'P + VP' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'with (P) ตามด้วย my friends (NP)',
        hints: ['my friends เป็นวลีชนิดใด'],
      },
      {
        promptTh: 'เลือกสรรพนามที่ถูกต้อง: "Please sit between Sam and ___."',
        options: [
          { id: 'A', text: 'I' },
          { id: 'B', text: 'me' },
          { id: 'C', text: 'my' },
          { id: 'D', text: 'mine' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลังบุพบท between ต้องใช้รูปกรรมคือ "me"',
        hints: ['between เป็น Preposition จึงต้องใช้ Object Pronoun'],
      },
      {
        promptTh: 'เติมคำบุพบทให้ถูกต้อง: "The keys are ___ the table." (อยู่บนโต๊ะ)',
        type: 'fill_blank',
        acceptedAnswers: ['on'],
        explanationTh: 'อยู่บนพื้นผิวใช้ Preposition "on"',
        hints: ['คำบุพบทที่แปลว่า บน (สัมผัสพื้นผิว)'],
      },
      {
        promptTh: 'ในประโยค "The students in that room are quiet." PP "in that room" ขยายคำใด?',
        options: [
          { id: 'A', text: 'are' },
          { id: 'B', text: 'quiet' },
          { id: 'C', text: 'students' },
          { id: 'D', text: 'The' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'PP "in that room" วางหลังคำนาม "students" เพื่อระบุว่าเป็นนักเรียนกลุ่มใด',
        hints: ['ถามว่า "ห้องนั้น" บอกลักษณะของใคร'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดเป็น Prepositional Phrase (PP)?',
        options: [
          { id: 'A', text: 'to eat lunch' },
          { id: 'B', text: 'to the market' },
          { id: 'C', text: 'very happy' },
          { id: 'D', text: 'can swim' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"to the market" เป็น Preposition (to) + NP (the market) ส่วน "to eat lunch" เป็น Infinitive',
      },
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: "A group of tourists ___ taking photos."',
        options: [
          { id: 'A', text: 'is' },
          { id: 'B', text: 'are' },
          { id: 'C', text: 'were' },
          { id: 'D', text: 'be' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Head Noun ของประธานคือ "group" (เอกพจน์) ส่วน "of tourists" เป็น PP ขยาย จึงใช้ "is"',
      },
      {
        promptTh: 'ในประโยค "He put his phone in his pocket." PP คือส่วนใด?',
        options: [
          { id: 'A', text: 'his phone' },
          { id: 'B', text: 'in his pocket' },
          { id: 'C', text: 'put his phone' },
          { id: 'D', text: 'his pocket' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'PP เริ่มต้นที่ Preposition "in" และครอบคลุม NP "his pocket"',
      },
      {
        promptTh: 'เติมรูปสรรพนามที่ถูกต้อง: "This letter is from ___ (they)."',
        type: 'fill_blank',
        acceptedAnswers: ['them'],
        explanationTh: 'หลังบุพบท from ต้องใช้รูปกรรม "them"',
      },
      {
        promptTh: 'ข้อใดใช้ PP ทำหน้าที่บอกเวลา (Time Adverbial)?',
        options: [
          { id: 'A', text: 'The girl in the red dress smiled.' },
          { id: 'B', text: 'We will leave at noon.' },
          { id: 'C', text: 'The cat under the chair slept.' },
          { id: 'D', text: 'She bought a bag with pockets.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"at noon" เป็น PP ที่บอกเวลาของการกระทำ will leave',
      },
      {
        promptTh: 'ใน PP "for the little boy" มี NP ซ้อนอยู่ภายในคือคำใด?',
        options: [
          { id: 'A', text: 'for' },
          { id: 'B', text: 'for the' },
          { id: 'C', text: 'the little boy' },
          { id: 'D', text: 'little boy' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ส่วนเติมเต็มของ for คือ NP ทั้งก้อน ได้แก่ "the little boy"',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดวิเคราะห์โครงสร้างของ "with my close friends" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'PP = P (with) + NP (my close friends)' },
          { id: 'B', text: 'NP = Det (with) + Adj (my close) + N (friends)' },
          { id: 'C', text: 'PP = P (with) + AdjP (my close) + N (friends)' },
          { id: 'D', text: 'VP = P (with) + NP (my close friends)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'with เป็น Preposition ส่วน my close friends เป็น NP ที่ทำหน้าที่ Complement ของ P',
        distractorExplanations: {
          B: 'with เป็น Preposition ไม่ใช่ Determiner',
          C: 'my เป็น Determiner ของ NP ไม่ได้อยู่ใน AdjP',
          D: 'ไม่มีกริยาในวลีนี้ จึงไม่ใช่ VP',
        },
      },
      {
        promptTh: 'ข้อใดผันกริยาตาม Head Noun ได้ถูกต้องโดยไม่หลงกล PP?',
        options: [
          { id: 'A', text: 'The color of these shoes are bright.' },
          { id: 'B', text: 'The price of the tickets are high.' },
          { id: 'C', text: 'The pages of this book are yellow.' },
          { id: 'D', text: 'One of my friends live in Phuket.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Head Noun คือ "pages" (พหูพจน์) จึงใช้ "are" ได้ถูกต้อง',
        distractorExplanations: {
          A: 'Head คือ color (เอกพจน์) ต้องใช้ is',
          B: 'Head คือ price (เอกพจน์) ต้องใช้ is',
          D: 'Head คือ One (เอกพจน์) ต้องใช้ lives',
        },
      },
      {
        promptTh: 'ข้อใดไม่ใช่ Prepositional Phrase (PP)?',
        options: [
          { id: 'A', text: 'to the library' },
          { id: 'B', text: 'to finish homework' },
          { id: 'C', text: 'with a blue pen' },
          { id: 'D', text: 'after the movie' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"to finish homework" มี to นำหน้ากริยา (Infinitive) ไม่ใช่ P + NP',
        distractorExplanations: {
          A: 'to + NP (the library) เป็น PP',
          C: 'with + NP (a blue pen) เป็น PP',
          D: 'after + NP (the movie) เป็น PP',
        },
      },
      {
        promptTh: 'ประโยคใดใช้สรรพนามหลังคำบุพบทผิด?',
        options: [
          { id: 'A', text: 'Come with us!' },
          { id: 'B', text: 'She stood behind him.' },
          { id: 'C', text: 'Keep this secret between you and I.' },
          { id: 'D', text: 'I made this cake for her.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลังบุพบท between ต้องใช้รูปกรรม "me" เป็น "between you and me"',
        distractorExplanations: {
          A: 'ถูกต้อง: us เป็นรูปกรรม',
          B: 'ถูกต้อง: him เป็นรูปกรรม',
          D: 'ถูกต้อง: her เป็นรูปกรรม',
        },
      },
      {
        promptTh: 'ในประโยค "The dog in the yard barked loudly." PP "in the yard" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'ขยายกริยา barked' },
          { id: 'B', text: 'ขยายคำนาม dog ภายใน NP ประธาน' },
          { id: 'C', text: 'เป็นกรรมของกริยา barked' },
          { id: 'D', text: 'เป็นคำหลักของประโยค' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'PP นี้วางอยู่หลังคำนาม dog เพื่อระบุว่าสุนัขตัวไหน',
        distractorExplanations: {
          A: 'ไม่ได้บอกสถานที่ของการเห่า แต่ระบุตัวสุนัขในประธาน',
          C: 'barked เป็นอกรรมกริยา',
          D: 'PP ไม่ใช่คำหลักของประโยค',
        },
      },
      {
        promptTh: 'ข้อใดมี PP สองก้อนในประโยคเดียวกัน?',
        options: [
          { id: 'A', text: 'She drank hot tea.' },
          { id: 'B', text: 'He walked into the room with a smile.' },
          { id: 'C', text: 'They can play football very well.' },
          { id: 'D', text: 'My father bought a new watch.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มี 2 PP คือ "into the room" และ "with a smile"',
        distractorExplanations: {
          A: 'ไม่มี PP เลย',
          C: 'มีเพียง AdvP "very well" ไม่มี PP',
          D: 'ไม่มี PP เลย',
        },
      },
    ],
    summary: [
      'Prepositional Phrase (PP) ประกอบด้วย Head Preposition + Complement (มักเป็น NP) เช่น with my friends',
      'หลังบุพบทต้องใช้สรรพนามรูปกรรม (me, him, her, us, them) เสมอ',
      'PP ใช้ขยายคำนาม (อยู่ใน NP) หรือขยายกริยา/บอกเวลาสถานที่ (อยู่ใน VP) และคำนามใน PP ไม่ใช่ตัวกำหนดการผันกริยาของประธาน',
    ],
    summaryEn: 'A Prepositional Phrase (PP) consists of a preposition followed by an NP complement, functioning as a noun or verb modifier.',
    relatedLessons: ['F-M04-L01', 'F-M04-L07', 'F-M04-L08'],
    nextLessonId: 'F-M04-L06',
  }),

  // =========================================================================
  // F-M04-L06: Head and Modifier
  // =========================================================================
  createFullLesson({
    id: 'F-M04-L06',
    titleEn: 'Head and Modifier',
    titleTh: 'คำหลักและส่วนขยาย (Head and Modifier)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M04-L01', 'F-M04-L03', 'F-M04-L04'],
    objectives: [
      {
        th: 'แยกแยะคำหลัก (Head) ออกจากส่วนขยาย (Modifier) ในวลีชนิดต่าง ๆ ได้',
        en: 'Distinguish the head from modifiers across different phrase types.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายความแตกต่างระหว่าง Noun Modifier (เช่น school bus) กับ Head Noun ได้',
        en: 'Explain the role of a noun modifier (e.g., school in school bus) versus the head noun.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้หลัก Head-final ในนามวลีภาษาอังกฤษ (เทียบกับภาษาไทยที่ Head มาก่อน) เพื่อแปลและสร้างวลีได้ถูกต้อง',
        en: 'Apply English head-final NP order (contrasting with Thai head-initial order) to interpret and form phrases.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำหลัก (Head) คือคำศูนย์กลางที่กำหนดความหมายหลัก ชนิดของวลี และสมบัติทางไวยากรณ์ (เช่น เอกพจน์/พหูพจน์) ส่วนขยาย (Modifier) คือคำหรือวลีที่มาเพิ่มรายละเอียดให้คำหลัก โดยตัดออกได้โดยโครงสร้างหลักยังอยู่',
      en: 'The Head of a phrase is the core word that determines the phrase’s category, core meaning, and grammatical properties, while a Modifier adds descriptive detail and is structurally optional.',
    },
    concepts: [
      {
        headingTh: 'Noun Modifier: คำนามทำหน้าที่ขยายคำนาม (school bus)',
        explanationTh:
          'ในภาษาอังกฤษ คำนามตัวหน้าสามารถขยายคำนามตัวหลังได้ เช่น "school bus" (รถโรงเรียน) โดยคำว่า "bus" เป็น Head Noun (สิ่งนี้คือรถบัส ไม่ใช่โรงเรียน) ส่วน "school" เป็น Modifier ที่ยังคงเป็นชนิดคำนาม (Noun) และโดยทั่วไปไม่เติม -s แม้รถจะมีหลายคัน (school buses)',
        whyItMattersTh:
          'ผู้เรียนไทยมักสับสนลำดับคำเพราะภาษาไทยเอา Head ไว้หน้า ("รถ" + "โรงเรียน") แต่ภาษาอังกฤษเอา Modifier ไว้หน้า Head ("school" + "bus")',
      },
      {
        headingTh: 'วิธีทดสอบหา Head ในวลี',
        explanationTh:
          'วิธีที่ง่ายที่สุดคือใช้ "การทดสอบความหมายและการแทนที่" เช่น "a red apple" คือ apple หรือไม่? ใช่ → apple เป็น Head; "chocolate cake" คือ cake หรือไม่? ใช่ → cake เป็น Head; "extremely fast" คือ fast หรือไม่? ใช่ → fast เป็น Head',
        whyItMattersTh:
          'ใช้ได้กับวลีทุกประเภท ไม่ว่าจะเป็น NP, AdjP หรือ AdvP',
      },
    ],
    rules: [
      {
        ruleTh: 'ในนามวลีที่มีแต่ Pre-modifier ลำดับในภาษาอังกฤษคือ [Modifier] + [Head Noun] (ตรงข้ามกับภาษาไทยที่ [Head] + [Modifier])',
        scopeTh: 'เช่น "English teacher" = ครูภาษาอังกฤษ, "coffee cup" = ถ้วยกาแฟ, "bus stop" = ป้ายรถเมล์',
      },
      {
        ruleTh: 'Noun Modifier ที่วางหน้า Head Noun โดยทั่วไปใช้รูปเอกพจน์ ไม่เติม -s',
        scopeTh: 'เช่น "a shoe store" (ร้านขายรองเท้า) ไม่ใช่ *"a shoes store" และเมื่อเป็นพหูพจน์ให้เติม -s ที่ Head เท่านั้น เช่น "two shoe stores"',
      },
    ],
    patterns: [
      {
        formula: 'NP → (Det) + [Modifier: Adj / N] + [Head: N]',
        symbols: [
          { symbol: 'Modifier', meaningTh: 'ส่วนขยายที่วางหน้าคำหลัก (Adj หรือ Noun Modifier)' },
          { symbol: 'Head', meaningTh: 'คำนามหลักที่กำหนดความหมายและรูปพหูพจน์' },
        ],
        usageNoteTh: 'ลำดับนี้ช่วยแยกความต่างระหว่าง "milk chocolate" (ช็อกโกแลตนม) กับ "chocolate milk" (นมรสช็อกโกแลต)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The school bus arrived.',
        translationTh: 'รถโรงเรียนมาถึงแล้ว',
        analysisTh: 'Head Noun คือ "bus" ส่วน "school" เป็น Noun Modifier ที่บอกว่าเป็นรถบัสประเภทใด',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun Modifier ขยาย bus' },
          { text: 'bus', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head Noun' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I like chocolate milk.',
        translationTh: 'ฉันชอบนมรสช็อกโกแลต',
        analysisTh: 'Head คือ "milk" (เครื่องดื่มหลักคือนม) ส่วน "chocolate" เป็น Modifier บอกรสชาติ',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'like', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'chocolate', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'milk', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Two football players entered the field.',
        translationTh: 'นักฟุตบอลสองคนเดินลงสนาม',
        analysisTh: 'Head คือ "players" (ผันพหูพจน์) ส่วน "football" เป็น Noun Modifier รูปเอกพจน์',
        tokens: [
          { text: 'Two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'football', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'players', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'entered', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'field', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She bought a new pencil case.',
        translationTh: 'เธอซื้อกล่องดินสอใบใหม่',
        analysisTh: 'มีทั้ง Adj Modifier (new) และ Noun Modifier (pencil) ขยาย Head Noun "case"',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'pencil', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'case', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The city library has many science books.',
        translationTh: 'ห้องสมุดประจำเมืองมีหนังสือวิทยาศาสตร์หลายเล่ม',
        analysisTh: 'ทั้ง "city library" (Head = library) และ "science books" (Head = books) ใช้โครงสร้าง Noun Modifier + Head Noun',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'city', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'library', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'has', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'many', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'science', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'books', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Head & Modifier: the school bus',
      sentence: 'The school bus stopped.',
      translationTh: 'รถโรงเรียนหยุดแล้ว',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N school] [N bus]] [VP [V stopped]]]',
    },
    comparisons: [
      {
        structureA: 'school bus',
        structureB: 'bus school',
        differenceTh: 'ในภาษาอังกฤษคำหลังคือ Head ดังนั้น "school bus" คือรถบัสของโรงเรียน ส่วน "bus school" (ถ้ามี) จะหมายถึงโรงเรียนสอนขับรถบัส',
        exampleA: 'I take the school bus. (รถโรงเรียน)',
        exampleB: 'milk chocolate (ช็อกโกแลตนม) vs. chocolate milk (นมช็อกโกแลต)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Noun Modifier ที่คงรูปพหูพจน์เฉพาะคำ',
        detailTh: 'แม้โดยทั่วไป Noun Modifier จะไม่เติม -s แต่มีคำบางคำที่รูปพหูพจน์เป็นส่วนหนึ่งของชื่อหรือความหมายเฉพาะ เช่น sports car, clothes shop, glasses case',
        example: 'He drives a red sports car.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'They went to a books store.',
        corrected: 'They went to a book store.',
        whyTh: 'book ทำหน้าที่เป็น Noun Modifier ขยาย store จึงไม่เติม -s',
      },
      {
        incorrect: 'I missed the bus school.',
        corrected: 'I missed the school bus.',
        whyTh: 'แปลสลับตำแหน่งแบบภาษาไทย ("รถ" + "โรงเรียน") ในภาษาอังกฤษ Head (bus) ต้องอยู่หลัง',
      },
      {
        incorrect: 'She has three apple trees and two oranges trees.',
        corrected: 'She has three apple trees and two orange trees.',
        whyTh: 'ต้องผันพหูพจน์ที่ Head Noun (trees) เท่านั้น ส่วน orange ที่เป็น Modifier คงรูปเอกพจน์',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในวลี "school bus" คำใดคือ Head และคำใดคือ Modifier?',
        options: [
          { id: 'A', text: 'school = Head, bus = Modifier' },
          { id: 'B', text: 'bus = Head, school = Modifier' },
          { id: 'C', text: 'ทั้งสองคำเป็น Head' },
          { id: 'D', text: 'ทั้งสองคำเป็น Modifier' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'สิ่งนี้คือรถบัส (bus) ที่มีลักษณะเป็นรถโรงเรียน (school ขยาย bus)',
        hints: ['ถามว่า school bus คือ "โรงเรียน" หรือ "รถบัส"'],
      },
      {
        promptTh: 'วลีใดหมายถึง "ถ้วยใส่กาแฟ"?',
        options: [
          { id: 'A', text: 'cup coffee' },
          { id: 'B', text: 'coffee cup' },
          { id: 'C', text: 'coffees cup' },
          { id: 'D', text: 'cup coffees' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Head คือ cup (ถ้วย) จึงวางไว้ข้างหลัง ส่วน coffee เป็น Modifier วางข้างหน้า',
        hints: ['เอาสิ่งของหลัก (ถ้วย) ไว้ตัวหลัง'],
      },
      {
        promptTh: 'ข้อใดเขียนรูปพหูพจน์ของ "flower pot" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'flowers pot' },
          { id: 'B', text: 'flower pots' },
          { id: 'C', text: 'flowers pots' },
          { id: 'D', text: 'flower pot' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เติม -s ที่ Head Noun (pots) เท่านั้น ไม่เติมที่ Modifier (flower)',
        hints: ['ผันพหูพจน์เฉพาะคำหลักตัวหลัง'],
      },
      {
        promptTh: 'จงเติมคำที่ถูกต้อง: "My brother is a ___ (football) player."',
        type: 'fill_blank',
        acceptedAnswers: ['football'],
        explanationTh: 'football เป็น Noun Modifier ขยาย player',
        hints: ['ใช้คำนามรูปเอกพจน์วางหน้า player'],
      },
      {
        promptTh: 'ในวลี "very loud music" คำใดคือ Head?',
        options: [
          { id: 'A', text: 'very' },
          { id: 'B', text: 'loud' },
          { id: 'C', text: 'music' },
          { id: 'D', text: 'very loud' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'music เป็น Head Noun ของ NP ทั้งก้อน ส่วน very loud เป็นส่วนขยาย',
        hints: ['วลีนี้พูดถึงสิ่งใดเป็นหลัก'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'วลีใดหมายถึง "น้ำผลไม้รสส้ม (น้ำส้ม)"?',
        options: [
          { id: 'A', text: 'juice orange' },
          { id: 'B', text: 'orange juice' },
          { id: 'C', text: 'oranges juice' },
          { id: 'D', text: 'juices orange' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Head คือ juice (น้ำผลไม้) และ orange เป็น Modifier วางหน้า',
      },
      {
        promptTh: 'ข้อใดใช้ Noun Modifier ผิดไวยากรณ์?',
        options: [
          { id: 'A', text: 'a shoe shop' },
          { id: 'B', text: 'a computer game' },
          { id: 'C', text: 'a teeth brush' },
          { id: 'D', text: 'a bus stop' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Noun Modifier ต้องใช้รูปเอกพจน์คือ "a toothbrush" ไม่ใช้ *teeth brush',
      },
      {
        promptTh: 'ในประโยค "The English exam was easy." คำว่า "English" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Head Noun' },
          { id: 'B', text: 'Modifier ขยาย exam' },
          { id: 'C', text: 'Main Verb' },
          { id: 'D', text: 'Preposition' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'exam เป็น Head Noun และ English มาขยายว่าเป็นข้อสอบวิชาใด',
      },
      {
        promptTh: 'จงเรียงคำให้มีความหมายว่า "ร้านขายหนังสือ": "book / a / store"',
        type: 'fill_blank',
        acceptedAnswers: ['a book store', 'a bookstore'],
        allowAmbiguousMultipleAnswers: true,
        explanationTh: 'วาง Modifier (book) หน้า Head (store) เป็น "a book store" หรือเขียนติดกันว่า "a bookstore"',
      },
      {
        promptTh: 'ข้อใดมี Head เป็น Adjective (ไม่ใช่ Noun)?',
        options: [
          { id: 'A', text: 'school uniform' },
          { id: 'B', text: 'remarkably smart' },
          { id: 'C', text: 'history teacher' },
          { id: 'D', text: 'train ticket' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'smart เป็น Adjective ที่มี remarkably ขยาย ส่วนตัวเลือกอื่นมี Head เป็น Noun',
      },
      {
        promptTh: 'ถ้ามี "car key" จำนวน 3 ดอก ควรเขียนอย่างไร?',
        options: [
          { id: 'A', text: 'three cars key' },
          { id: 'B', text: 'three car keys' },
          { id: 'C', text: 'three cars keys' },
          { id: 'D', text: 'three key cars' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ผันพหูพจน์ที่ Head Noun (keys) เท่านั้น ส่วน car คงรูปเอกพจน์',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดอธิบายความหมายของ "chocolate milk" กับ "milk chocolate" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'chocolate milk คือนมรสช็อกโกแลต และ milk chocolate คือช็อกโกแลตนม' },
          { id: 'B', text: 'ทั้งสองวลีมีความหมายเหมือนกันทุกประการ' },
          { id: 'C', text: 'chocolate milk คือช็อกโกแลตนม และ milk chocolate คือนมรสช็อกโกแลต' },
          { id: 'D', text: 'คำแรกเป็น Head เสมอในภาษาอังกฤษ' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ในภาษาอังกฤษคำหลังคือ Head: chocolate milk (Head = milk) และ milk chocolate (Head = chocolate)',
        distractorExplanations: {
          B: 'สลับตำแหน่ง Head กับ Modifier ความหมายจึงเปลี่ยน',
          C: 'แปลสลับกันกับหลัก Head-final ของภาษาอังกฤษ',
          D: 'ในโครงสร้าง Modifier + Noun คำหลังเป็น Head ไม่ใช่คำแรก',
        },
      },
      {
        promptTh: 'ประโยคใดมีข้อผิดพลาดเรื่อง Noun Modifier?',
        options: [
          { id: 'A', text: 'She bought two flower vases.' },
          { id: 'B', text: 'He works at a car factory.' },
          { id: 'C', text: 'We saw many apples trees in the garden.' },
          { id: 'D', text: 'They waited at the bus station.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'apples เป็น Noun Modifier หน้า trees ต้องใช้รูปเอกพจน์ "apple trees"',
        distractorExplanations: {
          A: 'ถูกต้อง: flower (เอกพจน์) + vases (พหูพจน์)',
          B: 'ถูกต้อง: car + factory',
          D: 'ถูกต้อง: bus + station',
        },
      },
      {
        promptTh: 'ข้อใดคือ Head ของวลี "a big wooden kitchen table"?',
        options: [
          { id: 'A', text: 'big' },
          { id: 'B', text: 'wooden' },
          { id: 'C', text: 'kitchen' },
          { id: 'D', text: 'table' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'ทุกคำข้างหน้าล้วนมาขยายคำนามหลักตัวสุดท้ายคือ "table"',
        distractorExplanations: {
          A: 'big เป็น Adj ขยายนาม',
          B: 'wooden เป็น Adj ขยายนาม',
          C: 'kitchen เป็น Noun Modifier ขยาย table',
        },
      },
      {
        promptTh: 'ข้อยกเว้นข้อใดใช้ Noun Modifier รูปพหูพจน์ได้ถูกต้องตามธรรมชาติของภาษาอังกฤษ?',
        options: [
          { id: 'A', text: 'a sports car' },
          { id: 'B', text: 'a books shelf' },
          { id: 'C', text: 'a dogs house' },
          { id: 'D', text: 'a pencils box' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'sports car เป็นคำประสม/กลุ่มคำมาตรฐานที่ใช้รูป sports',
        distractorExplanations: {
          B: 'ต้องเป็น a bookshelf / book shelf',
          C: 'ต้องเป็น a dog house',
          D: 'ต้องเป็น a pencil box',
        },
      },
      {
        promptTh: 'หากตัด Modifier ออกจาก "The new school bus stopped quickly." ประโยคแกนหลักที่เหลือคือข้อใด?',
        options: [
          { id: 'A', text: 'The school stopped.' },
          { id: 'B', text: 'The bus stopped.' },
          { id: 'C', text: 'New stopped quickly.' },
          { id: 'D', text: 'Bus school stopped.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เมื่อตัดส่วนขยาย (new, school, quickly) ออก จะเหลือ Det + Head Noun (The bus) + Head Verb (stopped)',
        distractorExplanations: {
          A: 'school เป็น Modifier ไม่ใช่ Head ของประธาน',
          C: 'ตัด Head Noun ทิ้งทำให้ประโยคเสียความหมาย',
          D: 'ผิดลำดับและยังมี Modifier อยู่',
        },
      },
      {
        promptTh: 'คำว่า "school" ใน "the school bus" มี Word Class และ Grammatical Function เป็นอะไรตามลำดับ?',
        options: [
          { id: 'A', text: 'Adjective / Head' },
          { id: 'B', text: 'Noun / Modifier' },
          { id: 'C', text: 'Determiner / Modifier' },
          { id: 'D', text: 'Noun / Head' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'school ยังคงมี Word Class เป็น Noun (N) แต่ทำหน้าที่เป็น Modifier (M) ขยาย bus',
        distractorExplanations: {
          A: 'school ไม่ใช่ Adjective และไม่ใช่ Head',
          C: 'school ไม่ใช่ Determiner',
          D: 'Head ของวลีคือ bus ไม่ใช่ school',
        },
      },
    ],
    summary: [
      'Head คือคำหลักที่กำหนดชนิดและความหมายของวลี ส่วน Modifier คือคำขยายที่ตัดออกได้',
      'นามวลีภาษาอังกฤษวาง Modifier ไว้หน้า Head (school bus = รถโรงเรียน) ต่างจากภาษาไทย',
      'Noun Modifier หน้า Head Noun โดยทั่วไปคงรูปเอกพจน์ ไม่เติม -s (two shoe stores)',
    ],
    summaryEn: 'English phrases center on a Head with optional Modifiers; noun modifiers precede the head noun and stay singular.',
    relatedLessons: ['F-M04-L01', 'F-M04-L07', 'F-M05-L11'],
    nextLessonId: 'F-M04-L07',
  }),

  // =========================================================================
  // F-M04-L07: Phrase Expansion
  // =========================================================================
  createFullLesson({
    id: 'F-M04-L07',
    titleEn: 'Phrase Expansion',
    titleTh: 'การขยายวลี (Phrase Expansion)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M04-L01', 'F-M04-L05', 'F-M04-L06'],
    objectives: [
      {
        th: 'แยกแยะการขยายหน้าคำหลัก (Pre-modification) และการขยายหลังคำหลัก (Post-modification) ได้',
        en: 'Distinguish between pre-modification and post-modification around a head noun.',
        bloom: 'understanding',
      },
      {
        th: 'ขยายนามวลีให้ยาวขึ้นอย่างเป็นระบบ เช่น จาก teacher เป็น the new English teacher in Room 2 ได้',
        en: 'Expand a basic NP systematically using determiners, adjectives, noun modifiers, and PPs.',
        bloom: 'application',
      },
      {
        th: 'หา Head Noun ของนามวลีที่ถูกขยายทั้งหน้าและหลังเพื่อผันกริยาให้ถูกต้องได้',
        en: 'Locate the head noun in a heavily expanded NP to ensure correct subject-verb agreement.',
        bloom: 'analysis',
      },
    ],
    definition: {
      th: 'การขยายวลี (Phrase Expansion) คือการเพิ่มรายละเอียดให้คำหลัก (Head) ทั้งด้านหน้า (Pre-modification เช่น Determiner, Adjective, Noun Modifier) และด้านหลัง (Post-modification เช่น Prepositional Phrase) โดยที่ทั้งกลุ่มยังคงทำหน้าที่เป็นวลีเดียวในประโยค',
      en: 'Phrase Expansion is the process of adding pre-modifiers (determiners, adjectives, noun modifiers) before the head and post-modifiers (such as prepositional phrases) after the head while keeping the entire group as one syntactic unit.',
    },
    concepts: [
      {
        headingTh: 'Pre-modification vs. Post-modification',
        explanationTh:
          'รอบตัว Head Noun มีพื้นที่ขยาย 2 ด้าน: ด้านหน้า (Pre-modification) มักเป็นคำเดี่ยวหรือวลีสั้น ๆ เช่น "the new English [teacher]" และด้านหลัง (Post-modification) มักเป็นวลีที่ยาวกว่า เช่น PP "[teacher] with glasses" หรือ "[teacher] from Chiang Mai"',
        whyItMattersTh:
          'อธิบายได้ว่าทำไม "new English" จึงอยู่หน้า teacher แต่ "with glasses" จึงต้องไปอยู่หลัง teacher',
      },
      {
        headingTh: 'ไม่ว่าจะขยายยาวแค่ไหน ทั้งก้อนก็ยังเป็น NP เดียว',
        explanationTh:
          'เปรียบเทียบ "Teachers work hard." กับ "The new English teacher from Chiang Mai works hard." ทั้งหมดตั้งแต่ The จนถึง Chiang Mai เป็นเพียง NP ประธานก้อนเดียว และ Head ยังคงเป็น "teacher" (เอกพจน์) จึงใช้กริยา works',
        whyItMattersTh:
          'ช่วยให้ผู้เรียนอ่านประโยคภาษาอังกฤษที่ยาวขึ้นได้โดยไม่หลงประเด็น และเขียนประโยคที่ให้รายละเอียดชัดเจนขึ้นได้',
      },
    ],
    rules: [
      {
        ruleTh: 'การเรียง Pre-modifier หน้าคำนามหลักโดยทั่วไปเรียงเป็น Determiner → Adjective → Noun Modifier → Head Noun',
        scopeTh: 'เช่น "the (Det) + new (Adj) + English (N) + teacher (Head)" ไม่ใช่ *"the English new teacher"',
      },
      {
        ruleTh: 'ส่วนขยายที่เป็น Prepositional Phrase (PP) ต้องวางไว้หลัง Head Noun (Post-modification) เสมอ',
        scopeTh: 'เช่น "the teacher in our school" ไม่ใช่ *"the in our school teacher"',
      },
    ],
    patterns: [
      {
        formula: 'NP → (Det) + (Adj)* + (N_mod)* + Head_N + (PP)*',
        symbols: [
          { symbol: '(Det)', meaningTh: 'คำกำหนดนาม เช่น the, a, my' },
          { symbol: '(Adj)*', meaningTh: 'คำคุณศัพท์ขยายหน้า' },
          { symbol: '(N_mod)*', meaningTh: 'คำนามขยายหน้า (เช่น English, school)' },
          { symbol: 'Head_N', meaningTh: 'คำนามหลัก' },
          { symbol: '(PP)*', meaningTh: 'บุพบทวลีขยายหลัง (เช่น in our class, with long hair)' },
        ],
        usageNoteTh: 'ยิ่งมีหลายส่วนขยาย ยิ่งต้องสังเกต Head_N ให้ชัดก่อนเลือกกริยา',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The new teacher smiled.',
        translationTh: 'คุณครูคนใหม่ยิ้ม',
        analysisTh: 'ขยายหน้า Head "teacher" ด้วย Det (The) และ Adj (new)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'easy',
        sentence: 'The new English teacher arrived.',
        translationTh: 'คุณครูภาษาอังกฤษคนใหม่มาถึงแล้ว',
        analysisTh: 'เพิ่ม Noun Modifier "English" หน้า Head "teacher" (หลัง Adj "new")',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The girl with long hair won.',
        translationTh: 'เด็กหญิงผมยาวคนนั้นชนะ',
        analysisTh: 'ขยายหลัง Head "girl" ด้วย Post-modifier PP "with long hair"',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'girl', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'long', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'hair', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'won', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The new English teacher from London helps us.',
        translationTh: 'คุณครูภาษาอังกฤษคนใหม่จากลอนดอนช่วยพวกเรา',
        analysisTh: 'ขยายทั้งหน้า (The new English) และหลัง (from London) แต่ Head ยังเป็น teacher จึงใช้ helps',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'from', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'London', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'helps', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'us', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'hard',
        sentence: 'A small brown dog in the front yard barked at the postman.',
        translationTh: 'สุนัขสีน้ำตาลตัวเล็กในสนามหน้าบ้านเห่าบุรุษไปรษณีย์',
        analysisTh: 'NP ประธานขยายครบทั้ง Det + Adj + Adj + Head + PP ("in the front yard")',
        tokens: [
          { text: 'A', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'small', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'brown', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'dog', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'front', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'yard', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'barked', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'postman', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง NP แบบ Pre-modification: the new English teacher',
      sentence: 'The new English teacher smiled.',
      translationTh: 'คุณครูภาษาอังกฤษคนใหม่ยิ้ม',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [Adj new] [N English] [N teacher]] [VP [V smiled]]]',
    },
    comparisons: [
      {
        structureA: 'Pre-modifier (the new English teacher)',
        structureB: 'Post-modifier (the teacher from England)',
        differenceTh: 'Pre-modifier วางหน้า Head Noun (Adj, Noun Modifier) ส่วน Post-modifier วางหลัง Head Noun (เช่น PP)',
        exampleA: 'the new English teacher (ขยายหน้า)',
        exampleB: 'the teacher with blue glasses (ขยายหลัง)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Adjective ที่วางหลังคำนามได้บางกรณี',
        detailTh: 'เมื่อขยาย Indefinite Pronoun อย่าง something, someone, nothing คำคุณศัพท์ต้องวางไว้ด้านหลัง (Post-modification) เช่น something new',
        example: 'I want to buy something special.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She is the English new teacher.',
        corrected: 'She is the new English teacher.',
        whyTh: 'Adjective ทั่วไป (new) ต้องวางหน้า Noun Modifier / คำคุณศัพท์บอกวิชาหรือที่มา (English)',
      },
      {
        incorrect: 'The in the library books are useful.',
        corrected: 'The books in the library are useful.',
        whyTh: 'PP (in the library) เป็น Post-modifier ต้องวางหลัง Head Noun (books) เสมอ',
      },
      {
        incorrect: 'The new math teacher from two cities are kind.',
        corrected: 'The new math teacher from two cities is kind.',
        whyTh: 'Head Noun ของประธานคือ "teacher" (เอกพจน์) ไม่ใช่ "cities" จึงต้องใช้ is',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในวลี "the new English teacher" ส่วนใดคือ Head Noun?',
        options: [
          { id: 'A', text: 'the' },
          { id: 'B', text: 'new' },
          { id: 'C', text: 'English' },
          { id: 'D', text: 'teacher' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: '"teacher" เป็น Head Noun โดยมี the, new, English มาขยายข้างหน้า',
        hints: ['คำนามหลักอยู่ท้ายสุดของ Pre-modification'],
      },
      {
        promptTh: 'ข้อใดเป็น Post-modifier ในวลี "a cute cat on the roof"?',
        options: [
          { id: 'A', text: 'a' },
          { id: 'B', text: 'cute' },
          { id: 'C', text: 'cat' },
          { id: 'D', text: 'on the roof' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'PP "on the roof" วางอยู่หลัง Head Noun "cat" จึงเป็น Post-modifier',
        hints: ['Post-modifier หมายถึงส่วนขยายที่วางด้านหลังคำหลัก'],
      },
      {
        promptTh: 'เรียงคำให้เป็น NP ที่ถูกต้อง: "teacher / English / new / the"',
        type: 'fill_blank',
        acceptedAnswers: ['the new English teacher'],
        explanationTh: 'Det (the) + Adj (new) + Noun Modifier (English) + Head Noun (teacher)',
        hints: ['Det ตามด้วย Adj แล้วตามด้วยคำบอกวิชา และปิดท้ายด้วย teacher'],
      },
      {
        promptTh: 'ในประโยค "The tall boy in the blue shirt runs fast." กริยา "runs" ผันตามคำใด?',
        options: [
          { id: 'A', text: 'tall' },
          { id: 'B', text: 'boy' },
          { id: 'C', text: 'shirt' },
          { id: 'D', text: 'blue' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '"boy" เป็น Head Noun ของ NP ประธาน จึงเป็นตัวกำหนดรูปกริยา',
        hints: ['หาคำหลักของประธานก่อน PP "in the blue shirt"'],
      },
      {
        promptTh: 'ข้อใดขยายวลีทั้งด้านหน้าและด้านหลังของ Head Noun?',
        options: [
          { id: 'A', text: 'the old house' },
          { id: 'B', text: 'a house on the hill' },
          { id: 'C', text: 'the old house on the hill' },
          { id: 'D', text: 'houses' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'มี Pre-modifier (the old) และ Post-modifier (on the hill) รอบ Head Noun "house"',
        hints: ['ต้องมีคำขยายทั้งก่อนหน้าและหลังคำว่า house'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดเรียงลำดับการขยาย NP ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'the science young teacher' },
          { id: 'B', text: 'the young science teacher' },
          { id: 'C', text: 'the teacher young science' },
          { id: 'D', text: 'young the science teacher' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Det (the) + Adj (young) + Noun Modifier (science) + Head (teacher)',
      },
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: "The new students from Japan ___ very polite."',
        options: [
          { id: 'A', text: 'is' },
          { id: 'B', text: 'are' },
          { id: 'C', text: 'was' },
          { id: 'D', text: 'has' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Head Noun คือ "students" (พหูพจน์) ไม่ใช่ Japan จึงใช้ "are"',
      },
      {
        promptTh: 'ข้อใดวาง Post-modifier ผิดตำแหน่ง?',
        options: [
          { id: 'A', text: 'the girl with a red umbrella' },
          { id: 'B', text: 'the with a red umbrella girl' },
          { id: 'C', text: 'a letter from my uncle' },
          { id: 'D', text: 'some books on the shelf' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'PP (with a red umbrella) ต้องวางหลัง Head Noun "girl" ไม่วางข้างหน้า',
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: "I want to read something ___ (interest)."',
        type: 'fill_blank',
        acceptedAnswers: ['interesting'],
        explanationTh: 'หลัง something ใช้ Adjective (interesting) ในตำแหน่ง Post-modifier',
      },
      {
        promptTh: 'ในประโยค "My best friend in this class won the prize." NP ประธานประกอบด้วยกี่คำ?',
        options: [
          { id: 'A', text: '3 คำ' },
          { id: 'B', text: '5 คำ' },
          { id: 'C', text: '6 คำ' },
          { id: 'D', text: '9 คำ' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'NP ประธานคือ "My best friend in this class" มีทั้งหมด 6 คำ',
      },
      {
        promptTh: 'ข้อใดใช้การขยาย PP หลังคำนามได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a cup of hot tea' },
          { id: 'B', text: 'an of hot tea cup' },
          { id: 'C', text: 'hot tea of a cup' },
          { id: 'D', text: 'a hot cup tea of' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Head (a cup) ตามด้วย PP Post-modifier (of hot tea)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดวิเคราะห์โครงสร้างของ "the new English teacher in Room 5" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Pre-mod: the new English | Head: teacher | Post-mod: in Room 5' },
          { id: 'B', text: 'Pre-mod: the new | Head: English | Post-mod: teacher in Room 5' },
          { id: 'C', text: 'Pre-mod: the | Head: new English teacher | Post-mod: in Room 5' },
          { id: 'D', text: 'Pre-mod: in Room 5 | Head: teacher | Post-mod: the new English' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'teacher เป็น Head Noun โดยมี the new English ขยายหน้า และ PP in Room 5 ขยายหลัง',
        distractorExplanations: {
          B: 'English เป็น Noun Modifier ขยาย teacher ไม่ใช่ Head',
          C: 'new และ English เป็น Modifier ไม่ใช่ส่วนหนึ่งของ Head เดี่ยว',
          D: 'สลับ Pre-modifier กับ Post-modifier',
        },
      },
      {
        promptTh: 'ข้อใดผิดหลักการเรียง Pre-modifier ใน NP?',
        options: [
          { id: 'A', text: 'an old wooden bridge' },
          { id: 'B', text: 'the famous history museum' },
          { id: 'C', text: 'my favorite music band' },
          { id: 'D', text: 'the math strict teacher' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'Adjective (strict) ต้องวางหน้า Noun Modifier (math) เป็น "the strict math teacher"',
        distractorExplanations: {
          A: 'ถูกต้อง: Det + Adj (อายุ) + Adj (วัสดุ) + N',
          B: 'ถูกต้อง: Det + Adj + Noun Modifier + N',
          C: 'ถูกต้อง: Det + Adj + Noun Modifier + N',
        },
      },
      {
        promptTh: 'ประโยคใดผันกริยาถูกต้องตาม Head Noun ของประธาน?',
        options: [
          { id: 'A', text: 'The new math teacher with two assistants work here.' },
          { id: 'B', text: 'The new math teachers in this building is helpful.' },
          { id: 'C', text: 'The old clock on the wall needs new batteries.' },
          { id: 'D', text: 'The fresh apples in the basket looks delicious.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Head Noun คือ "clock" (เอกพจน์) จึงใช้กริยาเติม -s (needs) ได้ถูกต้อง',
        distractorExplanations: {
          A: 'Head คือ teacher (เอกพจน์) ต้องใช้ works',
          B: 'Head คือ teachers (พหูพจน์) ต้องใช้ are',
          D: 'Head คือ apples (พหูพจน์) ต้องใช้ look',
        },
      },
      {
        promptTh: 'ข้อใดคือตำแหน่งที่ถูกต้องของ "someone / kind"?',
        options: [
          { id: 'A', text: 'kind someone' },
          { id: 'B', text: 'someone kind' },
          { id: 'C', text: 'a kind someone' },
          { id: 'D', text: 'someone kindly' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Indefinite Pronoun (someone, anything, nothing) ใช้ Adjective ตามหลัง (Post-modifier)',
        distractorExplanations: {
          A: 'ไม่วาง Adj หน้า someone',
          C: 'ไม่ใช้ article a หน้า someone',
          D: 'ใช้ Adjective (kind) ไม่ใช่ Adverb (kindly)',
        },
      },
      {
        promptTh: 'ในประโยค "She gave a small gift to the kind lady at the gate." NP ที่ถูกขยายทั้งหน้าและหลังคือข้อใด?',
        options: [
          { id: 'A', text: 'She' },
          { id: 'B', text: 'a small gift' },
          { id: 'C', text: 'the kind lady at the gate' },
          { id: 'D', text: 'the gate' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: '"lady" มี Pre-modifier (the kind) และ Post-modifier (at the gate)',
        distractorExplanations: {
          A: 'เป็น Pron เดี่ยว ไม่มีส่วนขยาย',
          B: 'มีเฉพาะ Pre-modifier (a small)',
          D: 'มีเฉพาะ Det (the)',
        },
      },
      {
        promptTh: 'หากขยาย NP "a dog" ให้มีทั้ง Pre-modifier และ Post-modifier จะได้ข้อใด?',
        options: [
          { id: 'A', text: 'a cute brown dog' },
          { id: 'B', text: 'a dog under the tree' },
          { id: 'C', text: 'a cute dog under the tree' },
          { id: 'D', text: 'dogs under trees' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'มี cute (Pre-modifier) หน้า dog และ under the tree (Post-modifier) หลัง dog',
        distractorExplanations: {
          A: 'มีเฉพาะ Pre-modifier',
          B: 'มีเฉพาะ Post-modifier',
          D: 'มีเฉพาะ Post-modifier',
        },
      },
    ],
    summary: [
      'Phrase Expansion คือการขยายคำหลักทั้งด้านหน้า (Pre-modification) และด้านหลัง (Post-modification)',
      'ลำดับ Pre-modification คือ Det + Adj + Noun Modifier + Head Noun (the new English teacher)',
      'Post-modification ด้วย PP วางหลัง Head Noun เสมอ และไม่เปลี่ยนรูปกริยาที่ต้องผันตาม Head Noun',
    ],
    summaryEn: 'NPs expand via pre-modifiers (Det + Adj + Noun Modifier) before the head and post-modifiers (PP) after it.',
    relatedLessons: ['F-M04-L05', 'F-M04-L06', 'F-M04-L08'],
    nextLessonId: 'F-M04-L08',
  }),

  // =========================================================================
  // F-M04-L08: Basic Syntax Tree
  // =========================================================================
  createFullLesson({
    id: 'F-M04-L08',
    titleEn: 'Basic Syntax Tree',
    titleTh: 'แผนภูมิต้นไม้วากยสัมพันธ์พื้นฐาน (Basic Syntax Tree)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 18,
    prerequisites: ['F-M04-L01', 'F-M04-L02', 'F-M04-L05', 'F-M04-L07'],
    objectives: [
      {
        th: 'อ่านและตีความสัญลักษณ์วงเล็บ (Bracket Notation) และแผนภูมิต้นไม้แบบย่อ (Simplified Constituent Tree) ได้',
        en: 'Read and interpret bracket notation and simplified constituent syntax trees.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายความสัมพันธ์แบบลำดับชั้น (Hierarchy) ที่วลีหนึ่งซ้อนอยู่ในอีกวลีหนึ่งได้ เช่น PP ซ้อนใน NP',
        en: 'Explain hierarchical embedding where one phrase nests inside another (e.g., PP inside NP).',
        bloom: 'understanding',
      },
      {
        th: 'จับคู่โครงสร้างประโยคและวลีกับแผนภูมิต้นไม้แบบย่อได้อย่างถูกต้องแม่นยำ',
        en: 'Match sentences and phrases to accurate simplified constituent syntax trees.',
        bloom: 'analysis',
      },
    ],
    definition: {
      th: 'แผนภูมิต้นไม้วากยสัมพันธ์พื้นฐาน (Basic Syntax Tree) คือการแสดงโครงสร้างลำดับชั้นของประโยคและวลีในรูปแบบ Simplified Constituent Tree (หรือ Bracket Notation) เพื่อให้เห็นชัดเจนว่าคำแต่ละคำรวมกลุ่มกันเป็นวลีใด และวลีใดซ้อนอยู่ในวลีใด โดยยังไม่อ้างอิงทฤษฎี X-bar เต็มรูปแบบ',
      en: 'A Basic Syntax Tree is a simplified constituent tree (or bracket notation) that visualizes the hierarchical grouping of words into phrases and nested phrases, without invoking full X-bar theory.',
      altNoteTh: 'ในระดับ Foundation ใช้ Simplified Constituent Tree ที่แตกกิ่งตรงจากวลี (เช่น NP → Det + Adj + N + PP) โดยไม่ต้องมีระดับกลาง N-bar (N\')',
    },
    concepts: [
      {
        headingTh: 'หลักการอ่าน Bracket Notation [Label ...]',
        explanationTh:
          'วงเล็บเหลี่ยม 1 คู่แทน 1 กิ่งในต้นไม้ เช่น `[NP [Det the] [Adj beautiful] [N girl]]` หมายความว่าก้อน `NP` แตกกิ่งย่อยออกเป็น 3 ส่วนคือ `Det` (the), `Adj` (beautiful), และ `N` (girl) วงเล็บเปิดและปิดต้องจับคู่กันครบถ้วนเสมอ',
        whyItMattersTh:
          'ช่วยให้เขียนและตรวจสอบโครงสร้างประโยคได้รวดเร็ว ทั้งบนกระดาษและในระบบคอมพิวเตอร์',
      },
      {
        headingTh: 'การซ้อนวลี (Embedding): PP ใน NP และ NP ใน VP',
        explanationTh:
          'ใน `[NP [Det the] [Adj beautiful] [N girl] [PP [P with] [NP [Adj long] [N hair]]]]` จะเห็นว่า `PP` (with long hair) อยู่ใต้กิ่งของ `NP` (the beautiful girl...) และภายใน `PP` ก็มี `NP` (long hair) ซ้อนอยู่ข้างในอีกชั้นหนึ่ง นี่คือหัวใจของโครงสร้างแบบลำดับชั้น',
        whyItMattersTh:
          'ทำให้เห็นภาพทันทีว่าส่วนขยายแต่ละส่วนเกาะอยู่กับคำหลักตัวใด ไม่สับสนเวลาแปลประโยคยาว',
      },
    ],
    rules: [
      {
        ruleTh: 'ทุกคำในประโยค (ใบไม้ของต้นไม้) ต้องสังกัดอยู่ใต้ป้ายชนิดของคำ (Word Class เช่น Det, N, V, P) ก่อนรวมขึ้นเป็นวลี (NP, VP, PP)',
        scopeTh: 'ใช้เป็นกฎพื้นฐานของ Simplified Constituent Tree ทุกแผนภูมิ',
      },
      {
        ruleTh: 'ป้ายระดับประโยค (S) แตกกิ่งหลักเป็น NP (Subject) และ VP (Predicate) ส่วน PP ที่ขยายคำนามต้องวางไว้ใต้กิ่ง NP นั้น',
        scopeTh: 'เช่น ใน "The girl with long hair smiled." ทั้งหมดก่อน smiled ต้องอยู่ใต้ NP ประธานเดียวกัน',
      },
    ],
    patterns: [
      {
        formula: '[NP [Det the] [Adj beautiful] [N girl] [PP [P with] [NP [Adj long] [N hair]]]]',
        symbols: [
          { symbol: '[NP ...]', meaningTh: 'ขอบเขตของนามวลีหลักทั้งหมด' },
          { symbol: '[PP [P ...] [NP ...]]', meaningTh: 'บุพบทวลีที่ซ้อนอยู่ท้าย NP เพื่อขยาย girl' },
          { symbol: '[Det], [Adj], [N], [P]', meaningTh: 'ป้ายชนิดของคำระดับใบไม้ (Terminal Nodes)' },
        ],
        usageNoteTh: 'จำนวนวงเล็บเปิด `[` ต้องเท่ากับจำนวนวงเล็บปิด `]` เสมอ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The dog barked.',
        translationTh: 'สุนัขเห่า',
        analysisTh: 'โครงสร้าง: [S [NP [Det The] [N dog]] [VP [V barked]]] — แบ่ง S เป็น NP + VP',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'dog', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'barked', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She likes music.',
        translationTh: 'เธอชอบดนตรี',
        analysisTh: 'โครงสร้าง: [S [NP [Pron She]] [VP [V likes] [NP [N music]]]] — มี NP กรรมซ้อนใน VP',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'likes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'music', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Nida can speak English.',
        translationTh: 'นิดาสามารถพูดภาษาอังกฤษได้',
        analysisTh: 'โครงสร้าง: [S [NP [N Nida]] [VP [Modal can] [V speak] [NP [N English]]]]',
        tokens: [
          { text: 'Nida', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'M' },
          { text: 'speak', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'H' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The cheetah ran extremely quickly.',
        translationTh: 'เสือชีตาห์วิ่งอย่างรวดเร็วมาก',
        analysisTh: 'โครงสร้าง: [S [NP [Det The] [N cheetah]] [VP [V ran] [AdvP [Adv extremely] [Adv quickly]]]]',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'cheetah', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'ran', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
          { text: 'extremely', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M' },
          { text: 'quickly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'H' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The beautiful girl with long hair smiled.',
        translationTh: 'เด็กหญิงผู้สวยงามผมยาวคนนั้นยิ้ม',
        analysisTh: 'โครงสร้าง: [S [NP [Det The] [Adj beautiful] [N girl] [PP [P with] [NP [Adj long] [N hair]]]] [VP [V smiled]]]',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'beautiful', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'girl', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'H' },
          { text: 'long', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M' },
          { text: 'hair', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V' },
        ],
      },
    ],
    tree: {
      titleTh: 'แผนภูมิต้นไม้แบบย่อ: The beautiful girl with long hair smiled.',
      sentence: 'The beautiful girl with long hair smiled.',
      translationTh: 'เด็กหญิงผู้สวยงามผมยาวคนนั้นยิ้ม',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [Adj beautiful] [N girl] [PP [P with] [NP [Adj long] [N hair]]]] [VP [V smiled]]]',
    },
    comparisons: [
      {
        structureA: 'Simplified Constituent Tree',
        structureB: 'Full X-bar Tree (ขั้นสูง)',
        differenceTh: 'Simplified Tree แตกกิ่งวลีตรงสู่ส่วนประกอบ (เช่น NP → Det + Adj + N + PP) เพื่อให้เข้าใจง่ายในระดับพื้นฐาน ส่วน X-bar จะมีระดับกลาง (N\') เพิ่มขึ้นมาอีกชั้น',
        exampleA: '[NP [Det the] [Adj beautiful] [N girl]]',
        exampleB: 'ใช้ N\' แยก Complement กับ Adjunct (เรียนในระดับ Advanced)',
      },
    ],
    exceptions: [
      {
        titleTh: 'ความกำกวมทางโครงสร้าง (PP Attachment Ambiguity)',
        detailTh: 'บางประโยคที่มี PP ท้ายประโยค เช่น "I saw the boy with a telescope." อาจวาดต้นไม้ได้ 2 แบบ คือ PP อยู่ใต้ NP (เด็กถือกล้อง) หรือ PP อยู่ใต้ VP (ฉันใช้กล้องส่อง)',
        example: '[VP [V saw] [NP [Det the] [N boy] [PP ...]]] vs. [VP [V saw] [NP ...] [PP ...]]',
      },
    ],
    commonErrors: [
      {
        incorrect: '[NP [Det the] [Adj beautiful] [N girl]] [PP [P with] [NP [Adj long] [N hair]]]',
        corrected: '[NP [Det the] [Adj beautiful] [N girl] [PP [P with] [NP [Adj long] [N hair]]]]',
        whyTh: 'หากปิดวงเล็บหลัง girl ก่อน PP จะทำให้ PP ไม่ได้เกาะอยู่กับ NP "girl" (กลายเป็นแยกก้อน)',
      },
      {
        incorrect: '[NP [the] [N girl]]',
        corrected: '[NP [Det the] [N girl]]',
        whyTh: 'ทุกคำระดับใบไม้ต้องระบุป้าย Word Class (เช่น Det) ก่อนคำศัพท์ ไม่ใส่คำศัพท์ลอย ๆ',
      },
      {
        incorrect: '[S [NP [N She]] [VP [V likes] [N music]]]',
        corrected: '[S [NP [Pron She]] [VP [V likes] [NP [N music]]]]',
        whyTh: 'She เป็น Pron (ไม่ใช่ N) และกรรมของ likes ต้องห่อด้วย [NP ...] ไม่ใช่ [N music] โดด ๆ ใต้ VP',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ใน `[NP [Det the] [Adj beautiful] [N girl] [PP [P with] [NP [Adj long] [N hair]]]]` กิ่ง `PP` อยู่ภายใต้กิ่งใดโดยตรง?',
        options: [
          { id: 'A', text: 'Det' },
          { id: 'B', text: 'NP (นอกสุด)' },
          { id: 'C', text: 'VP' },
          { id: 'D', text: 'N (girl)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'PP วางอยู่ในระดับเดียวกับ Det, Adj, N ภายใต้กิ่ง NP ใหญ่ด้านนอกสุด',
        hints: ['ดูว่าวงเล็บของ PP เปิดอยู่ข้างในวงเล็บของใคร'],
      },
      {
        promptTh: 'ข้อใดเขียน Bracket Notation ของ "the red apple" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: '[NP [Det the] [Adj red] [N apple]]' },
          { id: 'B', text: '[VP [Det the] [Adj red] [N apple]]' },
          { id: 'C', text: '[NP [the] [red] [apple]]' },
          { id: 'D', text: '[NP [Det the] [N red] [Adj apple]]' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ระบุป้ายวลี NP และป้าย Word Class ของทุกคำครบถ้วนถูกต้อง',
        hints: ['ตรวจดูว่ามีทั้งป้าย NP และป้าย Det, Adj, N ครบหรือไม่'],
      },
      {
        promptTh: 'ใน `[PP [P with] [NP [Adj long] [N hair]]]` กิ่งย่อยของ PP มีกี่กิ่ง?',
        options: [
          { id: 'A', text: '1 กิ่ง' },
          { id: 'B', text: '2 กิ่ง (P และ NP)' },
          { id: 'C', text: '3 กิ่ง' },
          { id: 'D', text: '4 กิ่ง' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'PP แตกออกเป็น 2 กิ่งโดยตรง คือ [P with] และ [NP ...]',
        hints: ['นับเฉพาะลูกโดยตรงของ PP (ไม่นับหลานข้างใน NP)'],
      },
      {
        promptTh: 'เติมป้าย Word Class ที่หายไป: `[NP [___ my] [N friends]]`',
        type: 'fill_blank',
        acceptedAnswers: ['Det'],
        explanationTh: 'my หน้าคำนาม friends เป็น Determiner จึงใช้ป้าย Det',
        hints: ['ป้าย 3 ตัวอักษรของ Determiner'],
      },
      {
        promptTh: 'ข้อใดจับคู่ประโยคกับต้นไม้ได้ถูกต้องสำหรับ "Birds fly."?',
        options: [
          { id: 'A', text: '[S [NP [N Birds]] [VP [V fly]]]' },
          { id: 'B', text: '[S [N Birds] [V fly]]' },
          { id: 'C', text: '[NP [N Birds] [V fly]]' },
          { id: 'D', text: '[S [VP [N Birds]] [NP [V fly]]]' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'S แตกเป็น NP และ VP ก่อนลงสู่ระดับคำ (N และ V)',
        hints: ['ต้องมีระดับวลี NP และ VP คั่นกลางระหว่าง S กับ N/V'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'จาก `[S [NP [Det A] [N boy]] [VP [V kicked] [NP [Det the] [N ball]]]]` ข้อใดถูกต้อง?',
        options: [
          { id: 'A', text: 'มี NP ทั้งหมด 2 ก้อน' },
          { id: 'B', text: 'the ball อยู่ใต้ NP ประธาน' },
          { id: 'C', text: 'kicked อยู่ใต้ NP' },
          { id: 'D', text: 'ไม่มี VP ในประโยค' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'มี 2 NP คือ NP ประธาน (A boy) และ NP กรรม (the ball) ที่ซ้อนใน VP',
      },
      {
        promptTh: 'ข้อใดเขียน Bracket Notation ของ "very happy" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: '[AdvP [Adv very] [Adj happy]]' },
          { id: 'B', text: '[AdjP [Adv very] [Adj happy]]' },
          { id: 'C', text: '[AdjP [Adj very] [Adj happy]]' },
          { id: 'D', text: '[NP [Adv very] [Adj happy]]' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'วลีเป็น AdjP มีลูกเป็น [Adv very] และ [Adj happy]',
      },
      {
        promptTh: 'ใน `[S [NP [N Tom]] [VP [Modal can] [V swim]]]` ป้ายของคำว่า "can" คืออะไร?',
        options: [
          { id: 'A', text: 'V' },
          { id: 'B', text: 'Aux' },
          { id: 'C', text: 'Modal' },
          { id: 'D', text: 'Adv' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'can เป็นกริยาช่วยแสดงทัศนภาวะ จึงใช้ป้าย Modal',
      },
      {
        promptTh: 'เติมป้ายวลีที่หายไป: `[S [NP [Pron He]] [___ [V ran] [AdvP [Adv fast]]]]`',
        type: 'fill_blank',
        acceptedAnswers: ['VP'],
        explanationTh: 'ภาคแสดงของประโยคที่คลุมกริยา ran และส่วนขยาย fast คือ VP',
      },
      {
        promptTh: 'ข้อใดมีวงเล็บเปิด-ปิดครบถ้วนและถูกต้อง?',
        options: [
          { id: 'A', text: '[NP [Det the] [N cat]' },
          { id: 'B', text: '[NP [Det the] [N cat]]' },
          { id: 'C', text: '[NP [Det the [N cat]]]' },
          { id: 'D', text: 'NP [Det the] [N cat]]' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มีวงเล็บเปิด 3 ตัว (`[NP`, `[Det`, `[N`) และปิด 3 ตัวครบคู่กันถูกต้อง',
      },
      {
        promptTh: 'ประโยคใดตรงกับต้นไม้ `[S [NP [Det The] [N cat]] [VP [V slept] [PP [P on] [NP [Det the] [N mat]]]]]`?',
        options: [
          { id: 'A', text: 'The mat slept on the cat.' },
          { id: 'B', text: 'The cat slept on the mat.' },
          { id: 'C', text: 'The cat on the mat slept.' },
          { id: 'D', text: 'A cat sleeps on a mat.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'PP [on the mat] อยู่ใต้ VP จึงตามหลัง slept เป็น "The cat slept on the mat."',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดคือ Simplified Constituent Tree ที่ถูกต้องของ "the beautiful girl with long hair"?',
        options: [
          { id: 'A', text: '[NP [Det the] [Adj beautiful] [N girl] [PP [P with] [NP [Adj long] [N hair]]]]' },
          { id: 'B', text: '[NP [Det the] [Adj beautiful] [N girl]] [PP [P with] [NP [Adj long] [N hair]]]' },
          { id: 'C', text: '[PP [Det the] [Adj beautiful] [N girl] [P with] [Adj long] [N hair]]' },
          { id: 'D', text: '[NP [Det the] [Adv beautiful] [N girl] [PP [P with] [N long] [N hair]]]' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้งก้อนเป็น NP โดย PP [with [NP [Adj long] [N hair]]] ซ้อนอยู่ภายใน NP ใหญ่',
        distractorExplanations: {
          B: 'ปิดวงเล็บ NP ก่อน PP ทำให้ PP แยกหลุดออกจาก NP',
          C: 'วลีทั้งก้อนมี girl เป็น Head จึงเป็น NP ไม่ใช่ PP',
          D: 'beautiful และ long เป็น Adj ไม่ใช่ Adv หรือ N',
        },
      },
      {
        promptTh: 'เหตุใดบทนี้จึงระบุว่าใช้ "Simplified Constituent Tree" และไม่อ้างว่าเป็น X-bar แบบเต็ม?',
        options: [
          { id: 'A', text: 'เพราะแตกโครงสร้างวลีตรงไปสู่ส่วนประกอบโดยไม่ต้องใส่ระดับกลางอย่าง N\' เพื่อความชัดเจนในระดับพื้นฐาน' },
          { id: 'B', text: 'เพราะ Simplified Tree ไม่ใช้ป้าย NP และ VP' },
          { id: 'C', text: 'เพราะ Simplified Tree ไม่สามารถแสดง PP ที่ซ้อนใน NP ได้' },
          { id: 'D', text: 'เพราะ X-bar ไม่มีคำว่า Noun' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Simplified Tree ลดความซับซ้อนของระดับกลาง (bar-level) เพื่อให้ผู้เรียนระดับเริ่มต้นเห็นการแบ่งวลีได้ชัดเจน',
        distractorExplanations: {
          B: 'ยังคงใช้ป้าย NP, VP, AdjP, AdvP, PP ตามปกติ',
          C: 'สามารถแสดงการซ้อนวลีได้อย่างครบถ้วน',
          D: 'X-bar ก็ใช้หมวด N เช่นกัน',
        },
      },
      {
        promptTh: 'ใน `[S [NP [Det The] [N dog] [PP [P in] [NP [Det the] [N yard]]]] [VP [V barked]]]` คำว่า "barked" อยู่ที่ระดับใด?',
        options: [
          { id: 'A', text: 'อยู่ใต้ PP' },
          { id: 'B', text: 'อยู่ใต้ NP ประธาน' },
          { id: 'C', text: 'อยู่ใต้ VP [V barked]' },
          { id: 'D', text: 'อยู่ใต้ N yard' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลังปิดวงเล็บของ NP ประธานแล้ว กิ่ง [VP [V barked]] แตกตรงมาจาก S',
        distractorExplanations: {
          A: 'PP ครอบคลุมแค่ in the yard',
          B: 'NP ประธานปิดวงเล็บก่อน VP',
          D: 'yard เป็นใบไม้ระดับ N ไม่มีกิ่งย่อย',
        },
      },
      {
        promptTh: 'ข้อใดใช้ป้าย Word Class ผิดใน Bracket Notation?',
        options: [
          { id: 'A', text: '[NP [Pron They]]' },
          { id: 'B', text: '[VP [Modal must] [V study]]' },
          { id: 'C', text: '[PP [P under] [NP [Det the] [N bridge]]]' },
          { id: 'D', text: '[AdjP [Adj extremely] [Adj tall]]' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'extremely เป็น Adverb ต้องใช้ป้าย [Adv extremely] ไม่ใช่ [Adj extremely]',
        distractorExplanations: {
          A: 'ถูกต้อง: They เป็น Pron',
          B: 'ถูกต้อง: must เป็น Modal และ study เป็น V',
          C: 'ถูกต้อง: under เป็น P, the เป็น Det, bridge เป็น N',
        },
      },
      {
        promptTh: 'หากต้องการเขียนประโยค "She can speak English." เป็น Bracket Notation จะได้ข้อใด?',
        options: [
          { id: 'A', text: '[S [NP [Pron She]] [VP [Modal can] [V speak] [NP [N English]]]]' },
          { id: 'B', text: '[S [NP [N She]] [VP [V can] [V speak] [N English]]]' },
          { id: 'C', text: '[S [NP [Pron She]] [VP [Modal can] [V speak]] [NP [N English]]]' },
          { id: 'D', text: '[S [Pron She] [Modal can] [V speak] [N English]]' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'She เป็น Pron ใน NP, can เป็น Modal ใน VP และ English เป็น NP กรรมซ้อนใน VP',
        distractorExplanations: {
          B: 'She เป็น Pron ไม่ใช่ N และ English ควรห่อด้วย NP ใน VP',
          C: 'NP English ต้องอยู่ข้างใน VP ไม่ใช่อยู่นอก VP',
          D: 'ขาดป้ายระดับวลี NP และ VP',
        },
      },
      {
        promptTh: 'ข้อใดมีจำนวนใบไม้ (Leaf Tokens) ตรงกับประโยค "My friend bought a red pen." (6 คำ) และจัดกลุ่มถูกต้อง?',
        options: [
          { id: 'A', text: '[S [NP [Det My] [N friend]] [VP [V bought] [NP [Det a] [Adj red] [N pen]]]]' },
          { id: 'B', text: '[S [NP [Det My] [N friend]] [VP [V bought] [NP [Det a] [N pen]]]]' },
          { id: 'C', text: '[S [NP [Det My] [N friend]] [VP [V bought] [AdjP [Det a] [Adj red] [N pen]]]]' },
          { id: 'D', text: '[S [NP [Det My] [N friend]] [VP [V bought]] [NP [Det a] [Adj red] [N pen]]]' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ครบทั้ง 6 คำ และจัดโครงสร้าง NP ประธาน + VP (ที่มี V + NP กรรม) ได้ถูกต้อง',
        distractorExplanations: {
          B: 'คำว่า red หายไป เหลือแค่ 5 คำ',
          C: 'a red pen เป็น NP ไม่ใช่ AdjP',
          D: 'NP กรรมหลุดออกมานอก VP',
        },
      },
    ],
    summary: [
      'Basic Syntax Tree แสดงลำดับชั้นของคำ → วลี → ประโยค ในรูปแบบ Simplified Constituent Tree',
      'Bracket Notation `[Label ...]` ใช้แสดงขอบเขตของแต่ละกิ่ง โดยวงเล็บเปิดและปิดต้องครบคู่กัน',
      'วลีสามารถซ้อนในวลีอื่นได้ (Embedding) เช่น PP ซ้อนใน NP และ NP กรรมซ้อนใน VP',
    ],
    summaryEn: 'Simplified constituent trees and bracket notation visualize phrase hierarchy and nested embedding without full X-bar notation.',
    relatedLessons: ['F-M04-L05', 'F-M04-L07', 'F-M05-L01'],
    nextLessonId: 'F-M05-L01',
  }),
];
