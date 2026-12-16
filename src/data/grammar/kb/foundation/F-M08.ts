import { createFullLesson } from '../lessonFactory.ts';
import type { GrammarLesson } from '../../../../lib/grammar/types.ts';

export const F_M08_LESSONS: GrammarLesson[] = [
  // =========================================================================
  // F-M08-L01: Yes/No Questions
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L01',
    titleEn: 'Yes/No Questions',
    titleTh: 'ประโยคคำถามแบบตอบรับหรือปฏิเสธ (Yes/No Questions)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M02-L01', 'F-M07-L01'],
    objectives: [
      {
        th: 'ระบุโครงสร้างการสลับตำแหน่งกริยาช่วย (Subject-Auxiliary Inversion) ในประโยคคำถาม Yes/No ได้',
        en: 'Identify subject-auxiliary inversion in Yes/No questions.',
        bloom: 'recognition',
      },
      {
        th: 'เลือกใช้ do, does, did หรือรูปกริยา be ได้สอดคล้องกับประธานและกาล (Tense) ของประโยค',
        en: 'Select the correct auxiliary (do, does, did, or be) matching subject and tense.',
        bloom: 'understanding',
      },
      {
        th: 'เปลี่ยนประโยคบอกเล่าเป็นประโยคคำถาม Yes/No พร้อมปรับรูปกริยาหลักให้เป็นรูปฐาน (Base Form) ได้ถูกต้อง',
        en: 'Transform declarative sentences into Yes/No questions with base-form main verbs.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'ประโยคคำถามแบบ Yes/No (Yes/No Questions) คือประโยคคำถามที่ต้องการคำตอบว่า "ใช่" (Yes) หรือ "ไม่ใช่" (No) โดยสร้างขึ้นจากการนำกริยาช่วย (Auxiliary Verb) หรือกริยา be มาวางไว้หน้าประธาน (Subject-Auxiliary Inversion) หากประโยคบอกเล่าไม่มีกริยาช่วย ต้องนำ do / does / did เข้ามาช่วย (Do-support)',
      en: 'A Yes/No question is an interrogative sentence expecting a "yes" or "no" answer, formed by placing an auxiliary verb (or main verb be) before the subject, inserting do/does/did when no other auxiliary is present.',
      altNoteTh: 'ในภาษาไทยใช้คำลงท้าย เช่น "ไหม" หรือ "หรือเปล่า" ท้ายประโยคโดยไม่สลับตำแหน่งคำ แต่ภาษาอังกฤษต้องสลับกริยาช่วยมาหน้าประธานเสมอ',
    },
    concepts: [
      {
        headingTh: '1. กฎการสลับตำแหน่งกริยาช่วยหน้าประธาน (Inversion) กับ Do-support',
        explanationTh: 'หากประโยคบอกเล่ามีกริยาช่วยอยู่แล้ว (เช่น is, are, was, were, have, has, will, can) ให้ย้ายกริยาช่วยตัวแรกมาวางหน้าประธานทันที แต่ถ้าเป็นกริยาหลักทั่วไปใน Present Simple หรือ Past Simple ที่ไม่มีกริยาช่วย (เช่น You like English.) ต้องใช้ Do-support คือเติม Do/Does (ปัจจุบัน) หรือ Did (อดีต) ไว้หน้าประธาน',
        whyItMattersTh: 'ผู้เรียนไทยมักติดนิสัยวางกริยาหลักหน้าประธานหรือลืมเติม Do/Does/Did ทำให้ได้ประโยคคำถามที่ผิดไวยากรณ์ เช่น "Like you English?"',
      },
      {
        headingTh: '2. กริยาหลักต้องกลับเป็นรูปฐาน (Base Form) หลัง Do/Does/Did',
        explanationTh: 'เมื่อนำ Does หรือ Did มาวางหน้าประธานแล้ว เครื่องหมายแสดงพจน์ (-s/-es) และกาลอดีต (-ed/V2) จะถูกย้ายไปอยู่ที่กริยาช่วยเรียบร้อยแล้ว ดังนั้นกริยาหลักต้องกลับเป็นรูปฐาน (V1 ไม่เติม -s/-ed) เสมอ เช่น "Does she work?" และ "Did he go?"',
        whyItMattersTh: 'การเผลอเติม -s หรือใช้รูปอดีตซ้ำที่กริยาหลัก (เช่น "Does she works?" หรือ "Did he went?") เป็นข้อผิดพลาดที่พบบ่อยที่สุดในข้อสอบ',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ Do กับประธาน I, you, we, they และคำนามพหูพจน์; ใช้ Does กับประธาน he, she, it และคำนามเอกพจน์ใน Present Simple',
        scopeTh: 'ใช้กับคำถาม Yes/No ใน Present Simple ที่มีกริยาหลักไม่ใช่ be',
      },
      {
        ruleTh: 'ใช้ Did กับประธานทุกตัวใน Past Simple และเปลี่ยนกริยาหลักเป็นรูปฐาน (Base Form) เสมอ',
        scopeTh: 'ใช้กับคำถาม Yes/No ที่ถามถึงเหตุการณ์ในอดีต',
      },
      {
        ruleTh: 'เมื่อกริยาหลักคือ verb to be (am, is, are, was, were) ให้สลับมาหน้าประธานโดยตรง ห้ามใช้ Do/Does/Did ร่วมด้วย',
        scopeTh: 'ใช้กับประโยคที่มี be เป็นกริยาหลักหรือกริยาช่วย',
      },
    ],
    patterns: [
      {
        formula: 'Do / Does / Did + Subject + V(base) + (Object/Modifier)?',
        symbols: [
          { symbol: 'Do/Does/Did', meaningTh: 'กริยาช่วยที่ผันตามประธานและกาล' },
          { symbol: 'Subject', meaningTh: 'ประธานของประโยค' },
          { symbol: 'V(base)', meaningTh: 'กริยาหลักรูปฐาน ไม่เติม -s หรือ -ed' },
        ],
        usageNoteTh: 'ใช้กับกริยาหลักทั่วไป (Action/State Verbs) ยกเว้น be และ modal verbs',
      },
      {
        formula: 'Be (Am/Is/Are/Was/Were) + Subject + Complement?',
        symbols: [
          { symbol: 'Be', meaningTh: 'กริยา be ที่ผันตามประธานและกาล' },
          { symbol: 'Complement', meaningTh: 'ส่วนเติมเต็ม เช่น Adj, NP, PP หรือ V-ing' },
        ],
        usageNoteTh: 'กริยา be สามารถสลับมาหน้าประธานได้เองโดยไม่ต้องมี do-support',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Do you like English?',
        translationTh: 'คุณชอบภาษาอังกฤษไหม?',
        analysisTh: 'ใช้ Do นำหน้าประธาน you และกริยาหลัก like อยู่ในรูปฐาน',
        tokens: [
          { text: 'Do', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Do-support สำหรับ Present Simple' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'like', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Are they ready now?',
        translationTh: 'พวกเขาพร้อมหรือยัง?',
        analysisTh: 'ใช้ Are สลับมาหน้าประธาน they โดยตรง ไม่ต้องใช้ Do',
        tokens: [
          { text: 'Are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยา be สลับหน้าประธาน' },
          { text: 'they', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'ready', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
          { text: 'now', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์บอกเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Does your sister live in Chiang Mai?',
        translationTh: 'พี่สาว/น้องสาวของคุณอาศัยอยู่ที่เชียงใหม่ใช่ไหม?',
        analysisTh: 'ประธาน your sister เป็นเอกพจน์บุรุษที่ 3 จึงใช้ Does และ live คงรูปฐานไม่เติม -s',
        tokens: [
          { text: 'Does', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยเอกพจน์บุรุษที่ 3' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำแสดงความเป็นเจ้าของ' },
          { text: 'sister', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามหลักของประธาน' },
          { text: 'live', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบท' },
          { text: 'Chiang', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'ส่วนหนึ่งของชื่อเฉพาะ' },
          { text: 'Mai', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'ชื่อเมือง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Did the students finish the project?',
        translationTh: 'นักเรียนทำโครงงานเสร็จหรือยัง?',
        analysisTh: 'ใช้ Did เพื่อถามเหตุการณ์ในอดีต และ finish อยู่ในรูปฐานไม่เติม -ed',
        tokens: [
          { text: 'Did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปอดีต' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'finish', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'project', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Have you ever visited Japan?',
        translationTh: 'คุณเคยไปเที่ยวประเทศญี่ปุ่นไหม?',
        analysisTh: 'Present Perfect มีกริยาช่วย Have อยู่แล้ว จึงย้าย Have มาหน้าประธาน you โดยไม่ต้องใช้ Do',
        tokens: [
          { text: 'Have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Present Perfect' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'ever', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์บอกความถี่/ประสบการณ์' },
          { text: 'visited', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักช่อง 3 (Past Participle)' },
          { text: 'Japan', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Proper Noun กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคคำถาม Yes/No ด้วย Do-support',
      sentence: 'Do you like English?',
      translationTh: 'คุณชอบภาษาอังกฤษไหม?',
      mode: 'simplified',
      bracketNotation: '[S [Aux Do] [NP [Pron you]] [VP [V like] [NP [N English]]]]',
    },
    comparisons: [
      {
        structureA: 'Yes/No Question with Do-support',
        structureB: 'Yes/No Question with Be',
        differenceTh: 'กริยาหลักทั่วไปต้องใช้ Do/Does/Did มาช่วยหน้าประธาน ส่วนกริยา be สลับตำแหน่งมาหน้าประธานได้เองโดยตรง',
        exampleA: 'Do you work here?',
        exampleB: 'Are you a teacher?',
      },
      {
        structureA: 'Present Simple Question (Does)',
        structureB: 'Past Simple Question (Did)',
        differenceTh: 'Does ใช้ถามเรื่องปัจจุบันกับประธานเอกพจน์บุรุษที่ 3 ส่วน Did ใช้ถามอดีตกับประธานทุกตัว โดยกริยาหลักเป็นรูปฐานทั้งคู่',
        exampleA: 'Does he play football?',
        exampleB: 'Did he play football yesterday?',
      },
    ],
    exceptions: [
      {
        titleTh: 'กริยา have ที่มีความหมายว่า "มี" (Possession)',
        detailTh: 'ในภาษาอังกฤษแบบอเมริกันนิยมใช้ Do-support ("Do you have a pen?") ส่วนแบบอังกฤษดั้งเดิมหรือรูปทางการอาจใช้ "Have you got a pen?" (มี got)',
        registerNoteTh: 'Do you have...? ใช้ได้เป็นสากลทั้งการพูดและการเขียน',
        example: 'Do you have any questions?',
      },
      {
        titleTh: 'คำถามแบบบอกเล่าที่ขึ้นเสียงสูง (Intonation Question)',
        detailTh: 'ในภาษาพูดที่ไม่เป็นทางการ ผู้พูดอาจคงลำดับประโยคบอกเล่าแล้วขึ้นเสียงสูงท้ายประโยคเพื่อแสดงความประหลาดใจหรือยืนยัน',
        registerNoteTh: 'ใช้เฉพาะภาษาพูด ไม่ใช้ในงานเขียนวิชาการ',
        example: 'You like spicy food?',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Does she likes classical music?',
        corrected: 'Does she like classical music?',
        whyTh: 'เมื่อมี Does แล้ว กริยาหลักต้องกลับเป็นรูปฐาน (like) ห้ามเติม -s ซ้ำ',
      },
      {
        incorrect: 'Do you are a student?',
        corrected: 'Are you a student?',
        whyTh: 'ห้ามใช้ Do ร่วมกับ verb to be (are) ให้สลับ are มาหน้า you โดยตรง',
      },
      {
        incorrect: 'Did they went to the market?',
        corrected: 'Did they go to the market?',
        whyTh: 'หลัง Did ต้องใช้กริยาหลักรูปฐาน (go) ไม่ใช่รูปอดีต (went)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกกริยาช่วยที่ถูกต้อง: ____ your brother play the guitar?',
        options: [
          { id: 'A', text: 'Do' },
          { id: 'B', text: 'Does' },
          { id: 'C', text: 'Is' },
          { id: 'D', text: 'Are' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ประธาน your brother เป็นเอกพจน์บุรุษที่ 3 และมีกริยาหลัก play จึงต้องใช้ Does',
        hints: ['ดูว่าประธานเป็นเอกพจน์หรือพหูพจน์ และมีกริยาหลัก (play) อยู่ในประโยค'],
      },
      {
        promptTh: 'เติมคำในช่องว่างให้เป็นคำถามอดีต: ____ you see Ploy yesterday?',
        acceptedAnswers: ['Did', 'did'],
        explanationTh: 'คำว่า yesterday บอกอดีต จึงใช้ Did นำหน้าประธาน',
        hints: ['สังเกตคำบอกเวลา yesterday ที่แสดงอดีต'],
      },
      {
        promptTh: 'ข้อใดเป็นประโยคคำถาม Yes/No ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Are you like coffee?' },
          { id: 'B', text: 'Do you are tired?' },
          { id: 'C', text: 'Are you tired?' },
          { id: 'D', text: 'Does you like coffee?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'tired เป็นคำคุณศัพท์ ใช้คู่กับ verb to be จึงสลับ Are มาหน้า you เป็น "Are you tired?"',
        hints: ['tired ไม่ใช่กริยาหลัก แต่เป็น Adjective ที่ใช้กับ verb to be'],
      },
      {
        promptTh: 'แก้คำผิดในประโยค: "Does Somchai works on Sunday?" (พิมพ์เฉพาะคำกริยาที่ถูกต้อง)',
        acceptedAnswers: ['work'],
        explanationTh: 'หลัง Does กริยาหลักต้องเป็นรูปฐาน คือ work ไม่เติม -s',
        hints: ['เมื่อมี Does ช่วยแล้ว กริยาหลักต้องตัด -s ออก'],
      },
      {
        promptTh: 'เปลี่ยนประโยค "They visited Phuket last month." เป็นคำถาม Yes/No',
        acceptedAnswers: ['Did they visit Phuket last month?', 'Did they visit Phuket last month'],
        explanationTh: 'Past Simple ใช้ Did นำหน้า แล้วเปลี่ยน visited กลับเป็นรูปฐาน visit',
        hints: ['ขึ้นต้นด้วย Did และเปลี่ยน visited เป็นรูปฐาน'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคคำถามที่ถูกต้องตามหลักไวยากรณ์',
        options: [
          { id: 'A', text: 'Did she finished her homework?' },
          { id: 'B', text: 'Did she finish her homework?' },
          { id: 'C', text: 'Does she finished her homework?' },
          { id: 'D', text: 'Was she finish her homework?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Did + ประธาน + กริยาช่อง 1 รูปฐาน (finish)',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: ____ the library open at 8 a.m. every day?',
        acceptedAnswers: ['Does', 'does'],
        explanationTh: 'every day เป็น Present Simple และ the library เป็นเอกพจน์ จึงใช้ Does',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: ____ your parents at home last night?',
        options: [
          { id: 'A', text: 'Did' },
          { id: 'B', text: 'Do' },
          { id: 'C', text: 'Were' },
          { id: 'D', text: 'Are' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ไม่มีกริยาหลักอื่นในประโยค (at home เป็น PP) และเป็นอดีต (last night) กับประธานพหูพจน์ จึงใช้ Were',
      },
      {
        promptTh: 'เติมคำกริยาในรูปที่ถูกต้อง: Does he ____ (speak) French?',
        acceptedAnswers: ['speak'],
        explanationTh: 'หลัง Does ต้องใช้กริยาหลักรูปฐาน speak',
      },
      {
        promptTh: 'เลือกประโยคที่ผิดหลักไวยากรณ์',
        options: [
          { id: 'A', text: 'Is she your classmate?' },
          { id: 'B', text: 'Do they live near here?' },
          { id: 'C', text: 'Have you seen this movie?' },
          { id: 'D', text: 'Do you be happy today?' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'ห้ามใช้ Do คู่กับ be ควรเขียนว่า "Are you happy today?"',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: ____ it raining outside right now?',
        acceptedAnswers: ['Is', 'is'],
        explanationTh: 'โครงสร้าง Present Progressive ใช้ Is นำหน้าประธาน it',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็นประโยคคำถาม Yes/No ที่ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'Does your friend lives in Bangkok?' },
          { id: 'B', text: 'Do your friend live in Bangkok?' },
          { id: 'C', text: 'Does your friend live in Bangkok?' },
          { id: 'D', text: 'Is your friend live in Bangkok?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'your friend เป็นเอกพจน์ ใช้ Does และกริยาหลัก live อยู่ในรูปฐาน',
        distractorExplanations: {
          A: 'กริยาหลัก lives เติม -s ซ้ำหลัง Does',
          B: 'Do ใช้กับพหูพจน์ แต่ your friend เป็นเอกพจน์',
          D: 'Is ใช้กับ V-ing หรือ Adj/NP ไม่ใช้กับกริยารูปฐาน live',
        },
      },
      {
        promptTh: 'ข้อใดใช้กริยาช่วยในอดีตได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Did you went to school yesterday?' },
          { id: 'B', text: 'Did you go to school yesterday?' },
          { id: 'C', text: 'Were you go to school yesterday?' },
          { id: 'D', text: 'Do you went to school yesterday?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Did + you + go (รูปฐาน) ถูกต้องตามโครงสร้าง Past Simple Question',
        distractorExplanations: {
          A: 'went เป็นรูปอดีต ไม่ใช่รูปฐาน',
          C: 'Were ไม่ใช้กับกริยารูปฐาน go',
          D: 'Do ใช้กับปัจจุบัน และ went ผิดรูปหลัง Do',
        },
      },
      {
        promptTh: 'เลือกประโยคคำถามที่ถูกต้องสำหรับประโยคบอกเล่า "She was late for class."',
        options: [
          { id: 'A', text: 'Did she be late for class?' },
          { id: 'B', text: 'Does she late for class?' },
          { id: 'C', text: 'Was she late for class?' },
          { id: 'D', text: 'Was she be late for class?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'กริยาหลักคือ was จึงสลับ was มาหน้าประธาน she โดยตรง',
        distractorExplanations: {
          A: 'ไม่ใช้ Did กับกริยา be',
          B: 'ไม่มีกริยา be และเป็นอดีตไม่ใช้ Does',
          D: 'ใช้ was ซ้ำซ้อนกับ be',
        },
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: ____ your sister and brother like spicy food?',
        acceptedAnswers: ['Do', 'do'],
        explanationTh: 'ประธานคือ your sister and brother (2 คน = พหูพจน์) จึงใช้ Do',
      },
      {
        promptTh: 'ข้อใดถูกต้องเมื่อถามด้วย Present Perfect?',
        options: [
          { id: 'A', text: 'Do you have finished the report?' },
          { id: 'B', text: 'Have you finished the report?' },
          { id: 'C', text: 'Did you finished the report?' },
          { id: 'D', text: 'Are you finished the report?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Present Perfect มีกริยาช่วย Have อยู่แล้ว จึงย้าย Have มาหน้า you ได้ทันที',
        distractorExplanations: {
          A: 'ห้ามเติม Do หน้ากริยาช่วย Have',
          C: 'หลัง Did ต้องใช้ finish รูปฐาน ไม่ใช่ finished',
          D: 'Are + finished ไม่ใช่โครงสร้าง Present Perfect Active สำหรับถามว่าทำเสร็จหรือยัง',
        },
      },
      {
        promptTh: 'เปลี่ยนประโยค "Tom plays tennis every weekend." เป็นคำถาม Yes/No',
        acceptedAnswers: ['Does Tom play tennis every weekend?', 'Does Tom play tennis every weekend'],
        explanationTh: 'Tom เป็นเอกพจน์บุรุษที่ 3 จึงใช้ Does และตัด -s จาก plays เป็น play',
      },
    ],
    summary: [
      'ประโยคคำถาม Yes/No ต้องนำกริยาช่วยหรือกริยา be มาวางหน้าประธานเสมอ (Subject-Auxiliary Inversion)',
      'กริยาหลักทั่วไปใน Present/Past Simple ต้องใช้ Do / Does / Did เข้ามาช่วย และเปลี่ยนกริยาหลักกลับเป็นรูปฐาน (Base Form)',
      'ห้ามใช้ Do / Does / Did ร่วมกับกริยา be หรือกริยาช่วยตัวอื่นที่มีอยู่แล้วในประโยค',
    ],
    summaryEn: 'Form Yes/No questions by inverting the auxiliary (or verb be) before the subject, using do/does/did with a base-form main verb when no other auxiliary exists.',
    relatedLessons: ['F-M08-L02', 'F-M08-L05', 'F-M08-L08'],
    nextLessonId: 'F-M08-L02',
  }),

  // =========================================================================
  // F-M08-L02: WH-Questions
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L02',
    titleEn: 'WH-Questions',
    titleTh: 'ประโยคคำถามที่ขึ้นต้นด้วยคำแสดงคำถาม (WH-Questions)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M08-L01'],
    objectives: [
      {
        th: 'เลือกใช้คำแสดงคำถาม (who, what, where, when, why, how, which, whose) ให้ตรงกับข้อมูลที่ต้องการถามได้',
        en: 'Select the appropriate WH-word for the target information.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจลำดับคำมาตรฐานของ WH-Question (WH-word + Auxiliary + Subject + Main Verb)',
        en: 'Understand the standard word order of WH-questions with auxiliary inversion.',
        bloom: 'understanding',
      },
      {
        th: 'สร้างประโยคคำถาม WH-Questions ในกาลและบริบทต่าง ๆ ได้อย่างถูกต้อง',
        en: 'Construct grammatically accurate WH-questions across tenses and contexts.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'ประโยคคำถาม WH-Questions (Information Questions) คือประโยคคำถามที่ใช้คำแสดงคำถาม (เช่น what, where, when, why, who, how) วางไว้ต้นประโยคเพื่อขอข้อมูลเฉพาะเจาะจง ไม่ใช่แค่ตอบ Yes หรือ No โดยยังคงต้องสลับกริยาช่วยมาหน้าประธานตามหลังคำ WH-word (ยกเว้นกรณี Subject Question)',
      en: 'A WH-question (information question) begins with an interrogative word (what, where, when, why, who, how, etc.) to request specific information, normally followed by auxiliary-subject inversion.',
      altNoteTh: 'ภาษาไทยมักวางคำถามไว้ท้ายประโยค เช่น "คุณอยู่ที่ไหน?" แต่ภาษาอังกฤษต้องย้าย WH-word มาไว้หน้าสุดของประโยค (WH-movement)',
    },
    concepts: [
      {
        headingTh: '1. ความหมายและหน้าที่ของกลุ่มคำ WH-words',
        explanationTh: 'คำแสดงคำถามแต่ละคำถามหาข้อมูลต่างกัน: What (สิ่งของ/การกระทำ), Who (บุคคล), Where (สถานที่), When (เวลา), Why (เหตุผล), Which (ตัวเลือกจำกัด), Whose (ความเป็นเจ้าของ) และ How (วิธีการ/สภาพ รวมถึง How many, How much, How long, How often)',
        whyItMattersTh: 'การเลือก WH-word ให้ตรงกับประเภทของข้อมูลที่ต้องการถามช่วยป้องกันการสื่อสารคลาดเคลื่อน เช่น ระหว่าง What กับ Which หรือ How many กับ How much',
      },
      {
        headingTh: '2. โครงสร้าง WH-word + Yes/No Question',
        explanationTh: 'หลักจำง่ายที่สุดสำหรับ WH-Questions ทั่วไปคือ นำ WH-word มาวางหน้าโครงสร้างคำถาม Yes/No ทันที เช่น "do you live" → "Where do you live?", "is she crying" → "Why is she crying?"',
        whyItMattersTh: 'ผู้เรียนมักลืมกริยาช่วยหลัง WH-word เช่น พูดว่า "Where you live?" ซึ่งขาด do-support และผิดไวยากรณ์มาตรฐาน',
      },
    ],
    rules: [
      {
        ruleTh: 'วาง WH-word ไว้หน้าสุดของประโยค ตามด้วยกริยาช่วย (do/does/did/be/modal) + ประธาน + กริยาหลัก',
        scopeTh: 'ใช้กับ WH-Questions ทั่วไปที่ถามถึงกรรม สถานที่ เวลา เหตุผล หรือวิธีการ',
      },
      {
        ruleTh: 'กลุ่มคำนามหรือคำขยายที่ติดกับ What, Which, Whose, How (เช่น What time, Which book, Whose bag, How many students) ต้องย้ายมาอยู่หน้าสุดพร้อมกันทั้งวลี',
        scopeTh: 'ใช้เมื่อ WH-word ทำหน้าที่เป็น Determiner หรือตัวขยาย',
      },
    ],
    patterns: [
      {
        formula: 'WH-word + Aux (do/does/did/be/modal) + Subject + V(base/participle)?',
        symbols: [
          { symbol: 'WH-word', meaningTh: 'คำหรือวลีแสดงคำถาม เช่น Where, What time, How often' },
          { symbol: 'Aux', meaningTh: 'กริยาช่วยที่สลับมาหน้าประธาน' },
          { symbol: 'Subject', meaningTh: 'ประธานของประโยค' },
        ],
        usageNoteTh: 'ใช้เมื่อคำ WH-word ไม่ได้ทำหน้าที่เป็นประธานของประโยค',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Where do you live?',
        translationTh: 'คุณอาศัยอยู่ที่ไหน?',
        analysisTh: 'Where ถามสถานที่ ตามด้วย do + you + live (รูปฐาน)',
        tokens: [
          { text: 'Where', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Interrogative adverb ถามสถานที่' },
          { text: 'do', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Do-support' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'live', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'When does the train arrive?',
        translationTh: 'รถไฟมาถึงเมื่อไหร่?',
        analysisTh: 'When ถามเวลา ตามด้วย does (เพราะ the train เป็นเอกพจน์) + arrive (รูปฐาน)',
        tokens: [
          { text: 'When', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Interrogative adverb ถามเวลา' },
          { text: 'does', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยเอกพจน์' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'train', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'arrive', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Why did Nida leave early?',
        translationTh: 'ทำไมนิดาถึงกลับก่อนเวลา?',
        analysisTh: 'Why ถามเหตุผล ตามด้วย did (อดีต) + Nida + leave (รูปฐาน)',
        tokens: [
          { text: 'Why', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Interrogative adverb ถามเหตุผล' },
          { text: 'did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปอดีต' },
          { text: 'Nida', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Proper Noun ประธาน' },
          { text: 'leave', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์บอกเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Which book are you reading?',
        translationTh: 'คุณกำลังอ่านหนังสือเล่มไหนอยู่?',
        analysisTh: 'Which book ย้ายมาหน้าสุดทั้งนามวลี ตามด้วย are + you + reading',
        tokens: [
          { text: 'Which', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Interrogative determiner' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามที่ถูกถามถึง (กรรมของ reading)' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Present Progressive' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'reading', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก V-ing' },
        ],
      },
      {
        level: 'hard',
        sentence: 'How often do they practice basketball?',
        translationTh: 'พวกเขาซ้อมบาสเกตบอลบ่อยแค่ไหน?',
        analysisTh: 'How often เป็นวลีคำถามบอกความถี่ ย้ายมาหน้าสุดทั้งคู่ ตามด้วย do + they + practice',
        tokens: [
          { text: 'How', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'คำวิเศษณ์ขยาย often' },
          { text: 'often', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'ถามความถี่' },
          { text: 'do', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Do-support' },
          { text: 'they', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'practice', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'basketball', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคคำถาม WH-Question พร้อมการย้ายคำแสดงคำถาม',
      sentence: 'Where do you live?',
      translationTh: 'คุณอาศัยอยู่ที่ไหน?',
      mode: 'simplified',
      bracketNotation: '[CP [AdvP [Adv Where]] [S [Aux do] [NP [Pron you]] [VP [V live]]]]',
    },
    comparisons: [
      {
        structureA: 'What + Noun / Bare What',
        structureB: 'Which + Noun / Bare Which',
        differenceTh: 'What ใช้ถามเมื่อตัวเลือกกว้างหรือไม่จำกัด ส่วน Which ใช้ถามเมื่อมีตัวเลือกจำกัดหรือระบุขอบเขตชัดเจน',
        exampleA: 'What color do you like?',
        exampleB: 'Which color do you prefer, red or blue?',
      },
      {
        structureA: 'How many + Plural Countable Noun',
        structureB: 'How much + Uncountable Noun',
        differenceTh: 'How many ใช้ถามจำนวนของคำนามนับได้พหูพจน์ ส่วน How much ใช้ถามปริมาณของคำนามนับไม่ได้หรือถามราคา',
        exampleA: 'How many apples did you buy?',
        exampleB: 'How much water do you drink?',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำบุพบทท้ายประโยคในคำถาม WH-Questions',
        detailTh: 'ในภาษาอังกฤษทั่วไป นิยมวางคำบุพบทไว้ท้ายประโยคคำถาม เช่น "Where are you from?" หรือ "Who are you talking to?" ส่วนภาษาเขียนทางการมากอาจย้ายบุพบทมาหน้า whom/which เช่น "To whom are you speaking?"',
        registerNoteTh: 'การวางบุพบทท้ายประโยคเป็นธรรมชาติที่สุดในชีวิตประจำวัน',
        example: 'What are you looking for?',
      },
      {
        titleTh: 'ประโยคคำถามซ้อน (Embedded / Indirect Questions)',
        detailTh: 'เมื่อ WH-question ไปเป็นส่วนหนึ่งของประโยคอื่น เช่น "Do you know where she lives?" จะไม่สลับกริยาช่วยและไม่ใช้ do-support',
        example: 'Could you tell me where the station is?',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Where you are going?',
        corrected: 'Where are you going?',
        whyTh: 'ต้องสลับกริยาช่วย are มาวางหน้าประธาน you หลังคำว่า Where',
      },
      {
        incorrect: 'What time the movie starts?',
        corrected: 'What time does the movie start?',
        whyTh: 'ประโยคคำถาม Present Simple ต้องใช้ does ช่วยหน้าประธาน the movie และ start เป็นรูปฐาน',
      },
      {
        incorrect: 'How much books do you have?',
        corrected: 'How many books do you have?',
        whyTh: 'books เป็นคำนามนับได้พหูพจน์ จึงต้องใช้ How many ไม่ใช่ How much',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือก WH-word ที่เหมาะสม: "____ do you usually wake up?" — "At 6:30 a.m."',
        options: [
          { id: 'A', text: 'Where' },
          { id: 'B', text: 'When' },
          { id: 'C', text: 'Who' },
          { id: 'D', text: 'Why' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'คำตอบบอกเวลา (At 6:30 a.m.) จึงต้องถามด้วย When',
        hints: ['ดูคำตอบว่ากล่าวถึงสถานที่ เวลา หรือเหตุผล'],
      },
      {
        promptTh: 'เติมกริยาช่วยที่ถูกต้อง: Where ____ your parents live?',
        acceptedAnswers: ['do'],
        explanationTh: 'your parents เป็นพหูพจน์ใน Present Simple จึงใช้ do',
        hints: ['your parents มีหลายคน (พหูพจน์)'],
      },
      {
        promptTh: 'เลือกประโยคคำถามที่เรียงคำถูกต้อง',
        options: [
          { id: 'A', text: 'Why she did cry?' },
          { id: 'B', text: 'Why did she cry?' },
          { id: 'C', text: 'Why she cried?' },
          { id: 'D', text: 'Why did she cried?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'WH-word + did + ประธาน + กริยารูปฐาน (cry)',
        hints: ['เรียงตามสูตร: Why + did + S + V(base)'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: How ____ sugar do we need for this cake?',
        acceptedAnswers: ['much'],
        explanationTh: 'sugar เป็นคำนามนับไม่ได้ จึงใช้ How much',
        hints: ['sugar (น้ำตาล) นับได้หรือนับไม่ได้?'],
      },
      {
        promptTh: 'สร้างคำถามจากคำที่กำหนดให้ (ถามสถานที่): "you / go / last Sunday / where"',
        acceptedAnswers: ['Where did you go last Sunday?', 'Where did you go last Sunday'],
        explanationTh: 'last Sunday บอกอดีต จึงใช้ Where + did + you + go (รูปฐาน)',
        hints: ['ขึ้นต้นด้วย Where และใช้ did เพราะเป็น last Sunday'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำถามที่เหมาะสมกับคำตอบ: "Because I missed the bus."',
        options: [
          { id: 'A', text: 'When were you late?' },
          { id: 'B', text: 'Where were you late?' },
          { id: 'C', text: 'Why were you late?' },
          { id: 'D', text: 'How were you late?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'คำตอบขึ้นต้นด้วย Because ซึ่งบอกเหตุผล จึงถามด้วย Why',
      },
      {
        promptTh: 'เติมคำแสดงคำถามที่ถูกต้อง: ____ bag is this? — It is Somchai\'s.',
        acceptedAnswers: ['Whose', 'whose'],
        explanationTh: 'ถามความเป็นเจ้าของ ใช้ Whose',
      },
      {
        promptTh: 'เลือกประโยคคำถามที่ถูกต้อง',
        options: [
          { id: 'A', text: 'What does your father do?' },
          { id: 'B', text: 'What your father does?' },
          { id: 'C', text: 'What is your father do?' },
          { id: 'D', text: 'What do your father does?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'What + does + your father + do (รูปฐาน) เป็นประโยคถามอาชีพที่ถูกต้อง',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: How ____ students are there in your class?',
        acceptedAnswers: ['many'],
        explanationTh: 'students เป็นคำนามนับได้พหูพจน์ ใช้ How many',
      },
      {
        promptTh: 'เลือกคำถามที่ใช้คำบุพบทถูกต้อง',
        options: [
          { id: 'A', text: 'Where do you come?' },
          { id: 'B', text: 'Where are you come from?' },
          { id: 'C', text: 'Where do you come from?' },
          { id: 'D', text: 'From where you come?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ใช้ Where do you come from? เพื่อถามถิ่นกำเนิด',
      },
      {
        promptTh: 'เติมกริยาช่วยที่ถูกต้อง: What time ____ the concert start tonight?',
        acceptedAnswers: ['does', 'will'],
        explanationTh: 'the concert เป็นเอกพจน์ ใช้ does (ตารางเวลา) หรือ will (อนาคต) ได้',
        allowAmbiguousMultipleAnswers: true,
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเรียงลำดับคำใน WH-Question ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Where did you bought that jacket?' },
          { id: 'B', text: 'Where you bought that jacket?' },
          { id: 'C', text: 'Where did you buy that jacket?' },
          { id: 'D', text: 'Where were you buy that jacket?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Where + did + you + buy (รูปฐาน) ถูกต้องตามโครงสร้าง Past Simple WH-Question',
        distractorExplanations: {
          A: 'bought เป็นรูปอดีต ไม่ใช่รูปฐานหลัง did',
          B: 'ขาดกริยาช่วย did หน้าประธาน',
          D: 'ไม่ใช้ were ร่วมกับกริยารูปฐาน buy',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Which ได้เหมาะสมที่สุด?',
        options: [
          { id: 'A', text: 'Which is your name?' },
          { id: 'B', text: 'Which season do you like best, summer or winter?' },
          { id: 'C', text: 'Which time is it?' },
          { id: 'D', text: 'Which are you doing now?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มีตัวเลือกจำกัดชัดเจนคือ summer or winter จึงใช้ Which',
        distractorExplanations: {
          A: 'ถามชื่อทั่วไปใช้ What is your name?',
          C: 'ถามเวลาใช้ What time is it?',
          D: 'ถามสิ่งที่กำลังทำใช้ What are you doing?',
        },
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: How ____ does it take to get to the airport?',
        acceptedAnswers: ['long'],
        explanationTh: 'ถามระยะเวลาที่ใช้ในการเดินทาง ใช้ How long',
      },
      {
        promptTh: 'ข้อใดเป็นคำถามที่ถูกต้องสำหรับคำตอบ "Once a week."?',
        options: [
          { id: 'A', text: 'How long do you exercise?' },
          { id: 'B', text: 'How often do you exercise?' },
          { id: 'C', text: 'How many do you exercise?' },
          { id: 'D', text: 'How far do you exercise?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Once a week เป็นความถี่ จึงถามด้วย How often',
        distractorExplanations: {
          A: 'How long ถามระยะเวลา/ความยาว',
          C: 'How many ต้องตามด้วยคำนามนับได้พหูพจน์',
          D: 'How far ถามระยะทาง',
        },
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องเมื่อใช้ Embedded Question',
        options: [
          { id: 'A', text: 'Do you know where does he live?' },
          { id: 'B', text: 'Do you know where he lives?' },
          { id: 'C', text: 'Do you know where he live?' },
          { id: 'D', text: 'Do you know where is he live?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ประโยคคำถามซ้อนหลัง Do you know ไม่ต้องใช้ does และผันกริยา lives ตามประธาน he',
        distractorExplanations: {
          A: 'ห้ามใช้ does ซ้ำในคำถามซ้อน',
          C: 'ประธาน he ต้องใช้ lives เติม -s',
          D: 'is ใช้กับ live รูปฐานไม่ได้',
        },
      },
      {
        promptTh: 'สร้างคำถาม WH-Question จากคำตอบที่ขีดเส้นใต้: "She bought _three notebooks_."',
        acceptedAnswers: ['What did she buy?', 'What did she buy', 'How many notebooks did she buy?', 'How many notebooks did she buy'],
        explanationTh: 'ถามสิ่งของใช้ What did she buy? หรือถามจำนวนใช้ How many notebooks did she buy?',
        allowAmbiguousMultipleAnswers: true,
      },
    ],
    summary: [
      'WH-Questions ทั่วไปเรียงลำดับเป็น: WH-word + กริยาช่วย + ประธาน + กริยาหลัก',
      'What, Which, Whose, How (many/much/often/long) เมื่อมีคำนามหรือคำขยายคู่กัน ต้องย้ายมาหน้าประโยคทั้งวลี',
      'หลัง do, does, did กริยาหลักต้องเป็นรูปฐานเสมอ และเมื่อเป็นคำถามซ้อน (Do you know where...) จะไม่สลับกริยาช่วย',
    ],
    summaryEn: 'General WH-questions place the WH-phrase first, followed by auxiliary-subject inversion and a base-form main verb when using do-support.',
    relatedLessons: ['F-M08-L01', 'F-M08-L03', 'F-M08-L04'],
    nextLessonId: 'F-M08-L03',
  }),

  // =========================================================================
  // F-M08-L03: Subject Questions
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L03',
    titleEn: 'Subject Questions',
    titleTh: 'ประโยคคำถามที่ถามหาประธาน (Subject Questions)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M08-L02'],
    objectives: [
      {
        th: 'แยกแยะ Subject Question (คำถามที่ WH-word เป็นประธาน) ออกจาก Object Question ได้',
        en: 'Distinguish subject questions from object questions.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายเหตุผลที่ Subject Question ไม่ใช้ do-support (do/does/did) ตามปกติและผันกริยาตามรูปเอกพจน์',
        en: 'Explain why subject questions normally omit do-support and take singular verb agreement.',
        bloom: 'understanding',
      },
      {
        th: 'สร้างประโยค Subject Questions ทั้งใน Present และ Past Tense ได้อย่างถูกต้อง',
        en: 'Form accurate subject questions in present and past tenses.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Subject Question คือประโยคคำถามที่ใช้คำแสดงคำถาม (เช่น Who, What, Which) ทำหน้าที่เป็น "ประธาน" ของประโยคเอง เพื่อถามว่าใครหรือสิ่งใดเป็นผู้กระทำกริยา โครงสร้างนี้เรียงลำดับเหมือนประโยคบอกเล่า (S + V + O) และไม่ใช้กริยาช่วย do, does, did เข้ามาช่วยตามปกติ',
      en: 'A subject question is a WH-question in which the interrogative word (e.g., who, what, which) acts as the subject of the clause, following declarative S-V-O order without do-support.',
      altNoteTh: 'ตัวอย่างสำคัญ: "Who broke the window?" (ใครทำหน้าต่างแตก?) — Who เป็นประธาน จึงใช้ broke ทันที ไม่ใช่ "Who did break the window?"',
    },
    concepts: [
      {
        headingTh: '1. ทำไม Subject Question จึงไม่ใช้ do/does/did?',
        explanationTh: 'เพราะในภาษาอังกฤษ คำว่า Who หรือ What ใน Subject Question อยู่ที่ตำแหน่งประธานหน้าสุดของประโยคอยู่แล้ว จึงไม่มีการย้ายคำจากตำแหน่งกรรม และไม่มีความจำเป็นต้องสลับกริยาช่วยมาหน้าประธาน โครงสร้างจึงคงรูป Subject (Who/What) + Verb + Object เหมือนประโยคบอกเล่า',
        whyItMattersTh: 'ผู้เรียนมักจำกฎว่า "ประโยคคำถามต้องมี do/does/did" แล้วเผลอเติมลงใน Subject Question เช่น "Who did break the window?" ซึ่งผิดหลักธรรมชาติของภาษา',
      },
      {
        headingTh: '2. การผันกริยาหลัง Who / What ใน Present Simple',
        explanationTh: 'เมื่อใช้ Who หรือ What เป็นประธานใน Present Simple กริยามักผันเป็นรูปเอกพจน์บุรุษที่ 3 (เติม -s/-es หรือใช้ is, has) แม้ว่าคำตอบอาจมีหลายคนก็ตาม เช่น "Who wants coffee?" หรือ "What causes this problem?" (ยกเว้นเมื่อมีคำนามพหูพจน์ตามหลัง เช่น "Which students know the answer?")',
        whyItMattersTh: 'ช่วยป้องกันการลืมเติม -s ที่กริยาหลักใน Present Simple เช่น "Who know the answer?" (ผิด) → "Who knows the answer?" (ถูก)',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้โครงสร้าง WH-word (Who/What/Which + N) + กริยาแท้ (ผันตาม Tense) + กรรม/ส่วนขยาย โดยไม่ใส่ do, does, did',
        scopeTh: 'ใช้เมื่อคำ WH-word ทำหน้าที่เป็นผู้กระทำหรือประธานของประโยค',
      },
      {
        ruleTh: 'หากคำถามมีกริยาช่วยอยู่แล้วตาม Tense (เช่น is, was, has, will, can) ให้คงกริยาช่วยนั้นไว้หลัง Who/What เช่น "Who is calling?" หรือ "Who will help us?"',
        scopeTh: 'ใช้กับ Tense ที่มีกริยาช่วยในตัวหรือ Modal Verbs',
      },
    ],
    patterns: [
      {
        formula: 'Who / What + Verb (singular present or past) + (Object/Modifier)?',
        symbols: [
          { symbol: 'Who/What', meaningTh: 'ทำหน้าที่เป็นประธาน (Subject)' },
          { symbol: 'Verb', meaningTh: 'กริยาหลักที่ผันตามกาล (เช่น breaks, broke) โดยไม่ใช้ do-support' },
        ],
        usageNoteTh: 'ใช้เมื่อต้องการถามว่า "ใคร" หรือ "อะไร" เป็นผู้ทำกริยา',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Who broke the window?',
        translationTh: 'ใครทำหน้าต่างแตก?',
        analysisTh: 'Who เป็นประธานของกริยา broke จึงใช้รูปอดีต broke ทันทีโดยไม่ใช้ did',
        tokens: [
          { text: 'Who', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Interrogative pronoun ทำหน้าที่ประธาน' },
          { text: 'broke', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'window', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'easy',
        sentence: 'What happened here?',
        translationTh: 'เกิดอะไรขึ้นที่นี่?',
        analysisTh: 'What เป็นประธานของกริยา happened จึงไม่ต้องเติม did',
        tokens: [
          { text: 'What', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'happened', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'here', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์บอกสถานที่' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Who teaches English in this school?',
        translationTh: 'ใครสอนภาษาอังกฤษในโรงเรียนนี้?',
        analysisTh: 'Who เป็นประธานใน Present Simple กริยา teaches จึงเติม -es เป็นเอกพจน์',
        tokens: [
          { text: 'Who', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'teaches', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเอกพจน์เติม -es' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบท' },
          { text: 'this', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative determiner' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Which team won the match?',
        translationTh: 'ทีมไหนชนะการแข่งขัน?',
        analysisTh: 'Which team เป็นนามวลีประธาน ตามด้วยกริยาอดีต won โดยไม่มี did',
        tokens: [
          { text: 'Which', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Interrogative determiner' },
          { text: 'team', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'won', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'match', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Who has taken my dictionary?',
        translationTh: 'ใครเอาพจนานุกรมของฉันไป?',
        analysisTh: 'Who เป็นประธาน ตามด้วยกริยาช่วย has (เอกพจน์) และกริยาช่อง 3 taken',
        tokens: [
          { text: 'Who', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยเอกพจน์ Present Perfect' },
          { text: 'taken', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Participle' },
          { text: 'my', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำแสดงความเป็นเจ้าของ' },
          { text: 'dictionary', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Subject Question ที่ Who ทำหน้าที่เป็นประธานโดยตรง',
      sentence: 'Who broke the window?',
      translationTh: 'ใครทำหน้าต่างแตก?',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron Who]] [VP [V broke] [NP [Det the] [N window]]]]',
    },
    comparisons: [
      {
        structureA: 'Subject Question (Who + V)',
        structureB: 'Object Question (Who + Aux + S + V)',
        differenceTh: 'Subject Question ถามหาผู้กระทำ จึงไม่ใช้ do/does/did และเรียงตามลำดับ S + V ส่วน Object Question ถามหากรรม จึงต้องใช้ do/does/did หน้าประธาน',
        exampleA: 'Who called you? (Somchai called me.)',
        exampleB: 'Who did you call? (I called Somchai.)',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ do/does/did เพื่อเน้นย้ำใน Subject Question (Emphatic Do)',
        detailTh: 'โดยปกติไม่ใช้ do-support ใน Subject Question แต่ในภาษาพูดอาจใช้เพื่อเน้นความประหลาดใจหรือแก้ความเข้าใจผิด เช่น "Well, if John didn\'t break it, who DID break it?"',
        registerNoteTh: 'เป็นการเน้นเสียงหนักที่ did ไม่ใช่รูปแบบมาตรฐานทั่วไป',
        example: 'Wait—who DID send this letter?',
      },
      {
        titleTh: 'รูปพหูพจน์หลัง Which / How many + Noun',
        detailTh: 'แม้ Who และ What จะใช้กริยาเอกพจน์เป็นหลัก แต่หากขึ้นต้นด้วย "Which students..." หรือ "How many people..." กริยาต้องผันเป็นพหูพจน์ตามคำนามนั้น',
        example: 'How many students passed the exam?',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Who did break the window?',
        corrected: 'Who broke the window?',
        whyTh: 'Who เป็นประธาน (Subject Question) จึงไม่ใช้ did ช่วยในประโยคคำถามปกติ',
      },
      {
        incorrect: 'Who live in that big house?',
        corrected: 'Who lives in that big house?',
        whyTh: 'Who ใน Present Simple ใช้กริยาเอกพจน์ ต้องเติม -s เป็น lives',
      },
      {
        incorrect: 'What did happen yesterday?',
        corrected: 'What happened yesterday?',
        whyTh: 'What เป็นประธานของกริยา happen จึงใช้รูปอดีต happened โดยตรง',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกประโยค Subject Question ที่ถูกต้อง',
        options: [
          { id: 'A', text: 'Who did invent the telephone?' },
          { id: 'B', text: 'Who invented the telephone?' },
          { id: 'C', text: 'Who invent the telephone?' },
          { id: 'D', text: 'Who was invent the telephone?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ถามหาผู้ประดิษฐ์ (ประธาน) ใช้ Who + กริยาอดีต invented ทันทีโดยไม่ใช้ did',
        hints: ['Who ทำหน้าที่เป็นประธาน จึงไม่ต้องใส่ did'],
      },
      {
        promptTh: 'เติมกริยาในรูปที่ถูกต้อง: Who ____ (want) some more tea?',
        acceptedAnswers: ['wants'],
        explanationTh: 'Who ใน Present Simple ใช้กริยาเอกพจน์ จึงเติม -s เป็น wants',
        hints: ['Who นับเป็นเอกพจน์บุรุษที่ 3 ใน Present Simple'],
      },
      {
        promptTh: 'ข้อใดคือ Subject Question?',
        options: [
          { id: 'A', text: 'Who did you meet at the mall?' },
          { id: 'B', text: 'What does she eat for lunch?' },
          { id: 'C', text: 'What made that loud noise?' },
          { id: 'D', text: 'Where did they go?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'What made that loud noise? มี What เป็นประธานของกริยา made และไม่มี did',
        hints: ['มองหาคำถามที่ไม่มี do/does/did และ WH-word อยู่หน้ากริยาหลักโดยตรง'],
      },
      {
        promptTh: 'แก้ประโยคที่ผิด: "What did cause the fire?" (พิมพ์ประโยคที่ถูกต้อง)',
        acceptedAnswers: ['What caused the fire?', 'What caused the fire'],
        explanationTh: 'What เป็นประธานของ cause จึงตัด did ออกแล้วเปลี่ยน cause เป็น caused',
        hints: ['ตัด did ออกแล้วผัน cause เป็นอดีต'],
      },
      {
        promptTh: 'สร้าง Subject Question จากประโยคนี้โดยถามส่วนที่ขีดเส้นใต้: "_Anna_ won the first prize."',
        acceptedAnswers: ['Who won the first prize?', 'Who won the first prize'],
        explanationTh: 'Anna เป็นคนและทำหน้าที่ประธาน จึงแทนด้วย Who แล้วคงกริยา won ไว้เหมือนเดิม',
        hints: ['เปลี่ยน Anna เป็น Who แล้วคงส่วนที่เหลือไว้'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง',
        options: [
          { id: 'A', text: 'Who does clean the classroom every morning?' },
          { id: 'B', text: 'Who cleans the classroom every morning?' },
          { id: 'C', text: 'Who clean the classroom every morning?' },
          { id: 'D', text: 'Who is clean the classroom every morning?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Who เป็นประธานใน Present Simple จึงใช้ cleans (เอกพจน์) โดยไม่ใช้ does',
      },
      {
        promptTh: 'เติมคำกริยาที่ถูกต้อง: Which bus ____ (go) to Siam Square?',
        acceptedAnswers: ['goes'],
        explanationTh: 'Which bus เป็นประธานเอกพจน์ กริยาจึงเติม -es เป็น goes',
      },
      {
        promptTh: 'เลือกคำถามที่เหมาะสมกับคำตอบ: "_My brother_ cooked dinner tonight."',
        options: [
          { id: 'A', text: 'Who did you cook dinner?' },
          { id: 'B', text: 'Who cooked dinner tonight?' },
          { id: 'C', text: 'Who did cook dinner tonight?' },
          { id: 'D', text: 'What cooked dinner tonight?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'My brother เป็นประธานที่เป็นคน จึงถามว่า Who cooked dinner tonight?',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: How many people ____ (come) to the party last night?',
        acceptedAnswers: ['came'],
        explanationTh: 'How many people เป็นประธานของกริยาในอดีต (last night) จึงใช้ came',
      },
      {
        promptTh: 'ข้อใดใช้กริยาช่วยถูกต้องใน Subject Question?',
        options: [
          { id: 'A', text: 'Who are knocking at the door?' },
          { id: 'B', text: 'Who is knocking at the door?' },
          { id: 'C', text: 'Who does knocking at the door?' },
          { id: 'D', text: 'Who knocking at the door?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Who ใช้กริยาเอกพจน์ is ตามด้วย V-ing (knocking)',
      },
      {
        promptTh: 'เปลี่ยนประโยค "A heavy storm damaged the bridge." ให้เป็น Subject Question ถามหาประธาน',
        acceptedAnswers: ['What damaged the bridge?', 'What damaged the bridge'],
        explanationTh: 'A heavy storm เป็นสิ่งของ/ปรากฏการณ์ จึงแทนด้วย What แล้วคง damaged the bridge ไว้',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็น Subject Question ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Who did write this poem?' },
          { id: 'B', text: 'Who wrote this poem?' },
          { id: 'C', text: 'Who writes did this poem?' },
          { id: 'D', text: 'Who was write this poem?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Who เป็นประธาน จึงใช้กริยาอดีต wrote ทันทีโดยไม่ใส่ did',
        distractorExplanations: {
          A: 'Subject Question ปกติไม่ใช้ did',
          C: 'เรียงคำผิดและใช้ did ซ้ำซ้อน',
          D: 'was ไม่ใช้กับกริยารูปฐาน write ในประโยค Active',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Agreement กับ Subject Question ถูกต้อง?',
        options: [
          { id: 'A', text: 'Who know the truth?' },
          { id: 'B', text: 'Who knows the truth?' },
          { id: 'C', text: 'Who does knows the truth?' },
          { id: 'D', text: 'Who do know the truth?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Who เป็นประธานเอกพจน์ใน Present Simple จึงใช้ knows',
        distractorExplanations: {
          A: 'ลืมเติม -s ที่กริยา know',
          C: 'ใช้ does ร่วมกับ Subject Question และเติม -s ซ้ำ',
          D: 'Subject Question ไม่ใช้ do',
        },
      },
      {
        promptTh: 'เติมกริยาในรูปที่ถูกต้อง: What ____ (make) you so happy today?',
        acceptedAnswers: ['makes', 'made'],
        explanationTh: 'What เป็นประธานเอกพจน์ ใช้ makes (ปัจจุบัน) หรือ made (อดีต) โดยไม่ใช้ does/did',
        allowAmbiguousMultipleAnswers: true,
      },
      {
        promptTh: 'ข้อใดต่างจากพวก (เป็น Object Question ไม่ใช่ Subject Question)?',
        options: [
          { id: 'A', text: 'Who called you last night?' },
          { id: 'B', text: 'What fell off the table?' },
          { id: 'C', text: 'Who did you call last night?' },
          { id: 'D', text: 'Which student answered first?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Who did you call last night? มี you เป็นประธาน และ Who เป็นกรรม จึงเป็น Object Question',
        distractorExplanations: {
          A: 'Who เป็นประธานผู้โทร (Subject Question)',
          B: 'What เป็นประธานที่ตกลงมา (Subject Question)',
          D: 'Which student เป็นประธานผู้ตอบ (Subject Question)',
        },
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องสำหรับคำถาม: "Which key ____ the front door?"',
        options: [
          { id: 'A', text: 'open' },
          { id: 'B', text: 'opens' },
          { id: 'C', text: 'does open' },
          { id: 'D', text: 'opening' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Which key เป็นประธานเอกพจน์ จึงใช้ opens',
        distractorExplanations: {
          A: 'key เป็นเอกพจน์ กริยาต้องเติม -s',
          C: 'ไม่ใช้ does ใน Subject Question ปกติ',
          D: 'ขาดกริยาช่วย is หน้า opening',
        },
      },
      {
        promptTh: 'สร้าง Subject Question จากคำตอบ: "_Somchai_ helped the old man cross the street."',
        acceptedAnswers: ['Who helped the old man cross the street?', 'Who helped the old man cross the street'],
        explanationTh: 'แทนประธาน Somchai ด้วย Who และคงส่วนที่เหลือของประโยคไว้เหมือนเดิม',
      },
    ],
    summary: [
      'Subject Questions คือคำถามที่ Who, What หรือ Which ทำหน้าที่เป็นประธานของประโยคเอง',
      'Subject Questions เรียงคำแบบประโยคบอกเล่า (WH-word + Verb + Object) และไม่ใช้ do, does, did ตามปกติ',
      'เมื่อ Who หรือ What เป็นประธานใน Present Simple กริยาต้องผันเป็นรูปเอกพจน์ (เติม -s/-es หรือใช้ is/has)',
    ],
    summaryEn: 'Subject questions use Who/What/Which as the subject in S-V-O order without do-support, taking singular verb agreement in the present simple.',
    relatedLessons: ['F-M08-L02', 'F-M08-L04', 'F-M08-L01'],
    nextLessonId: 'F-M08-L04',
  }),

  // =========================================================================
  // F-M08-L04: Object Questions
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L04',
    titleEn: 'Object Questions',
    titleTh: 'ประโยคคำถามที่ถามหากรรม (Object Questions)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M08-L03'],
    objectives: [
      {
        th: 'ระบุได้ว่าคำแสดงคำถาม (Who, What, Which) ในประโยคทำหน้าที่เป็นกรรม (Object) ของกริยาหรือบุพบท',
        en: 'Identify when a WH-word functions as the object of a verb or preposition.',
        bloom: 'recognition',
      },
      {
        th: 'เปรียบเทียบโครงสร้าง Object Question กับ Subject Question ได้อย่างชัดเจน',
        en: 'Contrast the structure of object questions and subject questions.',
        bloom: 'understanding',
      },
      {
        th: 'สร้างประโยค Object Questions โดยใช้กริยาช่วย (do/does/did/be/modal) และกริยาหลักรูปฐานได้ถูกต้อง',
        en: 'Form object questions accurately using auxiliary inversion and base-form verbs.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Object Question คือประโยคคำถามที่คำแสดงคำถาม (เช่น Who, Whom, What, Which) ทำหน้าที่เป็น "กรรม" ของกริยาหรือกรรมของคำบุพบท เนื่องจากมีประธานตัวอื่นอยู่ในประโยคแล้ว จึงต้องใช้โครงสร้างสลับกริยาช่วย (do/does/did หรือ be/modal) มาหน้าประธานตามด้วยกริยาหลักเสมอ',
      en: 'An object question is a WH-question where the interrogative word (who, whom, what, which) functions as the object of the verb or a preposition, requiring auxiliary-subject inversion (with do-support when needed).',
      altNoteTh: 'ตัวอย่าง: "Who did you meet?" — you เป็นประธาน ส่วน Who เป็นกรรมของผู้ถูกพบ จึงต้องใช้ did มาช่วย',
    },
    concepts: [
      {
        headingTh: '1. โครงสร้าง Object Question: มีประธานอยู่หลังกริยาช่วย',
        explanationTh: 'วิธีสังเกต Object Question คือ หลังคำกริยาช่วย (do/does/did/is/can) จะมี "ประธาน" (เช่น you, she, they, Tom) ปรากฏอยู่ก่อนถึงกริยาหลัก เช่น "Who did you meet?" (คุณพบใคร?) — you คือผู้พบ (ประธาน) ส่วน Who คือคนที่ถูกพบ (กรรม)',
        whyItMattersTh: 'การแยกแยะว่ามีประธานตัวอื่นอยู่หลัง WH-word หรือไม่ เป็นกุญแจสำคัญในการตัดสินใจว่าต้องใส่ do/does/did หรือไม่',
      },
      {
        headingTh: '2. การใช้ Who vs Whom และกรรมของบุพบท',
        explanationTh: 'ในการสื่อสารทั่วไปนิยมใช้ Who เป็นกรรมได้ตามปกติ เช่น "Who did you meet?" ส่วน Whom ใช้ในภาษาเขียนหรือบริบทที่เป็นทางการมาก (หรือเมื่อวางหลังบุพบทโดยตรง เช่น "With whom did you go?") หากวางบุพบทไว้ท้ายประโยค นิยมใช้ Who เช่น "Who did you go with?"',
        whyItMattersTh: 'ช่วยให้เลือกใช้ระดับภาษาได้เหมาะสมทั้งการสอบและชีวิตประจำวัน',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้โครงสร้าง WH-word (Object) + do/does/did + Subject + V(base) สำหรับ Present Simple และ Past Simple',
        scopeTh: 'ใช้เมื่อถามหากรรมของกริยาทั่วไป',
      },
      {
        ruleTh: 'หากมีกริยาช่วยอื่น (be, have, modal) ให้สลับกริยาช่วยตัวแรกมาหน้าประธานแทน do/does/did เช่น "What are you watching?"',
        scopeTh: 'ใช้กับ Continuous, Perfect และ Modal Verbs',
      },
    ],
    patterns: [
      {
        formula: 'Who / What / Which + Aux (do/does/did) + Subject + V(base) + (Prep)?',
        symbols: [
          { symbol: 'Who/What/Which', meaningTh: 'กรรมที่ย้ายมาอยู่หน้าประโยค' },
          { symbol: 'Aux', meaningTh: 'กริยาช่วยที่ผันตามประธานและกาล' },
          { symbol: 'Subject', meaningTh: 'ผู้กระทำกริยาในประโยค' },
        ],
        usageNoteTh: 'ตำแหน่งหลัง V(base) จะว่างไว้เพราะกรรมถูกย้ายไปเป็น WH-word หน้าประโยคแล้ว',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Who did you meet?',
        translationTh: 'คุณไปเจอใครมา?',
        analysisTh: 'you เป็นประธาน ส่วน Who เป็นกรรมของกริยา meet จึงใช้ did มาช่วย',
        tokens: [
          { text: 'Who', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของกริยา meet' },
          { text: 'did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปอดีต' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'meet', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'What do you want?',
        translationTh: 'คุณต้องการอะไร?',
        analysisTh: 'you เป็นประธาน What เป็นกรรมของ want จึงใช้ do นำหน้า you',
        tokens: [
          { text: 'What', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ want' },
          { text: 'do', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Do-support' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'want', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'What does Malee study at university?',
        translationTh: 'มาลีเรียนอะไรที่มหาวิทยาลัย?',
        analysisTh: 'Malee เป็นประธานเอกพจน์ จึงใช้ does และ study เป็นรูปฐาน ส่วน What เป็นกรรม',
        tokens: [
          { text: 'What', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ study' },
          { text: 'does', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยเอกพจน์' },
          { text: 'Malee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Proper Noun ประธาน' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบท' },
          { text: 'university', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Who are they waiting for?',
        translationTh: 'พวกเขากำลังรอใครอยู่?',
        analysisTh: 'they เป็นประธาน และ Who เป็นกรรมของคำบุพบท for ที่อยู่ท้ายประโยค',
        tokens: [
          { text: 'Who', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท for' },
          { text: 'are', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Present Progressive' },
          { text: 'they', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'waiting', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก V-ing' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบทท้ายประโยค' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Which movie did your friends watch last night?',
        translationTh: 'เพื่อนของคุณดูหนังเรื่องไหนเมื่อคืนนี้?',
        analysisTh: 'Which movie เป็นนามวลีกรรมที่ย้ายมาหน้าสุด ตามด้วย did + your friends (S) + watch (V)',
        tokens: [
          { text: 'Which', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Interrogative determiner' },
          { text: 'movie', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ watch' },
          { text: 'did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปอดีต' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำแสดงความเป็นเจ้าของ' },
          { text: 'friends', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'watch', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'last', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ขยาย night' },
          { text: 'night', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'ส่วนบอกเวลา' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Object Question ที่มี Did ช่วยหน้าประธาน',
      sentence: 'Who did you meet?',
      translationTh: 'คุณไปเจอใครมา?',
      mode: 'simplified',
      bracketNotation: '[CP [NP [Pron Who]] [S [Aux did] [NP [Pron you]] [VP [V meet]]]]',
    },
    comparisons: [
      {
        structureA: 'Object Question (Who did you invite?)',
        structureB: 'Subject Question (Who invited you?)',
        differenceTh: 'ใน Object Question ผู้พูดรู้ว่าใครเป็นคนทำ (you) แต่ไม่รู้ว่าทำกับใคร จึงใช้ did ช่วย; ใน Subject Question ไม่รู้ว่าใครเป็นคนทำ จึงไม่ใช้ did',
        exampleA: 'Who did you invite to the party? (I invited Pim.)',
        exampleB: 'Who invited you to the party? (Pim invited me.)',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ Whom ในภาษาทางการ',
        detailTh: 'เมื่อย้ายคำบุพบทมาหน้าคำถามในภาษาเขียนทางการ ต้องใช้ Whom แทน Who เสมอ (ห้ามใช้ *To who)',
        registerNoteTh: 'ใช้ในเอกสารทางการหรือข้อสอบไวยากรณ์ระดับสูง',
        example: 'To whom did you send the email?',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Who you met at the station?',
        corrected: 'Who did you meet at the station?',
        whyTh: 'Who เป็นกรรมและ you เป็นประธาน จึงต้องใส่ did หน้า you และเปลี่ยน met เป็น meet',
      },
      {
        incorrect: 'What did she bought?',
        corrected: 'What did she buy?',
        whyTh: 'หลัง did กริยาหลักต้องเป็นรูปฐาน buy ไม่ใช่ bought',
      },
      {
        incorrect: 'Who does she likes?',
        corrected: 'Who does she like?',
        whyTh: 'หลัง does กริยาหลักต้องเป็นรูปฐาน like ไม่เติม -s',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือก Object Question ที่ถูกต้อง',
        options: [
          { id: 'A', text: 'What you did yesterday?' },
          { id: 'B', text: 'What did you do yesterday?' },
          { id: 'C', text: 'What did you yesterday?' },
          { id: 'D', text: 'What do you did yesterday?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'What (O) + did (Aux) + you (S) + do (V base) + yesterday',
        hints: ['ต้องมีทั้งกริยาช่วย did และกริยาหลัก do'],
      },
      {
        promptTh: 'เติมกริยาช่วยที่ถูกต้อง: Who ____ Somchai call this morning?',
        acceptedAnswers: ['did'],
        explanationTh: 'Somchai เป็นประธานและถามเหตุการณ์เมื่อเช้านี้ (อดีต) จึงใช้ did',
        hints: ['this morning ในบริบทนี้มักหมายถึงช่วงเช้าที่ผ่านมาแล้ว'],
      },
      {
        promptTh: 'ข้อใดเป็น Object Question?',
        options: [
          { id: 'A', text: 'Who won the game?' },
          { id: 'B', text: 'What caused the delay?' },
          { id: 'C', text: 'Who did you see?' },
          { id: 'D', text: 'Which bus goes downtown?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Who did you see? มีประธานคือ you และถามหากรรม Who',
        hints: ['มองหาประโยคที่มีประธานตัวอื่นอยู่หลังกริยาช่วย'],
      },
      {
        promptTh: 'แก้ประโยคที่ผิด: "What she wants to drink?" (พิมพ์ประโยคที่ถูกต้อง)',
        acceptedAnswers: ['What does she want to drink?', 'What does she want to drink'],
        explanationTh: 'she เป็นประธานเอกพจน์ จึงต้องใส่ does หน้า she และตัด -s ที่ want',
        hints: ['ใส่ does หน้า she แล้วเปลี่ยน wants เป็น want'],
      },
      {
        promptTh: 'สร้าง Object Question ถามคำที่ขีดเส้นใต้: "They visited _their grandparents_."',
        acceptedAnswers: ['Who did they visit?', 'Who did they visit'],
        explanationTh: 'their grandparents เป็นคนและเป็นกรรม จึงใช้ Who + did + they + visit',
        hints: ['ขึ้นต้นด้วย Who ตามด้วย did they visit'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคคำถามที่ถูกต้อง',
        options: [
          { id: 'A', text: 'Who did you talk to?' },
          { id: 'B', text: 'Who you talked to?' },
          { id: 'C', text: 'Who did you talked to?' },
          { id: 'D', text: 'To who did you talk?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Who + did + you + talk + to? ถูกต้องตามโครงสร้าง Object Question',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: What ____ your cat usually eat?',
        acceptedAnswers: ['does'],
        explanationTh: 'your cat เป็นเอกพจน์ใน Present Simple จึงใช้ does',
      },
      {
        promptTh: 'เลือกคำถามที่ตรงกับคำตอบ: "I gave the book to _Nida_."',
        options: [
          { id: 'A', text: 'Who gave the book to you?' },
          { id: 'B', text: 'Who did you give the book to?' },
          { id: 'C', text: 'What did you give to Nida?' },
          { id: 'D', text: 'Who did give the book?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ถามหา Nida ซึ่งเป็นกรรมของบุพบท to ใช้ Who did you give the book to?',
      },
      {
        promptTh: 'เติมกริยาในรูปที่ถูกต้อง: Which song did she ____ (sing) on stage?',
        acceptedAnswers: ['sing'],
        explanationTh: 'หลัง did ใช้กริยารูปฐาน sing',
      },
      {
        promptTh: 'เลือกประโยคที่ผิดหลักไวยากรณ์',
        options: [
          { id: 'A', text: 'What are you looking for?' },
          { id: 'B', text: 'Who did he invite?' },
          { id: 'C', text: 'What does this word mean?' },
          { id: 'D', text: 'What did he said to you?' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'หลัง did ต้องใช้ say รูปฐาน ไม่ใช่ said',
      },
      {
        promptTh: 'สร้าง Object Question จากคำตอบ: "He bought _a new laptop_."',
        acceptedAnswers: ['What did he buy?', 'What did he buy'],
        explanationTh: 'a new laptop เป็นสิ่งของและเป็นกรรมของ bought จึงถามว่า What did he buy?',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็น Object Question ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Who did you met at the airport?' },
          { id: 'B', text: 'Who you met at the airport?' },
          { id: 'C', text: 'Who did you meet at the airport?' },
          { id: 'D', text: 'Whom met you at the airport?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Who + did + you + meet (รูปฐาน) ถูกต้องครบถ้วน',
        distractorExplanations: {
          A: 'met เป็นรูปอดีต ไม่ใช่รูปฐานหลัง did',
          B: 'ขาดกริยาช่วย did หน้าประธาน you',
          D: 'Whom ไม่ใช้ในตำแหน่งประธาน',
        },
      },
      {
        promptTh: 'เปรียบเทียบ: ประโยคใดหมายความว่า "ใครช่วยทอม?" (Tom เป็นกรรม)',
        options: [
          { id: 'A', text: 'Who did Tom help?' },
          { id: 'B', text: 'Who helped Tom?' },
          { id: 'C', text: 'Who did help Tom?' },
          { id: 'D', text: 'Who Tom helped?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Who helped Tom? มี Who เป็นผู้ช่วย (Subject Question) และ Tom เป็นผู้ถูกช่วย',
        distractorExplanations: {
          A: 'หมายความว่า ทอมช่วยใคร (Tom เป็นประธาน)',
          C: 'ใช้ did ผิดใน Subject Question ปกติ',
          D: 'เรียงลำดับประโยคคำถามไม่ถูกต้อง',
        },
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: What ____ you thinking about?',
        acceptedAnswers: ['are', 'were'],
        explanationTh: 'Present/Past Progressive ใช้ are หรือ were หน้าประธาน you',
        allowAmbiguousMultipleAnswers: true,
      },
      {
        promptTh: 'ข้อใดใช้ Whom ร่วมกับบุพบทถูกต้องตามหลักทางการ?',
        options: [
          { id: 'A', text: 'For who did you buy this gift?' },
          { id: 'B', text: 'For whom did you buy this gift?' },
          { id: 'C', text: 'Whom did you buy this gift?' },
          { id: 'D', text: 'To who did you give it?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เมื่อวางบุพบทหน้าคำถาม ต้องใช้ whom เช่น For whom did you buy this gift?',
        distractorExplanations: {
          A: 'หลังบุพบท For ต้องใช้ whom ไม่ใช่ who',
          C: 'ขาดคำบุพบท for (ซื้อให้ใคร)',
          D: 'หลังบุพบท To ต้องใช้ whom',
        },
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องสำหรับคำตอบ "She studies _biology_."',
        options: [
          { id: 'A', text: 'What does she study?' },
          { id: 'B', text: 'What studies she?' },
          { id: 'C', text: 'What does she studies?' },
          { id: 'D', text: 'What is she study?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'What + does + she + study (รูปฐาน)',
        distractorExplanations: {
          B: 'ต้องใช้ does ช่วยกับกริยาทั่วไป',
          C: 'หลัง does ห้ามเติม -es ที่ study',
          D: 'is ใช้กับรูปฐาน study ไม่ได้',
        },
      },
      {
        promptTh: 'เปลี่ยนประโยค "They chose _the blue shirt_." เป็น Object Question ด้วย Which shirt',
        acceptedAnswers: ['Which shirt did they choose?', 'Which shirt did they choose'],
        explanationTh: 'Which shirt (O) + did + they (S) + choose (รูปฐาน)',
      },
    ],
    summary: [
      'Object Questions ถามหากรรมของกริยาหรือบุพบท โดยมีประธานตัวอื่นปรากฏอยู่หลังกริยาช่วย',
      'ต้องสลับกริยาช่วย (do/does/did หรือ be/modal) มาหน้าประธาน และคงกริยาหลักในรูปฐานเมื่อใช้ do-support',
      'สามารถวางบุพบทไว้ท้ายประโยคคำถามได้ในภาษาพูดทั่วไป (Who did you talk to?)',
    ],
    summaryEn: 'Object questions place the WH-object first and invert an auxiliary verb (do/does/did/be/modal) before the subject.',
    relatedLessons: ['F-M08-L02', 'F-M08-L03', 'F-M08-L01'],
    nextLessonId: 'F-M08-L05',
  }),

  // =========================================================================
  // F-M08-L05: Negatives
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L05',
    titleEn: 'Negatives',
    titleTh: 'ประโยคปฏิเสธ (Negatives)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M07-L01', 'F-M08-L01'],
    objectives: [
      {
        th: 'วางคำปฏิเสธ not หลังกริยาช่วยหรือกริยา be ได้ถูกต้องตามตำแหน่งในประโยค',
        en: 'Place "not" accurately after auxiliary verbs or the verb be.',
        bloom: 'recognition',
      },
      {
        th: 'เลือกใช้ do not (don\'t), does not (doesn\'t) และ did not (didn\'t) ร่วมกับกริยาหลักรูปฐานได้ถูกต้อง',
        en: 'Use do not, does not, and did not with base-form main verbs.',
        bloom: 'understanding',
      },
      {
        th: 'เปลี่ยนประโยคบอกเล่าเป็นประโยคปฏิเสธและหลีกเลี่ยงการใช้รูปปฏิเสธซ้อน (Double Negatives) ได้',
        en: 'Convert affirmative sentences into negatives while avoiding double negatives.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'ประโยคปฏิเสธ (Negative Sentences) คือประโยคที่แสดงความหมายว่าไม่เป็นจริง ไม่เกิดขึ้น หรือไม่กระทำ โดยเติมคำว่า not หลังกริยาช่วยตัวแรกหรือกริยา be (เช่น is not, cannot) หากประโยคบอกเล่าไม่มีกริยาช่วย ต้องเติม do, does หรือ did เข้ามาช่วยก่อน not และคงกริยาหลักไว้ในรูปฐาน',
      en: 'A negative sentence denies or negates a statement by placing "not" after the first auxiliary verb (or main verb be), or by inserting do/does/did + not before a base-form main verb.',
      altNoteTh: 'ในภาษาอังกฤษมาตรฐาน ห้ามวาง not หน้ากริยาหลักโดยตรงโดยไม่มีกริยาช่วย (เช่น *She not study. ผิด ต้องเป็น She does not study.)',
    },
    concepts: [
      {
        headingTh: '1. กฎการวาง not หลังกริยาช่วยตัวแรก vs การใช้ Do-support',
        explanationTh: 'ถ้าประโยคมีกริยาช่วยอยู่แล้ว (be, have, will, can, must ฯลฯ) ให้วาง not หลังกริยาช่วยตัวแรกทันที เช่น "She is not sleeping." หรือ "They have not arrived." แต่ถ้าเป็น Present Simple หรือ Past Simple ที่มีแต่กริยาหลักทั่วไป ต้องใช้ do not / does not / did not มาช่วย',
        whyItMattersTh: 'กฎเดียวกันนี้เชื่อมโยงกับประโยคคำถาม Yes/No ทำให้เรียนรู้ระบบกริยาช่วยภาษาอังกฤษได้เป็นระบบเดียว',
      },
      {
        headingTh: '2. รูปย่อ (Contractions) และข้อห้าม Double Negatives',
        explanationTh: 'ในภาษาพูดและงานเขียนทั่วไปนิยมใช้รูปย่อ เช่น don\'t, doesn\'t, didn\'t, isn\'t, aren\'t, wasn\'t, weren\'t, haven\'t, won\'t, can\'t นอกจากนี้ภาษาอังกฤษมาตรฐานใช้คำปฏิเสธเพียงตัวเดียวต่อหนึ่งประโยคย่อย เช่น ใช้ "I don\'t have any money." ไม่ใช่ "I don\'t have no money."',
        whyItMattersTh: 'การใช้ Double Negatives หรือลืมเปลี่ยนรูปกริยาหลักหลัง doesn\'t/didn\'t เป็นข้อผิดพลาดสำคัญในการสอบ',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ does not (doesn\'t) กับประธานเอกพจน์บุรุษที่ 3 และ do not (don\'t) กับประธานอื่นใน Present Simple โดยกริยาหลักต้องเป็นรูปฐานไม่เติม -s',
        scopeTh: 'ใช้ใน Present Simple Negative กับกริยาทั่วไป',
      },
      {
        ruleTh: 'ใช้ did not (didn\'t) กับประธานทุกตัวใน Past Simple และเปลี่ยนกริยาหลักเป็นรูปฐานเสมอ',
        scopeTh: 'ใช้ใน Past Simple Negative กับกริยาทั่วไป',
      },
      {
        ruleTh: 'ไม่ใช้คำปฏิเสธซ้อน (เช่น don\'t + nothing/nobody/never) ในประโยคเดียวกัน ให้เปลี่ยนเป็น anything/anybody/ever แทน',
        scopeTh: 'ใช้ในภาษาอังกฤษมาตรฐานทุกประเภท',
      },
    ],
    patterns: [
      {
        formula: 'Subject + do/does/did + not + V(base) + (Object/Modifier)',
        symbols: [
          { symbol: 'Subject', meaningTh: 'ประธานของประโยค' },
          { symbol: 'do/does/did + not', meaningTh: 'กริยาช่วยปฏิเสธ (ย่อเป็น don\'t/doesn\'t/didn\'t ได้)' },
          { symbol: 'V(base)', meaningTh: 'กริยาหลักรูปฐาน ไม่เติม -s หรือ -ed' },
        ],
        usageNoteTh: 'ใช้กับกริยาทั่วไปใน Present Simple และ Past Simple',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She does not study.',
        translationTh: 'เธอไม่ได้เรียน/ไม่ได้ทบทวนหนังสือ',
        analysisTh: 'ประธาน She เป็นเอกพจน์บุรุษที่ 3 ใช้ does not และกริยา study อยู่ในรูปฐาน',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์บุรุษที่ 3' },
          { text: 'does', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Do-support' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์ปฏิเสธ' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'They are not at home.',
        translationTh: 'พวกเขาไม่ได้อยู่ที่บ้าน',
        analysisTh: 'มีกริยา be (are) อยู่แล้ว จึงวาง not หลัง are ได้โดยตรง',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก verb to be' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์ปฏิเสธ' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบท' },
          { text: 'home', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We did not watch television last night.',
        translationTh: 'พวกเราไม่ได้ดูโทรทัศน์เมื่อคืนนี้',
        analysisTh: 'Past Simple Negative ใช้ did not + watch (รูปฐาน)',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยรูปอดีต' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์ปฏิเสธ' },
          { text: 'watch', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'television', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'last', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ขยาย night' },
          { text: 'night', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'คำบอกเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He cannot swim across the river.',
        translationTh: 'เขาไม่สามารถว่ายน้ำข้ามแม่น้ำได้',
        analysisTh: 'cannot เป็นรูปปฏิเสธของ Modal verb can (เขียนติดกันเป็นคำเดียว) ตามด้วยกริยาฐาน swim',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'cannot', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal ปฏิเสธ (รูปเต็ม)' },
          { text: 'swim', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'across', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบทบอกทิศทาง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'river', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She has not finished anything yet.',
        translationTh: 'เธอยังทำอะไรไม่เสร็จเลย',
        analysisTh: 'Present Perfect วาง not หลัง has และใช้ anything แทน nothing เพื่อเลี่ยง Double Negative',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'has', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย Present Perfect' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์ปฏิเสธ' },
          { text: 'finished', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Past Participle' },
          { text: 'anything', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Indefinite pronoun ใช้ในประโยคปฏิเสธ' },
          { text: 'yet', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'ยัง (ใช้ท้ายประโยคปฏิเสธ)' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคปฏิเสธด้วย does not และกริยารูปฐาน',
      sentence: 'She does not study.',
      translationTh: 'เธอไม่ได้เรียนหนังสือ',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [Aux does] [Adv not] [V study]]]',
    },
    comparisons: [
      {
        structureA: 'not + any / anything / anyone',
        structureB: 'no / nothing / no one (with positive verb)',
        differenceTh: 'ทั้งสองแบบให้ความหมายปฏิเสธเหมือนกัน แต่ห้ามใช้ร่วมกันในประโยคเดียว (เลือกใช้แบบใดแบบหนึ่ง)',
        exampleA: 'I do not have any time.',
        exampleB: 'I have no time.',
      },
    ],
    exceptions: [
      {
        titleTh: 'รูปย่อของ am not ในภาษาพูด',
        detailTh: 'กริยา am + not ไม่มีรูปย่อมาตรฐานว่า *amn\'t ในประโยคบอกเล่า ให้ย่อประธานกับกริยาเป็น I\'m not แทน (แต่ใน Question Tag ใช้ aren\'t I?)',
        registerNoteTh: 'I\'m not ใช้ได้ทั้งภาษาพูดและกึ่งทางการ',
        example: 'I\'m not hungry right now.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She does not studies on Sunday.',
        corrected: 'She does not study on Sunday.',
        whyTh: 'หลัง does not กริยาหลักต้องเป็นรูปฐาน (study) ห้ามเติม -es',
      },
      {
        incorrect: 'He didn\'t went to the party.',
        corrected: 'He didn\'t go to the party.',
        whyTh: 'หลัง didn\'t กริยาหลักต้องเป็นรูปฐาน (go) ไม่ใช่รูปอดีต (went)',
      },
      {
        incorrect: 'I don\'t know nothing about it.',
        corrected: 'I don\'t know anything about it.',
        whyTh: 'หลีกเลี่ยงการใช้ปฏิเสธซ้อน (don\'t + nothing) ในภาษาอังกฤษมาตรฐาน ให้เปลี่ยน nothing เป็น anything',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกประโยคปฏิเสธที่ถูกต้อง',
        options: [
          { id: 'A', text: 'Tom don\'t like spicy food.' },
          { id: 'B', text: 'Tom doesn\'t likes spicy food.' },
          { id: 'C', text: 'Tom doesn\'t like spicy food.' },
          { id: 'D', text: 'Tom not like spicy food.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Tom เป็นเอกพจน์บุรุษที่ 3 ใช้ doesn\'t + กริยารูปฐาน like',
        hints: ['ดูประธาน Tom ว่าเป็นเอกพจน์ และหลัง doesn\'t กริยาไม่เติม -s'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: They ____ (not / go) to school yesterday.',
        acceptedAnswers: ['did not go', "didn't go"],
        explanationTh: 'yesterday เป็นอดีต ใช้ did not go หรือ didn\'t go',
        hints: ['yesterday เป็นอดีต ใช้ didn\'t + กริยารูปฐาน'],
      },
      {
        promptTh: 'ข้อใดหลีกเลี่ยง Double Negative ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She didn\'t see nobody.' },
          { id: 'B', text: 'She didn\'t see anybody.' },
          { id: 'C', text: 'She didn\'t saw anybody.' },
          { id: 'D', text: 'She not saw anybody.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'didn\'t + see (รูปฐาน) + anybody ถูกต้องและไม่ซ้อนปฏิเสธ',
        hints: ['หลัง didn\'t ต้องใช้ anybody และกริยารูปฐาน'],
      },
      {
        promptTh: 'เปลี่ยนประโยค "We are ready." เป็นประโยคปฏิเสธ',
        acceptedAnswers: ['We are not ready.', 'We aren\'t ready.', 'We\'re not ready.', 'We are not ready', 'We aren\'t ready'],
        explanationTh: 'เติม not หลัง verb to be (are)',
        hints: ['วาง not หลัง are ได้เลย'],
      },
      {
        promptTh: 'แก้คำผิดในประโยค: "My sister doesn\'t has a car." (พิมพ์เฉพาะคำกริยาที่ถูกต้อง)',
        acceptedAnswers: ['have'],
        explanationTh: 'หลัง doesn\'t กริยาหลักต้องเปลี่ยนจาก has เป็นรูปฐาน have',
        hints: ['รูปฐานของ has คืออะไร?'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคปฏิเสธที่ถูกต้อง',
        options: [
          { id: 'A', text: 'I amn\'t late today.' },
          { id: 'B', text: 'I\'m not late today.' },
          { id: 'C', text: 'I don\'t am late today.' },
          { id: 'D', text: 'I not am late today.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'am not ย่อเป็น I\'m not (ไม่ใช้ *amn\'t และไม่ใช้ don\'t กับ am)',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: The shop ____ (not / open) on Mondays.',
        acceptedAnswers: ['does not open', "doesn't open"],
        explanationTh: 'The shop เป็นเอกพจน์ใน Present Simple ใช้ doesn\'t open',
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: We don\'t have ____ milk left in the fridge.',
        options: [
          { id: 'A', text: 'no' },
          { id: 'B', text: 'some' },
          { id: 'C', text: 'any' },
          { id: 'D', text: 'nothing' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในประโยคปฏิเสธ ใช้ any ร่วมกับ don\'t have',
      },
      {
        promptTh: 'เติมกริยาในรูปที่ถูกต้อง: He did not ____ (tell) me the truth.',
        acceptedAnswers: ['tell'],
        explanationTh: 'หลัง did not ต้องใช้กริยารูปฐาน tell',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์',
        options: [
          { id: 'A', text: 'She cannot speaks German.' },
          { id: 'B', text: 'She can\'t to speak German.' },
          { id: 'C', text: 'She cannot speak German.' },
          { id: 'D', text: 'She doesn\'t can speak German.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Modal verb (cannot) ตามด้วยกริยาฐาน (speak) โดยไม่มี to และไม่ใช้ doesn\'t',
      },
      {
        promptTh: 'เปลี่ยนประโยค "Nida bought a new phone." เป็นประโยคปฏิเสธ',
        acceptedAnswers: ['Nida did not buy a new phone.', "Nida didn't buy a new phone.", 'Nida did not buy a new phone', "Nida didn't buy a new phone"],
        explanationTh: 'เปลี่ยน bought เป็น did not buy / didn\'t buy',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็นประโยคปฏิเสธที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Ploy doesn\'t works on weekends.' },
          { id: 'B', text: 'Ploy don\'t work on weekends.' },
          { id: 'C', text: 'Ploy doesn\'t work on weekends.' },
          { id: 'D', text: 'Ploy isn\'t work on weekends.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Ploy เป็นเอกพจน์ ใช้ doesn\'t + work (รูปฐาน)',
        distractorExplanations: {
          A: 'ห้ามเติม -s ที่ work หลัง doesn\'t',
          B: 'Ploy เป็นเอกพจน์ ไม่ใช้ don\'t',
          D: 'isn\'t ไม่ใช้กับกริยารูปฐาน work',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องใน Past Simple Negative?',
        options: [
          { id: 'A', text: 'They didn\'t arrived on time.' },
          { id: 'B', text: 'They didn\'t arrive on time.' },
          { id: 'C', text: 'They weren\'t arrive on time.' },
          { id: 'D', text: 'They not arrived on time.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'didn\'t + arrive (รูปฐาน) ถูกต้องตามโครงสร้าง Past Simple Negative',
        distractorExplanations: {
          A: 'หลัง didn\'t ห้ามเติม -ed ที่ arrive',
          C: 'weren\'t ไม่ใช้กับกริยารูปฐาน arrive',
          D: 'ขาดกริยาช่วย did ก่อน not',
        },
      },
      {
        promptTh: 'เติมคำในช่องว่างเพื่อหลีกเลี่ยงปฏิเสธซ้อน: I didn\'t tell ____ about the secret.',
        acceptedAnswers: ['anyone', 'anybody'],
        explanationTh: 'ในประโยคปฏิเสธ ใช้ anyone หรือ anybody แทน no one / nobody',
        allowAmbiguousMultipleAnswers: true,
      },
      {
        promptTh: 'ข้อใดวางตำแหน่ง not ได้ถูกต้องใน Present Perfect?',
        options: [
          { id: 'A', text: 'He not has finished his lunch.' },
          { id: 'B', text: 'He doesn\'t have finished his lunch.' },
          { id: 'C', text: 'He has not finished his lunch.' },
          { id: 'D', text: 'He has finished not his lunch.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'วาง not หลังกริยาช่วยตัวแรก (has)',
        distractorExplanations: {
          A: 'not ต้องอยู่หลัง has ไม่ใช่หน้า has',
          B: 'Present Perfect มี has เป็นกริยาช่วยอยู่แล้ว ไม่ใช้ doesn\'t',
          D: 'not ต้องอยู่หน้ากริยาหลัก finished',
        },
      },
      {
        promptTh: 'เลือกประโยคที่มีความหมายเหมือน "There is no water in the bottle."',
        options: [
          { id: 'A', text: 'There isn\'t no water in the bottle.' },
          { id: 'B', text: 'There isn\'t any water in the bottle.' },
          { id: 'C', text: 'There doesn\'t have any water in the bottle.' },
          { id: 'D', text: 'There isn\'t some water in the bottle.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'There isn\'t any water... มีความหมายเหมือน There is no water...',
        distractorExplanations: {
          A: 'ใช้ปฏิเสธซ้อน (isn\'t + no)',
          C: 'โครงสร้าง There be ไม่ใช้ doesn\'t have',
          D: 'ในประโยคปฏิเสธทั่วไปใช้ any แทน some',
        },
      },
      {
        promptTh: 'เปลี่ยนประโยค "She has a brother." เป็นประโยคปฏิเสธ',
        acceptedAnswers: ['She does not have a brother.', "She doesn't have a brother.", 'She does not have a brother', "She doesn't have a brother"],
        explanationTh: 'ในประโยคนี้ has เป็นกริยาหลัก (แปลว่า มี) จึงใช้ doesn\'t have',
      },
    ],
    summary: [
      'ประโยคปฏิเสธวาง not หลังกริยาช่วยตัวแรกหรือกริยา be เสมอ',
      'กริยาหลักทั่วไปใน Present/Past Simple ต้องใช้ do not / does not / did not ร่วมกับกริยาหลักรูปฐาน',
      'หลีกเลี่ยง Double Negatives โดยใช้ any, anything, anyone แทน no, nothing, no one เมื่อมีคำปฏิเสธอยู่แล้ว',
    ],
    summaryEn: 'Form negatives by placing "not" after the first auxiliary (or verb be), using do/does/did + not + base verb for simple tenses, and avoiding double negatives.',
    relatedLessons: ['F-M08-L01', 'F-M08-L06', 'F-M08-L10'],
    nextLessonId: 'F-M08-L06',
  }),

  // =========================================================================
  // F-M08-L06: Modal Questions
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L06',
    titleEn: 'Modal Questions',
    titleTh: 'ประโยคคำถามที่ใช้กริยาช่วยแสดงทัศนภาวะ (Modal Questions)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M08-L01', 'F-M02-L03'],
    objectives: [
      {
        th: 'สร้างประโยคคำถาม Yes/No และ WH-Questions ด้วย Modal Verbs (can, could, will, would, should, may, must) ได้',
        en: 'Form Yes/No and WH-questions using modal verbs.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจเหตุผลที่ Modal Questions สลับตำแหน่ง Modal มาหน้าประธานโดยตรงและตามด้วยกริยาหลักรูปฐาน',
        en: 'Understand why modal questions invert the modal before the subject with a bare infinitive verb.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ Modal Verb ในประโยคคำถามเพื่อขออนุญาต ขอร้อง แนะนำ หรือถามความสามารถได้เหมาะสมกับระดับความสุภาพ',
        en: 'Use modal questions appropriately for permission, requests, advice, and ability.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Modal Questions คือประโยคคำถามที่ใช้กริยาช่วยแสดงทัศนภาวะ (Modal Auxiliary Verbs เช่น can, could, may, might, will, would, shall, should, must) โดยนำตัว Modal มาวางไว้หน้าประธานโดยตรง (Subject-Modal Inversion) และคงกริยาหลักไว้ในรูปฐาน (Bare Infinitive) โดยไม่ใช้ do, does, did และไม่เติม to หน้ากริยาหลัก',
      en: 'Modal questions are interrogative sentences formed by inverting a modal auxiliary verb (can, could, will, would, should, may, must) before the subject, followed by a bare infinitive main verb without do-support.',
      altNoteTh: 'ข้อควรระวัง: "have to" และ "need to" เป็น Semi-modals เมื่อเป็นคำถามทั่วไปต้องใช้ do/does/did ช่วย เช่น "Do you have to go?" ต่างจาก must ที่สลับได้เลย',
    },
    concepts: [
      {
        headingTh: '1. กฎทองของ Modal Questions: สลับทันที ไม่เติม -s ไม่ใส่ to และไม่ใช้ do',
        explanationTh: 'Modal Verbs ทุกตัวมีคุณสมบัติพิเศษคือ ไม่ผันรูปตามประธาน (ไม่เติม -s กับ he/she/it) และทำหน้าที่เป็นตัวสลับตำแหน่งในคำถามได้เอง เช่น "She can swim." → "Can she swim?" กริยาหลักที่ตามหลังประธานต้องเป็นรูปฐานล้วน (ไม่มี to และไม่เติม -ing/-ed/-s)',
        whyItMattersTh: 'ผู้เรียนมักเผลอเติม do ("Do you can swim?") หรือใส่ to ("Can you to swim?") ซึ่งเป็นข้อผิดพลาดที่พบบ่อยในระดับพื้นฐาน',
      },
      {
        headingTh: '2. ระดับความสุภาพและหน้าที่สื่อสารของ Modal Questions',
        explanationTh: 'Modal Questions ใช้สื่อสารหลายหน้าที่: ถามความสามารถ (Can you swim?), ขอร้องอย่างสุภาพ (Could you help me? / Would you mind...?), ขออนุญาต (May I come in? / Can I borrow your pen?), ขอคำแนะนำ (Should I call him?) และถามข้อเสนอ (Shall we start?)',
        whyItMattersTh: 'การเลือก Could/Would แทน Can/Will ช่วยให้การสื่อสารฟังดูสุภาพและเป็นมืออาชีพมากขึ้นในบริบททางการหรือกับคนแปลกหน้า',
      },
    ],
    rules: [
      {
        ruleTh: 'นำ Modal Verb มาวางหน้าประธานโดยตรง และตามด้วยกริยาหลักรูปฐาน (V base) เสมอ ห้ามใช้ do/does/did ร่วมกับ Modal แท้',
        scopeTh: 'ใช้กับ can, could, will, would, should, may, might, must, shall',
      },
      {
        ruleTh: 'สำหรับ WH-Questions ที่มี Modal ให้วาง WH-word หน้าสุด ตามด้วย Modal + ประธาน + กริยาหลักรูปฐาน (เช่น "What should I do?")',
        scopeTh: 'ใช้กับคำถามขอข้อมูลที่มี Modal Verb',
      },
    ],
    patterns: [
      {
        formula: '(WH-word) + Modal + Subject + V(base) + (Object/Modifier)?',
        symbols: [
          { symbol: 'WH-word', meaningTh: 'คำแสดงคำถาม (ใส่เฉพาะเมื่อเป็น WH-question)' },
          { symbol: 'Modal', meaningTh: 'กริยาช่วยเช่น Can, Could, Should, Will, May' },
          { symbol: 'V(base)', meaningTh: 'กริยารูปฐาน ไม่เติม -s/-ed และไม่มี to' },
        ],
        usageNoteTh: 'ใช้ได้กับประธานทุกตัวโดยไม่ต้องเปลี่ยนรูป Modal',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Can you swim?',
        translationTh: 'คุณว่ายน้ำเป็นไหม?',
        analysisTh: 'สลับ Modal "Can" มาหน้าประธาน you ตามด้วยกริยาฐาน swim',
        tokens: [
          { text: 'Can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal verb สลับหน้าประธาน' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'swim', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'May I open the window?',
        translationTh: 'ขออนุญาตเปิดหน้าต่างได้ไหมครับ/คะ?',
        analysisTh: 'ใช้ May I...? เพื่อขออนุญาตอย่างสุภาพ กริยา open เป็นรูปฐาน',
        tokens: [
          { text: 'May', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal ขออนุญาต' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'open', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'window', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Could you pass me the salt, please?',
        translationTh: 'รบกวนช่วยส่งเกลือให้ฉันหน่อยได้ไหม?',
        analysisTh: 'Could ใช้ขอร้องอย่างสุภาพกว่า Can (ไม่ได้หมายถึงอดีตในบริบทนี้)',
        tokens: [
          { text: 'Could', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal ขอร้องอย่างสุภาพ' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'pass', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO', noteTh: 'กรรมรอง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'salt', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO', noteTh: 'กรรมตรง' },
          { text: 'please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำแสดงความสุภาพ' },
        ],
      },
      {
        level: 'medium',
        sentence: 'What should we bring to the camp?',
        translationTh: 'พวกเราควรนำอะไรไปที่ค่ายบ้าง?',
        analysisTh: 'WH-word (What) + Modal (should) + ประธาน (we) + กริยาฐาน (bring)',
        tokens: [
          { text: 'What', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ bring' },
          { text: 'should', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal ขอคำแนะนำ' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'bring', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'camp', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Would you like to join our study group?',
        translationTh: 'คุณอยากจะเข้าร่วมกลุ่มติวของพวกเราไหม?',
        analysisTh: 'Would you like + to-infinitive เป็นสำนวนเชิญชวนอย่างสุภาพ (to เป็นส่วนของ like ไม่ใช่ของ would)',
        tokens: [
          { text: 'Would', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal แสดงความสุภาพ' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'like', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive marker หลัง like' },
          { text: 'join', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัง to' },
          { text: 'our', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำแสดงความเป็นเจ้าของ' },
          { text: 'study', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun modifier' },
          { text: 'group', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ join' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Modal Question ที่สลับ Modal มาหน้าประธาน',
      sentence: 'Can you swim fast?',
      translationTh: 'คุณว่ายน้ำเร็วได้ไหม?',
      mode: 'simplified',
      bracketNotation: '[S [Modal Can] [NP [Pron you]] [VP [V swim] [AdvP [Adv fast]]]]',
    },
    comparisons: [
      {
        structureA: 'True Modal (Must / Can / Should)',
        structureB: 'Semi-modal (Have to / Be able to)',
        differenceTh: 'Modal แท้สลับมาหน้าประธานได้เลยโดยไม่ต้องใช้ do ส่วน have to ต้องใช้ do/does/did มาช่วยสร้างคำถาม',
        exampleA: 'Must we wear a uniform?',
        exampleB: 'Do we have to wear a uniform?',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ Shall กับประธาน I และ we เท่านั้นในคำถามชักชวน',
        detailTh: 'ในภาษาอังกฤษสมัยใหม่ Shall มักใช้ในประโยคคำถามกับ I หรือ we เพื่อเสนอความช่วยเหลือหรือชวนทำสิ่งใดสิ่งหนึ่ง (เช่น "Shall we go?") ไม่นิยมใช้กับ he/she/they',
        registerNoteTh: 'สุภาพและเป็นธรรมชาติเมื่อใช้กับ I/we',
        example: 'Shall I carry that bag for you?',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Do you can speak Japanese?',
        corrected: 'Can you speak Japanese?',
        whyTh: 'ห้ามใช้ Do ร่วมกับ Modal Verb (can) ให้สลับ Can มาหน้า you โดยตรง',
      },
      {
        incorrect: 'Should she goes to the doctor?',
        corrected: 'Should she go to the doctor?',
        whyTh: 'หลัง Modal Verb กริยาหลักต้องเป็นรูปฐานเสมอ ห้ามเติม -es แม้ประธานจะเป็น she',
      },
      {
        incorrect: 'Can you to help me?',
        corrected: 'Can you help me?',
        whyTh: 'หลัง Modal Verb ใช้กริยาฐานล้วน ไม่มี to คั่น',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกประโยคคำถามที่ใช้ Modal ถูกต้อง',
        options: [
          { id: 'A', text: 'Do you can play the piano?' },
          { id: 'B', text: 'Can you play the piano?' },
          { id: 'C', text: 'Can you to play the piano?' },
          { id: 'D', text: 'Are you can play the piano?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'สลับ Can มาหน้า you และตามด้วยกริยาฐาน play โดยไม่ใส่ do หรือ to',
        hints: ['Modal verb สลับมาหน้าประธานได้เลย ไม่ต้องใช้ do หรือ to'],
      },
      {
        promptTh: 'เติมกริยาในรูปที่ถูกต้อง: Should he ____ (take) an umbrella?',
        acceptedAnswers: ['take'],
        explanationTh: 'หลัง should กริยาหลักต้องเป็นรูปฐานคือ take (ไม่เติม -s)',
        hints: ['Modal verb ตามด้วยกริยารูปฐานเสมอ'],
      },
      {
        promptTh: 'ข้อใดเป็นคำถามขออนุญาตที่สุภาพและถูกต้อง?',
        options: [
          { id: 'A', text: 'May I use your phone?' },
          { id: 'B', text: 'Do I may use your phone?' },
          { id: 'C', text: 'May I to use your phone?' },
          { id: 'D', text: 'Am I may use your phone?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'May I + V(base)? เป็นโครงสร้างขออนุญาตที่สุภาพและถูกต้อง',
        hints: ['May สลับหน้า I และตามด้วย use รูปฐาน'],
      },
      {
        promptTh: 'แก้คำผิดในประโยค: "Will she comes tomorrow?" (พิมพ์เฉพาะคำกริยาที่ถูกต้อง)',
        acceptedAnswers: ['come'],
        explanationTh: 'หลัง Modal verb "will" ต้องใช้กริยารูปฐาน come ไม่เติม -s',
        hints: ['ตัด -s ออกจาก comes'],
      },
      {
        promptTh: 'เรียงคำให้เป็นประโยคคำถามที่ถูกต้อง: "we / what / should / buy"',
        acceptedAnswers: ['What should we buy?', 'What should we buy'],
        explanationTh: 'WH-word + Modal (should) + Subject (we) + V(base) (buy)',
        hints: ['ขึ้นต้นด้วย What ตามด้วย should we buy'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคคำถามที่ถูกต้องสำหรับ semi-modal "have to"',
        options: [
          { id: 'A', text: 'Have you to leave early?' },
          { id: 'B', text: 'Do you have to leave early?' },
          { id: 'C', text: 'Do you must leave early?' },
          { id: 'D', text: 'Are you have to leave early?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'have to ต้องใช้ Do/Does/Did ช่วยในประโยคคำถาม: Do you have to...?',
      },
      {
        promptTh: 'เติมคำในช่องว่างเพื่อชักชวนอย่างสุภาพ: ____ we dance?',
        acceptedAnswers: ['Shall', 'shall'],
        explanationTh: 'ใช้ Shall we...? เพื่อชวนทำกิจกรรมร่วมกัน',
      },
      {
        promptTh: 'เลือกคำถามที่ขอร้องอย่างสุภาพที่สุด',
        options: [
          { id: 'A', text: 'Could you speak a little slower, please?' },
          { id: 'B', text: 'Do you could speak slower?' },
          { id: 'C', text: 'Could you to speak slower?' },
          { id: 'D', text: 'Could you speaking slower?' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Could you + V(base) + please? เป็นการขอร้องที่สุภาพและถูกต้อง',
      },
      {
        promptTh: 'เติมคำกริยาที่ถูกต้อง: When will the train ____ (arrive)?',
        acceptedAnswers: ['arrive'],
        explanationTh: 'หลัง will ใช้กริยารูปฐาน arrive',
      },
      {
        promptTh: 'เลือกประโยคที่ผิดหลักไวยากรณ์',
        options: [
          { id: 'A', text: 'Can she drive a car?' },
          { id: 'B', text: 'Would you like some water?' },
          { id: 'C', text: 'Does he can swim?' },
          { id: 'D', text: 'Where should I put this box?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ห้ามใช้ Does ร่วมกับ can ควรเป็น "Can he swim?"',
      },
      {
        promptTh: 'เปลี่ยนประโยค "You can finish this by Friday." เป็นคำถาม Yes/No',
        acceptedAnswers: ['Can you finish this by Friday?', 'Can you finish this by Friday'],
        explanationTh: 'ย้าย Can มาวางหน้าประธาน you',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็น Modal Question ที่ถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'Does your brother can play chess?' },
          { id: 'B', text: 'Can your brother plays chess?' },
          { id: 'C', text: 'Can your brother play chess?' },
          { id: 'D', text: 'Can your brother to play chess?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Can + your brother + play (รูปฐาน) ถูกต้องครบถ้วน',
        distractorExplanations: {
          A: 'ห้ามใช้ Does ร่วมกับ can',
          B: 'กริยาหลัง Modal ห้ามเติม -s',
          D: 'กริยาหลัง Modal ห้ามใส่ to',
        },
      },
      {
        promptTh: 'ข้อใดใช้ในสถานการณ์ "เสนอตัวช่วยถือของให้ผู้ใหญ่" ได้เหมาะสมที่สุด?',
        options: [
          { id: 'A', text: 'Must I carry your bag?' },
          { id: 'B', text: 'Shall I carry your bag?' },
          { id: 'C', text: 'Do I shall carry your bag?' },
          { id: 'D', text: 'Will you carry my bag?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Shall I...? ใช้เสนอความช่วยเหลืออย่างสุภาพ',
        distractorExplanations: {
          A: 'Must I...? แปลว่า "ฉันจำต้องทำไหม" ฟังดูไม่เต็มใจ',
          C: 'ห้ามใช้ Do ร่วมกับ Shall',
          D: 'ความหมายกลับกัน (ขอให้อีกฝ่ายถือให้)',
        },
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: Where ____ we meet after class?',
        acceptedAnswers: ['should', 'can', 'will', 'shall'],
        explanationTh: 'ใช้ Modal verb ที่เหมาะสมหลัง Where เช่น should, can, will หรือ shall',
        allowAmbiguousMultipleAnswers: true,
      },
      {
        promptTh: 'ข้อใดถูกต้องเมื่อเปรียบเทียบ must กับ have to ในประโยคคำถาม?',
        options: [
          { id: 'A', text: 'Do we must submit it today?' },
          { id: 'B', text: 'Must we to submit it today?' },
          { id: 'C', text: 'Do we have to submit it today?' },
          { id: 'D', text: 'Have we to submit it today?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'have to เป็น semi-modal ที่ต้องใช้ Do/Does/Did ช่วยในคำถาม',
        distractorExplanations: {
          A: 'ห้ามใช้ Do ร่วมกับ must',
          B: 'ห้ามใส่ to หลัง must',
          D: 'ในภาษาปัจจุบันไม่นิยมสลับ have ของ have to มาหน้าประธานโดยตรง',
        },
      },
      {
        promptTh: 'เลือกประโยคคำถาม WH-Question ที่มี Modal ถูกต้อง',
        options: [
          { id: 'A', text: 'Why she would say that?' },
          { id: 'B', text: 'Why would she say that?' },
          { id: 'C', text: 'Why would she said that?' },
          { id: 'D', text: 'Why did she would say that?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Why + would + she + say (รูปฐาน)',
        distractorExplanations: {
          A: 'ต้องสลับ would มาหน้าประธาน she',
          C: 'หลัง would ต้องใช้ say รูปฐาน ไม่ใช่ said',
          D: 'ห้ามใช้ did ร่วมกับ would',
        },
      },
      {
        promptTh: 'เปลี่ยนประโยค "They should apologize to him." เป็นประโยคคำถาม Yes/No',
        acceptedAnswers: ['Should they apologize to him?', 'Should they apologize to him'],
        explanationTh: 'ย้าย Should มาวางหน้าประธาน they',
      },
    ],
    summary: [
      'Modal Questions สร้างโดยสลับ Modal Verb มาวางหน้าประธานโดยตรง ไม่ใช้ do/does/did',
      'กริยาหลักที่ตามหลัง Modal ต้องเป็นรูปฐานล้วน (Bare Infinitive) เสมอ ไม่มี to และไม่เติม -s/-ed',
      'ยกเว้น semi-modal "have to" ที่ต้องใช้ do/does/did มาช่วยสร้างคำถาม',
    ],
    summaryEn: 'Modal questions invert the modal verb before the subject with a bare infinitive main verb and never use do-support (except semi-modals like have to).',
    relatedLessons: ['F-M08-L01', 'F-M08-L05', 'F-M08-L08'],
    nextLessonId: 'F-M08-L07',
  }),

  // =========================================================================
  // F-M08-L07: Question Tags
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L07',
    titleEn: 'Question Tags',
    titleTh: 'คำถามท้ายประโยค (Question Tags)',
    difficulty: 'intermediate',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M08-L01', 'F-M08-L05'],
    objectives: [
      {
        th: 'เข้าใจหลักการขั้วตรงข้าม (Polarity Reversal) ระหว่างประโยคหลักกับ Question Tag',
        en: 'Understand polarity reversal between the main clause and the question tag.',
        bloom: 'recognition',
      },
      {
        th: 'เลือกใช้กริยาช่วยและสรรพนาม (Pronoun) ใน Question Tag ให้สอดคล้องกับประโยคหลักได้ถูกต้อง',
        en: 'Match the auxiliary verb and subject pronoun in question tags.',
        bloom: 'understanding',
      },
      {
        th: 'สร้าง Question Tags รวมถึงกรณีพิเศษ (เช่น I am, Let\'s, Imperatives, คำที่มีความหมายปฏิเสธ) ได้ถูกต้อง',
        en: 'Construct question tags accurately, including special cases.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Question Tag คือคำถามสั้น ๆ ที่เติมไว้ท้ายประโยคบอกเล่าหรือประโยคปฏิเสธ (คั่นด้วยเครื่องหมายจุลภาค) เพื่อขอการยืนยันหรือชวนให้อีกฝ่ายเห็นด้วย โดยใช้หลักขั้วตรงข้าม: ประโยคหลักเป็นบอกเล่า → Tag เป็นปฏิเสธ; ประโยคหลักเป็นปฏิเสธ → Tag เป็นบอกเล่า',
      en: 'A question tag is a short interrogative clause added to the end of a statement to ask for confirmation or agreement, typically reversing polarity (positive statement → negative tag; negative statement → positive tag).',
      altNoteTh: 'ตรงกับภาษาไทยประมาณว่า "...ใช่ไหม?" หรือ "...จริงไหม?" เช่น "You are Thai, aren\'t you?" (คุณเป็นคนไทยใช่ไหม?)',
    },
    concepts: [
      {
        headingTh: '1. กฎ 3 ขั้นตอนในการสร้าง Question Tag',
        explanationTh: 'ขั้นที่ 1 ตรวจขั้วความหมาย: บอกเล่าคู่กับ Tag ปฏิเสธ (ใช้รูปย่อเสมอ เช่น isn\'t, don\'t, didn\'t) และปฏิเสธคู่กับ Tag บอกเล่า (is, do, did) ขั้นที่ 2 ดึงกริยาช่วยตัวแรกหรือ be จากประโยคหลักมาใช้ (ถ้าไม่มีให้ใช้ do/does/did) ขั้นที่ 3 เปลี่ยนประธานเป็นสรรพนามเสมอ (เช่น Somchai → he, the students → they)',
        whyItMattersTh: 'ผู้เรียนมักลืมเปลี่ยนคำนามประธานเป็นสรรพนาม (เช่น *aren\'t the students? ผิด ต้องเป็น aren\'t they?) หรือใช้รูปเต็มใน Tag ปฏิเสธ',
      },
      {
        headingTh: '2. ประโยคที่มีคำกึ่งปฏิเสธ (Semi-negative Words)',
        explanationTh: 'คำอย่าง never, seldom, rarely, hardly, scarcely, nobody, nothing ทำให้ประโยคหลักมีความหมายเป็นปฏิเสธอยู่แล้ว ดังนั้น Question Tag ต้องเป็นรูป "บอกเล่า" เช่น "He never smokes, does he?"',
        whyItMattersTh: 'เป็นจุดที่ข้อสอบออกบ่อยมากเพื่อวัดความเข้าใจความหมายเชิงปฏิเสธที่ซ่อนอยู่โดยไม่มีคำว่า not',
      },
    ],
    rules: [
      {
        ruleTh: 'ประโยคหลักบอกเล่า + Question Tag ปฏิเสธรูปย่อ (Aux + n\'t + Pronoun); ประโยคหลักปฏิเสธ + Question Tag บอกเล่า (Aux + Pronoun)',
        scopeTh: 'ใช้เป็นหลักพื้นฐานของ Question Tags ทั่วไป',
      },
      {
        ruleTh: 'ประธานใน Question Tag ต้องเป็นสรรพนาม (I, you, he, she, it, we, they, there) เท่านั้น ห้ามใช้คำนามซ้ำ',
        scopeTh: 'ใช้กับ Question Tags ทุกประโยค',
      },
    ],
    patterns: [
      {
        formula: 'Positive Clause, + Aux + n\'t + Pronoun?',
        symbols: [
          { symbol: 'Positive Clause', meaningTh: 'ประโยคหลักรูปบอกเล่า' },
          { symbol: 'Aux + n\'t', meaningTh: 'กริยาช่วยปฏิเสธรูปย่อ เช่น isn\'t, don\'t, can\'t' },
          { symbol: 'Pronoun', meaningTh: 'สรรพนามแทนประธาน' },
        ],
        usageNoteTh: 'ตัวอย่าง: You are Thai, aren\'t you?',
      },
      {
        formula: 'Negative Clause, + Aux + Pronoun?',
        symbols: [
          { symbol: 'Negative Clause', meaningTh: 'ประโยคหลักรูปปฏิเสธ' },
          { symbol: 'Aux', meaningTh: 'กริยาช่วยบอกเล่า เช่น is, do, can' },
        ],
        usageNoteTh: 'ตัวอย่าง: She doesn\'t like coffee, does she?',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: "You are Thai, aren't you?",
        translationTh: 'คุณเป็นคนไทยใช่ไหม?',
        analysisTh: 'ประโยคหลักบอกเล่า (You are) → Tag ปฏิเสธ (aren\'t you?)',
        tokens: [
          { text: 'You', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยา be รูปบอกเล่า' },
          { text: 'Thai', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็ม' },
          { text: "aren't", wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Tag ปฏิเสธรูปย่อ' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามใน Tag' },
        ],
      },
      {
        level: 'easy',
        sentence: "Nida likes mangoes, doesn't she?",
        translationTh: 'นิดาชอบมะม่วงใช่ไหม?',
        analysisTh: 'likes เป็น Present Simple ไม่มีกริยาช่วย จึงใช้ doesn\'t และเปลี่ยน Nida เป็น she',
        tokens: [
          { text: 'Nida', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Proper Noun ประธาน' },
          { text: 'likes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเอกพจน์' },
          { text: 'mangoes', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: "doesn't", wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Do-support ปฏิเสธ' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามแทน Nida' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They did not call you, did they?',
        translationTh: 'พวกเขาไม่ได้โทรหาคุณใช่ไหม?',
        analysisTh: 'ประโยคหลักเป็นปฏิเสธ (did not) → Tag เป็นบอกเล่า (did they?)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยอดีต' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'A', noteTh: 'คำปฏิเสธ' },
          { text: 'call', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Tag บอกเล่า' },
          { text: 'they', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนาม' },
        ],
      },
      {
        level: 'medium',
        sentence: "She can swim well, can't she?",
        translationTh: 'เธอว่ายน้ำเก่งใช่ไหม?',
        analysisTh: 'มี Modal verb "can" จึงดึงมาใช้ใน Tag เป็น can\'t she?',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal verb' },
          { text: 'swim', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'well', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์ขยายกริยา' },
          { text: "can't", wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal ปฏิเสธใน Tag' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนาม' },
        ],
      },
      {
        level: 'hard',
        sentence: 'He rarely eats fast food, does he?',
        translationTh: 'เขาแทบไม่ค่อยกินอาหารฟาสต์ฟู้ดเลยใช่ไหม?',
        analysisTh: 'rarely มีความหมายเชิงปฏิเสธ ดังนั้น Tag จึงเป็นรูปบอกเล่า (does he?)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'rarely', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์เชิงปฏิเสธ' },
          { text: 'eats', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเอกพจน์' },
          { text: 'fast', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ขยาย food' },
          { text: 'food', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'does', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Tag บอกเล่า' },
          { text: 'he', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนาม' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Question Tag ท้ายประโยค',
      sentence: "You are Thai, aren't you?",
      translationTh: 'คุณเป็นคนไทยใช่ไหม?',
      mode: 'simplified',
      bracketNotation: "[S [Clause [NP [Pron You]] [VP [V are] [AdjP [Adj Thai]]]] [Clause [Aux aren't] [NP [Pron you]]]]",
    },
    comparisons: [
      {
        structureA: 'I am ... , aren\'t I?',
        structureB: 'I am not ... , am I?',
        differenceTh: 'เมื่อประโยคหลักเป็น I am (บอกเล่า) Tag ปฏิเสธต้องใช้ aren\'t I? (ไม่ใช้ *amn\'t I?) แต่เมื่อเป็น I\'m not ใช้ Tag บอกเล่า am I? ตามปกติ',
        exampleA: "I'm late, aren't I?",
        exampleB: "I'm not late, am I?",
      },
    ],
    exceptions: [
      {
        titleTh: 'Question Tag ของ Let\'s และประโยคคำสั่ง (Imperatives)',
        detailTh: 'ประโยคชักชวนที่ขึ้นต้นด้วย Let\'s ใช้ Tag ว่า shall we? ส่วนประโยคคำสั่งทั่วไปใช้ will you? (หรือ won\'t you? เพื่อความสุภาพ)',
        registerNoteTh: 'เป็นรูปเฉพาะที่ใช้บ่อยในบทสนทนา',
        example: "Let's take a break, shall we? / Open the door, will you?",
      },
      {
        titleTh: 'สรรพนามแทน Everyone / Somebody / Nobody',
        detailTh: 'เมื่อประธานคือ everyone, everybody, someone, nobody กริยาในประโยคหลักเป็นเอกพจน์ แต่สรรพนามใน Question Tag ใช้ they เสมอ (และผันกริยาช่วยตาม they)',
        example: "Everyone is here, aren't they?",
      },
    ],
    commonErrors: [
      {
        incorrect: "I am your friend, amn't I?",
        corrected: "I am your friend, aren't I?",
        whyTh: 'รูปย่อของ am not ใน Question Tag คือ aren\'t I? เสมอ',
      },
      {
        incorrect: "Tom went home, didn't Tom?",
        corrected: "Tom went home, didn't he?",
        whyTh: 'ใน Question Tag ต้องเปลี่ยนชื่อคน (Tom) เป็นสรรพนาม (he)',
      },
      {
        incorrect: "She never lies, doesn't she?",
        corrected: "She never lies, does she?",
        whyTh: 'คำว่า never ทำให้ประโยคหลักมีความหมายปฏิเสธ Tag จึงต้องเป็นบอกเล่า (does she?)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือก Question Tag ที่ถูกต้อง: You like music, ____?',
        options: [
          { id: 'A', text: "do you" },
          { id: 'B', text: "don't you" },
          { id: 'C', text: "aren't you" },
          { id: 'D', text: "didn't you" },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'like เป็น Present Simple บอกเล่า จึงใช้ Tag ปฏิเสธ don\'t you?',
        hints: ['ประโยคหลักเป็นบอกเล่าใน Present Simple'],
      },
      {
        promptTh: 'เติม Question Tag: She isn\'t at school today, ____?',
        acceptedAnswers: ['is she'],
        explanationTh: 'ประโยคหลักเป็นปฏิเสธ (isn\'t) จึงใช้ Tag บอกเล่า is she?',
        hints: ['ประโยคหลักเป็นปฏิเสธ Tag ต้องเป็นบอกเล่า'],
      },
      {
        promptTh: 'เลือก Tag ที่ถูกต้องสำหรับ "I am right": ____?',
        options: [
          { id: 'A', text: "amn't I" },
          { id: 'B', text: "isn't I" },
          { id: 'C', text: "aren't I" },
          { id: 'D', text: "don't I" },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'กรณีพิเศษของ I am ใช้ Tag ว่า aren\'t I?',
        hints: ['จำข้อยกเว้นของ I am'],
      },
      {
        promptTh: 'เติม Question Tag: Let\'s go to the cinema, ____?',
        acceptedAnswers: ['shall we'],
        explanationTh: 'ประโยคชักชวนที่ขึ้นต้นด้วย Let\'s ใช้ shall we?',
        hints: ['Let\'s คู่กับ shall we'],
      },
      {
        promptTh: 'เติม Question Tag: Somchai has a new bike, ____?',
        acceptedAnswers: ["doesn't he"],
        explanationTh: 'has ในที่นี้เป็นกริยาหลัก (แปลว่า มี) จึงใช้ doesn\'t และเปลี่ยน Somchai เป็น he',
        hints: ['has ที่แปลว่ามี ใช้ do-support (doesn\'t) และ Somchai → he'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือก Question Tag ที่ถูกต้อง: They will arrive soon, ____?',
        options: [
          { id: 'A', text: "willn't they" },
          { id: 'B', text: "won't they" },
          { id: 'C', text: "don't they" },
          { id: 'D', text: "will they" },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'รูปปฏิเสธย่อของ will คือ won\'t จึงใช้ won\'t they?',
      },
      {
        promptTh: 'เติม Question Tag: He never drinks coffee, ____?',
        acceptedAnswers: ['does he'],
        explanationTh: 'never เป็นคำปฏิเสธ Tag จึงเป็นบอกเล่า does he?',
      },
      {
        promptTh: 'เลือก Question Tag ที่ถูกต้อง: Everyone enjoyed the show, ____?',
        options: [
          { id: 'A', text: "didn't he" },
          { id: 'B', text: "didn't it" },
          { id: 'C', text: "didn't they" },
          { id: 'D', text: "did they" },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Everyone ใช้สรรพนามใน Tag เป็น they และ enjoyed เป็นอดีตจึงใช้ didn\'t they?',
      },
      {
        promptTh: 'เติม Question Tag: There are many people here, ____?',
        acceptedAnswers: ["aren't there"],
        explanationTh: 'โครงสร้าง There are ใช้ there เป็นประธานใน Tag ต่อได้เป็น aren\'t there?',
      },
      {
        promptTh: 'เลือก Question Tag ที่ถูกต้อง: You haven\'t seen my keys, ____?',
        options: [
          { id: 'A', text: "have you" },
          { id: 'B', text: "haven't you" },
          { id: 'C', text: "do you" },
          { id: 'D', text: "did you" },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ประโยคหลักเป็น Present Perfect ปฏิเสธ (haven\'t) จึงใช้ Tag บอกเล่า have you?',
      },
      {
        promptTh: 'เติม Question Tag: Please close the window, ____?',
        acceptedAnswers: ['will you', "won't you", 'can you', 'could you'],
        explanationTh: 'ประโยคคำสั่ง/ขอร้องใช้ will you? (หรือ won\'t you? / can you? / could you?)',
        allowAmbiguousMultipleAnswers: true,
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Question Tag ได้ถูกต้อง?',
        options: [
          { id: 'A', text: "Your sister speaks French, isn't she?" },
          { id: 'B', text: "Your sister speaks French, doesn't your sister?" },
          { id: 'C', text: "Your sister speaks French, doesn't she?" },
          { id: 'D', text: "Your sister speaks French, does she?" },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'speaks เป็น Present Simple บอกเล่า ใช้ doesn\'t และเปลี่ยน your sister เป็น she',
        distractorExplanations: {
          A: 'speaks เป็นกริยาทั่วไป ไม่ใช่ verb to be',
          B: 'ห้ามใช้คำนามซ้ำใน Tag ต้องใช้สรรพนาม she',
          D: 'ประโยคหลักบอกเล่า Tag ต้องเป็นปฏิเสธ',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Question Tag กับคำกึ่งปฏิเสธได้ถูกต้อง?',
        options: [
          { id: 'A', text: "He hardly studies, doesn't he?" },
          { id: 'B', text: "He hardly studies, does he?" },
          { id: 'C', text: "He hardly studies, isn't he?" },
          { id: 'D', text: "He hardly studies, is he?" },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'hardly มีความหมายว่า "แทบจะไม่" (ปฏิเสธ) จึงใช้ Tag บอกเล่า does he?',
        distractorExplanations: {
          A: 'ซ้อนปฏิเสธกับ hardly',
          C: 'ใช้ verb to be ผิด และซ้อนปฏิเสธ',
          D: 'กริยาหลักคือ studies ไม่ใช่ verb to be',
        },
      },
      {
        promptTh: 'เติม Question Tag: Nobody called while I was out, ____?',
        acceptedAnswers: ['did they'],
        explanationTh: 'Nobody เป็นปฏิเสธและใช้สรรพนาม they ใน Tag ส่วน called เป็นอดีตจึงใช้ did they?',
      },
      {
        promptTh: 'ข้อใดถูกต้องสำหรับประโยค "I\'m on time, ____?"',
        options: [
          { id: 'A', text: "am I not" },
          { id: 'B', text: "amn't I" },
          { id: 'C', text: "aren't I" },
          { id: 'D', text: "isn't I" },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'I\'m (I am) คู่กับ Question Tag พิเศษคือ aren\'t I?',
        distractorExplanations: {
          A: 'ไม่นิยมใช้รูปเต็มใน Tag ทั่วไป',
          B: 'ไม่มีรูป *amn\'t I ในภาษาอังกฤษมาตรฐาน',
          D: 'isn\'t ไม่ใช้กับ I',
        },
      },
      {
        promptTh: 'เลือกประโยคที่มี Question Tag ผิด',
        options: [
          { id: 'A', text: "We should leave now, shouldn't we?" },
          { id: 'B', text: "Let's start the meeting, shall we?" },
          { id: 'C', text: "She went to Japan, didn't she?" },
          { id: 'D', text: "This is your pen, isn't this?" },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'ประธาน This ในประโยคหลักต้องเปลี่ยนเป็น it ใน Question Tag → isn\'t it?',
        distractorExplanations: {
          A: 'ถูกต้อง',
          B: 'ถูกต้อง',
          C: 'ถูกต้อง',
        },
      },
      {
        promptTh: 'เติม Question Tag: You couldn\'t help me, ____?',
        acceptedAnswers: ['could you'],
        explanationTh: 'ประโยคหลักมี Modal ปฏิเสธ couldn\'t จึงใช้ Tag บอกเล่า could you?',
      },
    ],
    summary: [
      'Question Tag ใช้ขั้วตรงข้าม: บอกเล่า + Tag ปฏิเสธรูปย่อ / ปฏิเสธ + Tag บอกเล่า',
      'ใช้กริยาช่วยตัวเดิมจากประโยคหลัก (หรือ do/does/did) และเปลี่ยนประธานเป็นสรรพนามเสมอ',
      'จำกรณีพิเศษ: I am → aren\'t I?, Let\'s → shall we?, คำกึ่งปฏิเสธ (never, hardly) → Tag บอกเล่า',
    ],
    summaryEn: 'Question tags reverse the main clause polarity, use the matching auxiliary (or do-support) plus a subject pronoun, and follow special rules for I am, Let\'s, and semi-negatives.',
    relatedLessons: ['F-M08-L01', 'F-M08-L08', 'F-M08-L09'],
    nextLessonId: 'F-M08-L08',
  }),

  // =========================================================================
  // F-M08-L08: Short Answers
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L08',
    titleEn: 'Short Answers',
    titleTh: 'การตอบคำถามแบบสั้น (Short Answers)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M08-L01', 'F-M08-L06'],
    objectives: [
      {
        th: 'เข้าใจโครงสร้างการตอบรับและปฏิเสธแบบสั้น (Yes/No + Pronoun + Auxiliary)',
        en: 'Understand the structure of affirmative and negative short answers.',
        bloom: 'recognition',
      },
      {
        th: 'เลือกใช้กริยาช่วยและสรรพนามใน Short Answer ให้สอดคล้องกับคำถามได้ถูกต้อง',
        en: 'Match the auxiliary verb and pronoun in short answers to the question.',
        bloom: 'understanding',
      },
      {
        th: 'หลีกเลี่ยงการใช้รูปย่อใน Short Answer เชิงบอกเล่า (เช่น *Yes, I\'m. ผิด) และตอบคำถามได้เป็นธรรมชาติ',
        en: 'Avoid contractions in affirmative short answers and respond naturally.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Short Answers คือการตอบคำถามแบบ Yes/No อย่างสุภาพและเป็นธรรมชาติในภาษาอังกฤษ โดยตอบเพียง Yes หรือ No ตามด้วยสรรพนามประธานและกริยาช่วยตัวแรกจากคำถาม (เช่น "Yes, I do." / "No, she isn\'t.") แทนการพูดทวนประโยคยาวทั้งหมด หรือตอบแค่ "Yes." / "No." ห้วน ๆ',
      en: 'Short answers are polite, natural responses to Yes/No questions consisting of Yes/No, a subject pronoun, and the matching auxiliary verb (or be), avoiding repetition of the main verb phrase.',
      altNoteTh: 'ข้อบังคับสำคัญ: Short Answer เชิงบอกเล่าห้ามใช้รูปย่อท้ายประโยค เช่น ต้องพูดว่า "Yes, I am." ห้ามพูดว่า "*Yes, I\'m."',
    },
    concepts: [
      {
        headingTh: '1. ทำไมต้องใช้กริยาช่วยใน Short Answers?',
        explanationTh: 'ในภาษาอังกฤษ การตอบแค่ "Yes." หรือ "No." คำเดียวอาจฟังดูห้วนหรือขาดความสุภาพ ในขณะที่การทวนทั้งประโยคก็ยาวเกินจำเป็น ดังนั้นจึงใช้ "Yes/No + สรรพนาม + กริยาช่วย" เช่น ถาม "Do you like English?" → ตอบ "Yes, I do." หรือ "No, I don\'t."',
        whyItMattersTh: 'ผู้เรียนไทยมักตอบด้วยกริยาหลักตามภาษาไทย เช่น ถาม "Do you like it?" แล้วตอบว่า "*Yes, I like." ซึ่งผิดธรรมชาติของภาษาอังกฤษ',
      },
      {
        headingTh: '2. กฎรูปย่อ: บอกเล่าห้ามย่อ ปฏิเสธย่อได้',
        explanationTh: 'ใน Short Answer ที่ตอบรับ (Yes) ห้ามย่อประธานกับกริยาช่วยเด็ดขาด (เช่น *Yes, he\'s. / *Yes, they\'ve. ผิด ต้องเป็น Yes, he is. / Yes, they have.) ส่วนใน Short Answer ที่ปฏิเสธ (No) นิยมใช้รูปย่อ (เช่น No, I don\'t. / No, she isn\'t.)',
        whyItMattersTh: 'เป็นกฎไวยากรณ์ที่ชัดเจนและมักถูกทดสอบในข้อสอบบทสนทนา',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้กริยาช่วยตัวเดียวกับที่ขึ้นต้นคำถาม (เช่น Do → do/don\'t, Is → is/isn\'t, Can → can/can\'t, Did → did/didn\'t) และเปลี่ยนคำนามในคำถามเป็นสรรพนามเสมอ',
        scopeTh: 'ใช้กับ Short Answers ของคำถาม Yes/No ทุกประเภท',
      },
      {
        ruleTh: 'ห้ามใช้รูปย่อใน Short Answer เชิงบอกเล่า (Yes, S + Aux เต็ม) และห้ามจบด้วยกริยาหลักทั่วไปแทนกริยาช่วย',
        scopeTh: 'ใช้ทั้งในภาษาพูดและภาษาเขียน',
      },
    ],
    patterns: [
      {
        formula: 'Yes, + Pronoun + Auxiliary (full form). / No, + Pronoun + Auxiliary + n\'t.',
        symbols: [
          { symbol: 'Pronoun', meaningTh: 'สรรพนามที่สอดคล้องกับผู้ตอบ/ประธานในคำถาม' },
          { symbol: 'Auxiliary (full)', meaningTh: 'กริยาช่วยรูปเต็มเท่านั้นเมื่อตอบ Yes' },
          { symbol: 'Auxiliary + n\'t', meaningTh: 'กริยาช่วยปฏิเสธรูปย่อเมื่อตอบ No' },
        ],
        usageNoteTh: 'อย่าลืมสลับสรรพนาม you ↔ I/we เมื่อถาม-ตอบระหว่างผู้พูดกับผู้ฟัง',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Yes, I do.',
        translationTh: 'ครับ/ค่ะ (ฉันชอบ/ทำ)',
        analysisTh: 'ตอบคำถามที่ขึ้นต้นด้วย Do you...? โดยใช้สรรพนาม I และกริยาช่วย do รูปเต็ม',
        tokens: [
          { text: 'Yes', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'คำตอบรับ' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานสรรพนาม' },
          { text: 'do', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยแทนกริยาวลีทั้งชุด' },
        ],
      },
      {
        level: 'easy',
        sentence: "No, she isn't.",
        translationTh: 'ไม่ครับ/ค่ะ (เธอไม่ได้เป็น/ไม่ได้อยู่)',
        analysisTh: 'ตอบปฏิเสธคำถามที่ขึ้นต้นด้วย Is + ประธานหญิงเอกพจน์',
        tokens: [
          { text: 'No', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'คำปฏิเสธ' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนาม' },
          { text: "isn't", wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยา be รูปปฏิเสธย่อ' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Yes, they did.',
        translationTh: 'ใช่ พวกเขาทำ/ไป (ในอดีต)',
        analysisTh: 'ตอบรับคำถาม Past Simple (Did your friends...?) โดยเปลี่ยนคำนามเป็น they',
        tokens: [
          { text: 'Yes', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'คำตอบรับ' },
          { text: 'they', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามพหูพจน์' },
          { text: 'did', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยอดีต' },
        ],
      },
      {
        level: 'medium',
        sentence: "No, we can't.",
        translationTh: 'ไม่ พวกเราทำไม่ได้',
        analysisTh: 'ตอบปฏิเสธคำถาม Can you (plural)...? โดยใช้สรรพนาม we และ Modal ปฏิเสธ can\'t',
        tokens: [
          { text: 'No', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'คำปฏิเสธ' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนาม' },
          { text: "can't", wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal ปฏิเสธ' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Yes, there are.',
        translationTh: 'ใช่ มีอยู่',
        analysisTh: 'ตอบรับคำถาม "Are there...?" โดยคง there ไว้ในตำแหน่งประธานและใช้ are รูปเต็ม',
        tokens: [
          { text: 'Yes', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'คำตอบรับ' },
          { text: 'there', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Dummy subject' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยา be รูปเต็ม' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Short Answer เชิงบอกเล่า',
      sentence: 'Yes, I do.',
      translationTh: 'ใช่ ฉันชอบ/ทำ',
      mode: 'simplified',
      bracketNotation: '[S [Interj Yes] [NP [Pron I]] [VP [Aux do]]]',
    },
    comparisons: [
      {
        structureA: 'Affirmative Short Answer (No contraction)',
        structureB: 'Negative Short Answer (Contraction allowed)',
        differenceTh: 'คำตอบรับ Yes ห้ามย่อประธานกับกริยาช่วยเด็ดขาด ส่วนคำตอบปฏิเสธ No สามารถใช้รูปย่อได้ตามปกติ',
        exampleA: 'Yes, he is. (NOT *Yes, he\'s.)',
        exampleB: "No, he isn't. / No, he's not.",
      },
    ],
    exceptions: [
      {
        titleTh: 'การตอบแบบไม่แน่ใจหรือสุภาพยิ่งขึ้น (I think so / I hope not)',
        detailTh: 'เมื่อไม่ต้องการตอบ Yes/No ตรง ๆ สามารถใช้สำนวนสั้น ๆ เช่น "I think so." (ฉันคิดว่าใช่), "I don\'t think so." หรือ "I hope not." (ฉันหวังว่าจะไม่)',
        registerNoteTh: 'ใช้บ่อยมากในการสนทนาจริง',
        example: 'Is it going to rain? — I hope not.',
      },
    ],
    commonErrors: [
      {
        incorrect: "Are you a student? — Yes, I'm.",
        corrected: 'Are you a student? — Yes, I am.',
        whyTh: 'ห้ามใช้รูปย่อ (I\'m) ใน Short Answer เชิงบอกเล่า ต้องเขียน/พูดรูปเต็ม Yes, I am.',
      },
      {
        incorrect: 'Do you like sushi? — Yes, I like.',
        corrected: 'Do you like sushi? — Yes, I do.',
        whyTh: 'Short Answer ต้องจบด้วยกริยาช่วย (do) ไม่ใช่กริยาหลัก (like)',
      },
      {
        incorrect: 'Did Somchai call you? — Yes, Somchai did.',
        corrected: 'Did Somchai call you? — Yes, he did.',
        whyTh: 'ควรเปลี่ยนคำนามชื่อคน (Somchai) เป็นสรรพนาม (he) ใน Short Answer',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือก Short Answer ที่ถูกต้อง: "Does Nida live here?" — "____"',
        options: [
          { id: 'A', text: 'Yes, she lives.' },
          { id: 'B', text: 'Yes, she does.' },
          { id: 'C', text: 'Yes, Nida does.' },
          { id: 'D', text: 'Yes, she is.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'คำถามขึ้นต้นด้วย Does และ Nida → she จึงตอบ Yes, she does.',
        hints: ['ใช้สรรพนามแทน Nida และใช้กริยาช่วยตัวเดียวกับคำถาม'],
      },
      {
        promptTh: 'เติมคำตอบสั้นเชิงปฏิเสธ: "Did they finish the test?" — "No, ____."',
        acceptedAnswers: ["they didn't", 'they did not'],
        explanationTh: 'คำถามขึ้นต้นด้วย Did และประธาน they จึงตอบ No, they didn\'t.',
        hints: ['ใช้ they + didn\'t'],
      },
      {
        promptTh: 'ข้อใดถูกต้องเมื่อตอบคำถาม "Is it raining?"',
        options: [
          { id: 'A', text: "Yes, it's." },
          { id: 'B', text: 'Yes, it is.' },
          { id: 'C', text: 'Yes, it does.' },
          { id: 'D', text: 'Yes, it raining.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ห้ามย่อ it\'s ใน Short Answer ตอบรับ ต้องใช้ Yes, it is.',
        hints: ['จำกฎ: ตอบ Yes ห้ามใช้รูปย่อ'],
      },
      {
        promptTh: 'เติมคำตอบสั้น: "Can your brother drive?" — "Yes, ____."',
        acceptedAnswers: ['he can'],
        explanationTh: 'your brother → he และคำถามใช้ Can จึงตอบ Yes, he can.',
        hints: ['เปลี่ยน your brother เป็นสรรพนาม he'],
      },
      {
        promptTh: 'แก้คำผิดในคำตอบ: "Have you ever been to Japan?" — "Yes, I\'ve."',
        acceptedAnswers: ['Yes, I have.', 'Yes, I have', 'I have'],
        explanationTh: 'ห้ามใช้รูปย่อ I\'ve ท้ายประโยค ต้องใช้รูปเต็ม Yes, I have.',
        hints: ['เปลี่ยน I\'ve เป็นรูปเต็ม'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Were you at home last night?" — "____"',
        options: [
          { id: 'A', text: "No, I didn't." },
          { id: 'B', text: "No, I wasn't." },
          { id: 'C', text: "No, I weren't." },
          { id: 'D', text: "No, I'm not." },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Were you...? เมื่อตอบด้วย I ต้องใช้ was → No, I wasn\'t.',
      },
      {
        promptTh: 'เติมคำตอบสั้น: "Are there any apples left?" — "No, ____."',
        acceptedAnswers: ["there aren't", 'there are not'],
        explanationTh: 'คำถาม Are there...? ตอบปฏิเสธเป็น No, there aren\'t.',
      },
      {
        promptTh: 'เลือกคำตอบที่ถูกต้อง: "Will she join us tomorrow?" — "____"',
        options: [
          { id: 'A', text: "Yes, she'll." },
          { id: 'B', text: "Yes, she will." },
          { id: 'C', text: "Yes, she does." },
          { id: 'D', text: "Yes, she joins." },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ตอบ Yes ใช้รูปเต็ม Yes, she will.',
      },
      {
        promptTh: 'เติมคำตอบสั้น: "Do your parents work in Bangkok?" — "Yes, ____."',
        acceptedAnswers: ['they do'],
        explanationTh: 'your parents → they และคำถามใช้ Do จึงตอบ Yes, they do.',
      },
      {
        promptTh: 'เลือกคำตอบที่ผิดหลักไวยากรณ์',
        options: [
          { id: 'A', text: "No, he doesn't." },
          { id: 'B', text: 'Yes, we are.' },
          { id: 'C', text: "Yes, they're." },
          { id: 'D', text: "No, I can't." },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ห้ามใช้รูปย่อ they\'re ในคำตอบรับ ต้องเป็น Yes, they are.',
      },
      {
        promptTh: 'ตอบปฏิเสธแบบสั้นสำหรับคำถาม: "Did you break this cup?"',
        acceptedAnswers: ["No, I didn't.", "No, I didn't", 'No, I did not.', 'No, I did not'],
        explanationTh: 'you → I และคำถามใช้ Did จึงตอบ No, I didn\'t.',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็น Short Answer ที่ถูกต้องสำหรับคำถาม "Has Tom finished his homework?"',
        options: [
          { id: 'A', text: "Yes, he's." },
          { id: 'B', text: 'Yes, he has.' },
          { id: 'C', text: 'Yes, he does.' },
          { id: 'D', text: 'Yes, he finished.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'คำถามขึ้นต้นด้วย Has และ Tom → he จึงตอบรูปเต็มว่า Yes, he has.',
        distractorExplanations: {
          A: 'ห้ามใช้รูปย่อในคำตอบรับ',
          C: 'คำถามใช้ Has ไม่ใช่ Does',
          D: 'ต้องใช้กริยาช่วย has ไม่ใช่กริยาหลัก finished',
        },
      },
      {
        promptTh: 'ข้อใดตอบคำถาม "Are you and Ploy ready?" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Yes, I am.' },
          { id: 'B', text: 'Yes, we are.' },
          { id: 'C', text: "Yes, we're." },
          { id: 'D', text: 'Yes, they are.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ถาม "you and Ploy" (พวกคุณ) ผู้ตอบจึงแทนตัวเองและพลอยว่า we → Yes, we are.',
        distractorExplanations: {
          A: 'ผู้ถูกถามมี 2 คน ต้องใช้ we ไม่ใช่ I',
          C: 'ห้ามใช้รูปย่อในคำตอบรับ',
          D: 'they ไม่รวมตัวผู้ตอบ',
        },
      },
      {
        promptTh: 'เติมคำตอบสั้นเชิงบอกเล่า: "Did the bus arrive on time?" — "Yes, ____."',
        acceptedAnswers: ['it did'],
        explanationTh: 'the bus → it และคำถามใช้ Did จึงตอบ Yes, it did.',
      },
      {
        promptTh: 'ข้อใดไม่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Do you know him? — No, I don\'t.' },
          { id: 'B', text: 'Can birds fly? — Yes, they can.' },
          { id: 'C', text: 'Is your dad at work? — Yes, he\'s.' },
          { id: 'D', text: 'Were they tired? — No, they weren\'t.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Yes, he\'s. ผิดเพราะใช้รูปย่อในคำตอบรับ ต้องเป็น Yes, he is.',
        distractorExplanations: {
          A: 'ถูกต้อง',
          B: 'ถูกต้อง',
          D: 'ถูกต้อง',
        },
      },
      {
        promptTh: 'เลือกคำตอบที่เหมาะสม: "Would you like some tea?" — "____"',
        options: [
          { id: 'A', text: 'Yes, I would.' },
          { id: 'B', text: 'Yes, please.' },
          { id: 'C', text: 'Yes, I like.' },
          { id: 'D', text: 'No, I don\'t.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'คำถามเสนอของกิน/ดื่ม "Would you like...?" นิยมตอบสุภาพว่า Yes, please. หรือ No, thank you.',
        distractorExplanations: {
          A: 'ฟังดูแข็งเมื่อตอบคำถามเสนอของกิน',
          C: 'ขาดกริยาช่วยและผิดโครงสร้าง',
          D: 'กริยาช่วยไม่ตรงกับ Would',
        },
      },
      {
        promptTh: 'ตอบรับแบบสั้นสำหรับคำถาม: "Should we wait for her?"',
        acceptedAnswers: ['Yes, we should.', 'Yes, we should'],
        explanationTh: 'we คงเดิม และใช้กริยาช่วย should รูปเต็ม',
      },
    ],
    summary: [
      'Short Answers ใช้โครงสร้าง: Yes/No + สรรพนามประธาน + กริยาช่วยตัวแรกจากคำถาม',
      'ห้ามใช้รูปย่อในคำตอบรับ (Yes, I am. ไม่ใช่ *Yes, I\'m.) แต่ในคำตอบปฏิเสธใช้รูปย่อได้ (No, I don\'t.)',
      'เปลี่ยนคำนามประธานในคำถามเป็นสรรพนามเสมอ และไม่ใช้กริยาหลักทั่วไปปิดท้าย',
    ],
    summaryEn: 'Short answers use Yes/No + subject pronoun + matching auxiliary (full form for Yes, contracted allowed for No), avoiding repetition of the main verb.',
    relatedLessons: ['F-M08-L01', 'F-M08-L06', 'F-M08-L07'],
    nextLessonId: 'F-M08-L09',
  }),

  // =========================================================================
  // F-M08-L09: Imperatives
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L09',
    titleEn: 'Imperatives',
    titleTh: 'ประโยคคำสั่ง ขอร้อง และคำแนะนำ (Imperatives)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M02-L01'],
    objectives: [
      {
        th: 'ระบุโครงสร้างของประโยคคำสั่ง (Imperative Sentence) ที่ขึ้นต้นด้วยกริยารูปฐานโดยละประธาน you ได้',
        en: 'Identify imperative sentences beginning with a base-form verb and an implied "you" subject.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจหน้าที่สื่อสารที่หลากหลายของ Imperatives ทั้งคำสั่ง คำแนะนำ คำเชิญ และคำขอร้องที่สุภาพขึ้นด้วย please',
        en: 'Understand the functions of imperatives: commands, instructions, invitations, and polite requests.',
        bloom: 'understanding',
      },
      {
        th: 'แต่งประโยค Imperatives รวมถึงการใช้ Let\'s สำหรับชักชวนได้อย่างถูกต้อง',
        en: 'Form imperative sentences and "Let\'s" suggestions accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'ประโยคคำสั่ง (Imperative Sentence) คือประโยคที่ใช้สั่งการ ขอร้อง แนะนำ ให้คำชี้แจง หรือเชิญชวน โดยมีโครงสร้างเฉพาะคือขึ้นต้นด้วยกริยารูปฐาน (Base Form) ทันที และละประธาน "you" ไว้ในฐานที่เข้าใจ เช่น "Open the door."',
      en: 'An imperative sentence gives a command, request, instruction, advice, or invitation by starting directly with a base-form verb and omitting the understood subject "you".',
      altNoteTh: 'แม้ไม่ปรากฏคำว่า you ในประโยค แต่ผู้ฟัง (you) คือผู้รับคำสั่งโดยปริยาย จึงใช้สรรพนามสะท้อนว่า yourself/yourselves ได้ เช่น "Help yourself!"',
    },
    concepts: [
      {
        headingTh: '1. กริยารูปฐาน (Base Form) โดยไม่มีประธานและไม่ผันรูป',
        explanationTh: 'ประโยค Imperative ไม่เติม -s, -ed, -ing หรือ to หน้ากริยาหลัก แม้แต่กับ verb to be ก็ต้องใช้รูปฐาน "Be" เช่น "Be quiet." หรือ "Be careful." ไม่ใช่ "Are quiet."',
        whyItMattersTh: 'ผู้เรียนมักเผลอใช้ Is/Are หรือเติม -ing เมื่อแต่งประโยคคำสั่ง เช่น *Are careful! (ผิด) → Be careful! (ถูก)',
      },
      {
        headingTh: '2. การลดความแข็งของคำสั่งให้สุภาพขึ้น และการใช้ Let\'s',
        explanationTh: 'การเติม please หน้าหรือท้ายประโยค (เช่น "Please sit down." / "Sit down, please.") ช่วยให้ Imperative กลายเป็นคำขอร้องที่สุภาพขึ้น ส่วนการชักชวนให้ผู้พูดทำร่วมกับผู้ฟังด้วยจะใช้ "Let\'s + V(base)" เช่น "Let\'s go."',
        whyItMattersTh: 'ช่วยให้เลือกใช้น้ำเสียงและโครงสร้างได้เหมาะกับระดับความสัมพันธ์ของผู้สนทนา',
      },
    ],
    rules: [
      {
        ruleTh: 'ขึ้นต้นประโยคด้วยกริยารูปฐาน (V base) ทันที โดยไม่ต้องใส่ประธาน you และไม่ผันกริยา',
        scopeTh: 'ใช้กับประโยคคำสั่ง คำแนะนำ และคู่มือวิธีทำทั่วไป',
      },
      {
        ruleTh: 'ใช้ "Please" หน้าประโยคหรือหลังประโยค (คั่นด้วยจุลภาค) เพื่อทำให้เป็นคำขอร้องที่สุภาพขึ้น',
        scopeTh: 'ใช้ในบทสนทนาทั่วไปและห้องเรียน',
      },
    ],
    patterns: [
      {
        formula: '(Please) + V(base) + (Object/Complement/Adverb)! / .',
        symbols: [
          { symbol: 'Please', meaningTh: 'คำแสดงความสุภาพ (ไม่บังคับ)' },
          { symbol: 'V(base)', meaningTh: 'กริยารูปฐาน (รวมถึง Be)' },
          { symbol: 'Object/Complement', meaningTh: 'กรรมหรือส่วนเติมเต็ม' },
        ],
        usageNoteTh: 'จบประโยคด้วยจุด (.) เมื่อเป็นคำแนะนำ/ขอร้อง หรือเครื่องหมายอัศเจรีย์ (!) เมื่อสั่ง/เตือนเร่งด่วน',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Open the door.',
        translationTh: 'เปิดประตูหน่อย',
        analysisTh: 'ขึ้นต้นด้วยกริยาฐาน Open ตามด้วยกรรม the door โดยละประธาน you',
        tokens: [
          { text: 'Open', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน (Imperative)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'door', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Be quiet, please.',
        translationTh: 'กรุณาเงียบ ๆ หน่อย',
        analysisTh: 'ใช้รูปฐาน Be หน้าคำคุณศัพท์ quiet และเติม please เพื่อความสุภาพ',
        tokens: [
          { text: 'Be', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยา be รูปฐาน' },
          { text: 'quiet', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็ม' },
          { text: 'please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำแสดงความสุภาพ' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Turn left at the next corner.',
        translationTh: 'เลี้ยวซ้ายที่หัวมุมถัดไป',
        analysisTh: 'ประโยคบอกทางใช้กริยาฐาน Turn ตามด้วย Adv และ PP',
        tokens: [
          { text: 'Turn', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'left', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'บอกทิศทาง' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'next', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ขยาย corner' },
          { text: 'corner', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Wash your hands before eating.',
        translationTh: 'ล้างมือก่อนรับประทานอาหาร',
        analysisTh: 'คำแนะนำด้านสุขอนามัยใช้กริยาฐาน Wash และใช้คำแสดงความเป็นเจ้าของ your (สอดคล้องกับประธานที่ละไว้คือ you)',
        tokens: [
          { text: 'Wash', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำแสดงความเป็นเจ้าของ' },
          { text: 'hands', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'before', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบทบอกเวลา' },
          { text: 'eating', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O', noteTh: 'Gerund หลังบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Always check your answers carefully.',
        translationTh: 'ตรวจคำตอบของคุณอย่างรอบคอบเสมอ',
        analysisTh: 'คำวิเศษณ์บอกความถี่ Always สามารถวางหน้ากริยาฐาน check ในประโยคคำสั่งได้',
        tokens: [
          { text: 'Always', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb of frequency หน้าคำสั่ง' },
          { text: 'check', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำแสดงความเป็นเจ้าของ' },
          { text: 'answers', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'carefully', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์บอกอาการ' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Imperative Sentence ที่ขึ้นต้นด้วย VP (ละประธาน you)',
      sentence: 'Open the door now.',
      translationTh: 'เปิดประตูเดี๋ยวนี้',
      mode: 'simplified',
      bracketNotation: '[S [VP [V Open] [NP [Det the] [N door]] [AdvP [Adv now]]]]',
    },
    comparisons: [
      {
        structureA: 'Imperative (V base)',
        structureB: 'Declarative (You + V)',
        differenceTh: 'Imperative ละประธาน you เพื่อสั่งหรือแนะนำ ส่วน Declarative ใส่ you เพื่อเล่าข้อเท็จจริงหรือนิสัย',
        exampleA: 'Clean your room! (คำสั่ง)',
        exampleB: 'You clean your room every Sunday. (บอกเล่า)',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ Do เพื่อเน้นย้ำในประโยคคำสั่ง (Emphatic Imperative)',
        detailTh: 'สามารถเติม Do หน้ากริยาฐานเพื่อเชิญชวนอย่างอบอุ่นหรือเน้นย้ำความตั้งใจ เช่น "Do come in!" (เชิญเข้ามาข้างในเลยครับ) หรือ "Do be careful!"',
        registerNoteTh: 'ให้ความรู้สึกเป็นมิตรหรือจริงจังเป็นพิเศษ',
        example: 'Do have a seat!',
      },
    ],
    commonErrors: [
      {
        incorrect: 'To open your books to page 10.',
        corrected: 'Open your books to page 10.',
        whyTh: 'ประโยคคำสั่งใช้กริยาฐานล้วน (Open) ห้ามใส่ to นำหน้า',
      },
      {
        incorrect: 'Are careful on the wet floor!',
        corrected: 'Be careful on the wet floor!',
        whyTh: 'คำสั่งที่ใช้ verb to be ต้องใช้รูปฐาน Be เสมอ ไม่ใช่ Are',
      },
      {
        incorrect: 'Opening the window, please.',
        corrected: 'Open the window, please.',
        whyTh: 'ห้ามใช้รูป V-ing ขึ้นต้นประโยคคำสั่ง ต้องใช้รูปฐาน Open',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกประโยคคำสั่งที่ถูกต้อง',
        options: [
          { id: 'A', text: 'To listen to the teacher.' },
          { id: 'B', text: 'Listening to the teacher.' },
          { id: 'C', text: 'Listen to the teacher.' },
          { id: 'D', text: 'Listens to the teacher.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Imperative ขึ้นต้นด้วยกริยาฐาน Listen ทันที',
        hints: ['เลือกกริยารูปฐานที่ไม่เติม -s, -ing หรือ to'],
      },
      {
        promptTh: 'เติมกริยาในรูปที่ถูกต้อง: ____ (be) polite to older people.',
        acceptedAnswers: ['Be', 'be'],
        explanationTh: 'รูปฐานของ verb to be คือ Be',
        hints: ['รูปฐานของ is/am/are คืออะไร?'],
      },
      {
        promptTh: 'ข้อใดเป็นประโยคชักชวนที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Let\'s going home.' },
          { id: 'B', text: 'Let\'s go home.' },
          { id: 'C', text: 'Let\'s to go home.' },
          { id: 'D', text: 'Let\'s goes home.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Let\'s ตามด้วยกริยารูปฐาน go',
        hints: ['หลัง Let\'s ใช้กริยารูปฐานเสมอ'],
      },
      {
        promptTh: 'เติมคำแสดงความสุภาพให้ประโยคขอร้อง: ____ pass me the notebook.',
        acceptedAnswers: ['Please', 'please'],
        explanationTh: 'วาง Please หน้าประโยคคำสั่งเพื่อให้สุภาพขึ้น',
        hints: ['คำสุภาพที่แปลว่า "กรุณา"'],
      },
      {
        promptTh: 'แก้ประโยคที่ผิด: "Are quiet in the library!" (พิมพ์เฉพาะคำกริยาที่ถูกต้อง)',
        acceptedAnswers: ['Be', 'be'],
        explanationTh: 'เปลี่ยน Are เป็นรูปฐาน Be',
        hints: ['ประโยคคำสั่งใช้รูปฐานของ verb to be'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคคำแนะนำที่ถูกต้อง',
        options: [
          { id: 'A', text: 'Drinks plenty of water every day.' },
          { id: 'B', text: 'Drink plenty of water every day.' },
          { id: 'C', text: 'Drinking plenty of water every day.' },
          { id: 'D', text: 'To drink plenty of water every day.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ขึ้นต้นด้วยกริยาฐาน Drink',
      },
      {
        promptTh: 'เติมกริยาที่ถูกต้อง: Please ____ (write) your name at the top of the page.',
        acceptedAnswers: ['write'],
        explanationTh: 'หลัง Please ในประโยคขอร้องใช้กริยาฐาน write',
      },
      {
        promptTh: 'เลือกประโยคที่ถูกต้องสำหรับป้ายคำแนะนำ',
        options: [
          { id: 'A', text: 'Pushing the button to open.' },
          { id: 'B', text: 'Push the button to open.' },
          { id: 'C', text: 'To push the button to open.' },
          { id: 'D', text: 'Pushes the button to open.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ป้ายคำแนะนำใช้กริยาฐาน Push',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: ____ (keep) your password secret.',
        acceptedAnswers: ['Keep', 'keep'],
        explanationTh: 'ขึ้นต้นด้วยกริยารูปฐาน Keep',
      },
      {
        promptTh: 'ข้อใดใช้ Emphatic Imperative (เน้นย้ำอย่างเป็นมิตร) ถูกต้อง?',
        options: [
          { id: 'A', text: 'Do come in and sit down!' },
          { id: 'B', text: 'Does come in and sit down!' },
          { id: 'C', text: 'Do coming in and sit down!' },
          { id: 'D', text: 'Did come in and sit down!' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Do + V(base) ใช้เน้นย้ำในประโยคคำสั่ง/เชิญชวน',
      },
      {
        promptTh: 'เรียงคำให้เป็นประโยคคำสั่งบอกทาง: "straight / walk / two blocks / for"',
        acceptedAnswers: ['Walk straight for two blocks.', 'Walk straight for two blocks'],
        explanationTh: 'ขึ้นต้นด้วยกริยาฐาน Walk ตามด้วยส่วนขยายทิศทางและระยะทาง',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็นประโยค Imperative ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'To fasten your seatbelt.' },
          { id: 'B', text: 'Fastens your seatbelt.' },
          { id: 'C', text: 'Fasten your seatbelt.' },
          { id: 'D', text: 'Fastening your seatbelt.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Imperative ขึ้นต้นด้วยกริยาฐาน Fasten',
        distractorExplanations: {
          A: 'ห้ามใส่ to หน้าคำสั่ง',
          B: 'ห้ามเติม -s ที่กริยาคำสั่ง',
          D: 'ห้ามใช้ V-ing เป็นกริยาหลักคำสั่ง',
        },
      },
      {
        promptTh: 'ข้อใดใช้ verb to be ในประโยคคำสั่งได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Are patient with the students.' },
          { id: 'B', text: 'Is patient with the students.' },
          { id: 'C', text: 'Be patient with the students.' },
          { id: 'D', text: 'Being patient with the students.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'verb to be ใน Imperative ต้องใช้รูปฐาน Be เสมอ',
        distractorExplanations: {
          A: 'Are เป็นรูปผัน ใช้ในประโยคบอกเล่า/คำถาม',
          B: 'Is เป็นรูปผัน ใช้ในประโยคคำสั่งไม่ได้',
          D: 'Being เป็น V-ing ไม่ใช่รูปฐาน',
        },
      },
      {
        promptTh: 'เติมกริยาในรูปที่ถูกต้อง: Always ____ (wear) a helmet when riding a motorbike.',
        acceptedAnswers: ['wear'],
        explanationTh: 'หลัง Always ในประโยคคำแนะนำใช้กริยาฐาน wear',
      },
      {
        promptTh: 'ประโยค "Help yourself to some snacks!" มีประธานที่ละไว้คือคำใด?',
        options: [
          { id: 'A', text: 'I' },
          { id: 'B', text: 'you' },
          { id: 'C', text: 'he' },
          { id: 'D', text: 'they' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'สังเกตได้จาก yourself ที่สะท้อนถึงประธาน you ที่ละไว้',
        distractorExplanations: {
          A: 'ถ้าเป็น I สรรพนามสะท้อนจะเป็น myself',
          C: 'ถ้าเป็น he จะเป็น himself',
          D: 'ถ้าเป็น they จะเป็น themselves',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Let\'s ได้ถูกต้อง?',
        options: [
          { id: 'A', text: "Let's to review the lesson." },
          { id: 'B', text: "Let's reviewing the lesson." },
          { id: 'C', text: "Let's review the lesson." },
          { id: 'D', text: "Let's reviews the lesson." },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Let\'s + กริยารูปฐาน (review)',
        distractorExplanations: {
          A: 'ไม่ใช้ to หลัง Let\'s',
          B: 'ไม่ใช้ V-ing หลัง Let\'s',
          D: 'ไม่เติม -s หลัง Let\'s',
        },
      },
      {
        promptTh: 'เปลี่ยนประโยค "You should check the weather first." ให้เป็นประโยคคำสั่ง/แนะนำ (Imperative)',
        acceptedAnswers: ['Check the weather first.', 'Check the weather first'],
        explanationTh: 'ตัด You should ออกแล้วขึ้นต้นด้วยกริยาฐาน Check',
      },
    ],
    summary: [
      'ประโยค Imperative ขึ้นต้นด้วยกริยารูปฐาน (Base Form) ทันทีโดยละประธาน you ไว้ในฐานที่เข้าใจ',
      'ใช้ Be (ไม่ใช่ Is/Are) เมื่อคำสั่งมี verb to be เช่น "Be careful!"',
      'เติม please เพื่อความสุภาพ และใช้ "Let\'s + V(base)" เพื่อชักชวนทำกิจกรรมร่วมกัน',
    ],
    summaryEn: 'Imperatives start with a base-form verb (including "be") with an implied "you" subject; add "please" for politeness or use "Let\'s + base verb" for suggestions.',
    relatedLessons: ['F-M08-L10', 'F-M08-L07', 'F-M08-L06'],
    nextLessonId: 'F-M08-L10',
  }),

  // =========================================================================
  // F-M08-L10: Negative Imperatives
  // =========================================================================
  createFullLesson({
    id: 'F-M08-L10',
    titleEn: 'Negative Imperatives',
    titleTh: 'ประโยคคำสั่งห้ามและคำเตือนเชิงปฏิเสธ (Negative Imperatives)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M08-L05', 'F-M08-L09'],
    objectives: [
      {
        th: 'ระบุโครงสร้างประโยคคำสั่งห้ามด้วย Don\'t / Do not + V(base) และ Never + V(base) ได้',
        en: 'Identify negative imperative structures using Don\'t/Do not + base verb and Never + base verb.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจความแตกต่างด้านระดับความเป็นทางการระหว่าง Don\'t กับ Do not และการใช้ Don\'t be',
        en: 'Understand register differences between Don\'t and Do not, and the use of "Don\'t be".',
        bloom: 'understanding',
      },
      {
        th: 'สร้างประโยคคำสั่งห้ามและคำชักชวนเชิงปฏิเสธ (Let\'s not...) ได้อย่างถูกต้องตามบริบท',
        en: 'Form negative imperatives and negative suggestions ("Let\'s not...") accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Negative Imperatives คือประโยคคำสั่งห้าม คำเตือน หรือคำแนะนำไม่ให้ทำสิ่งใดสิ่งหนึ่ง สร้างโดยวาง "Don\'t" หรือ "Do not" (และสามารถใช้ "Never" เพื่อเน้นห้ามเด็ดขาด) ไว้หน้ากริยารูปฐาน (Base Form) เช่น "Don\'t touch it."',
      en: 'A negative imperative tells someone not to do something by placing "Don\'t", "Do not", or "Never" directly before a base-form verb.',
      altNoteTh: 'แม้กับ verb to be ก็ยังต้องใช้ Don\'t นำหน้า เช่น "Don\'t be late." (อย่ามาสายนะ) ไม่ใช่ "*Be not late." ในภาษาปัจจุบัน',
    },
    concepts: [
      {
        headingTh: '1. ทำไมคำสั่งห้ามต้องใช้ Don\'t แม้ไม่มีกริยาทั่วไป (เช่น Don\'t be...)',
        explanationTh: 'แตกต่างจากประโยคบอกเล่า/คำถามที่ห้ามใช้ do ร่วมกับ be แต่ในประโยคคำสั่งห้าม (Negative Imperative) ภาษาอังกฤษบังคับใช้ "Don\'t" นำหน้ากริยาฐานทุกตัว รวมถึง be ด้วย เช่น "Don\'t be shy." หรือ "Don\'t be afraid."',
        whyItMattersTh: 'ผู้เรียนมักสับสนกับกฎของ Present Simple แล้วเขียนผิดเป็น *Not be shy หรือ *Aren\'t shy',
      },
      {
        headingTh: '2. ระดับความเป็นทางการและคำสั่งห้ามแบบชักชวน (Let\'s not)',
        explanationTh: '"Don\'t" ใช้ทั่วไปในบทสนทนา ส่วน "Do not" ใช้ในป้ายประกาศ กฎระเบียบ หรือคำเตือนที่เป็นทางการ (เช่น "Do not enter.") หากต้องการห้ามเด็ดขาดใช้ "Never + V(base)" (เช่น "Never give up.") และหากชวนกันว่าอย่าทำสิ่งใด ให้ใช้ "Let\'s not + V(base)"',
        whyItMattersTh: 'ช่วยให้สื่อสารทั้งคำเตือนส่วนตัว ป้ายสาธารณะ และคำชวนได้ตรงกับบริบท',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ Don\'t / Do not + กริยารูปฐาน (รวมถึง Don\'t be + Adj/NP) เสมอ ห้ามใช้ *Not + V(base) ขึ้นต้นประโยค',
        scopeTh: 'ใช้กับประโยคคำสั่งห้ามทุกกรณี',
      },
      {
        ruleTh: 'ใช้ Let\'s not + V(base) เมื่อต้องการชักชวนไม่ให้ทำบางสิ่งร่วมกัน',
        scopeTh: 'ใช้กับคำชักชวนเชิงปฏิเสธ',
      },
    ],
    patterns: [
      {
        formula: "Don't / Do not / Never + V(base) + (Object/Modifier)!",
        symbols: [
          { symbol: "Don't / Do not", meaningTh: 'ตัวบ่งชี้คำสั่งห้าม (Do not เป็นทางการกว่า)' },
          { symbol: 'Never', meaningTh: 'ใช้เน้นย้ำว่าห้ามทำโดยเด็ดขาด' },
          { symbol: 'V(base)', meaningTh: 'กริยารูปฐาน (รวมถึง be)' },
        ],
        usageNoteTh: 'สามารถเติม Please ไว้หน้าหรือท้ายประโยคเพื่อความสุภาพ เช่น "Please don\'t make noise."',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: "Don't touch it.",
        translationTh: 'อย่าจับมันนะ',
        analysisTh: 'ขึ้นต้นด้วย Don\'t ตามด้วยกริยาฐาน touch และกรรม it',
        tokens: [
          { text: "Don't", wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Do-support ปฏิเสธสำหรับ Imperative' },
          { text: 'touch', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'it', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'easy',
        sentence: "Don't be late for class.",
        translationTh: 'อย่ามาเข้าเรียนสายนะ',
        analysisTh: 'ใช้ Don\'t นำหน้ากริยาฐาน be ตามด้วย Adj (late) และ PP',
        tokens: [
          { text: "Don't", wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'คำสั่งห้าม' },
          { text: 'be', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยา be รูปฐาน' },
          { text: 'late', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็ม' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบท' },
          { text: 'class', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Do not feed the animals.',
        translationTh: 'ห้ามให้อาหารสัตว์',
        analysisTh: 'ใช้รูปเต็ม Do not สำหรับป้ายประกาศสาธารณะ ตามด้วยกริยาฐาน feed',
        tokens: [
          { text: 'Do', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'A', noteTh: 'คำปฏิเสธ' },
          { text: 'feed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'animals', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรงพหูพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: "Please don't forget your umbrella.",
        translationTh: 'กรุณาอย่าลืมร่มของคุณนะ',
        analysisTh: 'เติม Please หน้า Don\'t เพื่อให้น้ำเสียงสุภาพและเป็นห่วง',
        tokens: [
          { text: 'Please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำแสดงความสุภาพ' },
          { text: "don't", wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'คำสั่งห้าม' },
          { text: 'forget', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำแสดงความเป็นเจ้าของ' },
          { text: 'umbrella', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Never share your password with anyone.',
        translationTh: 'อย่าแบ่งปันรหัสผ่านของคุณกับใครโดยเด็ดขาด',
        analysisTh: 'ใช้ Never หน้ากริยาฐาน share เพื่อเน้นห้ามเด็ดขาด และใช้ anyone (ไม่ซ้อนปฏิเสธ)',
        tokens: [
          { text: 'Never', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำวิเศษณ์ปฏิเสธเชิงเน้นย้ำ' },
          { text: 'share', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยารูปฐาน' },
          { text: 'your', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำแสดงความเป็นเจ้าของ' },
          { text: 'password', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบท' },
          { text: 'anyone', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้าง Negative Imperative ด้วย Don\'t และกริยารูปฐาน',
      sentence: "Don't touch that hot pan.",
      translationTh: 'อย่าจับกระทะร้อนใบนั้นนะ',
      mode: 'simplified',
      bracketNotation: "[S [VP [Aux Don't] [V touch] [NP [Det that] [Adj hot] [N pan]]]]",
    },
    comparisons: [
      {
        structureA: "Don't + V(base)",
        structureB: 'Do not + V(base)',
        differenceTh: 'ทั้งคู่มีความหมายเหมือนกัน แต่ Don\'t ใช้ในภาษาพูดและคำเตือนทั่วไป ส่วน Do not ใช้ในป้ายประกาศ กฎระเบียบ และงานเขียนทางการ',
        exampleA: "Don't run in the hallway!",
        exampleB: 'Do not enter this room.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำสั่งห้ามที่ละกริยาในป้ายสาธารณะ (No + V-ing / Noun)',
        detailTh: 'บนป้ายประกาศสั้น ๆ มักพบโครงสร้าง "No + V-ing" หรือ "No + Noun" แทน Do not เช่น "No smoking.", "No parking.", "No food or drinks."',
        registerNoteTh: 'ใช้เฉพาะบนป้ายประกาศหรือกฎข้อบังคับสั้น ๆ',
        example: 'No littering in the park.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Not touch the wet paint!',
        corrected: "Don't touch the wet paint!",
        whyTh: 'ห้ามใช้ Not ขึ้นต้นประโยคคำสั่งห้ามโดยไม่มี Do ต้องใช้ Don\'t หรือ Do not เสมอ',
      },
      {
        incorrect: "Don't to worry about it.",
        corrected: "Don't worry about it.",
        whyTh: 'หลัง Don\'t ต้องใช้กริยาฐานล้วน (worry) ห้ามใส่ to คั่น',
      },
      {
        incorrect: "Don't are noisy!",
        corrected: "Don't be noisy!",
        whyTh: 'หลัง Don\'t ในคำสั่งห้าม ต้องใช้ verb to be รูปฐานคือ be ไม่ใช่ are',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกประโยคคำสั่งห้ามที่ถูกต้อง',
        options: [
          { id: 'A', text: 'Not open that box.' },
          { id: 'B', text: "Don't open that box." },
          { id: 'C', text: "Don't opening that box." },
          { id: 'D', text: "Doesn't open that box." },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Negative Imperative ใช้ Don\'t + กริยาฐาน (open)',
        hints: ['ใช้ Don\'t + กริยารูปฐาน'],
      },
      {
        promptTh: 'เติมคำในช่องว่าง: ____ (not / be) afraid of making mistakes.',
        acceptedAnswers: ["Don't be", 'Do not be'],
        explanationTh: 'คำสั่งห้ามที่ใช้ verb to be ต้องใช้ Don\'t be / Do not be',
        hints: ['ใช้ Don\'t ตามด้วยรูปฐานของ verb to be'],
      },
      {
        promptTh: 'ข้อใดเหมาะสำหรับเขียนบนป้ายประกาศในห้องสมุด?',
        options: [
          { id: 'A', text: 'Do not talk loudly.' },
          { id: 'B', text: 'Not talk loudly.' },
          { id: 'C', text: "Don't talking loudly." },
          { id: 'D', text: "Don't to talk loudly." },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Do not + V(base) เป็นรูปทางการที่เหมาะกับป้ายประกาศ',
        hints: ['มองหารูป Do not + กริยาฐาน'],
      },
      {
        promptTh: 'เติมคำชักชวนเชิงปฏิเสธ: ____ argue about this anymore.',
        acceptedAnswers: ["Let's not"],
        explanationTh: 'ชวนกันไม่ให้ทำสิ่งใด ใช้ Let\'s not + V(base)',
        hints: ['รูปปฏิเสธของ Let\'s คือ...'],
      },
      {
        promptTh: 'แก้คำผิดในประโยค: "Don\'t leaves your trash here." (พิมพ์เฉพาะคำกริยาที่ถูกต้อง)',
        acceptedAnswers: ['leave'],
        explanationTh: 'หลัง Don\'t กริยาต้องเป็นรูปฐานคือ leave ไม่เติม -s',
        hints: ['ตัด -s ออกจาก leaves'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์',
        options: [
          { id: 'A', text: "Don't is angry with me." },
          { id: 'B', text: 'Not be angry with me.' },
          { id: 'C', text: "Don't be angry with me." },
          { id: 'D', text: "Be not angry with me." },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ใช้ Don\'t be + Adj สำหรับคำสั่งห้ามที่มี verb to be',
      },
      {
        promptTh: 'เติมคำในช่องว่างเพื่อเน้นห้ามเด็ดขาด: ____ (never / tell) a lie to your parents.',
        acceptedAnswers: ['Never tell', 'never tell'],
        explanationTh: 'ใช้ Never + กริยาฐาน (tell)',
      },
      {
        promptTh: 'เลือกประโยคที่มีความหมายเหมือน "Do not park here." บนป้ายจราจร',
        options: [
          { id: 'A', text: 'No park.' },
          { id: 'B', text: 'No parking.' },
          { id: 'C', text: 'Not parking.' },
          { id: 'D', text: 'No to park.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ป้ายสาธารณะใช้โครงสร้าง No + V-ing → No parking.',
      },
      {
        promptTh: 'เติมคำในช่องว่าง: Please ____ (not / forget) to lock the door.',
        acceptedAnswers: ["don't forget", 'do not forget'],
        explanationTh: 'Please don\'t forget / Please do not forget',
      },
      {
        promptTh: 'เลือกประโยคที่ผิดหลักไวยากรณ์',
        options: [
          { id: 'A', text: "Don't waste your time." },
          { id: 'B', text: 'Never give up!' },
          { id: 'C', text: "Let's not stay up too late." },
          { id: 'D', text: "Don't to touch the glass." },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'หลัง Don\'t ห้ามมี to ต้องเป็น "Don\'t touch the glass."',
      },
      {
        promptTh: 'เปลี่ยนประโยค "Drive fast on this road." เป็นประโยคคำสั่งห้าม',
        acceptedAnswers: ["Don't drive fast on this road.", 'Do not drive fast on this road.', "Don't drive fast on this road", 'Do not drive fast on this road'],
        explanationTh: 'เติม Don\'t หรือ Do not หน้ากริยาฐาน Drive',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็น Negative Imperative ที่ถูกต้อง?',
        options: [
          { id: 'A', text: 'Not use your phone during the exam.' },
          { id: 'B', text: 'Do not use your phone during the exam.' },
          { id: 'C', text: 'Do not using your phone during the exam.' },
          { id: 'D', text: "Doesn't use your phone during the exam." },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Do not + use (รูปฐาน) ถูกต้องตามโครงสร้างคำสั่งห้าม',
        distractorExplanations: {
          A: 'ห้ามใช้ Not ขึ้นต้นคำสั่งห้ามโดยไม่มี Do',
          C: 'ห้ามใช้ V-ing หลัง Do not',
          D: 'คำสั่งห้ามใช้กับประธาน you เสมอ จึงไม่ใช้ Doesn\'t',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Don\'t ร่วมกับ verb to be ได้ถูกต้อง?',
        options: [
          { id: 'A', text: "Don't are nervous!" },
          { id: 'B', text: "Not be nervous!" },
          { id: 'C', text: "Don't be nervous!" },
          { id: 'D', text: "Don't being nervous!" },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'คำสั่งห้ามกับ verb to be ใช้ Don\'t be เสมอ',
        distractorExplanations: {
          A: 'ต้องใช้รูปฐาน be ไม่ใช่ are',
          B: 'ขาด Don\'t นำหน้า',
          D: 'ต้องใช้รูปฐาน be ไม่ใช่ being',
        },
      },
      {
        promptTh: 'เติมคำในช่องว่าง: ____ (let\'s / not / spend) too much money today.',
        acceptedAnswers: ["Let's not spend"],
        explanationTh: 'Let\'s not + กริยารูปฐาน spend',
      },
      {
        promptTh: 'ข้อใดใช้ Never ในประโยคคำสั่งห้ามได้ถูกต้องและไม่ซ้อนปฏิเสธ?',
        options: [
          { id: 'A', text: "Never don't trust strangers." },
          { id: 'B', text: 'Never trust strangers.' },
          { id: 'C', text: 'Never trusting strangers.' },
          { id: 'D', text: 'Never to trust strangers.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Never + V(base) ใช้ได้ทันทีโดยไม่ต้องเติม don\'t ซ้ำ',
        distractorExplanations: {
          A: 'ซ้อนปฏิเสธ (Never + don\'t)',
          C: 'ต้องใช้กริยาฐาน ไม่ใช่ V-ing',
          D: 'ต้องใช้กริยาฐาน ไม่มี to',
        },
      },
      {
        promptTh: 'เลือกประโยคคำสั่งห้ามที่สุภาพที่สุด',
        options: [
          { id: 'A', text: "Please don't make so much noise." },
          { id: 'B', text: "Don't you make noise!" },
          { id: 'C', text: 'No noise!' },
          { id: 'D', text: 'Not make noise.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Please don\'t + V(base) เป็นคำขอร้องเชิงห้ามที่สุภาพและถูกต้อง',
        distractorExplanations: {
          B: 'Don\'t you...! ฟังดูดุหรือตำหนิ',
          C: 'สั้นและห้วนเกินไปในการสนทนา',
          D: 'ผิดหลักไวยากรณ์ (ขาด Do)',
        },
      },
      {
        promptTh: 'เปลี่ยนประโยค "Be careless with sharp knives." เป็นคำสั่งห้ามที่สมเหตุสมผล',
        acceptedAnswers: ["Don't be careless with sharp knives.", 'Do not be careless with sharp knives.', "Don't be careless with sharp knives", 'Do not be careless with sharp knives'],
        explanationTh: 'เติม Don\'t หรือ Do not หน้ากริยาฐาน be',
      },
    ],
    summary: [
      'Negative Imperatives สร้างด้วย Don\'t / Do not / Never + กริยารูปฐาน (Base Form) เสมอ',
      'เมื่อใช้กับ verb to be ต้องใช้ Don\'t be + Adj/NP (เช่น "Don\'t be late.")',
      'ใช้ Let\'s not + V(base) สำหรับคำชักชวนเชิงปฏิเสธ และ No + V-ing/Noun สำหรับป้ายประกาศสั้น ๆ',
    ],
    summaryEn: 'Negative imperatives place Don\'t, Do not, or Never before a base-form verb (including "Don\'t be"), while "Let\'s not + base verb" forms negative suggestions.',
    relatedLessons: ['F-M08-L09', 'F-M08-L05', 'F-M08-L07'],
    nextLessonId: 'F-M09-L01',
  }),
];
