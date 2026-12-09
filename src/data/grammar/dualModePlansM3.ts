import type { UnitEnrichmentEntry } from './types.ts';

const BUDGET_2W3P = {
  warmUpMinutes: 5,
  presentMinutes: 12,
  practiceMinutes: 13,
  productionMinutes: 15,
  wrapUpMinutes: 5,
};

const BUDGET_TBL = {
  preTaskMinutes: 10,
  taskMinutes: 12,
  planningMinutes: 7,
  reportMinutes: 6,
  analysisMinutes: 8,
  practiceMinutes: 7,
};

export const DUAL_MODE_M3: Record<number, UnitEnrichmentEntry> = {
  6: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'passive-voice',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'เทียบ 2 ประโยค: "Plastic bags banned in supermarkets" vs "Plastic bags have been banned" และ "The harder you study, the ___ score you get" — ให้เดาข้อถูก',
          quickCheckQuestions: ['สิ่งของทำกริยาเองไม่ได้ ต้องมีโครงสร้างอะไร?', 'If I ___ you, I would go — ใช้ was หรือ were?'],
          activityNote: 'กระตุ้น 3 เรื่องที่ออก O-NET ทุกปีภายใน 1 นาที',
        },
        present: {
          focusSlideHint: 'เน้น 3 โครงสร้างหลัก ม.3: (1) เปรียบเทียบขั้นกว่า/สูงสุด + The more..., the more... (2) Passive (be + V.3) เช็กประธานทำเองได้ไหม (3) If-Clause Type 0, 1, 2 (If I were you)',
          notebookSummaryTarget: 'จดสูตร 3 กล่อง: The+er..., the+er... | Passive be+V.3 | If Type 1 (V1→will) vs Type 2 (V2/were→would)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้เช็ก 3 ด่าน: คู่คำเปรียบเทียบ (than/among/the...the) • ประธานทำเองได้ไหม • ท่อนหลังเป็น will หรือ would',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 6 ใน /challenge/grammar',
              steps: ['เปิด Unit 6 แท็บฝึกทำ', 'เปิดใบสรุป Passive Voice & Comparisons เทียบข้างจอ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 6 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดเส้นใต้ตัวชี้ขาด 3 เรื่อง',
              steps: ['วงคำว่า than, Among the three, since last year, yesterday', 'ขีดเส้นใต้ท่อนหลัง will / would ของ If-Clause'],
              deliverable: 'ใบฝึกที่มีเครื่องหมายวิเคราะห์ 8 ข้อ',
            },
            notebook: {
              title: 'จดคำวิเคราะห์ 5 ข้อลงสมุด',
              steps: ['เขียนแยกประเภทโจทย์ข้อ 1–5 (Comp / Passive / If)', 'ระบุเหตุผลตัด 2 ช้อยส์'],
              deliverable: 'บันทึกวิเคราะห์ 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เขียนเปรียบเทียบ รายงานข่าวแบบ Passive และเสนอเงื่อนไข If-Clause Type 1–2 ได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่า Passive มี be + V.3 ครบทั้งคู่ และ If Type 2 ใช้ V.2/were คู่กับ would V.1',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U1 (Missing Verbs)',
              steps: ['เข้า /challenge/worksheets/M3-U1', 'ฝึกเลือกกริยา Active/Passive ในบริบท ม.3'],
              resourceRef: '/challenge/worksheets/M3-U1',
              deliverable: 'คะแนนใบงาน M3-U1',
            },
            paper: {
              title: 'ใบเสนอโครงการ Green School Proposal',
              steps: ['เขียนเปรียบเทียบวิธีลดขยะ 2 ข้อ (รวม The more..., the...)', 'เขียนกระบวนการแยกขยะ 1 ข้อ (Passive: Plastic is recycled...) + เงื่อนไข 1 ข้อ (If we..., we will...)'],
              deliverable: 'ใบข้อเสนอโครงการ 4 ประโยค',
            },
            notebook: {
              title: 'แต่งประโยค "ข้อเสนอถึงผู้อำนวยการ" 3 ข้อ',
              steps: ['1 ข้อใช้ The + ขั้นกว่า ..., the + ขั้นกว่า ...', '1 ข้อใช้ Passive (is/was/has been + V.3) และ 1 ข้อใช้ If I were the principal, I would...'],
              deliverable: 'ข้อเสนอ 3 ประโยคในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "Plastic bags ___ (ban) since last year ใช้รูป Passive ว่าอะไร?"',
          summaryTakeaway: 'The+ขั้นกว่า..., the+ขั้นกว่า... • สิ่งของถูกทำใช้ be+V.3 • If I were you, I would + V.1',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'focused',
        realWorldContext: 'การร่างข้อเสนอนโยบายโรงเรียนสีเขียว (Green School Proposal)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ตั้งโจทย์โรงเรียน: "ขยะพลาสติกในโรงอาหารเพิ่มขึ้นทุกวัน กลุ่มเราจะเสนอนโยบายแก้ไขต่อ ผอ. อย่างไรให้ชัดและน่าเชื่อถือ"',
          schemaQuestions: ['อยากบอกว่า "ถุงพลาสติกถูกสั่งห้ามใช้ในซูเปอร์มาร์เก็ต" ต้องใช้ Active หรือ Passive?', 'อยากสมมติว่า "ถ้าฉันเป็น ผอ. ฉันจะ..." พูดยังไง?'],
          usefulLanguage: [
            { phrase: 'The more we recycle, the cleaner...', meaning: 'ยิ่งรีไซเคิลมากเท่าไหร่ ยิ่งสะอาดขึ้นเท่านั้น' },
            { phrase: 'Plastic bags have been banned since...', meaning: 'ถุงพลาสติกถูกแบนตั้งแต่...' },
            { phrase: 'If we ban..., students will...', meaning: 'ถ้าเราแบน... นักเรียนจะ... (Type 1)' },
            { phrase: 'If I were you, I would...', meaning: 'ถ้าฉันเป็นคุณ ฉันจะ... (Type 2)' },
          ],
          taskFraming: 'ภารกิจ: ทีมร่างข้อเสนอ 3 ประโยค (1. ผลลัพธ์ยิ่งทำยิ่งดี 2. สิ่งที่ถูกแบน/รีไซเคิล 3. เงื่อนไขสมมติถ้าทีมได้เป็นผู้บริหาร)',
        },
        taskCycle: {
          taskGoal: 'นำเสนอแนวทางแก้ปัญหาสิ่งแวดล้อมโรงเรียนโดยใช้ Comparison, Passive Voice และ If-Clause ให้สมเหตุสมผล',
          communicationGap: 'แต่ละกลุ่มได้งบประมาณและปัญหาต่างกัน ต้องถกเถียงเลือกวิธีที่ดีที่สุด (most effective) เพื่อนำเสนอ',
          outcome: 'ข้อเสนอ Green School 3 ประโยคพร้อมคำชี้แจงหน้าชั้น',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U1 เพื่อแม่นรูปกริยา',
              steps: ['เข้า /challenge/worksheets/M3-U1', 'ทำโจทย์กริยา ม.3 ให้ครบ'],
              resourceRef: '/challenge/worksheets/M3-U1',
              deliverable: 'คะแนน M3-U1',
            },
            paper: {
              title: 'ใบข้อเสนอ Green School Proposal',
              steps: ['เขียนเทียบวิธีเดิม vs วิธีใหม่ด้วย than / the most', 'เขียนกฎแบนด้วย Passive และเงื่อนไข If Type 1/2'],
              deliverable: 'ใบข้อเสนอ 1 แผ่น',
            },
            notebook: {
              title: 'ร่างข้อเสนอ 3 ข้อลงสมุด',
              steps: ['เขียนครบ 3 โครงสร้างในสมุด', 'ขีดเส้นใต้ be+V.3 และคู่กริยาใน If-Clause'],
              deliverable: 'ข้อเสนอ 3 ข้อในสมุด',
            },
          },
          planningChecklist: ['ประโยค Passive มีทั้ง be และ V.3 ครบคู่หรือยัง', 'If Type 2 ใช้ V.2/were คู่กับ would V.1 แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 กลุ่มอ่านข้อเสนอหน้าชั้น แล้วให้เพื่อนโหวตแผนที่ทำได้จริงที่สุด',
          teacherFeedbackFocus: 'แก้จุดพลาดลืม Verb to be ใน Passive (banned เฉยๆ แทนที่จะเป็น were/have been banned)',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ O-NET 1: ทำไม Plastic bags ถึงใช้ have been banned (3 คำ) ไม่ใช่ were banned?', 'ดู Unless you leave now: ทำไมหลัง Unless ถึงไม่ใส่ don’t?'],
          cheatSheetId: 'passive-voice',
          followUpHomework: 'ทำใบงาน M3-U4 (Missing Adjectives 2) และ M3-U7 (Prepositions) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'The + ขั้นกว่า ..., the + ขั้นกว่า ...',
            summary: 'โครงสร้าง "ยิ่ง...ก็ยิ่ง..." ต้องเป็นขั้นกว่าทั้ง 2 ฝั่ง (ห้ามใช้ขั้นปกติหรือขั้นสูงสุด)',
            correct: 'The harder you study, the higher score you get.',
            wrong: 'The hard you study, the highest score you get.',
          },
          {
            topic: 'Passive Voice (be + V.3) vs Active',
            summary: 'สิ่งของ (passengers / plastic bags) ถูกกระทำ ต้องมี Verb to be คู่ V.3 ตาม Tense',
            correct: 'Plastic bags have been banned since last year.',
            wrong: 'Plastic bags have banned since last year.',
          },
        ],
        examScanSteps: [
          '1. เห็น than → ขั้นกว่า (-er/more); เห็น Among three/in the world → ขั้นสูงสุด (the -est/most)',
          '2. เห็นประธานเป็นสิ่งของ/ผู้ถูกกระทำ → ตัดช้อยส์ที่ไม่มี [be + V.3] ทิ้ง',
          '3. เช็ก Time Clue ของ Passive: yesterday (was/were + V.3), since (have/has been + V.3)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'Unless = If ... not (ห้ามซ้อนปฏิเสธ)',
            summary: 'Unless มีความหมายปฏิเสธในตัวแล้ว กริยาที่ตามหลังจึงเป็นรูปบอกเล่า (V.1)',
            correct: 'Unless you leave now, you will miss the train.',
            wrong: 'Unless you don’t leave now, you will miss the train.',
          },
          {
            topic: 'If-Clause Type 2 (เรื่องสมมติปัจจุบัน)',
            summary: 'ใช้ V.2 (หรือ were กับทุกประธาน) คู่กับ would + V.1',
            correct: 'If I were you, I would go to see a dentist.',
            wrong: 'If I am you, I would go to see a dentist.',
          },
        ],
        examScanSteps: [
          '1. ดูท่อนที่สมบูรณ์ก่อนว่ามี will + V.1 (Type 1) หรือ would + V.1 (Type 2)',
          '2. Type 1: ท่อน If/Unless ใช้ Present Simple (V1/V1+s)',
          '3. Type 2: ท่อน If ใช้ V.2 / were (สำนวน If I were you)',
        ],
      },
    },
    questionAnalysis: {
      'u6-prac-1': {
        howToApproach: ['เห็นรูปแบบ "The ___ ..., the ___ ..." ที่ต้นประโยคและหลังคอมมา', 'ใช้ขั้นกว่า (harder / higher) ทั้งสองฝั่ง'],
        mustKnowRule: 'The + ขั้นกว่า ..., the + ขั้นกว่า ... = ยิ่ง...ก็ยิ่ง...',
        essentialVocab: [{ term: 'score', partOfSpeech: 'n.', meaning: 'คะแนน' }, { term: 'harder', partOfSpeech: 'adv.', meaning: 'หนักขึ้น / ขยันขึ้น' }],
        keyTakeaway: 'โครงสร้างคู่ขนาน The+er ..., the+er ... → harder / higher',
      },
      'u6-prac-2': {
        howToApproach: ['ประธาน "The injured passengers" (ผู้โดยสารบาดเจ็บ) ถูกนำตัวส่ง รพ.', 'มีคำว่า yesterday ท้ายประโยค จึงใช้ Passive อดีตพหูพจน์'],
        mustKnowRule: 'Past Simple Passive: was/were + V.3 + yesterday',
        essentialVocab: [{ term: 'injured', partOfSpeech: 'adj.', meaning: 'ที่ได้รับบาดเจ็บ' }, { term: 'immediately', partOfSpeech: 'adv.', meaning: 'ทันที' }],
        keyTakeaway: 'ถูกนำตัวส่ง + yesterday + พหูพจน์ → were taken',
      },
      'u6-prac-3': {
        howToApproach: ['ท่อนหลังมี "will miss" (If-Clause Type 1)', 'หลัง Unless ใช้ Present Simple รูปบอกเล่า (ห้ามซ้อน not)'],
        mustKnowRule: 'Unless + Present Simple (V1), S + will + V.1 (Unless = If ... not)',
        essentialVocab: [{ term: 'unless', partOfSpeech: 'conj.', meaning: 'เว้นแต่ว่า / ถ้าไม่...' }, { term: 'miss the train', partOfSpeech: 'v.phr.', meaning: 'ตกรถไฟ' }],
        keyTakeaway: 'Unless + will miss (Type 1) → leave (V.1 บอกเล่า)',
      },
      'u6-prac-4': {
        howToApproach: ['ดูท่อนหลัง: "I would buy" (would + V.1 = สมมติ Type 2)', 'ท่อน If ต้องใช้ Past Simple (V.2 ของ have คือ had)'],
        mustKnowRule: 'If-Clause Type 2: If + S + V.2, S + would + V.1',
        essentialVocab: [{ term: 'million', partOfSpeech: 'n.', meaning: 'หนึ่งล้าน' }, { term: 'today', partOfSpeech: 'adv.', meaning: 'วันนี้' }],
        keyTakeaway: 'เห็น would buy → ท่อน If ใช้ V.2 (had)',
      },
      'u6-prac-5': {
        howToApproach: ['มีคำว่า "than" หลังช่องว่างชัดเจน', 'ขั้นกว่าของ bad คือ worse (ห้ามใช้ badder หรือ more bad)'],
        mustKnowRule: 'Irregular Comparison: bad – worse – the worst',
        essentialVocab: [{ term: 'worse', partOfSpeech: 'adj.', meaning: 'แย่กว่า' }, { term: 'traffic', partOfSpeech: 'n.(U)', meaning: 'การจราจร' }],
        keyTakeaway: 'เห็น than + ความหมายแย่ลง → worse',
      },
      'u6-onet-1': {
        howToApproach: ['ประธาน "Plastic bags" ถูกสั่งห้าม (Passive) และมี "since last year" (Present Perfect)', 'รวมสูตรเป็น Present Perfect Passive พหูพจน์'],
        mustKnowRule: 'have/has + been + V.3 (Passive Voice คู่กับ since/for)',
        essentialVocab: [{ term: 'ban', partOfSpeech: 'v.', meaning: 'สั่งห้าม / แบน' }, { term: 'reduce waste', partOfSpeech: 'v.phr.', meaning: 'ลดขยะ' }],
        keyTakeaway: 'ถุงพลาสติกถูกแบน + since last year → have been banned',
      },
      'u6-onet-2': {
        howToApproach: ['จำสำนวนให้คำแนะนำตายตัวใน Type 2: "If I were you, I would..."', 'แม้ประธานคือ I แต่ใน If-Clause สมมติให้ใช้ were'],
        mustKnowRule: 'If I were you, I would + V.1 = ถ้าฉันเป็นคุณ ฉันจะ...',
        essentialVocab: [{ term: 'right away', partOfSpeech: 'adv.phr.', meaning: 'ทันทีทันใด' }, { term: 'toothache', partOfSpeech: 'n.', meaning: 'ปวดฟัน' }],
        keyTakeaway: 'สำนวนแนะนำสมมติ: If I were you, I would go',
      },
      'u6-onet-3': {
        howToApproach: ['สังเกต "Among the three applicants" (เปรียบเทียบตั้งแต่ 3 คนขึ้นไป)', 'ต้องใช้ขั้นสูงสุดมี the นำหน้าคือ the most qualified'],
        mustKnowRule: 'Among the three / all + the + Superlative (-est / most ...)',
        essentialVocab: [{ term: 'applicant', partOfSpeech: 'n.', meaning: 'ผู้สมัครงาน' }, { term: 'qualified', partOfSpeech: 'adj.', meaning: 'มีคุณสมบัติเหมาะสม' }],
        keyTakeaway: 'Among the three (3 คนขึ้นไป) → ขั้นสูงสุด the most qualified',
      },
    },
  },
  7: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'connectors',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'โชว์ 2 ข้อ: "___ the high price, the stadium was full" กับ "The woman ___ car was damaged" — ให้ทายว่าข้อแรกใส่ Although หรือ Despite และข้อสองใส่ who หรือ whose',
          quickCheckQuestions: ['หลัง Although กับ Despite ต่างกันอย่างไร?', 'เมื่อไหร่สถานที่ (the city) ถึงใช้ which แทน where?'],
          activityNote: 'จี้จุดหลอกใหญ่ของ Relative Clause และ Connectors ที่ออก O-NET ทุกปี',
        },
        present: {
          focusSlideHint: 'เน้น 2 แกนหลัก: (1) คำเชื่อมประโยค (because/although) vs กลุ่มคำนาม (because of/despite) และ Transition (; therefore, / . However,) (2) Relative Clauses: who+V, whose+N, where+S+V, which+S+V(ขาดกรรม)',
          notebookSummaryTarget: 'จดตาราง 2 ช่อง Connectors (ประโยค vs นาม) + ผัง Relative Pronouns 4 ตัว (who / whose / which / where)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้เช็กหลังช่องว่างทุกข้อว่าเป็น "ประโยคเต็ม (S+V)" หรือ "กลุ่มคำนาม" และกริยาหลังที่ขาดกรรมไหม (visit ___)',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 7 ใน /challenge/grammar',
              steps: ['เปิด Unit 7 แท็บฝึกทำ', 'เปิดใบสรุป Connectors & Relative Pronouns เทียบคู่กัน'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 7 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดแยก S+V vs นาม & เช็กคำหลัง Relative',
              steps: ['วงคำหลังช่องว่าง (the heavy thunderstorm / Maria had / car / millions visit)', 'เขียนกำกับว่า "ประโยคเต็ม" หรือ "กลุ่มนาม"'],
              deliverable: 'ใบฝึกที่มีเครื่องหมายวิเคราะห์ 8 ข้อ',
            },
            notebook: {
              title: 'บันทึกสูตรตัดสิน 5 ข้อลงสมุด',
              steps: ['เขียนเทียบ because vs because of และ which vs where ในสมุด', 'สรุปเหตุผลข้อ Chiang Mai is a city which tourists visit'],
              deliverable: 'สรุป 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เชื่อมเหตุผล/ความขัดแย้งและรวม 2 ประโยคด้วย Relative Clauses (who, which, whose, where) ได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่า despite ไม่มี of, because of ไม่มีกริยา และ whose มีคำนามตามหลังทันที',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U6 (Missing Adverbs) หรือ M3-U3',
              steps: ['เข้า /challenge/worksheets/M3-U6', 'ฝึกคำเชื่อมและกริยาวิเศษณ์ระดับ ม.3'],
              resourceRef: '/challenge/worksheets/M3-U6',
              deliverable: 'คะแนนใบงาน M3-U6',
            },
            paper: {
              title: 'ใบภารกิจ Combine the News Report',
              steps: ['รวมประโยคข่าว 4 คู่โดยใช้ because of, despite, whose, where/which', 'ตรวจดูเครื่องหมายวรรคตอน ; therefore, ให้ครบ'],
              deliverable: 'รายงานข่าว 4 ประโยค',
            },
            notebook: {
              title: 'แต่งประโยค "ข่าวเมืองของฉัน" 4 ข้อ',
              steps: ['1 ข้อใช้ despite / because of + กลุ่มคำนาม', '3 ข้อใช้ who + V, whose + N และ which/where อย่างถูกต้อง'],
              deliverable: 'ข่าวสั้น 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "Chiang Mai is a city ___ tourists visit ใช้ which หรือ where และเพราะอะไร?"',
          summaryTakeaway: 'ประโยคใช้ because/although • กลุ่มนามใช้ because of/despite • ขาดกรรมใช้ which • สถานที่ประโยคครบใช้ where',
        },
      },
      tbl: {
        taskType: 'comparing',
        focusType: 'focused',
        realWorldContext: 'การเรียบเรียงรายงานข่าวท่องเที่ยว/อุบัติเหตุจากบันทึกดิบ (News Report Editor)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์บันทึกดิบ 2 บรรทัด: "The woman is speaking to police. Her car was damaged." แล้วถามว่านักข่าวจะรวมเป็น 1 ประโยคสวยๆ ได้อย่างไร',
          schemaQuestions: ['อยากเชื่อม "Her car" เข้ากับ "the woman" ใช้คำว่า who หรือ whose?', 'ระหว่าง Chiang Mai where I live กับ Chiang Mai which tourists visit ต่างกันตรงไหน?'],
          usefulLanguage: [
            { phrase: 'because of / despite + Noun Phrase', meaning: 'เนื่องจาก / แม้ว่า (+ กลุ่มคำนาม)' },
            { phrase: '; therefore, / . However,', meaning: 'ดังนั้น / อย่างไรก็ตาม (เชื่อมประโยค)' },
            { phrase: 'the woman whose car... / students who wish...', meaning: 'ผู้หญิงที่รถของเธอ... / นักเรียนผู้ซึ่ง...' },
            { phrase: 'the place where + S+V / the city which + S+visit', meaning: 'ที่ที่... / เมืองที่ผู้คนไปเยี่ยมชม' },
          ],
          taskFraming: 'ภารกิจ: คู่นักข่าวรวมบันทึกดิบ 4 คู่ให้เป็นข่าวสั้น 1 ย่อหน้าด้วย Connectors และ Relative Clauses เพื่ออ่านออกอากาศหน้าชั้น',
        },
        taskCycle: {
          taskGoal: 'คัดเลือกคำเชื่อมและ Relative Pronoun ที่ตรงตามโครงสร้างทางไวยากรณ์ (ประโยค vs นาม, ขาดกรรม vs ครบประโยค) เพื่อรวมข่าวให้สละสลวย',
          communicationGap: 'บันทึกข่าวแยกเป็นท่อนเหตุการณ์และส่วนขยาย คู่ต้องปรึกษาและประกอบเข้าด้วยกันโดยไม่ให้คำเชื่อมชนกัน',
          outcome: 'ย่อหน้าข่าว 4 ประโยคพร้อมคำอธิบายจุดเชื่อม',
          channels: {
            system: {
              title: 'ฝึกคำเชื่อม/วิเศษณ์ต่อใน M3-U6',
              steps: ['เข้า /challenge/worksheets/M3-U6', 'เลือกคำเชื่อมและ Adverb ให้เข้ากับบริบทข่าว'],
              resourceRef: '/challenge/worksheets/M3-U6',
              deliverable: 'คะแนน M3-U6',
            },
            paper: {
              title: 'ใบภารกิจ News Editor (รวมข่าว 4 คู่)',
              steps: ['รวมคู่ประโยคที่กำหนด 4 ข้อด้วย whose, where/which, despite, ; therefore,', 'วงคำนามหรือกริยาหลังช่องว่างเพื่อยืนยันความถูกต้อง'],
              deliverable: 'ใบข่าวฉบับบรรณาธิการ 1 แผ่น',
            },
            notebook: {
              title: 'เขียนข่าวรวม 4 ข้อในสมุด',
              steps: ['ลอกบันทึกดิบที่เลือกและรวมเป็นประโยคใหม่ 4 ข้อลงสมุด', 'ขีดเส้นใต้ตัวเชื่อมและใส่สัญลักษณ์ลูกศรโยงไปยังคำที่มันขยาย'],
              deliverable: 'ข่าว 4 ประโยคในสมุด',
            },
          },
          planningChecklist: ['เช็กว่าหลัง despite ไม่มี of และไม่มีกริยาแท้', 'เช็กว่าหลัง whose เป็นคำนาม (เช่น car) ทันที'],
          reportFormat: 'สุ่ม 3 คู่อ่านออกอากาศข่าวหน้าชั้นแล้วให้เพื่อนตรวจคำเชื่อม',
          teacherFeedbackFocus: 'เจาะหลุมพราง "สถานที่ + which + visit (ขาดกรรม)" ที่เด็กเกือบทุกคนเผลอตอบ where',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ 4: Chiang Mai is a city which tourists visit — ทำไมไม่ตอบ where ทั้งที่ Chiang Mai เป็นสถานที่?', 'ดูข้อ 5: มีเครื่องหมาย ; ด้านหน้าและ , ด้านหลัง — ใช้คำกลุ่มไหนได้บ้าง?'],
          cheatSheetId: 'relative-pronouns',
          followUpHomework: 'ทำใบงาน M3-U3 (Adjectives 1) และ M3-U9 (Indefinite Pronouns) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'because / although (+ S+V) vs because of / despite (+ กลุ่มนาม)',
            summary: 'กลุ่มคำนามไม่มีกริยาแท้ต้องใช้ because of หรือ despite (ห้ามใส่ despite of เด็ดขาด)',
            correct: 'Despite the high price, the stadium was full.',
            wrong: 'Although the high price, the stadium was full. / Despite of the high price...',
          },
          {
            topic: 'เครื่องหมาย ; ____,  หรือ . ____,',
            summary: 'ตำแหน่งระหว่าง ; กับ , ใช้ Transition words (therefore, however, moreover) เท่านั้น',
            correct: 'The museum was closed; therefore, we went to the gallery.',
            wrong: 'The museum was closed; so, we went to the gallery.',
          },
        ],
        examScanSteps: [
          '1. ดูหลังช่องว่างว่ามี [ประธาน + กริยา] ครบไหม (ประโยค vs กลุ่มคำนาม)',
          '2. อ่านความหมายฝั่งหน้า–หลังว่า "เหตุ→ผล" หรือ "ขัดแย้ง"',
          '3. เช็กเครื่องหมาย ; ____, หรือ . ____, เพื่อเลือก Transition (therefore/however)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'สถานที่: which (ขาดกรรม) vs where (ประโยคสมบูรณ์)',
            summary: 'visit ต้องการกรรมตรง (visit Chiang Mai) จึงใช้ which; buy bread (ครบแล้ว ขาดแค่ "ที่นั่น") ใช้ where',
            correct: 'a city which tourists visit / the place where my grandma used to buy bread',
            wrong: 'a city where tourists visit / the place which my grandma used to buy bread',
          },
          {
            topic: 'คน: who (+ กริยา) vs whose (+ คำนามของเขา)',
            summary: 'หลังช่องว่างเป็นกริยา (wish) ใช้ who; หลังช่องว่างเป็นคำนามของคนนั้น (car) ใช้ whose',
            correct: 'the woman whose car was damaged / Students who wish to join',
            wrong: 'the woman who car was damaged / Students whose wish to join',
          },
        ],
        examScanSteps: [
          '1. ดูคำนามข้างหน้า: คน (woman/students) หรือ สิ่งของ/สถานที่ (city/place)',
          '2. ดูคำหลังช่องว่างทันที: ถ้าเป็นคำนามแสดงเจ้าของ (car) → whose',
          '3. ถ้าหน้าช่องว่างเป็นสถานที่ ให้เช็กกริยาท้ายประโยคว่าขาดกรรมไหม (visit __ → which; ครบแล้ว → where)',
        ],
      },
    },
    questionAnalysis: {
      'u7-prac-1': {
        howToApproach: ['ดูหลังช่องว่าง: "the heavy thunderstorm last night" (ไม่มีคำกริยา = กลุ่มคำนาม)', 'เหตุผลคอนเสิร์ตยกเลิก + ตามด้วยกลุ่มคำนาม จึงใช้ because of'],
        mustKnowRule: 'because of / due to + Noun Phrase (เพราะว่า...)',
        essentialVocab: [{ term: 'canceled', partOfSpeech: 'v.(p.p.)', meaning: 'ถูกยกเลิก' }, { term: 'thunderstorm', partOfSpeech: 'n.', meaning: 'พายุฝนฟ้าคะนอง' }],
        keyTakeaway: 'หลังช่องว่างไม่มีกริยา (กลุ่มนาม) + เหตุผล → because of',
      },
      'u7-prac-2': {
        howToApproach: ['ดูท่อนหน้า–หลัง: ป่วยไข้สูง ↔ ทำงานเสร็จทันเวลา (ขัดแย้ง)', 'ด้านหลัง "Maria had a high fever" เป็นประโยคสมบูรณ์ จึงใช้ Even though'],
        mustKnowRule: 'Even though / Although + S + V (แม้ว่า...)',
        essentialVocab: [{ term: 'high fever', partOfSpeech: 'n.phr.', meaning: 'ไข้สูง' }, { term: 'on time', partOfSpeech: 'prep.phr.', meaning: 'ตรงเวลา' }],
        keyTakeaway: 'ขัดแย้ง + ประโยคสมบูรณ์ (Maria had...) → Even though',
      },
      'u7-prac-3': {
        howToApproach: ['ข้างหน้าคือคน (the woman) ข้างหลังคือคำนาม (car) ที่แปลว่า "รถของเธอ"', 'เลือก Relative Pronoun แสดงความเป็นเจ้าของ (whose)'],
        mustKnowRule: 'Person + whose + Noun = ...ที่...ของเขา/เธอ...',
        essentialVocab: [{ term: 'interview', partOfSpeech: 'v.', meaning: 'สัมภาษณ์ / สอบปากคำ' }, { term: 'damage', partOfSpeech: 'v.', meaning: 'ทำให้เสียหาย' }],
        keyTakeaway: 'คน + ___ + คำนามของคนนั้น → whose',
      },
      'u7-prac-4': {
        howToApproach: ['ระวังหลุมพราง! ด้านหน้าเป็นสถานที่ (a popular city) แต่ด้านหลังคือกริยา "visit" ที่ยังขาดกรรม (visit the city)', 'เมื่อกริยาขาดกรรมตรง ต้องใช้ which/that ไม่ใช่ where'],
        mustKnowRule: 'Place + which/that + S + Transitive Verb (เมื่อขาดกรรมตรงของกริยา)',
        essentialVocab: [{ term: 'popular', partOfSpeech: 'adj.', meaning: 'เป็นที่นิยม' }, { term: 'tourist', partOfSpeech: 'n.', meaning: 'นักท่องเที่ยว' }],
        keyTakeaway: 'visit ต้องการกรรมตรง → ใช้ which (ห้ามหลงตอบ where)',
      },
      'u7-prac-5': {
        howToApproach: ['พิพิธภัณฑ์ปิดปรับปรุง (เหตุ) → ไปหอศิลป์แทน (ผล)', 'อยู่ระหว่างเครื่องหมาย ; ___ , จึงใช้ Transition Word คือ therefore'],
        mustKnowRule: '; therefore, = ดังนั้น (เชื่อมประโยคเหตุและผล)',
        essentialVocab: [{ term: 'renovation', partOfSpeech: 'n.', meaning: 'การปรับปรุงซ่อมแซม' }, { term: 'therefore', partOfSpeech: 'adv.', meaning: 'ดังนั้น / ด้วยเหตุนี้' }],
        keyTakeaway: 'เหตุ→ผล + เครื่องหมาย ; ___, → therefore',
      },
      'u7-onet-1': {
        howToApproach: ['ตั๋วราคาแพง ↔ สนามเต็มไปด้วยแฟนบอล (ความหมายขัดแย้ง)', 'หลังช่องว่างเป็นกลุ่มคำนาม "the high price of the tickets" (ไม่มีกริยา)'],
        mustKnowRule: 'Despite / In spite of + Noun Phrase = แม้ว่า... (ห้ามมี of หลัง despite)',
        essentialVocab: [{ term: 'despite', partOfSpeech: 'prep.', meaning: 'แม้ว่า / ทั้งๆ ที่' }, { term: 'stadium', partOfSpeech: 'n.', meaning: 'สนามกีฬา' }],
        keyTakeaway: 'ขัดแย้ง + กลุ่มคำนาม → Despite',
      },
      'u7-onet-2': {
        howToApproach: ['ข้างหน้าคือคน (Students) ข้างหลังคือคำกริยาแท้ (wish)', 'ตำแหน่งประธานแทนคนใช้ who'],
        mustKnowRule: 'Person + who + Verb (ผู้ซึ่ง...)',
        essentialVocab: [{ term: 'submit', partOfSpeech: 'v.', meaning: 'ส่ง (เอกสาร/ใบสมัคร)' }, { term: 'application form', partOfSpeech: 'n.', meaning: 'ใบสมัคร' }],
        keyTakeaway: 'คน + ___ + กริยา → who',
      },
      'u7-onet-3': {
        howToApproach: ['ข้างหน้าเป็นสถานที่ (the place) ข้างหลังเป็นประโยคสมบูรณ์มีกรรมครบ (buy fresh bread)', 'แทนคำว่า "ที่สถานที่นั้น" จึงใช้ where'],
        mustKnowRule: 'Place + where + Complete Sentence (S + V + O ครบ)',
        essentialVocab: [{ term: 'used to', partOfSpeech: 'v.phr.', meaning: 'เคย' }, { term: 'bakery', partOfSpeech: 'n.', meaning: 'ร้านเบเกอรี่' }],
        keyTakeaway: 'สถานที่ + ประโยคมีกรรมครบ (buy bread) → where',
      },
    },
  },
  8: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'prepositions-collocations',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ยิงคำถามกับดัก O-NET: "Would you mind taking a photo?" ถ้าอยากช่วยถ่าย ต้องตอบ "Yes, I would" หรือ "Not at all"?!',
          quickCheckQuestions: ['ทำไมตอบ Not at all ถึงแปลว่ายินดีช่วย?', 'a piece of cake กับ under the weather แปลว่าอะไร?'],
          activityNote: 'เฉลยกับดัก Would you mind...? เพื่อดึงความสนใจทันที',
        },
        present: {
          focusSlideHint: 'เน้น 2 กลุ่มใหญ่: (1) โครงสร้างตอบรับ–ปฏิเสธบทสนทนา (Would you mind → Not at all / May I → Go right ahead / How about + V.ing) (2) 15 สำนวนออกสอบ O-NET บ่อยที่สุด',
          notebookSummaryTarget: 'จดกับดัก Would you mind...? + คลังสำนวนฮิต 8 สำนวน (piece of cake, under the weather, fingers crossed, Better late than never, It happens)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้เช็กอารมณ์ประโยคถัดไปก่อนเลือกสำนวน (เช่น เห็นไปหาพยาบาล → under the weather)',
          channels: {
            system: {
              title: 'ฝึกบทสนทนา Unit 8 ใน /challenge/grammar',
              steps: ['เปิด Unit 8 แท็บฝึกทำ', 'กดฟังเสียงอ่านสำนวนและดูความหมายทั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 8 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงคำใบ้อารมณ์/ผลลัพธ์หลังช่องว่าง 8 ข้อ',
              steps: ['วงคำว่า Just press this button, school nurse, going, practiced all questions', 'จับคู่สำนวนตรงน้ำเสียง'],
              deliverable: 'ใบฝึกที่มีคำใบ้อารมณ์ครบ 8 ข้อ',
            },
            notebook: {
              title: 'จดสำนวน 8 ข้อ + คำแปลที่ห้ามแปลตรงตัวลงสมุด',
              steps: ['สร้าง 2 คอลัมน์: สำนวน (ห้ามแปลตรงตัว) | ความหมายจริงที่ใช้ใน O-NET', 'บันทึกครบ 8 สำนวนจากแบบฝึก'],
              deliverable: 'ตารางสำนวนในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เลือกใช้สำนวนและตอบรับคำขอ/คำขอโทษ/คำแนะนำในบทสนทนาได้อย่างถูกมารยาทและน้ำเสียง',
          peerCheckPrompt: 'ตรวจคู่ว่าหลัง How about ใช้ V.ing และตอบ Would you mind...? ด้วย Not at all เมื่อเต็มใจช่วย',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U20 (Technology & Inventions)',
              steps: ['เข้า /challenge/worksheets/M3-U20', 'ฝึกคำศัพท์บริบท ม.3 ที่พบในบทสนทนา'],
              resourceRef: '/challenge/worksheets/M3-U20',
              deliverable: 'คะแนนใบงาน M3-U20',
            },
            paper: {
              title: 'การ์ดแต่งบทสนทนา Idiom Rescue (2 ฉาก)',
              steps: ['สุ่ม 2 สำนวน (เช่น piece of cake, under the weather, better late than never)', 'เขียนบทสนทนา 4 บรรทัดให้มีคำใบ้น้ำเสียงชัดเจน'],
              deliverable: 'บทสนทนา 2 ฉากในกระดาษ',
            },
            notebook: {
              title: 'แต่งมินิไดอะล็อก 3 คู่ใช้สำนวน O-NET',
              steps: ['เขียนฉาก 1: ตอบ Would you mind...? อย่างสุภาพ', 'เขียนฉาก 2–3: ใช้ How about + V.ing และสำนวน 1 ตัว (เช่น a piece of cake / fingers crossed)'],
              deliverable: 'มินิไดอะล็อก 3 คู่ในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "ถ้าเพื่อนสอบผ่านและบอกว่าทำได้สบายมาก ใช้สำนวนอะไร? และตอบ Would you mind...? เมื่อเต็มใจช่วยพูดว่าอะไร?"',
          summaryTakeaway: 'Would you mind? ยินดี = Not at all • How about + V.ing • under the weather = ป่วย • piece of cake = ง่ายมาก',
        },
      },
      tbl: {
        taskType: 'information_gap',
        focusType: 'unfocused',
        realWorldContext: 'การตอบสนองทางสังคมและอารมณ์ด้วยสำนวนเจ้าของภาษา (Tone & Idiom Match)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'แสดงสถานการณ์ 3 ภาพ (ทำน้ำหกใส่โต๊ะลูกค้า / เพื่อนรอลุ้นทุน / เพื่อนป่วยไปซ้อมไม่ได้) แล้วถามว่าฝรั่งพูดประโยคสั้นๆ ว่าอะไรแทนการพูดยาว',
          schemaQuestions: ['ทำไม "Keep your fingers crossed" ถึงไม่ได้แปลว่าเอานิ้วไขว้กันเฉยๆ?', 'ถ้ามีคนมาสาย 10 นาทีแล้วกล่าวขอโทษ ครูจะพูดให้กำลังใจยังไง?'],
          usefulLanguage: [
            { phrase: 'Not at all / Go right ahead.', meaning: 'ไม่เลยครับ (ยินดี) / เชิญเลยครับ' },
            { phrase: 'under the weather / a piece of cake', meaning: 'ไม่สบาย / ง่ายเหมือนปอกกล้วย' },
            { phrase: 'Keep your fingers crossed!', meaning: 'ขอให้โชคดีนะ (เอาใจช่วย)' },
            { phrase: 'Better late than never. / It happens.', meaning: 'มาช้ายังดีกว่าไม่มา / เรื่องแบบนี้เกิดขึ้นได้' },
          ],
          taskFraming: 'ภารกิจ: ทีมจับคู่การ์ดสถานการณ์ 6 ใบกับสำนวนที่ตรงน้ำเสียงที่สุด แล้วแต่งฉากสั้น 1 ฉากเพื่อแสดงให้เพื่อนทายสำนวน',
        },
        taskCycle: {
          taskGoal: 'เชื่อมโยงสถานการณ์ทางสังคมกับสำนวนเจ้าของภาษาได้ถูกน้ำเสียงและใช้โครงสร้างตอบรับ-ชวนได้อย่างแม่นยำ',
          communicationGap: 'การ์ดสถานการณ์และสำนวนอยู่คนละฝั่ง ทีมต้องตีความบริบทและโน้มน้าวกันให้ลงตัว',
          outcome: 'คู่จับสถานการณ์–สำนวน 6 ชุด + ฉากสั้น 1 ฉากหน้าชั้น',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U20 และทวนควิซ /challenge/grammar',
              steps: ['ทำแบบทดสอบ Unit 8 บน /challenge/grammar', 'เก็บคะแนน M3-U20 ในระบบ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 8 และ M3-U20',
            },
            paper: {
              title: 'ชุดการ์ดจับคู่ Idiom & Tone Match',
              steps: ['อ่านสถานการณ์ 6 ใบแล้วจับคู่กับสำนวนที่ใช่', 'ขีดเส้นใต้คำใบ้อารมณ์ (เช่น broke down, spilled water, scholarship)'],
              deliverable: 'ใบจับคู่ 6 สถานการณ์',
            },
            notebook: {
              title: 'แต่งฉากบทสนทนา 1 ฉาก (4 บรรทัด) ในสมุด',
              steps: ['เลือก 1 สำนวนและเขียนบทสนทนาที่มี "คำใบ้สถานการณ์" โดยเว้นสำนวนไว้ให้เพื่อนทาย', 'สลับกันทายคำตอบกับคู่ข้างๆ'],
              deliverable: 'บทสนทนาทายสำนวนในสมุด',
            },
          },
          planningChecklist: ['สำนวนตรงกับอารมณ์สถานการณ์ (ยินดี/ปลอบใจ/ง่าย/ป่วย) แล้วหรือยัง', 'หลัง How about ใช้ V.ing ไม่ใช่ V.1 แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 คู่เล่นฉากสั้นโดยเว้นสำนวนสุดท้ายไว้ แล้วให้เพื่อนทั้งห้องตะโกนตอบสำนวนที่ถูก',
          teacherFeedbackFocus: 'ย้ำกับดัก Would you mind...? (ยินดีตอบ No/Not at all ถ้าตอบ Yes แปลว่ารังเกียจ!)',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ 1: Would you mind taking a photo? — ทำไม Not at all ถึงแปลว่ายินดีช่วย?', 'ดูข้อ 3: ทำไมใช้ How about ได้ แต่ใช้ Why don’t we ไม่ได้? (สังเกตคำว่า going)'],
          cheatSheetId: 'prepositions-collocations',
          followUpHomework: 'ทำใบงาน M2-U6 และ M3-U18 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'ตอบ Would you mind...? (คุณจะรังเกียจไหมถ้า...?)',
            summary: 'ถ้ายินดีช่วย ต้องตอบปฏิเสธความรังเกียจ (Not at all / No problem); ห้ามตอบ Yes!',
            correct: 'Would you mind taking a photo? — Not at all. Just press here.',
            wrong: 'Would you mind taking a photo? — Yes, of course. Just press here.',
          },
          {
            topic: 'ชวนทำกิจกรรม: How about vs Let’s / Why don’t we',
            summary: 'How about / What about + V.ing; ส่วน Let’s / Why don’t we + V.1',
            correct: 'How about going to the floating market?',
            wrong: 'Why don’t we going to the floating market?',
          },
        ],
        examScanSteps: [
          '1. ดูรูปแบบคำถาม: Would you mind...? (ยินดีตอบ Not at all), May I...? (อนุญาตตอบ Go right ahead)',
          '2. เช็กรูปกริยาหลังช่องว่างทันที (V.ing → How about / What about)',
          '3. เช็กความรู้สึกผู้ตอบหลังช่องว่าง (just press / no nobody sits / spilled water)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'ความหมายสำนวนตรงข้ามการแปลตรงตัว',
            summary: 'under the weather = รู้สึกไม่สบาย, a piece of cake = ง่ายมาก, Keep your fingers crossed = ขอให้โชคดี',
            correct: 'went to the school nurse → under the weather',
            wrong: 'went to the school nurse → on cloud nine',
          },
          {
            topic: 'ตอบรับคำขอโทษอย่างสุภาพ',
            summary: 'เมื่อพนักงานขอโทษอุบัติเหตุเล็กน้อย (spilled water) ตอบให้อภัยด้วย It happens / Never mind',
            correct: 'I’m terribly sorry. — It happens. Could I have some tissues?',
            wrong: 'I’m terribly sorry. — It’s your fault.',
          },
        ],
        examScanSteps: [
          '1. หาคำใบ้บริบท (school nurse → ป่วย, scholarship → ลุ้นผล, practiced all → ง่าย)',
          '2. ตัดสำนวนที่อารมณ์สวนทางกับประโยคถัดไปทิ้ง',
          '3. ระวังสำนวนสุภาพเวลาตอบคำขอโทษหรืออนุญาตที่นั่ง',
        ],
      },
    },
    questionAnalysis: {
      'u8-prac-1': {
        howToApproach: ['คำถามขึ้นต้นด้วย "Would you mind...?" (จะรังเกียจไหม?)', 'ประโยคหลังบอกว่า "Just press this button" (ช่วยถ่ายให้) จึงต้องตอบว่าไม่รังเกียจเลย (Not at all)'],
        mustKnowRule: 'Would you mind + V.ing? → ยินดีช่วยตอบ Not at all / Of course not',
        essentialVocab: [{ term: 'not at all', partOfSpeech: 'idiom', meaning: 'ไม่เลย / ด้วยความยินดี' }, { term: 'passerby', partOfSpeech: 'n.', meaning: 'คนที่เดินผ่านไปมา' }],
        keyTakeaway: 'ยินดีช่วยเมื่อถูกถาม Would you mind? → Not at all',
      },
      'u8-prac-2': {
        howToApproach: ['ดูคำใบ้ด้านหลัง "went to see the school nurse" (ไปห้องพยาบาล)', 'เลือกสำนวนที่แปลว่ารู้สึกไม่สบาย (under the weather)'],
        mustKnowRule: 'feel under the weather = รู้สึกไม่สบาย / ป่วยเล็กน้อย',
        essentialVocab: [{ term: 'under the weather', partOfSpeech: 'idiom', meaning: 'ไม่ค่อยสบาย' }, { term: 'school nurse', partOfSpeech: 'n.', meaning: 'ครูพยาบาล' }],
        keyTakeaway: 'ไปห้องพยาบาล → feeling under the weather',
      },
      'u8-prac-3': {
        howToApproach: ['สังเกตคำหลังช่องว่างคือ "going" (V.ing)', 'สำนวนชวนที่ตามด้วย V.ing ได้คือ How about / What about'],
        mustKnowRule: 'How about + V.ing? = ไป...กันไหม? (Let’s / Shall we / Why don’t we ใช้ V.1)',
        essentialVocab: [{ term: 'long weekend', partOfSpeech: 'n.phr.', meaning: 'วันหยุดยาว' }, { term: 'floating market', partOfSpeech: 'n.', meaning: 'ตลาดน้ำ' }],
        keyTakeaway: 'หลังช่องว่างเป็น V.ing (going) → How about',
      },
      'u8-prac-4': {
        howToApproach: ['เพื่อนกำลังรอผลทุนการศึกษา ("waiting for the scholarship announcement")', 'มาร์คอวยพรปิดท้ายว่าหวังว่าจะได้ → ใช้สำนวนเอาใจช่วย Keep your fingers crossed!'],
        mustKnowRule: 'Keep your fingers crossed = ขอให้โชคดีนะ / เอาใจช่วยนะ',
        essentialVocab: [{ term: 'keep one’s fingers crossed', partOfSpeech: 'idiom', meaning: 'ขอให้โชคดี / เอาใจช่วย' }, { term: 'announcement', partOfSpeech: 'n.', meaning: 'การประกาศผล' }],
        keyTakeaway: 'เพื่อนลุ้นผลสอบ/ทุน → Keep your fingers crossed!',
      },
      'u8-prac-5': {
        howToApproach: ['นักเรียนมาสาย 10 นาทีเพราะรถเสีย แต่ครูอนุญาตให้นั่งเรียน', 'เลือกสุภาษิตปลอบใจที่มาช้ายังดีกว่าไม่มา (Better late than never)'],
        mustKnowRule: 'Better late than never = มาสายยังดีกว่าไม่มาเลย',
        essentialVocab: [{ term: 'break down', partOfSpeech: 'phr.v.', meaning: 'เสีย (รถเสีย)' }, { term: 'better late than never', partOfSpeech: 'proverb', meaning: 'มาช้ายังดีกว่าไม่มา' }],
        keyTakeaway: 'มาสายแต่ยังมาเรียน → Better late than never',
      },
      'u8-onet-1': {
        howToApproach: ['ลูกค้าถามว่าขอเก้าอี้นี้ได้ไหม ("May I take this chair?")', 'คนตอบบอกว่าไม่มีใครนั่ง และอนุญาตให้หยิบไปได้เลย (Go right ahead)'],
        mustKnowRule: 'Go right ahead = เชิญเลยครับ / ทำได้เลยตามสบาย',
        essentialVocab: [{ term: 'go right ahead', partOfSpeech: 'idiom', meaning: 'เชิญเลย / ตามสบาย' }, { term: 'diner', partOfSpeech: 'n.', meaning: 'ผู้มารับประทานอาหาร' }],
        keyTakeaway: 'ไม่มีคนนั่ง + อนุญาตให้เอาเก้าอี้ → Go right ahead',
      },
      'u8-onet-2': {
        howToApproach: ['ตอบว่าสอบผ่าน (Yes!) พร้อมเหตุผลว่าซ้อมมาครบทุกข้อ ("practiced all the questions")', 'แปลว่าข้อสอบง่ายมาก (It was a piece of cake)'],
        mustKnowRule: 'a piece of cake = เรื่องหมูๆ / ง่ายมาก',
        essentialVocab: [{ term: 'a piece of cake', partOfSpeech: 'idiom', meaning: 'ง่ายมากๆ (เหมือนปอกกล้วย)' }, { term: 'practice', partOfSpeech: 'v.', meaning: 'ฝึกซ้อม' }],
        keyTakeaway: 'ซ้อมมาครบจนสอบผ่านสบาย → It was a piece of cake',
      },
      'u8-onet-3': {
        howToApproach: ['บริกรขอโทษที่ทำน้ำหก ("terribly sorry... spilled some water")', 'ลูกค้าไม่โกรธและขอทิชชู่ → ตอบปลอบว่าเป็นเรื่องเกิดขึ้นได้ (It happens)'],
        mustKnowRule: 'It happens / Don’t worry about it = เรื่องแบบนี้เกิดขึ้นได้ / ไม่เป็นไร',
        essentialVocab: [{ term: 'spill', partOfSpeech: 'v.', meaning: 'ทำหก' }, { term: 'It happens', partOfSpeech: 'idiom', meaning: 'เรื่องแบบนี้เกิดขึ้นได้' }],
        keyTakeaway: 'ตอบรับคำขอโทษอุบัติเหตุเล็กน้อย → It happens',
      },
    },
  },
  9: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'connectors',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ขึ้นป้ายสั้น "KEEP OFF THE GRASS. NEWLY PLANTED." 5 วินาทีแล้วปิดจอ ถามว่าห้ามทำอะไร? — สาธิตเทคนิคอ่านไว 30 วินาที',
          quickCheckQuestions: ['เวลาอ่านกราฟ/บทความยาว ควรอ่านเนื้อเรื่องก่อน หรืออ่านคำถามก่อน?', 'คำว่า they / them แทบทุกครั้งอ้างถึงคำนามที่อยู่หน้าหรือหลังมัน?'],
          activityNote: 'ให้เด็กจับเวลา 10 วินาทีหา Keyword ในป้ายประกาศ',
        },
        present: {
          focusSlideHint: 'เน้น 4 เทคนิคเก็บคะแนนไว Reading O-NET: (1) ป้ายประกาศ (KEEP OFF, EMERGENCY ONLY, USE OTHER DOOR) (2) กราฟ/ตัวเลข (บวกลบตัวเลข, ทิศทาง rose vs dropped) (3) Reference (they/them แทนประโยคก่อนหน้า) (4) Main Idea/Purpose (Warning! → To warn)',
          notebookSummaryTarget: 'จด 4 สูตรสแกน Reading: ป้าย(คำสั่ง) | กราฟ(คำนวณ+ลูกศร) | Pronoun(ย้อน 1 ประโยค) | Main Idea(หัว+คำกริยา Purpose)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET โดยให้ทำ "Rule of 30 Seconds": อ่านคำถาม → หาจุดเชื่อมในบทความ → ตัดช้อยส์ที่เว่อร์หรือตัวเลขผิด',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Reading Unit 9 ใน /challenge/grammar',
              steps: ['เปิด Unit 9 แท็บฝึกทำ', 'ฝึกสแกนป้าย กราฟ Main Idea และ Reference ทั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 9 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ฝึกขีด Keyword และลูกศรกราฟ (↑ / ↓)',
              steps: ['ขีดเส้นใต้ตัวเลขในกราฟและเขียนลูกศร ↑ / ↓ กำกับ', 'ลากลูกศรจาก they / them ย้อนกลับไปยังคำนามต้นเรื่อง'],
              deliverable: 'ใบฝึก Reading พร้อมสัญลักษณ์ครบ 8 ข้อ',
            },
            notebook: {
              title: 'สรุปคำกริยา Purpose & Graph ลงสมุด',
              steps: ['จดศัพท์ Purpose: To warn, To inform, To persuade, To invite', 'จดศัพท์ทิศทางกราฟ: rise/rose (ขึ้น) vs drop/fall (ลง) sharply'],
              deliverable: 'คลังศัพท์ Reading ในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'ตีความป้ายประกาศ คำนวณตัวเลขจากตาราง/กราฟ หา Pronoun Reference และสรุป Main Idea ได้ในเวลาจำกัด',
          peerCheckPrompt: 'ตรวจคู่ว่าแทนคำนามกลับเข้าไปแทน they/them แล้วความหมายลงตัว 100% และบวกเลขกราฟถูกต้อง',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U8 (Pronoun 1) หรือ M2-U9',
              steps: ['เข้า /challenge/worksheets/M3-U8', 'ฝึกความแม่นเรื่อง Pronoun Reference'],
              resourceRef: '/challenge/worksheets/M3-U8',
              deliverable: 'คะแนนใบงาน M3-U8',
            },
            paper: {
              title: 'ใบภารกิจ 30-Second Sign & Graph Hunt',
              steps: ['อ่านป้าย 2 ชิ้น + ตารางข้อมูล 1 ชุด และตอบคำถามอ้างอิงในเวลาที่กำหนด', 'เขียนลูกศรโยง they/them และวงตัวเลขหลักฐานทุกข้อ'],
              deliverable: 'ใบสแกน Reading 1 แผ่น',
            },
            notebook: {
              title: 'สร้างป้ายประกาศ + ข้อความกราฟ 2 ข้อในสมุด',
              steps: ['เขียนป้ายเตือนโรงเรียนเป็นภาษาอังกฤษ 1 ป้าย + Purpose (To warn/remind)', 'วาดตารางตัวเลข 3 เดือนในสมุดแล้วเขียนบรรยายทิศทาง rose/dropped 1 ประโยค'],
              deliverable: 'ป้ายเตือนและคำบรรยายกราฟในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "ถ้าเจอกราฟ Jan 200 → Mar 500 → Apr 150 ใช้คำกริยาอะไรอธิบายช่วง Mar→Apr?"',
          summaryTakeaway: 'อ่านคำถามก่อนอ่านเรื่อง • เช็กตัวเลขกราฟทีละช้อยส์ • แทนคำตอบกลับลงใน they/them เสมอ',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'unfocused',
        realWorldContext: 'การอ่านป้ายเตือนภัย/ข้อมูลสถิติ/ประกาศฉุกเฉินให้ทันการณ์ (30-Second Info Hunt)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'จำลองสถานการณ์จริง: คุณอยู่สนามบิน/เมืองนอก มีป้าย "EMERGENCY EXIT ONLY" และกราฟพายุ 48 ชม. — ถ้ามีเวลาแค่ 30 วินาทีจะหาข้อมูลสำคัญอย่างไร',
          schemaQuestions: ['คำว่า KEEP OFF บนสนามหญ้าแปลว่าให้ทำหรือไม่ให้ทำอะไร?', 'ถ้าจะสรุปกราฟให้คนฟังรู้เรื่องใน 1 ประโยค ต้องดูจุดไหนบ้าง?'],
          usefulLanguage: [
            { phrase: 'Keep off / Emergency exit only', meaning: 'ห้ามเหยียบ/เข้าใกล้ / ทางออกฉุกเฉินเท่านั้น' },
            { phrase: 'rose from ... to ... / dropped sharply', meaning: 'เพิ่มขึ้นจาก...ไป... / ลดลงอย่างรวดเร็ว' },
            { phrase: 'To warn / To inform / To explain', meaning: 'เพื่อเตือน / เพื่อแจ้งให้ทราบ / เพื่ออธิบาย' },
            { phrase: 'they / them (Pronoun Reference)', meaning: 'แทนคำนามพหูพจน์ประโยคก่อนหน้า' },
          ],
          taskFraming: 'ภารกิจ: ทีมแข่งล่าคำตอบ 4 ชิ้น (ป้าย / กราฟ / Reference / ประกาศเตือนภัย) ภายใน 8 นาที โดยต้องชี้ "หลักฐานในบทความ" ทุกข้อ',
        },
        taskCycle: {
          taskGoal: 'สกัดข้อมูลจริง คำนวณสถิติ และระบุจุดอ้างอิงจากสื่อจริง (ป้าย/ตาราง/บทความสั้น) ได้รวดเร็วและแม่นยำ',
          communicationGap: 'สมาชิกในทีมแบ่งกันอ่านคนละชิ้นข้อมูลแล้วมาสรุปให้ทีมตอบคำถามรวมให้ทันเวลา',
          outcome: 'แผ่นคำตอบพร้อมหลักฐานขีดเส้นใต้ครบ 4 ประเภท',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U8 และทวน Unit 9 ใน /challenge/grammar',
              steps: ['ทำแบบฝึก M3-U8 เพื่อฝึก Pronoun Reference', 'เช็กทักษะ Reading ใน /challenge/grammar'],
              resourceRef: '/challenge/worksheets/M3-U8',
              deliverable: 'คะแนน M3-U8 และ Unit 9',
            },
            paper: {
              title: 'ใบภารกิจ Info Hunt (4 สถานี Reading)',
              steps: ['อ่านคำถามก่อนแล้วขีดเส้นใต้หลักฐานในป้าย/ตาราง/ย่อหน้า', 'คำนวณผลรวมกราฟและแทนค่า Pronoun ตรวจคำตอบ'],
              deliverable: 'ใบภารกิจ Info Hunt สมบูรณ์',
            },
            notebook: {
              title: 'บันทึกหลักฐาน Reading 4 ข้อลงสมุด',
              steps: ['เขียน 4 หัวข้อ: ป้าย / กราฟ / Reference / Main Idea', 'จดคำหลักฐานจากโจทย์ที่ใช้ตอบแต่ละข้อ'],
              deliverable: 'บันทึกหลักฐาน 4 ข้อในสมุด',
            },
          },
          planningChecklist: ['บวก/ลบตัวเลขจากกราฟซ้ำอีกรอบแล้วหรือยัง', 'เอาคำที่เลือกไปใส่แทนคำว่า they/them แล้วอ่านรู้เรื่องใช่ไหม'],
          reportFormat: 'สุ่ม 3 ทีมอธิบาย "ตำแหน่งคำหลักฐาน" ที่ใช้ฟันธงคำตอบใน 10 วินาที',
          teacherFeedbackFocus: 'ชี้ตัวลวง Main Idea ที่แคบเกินไป (รายละเอียดปลีกย่อย) หรือกว้างเกินไป (นอกเรื่อง)',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ 3 (Sugary beverages) กับข้อ 8 (Paper maps) — วิธีแทนค่ากลับเข้าไปในคำว่า they/them ช่วยตัดช้อยส์ผิดยังไง?', 'ดูกราฟ Jan 200 → Mar 500 → Apr 150 ทำไมคำว่า rose ... before dropping sharply ถึงตรงที่สุด?'],
          cheatSheetId: 'connectors',
          followUpHomework: 'ทำใบงาน M1-U10 และ M2-U9 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'ป้าย KEEP OFF / EMERGENCY ONLY',
            summary: 'KEEP OFF = อยู่ให้ห่าง/ห้ามเหยียบ; EMERGENCY ONLY = ห้ามใช้เข้าออกปกติ ใช้เฉพาะฉุกเฉิน',
            correct: 'PLEASE USE OTHER DOOR → Enter and leave through a different door.',
            wrong: 'PLEASE USE OTHER DOOR → Do not enter the store.',
          },
          {
            topic: 'กราฟและตัวเลขสำรวจ (Survey & Chart)',
            summary: 'ตรวจเลขจริงทุกข้อ: บวกเปอร์เซ็นต์และดูทิศทางขึ้น (rose) / ลง (dropped)',
            correct: '45% + 30% = 75% / 200→500 (rose) then 150 (dropped sharply)',
            wrong: 'ฟังตัวเลขผ่านๆ แล้วเดาความหมายโดยไม่คำนวณ',
          },
        ],
        examScanSteps: [
          '1. อ่านคำถามก่อนเสมอว่าถาม Sign / Graph / Detail',
          '2. ถ้าเป็นกราฟ: วาดลูกศร ↑ / ↓ ข้างตัวเลขและบวกเลขเช็กทีละช้อยส์',
          '3. ตัดช้อยส์ที่บวกเลขผิดหรือทิศทางสลับกันทิ้งทันที',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'Pronoun Reference (they / them / it)',
            summary: 'เอาคำในช้อยส์ไปเสียบแทน Pronoun แล้วอ่านซ้ำดูว่ากริยา/ความหมายรับกันไหม (เช่น folding [paper maps] back)',
            correct: 'folding them back neatly → Paper maps',
            wrong: 'folding them back neatly → Smartphones',
          },
          {
            topic: 'Main Idea & Purpose (จุดประสงค์)',
            summary: 'ดูประโยคแรก + คำบอกเจตนา (Warning! + should move → To warn residents)',
            correct: 'Flash Flood Warning! → To warn residents about a possible flood',
            wrong: 'Flash Flood Warning! → To describe how to swim',
          },
        ],
        examScanSteps: [
          '1. ข้อ Reference: ย้อนอ่าน 1–2 ประโยคหน้า Pronoun แล้วนำช้อยส์ไปแทนที่เพื่อลองอ่าน',
          '2. ข้อ Purpose: ดูคำกริยาตัวแรกในช้อยส์ (warn, inform, advertise, complain) เทียบกับน้ำเสียงบทความ',
          '3. ข้อ Main Idea: รวมใจความประโยคแรกกับภาพรวมทั้งย่อหน้า (ไม่แคบเกิน ไม่กว้างเกิน)',
        ],
      },
    },
    questionAnalysis: {
      'u9-prac-1': {
        howToApproach: ['อ่านคำหลักบนป้าย "KEEP OFF THE GRASS. NEWLY PLANTED."', 'KEEP OFF = อยู่ให้ห่าง / ห้ามเดินเหยียบ'],
        mustKnowRule: 'Keep off + [Area] = ห้ามเข้าใกล้หรือเหยียบย่ำบริเวณนั้น',
        essentialVocab: [{ term: 'keep off', partOfSpeech: 'phr.v.', meaning: 'อยู่ให้ห่าง / ห้ามเหยียบ' }, { term: 'newly planted', partOfSpeech: 'adv.+adj.', meaning: 'ที่เพิ่งปลูกใหม่' }],
        keyTakeaway: 'KEEP OFF THE GRASS = ห้ามเดินหรือเหยียบสนามหญ้า',
      },
      'u9-prac-2': {
        howToApproach: ['คำนวณตัวเลขจากผลสำรวจ: Listening to music (45%) + Playing games (30%)', '45% + 30% = 75% ของนักเรียนทั้งหมด'],
        mustKnowRule: 'ข้อสอบตาราง/กราฟ O-NET มักถามการบวก–ลบเปอร์เซ็นต์หรือเปรียบเทียบมากสุด–น้อยสุด',
        essentialVocab: [{ term: 'make up', partOfSpeech: 'phr.v.', meaning: 'คิดเป็นสัดส่วน / ประกอบขึ้นเป็น' }, { term: 'survey', partOfSpeech: 'n.', meaning: 'แบบสำรวจ' }],
        keyTakeaway: 'ข้อกราฟให้บวกเลขเช็กทีละช้อยส์ (45 + 30 = 75%)',
      },
      'u9-prac-3': {
        howToApproach: ['อ่านประโยคที่มี they: "...because [they] taste sweet and give quick energy"', 'ย้อนไปดูนามพหูพจน์ข้างหน้าคือ sugary beverages (เครื่องดื่มรสหวาน)'],
        mustKnowRule: 'แทนที่ Pronoun ด้วยคำนามจากช้อยส์เพื่อเช็กความสอดคล้องของกริยา (taste sweet)',
        essentialVocab: [{ term: 'beverage', partOfSpeech: 'n.', meaning: 'เครื่องดื่ม' }, { term: 'sugary', partOfSpeech: 'adj.', meaning: 'ที่มีน้ำตาลสูง / รสหวาน' }],
        keyTakeaway: 'สิ่งที่รสหวาน (taste sweet) คือ sugary beverages',
      },
      'u9-prac-4': {
        howToApproach: ['สังเกตหัวข้อตัวใหญ่ "Flash Flood Warning!" และคำแนะนำให้อพยพสิ่งของ', 'คำกริยา Purpose ที่ตรงกับ Warning คือ To warn'],
        mustKnowRule: 'Notice/Warning + should move... → จุดประสงค์คือ To warn (เพื่อเตือนภัย)',
        essentialVocab: [{ term: 'flash flood', partOfSpeech: 'n.', meaning: 'น้ำท่วมฉับพลัน' }, { term: 'resident', partOfSpeech: 'n.', meaning: 'ผู้อยู่อาศัย' }],
        keyTakeaway: 'มีคำว่า Warning! → ตอบ To warn residents',
      },
      'u9-prac-5': {
        howToApproach: ['ประโยคแรกแนะนำ "Vertical farming is becoming popular in big cities"', 'ประโยคต่อมาอธิบายข้อดีและวิธีปลูกในพื้นที่จำกัด → Main Idea คือประสิทธิภาพของการปลูกผักแนวตั้งในเมือง'],
        mustKnowRule: 'Main Idea = Topic (Vertical farming) + จุดเน้นสำคัญของทั้งย่อหน้า',
        essentialVocab: [{ term: 'vertical farming', partOfSpeech: 'n.phr.', meaning: 'เกษตรแนวตั้ง' }, { term: 'efficient', partOfSpeech: 'adj.', meaning: 'มีประสิทธิภาพ' }],
        keyTakeaway: 'หัวเรื่อง Vertical farming + ประโยชน์ในเมือง = Main Idea',
      },
      'u9-onet-1': {
        howToApproach: ['อ่านป้าย: "PLEASE USE OTHER DOOR. THIS DOOR IS FOR EMERGENCY ONLY."', 'แปลตรงตัวว่าให้เข้า–ออกทางประตูอื่นแทน'],
        mustKnowRule: 'ป้ายหน้าร้าน USE OTHER DOOR = ให้เข้าและออกผ่านประตูอื่น',
        essentialVocab: [{ term: 'emergency', partOfSpeech: 'n.', meaning: 'เหตุฉุกเฉิน' }, { term: 'through', partOfSpeech: 'prep.', meaning: 'ผ่านทาง' }],
        keyTakeaway: 'PLEASE USE OTHER DOOR = Enter and leave through a different door',
      },
      'u9-onet-2': {
        howToApproach: ['ไล่ทิศทางเลข: Jan 200 → Feb 350 → Mar 500 (เพิ่มขึ้นตลอด Jan–Mar)', 'จากนั้น Mar 500 → Apr 150 (ร่วงลงฮวบในเดือนเมษายน)'],
        mustKnowRule: 'rose = เพิ่มขึ้น, dropped sharply = ลดลงอย่างรวดเร็ว',
        essentialVocab: [{ term: 'rise / rose', partOfSpeech: 'v.', meaning: 'เพิ่มขึ้น / พุ่งขึ้น' }, { term: 'drop sharply', partOfSpeech: 'v.phr.', meaning: 'ลดลงอย่างรวดเร็ว' }],
        keyTakeaway: '200→500 (Jan–Mar) = rose • 500→150 (Apr) = dropped sharply',
      },
      'u9-onet-3': {
        howToApproach: ['ดูคำกริยาหน้า them: "folding [them] back neatly" (พับพวกมันกลับให้เรียบร้อย)', 'สิ่งที่พับเก็บได้คือแผนที่กระดาษ (Paper maps) ไม่ใช่สมาร์ตโฟน'],
        mustKnowRule: 'ใช้กริยารอบข้าง (folding ... back) ช่วยชี้ว่า Pronoun อ้างถึงสิ่งใด',
        essentialVocab: [{ term: 'rely on', partOfSpeech: 'phr.v.', meaning: 'พึ่งพา / อาศัย' }, { term: 'fold', partOfSpeech: 'v.', meaning: 'พับ' }],
        keyTakeaway: 'พับกลับเรียบร้อย (folding them back) → Paper maps',
      },
    },
  },
  10: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'adjective-order',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ขึ้นประโยคสลับลำดับ 4 แผ่น (A. Finally... / B. Topic / C. First... / D. Next...) ให้เด็กจัดลำดับภายใน 15 วินาที!',
          quickCheckQuestions: ['ประโยคที่มีคำว่า Finally หรือ As a result ควรอยู่ต้นหรือท้ายย่อหน้า?', 'cleaning, planting, and ___ ต้องใช้กริยารูปเดียวกันไหม?'],
          activityNote: 'ให้เห็นภาพรวม Writing O-NET ทั้ง 3 แนว: เรียงย่อหน้า / คู่ขนาน / Error ID',
        },
        present: {
          focusSlideHint: 'เน้น 3 กลยุทธ์ Part Writing: (1) Paragraph Org: หาประโยคเปิดหัวข้อ + ตัวเชื่อมลำดับ First/Next/Finally หรือ คำเชื่อมแย้ง However + คำอ้างอิง this data (2) Parallelism หลัง and / not only...but also (3) Error ID เช็ก 3 ด่าน: S-V → Tense → คู่ขนาน',
          notebookSummaryTarget: 'จดสูตร 3 แนว: เรียงย่อหน้า (เปิด→เชื่อม→ปิด) | คู่ขนาน (A, B, and C รูปเดียวกัน) | เช็ก Error 3 ด่าน',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้ใช้ระบบตัดช้อยส์ Paragraph Org (ดูตัวแรก–ตัวสุดท้ายก่อน) และเช็ก 3 ด่านในข้อ Error ID',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 10 ใน /challenge/grammar',
              steps: ['เปิด Unit 10 แท็บฝึกทำ', 'ฝึกเรียงย่อหน้าและจับ Error ทั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 10 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงคำตัวชี้ลำดับ (First / However / this data / As a result)',
              steps: ['วงคำเชื่อมหัวประโยคในข้อเรียงลำดับ', 'ขีดเส้นใต้รูปกริยาหน้า-หลัง and เพื่อเช็ก Parallelism'],
              deliverable: 'ใบฝึกที่มีเครื่องหมายวิเคราะห์ 8 ข้อ',
            },
            notebook: {
              title: 'จดแผนผังลำดับคำเชื่อม & กฎ Parallel 5 ข้อ',
              steps: ['เขียนลำดับ B→C→D→A พร้อมคำชี้ลำดับในข้อ 1–2', 'เขียนแก้ข้อ Error (Every student have → has / went...and eating → ate)'],
              deliverable: 'บันทึกวิเคราะห์ 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เรียงลำดับย่อหน้าภาษาอังกฤษอย่างมีตรรกะและแก้ไขข้อผิดพลาดเชิงโครงสร้าง (Parallelism / S-V) ได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าย่อหน้าเรียงจาก Topic → First/Next → Finally และกริยาหลัง and รูปตรงกันทุกตัว',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U14 (Academic Research) หรือ M3-U13',
              steps: ['เข้า /challenge/worksheets/M3-U14', 'ฝึกศัพท์วิชาการและการเชื่อมโยงความหมาย ม.3'],
              resourceRef: '/challenge/worksheets/M3-U14',
              deliverable: 'คะแนนใบงาน M3-U14',
            },
            paper: {
              title: 'ใบภารกิจ Jumbled Paragraph Rebuilder',
              steps: ['จัดลำดับประโยคที่สลับมา 2 ย่อหน้า', 'จับผิด Error 2 ประโยคพร้อมเขียนคำที่ถูกแก้ลงท้ายบรรทัด'],
              deliverable: 'ใบภารกิจเรียงย่อหน้าและแก้ Error 1 แผ่น',
            },
            notebook: {
              title: 'เขียนย่อหน้าสั้น 4 ขั้นตอน + แก้ Error 2 ข้อลงสมุด',
              steps: ['เขียนวิธีทำสิ่งง่ายๆ 4 บรรทัดโดยใช้ Topic + First + Next + Finally', 'เขียนประโยคคู่ขนาน (not only...but also และ V, V, and V) 2 ข้อ'],
              deliverable: 'ย่อหน้าและประโยคในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "คู่กับ not only ... คือคำว่าอะไร และทำไมประโยคที่มี Last Sunday ถึงแก้ eating เป็น ate?"',
          summaryTakeaway: 'เรียงย่อหน้าดูตัวเปิด+คำเชื่อม+ตัวปิด • หลัง and / not only...but also รูปต้องเหมือนกัน • เช็ก Error: S-V → Tense → Parallel',
        },
      },
      tbl: {
        taskType: 'listing_sorting',
        focusType: 'focused',
        realWorldContext: 'การประกอบย่อหน้าบทความวิทยาศาสตร์/วิธีทำและตรวจปรู๊ฟต้นฉบับ (Paragraph Rebuilder & Proofreader)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'แสดงย่อหน้าพยากรณ์อากาศ/วิธีทำขนมที่ตัดเป็น 4 แถบสลับกัน แล้วถามว่าทำอย่างไรจึงต่อกลับมาให้สมบูรณ์ได้เร็วที่สุด',
          schemaQuestions: ['ถ้าเห็นคำว่า "this data" หรือ "these skills" ประโยคนั้นจะอยู่ประโยคแรกได้ไหม?', 'ถ้าประโยคเล่าอดีต Last Sunday มี went, swam, and eating — อะไรแปลกแยก?'],
          usefulLanguage: [
            { phrase: 'First / Next / Then / Finally', meaning: 'ลำดับขั้นตอน (ต้น → กลาง → จบ)' },
            { phrase: 'However / As a result', meaning: 'แย้งกัน / สรุปผล (อยู่ต่อจากเหตุ)' },
            { phrase: 'not only ... but also ...', meaning: 'ไม่เพียงแค่...แต่ยัง...อีกด้วย' },
            { phrase: 'Parallelism (V.ing, V.ing, and V.ing)', meaning: 'โครงสร้างคู่ขนานรูปเดียวกัน' },
          ],
          taskFraming: 'ภารกิจ: ทีมบรรณาธิการเรียงย่อหน้า 2 ชุดที่กระจัดกระจายให้สมบูรณ์ และแก้จุด Error 2 จุดในต้นฉบับก่อนตีพิมพ์',
        },
        taskCycle: {
          taskGoal: 'จัดลำดับประโยคตามคำเชื่อม/คำอ้างอิงและแก้ไวยากรณ์คู่ขนานในต้นฉบับได้อย่างมีเหตุผล',
          communicationGap: 'ประโยคย่อย 4 แผ่นถูกสลับลำดับ ทีมต้องหาคำเชื่อมโยง (Cohesive Devices) มายืนยันลำดับที่ถูกต้อง',
          outcome: 'ย่อหน้าฉบับสมบูรณ์ 2 ชุด + รายการแก้ Error 2 จุด',
          channels: {
            system: {
              title: 'เสริมศัพท์วิชาการผ่าน M3-U14 และเช็กควิซ Unit 10',
              steps: ['ทำใบงาน M3-U14 ในระบบ', 'เช็กทักษะเรียงประโยคใน /challenge/grammar'],
              resourceRef: '/challenge/worksheets/M3-U14',
              deliverable: 'คะแนน M3-U14 และ Unit 10',
            },
            paper: {
              title: 'ใบภารกิจ Paragraph Rebuilder & Proofreader',
              steps: ['เรียงตัวอักษร A-B-C-D ให้ถูกหลัก 2 ชุดพร้อมวงคำชี้ลำดับ', 'ขีดฆ่าคำผิด Error 2 จุดและเขียนคำถูกกำกับ'],
              deliverable: 'ใบภารกิจ 1 แผ่น',
            },
            notebook: {
              title: 'เขียนย่อหน้าที่เรียงถูก + แก้ Error ลงสมุด',
              steps: ['เขียนลำดับอักษร + เหตุผลตัวเชื่อมลงสมุด 2 ชุด', 'เขียนแก้ Error และแต่งประโยค not only...but also 1 ข้อ'],
              deliverable: 'งานเขียนในสมุด',
            },
          },
          planningChecklist: ['ประโยคแรกไม่มีคำอ้างอิงลอยๆ (such as this data / However) แล้วใช่ไหม', 'ประโยคสุดท้ายเป็นคำสรุปหรือ Finally/As a result แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 ทีมอธิบาย "คำเชื่อมตัวชี้ทาง" ที่ใช้เรียงลำดับหน้าชั้น',
          teacherFeedbackFocus: 'ย้ำกับดัก The number of... (เอกพจน์) และ Every student + V เอกพจน์ ที่ข้อสอบ O-NET ชอบเอาประโยคขยายมาคั่น',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ O-NET 1: ทำไม C ต้องมาก่อน B แล้วตามด้วย A (this data) และ D (As a result)?', 'ดูข้อ 4: The number of students who join... increases — ทำไมกริยาถึงเติม s ทั้งที่หน้าช่องว่างเป็น club/students?'],
          cheatSheetId: 'adjective-order',
          followUpHomework: 'ทำใบงาน M3-U13 (Crime & Justice) และ M3-U16 (Occupations) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'หาหัว–ท้ายย่อหน้า (Paragraph Organization)',
            summary: 'ประโยคเปิดต้องเป็นหัวข้อกว้าง (ไม่มี Then/Finally/However); ประโยคที่มี "this data" ต้องอยู่หลังประโยคที่พูดถึงข้อมูลนั้น',
            correct: 'Topic → First/Step 1 → Next/Detail → Finally / As a result',
            wrong: 'เริ่มต้นด้วย Then, they use this data... หรือ Finally...',
          },
          {
            topic: 'ความขัดแย้งความเชื่อผิดๆ (B → D → A → C)',
            summary: 'เปิดด้วยความเชื่อผิดๆ → แย้งข้อแรก → เสริมความฉลาด (However) → สรุปว่าเป็นสัตว์เลี้ยงที่ดี',
            correct: 'Many people think X → Actually clean → However, intelligent → Therefore great pets',
            wrong: 'Therefore great pets → Many people think X...',
          },
        ],
        examScanSteps: [
          '1. หา "ประโยคเปิดเรื่อง" ที่พูดกว้างๆ ไม่มีคำว่า However/Then/Finally/this...',
          '2. หา "ตัวปิดท้าย" เช่น Finally, Therefore, As a result',
          '3. จับคู่คำอ้างอิง (this data → satellites collect data) แล้วตัดช้อยส์ทันที',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'โครงสร้างคู่ขนาน (Parallelism) & Correlative Pairs',
            summary: 'คำเชื่อม and และ not only ... but also ต้องใช้รูปกริยา/คำชนิดเดียวกัน',
            correct: 'cleaning, planting, and painting / went, swam, and ate',
            wrong: 'cleaning, planting, and paint / went, swam, and eating',
          },
          {
            topic: 'Error Identification 3 ด่าน',
            summary: 'ด่าน 1: S-V Agreement (Every student → has) • ด่าน 2: Tense (Last Sunday → V.2) • ด่าน 3: Parallelism',
            correct: 'Every student has to wear... / went... and ate...',
            wrong: 'Every student have to wear... / went... and eating...',
          },
        ],
        examScanSteps: [
          '1. ข้อ Error: เช็ก S-V ก่อน (Every/Each/The number of → กริยาเอกพจน์)',
          '2. เช็กคำบอกเวลา (Last Sunday → ทุกกริยาในชุดเดียวกันต้องเป็น V.2)',
          '3. เช็กหลัง and / or / but also รูปคำต้องเหมือนกัน (V.ing กับ V.ing)',
        ],
      },
    },
    questionAnalysis: {
      'u10-prac-1': {
        howToApproach: ['หาประโยคแนะนำวิธีทำ (B: Making pancakes is easy...)', 'เรียงตามคำเชื่อมเวลา: First (C) → Next (D) → Finally (A)'],
        mustKnowRule: 'Paragraph Sequence: Topic → First → Next → Finally',
        essentialVocab: [{ term: 'mixture', partOfSpeech: 'n.', meaning: 'ส่วนผสม' }, { term: 'finally', partOfSpeech: 'adv.', meaning: 'ในที่สุด / สุดท้าย' }],
        keyTakeaway: 'ขั้นตอนการทำ: ประโยคเปิด (B) → First (C) → Next (D) → Finally (A)',
      },
      'u10-prac-2': {
        howToApproach: ['เปิดเรื่องด้วยความเชื่อทั่วไป (B: think pigs are dirty and lazy)', 'แย้งเรื่องความสะอาดก่อน (D) → ต่อด้วยความฉลาด (A: However, intelligent) → สรุป (C)'],
        mustKnowRule: 'การเรียงย่อหน้าเชิงโต้แย้ง: ความเชื่อทั่วไป → ข้อเท็จจริงแย้ง → สรุป',
        essentialVocab: [{ term: 'intelligent', partOfSpeech: 'adj.', meaning: 'ฉลาด' }, { term: 'actually', partOfSpeech: 'adv.', meaning: 'ที่จริงแล้ว' }],
        keyTakeaway: 'ความเชื่อผิดๆ (B) → แย้งทีละจุด (D→A) → สรุป (C)',
      },
      'u10-prac-3': {
        howToApproach: ['สังเกตกริยาชุดที่เชื่อมด้วย and: "cleaning..., planting..., and ___"', 'ข้างหน้าเป็น V.ing ทั้งคู่ ตัวท้ายจึงต้องเป็น V.ing (painting)'],
        mustKnowRule: 'Parallelism: V.ing, V.ing, and V.ing',
        essentialVocab: [{ term: 'volunteer', partOfSpeech: 'n.', meaning: 'อาสาสมัคร' }, { term: 'spend time + V.ing', partOfSpeech: 'v.phr.', meaning: 'ใช้เวลาทำ...' }],
        keyTakeaway: 'cleaning, planting, and painting — รูปเดียวกันทั้งหมด',
      },
      'u10-prac-4': {
        howToApproach: ['ตัดส่วนขยาย "who join the robotics club" ออก', 'ประธานแท้คือ "The number of students" (เอกพจน์) + every year → increases'],
        mustKnowRule: 'The number of + Plural Noun + Singular Verb (V1+s)',
        essentialVocab: [{ term: 'dramatically', partOfSpeech: 'adv.', meaning: 'อย่างมาก/ฮวบฮาบ' }, { term: 'increase', partOfSpeech: 'v.', meaning: 'เพิ่มขึ้น' }],
        keyTakeaway: 'The number of ... → กริยาเอกพจน์เติม s (increases)',
      },
      'u10-prac-5': {
        howToApproach: ['เช็กประธานตัวหน้าสุด: "Every student"', 'Every + นามเอกพจน์ ต้องใช้กริยาเอกพจน์ (has to wear) ไม่ใช่ have'],
        mustKnowRule: 'Every / Each + Singular Noun + Singular Verb (has/is)',
        essentialVocab: [{ term: 'uniform', partOfSpeech: 'n.', meaning: 'เครื่องแบบ' }, { term: 'every', partOfSpeech: 'det.', meaning: 'ทุกๆ (นับเป็นเอกพจน์)' }],
        keyTakeaway: 'Every student ต้องใช้ has to wear (แก้ have → has)',
      },
      'u10-onet-1': {
        howToApproach: ['หาตัวเปิด: C (Modern weather forecasting) → B (Satellites collect data)', 'ต่อด้วย A (use this data อ้างถึง data ใน B) → ปิดด้วย D (As a result)'],
        mustKnowRule: 'Reference Link: Noun (data in B) → this data (in A) → As a result (D)',
        essentialVocab: [{ term: 'forecasting', partOfSpeech: 'n.', meaning: 'การพยากรณ์' }, { term: 'as a result', partOfSpeech: 'adv.phr.', meaning: 'ผลที่ตามมาคือ' }],
        keyTakeaway: 'C (หัวข้อ) → B (collect data) → A (this data) → D (As a result)',
      },
      'u10-onet-2': {
        howToApproach: ['สังเกตคำขึ้นต้นคู่ "not only ... , ___ also ..."', 'คำเชื่อมคู่บังคับตายตัวคือ not only ... but also ...'],
        mustKnowRule: 'Correlative Conjunction: not only A but also B',
        essentialVocab: [{ term: 'mood', partOfSpeech: 'n.', meaning: 'อารมณ์' }, { term: 'sleep quality', partOfSpeech: 'n.phr.', meaning: 'คุณภาพการนอน' }],
        keyTakeaway: 'not only ... คู่กับ but also เสมอ',
      },
      'u10-onet-3': {
        howToApproach: ['ดูคำบอกเวลา "Last Sunday" และกริยาชุด "went..., swam..., and eating"', 'ตัวสุดท้ายต้องเป็น V.2 คู่ขนานกันคือ ate (ไม่ใช่ eating)'],
        mustKnowRule: 'Past Simple Parallelism: V.2, V.2, and V.2',
        essentialVocab: [{ term: 'seafood', partOfSpeech: 'n.(U)', meaning: 'อาหารทะเล' }, { term: 'Last Sunday', partOfSpeech: 'adv.', meaning: 'วันอาทิตย์ที่แล้ว' }],
        keyTakeaway: 'went, swam, and eating → ผิดที่ eating (ต้องเป็น ate)',
      },
    },
  },
  15: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'modals-sva',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ยิง 2 กับดัก: "Nida seldom eats junk food, ___?" กับ "Could you tell me where ___ (is the station / the station is)?" — ให้เดาข้อถูก',
          quickCheckQuestions: ['seldom เป็นบอกเล่าหรือปฏิเสธ?', 'หลัง Could you tell me where ต้องเรียงแบบคำถามหรือบอกเล่า?'],
          activityNote: 'ทดสอบความเข้าใจ 2 กับดักใหญ่ใน Question Tags & Indirect Questions',
        },
        present: {
          focusSlideHint: 'เน้น 2 สูตร: (1) Question Tags: หน้า (+) หลัง (-) / หน้า (-) หลัง (+) โดยคำกึ่งปฏิเสธ (seldom, rarely, never, hardly) นับเป็น (-) และ Let’s → shall we (2) Indirect Question: หลัง Could you tell me / Do you know + WH/if + ประธาน + กริยา (ห้ามเอา is/does มาไว้หน้าประธาน!)',
          notebookSummaryTarget: 'จดข้อยกเว้น Question Tags (seldom/Let’s/V.2→didn’t) + สูตรคำถามอ้อมสุภาพ (WH + S + V)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้เช็กขั้ว (+/-) และกริยาช่วยใน Question Tags กับการเรียง S + V ใน Indirect Questions',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 15 ใน /challenge/grammar',
              steps: ['เปิด Unit 15 แท็บฝึกทำ', 'ตรวจข้อยกเว้นและลำดับ S+V ทั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 15 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ใส่เครื่องหมาย (+) / (-) & วงลำดับ S + V',
              steps: ['เขียน (+) หรือ (-) เหนือประโยคหน้า Tag', 'ขีดเส้นใต้ S ก่อน V ใน Indirect Question'],
              deliverable: 'ใบฝึกที่มีรหัสวิเคราะห์ครบ 8 ข้อ',
            },
            notebook: {
              title: 'จดคำแยกข้อยกเว้น 5 ข้อลงสมุด',
              steps: ['จดกฎประจำข้อ 1–5 (can’t he, seldom→does she, Let’s→shall we, WH+S+V)', 'เตือนตัวเองเรื่องห้ามใช้ is/does หน้าประธานใน Indirect Question'],
              deliverable: 'สรุป 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'ตั้งคำถามยืนยัน (Question Tags) และถามข้อมูลอย่างสุภาพ (Indirect Questions) ได้ถูกโครงสร้าง',
          peerCheckPrompt: 'ตรวจคู่ว่าหลัง Could you tell me...? เรียงเป็น [WH + S + V] ไม่มี is/do/does คั่นกลาง',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U12 (Business) หรือ M3-U17 (Travelling)',
              steps: ['เข้า /challenge/worksheets/M3-U17', 'เก็บศัพท์การท่องเที่ยวเพื่อใช้แต่ง Indirect Questions'],
              resourceRef: '/challenge/worksheets/M3-U17',
              deliverable: 'คะแนนใบงาน M3-U17',
            },
            paper: {
              title: 'ใบสำรวจ Polite Tourist Survey',
              steps: ['แปลงคำถามตรง 3 ข้อ (Where is...? / What time does...? / How much does...?) เป็นคำถามอ้อมสุภาพ', 'เขียนบทสนทนายืนยันความเห็นด้วย Question Tag 2 ข้อ (รวม seldom/Let’s)'],
              deliverable: 'ใบแบบสำรวจ 5 ข้อ',
            },
            notebook: {
              title: 'แปลง 4 คำถามตรงเป็นคำถามอ้อม + แต่ง Tag 2 ข้อ',
              steps: ['แปลง Where is the bank? / How much does a ticket cost? เป็น Could you tell me...?', 'แต่งประโยค Let’s..., shall we? และคำถามที่ใช้ seldom + does... อย่างละ 1 ข้อ'],
              deliverable: 'ประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "Let’s help the teacher, ___? และ Could you tell me what time ___ (does the flight depart / the flight departs)?"',
          summaryTakeaway: 'seldom/never = ลบ (-) Tag ต้องบวก • Let’s → shall we • Indirect Question เรียงแบบบอกเล่า (WH + S + V)',
        },
      },
      tbl: {
        taskType: 'information_gap',
        focusType: 'focused',
        realWorldContext: 'การเป็นเจ้าหน้าที่ประชาสัมพันธ์ต้อนรับอาคันตุกะและนักท่องเที่ยว (Polite Tourist Desk)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์คำถามห้วนๆ ของนักท่องเที่ยว: "Where is the subway? How much does a ticket cost?" — ถามว่าถ้าจะถามผู้ใหญ่หรือพนักงานให้สุภาพขึ้นต้องเริ่มว่าอะไร',
          schemaQuestions: ['ขึ้นต้นด้วย Could you tell me... แล้วข้างหลังต้องสลับตำแหน่งคำยังไง?', 'เวลาชวนเพื่อน "Let’s go, ___?" หางเสียงคำถามใช้คำว่าอะไร?'],
          usefulLanguage: [
            { phrase: 'Could you tell me where [S + V]?', meaning: 'กรุณาบอกได้ไหมว่า...อยู่ที่ไหน?' },
            { phrase: 'Do you know what time [the flight departs]?', meaning: 'ทราบไหมว่าเที่ยวบินออกกี่โมง?' },
            { phrase: '..., isn’t it? / ..., didn’t they?', meaning: '...ใช่ไหม? (ถามยืนยัน)' },
            { phrase: 'Let’s ..., shall we?', meaning: 'พวกเรามา...กันเถอะ ดีไหม?' },
          ],
          taskFraming: 'ภารกิจ: คู่นักท่องเที่ยว–เจ้าหน้าที่สอบถาม 3 ข้อมูลเดินทางอย่างสุภาพ + ถามยืนยันสภาพอากาศ/แผนเดินทางด้วย Question Tags 2 ข้อ',
        },
        taskCycle: {
          taskGoal: 'สื่อสารสอบถามข้อมูลการเดินทางอย่างสุภาพด้วย Indirect Questions และถามย้ำเพื่อความมั่นใจด้วย Question Tags ได้ถูกต้อง',
          communicationGap: 'เจ้าหน้าที่มีตารางเวลาเที่ยวบิน ราคาตั๋ว และแผนที่สถานี ส่วนนักท่องเที่ยวต้องถามด้วยรูปสุภาพเพื่อให้ได้ข้อมูลครบ 3 อย่าง',
          outcome: 'ใบบันทึกข้อมูลนักท่องเที่ยว + บทสนทนาสั้น 4 บรรทัด',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U17 (Travelling & Tourism)',
              steps: ['เข้า /challenge/worksheets/M3-U17', 'นำศัพท์การเดินทางมาใช้ในบทสนทนาโต๊ะประชาสัมพันธ์'],
              resourceRef: '/challenge/worksheets/M3-U17',
              deliverable: 'คะแนน M3-U17',
            },
            paper: {
              title: 'ใบภารกิจ Polite Tourist Desk (ชุด A/B)',
              steps: ['A แปลงคำถาม 3 ข้อเป็น Could you tell me / Do you know แล้วถาม B', 'B ตอบข้อมูลจากตารางและ A ทวนด้วย Question Tag'],
              deliverable: 'ใบภารกิจสมบูรณ์',
            },
            notebook: {
              title: 'สมุดจดคำถามสุภาพ 3 ข้อ + Tag 2 ข้อ',
              steps: ['เขียนประโยคถามสุภาพที่เรียง S + V ถูกต้อง 3 ข้อ', 'เขียนประโยค Question Tag ที่มีคำกึ่งปฏิเสธ/Let’s 2 ข้อ'],
              deliverable: 'บันทึก 5 ข้อในสมุด',
            },
          },
          planningChecklist: ['หลัง where / what time / how much ไม่มี is / does นำหน้าประธานแล้วใช่ไหม', 'ประธานเอกพจน์หลัง what time / how much เติม -s ที่กริยา (departs / costs) แล้วหรือยัง'],
          reportFormat: 'สุ่ม 3 คู่สวมบทนักท่องเที่ยว–เจ้าหน้าที่ถามตอบหน้าชั้น',
          teacherFeedbackFocus: 'แก้ไขจุดพลาดคลาสสิก: Could you tell me where is the station? (ต้องเป็น where the station is)',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ 5: Do you know what time the flight departs? — ทำไม departs ถึงต้องเติม s (ไม่มี does มาช่วย)?', 'ดูข้อ 2: Nida seldom eats junk food — ทำไมไม่ใช้ doesn’t she?'],
          cheatSheetId: 'modals-sva',
          followUpHomework: 'ทำใบงาน M3-U3 และ M3-U19 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'คำกึ่งปฏิเสธ (seldom, never, hardly, rarely)',
            summary: 'หน้าที่มีคำกึ่งปฏิเสธนับเป็นประโยค (-) ทันที Tag ด้านหลังจึงต้องเป็น (+) และไม่มี V.ช่วยใช้ do/does/did',
            correct: 'Nida seldom eats junk food, does she?',
            wrong: 'Nida seldom eats junk food, doesn’t she?',
          },
          {
            topic: 'Let’s + V.1 → shall we?',
            summary: 'ประโยคชักชวน Let’s ใช้หางเสียงตายตัวว่า shall we? (ส่วน V.2 ใช้ didn’t)',
            correct: 'Let’s help the teacher, shall we? / Parents went..., didn’t they?',
            wrong: 'Let’s help the teacher, will you? / Parents went..., don’t they?',
          },
        ],
        examScanSteps: [
          '1. เช็กขั้วประโยคหน้า: มี not/seldom/never/hardly ไหม? (มี = ลบ → Tag บวก)',
          '2. หากริยาช่วยหน้า (can, is) หรือถ้าไม่มีกริยาช่วย ใช้ do/does/did ตาม Tense และประธาน',
          '3. เช็กข้อยกเว้น: Let’s → shall we / I am → aren’t I',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'ลำดับคำใน Indirect Questions (บอกเล่า)',
            summary: 'หลัง Could you tell me / Do you know + WH ต้องเรียงแบบบอกเล่า [S + V] ห้ามวาง is/does หน้าประธาน',
            correct: 'Could you tell me where the subway station is?',
            wrong: 'Could you tell me where is the subway station?',
          },
          {
            topic: 'ไม่ใช้ do/does แต่ผันกริยาตามประธานแทน',
            summary: 'ตัด does ออกแล้วต้องผันกริยาเติม -s (what time the flight departs / how much a ticket costs)',
            correct: 'Do you know what time the flight departs?',
            wrong: 'Do you know what time does the flight depart?',
          },
        ],
        examScanSteps: [
          '1. เห็น Could you tell me / Do you know + WH → ตัดช้อยส์ที่ขึ้นต้นด้วย is / are / do / does ทิ้งทันที',
          '2. หาลำดับ [ประธาน (คำนาม/สรรพนาม) + กริยา]',
          '3. เช็กเอกพจน์: ถ้าประธาน 1 สิ่ง (flight, ticket) กริยาต้องเติม -s (departs, costs)',
        ],
      },
    },
    questionAnalysis: {
      'u15-p1': {
        howToApproach: ['ประโยคหน้าเป็นบอกเล่า (+) มี Modal "can" และประธาน Your brother (ผู้ชาย = he)', 'Tag ด้านหลังต้องเป็นปฏิเสธ (can’t he)'],
        mustKnowRule: 'S + can + V.1, can’t + Pronoun?',
        essentialVocab: [{ term: 'fluently', partOfSpeech: 'adv.', meaning: 'อย่างคล่องแคล่ว' }, { term: 'Japanese', partOfSpeech: 'n.', meaning: 'ภาษาญี่ปุ่น' }],
        keyTakeaway: 'บอกเล่า can + Your brother → can’t he?',
      },
      'u15-p2': {
        howToApproach: ['วงคำว่า "seldom" (แทบจะไม่ = ความหมายลบ -)', 'กริยาหน้าเป็น eats (Present Simple ประธานเอกพจน์ Nida) → Tag บวกคือ does she'],
        mustKnowRule: 'seldom / rarely / never / hardly นับเป็นปฏิเสธ (-) → Tag ต้องเป็นบวก (+)',
        essentialVocab: [{ term: 'seldom', partOfSpeech: 'adv.', meaning: 'นานๆ ครั้ง / แทบจะไม่' }, { term: 'junk food', partOfSpeech: 'n.', meaning: 'อาหารขยะ' }],
        keyTakeaway: 'เห็น seldom (-) + eats → does she?',
      },
      'u15-p3': {
        howToApproach: ['สังเกตคำขึ้นต้น "Let’s" (ชักชวนพวกเราทำด้วยกัน)', 'จำข้อยกเว้นตายตัวของ Let’s คือ shall we?'],
        mustKnowRule: 'Let’s + V.1, shall we? (ข้อยกเว้นมาตรฐาน)',
        essentialVocab: [{ term: 'carry', partOfSpeech: 'v.', meaning: 'ถือ / ยก' }, { term: 'office', partOfSpeech: 'n.', meaning: 'ห้องพักครู / สำนักงาน' }],
        keyTakeaway: 'ประโยคขึ้นด้วย Let’s → ตอบ shall we? เสมอ',
      },
      'u15-p4': {
        howToApproach: ['ขึ้นต้นด้วยคำถามอ้อม "could you tell me where ___?"', 'ตัดช้อยส์ที่มี is นำหน้า (is the subway station) ออก เหลือ [S + V]'],
        mustKnowRule: 'Could you tell me + WH + Subject + Verb? (เรียงแบบประโยคบอกเล่า)',
        essentialVocab: [{ term: 'subway station', partOfSpeech: 'n.', meaning: 'สถานีรถไฟใต้ดิน' }, { term: 'excuse me', partOfSpeech: 'phr.', meaning: 'ขอโทษนะครับ/คะ (ถามทาง)' }],
        keyTakeaway: 'คำถามอ้อม: where + ประธาน + is (the subway station is)',
      },
      'u15-p5': {
        howToApproach: ['เห็น "Do you know what time ___?"', 'ตัด does ออก แล้ววางประธาน (the flight) ตามด้วยกริยาเติม -s (departs)'],
        mustKnowRule: 'Do you know + what time + S + V (เติม s ถ้า S เอกพจน์)',
        essentialVocab: [{ term: 'flight', partOfSpeech: 'n.', meaning: 'เที่ยวบิน' }, { term: 'depart', partOfSpeech: 'v.', meaning: 'ออกเดินทาง' }],
        keyTakeaway: 'Do you know what time + the flight departs (ห้ามใส่ does)',
      },
      'u15-onet1': {
        howToApproach: ['ดูประโยคหน้า "The weather is very hot..." (บอกเล่า + กริยา is)', 'Weather เป็นสิ่งของเอกพจน์ (it) → Tag ปฏิเสธคือ isn’t it'],
        mustKnowRule: 'The weather (it) + is ..., isn’t it?',
        essentialVocab: [{ term: 'humid', partOfSpeech: 'adj.', meaning: 'ชื้น (อากาศ)' }, { term: 'air-conditioned', partOfSpeech: 'adj.', meaning: 'ติดเครื่องปรับอากาศ' }],
        keyTakeaway: 'The weather is ... → isn’t it?',
      },
      'u15-onet2': {
        howToApproach: ['เห็น "Could you tell me how much ___?" (คำถามอ้อม)', 'เรียง [a ticket (S) + costs (V1+s)] สังเกตคำตอบใช้ It costs'],
        mustKnowRule: 'Could you tell me how much + S + V (ตัด does ออกแล้วเติม s ที่กริยา)',
        essentialVocab: [{ term: 'central station', partOfSpeech: 'n.', meaning: 'สถานีกลาง' }, { term: 'cost', partOfSpeech: 'v.', meaning: 'มีราคา' }],
        keyTakeaway: 'Indirect Question: how much + a ticket costs',
      },
      'u15-onet3': {
        howToApproach: ['กริยาหน้าเป็น "went" (V.2 อดีต บอกเล่า +)', 'ประธาน "Your parents" (2 คน = they) จึงใช้ didn’t they'],
        mustKnowRule: 'S + V.2 (บอกเล่า), didn’t + Pronoun?',
        essentialVocab: [{ term: 'anniversary', partOfSpeech: 'n.', meaning: 'วันครบรอบ' }, { term: 'parents', partOfSpeech: 'n.(pl.)', meaning: 'พ่อแม่' }],
        keyTakeaway: 'went (V.2) + Your parents (they) → didn’t they?',
      },
    },
  },
  20: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'parts-of-speech',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ขึ้นป้าย 2 แบบ: "Every drop counts! Turn off the tap" และ "No rain for 6 months" — ให้เดาคำศัพท์สิ่งแวดล้อม 2 คำ (conserve / drought)',
          quickCheckQuestions: ['ต่างกันอย่างไรระหว่าง reuse, reduce, recycle?', 'ถ้าฝนตกหนัก 48 ชม. ริมแม่น้ำ เสี่ยงเกิดภัยอะไร?'],
          activityNote: 'เชื่อมคำศัพท์สิ่งแวดล้อมรอบตัวกับข่าวภัยพิบัติจริง',
        },
        present: {
          focusSlideHint: 'สรุปศัพท์ 2 หมวดที่ออก O-NET ทุกปี: (1) ภัยธรรมชาติ & มลพิษ (drought, wildfire, flooding, global warming, water pollution) (2) แนวทางอนุรักษ์ 3R & ประหยัดพลังงาน (reuse, conserve, turn off, save electricity)',
          notebookSummaryTarget: 'จดตารางภัยพิบัติ 5 คำ (ลักษณะ+สาเหตุ) + กริยาอนุรักษ์ 5 คำ (conserve, reuse, reduce, recycle, turn off)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้จับคู่ "อาการ/หลักฐานในโจทย์ → คำศัพท์สิ่งแวดล้อม/ภัยพิบัติ"',
          channels: {
            system: {
              title: 'ฝึกโจทย์สิ่งแวดล้อม Unit 20 ใน /challenge/grammar',
              steps: ['เปิด Unit 20 แท็บฝึกทำ', 'ฟังเสียงอ่านคำศัพท์ภัยพิบัติและการอนุรักษ์ครบ 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 20 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดเส้นใต้หลักฐานภัยพิบัติและคำแนะนำ 8 ข้อ',
              steps: ['วงคำใบ้ (no rain 6 months, fossil fuels, Every drop counts, river bank)', 'จับคู่กับคำศัพท์เป้าหมาย'],
              deliverable: 'ใบฝึกที่มีหลักฐานครบ 8 ข้อ',
            },
            notebook: {
              title: 'สร้างคลังศัพท์ "ภัยพิบัติ vs การแก้ปัญหา" ลงสมุด',
              steps: ['แยก 2 ฝั่ง: ปัญหาสิ่งแวดล้อม (drought, flooding, pollution, global warming) vs การแก้ไข (conserve, reuse, turn off)', 'จดตัวอย่างประโยคจากข้อ 1–8'],
              deliverable: 'คลังศัพท์ 2 ฝั่งในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เลือกใช้คำศัพท์และเขียนคำเตือน/แผนอนุรักษ์สิ่งแวดล้อมและรับมือภัยพิบัติได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าใช้ Noun (pollution/drought) และ Verb (conserve/destroy/reuse) ตรงตำแหน่งประโยค',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U11 (Medical & Health) หรือ M2-U12 (Nature 2)',
              steps: ['เข้า /challenge/worksheets/M2-U12', 'ฝึกคำศัพท์ธรรมชาติและสิ่งแวดล้อมเพิ่มเติม'],
              resourceRef: '/challenge/worksheets/M2-U12',
              deliverable: 'คะแนนใบงาน M2-U12',
            },
            paper: {
              title: 'ใบภารกิจ Disaster Emergency & Eco Poster',
              steps: ['เขียนป้ายรณรงค์ประหยัดน้ำ/ไฟ 2 ข้อ (ใช้ conserve / turn off / reuse)', 'เขียนประกาศเตือนภัยพิบัติ 1 ข้อ (drought หรือ flooding) พร้อมคำแนะนำ'],
              deliverable: 'โปสเตอร์/ใบประกาศ 1 แผ่น',
            },
            notebook: {
              title: 'เขียน "3 วิธีช่วยโลกในบ้าน + 1 คำเตือนภัย" ลงสมุด',
              steps: ['แต่ง 2 ประโยคด้วย should + conserve / reuse / turn off', 'แต่ง 1 ประโยคบอกผลกระทบของ water pollution หรือ global warming'],
              deliverable: 'ประโยค 3 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "drought กับ flooding ต่างกันอย่างไร และ conserve แปลว่าอะไร?"',
          summaryTakeaway: 'no rain → drought • heavy rain/river → flooding • CO2 → global warming • ล้างขวดใช้ซ้ำ = reuse • ประหยัด/อนุรักษ์ = conserve',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'unfocused',
        realWorldContext: 'การเป็นศูนย์เตือนภัยและรณรงค์ชุมชน (Community Eco & Disaster Alert Center)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'แสดง 3 เคสฉุกเฉิน: (1) แล้ง 6 เดือน (2) ฝนถล่มริมแม่น้ำ 48 ชม. (3) โรงงานปล่อยน้ำเสีย — ถามว่าศูนย์ชุมชนจะออกประกาศเตือนและวิธีช่วยโลกอย่างไร',
          schemaQuestions: ['"น้ำทุกหยดมีค่า" บนป้ายห้องน้ำต้องการให้เราทำอะไรกับน้ำ?', 'การเอาขวดโหลมาล้างใส่น้ำตาลต่อเรียกว่า reuse หรือ recycle?'],
          usefulLanguage: [
            { phrase: 'suffer from a severe drought / flooding', meaning: 'ประสบภัยแล้งรุนแรง / น้ำท่วม' },
            { phrase: 'water pollution / global warming', meaning: 'มลพิษทางน้ำ / ภาวะโลกร้อน' },
            { phrase: 'conserve water / turn off appliances', meaning: 'อนุรักษ์น้ำ / ปิดเครื่องใช้ไฟฟ้า' },
            { phrase: 'reuse empty glass jars', meaning: 'นำขวดแก้วเปล่ากลับมาใช้ซ้ำ' },
          ],
          taskFraming: 'ภารกิจ: ทีมศูนย์เตือนภัยชุมชนเลือก 1 ภัยพิบัติ + 1 ปัญหามลพิษ เพื่อเขียนป้ายประกาศเตือนและวิธีปฏิบัติ 3 ข้อ',
        },
        taskCycle: {
          taskGoal: 'วินิจฉัยปัญหาสิ่งแวดล้อมจากข้อมูลสถานการณ์และผลิตป้ายเตือน/คำแนะนำที่ถูกต้องทั้งศัพท์และชนิดคำ',
          communicationGap: 'แต่ละทีมได้รายงานสภาพอากาศ/ปัญหาชุมชนต่างกัน ต้องสกัดสาเหตุ–ผลลัพธ์และเขียนมาตรการรับมือ',
          outcome: 'ป้ายประกาศ Eco & Disaster Alert 3 ข้อต่อทีม',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U12 / M3-U11 เสริมคำศัพท์',
              steps: ['เข้า /challenge/worksheets/M2-U12', 'ทบทวนศัพท์ธรรมชาติและผลกระทบ'],
              resourceRef: '/challenge/worksheets/M2-U12',
              deliverable: 'คะแนน M2-U12',
            },
            paper: {
              title: 'ใบประกาศ Community Eco & Disaster Alert',
              steps: ['ระบุชื่อภัยพิบัติ/ปัญหาสิ่งแวดล้อมจากคำใบ้สถานการณ์', 'เขียนป้ายรณรงค์และคำเตือน 3 ข้อด้วย conserve / reuse / turn off'],
              deliverable: 'ใบประกาศ 1 แผ่น',
            },
            notebook: {
              title: 'ร่างประกาศเตือนภัย 3 ข้อในสมุด',
              steps: ['เขียนปัญหาที่พบ (drought/flooding/pollution) 1 ประโยค', 'เขียนแนวทางแก้ไขที่นักเรียนทำได้จริง 2 ประโยค'],
              deliverable: 'บันทึกประกาศ 3 ข้อในสมุด',
            },
          },
          planningChecklist: ['แยก Noun (pollution) กับ Verb (conserve/destroy) ตรงตำแหน่งหรือยัง', 'แยกระหว่าง reuse (ใช้ซ้ำเลย) กับ recycle (แปรรูปใหม่) ถูกหรือยัง'],
          reportFormat: 'สุ่ม 3 ทีมอ่านประกาศเตือนภัยหน้าชั้นและให้เพื่อนทายว่าเป็นภัยอะไร',
          teacherFeedbackFocus: 'ชี้จุดหลอกชนิดคำ water pollution (Noun) vs pollute (Verb) และคำใบ้ป้าย O-NET',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ 4: causing severe water ___ — ทำไมต้องใช้คำนาม pollution ไม่ใช่ pollute?', 'ดูข้อ O-NET 1: Every drop counts! — คำว่า conserve กับ waste ต่างกันยังไง?'],
          cheatSheetId: 'parts-of-speech',
          followUpHomework: 'ทำใบงาน M3-U8 และ M3-U11 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'Drought (ภัยแล้ง) vs Flooding (น้ำท่วม)',
            summary: 'no rain for 6 months → drought; heavy rainfall near river bank → flooding',
            correct: 'no rain for six months → drought',
            wrong: 'no rain for six months → flooding',
          },
          {
            topic: 'Reuse vs Recycle',
            summary: 'ล้างขวดแก้วเดิมมาใช้ซ้ำโดยไม่หลอมใหม่ = reuse; นำขยะไปแปรรูปโรงงาน = recycle',
            correct: 'washes empty jars and reuses them to store sugar',
            wrong: 'washes empty jars and destroys them',
          },
        ],
        examScanSteps: [
          '1. หาคำใบ้อาการ: no rain (drought), wildfire (destroy forest), toxic chemicals in river (water pollution)',
          '2. เช็กชนิดคำที่ช่องว่างต้องการ (หลัง severe water → คำนาม pollution; หลัง should → V.1 turn off)',
          '3. เช็กประธานเอกพจน์ใน Present Simple (my mother washes and reuses)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'Conserve (อนุรักษ์/ประหยัด) vs Waste (ใช้สิ้นเปลือง)',
            summary: 'ป้าย Every drop counts! Turn off the tap tightly → ให้ conserve (สงวน/ประหยัดน้ำ)',
            correct: 'Please conserve water! / CO2 leads to global warming.',
            wrong: 'Please waste water! / CO2 leads to drought directly.',
          },
          {
            topic: 'คำใบ้พยากรณ์อากาศ O-NET',
            summary: 'Heavy rainfall 48 hrs + near river bank + move to higher ground → flooding',
            correct: 'people should beware of flooding',
            wrong: 'people should beware of wildfire',
          },
        ],
        examScanSteps: [
          '1. อ่านป้ายรณรงค์: จับคำสำคัญ (Every drop counts → water, save electricity → turn off)',
          '2. คำสำคัญทางวิทยาศาสตร์: burning fossil fuels + CO2 → global warming',
          '3. ดูคำเตือนภัยธรรมชาติ: river bank + heavy rain → flooding',
        ],
      },
    },
    questionAnalysis: {
      'u20-p1': {
        howToApproach: ['หาคำใบ้ "no rain for six months" (ฝนไม่ตกนาน 6 เดือน)', 'ภัยธรรมชาติจากการขาดฝนคือภัยแล้ง (drought)'],
        mustKnowRule: 'drought = ภัยแล้ง (ออกคู่กับ dry / no rain / shortage of water)',
        essentialVocab: [{ term: 'drought', partOfSpeech: 'n.', meaning: 'ภัยแล้ง' }, { term: 'suffer from', partOfSpeech: 'v.phr.', meaning: 'ประสบ/ได้รับผลกระทบจาก' }],
        keyTakeaway: 'ไม่มีฝน 6 เดือน → severe drought',
      },
      'u20-p2': {
        howToApproach: ['ประธานคือ Wildfires (ไฟป่า) และกรรมคือป่าไม้และที่อยู่สัตว์', 'หลัง can ใช้ V.1 ที่แปลว่าทำลาย (destroy)'],
        mustKnowRule: 'can + V.1 (destroy = ทำลาย)',
        essentialVocab: [{ term: 'wildfire', partOfSpeech: 'n.', meaning: 'ไฟป่า' }, { term: 'habitat', partOfSpeech: 'n.', meaning: 'ถิ่นที่อยู่อาศัย' }],
        keyTakeaway: 'ไฟป่าทำลายป่าไม้ → destroy',
      },
      'u20-p3': {
        howToApproach: ['ดูพฤติกรรม: ล้างขวดแก้วใบเดิมแล้วนำมาใส่น้ำตาลต่อ ("washes them and ___ them")', 'นำกลับมาใช้ซ้ำคือ reuse (ผันเติม -s ตาม washes และ my mother)'],
        mustKnowRule: 'reuse = นำกลับมาใช้ซ้ำ (รูปคู่ขนาน washes ... and reuses)',
        essentialVocab: [{ term: 'reuse', partOfSpeech: 'v.', meaning: 'นำกลับมาใช้ซ้ำ' }, { term: 'throw away', partOfSpeech: 'phr.v.', meaning: 'ทิ้ง' }],
        keyTakeaway: 'ล้างขวดเดิมมาใส่ของต่อ → reuses',
      },
      'u20-p4': {
        howToApproach: ['สารพิษจากโรงงานถูกทิ้งลงแม่น้ำ ("causing severe water ___")', 'วางหลัง severe water ต้องการคำนาม (pollution = มลพิษ)'],
        mustKnowRule: 'water pollution = มลพิษทางน้ำ (pollution ลงท้าย -tion เป็นคำนาม)',
        essentialVocab: [{ term: 'pollution', partOfSpeech: 'n.', meaning: 'มลพิษ' }, { term: 'toxic chemicals', partOfSpeech: 'n.phr.', meaning: 'สารเคมีที่เป็นพิษ' }],
        keyTakeaway: 'water + คำนาม (-tion) → water pollution',
      },
      'u20-p5': {
        howToApproach: ['เป้าหมายคือ "To save electricity" (ประหยัดไฟ) ก่อนออกจากห้อง', 'ต้องปิดแอร์และไฟ (turn off)'],
        mustKnowRule: 'turn off = ปิด (เครื่องใช้ไฟฟ้า / ก๊อกน้ำ)',
        essentialVocab: [{ term: 'turn off', partOfSpeech: 'phr.v.', meaning: 'ปิด (ไฟ/เครื่องใช้)' }, { term: 'electricity', partOfSpeech: 'n.', meaning: 'ไฟฟ้า' }],
        keyTakeaway: 'ประหยัดไฟก่อนออกจากห้อง → turn off',
      },
      'u20-onet1': {
        howToApproach: ['อ่านป้ายห้องน้ำ: "Every drop counts! Turn off the tap tightly"', 'เชิญชวนให้อนุรักษ์/ประหยัดน้ำ (conserve)'],
        mustKnowRule: 'conserve = สงวน / อนุรักษ์ / ใช้ทรัพยากรอย่างประหยัด',
        essentialVocab: [{ term: 'conserve', partOfSpeech: 'v.', meaning: 'อนุรักษ์ / ประหยัด' }, { term: 'tap', partOfSpeech: 'n.', meaning: 'ก๊อกน้ำ' }],
        keyTakeaway: 'Every drop counts! → conserve water',
      },
      'u20-onet2': {
        howToApproach: ['ดูเหตุ: เผาถ่านหิน/น้ำมัน (fossil fuels) ปล่อยก๊าซ CO2 สู่ชั้นบรรยากาศ', 'เป็นสาเหตุหลักของภาวะโลกร้อน (global warming)'],
        mustKnowRule: 'fossil fuels + CO2 → global warming (ภาวะโลกร้อน)',
        essentialVocab: [{ term: 'global warming', partOfSpeech: 'n.phr.', meaning: 'ภาวะโลกร้อน' }, { term: 'release', partOfSpeech: 'v.', meaning: 'ปล่อยออกมา' }],
        keyTakeaway: 'ปล่อย CO2 สู่บรรยากาศ → global warming',
      },
      'u20-onet3': {
        howToApproach: ['เก็บคำใบ้ 3 จุด: Heavy rainfall 48 hrs + near river bank + higher ground', 'เตือนภัยน้ำท่วม (flooding)'],
        mustKnowRule: 'heavy rainfall + river bank → flooding (น้ำท่วม)',
        essentialVocab: [{ term: 'flooding', partOfSpeech: 'n.', meaning: 'น้ำท่วม' }, { term: 'river bank', partOfSpeech: 'n.phr.', meaning: 'ริมตลิ่งแม่น้ำ' }],
        keyTakeaway: 'ฝนตกหนัก + ริมแม่น้ำ → flooding',
      },
    },
  },
  24: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'tenses',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'พูด 1 ประโยคให้เด็กส่งต่อ: "Ken: I lost my wallet yesterday" → ถามว่าถ้าอีกวันเล่าให้ครูฟัง จะเปลี่ยน lost และ yesterday เป็นคำว่าอะไร?',
          quickCheckQuestions: ['say กับ tell ต่างกันตรงไหนเมื่อมีคนฟัง (me/him)?', 'ประโยคคำถามทางอ้อม asked me where ___ ต้องเอา had ไว้หน้าหรือหลัง I?'],
          activityNote: 'เล่นเกมกระซิบแปลงคำพูด 1 ประโยคเพื่อเข้าเรื่อง Reported Speech',
        },
        present: {
          focusSlideHint: 'เน้น 3 รูปแบบ Indirect Speech: (1) บอกเล่า: said / told+กรรม + ถอย 1 Tense (V1→V2, V2→had V3, will→would) + เปลี่ยนเวลา (yesterday→the day before, next week→the following week) (2) คำสั่ง/ขอร้อง: told/advised + คน + (not) to + V.1 (3) คำถาม: asked (+คน) + if/WH + S + V(ถอย Tense)',
          notebookSummaryTarget: 'จดตารางถอย Tense 4 คู่ + ตารางเปลี่ยนเวลา 3 คำ + โครงสร้าง 3 แบบ (บอกเล่า/คำสั่ง/คำถาม)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้เช็ก 3 สเต็ป: (1) มีกรรมคนฟังหลัง told/advised ไหม (2) ถอย Tense และเปลี่ยนเวลา (3) เรียง S + V แบบบอกเล่าในคำถาม',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 24 ใน /challenge/grammar',
              steps: ['เปิด Unit 24 แท็บฝึกทำ', 'ตรวจการถอย Tense และลำดับ S+V ทั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 24 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงกริยานำ (said/told/asked/advised) & คำบอกเวลา',
              steps: ['ขีดเส้นใต้กริยานำและเช็กว่ามีกรรมไหม', 'วง yesterday / next week / previous night แล้วเขียนรูปแปลงกำกับ'],
              deliverable: 'ใบฝึกที่มีเครื่องหมายวิเคราะห์ 8 ข้อ',
            },
            notebook: {
              title: 'เขียนแปลง Direct → Indirect 5 ข้อลงสมุด',
              steps: ['เขียนลูกศรถอย Tense ของข้อ 1–5 ในสมุด', 'เน้นสีคำที่มักลืม เช่น not to talk และ where I had been'],
              deliverable: 'บันทึกการแปลง 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'ถ่ายทอดคำพูดบอกเล่า คำสั่ง/คำแนะนำ และคำถามเป็นคำพูดทางอ้อม (Reported Speech) ได้ครบทั้ง 3 แบบ',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าไม่ใช้ said me (ต้อง told me), คำสั่งห้ามใช้ not to + V.1, และคำถามเรียง S + V',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U7 (Prepositions) หรือ M3-U16',
              steps: ['เข้า /challenge/worksheets/M3-U7', 'ทบทวนคำบุพบทและกริยาระดับ ม.3'],
              resourceRef: '/challenge/worksheets/M3-U7',
              deliverable: 'คะแนนใบงาน M3-U7',
            },
            paper: {
              title: 'ใบภารกิจ Telephone Message Relay',
              steps: ['อ่านข้อความ Direct Speech 3 ใบ (1 บอกเล่า, 1 คำสั่งหมอ/ครู, 1 คำถาม)', 'เขียนโน้ตฝากต่อเป็น Reported Speech ให้ถูกต้อง'],
              deliverable: 'ใบฝากข้อความ 3 ข้อ',
            },
            notebook: {
              title: 'แปลงคำพูด 3 แบบของเพื่อนลงสมุด',
              steps: ['1. บอกเล่า (My friend said that... ถอย Tense)', '2. คำแนะนำ (The doctor advised me to...)', '3. คำถาม (He/She asked me if / where...)'],
              deliverable: 'ข้อความ 3 แบบในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "yesterday กับ next week เมื่อเล่าแบบ Reported Speech เปลี่ยนเป็นคำว่าอะไร?"',
          summaryTakeaway: 'said (ไม่มีคนฟัง) vs told+คน • คำสั่ง: told/advised + คน + (not) to V.1 • คำถาม: asked + if/WH + S + V(ถอย Tense)',
        },
      },
      tbl: {
        taskType: 'information_gap',
        focusType: 'focused',
        realWorldContext: 'การส่งต่อข้อความทางโทรศัพท์ให้เพื่อน/ผู้ปกครอง (Telephone Message Relay)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'จำลองสถานการณ์: คุณรับโทรศัพท์แทนเพื่อน มี 3 ข้อความ (หมอสั่งให้ดื่มน้ำ / แม่ถามว่าเมื่อคืนไปไหน / เพื่อนบอกจะส่งงานสัปดาห์หน้า) — คุณจะจดโน้ตเล่าต่อให้เพื่อนฟังยังไง?',
          schemaQuestions: ['หมอพูดว่า "Drink more water." พอเราไปเล่าต่อให้เพื่อนฟังขึ้นต้นว่า The doctor advised you ___?', 'คำถามแม่ "Where were you last night?" พอเล่าต่อต้องเรียงคำว่า where ยังไง?'],
          usefulLanguage: [
            { phrase: 'said that + S + V(ถอย Tense)', meaning: 'พูดว่า...' },
            { phrase: 'told/advised [someone] (not) to + V.1', meaning: 'บอก/แนะนำให้...ทำ (หรือไม่ให้ทำ)' },
            { phrase: 'asked [me] if / WH + S + V(ถอย Tense)', meaning: 'ถามว่า...หรือไม่ / ...อย่างไร' },
            { phrase: 'the day before / the following week', meaning: 'วันก่อนหน้านั้น / สัปดาห์ถัดไป' },
          ],
          taskFraming: 'ภารกิจ: จับคู่เล่นเกมส่งต่อข้อความ (A อ่านประโยคตรง 3 แบบ → B จด Message Relay Card เป็น Reported Speech แล้วสลับบท)',
        },
        taskCycle: {
          taskGoal: 'รับฟังและส่งต่อข้อความทั้ง 3 รูปแบบเป็น Reported Speech ได้ครบถ้วนโดยถอย Tense เปลี่ยนสรรพนาม และเรียงลำดับ S+V ถูกต้อง',
          communicationGap: 'ฝ่าย B ไม่เห็นข้อความต้นฉบับของฝ่าย A ต้องฟังและแปลงเป็นคำพูดทางอ้อมให้ถูกต้องก่อนส่งมอบ',
          outcome: 'ใบบันทึก Message Relay 3 ข้อที่ผ่านการเทียบกับต้นฉบับ',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U7 และ M3-U16 ในระบบ',
              steps: ['เข้า /challenge/worksheets/M3-U16', 'ทบทวนคำศัพท์อาชีพผู้พูดในข้อความ'],
              resourceRef: '/challenge/worksheets/M3-U16',
              deliverable: 'คะแนน M3-U16',
            },
            paper: {
              title: 'ใบภารกิจ Message Relay (ชุด A/B)',
              steps: ['A อ่านการ์ด Direct Speech 3 ข้อให้ B ฟัง', 'B เขียนแปลงลงใน Message Card แล้วสลับฝั่ง'],
              deliverable: 'Message Card ครบ 6 ข้อ',
            },
            notebook: {
              title: 'บันทึก Message Relay 3 แบบในสมุด',
              steps: ['เขียนข้อความที่เพื่อนพูด (Direct) ฝั่งซ้าย และข้อความที่ส่งต่อ (Reported) ฝั่งขวา', 'วงคำที่เปลี่ยนรูป (Tense / Pronoun / Time)'],
              deliverable: 'ตารางเปรียบเทียบในสมุด',
            },
          },
          planningChecklist: ['เช็กคำถามว่าเรียง [if/WH + ประธาน + กริยา] ไม่มี did/was นำหน้าประธานแล้วหรือยัง', 'เช็กคำสั่งปฏิเสธใช้ not to + V.1 (ไม่ใช่ to not หรือ don’t)'],
          reportFormat: 'สุ่ม 3 คู่อ่าน Message ที่ส่งต่อได้หน้าชั้นเทียบกับข้อความต้นฉบับ',
          teacherFeedbackFocus: 'แก้จุดพลาดฮิต: asked me where had I been (ต้อง I had been) และ don’t talk → not to talk',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ 4: lost (V.2) ถอยเป็น had lost — แล้วถ้าข้อความเดิมเป็น will ต้องถอยเป็นอะไร (ข้อ O-NET 3)?', 'ดูข้อ 2: ทำไมประโยคห้ามใช้ not to talk (not วางหน้า to)?'],
          cheatSheetId: 'tenses',
          followUpHomework: 'ทำใบงาน M3-U11 และทวน Unit 24 ใน /challenge/grammar',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'say vs tell และ การถอย Tense',
            summary: 'ไม่มีกรรมคนฟังใช้ said (that); มีกรรมคนฟังใช้ told + คน + (that) พร้อมถอย V1→V2, V2→had+V3, will→would',
            correct: 'Ploy said that she was tired. / Ken had lost his wallet the day before.',
            wrong: 'Ploy told that she is tired. / Ken lost his wallet yesterday.',
          },
          {
            topic: 'ประโยคคำสั่ง/คำแนะนำ (told / advised)',
            summary: 'told/advised + กรรม + to V.1; ถ้าเป็นประโยคห้าม วาง not หน้า to (not to + V.1)',
            correct: 'The teacher told the students not to talk.',
            wrong: 'The teacher told the students to not talk / don’t talk.',
          },
        ],
        examScanSteps: [
          '1. ดูหน้าช่องว่ามีกรรมคนฟังไหม (said + that vs told/advised + คน)',
          '2. ถ้าเป็นคำสั่ง/ขอร้อง/แนะนำ → มองหา [คน + (not) to + V.1]',
          '3. ถ้ากริยานำเป็นอดีต (said/told) ให้ถอย Tense และเปลี่ยนเวลา (yesterday → the day before, next week → the following week)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'คำถามทางอ้อม (Yes/No → if/whether | WH → WH + S + V)',
            summary: 'หลัง if หรือ WH-Word ต้องเรียงแบบบอกเล่า (S + V ถอย Tense) ห้ามมี did/was/could วางหน้าประธาน',
            correct: 'asked me where I had been / asked how he could get',
            wrong: 'asked me where had I been / asked how could he get',
          },
          {
            topic: 'เปลี่ยนคำบอกเวลาในคำพูดทางอ้อม',
            summary: 'yesterday → the day before / the previous day; next week → the following week; tomorrow → the next day',
            correct: 'she would finish ... the following week',
            wrong: 'she will finish ... the following week',
          },
        ],
        examScanSteps: [
          '1. เห็น asked (+ คน) ให้ดูว่าเป็นคำถาม Yes/No (ใส่ if/whether) หรือ WH (คงคำ WH)',
          '2. ตัดช้อยส์ที่วางกริยาช่วย (would/could/had/did) ไว้หน้าประธานทิ้งทันที',
          '3. เช็กถอย Tense ให้สอดคล้องกับ asked / told และคำบอกเวลาท้ายประโยค',
        ],
      },
    },
    questionAnalysis: {
      'u24-p1': {
        howToApproach: ['ช่องแรกตามด้วย that ทันที (ไม่มีกรรมคนฟัง) → ใช้ said', 'เมื่อกริยานำเป็นอดีต (said) กริยาในประโยคตามต้องถอยเป็นอดีต (was)'],
        mustKnowRule: 'S + said + that + S + V(ถอย Tense: am/is → was)',
        essentialVocab: [{ term: 'sports day', partOfSpeech: 'n.phr.', meaning: 'วันกีฬาสี' }, { term: 'tired', partOfSpeech: 'adj.', meaning: 'เหนื่อย' }],
        keyTakeaway: 'ไม่มีคนรับฟังใช้ said • ถอย Tense เป็น was',
      },
      'u24-p2': {
        howToApproach: ['บริบทครูห้ามนักเรียนคุยกันระหว่างสอบ (คำสั่งปฏิเสธ)', 'ใช้โครงสร้าง told + Object + not to + V.1'],
        mustKnowRule: 'tell/ask + someone + not to + V.1 (not วางหน้า to)',
        essentialVocab: [{ term: 'examination', partOfSpeech: 'n.', meaning: 'การสอบ' }, { term: 'during', partOfSpeech: 'prep.', meaning: 'ในระหว่าง' }],
        keyTakeaway: 'สั่งห้ามใน Reported Speech → not to + V.1 (not to talk)',
      },
      'u24-p3': {
        howToApproach: ['เป็นคำถาม Yes/No ("Will you go...?") จึงเชื่อมด้วย if', 'เรียง [if + ประธาน (I) + กริยาถอย Tense (would go)] คู่กับ the next day'],
        mustKnowRule: 'asked + someone + if + S + would + V.1',
        essentialVocab: [{ term: 'the next day', partOfSpeech: 'adv.phr.', meaning: 'วันถัดไป (มาจาก tomorrow)' }, { term: 'party', partOfSpeech: 'n.', meaning: 'งานเลี้ยง' }],
        keyTakeaway: 'คำถาม Yes/No ทางอ้อม → if + I + would go',
      },
      'u24-p4': {
        howToApproach: ['ประโยคเดิมมี "lost" (V.2) และ "yesterday"', 'ใน Reported Speech: V.2 ถอยเป็น had + V.3 (had lost) และ yesterday เปลี่ยนเป็น the day before'],
        mustKnowRule: 'Past Simple (V.2) → had + V.3 และ yesterday → the day before',
        essentialVocab: [{ term: 'the day before', partOfSpeech: 'adv.phr.', meaning: 'วันก่อนหน้านั้น (มาจาก yesterday)' }, { term: 'wallet', partOfSpeech: 'n.', meaning: 'กระเป๋าสตางค์' }],
        keyTakeaway: 'V.2 ถอยเป็น had + V.3 • yesterday → the day before',
      },
      'u24-p5': {
        howToApproach: ['WH-Question ทางอ้อม ("How can I get...?")', 'ต้องเรียงแบบบอกเล่า: how + ประธาน (he) + กริยาถอยจาก can เป็น could get'],
        mustKnowRule: 'asked + someone + WH + S + could + V.1 (ไม่วาง could หน้าประธาน)',
        essentialVocab: [{ term: 'Grand Palace', partOfSpeech: 'n.', meaning: 'พระบรมมหาราชวัง' }, { term: 'police officer', partOfSpeech: 'n.', meaning: 'เจ้าหน้าที่ตำรวจ' }],
        keyTakeaway: 'how + he + could get (เรียง S ก่อนกริยาและถอย can→could)',
      },
      'u24-o1': {
        howToApproach: ['หลัง where ต้องเรียงแบบบอกเล่า (I มาก่อนกริยา)', 'เห็น "the previous night" (มาจาก last night) จึงถอยเป็น Past Perfect (had been)'],
        mustKnowRule: 'asked me where + S + had + V.3 (the previous night)',
        essentialVocab: [{ term: 'the previous night', partOfSpeech: 'adv.phr.', meaning: 'คืนก่อนหน้านั้น' }, { term: 'where', partOfSpeech: 'conj.', meaning: 'ที่ไหน' }],
        keyTakeaway: 'where + I had been (เรียงประธานขึ้นก่อนและใช้ had+V.3)',
      },
      'u24-o2': {
        howToApproach: ['เห็นโครงสร้าง "advised the patient ___" (แนะนำคนไข้ให้...)', 'กริยากลุ่ม advise/tell/ask + กรรม ต้องตามด้วย to + V.1'],
        mustKnowRule: 'advise + someone + to + V.1 (แนะนำให้ทำ...)',
        essentialVocab: [{ term: 'advise', partOfSpeech: 'v.', meaning: 'แนะนำ' }, { term: 'patient', partOfSpeech: 'n.', meaning: 'ผู้ป่วย / คนไข้' }],
        keyTakeaway: 'advised + คน + to + V.1 → to drink',
      },
      'u24-o3': {
        howToApproach: ['กริยานำเป็นอดีต "told" และท้ายประโยคมี "the following week" (มาจาก next week)', 'ดังนั้น will ในคำพูดเดิมต้องถอยรูปเป็น would'],
        mustKnowRule: 'will + next week → would + the following week',
        essentialVocab: [{ term: 'the following week', partOfSpeech: 'adv.phr.', meaning: 'สัปดาห์ถัดไป' }, { term: 'by herself', partOfSpeech: 'phr.', meaning: 'ด้วยตัวเธอเอง' }],
        keyTakeaway: 'told + the following week → ถอย will เป็น would',
      },
    },
  },
  25: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'prepositions-collocations',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'โชว์ 2 คำถาม: "คนอังกฤษเรียก lift / flat แล้วคนอเมริกันเรียกอะไร?" และ "ถ้าไปกินข้าวที่อเมริกาต้องให้ทิปไหม?"',
          quickCheckQuestions: ['Halloween กับ Thanksgiving ตรงกับเทศกาลไหน และกินอะไรเป็นสัญลักษณ์?', 'พบชาวต่างชาติครั้งแรก ควรคุยเรื่องอากาศหรืองาน/เงินเดือน?'],
          activityNote: 'กระตุ้นความรู้รอบตัวด้านภาษาและวัฒนธรรม (สาระที่ 2 หลักสูตรแกนกลางฯ)',
        },
        present: {
          focusSlideHint: 'เน้น 3 แกนสาระที่ 2: (1) เทศกาลตะวันตก & เทียบเทศกาลไทย (Thanksgiving/roast turkey, Halloween Oct 31, ลอยกระทง↔เทศกาลโคมไฟ) (2) มารยาทสากล (Small talk เรื่องอากาศ, ทิป 15–20% ในสหรัฐฯ) (3) คลังศัพท์ UK vs US (lift/elevator, flat/apartment, autumn/fall, underground/subway, cinema/movie theater)',
          notebookSummaryTarget: 'จดตาราง UK vs US 6 คู่ฮิต + เทศกาลสำคัญ 3 วัน + กฎมารยาทสากล 2 ข้อ',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้เชื่อมโยง "คำใบ้เทศกาล/มารยาท/คู่ศัพท์ UK-US"',
          channels: {
            system: {
              title: 'ฝึกโจทย์วัฒนธรรม Unit 25 ใน /challenge/grammar',
              steps: ['เปิด Unit 25 แท็บฝึกทำ', 'ทบทวนคำศัพท์ UK vs US และมารยาทสากลครบ 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 25 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดจับคู่ UK ↔ US & คำใบ้เทศกาล',
              steps: ['จับคู่คำศัพท์อังกฤษ–อเมริกันในใบฝึก 8 ข้อ', 'วงคำใบ้เทศกาล (roast turkey, Oct 31st, lanterns)'],
              deliverable: 'ใบฝึกที่มีรหัสจับคู่ครบ 8 ข้อ',
            },
            notebook: {
              title: 'วาดตารางเปรียบเทียบ UK vs US และเทศกาลในสมุด',
              steps: ['ตีตาราง 2 คอลัมน์ UK vs US 5 คู่สำคัญ', 'บันทึกความเหมือนทางวัฒนธรรม (ลอยกระทง vs Lantern Festival)'],
              deliverable: 'ตารางวัฒนธรรมในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เปรียบเทียบวัฒนธรรมไทย–สากล ปฏิบัติตามมารยาทข้ามวัฒนธรรม และแปลสลับศัพท์ UK–US ได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าแปลศัพท์ UK–US ตรงคู่ (lift=elevator, flat=apartment, subway=underground) และเลือกหัวข้อ Small talk สุภาพ',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U18 (The Home) หรือ M2-U14 (Places in a Town)',
              steps: ['เข้า /challenge/worksheets/M3-U18', 'เปรียบเทียบคำศัพท์สถานที่และบ้านเรือน'],
              resourceRef: '/challenge/worksheets/M3-U18',
              deliverable: 'คะแนนใบงาน M3-U18',
            },
            paper: {
              title: 'ใบภารกิจ Cross-Cultural Travel Survival Guide',
              steps: ['ช่วยนักท่องเที่ยว 3 สถานการณ์ (เลือก Small Talk สุภาพ, คำนวณทิปร้านอาหารสหรัฐฯ, แปลงประโยค US เป็น UK)', 'เขียนเทียบ 1 เทศกาลไทยกับต่างชาติ'],
              deliverable: 'คู่มือท่องเที่ยว 1 แผ่น',
            },
            notebook: {
              title: 'เขียน "คู่มือเตรียมตัวไปลอนดอน vs นิวยอร์ก" 4 ข้อในสมุด',
              steps: ['เขียนแปลงประโยคจากอเมริกันเป็นอังกฤษ 2 ประโยค', 'เขียนข้อแนะนำมารยาท (Small talk / Tipping) 2 ข้อ'],
              deliverable: 'คู่มือ 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "fall (US) ในภาษาอังกฤษแบบอังกฤษ (UK) เรียกว่าอะไร และคุยครั้งแรกเรื่องอะไรสุภาพสุด?"',
          summaryTakeaway: 'UK↔US: lift/elevator, flat/apartment, autumn/fall, underground/subway, cinema/movie theater • Small talk ใช้เรื่องอากาศ',
        },
      },
      tbl: {
        taskType: 'comparing',
        focusType: 'unfocused',
        realWorldContext: 'การจัดทำคู่มือเอาตัวรอดข้ามวัฒนธรรมสำหรับนักเรียนแลกเปลี่ยน (Exchange Student Etiquette Guide)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ตั้งสถานการณ์: เพื่อนกำลังจะไปแลกเปลี่ยนที่ลอนดอนกับนิวยอร์ก แต่ไม่รู้ว่าพูด subway ที่ลอนดอนอาจงง และไม่รู้ว่าควรคุยเรื่องเงินเดือนหรือทิปในอเมริกายังไง',
          schemaQuestions: ['เจอฝรั่งครั้งแรกถามอายุหรือเงินเดือนได้ไหม?', 'ลอยกระทงของไทยคล้ายกับเทศกาลโคมไฟของไต้หวัน/จีนตรงไหน?'],
          usefulLanguage: [
            { phrase: 'lift ↔ elevator / flat ↔ apartment', meaning: 'ลิฟต์ / อพาร์ตเมนต์ (UK ↔ US)' },
            { phrase: 'underground ↔ subway / cinema ↔ movie theater', meaning: 'รถไฟใต้ดิน / โรงหนัง (UK ↔ US)' },
            { phrase: 'autumn ↔ fall', meaning: 'ฤดูใบไม้ร่วง (UK ↔ US)' },
            { phrase: 'Leave a 15% tip / Small talk about weather', meaning: 'ให้ทิป 15% / คุยเรื่องดินฟ้าอากาศ' },
          ],
          taskFraming: 'ภารกิจ: ทีมที่ปรึกษานักเรียนแลกเปลี่ยนสร้าง Mini Etiquette Guide (1. คู่มือศัพท์ UK–US 2. กฎมารยาทการคุยและกินข้าว 3. เทียบเทศกาลไทย–สากล)',
        },
        taskCycle: {
          taskGoal: 'เปรียบเทียบความต่างทางคำศัพท์ (UK vs US) และมารยาท/เทศกาลข้ามวัฒนธรรมเพื่อสื่อสารอย่างเหมาะสมในบริบทสากล',
          communicationGap: 'สมาชิกถือข้อมูลประเทศอังกฤษ สหรัฐฯ และเทศกาลเอเชียคนละส่วน ต้องนำมาเทียบจุดเหมือน–จุดต่างเป็นคู่มือเดียว',
          outcome: 'แผ่นคู่มือ Exchange Student Guide 3 หัวข้อ',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U18 / M3-U9 และทวน Unit 25 ใน /challenge/grammar',
              steps: ['ทำแบบฝึก M3-U18 ในระบบ', 'เช็กความแม่นเรื่องวัฒนธรรมใน /challenge/grammar'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน M3-U18 และ Unit 25',
            },
            paper: {
              title: 'ใบภารกิจ Exchange Student Guide',
              steps: ['กรอกตารางเทียบศัพท์ UK vs US 5 คู่', 'เลือกมารยาทที่ถูกต้องในร้านอาหารสหรัฐฯ และเทียบประเพณีลอยกระทงกับเทศกาลโคมไฟ'],
              deliverable: 'ใบคู่มือ 1 แผ่น',
            },
            notebook: {
              title: 'สมุดเปรียบเทียบ 3 มิติวัฒนธรรม',
              steps: ['1. แปลงประโยค US เป็น UK 2 ประโยค', '2. กฎมารยาท Small talk + ทิป 2 ข้อ 3. จุดร่วมเทศกาลไทย–สากล 1 ข้อ'],
              deliverable: 'บันทึก 3 มิติในสมุด',
            },
          },
          planningChecklist: ['จับคู่คำ UK และ US ไม่สลับฝั่งแล้วใช่ไหม', 'แยกหัวข้อ Small talk ที่สุภาพ (weather) ออกจากหัวข้อส่วนตัว (age/salary) แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 กลุ่มนำเสนอ "1 ข้อห้ามและ 1 คำแนะนำสำคัญ" สำหรับเพื่อนที่จะไปต่างประเทศ',
          teacherFeedbackFocus: 'ย้ำแนวข้อสอบสาระที่ 2 (ต 2.1 / ต 2.2) ที่มักออกคู่ศัพท์ UK vs US และเหตุผลเปรียบเทียบเทศกาล',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ O-NET 3: ทำไม subway กับ movie theater ถึงแปลตรงกับ underground และ cinema?', 'ดูข้อ O-NET 2: อะไรคือจุดร่วมหลักระหว่าง Loy Krathong กับ Lantern Festival?'],
          cheatSheetId: 'prepositions-collocations',
          followUpHomework: 'ทำใบงาน M2-U14 และ M3-U9 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'คู่ศัพท์ UK vs US ออกสอบบ่อย',
            summary: 'UK: lift, flat, autumn, underground, cinema | US: elevator, apartment, fall, subway, movie theater',
            correct: 'British: lift / flat / autumn ↔ American: elevator / apartment / fall',
            wrong: 'British: elevator / fall ↔ American: lift / autumn',
          },
          {
            topic: 'หัวข้อ Small Talk ที่สุภาพเมื่อพบกันครั้งแรก',
            summary: 'คุยเรื่องอากาศ/สถานที่ (weather) สุภาพที่สุด; หลีกเลี่ยงถามอายุ เงินเดือน น้ำหนัก สถานภาพสมรส',
            correct: 'The weather is really nice today, isn’t it?',
            wrong: 'How much money do you earn a month?',
          },
        ],
        examScanSteps: [
          '1. ดูคำใบ้เทศกาล: roast turkey (Thanksgiving), Oct 31st / Trick or treat (Halloween)',
          '2. ข้อ UK vs US: จำ 5 คู่ทองคำให้แม่น (lift/elevator, flat/apartment, autumn/fall, underground/subway, cinema/movie theater)',
          '3. ข้อ Small Talk: ตัดคำถามส่วนตัว (age/salary/married) ทิ้งทันที',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'มารยาทการรับประทานอาหารในสหรัฐฯ (Tipping)',
            summary: 'ในร้านอาหารบริการเต็มรูปแบบที่สหรัฐฯ นิยมให้ทิป 15–20% สำหรับการบริการที่ดี',
            correct: 'Leave a 15% tip for good service when paying the bill.',
            wrong: 'Refuse to leave any tip because service is always free.',
          },
          {
            topic: 'เปรียบเทียบประเพณีไทย–สากล (ต 2.2)',
            summary: 'Loy Krathong (ไทย) กับ Lantern Festival (ไต้หวัน) ต่างใช้แสงไฟ/โคมไฟขอขมาและอธิษฐานสิ่งดีๆ',
            correct: 'use lights and lanterns to pay respect and make wishes',
            wrong: 'celebrate by throwing snowballs at each other',
          },
        ],
        examScanSteps: [
          '1. ดูประเทศในโจทย์ (USA → ทิป 15%, Thanksgiving)',
          '2. ข้อเปรียบเทียบเทศกาลไทย–ต่างชาติ ให้หา "กิจกรรมร่วมกัน" (แสงไฟ/ความกตัญญู/ปีใหม่)',
          '3. เช็กทิศทางการแปลงคำศัพท์ว่าโจทย์ถามจาก US→UK หรือ UK→US',
        ],
      },
    },
    questionAnalysis: {
      'u25-p1': {
        howToApproach: ['หาคำสำคัญ: "In the United States", "roast turkey", "give thanks"', 'ตรงกับเทศกาลวันขอบคุณพระเจ้า (Thanksgiving Day)'],
        mustKnowRule: 'Thanksgiving Day (พฤหัสบดีที่ 4 ของ พ.ย. ในสหรัฐฯ) มีสัญลักษณ์คือไก่งวงอบ',
        essentialVocab: [{ term: 'Thanksgiving Day', partOfSpeech: 'n.', meaning: 'วันขอบคุณพระเจ้า' }, { term: 'roast turkey', partOfSpeech: 'n.phr.', meaning: 'ไก่งวงอบ' }],
        keyTakeaway: 'US + roast turkey → Thanksgiving Day',
      },
      'u25-p2': {
        howToApproach: ['ถามหาหัวข้อสนทนาแรกพบ (Small talk) ที่สุภาพที่สุดสำหรับชาวตะวันตก', 'หลีกเลี่ยงเรื่องเงินเดือน อายุ น้ำหนัก และเลือกคุยเรื่องดินฟ้าอากาศ'],
        mustKnowRule: 'Small talk มารยาทสากล: คุยเรื่องอากาศ (weather) ปลอดภัยและสุภาพที่สุด',
        essentialVocab: [{ term: 'small talk', partOfSpeech: 'n.phr.', meaning: 'การพูดคุยทักทายทั่วไป' }, { term: 'polite', partOfSpeech: 'adj.', meaning: 'สุภาพ' }],
        keyTakeaway: 'พบครั้งแรกถามเรื่องอากาศ (The weather is nice today, isn’t it?)',
      },
      'u25-p3': {
        howToApproach: ['โจทย์ให้คำแบบอังกฤษมาคือ "lift" (ลิฟต์) และ "flat" (ห้องชุด)', 'แปลงเป็นคำแบบอเมริกันคือ elevator และ apartment'],
        mustKnowRule: 'UK lift / flat = US elevator / apartment',
        essentialVocab: [{ term: 'elevator', partOfSpeech: 'n.(US)', meaning: 'ลิฟต์' }, { term: 'apartment', partOfSpeech: 'n.(US)', meaning: 'ห้องชุด / อพาร์ตเมนต์' }],
        keyTakeaway: 'lift/flat (UK) → elevator/apartment (US)',
      },
      'u25-p4': {
        howToApproach: ['สังเกตวันที่ "October 31st" และประโยค "Trick or treat"', 'ตรงกับเทศกาลฮาโลวีน (Halloween)'],
        mustKnowRule: 'Halloween ตรงกับวันที่ 31 ตุลาคม มีการแต่งชุดแฟนซีและขอขนม',
        essentialVocab: [{ term: 'costume', partOfSpeech: 'n.', meaning: 'ชุดแต่งกายแฟนซี' }, { term: 'Trick or treat', partOfSpeech: 'idiom', meaning: 'จะให้ขนมหรือจะให้หลอก' }],
        keyTakeaway: '31 ต.ค. + Trick or treat → Halloween',
      },
      'u25-p5': {
        howToApproach: ['โจทย์ถามว่า "fall" (ฤดูใบไม้ร่วงแบบอเมริกัน) ในอังกฤษเรียกว่าอะไร', 'คำแบบ British English คือ autumn'],
        mustKnowRule: 'fall (US) = autumn (UK) = ฤดูใบไม้ร่วง',
        essentialVocab: [{ term: 'autumn', partOfSpeech: 'n.(UK)', meaning: 'ฤดูใบไม้ร่วง' }, { term: 'season', partOfSpeech: 'n.', meaning: 'ฤดูกาล' }],
        keyTakeaway: 'fall (US) ↔ autumn (UK)',
      },
      'u25-o1': {
        howToApproach: ['ถามธรรมเนียมการกินข้าวนอกบ้านที่สหรัฐอเมริกา (dining etiquette in the USA)', 'ธรรมเนียมสำคัญคือการให้ทิป 15–20% เมื่อจ่ายบิล'],
        mustKnowRule: 'วัฒนธรรมร้านอาหารในสหรัฐฯ: นิยมให้ทิปประมาณ 15–20%',
        essentialVocab: [{ term: 'etiquette', partOfSpeech: 'n.', meaning: 'มารยาททางสังคม' }, { term: 'tip', partOfSpeech: 'n./v.', meaning: 'เงินรางวัลตอบแทนบริการ (ทิป)' }],
        keyTakeaway: 'ร้านอาหารใน USA → Leave a 15% tip',
      },
      'u25-o2': {
        howToApproach: ['เปรียบเทียบ Loy Krathong (ไทย) กับ Lantern Festival (ไต้หวัน)', 'จุดร่วมคือการใช้แสงไฟ/โคมไฟเพื่อแสดงความเคารพและขอพร'],
        mustKnowRule: 'ต 2.2 เปรียบเทียบประเพณี: กระทงและโคมไฟใช้แสงไฟอธิษฐาน/ขอขมาเหมือนกัน',
        essentialVocab: [{ term: 'lantern', partOfSpeech: 'n.', meaning: 'โคมไฟ' }, { term: 'pay respect', partOfSpeech: 'v.phr.', meaning: 'แสดงความเคารพ' }],
        keyTakeaway: 'จุดร่วมลอยกระทง–โคมไฟ → use lights and lanterns to pay respect and make wishes',
      },
      'u25-o3': {
        howToApproach: ['แปลงคำอเมริกัน "subway" และ "movie theater" ให้เป็นคำอังกฤษ (UK)', 'subway → underground (หรือ tube), movie theater → cinema'],
        mustKnowRule: 'US subway / movie theater = UK underground / cinema',
        essentialVocab: [{ term: 'underground', partOfSpeech: 'n.(UK)', meaning: 'รถไฟใต้ดิน' }, { term: 'cinema', partOfSpeech: 'n.(UK)', meaning: 'โรงภาพยนตร์' }],
        keyTakeaway: 'subway/movie theater (US) → underground/cinema (UK)',
      },
    },
  },
};
