import { createFullLesson } from '../lessonFactory.ts';
import type { GrammarLesson } from '../../../../lib/grammar/types.ts';

export const F_M06_LESSONS: GrammarLesson[] = [
  // =========================================================================
  // F-M06-L01: Base Form V1
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L01',
    titleEn: 'Verb Forms: Base Form (V1)',
    titleTh: 'รูปกริยาพื้นฐาน (Base Form / V1)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M02-L01'],
    objectives: [
      {
        th: 'ระบุรูปกริยาพื้นฐาน (Base Form / V1) ที่ยังไม่ผันรูปตามประธานหรือกาลได้ถูกต้อง',
        en: 'Identify the base form (V1) of verbs without tense or agreement inflections.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายความแตกต่างระหว่างรูปฐาน (Base Form) กับรูปกริยาใน Present Simple ที่เติม -s/-es ได้',
        en: 'Explain the difference between the base form and inflected -s/-es present forms.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้รูปกริยาพื้นฐาน V1 หลัง Modal, do/does/did, to-infinitive และประโยคคำสั่งได้ถูกต้อง',
        en: 'Use the base form (V1) accurately after modals, do-support, to-infinitives, and imperatives.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'รูปกริยาพื้นฐาน (Base Form หรือ V1) คือรูปเดิมของคำกริยาที่ปรากฏในพจนานุกรม โดยยังไม่เติม -s/-es, -ed หรือ -ing เช่น study, go, eat, be ใช้เป็นรากในการสร้างรูปกริยาอื่น ๆ และใช้ตามหลัง Modal, do/does/did, to และในประโยคคำสั่ง',
      en: 'The base form (V1) is the uninflected dictionary form of a verb (e.g., study, go, eat, be), used as the foundation for verb conjugation and required after modals, do-support, infinitive "to", and in imperatives.',
      altNoteTh: 'ในตำราไทยมักเรียกรวม Present Simple ที่ใช้กับ I/you/we/they ว่า V1 แต่ในทางไวยากรณ์ V1 ที่แท้จริงคือรูปไม่ผัน (bare infinitive) ส่วน I go เป็นรูป Present ที่บังเอิญหน้าตาเหมือน V1 ยกเว้นคำว่า be (am/are vs be)',
    },
    concepts: [
      {
        headingTh: '1. รูปเดิมของกริยาที่ไม่เติมส่วนท้าย (Uninflected Form)',
        explanationTh: 'Base Form คือรูปตั้งต้นของคำกริยาทุกคำในภาษาอังกฤษ ไม่มีเครื่องหมายบอกกาล (tense) หรือบุรุษ (person) ต่อท้าย เช่น work, study, go, write, be เมื่อเปิดพจนานุกรม เราจะพบคำกริยาในรูป V1 เสมอ',
        whyItMattersTh: 'การจำ V1 ให้แม่นยำเป็นจุดเริ่มต้นของการผันกริยาทุกรูปแบบ ทั้ง V2, V3, V-ing และรูปเติม -s/-es',
      },
      {
        headingTh: '2. ตำแหน่งบังคับที่ต้องใช้ Base Form (V1) เสมอ',
        explanationTh: 'มีโครงสร้างสำคัญ 4 แบบที่บังคับให้กริยาต้องอยู่ในรูป V1 เท่านั้น ไม่ว่าประธานจะเป็นเอกพจน์หรือพหูพจน์ และไม่ว่าจะเป็นอดีตหรือปัจจุบัน ได้แก่ (1) หลัง Modal (can, will, must, should) (2) หลัง do/does/did ในคำถามและปฏิเสธ (3) หลัง infinitive "to" (4) ในประโยคคำสั่ง (Imperative)',
        whyItMattersTh: 'ผู้เรียนไทยมักเผลอเติม -s หรือ -ed ซ้ำหลัง did หรือ can เช่น "Did he went?" หรือ "She can swims" ซึ่งผิดหลักไวยากรณ์',
      },
    ],
    rules: [
      {
        ruleTh: 'หลังกริยาช่วย Modal (can, could, will, would, may, might, must, should) ต้องตามด้วย Base Form (V1) เสมอ ห้ามเติม -s, -ed หรือ -ing',
        scopeTh: 'ใช้กับ Modal Auxiliary ทุกตัวและประธานทุกบุรุษ',
      },
      {
        ruleTh: 'หลัง do / does / did ที่เป็นกริยาช่วยในประโยคคำถามและปฏิเสธ กริยาหลักต้องกลับเป็น Base Form (V1) เสมอ',
        scopeTh: 'ใช้ใน Present Simple และ Past Simple ที่ใช้ do-support',
      },
      {
        ruleTh: 'ประโยคคำสั่ง (Imperative) และหลังคำว่า to (to-infinitive) ต้องใช้ Base Form (V1)',
        scopeTh: 'ใช้เมื่อต้องการสั่ง ขอร้อง แนะนำ หรือเชื่อมกริยาด้วย to',
      },
    ],
    patterns: [
      {
        formula: 'S + Modal / do-does-did + V1',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธานของประโยค' },
          { symbol: 'Modal / do-does-did', meaningTh: 'กริยาช่วยแสดงทัศนภาวะหรือกริยาช่วย do' },
          { symbol: 'V1', meaningTh: 'กริยารูปพื้นฐาน (ไม่เติม -s, -ed, -ing)' },
        ],
        usageNoteTh: 'แม้ประธานจะเป็น He/She/It หรือเหตุการณ์จะเกิดในอดีต (did) กริยาหลักที่ตามมายังคงเป็นรูป V1 เสมอ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Open the window.',
        translationTh: 'เปิดหน้าต่างด้วย',
        analysisTh: 'ประโยคคำสั่ง (Imperative) ขึ้นต้นด้วย Base Form (Open) โดยละประธาน you ไว้ในฐานที่เข้าใจ',
        tokens: [
          { text: 'Open', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1 ในประโยคคำสั่ง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'window', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรงของ Open' },
        ],
      },
      {
        level: 'easy',
        sentence: 'They study English every day.',
        translationTh: 'พวกเขาเรียนภาษาอังกฤษทุกวัน',
        analysisTh: 'study ใช้กับประธานพหูพจน์ They ใน Present Simple จึงมีรูปเหมือน Base Form (V1)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปพื้นฐาน (V1)' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'every', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำกำหนดนาม' },
          { text: 'day', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'คำนามบอกเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She can speak three languages.',
        translationTh: 'เธอสามารถพูดได้สามภาษา',
        analysisTh: 'หลัง Modal "can" ต้องใช้ Base Form "speak" ห้ามเติม -s แม้ประธานจะเป็น She',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์บุรุษที่ 3' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal Auxiliary' },
          { text: 'speak', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1 หลัง Modal' },
          { text: 'three', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ตัวเลขระบุจำนวน' },
          { text: 'languages', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรงพหูพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Did Nida go to the market?',
        translationTh: 'นิดาไปตลาดหรือเปล่า',
        analysisTh: 'เมื่อมีกริยาช่วย Did แสดงอดีตแล้ว กริยาหลักต้องกลับเป็น Base Form "go" ไม่ใช้ went',
        tokens: [
          { text: 'Did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยอดีต' },
          { text: 'Nida', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'go', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1 หลัง Did' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'คำบุพบทบอกทิศทาง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'market', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'You must be ready to leave early.',
        translationTh: 'คุณต้องพร้อมที่จะออกเดินทางแต่เช้า',
        analysisTh: 'ประโยคนี้ใช้ Base Form สองจุด คือ "be" หลัง Modal "must" (ไม่ใช้ is/are) และ "leave" หลัง infinitive "to"',
        tokens: [
          { text: 'You', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'must', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal Auxiliary' },
          { text: 'be', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1 ของกริยา be' },
          { text: 'ready', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive marker' },
          { text: 'leave', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1 หลัง to' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์บอกเวลา' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่ใช้ Base Form หลัง Modal',
      sentence: 'She can speak three languages.',
      translationTh: 'เธอสามารถพูดได้สามภาษา',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [Modal can] [V speak] [NP [Det three] [N languages]]]]',
    },
    comparisons: [
      {
        structureA: 'Base Form (be, go, study)',
        structureB: 'Inflected Present Form (is/am/are, goes, studies)',
        differenceTh: 'Base Form คือรูปเดิมที่ไม่ผันตามประธาน ใช้หลัง Modal, do/does/did และ to ส่วน Inflected Present Form ผันตามประธานใน Present Simple โดยเฉพาะกริยา be ที่เห็นความต่างชัดเจน (be vs am/is/are)',
        exampleA: 'She will be happy here.',
        exampleB: 'She is happy here.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา "be" เป็นคำเดียวที่รูป Base Form ต่างจากรูป Present Simple ทุกตัว',
        detailTh: 'กริยาทั่วไปรูป V1 กับ Present Simple ของ I/you/we/they จะหน้าตาเหมือนกัน (เช่น go/go) แต่คำว่า be มีรูป Base Form คือ be เท่านั้น ส่วน Present Simple คือ am, is, are',
        example: 'They are quiet. vs They must be quiet.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He can swims very fast.',
        corrected: 'He can swim very fast.',
        whyTh: 'หลัง Modal (can) ต้องใช้ Base Form (swim) เสมอ ห้ามเติม -s',
      },
      {
        incorrect: 'Did she studied last night?',
        corrected: 'Did she study last night?',
        whyTh: 'Did แสดงความเป็นอดีตแล้ว กริยาหลักต้องกลับเป็น Base Form (study) ไม่ใช้ studied',
      },
      {
        incorrect: 'You should are polite to guests.',
        corrected: 'You should be polite to guests.',
        whyTh: 'หลัง Modal (should) ต้องใช้ Base Form ของกริยา be คือ "be" ไม่ใช่ are',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำกริยารูป Base Form (V1) ที่ถูกต้อง: "Tom can ____ the guitar well."',
        options: [
          { id: 'A', text: 'plays' },
          { id: 'B', text: 'play' },
          { id: 'C', text: 'played' },
          { id: 'D', text: 'playing' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง Modal "can" ต้องใช้ Base Form (V1) คือ play เท่านั้น',
        hints: ['Modal เช่น can, will, must บังคับให้กริยาตามหลังไม่เติม -s, -ed หรือ -ing'],
      },
      {
        promptTh: 'เติม Base Form ให้ถูกต้อง: "Did you ____ (go) to school yesterday?"',
        acceptedAnswers: ['go'],
        explanationTh: 'เมื่อมี Did ช่วยสร้างคำถามแล้ว กริยาหลักต้องใช้รูป V1 คือ go',
        hints: ['รูปพื้นฐานของ went คือคำว่าอะไร'],
      },
      {
        promptTh: 'ข้อใดใช้รูป Base Form หลัง to ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I want to studies medicine.' },
          { id: 'B', text: 'I want to studied medicine.' },
          { id: 'C', text: 'I want to study medicine.' },
          { id: 'D', text: 'I want to studying medicine.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง infinitive marker "to" ต้องตามด้วย Base Form (study)',
        hints: ['หลัง to (to-infinitive) ใช้กริยารูปเดิมไม่ผัน'],
      },
      {
        promptTh: 'เติมคำกริยา be ในรูปที่ถูกต้อง: "Please ____ quiet during the exam."',
        acceptedAnswers: ['be'],
        explanationTh: 'ประโยคคำสั่งหรือขอร้อง (Imperative) ใช้รูป Base Form ของกริยา be คือ be',
        hints: ['ประโยคคำสั่งไม่ใช้ am, is, are แต่ใช้รูปพื้นฐานของคำนั้น'],
      },
      {
        promptTh: 'ประโยคใดมี Base Form (V1) ปรากฏอยู่?',
        options: [
          { id: 'A', text: 'She walks to work.' },
          { id: 'B', text: 'He watched a movie.' },
          { id: 'C', text: 'We must finish this today.' },
          { id: 'D', text: 'They are sleeping now.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'finish หลัง Modal "must" เป็น Base Form (V1) แท้ ส่วนข้ออื่นเป็นรูปผัน (-s, -ed, -ing)',
        hints: ['มองหากริยาที่อยู่หลัง Modal หรือ do/does/did'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Does your brother ____ near the station?"',
        options: [
          { id: 'A', text: 'live' },
          { id: 'B', text: 'lives' },
          { id: 'C', text: 'lived' },
          { id: 'D', text: 'living' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'มี Does ในประโยคคำถามแล้ว กริยาหลักต้องเป็น Base Form (live)',
      },
      {
        promptTh: 'เติมคำกริยาในรูป Base Form: "She will ____ (be) a doctor in the future."',
        acceptedAnswers: ['be'],
        explanationTh: 'หลัง Modal "will" ต้องใช้ Base Form ของกริยา be คือ be',
      },
      {
        promptTh: 'ประโยคใดใช้ Base Form ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'They did not see the sign.' },
          { id: 'B', text: 'She might comes late tonight.' },
          { id: 'C', text: 'Do not touch the wet paint.' },
          { id: 'D', text: 'We plan to visit Chiang Mai.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง Modal "might" ต้องใช้ Base Form "come" ไม่ใช่ "comes"',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "He did not went to the party." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['go'],
        explanationTh: 'หลัง did not ต้องใช้ Base Form "go" แทน went',
      },
      {
        promptTh: 'เติมรูป Base Form ที่เหมาะสม: "We should ____ (drink) enough water every day."',
        acceptedAnswers: ['drink'],
        explanationTh: 'หลัง Modal "should" ใช้ Base Form คือ drink',
      },
      {
        promptTh: 'ข้อใดใช้ประโยคคำสั่ง (Imperative) ด้วย Base Form ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Listening carefully to the teacher.' },
          { id: 'B', text: 'Listens carefully to the teacher.' },
          { id: 'C', text: 'Listen carefully to the teacher.' },
          { id: 'D', text: 'Listened carefully to the teacher.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ประโยคคำสั่งต้องขึ้นต้นด้วยกริยา Base Form คือ Listen',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้รูปกริยาหลัง Modal และ do-support ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'She can dances, but she does not sings.' },
          { id: 'B', text: 'She can dance, but she does not sing.' },
          { id: 'C', text: 'She can danced, but she did not sang.' },
          { id: 'D', text: 'She can dancing, but she does not singing.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ทั้งหลัง Modal (can) และหลัง does not ต้องใช้ Base Form (dance และ sing)',
        distractorExplanations: {
          A: 'เติม -s หลัง can และ does not ไม่ได้',
          C: 'ใช้รูป V2 (danced, sang) หลัง can และ did not ไม่ได้',
          D: 'ใช้รูป V-ing หลัง can และ does not ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดคือ Base Form (V1) ของคำกริยาทุกคำในกลุ่ม?',
        options: [
          { id: 'A', text: 'am, was, been' },
          { id: 'B', text: 'be, go, study' },
          { id: 'C', text: 'goes, studies, works' },
          { id: 'D', text: 'went, studied, worked' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'be, go, study ล้วนเป็นรูป Base Form (V1) ที่ยังไม่ผัน',
        distractorExplanations: {
          A: 'am (Present), was (V2), been (V3) เป็นรูปที่ผันแล้วทั้งหมด',
          C: 'เป็นรูปเติม -s/-es สำหรับประธานเอกพจน์บุรุษที่ 3',
          D: 'เป็นรูปอดีต V2 ทั้งหมด',
        },
      },
      {
        promptTh: 'ประโยคใดถูกต้องตามหลักการใช้ V1?',
        options: [
          { id: 'A', text: 'You must to wear a helmet.' },
          { id: 'B', text: 'You must wearing a helmet.' },
          { id: 'C', text: 'You must wear a helmet.' },
          { id: 'D', text: 'You must wears a helmet.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง Modal "must" ตามด้วย Base Form "wear" โดยตรง ไม่มี to และไม่เติม -s/-ing',
        distractorExplanations: {
          A: 'Modal แท้ (must) ไม่ใช้ to ตามหลัง',
          B: 'ใช้ V-ing หลัง must ไม่ได้',
          D: 'ห้ามเติม -s หลัง Modal',
        },
      },
      {
        promptTh: 'ในประโยค "Did the students finish their homework?" คำว่า "finish" อยู่ในรูปใด?',
        options: [
          { id: 'A', text: 'Base Form (V1)' },
          { id: 'B', text: 'Past Form (V2)' },
          { id: 'C', text: 'Past Participle (V3)' },
          { id: 'D', text: 'Present Participle (V-ing)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลังกริยาช่วย Did กริยาหลัก finish อยู่ในรูป Base Form (V1)',
        distractorExplanations: {
          B: 'แม้ประโยคจะถามถึงอดีต แต่ความหมายอดีตอยู่ที่ Did แล้ว ไม่ใช่ที่ finish',
          C: 'รูป V3 ของ finish คือ finished',
          D: 'รูป V-ing ของ finish คือ finishing',
        },
      },
      {
        promptTh: 'ข้อใดใช้กริยา "be" ในรูป Base Form ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'He wants to is a pilot.' },
          { id: 'B', text: 'She may are at home.' },
          { id: 'C', text: 'They will be on time.' },
          { id: 'D', text: 'Do not are late!' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง will ต้องใช้ Base Form "be"',
        distractorExplanations: {
          A: 'หลัง to ต้องใช้ be ไม่ใช่ is',
          B: 'หลัง may ต้องใช้ be ไม่ใช่ are',
          D: 'หลัง Do not ต้องใช้ be ไม่ใช่ are',
        },
      },
      {
        promptTh: 'ข้อใดผิดหลักการใช้ Base Form?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Don’t forget your umbrella.' },
          { id: 'B', text: 'Does he know the answer?' },
          { id: 'C', text: 'She needs to buys a ticket.' },
          { id: 'D', text: 'We can help you tomorrow.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง infinitive "to" ต้องใช้ Base Form "buy" ไม่ใช่ "buys"',
        distractorExplanations: {
          A: 'หลัง Don’t ใช้ V1 (forget) ถูกต้องแล้ว',
          B: 'หลัง Does ใช้ V1 (know) ถูกต้องแล้ว',
          D: 'หลัง can ใช้ V1 (help) ถูกต้องแล้ว',
        },
      },
    ],
    summary: [
      'Base Form (V1) คือรูปเดิมของคำกริยาที่ยังไม่ผัน เช่น study, go, be',
      'ต้องใช้ V1 เสมอหลัง Modal (can, will, must), หลัง do/does/did, หลัง infinitive to และในประโยคคำสั่ง',
      'กริยา be มีรูป V1 คือ be ซึ่งต่างจากรูป Present Simple (am/is/are)',
    ],
    summaryEn: 'The base form (V1) is the uninflected dictionary verb form required after modals, do/does/did, infinitive "to", and in imperatives.',
    relatedLessons: ['F-M06-L02', 'F-M06-L05', 'F-M06-L10', 'F-M06-L11'],
    nextLessonId: 'F-M06-L02',
  }),

  // =========================================================================
  // F-M06-L02: Past Form V2
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L02',
    titleEn: 'Verb Forms: Past Form (V2)',
    titleTh: 'รูปกริยาอดีต (Past Form / V2)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L01'],
    objectives: [
      {
        th: 'จำแนกรูปกริยาอดีต (Past Form / V2) ทั้งแบบปกติ (เติม -ed) และแบบไม่ปกติ (เปลี่ยนรูป) ได้',
        en: 'Identify regular (-ed) and irregular past forms (V2) of verbs.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจหลักการสะกดคำเมื่อเติม -ed (เช่น study → studied, stop → stopped) และหน้าที่ของ V2 ในประโยค',
        en: 'Understand -ed spelling rules and the syntactic role of V2 in sentences.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้กริยารูป V2 ในประโยคบอกเล่าอดีต (Past Simple) ได้อย่างถูกต้องโดยไม่ใช้ซ้ำกับ did',
        en: 'Use V2 accurately in affirmative Past Simple sentences without misusing it after "did".',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'รูปกริยาอดีต (Past Form หรือ V2) คือรูปของกริยาที่ใช้แสดงเหตุการณ์หรือสภาวะที่เกิดขึ้นและจบลงแล้วในอดีต โดยกริยาปกติจะเติม -d/-ed (เช่น studied, worked) ส่วนกริยาไม่ปกติจะเปลี่ยนรูป (เช่น went, ate, saw) และใช้เฉพาะในประโยคบอกเล่า Past Simple เท่านั้น',
      en: 'The past form (V2) expresses completed past actions or states, formed with -d/-ed for regular verbs (studied, worked) or irregular stems (went, ate, saw), used exclusively in affirmative Past Simple clauses.',
    },
    concepts: [
      {
        headingTh: '1. กฎการเติม -ed สำหรับกริยาปกติ (Regular Verbs)',
        explanationTh: 'กริยาปกติสร้าง V2 ด้วยการเติม -ed (work → worked) แต่มีกฎสะกดสำคัญ 3 ข้อ: (1) ลงท้ายด้วย e เติม -d เลย (live → lived) (2) ลงท้ายด้วยพยัญชนะ + y เปลี่ยน y เป็น i แล้วเติม -ed (study → studied) แต่ถ้าหน้า y เป็นสระให้เติม -ed เลย (play → played) (3) คำพยางค์เดียว สระสั้น ตัวสะกดตัวเดียว ให้เบิ้ลตัวสะกดก่อนเติม -ed (stop → stopped)',
        whyItMattersTh: 'การสะกดรูป -ed ผิด เช่น studyed หรือ stoped เป็นข้อผิดพลาดที่พบบ่อยมากในการเขียน',
      },
      {
        headingTh: '2. V2 ใช้เฉพาะประโยคบอกเล่า — ห้ามใช้คู่กับ did',
        explanationTh: 'รูป V2 ไม่ผันตามประธาน (I went, She went, They went เหมือนกันหมด) แต่ข้อสำคัญที่สุดคือ V2 จะปรากฏเฉพาะในประโยคบอกเล่าที่ไม่มีกริยาช่วย เมื่อเปลี่ยนเป็นประโยคคำถามหรือปฏิเสธด้วย did/didn’t กริยาหลักต้องกลับเป็น V1 เสมอ',
        whyItMattersTh: 'ช่วยให้ไม่เขียนประโยคซ้ำซ้อนอดีต เช่น "I didn’t went" ซึ่งผิดไวยากรณ์',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ V2 ในประโยคบอกเล่า Past Simple กับประธานทุกตัว (ยกเว้นกริยา be ที่แยกเป็น was สำหรับเอกพจน์ และ were สำหรับพหูพจน์/you)',
        scopeTh: 'ใช้กับเหตุการณ์ที่จบแล้วในอดีต มักมีคำบอกเวลา เช่น yesterday, last week, ago',
      },
      {
        ruleTh: 'คำกริยาที่ลงท้ายด้วย พยัญชนะ + y ให้เปลี่ยน y เป็น i แล้วเติม -ed (study → studied, try → tried)',
        scopeTh: 'ใช้กับกริยาปกติที่มีพยัญชนะนำหน้า y',
      },
      {
        ruleTh: 'เมื่อมี did หรือ did not (didn’t) ในประโยค ห้ามใช้รูป V2 ต้องเปลี่ยนกริยาหลักกลับเป็น V1',
        scopeTh: 'ใช้ในประโยคคำถามและปฏิเสธของ Past Simple',
      },
    ],
    patterns: [
      {
        formula: 'S + V2 (+ O/A)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน (เอกพจน์หรือพหูพจน์)' },
          { symbol: 'V2', meaningTh: 'กริยารูปอดีต (เติม -ed หรือรูปไม่ปกติ)' },
          { symbol: 'O/A', meaningTh: 'กรรม หรือส่วนขยายบอกเวลา/สถานที่ (ไม่บังคับ)' },
        ],
        usageNoteTh: 'ในประโยคบอกเล่า Past Simple กริยา V2 ทำหน้าที่เป็นกริยาแท้ตัวเดียวของประโยค ไม่ต้องมีกริยาช่วยนำหน้า',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Suda studied hard yesterday.',
        translationTh: 'สุดาตั้งใจเรียนอย่างหนักเมื่อวานนี้',
        analysisTh: 'studied เป็นรูป V2 ของ study (เปลี่ยน y เป็น i แล้วเติม -ed) ใช้บอกเหตุการณ์ที่จบแล้วเมื่อวานนี้',
        tokens: [
          { text: 'Suda', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'studied', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Form V2 (regular)' },
          { text: 'hard', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์ขยาย studied' },
          { text: 'yesterday', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์บอกเวลาอดีต' },
        ],
      },
      {
        level: 'easy',
        sentence: 'We went to Chiang Mai last month.',
        translationTh: 'พวกเราไปเชียงใหม่เมื่อเดือนที่แล้ว',
        analysisTh: 'went เป็นรูป V2 แบบไม่ปกติ (irregular) ของ go',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'went', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Form V2 (irregular)' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'Chiang Mai', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'Proper Noun สถานที่' },
          { text: 'last', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำขยายเวลา' },
          { text: 'month', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'คำนามบอกเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The bus stopped at the corner.',
        translationTh: 'รถบัสหยุดที่หัวมุมถนน',
        analysisTh: 'stop เป็นคำพยางค์เดียว สระสั้น ตัวสะกดเดียว จึงเบิ้ลตัว p เป็น stopped',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'bus', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'stopped', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Form V2 (เบิ้ล p + ed)' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบทบอกตำแหน่ง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'corner', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'คำนามสถานที่' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He bought a new notebook two days ago.',
        translationTh: 'เขาซื้อสมุดโน้ตเล่มใหม่เมื่อสองวันที่แล้ว',
        analysisTh: 'bought เป็นรูป V2 ของ buy และมีวลีบอกเวลาอดีต two days ago กำกับ',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Form V2 ของ buy' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'notebook', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ตัวเลข' },
          { text: 'days', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'นามบอกเวลา' },
          { text: 'ago', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์บอกอดีต' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The students were tired, so they left early.',
        translationTh: 'นักเรียนรู้สึกเหนื่อย ดังนั้นพวกเขาจึงกลับก่อนเวลา',
        analysisTh: 'were เป็นรูป V2 ของ be ที่ใช้กับประธานพหูพจน์ และ left เป็นรูป V2 ของ leave',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'were', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Form V2 ของ be (พหูพจน์)' },
          { text: 'tired', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
          { text: 'so', wordClass: 'Conj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'คำสันธานเชื่อมผลลัพธ์' },
          { text: 'they', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยคหลัง' },
          { text: 'left', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Form V2 ของ leave' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์บอกเวลา' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคบอกเล่าที่ใช้ V2',
      sentence: 'Suda studied hard yesterday.',
      translationTh: 'สุดาตั้งใจเรียนอย่างหนักเมื่อวานนี้',
      mode: 'simplified',
      bracketNotation: '[S [NP [N Suda]] [VP [V studied] [AdvP [Adv hard]] [AdvP [Adv yesterday]]]]',
    },
    comparisons: [
      {
        structureA: 'Past Form (V2)',
        structureB: 'Past Participle (V3)',
        differenceTh: 'V2 ใช้เดี่ยว ๆ เป็นกริยาแท้ในประโยคบอกเล่า Past Simple เท่านั้น (He went / She wrote) ส่วน V3 ใช้เดี่ยวไม่ได้ ต้องอยู่หลัง have/has/had (Perfect) หรือ be (Passive) เช่น He has gone / It was written',
        exampleA: 'She wrote a letter yesterday.',
        exampleB: 'She has written three letters today.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาที่รูป V1, V2 และ V3 เหมือนกันทุกประการ (Zero-change Irregular Verbs)',
        detailTh: 'กริยาบางคำ เช่น cut, put, hit, shut, read (อ่านออกเสียงต่างกัน: /riːd/ vs /red/) ไม่เติม -ed ในรูปอดีต ต้องสังเกตบริบทเวลาหรือประธานเอกพจน์เพื่อแยกจาก Present Simple',
        example: 'He put the book on the desk yesterday. (V2 เพราะถ้าเป็น Present ต้องเติม -s เป็น puts)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She studyed English last night.',
        corrected: 'She studied English last night.',
        whyTh: 'study ลงท้ายด้วยพยัญชนะ d + y ต้องเปลี่ยน y เป็น i แล้วเติม -ed เป็น studied',
      },
      {
        incorrect: 'I did not went to school yesterday.',
        corrected: 'I did not go to school yesterday.',
        whyTh: 'เมื่อมี did not แล้ว กริยาหลักต้องกลับเป็น Base Form (go) ห้ามใช้ V2 (went)',
      },
      {
        incorrect: 'He goed home at five.',
        corrected: 'He went home at five.',
        whyTh: 'go เป็นกริยาไม่ปกติ (Irregular Verb) รูป V2 คือ went ไม่ใช่ goed',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำกริยารูป V2 ที่สะกดถูกต้องของคำว่า "study":',
        options: [
          { id: 'A', text: 'studyed' },
          { id: 'B', text: 'studied' },
          { id: 'C', text: 'studid' },
          { id: 'D', text: 'studying' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'study ลงท้ายด้วยพยัญชนะ + y จึงเปลี่ยน y เป็น i แล้วเติม -ed ได้ studied',
        hints: ['จำกฎ พยัญชนะ + y ให้เปลี่ยน y เป็น i ก่อนเติม -ed'],
      },
      {
        promptTh: 'เติมรูป V2 ของคำว่า "go": "We ____ to the museum last Sunday."',
        acceptedAnswers: ['went'],
        explanationTh: 'go เป็นกริยาไม่ปกติ รูปอดีต V2 คือ went',
        hints: ['คำนี้ไม่เติม -ed แต่เปลี่ยนรูปเป็นคำที่ขึ้นต้นด้วยตัว w'],
      },
      {
        promptTh: 'ข้อใดสะกดรูป V2 ของคำว่า "play" และ "stop" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'plaied, stoped' },
          { id: 'B', text: 'played, stopped' },
          { id: 'C', text: 'played, stoped' },
          { id: 'D', text: 'plaied, stopped' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'play หน้า y เป็นสระ a จึงเติม -ed เลย (played) ส่วน stop พยางค์เดียวสระสั้นต้องเบิ้ล p (stopped)',
        hints: ['ดูตัวอักษรหน้า y ใน play (เป็นสระหรือพยัญชนะ) และโครงสร้างเสียงสั้นของ stop'],
      },
      {
        promptTh: 'เติมรูป V2 ของกริยา "be": "I ____ very happy yesterday."',
        acceptedAnswers: ['was'],
        explanationTh: 'ประธาน I ในรูปอดีตใช้ was',
        hints: ['รูปอดีตของ am/is คืออะไร'],
      },
      {
        promptTh: 'เลือกประโยค Past Simple ที่ใช้ V2 ถูกต้อง:',
        options: [
          { id: 'A', text: 'She buyed a new bag.' },
          { id: 'B', text: 'She bought a new bag.' },
          { id: 'C', text: 'She did bought a new bag.' },
          { id: 'D', text: 'She was buy a new bag.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'รูป V2 ของ buy คือ bought และในประโยคบอกเล่าใช้ V2 เดี่ยว ๆ ได้เลยไม่ต้องมี did/was',
        hints: ['buy เป็นกริยาไม่ปกติ และประโยคบอกเล่าไม่ใช้ did/was ซ้ำ'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมรูป V2 ของคำว่า "see": "I ____ a rainbow after the rain."',
        acceptedAnswers: ['saw'],
        explanationTh: 'รูปอดีต V2 ของ see คือ saw',
      },
      {
        promptTh: 'ประโยคใดใช้รูป V2 ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'They tryed to open the door.' },
          { id: 'B', text: 'They tried to open the door.' },
          { id: 'C', text: 'They did tried to open the door.' },
          { id: 'D', text: 'They were try to open the door.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'try ลงท้ายด้วยพยัญชนะ r + y เปลี่ยน y เป็น i แล้วเติม -ed เป็น tried',
      },
      {
        promptTh: 'เติมรูป V2 ของกริยา "be": "You and Malee ____ late for class."',
        acceptedAnswers: ['were'],
        explanationTh: 'ประธานพหูพจน์ (You and Malee) ในรูปอดีตใช้ were',
      },
      {
        promptTh: 'ข้อใดใช้ V2 ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'He wrote an email last night.' },
          { id: 'B', text: 'We ate dinner at 7 p.m.' },
          { id: 'C', text: 'She didn’t saw me at the mall.' },
          { id: 'D', text: 'The train arrived on time.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง didn’t ต้องใช้ V1 (see) ไม่ใช่ V2 (saw)',
      },
      {
        promptTh: 'เปลี่ยนคำในวงเล็บเป็นรูป V2: "The boy ____ (drop) his phone on the floor."',
        acceptedAnswers: ['dropped'],
        explanationTh: 'drop เป็นคำพยางค์เดียว สระสั้น ตัวสะกดเดียว จึงเบิ้ล p แล้วเติม -ed เป็น dropped',
      },
      {
        promptTh: 'ในประโยค "He put the keys on the table an hour ago." กริยา "put" อยู่ในรูปใด?',
        options: [
          { id: 'A', text: 'Present Simple (V1)' },
          { id: 'B', text: 'Past Form (V2)' },
          { id: 'C', text: 'Past Participle (V3)' },
          { id: 'D', text: 'Modal Auxiliary' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มีคำบอกเวลาอดีต an hour ago และไม่เติม -s ทั้งที่ประธานคือ He จึงเป็น V2',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็นรูป V2 ที่ถูกต้องของชุดคำกริยา: study, go, stop, write?',
        options: [
          { id: 'A', text: 'studied, went, stopped, wrote' },
          { id: 'B', text: 'studyed, gone, stoped, written' },
          { id: 'C', text: 'studied, gone, stopped, wrote' },
          { id: 'D', text: 'studied, went, stoped, written' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'V2 ของทั้ง 4 คำคือ studied, went, stopped, wrote',
        distractorExplanations: {
          B: 'studyed และ stoped สะกดผิด ส่วน gone และ written เป็น V3',
          C: 'gone เป็น V3 ไม่ใช่ V2 (V2 คือ went)',
          D: 'stoped ลืมเบิ้ล p และ written เป็น V3',
        },
      },
      {
        promptTh: 'ประโยคใดถูกต้องตามหลักการใช้ Past Form (V2)?',
        options: [
          { id: 'A', text: 'Did you went to the concert?' },
          { id: 'B', text: 'She planed a trip to Phuket.' },
          { id: 'C', text: 'My father fixed the bicycle yesterday.' },
          { id: 'D', text: 'We was at the library all morning.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'fixed เป็น V2 ที่ถูกต้องของ fix (ไม่เบิ้ล x)',
        distractorExplanations: {
          A: 'หลัง Did ต้องใช้ V1 (go) ไม่ใช่ went',
          B: 'plan ต้องเบิ้ล n เป็น planned',
          D: 'ประธานพหูพจน์ We ต้องใช้ were ไม่ใช่ was',
        },
      },
      {
        promptTh: 'ข้อใดใช้กริยาที่ไม่เปลี่ยนรูปในอดีต (Zero-change V2) ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Yesterday, she cutted the paper.' },
          { id: 'B', text: 'Last night, he put his bag here.' },
          { id: 'C', text: 'Two days ago, it hitted the wall.' },
          { id: 'D', text: 'He shutted the door loudly.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'put มีรูป V1, V2, V3 เหมือนกันคือ put ไม่เติม -ed',
        distractorExplanations: {
          A: 'ไม่มีรูป cutted ในภาษาอังกฤษ รูป V2 ของ cut คือ cut',
          C: 'ไม่มีรูป hitted รูป V2 ของ hit คือ hit',
          D: 'ไม่มีรูป shutted รูป V2 ของ shut คือ shut',
        },
      },
      {
        promptTh: 'ข้อใดแยกความแตกต่างระหว่าง V2 กับ V3 ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'He has went home.' },
          { id: 'B', text: 'The letter was wrote yesterday.' },
          { id: 'C', text: 'She spoke clearly during the meeting.' },
          { id: 'D', text: 'They seen the movie last week.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'spoke เป็น V2 ใช้เดี่ยวในประโยคบอกเล่าอดีตได้ถูกต้อง',
        distractorExplanations: {
          A: 'หลัง has ต้องใช้ V3 (gone) ไม่ใช่ V2 (went)',
          B: 'หลัง was (Passive) ต้องใช้ V3 (written) ไม่ใช่ V2 (wrote)',
          D: 'seen เป็น V3 ใช้เดี่ยวโดยไม่มี have/has/had ไม่ได้ ต้องใช้ V2 คือ saw',
        },
      },
      {
        promptTh: 'ประโยคใดสะกดคำกริยาลงท้ายด้วย -ed ผิด?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'They carried the heavy boxes.' },
          { id: 'B', text: 'She enjoyed the music festival.' },
          { id: 'C', text: 'He droped his keys on the street.' },
          { id: 'D', text: 'We lived in Bangkok for five years.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'drop ต้องเบิ้ลตัว p เป็น dropped',
        distractorExplanations: {
          A: 'carry → carried ถูกต้อง',
          B: 'enjoy หน้า y เป็นสระ o เติม -ed เป็น enjoyed ถูกต้อง',
          D: 'live ลงท้ายด้วย e เติม -d เป็น lived ถูกต้อง',
        },
      },
      {
        promptTh: 'หากต้องการเปลี่ยน "She came early." เป็นประโยคปฏิเสธ ข้อใดถูกต้อง?',
        options: [
          { id: 'A', text: 'She didn’t came early.' },
          { id: 'B', text: 'She didn’t come early.' },
          { id: 'C', text: 'She wasn’t come early.' },
          { id: 'D', text: 'She doesn’t came early.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ปฏิเสธใน Past Simple ใช้ didn’t + V1 (come)',
        distractorExplanations: {
          A: 'หลัง didn’t ห้ามใช้ V2 (came)',
          C: 'wasn’t ใช้กับ V1 (come) ไม่ได้',
          D: 'doesn’t เป็นรูปปัจจุบัน ไม่ใช่รูปอดีตของ came',
        },
      },
    ],
    summary: [
      'Past Form (V2) ใช้ในประโยคบอกเล่าอดีต (Past Simple) เพื่อบอกเหตุการณ์ที่จบแล้ว',
      'กริยาปกติเติม -d/-ed (ระวังกฎเปลี่ยน y เป็น i และเบิ้ลตัวสะกด) ส่วนกริยาไม่ปกติเปลี่ยนรูป เช่น go → went',
      'เมื่อมี did / didn’t ในประโยคคำถามหรือปฏิเสธ กริยาหลักต้องกลับเป็น Base Form (V1) ห้ามใช้ V2 ซ้ำ',
    ],
    summaryEn: 'The past form (V2) marks completed past events in affirmative clauses using -ed or irregular forms, and reverts to V1 when "did" is present.',
    relatedLessons: ['F-M06-L01', 'F-M06-L03', 'F-M06-L06', 'F-M07-L04'],
    nextLessonId: 'F-M06-L03',
  }),

  // =========================================================================
  // F-M06-L03: Past Participle V3
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L03',
    titleEn: 'Verb Forms: Past Participle (V3)',
    titleTh: 'รูปกริยาช่อง 3 (Past Participle / V3)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L01', 'F-M06-L02'],
    objectives: [
      {
        th: 'ระบุรูปกริยาช่อง 3 (Past Participle / V3) ทั้งแบบเติม -ed (studied) และแบบเปลี่ยนรูป (gone, eaten, written) ได้',
        en: 'Identify regular (-ed) and irregular past participles (V3).',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายหน้าที่หลักของ V3 ในโครงสร้าง Perfect (หลัง have/has/had) และ Passive Voice (หลัง be) รวมถึงการใช้เป็นคำคุณศัพท์ได้',
        en: 'Explain the roles of V3 in perfect aspects, passive voice, and as participial adjectives.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ V3 แทน V2 หลังกริยาช่วย have/has/had และ be ได้อย่างถูกต้อง',
        en: 'Use V3 accurately after auxiliary "have" and "be" instead of V2.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'รูปกริยาช่อง 3 (Past Participle หรือ V3) คือรูปกริยาที่ไม่สามารถทำหน้าที่เป็นกริยาแท้ตัวเดียวในประโยคได้ ต้องใช้คู่กับกริยาช่วย have/has/had เพื่อสร้าง Perfect Tense หรือคู่กับกริยา be เพื่อสร้างประโยคถูกกระทำ (Passive Voice) รวมถึงใช้ขยายคำนามในฐานะคำคุณศัพท์ได้ด้วย',
      en: 'The past participle (V3) is a non-finite verb form (e.g., studied, gone, written) that cannot serve as a main finite verb alone; it combines with "have" for perfect tenses, with "be" for passive voice, or functions as an adjective.',
    },
    concepts: [
      {
        headingTh: '1. V3 ไม่ใช่คำบอกอดีตเดี่ยว ๆ และใช้เดี่ยวเป็นกริยาแท้ไม่ได้',
        explanationTh: 'ผู้เรียนมักสับสนว่า V3 ใช้บอกอดีตเหมือน V2 แต่ความจริง V3 เป็นรูปไม่แท้ (non-finite) ต้องมีกริยาช่วยนำหน้าเสมอ เช่น "She has gone" (Perfect) หรือ "The window was broken" (Passive) จะเขียน "She gone" หรือ "He written" เฉย ๆ ไม่ได้',
        whyItMattersTh: 'ช่วยให้แยกการใช้ V2 กับ V3 ออกจากกันได้เด็ดขาด ลดความผิดพลาดอย่าง "I seen him" หรือ "He has went"',
      },
      {
        headingTh: '2. รูป V3 ของ Regular vs Irregular Verbs และการทำหน้าที่เป็น Adjective',
        explanationTh: 'สำหรับกริยาปกติ (Regular) รูป V3 จะเหมือน V2 ทุกประการคือเติม -ed (work → worked → worked, study → studied → studied) แต่กริยาไม่ปกติ (Irregular) จำนวนมากมีรูป V3 ต่างจาก V2 เช่น go → went → gone, eat → ate → eaten, write → wrote → written นอกจากนี้ V3 ยังวางหน้าคำนามหรือหลัง linking verb เพื่อบอกความรู้สึก/สภาพที่ถูกกระทำได้ เช่น a broken cup, I am tired',
        whyItMattersTh: 'การรู้หน้าที่ทั้ง 3 แบบของ V3 (Perfect, Passive, Adjective) ทำให้เข้าใจโครงสร้างประโยคที่ซับซ้อนขึ้นได้ทันที',
      },
    ],
    rules: [
      {
        ruleTh: 'หลังกริยาช่วย have / has / had (Perfect Aspect) ต้องตามด้วย Past Participle (V3) เสมอ',
        scopeTh: 'ใช้ใน Present Perfect, Past Perfect และ Future Perfect (will have + V3)',
      },
      {
        ruleTh: 'หลังกริยาช่วย be (is, am, are, was, were, been, be) ในโครงสร้าง Passive Voice ต้องตามด้วย V3 เสมอ',
        scopeTh: 'ใช้เมื่อประธานเป็นผู้ถูกกระทำ',
      },
      {
        ruleTh: 'ห้ามใช้ V3 เป็นกริยาแท้ตัวเดียวในประโยคโดยไม่มี have หรือ be นำหน้า',
        scopeTh: 'ใช้เป็นเกณฑ์ตรวจสอบความถูกต้องของกริยาหลักในประโยค',
      },
    ],
    patterns: [
      {
        formula: 'S + have/has/had + V3  |  S + be + V3',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน' },
          { symbol: 'have/has/had', meaningTh: 'กริยาช่วย Perfect' },
          { symbol: 'be', meaningTh: 'กริยาช่วย Passive (is/am/are/was/were)' },
          { symbol: 'V3', meaningTh: 'กริยาช่อง 3 (Past Participle)' },
        ],
        usageNoteTh: 'สังเกตกริยาช่วยหน้าช่องว่าง: ถ้ามี have/has/had หรือ be (ในความหมายถูกกระทำ) ให้เลือก V3 เสมอ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She has studied English for three years.',
        translationTh: 'เธอเรียนภาษาอังกฤษมาเป็นเวลาสามปีแล้ว',
        analysisTh: 'studied หลัง has เป็นรูป V3 (เหมือน V2 เพราะเป็นกริยาปกติ) สร้าง Present Perfect',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'studied', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Participle V3' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'three', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ตัวเลข' },
          { text: 'years', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'นามบอกระยะเวลา' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Tom has gone to the library.',
        translationTh: 'ทอมไปห้องสมุดแล้ว',
        analysisTh: 'gone เป็นรูป V3 ของ go ใช้หลัง has (ห้ามใช้ went)',
        tokens: [
          { text: 'Tom', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'gone', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Participle V3 ของ go' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'library', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
        ],
      },
      {
        level: 'medium',
        sentence: 'This novel was written by a Thai author.',
        translationTh: 'นวนิยายเรื่องนี้ถูกเขียนโดยนักเขียนชาวไทย',
        analysisTh: 'written เป็นรูป V3 ของ write ใช้หลัง was เพื่อสร้าง Passive Voice (ถูกเขียน)',
        tokens: [
          { text: 'This', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative determiner' },
          { text: 'novel', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานผู้ถูกกระทำ' },
          { text: 'was', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Passive อดีต' },
          { text: 'written', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Participle V3 ของ write' },
          { text: 'by', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบทระบุผู้กระทำ' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'Thai', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์บอกสัญชาติ' },
          { text: 'author', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'ผู้กระทำ' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We had already eaten dinner before he arrived.',
        translationTh: 'พวกเราทานมื้อเย็นเสร็จแล้วก่อนที่เขาจะมาถึง',
        analysisTh: 'eaten เป็นรูป V3 ของ eat ใช้หลัง had เพื่อแสดงเหตุการณ์ที่เกิดก่อนอีกเหตุการณ์ในอดีต',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'had', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Past Perfect' },
          { text: 'already', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์' },
          { text: 'eaten', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Participle V3 ของ eat' },
          { text: 'dinner', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'before', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'สันธานบอกเวลา' },
          { text: 'he', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Form V2' },
        ],
      },
      {
        level: 'hard',
        sentence: 'He carefully swept up the broken glass.',
        translationTh: 'เขากวาดเศษแก้วที่แตกอย่างระมัดระวัง',
        analysisTh: 'broken เป็นรูป V3 ของ break ที่ทำหน้าที่เหมือนคำคุณศัพท์ขยายคำนาม glass (แก้วที่ถูกทำให้แตก)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'carefully', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์' },
          { text: 'swept', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Form V2 ของ sweep' },
          { text: 'up', wordClass: 'Prt', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Particle ของกริยาวลี' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'broken', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'V3 ทำหน้าที่คุณศัพท์' },
          { text: 'glass', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่ใช้ V3 หลังกริยาช่วย has',
      sentence: 'Tom has gone to the library.',
      translationTh: 'ทอมไปห้องสมุดแล้ว',
      mode: 'simplified',
      bracketNotation: '[S [NP [N Tom]] [VP [Aux has] [V gone] [PP [P to] [NP [Det the] [N library]]]]]',
    },
    comparisons: [
      {
        structureA: 'be + V3 (Passive Voice)',
        structureB: 'have + V3 (Perfect Active)',
        differenceTh: 'be + V3 แปลว่าประธาน "ถูกกระทำ" (The cake was eaten = เค้กถูกกิน) ส่วน have + V3 แปลว่าประธาน "ได้กระทำแล้ว" (She has eaten the cake = เธอได้กินเค้กแล้ว)',
        exampleA: 'The window was broken by the ball.',
        exampleB: 'The ball has broken the window.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาที่รูป V1 และ V3 เหมือนกัน แต่ V2 ต่างออกไป (A-B-A Pattern)',
        detailTh: 'กริยาบางกลุ่ม เช่น come – came – come, become – became – become, run – ran – run มีรูป V3 กลับไปเหมือน V1 จึงต้องระวังไม่เผลอใช้ came หรือ ran หลัง has/have',
        example: 'She has come back. (ถูกต้อง — ไม่ใช้ has came)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She has went to Japan twice.',
        corrected: 'She has gone to Japan twice.',
        whyTh: 'หลัง has ต้องใช้ V3 (gone) ไม่ใช่ V2 (went)',
      },
      {
        incorrect: 'I seen that movie last week.',
        corrected: 'I saw that movie last week.',
        whyTh: 'seen เป็น V3 ใช้เดี่ยวโดยไม่มี have/has/had ไม่ได้ ใน Past Simple ต้องใช้ V2 (saw)',
      },
      {
        incorrect: 'The letter was wrote yesterday.',
        corrected: 'The letter was written yesterday.',
        whyTh: 'หลัง was ในประโยค Passive ต้องใช้ V3 (written) ไม่ใช่ V2 (wrote)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เติมรูป V3 ของคำว่า "go": "Have you ever ____ to Chiang Rai?"',
        acceptedAnswers: ['gone', 'been'],
        explanationTh: 'หลัง Have ต้องใช้ V3 ซึ่งของ go คือ gone (หรือ been ในความหมายเคยไป)',
        hints: ['รูปช่อง 3 ของ go คือคำที่ลงท้ายด้วย -ne'],
      },
      {
        promptTh: 'เลือกคำกริยาที่ถูกต้อง: "This song was ____ by a famous band."',
        options: [
          { id: 'A', text: 'sing' },
          { id: 'B', text: 'sang' },
          { id: 'C', text: 'sung' },
          { id: 'D', text: 'singing' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง was ใน Passive Voice ต้องใช้ V3 ของ sing คือ sung',
        hints: ['ผัน sing – sang – ?'],
      },
      {
        promptTh: 'เติมรูป V3 ของคำว่า "write": "He has ____ three emails this morning."',
        acceptedAnswers: ['written'],
        explanationTh: 'รูป V3 ของ write คือ written (เบิ้ล t)',
        hints: ['V1 write, V2 wrote, V3 ... (มี t สองตัว)'],
      },
      {
        promptTh: 'ประโยคใดใช้ V3 ถูกต้อง?',
        options: [
          { id: 'A', text: 'They have ate lunch already.' },
          { id: 'B', text: 'They have eaten lunch already.' },
          { id: 'C', text: 'They eaten lunch already.' },
          { id: 'D', text: 'They have eat lunch already.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง have ต้องใช้ V3 ของ eat คือ eaten',
        hints: ['eat – ate – eaten และต้องมี have นำหน้า'],
      },
      {
        promptTh: 'ในประโยค "I found a broken chair in the room." คำว่า "broken" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'กริยาแท้รูป V2' },
          { id: 'B', text: 'V3 ที่ทำหน้าที่คำคุณศัพท์ขยาย chair' },
          { id: 'C', text: 'คำนาม' },
          { id: 'D', text: 'กริยาช่วย' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'broken เป็น V3 วางหน้าคำนาม chair เพื่อบอกสภาพว่าเก้าอี้ตัวนั้นพัง/หักแล้ว',
        hints: ['สังเกตตำแหน่งที่วางหน้าคำนาม chair'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมรูป V3 ของคำว่า "come": "The guests have already ____."',
        acceptedAnswers: ['come'],
        explanationTh: 'come ผันเป็น come – came – come ดังนั้น V3 คือ come',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "English is ____ in many countries."',
        options: [
          { id: 'A', text: 'speak' },
          { id: 'B', text: 'spoke' },
          { id: 'C', text: 'spoken' },
          { id: 'D', text: 'speaking' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'โครงสร้าง Passive (is + V3) ใช้ V3 ของ speak คือ spoken',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "She has never saw snow before." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['seen'],
        explanationTh: 'หลัง has ต้องใช้ V3 ของ see คือ seen ไม่ใช่ saw',
      },
      {
        promptTh: 'ประโยคใดใช้ V3 ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'The homework was finished on time.' },
          { id: 'B', text: 'We have known each other for years.' },
          { id: 'C', text: 'He has took my umbrella by mistake.' },
          { id: 'D', text: 'The door is locked every night.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง has ต้องใช้ V3 ของ take คือ taken ไม่ใช่ took',
      },
      {
        promptTh: 'เติมรูป V3 ของคำว่า "study": "We have ____ all the chapters for the test."',
        acceptedAnswers: ['studied'],
        explanationTh: 'study เป็นกริยาปกติ รูป V3 คือ studied',
      },
      {
        promptTh: 'ข้อใดเป็นประโยคที่สมบูรณ์และถูกต้อง?',
        options: [
          { id: 'A', text: 'The glass broken by the wind.' },
          { id: 'B', text: 'The glass was broken by the wind.' },
          { id: 'C', text: 'The glass has broke by the wind.' },
          { id: 'D', text: 'The glass was broke by the wind.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'โครงสร้าง Passive Voice ต้องมี was + V3 (broken)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็นรูป V3 ที่ถูกต้องของชุดคำกริยา: go, eat, do, see?',
        options: [
          { id: 'A', text: 'went, ate, did, saw' },
          { id: 'B', text: 'gone, eaten, done, seen' },
          { id: 'C', text: 'gone, ate, done, saw' },
          { id: 'D', text: 'went, eaten, did, seen' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'V3 ของ go, eat, do, see คือ gone, eaten, done, seen ตามลำดับ',
        distractorExplanations: {
          A: 'ทั้งหมดเป็นรูป V2 (Past Form)',
          C: 'ate และ saw เป็นรูป V2',
          D: 'went และ did เป็นรูป V2',
        },
      },
      {
        promptTh: 'ข้อใดใช้ V3 ในโครงสร้าง Perfect และ Passive ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'He has wrote a report, and it was sent.' },
          { id: 'B', text: 'He has written a report, and it was send.' },
          { id: 'C', text: 'He has written a report, and it was sent.' },
          { id: 'D', text: 'He wrote a report, and it was wrote.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'has + written (V3) และ was + sent (V3) ถูกต้องทั้งคู่',
        distractorExplanations: {
          A: 'wrote เป็น V2 ใช้หลัง has ไม่ได้',
          B: 'send เป็น V1 ใช้หลัง was ใน Passive ไม่ได้ (ต้องเป็น sent)',
          D: 'was wrote ผิด (ต้องใช้ V3 written)',
        },
      },
      {
        promptTh: 'ประโยคใดผิดเพราะนำ V3 มาใช้เดี่ยว ๆ โดยไม่มีกริยาช่วย?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She has driven to work today.' },
          { id: 'B', text: 'They done their best yesterday.' },
          { id: 'C', text: 'The cake was baked by my mom.' },
          { id: 'D', text: 'We have seen this film twice.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'done เป็น V3 ใช้เดี่ยวไม่ได้ ต้องใช้ did (V2) หรือ have done',
        distractorExplanations: {
          A: 'มี has นำหน้า driven ถูกต้อง',
          C: 'มี was นำหน้า baked ถูกต้อง',
          D: 'มี have นำหน้า seen ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้รูป V3 ของคำกริยากลุ่ม A-B-A (V1 = V3) ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'He has ran five kilometers.' },
          { id: 'B', text: 'She has became a famous singer.' },
          { id: 'C', text: 'The train has already come.' },
          { id: 'D', text: 'They have came back home.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'come – came – come ดังนั้น has come ถูกต้อง',
        distractorExplanations: {
          A: 'V3 ของ run คือ run (run – ran – run) ไม่ใช่ ran',
          B: 'V3 ของ become คือ become ไม่ใช่ became',
          D: 'V3 ของ come คือ come ไม่ใช่ came',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ V3 ทำหน้าที่เป็นคำคุณศัพท์ (Participial Adjective)?',
        options: [
          { id: 'A', text: 'She has washed the dishes.' },
          { id: 'B', text: 'The dishes were washed by Tom.' },
          { id: 'C', text: 'Please put the washed dishes on the shelf.' },
          { id: 'D', text: 'Tom washed the dishes after dinner.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'washed วางหน้าคำนาม dishes เพื่อขยายความหมายว่าเป็นจานที่ถูกล้างแล้ว',
        distractorExplanations: {
          A: 'washed เป็นกริยาหลักหลัง has',
          B: 'washed เป็นกริยาหลักใน Passive Voice',
          D: 'washed เป็นกริยาแท้รูป V2',
        },
      },
      {
        promptTh: 'ข้อใดเติมคำในช่องว่างได้ถูกต้อง: "All the cookies have been ____."',
        options: [
          { id: 'A', text: 'eat' },
          { id: 'B', text: 'ate' },
          { id: 'C', text: 'eaten' },
          { id: 'D', text: 'eating' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'โครงสร้าง Present Perfect Passive (have been + V3) ต้องใช้ eaten',
        distractorExplanations: {
          A: 'eat เป็น V1',
          B: 'ate เป็น V2',
          D: 'eating จะหมายความว่าคุกกี้กำลังกินเอง ซึ่งไม่สมเหตุสมผล',
        },
      },
    ],
    summary: [
      'Past Participle (V3) เช่น studied, gone, written ใช้เดี่ยวเป็นกริยาแท้ไม่ได้ ต้องมี have/has/had หรือ be นำหน้า',
      'have/has/had + V3 สร้าง Perfect Tense (ทำแล้ว) ส่วน be + V3 สร้าง Passive Voice (ถูกกระทำ)',
      'V3 ยังใช้ขยายคำนามเป็นคำคุณศัพท์ได้ เช่น a broken glass, washed dishes',
    ],
    summaryEn: 'The past participle (V3) requires auxiliary "have" (perfect) or "be" (passive), or serves as a passive/completed participial adjective.',
    relatedLessons: ['F-M06-L02', 'F-M06-L06', 'F-M06-L10', 'F-M07-L07'],
    nextLessonId: 'F-M06-L04',
  }),

  // =========================================================================
  // F-M06-L04: Present Participle V-ing
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L04',
    titleEn: 'Verb Forms: Present Participle (V-ing)',
    titleTh: 'รูปกริยาเติม -ing (Present Participle / V-ing)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L01'],
    objectives: [
      {
        th: 'สะกดรูปกริยาเติม -ing (V-ing) ตามกฎการตัด e, เปลี่ยน ie เป็น y และเบิ้ลตัวสะกดได้ถูกต้อง',
        en: 'Spell V-ing forms accurately following e-drop, ie-to-y, and consonant-doubling rules.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะหน้าที่ของ V-ing หลังกริยา be (Continuous), ในฐานะคำนาม (Gerund) และคำคุณศัพท์ได้',
        en: 'Distinguish V-ing used in progressive tenses, as gerunds, and as participial adjectives.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ V-ing หลังกริยา be และหลังคำบุพบทได้อย่างถูกต้อง',
        en: 'Use V-ing accurately after auxiliary "be" and after prepositions.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'รูปกริยาเติม -ing (Present Participle / V-ing) เช่น studying, going, running เป็นรูปกริยาที่ไม่มีกาลในตัวเอง ใช้หลังกริยาช่วย be เพื่อสร้าง Continuous Tense ใช้เป็นคำนาม (Gerund) หลังคำกริยาบางคำหรือบุพบท และใช้ขยายคำนามในฐานะคำคุณศัพท์',
      en: 'The present participle (V-ing, e.g., studying, going, running) is a non-finite verb form used with "be" for progressive aspect, as a gerund (verbal noun) after prepositions and certain verbs, or as a descriptive adjective.',
    },
    concepts: [
      {
        headingTh: '1. กฎการสะกดคำเมื่อเติม -ing',
        explanationTh: 'การเติม -ing มีหลักสะกด 4 ข้อหลัก: (1) เติม -ing ได้เลย รวมถึงคำที่ลงท้ายด้วย y (study → studying, play → playing ห้ามตัด y!) (2) ลงท้ายด้วย e ตัวเดียว (ที่ไม่ออกเสียง) ให้ตัด e ออกแล้วเติม -ing (make → making, write → writing) (3) ลงท้ายด้วย ie ให้เปลี่ยน ie เป็น y แล้วเติม -ing (lie → lying, die → dying) (4) พยางค์เดียว สระสั้น ตัวสะกดเดียว ให้เบิ้ลตัวสะกด (run → running, sit → sitting)',
        whyItMattersTh: 'ผู้เรียนมักสับสนระหว่างกฎเติม -ed กับ -ing เช่น เผลอเปลี่ยน y เป็น i (studiing) หรือลืมตัด e (writeing)',
      },
      {
        headingTh: '2. หน้าที่ของ V-ing: กริยากำลังทำ vs คำนาม (Gerund) vs คุณศัพท์',
        explanationTh: 'V-ing ใช้เดี่ยวเป็นกริยาแท้ไม่ได้ ถ้าจะเป็นกริยาบอกเหตุการณ์กำลังดำเนินอยู่ต้องมี be นำหน้า (is studying) นอกจากนี้ V-ing ยังทำหน้าที่เป็นคำนาม (Gerund) เช่น "Swimming is fun" หรือวางหลังบุพบท (interested in learning) และวางหน้าคำนามเป็นคุณศัพท์ (a sleeping cat)',
        whyItMattersTh: 'การเข้าใจ 3 บทบาทของ V-ing ช่วยให้ไม่ลืมกริยา be ในประโยค Continuous และเลือกใช้ V-ing หลังบุพบทได้ถูกต้อง',
      },
    ],
    rules: [
      {
        ruleTh: 'คำกริยาที่ลงท้ายด้วย y ให้คง y ไว้แล้วเติม -ing ทันที (study → studying, try → trying) ห้ามเปลี่ยน y เป็น i',
        scopeTh: 'ใช้กับกริยาที่ลงท้ายด้วย y ทุกคำ',
      },
      {
        ruleTh: 'ในโครงสร้าง Continuous / Progressive ต้องใช้ be (is, am, are, was, were) + V-ing เสมอ ห้ามใช้ V-ing เดี่ยวเป็นกริยาแท้',
        scopeTh: 'ใช้บอกเหตุการณ์ที่กำลังดำเนินอยู่',
      },
      {
        ruleTh: 'เมื่อมีคำกริยาตามหลังคำบุพบท (preposition เช่น in, on, at, for, of, about, before, after) ต้องใช้รูป V-ing (Gerund)',
        scopeTh: 'ใช้เมื่อคำบุพบทรับส่วนขยายเป็นคำกริยา',
      },
    ],
    patterns: [
      {
        formula: 'S + be + V-ing  |  Preposition + V-ing',
        symbols: [
          { symbol: 'be', meaningTh: 'is / am / are / was / were / will be' },
          { symbol: 'V-ing', meaningTh: 'รูปกริยาเติม -ing' },
          { symbol: 'Preposition', meaningTh: 'คำบุพบท เช่น in, at, for, before, without' },
        ],
        usageNoteTh: 'หลัง be (เมื่อประธานเป็นผู้กระทำ) ใช้ V-ing และหลังคำบุพบททุกคำถ้าตามด้วยกริยาต้องเป็น V-ing',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The students are studying in the library.',
        translationTh: 'นักเรียนกำลังเรียนอยู่ในห้องสมุด',
        analysisTh: 'are studying เป็นโครงสร้าง Present Continuous (be + V-ing) และ study คง y ไว้เมื่อเติม -ing',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Progressive' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Present Participle V-ing' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'library', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
        ],
      },
      {
        level: 'easy',
        sentence: 'He is running in the park.',
        translationTh: 'เขากำลังวิ่งอยู่ในสวนสาธารณะ',
        analysisTh: 'run เป็นคำพยางค์เดียว สระสั้น ตัวสะกดเดียว จึงเบิ้ล n เป็น running',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Progressive' },
          { text: 'running', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V-ing (เบิ้ล n)' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'park', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She is interested in learning Japanese.',
        translationTh: 'เธอสนใจในการเรียนภาษาญี่ปุ่น',
        analysisTh: 'learning เป็น V-ing (Gerund) ที่ตามหลังคำบุพบท in',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb' },
          { text: 'interested', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'คุณศัพท์' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'learning', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O', noteTh: 'V-ing (Gerund) หลังบุพบท' },
          { text: 'Japanese', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ learning' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Reading books expands your knowledge.',
        translationTh: 'การอ่านหนังสือช่วยขยายความรู้ของคุณ',
        analysisTh: 'Reading เป็น V-ing ที่ทำหน้าที่เป็นคำนาม (Gerund) ในตำแหน่งประธานของประโยค',
        tokens: [
          { text: 'Reading', wordClass: 'V', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Gerund (V-ing ทำหน้าที่ประธาน)' },
          { text: 'books', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ Reading' },
          { text: 'expands', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาแท้เอกพจน์' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'knowledge', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The sleeping cat is lying on the warm sofa.',
        translationTh: 'แมวที่กำลังหลับกำลังนอนอยู่บนโซฟาอุ่น ๆ',
        analysisTh: 'sleeping เป็น V-ing ทำหน้าที่คุณศัพท์ขยาย cat ส่วน lying (มาจาก lie → เปลี่ยน ie เป็น y + ing) เป็นกริยาหลักใน Present Continuous',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'sleeping', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'V-ing ทำหน้าที่คุณศัพท์' },
          { text: 'cat', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Progressive' },
          { text: 'lying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V-ing ของ lie (ie → y)' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'warm', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'sofa', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่ใช้ be + V-ing',
      sentence: 'He is running in the park.',
      translationTh: 'เขากำลังวิ่งอยู่ในสวนสาธารณะ',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron He]] [VP [Aux is] [V running] [PP [P in] [NP [Det the] [N park]]]]]',
    },
    comparisons: [
      {
        structureA: 'V-ing as Progressive Verb (is running)',
        structureB: 'V-ing as Gerund / Noun (Running is fun)',
        differenceTh: 'ใน is running คำว่า running เป็นกริยาที่ตามหลัง be เพื่อบอกอาการกำลังทำ ส่วนใน Running is fun คำว่า Running ทำหน้าที่เหมือนคำนามที่เป็นประธาน (จึงใช้กริยาเอกพจน์ is)',
        exampleA: 'She is swimming in the pool.',
        exampleB: 'Swimming is good for your health.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำที่ลงท้ายด้วย -ee, -ye, -oe ไม่ต้องตัด e ออกก่อนเติม -ing',
        detailTh: 'กฎตัด e ใช้กับคำที่ลงท้ายด้วย e ตัวเดียวที่ไม่ออกเสียง (เช่น make → making) แต่ถ้าลงท้ายด้วย ee (see → seeing), ye (dye → dyeing), หรือ oe (tiptoe → tiptoeing) ให้คง e ไว้',
        example: 'I am seeing my dentist tomorrow.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She studying for her exam right now.',
        corrected: 'She is studying for her exam right now.',
        whyTh: 'V-ing ใช้เดี่ยวเป็นกริยาแท้ไม่ได้ ต้องมีกริยาช่วย is/am/are นำหน้า',
      },
      {
        incorrect: 'He is writeing a letter to his friend.',
        corrected: 'He is writing a letter to his friend.',
        whyTh: 'write ลงท้ายด้วย e ตัวเดียว ต้องตัด e ออกก่อนเติม -ing เป็น writing',
      },
      {
        incorrect: 'Thank you for help me today.',
        corrected: 'Thank you for helping me today.',
        whyTh: 'หลังคำบุพบท (for) เมื่อตามด้วยกริยาต้องใช้รูป V-ing (helping)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำกริยารูป V-ing ที่สะกดถูกต้องของคำว่า "make" และ "study":',
        options: [
          { id: 'A', text: 'makeing, studiing' },
          { id: 'B', text: 'making, studying' },
          { id: 'C', text: 'makking, studyng' },
          { id: 'D', text: 'making, studiing' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'make ตัด e ออกได้ making ส่วน study คง y ไว้ได้ studying',
        hints: ['ตัด e ตัวเดียวออก และอย่าเปลี่ยน y เป็น i เมื่อเติม -ing'],
      },
      {
        promptTh: 'เติมรูป V-ing ของคำว่า "sit": "The cat is ____ on the mat."',
        acceptedAnswers: ['sitting'],
        explanationTh: 'sit พยางค์เดียว สระสั้น ตัวสะกดเดียว จึงเบิ้ล t เป็น sitting',
        hints: ['ต้องเบิ้ลตัวสะกด t ก่อนเติม -ing'],
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "She is good at ____ pictures."',
        options: [
          { id: 'A', text: 'draw' },
          { id: 'B', text: 'draws' },
          { id: 'C', text: 'drawing' },
          { id: 'D', text: 'drew' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลังคำบุพบท at ต้องใช้รูป V-ing (drawing)',
        hints: ['สังเกตคำว่า at ซึ่งเป็น Preposition'],
      },
      {
        promptTh: 'เติมรูป V-ing ของคำว่า "lie": "He is ____ on the grass."',
        acceptedAnswers: ['lying'],
        explanationTh: 'lie ลงท้ายด้วย ie ให้เปลี่ยน ie เป็น y แล้วเติม -ing เป็น lying',
        hints: ['คำที่ลงท้ายด้วย ie ให้เปลี่ยน ie เป็น y'],
      },
      {
        promptTh: 'ข้อใดใช้ V-ing เป็นประธานของประโยค (Gerund)?',
        options: [
          { id: 'A', text: 'They are playing football.' },
          { id: 'B', text: 'Playing football keeps us healthy.' },
          { id: 'C', text: 'I saw a playing child.' },
          { id: 'D', text: 'We were playing all afternoon.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Playing football เป็นนามวลี (Gerund Phrase) ที่ทำหน้าที่ประธานของ keeps',
        hints: ['มองหา V-ing ที่อยู่หน้ากริยาแท้ของประโยคโดยไม่มี be นำหน้า'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมรูป V-ing ของคำว่า "swim": "We are ____ in the sea."',
        acceptedAnswers: ['swimming'],
        explanationTh: 'swim พยางค์เดียว สระสั้น ตัวสะกดเดียว เบิ้ล m เป็น swimming',
      },
      {
        promptTh: 'ประโยคใดสะกด V-ing ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'comeing, seeing, tying' },
          { id: 'B', text: 'coming, seing, tieing' },
          { id: 'C', text: 'coming, seeing, tying' },
          { id: 'D', text: 'coming, seeing, tieing' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'come → coming (ตัด e), see → seeing (ee คงไว้), tie → tying (ie → y)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "Before ____ (leave) home, turn off the lights."',
        acceptedAnswers: ['leaving'],
        explanationTh: 'หลังคำบุพบท Before ใช้ V-ing (leaving) โดยตัด e ออกจาก leave',
      },
      {
        promptTh: 'ประโยคใดผิดหลักการใช้ V-ing?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'They are waiting for the bus.' },
          { id: 'B', text: 'She is thinking about moving to Chiang Mai.' },
          { id: 'C', text: 'The children playing in the garden now.' },
          { id: 'D', text: 'Reading every night helps me sleep.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ขาดกริยาช่วย are หน้า playing (ต้องเป็น The children are playing...)',
      },
      {
        promptTh: 'เติมรูป V-ing ของคำว่า "plan": "They are ____ a school trip."',
        acceptedAnswers: ['planning'],
        explanationTh: 'plan พยางค์เดียว สระสั้น ตัวสะกดเดียว เบิ้ล n เป็น planning',
      },
      {
        promptTh: 'ในประโยค "I heard a barking dog outside." คำว่า "barking" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'กริยาหลักใน Continuous' },
          { id: 'B', text: 'คำคุณศัพท์ขยายคำนาม dog' },
          { id: 'C', text: 'คำนามประธาน' },
          { id: 'D', text: 'คำกริยาวิเศษณ์' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'barking วางหน้าคำนาม dog เพื่อขยายว่าเป็นสุนัขที่กำลังเห่า',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดสะกดรูป V-ing ถูกต้องทุกคำสำหรับชุดคำ: study, write, die, stop?',
        options: [
          { id: 'A', text: 'studying, writing, dying, stopping' },
          { id: 'B', text: 'studiing, writeing, dieing, stoping' },
          { id: 'C', text: 'studying, writeing, dying, stopping' },
          { id: 'D', text: 'studying, writing, dieing, stoping' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'studying (คง y), writing (ตัด e), dying (ie→y), stopping (เบิ้ล p)',
        distractorExplanations: {
          B: 'ผิดทั้ง 4 คำ',
          C: 'writeing ลืมตัด e',
          D: 'dieing ลืมเปลี่ยน ie เป็น y และ stoping ลืมเบิ้ล p',
        },
      },
      {
        promptTh: 'ข้อใดใช้ V-ing หลังคำบุพบทถูกต้อง?',
        options: [
          { id: 'A', text: 'He left without say goodbye.' },
          { id: 'B', text: 'He left without said goodbye.' },
          { id: 'C', text: 'He left without saying goodbye.' },
          { id: 'D', text: 'He left without to say goodbye.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'without เป็นคำบุพบท จึงต้องตามด้วย V-ing (saying)',
        distractorExplanations: {
          A: 'หลังบุพบทไม่ใช้ V1',
          B: 'หลังบุพบทไม่ใช้ V2',
          D: 'หลังบุพบทไม่ใช้ to-infinitive',
        },
      },
      {
        promptTh: 'ข้อใดเป็นประโยค Present Continuous ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'The students working on a science project.' },
          { id: 'B', text: 'The students are working on a science project.' },
          { id: 'C', text: 'The students is working on a science project.' },
          { id: 'D', text: 'The students are work on a science project.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ประธานพหูพจน์ The students ใช้ are + V-ing (working)',
        distractorExplanations: {
          A: 'ขาดกริยาช่วย are',
          C: 'ประธานพหูพจน์ใช้ is ไม่ได้',
          D: 'หลัง are ต้องใช้ working ไม่ใช่ work',
        },
      },
      {
        promptTh: 'ข้อใดใช้ V-ing เป็น Gerund (คำนาม) ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Eat vegetables are good for you.' },
          { id: 'B', text: 'Eating vegetables are good for you.' },
          { id: 'C', text: 'Eating vegetables is good for you.' },
          { id: 'D', text: 'Is eating vegetables good for you are.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Eating vegetables เป็น Gerund Phrase ทำหน้าที่ประธานนับเป็นเอกพจน์ จึงใช้กริยา is',
        distractorExplanations: {
          A: 'ใช้ V1 เป็นประธานไม่ได้ และใช้ are ไม่ได้',
          B: 'Gerund Phrase ที่เป็นประธานนับเป็นเอกพจน์ ต้องใช้ is ไม่ใช่ are',
          D: 'โครงสร้างประโยคซ้ำซ้อนและผิดไวยากรณ์',
        },
      },
      {
        promptTh: 'ข้อใดสะกดรูป V-ing ของคำว่า "see" และ "tie" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'seing, tieing' },
          { id: 'B', text: 'seeing, tying' },
          { id: 'C', text: 'seeing, tieing' },
          { id: 'D', text: 'seing, tying' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'see คง ee ไว้เป็น seeing และ tie เปลี่ยน ie เป็น y เป็น tying',
        distractorExplanations: {
          A: 'ผิดทั้งสองคำ',
          C: 'tieing ลืมเปลี่ยน ie เป็น y',
          D: 'seing ตัด e เกิน',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She is taking notes in class.' },
          { id: 'B', text: 'We are looking forward to seeing you.' },
          { id: 'C', text: 'He is interesting in learning English.' },
          { id: 'D', text: 'The crying baby needs milk.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'เมื่อบอกความรู้สึกของคนว่า "สนใจ" ต้องใช้ V3 (interested) ไม่ใช่ interesting (น่าสนใจ)',
        distractorExplanations: {
          A: 'taking ถูกต้อง',
          B: 'looking forward to + V-ing (seeing) ถูกต้อง',
          D: 'crying ขยาย baby ถูกต้อง',
        },
      },
    ],
    summary: [
      'การเติม -ing: คง y ไว้ (studying), ตัด e ตัวเดียว (writing), เปลี่ยน ie เป็น y (lying), เบิ้ลตัวสะกดคำสั้น (running)',
      'V-ing ใช้เดี่ยวเป็นกริยาแท้ไม่ได้ ต้องมี be นำหน้า (is/am/are + V-ing) เพื่อบอกกำลังกระทำ',
      'V-ing ยังทำหน้าที่เป็นคำนาม (Gerund) หลังบุพบทหรือเป็นประธาน และทำหน้าที่คุณศัพท์ขยายคำนามได้',
    ],
    summaryEn: 'The V-ing form follows specific spelling rules and functions in progressive tenses (with "be"), as a gerund (especially after prepositions), or as an adjective.',
    relatedLessons: ['F-M06-L01', 'F-M06-L10', 'F-M06-L12', 'F-M07-L03'],
    nextLessonId: 'F-M06-L05',
  }),

  // =========================================================================
  // F-M06-L05: Third Person Singular
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L05',
    titleEn: 'Verb Forms: Third Person Singular (-s / -es)',
    titleTh: 'รูปกริยาบุรุษที่ 3 เอกพจน์ (-s / -es)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L01'],
    objectives: [
      {
        th: 'ระบุเงื่อนไขการเติม -s/-es เมื่อประธานเป็นบุรุษที่ 3 เอกพจน์ (He, She, It, นามเอกพจน์, นามนับไม่ได้) ใน Present Simple ได้',
        en: 'Identify when third-person singular subjects require -s/-es in the Present Simple.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายกฎการสะกดรูป -s, -es, -ies รวมถึงรูปพิเศษ has และ does ได้ถูกต้อง',
        en: 'Explain spelling rules for -s, -es, -ies, as well as irregular forms "has" and "does".',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้รูปกริยาเติม -s/-es หรือรูปฐานได้ถูกต้องเมื่อมีหรือไม่มี does/doesn’t และ Modal',
        en: 'Apply third-person singular verb agreement accurately in affirmative, negative, and modal contexts.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'รูปกริยาบุรุษที่ 3 เอกพจน์ (Third Person Singular) คือรูปกริยาใน Present Simple ที่เติม -s หรือ -es (เช่น studies, goes, watches) หรือเปลี่ยนเป็น has/is เมื่อประธานเป็นเอกพจน์บุรุษที่ 3 (He, She, It, ชื่อคนหนึ่งคน, นามเอกพจน์ หรือนามนับไม่ได้) ในประโยคบอกเล่าเท่านั้น',
      en: 'The third-person singular form is the Present Simple verb inflection (-s, -es, -ies, or has/is) required in affirmative clauses when the subject is he, she, it, a singular noun, or an uncountable noun.',
    },
    concepts: [
      {
        headingTh: '1. ประธานกลุ่มใดบังคับให้กริยาเติม -s / -es?',
        explanationTh: 'ใน Present Simple ประธานที่ต้องเติม -s/-es ที่กริยาคือ (1) สรรพนาม He, She, It (2) คำนามนับได้เอกพจน์ (a cat, the teacher, Bangkok) (3) คำนามนับไม่ได้ (water, information) และ (4) Gerund ที่เป็นประธาน (Swimming helps) ส่วน I, You, We, They และนามพหูพจน์ ใช้รูปไม่เติม -s',
        whyItMattersTh: 'ผู้เรียนไทยมักลืมเติม -s เพราะภาษาไทยไม่มีการผันกริยาตามประธาน จึงต้องฝึกสังเกตตัวประธานก่อนเลือกกริยาเสมอ',
      },
      {
        headingTh: '2. กฎสะกด -s / -es / -ies และข้อควรระวังเมื่อมี does / Modal',
        explanationTh: 'กฎสะกด 4 ข้อ: (1) ทั่วไปเติม -s (works, plays) (2) ลงท้ายด้วย s, sh, ch, x, z, o เติม -es (goes, does, watches, washes, fixes) (3) พยัญชนะ + y เปลี่ยน y เป็น i แล้วเติม -es (studies, flies) แต่สระ + y เติม -s (plays) (4) have เปลี่ยนเป็น has และข้อสำคัญ: เมื่อมี does, doesn’t หรือ Modal (can, will) กริยาหลักห้ามเติม -s เด็ดขาด',
        whyItMattersTh: 'ช่วยป้องกันความผิดพลาดทั้งเรื่องสะกดคำ (เช่น go → goes, study → studies) และเรื่องเติม -s ซ้ำหลัง does/can',
      },
    ],
    rules: [
      {
        ruleTh: 'คำกริยาที่ลงท้ายด้วย -s, -ss, -sh, -ch, -x, -z, -o ให้เติม -es (เช่น go → goes, watch → watches, fix → fixes)',
        scopeTh: 'ใช้ในประโยคบอกเล่า Present Simple กับประธานเอกพจน์บุรุษที่ 3',
      },
      {
        ruleTh: 'คำกริยาที่ลงท้ายด้วย พยัญชนะ + y เปลี่ยน y เป็น i แล้วเติม -es (study → studies, try → tries) ส่วน สระ + y เติม -s (play → plays)',
        scopeTh: 'ใช้กับกริยาลงท้ายด้วย y ใน Present Simple',
      },
      {
        ruleTh: 'เมื่อมี does / doesn’t หรือ Modal อยู่ในประโยค กริยาหลักต้องกลับเป็น Base Form (V1) ห้ามเติม -s/-es',
        scopeTh: 'ใช้ในประโยคคำถาม ปฏิเสธ และประโยคที่มี Modal',
      },
    ],
    patterns: [
      {
        formula: 'S (He/She/It/Singular) + V-s/es  |  Does + S + V1?',
        symbols: [
          { symbol: 'S (Singular)', meaningTh: 'He, She, It, นามเอกพจน์ หรือนามนับไม่ได้' },
          { symbol: 'V-s/es', meaningTh: 'กริยาเติม -s, -es, -ies หรือ has/is' },
          { symbol: 'V1', meaningTh: 'กริยารูปฐานเมื่อมี Does/Doesn’t' },
        ],
        usageNoteTh: 'จำง่าย ๆ ว่าในหนึ่งประโยค Present Simple มีเครื่องหมาย -s ได้เพียงจุดเดียว: อยู่ที่กริยาหลัก (She studies) หรืออยู่ที่กริยาช่วย (Does she study?)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Malee studies math every evening.',
        translationTh: 'มาลีเรียนคณิตศาสตร์ทุกเย็น',
        analysisTh: 'Malee เป็นประธานเอกพจน์บุรุษที่ 3 จึงเปลี่ยน study (พยัญชนะ + y) เป็น studies',
        tokens: [
          { text: 'Malee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'studies', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาบุรุษที่ 3 เอกพจน์ (-ies)' },
          { text: 'math', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'every', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำกำหนดนาม' },
          { text: 'evening', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'เวลา' },
        ],
      },
      {
        level: 'easy',
        sentence: 'He goes to school by bus.',
        translationTh: 'เขาไปโรงเรียนโดยรถบัส',
        analysisTh: 'go ลงท้ายด้วย o เมื่อใช้กับประธาน He จึงเติม -es เป็น goes',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์บุรุษที่ 3' },
          { text: 'goes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาบุรุษที่ 3 เอกพจน์ (-es)' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
          { text: 'by', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบทบอกวิธีเดินทาง' },
          { text: 'bus', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'ยานพาหนะ' },
        ],
      },
      {
        level: 'medium',
        sentence: 'My father watches the news and has coffee.',
        translationTh: 'พ่อของฉันดูข่าวและดื่มกาแฟ',
        analysisTh: 'watch ลงท้ายด้วย ch เติม -es เป็น watches ส่วน have เปลี่ยนรูปเป็น has',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'father', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'watches', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเติม -es' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'news', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'and', wordClass: 'Conj', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำสันธาน' },
          { text: 'has', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'รูปบุรุษที่ 3 ของ have' },
          { text: 'coffee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She does not like spicy food.',
        translationTh: 'เธอไม่ชอบอาหารรสเผ็ด',
        analysisTh: 'เมื่อมี does not แล้ว กริยาหลัก like ต้องอยู่ในรูปฐาน V1 ไม่เติม -s',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'does', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยบุรุษที่ 3' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำปฏิเสธ' },
          { text: 'like', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1' },
          { text: 'spicy', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'food', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Fresh water freezes at zero degrees Celsius.',
        translationTh: 'น้ำจืดแข็งตัวที่ศูนย์องศาเซลเซียส',
        analysisTh: 'water เป็นคำนามนับไม่ได้ จึงนับเป็นเอกพจน์บุรุษที่ 3 และใช้กริยาเติม -s (freezes)',
        tokens: [
          { text: 'Fresh', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'water', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'นามนับไม่ได้ (เอกพจน์)' },
          { text: 'freezes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเติม -s' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'zero', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ตัวเลข' },
          { text: 'degrees', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'หน่วยวัด' },
          { text: 'Celsius', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ชื่อหน่วยอุณหภูมิ' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Present Simple บุรุษที่ 3 เอกพจน์',
      sentence: 'Malee studies math every evening.',
      translationTh: 'มาลีเรียนคณิตศาสตร์ทุกเย็น',
      mode: 'simplified',
      bracketNotation: '[S [NP [N Malee]] [VP [V studies] [NP [N math]] [NP [Det every] [N evening]]]]',
    },
    comparisons: [
      {
        structureA: 'Affirmative with -s/-es (She studies)',
        structureB: 'Negative / Question with does (Does she study?)',
        differenceTh: 'ประโยคบอกเล่าใช้ -s/-es ที่กริยาหลัก (studies, goes) แต่เมื่อสร้างคำถามหรือปฏิเสธด้วย does/doesn’t กริยาหลักต้องถอด -s/-es กลับเป็นรูปฐาน V1 (study, go)',
        exampleA: 'Tom works on Saturdays.',
        exampleB: 'Tom does not work on Sundays.',
      },
    ],
    exceptions: [
      {
        titleTh: 'สรรพนาม "I" และ "You" แม้เป็นคนเดียวก็ไม่เติม -s',
        detailTh: 'กฎเติม -s/-es ใช้เฉพาะบุรุษที่ 3 เอกพจน์ (He, She, It) เท่านั้น ส่วนบุรุษที่ 1 (I) และบุรุษที่ 2 (You) ใช้รูปไม่เติม -s เสมอ',
        example: 'I study English. / You study English. / She studies English.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She go to work at eight.',
        corrected: 'She goes to work at eight.',
        whyTh: 'ประธาน She เป็นบุรุษที่ 3 เอกพจน์ และ go ลงท้ายด้วย o ต้องเติม -es เป็น goes',
      },
      {
        incorrect: 'Does he plays football after school?',
        corrected: 'Does he play football after school?',
        whyTh: 'มี Does อยู่ในประโยคแล้ว กริยาหลักต้องใช้รูปฐาน play ห้ามเติม -s ซ้ำ',
      },
      {
        incorrect: 'My brother studys very hard.',
        corrected: 'My brother studies very hard.',
        whyTh: 'study ลงท้ายด้วยพยัญชนะ d + y ต้องเปลี่ยน y เป็น i แล้วเติม -es เป็น studies',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "Somchai ____ (go) to the gym every morning."',
        acceptedAnswers: ['goes'],
        explanationTh: 'Somchai เป็นประธานเอกพจน์บุรุษที่ 3 และ go ลงท้ายด้วย o จึงเติม -es เป็น goes',
        hints: ['คำลงท้ายด้วย o ต้องเติม -es'],
      },
      {
        promptTh: 'เลือกคำกริยาที่สะกดถูกต้องสำหรับคำว่า "study" และ "play" เมื่อประธานคือ He:',
        options: [
          { id: 'A', text: 'studys, plays' },
          { id: 'B', text: 'studies, plaies' },
          { id: 'C', text: 'studies, plays' },
          { id: 'D', text: 'studys, plaies' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'study (พยัญชนะ+y) → studies ส่วน play (สระ+y) → plays',
        hints: ['ดูตัวอักษรหน้า y ว่าเป็นสระหรือพยัญชนะ'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "She ____ (have) two younger sisters."',
        acceptedAnswers: ['has'],
        explanationTh: 'รูปบุรุษที่ 3 เอกพจน์ของ have คือ has (ไม่ใช่ haves)',
        hints: ['คำนี้เป็นรูปพิเศษ ไม่เติม -s ต่อท้าย have'],
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง:',
        options: [
          { id: 'A', text: 'He doesn’t likes coffee.' },
          { id: 'B', text: 'He doesn’t like coffee.' },
          { id: 'C', text: 'He don’t likes coffee.' },
          { id: 'D', text: 'He don’t like coffee.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ประธาน He ใช้ doesn’t และตามด้วยกริยารูปฐาน like',
        hints: ['มี doesn’t แล้ว กริยาหลักต้องไม่เติม -s'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "My sister ____ (wash) the dishes after dinner."',
        acceptedAnswers: ['washes'],
        explanationTh: 'wash ลงท้ายด้วย sh จึงเติม -es เป็น washes',
        hints: ['คำลงท้ายด้วย sh ต้องเติม -es'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "The train ____ (leave) at 6:30 a.m."',
        acceptedAnswers: ['leaves'],
        explanationTh: 'The train เป็นเอกพจน์บุรุษที่ 3 จึงเติม -s เป็น leaves',
      },
      {
        promptTh: 'ประโยคใดสะกดรูปบุรุษที่ 3 เอกพจน์ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'fixs, flys, do' },
          { id: 'B', text: 'fixes, flies, does' },
          { id: 'C', text: 'fixes, flys, dos' },
          { id: 'D', text: 'fixs, flies, does' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'fix → fixes (-x), fly → flies (พยัญชนะ+y), do → does (-o)',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "____ your mother work at a hospital?"',
        options: [
          { id: 'A', text: 'Do' },
          { id: 'B', text: 'Does' },
          { id: 'C', text: 'Is' },
          { id: 'D', text: 'Are' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'your mother เป็นบุรุษที่ 3 เอกพจน์ และมีกริยาหลัก work จึงใช้ Does',
      },
      {
        promptTh: 'ข้อใดใช้กริยาผิดหลักความสอดคล้องของประธานและกริยา?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Milk contains calcium.' },
          { id: 'B', text: 'Everyone in the class knows the rule.' },
          { id: 'C', text: 'She can speaks Chinese fluently.' },
          { id: 'D', text: 'This bus stops near the temple.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง Modal "can" ห้ามเติม -s ที่กริยาหลัก (ต้องเป็น speak)',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "It rain a lot in September." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['rains'],
        explanationTh: 'ประธาน It ต้องใช้กริยาเติม -s เป็น rains',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "A bird ____ (fly) over the trees."',
        acceptedAnswers: ['flies'],
        explanationTh: 'fly ลงท้ายด้วยพยัญชนะ l + y เปลี่ยน y เป็น i แล้วเติม -es เป็น flies',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดผันกริยาบุรุษที่ 3 เอกพจน์ถูกต้องทุกคำสำหรับชุดคำ: study, go, watch, have?',
        options: [
          { id: 'A', text: 'studies, goes, watches, has' },
          { id: 'B', text: 'studys, gos, watchs, haves' },
          { id: 'C', text: 'studies, goes, watchs, has' },
          { id: 'D', text: 'studys, goes, watches, has' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'studies (-ies), goes (-es), watches (-es), has (รูปพิเศษ)',
        distractorExplanations: {
          B: 'ผิดทั้ง 4 คำ',
          C: 'watch ลงท้ายด้วย ch ต้องเติม -es เป็น watches',
          D: 'study ต้องเปลี่ยน y เป็น i แล้วเติม -es เป็น studies',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำกริยากับประธานที่เป็นบุรุษที่ 3 เอกพจน์ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Does she studies French on Mondays?' },
          { id: 'B', text: 'She does not goes to the market alone.' },
          { id: 'C', text: 'My uncle fixes old motorcycles.' },
          { id: 'D', text: 'Tom haves a big brown dog.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'My uncle (เอกพจน์) + fixes (-es หลัง x) ถูกต้อง',
        distractorExplanations: {
          A: 'หลัง Does ต้องใช้ study ไม่ใช่ studies',
          B: 'หลัง does not ต้องใช้ go ไม่ใช่ goes',
          D: 'ไม่มีคำว่า haves ต้องใช้ has',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำกริยากับคำนามนับไม่ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Good information help us make decisions.' },
          { id: 'B', text: 'Good information helps us make decisions.' },
          { id: 'C', text: 'Good informations helps us make decisions.' },
          { id: 'D', text: 'Good information are helping us.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'information เป็นนามนับไม่ได้ จึงนับเป็นเอกพจน์และใช้กริยาเติม -s (helps)',
        distractorExplanations: {
          A: 'ขาด -s ที่กริยา help',
          C: 'information นับไม่ได้ ห้ามเติม -s',
          D: 'information ใช้กับ are ไม่ได้',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'I usually drink tea in the morning.' },
          { id: 'B', text: 'You always arrive on time.' },
          { id: 'C', text: 'The teacher carry many books.' },
          { id: 'D', text: 'She enjoys classical music.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'The teacher เป็นเอกพจน์บุรุษที่ 3 ต้องเปลี่ยน carry เป็น carries',
        distractorExplanations: {
          A: 'ประธาน I ไม่เติม -s ถูกต้อง',
          B: 'ประธาน You ไม่เติม -s ถูกต้อง',
          D: 'enjoy หน้า y เป็นสระ เติม -s เป็น enjoys ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดเปลี่ยน "He tries his best." เป็นประโยคคำถามได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Do he tries his best?' },
          { id: 'B', text: 'Does he tries his best?' },
          { id: 'C', text: 'Does he try his best?' },
          { id: 'D', text: 'Is he try his best?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ใช้ Does นำหน้าและเปลี่ยน tries กลับเป็นรูปฐาน try',
        distractorExplanations: {
          A: 'ประธาน He ใช้ Do ไม่ได้ และห้ามใช้ tries',
          B: 'มี Does แล้ว ห้ามเติม -s/-ies ที่ try',
          D: 'กริยาแท้ try ไม่ใช้ Is สร้างคำถามใน Present Simple',
        },
      },
      {
        promptTh: 'ข้อใดเติมคำในช่องว่างได้ถูกต้อง: "A baby ____ when it is hungry."',
        options: [
          { id: 'A', text: 'cry' },
          { id: 'B', text: 'crys' },
          { id: 'C', text: 'cries' },
          { id: 'D', text: 'crying' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'A baby เป็นเอกพจน์บุรุษที่ 3 และ cry (พยัญชนะ r + y) เปลี่ยนเป็น cries',
        distractorExplanations: {
          A: 'ไม่ผันตามประธานเอกพจน์',
          B: 'สะกดผิด (ต้องเปลี่ยน y เป็น i + es)',
          D: 'ขาดกริยาช่วย is และไม่เข้ากับความจริงทั่วไป',
        },
      },
    ],
    summary: [
      'ประธานเอกพจน์บุรุษที่ 3 (He, She, It, นามเอกพจน์, นามนับไม่ได้) ในประโยคบอกเล่า Present Simple ต้องเติม -s/-es/-ies ที่กริยา',
      'ลงท้าย s, sh, ch, x, z, o เติม -es (goes, watches); พยัญชนะ+y เปลี่ยนเป็น -ies (studies); have เปลี่ยนเป็น has',
      'เมื่อมี does/doesn’t หรือ Modal กริยาหลักต้องกลับเป็น Base Form (V1) ห้ามเติม -s ซ้ำ',
    ],
    summaryEn: 'Third-person singular subjects in affirmative Present Simple take -s, -es, -ies, or "has", reverting to V1 whenever "does" or a modal is present.',
    relatedLessons: ['F-M06-L01', 'F-M06-L10', 'F-M07-L02', 'F-M08-L01'],
    nextLessonId: 'F-M06-L06',
  }),

  // =========================================================================
  // F-M06-L06: Regular and Irregular Verbs
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L06',
    titleEn: 'Regular and Irregular Verbs',
    titleTh: 'กริยาปกติและกริยาไม่ปกติ (Regular & Irregular Verbs)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L01', 'F-M06-L02', 'F-M06-L03'],
    objectives: [
      {
        th: 'แยกแยะความแตกต่างระหว่างกริยาปกติ (Regular: work/worked/worked) กับกริยาไม่ปกติ (Irregular: go/went/gone) ได้',
        en: 'Distinguish regular verbs (-ed/-ed) from irregular verbs in V1/V2/V3.',
        bloom: 'recognition',
      },
      {
        th: 'จัดกลุ่มรูปแบบการผันของกริยาไม่ปกติ (A-A-A, A-B-B, A-B-A, A-B-C) เพื่อช่วยในการจดจำได้',
        en: 'Categorize irregular verb conjugation patterns (A-A-A, A-B-B, A-B-A, A-B-C).',
        bloom: 'understanding',
      },
      {
        th: 'ผันและเลือกใช้กริยาทั้งสองประเภทในรูป V1, V2, V3 ได้อย่างถูกต้องแม่นยำ',
        en: 'Conjugate and apply regular and irregular verbs accurately across V1, V2, and V3.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาปกติ (Regular Verbs) คือกริยาที่สร้างรูปอดีต (V2) และรูปช่อง 3 (V3) ด้วยการเติม -d/-ed ตามกฎที่คาดเดาได้ เช่น work – worked – worked ส่วนกริยาไม่ปกติ (Irregular Verbs) คือกริยาที่ไม่เติม -ed แต่เปลี่ยนรูปหรือคงรูปเดิม เช่น go – went – gone, cut – cut – cut',
      en: 'Regular verbs form both their past (V2) and past participle (V3) by adding -d/-ed (work/worked/worked), whereas irregular verbs form V2 and V3 through vowel/stem changes or zero change (go/went/gone, cut/cut/cut).',
    },
    concepts: [
      {
        headingTh: '1. กริยาปกติ (Regular Verbs) — รูป V2 และ V3 เหมือนกันเสมอ',
        explanationTh: 'คำกริยาส่วนใหญ่ในภาษาอังกฤษเป็นกริยาปกติ ซึ่งมีรูป V2 และ V3 เหมือนกันคือลงท้ายด้วย -ed (work → worked → worked, study → studied → studied) แม้รูปจะเหมือนกัน แต่หน้าที่ต่างกัน: V2 ใช้บอกอดีตเดี่ยว ๆ ส่วน V3 ใช้หลัง have หรือ be',
        whyItMattersTh: 'ช่วยให้เข้าใจว่าเมื่อเจอคำลงท้าย -ed ต้องดูตำแหน่งในประโยคว่าเป็น V2 หรือ V3',
      },
      {
        headingTh: '2. 4 รูปแบบของกริยาไม่ปกติ (Irregular Verb Patterns)',
        explanationTh: 'กริยาไม่ปกติมีราว 200 คำที่ใช้บ่อย แต่แบ่งจำได้ง่ายเป็น 4 กลุ่ม: (1) A-A-A เหมือนกันทั้ง 3 ช่อง: cut – cut – cut, put – put – put (2) A-B-B ช่อง 2 กับ 3 เหมือนกัน: buy – bought – bought, teach – taught – taught (3) A-B-A ช่อง 1 กับ 3 เหมือนกัน: come – came – come, run – ran – run (4) A-B-C ต่างกันทั้ง 3 ช่อง: go – went – gone, write – wrote – written',
        whyItMattersTh: 'การจัดกลุ่ม 4 แบบทำให้ไม่ต้องท่องจำแบบสะเปะสะปะและลดความสับสนระหว่าง V2 กับ V3',
      },
    ],
    rules: [
      {
        ruleTh: 'กริยาปกติ (Regular) ทุกคำเติม -d/-ed ทั้งใน V2 และ V3 ห้ามเปลี่ยนรูปเอง (เช่น *wrought ไม่ใช่รูปของ work)',
        scopeTh: 'ใช้กับกริยาปกติและคำกริยาใหม่ ๆ ในภาษาอังกฤษ',
      },
      {
        ruleTh: 'กริยาไม่ปกติ (Irregular) ห้ามเติม -ed ต่อท้าย (เช่น ห้ามเขียน *goed, *buyed, *cutted)',
        scopeTh: 'ใช้กับกริยาไม่ปกติทั้งหมด',
      },
    ],
    patterns: [
      {
        formula: 'Regular: V1 → V1-ed → V1-ed  |  Irregular: A-A-A / A-B-B / A-B-A / A-B-C',
        symbols: [
          { symbol: 'V1-ed', meaningTh: 'รูปเติม -d/-ed (หรือ -ied)' },
          { symbol: 'A-B-C', meaningTh: 'รูป V1, V2, V3 ต่างกันทั้ง 3 ช่อง เช่น go-went-gone' },
        ],
        usageNoteTh: 'กริยาที่พบบ่อยที่สุดในชีวิตประจำวันมักเป็น Irregular Verbs จึงควรจำทั้ง 3 ช่องเป็นชุดเดียวกัน',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I worked at a cafe last summer.',
        translationTh: 'ฉันทำงานที่ร้านกาแฟเมื่อฤดูร้อนที่แล้ว',
        analysisTh: 'work เป็นกริยาปกติ (Regular) รูป V2 คือ worked',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'worked', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Regular V2' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'cafe', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
          { text: 'last', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำขยายเวลา' },
          { text: 'summer', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'เวลา' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She has gone to the post office.',
        translationTh: 'เธอไปที่ทำการไปรษณีย์แล้ว',
        analysisTh: 'go เป็นกริยาไม่ปกติกลุ่ม A-B-C (go – went – gone) หลัง has ใช้ V3 คือ gone',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'gone', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Irregular V3 (A-B-C)' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'post', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun modifier' },
          { text: 'office', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We bought fresh fruit and put it on the table.',
        translationTh: 'พวกเราซื้อผลไม้สดและวางมันไว้บนโต๊ะ',
        analysisTh: 'bought (buy-bought-bought, กลุ่ม A-B-B) และ put (put-put-put, กลุ่ม A-A-A) ต่างเป็นรูป V2',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Irregular V2 (A-B-B)' },
          { text: 'fresh', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'fruit', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'and', wordClass: 'Conj', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำสันธาน' },
          { text: 'put', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Irregular V2 (A-A-A)' },
          { text: 'it', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'table', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He has run three marathons this year.',
        translationTh: 'เขาวิ่งมาราธอนมาแล้วสามครั้งในปีนี้',
        analysisTh: 'run เป็นกลุ่ม A-B-A (run – ran – run) ดังนั้นหลัง has ต้องใช้ V3 คือ run',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Perfect' },
          { text: 'run', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Irregular V3 (A-B-A)' },
          { text: 'three', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ตัวเลข' },
          { text: 'marathons', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'this', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำกำหนดนาม' },
          { text: 'year', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'เวลา' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The teacher taught us how the machine worked.',
        translationTh: 'ครูสอนพวกเราว่าเครื่องจักรทำงานอย่างไร',
        analysisTh: 'taught เป็น V2 แบบไม่ปกติของ teach (A-B-B) ส่วน worked เป็น V2 แบบปกติของ work',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'taught', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Irregular V2 ของ teach' },
          { text: 'us', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO', noteTh: 'กรรมรอง' },
          { text: 'how', wordClass: 'Adv', phraseCategory: 'Clause', grammaticalFunction: 'A', noteTh: 'คำเชื่อมบอกวิธี' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'machine', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'worked', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Regular V2' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มีกริยาไม่ปกติรูป V3',
      sentence: 'She has gone to the post office.',
      translationTh: 'เธอไปที่ทำการไปรษณีย์แล้ว',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [Aux has] [V gone] [PP [P to] [NP [Det the] [N post] [N office]]]]]',
    },
    comparisons: [
      {
        structureA: 'Regular Verbs (work – worked – worked)',
        structureB: 'Irregular Verbs (go – went – gone)',
        differenceTh: 'Regular Verbs เติม -d/-ed อย่างสม่ำเสมอและรูป V2 กับ V3 เหมือนกันเสมอ ส่วน Irregular Verbs มีการเปลี่ยนเสียงสระ เปลี่ยนทั้งคำ หรือคงรูปเดิม และบางคำมีรูป V2 ต่างจาก V3',
        exampleA: 'She worked yesterday. / She has worked here for years.',
        exampleB: 'She went yesterday. / She has gone home.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาบางคำใช้ได้ทั้งแบบ Regular (-ed) และ Irregular ในภาษาอังกฤษสมัยใหม่',
        detailTh: 'คำกริยาบางคำ เช่น learn (learned / learnt), dream (dreamed / dreamt), burn (burned / burnt) สามารถผันได้ทั้งสองแบบ โดยแบบอเมริกันนิยม -ed ส่วนแบบบริติชมักใช้ -t',
        example: 'She learned (หรือ learnt) to swim quickly.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'They goed to the beach last weekend.',
        corrected: 'They went to the beach last weekend.',
        whyTh: 'go เป็นกริยาไม่ปกติ ห้ามเติม -ed รูป V2 คือ went',
      },
      {
        incorrect: 'He has buyed a new laptop.',
        corrected: 'He has bought a new laptop.',
        whyTh: 'buy เป็นกริยาไม่ปกติ รูป V2/V3 คือ bought ไม่ใช่ buyed',
      },
      {
        incorrect: 'She teached us English last term.',
        corrected: 'She taught us English last term.',
        whyTh: 'teach เป็นกริยาไม่ปกติ รูป V2/V3 คือ taught ไม่ใช่ teached',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ข้อใดเป็นกริยาปกติ (Regular Verb) ทั้งหมด?',
        options: [
          { id: 'A', text: 'work, study, play' },
          { id: 'B', text: 'go, eat, see' },
          { id: 'C', text: 'walk, buy, cut' },
          { id: 'D', text: 'talk, write, come' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'work (worked), study (studied), play (played) ล้วนเติม -ed ทั้งหมด',
        hints: ['เลือกกลุ่มที่ทุกคำเติม -ed ในรูปอดีต'],
      },
      {
        promptTh: 'เติมรูป V2 และ V3 ของคำว่า "teach": teach – ____ – ____ (พิมพ์คำเดียวเพราะ V2 และ V3 เหมือนกัน)',
        acceptedAnswers: ['taught'],
        explanationTh: 'teach เป็นกริยาไม่ปกติกลุ่ม A-B-B ผันเป็น teach – taught – taught',
        hints: ['ขึ้นต้นด้วย t และออกเสียงคล้าย bought'],
      },
      {
        promptTh: 'กริยาคู่ใดอยู่ในกลุ่ม A-A-A (V1, V2, V3 เหมือนกันทุกช่อง)?',
        options: [
          { id: 'A', text: 'go, come' },
          { id: 'B', text: 'cut, put' },
          { id: 'C', text: 'work, study' },
          { id: 'D', text: 'buy, catch' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'cut – cut – cut และ put – put – put มีรูปเดียวกันทั้ง 3 ช่อง',
        hints: ['มองหาคำที่ไม่เปลี่ยนรูปเลยใน V2 และ V3'],
      },
      {
        promptTh: 'เติมรูป V3 ของคำว่า "begin": "The movie has already ____."',
        acceptedAnswers: ['begun'],
        explanationTh: 'begin เป็นกลุ่ม A-B-C: begin – began – begun',
        hints: ['begin – began – ? (เปลี่ยนสระเป็น u)'],
      },
      {
        promptTh: 'ข้อใดผัน 3 ช่องของคำว่า "speak" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'speak – speaked – speaked' },
          { id: 'B', text: 'speak – spoke – spoke' },
          { id: 'C', text: 'speak – spoke – spoken' },
          { id: 'D', text: 'speak – spoken – spoke' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'speak อยู่ในกลุ่ม A-B-C ผันเป็น speak – spoke – spoken',
        hints: ['V2 คือ spoke แล้ว V3 ลงท้ายด้วย -en'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เติมรูป V2 ของคำว่า "catch": "The goalkeeper ____ the ball easily."',
        acceptedAnswers: ['caught'],
        explanationTh: 'catch เป็นกริยาไม่ปกติ ผันเป็น catch – caught – caught',
      },
      {
        promptTh: 'ข้อใดผัน 3 ช่องของคำกริยาไม่ปกติผิด?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'drink – drank – drunk' },
          { id: 'B', text: 'sing – sang – sung' },
          { id: 'C', text: 'bring – brang – brung' },
          { id: 'D', text: 'swim – swam – swum' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'bring ผันเป็น bring – brought – brought ไม่ใช่ brang/brung',
      },
      {
        promptTh: 'เติมรูป V3 ของคำว่า "choose": "She has ____ the blue dress."',
        acceptedAnswers: ['chosen'],
        explanationTh: 'choose – chose – chosen ดังนั้น V3 คือ chosen',
      },
      {
        promptTh: 'เลือกประโยคที่ใช้กริยาไม่ปกติถูกต้อง:',
        options: [
          { id: 'A', text: 'We catched the morning train.' },
          { id: 'B', text: 'He has drove to Chiang Mai.' },
          { id: 'C', text: 'They built a wooden bridge.' },
          { id: 'D', text: 'She costed 500 baht for the book.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'build – built – built ถูกต้อง (catched ผิด, drove เป็น V2 ใช้หลัง has ไม่ได้, cost ไม่เติม -ed)',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "I have never forgetted your kindness." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['forgotten'],
        explanationTh: 'forget – forgot – forgotten ดังนั้นหลัง have ต้องใช้ forgotten',
      },
      {
        promptTh: 'คำกริยาใดจัดอยู่ในกลุ่ม A-B-A (V1 กับ V3 เหมือนกัน)?',
        options: [
          { id: 'A', text: 'become' },
          { id: 'B', text: 'take' },
          { id: 'C', text: 'make' },
          { id: 'D', text: 'shut' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'become – became – become (V1 = V3)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดผันกริยา 3 ช่อง (V1 – V2 – V3) ได้ถูกต้องทุกคำ?',
        options: [
          { id: 'A', text: 'give – gave – given' },
          { id: 'B', text: 'know – knew – knew' },
          { id: 'C', text: 'fly – flied – flied' },
          { id: 'D', text: 'fall – fell – fell' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'give – gave – given ถูกต้อง (know–knew–known, fly–flew–flown, fall–fell–fallen)',
        distractorExplanations: {
          B: 'V3 ของ know คือ known',
          C: 'fly เป็น Irregular: fly – flew – flown',
          D: 'V3 ของ fall คือ fallen',
        },
      },
      {
        promptTh: 'ประโยคใดใช้รูป V2 และ V3 ของกริยาไม่ปกติถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'He drank milk and has ate bread.' },
          { id: 'B', text: 'He drunk milk and has eaten bread.' },
          { id: 'C', text: 'He drank milk and has eaten bread.' },
          { id: 'D', text: 'He dranked milk and has eaten bread.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'drank (V2) และ has eaten (V3) ถูกต้องทั้งคู่',
        distractorExplanations: {
          A: 'ate เป็น V2 ใช้หลัง has ไม่ได้',
          B: 'drunk เป็น V3 ใช้เดี่ยวเป็นกริยาแท้ไม่ได้',
          D: 'ไม่มีรูป dranked',
        },
      },
      {
        promptTh: 'ข้อใดใช้กริยาปกติ (Regular) และไม่ปกติ (Irregular) ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She worked hard and winned the prize.' },
          { id: 'B', text: 'She worked hard and won the prize.' },
          { id: 'C', text: 'She wrought hard and won the prize.' },
          { id: 'D', text: 'She worked hard and wone the prize.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'work เป็น Regular (worked) และ win เป็น Irregular (win – won – won)',
        distractorExplanations: {
          A: 'ไม่มีรูป winned',
          C: 'worked เป็นรูปปกติของ work',
          D: 'ไม่มีรูป wone',
        },
      },
      {
        promptTh: 'ข้อใดผิดหลักการผันกริยา?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'The wind blew strongly last night.' },
          { id: 'B', text: 'Someone has stolen my bicycle.' },
          { id: 'C', text: 'The meeting began at nine o’clock.' },
          { id: 'D', text: 'He has threw the old papers away.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'throw – threw – thrown ดังนั้นหลัง has ต้องใช้ thrown ไม่ใช่ threw',
        distractorExplanations: {
          A: 'blew (V2 ของ blow) ถูกต้อง',
          B: 'has stolen (V3 ของ steal) ถูกต้อง',
          C: 'began (V2 ของ begin) ถูกต้อง',
        },
      },
      {
        promptTh: 'ชุดคำกริยาใดจัดอยู่ในกลุ่ม A-B-B (V2 และ V3 เหมือนกัน) ทั้งหมด?',
        options: [
          { id: 'A', text: 'buy, find, keep' },
          { id: 'B', text: 'go, see, write' },
          { id: 'C', text: 'come, run, become' },
          { id: 'D', text: 'cut, hit, shut' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'buy-bought-bought, find-found-found, keep-kept-kept ต่างเป็นกลุ่ม A-B-B',
        distractorExplanations: {
          B: 'เป็นกลุ่ม A-B-C ทั้งหมด',
          C: 'เป็นกลุ่ม A-B-A ทั้งหมด',
          D: 'เป็นกลุ่ม A-A-A ทั้งหมด',
        },
      },
      {
        promptTh: 'ข้อใดเติมคำในช่องว่างได้ถูกต้อง: "This bridge was ____ in 1995."',
        options: [
          { id: 'A', text: 'build' },
          { id: 'B', text: 'builded' },
          { id: 'C', text: 'built' },
          { id: 'D', text: 'building' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'build – built – built และหลัง was ใน Passive Voice ต้องใช้ V3 คือ built',
        distractorExplanations: {
          A: 'build เป็น V1',
          B: 'ไม่มีรูป builded',
          D: 'สะพานสร้างตัวเองไม่ได้ (ต้องใช้ Passive V3)',
        },
      },
    ],
    summary: [
      'กริยาปกติ (Regular) เติม -d/-ed ทั้ง V2 และ V3 เช่น work – worked – worked',
      'กริยาไม่ปกติ (Irregular) แบ่งจำได้ 4 กลุ่ม: A-A-A (cut), A-B-B (buy-bought-bought), A-B-A (come-came-come), A-B-C (go-went-gone)',
      'ห้ามเติม -ed กับกริยาไม่ปกติ และต้องแยกใช้ V2 (อดีตเดี่ยว) กับ V3 (หลัง have/be) ให้ถูกต้อง',
    ],
    summaryEn: 'Regular verbs take -ed for both V2 and V3, while irregular verbs follow A-A-A, A-B-B, A-B-A, or A-B-C patterns.',
    relatedLessons: ['F-M06-L02', 'F-M06-L03', 'F-M07-L04'],
    nextLessonId: 'F-M06-L07',
  }),

  // =========================================================================
  // F-M06-L07: Transitive and Intransitive Verbs
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L07',
    titleEn: 'Transitive and Intransitive Verbs',
    titleTh: 'สกรรมกริยาและอกรรมกริยา (Transitive & Intransitive Verbs)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L01', 'F-M01-L01'],
    objectives: [
      {
        th: 'แยกแยะกริยาต้องการกรรม (Transitive Verb: Vt) กับกริยาไม่ต้องการกรรม (Intransitive Verb: Vi) ได้ถูกต้อง',
        en: 'Distinguish transitive verbs (requiring an object) from intransitive verbs (taking no object).',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจว่ากริยาหลายคำใช้ได้ทั้งแบบ Vt และ Vi โดยความหมายอาจเหมือนหรือเปลี่ยนไปตามบริบท',
        en: 'Understand dual-use verbs that can function as both transitive and intransitive.',
        bloom: 'understanding',
      },
      {
        th: 'สร้างประโยคที่ใช้ Vt พร้อมกรรม และใช้ Vi ร่วมกับบุพบทวลีได้ถูกต้องโดยไม่ใส่กรรมผิดที่หรือตัดบุพบทจำเป็นออก',
        en: 'Construct sentences with transitive objects and intransitive prepositional phrases accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'สกรรมกริยา (Transitive Verb, Vt) คือกริยาที่ต้องมีกรรมตรง (Direct Object) มารับจึงจะสมบูรณ์ เช่น eat an apple ส่วนอกรรมกริยา (Intransitive Verb, Vi) คือกริยาที่ไม่ต้องมีกรรมมารับ เช่น sleep, arrive โดยกริยาหลายคำสามารถใช้ได้ทั้งสองแบบขึ้นอยู่กับโครงสร้างประโยค',
      en: 'A transitive verb (Vt) requires a direct object to complete its meaning (e.g., eat an apple), whereas an intransitive verb (Vi) takes no direct object (e.g., sleep, arrive). Many verbs can function as both depending on context.',
    },
    concepts: [
      {
        headingTh: '1. สกรรมกริยา (Transitive) vs อกรรมกริยา (Intransitive)',
        explanationTh: 'วิธีทดสอบง่าย ๆ คือถามหลังกริยาว่า "อะไร?" หรือ "ใคร?" ถ้าต้องมีคำตอบเป็นคำนาม/สรรพนามมารับจึงจะรู้เรื่อง นั่นคือ Transitive (เช่น She bought __?__ → a book) แต่ถ้ากริยาจบความในตัวเองได้โดยไม่ต้องมีกรรม (เช่น The baby slept. / He arrived.) นั่นคือ Intransitive และสามารถตามด้วยคำบอกเวลา/สถานที่ (Adverbial) ได้',
        whyItMattersTh: 'ช่วยไม่ให้เผลอทิ้งประโยคค้าง (เช่น *She bought.) หรือใส่กรรมตรงหลังอกรรมกริยา (เช่น *He arrived Bangkok แทน arrived in Bangkok)',
      },
      {
        headingTh: '2. กริยาที่ใช้ได้ทั้งสองแบบ (Dual-Use / Ambitransitive Verbs)',
        explanationTh: 'กริยาจำนวนมากเช่น eat, read, open, stop, run, grow ใช้ได้ทั้ง Vt และ Vi เช่น "She eats an apple" (Vt มีกรรม) กับ "We eat at noon" (Vi ไม่มีกรรม) หรือ "He opened the door" (Vt) กับ "The door opened" (Vi)',
        whyItMattersTh: 'ทำให้ไม่ยึดติดตายตัวว่าคำหนึ่ง ๆ ต้องเป็น Vt หรือ Vi เสมอไป แต่ดูจากโครงสร้างจริงในประโยค',
      },
    ],
    rules: [
      {
        ruleTh: 'อกรรมกริยา (เช่น sleep, arrive, go, come, happen, sit) ห้ามมีกรรมตรงตามหลังทันที หากต้องการบอกสถานที่ต้องใช้คำบุพบทเชื่อม (เช่น arrive in/at, go to, sit on)',
        scopeTh: 'ใช้กับ Intransitive Verbs เมื่อต้องการขยายสถานที่หรือทิศทาง',
      },
      {
        ruleTh: 'เฉพาะสกรรมกริยา (Transitive Verb) ที่มีกรรมตรงเท่านั้นที่สามารถเปลี่ยนเป็น Passive Voice ได้',
        scopeTh: 'อกรรมกริยาเช่น happen, arrive, sleep ไม่สามารถทำเป็น Passive (*was happened) ได้',
      },
    ],
    patterns: [
      {
        formula: 'Vt: S + V + O  |  Vi: S + V (+ PP/AdvP)',
        symbols: [
          { symbol: 'O', meaningTh: 'กรรมตรง (NP) ที่รับการกระทำโดยตรง' },
          { symbol: 'PP/AdvP', meaningTh: 'ส่วนขยายบอกสถานที่ เวลา หรืออาการ (ไม่ใช่กรรม)' },
        ],
        usageNoteTh: 'คำนามที่ตามหลังบุพบท (เช่น in the park) เป็นกรรมของบุพบท ไม่ใช่กรรมของกริยา ดังนั้นกริยายังถือเป็น Intransitive',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The boy ate a red apple.',
        translationTh: 'เด็กชายกินแอปเปิลสีแดงหนึ่งลูก',
        analysisTh: 'ate เป็น Transitive Verb โดยมี a red apple เป็นกรรมตรง',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'boy', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'ate', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Transitive Verb' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'red', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'apple', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'easy',
        sentence: 'The baby slept peacefully.',
        translationTh: 'ทารกนอนหลับอย่างสงบ',
        analysisTh: 'slept เป็น Intransitive Verb ไม่มีกรรมมารับ มีเพียง AdvP (peacefully) ขยายกริยา',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'baby', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'slept', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Intransitive Verb' },
          { text: 'peacefully', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์ขยายอาการ' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Our train arrived at the station on time.',
        translationTh: 'รถไฟของเรามาถึงสถานีตรงเวลา',
        analysisTh: 'arrived เป็น Intransitive Verb จึงต้องใช้บุพบท at เชื่อมกับ the station (ไม่ใช้ *arrived the station)',
        tokens: [
          { text: 'Our', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'train', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Intransitive Verb' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบทเชื่อมสถานที่' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'station', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'time', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'เวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He opened the door, and the wind blew inside.',
        translationTh: 'เขาเปิดประตู และลมพัดเข้ามาข้างใน',
        analysisTh: 'opened ในประโยคแรกเป็น Vt (มีกรรม the door) ส่วน blew เป็น Vi (ไม่มีกรรม มี Adv inside)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'opened', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Transitive Verb' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'door', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'and', wordClass: 'Conj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'คำสันธาน' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'wind', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยคหลัง' },
          { text: 'blew', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Intransitive Verb' },
          { text: 'inside', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์บอกทิศทาง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She grows organic vegetables while her flowers grow quickly.',
        translationTh: 'เธอปลูกผักออร์แกนิก ขณะที่ดอกไม้ของเธอเติบโตอย่างรวดเร็ว',
        analysisTh: 'grow เป็นกริยาใช้ได้สองแบบ: grows แรกเป็น Vt (แปลว่า ปลูก + กรรม vegetables) ส่วน grow หลังเป็น Vi (แปลว่า เติบโต ไม่มีกรรม)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'grows', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Transitive (ปลูก)' },
          { text: 'organic', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'vegetables', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'while', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'คำสันธาน' },
          { text: 'her', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'flowers', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'grow', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Intransitive (เติบโต)' },
          { text: 'quickly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่ใช้ Transitive Verb (มีกรรมตรง)',
      sentence: 'The boy ate a red apple.',
      translationTh: 'เด็กชายกินแอปเปิลสีแดงหนึ่งลูก',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N boy]] [VP [V ate] [NP [Det a] [Adj red] [N apple]]]]',
    },
    comparisons: [
      {
        structureA: 'Transitive Use (S + V + O)',
        structureB: 'Intransitive Use (S + V + AdvP/PP)',
        differenceTh: 'ในแบบ Transitive กริยาส่งผลไปยังกรรมตรง (NP) โดยตรงโดยไม่มีบุพบทคั่น ส่วนแบบ Intransitive ไม่มีกรรมตรง อาจจบประโยคเลยหรือมีคำวิเศษณ์/บุพบทวลีขยาย',
        exampleA: 'Tom stopped the car.',
        exampleB: 'The car stopped suddenly.',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยาอย่าง discuss, enter, marry เป็น Transitive ที่ไม่ต้องมีบุพบทคั่นในภาษาอังกฤษ',
        detailTh: 'ผู้เรียนไทยมักแปลตรงตัวจากภาษาไทย เช่น *discuss about, *enter into (a room), *marry with ซึ่งผิด เพราะคำเหล่านี้เป็น Transitive รับกรรมตรงได้ทันที',
        example: 'We discussed the plan. (ไม่ใช้ *discussed about the plan)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'We arrived Bangkok at noon.',
        corrected: 'We arrived in Bangkok at noon.',
        whyTh: 'arrive เป็นอกรรมกริยา (Intransitive) ต้องใช้บุพบท in หรือ at เชื่อมก่อนสถานที่',
      },
      {
        incorrect: 'The accident was happened yesterday.',
        corrected: 'The accident happened yesterday.',
        whyTh: 'happen เป็นอกรรมกริยา ไม่มีกรรม จึงสร้างเป็น Passive Voice (was happened) ไม่ได้',
      },
      {
        incorrect: 'Let’s discuss about our project.',
        corrected: 'Let’s discuss our project.',
        whyTh: 'discuss เป็นสกรรมกริยา (Transitive) รับกรรมตรงได้ทันทีโดยไม่ต้องมี about',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'กริยาในประโยค "The sun rises in the east." เป็นชนิดใด?',
        options: [
          { id: 'A', text: 'Transitive Verb (Vt)' },
          { id: 'B', text: 'Intransitive Verb (Vi)' },
          { id: 'C', text: 'Modal Auxiliary' },
          { id: 'D', text: 'Primary Auxiliary' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'rises ไม่มีกรรมตรงมารับ (in the east เป็นบุพบทวลีบอกสถานที่) จึงเป็น Intransitive Verb',
        hints: ['ดูว่าหลัง rises มีคำนามที่เป็นกรรมตรงหรือไม่ หรือมีบุพบท in คั่นอยู่'],
      },
      {
        promptTh: 'ประโยคใดใช้ Transitive Verb (มีกรรมตรง)?',
        options: [
          { id: 'A', text: 'She laughed loudly.' },
          { id: 'B', text: 'The bird flew away.' },
          { id: 'C', text: 'He wrote a postcard.' },
          { id: 'D', text: 'They slept on the sofa.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'wrote มีกรรมตรงคือ a postcard มารับ',
        hints: ['ถามว่า "ทำอะไร?" แล้วมีคำนามตอบทันทีหลังกริยา'],
      },
      {
        promptTh: 'เติมบุพบทที่ถูกต้องหลังอกรรมกริยา: "The students arrived ____ school early."',
        acceptedAnswers: ['at'],
        explanationTh: 'arrive เป็นอกรรมกริยา ใช้กับสถานที่เล็ก/เฉพาะเจาะจงเช่น school ด้วยบุพบท at',
        hints: ['ใช้บุพบท at กับสถานที่อย่าง school หรือ the station'],
      },
      {
        promptTh: 'ประโยคใดใช้คำว่า "open" แบบ Intransitive Verb (ไม่มีกรรม)?',
        options: [
          { id: 'A', text: 'Please open the window.' },
          { id: 'B', text: 'The shop opens at 9 a.m.' },
          { id: 'C', text: 'She opened her gift box.' },
          { id: 'D', text: 'Tom opened the gate for us.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใน The shop opens at 9 a.m. ไม่มีกรรมตรงหลัง opens (at 9 a.m. เป็นวลีบอกเวลา)',
        hints: ['เลือกประโยคที่ไม่มีสิ่งของตามหลัง open'],
      },
      {
        promptTh: 'แก้ประโยคที่ผิด: "We discussed about the problem." (พิมพ์คำกริยา+กรรมให้ถูกต้อง โดยไม่ต้องใส่คำว่า We)',
        acceptedAnswers: ['discussed the problem'],
        explanationTh: 'discuss เป็น Transitive Verb ไม่ต้องใช้ about',
        hints: ['ตัดคำบุพบทที่ไม่จำเป็นออก'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้กริยาได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She entered into the classroom quietly.' },
          { id: 'B', text: 'She entered the classroom quietly.' },
          { id: 'C', text: 'She arrived the classroom quietly.' },
          { id: 'D', text: 'She went the classroom quietly.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'enter (เข้าไปในสถานที่) เป็น Transitive Verb รับกรรมตรง the classroom ได้ทันที',
      },
      {
        promptTh: 'ประโยคใดผิดเพราะนำอกรรมกริยามาทำเป็น Passive Voice?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'The window was broken by the storm.' },
          { id: 'B', text: 'The letter was delivered this morning.' },
          { id: 'C', text: 'A strange thing was happened last night.' },
          { id: 'D', text: 'The cake was baked by my sister.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'happen เป็นอกรรมกริยา ใช้ในรูป Passive (was happened) ไม่ได้',
      },
      {
        promptTh: 'ในประโยค "I read every night before bed." คำว่า "read" ทำหน้าที่เป็นกริยาชนิดใด?',
        options: [
          { id: 'A', text: 'Transitive Verb' },
          { id: 'B', text: 'Intransitive Verb' },
          { id: 'C', text: 'Linking Verb' },
          { id: 'D', text: 'Modal Auxiliary' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ในประโยคนี้ read ไม่มีกรรมตรงมารับ จึงใช้แบบ Intransitive',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "They arrived ____ Chiang Mai yesterday."',
        acceptedAnswers: ['in'],
        explanationTh: 'ใช้ arrive in กับเมืองหรือประเทศ',
      },
      {
        promptTh: 'ประโยคใดที่ใช้คำว่า "run" เป็น Transitive Verb?',
        options: [
          { id: 'A', text: 'He runs every morning.' },
          { id: 'B', text: 'The river runs through the valley.' },
          { id: 'C', text: 'She runs a small bakery.' },
          { id: 'D', text: 'The children ran into the house.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'runs a small bakery แปลว่า "บริหาร/เปิดกิจการร้านเบเกอรี่" โดยมี a small bakery เป็นกรรมตรง',
      },
      {
        promptTh: 'ข้อใดใช้ประโยคสมบูรณ์โดยไม่ต้องเติมกรรมตรง?',
        options: [
          { id: 'A', text: 'She bought.' },
          { id: 'B', text: 'He made.' },
          { id: 'C', text: 'The baby cried.' },
          { id: 'D', text: 'They wanted.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'cry เป็นอกรรมกริยา จึงสมบูรณ์ในตัวเองได้ ส่วน buy, make, want เป็นสกรรมกริยาที่ต้องมีกรรม',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็นประโยคที่ใช้ Intransitive Verb ทั้งหมด?',
        options: [
          { id: 'A', text: 'The dog barked, and the cat slept.' },
          { id: 'B', text: 'The dog chased the cat.' },
          { id: 'C', text: 'She drank tea and ate cake.' },
          { id: 'D', text: 'He opened the book and read it.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้ง barked และ slept ต่างไม่มีกรรมตรง จึงเป็น Intransitive Verb ทั้งคู่',
        distractorExplanations: {
          B: 'chased มีกรรมคือ the cat',
          C: 'drank และ ate ต่างมีกรรม (tea, cake)',
          D: 'opened และ read ต่างมีกรรม (the book, it)',
        },
      },
      {
        promptTh: 'ข้อใดใช้สกรรมกริยาและอกรรมกริยาได้ถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'We will discuss about the budget tomorrow.' },
          { id: 'B', text: 'The guests arrived the hotel at six.' },
          { id: 'C', text: 'Please listen me carefully.' },
          { id: 'D', text: 'She entered the room and sat on a chair.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'enter (Vt) รับ the room ได้เลย และ sat (Vi) ใช้บุพบท on เชื่อม a chair ถูกต้อง',
        distractorExplanations: {
          A: 'discuss ไม่ใช้ about',
          B: 'arrive ต้องมี at (arrived at the hotel)',
          C: 'listen เป็น Vi ต้องใช้ listen to me',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "grow" เป็น Transitive Verb และ Intransitive Verb ตามลำดับได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Farmers grow rice. / Rice grows well here.' },
          { id: 'B', text: 'Rice grows well here. / Farmers grow rice.' },
          { id: 'C', text: 'Both use grow as a linking verb.' },
          { id: 'D', text: 'Farmers grow. / Rice grows.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Farmers grow rice (Vt มีกรรม rice) และ Rice grows well here (Vi ไม่มีกรรม)',
        distractorExplanations: {
          B: 'สลับลำดับ Vi กับ Vt',
          C: 'ไม่ใช่ linking verb ในบริบทนี้',
          D: 'Farmers grow ไม่มีกรรมในความหมายปลูกพืช',
        },
      },
      {
        promptTh: 'ประโยคใดไม่สามารถเปลี่ยนเป็น Passive Voice ได้?',
        options: [
          { id: 'A', text: 'Somchai repaired the computer.' },
          { id: 'B', text: 'The chef cooked a delicious meal.' },
          { id: 'C', text: 'The children slept for ten hours.' },
          { id: 'D', text: 'Someone stole my wallet.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'slept เป็น Intransitive Verb ไม่มีกรรมตรง จึงเปลี่ยนเป็น Passive Voice ไม่ได้',
        distractorExplanations: {
          A: 'เปลี่ยนเป็น The computer was repaired... ได้',
          B: 'เปลี่ยนเป็น A delicious meal was cooked... ได้',
          D: 'เปลี่ยนเป็น My wallet was stolen... ได้',
        },
      },
      {
        promptTh: 'ข้อใดผิดหลักการใช้กริยาและกรรม?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'He married Nida last year.' },
          { id: 'B', text: 'They waited for the bus.' },
          { id: 'C', text: 'An accident happened near the bridge.' },
          { id: 'D', text: 'The plane arrived Bangkok at midnight.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'arrive เป็นอกรรมกริยา ต้องใช้ arrived in Bangkok',
        distractorExplanations: {
          A: 'marry เป็น Vt รับ Nida ได้เลย ถูกต้อง',
          B: 'wait for ถูกต้อง',
          C: 'happen ใน Active Voice ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดอธิบายคำว่า "studies" ในประโยค "He studies hard." และ "He studies biology." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'ประโยคแรกเป็น Vi, ประโยคหลังเป็น Vt' },
          { id: 'B', text: 'ประโยคแรกเป็น Vt, ประโยคหลังเป็น Vi' },
          { id: 'C', text: 'เป็น Vt ทั้งสองประโยค' },
          { id: 'D', text: 'เป็น Vi ทั้งสองประโยค' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ใน He studies hard ไม่มีกรรม (hard เป็นกริยาวิเศษณ์) จึงเป็น Vi ส่วน biology เป็นกรรมตรงจึงเป็น Vt',
        distractorExplanations: {
          B: 'สลับกัน',
          C: 'hard ไม่ใช่กรรม',
          D: 'biology เป็นกรรมตรงของ studies',
        },
      },
    ],
    summary: [
      'Transitive Verb (Vt) ต้องมีกรรมตรงมารับ (eat an apple, discuss the plan) และเปลี่ยนเป็น Passive ได้',
      'Intransitive Verb (Vi) ไม่รับกรรมตรง (sleep, arrive, happen) หากต่อด้วยสถานที่ต้องใช้บุพบท (arrive in/at) และทำ Passive ไม่ได้',
      'กริยาหลายคำใช้ได้ทั้ง Vt และ Vi (เช่น open, grow, study, run) ให้ดูว่ามีกรรมตรงตามหลังหรือไม่',
    ],
    summaryEn: 'Transitive verbs take a direct object and can passivize, whereas intransitive verbs take no direct object; many verbs allow both uses.',
    relatedLessons: ['F-M06-L08', 'F-M06-L12', 'F-M04-L01'],
    nextLessonId: 'F-M06-L08',
  }),

  // =========================================================================
  // F-M06-L08: Linking Verbs
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L08',
    titleEn: 'Linking Verbs (Copular Verbs)',
    titleTh: 'กริยาเชื่อม (Linking Verbs: be, seem, become + ส่วนเติมเต็ม)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L07', 'F-M01-L01'],
    objectives: [
      {
        th: 'ระบุคำกริยาเชื่อม (Linking Verbs) ที่พบบ่อย เช่น be, seem, become, look, feel, taste, sound, smell ได้',
        en: 'Identify common linking verbs such as be, seem, become, and sensory verbs.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจความแตกต่างระหว่างกรรม (Object) หลังกริยาแสดงอาการ กับส่วนเติมเต็มประธาน (Subject Complement) หลัง Linking Verb',
        en: 'Distinguish direct objects from subject complements (AdjP or NP) following linking verbs.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้คำคุณศัพท์ (Adjective) แทนคำกริยาวิเศษณ์ (Adverb) หลัง Linking Verb ได้ถูกต้อง',
        en: 'Use adjectives rather than adverbs as subject complements after linking verbs.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาเชื่อม (Linking Verb หรือ Copular Verb) คือกริยาที่ไม่ได้แสดงการกระทำต่อกรรม แต่ทำหน้าที่เชื่อมประธานเข้ากับส่วนเติมเต็มประธาน (Subject Complement) เพื่อบอกสถานะ คุณสมบัติ หรือการเปลี่ยนแปลงของประธาน ได้แก่ be, seem, become, appear และกริยาประสาทสัมผัส เช่น look, feel, smell, taste, sound',
      en: 'A linking (copular) verb connects the subject to a subject complement (an adjective or noun phrase) that describes or identifies the subject, rather than taking an object. Common examples include be, seem, become, and sensory verbs (look, feel, taste, sound, smell).',
    },
    concepts: [
      {
        headingTh: '1. Linking Verb ทำหน้าที่เหมือนเครื่องหมายเท่ากับ (=)',
        explanationTh: 'หลัง Transitive Verb จะเป็นกรรม (คนละสิ่งกับประธาน เช่น She ate an apple: She ≠ apple) แต่หลัง Linking Verb จะเป็น Subject Complement (SC) ที่อธิบายตัวประธานเอง เช่น "She is happy" (She = happy) หรือ "He became a doctor" (He = a doctor)',
        whyItMattersTh: 'ช่วยให้เข้าใจว่าทำไมคำนามหรือคุณศัพท์หลัง be/seem/become จึงไม่ใช่กรรม และทำเป็น Passive Voice ไม่ได้',
      },
      {
        headingTh: '2. หลัง Linking Verb ต้องใช้ Adjective ไม่ใช่ Adverb',
        explanationTh: 'เพราะส่วนเติมเต็มขยาย "ประธาน" (คำนาม/สรรพนาม) ไม่ได้ขยายการกระทำ คำที่ตามหลัง Linking Verb จึงต้องเป็น Adjective (เช่น You look tired, The soup tastes delicious) ไม่ใช่ Adverb (*look tiredly, *tastes deliciously) ยกเว้นเมื่อกริยานั้นใช้ในความหมาย "กระทำ" เช่น He tasted the soup carefully.',
        whyItMattersTh: 'เป็นจุดออกสอบที่พบบ่อยมาก คือการเลือก Adjective vs Adverb หลัง look, feel, smell, taste, sound, become, seem',
      },
    ],
    rules: [
      {
        ruleTh: 'หลัง Linking Verb (be, seem, become, look, feel, taste, sound, smell) ใช้ Adjective (AdjP) หรือ Noun Phrase (NP) เป็นส่วนเติมเต็มประธาน (SC) ห้ามใช้ Adverb ขยายตัวประธาน',
        scopeTh: 'ใช้เมื่อกริยาทำหน้าที่เชื่อมบอกสภาพหรือคุณสมบัติของประธาน',
      },
      {
        ruleTh: 'วิธีทดสอบ Linking Verb: ลองแทนที่กริยานั้นด้วย is/am/are หรือ was/were ถ้าประโยคยังคงความหมายเดิมในเชิงสภาพ แสดงว่าเป็น Linking Verb (เช่น The cake smells good ≈ The cake is good)',
        scopeTh: 'ใช้แยกกริยาประสาทสัมผัสที่ทำหน้าที่ Linking vs Action',
      },
    ],
    patterns: [
      {
        formula: 'S + Linking Verb + AdjP / NP (SC)',
        symbols: [
          { symbol: 'S', meaningTh: 'ประธาน' },
          { symbol: 'Linking Verb', meaningTh: 'be, seem, become, look, feel, taste, sound, smell' },
          { symbol: 'AdjP / NP (SC)', meaningTh: 'ส่วนเติมเต็มประธาน (คุณศัพท์หรือนามวลี)' },
        ],
        usageNoteTh: 'กริยาอย่าง seem และ look มักตามด้วย AdjP (She seems tired) ส่วน become และ be ตามด้วยได้ทั้ง AdjP และ NP (He became a teacher / He became famous)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The students are very excited.',
        translationTh: 'นักเรียนรู้สึกตื่นเต้นมาก',
        analysisTh: 'are เป็น Linking Verb เชื่อมประธาน The students กับ AdjP (very excited) ที่ทำหน้าที่ SC',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb (be)' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M', noteTh: 'คำวิเศษณ์บอกระดับ' },
          { text: 'excited', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She became a skilled engineer.',
        translationTh: 'เธอกลายเป็นวิศวกรที่มีฝีมือ',
        analysisTh: 'became เป็น Linking Verb เชื่อม She กับนามวลี a skilled engineer (SC)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'became', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb (become)' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'skilled', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'engineer', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'SC', noteTh: 'นามส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Your idea sounds wonderful.',
        translationTh: 'ความคิดของคุณฟังดูยอดเยี่ยมมาก',
        analysisTh: 'sounds เป็น Linking Verb จึงตามด้วย Adjective (wonderful) ไม่ใช่ Adverb (wonderfully)',
        tokens: [
          { text: 'Your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'idea', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'sounds', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb (sound)' },
          { text: 'wonderful', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'คุณศัพท์ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The weather seems colder today.',
        translationTh: 'อากาศดูเหมือนจะหนาวขึ้นในวันนี้',
        analysisTh: 'seems เชื่อม The weather เข้ากับคุณศัพท์ขั้นกว่า colder',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'weather', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'seems', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb (seem)' },
          { text: 'colder', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'คุณศัพท์ขั้นกว่า (SC)' },
          { text: 'today', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'เวลา' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The soup smells delicious, so the chef tasted it carefully.',
        translationTh: 'ซุปมีกลิ่นหอมอร่อย เชฟจึงชิมมันอย่างระมัดระวัง',
        analysisTh: 'smells ในอนุประโยคแรกเป็น Linking Verb (ตามด้วย Adj delicious) ส่วน tasted ในอนุประโยคหลังเป็น Action Verb (มีกรรม it และขยายด้วย Adv carefully)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'soup', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'smells', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'delicious', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'คุณศัพท์ส่วนเติมเต็ม' },
          { text: 'so', wordClass: 'Conj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'คำสันธาน' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'chef', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'tasted', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Action Verb (ชิม)' },
          { text: 'it', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'carefully', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์ขยาย tasted' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยค Linking Verb + Subject Complement',
      sentence: 'Your idea sounds wonderful.',
      translationTh: 'ความคิดของคุณฟังดูยอดเยี่ยมมาก',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det Your] [N idea]] [VP [V sounds] [AdjP [Adj wonderful]]]]',
    },
    comparisons: [
      {
        structureA: 'Sensory Verb as Linking Verb (S + V + Adj)',
        structureB: 'Sensory Verb as Action Verb (S + V + O + Adv)',
        differenceTh: 'เมื่อใช้เป็น Linking Verb จะบอกลักษณะของประธาน (ใช้ Adjective เช่น He looks angry) แต่เมื่อใช้เป็น Action Verb จะหมายถึงการกระทำของประธาน (ใช้ Adverb เช่น He looked at me angrily)',
        exampleA: 'The flowers smell sweet.',
        exampleB: 'She smelled the flowers happily.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำว่า "well" หลัง feel / look ในความหมาย "สุขภาพดี" ทำหน้าที่เป็น Adjective',
        detailTh: 'ปกติ well เป็น Adverb ของ good แต่เมื่อใช้กับสุขภาพหลัง feel, look, be (เช่น I feel well = ฉันสบายดี) คำว่า well มีสถานะเป็น Adjective ไม่ใช่ Adverb',
        example: 'She looks very well after her vacation.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'This mango tastes sweetly.',
        corrected: 'This mango tastes sweet.',
        whyTh: 'taste ในความหมาย "มีรสชาติ" เป็น Linking Verb ต้องตามด้วย Adjective (sweet) ไม่ใช่ Adverb (sweetly)',
      },
      {
        incorrect: 'He became angrily when he heard the news.',
        corrected: 'He became angry when he heard the news.',
        whyTh: 'become เป็น Linking Verb จึงต้องใช้ Adjective (angry) เพื่อบอกสภาพของประธาน',
      },
      {
        incorrect: 'The music sounds nicely.',
        corrected: 'The music sounds nice.',
        whyTh: 'sound (ฟังดู) เป็น Linking Verb ใช้ Adjective (nice) ไม่ใช่ nicely',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "You look ____ today. Did you sleep well?"',
        options: [
          { id: 'A', text: 'tired' },
          { id: 'B', text: 'tiredly' },
          { id: 'C', text: 'tire' },
          { id: 'D', text: 'tiringly' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'look (ดูเหมือน) เป็น Linking Verb จึงตามด้วย Adjective คือ tired',
        hints: ['หลัง Linking Verb ใช้ Adjective ไม่ใช่ Adverb (-ly)'],
      },
      {
        promptTh: 'เติมคำคุณศัพท์ที่ถูกต้อง: "This curry smells ____ (delicious / deliciously)."',
        acceptedAnswers: ['delicious'],
        explanationTh: 'smells เชื่อม This curry กับคุณสมบัติของมัน จึงใช้ Adjective (delicious)',
        hints: ['เลือกคำที่ไม่ลงท้ายด้วย -ly'],
      },
      {
        promptTh: 'ข้อใดเป็น Linking Verb ในประโยค "The sky grew dark before the storm."?',
        options: [
          { id: 'A', text: 'sky' },
          { id: 'B', text: 'grew' },
          { id: 'C', text: 'dark' },
          { id: 'D', text: 'storm' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'grew (กลายเป็น) เชื่อมประธาน The sky กับ Adjective dark',
        hints: ['มองหากริยาที่แทนที่ด้วย became หรือ was ได้'],
      },
      {
        promptTh: 'ในประโยค "My brother became a pilot." คำว่า "a pilot" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'กรรมตรง (Direct Object)' },
          { id: 'B', text: 'ส่วนเติมเต็มประธาน (Subject Complement)' },
          { id: 'C', text: 'ส่วนขยายเวลา (Adverbial)' },
          { id: 'D', text: 'กริยาหลัก' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง Linking Verb (became) นามวลี a pilot บอกสถานะของประธาน My brother จึงเป็น Subject Complement',
        hints: ['My brother = a pilot'],
      },
      {
        promptTh: 'เลือกประโยคที่ใช้ Linking Verb ถูกต้อง:',
        options: [
          { id: 'A', text: 'The plan seems good.' },
          { id: 'B', text: 'The plan seems well.' },
          { id: 'C', text: 'The plan seems goodly.' },
          { id: 'D', text: 'The plan seems nicely.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'seems ตามด้วย Adjective (good) ถูกต้อง',
        hints: ['ใช้ Adjective ปกติ ไม่ใช่ Adverb'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "That story sounds ____."',
        options: [
          { id: 'A', text: 'strangely' },
          { id: 'B', text: 'strange' },
          { id: 'C', text: 'strangeness' },
          { id: 'D', text: 'strangerly' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'sounds เป็น Linking Verb ตามด้วย Adjective (strange)',
      },
      {
        promptTh: 'ประโยคใดใช้คำว่า "look" เป็น Action Verb (ไม่ใช่ Linking Verb)?',
        options: [
          { id: 'A', text: 'She looks happy in that photo.' },
          { id: 'B', text: 'The room looks clean and bright.' },
          { id: 'C', text: 'He looked carefully at the map.' },
          { id: 'D', text: 'You look pale today.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'looked at the map หมายถึงการกระทำ (มองดูแผนที่) จึงขยายด้วย Adverb carefully',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "The milk turned sourly in the heat." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['sour'],
        explanationTh: 'turn (เปลี่ยนสภาพเป็น) เป็น Linking Verb ต้องใช้ Adjective คือ sour',
      },
      {
        promptTh: 'ข้อใดใช้กริยาเชื่อม (Linking Verb) ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'I feel nervous before the exam.' },
          { id: 'B', text: 'The silk scarf feels soft.' },
          { id: 'C', text: 'The soup tastes salty.' },
          { id: 'D', text: 'She became famously after the movie.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'หลัง became ต้องใช้ Adjective (famous) ไม่ใช่ Adverb (famously)',
      },
      {
        promptTh: 'เติมคำที่เหมาะสม: "He remained ____ (calm / calmly) during the emergency."',
        acceptedAnswers: ['calm'],
        explanationTh: 'remain (ยังคงอยู่ในสภาพ) เป็น Linking Verb จึงใช้ Adjective (calm)',
      },
      {
        promptTh: 'ข้อใดมีโครงสร้าง S + Linking Verb + NP (SC)?',
        options: [
          { id: 'A', text: 'Nida bought a new camera.' },
          { id: 'B', text: 'Nida is a talented photographer.' },
          { id: 'C', text: 'Nida took photos in the park.' },
          { id: 'D', text: 'Nida smiled warmly at us.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'is เป็น Linking Verb และ a talented photographer เป็น NP ที่ระบุตัวตนของ Nida',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Adjective หลัง Linking Verb ได้ถูกต้องทุกประโยค?',
        options: [
          { id: 'A', text: 'The food smells great, and it tastes delicious.' },
          { id: 'B', text: 'The food smells greatly, and it tastes deliciously.' },
          { id: 'C', text: 'The food smells great, and it tastes deliciously.' },
          { id: 'D', text: 'The food smells greatly, and it tastes delicious.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้ง smells และ tastes ในประโยคนี้เป็น Linking Verb จึงใช้ Adjective (great, delicious) ทั้งคู่',
        distractorExplanations: {
          B: 'ใช้ Adverb (-ly) หลัง Linking Verb ทั้งสองจุดไม่ได้',
          C: 'deliciously เป็น Adverb',
          D: 'greatly เป็น Adverb',
        },
      },
      {
        promptTh: 'ข้อใดแยกการใช้ "taste" แบบ Linking Verb กับ Action Verb ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The cake tastes sweet. / She tasted the cake carefully.' },
          { id: 'B', text: 'The cake tastes sweetly. / She tasted the cake careful.' },
          { id: 'C', text: 'The cake tastes sweet. / She tasted the cake careful.' },
          { id: 'D', text: 'The cake tastes sweetly. / She tasted the cake carefully.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'tastes sweet (Linking + Adj) และ tasted ... carefully (Action + Adv) ถูกต้องทั้งคู่',
        distractorExplanations: {
          B: 'สลับใช้ Adv กับ Adj ผิดทั้งสองประโยค',
          C: 'Action Verb ต้องขยายด้วย Adverb (carefully)',
          D: 'Linking Verb ต้องตามด้วย Adjective (sweet)',
        },
      },
      {
        promptTh: 'ในประโยคใดที่คำว่า "grew" ทำหน้าที่เป็น Linking Verb?',
        options: [
          { id: 'A', text: 'Grandma grew tomatoes in her backyard.' },
          { id: 'B', text: 'The audience grew quiet as the show began.' },
          { id: 'C', text: 'The bamboo grew two meters in a month.' },
          { id: 'D', text: 'We grew our own herbs last year.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'grew quiet แปลว่า "เงียบลง/กลายเป็นเงียบ" แทนที่ด้วย became quiet ได้',
        distractorExplanations: {
          A: 'grew tomatoes = ปลูกมะเขือเทศ (Vt)',
          C: 'grew = เจริญเติบโต (Vi)',
          D: 'grew herbs = ปลูกสมุนไพร (Vt)',
        },
      },
      {
        promptTh: 'ข้อใดไม่ใช่ Linking Verb ในประโยคที่กำหนด?',
        options: [
          { id: 'A', text: 'He seems very confident.' },
          { id: 'B', text: 'They became close friends.' },
          { id: 'C', text: 'She stayed calm under pressure.' },
          { id: 'D', text: 'He kicked the ball hard.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'kicked เป็น Action / Transitive Verb ที่มีกรรมคือ the ball',
        distractorExplanations: {
          A: 'seems + Adj เป็น Linking Verb',
          B: 'became + NP เป็น Linking Verb',
          C: 'stayed + Adj เป็น Linking Verb',
        },
      },
      {
        promptTh: 'ข้อใดผิดหลักการใช้ Linking Verb?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'The coffee smells fresh.' },
          { id: 'B', text: 'Your voice sounds tired.' },
          { id: 'C', text: 'Everything appears normally today.' },
          { id: 'D', text: 'She felt sad about the result.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'appears (ดูเหมือนว่า) เป็น Linking Verb ต้องใช้ Adjective คือ normal ไม่ใช่ normally',
        distractorExplanations: {
          A: 'smells + fresh (Adj) ถูกต้อง',
          B: 'sounds + tired (Adj) ถูกต้อง',
          D: 'felt + sad (Adj) ถูกต้อง',
        },
      },
      {
        promptTh: 'คำว่า "well" ในประโยคใดทำหน้าที่เป็น Adjective หลัง Linking Verb?',
        options: [
          { id: 'A', text: 'She plays the piano very well.' },
          { id: 'B', text: 'I do not feel well today.' },
          { id: 'C', text: 'He spoke English well.' },
          { id: 'D', text: 'They worked well together.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง feel ในความหมาย "สบายดี/ไม่สบาย" คำว่า well เป็น Adjective บอกสภาพสุขภาพ',
        distractorExplanations: {
          A: 'well ขยายกริยา plays (Adverb)',
          C: 'well ขยายกริยา spoke (Adverb)',
          D: 'well ขยายกริยา worked (Adverb)',
        },
      },
    ],
    summary: [
      'Linking Verbs (be, seem, become, look, feel, smell, taste, sound) เชื่อมประธานเข้ากับส่วนเติมเต็ม (SC) ไม่ได้ส่งการกระทำไปยังกรรม',
      'หลัง Linking Verb ต้องใช้ Adjective (AdjP) หรือ Noun Phrase (NP) ห้ามใช้ Adverb (-ly)',
      'กริยาประสาทสัมผัส (look, taste, smell, feel) เป็นได้ทั้ง Linking Verb (+ Adj) และ Action Verb (+ Adv/O)',
    ],
    summaryEn: 'Linking verbs connect the subject to an adjective or noun phrase subject complement, never an adverb.',
    relatedLessons: ['F-M06-L07', 'F-M06-L09', 'F-M03-L01'],
    nextLessonId: 'F-M06-L09',
  }),

  // =========================================================================
  // F-M06-L09: Action and Stative Verbs
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L09',
    titleEn: 'Action and Stative Verbs',
    titleTh: 'กริยาแสดงการกระทำและกริยาแสดงสภาวะ (Action & Stative Verbs)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L04', 'F-M06-L08'],
    objectives: [
      {
        th: 'แยกแยะกริยาแสดงการกระทำ (Action/Dynamic Verbs เช่น run, study) กับกริยาแสดงสภาวะ (Stative Verbs เช่น know, love, own) ได้',
        en: 'Distinguish action (dynamic) verbs from stative verbs.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายเหตุผลที่ Stative Verbs โดยทั่วไปไม่ใช้ในรูป Continuous (-ing) พร้อมข้อยกเว้นที่เปลี่ยนความหมายได้ (เช่น think, have, see)',
        en: 'Explain why stative verbs generally resist progressive (-ing) forms and identify meaning-dependent exceptions.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้รูป Simple หรือ Continuous ให้เหมาะสมกับความหมายของกริยาในบริบทจริงได้ถูกต้อง',
        en: 'Choose accurately between simple and progressive forms based on dynamic vs. stative verb meanings.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาแสดงการกระทำ (Action / Dynamic Verbs) คือกริยาที่บอกกิจกรรมที่เริ่มและหยุดได้ เช่น run, eat, study จึงใช้ในรูป Continuous (-ing) ได้ ส่วนกริยาแสดงสภาวะ (Stative Verbs) คือกริยาที่บอกความรู้สึก ความคิด การรับรู้ หรือความเป็นเจ้าของ เช่น know, like, believe, own ซึ่งโดยปกติไม่ใช้ในรูป Continuous ยกเว้นเมื่อเปลี่ยนความหมายเป็นการกระทำชั่วคราว (เช่น I am thinking about it)',
      en: 'Action (dynamic) verbs describe activities or processes that can take progressive (-ing) forms (e.g., run, study), whereas stative verbs describe states of mind, emotion, possession, or perception (e.g., know, love, own) that normally avoid progressive forms unless shifted to an active meaning.',
    },
    concepts: [
      {
        headingTh: '1. กริยาแสดงการกระทำ (Action) vs กริยาแสดงสภาวะ (Stative)',
        explanationTh: 'Action Verbs แสดงการเคลื่อนไหวหรือกระบวนการที่กำลังดำเนินอยู่ได้ (เช่น She is running, They are studying) ส่วน Stative Verbs แสดงสภาวะที่คงอยู่ต่อเนื่องโดยไม่ได้ "ลงมือทำ" ได้แก่ (1) ความคิด/ความรู้: know, understand, believe, remember (2) อารมณ์/ความชอบ: love, hate, want, need, prefer (3) ความเป็นเจ้าของ: have, own, belong (4) การรับรู้: see, hear, smell จึงมักใช้ในรูป Simple (เช่น I know him ไม่ใช่ *I am knowing him)',
        whyItMattersTh: 'ผู้เรียนมักแปลตรงจากภาษาไทยว่า "ฉันกำลังต้องการ..." เป็น *I am wanting... หรือ "ฉันกำลังรู้..." เป็น *I am knowing... ซึ่งผิดธรรมชาติของภาษาอังกฤษ',
      },
      {
        headingTh: '2. ข้อยกเว้นขึ้นกับความหมาย (Meaning-Dependent Exceptions)',
        explanationTh: 'Stative Verbs บางคำใช้รูป Continuous (-ing) ได้เมื่อความหมายเปลี่ยนจาก "สภาวะ" เป็น "การกระทำชั่วคราว": (1) think: I think it’s good (ความคิดเห็น = Stative) vs I am thinking about my future (กำลังครุ่นคิด = Action) (2) have: I have a car (ครอบครอง = Stative) vs We are having lunch (กำลังกิน/ทำกิจกรรม = Action) (3) see: I see a bird (มองเห็น = Stative) vs I am seeing the doctor (กำลังไปพบ/นัด = Action)',
        whyItMattersTh: 'ช่วยให้เข้าใจว่ากฎไม่ใช้ -ing กับ Stative Verbs ขึ้นอยู่กับ "ความหมายที่ใช้ในประโยคนั้น" ไม่ใช่จำตัวคำแบบตายตัว',
      },
    ],
    rules: [
      {
        ruleTh: 'Stative Verbs ที่บอกสภาวะทางความคิด (know, understand, believe), ความต้องการ (want, need) และความเป็นเจ้าของ (own, belong) ไม่ใช้ในรูป Continuous (-ing)',
        scopeTh: 'ใช้ในรูป Simple (Present Simple / Past Simple / Present Perfect) เท่านั้น',
      },
      {
        ruleTh: 'คำอย่าง think, have, see, taste, look ใช้รูป -ing ได้เฉพาะเมื่อสื่อความหมายถึง "การกระทำหรือกิจกรรมที่กำลังเกิดขึ้น"',
        scopeTh: 'ใช้เมื่อบริบทแสดงถึงกิจกรรมชั่วคราว ไม่ใช่สภาวะถาวรหรือความเห็น',
      },
    ],
    patterns: [
      {
        formula: 'Stative meaning: S + V (Simple)  |  Active meaning: S + be + V-ing',
        symbols: [
          { symbol: 'V (Simple)', meaningTh: 'รูป Simple เช่น know, have (มี), think (คิดว่า)' },
          { symbol: 'be + V-ing', meaningTh: 'รูป Continuous เมื่อเป็นการกระทำ เช่น is having dinner, is thinking about' },
        ],
        usageNoteTh: 'ตรวจสอบเสมอว่าประโยคกำลังพูดถึง "สภาวะ/ความเห็น" หรือ "กิจกรรมที่กำลังทำ"',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The children are running in the field.',
        translationTh: 'เด็ก ๆ กำลังวิ่งอยู่ในสนาม',
        analysisTh: 'run เป็น Action Verb จึงใช้ในรูป Continuous (are running) ได้อย่างเป็นธรรมชาติ',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'children', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Progressive' },
          { text: 'running', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Action Verb (V-ing)' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'field', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'สถานที่' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I know the answer to this question.',
        translationTh: 'ฉันรู้คำตอบของคำถามข้อนี้',
        analysisTh: 'know เป็น Stative Verb แสดงความรู้ จึงใช้รูป Present Simple (know) ไม่ใช้ *am knowing',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'know', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Stative Verb' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'answer', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'this', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำกำหนดนาม' },
          { text: 'question', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'คำนาม' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She thinks English is easy, so she is thinking about studying abroad.',
        translationTh: 'เธอคิดว่าภาษาอังกฤษง่าย เธอจึงกำลังครุ่นคิดเรื่องไปเรียนต่อต่างประเทศ',
        analysisTh: 'thinks แรกเป็น Stative (ความเห็น = คิดว่า) ส่วน is thinking หลังเป็น Action (กิจกรรมในหัว = กำลังครุ่นคิด)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'thinks', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Stative (ความเห็น)' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยค' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'easy', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็ม' },
          { text: 'so', wordClass: 'Conj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'สันธาน' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'thinking', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Action (กำลังครุ่นคิด)' },
          { text: 'about', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'studying', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O', noteTh: 'Gerund หลัง about' },
          { text: 'abroad', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์สถานที่' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They are having lunch together right now.',
        translationTh: 'พวกเขากำลังทานอาหารกลางวันด้วยกันอยู่ตอนนี้',
        analysisTh: 'have ในความหมาย "ทาน/ดื่ม/จัดงาน" เป็น Action Verb จึงใช้ are having ได้',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Progressive' },
          { text: 'having', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Action Verb (รับประทาน)' },
          { text: 'lunch', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'together', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์' },
          { text: 'right', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'คำขยาย now' },
          { text: 'now', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'เวลา' },
        ],
      },
      {
        level: 'hard',
        sentence: 'This bag belongs to Malee, and she wants it back.',
        translationTh: 'กระเป๋าใบนี้เป็นของมาลี และเธอต้องการมันคืน',
        analysisTh: 'ทั้ง belong (ความเป็นเจ้าของ) และ want (ความต้องการ) เป็น Stative Verbs แท้ จึงใช้ในรูป Present Simple เท่านั้น',
        tokens: [
          { text: 'This', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'bag', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'belongs', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Stative Verb' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'Malee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'Proper Noun' },
          { text: 'and', wordClass: 'Conj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'สันธาน' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'wants', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Stative Verb' },
          { text: 'it', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'back', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Stative Verb',
      sentence: 'I know the answer to this question.',
      translationTh: 'ฉันรู้คำตอบของคำถามข้อนี้',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron I]] [VP [V know] [NP [Det the] [N answer] [PP [P to] [NP [Det this] [N question]]]]]]',
    },
    comparisons: [
      {
        structureA: 'Stative Use (I have two dogs)',
        structureB: 'Active Use (I am having dinner)',
        differenceTh: 'have ที่แปลว่า "มี/ครอบครอง" เป็นสภาวะคงที่ จึงไม่ใช้ *am having ส่วน have ที่แปลว่า "กิน/ดื่ม/อาบน้ำ/จัดงาน" เป็นกิจกรรม จึงใช้รูป Continuous (am having) ได้',
        exampleA: 'She has a blue bicycle.',
        exampleB: 'She is having a great time at the party.',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ be + being + Adjective เพื่อบอกพฤติกรรมชั่วคราว',
        detailTh: 'ปกติ be เป็น Stative (He is polite = นิสัยสุภาพ) แต่ถ้าใช้ He is being polite today จะหมายถึง "วันนี้เขาทำตัวสุภาพผิดปกติ/ชั่วคราว"',
        example: 'You are being very patient today.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I am knowing the truth now.',
        corrected: 'I know the truth now.',
        whyTh: 'know เป็น Stative Verb ไม่ใช้ในรูป Continuous (-ing) แม้จะมีคำว่า now',
      },
      {
        incorrect: 'She is wanting to buy a new phone.',
        corrected: 'She wants to buy a new phone.',
        whyTh: 'want แสดงความต้องการ (Stative) ใช้ Present Simple (wants) ไม่ใช้ is wanting',
      },
      {
        incorrect: 'This car is belonging to my uncle.',
        corrected: 'This car belongs to my uncle.',
        whyTh: 'belong แสดงความเป็นเจ้าของ (Stative) ใช้ belongs ไม่ใช้ is belonging',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำกริยาใดเป็น Stative Verb ทั้งหมด?',
        options: [
          { id: 'A', text: 'run, jump, swim' },
          { id: 'B', text: 'know, believe, own' },
          { id: 'C', text: 'write, cook, study' },
          { id: 'D', text: 'sing, dance, play' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'know, believe, own ต่างแสดงสภาวะทางความคิดและความเป็นเจ้าของ',
        hints: ['เลือกคำที่ไม่ใช่การออกแรงกระทำ'],
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง:',
        options: [
          { id: 'A', text: 'I am understanding the lesson now.' },
          { id: 'B', text: 'I understand the lesson now.' },
          { id: 'C', text: 'I understanding the lesson now.' },
          { id: 'D', text: 'I am understand the lesson now.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'understand เป็น Stative Verb จึงใช้ Present Simple (understand)',
        hints: ['understand เป็นกริยาแสดงความเข้าใจ (Stative)'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้องของคำว่า "think": "Be quiet! I ____ (think) about a math problem."',
        acceptedAnswers: ['am thinking'],
        explanationTh: 'ในบริบทนี้หมายถึง "กำลังครุ่นคิด" (Action) จึงใช้ am thinking ได้',
        hints: ['ใช้รูป Present Continuous เพราะกำลังใช้ความคิดแก้โจทย์อยู่'],
      },
      {
        promptTh: 'ประโยคใดใช้คำว่า "have" ในความหมาย Action Verb?',
        options: [
          { id: 'A', text: 'She has long black hair.' },
          { id: 'B', text: 'They have a big house.' },
          { id: 'C', text: 'We are having breakfast now.' },
          { id: 'D', text: 'He has two brothers.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'having breakfast หมายถึง "กำลังกินอาหารเช้า" ซึ่งเป็นกิจกรรม (Action)',
        hints: ['เลือกข้อที่ have ไม่ได้แปลว่า "มี/ครอบครอง"'],
      },
      {
        promptTh: 'แก้คำที่ผิด: "He is liking chocolate ice cream." (พิมพ์เฉพาะคำกริยาที่ถูกต้อง)',
        acceptedAnswers: ['likes'],
        explanationTh: 'like เป็น Stative Verb ใช้ likes ไม่ใช้ is liking',
        hints: ['เปลี่ยนเป็น Present Simple เอกพจน์บุรุษที่ 3'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "____ you ____ what I mean?"',
        options: [
          { id: 'A', text: 'Are / understanding' },
          { id: 'B', text: 'Do / understand' },
          { id: 'C', text: 'Are / understand' },
          { id: 'D', text: 'Do / understanding' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'understand เป็น Stative Verb ใช้ Do you understand... ในรูป Simple',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "She ____ (need) some help with her homework right now."',
        acceptedAnswers: ['needs'],
        explanationTh: 'need เป็น Stative Verb แม้มี right now ก็ยังใช้ Present Simple (needs)',
      },
      {
        promptTh: 'ประโยคใดใช้รูป Continuous กับ Stative Verb ได้ถูกต้องตามความหมาย?',
        options: [
          { id: 'A', text: 'I am knowing his phone number.' },
          { id: 'B', text: 'She is seeing her dentist at 3 p.m.' },
          { id: 'C', text: 'This book is belonging to me.' },
          { id: 'D', text: 'They are believing the story.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'is seeing ในความหมาย "มีนัดพบ/ไปหา" เป็น Action จึงใช้ -ing ได้',
      },
      {
        promptTh: 'ประโยคใดผิดหลักการใช้ Stative Verb?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'We are having a meeting at the moment.' },
          { id: 'B', text: 'He is thinking about changing his job.' },
          { id: 'C', text: 'I am remembering her name now.' },
          { id: 'D', text: 'They are playing badminton outside.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'remember เป็น Stative Verb ใช้ I remember ไม่ใช้ *I am remembering',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "I ____ (think) that this movie is fantastic."',
        acceptedAnswers: ['think'],
        explanationTh: 'think ในความหมาย "มีความเห็นว่า" เป็น Stative ใช้รูป Simple (think)',
      },
      {
        promptTh: 'ข้อใดใช้ "taste" ในความหมาย Action Verb?',
        options: [
          { id: 'A', text: 'This lemonade tastes too sour.' },
          { id: 'B', text: 'The chef is tasting the sauce now.' },
          { id: 'C', text: 'Sweet food tastes good.' },
          { id: 'D', text: 'The soup tasted salty yesterday.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'is tasting หมายถึงเชฟกำลังลงมือชิมซอส (Action)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้รูป Simple และ Continuous ได้ถูกต้องตามประเภทของกริยา?',
        options: [
          { id: 'A', text: 'I am loving this song, and I listen to it every day.' },
          { id: 'B', text: 'I love this song, and I am listening to it right now.' },
          { id: 'C', text: 'I am knowing this song, and I listen to it now.' },
          { id: 'D', text: 'I love this song, and I am hear it now.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'love (Stative) ใช้ Simple และ listen (Action) ใช้ Continuous (am listening) ได้ถูกต้อง',
        distractorExplanations: {
          A: 'love ในไวยากรณ์มาตรฐานเป็น Stative ไม่ใช้ am loving',
          C: 'know ใช้ am knowing ไม่ได้',
          D: 'am hear ผิดโครงสร้างและ hear เป็น Stative',
        },
      },
      {
        promptTh: 'ข้อใดแสดงความต่างระหว่างความหมาย Stative กับ Action ของคำว่า "think" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I think you are right. / I am thinking about my holiday.' },
          { id: 'B', text: 'I am thinking you are right. / I think about my holiday now.' },
          { id: 'C', text: 'Both meanings require Present Continuous.' },
          { id: 'D', text: 'Both meanings forbid Present Continuous.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'think (คิดว่า/ความเห็น) ใช้ Simple ส่วน am thinking about (กำลังครุ่นคิด) ใช้ Continuous',
        distractorExplanations: {
          B: 'สลับการใช้งานผิด',
          C: 'ความเห็นใช้ Continuous ไม่ได้',
          D: 'การครุ่นคิดใช้ Continuous ได้',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She owns two apartments in Bangkok.' },
          { id: 'B', text: 'They are having a picnic in the park.' },
          { id: 'C', text: 'He is preferring tea to coffee.' },
          { id: 'D', text: 'I see a bright star in the sky.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'prefer เป็น Stative Verb ไม่ใช้ในรูป Continuous (ต้องเป็น He prefers tea to coffee)',
        distractorExplanations: {
          A: 'owns (Stative) ถูกต้อง',
          B: 'are having a picnic (Action) ถูกต้อง',
          D: 'see (Stative การมองเห็น) ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "have" ได้ถูกต้องทั้งสองประโยค?',
        options: [
          { id: 'A', text: 'He is having a new car. / We have dinner now.' },
          { id: 'B', text: 'He has a new car. / We are having dinner now.' },
          { id: 'C', text: 'He has a new car. / We are have dinner now.' },
          { id: 'D', text: 'He is have a new car. / We have dinner now.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'has a new car (ครอบครอง = Stative) และ are having dinner (ทานอาหาร = Action) ถูกต้อง',
        distractorExplanations: {
          A: 'ครอบครองรถใช้ is having ไม่ได้',
          C: 'are have ผิดโครงสร้าง',
          D: 'is have ผิดโครงสร้าง',
        },
      },
      {
        promptTh: 'ข้อใดใช้ "being" เพื่อบอกพฤติกรรมชั่วคราวได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Bangkok is being the capital of Thailand.' },
          { id: 'B', text: 'Tom is usually quiet, but today he is being very talkative.' },
          { id: 'C', text: 'She is being knowing all the answers.' },
          { id: 'D', text: 'The mountain is being very tall.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'is being talkative หมายถึงพฤติกรรมชั่วคราวเฉพาะวันนี้',
        distractorExplanations: {
          A: 'ข้อเท็จจริงถาวรใช้ is ไม่ใช่ is being',
          C: 'is being knowing ผิดโครงสร้าง',
          D: 'ความสูงของภูเขาเป็นสภาพถาวร ใช้ is',
        },
      },
      {
        promptTh: 'ข้อใดเติมคำในช่องว่างได้ถูกต้อง: "Do you ____ where the library is?"',
        options: [
          { id: 'A', text: 'knowing' },
          { id: 'B', text: 'knows' },
          { id: 'C', text: 'know' },
          { id: 'D', text: 'knew' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'know เป็น Stative Verb และอยู่หลัง Do จึงใช้รูปฐาน know',
        distractorExplanations: {
          A: 'know ไม่ใช้ -ing และหลัง Do ใช้ V1',
          B: 'หลัง Do ไม่เติม -s',
          D: 'หลัง Do ไม่ใช้ V2',
        },
      },
    ],
    summary: [
      'Action Verbs (run, study, eat) บอกการกระทำ จึงใช้ได้ทั้งรูป Simple และ Continuous (-ing)',
      'Stative Verbs (know, want, believe, own, belong) บอกสภาวะ จึงไม่ใช้ในรูป Continuous (-ing)',
      'ข้อยกเว้นขึ้นกับความหมาย: think, have, see, taste ใช้รูป -ing ได้เมื่อหมายถึงกิจกรรมหรือการกระทำชั่วคราว (เช่น I am thinking about it)',
    ],
    summaryEn: 'Action verbs take progressive forms, whereas stative verbs resist -ing unless used with an active, temporary meaning.',
    relatedLessons: ['F-M06-L04', 'F-M06-L08', 'F-M07-L02', 'F-M07-L03'],
    nextLessonId: 'F-M06-L10',
  }),

  // =========================================================================
  // F-M06-L10: Primary Auxiliary (be / do / have)
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L10',
    titleEn: 'Primary Auxiliaries: be, do, have',
    titleTh: 'กริยาช่วยหลัก (Primary Auxiliary: be / do / have)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L01', 'F-M06-L03', 'F-M06-L04', 'F-M06-L05'],
    objectives: [
      {
        th: 'ระบุกริยาช่วยหลัก 3 ตัว (be, do, have) และรูปผันตามประธาน/กาลของแต่ละตัวได้',
        en: 'Identify the three primary auxiliaries (be, do, have) and their inflected forms.',
        bloom: 'recognition',
      },
      {
        th: 'แยกหน้าที่ของ be, do, have เมื่อทำหน้าที่เป็น "กริยาช่วย" (Auxiliary) กับเมื่อทำหน้าที่เป็น "กริยาหลัก" (Main Verb) ได้',
        en: 'Distinguish auxiliary uses of be, do, and have from their main-verb uses.',
        bloom: 'understanding',
      },
      {
        th: 'จับคู่กริยาช่วย be, do, have กับรูปกริยาหลักที่ตามหลัง (V1, V-ing, V3) ได้อย่างถูกต้อง',
        en: 'Pair be, do, and have with the correct following verb form (V1, V-ing, or V3).',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาช่วยหลัก (Primary Auxiliaries) มี 3 คำคือ be, do, have ซึ่งผันรูปตามประธานและกาลได้ ใช้ช่วยกริยาหลักในการสร้าง Continuous (be + V-ing), Passive (be + V3), Perfect (have + V3) และคำถาม/ปฏิเสธ (do + V1) นอกจากนี้ทั้งสามคำยังสามารถทำหน้าที่เป็นกริยาหลักในประโยคได้ด้วย',
      en: 'The primary auxiliaries—be, do, and have—inflect for person and tense and combine with main verbs to form progressive (be + V-ing), passive (be + V3), perfect (have + V3), and questions/negatives (do + V1). Each can also function as a main verb.',
    },
    concepts: [
      {
        headingTh: '1. สูตรจับคู่กริยาช่วยกับรูปกริยาหลักที่ตามหลัง',
        explanationTh: 'กริยาช่วยแต่ละตัวบังคับรูปกริยาหลักที่ตามมาอย่างตายตัว: (1) do / does / did + V1 (ใช้สร้างคำถาม ปฏิเสธ และเน้นย้ำ) (2) have / has / had + V3 (สร้าง Perfect Tense) (3) be (is/am/are/was/were) + V-ing (สร้าง Continuous) หรือ + V3 (สร้าง Passive Voice)',
        whyItMattersTh: 'จำ 4 คู่นี้ได้แม่นยำ จะไม่สับสนอีกต่อไปว่าหลัง is/has/did ต้องใช้กริยาช่องไหน',
      },
      {
        headingTh: '2. กริยาช่วย (Auxiliary) vs กริยาหลัก (Main Verb)',
        explanationTh: 'be, do, have เป็นได้ทั้งสองบทบาท ถ้าอยู่หน้ากริยาตัวอื่นจะเป็น Auxiliary เช่น "She is studying" (is = Aux), "They have eaten" (have = Aux) แต่ถ้าอยู่ตัวเดียวเป็นกริยาแท้จะเป็น Main Verb เช่น "She is happy" (is = Main Verb), "I have a pen" (have = Main Verb), "He does his homework" (does = Main Verb)',
        whyItMattersTh: 'สำคัญมากตอนสร้างคำถามและปฏิเสธ เช่น "He has a car" (have เป็น Main Verb) จึงต้องใช้ do-support เป็น "Does he have a car?" ไม่ใช่ *"Has he a car?"',
      },
    ],
    rules: [
      {
        ruleTh: 'หลังกริยาช่วย do / does / did ต้องตามด้วย Base Form (V1) เสมอ',
        scopeTh: 'ใช้ในประโยคคำถาม ปฏิเสธ และเน้นย้ำใน Simple Tenses',
      },
      {
        ruleTh: 'หลังกริยาช่วย have / has / had (เมื่อเป็น Perfect) ต้องตามด้วย Past Participle (V3) เสมอ',
        scopeTh: 'ใช้ใน Perfect Tenses ทุกกาล',
      },
      {
        ruleTh: 'หลังกริยาช่วย be (is/am/are/was/were) ใช้ V-ing เมื่อประธานกระทำเอง (Progressive) และใช้ V3 เมื่อประธานถูกกระทำ (Passive)',
        scopeTh: 'ห้ามใช้ V1 หรือ V2 ตามหลังกริยา be เด็ดขาด',
      },
    ],
    patterns: [
      {
        formula: 'do/does/did + V1  |  have/has/had + V3  |  be + V-ing / V3',
        symbols: [
          { symbol: 'do/does/did', meaningTh: 'Primary Auxiliary สำหรับคำถาม/ปฏิเสธ' },
          { symbol: 'have/has/had', meaningTh: 'Primary Auxiliary สำหรับ Perfect' },
          { symbol: 'be', meaningTh: 'Primary Auxiliary สำหรับ Progressive (V-ing) หรือ Passive (V3)' },
        ],
        usageNoteTh: 'ในประโยคที่มีกริยาช่วยหลายตัว ให้เรียงตามลำดับ: Modal + have + be + V-ing/V3',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Do you like Thai food?',
        translationTh: 'คุณชอบอาหารไทยไหม',
        analysisTh: 'Do เป็น Primary Auxiliary ช่วยสร้างคำถาม โดยมี like (V1) เป็นกริยาหลัก',
        tokens: [
          { text: 'Do', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary (do)' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'like', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก V1' },
          { text: 'Thai', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'food', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She is writing a poem.',
        translationTh: 'เธอกำลังเขียนบทกวี',
        analysisTh: 'is เป็น Primary Auxiliary ช่วยสร้าง Present Continuous คู่กับ V-ing (writing)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary (be)' },
          { text: 'writing', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก V-ing' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'poem', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They have finished their science project.',
        translationTh: 'พวกเขาทำโครงงานวิทยาศาสตร์เสร็จแล้ว',
        analysisTh: 'have เป็น Primary Auxiliary ช่วยสร้าง Present Perfect คู่กับ V3 (finished)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary (have)' },
          { text: 'finished', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก V3' },
          { text: 'their', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'science', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun modifier' },
          { text: 'project', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The classroom was cleaned by the students.',
        translationTh: 'ห้องเรียนถูกทำความสะอาดโดยนักเรียน',
        analysisTh: 'was เป็น Primary Auxiliary (be) ที่ตามด้วย V3 (cleaned) เพื่อสร้าง Passive Voice',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'classroom', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานผู้ถูกกระทำ' },
          { text: 'was', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary (be Passive)' },
          { text: 'cleaned', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก V3' },
          { text: 'by', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'ผู้กระทำ' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Does he do his homework after dinner?',
        translationTh: 'เขาทำการบ้านหลังอาหารเย็นหรือเปล่า',
        analysisTh: 'Does ตัวแรกเป็น Primary Auxiliary สร้างคำถาม ส่วน do ตัวที่สองเป็น Main Verb (แปลว่า ทำ) ในรูป V1',
        tokens: [
          { text: 'Does', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary (do)' },
          { text: 'he', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'do', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก V1 (ทำ)' },
          { text: 'his', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'homework', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'after', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'dinner', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'เวลา' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Primary Auxiliary (have + V3)',
      sentence: 'They have finished their science project.',
      translationTh: 'พวกเขาทำโครงงานวิทยาศาสตร์เสร็จแล้ว',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron They]] [VP [Aux have] [V finished] [NP [Det their] [N science] [N project]]]]',
    },
    comparisons: [
      {
        structureA: 'Primary Auxiliary (be, do, have)',
        structureB: 'Modal Auxiliary (can, will, must)',
        differenceTh: 'Primary Auxiliaries ผันรูปตามประธานและกาลได้ (am/is/are/was/were, do/does/did, have/has/had) และใช้เป็นกริยาหลักได้ ส่วน Modal Auxiliaries ไม่ผันรูป ไม่เติม -s และเป็นกริยาหลักไม่ได้',
        exampleA: 'She has eaten. / She is happy.',
        exampleB: 'She can swim.',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ do / does / did ในประโยคบอกเล่าเพื่อเน้นย้ำ (Emphatic Do)',
        detailTh: 'ปกติประโยคบอกเล่าไม่ใช้ do/does/did แต่สามารถนำมาวางหน้า V1 เพื่อเน้นย้ำความจริงใจหรือแย้งความเข้าใจผิดได้ เช่น "I did lock the door!" (ฉันล็อกประตูจริง ๆ นะ)',
        example: 'She does want to join the club.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She is work at the hospital.',
        corrected: 'She works at the hospital. (หรือ She is working...)',
        whyTh: 'หลังกริยาช่วย is ห้ามใช้ V1 (work) ต้องใช้ V-ing (working) หรือตัด is ออก',
      },
      {
        incorrect: 'Did you finished the report?',
        corrected: 'Did you finish the report?',
        whyTh: 'หลังกริยาช่วย Did ต้องใช้ V1 (finish) ไม่ใช่ finished',
      },
      {
        incorrect: 'He has eat all the snacks.',
        corrected: 'He has eaten all the snacks.',
        whyTh: 'หลังกริยาช่วย has ต้องใช้ V3 (eaten) ไม่ใช่ V1 (eat)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกกริยาช่วยที่ถูกต้อง: "____ she lived in Chiang Mai for a long time?"',
        options: [
          { id: 'A', text: 'Is' },
          { id: 'B', text: 'Does' },
          { id: 'C', text: 'Has' },
          { id: 'D', text: 'Did' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'กริยาหลักคือ lived (V3) ในความหมาย Perfect จึงใช้กริยาช่วย Has',
        hints: ['ดูรูปกริยาหลัก lived และคำบอกระยะเวลา for a long time'],
      },
      {
        promptTh: 'เติมกริยาช่วยที่เหมาะสม: "They ____ not go to the beach yesterday."',
        acceptedAnswers: ['did'],
        explanationTh: 'yesterday เป็นอดีต และกริยาหลัก go อยู่ในรูป V1 จึงใช้ did',
        hints: ['รูปอดีตของ do/does คืออะไร'],
      },
      {
        promptTh: 'ในประโยค "I have two cats." คำว่า "have" ทำหน้าที่ใด?',
        options: [
          { id: 'A', text: 'Primary Auxiliary' },
          { id: 'B', text: 'Main Verb (กริยาหลัก)' },
          { id: 'C', text: 'Modal Auxiliary' },
          { id: 'D', text: 'Linking Verb' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'have อยู่ตัวเดียวและแปลว่า "มี/ครอบครอง" ไม่มี V3 ตามหลัง จึงเป็น Main Verb',
        hints: ['ดูว่ามีกริยาช่อง 3 ตามหลัง have หรือไม่'],
      },
      {
        promptTh: 'เลือกคำกริยาที่ถูกต้องหลังกริยาช่วย: "The letter was ____ this morning."',
        options: [
          { id: 'A', text: 'deliver' },
          { id: 'B', text: 'delivers' },
          { id: 'C', text: 'delivered' },
          { id: 'D', text: 'delivering' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'จดหมายถูกส่ง (Passive) หลัง was จึงใช้ V3 (delivered)',
        hints: ['จดหมายส่งตัวเองไม่ได้ ต้องใช้รูปถูกกระทำ'],
      },
      {
        promptTh: 'เติมกริยาช่วยที่ถูกต้อง: "Listen! Someone ____ knocking on the door."',
        acceptedAnswers: ['is'],
        explanationTh: 'Someone เป็นเอกพจน์ และมี V-ing (knocking) ตามหลัง จึงใช้ is',
        hints: ['Someone นับเป็นเอกพจน์ และกำลังเคาะประตูอยู่'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "What ____ your brother doing right now?"',
        options: [
          { id: 'A', text: 'does' },
          { id: 'B', text: 'is' },
          { id: 'C', text: 'has' },
          { id: 'D', text: 'did' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มี V-ing (doing) จึงต้องใช้กริยาช่วย be (is)',
      },
      {
        promptTh: 'ประโยคใดใช้ Primary Auxiliary ผิด?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Does Tom have a bicycle?' },
          { id: 'B', text: 'Has she finished her lunch?' },
          { id: 'C', text: 'Are you study English every day?' },
          { id: 'D', text: 'Did they see the movie?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง Are ใช้ V1 (study) ไม่ได้ ใน Present Simple คำถามต้องใช้ Do you study...',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: "I ____ never seen a whale in real life."',
        acceptedAnswers: ['have'],
        explanationTh: 'มี V3 (seen) จึงใช้กริยาช่วย Perfect (have)',
      },
      {
        promptTh: 'ในประโยคใดที่คำว่า "did" ทำหน้าที่เป็น Main Verb (ไม่ใช่ Auxiliary)?',
        options: [
          { id: 'A', text: 'Did you call me last night?' },
          { id: 'B', text: 'She did not like the soup.' },
          { id: 'C', text: 'He did a great job on the project.' },
          { id: 'D', text: 'Where did they go?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'He did a great job มี did เป็นกริยาแท้ตัวเดียวในประโยค (แปลว่า ทำ)',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "She doesn’t has enough time." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['have'],
        explanationTh: 'หลัง doesn’t กริยาหลักต้องกลับเป็น Base Form (have)',
      },
      {
        promptTh: 'ข้อใดใช้ Emphatic Do เพื่อเน้นย้ำได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I did locked the door!' },
          { id: 'B', text: 'I did lock the door!' },
          { id: 'C', text: 'She does likes music.' },
          { id: 'D', text: 'He do work hard.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Emphatic Do ใช้ do/does/did + V1 (lock)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดจับคู่ Primary Auxiliary กับรูปกริยาหลักได้ถูกต้องทุกคู่?',
        options: [
          { id: 'A', text: 'did + V1 / has + V3 / is + V-ing' },
          { id: 'B', text: 'did + V2 / has + V3 / is + V1' },
          { id: 'C', text: 'does + V-s / have + V2 / are + V-ing' },
          { id: 'D', text: 'did + V1 / has + V2 / was + V1' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'did + V1, has + V3 และ is + V-ing ถูกต้องทั้งหมด',
        distractorExplanations: {
          B: 'did + V2 และ is + V1 ผิด',
          C: 'does + V-s และ have + V2 ผิด',
          D: 'has + V2 และ was + V1 ผิด',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Primary Auxiliary ทั้งในประโยคคำถามและปฏิเสธได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Is he play tennis? / No, he isn’t.' },
          { id: 'B', text: 'Does he have a sister? / No, he doesn’t.' },
          { id: 'C', text: 'Did she went home? / No, she didn’t.' },
          { id: 'D', text: 'Have they saw it? / No, they haven’t.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'have ในความหมาย "มี" ใช้ Does + S + have และตอบ doesn’t ถูกต้อง',
        distractorExplanations: {
          A: 'Is he play ผิด (ต้องใช้ Does he play หรือ Is he playing)',
          C: 'Did she went ผิด (ต้องใช้ go)',
          D: 'Have they saw ผิด (ต้องใช้ seen)',
        },
      },
      {
        promptTh: 'ข้อใดที่ "be" ทำหน้าที่เป็น Primary Auxiliary (ไม่ใช่ Linking/Main Verb)?',
        options: [
          { id: 'A', text: 'The coffee is hot.' },
          { id: 'B', text: 'My father is a teacher.' },
          { id: 'C', text: 'The bridge was built in 2010.' },
          { id: 'D', text: 'They are in the garden.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'was อยู่หน้า V3 (built) เพื่อสร้าง Passive Voice จึงเป็น Primary Auxiliary',
        distractorExplanations: {
          A: 'is + Adj เป็น Linking Verb',
          B: 'is + NP เป็น Linking Verb',
          D: 'are + PP บอกสถานที่ เป็น Main/Linking Verb',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักการใช้ Primary Auxiliary?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'We have already eaten breakfast.' },
          { id: 'B', text: 'She is studying for her final exam.' },
          { id: 'C', text: 'Did you do your chores?' },
          { id: 'D', text: 'He was not went to work yesterday.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'was not went ผิด (Past Simple ปฏิเสธของ go ต้องใช้ did not go)',
        distractorExplanations: {
          A: 'have + V3 (eaten) ถูกต้อง',
          B: 'is + V-ing (studying) ถูกต้อง',
          C: 'Did (Aux) + do (V1 Main Verb) ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้โครงสร้างที่มี Primary Auxiliary มากกว่าหนึ่งตัวได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The room has been cleaned.' },
          { id: 'B', text: 'The room has been clean.' },
          { id: 'C', text: 'The room is been cleaned.' },
          { id: 'D', text: 'The room has being cleaned.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'has (Perfect Aux) + been (V3 ของ be / Passive Aux) + cleaned (V3) ถูกต้อง',
        distractorExplanations: {
          B: 'clean เป็น Adj/V1 ไม่ใช่ V3',
          C: 'is been ผิด (ต้องใช้ has been)',
          D: 'หลัง has ต้องใช้ been (V3) ไม่ใช่ being',
        },
      },
      {
        promptTh: 'ข้อใดเติมคำในช่องว่างได้ถูกต้อง: "____ they working on the project yesterday?"',
        options: [
          { id: 'A', text: 'Did' },
          { id: 'B', text: 'Were' },
          { id: 'C', text: 'Have' },
          { id: 'D', text: 'Do' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มี V-ing (working) และ yesterday (อดีต) ประธาน they จึงใช้ Were',
        distractorExplanations: {
          A: 'หลัง Did ต้องใช้ V1 ไม่ใช่ working',
          C: 'หลัง Have ต้องใช้ V3 หรือ been working',
          D: 'หลัง Do ต้องใช้ V1 และไม่ใช่อดีต',
        },
      },
    ],
    summary: [
      'Primary Auxiliaries มี 3 คำคือ be, do, have ซึ่งผันรูปตามประธานและกาลได้ และเป็น Main Verb ได้ด้วย',
      'สูตรจับคู่: do/does/did + V1 | have/has/had + V3 | be + V-ing (Progressive) หรือ be + V3 (Passive)',
      'เมื่อ have หรือ do เป็น Main Verb (เช่น I have a car) การตั้งคำถาม/ปฏิเสธต้องใช้ do-support (Do you have...?)',
    ],
    summaryEn: 'The primary auxiliaries be, do, and have inflect for agreement/tense and require specific following verb forms: do+V1, have+V3, be+V-ing/V3.',
    relatedLessons: ['F-M06-L01', 'F-M06-L03', 'F-M06-L04', 'F-M06-L11'],
    nextLessonId: 'F-M06-L11',
  }),

  // =========================================================================
  // F-M06-L11: Modal Auxiliary
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L11',
    titleEn: 'Modal Auxiliaries',
    titleTh: 'กริยาช่วยแสดงทัศนภาวะ (Modal Auxiliary: can, could, will, would ฯลฯ)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L01', 'F-M06-L10'],
    objectives: [
      {
        th: 'ระบุกริยาช่วย Modal ที่สำคัญ (can, could, will, would, shall, should, may, might, must) และความหมายพื้นฐานได้',
        en: 'Identify core modal auxiliaries and their basic meanings (ability, permission, obligation, possibility).',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจสมบัติทางไวยากรณ์ของ Modal: ไม่เติม -s, ไม่ใช้ to ตามหลัง, ไม่ใช้ do-support และตามด้วย V1 เสมอ',
        en: 'Understand modal properties: no -s inflection, no "to", no do-support, and always followed by V1.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ Modal สร้างประโยคบอกเล่า ปฏิเสธ และคำถาม รวมถึงเลือก Modal ให้เหมาะกับบริบทได้ถูกต้อง',
        en: 'Form affirmative, negative, and interrogative sentences with modals accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาช่วยแสดงทัศนภาวะ (Modal Auxiliaries) เช่น can, could, will, would, may, might, must, should ใช้บอกความสามารถ การขออนุญาต ความจำเป็น ความน่าจะเป็น หรือคำแนะนำ มีกฎเหล็กคือ ไม่ผันตามประธาน (ไม่เติม -s), ตามด้วย Base Form (V1) โดยตรง (ไม่มี to) และสร้างคำถาม/ปฏิเสธได้ด้วยตัวเองโดยไม่ใช้ do/does/did',
      en: 'Modal auxiliaries (can, could, will, would, may, might, must, should, shall) express ability, permission, obligation, or possibility. They never take -s, never use do-support, and are always followed directly by the base form (V1).',
    },
    concepts: [
      {
        headingTh: '1. กฎเหล็ก 4 ข้อของ Modal Auxiliaries',
        explanationTh: '(1) ไม่ผันรูปตามประธาน: He can, She must, They will (ห้ามเติม -s เด็ดขาด เช่น *He cans) (2) ตามด้วย V1 ทันที ไม่มี to: must go (ห้าม *must to go) (3) ไม่ใช้ do/does/did ช่วยตั้งคำถามหรือปฏิเสธ: Can you swim? / She cannot go (ห้าม *Do you can...? หรือ *She doesn’t can) (4) ห้ามวาง Modal แท้ 2 ตัวติดกัน (ห้าม *will can ให้ใช้ will be able to แทน)',
        whyItMattersTh: 'จำกฎ 4 ข้อนี้ได้ จะหลีกเลี่ยงข้อผิดพลาดคลาสสิกของ Modal ได้เกือบ 100%',
      },
      {
        headingTh: '2. ความหมายหลักของ Modal แต่ละกลุ่ม',
        explanationTh: 'ความสามารถ: can (ปัจจุบัน) / could (อดีตหรือขอร้องสุภาพ) | ขออนุญาต: can / may / could | คำแนะนำ: should (ควรจะ) | ความจำเป็น/ข้อบังคับ: must (ต้อง) และ must not (ห้ามทำ) | ความเป็นไปได้: may / might (อาจจะ) | อนาคต/การขอร้อง: will / would',
        whyItMattersTh: 'ช่วยให้เลือกใช้ Modal ได้ตรงตามระดับความสุภาพและความหนักแน่นของสถานการณ์',
      },
    ],
    rules: [
      {
        ruleTh: 'หลัง Modal ทุกตัวต้องตามด้วย Base Form (V1) โดยตรง ห้ามมี to คั่น และห้ามเติม -s, -ed, -ing',
        scopeTh: 'ใช้กับ Modal แท้ทั้งหมด (can, could, will, would, shall, should, may, might, must)',
      },
      {
        ruleTh: 'การสร้างคำถามให้สลับ Modal มาไว้หน้าประธาน (Can she come?) และการปฏิเสธให้เติม not หลัง Modal ทันที (cannot, should not, must not)',
        scopeTh: 'ห้ามใช้ do, does, did ร่วมกับ Modal',
      },
    ],
    patterns: [
      {
        formula: 'S + Modal + V1  |  Modal + S + V1?  |  S + Modal + not + V1',
        symbols: [
          { symbol: 'Modal', meaningTh: 'can, could, will, would, may, might, must, should' },
          { symbol: 'V1', meaningTh: 'กริยารูปพื้นฐาน (Base Form)' },
        ],
        usageNoteTh: 'สังเกตว่า can + not เขียนติดกันเป็น cannot (หรือรูปย่อ can’t)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She can play the violin very well.',
        translationTh: 'เธอสามารถเล่นไวโอลินได้ดีมาก',
        analysisTh: 'can ไม่เติม -s แม้ประธานคือ She และตามด้วย Base Form (play)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal (ความสามารถ)' },
          { text: 'play', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'violin', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'คำขยาย well' },
          { text: 'well', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'You should drink more water.',
        translationTh: 'คุณควรดื่มน้ำให้มากขึ้น',
        analysisTh: 'should ใช้ให้คำแนะนำ ตามด้วย V1 (drink) โดยไม่มี to',
        tokens: [
          { text: 'You', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'should', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal (คำแนะนำ)' },
          { text: 'drink', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1' },
          { text: 'more', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier' },
          { text: 'water', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Could you open the window, please?',
        translationTh: 'คุณช่วยเปิดหน้าต่างให้หน่อยได้ไหมครับ/คะ',
        analysisTh: 'Could วางหน้าประธาน you เพื่อสร้างคำถามขอร้องอย่างสุภาพ และตามด้วย V1 (open)',
        tokens: [
          { text: 'Could', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal (ขอร้องสุภาพ)' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'open', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'window', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำสุภาพ' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Visitors must not feed the animals.',
        translationTh: 'ผู้เข้าชมห้ามให้อาหารสัตว์',
        analysisTh: 'must not แสดงข้อห้าม (เติม not หลัง must ทันที ไม่ใช้ don’t must)',
        tokens: [
          { text: 'Visitors', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'must', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal (ข้อบังคับ)' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำปฏิเสธ' },
          { text: 'feed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'animals', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'It might rain later, so we will bring umbrellas.',
        translationTh: 'ฝนอาจจะตกในภายหลัง ดังนั้นพวกเราจะพกร่มไปด้วย',
        analysisTh: 'might บอกความเป็นไปได้ที่ไม่แน่นอน ส่วน will บอกการตัดสินใจ/อนาคต ทั้งคู่ตามด้วย V1 (rain, bring)',
        tokens: [
          { text: 'It', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'might', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal (ความเป็นไปได้)' },
          { text: 'rain', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1' },
          { text: 'later', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'เวลา' },
          { text: 'so', wordClass: 'Conj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'สันธาน' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'will', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal (อนาคต)' },
          { text: 'bring', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1' },
          { text: 'umbrellas', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Modal Auxiliary',
      sentence: 'You should drink more water.',
      translationTh: 'คุณควรดื่มน้ำให้มากขึ้น',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron You]] [VP [Modal should] [V drink] [NP [Det more] [N water]]]]',
    },
    comparisons: [
      {
        structureA: 'must not (mustn’t)',
        structureB: 'do not have to (don’t have to)',
        differenceTh: 'must not แปลว่า "ห้ามทำ" (เป็นข้อห้ามเด็ดขาด) ส่วน do not have to แปลว่า "ไม่จำเป็นต้องทำ" (จะทำหรือไม่ทำก็ได้)',
        exampleA: 'You must not park here. (ห้ามจอด)',
        exampleB: 'You don’t have to come early. (ไม่จำเป็นต้องมาเช้า)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Semi-modals (have to, ought to, be able to) ใช้รูปต่างจาก Modal แท้',
        detailTh: 'have to ผันรูปตามประธานได้ (has to / had to) และใช้ do-support ได้ (Do you have to...?) รวมถึงใช้ต่อท้าย Modal แท้ได้ เช่น "will be able to" เพื่อเลี่ยงการวาง Modal แท้สองตัวติดกัน',
        example: 'She will be able to drive next year. (ไม่ใช้ *will can)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He can speaks English fluently.',
        corrected: 'He can speak English fluently.',
        whyTh: 'หลัง Modal (can) ต้องใช้ V1 (speak) ห้ามเติม -s',
      },
      {
        incorrect: 'You must to finish your homework tonight.',
        corrected: 'You must finish your homework tonight.',
        whyTh: 'หลัง Modal แท้ (must) ห้ามมี to คั่นก่อนกริยาหลัก',
      },
      {
        incorrect: 'Do you can help me with this box?',
        corrected: 'Can you help me with this box?',
        whyTh: 'Modal ไม่ใช้ do/does/did ช่วยตั้งคำถาม ให้สลับ Modal มาไว้หน้าประธานได้เลย',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Tom ____ swim when he was five years old."',
        options: [
          { id: 'A', text: 'can' },
          { id: 'B', text: 'could' },
          { id: 'C', text: 'cans' },
          { id: 'D', text: 'must' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'when he was five เป็นอดีต จึงใช้ could แสดงความสามารถในอดีต',
        hints: ['มองหา Modal ที่บอกความสามารถในอดีต'],
      },
      {
        promptTh: 'แก้ประโยคที่ผิด: "She should to see a doctor." (พิมพ์เฉพาะคำกริยาที่ถูกต้องหลัง She)',
        acceptedAnswers: ['should see'],
        explanationTh: 'หลัง should ไม่ต้องมี to ตามด้วย V1 (see) ทันที',
        hints: ['ตัดคำว่า to ออก'],
      },
      {
        promptTh: 'เลือกประโยคคำถามที่ใช้ Modal ถูกต้อง:',
        options: [
          { id: 'A', text: 'Does she will come tomorrow?' },
          { id: 'B', text: 'Will she comes tomorrow?' },
          { id: 'C', text: 'Will she come tomorrow?' },
          { id: 'D', text: 'Will she to come tomorrow?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'สลับ Will ไว้หน้าประธาน she และใช้ V1 (come) ถูกต้อง',
        hints: ['ไม่ใช้ Does, ไม่เติม -s และไม่มี to'],
      },
      {
        promptTh: 'เติม Modal ที่เหมาะสมสำหรับคำแนะนำ: "You look tired. You ____ take a rest."',
        acceptedAnswers: ['should'],
        explanationTh: 'should ใช้เพื่อให้คำแนะนำว่า "ควรจะ"',
        hints: ['คำว่า "ควรจะ" ในภาษาอังกฤษขึ้นต้นด้วย sh-'],
      },
      {
        promptTh: 'ข้อใดหมายความว่า "ห้ามใช้โทรศัพท์ในห้องสอบ"?',
        options: [
          { id: 'A', text: 'You don’t have to use your phone in the exam room.' },
          { id: 'B', text: 'You must not use your phone in the exam room.' },
          { id: 'C', text: 'You might not use your phone in the exam room.' },
          { id: 'D', text: 'You could not use your phone in the exam room.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'must not แปลว่า "ห้ามทำ"',
        hints: ['don’t have to แปลว่าไม่จำเป็น ส่วนคำที่แปลว่า "ห้าม" คือ...'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "____ I borrow your pen for a moment?"',
        options: [
          { id: 'A', text: 'May' },
          { id: 'B', text: 'Must' },
          { id: 'C', text: 'Will' },
          { id: 'D', text: 'Do' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'May I...? ใช้ขออนุญาตอย่างสุภาพ',
      },
      {
        promptTh: 'ประโยคใดผิดหลักการใช้ Modal?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'He might be at the library.' },
          { id: 'B', text: 'We would like some water, please.' },
          { id: 'C', text: 'She will can join us next week.' },
          { id: 'D', text: 'They cannot find their keys.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ห้ามวาง Modal แท้ 2 ตัวติดกัน (*will can) ต้องใช้ will be able to',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "She ____ (not / can) come to the party tonight." (พิมพ์รูปเต็มคำเดียว)',
        acceptedAnswers: ['cannot'],
        explanationTh: 'can + not เขียนติดกันเป็น cannot',
      },
      {
        promptTh: 'ข้อใดใช้ Modal แสดงความเป็นไปได้ที่ยังไม่แน่ใจ?',
        options: [
          { id: 'A', text: 'The train might arrive late because of the rain.' },
          { id: 'B', text: 'You must wear a seat belt in the car.' },
          { id: 'C', text: 'I can speak two languages.' },
          { id: 'D', text: 'You should apologize to her.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'might แปลว่า "อาจจะ" แสดงความเป็นไปได้',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "My brother musts study harder." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['must'],
        explanationTh: 'Modal ไม่เติม -s แม้ประธานจะเป็นเอกพจน์บุรุษที่ 3',
      },
      {
        promptTh: 'ข้อใดใช้ Semi-modal "have to" ในประโยคคำถามได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Have we to wear a uniform?' },
          { id: 'B', text: 'Do we have to wear a uniform?' },
          { id: 'C', text: 'Do we must wear a uniform?' },
          { id: 'D', text: 'Must we to wear a uniform?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'have to ใช้ do-support สร้างคำถามได้เป็น Do we have to...?',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดปฏิบัติตามกฎของ Modal Auxiliaries ได้ถูกต้องทุกประการ?',
        options: [
          { id: 'A', text: 'She can sings and might joins the choir.' },
          { id: 'B', text: 'She can sing and might join the choir.' },
          { id: 'C', text: 'She can to sing and might to join the choir.' },
          { id: 'D', text: 'She cans sing and mights join the choir.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ทั้ง can และ might ไม่เติม -s, ไม่มี to และตามด้วย V1 (sing, join)',
        distractorExplanations: {
          A: 'เติม -s หลัง Modal ไม่ได้',
          C: 'ใส่ to หลัง Modal แท้ไม่ได้',
          D: 'ห้ามเติม -s ที่ตัว Modal',
        },
      },
      {
        promptTh: 'ข้อใดใช้รูปปฏิเสธและคำถามของ Modal ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Don’t can you hear me?' },
          { id: 'B', text: 'She doesn’t should go alone.' },
          { id: 'C', text: 'Could you pass me the salt?' },
          { id: 'D', text: 'Do we must leave now?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'สลับ Could ไว้หน้าประธาน you และตามด้วย V1 (pass) ถูกต้อง',
        distractorExplanations: {
          A: 'ห้ามใช้ Don’t ร่วมกับ can',
          B: 'ห้ามใช้ doesn’t ร่วมกับ should',
          D: 'ห้ามใช้ Do ร่วมกับ must',
        },
      },
      {
        promptTh: 'ประโยคใดมีความหมายตรงกับ "It is not necessary for you to bring food."?',
        options: [
          { id: 'A', text: 'You must not bring food.' },
          { id: 'B', text: 'You don’t have to bring food.' },
          { id: 'C', text: 'You cannot bring food.' },
          { id: 'D', text: 'You should not bring food.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'don’t have to แปลว่า "ไม่จำเป็นต้อง..."',
        distractorExplanations: {
          A: 'must not แปลว่า "ห้าม"',
          C: 'cannot แปลว่า "ไม่สามารถ / ไม่อนุญาต"',
          D: 'should not แปลว่า "ไม่ควร"',
        },
      },
      {
        promptTh: 'ข้อใดแทนที่โครงสร้างที่ผิด "*will can" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She will able to speak French soon.' },
          { id: 'B', text: 'She will be able to speak French soon.' },
          { id: 'C', text: 'She will can speak French soon.' },
          { id: 'D', text: 'She wills be able to speak French soon.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใช้ will be able to + V1 แทน *will can',
        distractorExplanations: {
          A: 'ขาด be หลัง will (able เป็น Adj)',
          C: 'วาง Modal สองตัวติดกันไม่ได้',
          D: 'wills เติม -s ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดผิดหลักการใช้ Modal?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Students must arrive before 8 a.m.' },
          { id: 'B', text: 'May I sit here?' },
          { id: 'C', text: 'He would likes a cup of tea.' },
          { id: 'D', text: 'It may snow tonight.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง would ต้องใช้ V1 (like) ไม่ใช่ likes',
        distractorExplanations: {
          A: 'must + arrive (V1) ถูกต้อง',
          B: 'May I + sit (V1) ถูกต้อง',
          D: 'may + snow (V1) ถูกต้อง',
        },
      },
      {
        promptTh: 'ในประโยค "You should be careful when crossing the street." คำว่า "be" อยู่ในรูปใดเพราะเหตุใด?',
        options: [
          { id: 'A', text: 'V1 เพราะอยู่หลัง Modal should' },
          { id: 'B', text: 'V3 เพราะเป็น Passive' },
          { id: 'C', text: 'V2 เพราะเป็นอดีต' },
          { id: 'D', text: 'Gerund เพราะเป็นคำนาม' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง Modal (should) ต้องใช้ Base Form V1 ของกริยา be คือ be',
        distractorExplanations: {
          B: 'V3 ของ be คือ been',
          C: 'V2 ของ be คือ was/were',
          D: 'Gerund ของ be คือ being',
        },
      },
    ],
    summary: [
      'Modal Auxiliaries (can, could, will, would, may, might, must, should) ไม่เติม -s ไม่ใช้ do-support และห้ามวางซ้อนกัน',
      'หลัง Modal แท้ต้องตามด้วย Base Form (V1) ทันทีโดยไม่มี to',
      'ระวังความต่าง: must not = ห้ามทำ ส่วน don’t have to = ไม่จำเป็นต้องทำ',
    ],
    summaryEn: 'Modal auxiliaries never inflect or take do-support, and always govern a bare infinitive (V1) directly.',
    relatedLessons: ['F-M06-L01', 'F-M06-L10', 'F-M06-L12'],
    nextLessonId: 'F-M06-L12',
  }),

  // =========================================================================
  // F-M06-L12: Basic Verb Patterns & Trigger-to-Form Table
  // =========================================================================
  createFullLesson({
    id: 'F-M06-L12',
    titleEn: 'Basic Verb Patterns & Trigger-to-Verb-Form Rules',
    titleTh: 'รูปแบบกริยาพื้นฐานและตารางตัวนำสู่รูปกริยา (Basic Verb Patterns)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M06-L01', 'F-M06-L03', 'F-M06-L04', 'F-M06-L10', 'F-M06-L11'],
    objectives: [
      {
        th: 'จำแนกแบบแผนกริยาพื้นฐาน: V + to V1 (want to go), V + V-ing (enjoy reading) และ V + IO + DO (give someone something) ได้',
        en: 'Identify basic verb complement patterns: V + to-infinitive, V + V-ing, and ditransitive V + IO + DO.',
        bloom: 'recognition',
      },
      {
        th: 'ใช้ตารางความสัมพันธ์ระหว่าง "ตัวนำ" (Trigger) กับ "รูปกริยาที่ตามหลัง" (Modal, do, have, be progressive, be passive, to, preposition) ได้อย่างเป็นระบบ',
        en: 'Explain and apply the trigger-to-verb-form table across modals, auxiliaries, "to", and prepositions.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้รูปกริยาตามหลังคำกริยาหลักและตัวนำต่าง ๆ ในประโยคได้ถูกต้องแม่นยำ',
        en: 'Select the accurate verb form following main verb triggers, auxiliaries, infinitives, and prepositions.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'รูปแบบกริยาพื้นฐาน (Basic Verb Patterns) คือโครงสร้างที่กริยาหลักหรือตัวนำกำหนดรูปแบบของคำที่ตามหลัง ได้แก่ กริยาที่ตามด้วย to + V1 (want to go, hope to win), กริยาที่ตามด้วย V-ing (enjoy reading, finish writing), กริยาที่มีกรรมสองตัว (give someone something) รวมถึงกฎบังคับจากตัวนำ 7 ชนิด (Modal, do, have, be progressive, be passive, infinitive to, preposition)',
      en: 'Basic verb patterns describe how verbs and grammatical triggers select the form of following complements—such as V + to-V1 (want to go), V + V-ing (enjoy reading), ditransitive V + IO + DO (give someone something)—alongside the seven core trigger-to-verb-form rules.',
    },
    concepts: [
      {
        headingTh: '1. กริยา 3 แบบแผนหลัก: to-V1 vs V-ing vs กรรม 2 ตัว (IO + DO)',
        explanationTh: 'เมื่อมีกริยาตามหลังกริยาหลัก ต้องดูว่ากริยาตัวหน้าเลือกอะไร: (1) V + to + V1: want, need, hope, plan, decide (เช่น want to go) (2) V + V-ing: enjoy, finish, avoid, keep, mind (เช่น enjoy reading) (3) กริยาให้/ส่งต่อ (Ditransitive) รับกรรม 2 ตัว: S + V + IO (คน) + DO (สิ่งของ) เช่น give someone something หรือสลับเป็น give something to someone',
        whyItMattersTh: 'ผู้เรียนมักสับสนใช้ *enjoy to read หรือ *want going การจำกลุ่มกริยาที่พบบ่อยช่วยให้แต่งประโยคได้ถูกต้องทันที',
      },
      {
        headingTh: '2. ตารางตัวนำสู่รูปกริยา (Trigger → Verb Form Table)',
        explanationTh: 'สรุปตัวนำทั้ง 7 แบบในระบบกริยา: (1) Modal (can, must) → V1 (can swim) (2) do/does/did (aux) → V1 (did go) (3) have/has/had (perfect aux) → V3 (has eaten) (4) be (progressive) → V-ing (is eating) (5) be (passive) → V3 (was written) (6) infinitive to → V1 (to study) (7) preposition เมื่อรับส่วนขยายกริยา → V-ing (interested in learning)',
        whyItMattersTh: 'ตารางนี้คือเข็มทิศหลักในการทำข้อสอบและตรวจไวยากรณ์ เพราะเพียงมองหา "ตัวนำ" ข้างหน้า ก็รู้ทันทีว่ากริยาข้างหลังต้องอยู่ในรูปใด',
      },
    ],
    rules: [
      {
        ruleTh: 'กริยาอย่าง want, hope, plan, decide, need, promise ตามด้วย to + Base Form (V1) ส่วนกริยาอย่าง enjoy, finish, avoid, mind, practice ตามด้วย V-ing',
        scopeTh: 'ใช้เมื่อมีกริยาอีกตัวมาเป็นกรรมของกริยาหลักเหล่านี้',
      },
      {
        ruleTh: 'โครงสร้างกรรมสองตัว: S + give/send/show/tell + คน (IO) + สิ่งของ (DO) หากวางสิ่งของขึ้นก่อน ต้องใส่บุพบท to/for คั่น (give a book to me)',
        scopeTh: 'ใช้กับ Ditransitive Verbs (กริยาที่มีกรรมตรงและกรรมรอง)',
      },
      {
        ruleTh: 'ใช้กฎตัวนำ 7 ข้อ: Modal/do/to → V1; have/be(passive) → V3; be(progressive)/preposition → V-ing',
        scopeTh: 'ใช้ตรวจสอบรูปกริยาในโครงสร้างวลีกริยาและส่วนขยายทั้งหมด',
      },
    ],
    patterns: [
      {
        formula: 'V + to V1  |  V + V-ing  |  V + IO + DO',
        symbols: [
          { symbol: 'to V1', meaningTh: 'to + กริยารูปฐาน (want to go)' },
          { symbol: 'V-ing', meaningTh: 'Gerund (enjoy reading)' },
          { symbol: 'IO + DO', meaningTh: 'กรรมรอง (คน) + กรรมตรง (สิ่งของ) เช่น give Nida a book' },
        ],
        usageNoteTh: 'ตรวจสอบคำกริยาตัวหน้าเสมอว่าอยู่ในกลุ่ม to-V1, V-ing หรือรับกรรมคู่',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I want to go home early.',
        translationTh: 'ฉันอยากกลับบ้านเร็ว',
        analysisTh: 'want อยู่ในกลุ่มกริยาที่ตามด้วย to-infinitive (to + V1: to go)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'want', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก (กลุ่ม + to V1)' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive marker' },
          { text: 'go', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Base Form V1' },
          { text: 'home', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'ทิศทาง' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'เวลา' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She enjoys reading mystery novels.',
        translationTh: 'เธอชอบอ่านนวนิยายสืบสวน',
        analysisTh: 'enjoy อยู่ในกลุ่มกริยาที่ต้องตามด้วย V-ing (reading) ห้ามใช้ to read',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'enjoys', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก (กลุ่ม + V-ing)' },
          { text: 'reading', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O', noteTh: 'Gerund (V-ing)' },
          { text: 'mystery', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun modifier' },
          { text: 'novels', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ reading' },
        ],
      },
      {
        level: 'medium',
        sentence: 'My teacher gave me some helpful advice.',
        translationTh: 'ครูของฉันให้คำแนะนำที่เป็นประโยชน์แก่ฉัน',
        analysisTh: 'gave เป็น Ditransitive Verb รับกรรมรอง me (IO) และกรรมตรง some helpful advice (DO)',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'gave', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Ditransitive Verb' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO', noteTh: 'กรรมรอง (Indirect Object)' },
          { text: 'some', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier' },
          { text: 'helpful', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'advice', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO', noteTh: 'กรรมตรง (Direct Object)' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He is interested in learning new skills.',
        translationTh: 'เขาสนใจในการเรียนรู้ทักษะใหม่ ๆ',
        analysisTh: 'ตามตารางตัวนำ: preposition (in) เมื่อรับส่วนขยายกริยาต้องใช้ V-ing (learning)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'interested', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'คุณศัพท์' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'ตัวนำ Preposition' },
          { text: 'learning', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O', noteTh: 'V-ing หลังบุพบท' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'skills', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ learning' },
        ],
      },
      {
        level: 'hard',
        sentence: 'They have decided to finish cleaning the room before leaving.',
        translationTh: 'พวกเขาตัดสินใจที่จะทำความสะอาดห้องให้เสร็จก่อนออกไป',
        analysisTh: 'รวมตัวนำหลายชั้น: have → V3 (decided), decide → to + V1 (to finish), finish → V-ing (cleaning), preposition before → V-ing (leaving)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Perfect Auxiliary' },
          { text: 'decided', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V3 หลัง have' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive marker' },
          { text: 'finish', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'V1 หลัง to' },
          { text: 'cleaning', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O', noteTh: 'V-ing หลัง finish' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'room', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ cleaning' },
          { text: 'before', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'Preposition' },
          { text: 'leaving', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O', noteTh: 'V-ing หลังบุพบท' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มีกรรมสองตัว (V + IO + DO)',
      sentence: 'My teacher gave me some helpful advice.',
      translationTh: 'ครูของฉันให้คำแนะนำที่เป็นประโยชน์แก่ฉัน',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det My] [N teacher]] [VP [V gave] [NP [Pron me]] [NP [Det some] [Adj helpful] [N advice]]]]',
    },
    comparisons: [
      {
        structureA: 'V + to + V1 (want to go, hope to win)',
        structureB: 'V + V-ing (enjoy reading, finish writing)',
        differenceTh: 'กลุ่ม want, hope, decide, plan มักมองไปข้างหน้า (เป้าหมาย/ความตั้งใจ) จึงใช้ to + V1 ส่วนกลุ่ม enjoy, finish, avoid, mind มักพูดถึงกิจกรรมหรือประสบการณ์ จึงใช้ V-ing',
        exampleA: 'We plan to visit Phuket next month.',
        exampleB: 'We enjoy visiting historical places.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำว่า "to" ที่เป็น Preposition ต้องตามด้วย V-ing (ไม่ใช่ V1)',
        detailTh: 'ปกติ infinitive to ตามด้วย V1 (want to go) แต่ในสำนวน look forward to, be used to, object to คำว่า "to" เป็น Preposition จึงต้องตามด้วย V-ing เช่น I look forward to seeing you.',
        example: 'She is looking forward to meeting her friends.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I enjoy to listen to music.',
        corrected: 'I enjoy listening to music.',
        whyTh: 'enjoy ต้องตามด้วย V-ing (listening) เสมอ ห้ามใช้ to-infinitive',
      },
      {
        incorrect: 'She wants going to the cinema.',
        corrected: 'She wants to go to the cinema.',
        whyTh: 'want ต้องตามด้วย to + V1 (to go) ห้ามใช้ V-ing',
      },
      {
        incorrect: 'He gave to me a nice gift.',
        corrected: 'He gave me a nice gift. (หรือ He gave a nice gift to me.)',
        whyTh: 'เมื่อวางกรรมรอง (me) ไว้หน้ากรรมตรง (a nice gift) ไม่ต้องใส่ to คั่น',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "We enjoy ____ board games on weekends."',
        options: [
          { id: 'A', text: 'play' },
          { id: 'B', text: 'to play' },
          { id: 'C', text: 'playing' },
          { id: 'D', text: 'played' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'enjoy ต้องตามด้วย V-ing (playing)',
        hints: ['จำคู่ enjoy + V-ing'],
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "She decided ____ (study) medicine at university." (ใส่ to ด้วยถ้าจำเป็น)',
        acceptedAnswers: ['to study'],
        explanationTh: 'decide ตามด้วย to + V1 คือ to study',
        hints: ['decide อยู่ในกลุ่มเดียวกับ want และ plan'],
      },
      {
        promptTh: 'ตามตารางตัวนำ (Trigger Table) หลังคำว่า "has (Perfect)" และ "was (Passive)" ต้องใช้กริยารูปใด?',
        options: [
          { id: 'A', text: 'Base Form (V1)' },
          { id: 'B', text: 'Past Form (V2)' },
          { id: 'C', text: 'Past Participle (V3)' },
          { id: 'D', text: 'Present Participle (V-ing)' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ทั้ง have/has/had (Perfect) และ be (Passive) ต่างบังคับใช้ V3',
        hints: ['เช่น has eaten และ was written'],
      },
      {
        promptTh: 'เรียงประโยค V + IO + DO ให้ถูกต้อง: "gave / Nida / Tom / a book"',
        acceptedAnswers: ['Tom gave Nida a book', 'Tom gave Nida a book.', 'Nida gave Tom a book', 'Nida gave Tom a book.'],
        explanationTh: 'โครงสร้าง V + IO (คนรับ) + DO (สิ่งของ) เช่น Tom gave Nida a book.',
        hints: ['วางชื่อคนรับไว้หน้า a book โดยไม่ต้องมี to'],
      },
      {
        promptTh: 'เติมรูปกริยาหลังคำบุพบท: "Thank you for ____ (help) me carry these boxes."',
        acceptedAnswers: ['helping'],
        explanationTh: 'for เป็น Preposition จึงต้องตามด้วย V-ing (helping)',
        hints: ['หลัง preposition ใช้ V-ing'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Have you finished ____ your essay yet?"',
        options: [
          { id: 'A', text: 'write' },
          { id: 'B', text: 'to write' },
          { id: 'C', text: 'writing' },
          { id: 'D', text: 'written' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'finish ต้องตามด้วย V-ing (writing)',
      },
      {
        promptTh: 'เติมรูปกริยาที่ถูกต้อง: "I look forward to ____ (see) you next week."',
        acceptedAnswers: ['seeing'],
        explanationTh: 'to ใน look forward to เป็น Preposition จึงตามด้วย V-ing (seeing)',
      },
      {
        promptTh: 'ข้อใดใช้รูปแบบกรรมสองตัว (Ditransitive) ผิด?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She sent me an email.' },
          { id: 'B', text: 'She sent an email to me.' },
          { id: 'C', text: 'She sent to me an email.' },
          { id: 'D', text: 'He showed us his new painting.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ห้ามใส่ to หน้ากรรมรองเมื่อกรรมรองอยู่หน้ากรรมตรง',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "They hope ____ the championship this year."',
        options: [
          { id: 'A', text: 'win' },
          { id: 'B', text: 'to win' },
          { id: 'C', text: 'winning' },
          { id: 'D', text: 'won' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'hope ตามด้วย to + V1 (to win)',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "He avoided to answer my question." (พิมพ์เฉพาะคำกริยาที่แก้ไข)',
        acceptedAnswers: ['answering'],
        explanationTh: 'avoid ต้องตามด้วย V-ing (answering) ไม่ใช่ to-infinitive',
      },
      {
        promptTh: 'ข้อใดจับคู่ตัวนำกับตัวอย่างได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'Modal: can swimming / Preposition: in learn' },
          { id: 'B', text: 'Modal: can swim / be (passive): was written' },
          { id: 'C', text: 'do (aux): did went / have: has ate' },
          { id: 'D', text: 'infinitive to: to studying / be (progressive): is eat' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Modal + V1 (can swim) และ be passive + V3 (was written) ถูกต้อง',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้รูปแบบ V + to V1 และ V + V-ing ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'She wants going home, but I enjoy to stay here.' },
          { id: 'B', text: 'She wants to go home, but I enjoy staying here.' },
          { id: 'C', text: 'She wants go home, but I enjoy stay here.' },
          { id: 'D', text: 'She wants to go home, but I enjoy to stay here.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'want + to go (to V1) และ enjoy + staying (V-ing) ถูกต้องทั้งคู่',
        distractorExplanations: {
          A: 'สลับรูปแบบของ want และ enjoy ผิดทั้งคู่',
          C: 'ขาด to หลัง want และขาด -ing หลัง enjoy',
          D: 'enjoy ใช้ to stay ไม่ได้',
        },
      },
      {
        promptTh: 'ตามตารางตัวนำสู่รูปกริยา ข้อใดถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'did go | has eaten | is eating | was written | to study | interested in learning' },
          { id: 'B', text: 'did went | has eaten | is eating | was wrote | to study | interested in learn' },
          { id: 'C', text: 'did go | has ate | is eat | was written | to studying | interested in learning' },
          { id: 'D', text: 'did go | has eaten | is eating | was written | to study | interested in to learn' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทุกตัวอย่างตรงตามตารางตัวนำทั้ง 7 ข้ออย่างสมบูรณ์',
        distractorExplanations: {
          B: 'did went, was wrote, in learn ผิดทั้งหมด',
          C: 'has ate, is eat, to studying ผิดทั้งหมด',
          D: 'in to learn ผิด (หลัง preposition ใช้ V-ing)',
        },
      },
      {
        promptTh: 'ข้อใดใช้ประโยคกรรมสองตัว (give someone something) ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'My aunt gave to us some mangoes.' },
          { id: 'B', text: 'My aunt gave some mangoes us.' },
          { id: 'C', text: 'My aunt gave us some mangoes.' },
          { id: 'D', text: 'My aunt gave for us some mangoes.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'โครงสร้าง S + gave + IO (us) + DO (some mangoes) ถูกต้อง',
        distractorExplanations: {
          A: 'ใส่ to หน้า us เมื่อ us อยู่หน้ากรรมตรงไม่ได้',
          B: 'เมื่อวางสิ่งของไว้หน้าคน ต้องมี to คั่น (gave some mangoes to us)',
          D: 'ใช้ for หน้า us ในตำแหน่งนี้ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "to" ที่เป็น Preposition คู่กับ V-ing ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I look forward to meet you soon.' },
          { id: 'B', text: 'She is used to waking up early.' },
          { id: 'C', text: 'He decided to buying a bike.' },
          { id: 'D', text: 'We plan to visiting Chiang Mai.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'be used to (เคยชินกับ) มี to เป็นบุพบท จึงตามด้วย V-ing (waking)',
        distractorExplanations: {
          A: 'look forward to ต้องตามด้วย V-ing (meeting)',
          C: 'decide + to + V1 (to buy)',
          D: 'plan + to + V1 (to visit)',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักการใช้ Verb Patterns?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'They promised to help us.' },
          { id: 'B', text: 'He minds opening the window.' },
          { id: 'C', text: 'We finished to clean the kitchen.' },
          { id: 'D', text: 'She needs to rest for a while.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'finish ต้องตามด้วย V-ing (cleaning) ไม่ใช่ to clean',
        distractorExplanations: {
          A: 'promise + to V1 ถูกต้อง',
          B: 'mind + V-ing ถูกต้อง',
          D: 'need + to V1 ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดเติมคำในช่องว่างได้ถูกต้องทั้งสองช่อง: "You should ____ (practice) ____ (speak) English daily."?',
        options: [
          { id: 'A', text: 'practice / speaking' },
          { id: 'B', text: 'to practice / to speak' },
          { id: 'C', text: 'practicing / speaking' },
          { id: 'D', text: 'practice / to speak' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง Modal should ใช้ V1 (practice) และหลังกริยา practice ใช้ V-ing (speaking)',
        distractorExplanations: {
          B: 'หลัง should ห้ามมี to และ practice ใช้ V-ing',
          C: 'หลัง should ห้ามใช้ V-ing',
          D: 'practice ตามด้วย V-ing ไม่ใช่ to speak',
        },
      },
    ],
    summary: [
      'กริยาหลักกำหนดรูปกริยาตามหลัง: กลุ่ม want/hope/decide ใช้ to + V1; กลุ่ม enjoy/finish/avoid ใช้ V-ing',
      'กริยากรรมสองตัวใช้ได้ 2 แบบ: give someone something หรือ give something to someone',
      'ตารางตัวนำ 7 ข้อ: Modal/do/to → V1 | have/be(passive) → V3 | be(progressive)/preposition → V-ing',
    ],
    summaryEn: 'Verbs and grammatical triggers govern following forms: V+to-V1, V+V-ing, V+IO+DO, and the 7 trigger-to-form rules.',
    relatedLessons: ['F-M06-L01', 'F-M06-L04', 'F-M06-L10', 'F-M06-L11', 'F-M07-L01'],
    nextLessonId: 'F-M07-L01',
  }),
];
