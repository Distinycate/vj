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

export const DUAL_MODE_M2: Record<number, UnitEnrichmentEntry> = {
  2: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'parts-of-speech',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ขึ้น 1 คำ 4 รูป: "safe / safely / safety / save" แล้วชี้ประโยค "We need a ___ place" ให้ทายคำที่เหมาะโดยไม่ต้องแปลทั้งประโยค',
          quickCheckQuestions: [
            'หลัง a / an / the + ___ + คำนาม ต้องใส่คำชนิดใด?',
            'หลังคำว่า worked (กริยาแท้) และ after felt (Linking Verb) ใช้คำชนิดเดียวกันไหม?',
          ],
          activityNote: 'ให้นักเรียนทายตำแหน่งคำ 2 ข้อภายใน 60 วินาที',
        },
        present: {
          focusSlideHint: 'เน้นการดู "หน้า–หลังช่องว่าง" (a/an/the + Adj + N, Be/Linking Verb + Adj, V + Adv) และแยกคำบอกปริมาณนับได้ vs นับไม่ได้ (many/few vs much/little)',
          notebookSummaryTarget: 'จดผัง 4 ตำแหน่งคำ (N/V/Adj/Adv) + ตาราง Suffix ฮิต + a little vs a few',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้เด็กปิดช้อยส์ก่อนแล้วบอกให้ได้ว่าช่องว่างต้องการ N / V / Adj / Adv',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 2 ใน /challenge/grammar',
              steps: ['เปิด Unit 2 แท็บฝึกทำ', 'เทียบตาราง Parts of Speech ในใบสรุปแกรมม่าข้างกาย'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 2 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงคำหน้า–หลังช่องว่าง 8 ข้อ',
              steps: ['วงคำหน้า-หลังช่องว่าง (เช่น worked ___, felt ___, a ___ social value)', 'เขียนตัวอักษร N / Adj / Adv กำกับเหนือช่องว่างก่อนเลือก'],
              deliverable: 'ใบฝึกที่มีรหัสชนิดคำครบ 8 ข้อ',
            },
            notebook: {
              title: 'จดคำวิเคราะห์ตำแหน่งคำ 5 ข้อลงสมุด',
              steps: ['เขียนหน้า–หลังช่องว่างของข้อ 1–5', 'ระบุว่า Suffix ไหนช่วยตัดสิน (เช่น -ly, -tion, -ed)'],
              deliverable: 'บันทึกวิเคราะห์ 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เลือกและแต่งประโยคโดยวาง Noun / Adjective / Adverb และคำบอกปริมาณถูกตำแหน่งโดยไม่สับสน -ed/-ing',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าไม่มี Adverb ตามหลัง felt/became และใช้ a little กับนามนับไม่ได้',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U3 (Missing Adjectives)',
              steps: ['เข้า /challenge/worksheets/M2-U3', 'ฝึกเติม Adjective ให้ถูกตำแหน่งในบริบท'],
              resourceRef: '/challenge/worksheets/M2-U3',
              deliverable: 'คะแนนใบงาน M2-U3',
            },
            paper: {
              title: 'ใบภารกิจ Blank Slot Surgeon',
              steps: ['อ่านย่อหน้าข่าวสั้นที่เว้น 6 ช่อง', 'เขียนระบุชนิดคำที่หายไปพร้อมเลือกคำจาก Word Family มาเติม'],
              deliverable: 'ใบงานข่าวสั้นที่เติมสมบูรณ์',
            },
            notebook: {
              title: 'สร้าง Word Family 2 ชุด + แต่งประโยค 4 ข้อ',
              steps: ['แตกคำจาก care และ excite เป็น N / V / Adj / Adv ลงสมุด', 'แต่งประโยค 4 ข้อโดยใช้ Adj หลัง is/felt, Adv หลัง V และ a little / a few'],
              deliverable: 'ผัง Word Family และประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "The teacher felt ___ (irritated / irritating) เพราะอะไร และ time ใช้ a little หรือ a few?"',
          summaryTakeaway: 'ดูหน้า–หลังช่องว่างก่อนแปล • Linking Verb + Adj • time นับไม่ได้ใช้ a little',
        },
      },
      tbl: {
        taskType: 'listing_sorting',
        focusType: 'focused',
        realWorldContext: 'การเป็นนักข่าว/บรรณาธิการซ่อมข่าวสั้นที่ถูกคำขาดหายไป 6 ตำแหน่ง (Blank Slot Surgeon)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์ข่าวกู้ภัยที่มีช่องว่าง 4 ช่องแต่ยังไม่มีช้อยส์ให้ดู แล้วถามว่าเรารู้ได้ไหมว่าแต่ละช่องเป็น คำนาม / กริยา / คุณศัพท์ / กริยาวิเศษณ์',
          schemaQuestions: ['คำว่า Air ___ causes diseases ช่องว่างน่าจะแปลว่าอะไรและเป็นคำชนิดไหน?', 'หลังคำว่า worked น่าจะเติมคำบอกอาการลงท้ายด้วยอะไร?'],
          usefulLanguage: [
            { phrase: 'a/an + Adj + Noun', meaning: 'คุณศัพท์วางหน้าคำนาม' },
            { phrase: 'Verb + Adverb (-ly)', meaning: 'กริยาวิเศษณ์ขยายกริยาแท้' },
            { phrase: 'felt / became + Adj (-ed)', meaning: 'รู้สึก... (Linking Verb + Adj)' },
            { phrase: 'a little + N(U) / a few + N(pl.)', meaning: 'เล็กน้อย (นับไม่ได้ vs นับได้)' },
          ],
          taskFraming: 'ภารกิจ: คู่บรรณาธิการช่วยกัน "วินิจฉัยชนิดคำที่หายไป" จากข่าว 6 ช่องก่อนดูตัวเลือกจริง แล้วรายงานเหตุผล',
        },
        taskCycle: {
          taskGoal: 'วินิจฉัยตำแหน่งคำและคำบอกปริมาณในบทความสั้นได้ถูกต้องจากบริบทหน้า–หลังช่องว่าง',
          communicationGap: 'ต่างฝ่ายได้รับตาราง Word Family คนละชุด ต้องแลกเปลี่ยนคำที่ลงรูปถูกต้องใส่ในข่าว',
          outcome: 'ข่าวสั้นที่ซ่อมสมบูรณ์ 1 ชิ้นพร้อมเหตุผลระบุชนิดคำ',
          channels: {
            system: {
              title: 'ฝึกเติม Adjective ต่อใน M2-U3',
              steps: ['เข้า /challenge/worksheets/M2-U3', 'ทำแบบฝึกทบทวนตำแหน่ง Adjective'],
              resourceRef: '/challenge/worksheets/M2-U3',
              deliverable: 'คะแนน M2-U3',
            },
            paper: {
              title: 'ใบข่าว Blank Slot Surgeon (6 ช่อง)',
              steps: ['เขียนป้าย N / Adj / Adv / Quantifier เหนือช่องว่างทั้ง 6 จุด', 'จับคู่คำจาก Word Bank ใส่ให้ตรงตำแหน่ง'],
              deliverable: 'ใบข่าวที่ซ่อมสมบูรณ์',
            },
            notebook: {
              title: 'ตารางวินิจฉัยชนิดคำ 6 ช่องในสมุด',
              steps: ['ลอกเฉพาะคำหน้า–หลังช่องว่าง 6 ช่องลงสมุด', 'เติมคำตอบและวง Suffix ที่ใช้ตัดสิน'],
              deliverable: 'ตารางวิเคราะห์ 6 ช่องในสมุด',
            },
          },
          planningChecklist: ['เช็กตำแหน่งหลัง felt/was ว่าเป็น Adj ไม่ใช่ Adv', 'เช็ก a little ใช้กับนามนับไม่ได้ (time/money) แล้วหรือยัง'],
          reportFormat: 'สุ่ม 3 คู่อ่านคำตอบและบอก "คำข้างหน้า-ข้างหลัง" ที่ใช้ชี้ขาด',
          teacherFeedbackFocus: 'ชี้ตัวลวง Adv หน้าคำนาม และ -ed (คนรู้สึก) vs -ing (สิ่งเร้าน่า...)',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า particularly ___ หลัง was — ทำไมช่องว่างยังต้องเป็น Adj (severe) ทั้งที่มี -ly อยู่ข้างหน้า?', 'ทำไม a safe creative space ถึงเรียง safe ไว้หน้า creative?'],
          cheatSheetId: 'parts-of-speech',
          followUpHomework: 'ทำใบงาน M2-U4 (Choose the Word) และ M2-U5 (Careers 1) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'ขยายกริยาแท้ vs ตามหลัง Linking Verb',
            summary: 'worked (กริยาแท้) + Adverb (-ly); felt (Linking Verb) + Adjective (-ed ความรู้สึก)',
            correct: 'worked tirelessly / felt irritated',
            wrong: 'worked tireless / felt irritatingly',
          },
          {
            topic: 'คำนามประสม & ตำแหน่งหน้ากริยา',
            summary: 'ตำแหน่งประธานหน้ากริยา (Air ___ causes) ต้องลงท้ายด้วยคำนาม (pollution)',
            correct: 'Air pollution causes lung diseases.',
            wrong: 'Air pollute causes lung diseases.',
          },
        ],
        examScanSteps: [
          '1. ดูหน้า–หลังช่องว่างทันที: หลัง a/an/the หน้าคำนาม → Adj; หลัง V แท้ → Adv (-ly)',
          '2. ถ้ามี Adv (-ly) อยู่หน้าช่องว่างหลัง is/was (was particularly ___) ให้เลือก Adj',
          '3. แยก Linking Verb (feel, seem, look, become) ต้องตามด้วย Adj ไม่ใช่ Adv',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'a little / much vs a few / many',
            summary: 'time, money, water นับไม่ได้ใช้ a little / much; books, friends นับได้พหูพจน์ใช้ a few / many',
            correct: 'We only have a little time left.',
            wrong: 'We only have a few time left.',
          },
          {
            topic: 'เรียง Noun Phrase หลัง a/an',
            summary: 'หลัง a/an ต้องวาง Adjective ไว้หน้าคำนามหลักเสมอ (a safe creative space)',
            correct: 'provides a safe creative space',
            wrong: 'provides a space safe creative',
          },
        ],
        examScanSteps: [
          '1. ดูคำนามหลังช่องว่าง: ไม่มี s (นับไม่ได้) → ตัด many/few ทิ้ง',
          '2. ดูความหมาย: a little = พอมีบ้าง vs little = แทบไม่เหลือ',
          '3. เช็กท้ายวลีหลัง a/an ต้องปิดจบด้วย Noun หลัก',
        ],
      },
    },
    questionAnalysis: {
      'u2-p1': {
        howToApproach: ['สังเกตคำหน้าช่องว่างคือกริยาแท้ "worked"', 'ขยายกริยาว่าทำงานอย่างไม่รู้จักเหน็ดเหนื่อยต้องใช้ Adverb (-ly)'],
        mustKnowRule: 'Verb + Adverb (-ly) = ทำกริยาอย่าง...',
        essentialVocab: [{ term: 'tirelessly', partOfSpeech: 'adv.', meaning: 'อย่างไม่รู้จักเหน็ดเหนื่อย' }, { term: 'rescue team', partOfSpeech: 'n.', meaning: 'ทีมกู้ภัย' }],
        keyTakeaway: 'ขยายกริยา worked → เลือก Adverb ลงท้าย -ly (tirelessly)',
      },
      'u2-p2': {
        howToApproach: ['ช่องว่างอยู่หน้ากริยาแท้ "causes" จึงเป็นตำแหน่งประธาน', 'Air + คำนาม (pollution = มลพิษทางอากาศ)'],
        mustKnowRule: 'Noun + Noun (Air pollution) ทำหน้าที่เป็นประธานหน้ากริยา',
        essentialVocab: [{ term: 'pollution', partOfSpeech: 'n.', meaning: 'มลพิษ' }, { term: 'disease', partOfSpeech: 'n.', meaning: 'โรคภัยไข้เจ็บ' }],
        keyTakeaway: 'ตำแหน่งประธานหน้า causes + Suffix -tion = pollution',
      },
      'u2-p3': {
        howToApproach: ['หน้าช่องว่างคือ Linking Verb "felt" (รู้สึก)', 'ประธานคือ "The teacher" (คนรู้สึกหงุดหงิด) จึงใช้ Adjective ลงท้าย -ed'],
        mustKnowRule: 'Linking Verb (feel/look/seem) + Adj (-ed สำหรับคนรู้สึก / -ing สำหรับสิ่งเร้า)',
        essentialVocab: [{ term: 'irritated', partOfSpeech: 'adj.', meaning: 'รู้สึกรำคาญ/หงุดหงิด' }, { term: 'loudly', partOfSpeech: 'adv.', meaning: 'เสียงดัง' }],
        keyTakeaway: 'คนรู้สึก (The teacher felt) → ใช้ -ed (irritated)',
      },
      'u2-p4': {
        howToApproach: ['ดูคำนามหลังช่องว่าง: "time" (เวลา — ไม่มี s เป็นนามนับไม่ได้)', 'ตัด many / a few ออก เหลือคำบอกปริมาณสำหรับนามนับไม่ได้'],
        mustKnowRule: 'a little + Uncountable Noun (time, money, water) = มีเวลาเหลืออยู่นิดหน่อย',
        essentialVocab: [{ term: 'depart', partOfSpeech: 'v.', meaning: 'ออกเดินทาง' }, { term: 'hurry up', partOfSpeech: 'phr.v.', meaning: 'รีบหน่อย' }],
        keyTakeaway: 'time นับไม่ได้ → ใช้ a little (ไม่ใช่ a few)',
      },
      'u2-p5': {
        howToApproach: ['สังเกต "an ___ social value" (หลัง an และหน้ากลุ่มคำนาม)', 'เลือก Adjective ที่ขึ้นต้นด้วยเสียงสระ อ และความหมายตรงบริบท (essential)'],
        mustKnowRule: 'an + Adjective + Noun (คำคุณศัพท์ขยายนามและตรงเสียงสระ)',
        essentialVocab: [{ term: 'essential', partOfSpeech: 'adj.', meaning: 'สำคัญอย่างยิ่ง / จำเป็น' }, { term: 'punctuality', partOfSpeech: 'n.', meaning: 'การตรงต่อเวลา' }],
        keyTakeaway: 'หลัง an หน้า social value → essential (จำเป็น/สำคัญ)',
      },
      'u2-onet1': {
        howToApproach: ['เห็นโครงสร้าง "was particularly ___"', 'Adverb (particularly) มาขยาย Adjective ที่วางหลัง was'],
        mustKnowRule: 'be + Adverb (-ly) + Adjective (Adverb ขยาย Adjective ด้านหลัง)',
        essentialVocab: [{ term: 'severe', partOfSpeech: 'adj.', meaning: 'รุนแรง / สาหัส' }, { term: 'outbreak', partOfSpeech: 'n.', meaning: 'การระบาด' }],
        keyTakeaway: 'หลัง was + particularly ต้องตามด้วย Adjective (severe)',
      },
      'u2-onet2': {
        howToApproach: ['หลัง Article "a" และหน้าคำว่า "for teenagers"', 'ต้องเรียงเป็น Adjective + Adjective + Noun หลัก (space) ปิดท้าย'],
        mustKnowRule: 'a/an + Opinion Adj (safe) + Purpose/Type Adj (creative) + Noun (space)',
        essentialVocab: [{ term: 'creative', partOfSpeech: 'adj.', meaning: 'สร้างสรรค์' }, { term: 'community center', partOfSpeech: 'n.', meaning: 'ศูนย์ชุมชน' }],
        keyTakeaway: 'a + safe + creative + space (ปิดท้ายด้วยคำนาม)',
      },
      'u2-onet3': {
        howToApproach: ['หลังช่องว่างเป็นคำนามพหูพจน์ "results" (ผลลัพธ์)', 'ตำแหน่งหน้าคำนามต้องการ Adjective (devastating = ที่ก่อให้เกิดความเสียหายร้ายแรง)'],
        mustKnowRule: 'Participle Adjective (-ing) หน้าคำนาม: devastating results',
        essentialVocab: [{ term: 'devastating', partOfSpeech: 'adj.', meaning: 'ทำลายล้าง / ร้ายแรง' }, { term: 'lead to', partOfSpeech: 'v.phr.', meaning: 'นำไปสู่' }],
        keyTakeaway: 'หน้าคำนาม results → ใช้ Adjective (devastating)',
      },
    },
  },
  4: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'tenses',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ขึ้น 2 ประโยค: "I lived here in 2018" vs "I ___ here since 2018" — ถามว่าต่างกันตรงไหนที่ทำให้กริยาเปลี่ยนรูป?',
          quickCheckQuestions: ['since / for / over the past few months เป็นสัญญาณของ Tense ไหน?', 'หลัง must / should / had better / would rather กริยาต้องเป็นช่องไหน?'],
          activityNote: 'สุ่ม 2 คนตอบเร็วๆ พร้อมสรุปคำว่า "อดีตถึงปัจจุบัน = have/has + V.3"',
        },
        present: {
          focusSlideHint: 'ย้ำ 2 กฎทอง: Present Perfect (have/has + V.3 ใช้กับ since/for/yet/over the past...) และหลัง Modals รวมทั้ง would rather / had better ต้องตามด้วย V.1 ไม่ผัน',
          notebookSummaryTarget: 'จดคำสัญญาณ Present Perfect 5 คำ + กลุ่ม Modal พิเศษ (had better / would rather + V.1)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้วงคำสัญญาณ Perfect หรือวง Modal หน้าช่องว่างก่อนตัดช้อยส์',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 4 ใน /challenge/grammar',
              steps: ['เปิด Unit 4 แท็บฝึกทำ', 'เทียบกับใบสรุป Modal Verbs & 12 Tenses'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 4 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงคำสัญญาณและ Modal หน้าช่องว่าง',
              steps: ['วง since 2018, yet, Over the past few months', 'ขีดเส้นใต้ would rather, had better, must not'],
              deliverable: 'ใบฝึกที่มีเครื่องหมายครบ 8 ข้อ',
            },
            notebook: {
              title: 'แยก 2 หมวดคำตอบลงสมุด',
              steps: ['แบ่งฝั่งซ้าย: Perfect Clues (have/has + V.3)', 'แบ่งฝั่งขวา: Modal + V.1 ไม่ผัน'],
              deliverable: 'สรุปวิเคราะห์ 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'วางแผนกิจกรรมกลุ่มโดยใช้ Future, Present Perfect (สิ่งที่ทำแล้ว/ยังไม่ทำ) และ Modals ได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าหลัง had better / would rather ไม่มี to และไม่มี V.2/-ing',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U10 (Clothes) หรือ M2-U11 (Nature 1)',
              steps: ['เข้า /challenge/worksheets/M2-U10', 'ฝึกคำศัพท์เสื้อผ้าและกริยาในบริบท'],
              resourceRef: '/challenge/worksheets/M2-U10',
              deliverable: 'คะแนนใบงาน M2-U10',
            },
            paper: {
              title: 'ใบวางแผน School Camp Checklist',
              steps: ['กรอกรายการเตรียมเข้าค่าย 4 ช่อง (ทำเสร็จแล้ว/ยังไม่เสร็จ yet/จะทำ/กฎห้าม must not)', 'เขียนคำแนะนำเพื่อนด้วย had better'],
              deliverable: 'ตาราง Checklist ค่าย 1 แผ่น',
            },
            notebook: {
              title: 'เขียน 4 ประโยค "แผนสุดสัปดาห์และกฎห้องเรียน"',
              steps: ['แต่งประโยค Present Perfect (since/yet) 2 ข้อ', 'แต่งประโยค had better / would rather / must not 2 ข้อ'],
              deliverable: 'ประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "หลัง had better และ would rather ต้องใส่ to ไหม? และ yet วางตรงไหน?"',
          summaryTakeaway: 'since/for/yet/over the past → have/has + V.3 • had better / would rather / Modals → V.1 ไม่ผัน (ห้ามมี to)',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'focused',
        realWorldContext: 'การเตรียมแผนค่ายอาสา/ทัศนศึกษา 1 วัน (School Camp Preparation)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์ตารางเตรียมค่ายที่มีทั้งงานที่ทำเสร็จแล้ว งานที่ยังไม่ได้ทำ และกฎอุทยานแห่งชาติ (ห้ามให้อาหารสัตว์/ต้องพกร่ม)',
          schemaQuestions: ['ถ้าอยากบอกว่าเตรียมอาหารเสร็จแล้วหรือยัง ใช้คำว่าอะไร?', 'ถ้าเตือนเพื่อนว่าพกร่มไปดีกว่า ใช้สำนวนไหน?'],
          usefulLanguage: [
            { phrase: 'Have you ... yet? / have already + V.3', meaning: 'ทำเสร็จแล้วหรือยัง? / ทำแล้ว' },
            { phrase: 'since / over the past few months', meaning: 'ตั้งแต่ / ตลอดช่วงไม่กี่เดือนมานี้' },
            { phrase: 'had better + V.1 / must not + V.1', meaning: 'ควรจะทำ...ดีกว่า / ห้ามทำ...' },
            { phrase: 'would rather + V.1', meaning: 'อยากจะ...มากกว่า' },
          ],
          taskFraming: 'ภารกิจ: คณะกรรมการค่ายสรุปรายการที่ทำแล้ว-ค้างอยู่ พร้อมกฎความปลอดภัย 4 ข้อสำหรับเพื่อนร่วมทริป',
        },
        taskCycle: {
          taskGoal: 'ตกลงแผนเตรียมค่ายร่วมกันและเขียนสรุปสถานะงาน + คำแนะนำด้วย Perfect และ Modals',
          communicationGap: 'สมาชิกแต่ละคนถือข้อมูลสิ่งที่เตรียมแล้วคนละส่วน ต้องถาม-ตอบ Have you ... yet? เพื่ออัปเดตรายการรวม',
          outcome: 'ใบ Checklist ค่าย 4 หัวข้อและคำประกาศหน้าชั้น',
          channels: {
            system: {
              title: 'เสริมศัพท์สิ่งแวดล้อมสำหรับค่ายใน M2-U11',
              steps: ['เข้า /challenge/worksheets/M2-U11', 'เลือกคำศัพท์ธรรมชาติไปใส่ในกฎอุทยาน'],
              resourceRef: '/challenge/worksheets/M2-U11',
              deliverable: 'คะแนน M2-U11',
            },
            paper: {
              title: 'ใบวางแผน Camp Prep Checklist',
              steps: ['ถามเพื่อนด้วย Have you ... yet? แล้วติ๊กสถานะ', 'เขียนกฎอุทยาน 2 ข้อ (must/must not) และคำแนะนำอากาศ 1 ข้อ (had better)'],
              deliverable: 'Checklist ค่ายสมบูรณ์',
            },
            notebook: {
              title: 'สมุดบันทึกสถานะค่าย 4 ข้อ',
              steps: ['เขียนสิ่งที่ทำแล้วตั้งแต่เดือนก่อน (since/have + V.3)', 'เขียนคำเตือนและคำเลือกของกลุ่ม (had better / would rather)'],
              deliverable: 'บันทึก 4 ประโยคในสมุด',
            },
          },
          planningChecklist: ['หลัง must not / had better / would rather เป็น V.1 ล้วนไม่มี to แล้วใช่ไหม', 'ประโยค since/yet ใช้ have/has + V.3 ครบคู่แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 กลุ่มประกาศ Checklist และกฎเหล็กของค่ายหน้าชั้น',
          teacherFeedbackFocus: 'แก้คำผิดฮิต เช่น had better to go, would rather staying, และลืม has/have หน้า V.3',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า Over the past few months — ทำไมข้อ O-NET ถึงใช้ have learned ไม่ใช่ learned เฉยๆ?', 'had better มีคำว่า had อยู่ข้างหน้า แต่แปลว่าอดีตหรือไม่?'],
          cheatSheetId: 'tenses',
          followUpHomework: 'ทำใบงาน M2-U19 (Nature & Environment 3) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'Past Simple (in 2018) vs Present Perfect (since 2018)',
            summary: 'in + ปีเก่า = จบในอดีต (V.2); since + ปีเก่า = ต่อเนื่องถึงปัจจุบัน (have/has + V.3)',
            correct: 'My family has lived here since 2018.',
            wrong: 'My family lived here since 2018.',
          },
          {
            topic: 'already vs yet',
            summary: 'yet วางท้ายประโยคคำถามและปฏิเสธใน Present Perfect (Have you ... yet?)',
            correct: 'Have you finished your project yet?',
            wrong: 'Have you finished your project already? (เมื่อถามทั่วไป)',
          },
        ],
        examScanSteps: [
          '1. มองหาคำสัญญาณ: since, for, yet, already, just, Over the past...',
          '2. เช็กประธานเอกพจน์ (has + V.3) vs พหูพจน์ (have + V.3)',
          '3. ถ้ามีจุดจบในอดีตชัดเจน (last year, ago) กลับไปใช้ V.2',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'had better / would rather + V.1 (ห้ามมี to)',
            summary: 'ทั้ง 2 สำนวนทำหน้าที่เหมือน Modal Verb จึงต้องตามด้วย V.1 ไม่ผันทันที',
            correct: 'You had better take an umbrella. / I would rather stay.',
            wrong: 'You had better to take an umbrella. / I would rather to stay.',
          },
          {
            topic: 'must not (ห้ามทำ) vs do not have to (ไม่จำเป็นต้องทำ)',
            summary: 'เรื่องผิดกฎหมาย/กฎความปลอดภัย ใช้ must not เท่านั้น',
            correct: 'Visitors must not feed wild animals.',
            wrong: 'Visitors do not have to feed wild animals.',
          },
        ],
        examScanSteps: [
          '1. เห็น had better / would rather / must / should → ตามด้วย V.1 ทันที (ตัด to V.1, V.ing, V.2 ทิ้ง)',
          '2. ดูความหมาย: ผิดกฎหมาย/อันตราย → must / must not',
          '3. สถานการณ์แนะนำเร่งด่วน (ปวดฟัน/ฝนจะตก) → had better',
        ],
      },
    },
    questionAnalysis: {
      'u4-p1': {
        howToApproach: ['วงคำสัญญาณท้ายประโยค "since 2018"', 'My family เป็นเอกพจน์ (ครอบครัวเดียว) จึงใช้ has lived'],
        mustKnowRule: 'since + จุดเริ่มต้นอดีต → Present Perfect (have/has + V.3)',
        essentialVocab: [{ term: 'neighborhood', partOfSpeech: 'n.', meaning: 'ย่านที่อยู่อาศัย / ละแวกบ้าน' }, { term: 'since', partOfSpeech: 'prep./conj.', meaning: 'ตั้งแต่' }],
        keyTakeaway: 'เจอ since + ปีอดีต → has/have + V.3 (has lived)',
      },
      'u4-p2': {
        howToApproach: ['อ่านประโยคต่อมา: "strictly against the law" (ผิดกฎหมายอย่างร้ายแรง)', 'เลือก Modal แสดงข้อห้ามเด็ดขาดคือ must not'],
        mustKnowRule: 'must not + V.1 = ห้ามทำเด็ดขาด (ฝ่าฝืนกฎ/กฎหมาย)',
        essentialVocab: [{ term: 'strictly', partOfSpeech: 'adv.', meaning: 'อย่างเคร่งครัด' }, { term: 'against the law', partOfSpeech: 'phr.', meaning: 'ผิดกฎหมาย' }],
        keyTakeaway: 'ผิดกฎหมาย / ห้ามเด็ดขาด → must not',
      },
      'u4-p3': {
        howToApproach: ['เห็นโครงสร้าง "would rather ___" หน้าช่องว่าง', 'จำกฎหลัง would rather ต้องตามด้วย V.1 รูปเดิมทันที (ไม่มี to)'],
        mustKnowRule: 'would rather + V.1 (Bare Infinitive) = อยากจะ...มากกว่า',
        essentialVocab: [{ term: 'under the weather', partOfSpeech: 'idiom', meaning: 'รู้สึกไม่สบาย / ป่วยเล็กน้อย' }, { term: 'would rather', partOfSpeech: 'mod.', meaning: 'อยากจะ...มากกว่า' }],
        keyTakeaway: 'หลัง would rather ใช้ V.1 ล้วน (stay) ห้ามใส่ to หรือ -ing',
      },
      'u4-p4': {
        howToApproach: ['สังเกตโครงสร้าง "You had better ___"', 'ตัดช้อยส์ที่มี to / -ing / V.2 ทิ้ง เหลือ V.1 รูปเดิม (take)'],
        mustKnowRule: 'had better + V.1 = ควรจะ...ดีกว่า (ไม่ใส่ to)',
        essentialVocab: [{ term: 'had better', partOfSpeech: 'mod.', meaning: 'ควรจะ... (แนะนำแกมเตือน)' }, { term: 'umbrella', partOfSpeech: 'n.', meaning: 'ร่ม' }],
        keyTakeaway: 'หลัง had better ใช้ V.1 ล้วน (take)',
      },
      'u4-p5': {
        howToApproach: ['ประโยคเป็นคำถาม Present Perfect ("Have you finished...?")', 'ช่องว่างอยู่ท้ายประโยคคำถามเพื่อถามว่า "หรือยัง?"'],
        mustKnowRule: 'yet วางท้ายประโยคคำถามและปฏิเสธใน Present Perfect',
        essentialVocab: [{ term: 'deadline', partOfSpeech: 'n.', meaning: 'กำหนดส่ง / เส้นตาย' }, { term: 'yet', partOfSpeech: 'adv.', meaning: 'หรือยัง / ยังเลย' }],
        keyTakeaway: 'ท้ายคำถาม Have you + V.3 ...? → ตอบ yet',
      },
      'u4-onet1': {
        howToApproach: ['สังเกตวลีขึ้นต้น "Over the past few months" (ตลอดหลายเดือนที่ผ่านมาจนถึงตอนนี้)', 'ประธาน the students (พหูพจน์) จึงใช้ have learned'],
        mustKnowRule: 'Over the past / In the last + ช่วงเวลา → Present Perfect (have/has + V.3)',
        essentialVocab: [{ term: 'over the past...', partOfSpeech: 'prep.phr.', meaning: 'ตลอดช่วง...ที่ผ่านมา' }, { term: 'digital skills', partOfSpeech: 'n.phr.', meaning: 'ทักษะดิจิทัล' }],
        keyTakeaway: 'Over the past few months = ต่อเนื่องถึงปัจจุบัน → have learned',
      },
      'u4-onet2': {
        howToApproach: ['Pam ปวดฟันมากจนนอนไม่หลับ (สถานการณ์เร่งด่วน)', 'ลิซ่าแนะนำว่าควรรีบไปหาหมอฟัน ใช้ had better'],
        mustKnowRule: 'had better + V.1 ใช้ให้คำแนะนำสำคัญหรือเร่งด่วน',
        essentialVocab: [{ term: 'toothache', partOfSpeech: 'n.', meaning: 'อาการปวดฟัน' }, { term: 'dentist', partOfSpeech: 'n.', meaning: 'ทันตแพทย์' }],
        keyTakeaway: 'แนะนำเร่งด่วน (ปวดฟันหนัก) + V.1 (go) → had better',
      },
      'u4-onet3': {
        howToApproach: ['บริบทบนเครื่องบิน: รัดเข็มขัดนิรภัยตอนเครื่องขึ้นและลง', 'เป็นข้อบังคับด้านความปลอดภัยจึงใช้ must'],
        mustKnowRule: 'must + V.1 = ต้องทำ (ข้อบังคับ/กฎความปลอดภัย)',
        essentialVocab: [{ term: 'fasten', partOfSpeech: 'v.', meaning: 'รัด / คาด (เข็มขัด)' }, { term: 'take off / land', partOfSpeech: 'v.', meaning: 'ขึ้นบิน / ลงจอด' }],
        keyTakeaway: 'กฎความปลอดภัยบนเครื่องบิน → must',
      },
    },
  },
  5: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'gerund-infinitive',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'เขียนประโยค: "I look forward to ___ (see / seeing) you" และ "The bridge ___ (building / built) 50 years ago is strong" — ให้ทาย 2 ข้อนี้ก่อนเรียน',
          quickCheckQuestions: ['หลัง to ทำไมข้อแรกถึงอาจใช้ V.ing?', 'ประโยคที่มี is อยู่แล้ว ช่องกลางเป็นกริยาแท้ได้ไหม?'],
          activityNote: 'จุดประเด็นตัวหลอก 2 จุดที่เด็ก ม.ต้นพลาดบ่อยที่สุด',
        },
        present: {
          focusSlideHint: 'เน้น 3 เรื่อง: (1) สำนวน to + V.ing (look forward to, be used to) และ mind + V.ing (2) Participle ขยายนาม (V.ing ทำเอง vs V.3 ถูกทำ) เมื่อประโยคมีกริยาแท้แล้ว (3) Phrasal Verbs ฮิต (put off, find out, result in)',
          notebookSummaryTarget: 'จดรายชื่อ V + V.ing ฮิต + สูตรดู "กริยาแท้ตัวจริง" เพื่อแยก V.ing vs V.3 + 5 กริยาวลี',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้หา "กริยาแท้ของประโยค" ก่อนในข้อ Participle และดูความหมายในข้อ Phrasal Verb',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 5 ใน /challenge/grammar',
              steps: ['เปิด Unit 5 แท็บฝึกทำ', 'เทียบกับใบสรุป Gerund vs Infinitive ข้างกาย'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 5 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงกริยาแท้ของประโยค & ขีดสำนวน to + V.ing',
              steps: ['วงกริยาแท้ในข้อ Participle (is still strong / received)', 'ขีดเส้นใต้ look forward to / Would you mind / for students ___'],
              deliverable: 'ใบฝึกที่มีเครื่องหมายครบ 8 ข้อ',
            },
            notebook: {
              title: 'จดคำแยก Gerund / Participle / Phrasal Verb 5 ข้อ',
              steps: ['แยก 3 กลุ่มในสมุดตามข้อ 1–5', 'จดความหมาย put off, find out, result in'],
              deliverable: 'สรุป 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'ใช้ Gerund, Infinitive, Reduced Participle และ Phrasal Verbs เขียนบรรยายสถานที่และแผนการได้อย่างแม่นยำ',
          peerCheckPrompt: 'ตรวจสมุดเพื่อนว่าหลัง look forward to / mind ใช้ V.ing และสะพาน/หนังที่ถูกสร้างใช้ V.3',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U14 (Places in a Town) หรือ M3-U2 (Verbs)',
              steps: ['เข้า /challenge/worksheets/M2-U14', 'ทำแบบฝึกคำกริยาและสถานที่'],
              resourceRef: '/challenge/worksheets/M2-U14',
              deliverable: 'คะแนนใบงาน M2-U14',
            },
            paper: {
              title: 'ใบข่าวสั้น & ป้ายประชาสัมพันธ์เมือง',
              steps: ['เติมประโยคข่าวที่รวมกริยาวลี (put off / find out / result in) 3 ข้อ', 'เขียนบรรยายสถานที่สำคัญด้วย [สถานที่ + V.3 + by...] 2 ข้อ'],
              deliverable: 'ใบข่าวเมือง 1 แผ่น',
            },
            notebook: {
              title: 'เขียน 4 ประโยค "ความฝันและสิ่งที่ตั้งตารอ"',
              steps: ['แต่งประโยคใช้ I’m looking forward to + V.ing และ Would you mind + V.ing?', 'แต่งประโยคใช้ built/released (V.3 ขยายนาม) 1 ข้อ + put off / find out 1 ข้อ'],
              deliverable: 'ประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "put off แปลว่าอะไร และทำไม The bridge built by villagers ถึงใช้ built ไม่ใช่ building?"',
          summaryTakeaway: 'mind / look forward to → V.ing • ประโยคมี V แท้แล้ว สิ่งของถูกกระทำ → V.3 • put off = เลื่อน',
        },
      },
      tbl: {
        taskType: 'sharing_experience',
        focusType: 'focused',
        realWorldContext: 'การทำใบปลิวแนะนำสถานที่ในเมืองและกิจกรรมสุดสัปดาห์ (Town Guide & Event Notice)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์ใบปลิวคอนเสิร์ตที่ถูกเลื่อนเพราะพายุ + สะพานเก่าแก่ของชุมชน แล้วถามว่าจะเขียนบอกนักท่องเที่ยวให้กระชับอย่างไร',
          schemaQuestions: ['เวลาบอกว่า "ตั้งตารอไปงานนี้" พูดเป็นภาษาอังกฤษว่าอย่างไร?', 'ถ้าคอนเสิร์ตต้องเลื่อนออกไปเพราะฝนตก ใช้คำว่าอะไร?'],
          usefulLanguage: [
            { phrase: 'looking forward to + V.ing', meaning: 'ตั้งตารอคอย...' },
            { phrase: 'Would you mind + V.ing?', meaning: 'จะรังเกียจไหมถ้า...?' },
            { phrase: 'put off / find out / result in', meaning: 'เลื่อน / ค้นหาคำตอบ / ส่งผลให้เกิด' },
            { phrase: 'built by ... / released last month', meaning: 'ที่ถูกสร้างโดย... / ที่ปล่อยออกเมื่อเดือนก่อน' },
          ],
          taskFraming: 'ภารกิจ: คู่นักออกแบบทำ Town Mini-Guide 1 ชิ้น (แนะนำ 1 สถานที่ประวัติศาสตร์ + 1 อีเวนต์ที่รอคอย + 1 กฎมารยาท)',
        },
        taskCycle: {
          taskGoal: 'ผลิตข้อความแนะนำสถานที่และประกาศอีเวนต์ที่ใช้ V.ing, to+V.1, V.3 ขยายนาม และ Phrasal Verbs ได้เป็นธรรมชาติ',
          communicationGap: 'แต่ละคนถือข้อมูลสถานที่/อีเวนต์ในเมืองคนละใบ ต้องแลกเปลี่ยนแล้วคัดเลือก 1 ชุดลงใน Guide เดียวกัน',
          outcome: 'ใบแนะนำ Town Mini-Guide 3–4 ประโยคและนำเสนอหน้าชั้น',
          channels: {
            system: {
              title: 'เก็บศัพท์สถานที่เมืองจาก M2-U14',
              steps: ['เข้า /challenge/worksheets/M2-U14', 'นำศัพท์สถานที่มาเขียนใน Town Guide'],
              resourceRef: '/challenge/worksheets/M2-U14',
              deliverable: 'คะแนน M2-U14',
            },
            paper: {
              title: 'แผ่นพับ Town Mini-Guide (พับครึ่ง A4)',
              steps: ['เขียนแนะนำ 1 สถานที่ด้วย [N + V.3 (built by...)]', 'เขียนกิจกรรมที่รอคอย (looking forward to + V.ing) และคำขอสุภาพ (Would you mind + V.ing?)'],
              deliverable: 'แผ่นพับ 1 ชุด',
            },
            notebook: {
              title: 'ร่าง Town Mini-Guide 4 บรรทัดในสมุด',
              steps: ['เขียน 4 ประโยคครบทั้ง 4 โครงสร้าง (looking forward to / mind / V.3 ขยายนาม / put off หรือ find out)', 'ขีดเส้นใต้โครงสร้างที่ใช้'],
              deliverable: 'ข้อความ 4 บรรทัดในสมุด',
            },
          },
          planningChecklist: ['ประโยคที่ใส่ V.3 ขยายนาม มีกริยาแท้ (is/was/received) อีกตัวในประโยคหรือยัง', 'หลัง look forward to ใช้ V.ing แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 คู่อ่าน Town Mini-Guide ของทีมให้เพื่อนฟัง',
          teacherFeedbackFocus: 'ชี้ให้เห็นว่าเมื่อประโยคมีกริยาแท้อยู่แล้ว ช่องว่างขยายนามเป็น Participle (V.ing ทำเอง / V.3 ถูกทำ)',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า The wooden bridge ___ by villagers is still strong — กริยาแท้ตัวจริงของประโยคนี้คือคำไหน?', 'ทำไม looking forward to จึงตามด้วย visiting ไม่ใช่ visit?'],
          cheatSheetId: 'gerund-infinitive',
          followUpHomework: 'ทำใบงาน M2-U15 (The Home 1) และ M3-U2 (Missing Verbs) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'to + V.1 vs สำนวน ...to + V.ing',
            summary: 'look forward to และ be used to มี to เป็นบุพบท จึงต้องตามด้วย V.ing เสมอ',
            correct: 'looking forward to visiting the exhibition',
            wrong: 'looking forward to visit the exhibition',
          },
          {
            topic: 'Would you mind + V.ing?',
            summary: 'คำขอร้องสุภาพ Would you mind ตามด้วย V.ing เสมอ',
            correct: 'Would you mind lowering your voice?',
            wrong: 'Would you mind to lower your voice?',
          },
        ],
        examScanSteps: [
          '1. ดูคำกริยา/สำนวนหน้าช่องว่าง: mind, enjoy, avoid, look forward to → V.ing',
          '2. โครงสร้าง for + คน (for students) → ตามด้วย to + V.1 เพื่อบอกจุดประสงค์',
          '3. ระวังตัวหลอก to ที่มากับสำนวน (look forward to / be used to)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'Past Participle (V.3) ขยายคำนามเมื่อมีกริยาแท้แล้ว',
            summary: 'หากประโยคมีกริยาแท้ (is/received) อยู่แล้ว คำนามที่ถูกกระทำใช้ V.3 (ไม่ต้องใส่ is/was ซ้ำ)',
            correct: 'The bridge built fifty years ago is strong.',
            wrong: 'The bridge was built fifty years ago is strong.',
          },
          {
            topic: 'Phrasal Verbs ออกบ่อย',
            summary: 'put off = เลื่อนออกไป (postpone), find out = ค้นหาความจริง, result in = ส่งผลให้เกิด',
            correct: 'The concert was put off because of the storm.',
            wrong: 'The concert was put on because of the storm.',
          },
        ],
        examScanSteps: [
          '1. อ่านทั้งประโยคเพื่อหา "กริยาแท้ตัวจริง" (เช่น is, received)',
          '2. ถ้ามีกริยาแท้แล้ว ช่องว่างหลังคำนามคือ Participle (สิ่งของถูกกระทำ = V.3)',
          '3. ข้อ Phrasal Verb ให้ดูคำใบ้เหตุ–ผล (storm → put off, mystery → find out)',
        ],
      },
    },
    questionAnalysis: {
      'u5-p1': {
        howToApproach: ['สังเกตสำนวนหน้าช่องว่าง "looking forward to"', 'to ตัวนี้เป็นบุพบท จึงต้องตามด้วย V.ing ไม่ใช่ V.1'],
        mustKnowRule: 'look forward to + V.ing / Noun = ตั้งตารอคอย',
        essentialVocab: [{ term: 'look forward to', partOfSpeech: 'v.phr.', meaning: 'ตั้งตารอคอย' }, { term: 'exhibition', partOfSpeech: 'n.', meaning: 'นิทรรศการ' }],
        keyTakeaway: 'look forward to + V.ing (visiting) เสมอ!',
      },
      'u5-p2': {
        howToApproach: ['เจอประโยคขอร้องสุภาพ "Would you mind ___?"', 'คำว่า mind บังคับตามด้วย Gerund (V.ing)'],
        mustKnowRule: 'Would you mind + V.ing? = จะรังเกียจไหมถ้าจะช่วย...',
        essentialVocab: [{ term: 'lower', partOfSpeech: 'v.', meaning: 'ลดระดับลง (เสียง)' }, { term: 'mind', partOfSpeech: 'v.', meaning: 'รังเกียจ / ถือสา' }],
        keyTakeaway: 'หลัง Would you mind ต้องเป็น V.ing (lowering)',
      },
      'u5-p3': {
        howToApproach: ['ดูเหตุผล "because of the heavy thunderstorm" (พายุฝนหนัก)', 'คอนเสิร์ตกลางแจ้งจึงต้องถูก "เลื่อนออกไป" (put off)'],
        mustKnowRule: 'put off = postpone (เลื่อนกำหนดการออกไป)',
        essentialVocab: [{ term: 'put off', partOfSpeech: 'phr.v.', meaning: 'เลื่อนออกไป' }, { term: 'thunderstorm', partOfSpeech: 'n.', meaning: 'พายุฝนฟ้าคะนอง' }],
        keyTakeaway: 'พายุเข้าคอนเสิร์ตต้องเลื่อน → put off',
      },
      'u5-p4': {
        howToApproach: ['อ่านกรรมด้านหลัง: "the exact cause of the mysterious illness" (สาเหตุของโรคปริศนา)', 'แพทย์พยายาม "ค้นหาคำตอบ/สืบหา" (find out)'],
        mustKnowRule: 'find out = ค้นพบ / สืบหาความจริง',
        essentialVocab: [{ term: 'find out', partOfSpeech: 'phr.v.', meaning: 'สืบหา / ค้นพบ' }, { term: 'mysterious', partOfSpeech: 'adj.', meaning: 'ลึกลับ / ปริศนา' }],
        keyTakeaway: 'พยายามสืบหาสาเหตุ → find out',
      },
      'u5-p5': {
        howToApproach: ['สแกนทั้งประโยคพบกริยาแท้คือ "is still strong" ด้านหลังแล้ว', 'ดังนั้นช่องว่างหลัง The wooden bridge จึงเป็นส่วนขยาย (สะพานที่ถูกสร้าง = V.3 built)'],
        mustKnowRule: 'Reduced Relative Clause (Passive): Noun + V.3 (...สะพานที่ถูกสร้าง...)',
        essentialVocab: [{ term: 'wooden bridge', partOfSpeech: 'n.', meaning: 'สะพานไม้' }, { term: 'villager', partOfSpeech: 'n.', meaning: 'ชาวบ้าน' }],
        keyTakeaway: 'มีกริยาแท้ (is) อยู่หลังแล้ว + สะพานถูกสร้าง → ใช้ built (V.3)',
      },
      'u5-onet1': {
        howToApproach: ['ดูโครงสร้าง "a quiet room for students ___ their free time"', 'for + บุคคล + to + V.1 เพื่อบอกจุดประสงค์การใช้งาน'],
        mustKnowRule: 'for + Noun/Object + to V.1 (สำหรับ...เพื่อที่จะ...)',
        essentialVocab: [{ term: 'youth center', partOfSpeech: 'n.', meaning: 'ศูนย์เยาวชน' }, { term: 'spend time', partOfSpeech: 'v.phr.', meaning: 'ใช้เวลา' }],
        keyTakeaway: 'โครงสร้าง for students + to + V.1 (to spend)',
      },
      'u5-onet2': {
        howToApproach: ['พบกริยาแท้ของประโยคคือ "received high praise" แล้ว', 'ภาพยนตร์สารคดี (The documentary film) ถูกปล่อยฉาย → ใช้ V.3 (released)'],
        mustKnowRule: 'Noun + V.3 (สารคดีที่ถูกปล่อยฉาย) เมื่อประโยคมีกริยาแท้แล้ว',
        essentialVocab: [{ term: 'documentary', partOfSpeech: 'n.', meaning: 'สารคดี' }, { term: 'release', partOfSpeech: 'v.', meaning: 'ปล่อยฉาย / เผยแพร่' }],
        keyTakeaway: 'มี received เป็นกริยาแท้แล้ว + หนังถูกปล่อย → released (V.3)',
      },
      'u5-onet3': {
        howToApproach: ['ด้านหน้าคือสาเหตุ (ใช้ปุ๋ยเคมีเกินขนาด) ด้านหลังคือผลลัพธ์ (สาหร่ายพิษ)', 'เลือกกริยาวลีแปลว่า "ส่งผลให้เกิด" (result in)'],
        mustKnowRule: 'Cause + result in + Effect (ส่งผลให้เกิด) ต่างจาก result from (เกิดจาก)',
        essentialVocab: [{ term: 'result in', partOfSpeech: 'phr.v.', meaning: 'ส่งผลให้เกิด' }, { term: 'excessive', partOfSpeech: 'adj.', meaning: 'มากเกินไป' }],
        keyTakeaway: 'สาเหตุ → result in → ผลลัพธ์',
      },
    },
  },
  14: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'tenses',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'วาดเส้นยาว + ลูกศรตัดฉับบนกระดาน: "กำลังอาบน้ำ (was taking a shower) → ไฟดับ (lights went out)" แล้วถามว่าเหตุการณ์ไหนยาว เหตุการณ์ไหนแทรก',
          quickCheckQuestions: ['หลัง when มักเป็นเหตุการณ์แทรก (V.2) หรือกำลังทำ?', 'used to + V.1 กับ is used to + V.ing ต่างกันยังไง?'],
          activityNote: 'ให้ใช้ท่าทางมือยาว vs สับมือฉับเพื่อจำ Past Cont + Past Simple',
        },
        present: {
          focusSlideHint: 'เน้น 2 คู่: เหตุการณ์อดีตกำลังทำ (was/were + V.ing หลัง while) ถูกแทรกด้วย (V.2 หลัง when) + เทียบ used to + V.1 (เคยในอดีต) กับ be used to + V.ing (ชินแล้ว)',
          notebookSummaryTarget: 'วาด Timeline อดีตแทรกกัน (while + was/were V.ing | when + V.2) + ตาราง used to vs be used to',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้วงคำเชื่อม while / when / at 9 o’clock last night และเช็กว่ามี is/am/are หน้า used to หรือไม่',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 14 ใน /challenge/grammar',
              steps: ['เปิด Unit 14 แท็บฝึกทำ', 'ตรวจสอบเหตุการณ์ยาว vs แทรกทั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 14 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดเส้นยาว (____) ใต้เหตุการณ์ยาว และ X บนเหตุการณ์แทรก',
              steps: ['ทำสัญลักษณ์เส้นยาว vs X ในโจทย์ข้อ 1–8', 'วง Verb to be หน้า used to ในข้อ 5'],
              deliverable: 'ใบฝึกที่มี Timeline ครบ 8 ข้อ',
            },
            notebook: {
              title: 'วาด Timeline ย่อ 5 ข้อลงสมุด',
              steps: ['วาดเส้นเวลาสำหรับข้อ 1–3', 'จดสรุปความต่างข้อ 4 (used to + V.1) กับข้อ 5 (is used to + V.ing)'],
              deliverable: 'Timeline และสรุป 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เล่าเหตุการณ์อดีตที่เกิดซ้อนกันและเปรียบเทียบความเคยชินในอดีตกับปัจจุบันได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดเพื่อนว่า while คู่ was/were+V.ing และ used to ใช้ V.1 เมื่อไม่มี is/am/are นำหน้า',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U1 (Missing Verbs 1)',
              steps: ['เข้า /challenge/worksheets/M2-U1', 'ฝึกเลือกกริยาในบริบทเหตุการณ์จริง'],
              resourceRef: '/challenge/worksheets/M2-U1',
              deliverable: 'คะแนนใบงาน M2-U1',
            },
            paper: {
              title: 'ใบสอบสวน Classroom Alibi Investigation',
              steps: ['สัมภาษณ์คู่กรณีว่าตอน 20.00 น. เมื่อคืนกำลังทำอะไรอยู่', 'เขียนรายงานเหตุการณ์แทรก 2 ข้อ + นิสัยที่เคยทำตอนเด็ก 1 ข้อ'],
              deliverable: 'ใบรายงานพยาน 1 แผ่น',
            },
            notebook: {
              title: 'เขียนเล่า "เหตุการณ์สุดระทึก & อดีตของฉัน" 3 ประโยค',
              steps: ['แต่งประโยค while + was/were V.ing + V.2 แทรก 2 ข้อ', 'แต่งประโยค used to + V.1 เทียบกับปัจจุบัน (but now...) 1 ข้อ'],
              deliverable: 'เรื่องสั้น 3 ประโยคในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "is used to ตามด้วยอะไร และ at 8 p.m. last night ใช้ Tense ไหน?"',
          summaryTakeaway: 'ยาว (while / at 8 p.m. last night) → was/were + V.ing • แทรก (when) → V.2 • used to + V.1 vs is used to + V.ing',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'focused',
        realWorldContext: 'การสืบพยานเหตุการณ์ไฟดับ/ของหายในโรงเรียนเมื่อคืนเวลา 20.00 น. (Alibi Detective)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ตั้งคดีสมมติ: "เมื่อคืนเวลา 20.00 น. ตู้ขนมในห้องพักครูถูกเปิด ทุกคนต้องให้ปากคำว่ากำลังทำอะไรอยู่ตอน 20.00 น. และเกิดอะไรขึ้น"',
          schemaQuestions: ['ถามเพื่อนว่า "ตอน 2 ทุ่มเมื่อคืนกำลังทำอะไรอยู่?" ถามเป็นภาษาอังกฤษยังไง?', 'ถ้าอยากเล่าว่ากำลังเดินอยู่แล้วจู่ๆ เจอลูกหมา ใช้คำเชื่อมอะไร?'],
          usefulLanguage: [
            { phrase: 'What were you doing at 8 p.m. last night?', meaning: 'เมื่อคืนตอน 2 ทุ่มคุณกำลังทำอะไรอยู่?' },
            { phrase: 'While I was ..., ... happened.', meaning: 'ขณะที่ฉันกำลัง..., ...ก็เกิดขึ้น' },
            { phrase: 'I used to ... when I was young.', meaning: 'ฉันเคย...ตอนเด็ก (ตอนนี้เลิกแล้ว)' },
            { phrase: 'am/is used to + V.ing', meaning: 'คุ้นเคยกับการ...แล้ว' },
          ],
          taskFraming: 'ภารกิจ: นักสืบจับคู่สอบพยาน 2 คน (ต้องตรงกัน!) ว่าเมื่อคืน 20.00 น. กำลังทำอะไร เกิดอะไรแทรก และเขียนรายงาน 3 ประโยค',
        },
        taskCycle: {
          taskGoal: 'ซักถามและปะติดปะต่อ Timeline อดีตของคู่พยานให้สอดคล้องกันโดยใช้ Past Continuous, Past Simple และ used to',
          communicationGap: 'พยาน 2 คนต้องแยกกันคิด Alibi แล้วตอบคำถามนักสืบทีละคนเพื่อจับจุดที่ไม่ตรงกัน',
          outcome: 'ใบบันทึกคำให้การพยาน 3 ประโยคและคำตัดสินหน้าชั้น',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U1 (Missing Verbs 1) ประกอบการเขียนรายงาน',
              steps: ['เข้า /challenge/worksheets/M2-U1', 'เก็บคำกริยาไปแต่งประโยคคำให้การ'],
              resourceRef: '/challenge/worksheets/M2-U1',
              deliverable: 'คะแนน M2-U1',
            },
            paper: {
              title: 'ใบสอบสวน Alibi Detective Sheet',
              steps: ['จดคำถามสอบพยาน (What were you doing...?)', 'บันทึกคำให้การเป็นประโยค while / when และเทียบอดีตด้วย used to'],
              deliverable: 'ใบคำให้การ 1 แผ่น',
            },
            notebook: {
              title: 'สมุดบันทึกนักสืบ (3 คำให้การ)',
              steps: ['เขียนประโยคคำให้การ while ... (กำลังทำ) + V.2 (แทรก) 2 ข้อ', 'เขียนข้อมูลนิสัยเก่าพยานด้วย used to + V.1 อีก 1 ข้อ'],
              deliverable: 'บันทึกนักสืบ 3 ข้อในสมุด',
            },
          },
          planningChecklist: ['หลัง While ใช้ was/were + V.ing และเหตุการณ์แทรกใช้ V.2 แล้วหรือยัง', 'ถ้ามี is/am/are หน้า used to ตามด้วย V.ing แล้วหรือยัง'],
          reportFormat: 'สุ่ม 2 ทีมรายงานคำให้การพยานหน้าชั้น แล้วให้เพื่อนตัดสินว่าพยานพูดตรงกันหรือไม่',
          teacherFeedbackFocus: 'แก้ไขจุดที่มักลืม was/were หน้า V.ing หรือใช้ V.2 ในทั้ง 2 ฝั่งเมื่อมีจุดเวลา at 8 p.m.',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ 5: Pim is now used to living — ทำไมข้อ 4 ใช้ used to be แต่ข้อ 5 ใช้ V.ing?', 'ดูข้อ O-NET 2: ทำไมทั้ง 2 ฝั่งของ while ถึงเป็น was ironing และ was watching?'],
          cheatSheetId: 'tenses',
          followUpHomework: 'ทำใบงาน M2-U2 (Missing Verbs 2) และ M2-U18 (Rooms in a House) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'เหตุการณ์ยาวแทรกสั้น vs ทำพร้อมกัน 2 อย่าง',
            summary: 'while + was/were V.ing (ทำอยู่); ถ้ามีเหตุการณ์สั้นมาแทรกใช้ V.2 แต่ถ้าทำพร้อมกันทั้งคู่ใช้ was/were V.ing ทั้งคู่',
            correct: 'While Sarah was cooking, the lights went out.',
            wrong: 'While Sarah cooked, the lights were going out.',
          },
          {
            topic: 'จุดเวลาเจาะจงในอดีต (at 9 o’clock last night)',
            summary: 'ระบุชั่วโมงเจาะจงในอดีตว่ากำลังทำอะไรอยู่ ต้องใช้ Past Continuous (was/were + V.ing)',
            correct: 'What were you doing at 9 o’clock last night?',
            wrong: 'What did you do at 9 o’clock last night?',
          },
        ],
        examScanSteps: [
          '1. วงคำเชื่อม while (ด้านหลังมักเป็น was/were + V.ing) หรือ when (ด้านหลังมักเป็น V.2 แทรก)',
          '2. ถามตัวเอง: เกิดแทรกฉับพลัน (went out, broke, hit) หรือทำคู่ขนานกันทั้งคู่?',
          '3. ถ้ามีจุดเวลาชั่วโมงในอดีต (at 8 p.m. last night) → was/were + V.ing',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'used to + V.1 vs be used to + V.ing',
            summary: 'ไม่มี Verb to be = เคยทำในอดีต (+ V.1); มี is/am/are หน้า used to = คุ้นเคยแล้ว (+ V.ing)',
            correct: 'used to be a runner / is now used to living',
            wrong: 'used to being a runner / is now used to live',
          },
          {
            topic: 'คำบอกบริบทอดีตตัดปัจจุบัน (but now...)',
            summary: 'ถ้ามี but now ปิดท้าย แสดงถึงสิ่งที่เคยเป็น/ทำในอดีต → used to + V.1',
            correct: 'My grandfather used to be a runner, but now he walks slowly.',
            wrong: 'My grandfather is used to be a runner, but now he walks slowly.',
          },
        ],
        examScanSteps: [
          '1. เช็กทันทีว่าหน้า "used to" มี Verb to be (is/am/are/was/were) หรือ get/become อยู่ไหม',
          '2. ไม่มี V. to be → เคยทำในอดีต → ตามด้วย V.1',
          '3. มี V. to be → คุ้นเคยกับ... → ตามด้วย V.ing / คำนาม',
        ],
      },
    },
    questionAnalysis: {
      'u14-p1': {
        howToApproach: ['สังเกตคำเชื่อม "While" หน้าประโยคแรก และเหตุการณ์แทรก "went out" (V.2) ด้านหลัง', 'เหตุการณ์ที่กำลังทำอยู่ตอนไฟดับต้องเป็น Past Continuous'],
        mustKnowRule: 'While + Past Continuous (was/were + V.ing), Past Simple (V.2)',
        essentialVocab: [{ term: 'go out (lights)', partOfSpeech: 'phr.v.', meaning: 'ดับ (ไฟดับ)' }, { term: 'suddenly', partOfSpeech: 'adv.', meaning: 'อย่างกะทันหัน' }],
        keyTakeaway: 'While + กำลังทำอาหาร (was cooking) → ไฟดับแทรก (went out)',
      },
      'u14-p2': {
        howToApproach: ['ด้านหน้ากำลังเดิน (were walking) ตามด้วย when', 'เหตุการณ์แทรกสั้นๆ (เจอสุนัขหลง) ใช้ Past Simple (V.2)'],
        mustKnowRule: 'Past Continuous + when + Past Simple (V.2)',
        essentialVocab: [{ term: 'lost puppy', partOfSpeech: 'n.phr.', meaning: 'ลูกสุนัขหลงทาง' }, { term: 'walk home', partOfSpeech: 'v.phr.', meaning: 'เดินกลับบ้าน' }],
        keyTakeaway: 'were walking + when → เหตุการณ์แทรกใช้ V.2 (saw)',
      },
      'u14-p3': {
        howToApproach: ['มีจุดเวลาเจาะจงในอดีต "at 9 o’clock last night"', 'ถามว่าเวลานั้นกำลังทำอะไรอยู่ ต้องใช้รูปคำถาม Past Continuous (were ... doing)'],
        mustKnowRule: 'at + เวลา + last night → Past Continuous (Were + S + V.ing?)',
        essentialVocab: [{ term: 'at 9 o’clock', partOfSpeech: 'prep.phr.', meaning: 'เวลา 3 ทุ่ม' }, { term: 'answer', partOfSpeech: 'v.', meaning: 'รับสาย / ตอบ' }],
        keyTakeaway: 'ระบุเวลาเจาะจงในอดีต → What were you doing?',
      },
      'u14-p4': {
        howToApproach: ['ดูบริบท "when he was young, but now he walks slowly" (อดีตต่างจากปัจจุบัน)', 'ใช้โครงสร้างเคยทำในอดีต: used to + V.1'],
        mustKnowRule: 'used to + V.1 = เคยทำ/เคยเป็นในอดีต (ปัจจุบันไม่ได้ทำแล้ว)',
        essentialVocab: [{ term: 'marathon runner', partOfSpeech: 'n.', meaning: 'นักวิ่งมาราธอน' }, { term: 'slowly', partOfSpeech: 'adv.', meaning: 'อย่างช้าๆ' }],
        keyTakeaway: 'เคยเป็นในอดีต (but now...) → used to be',
      },
      'u14-p5': {
        howToApproach: ['ดูหน้าช่องว่าง: "is now used to ___" (มี Verb to be "is" นำหน้า)', 'จำสูตร be used to + V.ing (เคยชินกับ)'],
        mustKnowRule: 'be used to + V.ing / Noun = คุ้นเคยกับ / ชินกับ',
        essentialVocab: [{ term: 'be used to', partOfSpeech: 'v.phr.', meaning: 'เคยชินกับ' }, { term: 'cold weather', partOfSpeech: 'n.phr.', meaning: 'อากาศหนาว' }],
        keyTakeaway: 'เห็น is/am/are หน้า used to → ตามด้วย V.ing (living)',
      },
      'u14-onet1': {
        howToApproach: ['เจอ "broke his ankle" (V.2 แทรก) ตามด้วย "while"', 'กิจกรรมที่กำลังเล่นอยู่ตอนข้อเท้าแพลงคือ was playing'],
        mustKnowRule: 'Past Simple (broke) + while + Past Continuous (was playing)',
        essentialVocab: [{ term: 'break one’s ankle', partOfSpeech: 'v.phr.', meaning: 'ข้อเท้าหัก/แพลง' }, { term: 'yesterday afternoon', partOfSpeech: 'adv.', meaning: 'เมื่อวานตอนบ่าย' }],
        keyTakeaway: 'หลัง while (เหตุการณ์กำลังดำเนิน) → was playing',
      },
      'u14-onet2': {
        howToApproach: ['เห็น "Last night at 8 p.m." และท่อนหน้า "was ironing ... while"', 'แม่กำลังรีดผ้าขณะพ่อกำลังดูข่าว (เกิดคู่ขนานกันทั้ง 2 คน)'],
        mustKnowRule: 'Past Continuous + while + Past Continuous (2 เหตุการณ์กำลังทำพร้อมกันในอดีต)',
        essentialVocab: [{ term: 'iron', partOfSpeech: 'v.', meaning: 'รีด (ผ้า)' }, { term: 'news', partOfSpeech: 'n.(U)', meaning: 'ข่าว' }],
        keyTakeaway: 'ทำคู่ขนานตอน 2 ทุ่มเมื่อคืน → was ironing while ... was watching',
      },
      'u14-onet3': {
        howToApproach: ['ท่อนหน้า "were sleeping" + when + suddenly (จู่ๆ ก็...)', 'การเหยียบเบรกกะทันหันเป็นเหตุการณ์แทรก ใช้ V.2 (hit — รูปเดิม)'],
        mustKnowRule: 'Irregular Verb: hit – hit – hit (ห้ามเติม -ed เป็น hitted)',
        essentialVocab: [{ term: 'hit the brakes', partOfSpeech: 'v.phr.', meaning: 'เหยียบเบรกกะทันหัน' }, { term: 'passenger', partOfSpeech: 'n.', meaning: 'ผู้โดยสาร' }],
        keyTakeaway: 'เหตุการณ์แทรก (when suddenly) + กริยา hit รูปอดีตคือ hit',
      },
    },
  },
  17: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'prepositions-collocations',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ยิง 3 คำถามเร็ว: "ร้านเสื้อพูดว่า The fitting room is over there", "ร้านสเต๊กไม่เอาเลือดเลย", "หมอถามว่าตั้งแต่เมื่อไหร่" — ให้เดาประโยคโต้ตอบ',
          quickCheckQuestions: ['ขอลองเสื้อพูดว่าอะไร?', 'อาการปวดตั้งแต่เมื่อวันอังคาร หมอต้องถามขึ้นต้นว่าอย่างไร?'],
          activityNote: 'กระตุ้นประสบการณ์จริง 3 สถานที่: ห้าง / ร้านอาหาร / คลินิก',
        },
        present: {
          focusSlideHint: 'สรุปสำนวน 3 สถานที่ฮิตใน O-NET: (1) ร้านค้า (try on, bigger size, pay by credit card) (2) ร้านอาหาร (ready to order, well-done) (3) คลินิกหมอ (What seems to be the problem?, How long...?, Get well soon)',
          notebookSummaryTarget: 'จดสำนวน 3 หมวด (Shopping / Restaurant / Doctor) หมวดละ 3 ประโยคพร้อมคำแปล',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET โดยให้เช็กบทบาทผู้พูด (Customer/Waiter/Doctor/Patient) และอ่านคำตอบด้านล่างก่อน',
          channels: {
            system: {
              title: 'ฝึกบทสนทนา Unit 17 ใน /challenge/grammar',
              steps: ['เปิด Unit 17 แท็บฝึกทำ', 'ฟังเสียงอ่านสำนวนร้านค้า ร้านอาหาร และคลินิก'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 17 ครบ 8 ข้อ',
            },
            paper: {
              title: 'จับคู่บทบาทและคำใบ้ในคำตอบ 8 ข้อ',
              steps: ['วงชื่อบทบาท (Customer / Waiter / Doctor / Cashier)', 'ขีดเส้นใต้คำใบ้ (fitting room, no blood, Since Tuesday)'],
              deliverable: 'ใบฝึกที่มีรหัสวิเคราะห์ครบ 8 ข้อ',
            },
            notebook: {
              title: 'จัดหมวดสำนวน 3 สถานที่ลงสมุด',
              steps: ['แบ่งหน้าเป็น 3 กล่อง: ห้าง / ร้านอาหาร / คลินิก', 'จดประโยคสำคัญจากข้อ 1–8 ลงแต่ละกล่อง'],
              deliverable: 'แผนผังสำนวน 3 สถานที่ในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'แสดงบทบาทสมมติและเขียนบทสนทนาโต้ตอบจริงในร้านค้า ร้านอาหาร หรือคลินิกได้เหมาะสม',
          peerCheckPrompt: 'ตรวจคู่ว่าตอบรับคำถาม How would you like your steak? (Well-done) และ How long...? (Since...) ตรงคำถาม',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U6 (Careers & Who Am I?)',
              steps: ['เข้า /challenge/worksheets/M2-U6', 'ทายอาชีพและบทบาทงานบริการต่างๆ'],
              resourceRef: '/challenge/worksheets/M2-U6',
              deliverable: 'คะแนนใบงาน M2-U6',
            },
            paper: {
              title: 'การ์ดบทบาทสมมติ 3 เคาน์เตอร์',
              steps: ['เลือก 1 สถานการณ์ (เปลี่ยนไซส์เสื้อ / สั่งสเต๊ก / ตรวจไข้)', 'เขียนบทสนทนา 4–6 บรรทัดลงกระดาษและซ้อมพูดกับคู่'],
              deliverable: 'บทสนทนา 1 สถานการณ์',
            },
            notebook: {
              title: 'แต่งบทสนทนา "คลินิกหรือร้านอาหาร" 4 บรรทัด',
              steps: ['เลือก 1 สถานการณ์เขียน A–B โต้ตอบกัน 4 บรรทัดลงสมุด', 'บังคับใช้สำนวนจากบทเรียนอย่างน้อย 2 ประโยค'],
              deliverable: 'บทสนทนา 4 บรรทัดในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "ถ้าอยากลองเสื้อในห้างพูดว่าอะไร และคำว่า Well-done ในร้านสเต๊กหมายถึงอะไร?"',
          summaryTakeaway: 'try on = ลองสวม • well-done = สุกมากไม่มีเลือด • What seems to be the problem? = เป็นอะไรมาครับ?',
        },
      },
      tbl: {
        taskType: 'creative_task',
        focusType: 'unfocused',
        realWorldContext: 'การแก้ปัญหาสถานการณ์จริง 3 จุดบริการ: ร้านเสื้อผ้า ร้านอาหาร และคลินิกแพทย์',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ตั้ง 3 ปัญหาเฉพาะหน้า: เสื้อคับเกินไป / แพ้เลือดในสเต๊ก / เจ็บคอตั้งแต่คืนวันอังคาร — ถามว่าถ้าไปต่างประเทศเราจะสื่อสารให้ได้ตามต้องการอย่างไร',
          schemaQuestions: ['อยากลองชุดก่อนซื้อต้องพูดกับพนักงานว่าอะไร?', 'ตอนจ่ายเงินแคชเชียร์มักถามว่าอะไรถ้าเราอยากรูดบัตร?'],
          usefulLanguage: [
            { phrase: 'Can I try it on? / in a bigger size', meaning: 'ขอลองได้ไหม? / มีไซส์ใหญ่กว่านี้ไหม?' },
            { phrase: 'Are you ready to order? / Well-done', meaning: 'พร้อมสั่งหรือยัง? / สุกทั่ว' },
            { phrase: 'What seems to be the problem?', meaning: 'มีอาการอะไรมาครับ/คะ?' },
            { phrase: 'How long have you been like this? / Get well soon!', meaning: 'เป็นมานานแค่ไหนแล้ว? / หายไวๆ นะ!' },
          ],
          taskFraming: 'ภารกิจ: คู่สนทนาจำลอง 1 เคาน์เตอร์บริการเพื่อแก้ปัญหาให้ลูกค้า/คนไข้จนจบขั้นตอน (ถึงขั้นจ่ายเงินหรืออวยพรหายไวๆ)',
        },
        taskCycle: {
          taskGoal: 'สื่อสารโต้ตอบแก้ปัญหาในสถานการณ์บริการจริงได้ครบขั้นตอนอย่างสุภาพและตรงจุดประสงค์',
          communicationGap: 'ลูกค้า/คนไข้มีเงื่อนไขลับในการ์ด (เช่น จ่ายบัตรเครดิต / ไม่เอาเลือด / ป่วยตั้งแต่เมื่อวาน) พนักงาน/หมอต้องถามให้เจอ',
          outcome: 'บทสนทนาแก้ปัญหา 1 ฉากและแสดงบทบาทสั้น 30 วินาทีหน้าชั้น',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U6 (Careers 2) เสริมศัพท์อาชีพบริการ',
              steps: ['เข้า /challenge/worksheets/M2-U6', 'ทบทวนคำศัพท์อาชีพที่พบในชีวิตประจำวัน'],
              resourceRef: '/challenge/worksheets/M2-U6',
              deliverable: 'คะแนน M2-U6',
            },
            paper: {
              title: 'การ์ดสถานการณ์ A/B Service Desk',
              steps: ['สุ่มเลือก 1 ใน 3 เคาน์เตอร์จากใบงาน', 'เขียนบทพูดและซ้อมตอบรับเงื่อนไขลับของลูกค้า'],
              deliverable: 'การ์ดบทสนทนาสมบูรณ์',
            },
            notebook: {
              title: 'เขียนสคริปต์ Service Role-Play 5 บรรทัดในสมุด',
              steps: ['เขียนบท A และ B ลงสมุดจนจบกระบวนการ', 'ขีดเส้นใต้ประโยคคำถามสำคัญของพนักงาน/แพทย์'],
              deliverable: 'สคริปต์ 5 บรรทัดในสมุด',
            },
          },
          planningChecklist: ['พนักงาน/หมอใช้ประโยคถามตรงกับคำตอบของลูกค้าหรือยัง', 'มีคำลงท้ายสุภาพ (please / certainly / thank you) แล้วหรือยัง'],
          reportFormat: 'สุ่ม 3 คู่ (ตัวแทนร้านค้า / ร้านอาหาร / คลินิก อย่างละ 1 คู่) แสดงบทบาทหน้าชั้น',
          teacherFeedbackFocus: 'ย้ำระดับความสุกสเต๊ก (Rare / Medium / Well-done) และคำถามระยะเวลาอาการป่วย (How long...?)',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำตอบ Since Tuesday evening — ทำไมหมอต้องถามด้วย How long have you been like this? (Present Perfect)?', 'ทำไม How would you like your beef steak? กับ How would you like to pay? ใช้โครงสร้างคล้ายกัน?'],
          cheatSheetId: 'prepositions-collocations',
          followUpHomework: 'ทำใบงาน M1-U14 (Foods & Drinks) หรือ M2-U11 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'ขอลองเสื้อ vs ขอไซส์ใหญ่ขึ้น',
            summary: 'คำตอบพูดถึง fitting room (ห้องลอง) → ถาม Can I try it on?; พูดถึง larger one → ถาม Do you have a bigger size?',
            correct: 'Can I try it on? — Sure. The fitting room is over there.',
            wrong: 'How much is it? — Sure. The fitting room is over there.',
          },
          {
            topic: 'ระดับความสุกสเต๊ก (Steak Doneness)',
            summary: 'I don’t like any blood (ไม่เอาเลือดเลย) = Well-done (สุกทั่ว); มีเลือดตรงกลาง = Rare',
            correct: 'Well-done, please. I don’t like any blood.',
            wrong: 'Rare, please. I don’t like any blood.',
          },
        ],
        examScanSteps: [
          '1. ดูสถานที่ (Situation): ร้านเสื้อผ้า / ร้านสเต๊ก / แคชเชียร์',
          '2. หาคำใบ้เฉพาะจุด: fitting room (try on), blood (well-done), credit card (How would you like to pay?)',
          '3. ตรวจสอบว่าเป็นคำพูดของพนักงานหรือลูกค้า',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'หมอถามอาการ vs หมอถามระยะเวลาที่ป่วย',
            summary: 'คนไข้เล่าอาการ (stomachache) → What seems to be the problem?; คนไข้ตอบ Since + วัน → How long have you been like this?',
            correct: 'How long have you been like this? — Since Tuesday evening.',
            wrong: 'What seems to be the problem? — Since Tuesday evening.',
          },
          {
            topic: 'อวยพรเพื่อนที่ป่วย',
            summary: 'เพื่อนบอกเป็นหวัดแข่งบอลไม่ได้ → พูดแสดงความเสียใจและอวยพร Get well soon!',
            correct: 'I’m sorry to hear that. Get well soon!',
            wrong: 'Congratulations! Good luck!',
          },
        ],
        examScanSteps: [
          '1. ดูคำตอบคนไข้: เป็น "อาการ" (fever/pain) หรือ "ระยะเวลา" (Since.../For 3 days)',
          '2. ถ้าเป็นคำตอบ Since... → มองหา How long + Present Perfect',
          '3. ถ้าเพื่อนป่วย ตัดคำยินดีทิ้ง เลือก Get well soon',
        ],
      },
    },
    questionAnalysis: {
      'u17-p1': {
        howToApproach: ['ลูกค้าบ่นว่าเสื้อ "too small" (เล็กเกินไป)', 'พนักงานหยิบตัวใหญ่กว่าให้ ("a larger one") → ลูกค้าต้องถามหาไซส์ใหญ่ขึ้น'],
        mustKnowRule: 'Do you have this in a bigger/smaller size? = มีตัวนี้ในไซส์ที่ใหญ่/เล็กกว่านี้ไหม?',
        essentialVocab: [{ term: 'size', partOfSpeech: 'n.', meaning: 'ขนาด / ไซส์' }, { term: 'certainly', partOfSpeech: 'adv.', meaning: 'ได้เลย / แน่นอน' }],
        keyTakeaway: 'เสื้อเล็กเกินไป + หยิบตัวใหญ่ให้ → Do you have this in a bigger size?',
      },
      'u17-p2': {
        howToApproach: ['ดูคำตอบลูกค้า: "Yes, please. I would like grilled salmon..." (เริ่มสั่งอาหาร)', 'บริกรต้องถามว่าพร้อมสั่งอาหารหรือยัง'],
        mustKnowRule: 'Are you ready to order? = พร้อมสั่งอาหารหรือยังครับ/คะ?',
        essentialVocab: [{ term: 'order', partOfSpeech: 'v./n.', meaning: 'สั่งอาหาร' }, { term: 'grilled salmon', partOfSpeech: 'n.', meaning: 'แซลมอนย่าง' }],
        keyTakeaway: 'ลูกค้าตอบ "Yes, I would like..." → บริกรถาม Are you ready to order?',
      },
      'u17-p3': {
        howToApproach: ['คนไข้ตอบเล่าอาการป่วย ("a bad stomachache and a fever")', 'หมอต้องถามนำเข้าสู่อาการป่วย'],
        mustKnowRule: 'What seems to be the problem? / What’s the matter? = มีอาการอะไรมาครับ/คะ?',
        essentialVocab: [{ term: 'stomachache', partOfSpeech: 'n.', meaning: 'ปวดท้อง' }, { term: 'fever', partOfSpeech: 'n.', meaning: 'ไข้ / ตัวร้อน' }],
        keyTakeaway: 'คนไข้เล่าอาการ → หมอถาม What seems to be the problem?',
      },
      'u17-p4': {
        howToApproach: ['ดูคำตอบลูกค้า: "By credit card, please." (จ่ายด้วยบัตรเครดิต)', 'แคชเชียร์ต้องถามวิธีชำระเงิน'],
        mustKnowRule: 'How would you like to pay? = ต้องการชำระเงินด้วยวิธีใด?',
        essentialVocab: [{ term: 'in total', partOfSpeech: 'prep.phr.', meaning: 'รวมทั้งหมด' }, { term: 'credit card', partOfSpeech: 'n.', meaning: 'บัตรเครดิต' }],
        keyTakeaway: 'ตอบว่า By credit card → ถามว่า How would you like to pay?',
      },
      'u17-p5': {
        howToApproach: ['A บอกว่าป่วยเป็นหวัดหนักลงแข่งไม่ได้', 'B แสดงความเห็นใจและอวยพรให้หายป่วยเร็วๆ'],
        mustKnowRule: 'Get well soon! = ขอให้หายป่วยเร็วๆ นะ!',
        essentialVocab: [{ term: 'catch a cold', partOfSpeech: 'v.phr.', meaning: 'เป็นหวัด' }, { term: 'Get well soon', partOfSpeech: 'idiom', meaning: 'หายไวๆ นะ' }],
        keyTakeaway: 'เพื่อนป่วย → อวยพรด้วย Get well soon',
      },
      'u17-onet1': {
        howToApproach: ['ดูคำตอบพนักงาน: "The fitting room is over there" (ห้องลองอยู่ทางโน้น)', 'ลูกค้าต้องเพิ่งขอลองชุด'],
        mustKnowRule: 'Can I try it on? = ฉันขอลองสวมดูได้ไหม?',
        essentialVocab: [{ term: 'try on', partOfSpeech: 'phr.v.', meaning: 'ลองสวมใส่' }, { term: 'fitting room', partOfSpeech: 'n.', meaning: 'ห้องลองเสื้อ' }],
        keyTakeaway: 'เห็น fitting room ในคำตอบ → ลูกค้าถาม Can I try it on?',
      },
      'u17-onet2': {
        howToApproach: ['บริกรถามความสุกสเต๊ก และลูกค้าอธิบายต่อว่า "I don’t like any blood" (ไม่เอาเลือดเลย)', 'ระดับสุกทั่วไม่มีเลือดคือ Well-done'],
        mustKnowRule: 'Well-done = สุกทั่ว / Medium = สุกปานกลาง / Rare = กึ่งสุกกึ่งดิบ',
        essentialVocab: [{ term: 'well-done', partOfSpeech: 'adj.', meaning: 'สุกทั่ว (สเต๊ก)' }, { term: 'blood', partOfSpeech: 'n.', meaning: 'เลือด' }],
        keyTakeaway: 'ไม่เอาเลือดเลย (no blood) → Well-done',
      },
      'u17-onet3': {
        howToApproach: ['ดูคำตอบคนไข้: "Since Tuesday evening" (บอกจุดเริ่มต้นระยะเวลา)', 'หมอต้องถามว่าป่วยมานานแค่ไหนแล้ว (How long...?)'],
        mustKnowRule: 'How long have you been like this? ใช้ถามระยะเวลาที่เป็นอาการนั้น',
        essentialVocab: [{ term: 'swollen throat', partOfSpeech: 'n.phr.', meaning: 'คอบวม/เจ็บคอ' }, { term: 'since', partOfSpeech: 'prep.', meaning: 'ตั้งแต่' }],
        keyTakeaway: 'ตอบ Since + เวลา → หมอถาม How long have you been like this?',
      },
    },
  },
  18: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'parts-of-speech',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ขึ้น 1 ประโยคที่มีคำยาก: "After walking 6 hours in the desert, the travelers were EXHAUSTED and needed to rest." — ให้เดาว่า exhausted แปลว่าอะไรจากคำรอบข้าง',
          quickCheckQuestions: ['คำไหนในประโยคที่ใบ้ว่า exhausted แปลว่าเหนื่อยมาก?', 'Prefix un- / im- / re- และ Suffix -less เปลี่ยนความหมายคำอย่างไร?'],
          activityNote: 'ฝึกความมั่นใจว่าไม่รู้ศัพท์ทุกคำก็อ่านออกข้อสอบได้',
        },
        present: {
          focusSlideHint: 'สรุป 2 เครื่องมือเดาศัพท์: (1) Affixes: im-/il-/un- (ไม่), re- (อีกครั้ง), -less (ปราศจาก), -ful (เต็มไปด้วย) (2) Context Clues 4 แบบ: นิยาม/ตัวอย่าง (such as), ความขัดแย้ง (While/Although), เหตุ–ผล (because)',
          notebookSummaryTarget: 'จดตาราง Prefixes/Suffixes 6 ตัว + 4 สัญญาณ Context Clues (such as / While / because / or)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้ปิดช้อยส์แล้ววง "คำใบ้รอบข้าง" ก่อนเดาความหมายเป็นภาษาไทย',
          channels: {
            system: {
              title: 'ฝึกเดาศัพท์ Unit 18 ใน /challenge/grammar',
              steps: ['เปิด Unit 18 แท็บฝึกทำ', 'เช็กเหตุผล Context Clues ทั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 18 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงคำเชื่อมใบ้ความหมาย 8 ข้อ',
              steps: ['วงคำว่า such as, While, because, messy, helmet', 'ลากเส้นโยงจากคำใบ้ไปหาช่องว่าง'],
              deliverable: 'ใบฝึกที่มีเส้นโยง Context Clues 8 ข้อ',
            },
            notebook: {
              title: 'เขียน "คำใบ้ → คำแปลที่เดาได้" 5 ข้อลงสมุด',
              steps: ['บันทึกคำศัพท์+รากคำในข้อ 1–5', 'ระบุว่าข้อไหนใช้ Prefix/Suffix หรือ Context Clue ชนิดใด'],
              deliverable: 'บันทึกวิเคราะห์ 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'ใช้ Prefixes/Suffixes และ Context Clues ถอดความหมายคำศัพท์ที่ไม่คุ้นในประโยคอ่านได้ด้วยตนเอง',
          peerCheckPrompt: 'ตรวจคู่ว่าแยกความต่าง -ful (เต็มไปด้วย/ส่งผลดีหรือก่อให้เกิด) vs -less (ปราศจาก/สะเพร่า) และ Prefixes เชิงปฏิเสธได้ถูกต้อง',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U3 (Missing Adjectives) หรือ M1-U3 (Opposites)',
              steps: ['เข้า /challenge/worksheets/M2-U3', 'ฝึกจับคู่ความหมายคำคุณศัพท์จากบริบท'],
              resourceRef: '/challenge/worksheets/M2-U3',
              deliverable: 'คะแนนใบงาน M2-U3',
            },
            paper: {
              title: 'ใบภารกิจ Alien Word Decoder',
              steps: ['อ่านย่อหน้าสั้น 4 ข้อที่มีคำศัพท์แปลก/คำเว้นช่อง', 'เขียนความหมายภาษาไทยพร้อมวงสัญญาณบริบท (such as / while / because)'],
              deliverable: 'ใบถอดรหัส 4 ข้อ',
            },
            notebook: {
              title: 'สร้างคำศัพท์ Prefix/Suffix 4 คำ + แต่งประโยคใบ้ 2 ข้อ',
              steps: ['เขียน 4 คำที่ใช้ im-/il-/re-/-less พร้อมความหมายลงสมุด', 'แต่งประโยคที่มีคำใบ้ such as หรือ while เพื่อให้เพื่อนเดาความหมาย 2 ข้อ'],
              deliverable: 'คลังศัพท์และประโยคใบ้ในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "คำว่า nocturnal ในเรื่องสัตว์อย่าง owls, bats เดาวาแปลว่าอะไร และคำใดเป็นตัวใบ้?"',
          summaryTakeaway: 'im-/il-/un- = ไม่ • re- = อีกครั้ง • -less = ไม่มี • เดาศัพท์ดู such as (ตัวอย่าง), while (ตรงข้าม), because (เหตุผล)',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'focused',
        realWorldContext: 'ภารกิจถอดรหัสศัพท์ยากในบทความอ่าน O-NET โดยห้ามใช้พจนานุกรม (Context Clue Detective)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ท้าทายทั้งห้อง: "ในห้องสอบ O-NET เราเอามือถือและดิกชันนารีเข้าไม่ได้ ถ้าเจอคำอย่าง nocturnal, arid, exhausted จะเอาตัวรอดอย่างไร?"',
          schemaQuestions: ['ถ้าเห็นคำว่า such as owls, bats ตามหลังคำที่ไม่รู้จัก มันช่วยบอกอะไร?', 'คำว่า While ภาคเหนือฝนตกหนัก ส่วนภาคใต้ ___ — เดาได้ไหมว่าภาคใต้อากาศเป็นยังไง?'],
          usefulLanguage: [
            { phrase: 'such as / for example', meaning: 'เช่น (ยกตัวอย่างอธิบายคำหน้า)' },
            { phrase: 'While / However / Unlike', meaning: 'ในขณะที่ / ตรงข้ามกับ (คำใบ้ตรงกันข้าม)' },
            { phrase: 'im- / il- / un- / -less', meaning: 'ไม่ / ปราศจาก' },
            { phrase: 're- (rewrite)', meaning: 'ทำใหม่อีกครั้ง' },
          ],
          taskFraming: 'ภารกิจ: ทีมนักสืบคำศัพท์ช่วยกันถอดความหมาย 4 คำศัพท์ยากและเติมคำที่ติด Prefix/Suffix ให้ถูกต้องโดยห้ามเปิดพจนานุกรม',
        },
        taskCycle: {
          taskGoal: 'ใช้สัญญาณบริบทและอุปสรรค-ปัจจัยถอดรหัสความหมายคำศัพท์ที่ไม่รู้จักได้แม่นยำพร้อมชี้หลักฐานในประโยค',
          communicationGap: 'แต่ละทีมได้บทความที่มีคำศัพท์ยากต่างกัน ต้องถกเถียงหาหลักฐาน (Clue) มายืนยันคำแปลให้เพื่อนเชื่อ',
          outcome: 'ตารางถอดรหัส 4 คำ (คำศัพท์ + หลักฐานในประโยค + ความหมาย)',
          channels: {
            system: {
              title: 'ฝึกคำตรงข้ามและบริบทผ่าน M2-U3 / M1-U3',
              steps: ['เข้า /challenge/worksheets/M2-U3', 'ฝึกเชื่อมความหมายคำคุณศัพท์กับบริบท'],
              resourceRef: '/challenge/worksheets/M2-U3',
              deliverable: 'คะแนน M2-U3',
            },
            paper: {
              title: 'ใบภารกิจ Context Clue Detective',
              steps: ['อ่านประโยค 4 ข้อที่ขีดเส้นใต้คำยาก', 'วงกลมคำใบ้ (such as / while / because) และเขียนคำแปลไทย'],
              deliverable: 'ใบภารกิจถอดรหัส 1 แผ่น',
            },
            notebook: {
              title: 'ตาราง 3 ช่อง: คำยาก | คำใบ้ในประโยค | ความหมาย',
              steps: ['ลอก 4 คำยากบนจอลงตาราง 3 ช่องในสมุด', 'ชี้คำใบ้และสรุปความหมายเป็นภาษาไทยด้วยตัวเอง'],
              deliverable: 'ตารางถอดรหัสในสมุด',
            },
          },
          planningChecklist: ['ชี้คำใบ้ในประโยคประกอบคำแปลทุกข้อหรือยัง', 'เช็กความหมาย Prefix เชิงปฏิเสธ (impolite, illegal, careless) ถูกตัวหรือยัง'],
          reportFormat: 'สุ่ม 3 ทีมอธิบาย "หลักฐานที่ใช้เดา" หน้าชั้นทีละ 1 คำ',
          teacherFeedbackFocus: 'ย้ำว่า O-NET Reading มักใส่คำแปลไว้รอบตัวคำยากเสมอ (นิยาม/ตัวอย่าง/ตรงข้าม/เหตุผล)',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า impolite (ขึ้นต้น p ใช้ im-) กับ illegal (ขึ้นต้น l ใช้ il-) — มีวิธีจำ Prefix ปฏิเสธยังไง?', 'ทำไม careless (-less) กับ harmful (-ful) จึงสื่อความหมายทางลบได้ทั้งคู่?'],
          cheatSheetId: 'parts-of-speech',
          followUpHomework: 'ทำใบงาน M3-U4 (Missing Adjectives 2) หรือ M3-U16 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'im- / il- / un- (Prefixes เชิงปฏิเสธ)',
            summary: 'หน้า p/m มักใช้ im- (impolite); หน้า l มักใช้ il- (illegal)',
            correct: 'impolite / illegal / careless',
            wrong: 'unpolite / inlegal / careful (ในบริบทไม่อ่านโจทย์)',
          },
          {
            topic: '-ful vs -less ในบริบทเหตุ–ผล',
            summary: 'ระวัง! harmful = เต็มไปด้วยอันตราย (ความหมายลบ), careless = ไม่ระมัดระวัง (ความหมายลบเช่นกัน)',
            correct: 'careless mistakes / plastic waste is harmful',
            wrong: 'careful mistakes / plastic waste is harmless',
          },
        ],
        examScanSteps: [
          '1. ดูชนิดคำที่ช่องว่างต้องการ (หลัง It is = Adj, หน้าคำนาม = Adj, หลัง to = V.1)',
          '2. อ่านความหมายด้านบวกหรือด้านลบจากเหตุผลในประโยค (because... / messy)',
          '3. เลือก Prefix/Suffix ให้ตรงความหมาย (re- = ทำซ้ำ, -less = ไร้, -ful = เต็มไปด้วย)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'Context Clue แบบตัวอย่าง (such as) vs ตรงกันข้าม (While)',
            summary: 'such as ให้ดูตัวอย่าง (owls, bats = กลางคืน); While ให้กลับขั้วจากประโยคหน้า (heavy rain ↔ very dry)',
            correct: 'While north had floods, south remained arid (very dry).',
            wrong: 'While north had floods, south remained very wet.',
          },
          {
            topic: 'Context Clue แบบเหตุ–ผล (After walking 6 hrs...)',
            summary: 'เดินทะเลทราย 6 ชั่วโมงไม่มีน้ำ + ต้องการพักทันที → exhausted = เหนื่อยจัด (very tired)',
            correct: 'exhausted = very tired',
            wrong: 'exhausted = very energetic',
          },
        ],
        examScanSteps: [
          '1. หาคำสัญญาณบริบท: such as / like (ตัวอย่าง), While / but (ตรงข้าม), because / so (เหตุผล)',
          '2. แทนความหมายที่เดาได้กลับลงไปในประโยคว่าอ่านลื่นไหม',
          '3. ตัดช้อยส์ที่ความหมายขัดแย้งกับบริบททิ้งทันที',
        ],
      },
    },
    questionAnalysis: {
      'u18-p1': {
        howToApproach: ['สังเกตบริบท: คุยโทรศัพท์เสียงดังในโรงหนัง (พฤติกรรมไม่สุภาพ)', 'polite ที่ขึ้นต้นด้วย p ใช้ Prefix เชิงปฏิเสธว่า im-'],
        mustKnowRule: 'im- + polite = impolite (ไม่สุภาพ); หลัง It is ใช้ Adjective',
        essentialVocab: [{ term: 'impolite', partOfSpeech: 'adj.', meaning: 'ไม่สุภาพ / เสียมารยาท' }, { term: 'cinema', partOfSpeech: 'n.', meaning: 'โรงภาพยนตร์' }],
        keyTakeaway: 'คุยเสียงดังในโรงหนัง = ไม่สุภาพ (impolite)',
      },
      'u18-p2': {
        howToApproach: ['ดูเหตุผลหลัง because: "didn’t read the questions carefully" (ไม่อ่านโจทย์ให้ดี)', 'ทำให้เกิดข้อผิดพลาดแบบสะเพร่า (care + -less)'],
        mustKnowRule: 'Suffix -less = ปราศจาก/ไม่มี (careless = สะเพร่า/ไม่ระวัง)',
        essentialVocab: [{ term: 'careless', partOfSpeech: 'adj.', meaning: 'สะเพร่า / ไม่ระมัดระวัง' }, { term: 'mistake', partOfSpeech: 'n.', meaning: 'ความผิดพลาด' }],
        keyTakeaway: 'ไม่อ่านโจทย์ให้รอบคอบ → careless mistakes',
      },
      'u18-p3': {
        howToApproach: ['ทอมเขียนส่งแล้วแต่ลายมืออ่านไม่ออก (too messy to read)', 'ครูจึงสั่งให้ "เขียนใหม่อีกครั้ง" (re + write)'],
        mustKnowRule: 'Prefix re- = ทำซ้ำอีกครั้ง (rewrite = เขียนใหม่)',
        essentialVocab: [{ term: 'rewrite', partOfSpeech: 'v.', meaning: 'เขียนใหม่อีกครั้ง' }, { term: 'messy', partOfSpeech: 'adj.', meaning: 'ยุ่งเหยิง / อ่านยาก' }],
        keyTakeaway: 'ลายมือเละให้กลับไปเขียนใหม่ → rewrite',
      },
      'u18-p4': {
        howToApproach: ['ดูตัวอย่าง: "such as owls, bats" (นกฮูก, ค้างคาว) และคำขยาย "hunt at night"', 'จึงเดาได้ว่า nocturnal หมายถึงหากิน/ตื่นตอนกลางคืน'],
        mustKnowRule: 'Context Clue (Example + Definition): such as + ตัวอย่างช่วยแปลคำศัพท์',
        essentialVocab: [{ term: 'nocturnal', partOfSpeech: 'adj.', meaning: 'ที่ออกหากินตอนกลางคืน' }, { term: 'hunt', partOfSpeech: 'v.', meaning: 'ล่า (อาหาร)' }],
        keyTakeaway: 'owls, bats, hunt at night → nocturnal = active at night',
      },
      'u18-p5': {
        howToApproach: ['สังเกตคำเชื่อมตรงข้าม "While" หน้าประโยค', 'ภาคเหนือมี "heavy rain and floods" (ฝนตกน้ำท่วม) ภาคใต้จึงตรงกันข้ามคือแห้งแล้งมาก (very dry)'],
        mustKnowRule: 'Context Clue (Contrast): While / Although ใช้เทียบความหมายตรงข้าม',
        essentialVocab: [{ term: 'arid', partOfSpeech: 'adj.', meaning: 'แห้งแล้งมาก' }, { term: 'flood', partOfSpeech: 'n.', meaning: 'น้ำท่วม' }],
        keyTakeaway: 'While ฝั่งเหนือน้ำท่วม ↔ ฝั่งใต้ต้อง very dry (แห้งแล้ง)',
      },
      'u18-onet1': {
        howToApproach: ['ดูเหตุ–ผล: เดินกลางทะเลทราย 6 ชม. ไม่มีน้ำ + ต้องพักทันที (needed to rest)', 'แสดงว่าอาการ exhausted คือเหนื่อยล้าสุดๆ (very tired)'],
        mustKnowRule: 'Context Clue (Cause & Effect): เดิน 6 ชม. + พักทันที → exhausted = เหนื่อยมาก',
        essentialVocab: [{ term: 'exhausted', partOfSpeech: 'adj.', meaning: 'เหนื่อยล้ามาก / หมดแรง' }, { term: 'desert', partOfSpeech: 'n.', meaning: 'ทะเลทราย' }],
        keyTakeaway: 'เดินทะเลทราย 6 ชม. ต้องพักทันที → exhausted = very tired',
      },
      'u18-onet2': {
        howToApproach: ['อ่านผลกระทบ: สัตว์ทะเลกินพลาสติกเพราะเข้าใจผิดว่าเป็นอาหาร', 'ขยะพลาสติกจึง "เป็นอันตราย" ต่อสัตว์ทะเล (harmful)'],
        mustKnowRule: 'harm + -ful = harmful (เป็นอันตราย / ก่อให้เกิดโทษ)',
        essentialVocab: [{ term: 'harmful', partOfSpeech: 'adj.', meaning: 'เป็นอันตราย' }, { term: 'mistake A for B', partOfSpeech: 'v.phr.', meaning: 'เข้าใจผิดว่า A คือ B' }],
        keyTakeaway: 'สัตว์ทะเลเผลอกินพลาสติก → harmful (เป็นอันตราย)',
      },
      'u18-onet3': {
        howToApproach: ['ดูบริบท: ขับมอเตอร์ไซค์ไม่สวมหมวกกันน็อกในไทย (ผิดกฎหมาย)', 'legal ที่ขึ้นต้นด้วย l ใช้ Prefix ปฏิเสธว่า il- (illegal)'],
        mustKnowRule: 'il- + legal = illegal (ผิดกฎหมาย)',
        essentialVocab: [{ term: 'illegal', partOfSpeech: 'adj.', meaning: 'ผิดกฎหมาย' }, { term: 'helmet', partOfSpeech: 'n.', meaning: 'หมวกนิรภัย' }],
        keyTakeaway: 'ไม่สวมหมวกกันน็อก = ผิดกฎหมาย (illegal)',
      },
    },
  },
  23: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'connectors',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'เขียน 2 ประโยคบนจอ: "It was ___ cold weather that..." กับ "He is ___ old to drive" — ถามว่า weather เติม a ได้ไหม และ old วางหน้าหรือหลัง enough?',
          quickCheckQuestions: ['enough วางหน้าคำนาม หรือ หลังคำนาม?', 'เหตุการณ์ 2 อย่างในอดีต อะไรเกิดก่อนใช้ had + V.3 หรือ V.2?'],
          activityNote: 'ทดสอบความจำตำแหน่ง enough และ a/an หน้า cold weather',
        },
        present: {
          focusSlideHint: 'เน้น 3 สูตร: (1) too + Adj + to V.1 vs Adj + enough + to V.1 vs enough + Noun (2) so + Adj + that vs such (+ a/an) + Adj + Noun + that (3) Past Perfect (had + V.3 เกิดก่อน V.2)',
          notebookSummaryTarget: 'จดสูตร 4 กล่อง: too...to | Adj+enough / enough+N | so vs such | Timeline Past Perfect (had+V.3 → V.2)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET โดยให้วง "คำหลังช่องว่าง" (มีนามไหม/นับได้ไหม) และวงคำว่า "By the time / realized"',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 23 ใน /challenge/grammar',
              steps: ['เปิด Unit 23 แท็บฝึกทำ', 'เช็กตำแหน่ง enough, so/such และ Past Perfect ทั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 23 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงคำหลังช่องว่าง & เขียนเลข 1 / 2 บนเหตุการณ์อดีต',
              steps: ['วงคำว่า boring movie (มีนามเอกพจน์) vs weather (นับไม่ได้) vs difficult (Adj ล้วน)', 'เขียนเลข 1 (had+V.3 เกิดก่อน) และเลข 2 (V.2 เกิดทีหลัง)'],
              deliverable: 'ใบฝึกที่มีเครื่องหมายวิเคราะห์ 8 ข้อ',
            },
            notebook: {
              title: 'จดสูตรแปลงโครงสร้าง 5 ข้อลงสมุด',
              steps: ['จดข้อ 1–5 พร้อมเหตุผลว่าทำไมเลือก too / enough / such a / had+V.3', 'เขียนเตือนจุดหลอก such cold weather (ห้ามใส่ a)'],
              deliverable: 'สรุป 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เชื่อมเหตุ–ผลด้วย too/enough/so/such และเล่าลำดับอดีต 2 เหตุการณ์ด้วย Past Perfect ได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าวาง enough หลัง Adj (old enough) แต่หน้า Noun (enough money) และใช้ had+V.3 กับเหตุการณ์ที่เกิดก่อน',
          channels: {
            system: {
              title: 'ทำใบงาน M2-U9 (School & Education) หรือ M2-U7',
              steps: ['เข้า /challenge/worksheets/M2-U9', 'ทำโจทย์คำศัพท์การเรียนในระบบ'],
              resourceRef: '/challenge/worksheets/M2-U9',
              deliverable: 'คะแนนใบงาน M2-U9',
            },
            paper: {
              title: 'ใบภารกิจ Why Did We Miss the Bus?',
              steps: ['เรียงเหตุการณ์เช้าสาย 2 คู่ด้วย Past Perfect (By the time..., I had...)', 'แปลงประโยคปัญหาเดียวกันเป็น too...to และ so...that'],
              deliverable: 'ใบงานเหตุ–ผลและอดีต 1 แผ่น',
            },
            notebook: {
              title: 'เขียน 3 ประโยค "เช้าวันที่พลาดรถ/สอบ"',
              steps: ['แต่ง 1 ข้อใช้ too...to หรือ enough', 'แต่ง 1 ข้อใช้ so...that / such...that และ 1 ข้อใช้ By the time + V.2, S + had + V.3'],
              deliverable: 'ประโยค 3 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "enough money กับ old enough ต่างกันอย่างไร และ weather หลัง such ใส่ a ไหม?"',
          summaryTakeaway: 'Adj + enough / enough + Noun • so + Adj + that / such (+ a/an) + Adj + N + that • เกิดก่อนในอดีตใช้ had + V.3',
        },
      },
      tbl: {
        taskType: 'comparing',
        focusType: 'focused',
        realWorldContext: 'การเล่าและสรุปสาเหตุเหตุการณ์วุ่นๆ ตอนเช้า (Why Did We Miss the Bus?)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'เล่าสถานการณ์สั้น: "ถึงป้ายรถเมล์ 7.30 น. รถออกไปแล้ว! ลืมกุญแจไว้ที่บ้าน! กระเป๋าหนักมาก!" — ถามนักเรียนว่าจะอธิบายลำดับเหตุการณ์และสาเหตุยังไง',
          schemaQuestions: ['รถออก "ก่อน" ที่เราจะถึงป้าย จะบอกลำดับว่าอันไหนเกิดก่อนยังไง?', 'กระเป๋าหนักจนยกไม่ไหว ใช้สำนวนภาษาอังกฤษว่าอะไร?'],
          usefulLanguage: [
            { phrase: 'By the time we arrived, the bus had left.', meaning: 'กว่าเราจะมาถึง รถเมล์ก็ออกไปแล้ว (เกิดก่อนใช้ had+V.3)' },
            { phrase: 'too heavy to carry / not light enough to...', meaning: 'หนักเกินกว่าจะถือ / ไม่เบาพอที่จะ...' },
            { phrase: 'so difficult that... / such cold weather that...', meaning: 'ยากมากจนกระทั่ง... / อากาศหนาวมากจน...' },
          ],
          taskFraming: 'ภารกิจ: ทีมเล่าเรื่อง 1 เหตุการณ์วุ่นๆ ("ไปไม่ทัน/ลืมของ/หนังน่าเบื่อ") โดยต้องบอกลำดับก่อน–หลัง (had+V.3) และเหตุ–ผล 2 รูปแบบ',
        },
        taskCycle: {
          taskGoal: 'เรียงลำดับอดีต 2 เหตุการณ์และแปลงโครงสร้างบอกเหตุ–ผลให้ชัดเจนโดยไม่สับสน so/such และตำแหน่ง enough',
          communicationGap: 'สมาชิกแต่ละคนถือการ์ดเหตุการณ์ย่อยคนละใบ ต้องต่อ Timeline ให้ถูกว่าอันไหนเกิดก่อน-หลังแล้วสรุปสาเหตุ',
          outcome: 'เรื่องเล่า 3 ประโยค (Timeline + Result Clauses) เพื่อรายงานหน้าชั้น',
          channels: {
            system: {
              title: 'เสริมคำศัพท์ใน M2-U9 / M2-U7',
              steps: ['เข้า /challenge/worksheets/M2-U9', 'ทำแบบฝึกทบทวนคำศัพท์'],
              resourceRef: '/challenge/worksheets/M2-U9',
              deliverable: 'คะแนน M2-U9',
            },
            paper: {
              title: 'ใบเรียง Timeline & แปลงประโยคเหตุ–ผล',
              steps: ['เรียงการ์ด 2 เหตุการณ์ลงช่อง เกิดก่อน (1: had+V.3) → เกิดทีหลัง (2: V.2)', 'เขียนสรุปสาเหตุด้วย too...to และ so...that'],
              deliverable: 'ใบ Timeline และสรุปผล 1 แผ่น',
            },
            notebook: {
              title: 'เรื่องเล่า 3 ประโยคในสมุด',
              steps: ['เขียนประโยคลำดับอดีต (When/By the time..., ... had + V.3) 1 ข้อ', 'เขียนสรุปสาเหตุด้วย so/such และ too/enough อย่างละ 1 ข้อ'],
              deliverable: 'เรื่องเล่า 3 ข้อในสมุด',
            },
          },
          planningChecklist: ['เหตุการณ์ที่เกิดก่อนในอดีตใช้ had + V.3 แล้วใช่ไหม', 'such + นามนับไม่ได้ (weather) ไม่ได้ใส่ a/an แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 คู่อ่านเรื่องสั้นของตนหน้าชั้น แล้วให้เพื่อนชี้ว่าเหตุการณ์ไหนเกิดก่อน',
          teacherFeedbackFocus: 'ย้ำจุดพลาดประจำ: enough วางหน้า Noun หลัง Adj และ weather เป็นนามนับไม่ได้ห้ามใส่ a',
        },
        languageFocus: {
          noticingPrompts: ['ดูข้อ O-NET 3: It was such cold weather — ทำไมข้อ 3 ใช้ such a แต่ข้อนี้ไม่มี a?', 'ดูข้อ O-NET 2: Sara got home, realized she had left — ทำไมคำว่า left ถึงต้องใช้ had left?'],
          cheatSheetId: 'connectors',
          followUpHomework: 'ทำใบงาน M3-U4 (Missing Adjectives 2) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'ตำแหน่งของ enough กับ Adjective vs Noun',
            summary: 'วาง "หลัง" Adjective (old enough) แต่วาง "หน้า" คำนาม (enough money)',
            correct: 'old enough to drive / have enough money',
            wrong: 'enough old to drive / have money enough',
          },
          {
            topic: 'so + Adj + that vs such (+ a/an) + Adj + Noun + that',
            summary: 'ถ้ามี "คำนาม" ตามหลังให้ใช้ such (นับไม่ได้ห้ามใส่ a/an เช่น such cold weather)',
            correct: 'so difficult that... / such a boring movie / such cold weather',
            wrong: 'such difficult that... / so a boring movie / such a cold weather',
          },
        ],
        examScanSteps: [
          '1. ดูหลังช่องว่าง: มีคำนามไหม? ไม่มีนามล้วน Adj → so | มีนาม → such',
          '2. ถ้าใช้ such กับนามเอกพจน์นับได้ใส่ a/an (such a boring movie) แต่นามนับไม่ได้ห้ามใส่ (such cold weather)',
          '3. เช็ก enough: Adj + enough (old enough) vs enough + Noun (enough money)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'เหตุการณ์เกิดก่อน (had + V.3) vs เกิดทีหลัง (V.2)',
            summary: 'By the time + V.2 (arrived) = เหตุการณ์แรกจบไปแล้วก่อนอีกเหตุการณ์มาถึง จึงใช้ had + V.3',
            correct: 'By the time they arrived, the fire had destroyed it.',
            wrong: 'By the time they arrived, the fire destroyed it.',
          },
          {
            topic: 'realized / found out + เหตุการณ์ก่อนหน้า',
            summary: 'เพิ่งมานึกขึ้นได้ (realized = V.2) ว่าได้ลืมของไว้ก่อนหน้านั้นแล้ว (had left)',
            correct: 'She realized she had left her keys.',
            wrong: 'She realized she leaves her keys.',
          },
        ],
        examScanSteps: [
          '1. มองหาคำบอกลำดับ: By the time..., When S + V.2, realized / found out that...',
          '2. ถามตัวเองว่าช่องว่างเกิด "ก่อน" หรือ "หลัง" กริยา V.2 ที่ให้มา',
          '3. เกิดก่อนในอดีตเสมอ → เลือก had + V.3 (Past Perfect)',
        ],
      },
    },
    questionAnalysis: {
      'u23-p1': {
        howToApproach: ['สังเกตความหมายเชิงลบ: หนักเกินกว่าจะยกขึ้นบันไดได้', 'ใช้โครงสร้างคู่กัน too + Adj + (for me) + to + V.1'],
        mustKnowRule: 'too + Adj/Adv + (for someone) + to + V.1 = ...เกินกว่าจะ...',
        essentialVocab: [{ term: 'suitcase', partOfSpeech: 'n.', meaning: 'กระเป๋าเดินทาง' }, { term: 'upstairs', partOfSpeech: 'adv.', meaning: 'ชั้นบน' }],
        keyTakeaway: 'หนักเกินไปที่จะยก → ใช้คู่ too ... to',
      },
      'u23-p2': {
        howToApproach: ['คำว่า old เป็น Adjective (อายุมาก)', 'enough ต้องวางตามหลัง Adjective เสมอ'],
        mustKnowRule: 'Adjective + enough + to V.1 (โตพอที่จะ...)',
        essentialVocab: [{ term: 'driver’s license', partOfSpeech: 'n.', meaning: 'ใบขับขี่' }, { term: 'enough', partOfSpeech: 'adv./det.', meaning: 'เพียงพอ' }],
        keyTakeaway: 'Adj + enough → old enough (ไม่ใช้ enough old)',
      },
      'u23-p3': {
        howToApproach: ['ดูหลังช่องว่าง: "boring movie" มีคำนามเอกพจน์นับได้ (movie) อยู่ด้วย', 'ต้องใช้ such + a + Adj + Noun (+ that)'],
        mustKnowRule: 'such + a/an + Adj + Singular Countable Noun + that',
        essentialVocab: [{ term: 'boring', partOfSpeech: 'adj.', meaning: 'น่าเบื่อ' }, { term: 'fall asleep', partOfSpeech: 'v.phr.', meaning: 'เผลอหลับ' }],
        keyTakeaway: 'มีคำนามเอกพจน์ (boring movie) + that → such a',
      },
      'u23-p4': {
        howToApproach: ['เจอคำเชื่อม "By the time the firefighters arrived (V.2)"', 'ไฟไหม้โกดังเกิดจบไป "ก่อน" นักดับเพลิงจะมาถึง จึงใช้ had + V.3'],
        mustKnowRule: 'By the time + S + V.2, S + had + V.3 (Past Perfect)',
        essentialVocab: [{ term: 'by the time', partOfSpeech: 'conj.', meaning: 'เมื่อถึงเวลาที่ / กว่าที่...' }, { term: 'warehouse', partOfSpeech: 'n.', meaning: 'โกดังสินค้า' }],
        keyTakeaway: 'By the time + V.2 → อีกฝั่งเกิดก่อนใช้ had destroyed',
      },
      'u23-p5': {
        howToApproach: ['คำว่า money เป็นคำนาม (เงิน)', 'enough เมื่อคู่กับคำนามต้องวาง "หน้า" คำนาม'],
        mustKnowRule: 'enough + Noun (enough money = เงินเพียงพอ)',
        essentialVocab: [{ term: 'right now', partOfSpeech: 'adv.', meaning: 'ตอนนี้' }, { term: 'buy', partOfSpeech: 'v.', meaning: 'ซื้อ' }],
        keyTakeaway: 'enough วางหน้าคำนาม → enough money',
      },
      'u23-o1': {
        howToApproach: ['หลังช่องว่างที่ 1 มีแค่ difficult (Adjective ล้วน ไม่มีคำนาม)', 'ตามด้วยอนุประโยคผลลัพธ์ (none of the students could answer) จึงใช้ so ... that'],
        mustKnowRule: 'so + Adjective/Adverb + that + S + V = ...มากเสียจนกระทั่ง...',
        essentialVocab: [{ term: 'difficult', partOfSpeech: 'adj.', meaning: 'ยาก' }, { term: 'none of', partOfSpeech: 'pron.', meaning: 'ไม่มีเลยสักคน' }],
        keyTakeaway: 'difficult ล้วนๆ ไม่มีคำนาม → so ... that',
      },
      'u23-o2': {
        howToApproach: ['ลำดับเหตุการณ์: กลับถึงบ้าน (got) → เพิ่งนึกได้ (realized) ว่าลืมกุญแจไว้ก่อนหน้านี้', 'เหตุการณ์ลืมเกิดก่อน จึงใช้ had left'],
        mustKnowRule: 'S + realized (V.2) + (that) + S + had + V.3',
        essentialVocab: [{ term: 'realize', partOfSpeech: 'v.', meaning: 'ตระหนัก / เพิ่งนึกได้' }, { term: 'leave', partOfSpeech: 'v.', meaning: 'ทิ้งไว้ / ลืมไว้' }],
        keyTakeaway: 'ลืมกุญแจเกิดก่อนตอนรู้ตัว (realized) → had left',
      },
      'u23-o3': {
        howToApproach: ['ดูคำนามหลัง cold: "weather" (สภาพอากาศ — นามนับไม่ได้)', 'มีคำนามจึงใช้ such แต่ห้ามใส่ a/an เด็ดขาด'],
        mustKnowRule: 'such + Adj + Uncountable Noun / Plural Noun + that (ห้ามใส่ a/an)',
        essentialVocab: [{ term: 'weather', partOfSpeech: 'n.(U)', meaning: 'สภาพอากาศ' }, { term: 'freeze', partOfSpeech: 'v.', meaning: 'จับตัวเป็นน้ำแข็ง' }],
        keyTakeaway: 'cold weather นับไม่ได้ → ใช้ such เฉยๆ (ห้าม such a)',
      },
    },
  },
};
