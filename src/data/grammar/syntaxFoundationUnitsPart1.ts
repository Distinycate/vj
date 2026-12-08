// VISUAL SYNTAX FOUNDATION UNIT 317 (ปูพื้นฐานโครงสร้างประโยคแบบสี — เหมาะสำหรับเด็กพื้นฐานไม่แน่น)
// ครอบคลุมตั้งแต่ Determiner → Noun Phrase → 5 โครงสร้างประโยคหลัก → ตำแหน่ง Adv/Prep → สูตรหา Verb แท้ 3 วินาที

import type {
  DualModeLessonPlan,
  GrammarTeachingUnit,
  TeachingQuestionSlide,
} from './types.ts';

function makeQuestion(
  q: Omit<TeachingQuestionSlide, 'teacherScript'> & { teacherScript?: string },
): TeachingQuestionSlide {
  return {
    ...q,
    essentialVocab:
      q.essentialVocab && q.essentialVocab.length >= 2
        ? q.essentialVocab
        : [
            {
              term: 'determiner / head noun',
              partOfSpeech: 'syntax',
              meaning: 'คำนำหน้านาม (a/the/my) / คำนามตัวหลักขวาสุด',
              usageNote: 'เรียง Determiner + Adjective + Head Noun เสมอ',
            },
            {
              term: 'linking verb / modifier',
              partOfSpeech: 'syntax',
              meaning: 'กริยาเชื่อมบอกสภาพ (be/feel/look) / ส่วนขยาย',
              usageNote: 'หลัง Linking Verb ใช้ Adjective ส่วนส่วนขยาย Prep+N ให้ตัดออกก่อนหาประธาน',
            },
          ],
    teacherScript:
      q.teacherScript ??
      `ให้เด็กมองโครงสร้างเป็นสี: หาจุดสังเกต “${q.clueText}” แล้วถามปากเปล่าว่าช่องนี้ต้องการคำหน้าที่อะไร`,
  };
}

const UNIT_317_PLAN: DualModeLessonPlan = {
  defaultMode: '2w3p',
  recommendedCheatSheetId: 'sentence-syntax',
  twoW3P: {
    timeBudget: {
      warmUpMinutes: 6,
      presentMinutes: 16,
      practiceMinutes: 14,
      productionMinutes: 10,
      wrapUpMinutes: 4,
    },
    warmUp: {
      hookPrompt:
        'เขียนประโยคไทย "แมวอ้วนสีส้มของฉันนอนหลับบนโซฟา" เทียบกับอังกฤษ "My fat orange cat sleeps on the sofa." แล้วถามเด็กว่าคำว่า "แมว (cat)" ย้ายไปอยู่ตรงไหน!',
      quickCheckQuestions: [
        'ในภาษาอังกฤษ คำขยาย (อ้วน/สีส้ม) อยู่หน้าหรือหลังคำนาม (cat)?',
        'ประโยค "My friend happy." ขาดคำหน้าที่อะไรที่คนไทยชอบลืม?',
      ],
      activityNote:
        'เปิดโหมด "ซ่อนสีให้เด็กทายปากเปล่า" บนกระดานแล้วสุ่มถามทีละคำ ให้เด็กเห็นภาพสีและตำแหน่งชัดเจนก่อนลงแบบฝึกหัด',
    },
    present: {
      focusSlideHint:
        'สอนทีละก้อนสี: เหลือง (Determiner) → ม่วง (Adj) → ฟ้า (Noun/ประธาน) → แดง (Verb หัวใจประโยค) → เขียว (Obj/Comp) → ส้ม/ชมพู (ส่วนขยาย)',
      notebookSummaryTarget:
        'ให้นักเรียนวาดแผนผังสี 4 ช่องลงสมุด: [Det + Adj + Noun] + [Verb] + [Obj/Comp] + [Place + Time]',
    },
    practice: {
      guidedModeTip:
        'ทำแบบฝึกหัด 15 ข้อร่วมกันหน้าห้องแบบถาม-ตอบปากเปล่า โดยให้เด็กวงกลม "Verb แท้ (สีแดง)" ก่อนเสมอทุกข้อ',
      channels: {
        system: {
          title: 'ฝึกทบทวนสูตรสีและโจทย์ 15 ข้อในหน้า /challenge/grammar',
          steps: [
            'เปิดบทที่ 1 (Syntax Part 1) แล้วแตะดูเหตุผลของแต่ละก้อนสี',
            'ทำโจทย์ 15 ข้อเพื่อเช็กความแม่นยำเรื่องตำแหน่งคำและ 5 โครงสร้างหลัก',
          ],
          resourceRef: '/challenge/grammar',
          deliverable: 'แยกหน้าที่คำและตำแหน่ง Determiner/Adj/Verb/Adv ได้ครบทุกข้อ',
        },
        paper: {
          title: 'ใบงานขีดเส้นใต้สีแยกโครงสร้างประโยค',
          steps: [
            'ขีดสีฟ้าใต้ประธาน, สีแดงใต้กริยาแท้, สีเขียวใต้กรรม และวงเล็บ () ครอบส่วนขยาย Prep+N',
          ],
          deliverable: 'ผ่าโครงสร้าง 6 ประโยคบนกระดาษได้ถูกต้อง',
        },
        notebook: {
          title: 'จดสูตร 5 โครงสร้างประโยค + กฎ Place ก่อน Time',
          steps: ['จดตัวอย่าง 5 โครงสร้างประโยคพื้นฐานพร้อมระบายสีหรือทำกรอบกำกับ'],
          deliverable: 'หน้าสรุป Syntax 1 หน้าในสมุด',
        },
      },
    },
    production: {
      productionGoal:
        'ให้นักเรียนต่อประโยคจาก 2 คำ (Dog runs) ให้ยาวขึ้นทีละขั้นด้วยสี: เติม Determiner → เติม Adj → เติม Adv/Place/Time จนเป็นประโยคสมบูรณ์ของตัวเอง 3 ประโยค',
      peerCheckPrompt:
        'จับคู่แลกสมุดตรวจ 3 จุด: 1) มีคำนำหน้านามไหม 2) คำนามหลักอยู่ขวาสุดของกลุ่มนามไหม 3) มี Verb แท้สีแดงครบทุกประโยคไหม',
      channels: {
        system: {
          title: 'เปิดคัมภีร์ Sentence Syntax เทียบโครงสร้าง',
          steps: ['เทียบประโยคที่แต่งกับสูตร 5 โครงสร้างใน /challenge/grammar-bible?topic=sentence-syntax'],
          resourceRef: '/challenge/grammar-bible?topic=sentence-syntax',
          deliverable: 'ประโยคที่แต่งผ่านเกณฑ์ครบ 3 ข้อ',
        },
        paper: {
          title: 'การ์ดต่อบล็อกประโยคสี (Sentence Builder)',
          steps: ['เรียงการ์ดสี เหลือง-ม่วง-ฟ้า-แดง-เขียว-ส้ม ให้เป็นประโยคที่ถูกต้อง'],
          deliverable: 'ประโยคสมบูรณ์ 3 ประโยค',
        },
        notebook: {
          title: 'เขียน "Sentence Expansion Ladder" 3 ขั้น',
          steps: [
            'ขั้น 1: S + V (Students study.)',
            'ขั้น 2: Det + Adj + S + V + O (The diligent students study English.)',
            'ขั้น 3: เติม Place + Time (The diligent students study English in the library every day.)',
          ],
          deliverable: 'บันไดขยายประโยค 3 ชุดในสมุด',
        },
      },
    },
    wrapUp: {
      exitTicketPrompt:
        'ถามปากเปล่าทั้งห้อง: ในประโยค "The tall boy in the blue shirt always plays football at school." คำไหนคือประธานตัวจริง (Head Noun) และคำไหนคือ Verb แท้?',
      summaryTakeaway:
        'จำ 3 กฎเหล็ก: 1) กลุ่มนามเรียง Det + Adj + Noun (หัวอยู่ขวาสุด) 2) ทุกประโยคต้องมี Verb สีแดง 3) ตัด Prep+N ออกจะเห็นประธาน-กริยาตัวจริงทันที!',
    },
  },
  tbl: {
    taskType: 'listing_sorting',
    focusType: 'focused',
    realWorldContext: 'เป็นนักสืบภาษา (Sentence Detective) ผ่าโครงสร้างประโยคข่าวและป้ายภาษาอังกฤษให้เพื่อนเข้าใจง่าย',
    timeBudget: {
      preTaskMinutes: 8,
      taskMinutes: 15,
      planningMinutes: 8,
      reportMinutes: 7,
      analysisMinutes: 7,
      practiceMinutes: 5,
    },
    preTask: {
      hookPrompt:
        'ชวนเด็กเทียบลำดับคำไทยกับอังกฤษ: "แมวอ้วนสีส้ม" vs "a fat orange cat" แล้วดูรหัสสี 8 ตำแหน่งบนจอ',
      schemaQuestions: [
        'ในภาษาอังกฤษ คำนามตัวหลักอยู่ซ้ายสุดหรือขวาสุดของกลุ่มคำนาม?',
        'หลัง is/am/are/feel/look ต้องตามด้วย Adjective หรือ Adverb (-ly)?',
      ],
      taskFraming:
        'กลุ่มละ 3–4 คน รับประโยคภาษาอังกฤษ 4 ประโยค แล้วช่วยกันระบุสี/หน้าที่ของทุกคำตั้งแต่ Determiner จนถึงส่วนขยายท้ายประโยค',
      usefulLanguage: [
        { phrase: 'Determiner + Adjective + Noun', meaning: 'คำนำหน้า + ขยายลักษณะ + คำนามหลัก' },
        { phrase: 'Subject + Verb + Object', meaning: 'ประธาน + กริยา + กรรม' },
        { phrase: 'Place before Time', meaning: 'วางสถานที่ก่อนเวลาเสมอ' },
      ],
    },
    taskCycle: {
      taskGoal: 'ผ่าโครงสร้างประโยคและสร้างประโยคขยายจาก 2 คำให้กลายเป็นประโยคสมบูรณ์ 8–10 คำ',
      communicationGap: 'แต่ละกลุ่มได้ประโยคพื้นฐานต่างกันแล้วช่วยกันขยายด้วย Determiner, Adj, Adv, Place, Time ให้เพื่อนเดาหน้าที่คำ',
      outcome: 'ผังประโยคแยกสี 4 ประโยคพร้อมคำอธิบายปากเปล่าหน้าห้อง',
      channels: {
        system: {
          title: 'ตรวจสอบคำตอบในคัมภีร์ Syntax',
          steps: ['เปิด /challenge/grammar-bible?topic=sentence-syntax เช็กตำแหน่งคำ'],
          resourceRef: '/challenge/grammar-bible?topic=sentence-syntax',
          deliverable: 'ผังประโยคที่ตรวจทานแล้ว',
        },
        paper: {
          title: 'ตารางแยกสี 6 ช่องบนกระดาษ',
          steps: ['ใส่คำลงช่อง Det / Adj / S / V / O / Extension'],
          deliverable: 'ใบงานตารางสี 1 แผ่นต่อกลุ่ม',
        },
        notebook: {
          title: 'จดประโยคตัวอย่างของกลุ่มลงสมุด',
          steps: ['เขียนพร้อมลูกศรชี้หน้าที่คำทุกตัว'],
          deliverable: 'บันทึก 4 ประโยคพร้อมคำอธิบาย',
        },
      },
      planningChecklist: [
        'คำนามหลักอยู่ขวาสุดของกลุ่มคำนาม',
        'มีกริยาแท้สีแดงครบทุกประโยค',
        'วางสถานที่ (Place) ก่อนเวลา (Time)',
      ],
      reportFormat: 'ตัวแทนกลุ่มอ่านออกเสียงประโยคและชี้บอกหน้าที่คำปากเปล่าหน้าชั้น 1 ประโยค',
      teacherFeedbackFocus: 'ย้ำตำแหน่ง Determiner ห้ามซ้อน, ห้ามละ Verb to be และตัด Prep+N หาประธานตัวจริง',
    },
    languageFocus: {
      noticingPrompts: [
        'สังเกตว่าทำไม "The box of old books is heavy" จึงใช้ is ไม่ใช่ are?',
        'คำขยายลักษณะ (happy/clean/tall) ต้องมีคำใดคั่นหลังประธานเสมอ?',
      ],
      cheatSheetId: 'sentence-syntax',
      followUpHomework: 'แต่งประโยคขยาย 3 ขั้น (S+V → เติม Det+Adj → เติม Place+Time) ลงสมุด 3 ข้อ',
    },
  },
};

export const SYNTAX_UNIT_317: GrammarTeachingUnit = {
  unitNumber: 317,
  id: 'syntax-317-pos-sentence-anatomy',
  title: 'Unit 317 [ปูพื้นฐาน Syntax 1]: ผ่าโครงสร้างประโยคด้วยสี (Determiner → กลุ่มนาม → 5 โครงสร้างหลัก & ตำแหน่งส่วนขยาย)',
  subtitle:
    'สอนมองประโยคภาษาอังกฤษเป็นบล็อกสีแบบ Syntax ตั้งแต่ศูนย์! วาง Determiner, Adjective, ประธาน, กริยา, กรรม, Adverb และ Prep+N ให้เป๊ะทุกตำแหน่ง',
  gradeLevel: 'M1',
  gradeLabel: 'ปูพื้นฐาน Syntax (ม.1–ม.3)',
  category: 'foundation',
  categoryLabel: 'Syntax & โครงสร้างประโยค',
  durationMinutes: 50,
  cefrBand: 'A1',
  thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
  targetSkills: ['reading', 'writing', 'speaking'],
  l1InterferenceFocus: [
    'แปลตรงตัวจากไทยวาง Adjective ไว้หลังคำนาม (car red แทน a red car)',
    'ละคำนำหน้านาม (Determiner) หน้าคำนามนับได้เอกพจน์ (I have dog แทน I have a dog)',
    'ละ Verb to be หน้าคำคุณศัพท์ (She happy แทน She is happy)',
  ],
  onetPartFocus: 'ปูรากฐาน Part of Speech + Sentence Structure (Word Order & Subject-Verb Finder)',
  goldenTrick:
    'จำรหัสสี 4 ก้อนหลัก: [เหลือง Det + ม่วง Adj + ฟ้า Noun] + [แดง Verb แท้] + [เขียว Obj/Comp] + [ส้ม/ชมพู ส่วนขยาย: สถานที่ก่อนเวลา]',
  overview:
    'บทปูพื้นฐานพิเศษสำหรับนักเรียนที่พื้นฐานแกรมม่ายังไม่แน่น ฝึกแยกชนิดคำและหน้าที่คำด้วยสีทีละก้อน ตั้งแต่การสร้างกลุ่มคำนาม (Noun Phrase), 5 โครงสร้างประโยคพื้นฐาน, ตำแหน่งวาง Adverb & Prepositional Phrase ไปจนถึงเทคนิคตัดส่วนขยายเพื่อหาประธาน-กริยาตัวจริงใน 3 วินาที',
  dualModePlan: UNIT_317_PLAN,
  conceptSlides: [
    // ─────────────────────────────────────────────────────────────────────────
    // SLIDE 1: DETERMINER -> ADJECTIVE -> HEAD NOUN (กลุ่มคำนาม)
    // ─────────────────────────────────────────────────────────────────────────
    {
      slideTitle: '1. ก้อนที่ 1 — สร้างกลุ่มคำนาม (Noun Phrase): Determiner → Adjective → คำนามหลัก',
      keyFormula: '[🟡 Determiner (คำนำหน้า)] + [🟣 Adjective (คำขยาย)] + [🔵 Head Noun (คำนามหลัก — อยู่ขวาสุดเสมอ!)]',
      bulletPoints: [
        '【ภาษาอังกฤษกลับด้านกับไทย!】 ไทยเอาคำหลักไว้หน้า ("แมว อ้วน สีส้ม ของฉัน") แต่อังกฤษเอา "คำนามหลัก (cat)" ไว้ขวาสุด แล้วเอาคำขยายมาต่อแถวไว้ด้านหน้า ("My fat orange cat")',
        '【🟡 Determiner คือตัวเปิดกลุ่มคำนาม】 ห้ามลืมวางหน้านามนับได้ 1 ชิ้น! มี 4 กลุ่มใหญ่: Articles (a/an/the), เจ้าของ (my/your/his/her/our/their), ชี้เฉพาะ (this/that/these/those), บอกจำนวน (one/two/some/many/every)',
        '【กฎเหล็ก Determiner】 ใช้คำนำหน้ากลุ่มหลักซ้อนกันไม่ได้! ห้ามเขียน "my a book" หรือ "the my car" — เลือกใส่แค่ 1 ตัวหน้าสุด (a book หรือ my book)',
        '【🟣 Adjective ขยายคำนาม】 วางคั่นกลางระหว่าง Determiner กับ Noun เสมอ (เช่น a [tall] boy, my [new] phone) และห้ามเติม -s ที่ Adjective เด็ดขาด (three big dogs ไม่ใช่ bigs!)',
      ],
      signalTable: [
        {
          categoryBadge: '🟡 Determiner (คำเปิดนาม)',
          colorTheme: 'amber',
          signal: 'a / an / the • my / his / their • this / those • some / many / three',
          ruleOrMeaning: 'วางหน้าสุดของกลุ่มคำนามเสมอ เพื่อบอกว่านามนั้นชี้เฉพาะ ของใคร หรือมีกี่ชิ้น',
          example: 'Those three friendly students share one big textbook.',
          exampleTranslation: 'นักเรียนที่เป็นมิตร 3 คนนั้นใช้หนังสือเรียนเล่มใหญ่ 1 เล่มร่วมกัน',
        },
        {
          categoryBadge: '🟣 Adjective (คำบอกลักษณะ)',
          colorTheme: 'purple',
          signal: 'new, tall, happy, clean, Thai, wooden, interesting',
          ruleOrMeaning: 'วางหน้าคำนามหลักเพื่ออธิบายลักษณะ (เรียงหลายตัวตามสูตร OSASCOMP)',
          example: 'She carries a cute small Thai cotton bag.',
          exampleTranslation: 'เธอถือกระเป๋าผ้าฝ้ายไทยใบเล็กน่ารักหนึ่งใบ (bag = คำนามหลักอยู่ขวาสุด)',
        },
      ],
      syntaxBreakdowns: [
        {
          levelBadge: 'ตัวอย่างที่ 1: กลุ่มนาม 3 คำ (Det + Adj + Noun)',
          patternFormula: '[🟡 Det] + [🟣 Adj] + [🔵 Noun]',
          sentence: 'A hungry cat drinks fresh milk.',
          translation: 'แมวที่หิวตัวหนึ่งดื่มนมสด',
          tokens: [
            {
              text: 'A',
              role: 'determiner',
              posTag: 'Det (Article)',
              thaiRole: 'คำนำหน้านาม (1 ตัว)',
              tip: 'cat เป็นนามนับได้เอกพจน์ ต้องมี Determiner (a/the/my) นำหน้าเสมอ ห้ามเขียนแค่ Hungry cat!',
            },
            {
              text: 'hungry',
              role: 'adjective',
              posTag: 'Adj',
              thaiRole: 'ขยายคำนาม (หิว)',
              tip: 'Adjective วางคั่นระหว่าง Determiner (A) กับ Noun (cat)',
            },
            {
              text: 'cat',
              role: 'noun_subject',
              posTag: 'Head Noun (S)',
              thaiRole: 'คำนามหลัก (ประธาน)',
              tip: 'คำนามตัวหลักอยู่ขวาสุดของกลุ่มประธาน และเป็นตัวกำหนดว่ากริยาต้องเติม -s (cat 1 ตัว → drinks)',
            },
            {
              text: 'drinks',
              role: 'verb',
              posTag: 'Verb',
              thaiRole: 'กริยาแท้ (ดื่ม)',
              tip: 'วางหลังกลุ่มประธานทันที และเติม -s เพราะ cat เป็นเอกพจน์',
            },
            {
              text: 'fresh',
              role: 'adjective',
              posTag: 'Adj',
              thaiRole: 'ขยายกรรม (สด)',
              tip: 'ขยายคำนาม milk ด้านหลัง',
            },
            {
              text: 'milk.',
              role: 'object_complement',
              posTag: 'Noun (Obj)',
              thaiRole: 'กรรม (นม — นับไม่ได้)',
              tip: 'milk เป็นนามนับไม่ได้ จึงไม่ต้องใส่ a/an นำหน้า',
            },
          ],
          trickNote: 'มองเป็นก้อน: [A hungry cat] คือประธานทั้งก้อน (หัวคือ cat) + [drinks] คือกริยา + [fresh milk] คือกรรม!',
        },
        {
          levelBadge: 'ตัวอย่างที่ 2: กลุ่มนามหลายตัวขยาย (Det + จำนวน + Adj + Adj + Noun)',
          patternFormula: '[🟡 Det + จำนวน] + [🟣 Adj + Adj] + [🔵 Head Noun]',
          sentence: 'My two diligent Thai friends won the first prize.',
          translation: 'เพื่อนคนไทยที่ขยัน 2 คนของฉันชนะรางวัลที่หนึ่ง',
          tokens: [
            {
              text: 'My',
              role: 'determiner',
              posTag: 'Det (เจ้าของ)',
              thaiRole: 'ของฉัน (เปิดกลุ่มนาม)',
              tip: 'คำแสดงเจ้าของวางหน้าสุดก่อนตัวเลข (My two friends ไม่ใช่ Two my friends)',
            },
            {
              text: 'two',
              role: 'determiner',
              posTag: 'Det (จำนวน)',
              thaiRole: 'บอกจำนวน (2 คน)',
              tip: 'วางหลัง My/The/These เพื่อระบุจำนวน',
            },
            {
              text: 'diligent',
              role: 'adjective',
              posTag: 'Adj (ความเห็น)',
              thaiRole: 'ขยายนาม (ขยัน)',
              tip: 'ความเห็น/นิสัย (Opinion) มาก่อนสัญชาติ (Origin) ตามสูตร OSASCOMP',
            },
            {
              text: 'Thai',
              role: 'adjective',
              posTag: 'Adj (สัญชาติ)',
              thaiRole: 'ขยายนาม (คนไทย)',
              tip: 'สัญชาติวางใกล้คำนามหลักมากกว่าคำบอกลักษณะทั่วไป',
            },
            {
              text: 'friends',
              role: 'noun_subject',
              posTag: 'Head Noun (S)',
              thaiRole: 'ประธานหลัก (เพื่อนๆ)',
              tip: 'เติม -s ที่คำนามหลัก friends เท่านั้น ห้ามเติม -s ที่ diligent หรือ Thai!',
            },
            {
              text: 'won',
              role: 'verb',
              posTag: 'Verb (V.2)',
              thaiRole: 'กริยาแท้ (ชนะ)',
              tip: 'คำกริยาแท้ของประโยค (อดีตของ win)',
            },
            {
              text: 'the first',
              role: 'determiner',
              posTag: 'Det + ลำดับ',
              thaiRole: 'ที่หนึ่ง (ชี้เฉพาะ)',
              tip: 'ลำดับที่ (first, second, third) ใช้คู่ the เสมอ',
            },
            {
              text: 'prize.',
              role: 'object_complement',
              posTag: 'Noun (Obj)',
              thaiRole: 'กรรม (รางวัล)',
              tip: 'รับการกระทำของกริยา won',
            },
          ],
          trickNote: 'เจอช้อยส์สลับคำยาวๆ ให้หา "คำนามหลัก (friends / prize)" ไว้ขวาสุด แล้วเอาเจ้าของ/ตัวเลขไว้ซ้ายสุด!',
        },
        {
          levelBadge: 'ตัวอย่างที่ 3: Adverb ขยาย Adjective หน้าคำนาม (Det + Adv + Adj + Noun)',
          patternFormula: '[🟡 Det] + [🩷 Adv] + [🟣 Adj] + [🔵 Noun]',
          sentence: 'That extremely clever student solved the hard puzzle.',
          translation: 'นักเรียนที่ฉลาดมากคนนั้นแก้ปริศนาที่ยากได้สำเร็จ',
          tokens: [
            {
              text: 'That',
              role: 'determiner',
              posTag: 'Det (ชี้เฉพาะ)',
              thaiRole: 'นั้น (เปิดกลุ่มนาม)',
            },
            {
              text: 'extremely',
              role: 'adverb',
              posTag: 'Adv (ระดับ)',
              thaiRole: 'ขยาย Adj (อย่างยิ่ง)',
              tip: 'Adverb (very / really / extremely) วาง "หน้า" Adjective เพื่อเร่งความเข้ม แต่ไม่ได้ขยายคำนามโดยตรง',
            },
            {
              text: 'clever',
              role: 'adjective',
              posTag: 'Adj',
              thaiRole: 'ขยายนาม (ฉลาด)',
            },
            {
              text: 'student',
              role: 'noun_subject',
              posTag: 'Head Noun (S)',
              thaiRole: 'ประธาน (นักเรียน)',
            },
            {
              text: 'solved',
              role: 'verb',
              posTag: 'Verb (V.2)',
              thaiRole: 'กริยาแท้ (แก้)',
            },
            {
              text: 'the',
              role: 'determiner',
              posTag: 'Det',
              thaiRole: 'ชี้เฉพาะ',
            },
            {
              text: 'hard',
              role: 'adjective',
              posTag: 'Adj',
              thaiRole: 'ขยายกรรม (ยาก)',
            },
            {
              text: 'puzzle.',
              role: 'object_complement',
              posTag: 'Noun (Obj)',
              thaiRole: 'กรรม (ปริศนา)',
            },
          ],
          trickNote: 'สูตรข้อสอบออกบ่อยมาก: Article/Det + [Adverb (-ly)] + [Adjective] + [Noun] (เช่น a deeply moving film)',
        },
      ],
      commonTrap: {
        trap: '❌ เด็กไทยมักเขียน "My a dog cute" หรือ "She bought bag red." (เรียงตามภาษาไทย + ใส่ Determiner ซ้อน)',
        howToFix: '✅ จำ 2 ข้อ: 1) คำนามหลักอยู่ขวาสุดเสมอ ("a red bag") 2) ห้ามใช้ My ซ้อนกับ a/the ("my cute dog")',
      },
      teacherScript:
        'เปิดโหมด "ซ่อนสีให้เด็กทายปากเปล่า" แล้วชี้คำว่า cat, friends, student ให้เด็กเห็นว่าคำหลักอยู่ท้ายสุดของกลุ่มสีฟ้าเสมอ!',
    },

    // ─────────────────────────────────────────────────────────────────────────
    // SLIDE 2: 5 BASIC SENTENCE PATTERNS (5 โครงสร้างประโยคหลัก)
    // ─────────────────────────────────────────────────────────────────────────
    {
      slideTitle: '2. ผ่า 5 โครงสร้างประโยคหลักของภาษาอังกฤษ (5 Basic Sentence Patterns)',
      keyFormula:
        '1) S + V  |  2) S + V + O  |  3) S + Linking V + C  |  4) S + V + IO (คน) + DO (ของ)  |  5) S + V + O + OC',
      bulletPoints: [
        '【ทุกประโยคในโลกนี้สร้างจาก 5 แบบนี้เท่านั้น!】 ถ้าเด็กแยกได้ว่าประโยคกำลังใช้โครงสร้างไหน จะรู้ทันทีว่าหลัง Verb ต้องเติมคำชนิดไหน',
        '【แบบที่ 1 (S + V)】 กริยาจบสมบูรณ์ในตัว ไม่ต้องมีกรรม เช่น sleep, run, arrive, happen, smile',
        '【แบบที่ 2 (S + V + O)】 กริยาต้องมี "กรรม (Noun/Pronoun)" มารองรับ เช่น eat rice, study English, love music',
        '【แบบที่ 3 (S + Linking V + C) — จุดที่เด็กไทยพลาดอันดับ 1!】 หลัง is/am/are/was/were/feel/look/seem/become ต้องตามด้วย Adjective หรือ Noun บอกสภาพ (ห้ามละ Verb to be และห้ามใช้ Adverb -ly!)',
        '【แบบที่ 4 (S + V + คน + ของ) & แบบที่ 5 (S + V + O + OC)】 แบบที่ 4 ให้ "คน" ก่อน "ของ" (gave me a book) ส่วนแบบที่ 5 ขยายว่าทำกรรมให้เป็นอย่างไร (made me happy)',
      ],
      signalTable: [
        {
          categoryBadge: 'แบบที่ 3: Linking Verb + Adj',
          colorTheme: 'rose',
          signal: 'is / am / are / was / were / feel / look / seem / sound / taste / become',
          ruleOrMeaning: 'ทำหน้าที่เป็นเครื่องหมายเท่ากับ (=) เชื่อมประธานกับลักษณะ ต้องตามด้วย Adj หรือ Noun',
          example: 'The new math test looks very difficult.',
          exampleTranslation: 'ข้อสอบคณิตศาสตร์ชุดใหม่ดูยากมาก (difficult = Adj ไม่ใช่ difficultly)',
        },
        {
          categoryBadge: 'แบบที่ 4 vs แบบที่ 5',
          colorTheme: 'emerald',
          signal: 'give / send / buy / tell + คน + สิ่งของ  |  make / keep / find + กรรม + Adj',
          ruleOrMeaning: 'แบบ 4 มีกรรม 2 ตัว (คน + ของ) ส่วนแบบ 5 บอกผลลัพธ์ที่เกิดกับกรรม',
          example: 'My mom bought me a laptop. / Good music makes students relaxed.',
          exampleTranslation: 'แม่ซื้อโน้ตบุ๊กให้ฉัน (แบบ 4) / เพลงดีๆ ทำให้เด็กรู้สึกผ่อนคลาย (แบบ 5)',
        },
      ],
      syntaxBreakdowns: [
        {
          levelBadge: 'แบบที่ 1 (S + V) & แบบที่ 2 (S + V + O)',
          patternFormula: '[🔵 S] + [🔴 V]  /  [🔵 S] + [🔴 V] + [🟢 O]',
          sentence: 'The tired baby sleeps. / Every student reads an English book.',
          translation: 'ทารกที่เหนื่อยนอนหลับ (จบในตัว) / นักเรียนทุกคนอ่านหนังสือภาษาอังกฤษ',
          tokens: [
            { text: 'Every', role: 'determiner', posTag: 'Det', thaiRole: 'ทุกคน (เอกพจน์)' },
            { text: 'student', role: 'noun_subject', posTag: 'Subject (N)', thaiRole: 'ประธาน (ใครทำ)' },
            {
              text: 'reads',
              role: 'verb',
              posTag: 'Transitive V',
              thaiRole: 'กริยาต้องการกรรม',
              tip: 'reads เป็นกริยาที่ถามต่อได้ว่า "อ่านอะไร?" จึงต้องมีสีเขียว (Object) ตามหลัง',
            },
            { text: 'an', role: 'determiner', posTag: 'Det', thaiRole: 'นำหน้านาม (สระ)' },
            { text: 'English', role: 'adjective', posTag: 'Adj', thaiRole: 'ขยายนาม (ภาษาอังกฤษ)' },
            { text: 'book.', role: 'object_complement', posTag: 'Object (N)', thaiRole: 'กรรม (อ่านอะไร)' },
          ],
          trickNote: 'เช็กง่ายๆ: หลังกริยาถามคำว่า "อะไร / ใคร?" ถ้ามีคำตอบ ก้อนนั้นคือกรรม (Object สีเขียว)!',
        },
        {
          levelBadge: 'แบบที่ 3: ประธาน + Linking Verb + ส่วนเติมเต็ม (S + LV + C)',
          patternFormula: '[🔵 S] + [🔴 Linking V] + [🟢 Complement (Adj / N)]',
          sentence: 'Our new classroom is spacious and clean.',
          translation: 'ห้องเรียนใหม่ของพวกเรากว้างขวางและสะอาด',
          tokens: [
            { text: 'Our', role: 'determiner', posTag: 'Det', thaiRole: 'ของพวกเรา' },
            { text: 'new', role: 'adjective', posTag: 'Adj', thaiRole: 'ขยายนาม (ใหม่)' },
            { text: 'classroom', role: 'noun_subject', posTag: 'Subject (N)', thaiRole: 'ประธาน (ห้องเรียน)' },
            {
              text: 'is',
              role: 'verb',
              posTag: 'Linking Verb',
              thaiRole: 'กริยาเชื่อม (=)',
              tip: 'ห้ามลบ is ออกเด็ดขาด! ภาษาไทยพูดว่า "ห้องเรียนกว้าง" ได้ แต่อังกฤษต้องมี is เป็นกริยาแท้เสมอ',
            },
            {
              text: 'spacious and clean.',
              role: 'object_complement',
              posTag: 'Complement (Adj)',
              thaiRole: 'ส่วนเติมเต็ม (บอกลักษณะประธาน)',
              tip: 'หลัง is/feel/look ใช้ Adjective เท่านั้น ห้ามใช้ cleanly!',
            },
          ],
          trickNote: 'จำไว้ให้ขึ้นใจ: เจอคำบอกลักษณะ (happy, hungry, ready, clean) หลังประธาน ต้องมี is/am/are/was/were คั่นเสมอ!',
        },
        {
          levelBadge: 'แบบที่ 4 (S + V + IO + DO) & แบบที่ 5 (S + V + O + OC)',
          patternFormula: '[🔵 S] + [🔴 V] + [🟢 คน (IO)] + [🟢 สิ่งของ (DO)]  |  [🔵 S] + [🔴 V] + [🟢 O] + [🟣 OC]',
          sentence: 'The teacher gave us helpful notes. / That news made everyone excited.',
          translation: 'คุณครูให้โน้ตที่มีประโยชน์แก่พวกเรา / ข่าวนั้นทำให้ทุกคนรู้สึกตื่นเต้น',
          tokens: [
            { text: 'The teacher', role: 'noun_subject', posTag: 'Subject', thaiRole: 'ประธาน (ครู)' },
            { text: 'gave', role: 'verb', posTag: 'Verb', thaiRole: 'กริยา (ให้)' },
            {
              text: 'us',
              role: 'object_complement',
              posTag: 'Indirect Obj (คน)',
              thaiRole: 'กรรมรอง (ให้ใคร)',
              tip: 'ถ้าเอา "คน" ขึ้นก่อน "สิ่งของ" ไม่ต้องใส่ to (gave us notes) แต่ถ้าสลับเอาของขึ้นก่อนต้องใส่ to (gave notes to us)',
            },
            {
              text: 'helpful notes.',
              role: 'object_complement',
              posTag: 'Direct Obj (ของ)',
              thaiRole: 'กรรมตรง (ให้อะไร)',
            },
            { text: 'That news', role: 'noun_subject', posTag: 'Subject', thaiRole: 'ประธาน (ข่าวนั้น)' },
            { text: 'made', role: 'verb', posTag: 'Verb', thaiRole: 'กริยา (ทำให้)' },
            { text: 'everyone', role: 'object_complement', posTag: 'Object', thaiRole: 'กรรม (ทุกคน)' },
            {
              text: 'excited.',
              role: 'adjective',
              posTag: 'Obj Complement (Adj)',
              thaiRole: 'ขยายกรรม (รู้สึกตื่นเต้น)',
              tip: 'make / keep / find + กรรม + Adjective (ห้ามใช้ Adverb excitedly!)',
            },
          ],
          trickNote: 'สูตรออกสอบประจำ: make + กรรม + Adj (เช่น make me happy, keep the room clean) — ห้ามเติม -ly!',
        },
      ],
      commonTrap: {
        trap: '❌ My sister very tall. / This movie made me happily.',
        howToFix: '✅ My sister is very tall. (แบบที่ 3 ต้องมี is) / This movie made me happy. (แบบที่ 5 หลัง make + กรรม ต้องใช้ Adj)',
      },
      teacherScript:
        'ชี้เทียบแบบที่ 3 กับภาษาไทย: ภาษาไทยไม่มี "is" หน้า "สูง/หิว/สวย" แต่ภาษาอังกฤษถ้าไม่มีกริยาตัวสีแดง ประโยคจะพังทันที!',
    },

    // ─────────────────────────────────────────────────────────────────────────
    // SLIDE 3: MODIFIER PLACEMENT (ตำแหน่ง ADVERB & PREPOSITIONAL PHRASE)
    // ─────────────────────────────────────────────────────────────────────────
    {
      slideTitle: '3. ทริควางตำแหน่งส่วนขยาย (Adverb & Prepositional Phrase: สถานที่มาก่อนเวลา!)',
      keyFormula:
        'ความถี่ (always/never): หน้า V แท้ / หลัง be  |  อาการ (-ly): หลัง V (+ กรรม)  |  ท้ายประโยค: [อาการ] → [สถานที่ Place] → [เวลา Time]',
      bulletPoints: [
        '【🩷 กฎที่ 1 — Adverb of Frequency (always, usually, often, sometimes, rarely, never)】 วาง "หน้ากริยาแท้" (He always walks) แต่วาง "หลัง Verb to be" (He is always late)',
        '【🩷 กฎที่ 2 — Adverb of Manner (slowly, carefully, clearly, well)】 ห้ามแทรกระหว่าง Verb กับ Object! ต้องวางไว้หลังกรรม (She speaks English fluently ❌ ไม่ใช่ She speaks fluently English!)',
        '【🟠 กฎที่ 3 — Prepositional Phrase (Prep + Noun เช่น in the room, at school, on Monday)】 ทำหน้าที่ขยายบอกสถานที่ เวลา หรือเจ้าของ วางท้ายประโยคได้โดยไม่เปลี่ยนโครงสร้างหลัก S+V+O',
        '【กฎทอง M-P-T ท้ายประโยค】 เรียงจากซ้ายไปขวา: Manner (อย่างไร) ➔ Place (ที่ไหน) ➔ Time (เมื่อไร) — จำง่ายๆ: "สถานที่ มาก่อน เวลา เสมอ!"',
      ],
      signalTable: [
        {
          categoryBadge: '🩷 ตำแหน่ง Adverb of Frequency',
          colorTheme: 'rose',
          signal: 'S + [always / never] + V.แท้  vs  S + [is/am/are] + [always / never]',
          ruleOrMeaning: 'หน้ากริยาแท้ — หลัง Verb to be (และถ้ามีกริยาช่วย can/will/have วางคั่นกลาง!)',
          example: 'Nida is always polite, and she always greets her teachers.',
          exampleTranslation: 'นิดาสุภาพเสมอ (หลัง is) และเธอมักทักทายคุณครูเสมอ (หน้า greets)',
        },
        {
          categoryBadge: '🟠 กฎท้ายประโยค: Place ก่อน Time',
          colorTheme: 'amber',
          signal: '... + [Manner อย่างไร] + [Place ที่ไหน] + [Time เมื่อไร]',
          ruleOrMeaning: 'วางคำบอกสถานที่ (at school / in Bangkok) ก่อนคำบอกเวลา (yesterday / every day)',
          example: 'We practiced happily at the stadium yesterday.',
          exampleTranslation: 'พวกเราฝึกซ้อมอย่างมีความสุข (M) ที่สนามกีฬา (P) เมื่อวานนี้ (T)',
        },
      ],
      syntaxBreakdowns: [
        {
          levelBadge: 'ตัวอย่างที่ 1: Adverb ความถี่ + อาการ + สถานที่ + เวลา ครบชุด!',
          patternFormula: '[🔵 S] + [🩷 Freq] + [🔴 V] + [🟢 O] + [🩷 Manner] + [🟠 Place] + [🩷 Time]',
          sentence: 'My brother usually plays guitar loudly in his bedroom at night.',
          translation: 'พี่ชายของฉันมักเล่นกีตาร์เสียงดังในห้องนอนของเขาตอนกลางคืน',
          tokens: [
            { text: 'My brother', role: 'noun_subject', posTag: 'Subject', thaiRole: 'ประธาน' },
            {
              text: 'usually',
              role: 'adverb',
              posTag: 'Adv (ความถี่)',
              thaiRole: 'วางหน้า V แท้',
              tip: 'usually อยู่หน้ากริยาแท้ plays เสมอ',
            },
            { text: 'plays', role: 'verb', posTag: 'Verb', thaiRole: 'กริยาแท้' },
            { text: 'guitar', role: 'object_complement', posTag: 'Object', thaiRole: 'กรรม (เล่นอะไร)' },
            {
              text: 'loudly',
              role: 'adverb',
              posTag: 'Adv (อาการ - M)',
              thaiRole: 'อย่างไร (เสียงดัง)',
              tip: 'วางหลังกรรม guitar (ห้ามแทรกระหว่าง plays กับ guitar!)',
            },
            {
              text: 'in his bedroom',
              role: 'preposition_phrase',
              posTag: 'Prep + N (Place - P)',
              thaiRole: 'ที่ไหน (สถานที่)',
              tip: 'สถานที่ (Place) ต้องมาก่อนเวลา (Time)!',
            },
            {
              text: 'at night.',
              role: 'preposition_phrase',
              posTag: 'Prep + N (Time - T)',
              thaiRole: 'เมื่อไร (เวลา)',
              tip: 'เวลา (Time) วางท้ายสุดของประโยค',
            },
          ],
          trickNote: 'เช็กสูตร M-P-T: loudly (อย่างไร) → in his bedroom (ที่ไหน) → at night (เมื่อไร) เรียงแบบนี้ถูก 100%!',
        },
        {
          levelBadge: 'ตัวอย่างที่ 2: Adverb ความถี่เมื่อมี Verb to be vs กริยาช่วย (Modal)',
          patternFormula: '[🔵 S] + [🔴 be/Modal] + [🩷 Freq] + [🟢 Adj / 🔴 V.inf]',
          sentence: 'Our English teacher is never angry, and she can always help us.',
          translation: 'ครูภาษาอังกฤษของเราไม่เคยโกรธเลย และท่านสามารถช่วยพวกเราได้เสมอ',
          tokens: [
            { text: 'Our English teacher', role: 'noun_subject', posTag: 'Subject', thaiRole: 'ประธาน' },
            { text: 'is', role: 'verb', posTag: 'Verb to be', thaiRole: 'กริยาเชื่อม' },
            {
              text: 'never',
              role: 'adverb',
              posTag: 'Adv (ความถี่)',
              thaiRole: 'วางหลัง be!',
              tip: 'จำง่ายๆ: Verb to be แข็งแรงมาก ต้องยืนอยู่หน้า always/never เสมอ (is never ไม่ใช่ never is)',
            },
            { text: 'angry,', role: 'object_complement', posTag: 'Adj (Comp)', thaiRole: 'ลักษณะ (โกรธ)' },
            { text: 'and', role: 'conjunction_clause', posTag: 'Conj', thaiRole: 'เชื่อม (และ)' },
            { text: 'she', role: 'noun_subject', posTag: 'Subject', thaiRole: 'ประธาน (เธอ)' },
            { text: 'can', role: 'verb', posTag: 'Modal V', thaiRole: 'กริยาช่วย' },
            {
              text: 'always',
              role: 'adverb',
              posTag: 'Adv (ความถี่)',
              thaiRole: 'คั่นกลางช่วย-แท้',
              tip: 'ถ้ามีกริยาช่วย (can/will/have) ให้วาง always คั่นกลางระหว่างกริยาช่วยกับกริยาแท้',
            },
            { text: 'help', role: 'verb', posTag: 'Main V', thaiRole: 'กริยาแท้ (ช่วย)' },
            { text: 'us.', role: 'object_complement', posTag: 'Object', thaiRole: 'กรรม (พวกเรา)' },
          ],
          trickNote: 'ทริคจำสั้นๆ: "หน้ากริยาแท้ • หลัง Verb to be • คั่นกลางกริยาช่วยกับกริยาแท้"!',
        },
      ],
      commonTrap: {
        trap: '❌ She speaks fluently English. / We met yesterday at the mall. / He drinks rarely coffee.',
        howToFix: '✅ She speaks English fluently. / We met at the mall yesterday. / He rarely drinks coffee.',
      },
      teacherScript:
        'ให้เด็กท่องพร้อมกัน 3 จังหวะ: "M-P-T = อาการ → สถานที่ → เวลา" และ "หน้ากริยาแท้ — หลัง Verb to be"!',
    },

    // ─────────────────────────────────────────────────────────────────────────
    // SLIDE 4: VERB FINDER 3 SECONDS (สูตรตัดส่วนขยาย Prep+N หาประธาน-กริยาตัวจริง)
    // ─────────────────────────────────────────────────────────────────────────
    {
      slideTitle: '4. สูตรตัดส่วนขยาย (Prep + Noun) เพื่อหา "ประธาน & กริยาตัวจริง" ใน 3 วินาที!',
      keyFormula: '[🔵 ประธานตัวจริง] + (🟠 ตัดทิ้ง: of / in / on / with / near + นาม) + [🔴 กริยาตัวจริงผันตามประธานหน้าวงเล็บ!]',
      bulletPoints: [
        '【ทำไมประโยคยาวๆ ถึงทำให้งง?】 เพราะข้อสอบชอบเอา Prepositional Phrase (of..., in..., on..., with...) มาแทรกคั่นกลางระหว่าง ประธาน กับ กริยา เพื่อหลอกให้เด็กผันกริยาผิดตัว!',
        '【ทริควงเล็บตัดส่วนขยาย】 เห็น Preposition (of, in, on, at, with, from, under, near) ปุ๊บ ให้ใส่วงเล็บ (Prep + Noun) ครอบไว้ในใจ ➔ คำที่อยู่ในวงเล็บ "ไม่มีทางเป็นประธานตัวจริงเด็ดขาด!"',
        '【เช็ก Subject-Verb ทันที】 พอตัดวงเล็บสีส้มออก ประธานตัวจริงสีฟ้าจะวิ่งมาติดกับกริยาแท้สีแดงทันที เห็นคำตอบใน 3 วินาที!',
      ],
      signalTable: [
        {
          categoryBadge: '🟠 ตัวแทรกหลอกสายตายอดฮิต',
          colorTheme: 'amber',
          signal: 'of the students • in the red boxes • on the desk • with two cats',
          ruleOrMeaning: 'ทั้งหมดนี้เป็นเพียง "ส่วนขยาย (Modifier)" ห้ามเอามากำหนด is/are ของประโยค!',
          example: 'The box (of old English books) is very heavy.',
          exampleTranslation: 'กล่อง (ของหนังสือเก่าหลายเล่ม) ใบนั้นหนักมาก — ประธานคือ The box (1 ใบ) ใช้ is!',
        },
      ],
      syntaxBreakdowns: [
        {
          levelBadge: 'ตัวอย่างที่ 1: ตัดก้อนสีส้มออก เห็นประธานเอกพจน์ทันที!',
          patternFormula: '[🔵 Head S (เอกพจน์)] + ([🟠 Prep + นามพหูพจน์]) + [🔴 Verb เอกพจน์]',
          sentence: 'The color of those shiny red apples is bright.',
          translation: 'สี (ของแอปเปิลสีแดงแวววาวเหล่านั้น) สดใสมาก',
          tokens: [
            { text: 'The', role: 'determiner', posTag: 'Det', thaiRole: 'คำนำหน้า' },
            {
              text: 'color',
              role: 'noun_subject',
              posTag: 'Real Subject (เอกพจน์!)',
              thaiRole: 'ประธานตัวจริง (สี)',
              tip: 'ประธานตัวจริงคือ "color" (เอกพจน์ 1 อย่าง) ไม่ใช่ apples!',
            },
            {
              text: 'of those shiny red apples',
              role: 'preposition_phrase',
              posTag: 'Prep Phrase (ตัดออกในใจ)',
              thaiRole: 'ส่วนขยาย (ของแอปเปิลเหล่านั้น)',
              tip: 'ขึ้นต้นด้วยบุพบท of → ทั้งก้อนนี้เป็นแค่ส่วนขยาย ตัดออกก่อนเลือก is/are!',
            },
            {
              text: 'is',
              role: 'verb',
              posTag: 'Verb (เอกพจน์)',
              thaiRole: 'กริยาแท้ผันตาม color',
              tip: 'ต้องใช้ is เพราะประธานคือ The color (เอกพจน์) ห้ามโดน apples หลอกให้ตอบ are!',
            },
            { text: 'bright.', role: 'object_complement', posTag: 'Adj (Comp)', thaiRole: 'ลักษณะ (สดใส)' },
          ],
          trickNote: 'ตัดก้อนสีส้ม "(of those shiny red apples)" ออก เหลือแค่ "The color ___ bright" ➔ ตอบ is ทันทีใน 2 วินาที!',
        },
        {
          levelBadge: 'ตัวอย่างที่ 2: ตัดก้อนสีส้ม 2 ชั้นซ้อน (ระดับข้อสอบจริง!)',
          patternFormula: '[🔵 Real S (พหูพจน์)] + ([🟠 Prep 1]) + ([🟠 Prep 2]) + [🔴 Real Verb (พหูพจน์)]',
          sentence: 'The students in the library near the school gate are preparing for the test.',
          translation: 'นักเรียน (ในห้องสมุด) (ใกล้ประตูโรงเรียน) กำลังเตรียมตัวสอบ',
          tokens: [
            { text: 'The', role: 'determiner', posTag: 'Det', thaiRole: 'คำนำหน้า' },
            {
              text: 'students',
              role: 'noun_subject',
              posTag: 'Real Subject (พหูพจน์!)',
              thaiRole: 'ประธานตัวจริง (หลายคน)',
              tip: 'students เติม -s (หลายคน) เป็นประธานตัวจริงของประโยค',
            },
            {
              text: 'in the library',
              role: 'preposition_phrase',
              posTag: 'Prep Phrase #1',
              thaiRole: 'ขยายสถานที่ (ในห้องสมุด)',
              tip: 'ขึ้นต้นด้วย in → ตัดออกในใจได้',
            },
            {
              text: 'near the school gate',
              role: 'preposition_phrase',
              posTag: 'Prep Phrase #2',
              thaiRole: 'ขยายสถานที่ (ใกล้ประตู)',
              tip: 'ขึ้นต้นด้วย near → ตัดออกในใจได้ (ห้ามผันตาม gate!)',
            },
            {
              text: 'are preparing',
              role: 'verb',
              posTag: 'Verb (พหูพจน์)',
              thaiRole: 'กริยาแท้ (กำลังเตรียม)',
              tip: 'ใช้ are เพราะประธานตัวจริงคือ The students (พหูพจน์)',
            },
            {
              text: 'for the test.',
              role: 'preposition_phrase',
              posTag: 'Prep Phrase #3',
              thaiRole: 'เพื่อการสอบ',
            },
          ],
          trickNote: 'ไม่ว่าประโยคจะยาวกี่บรรทัด ตัดก้อนสีส้ม (in.../of.../near.../with...) ทิ้งให้หมด จะเหลือแกนจริง "The students are preparing" ทันที!',
        },
      ],
      commonTrap: {
        trap: '❌ The box of pencils are on the table. (โดนคำพหูพจน์ pencils หน้าช่องว่างหลอก!)',
        howToFix: '✅ วงเล็บตัด (of pencils) ออก เหลือ The box ___ on the table ➔ ตอบ is ทันที!',
      },
      teacherScript:
        'ชวนเด็กเล่นเกม "ตัดส่วนขยาย" บนกระดาน: ให้เด็กช่วยกันตะโกนว่าก้อนไหนขึ้นต้นด้วย of/in/on/near ให้เอามือปิดไว้ แล้วอ่านแค่คำที่เหลือ!',
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 10 PRACTICE QUESTIONS + 5 EXAM APPLICATION QUESTIONS (15 ข้อจุกๆ!)
  // ═══════════════════════════════════════════════════════════════════════════
  practiceQuestions: [
    makeQuestion({
      id: 'u317-p1',
      questionNumber: 1,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 1/10)',
      prompt: 'Choose the correct order for the noun phrase: "กระเป๋าสีดำใบใหม่ของฉัน"',
      promptTranslation: 'เลือกการเรียงกลุ่มคำนาม (Determiner + Adjective + Head Noun) ที่ถูกต้อง',
      choices: ['bag black new my', 'my a new black bag', 'my new black bag', 'my bag new black'],
      correctIndex: 2,
      clueText: 'คำนามหลักคือ bag (ต้องอยู่ขวาสุด) และ Determiner "my" อยู่ซ้ายสุด ห้ามซ้อนกับ a',
      howToApproach: [
        'หาคำนามหลัก (bag) ต้องวางท้ายสุด ➔ ตัดข้อ A และ D',
        'เช็ก Determiner: ห้ามใช้ my ซ้อนกับ a ➔ ตัดข้อ B',
        'เรียงจากซ้ายไปขวา: my (Det) + new (Age) + black (Color) + bag (Head Noun)',
      ],
      mustKnowRule: 'Noun Phrase = [Determiner (1 ตัว)] + [Adjective] + [Head Noun อยู่ขวาสุด]',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'ข้อ A/D เอาคำนาม bag ไว้หน้า ส่วนข้อ B ใส่ Determiner ซ้อน (my + a)',
      explanation: 'กลุ่มคำนามภาษาอังกฤษต้องเริ่มด้วย Determiner ตัวเดียว (my) ตามด้วยคำขยาย (new black) และปิดท้ายด้วยคำนามหลัก (bag)',
      keyTakeaway: 'คำนามหลักอยู่ขวาสุดเสมอ และห้ามใส่ my ซ้อนกับ a/the!',
      choiceBreakdowns: [
        '❌ เรียงย้อนหลังแบบภาษาไทย',
        '❌ ใส่ Determiner ซ้อนกัน (my + a)',
        '✅ ถูกต้องเป๊ะ: Det (my) + Adj (new black) + Head Noun (bag)',
        '❌ เอาคำขยายไปวางหลังคำนามหลัก',
      ],
    }),
    makeQuestion({
      id: 'u317-p2',
      questionNumber: 2,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 2/10)',
      prompt: 'In the sentence "The clever students read quietly in the library.", what is the grammatical role of "clever"?',
      promptTranslation: 'ในประโยคนี้ คำว่า "clever" ทำหน้าที่อะไรในโครงสร้างประโยค?',
      choices: ['Verb (คำกริยา)', 'Adjective (คำคุณศัพท์ขยายนาม)', 'Adverb (คำกริยาวิเศษณ์)', 'Preposition (คำบุพบท)'],
      correctIndex: 1,
      clueText: 'วางคั่นกลางระหว่าง Determiner (The) กับ คำนามหลัก (students)',
      howToApproach: [
        'ดูคำด้านซ้าย: The (Determiner)',
        'ดูคำด้านขวา: students (Noun)',
        'คำที่วางคั่นกลาง [The + ___ + Noun] ทำหน้าที่เป็น Adjective ขยายคำนามเสมอ',
      ],
      mustKnowRule: 'ตำแหน่งคั่นกลาง [Det + ___ + Noun] คือตำแหน่งของ Adjective เท่านั้น',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'Verb แท้ของประโยคคือ read, Adverb คือ quietly, Preposition คือ in',
      explanation: 'clever แปลว่า "ฉลาด" วางหน้าคำนาม students เพื่อบอกลักษณะของนักเรียน จึงเป็น Adjective',
      keyTakeaway: 'คำที่ยืนอยู่หน้าคำนามและบอกลักษณะ = Adjective (สีม่วง)',
      choiceBreakdowns: [
        '❌ กริยาแท้ของประโยคคือ read',
        '✅ ถูกต้อง! clever ขยายคำนาม students',
        '❌ Adverb ในประโยคนี้คือ quietly (ขยาย read)',
        '❌ Preposition ในประโยคนี้คือ in',
      ],
    }),
    makeQuestion({
      id: 'u317-p3',
      questionNumber: 3,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 3/10)',
      prompt: 'My younger brother ______ very excited about the school trip today.',
      promptTranslation: 'น้องชายของฉันรู้สึกตื่นเต้นมากเกี่ยวกับทัศนศึกษาของโรงเรียนวันนี้',
      choices: ['is', 'does', 'has', '(ไม่ต้องเติมอะไร)'],
      correctIndex: 0,
      clueText: 'หลังช่องว่างคือคำคุณศัพท์ (very excited) ยังไม่มี Verb แท้ในประโยคเลย!',
      howToApproach: [
        'สแกนหา Verb สีแดงในประโยค ➔ ยังไม่มี!',
        'ดูคำหลังช่องว่าง: very excited (Adjective บอกความรู้สึก)',
        'โครงสร้างแบบที่ 3: S + Linking Verb (is/am/are) + Adjective ➔ ตอบ is',
      ],
      mustKnowRule: 'ประโยคที่ลงท้ายด้วย Adjective (happy, tall, excited) ต้องมี Verb to be คั่น ห้ามละเด็ดขาด!',
      eliminatedIndices: [1, 2, 3],
      eliminationReason: 'ข้อ D ไม่มีกริยาแท้ ส่วน does/has ไม่ใช่ Linking Verb เชื่อมกับ Adjective',
      explanation: 'My younger brother (เอกพจน์) + is (Linking Verb) + very excited (Complement) เป็นโครงสร้างแบบที่ 3 (S + LV + C)',
      keyTakeaway: 'ห้ามแปลตรงตัวจากไทยแล้วลืม is/am/are หน้า Adjective!',
      choiceBreakdowns: [
        '✅ ถูกต้อง! ใช้ is เชื่อมประธานเอกพจน์กับ Adjective (excited)',
        '❌ does ไม่ใช้เชื่อมกับคำคุณศัพท์โดดๆ',
        '❌ has แปลว่า "มี" ต้องตามด้วยคำนาม',
        '❌ ผิดไวยากรณ์รุนแรงเพราะประโยคไม่มีกริยาแท้',
      ],
    }),
    makeQuestion({
      id: 'u317-p4',
      questionNumber: 4,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 4/10)',
      prompt: 'The soup from the school canteen smells very ______.',
      promptTranslation: 'ซุปจากโรงอาหารโรงเรียนกลิ่นหอมอร่อยมาก',
      choices: ['deliciously', 'delicious', 'deliciousness', 'delight'],
      correctIndex: 1,
      clueText: 'หน้าช่องว่างคือ Linking Verb "smells" + Adverb ขยายระดับ "very"',
      howToApproach: [
        'สังเกตคำกริยา smells = Linking Verb (บอกสภาพ/ประสาทสัมผัส)',
        'โครงสร้างแบบที่ 3: Linking Verb + Adjective (ห้ามใช้ Adverb -ly!)',
        'เลือก Adjective คือ delicious',
      ],
      mustKnowRule: 'หลัง Linking Verbs (be, feel, look, seem, smell, taste, sound) ต้องตามด้วย Adjective เสมอ',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'deliciously เป็น Adverb (-ly), deliciousness เป็น Noun (-ness), delight เป็น Verb/Noun',
      explanation: 'smells เป็น Linking Verb ทำหน้าที่เหมือนเครื่องหมายเท่ากับ (=) เชื่อม The soup กับลักษณะ delicious (Adj)',
      keyTakeaway: 'Linking Verb (is / feel / look / smell / taste) + Adjective เท่านั้น ห้าม -ly!',
      choiceBreakdowns: [
        '❌ ลงท้าย -ly เป็น Adverb ห้ามใช้หลัง Linking Verb',
        '✅ ถูกต้อง! delicious เป็น Adjective บอกลักษณะของซุป',
        '❌ ลงท้าย -ness เป็นคำนาม',
        '❌ ความหมายและชนิดคำไม่ตรงตำแหน่ง',
      ],
    }),
    makeQuestion({
      id: 'u317-p5',
      questionNumber: 5,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 5/10)',
      prompt: 'Which sentence places the Adverb of Frequency ("always") in the CORRECT position?',
      promptTranslation: 'ประโยคใดวางตำแหน่งคำบอกความถี่ "always" ได้ถูกต้องตามหลักโครงสร้าง?',
      choices: [
        'Suda arrives always at school early.',
        'Suda always is punctual for class.',
        'Suda is always punctual for class.',
        'Always Suda is punctual for class.',
      ],
      correctIndex: 2,
      clueText: 'กฎตำแหน่ง Adverb of Frequency: หน้ากริยาแท้ / หลัง Verb to be',
      howToApproach: [
        'ข้อ A: arrives เป็นกริยาแท้ ➔ always ต้องอยู่หน้า arrives (ผิด)',
        'ข้อ B/D: is เป็น Verb to be ➔ always ต้องอยู่หลัง is (ผิด)',
        'ข้อ C: Suda + is (Verb to be) + always + punctual (ถูกต้องเป๊ะ!)',
      ],
      mustKnowRule: 'Adverb of Frequency (always / usually / never) = หน้า V.แท้ | หลัง is/am/are/was/were',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'ข้อ A วางหลังกริยาแท้ ส่วนข้อ B และ D วางหน้า Verb to be',
      explanation: 'เมื่อกริยาของประโยคคือ Verb to be (is) ต้องวาง Adverb of Frequency ไว้ด้านหลังเป็น "is always"',
      keyTakeaway: 'ท่องให้ติดปาก: "หน้ากริยาแท้ — หลัง Verb to be"',
      choiceBreakdowns: [
        '❌ ผิด ต้องเป็น always arrives',
        '❌ ผิด ต้องวางหลัง is เป็น is always',
        '✅ ถูกต้อง! วาง always หลัง Verb to be (is)',
        '❌ ไม่วาง always หน้าประธานในประโยคปกติ',
      ],
    }),
    makeQuestion({
      id: 'u317-p6',
      questionNumber: 6,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 6/10)',
      prompt: 'Choose the sentence with the CORRECT word order (Object + Manner + Place + Time):',
      promptTranslation: 'เลือกประโยคที่เรียงตำแหน่ง กรรม + อาการ + สถานที่ + เวลา ได้ถูกต้องที่สุด',
      choices: [
        'They played yesterday football happily at the park.',
        'They played happily football at the park yesterday.',
        'They played football happily at the park yesterday.',
        'They played football yesterday at the park happily.',
      ],
      correctIndex: 2,
      clueText: 'กฎ 2 ข้อ: 1) ห้ามเอา Adv มาคั่นระหว่าง Verb กับ Object 2) เรียง M → P → T (สถานที่ก่อนเวลา)',
      howToApproach: [
        'Verb + Object ต้องติดกัน: played football ➔ ตัดข้อ A และ B',
        'ดูท้ายประโยค: Place (at the park) ต้องมาก่อน Time (yesterday) ➔ ตัดข้อ D',
        'เหลือข้อ C: played football (V+O) + happily (M) + at the park (P) + yesterday (T)',
      ],
      mustKnowRule: 'S + V + O (ห้ามแทรก Adv) + Manner (อย่างไร) + Place (ที่ไหน) + Time (เมื่อไร)',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'ข้อ A/B แทรกคำขยายคั่นกลาง Verb-Object ส่วนข้อ D เอาเวลา (yesterday) ไว้หน้าสถานที่ (at the park)',
      explanation: 'ภาษาอังกฤษต้องให้ played football อยู่ติดกัน แล้วต่อท้ายด้วย M-P-T (happily → at the park → yesterday)',
      keyTakeaway: 'ห้ามแทรกคำระหว่าง V+O และต้องวาง "สถานที่ (Place) ก่อน เวลา (Time)" เสมอ!',
      choiceBreakdowns: [
        '❌ เอา yesterday มาแทรกคั่น played กับ football',
        '❌ เอา happily มาแทรกคั่น played กับ football',
        '✅ ถูกต้องครบสูตร V+O + M + P + T!',
        '❌ เอาเวลาไว้หน้าสถานที่และเอาอาการไว้ท้ายสุด',
      ],
    }),
    makeQuestion({
      id: 'u317-p7',
      questionNumber: 7,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 7/10)',
      prompt: 'The box of new English dictionaries ______ on the teacher’s desk.',
      promptTranslation: 'กล่อง (ของพจนานุกรมภาษาอังกฤษเล่มใหม่หลายเล่ม) วางอยู่บนโต๊ะครู',
      choices: ['are', 'is', 'were', 'have'],
      correctIndex: 1,
      clueText: 'ใช้สูตรตัดส่วนขยายสีส้ม: วงเล็บตัด "(of new English dictionaries)" ออกก่อน!',
      howToApproach: [
        'เจอ Preposition "of" ➔ ใส่วงเล็บครอบ (of new English dictionaries) แล้วตัดทิ้งในใจ',
        'ประธานตัวจริงที่เหลือคือ "The box" (กล่อง 1 ใบ = เอกพจน์)',
        'กริยาเอกพจน์บอกตำแหน่ง (on the desk) คือ is',
      ],
      mustKnowRule: 'คำนามที่อยู่หลังบุพบท (of / in / on / with) เป็นแค่ส่วนขยาย ห้ามนำมาเป็นประธาน!',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'are และ were ใช้กับพหูพจน์ ส่วน have แปลว่า "มี" ไม่ใช่ "อยู่บนโต๊ะ"',
      explanation: 'ประธานตัวจริงคือ The box (เอกพจน์) ไม่ใช่ dictionaries จึงต้องใช้กริยาเอกพจน์ is',
      keyTakeaway: 'ตัด (of + นาม) ทิ้งก่อนทุกครั้ง แล้วจะไม่โดนคำพหูพจน์หลอก!',
      choiceBreakdowns: [
        '❌ โดน dictionaries หลอก! ประธานจริงคือ The box (1 ใบ)',
        '✅ ถูกต้อง! The box (เอกพจน์) + is',
        '❌ ใช้กับประธานพหูพจน์ในอดีต',
        '❌ ความหมายไม่ตรง (have = มี) และเป็นพหูพจน์',
      ],
    }),
    makeQuestion({
      id: 'u317-p8',
      questionNumber: 8,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 8/10)',
      prompt: 'Our English teacher gave ______ about how to analyze sentence structure.',
      promptTranslation: 'ครูภาษาอังกฤษให้คำแนะนำที่มีประโยชน์แก่พวกเราเรื่องวิธีวิเคราะห์โครงสร้างประโยค',
      choices: [
        'to us useful advice',
        'us useful advice',
        'useful advice us',
        'us a useful advices',
      ],
      correctIndex: 1,
      clueText: 'โครงสร้างแบบที่ 4: S + gave + กรรมรอง (คน: us) + กรรมตรง (ของ: useful advice)',
      howToApproach: [
        'แบบที่ 4 เรียง: gave + คน (ไม่มี to) + สิ่งของ ➔ gave us useful advice',
        'เช็กนามนับไม่ได้: advice ห้ามใส่ a และห้ามเติม -s ➔ ตัดข้อ D',
        'ถ้าเอาของขึ้นก่อนต้องใส่ to (useful advice to us) ➔ ตัดข้อ C',
      ],
      mustKnowRule: 'S + give + [คน] + [สิ่งของ]  หรือ  S + give + [สิ่งของ] + to + [คน]',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'ข้อ A ใส่ to หน้าคนเมื่อคนขึ้นก่อน, ข้อ C ลืม to เมื่อของขึ้นก่อน, ข้อ D เติม a และ -s กับนามนับไม่ได้ advice',
      explanation: 'เมื่อวางกรรมที่เป็นบุคคล (us) ไว้ติดกับกริยา gave ให้ตามด้วยสิ่งของ (useful advice) ได้เลยโดยไม่ต้องใส่ to',
      keyTakeaway: 'จำคู่: gave [คน] [ของ] (ไม่ต้องมี to) vs gave [ของ] to [คน]',
      choiceBreakdowns: [
        '❌ ถ้าคนขึ้นก่อนไม่ต้องใส่ to',
        '✅ ถูกต้องตามโครงสร้างแบบที่ 4 (gave + us + useful advice)',
        '❌ ถ้าเอาของขึ้นก่อนต้องใส่ to หน้า us',
        '❌ advice เป็นนามนับไม่ได้ ห้ามใส่ a และห้ามเติม -s',
      ],
    }),
    makeQuestion({
      id: 'u317-p9',
      questionNumber: 9,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 9/10)',
      prompt: 'The colorful syntax chart made the difficult lesson much ______ for beginners.',
      promptTranslation: 'ตาราง Syntax แบบสีทำให้บทเรียนที่ยากกลายเป็นเรื่องที่ชัดเจนขึ้นมากสำหรับผู้เริ่มต้น',
      choices: ['clearly', 'clearer', 'clarity', 'clearing'],
      correctIndex: 1,
      clueText: 'โครงสร้างแบบที่ 5: make + Object (the difficult lesson) + Objective Complement (Adjective!)',
      howToApproach: [
        'สแกนโครงสร้าง: made (V) + the difficult lesson (O) + much [___] (OC)',
        'หลัง make + Object ต้องตามด้วย Adjective เท่านั้น',
        'มีคำว่า much นำหน้า ➔ ใช้ Adjective ขั้นกว่าคือ clearer',
      ],
      mustKnowRule: 'S + make / keep / find + Object + Adjective (ส่วนเติมเต็มกรรม)',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'clearly เป็น Adverb, clarity เป็น Noun, clearing เป็น Gerund/Participle',
      explanation: 'โครงสร้างแบบที่ 5 (S + V + O + OC) บังคับให้ใช้ Adjective (clearer) เพื่อบอกสภาพของ the difficult lesson',
      keyTakeaway: 'เจอ make + กรรม + [___] ➔ เลือก Adjective เท่านั้น!',
      choiceBreakdowns: [
        '❌ Adverb (-ly) ห้ามใช้เป็นส่วนเติมเต็มกรรมหลัง make',
        '✅ ถูกต้อง! clearer (Adj ขั้นกว่าหลัง much)',
        '❌ คำนาม (ความชัดเจน) ไม่ตรงโครงสร้าง',
        '❌ รูปกริยาเติม -ing ไม่ตรงความหมาย',
      ],
    }),
    makeQuestion({
      id: 'u317-p10',
      questionNumber: 10,
      sourceTag: 'ฝึกผ่าโครงสร้าง Syntax (ข้อ 10/10)',
      prompt: 'In "The tall boy near the whiteboards explains the rules very clearly.", which word is the MAIN VERB?',
      promptTranslation: 'ในประโยคนี้ คำใดคือ "คำกริยาแท้ตัวจริง (Main Verb)" ของประโยค?',
      choices: ['tall', 'near', 'explains', 'clearly'],
      correctIndex: 2,
      clueText: 'ตัดส่วนขยายสีส้ม (near the whiteboards) ออก ➔ เหลือ The tall boy [explains] the rules',
      howToApproach: [
        'กลุ่มประธานคือ The tall boy (tall เป็น Adj ขยาย boy)',
        'ตัด Prep Phrase: (near the whiteboards)',
        'คำที่บอกการกระทำของประธานตัวจริงคือ explains (อธิบาย)',
      ],
      mustKnowRule: 'ตัดกลุ่มคำนำหน้า/คำขยาย Prep+N ออก แล้วหาคำที่แสดงการกระทำและผันตามประธาน (เติม -s)',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'tall = Adj, near = Preposition, clearly = Adverb',
      explanation: 'explains เป็นกริยาแท้ของประโยค ผันเติม -s ตามประธานเอกพจน์ The tall boy',
      keyTakeaway: 'หา Verb สีแดงให้เจอก่อนทุกครั้ง แล้วทุกอย่างในประโยคจะชัดขึ้นทันที!',
      choiceBreakdowns: [
        '❌ Adjective ขยาย boy',
        '❌ Preposition นำหน้าส่วนขยายสถานที่',
        '✅ ถูกต้อง! explains คือคำกริยาแท้ (Verb สีแดง)',
        '❌ Adverb ขยายกริยา explains',
      ],
    }),
  ],

  realOnetQuestions: [
    makeQuestion({
      id: 'u317-e1',
      questionNumber: 1,
      sourceTag: 'ประยุกต์สอบจริง — Word-Class Slot (ข้อ 1/5)',
      prompt: 'Good ______ helps students understand long English passages much faster.',
      promptTranslation: 'การเตรียมตัวที่ดีช่วยให้นักเรียนเข้าใจบทความภาษาอังกฤษยาวๆ ได้เร็วขึ้นมาก',
      choices: ['prepare', 'prepared', 'preparation', 'preparedly'],
      correctIndex: 2,
      clueText: 'หน้าช่องว่างคือ Adjective "Good" และหลังช่องว่างคือ Verb แท้ "helps" ➔ ช่องนี้คือหัวประธาน (Noun!)',
      howToApproach: [
        'หา Verb แท้ของประโยคก่อน: helps (เติม -s = ประธานเอกพจน์)',
        'หน้า helps มีแค่คำว่า Good (Adj) + [___]',
        'สูตร: [Adj + Noun] ทำหน้าที่เป็นประธาน ➔ เลือกคำนามลงท้าย -tion คือ preparation',
      ],
      mustKnowRule: '[Adjective + ___ + Verb แท้] ➔ ช่องว่างต้องเป็น Noun (ลงท้าย -tion / -ment / -ness)',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'prepare = Verb, prepared = Adj/V.2, preparedly = Adv',
      explanation: 'ช่องว่างเป็นตำแหน่งคำนามหลัก (Head Noun) ของประธาน ตามหลัง Adj Good จึงต้องใช้คำนาม preparation',
      keyTakeaway: 'หน้า Verb แท้ + หลัง Adjective = ต้องใส่ Noun (สีฟ้า)!',
      choiceBreakdowns: [
        '❌ คำกริยา วางหลัง Good เป็นประธานไม่ได้',
        '❌ คำคุณศัพท์/V.2 ยังขาดคำนามหลัก',
        '✅ ถูกต้อง! preparation (-tion = Noun) เป็นประธานเอกพจน์คู่กับ helps',
        '❌ Adverb วางเป็นประธานไม่ได้',
      ],
    }),
    makeQuestion({
      id: 'u317-e2',
      questionNumber: 2,
      sourceTag: 'ประยุกต์สอบจริง — ตัด Prep Phrase หา Verb (ข้อ 2/5)',
      prompt: 'The pictures on the front wall of our classroom ______ drawn by M.1 students.',
      promptTranslation: 'รูปภาพหลายภาพบนผนังด้านหน้าของห้องเรียนเราถูกวาดโดยนักเรียน ม.1',
      choices: ['was', 'were', 'is', 'has'],
      correctIndex: 1,
      clueText: 'ตัดก้อนสีส้ม 2 ชั้น: "(on the front wall)" และ "(of our classroom)" ทิ้ง ➔ เหลือประธาน The pictures (พหูพจน์!)',
      howToApproach: [
        'วงเล็บตัด (on the front wall) และ (of our classroom) ออก',
        'ประธานตัวจริงคือ The pictures (เติม -s = พหูพจน์)',
        'ด้านหลังมี drawn by... (ถูกวาด = Passive) ➔ ใช้ were (พหูพจน์)',
      ],
      mustKnowRule: 'ตัด Prep Phrase ทุกชั้นออกก่อนเช็กเอกพจน์/พหูพจน์ของ Verb!',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'was, is, has ล้วนเป็นกริยาเอกพจน์ ใช้กับ The pictures ไม่ได้',
      explanation: 'เมื่อตัดส่วนขยาย (on the front wall) (of our classroom) ออก จะเห็นว่าประธานคือ The pictures (พหูพจน์) จึงต้องตอบ were',
      keyTakeaway: 'อย่าโดนคำว่า wall หรือ classroom หน้าช่องว่างหลอก — ประธานจริงอยู่ซ้ายสุดก่อน Prep ตัวแรก!',
      choiceBreakdowns: [
        '❌ เอกพจน์ (โดน classroom หลอก)',
        '✅ ถูกต้อง! พหูพจน์ตรงกับ The pictures + Passive (were drawn)',
        '❌ เอกพจน์ ใช้กับ The pictures ไม่ได้',
        '❌ เอกพจน์และรูปโครงสร้างไม่ตรง Passive',
      ],
    }),
    makeQuestion({
      id: 'u317-e3',
      questionNumber: 3,
      sourceTag: 'ประยุกต์สอบจริง — Determiner + Adv + Adj + Noun (ข้อ 3/5)',
      prompt: 'The science museum offers an ______ experience for middle school learners.',
      promptTranslation: 'พิพิธภัณฑ์วิทยาศาสตร์มอบประสบการณ์ที่ให้ความรู้ลึกซึ้งอย่างมากแก่ผู้เรียนมัธยมต้น',
      choices: [
        'educational deeply',
        'deeply education',
        'deeply educational',
        'deep educationally',
      ],
      correctIndex: 2,
      clueText: 'โครงสร้างกลุ่มนาม: an (Det) + [Adv (-ly)] + [Adj (-al)] + experience (Head Noun)',
      howToApproach: [
        'คำนามหลักคือ experience อยู่หลังช่องว่างแล้ว',
        'หน้าคำนามต้องเป็น Adjective (educational) เพื่อขยาย experience',
        'และหน้า Adjective ใช้ Adverb (deeply) มาขยายระดับ ➔ deeply educational',
      ],
      mustKnowRule: 'Det + [Adverb (-ly)] + [Adjective] + [Head Noun]',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'ข้อ A สลับตำแหน่ง Adv ไปหลัง Adj, ข้อ B ใช้ Noun ซ้อน, ข้อ D เอา Adv ไว้ติด Noun',
      explanation: 'deeply (Adv) ขยาย educational (Adj) ซึ่งทำหน้าที่ขยายคำนาม experience ด้านหลังอย่างสมบูรณ์',
      keyTakeaway: 'สูตรทองข้อสอบ O-NET: a/an/the + [Adv -ly] + [Adj] + [Noun]!',
      choiceBreakdowns: [
        '❌ Adverb ต้องวางหน้า Adjective ไม่ใช่วางหลัง',
        '❌ education เป็น Noun ไม่ใช่ Adjective',
        '✅ ถูกต้องเป๊ะ! deeply (Adv) + educational (Adj) + experience (Noun)',
        '❌ ห้ามวาง Adverb (-ly) ติดหน้าคำนามตรงๆ',
      ],
    }),
    makeQuestion({
      id: 'u317-e4',
      questionNumber: 4,
      sourceTag: 'ประยุกต์สอบจริง — Noun Phrase Head Word (ข้อ 4/5)',
      prompt: 'The school library just purchased several ______ for the reading corner.',
      promptTranslation: 'ห้องสมุดโรงเรียนเพิ่งซื้อโต๊ะไม้กลมสมัยใหม่หลายตัวสำหรับมุมอ่านหนังสือ',
      choices: [
        'tables modern round wooden',
        'wooden round modern tables',
        'modern round wooden tables',
        'modern wooden tables round',
      ],
      correctIndex: 2,
      clueText: 'คำนามหลักคือ tables (ต้องอยู่ขวาสุด) + เรียง Adj: Age/Opinion (modern) → Shape (round) → Material (wooden)',
      howToApproach: [
        'หาคำนามหลัก "tables" ต้องอยู่ท้ายสุด ➔ ตัดข้อ A และ D ทันที',
        'เทียบข้อ B vs C ด้วยสูตร OSASCOMP: Age (modern) → Shape (round) → Material (wooden)',
        'ตอบข้อ C: modern round wooden tables',
      ],
      mustKnowRule: 'OSASCOMP: Opinion → Size → Age → Shape → Color → Origin → Material + [Head Noun]',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'ข้อ A/D คำนามหลักไม่ได้อยู่ท้ายสุด ส่วนข้อ B เอาวัสดุ (wooden) ขึ้นก่อนอายุ/รูปร่าง',
      explanation: 'เรียงตามลำดับมาตรฐาน OSASCOMP: modern (Age) → round (Shape) → wooden (Material) + tables (Head Noun)',
      keyTakeaway: 'วัสดุ (wooden/leather/plastic) อยู่ติดกับคำนามหลักทางขวามากที่สุด!',
      choiceBreakdowns: [
        '❌ คำนามหลัก tables ไปอยู่หน้าสุด',
        '❌ วัสดุ wooden ต้องอยู่ใกล้ tables ที่สุด',
        '✅ ถูกต้องตามสูตร OSASCOMP + Head Noun อยู่ขวาสุด',
        '❌ เอาคำขยาย round ไปวางหลังคำนาม',
      ],
    }),
    makeQuestion({
      id: 'u317-e5',
      questionNumber: 5,
      sourceTag: 'ประยุกต์สอบจริง — แยก Action Verb vs Linking Verb (ข้อ 5/5)',
      prompt: 'The team looked ______ before the match, yet they played very ______ in the second half.',
      promptTranslation: 'ทีมดูประหม่าก่อนเริ่มแข่ง แต่กระนั้นพวกเขาก็เล่นได้อย่างมั่นใจมากในครึ่งหลัง',
      choices: [
        'nervously / confident',
        'nervous / confidently',
        'nervous / confident',
        'nervously / confidently',
      ],
      correctIndex: 1,
      clueText: 'ช่อง 1 หลัง Linking Verb (looked = ดูเหมือน) ➔ Adj | ช่อง 2 หลัง Action Verb (played = เล่น) ➔ Adv (-ly)',
      howToApproach: [
        'ท่อนแรก: looked = Linking Verb บอกสภาพทีม ➔ ต้องใช้ Adjective (nervous)',
        'ท่อนสอง: played = Action Verb บอกการกระทำว่าเล่นอย่างไร ➔ ต้องใช้ Adverb (confidently)',
        'จับคู่ได้ nervous / confidently ➔ ข้อ B',
      ],
      mustKnowRule: 'Linking Verb (look/feel/seem) + Adj  vs  Action Verb (play/speak/work) + Adv (-ly)',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'ข้อ A สลับกัน, ข้อ C ใช้ Adj หลัง played, ข้อ D ใช้ Adv หลัง looked',
      explanation: 'looked (ดูเหมือน) เป็น Linking Verb จึงตามด้วย Adj (nervous) ส่วน played (เล่น) เป็น Action Verb จึงขยายด้วย Adv (confidently)',
      keyTakeaway: 'แยกกริยาให้ขาด: บอกสภาพ (Linking) + Adj | บอกการกระทำ (Action) + Adv (-ly)',
      choiceBreakdowns: [
        '❌ สลับชนิดคำทั้งสองช่อง',
        '✅ ถูกต้องเป๊ะ! looked nervous (Adj) / played confidently (Adv)',
        '❌ ช่องหลังต้องเป็น Adverb ขยาย played',
        '❌ ช่องแรกห้ามใช้ -ly หลัง Linking Verb',
      ],
    }),
  ],
};
