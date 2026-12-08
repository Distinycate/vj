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

export const DUAL_MODE_M1: Record<number, UnitEnrichmentEntry> = {
  1: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'modals-sva',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ขึ้น 2 ประโยคบนจอ: "My brother watch TV" vs "My brother watches TV" แล้วถามว่าประโยคไหนฟังดูสมบูรณ์ใน 10 วินาที',
          quickCheckQuestions: [
            'ถ้าประธานมี 1 คน (He/She/A boy) กริยาต้องเติม s หรือไม่?',
            'ถ้าถามราคา "40 baht" ใช้ Who หรือ How much?',
          ],
          activityNote: 'สุ่มชื่อนักเรียน 2 คนด้วยวงล้อเพื่อทายก่อนเข้าสู่เนื้อหา',
        },
        present: {
          focusSlideHint: 'เน้นกฎ 2 ข้อ: ประธานเอกพจน์กริยาเติม s/es + หลัง do/does/did ใช้ V.1 ไม่ผัน และวิธีดู "คำตอบ" เพื่อเลือก WH-Question',
          notebookSummaryTarget: 'จดตาราง S เอกพจน์ vs พหูพจน์ + สูตรจับคู่ WH 6 คำ (Who / Whose / Where / When / How much / How often)',
        },
        practice: {
          guidedModeTip: 'ใช้สไลด์ฝึกทำ 5 ข้อ + ข้อสอบ O-NET 3 ข้อ โดยให้นักเรียนบอกประธานหรือคำตอบก่อนเปิดเฉลย',
          channels: {
            system: {
              title: 'เช็กความเข้าใจบน /challenge/grammar',
              steps: ['เปิด Unit 1 แท็บฝึกทำในมือถือ/คอมพ์', 'กดตอบ 5 ข้อฝึกทำและอ่านจุดสังเกตทีละข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนนฝึกทำในระบบ 5/5 ข้อ',
            },
            paper: {
              title: 'วงประธานและคำตอบในใบโจทย์',
              steps: ['ขีดเส้นใต้ประธานในข้อ 1–5 (หน้าคำว่า of/in/on)', 'วงกลมคำตอบของบทสนทนาเพื่อจับคู่ WH-Word'],
              deliverable: 'ใบโจทย์ที่มีรอยขีดจุดสังเกตครบ 8 ข้อ',
            },
            notebook: {
              title: 'เขียน Clue + เหตุผลตัด 2 ช้อยส์ลงสมุด',
              steps: ['เขียนเลขข้อ 1–5 ลงสมุด', 'บันทึกว่าข้อไหนเป็นประธานเอกพจน์/พหูพจน์ และตัด 2 ช้อยส์เพราะอะไร'],
              deliverable: 'บันทึก Clue 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'นักเรียนสร้างคำถาม WH และประโยค S+V+O เกี่ยวกับชีวิตประจำวันของตนเองได้ถูกต้องทั้งเอกพจน์–พหูพจน์',
          peerCheckPrompt: 'แลกสมุด/ใบงานกับเพื่อน ตรวจว่าประธานเอกพจน์เติม s ครบ และหลัง did/does ใช้ V.1 ไม่ผัน',
          channels: {
            system: {
              title: 'ทำใบงานออนไลน์ M1-U1 (Verbs)',
              steps: ['เข้าหน้า /challenge/worksheets เลือก M1-U1', 'ทำโจทย์คำกริยาให้ได้ 2–3 ดาว'],
              resourceRef: '/challenge/worksheets/M1-U1',
              deliverable: 'บันทึกคะแนน M1-U1 บนแดชบอร์ดครู',
            },
            paper: {
              title: 'บัตรข้อมูล Student Profile (4 คำถาม)',
              steps: ['จับคู่ถาม-ตอบ 4 คำถาม (Who / Where / How often / Whose)', 'เขียนคำตอบของเพื่อนเป็นประโยคเต็มในใบกระดาษ'],
              deliverable: 'การ์ดข้อมูลเพื่อน 4 ประโยค',
            },
            notebook: {
              title: 'แต่งประโยค "ชีวิตประจำวันของฉันและเพื่อน" 4 ข้อ',
              steps: ['แต่งประโยคบอกเล่า 2 ข้อ (ใช้ I 1 ข้อ และ He/She 1 ข้อ)', 'แต่งประโยคปฏิเสธอดีต (didn’t + V.1) 1 ข้อ + คำถาม WH 1 ข้อ'],
              deliverable: 'ประโยค 4 ข้อในสมุดที่ผ่านการตรวจคู่',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนลงสมุด 1 บรรทัด: "หลัง did not กริยาต้องเป็นรูปใด? และถามความถี่ใช้คำว่าอะไร?"',
          summaryTakeaway: 'ประธานคนเดียวกริยาเติม s • หลัง do/does/did ใช้ V.1 • เลือก WH ดูที่คำตอบ',
        },
      },
      tbl: {
        taskType: 'information_gap',
        focusType: 'focused',
        realWorldContext: 'การสัมภาษณ์เก็บข้อมูลเพื่อนใหม่เข้าชมรมโรงเรียน (School Club Member Card)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ครูแสดงบัตรสมาชิกชมรมที่มีช่องว่าง 4 ช่อง (ผู้ปกครอง/ที่อยู่/ความถี่การซ้อม/เจ้าของอุปกรณ์) แล้วถามว่าต้องถามเพื่อนอย่างไร',
          schemaQuestions: ['เวลาเจอเพื่อนใหม่ อยากรู้ข้อมูล 4 อย่างนี้ควรถามว่าอะไรเป็นภาษาอังกฤษ?', 'ถ้าถามถึงสิ่งของคนอื่นจะขึ้นต้นอย่างไร?'],
          usefulLanguage: [
            { phrase: 'How often do you ...?', meaning: 'คุณทำ...บ่อยแค่ไหน?' },
            { phrase: 'Whose ... is this?', meaning: '...นี้เป็นของใคร?' },
            { phrase: 'He/She usually ...', meaning: 'เขา/เธอมักจะ...' },
            { phrase: 'didn’t + V.1', meaning: 'ไม่ได้ทำ (ในอดีต)' },
          ],
          taskFraming: 'ภารกิจ: นักเรียนจับคู่สัมภาษณ์เพื่อนเพื่อกรอก Club Card ให้สมบูรณ์ แล้วนำเสนอข้อมูลเพื่อน 2 ประโยค',
        },
        taskCycle: {
          taskGoal: 'แลกเปลี่ยนข้อมูลจริงระหว่างคู่ให้ครบทั้ง 4 ช่องโดยใช้คำถาม WH และเขียนรายงานผลในรูปบุรุษที่ 3',
          communicationGap: 'ต่างฝ่ายต่างไม่รู้ตารางกิจกรรมและสิ่งของประจำตัวของเพื่อน จนกว่าจะถามด้วย WH-Questions',
          outcome: 'บัตรข้อมูลสมาชิกชมรม 1 ใบ (หรือบันทึกสัมภาษณ์ 4 ประโยค) พร้อมรายงานหน้าชั้น',
          channels: {
            system: {
              title: 'ฝึกคำกริยาบริบทผ่าน M1-U1 หลังสัมภาษณ์',
              steps: ['ทำแบบฝึก M1-U1 บน /challenge/worksheets/M1-U1', 'เทียบคำกริยาที่ใช้บรรยายกิจวัตรเพื่อน'],
              resourceRef: '/challenge/worksheets/M1-U1',
              deliverable: 'ผลใบงาน M1-U1 ในระบบ',
            },
            paper: {
              title: 'ใบภารกิจ Club Member Interview Card',
              steps: ['แบ่งคู่ A/B ถามคำถาม 4 ช่องลงในกระดาษ', 'เขียนสรุปข้อมูลเพื่อนเป็นประโยค S+V+O 4 บรรทัด'],
              deliverable: 'การ์ดสัมภาษณ์ 1 แผ่นต่อคน',
            },
            notebook: {
              title: 'ตารางสัมภาษณ์ 4 ช่องในสมุด',
              steps: ['ตีตาราง 4 ช่อง (Who / Where / How often / Whose) ลงสมุด', 'จดคำถามที่ใช้ถามและเขียนคำตอบเพื่อนเป็น He/She + กริยา'],
              deliverable: 'ตารางสัมภาษณ์สมบูรณ์ในสมุด',
            },
          },
          planningChecklist: ['ขึ้นต้นคำถาม WH ตรงกับคำตอบที่ต้องการหรือยัง', 'เวลาเขียนรายงาน He/She เติม -s ที่กริยาแล้วหรือยัง'],
          reportFormat: 'สุ่ม 3 คู่ด้วยวงล้อ เล่าข้อมูลเพื่อนคนละ 2 ประโยค (ครูยังไม่แก้ไวยากรณ์ระหว่างเล่า)',
          teacherFeedbackFocus: 'ชื่นชมความชัดเจนของข้อมูลที่สื่อสารได้ แล้วจดประโยคที่ลืมเติม -s หรือใช้ WH สลับไว้บนกระดาน',
        },
        languageFocus: {
          noticingPrompts: [
            'ดูประโยคที่เพื่อนรายงานว่า "She watch cartoons" — ขาดอะไรไป?',
            'ทำไมประโยค "She did not went" ถึงผิด? สังเกตหน้าที่ของ did',
          ],
          cheatSheetId: 'modals-sva',
          followUpHomework: 'ทำใบงาน M1-U2 (Fill in the Verbs) ในระบบเพื่อย้ำการผันกริยา',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'ประธานยาวมีคำว่า of / in ขั้นกลาง',
            summary: 'ดูประธานตัวหน้าสุดก่อนบุพบท ไม่ใช่คำนามตัวท้ายที่เติม s',
            correct: 'The box of chocolates is on the table.',
            wrong: 'The box of chocolates are on the table.',
          },
          {
            topic: 'กริยาช่วยตระกูล Do (do / does / did)',
            summary: 'เมื่อมี does/did แล้ว กริยาแท้ต้องกลับเป็น V.1 ไม่ผันเสมอ',
            correct: 'She did not go to school yesterday.',
            wrong: 'She did not went to school yesterday.',
          },
        ],
        examScanSteps: [
          '1. หาประธานหลักหน้ากริยา (ตัดส่วนขยายหลัง of/in/with ออกก่อน)',
          '2. เช็กว่ามี do/does/did/don’t/doesn’t/didn’t อยู่หน้าช่องว่างหรือไม่',
          '3. ตัดช้อยส์ V.ing ลอยๆ และ to+V.1 ที่เป็นกริยาแท้ไม่ได้ทิ้งทันที',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'Who’s vs Whose',
            summary: 'Whose ต้องตามด้วยคำนามเพื่อถามความเป็นเจ้าของ ส่วน Who’s = Who is',
            correct: 'Whose bag is this? — It is Anna’s.',
            wrong: 'Who’s bag is this? — It is Anna’s.',
          },
          {
            topic: 'How much vs How many',
            summary: 'ถามราคาและนามนับไม่ได้ใช้ How much ส่วนถามจำนวนนับได้พหูพจน์ใช้ How many',
            correct: 'How much is this ticket? — 40 baht.',
            wrong: 'How many is this ticket? — 40 baht.',
          },
        ],
        examScanSteps: [
          '1. อ่าน "คำตอบ" ของอีกฝ่ายก่อนอ่านคำถาม',
          '2. แปลงคำตอบเป็นหมวด: คน(Who) / เจ้าของ(Whose) / เวลา(When) / ความถี่(How often) / ราคา(How much)',
          '3. เช็กโครงสร้างกริยาช่วยหลัง WH ให้ตรงกับคำตอบ',
        ],
      },
    },
    questionAnalysis: {
      'u1-p1': {
        howToApproach: ['วงคำว่า "every Saturday morning" เพื่อระบุ Present Simple', 'ดูประธาน My younger brother (1 คน = เอกพจน์) แล้วตัด V.ing / to V.1 ทิ้ง'],
        mustKnowRule: 'Present Simple ประธานเอกพจน์ กริยาลงท้าย -ch/-sh/-s/-x/-o ต้องเติม -es',
        essentialVocab: [{ term: 'cartoon', partOfSpeech: 'n.', meaning: 'การ์ตูน' }, { term: 'every Saturday', partOfSpeech: 'adv.', meaning: 'ทุกวันเสาร์' }],
        keyTakeaway: 'ประธานคนเดียว กริยาเติม s/es — ห้ามเลือก V.ing หรือ to V.1 เป็นกริยาแท้',
      },
      'u1-p2': {
        howToApproach: ['สังเกตคำว่า "did not" หน้าช่องว่างก่อนคำว่า yesterday', 'จำกฎเหล็กหลัง do/does/did ต้องตามด้วย V.1 รูปเดิมเท่านั้น'],
        mustKnowRule: 'did not + V.1 (Infinitive without to) แม้จะมีคำบอกเวลาอดีตอย่าง yesterday',
        essentialVocab: [{ term: 'hand in', partOfSpeech: 'phr.v.', meaning: 'ส่งงาน / ส่งการบ้าน' }, { term: 'yesterday', partOfSpeech: 'adv.', meaning: 'เมื่อวานนี้' }],
        keyTakeaway: 'เจอ did / does / do เมื่อไร กริยาข้างหลังต้องถอดรูปกลับเป็น V.1 ทันที',
      },
      'u1-p3': {
        howToApproach: ['ดูคำหลังช่องว่างทันทีคือคำนาม "notebook"', 'ดูคำตอบ "It is Nida’s" (แสดงความเป็นเจ้าของด้วย ’s)'],
        mustKnowRule: 'Whose + Noun = ...ของใคร (ใช้ถามความเป็นเจ้าของ)',
        essentialVocab: [{ term: 'notebook', partOfSpeech: 'n.', meaning: 'สมุดบันทึก' }, { term: 'teacher’s desk', partOfSpeech: 'n.', meaning: 'โต๊ะครู' }],
        keyTakeaway: 'คำตอบมี ’s หรือคำแสดงเจ้าของ → ถามด้วย Whose + คำนาม',
      },
      'u1-p4': {
        howToApproach: ['ข้ามไปอ่านคำตอบ "At 8:30 a.m." ก่อน', 'เลือกระหว่าง What time / When กับตัวหลอกอย่าง Where / How often'],
        mustKnowRule: 'At + เวลาตามนาฬิกา (8:30 a.m.) ตอบคำถาม What time (กี่โมง)',
        essentialVocab: [{ term: 'library', partOfSpeech: 'n.', meaning: 'ห้องสมุด' }, { term: 'on weekdays', partOfSpeech: 'prep.phr.', meaning: 'ในวันธรรมดา (จันทร์–ศุกร์)' }],
        keyTakeaway: 'คำตอบระบุชั่วโมง/นาที (At 8:30 a.m.) ให้เลือก What time',
      },
      'u1-p5': {
        howToApproach: ['เจอ "The basket of fresh apples" ให้ขีดฆ่าส่วนขยาย "of fresh apples" ออก', 'เหลือประธานแท้จริงคือ The basket (1 ใบ) จึงเลือกกริยาเอกพจน์'],
        mustKnowRule: 'โครงสร้าง [N1 + of + N2] ให้ผันกริยาตาม N1 ตัวหน้าสุดเสมอ',
        essentialVocab: [{ term: 'basket', partOfSpeech: 'n.', meaning: 'ตะกร้า' }, { term: 'heavy', partOfSpeech: 'adj.', meaning: 'หนัก' }],
        keyTakeaway: 'เห็น of ให้มองคำนามตัวหน้า — The basket ใบเดียวใช้ is',
      },
      'u1-onet1': {
        howToApproach: ['อ่านคำตอบของ Ken คือ "At 9 o’clock"', 'ตัดช้อยส์ถามคน/สถานที่/ราคาออก เหลือคำถามเวลา (When)'],
        mustKnowRule: 'When / What time ใช้ถามเวลาที่ระบุในคำตอบ (At 9 o’clock)',
        essentialVocab: [{ term: 'supposed to', partOfSpeech: 'adj.phr.', meaning: 'ควรจะ / มีกำหนดจะ' }, { term: 'bus station', partOfSpeech: 'n.', meaning: 'สถานีรถบัส' }],
        keyTakeaway: 'ข้อสอบบทสนทนา O-NET ให้ดูคำตอบของคู่สนทนาก่อนเลือก WH-Word',
      },
      'u1-onet2': {
        howToApproach: ['สังเกตโครงสร้างขึ้นต้นประโยค "One of the + นามพหูพจน์"', 'ระวังอย่าเผลอผันตามคำว่า disasters ที่อยู่ติดช่องว่าง'],
        mustKnowRule: 'One of the + Plural Noun + Singular Verb (มีเพียง "หนึ่งเดียว" จึงใช้ is/was)',
        essentialVocab: [{ term: 'destructive', partOfSpeech: 'adj.', meaning: 'ที่ทำลายล้าง' }, { term: 'earthquake', partOfSpeech: 'n.', meaning: 'แผ่นดินไหว' }],
        keyTakeaway: 'One of the ... กริยาเป็นเอกพจน์ (is) เสมอ!',
      },
      'u1-onet3': {
        howToApproach: ['ดูคำตอบ "Hardly ever" (แทบจะไม่เคยเลย)', 'ระบุว่านี่คือคำบอกความถี่ จึงต้องถามด้วย How often'],
        mustKnowRule: 'คำตอบความถี่ (always, usually, hardly ever, twice a week) ถามด้วย How often',
        essentialVocab: [{ term: 'hardly ever', partOfSpeech: 'adv.', meaning: 'แทบจะไม่เคยเลย' }, { term: 'exercise', partOfSpeech: 'v.', meaning: 'ออกกำลังกาย' }],
        keyTakeaway: 'คำตอบเป็นความถี่ (รวมถึง hardly ever / never) = ถามด้วย How often',
      },
    },
  },
  3: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'tenses',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'โชว์ 3 คำสัญญาณ: "right now" / "every day" / "last night" ให้เด็กยกนิ้ว 1-2-3 ตามลำดับ Tense ที่ถูกต้อง',
          quickCheckQuestions: ['คำไหนแปลว่ากำลังทำตอนนี้?', 'ถ้าเกิดจบไปแล้วเมื่อคืนต้องใช้กริยาช่องไหน?'],
          activityNote: 'เล่นทายเร็ว 3 รอบสร้างความตื่นตัวก่อนเปิดสไลด์',
        },
        present: {
          focusSlideHint: 'เน้นให้วง Time Signals ก่อนเสมอ แล้วแยก 3 Tense: จริง/ประจำ (V1) vs กำลังเกิด (is/am/are + V.ing) vs จบในอดีต (V2)',
          notebookSummaryTarget: 'จดตาราง 3 Tense + Time Clues ประจำแต่ละ Tense + กริยาเปลี่ยนรูป 5 คู่ยอดฮิต',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + ข้อสอบ O-NET 3 ข้อ โดยบังคับให้เด็กชี้ Time Clue ก่อนดูช้อยส์',
          channels: {
            system: {
              title: 'ทวน Time Clues ที่ /challenge/grammar',
              steps: ['เปิด Unit 3 ในคู่มือแกรมม่า', 'ทำข้อฝึกและเทียบกับตาราง 12 Tenses'],
              resourceRef: '/challenge/grammar',
              deliverable: 'ทำโจทย์ Unit 3 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงคำบอกเวลา 8 ข้อ',
              steps: ['วงกลมคำบอกเวลา (Listen!, last summer, every December) ทุกข้อ', 'เขียนกำกับข้างข้อว่าเป็น Present Simple / Cont / Past'],
              deliverable: 'ใบโจทย์ที่วงสัญญาณเวลาครบ',
            },
            notebook: {
              title: 'ตาราง 3 ช่อง Clue → Tense → Verb',
              steps: ['ตีตาราง 3 ช่องในสมุดสำหรับข้อ 1–5', 'เขียนคำบอกเวลา → ชื่อ Tense → กริยาที่ถูกต้อง'],
              deliverable: 'ตารางวิเคราะห์ 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เขียนเล่าเปรียบเทียบกิจวัตรประจำวัน สิ่งที่กำลังเกิดขึ้นตอนนี้ และเหตุการณ์เมื่อวานได้อย่างถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าประโยคอดีตใช้ V.2 และประโยคกำลังทำมี is/am/are ครบคู่กับ V.ing',
          channels: {
            system: {
              title: 'ทำใบงาน M1-U2 (Fill in the Verbs)',
              steps: ['เข้า /challenge/worksheets/M1-U2', 'เลือกกริยาให้ตรงกับบริบทและ Tense'],
              resourceRef: '/challenge/worksheets/M1-U2',
              deliverable: 'คะแนนใบงาน M1-U2 ในระบบ',
            },
            paper: {
              title: 'การ์ด 3 ช่วงเวลา (Yesterday / Every Day / Now)',
              steps: ['เติมการ์ดข่าวสั้น 3 ย่อหน้าให้ตรง Time Signal', 'วง Time Clue ที่ใช้ตัดสินใจ'],
              deliverable: 'ใบการ์ดข่าว 3 ช่วงเวลา',
            },
            notebook: {
              title: 'เขียน "3 ประโยค 3 เวลา" ของตัวเอง',
              steps: ['เขียน 1 ประโยคทำประจำ (every day)', 'เขียน 1 ประโยคกำลังทำ (now) และ 1 ประโยคเมื่อวาน (yesterday)'],
              deliverable: '3 ประโยค 3 Tense ในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "ถ้าเห็น Between 2011 and 2016 ใช้ Tense อะไร?"',
          summaryTakeaway: 'วงกลม Time Clue ก่อนเสมอ • อดีตที่จบแล้ว (last/yesterday/ปีเก่า) ใช้ V.2',
        },
      },
      tbl: {
        taskType: 'comparing',
        focusType: 'focused',
        realWorldContext: 'การเขียนไดอารี่เปรียบเทียบชีวิตประจำวัน vs สิ่งที่เกิดขึ้นเมื่อวาน',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์บันทึกภาพ 2 วันของนักเรียนสมมติ (วันปกติ vs วันเกิดเหตุฝนตกเมื่อวาน) แล้วถามว่าต่างกันอย่างไร',
          schemaQuestions: ['เวลาเล่าเรื่องเมื่อวาน กับเรื่องที่ทำทุกเช้า คำกริยาเปลี่ยนไปไหม?', 'คำไหนช่วยบอกเวลาให้คนอ่านรู้ว่าเกิดเมื่อไหร่?'],
          usefulLanguage: [
            { phrase: 'every morning / usually', meaning: 'ทุกเช้า / โดยปกติ (Present Simple)' },
            { phrase: 'right now / Look!', meaning: 'ตอนนี้เลย / ดูสิ (Present Continuous)' },
            { phrase: 'last night / yesterday', meaning: 'เมื่อคืน / เมื่อวาน (Past Simple)' },
            { phrase: 'run out of / carry out', meaning: 'หมด / ดำเนินการวิจัย' },
          ],
          taskFraming: 'ภารกิจ: จัดแยกการ์ดเหตุการณ์ 6 ใบลงในตาราง "ทำประจำ / กำลังทำ / เกิดขึ้นแล้ว" และเขียนบันทึกเปรียบเทียบ 3 ประโยค',
        },
        taskCycle: {
          taskGoal: 'จำแนกเหตุการณ์ตามช่วงเวลาได้แม่นยำและสร้างบันทึกประจำวัน 3 ช่วงเวลาของตนเอง',
          communicationGap: 'การ์ดเหตุการณ์ถูกคละเวลา นักเรียนต้องถกเถียงในคู่เพื่อจัดหมวดและขยายความให้ตรงเวลา',
          outcome: 'ตาราง 3 ช่วงเวลาพร้อมประโยคเปรียบเทียบ 3 ข้อและนำเสนอหน้าชั้น',
          channels: {
            system: {
              title: 'ฝึกจับคู่กริยากับ M1-U2',
              steps: ['เข้า /challenge/worksheets/M1-U2', 'เลือกกริยาเติมช่องว่างให้ถูก Tense'],
              resourceRef: '/challenge/worksheets/M1-U2',
              deliverable: 'ผลคะแนน M1-U2',
            },
            paper: {
              title: 'ใบจัดหมวด Timeline 3 ช่อง',
              steps: ['จับกลุ่มจัดข้อความ 6 ใบลงช่อง Routine / Now / Past', 'แก้คำกริยาให้ตรงช่องที่วาง'],
              deliverable: 'แผ่น Timeline ที่สมบูรณ์',
            },
            notebook: {
              title: 'ไดอารี่ 3 เวลาในสมุด',
              steps: ['แบ่งหน้ากระดาษเป็น Routine / Right Now / Yesterday', 'เขียนเหตุการณ์ของตัวเองช่องละ 1–2 ประโยค'],
              deliverable: 'บันทึก 3 ช่วงเวลาในสมุด',
            },
          },
          planningChecklist: ['ประโยคอดีตใช้ V.2 ถูกต้องไหม (ระวัง run→ran)', 'ประโยคกำลังทำมี is/am/are หน้า V.ing หรือยัง'],
          reportFormat: 'สุ่ม 3 คนอ่านไดอารี่ของเพื่อน 1 ช่วงเวลา แล้วให้ทั้งห้องทายว่าเป็นอดีต ปัจจุบัน หรือกิจวัตร',
          teacherFeedbackFocus: 'ย้ำคำสัญญาณอดีตอย่าง Between 2011 and 2016 และกริยาช่อง 2 ที่เปลี่ยนรูป',
        },
        languageFocus: {
          noticingPrompts: [
            'ทำไมประโยคความจริงทางวิทยาศาสตร์อย่าง Water boils ถึงไม่ใช้อดีต?',
            'เห็น Listen! หรือ Look! หน้าประโยค ต้องใช้โครงสร้างแบบใด?',
          ],
          cheatSheetId: 'tenses',
          followUpHomework: 'ทำใบงาน M1-U3 (Opposites & Adjectives) หรือ M1-U4 เสริมคลังคำ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'Listen! / Look! + กริยา',
            summary: 'คำอุทานเรียกความสนใจบ่งบอกเหตุการณ์กำลังเกิดตอนนี้ ต้องใช้ is/am/are + V.ing',
            correct: 'Listen! Someone is knocking on the door.',
            wrong: 'Listen! Someone knocks on the door.',
          },
          {
            topic: 'ความจริงทางวิทยาศาสตร์',
            summary: 'ข้อเท็จจริงสากลใช้ Present Simple เสมอแม้ไม่มีคำว่า every day',
            correct: 'Water boils at 100 degrees Celsius.',
            wrong: 'Water is boiling at 100 degrees Celsius.',
          },
        ],
        examScanSteps: [
          '1. หาคำอุทานหรือคำบอกเวลา: Listen!, right now, every, always',
          '2. ถ้าเป็นความจริงวิทยาศาสตร์/สุภาษิต ให้เลือก Present Simple ทันที',
          '3. เช็กประธานเอกพจน์–พหูพจน์ก่อนเลือก V1 vs V1+s หรือ is vs are',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'ช่วงเวลาที่สิ้นสุดไปแล้ว (Between ปี–ปี)',
            summary: 'ช่วงเวลาที่จบสมบูรณ์ในอดีตใช้ Past Simple (V.2) ไม่ใช่ Present Perfect',
            correct: 'Between 2011 and 2016, the center rescued 300 turtles.',
            wrong: 'Between 2011 and 2016, the center rescues 300 turtles.',
          },
          {
            topic: 'กริยาเปลี่ยนรูป (Irregular Verbs)',
            summary: 'run → ran (ไม่เติม -ed), hit → hit, take → took',
            correct: 'The boy ran out of nails yesterday.',
            wrong: 'The boy runned out of nails yesterday.',
          },
        ],
        examScanSteps: [
          '1. วงคำสัญญาณอดีต: yesterday, last..., ago, in + ปีเก่า, Between X and Y',
          '2. ตัดช้อยส์ Present (V1/V1+s) และ V.ing ทิ้งทั้งหมด',
          '3. เช็กว่าเป็นกริยาเติม -ed หรือกริยาเปลี่ยนรูป (V.2)',
        ],
      },
    },
    questionAnalysis: {
      'u3-p1': {
        howToApproach: ['เจอคำอุทาน "Listen!" และ "right now" ที่ท้ายประโยค', 'ตัดกริยาช่อง 1 และอดีตออก เหลือ Present Continuous (is/am/are + V.ing)'],
        mustKnowRule: 'Listen! / Look! / right now ใช้คู่กับ is/am/are + V.ing (Someone เป็นเอกพจน์ใช้ is)',
        essentialVocab: [{ term: 'knock', partOfSpeech: 'v.', meaning: 'เคาะประตู' }, { term: 'right now', partOfSpeech: 'adv.', meaning: 'ตอนนี้เลย' }],
        keyTakeaway: 'Someone / Somebody เป็นเอกพจน์ — Listen! + right now ตอบ is knocking',
      },
      'u3-p2': {
        howToApproach: ['หาคำบอกเวลาท้ายประโยค: "last summer"', 'จับคู่กริยาวลี carry out (ดำเนินการ) ในรูป V.2'],
        mustKnowRule: 'last + เวลา ใช้ Past Simple (V.2): carry → carried (เปลี่ยน y เป็น i แล้วเติม ed)',
        essentialVocab: [{ term: 'carry out', partOfSpeech: 'phr.v.', meaning: 'ดำเนินการ (วิจัย/ทดลอง)' }, { term: 'toxic algae', partOfSpeech: 'n.', meaning: 'สาหร่ายพิษ' }],
        keyTakeaway: 'เห็น last summer ให้ตอบ V.2 ทันที (carried)',
      },
      'u3-p3': {
        howToApproach: ['ดูบริบท: น้ำเดือดที่ 100 องศาเซลเซียส (ความจริงทางวิทยาศาสตร์)', 'ดูประธาน Water (นามนับไม่ได้ = เอกพจน์) แล้วเติม -s'],
        mustKnowRule: 'ข้อเท็จจริงทางวิทยาศาสตร์ใช้ Present Simple เสมอ (Water + V1+s)',
        essentialVocab: [{ term: 'boil', partOfSpeech: 'v.', meaning: 'เดือด / ต้ม' }, { term: 'atmospheric pressure', partOfSpeech: 'n.', meaning: 'ความดันบรรยากาศ' }],
        keyTakeaway: 'ความจริงสากล = Present Simple; นามนับไม่ได้ (Water) กริยาเติม s',
      },
      'u3-p4': {
        howToApproach: ['วงคำว่า "last night" ท้ายประโยค', 'เปลี่ยนคำกริยา call เป็นช่อง 2 (called)'],
        mustKnowRule: 'last night บังคับ Past Simple (V.2)',
        essentialVocab: [{ term: 'out of the blue', partOfSpeech: 'idiom', meaning: 'อย่างไม่คาดฝัน / อยู่ดีๆ ก็...' }, { term: 'last night', partOfSpeech: 'adv.', meaning: 'เมื่อคืนนี้' }],
        keyTakeaway: 'last night = จบแล้วเมื่อคืน ตอบ V.2 (called)',
      },
      'u3-p5': {
        howToApproach: ['ดูคำบอกเวลา "yesterday" ท้ายประโยค', 'ระวังตัวลวง runned — กริยา run ช่อง 2 คือ ran'],
        mustKnowRule: 'Irregular Verb: run – ran – run (ห้ามเติม -ed เป็น runned)',
        essentialVocab: [{ term: 'run out of', partOfSpeech: 'phr.v.', meaning: 'หมด (ของหมดสต็อก)' }, { term: 'wooden fence', partOfSpeech: 'n.', meaning: 'รั้วไม้' }],
        keyTakeaway: 'yesterday + กริยาเปลี่ยนรูป run → ran',
      },
      'u3-onet1': {
        howToApproach: ['สังเกต "Between 2011 and 2016" ซึ่งเป็นช่วงเวลาในอดีตที่จบไปแล้ว', 'ตัด Present และ Future ออก ตอบ V.2 (rescued)'],
        mustKnowRule: 'ช่วงเวลาปีเก่าที่จบสมบูรณ์ (Between 2011 and 2016) ใช้ Past Simple (V.2)',
        essentialVocab: [{ term: 'rescue', partOfSpeech: 'v.', meaning: 'ช่วยเหลือ / กู้ภัย' }, { term: 'marine', partOfSpeech: 'adj.', meaning: 'เกี่ยวกับทะเล' }],
        keyTakeaway: 'ช่วงปีในอดีต (เช่น Between 2011 and 2016) ใช้ Past Simple เสมอ',
      },
      'u3-onet2': {
        howToApproach: ['ดูอนุประโยคหน้า: "hit the island last month" (อดีต)', 'ประโยคหลังต้องเป็นอดีตตามกัน (destroyed)'],
        mustKnowRule: 'เหตุการณ์เกิดต่อเนื่องในอดีตเดียวกัน (last month) ใช้ V.2 ทั้ง 2 ท่อน',
        essentialVocab: [{ term: 'destroy', partOfSpeech: 'v.', meaning: 'ทำลาย' }, { term: 'ancient', partOfSpeech: 'adj.', meaning: 'โบราณ' }],
        keyTakeaway: 'ท่อนหน้าเป็นอดีต (last month) ท่อนหลังเล่าเหตุการณ์เดียวกันต้องเป็น V.2 (destroyed)',
      },
      'u3-onet3': {
        howToApproach: ['วงคำบอกความถี่ "every December" (เกิดขึ้นซ้ำทุกปี)', 'ดูประธาน festival (เอกพจน์) จึงผัน take → takes'],
        mustKnowRule: 'every + เดือน/วัน ใช้ Present Simple ประธานเอกพจน์เติม -s',
        essentialVocab: [{ term: 'take place', partOfSpeech: 'phr.v.', meaning: 'เกิดขึ้น / จัดขึ้น' }, { term: 'raise funds', partOfSpeech: 'v.phr.', meaning: 'ระดมทุน' }],
        keyTakeaway: 'every December = ทำประจำทุกปี ตอบ takes',
      },
    },
  },
  11: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'nouns-plural',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'โชว์ 2 คำ: "___ university" กับ "___ hour" แล้วให้ทายว่าทำไมหน้าตาเหมือนสลับ a กับ an',
          quickCheckQuestions: ['university ออกเสียงขึ้นต้นว่า "อ" หรือ "ย"?', 'พหูพจน์ของ tooth และ child คืออะไร?'],
          activityNote: 'ให้ยกมือซ้าย = a, ยกมือขวา = an เพื่อเช็กพื้นเดิมเร็วๆ',
        },
        present: {
          focusSlideHint: 'เน้น 2 หลักใหญ่: a/an ดูที่ "เสียงสระ (อ)" ไม่ใช่ตัวอักษร + พหูพจน์เปลี่ยนรูปที่ห้ามเติม s และ There is/are ตามคำนามด้านหลัง',
          notebookSummaryTarget: 'จดตารางเสียง a/an ตัวหลอก (university, hour, honest) + พหูพจน์เปลี่ยนรูป 6 คำฮิต',
        },
        practice: {
          guidedModeTip: 'ให้เด็กออกเสียงคำนามหลังช่องว่างดังๆ ก่อนเลือก a/an ใน 5 ข้อฝึกทำ + 3 ข้อ O-NET',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 11 ใน /challenge/grammar',
              steps: ['เปิด Unit 11 แท็บฝึกทำ', 'เช็กเสียงอ่านและพหูพจน์เปลี่ยนรูปทีละข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'ทำครบ 8 ข้อบนเว็บ',
            },
            paper: {
              title: 'วงคำนามหลังช่องว่าง',
              steps: ['เขียนคำอ่านเสียงแรกหน้าคำนาม (ย vs อ)', 'ขีดเส้นใต้คำนามหลัง There ___ เพื่อดูเอกพจน์/พหูพจน์'],
              deliverable: 'ใบฝึกที่มีเครื่องหมายเสียงและเส้นใต้ครบ',
            },
            notebook: {
              title: 'จดคำตอบ + กฎประจำข้อ 1–5',
              steps: ['บันทึกคำนามเปลี่ยนรูป (child→children, tooth→teeth, person→people)', 'ระบุเหตุผลว่าข้อไหนใช้ There is / are / were'],
              deliverable: 'สรุป 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'บรรยายสิ่งของและบุคคลในสถานที่จริงด้วย Articles และ There is/are + Irregular Plurals ได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดเพื่อนว่าไม่มีคำว่า childs, tooths, peoples และใช้ a/an ตรงเสียงอ่าน',
          channels: {
            system: {
              title: 'ทำใบงาน M1-U10 (School and Education)',
              steps: ['เข้า /challenge/worksheets/M1-U10', 'ฝึกคำศัพท์โรงเรียนคู่กับ Articles'],
              resourceRef: '/challenge/worksheets/M1-U10',
              deliverable: 'คะแนนใบงาน M1-U10',
            },
            paper: {
              title: 'ใบจับผิดภาพ Spot the Room Difference',
              steps: ['ดูภาพห้องเรียน 2 ภาพแล้วเขียนบรรยายจุดต่าง 4 ประโยคด้วย There is/are', 'ใช้คำนามเปลี่ยนรูป (children/men/women) อย่างน้อย 1 คำ'],
              deliverable: 'ประโยคเปรียบเทียบห้อง 4 ข้อ',
            },
            notebook: {
              title: 'บรรยาย "ห้องเรียนในฝัน" 4 ประโยค',
              steps: ['ใช้ There is + a/an 2 ประโยค (รวมคำตัวหลอก เช่น a uniform / an hour)', 'ใช้ There are + พหูพจน์เปลี่ยนรูป 2 ประโยค'],
              deliverable: 'ย่อหน้าสั้น 4 ประโยคในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนลงสมุด: "a university ใช้ a เพราะอะไร และพหูพจน์ของ person คือคำไหน?"',
          summaryTakeaway: 'a/an ดูที่เสียง (อ = an) • ขั้นสูงสุด/หนึ่งเดียวใช้ the • There is/are ดูคำนามด้านหลัง',
        },
      },
      tbl: {
        taskType: 'information_gap',
        focusType: 'focused',
        realWorldContext: 'การหาจุดแตกต่างของห้องเรียน/สวนสาธารณะเพื่อรายงานความคืบหน้า',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์ภาพห้อง A แล้วถามว่าถ้าเพื่อนมีภาพห้อง B ที่ไม่เหมือนกัน เราจะสื่อสารหาจุดต่าง 4 จุดโดยไม่ชะโงกดูภาพเพื่อนได้อย่างไร',
          schemaQuestions: ['อยากบอกว่า "มีเด็ก 3 คนในสวน" ต้องขึ้นต้นประโยคยังไง?', 'ถ้ามีแค่ 1 อย่าง vs หลายอย่าง คำขึ้นต้นเปลี่ยนยังไง?'],
          usefulLanguage: [
            { phrase: 'There is a/an ...', meaning: 'มี ... (1 อย่าง)' },
            { phrase: 'There are many/several ...', meaning: 'มี ... หลายอัน/หลายคน' },
            { phrase: 'children / people / teeth', meaning: 'เด็กหลายคน / ผู้คน / ฟันหลายซี่' },
            { phrase: 'the longest / the best', meaning: 'ยาวที่สุด / ดีที่สุด' },
          ],
          taskFraming: 'ภารกิจ: คู่ A–B ผลัดกันบรรยายภาพห้องเรียน/สวนของตนเองเพื่อหาจุดต่าง 4 จุดแล้วจดบันทึก',
        },
        taskCycle: {
          taskGoal: 'ค้นหาจุดต่าง 4 จุดระหว่างข้อมูลของคู่สนทนาด้วยการถาม-ตอบ There is/are และคำนามเอกพจน์-พหูพจน์',
          communicationGap: 'นักเรียน A และ B ถือรายการ/ภาพที่ต่างกัน 4 จุด ต้องสื่อสารด้วยภาษาอังกฤษเพื่อเทียบข้อมูล',
          outcome: 'ตารางสรุปจุดต่าง 4 ข้อ พร้อมรายงานสั้นหน้าชั้น',
          channels: {
            system: {
              title: 'ต่อยอดคำศัพท์ห้องเรียนผ่าน M1-U10',
              steps: ['ทำใบงาน M1-U10 ในระบบ', 'นำศัพท์ห้องเรียนที่ได้มาขยายประโยคบรรยาย'],
              resourceRef: '/challenge/worksheets/M1-U10',
              deliverable: 'คะแนน M1-U10',
            },
            paper: {
              title: 'ใบภารกิจ Find 4 Differences (ชุด A/B)',
              steps: ['บรรยายภาพชุดของตนให้คู่ฟังโดยไม่ให้ดูรูป', 'วงจุดต่าง 4 จุดแล้วเขียนประโยคสรุป'],
              deliverable: 'ใบเปรียบเทียบ A/B ที่วงครบ 4 จุด',
            },
            notebook: {
              title: 'เขียนรายการของในกระเป๋าและห้องเรียน 4 จุด',
              steps: ['คู่ A พูดบรรยายสิ่งที่วาด/เขียนไว้ในสมุด 4 อย่าง', 'คู่ B ฟังแล้วจดจุดที่ไม่ตรงกันลงสมุด'],
              deliverable: 'บันทึกจุดต่าง 4 ประโยคในสมุด',
            },
          },
          planningChecklist: ['แยก There is (เอกพจน์/นับไม่ได้) กับ There are (พหูพจน์) ถูกไหม', 'ใช้ a/an ตามเสียงอ่านแล้วหรือยัง'],
          reportFormat: 'สุ่ม 3 คู่รายงานจุดต่างที่เจอคู่ละ 2 ประโยคหน้าชั้น',
          teacherFeedbackFocus: 'สังเกตคำว่า a university, an hour และคำนามเปลี่ยนรูปที่มักเผลอเติม -s',
        },
        languageFocus: {
          noticingPrompts: ['ทำไม an hour ถึงใช้ an ทั้งที่ขึ้นต้นด้วยตัว h?', 'ดูประโยค There is some fresh milk — ทำไม milk ถึงใช้ is?'],
          cheatSheetId: 'nouns-plural',
          followUpHomework: 'ทำใบงาน M1-U13 (Numbers) หรือ M1-U17 (Home & Household) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'a vs an วัดที่ "เสียง" ไม่ใช่ตัวอักษร',
            summary: 'university ออกเสียง "ยู-" ใช้ a ส่วน hour ไม่ออกเสียง h ออกเสียง "เอา-" ใช้ an',
            correct: 'a university / an hour',
            wrong: 'an university / a hour',
          },
          {
            topic: 'ขั้นสูงสุด (-est / most) ต้องมี the',
            summary: 'คำคุณศัพท์ขั้นสูงสุดต้องนำหน้าด้วย the เสมอ',
            correct: 'Chao Phraya is the longest river in Thailand.',
            wrong: 'Chao Phraya is a longest river in Thailand.',
          },
        ],
        examScanSteps: [
          '1. อ่านออกเสียงคำหลังช่องว่างในใจ (ขึ้นต้นเสียง อ = an, เสียง ย/ว = a)',
          '2. ถ้าเห็น -est / most / only / ชื่อสิ่งเดียวในโลก ให้เลือก the',
          '3. ถ้าเป็นการกล่าวถึงลอยๆ พหูพจน์ทั่วไป ไม่ต้องใส่ Article',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'พหูพจน์เปลี่ยนรูป (Irregular Plurals)',
            summary: 'child→children, tooth→teeth, person→people ห้ามเติม s ท้ายรูปเปลี่ยนแล้ว',
            correct: 'Several people / brush our teeth',
            wrong: 'Several peoples / brush our tooths',
          },
          {
            topic: 'There is/are + นามนับไม่ได้',
            summary: 'นามนับไม่ได้ (milk, water, money) ใช้ There is/was เสมอแม้มีคำว่า some',
            correct: 'There is some fresh milk left.',
            wrong: 'There are some fresh milk left.',
          },
        ],
        examScanSteps: [
          '1. ดูคำบอกจำนวนหน้าช่องว่าง (many, several, a lot of) ว่าต้องการพหูพจน์หรือไม่',
          '2. ตัดตัวลวงที่เติม s ผิดรูป (childrens, peoples, tooths) ทิ้งทันที',
          '3. เช็ก Time Signal ของ There ___ (Look! = ปัจจุบัน, last week = อดีต)',
        ],
      },
    },
    questionAnalysis: {
      'u11-p1': {
        howToApproach: ['ออกเสียงคำว่า university ("ยู-นิ-เวอร์-ซิ-ตี้")', 'พบว่าขึ้นต้นด้วยเสียงพยัญชนะ ย จึงเลือก a แม้สะกดด้วย u'],
        mustKnowRule: 'a/an ดูที่เสียงพยัญชนะหรือสระ: u ที่ออกเสียง "ยู" ใช้ a',
        essentialVocab: [{ term: 'university', partOfSpeech: 'n.', meaning: 'มหาวิทยาลัย' }, { term: 'older sister', partOfSpeech: 'n.', meaning: 'พี่สาว' }],
        keyTakeaway: 'university ออกเสียง "ยู" → ใช้ a university',
      },
      'u11-p2': {
        howToApproach: ['ออกเสียงคำว่า hour ("เอา-เออร์")', 'ตัว h ไม่ออกเสียง จึงเริ่มด้วยเสียงสระ อ ใช้ an'],
        mustKnowRule: 'h เงียบ (hour, honest) ออกเสียงสระ จึงใช้ an นำหน้า',
        essentialVocab: [{ term: 'hour', partOfSpeech: 'n.', meaning: 'ชั่วโมง' }, { term: 'airport', partOfSpeech: 'n.', meaning: 'สนามบิน' }],
        keyTakeaway: 'an hour / an honest person — h ไม่ออกเสียงใช้ an',
      },
      'u11-p3': {
        howToApproach: ['สังเกตคำว่า many (มากมาย = พหูพจน์)', 'เลือก verb พหูพจน์ are และคำนามเปลี่ยนรูปที่ถูกคือ children (ไม่เติม s)'],
        mustKnowRule: 'There are + many + Plural Noun (child → children ห้ามเป็น childs/childrens)',
        essentialVocab: [{ term: 'children', partOfSpeech: 'n.(pl.)', meaning: 'เด็กหลายคน' }, { term: 'happily', partOfSpeech: 'adv.', meaning: 'อย่างมีความสุข' }],
        keyTakeaway: 'many คู่กับ are + children เท่านั้น',
      },
      'u11-p4': {
        howToApproach: ['เจอคำว่า Look! บอกเหตุการณ์ปัจจุบัน', 'ดูคำนามหลังช่องว่าง: milk (นม = นามนับไม่ได้ = เอกพจน์)'],
        mustKnowRule: 'There is + some + นามนับไม่ได้ (milk/water/money)',
        essentialVocab: [{ term: 'fresh milk', partOfSpeech: 'n.', meaning: 'นมสด' }, { term: 'left', partOfSpeech: 'adj.', meaning: 'ที่เหลืออยู่' }],
        keyTakeaway: 'นามนับไม่ได้ใช้ There is แม้มีคำว่า some',
      },
      'u11-p5': {
        howToApproach: ['ดูบริบท "brush our ___" (แปรงฟันต้องหลายซี่)', 'เลือกพหูพจน์เปลี่ยนรูปของ tooth คือ teeth'],
        mustKnowRule: 'Irregular Plural: tooth → teeth, foot → feet',
        essentialVocab: [{ term: 'dentist', partOfSpeech: 'n.', meaning: 'ทันตแพทย์' }, { term: 'twice a day', partOfSpeech: 'adv.', meaning: 'วันละสองครั้ง' }],
        keyTakeaway: 'แปรงฟันหลายซี่ใช้ teeth (ห้ามเติม s เป็น tooths/teeths)',
      },
      'u11-onet1': {
        howToApproach: ['เห็นคำว่า longest (ขั้นสูงสุดเติม -est)', 'ขั้นสูงสุดต้องมี the นำหน้าเสมอ'],
        mustKnowRule: 'the + Superlative Adjective (-est / most ...)',
        essentialVocab: [{ term: 'longest', partOfSpeech: 'adj.', meaning: 'ยาวที่สุด' }, { term: 'flow through', partOfSpeech: 'v.phr.', meaning: 'ไหลผ่าน' }],
        keyTakeaway: 'เจอ -est / most ขั้นสูงสุดต้องใช้ the นำหน้า',
      },
      'u11-onet2': {
        howToApproach: ['ดูนามหลักหลัง a lot of คือ traffic accidents (เติม s = พหูพจน์)', 'ดูเวลาท้ายประโยค: last week (อดีต)'],
        mustKnowRule: 'There were + พหูพจน์ + คำบอกเวลาอดีต (last week)',
        essentialVocab: [{ term: 'traffic accident', partOfSpeech: 'n.', meaning: 'อุบัติเหตุจราจร' }, { term: 'festival', partOfSpeech: 'n.', meaning: 'เทศกาล' }],
        keyTakeaway: 'accidents (พหูพจน์) + last week (อดีต) = There were',
      },
      'u11-onet3': {
        howToApproach: ['หน้าช่องว่างมี Several (หลาย... = ต้องตามด้วยพหูพจน์)', 'เลือกพหูพจน์ของ person คือ people'],
        mustKnowRule: 'Several + Plural Noun: person → people (ไม่ต้องเติม s)',
        essentialVocab: [{ term: 'several', partOfSpeech: 'det.', meaning: 'หลาย / สองสาม' }, { term: 'volunteer', partOfSpeech: 'v.', meaning: 'อาสาสมัคร' }],
        keyTakeaway: 'Several + people (ไม่ใช้ peoples หรือ person)',
      },
    },
  },
  12: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'pronouns',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'อ่านประโยคประหลาด: "Tom met Tom’s friend and Tom gave Tom’s friend Tom’s pen" — ถามเด็กว่าควรแก้อย่างไรให้อ่านลื่น',
          quickCheckQuestions: ['คำสรรพนามที่ใช้แทนผู้ชายหลังกริยาคือ he หรือ him?', 'คำไหนแปลว่า "ของพวกเรา" แบบไม่ต้องมีคำนามต่อท้าย?'],
          activityNote: 'ให้ช่วยกันแทนที่ชื่อ Tom ในประโยคบนกระดาน 1 นาที',
        },
        present: {
          focusSlideHint: 'ย้ำตำแหน่ง 5 ช่องในตาราง (ประธาน/กรรม/เจ้าของ+นาม/เจ้าของเดี่ยว/สะท้อน) — จุดชี้ขาดคือ "หลังช่องว่างมีคำนามไหม?"',
          notebookSummaryTarget: 'จดตารางสรรพนาม 5 ช่อง (I/We/He/She/They) + สูตร by + -self / -selves',
        },
        practice: {
          guidedModeTip: 'ใช้คำถาม 5 ข้อ + 3 ข้อ O-NET ให้เด็กวงว่าช่องว่างอยู่หน้ากริยา/หลังกริยา/หน้าคำนาม/จบประโยค',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 12 บน /challenge/grammar',
              steps: ['เปิด Unit 12 แท็บฝึกทำ', 'เทียบตารางสรรพนามจากใบสรุปแกรมม่าข้างกาย'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 12 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดเส้นใต้หลังช่องว่าง 8 ข้อ',
              steps: ['ดูคำที่อยู่ติดหลังช่องว่างทันที (มีคำนาม หรือ ไม่มีคำนาม)', 'ชี้ประธานเพื่อจับคู่ -self/-selves ให้ตรงคน'],
              deliverable: 'ใบโจทย์พร้อมเส้นใต้จุดเช็ก',
            },
            notebook: {
              title: 'ระบุ "หน้าที่ของช่องว่าง" ลงสมุด',
              steps: ['เขียนข้อ 1–5 ระบุว่าเป็น กรรม / เจ้าของเดี่ยว / เจ้าของ+นาม / สะท้อน', 'เติมคำตอบที่ถูกต้อง'],
              deliverable: 'สรุปวิเคราะห์ 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เขียนเรื่องสั้นหรือประโยคแทนที่คำนามซ้ำด้วยสรรพนามทั้ง 5 ชนิดได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าไม่มี "ourself" หรือ "theirselves" และใช้ mine/yours/hers/theirs เมื่อไม่มีคำนามตามหลัง',
          channels: {
            system: {
              title: 'ทำใบงาน M1-U12 (Reflexive & Possessive)',
              steps: ['เข้า /challenge/worksheets/M1-U12', 'ทำโจทย์สรรพนามสะท้อนและแสดงความเป็นเจ้าของ'],
              resourceRef: '/challenge/worksheets/M1-U12',
              deliverable: 'คะแนนใบงาน M1-U12',
            },
            paper: {
              title: 'ใบแก้เรื่องสั้น Fix the Repetitive Story',
              steps: ['อ่านเรื่องสั้นที่เขียนชื่อซ้ำ 6 จุด', 'ขีดฆ่าและแทนด้วย he/him/his/himself/ourselves/theirs'],
              deliverable: 'เรื่องสั้นที่แก้สมบูรณ์ 1 แผ่น',
            },
            notebook: {
              title: 'แต่งประโยคใช้สรรพนาม 4 รูปในสมุด',
              steps: ['แต่ง 1 ข้อใช้กรรม (him/her/them)', 'แต่ง 1 ข้อใช้เจ้าของเดี่ยว (mine/yours/hers) และ 2 ข้อใช้ by myself / themselves'],
              deliverable: 'ประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "ต่างกันอย่างไรระหว่าง your กับ yours และ my best friend and I ใช้ -self ตัวไหน?"',
          summaryTakeaway: 'มีคำนามต่อท้ายใช้ my/our/their • ไม่มีคำนามใช้ mine/ours/theirs • สะท้อนตัวเองใช้ -self/-selves',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'focused',
        realWorldContext: 'บรรณาธิการแก้ต้นฉบับนิทาน/ข่าวโรงเรียนที่เขียนชื่อคนซ้ำซ้อนจนอ่านไม่รู้เรื่อง',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'แจกย่อหน้าข่าวกีฬาโรงเรียนที่เขียนคำว่า "The football players" ซ้ำ 5 รอบ แล้วถามว่านักข่าวควรแก้ให้กระชับอย่างไร',
          schemaQuestions: ['เวลาพูดถึงคนกลุ่มเดิมซ้ำในประโยคถัดไป เราใช้คำไหนแทนได้บ้าง?', 'ถ้าทำอะไรด้วยตัวเองคนเดียวใช้สำนวนว่าอะไร?'],
          usefulLanguage: [
            { phrase: 'by ourselves / by themselves', meaning: 'ด้วยตัวพวกเราเอง / ด้วยตัวพวกเขาเอง' },
            { phrase: 'make yourself at home', meaning: 'ทำตัวตามสบายเหมือนอยู่บ้าน' },
            { phrase: 'mine / yours / hers / theirs', meaning: 'ของฉัน / ของคุณ / ของเธอ / ของพวกเขา' },
          ],
          taskFraming: 'ภารกิจ: ทีมบรรณาธิการช่วยกันแก้ต้นฉบับเรื่องสั้น 6 จุดให้สละสลวยและเป็นธรรมชาติที่สุด',
        },
        taskCycle: {
          taskGoal: 'ปรับแก้ต้นฉบับที่ซ้ำคำนามให้ถูกต้องตามตำแหน่งประธาน กรรม เจ้าของ และสะท้อนตัวเอง',
          communicationGap: 'ต้นฉบับมีช่องที่ตีความได้หลายแบบ คู่ต้องถกเถียงว่าจุดไหนหมายถึงเจ้าของเดี่ยวหรือเจ้าของมีนามตามหลัง',
          outcome: 'ย่อหน้าที่ปรับแก้แล้วพร้อมเหตุผลประกอบการเลือกสรรพนาม',
          channels: {
            system: {
              title: 'ทำใบงาน M1-U12 ทดสอบความแม่น',
              steps: ['เปิด /challenge/worksheets/M1-U12', 'ทำแบบทดสอบออนไลน์หลังแก้ต้นฉบับ'],
              resourceRef: '/challenge/worksheets/M1-U12',
              deliverable: 'ผลคะแนน M1-U12',
            },
            paper: {
              title: 'ใบงาน Story Editor (แก้ 6 จุด)',
              steps: ['อ่านเรื่องสั้นและขีดเส้นใต้คำที่ซ้ำ', 'เขียนคำสรรพนามที่เหมาะสมแทนที่ในช่องว่าง'],
              deliverable: 'ต้นฉบับที่แก้ไขแล้ว',
            },
            notebook: {
              title: 'เขียนย่อหน้าใหม่ลงสมุด',
              steps: ['ดูข้อความซ้ำ 5 ประโยคบนจอ', 'เขียนเรียบเรียงใหม่ลงสมุดโดยใช้สรรพนามแทนให้ถูกต้อง'],
              deliverable: 'ย่อหน้าฉบับปรับปรุงในสมุด',
            },
          },
          planningChecklist: ['เช็กแล้วว่าหลัง hers/yours/theirs ไม่มีคำนามตามหลัง', 'เช็กพหูพจน์ใช้ -selves (ourselves/themselves)'],
          reportFormat: 'สุ่ม 3 คู่ขึ้นมาอ่านฉบับปรับปรุงและอธิบายจุดที่แก้ยากที่สุด 1 จุด',
          teacherFeedbackFocus: 'ย้ำ My best friend and I = พวกเรา (ourselves) และรูปที่ไม่มีจริงอย่าง theirselves',
        },
        languageFocus: {
          noticingPrompts: ['ดูประโยค Our classroom vs theirs — ทำไมคำแรกไม่มี s แต่คำหลังมี s?', 'ทำไม make yourself at home ถึงใช้ yourself ไม่ใช่ you?'],
          cheatSheetId: 'pronouns',
          followUpHomework: 'ทำใบงาน M1-U15 (The People & Society) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'Possessive Adj vs Possessive Pronoun',
            summary: 'มีคำนามตามหลังใช้ my/our/your/their; อยู่โดดๆ ไม่มีคำนามใช้ mine/ours/yours/theirs',
            correct: 'Our classroom is big, but theirs is small.',
            wrong: 'Ours classroom is big, but their is small.',
          },
          {
            topic: 'ตำแหน่งกรรม (หลังกริยาแท้ / บุพบท)',
            summary: 'หลังกริยาและบุพบท (respect, for, with, to) ต้องใช้สรรพนามรูปกรรม',
            correct: 'All students respect him very much.',
            wrong: 'All students respect he very much.',
          },
        ],
        examScanSteps: [
          '1. ดูตำแหน่งช่องว่าง: หน้ากริยา(ประธาน) / หลังกริยา-บุพบท(กรรม)',
          '2. ถ้าแสดงความเป็นเจ้าของ ให้เช็กทันทีว่า "หลังช่องว่างมีคำนามไหม"',
          '3. จับคู่เพศและพหูพจน์ให้ตรงกับคำนามที่กล่าวถึงก่อนหน้า',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'My friend and I = พวกเรา (We)',
            summary: 'มีคนอื่น + I นับเป็นพหูพจน์ (We) จึงใช้ ourselves ไม่ใช่ myself',
            correct: 'My friend and I cooked this by ourselves.',
            wrong: 'My friend and I cooked this by myself.',
          },
          {
            topic: 'รูปที่ไม่มีในภาษาอังกฤษ',
            summary: 'ห้ามใช้ hisself หรือ theirselves เด็ดขาด ต้องเป็น himself / themselves',
            correct: 'They pitched the tents by themselves.',
            wrong: 'They pitched the tents by theirselves.',
          },
        ],
        examScanSteps: [
          '1. เช็กว่ามีคำว่า by หรือกริยาสะท้อนกลับหาตัวประธานเองหรือไม่',
          '2. แปลงประธานเป็น I / You / He / She / It / We / They ก่อนเลือก -self/-selves',
          '3. ตัดคำที่สะกดผิด (hisself, theirselves, ourself) ทิ้งทันที',
        ],
      },
    },
    questionAnalysis: {
      'u12-p1': {
        howToApproach: ['ดูบริบท "belongs to Jane" (เป็นของ Jane ผู้หญิง)', 'หลังช่องว่างเป็นเครื่องหมายจุลภาค ไม่มีคำนามตามหลัง จึงใช้รูปเจ้าของเดี่ยว'],
        mustKnowRule: 'Possessive Pronoun (hers/yours/mine/theirs) ใช้แทนที่ทั้ง [her + noun] โดยไม่เติมคำนามซ้ำ',
        essentialVocab: [{ term: 'belong to', partOfSpeech: 'v.phr.', meaning: 'เป็นของ' }, { term: 'bicycle', partOfSpeech: 'n.', meaning: 'จักรยาน' }],
        keyTakeaway: 'ไม่มีคำนามตามหลัง + เป็นของ Jane = hers',
      },
      'u12-p2': {
        howToApproach: ['หาประธาน: The little cat (แมว 1 ตัว = It)', 'กริยา cleaned สะท้อนกลับไปที่แมวตัวเดิมจึงใช้ itself'],
        mustKnowRule: 'สรรพนามสะท้อนของ It (สัตว์/สิ่งของ 1 ตัว) คือ itself',
        essentialVocab: [{ term: 'clean', partOfSpeech: 'v.', meaning: 'ทำความสะอาด' }, { term: 'after', partOfSpeech: 'prep.', meaning: 'หลังจาก' }],
        keyTakeaway: 'สัตว์ 1 ตัวทำความสะอาดตัวเอง → itself',
      },
      'u12-p3': {
        howToApproach: ['ดูประธาน "My best friend and I" (เพื่อน + ฉัน = พวกเรา We)', 'มีคำว่า by หน้าช่องว่างจึงใช้รูปพหูพจน์ -selves ของ We'],
        mustKnowRule: 'by + Reflexive Pronoun (by ourselves = ด้วยตัวพวกเราเอง)',
        essentialVocab: [{ term: 'by ourselves', partOfSpeech: 'phr.', meaning: 'ด้วยตัวเอง (พวกเรา)' }, { term: 'meal', partOfSpeech: 'n.', meaning: 'มื้ออาหาร' }],
        keyTakeaway: 'Someone and I = We → ใช้ ourselves',
      },
      'u12-p4': {
        howToApproach: ['ช่องว่างอยู่หลังกริยาแท้ "respect" (เคารพ)', 'อ้างถึง Mr. Wilson (ผู้ชาย 1 คน) จึงใช้กรรมรูปผู้ชาย'],
        mustKnowRule: 'หลังกริยาแท้ใช้ Object Pronoun (me, you, him, her, us, them)',
        essentialVocab: [{ term: 'respect', partOfSpeech: 'v.', meaning: 'เคารพ / นับถือ' }, { term: 'kind', partOfSpeech: 'adj.', meaning: 'ใจดี' }],
        keyTakeaway: 'ตำแหน่งหลังกริยาแทน Mr. Wilson → him',
      },
      'u12-p5': {
        howToApproach: ['ช่องแรกตามด้วยคำนาม "classroom" → ใช้ Possessive Adj (Our)', 'ช่องที่สองตามด้วยกริยา "is" ไม่มีคำนาม → ใช้ Possessive Pronoun (theirs)'],
        mustKnowRule: 'Our + Noun vs theirs (ไม่มี Noun ต่อท้าย)',
        essentialVocab: [{ term: 'classroom', partOfSpeech: 'n.', meaning: 'ห้องเรียน' }, { term: 'second floor', partOfSpeech: 'n.', meaning: 'ชั้น 2' }],
        keyTakeaway: 'หน้าคำนามใช้ our • หน้ากริยาใช้ theirs',
      },
      'u12-onet1': {
        howToApproach: ['ประโยคคำสั่งเชิญชวน (Please sit down...) พูดกับแขกที่มาคนเดียว', 'จดจำสำนวนสุภาพต้อนรับแขก: make yourself at home'],
        mustKnowRule: 'สำนวนมาตรฐาน: make yourself at home (ทำตัวตามสบาย)',
        essentialVocab: [{ term: 'make yourself at home', partOfSpeech: 'idiom', meaning: 'ทำตัวตามสบายเหมือนอยู่บ้าน' }, { term: 'guest', partOfSpeech: 'n.', meaning: 'แขก' }],
        keyTakeaway: 'คำสั่ง/คำเชิญกับผู้ฟัง 1 คนใช้ yourself — จำสำนวน make yourself at home',
      },
      'u12-onet2': {
        howToApproach: ['ผู้พูดลืม dictionary จึงขอยืมของคู่สนทนา ("your dictionary")', 'หลังช่องว่างเป็น "for a moment" ไม่มีคำนามตามหลัง'],
        mustKnowRule: 'yours = your + noun (ไม่ต้องใส่คำนามซ้ำ)',
        essentialVocab: [{ term: 'dictionary', partOfSpeech: 'n.', meaning: 'พจนานุกรม' }, { term: 'borrow', partOfSpeech: 'v.', meaning: 'ขอยืม' }],
        keyTakeaway: 'ขอยืม "ของคุณ" แบบไม่มีคำนามต่อท้าย ตอบ yours',
      },
      'u12-onet3': {
        howToApproach: ['ดูประธาน The campers (เติม s = หลายคน = They)', 'เลือกพหูพจน์ -selves ที่สะกดถูกคือ themselves (ไม่ใช่ theirselves)'],
        mustKnowRule: 'They → themselves (ห้ามใช้ theirselves เด็ดขาด)',
        essentialVocab: [{ term: 'pitch a tent', partOfSpeech: 'v.phr.', meaning: 'กางเต็นท์' }, { term: 'camper', partOfSpeech: 'n.', meaning: 'ผู้ตั้งแคมป์' }],
        keyTakeaway: 'The campers (They) → by themselves (ระวังตัวลวง theirselves)',
      },
    },
  },
  13: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'prepositions-collocations',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'โชว์ 3 ข้อความ: "___ April 13th", "___ 6:45 p.m.", "___ April" แล้วให้เดาว่าใส่ in / on / at อย่างไร',
          quickCheckQuestions: ['เดือนล้วนๆ ไม่มีวันที่ใช้ in หรือ on?', 'ถ้าเขียนป้ายห้ามวิ่งริมสระว่ายน้ำ ใช้ Don’t + V.1 หรือ Don’t + V.ing?'],
          activityNote: 'ให้เด็กชูนิ้ว 1=in, 2=on, 3=at ทายพร้อมกัน',
        },
        present: {
          focusSlideHint: 'วาดสามเหลี่ยมกลับหัว in (ใหญ่: ปี/เดือน/ประเทศ) → on (กลาง: วัน/วันที่/ถนน) → at (จุดเล็ก: โมง/จุดสถานที่) + กฎ Imperative ขึ้นต้นด้วย V.1 / Don’t + V.1',
          notebookSummaryTarget: 'วาดสามเหลี่ยมกลับหัว in/on/at ในสมุด + จดโครงสร้างประโยคคำสั่ง 2 แบบ (V.1 / Don’t + V.1)',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้ระบุก่อนว่าเป็น "เวลาแบบไหน" หรือ "คำสั่งบอกทาง/ห้าม"',
          channels: {
            system: {
              title: 'ฝึก Unit 13 ที่ /challenge/grammar',
              steps: ['เปิด Unit 13 แท็บฝึกทำ', 'เช็กเหตุผล in/on/at และ Imperatives ทั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 13 ครบ 8 ข้อ',
            },
            paper: {
              title: 'วงคำหลังช่องว่างในใบโจทย์',
              steps: ['ขีดเส้นใต้ตัวชี้วัด (วันที่ 13th, เวลา 6:45, สถานที่ 2 แห่งเชื่อมด้วย and)', 'เขียนป้ายคำสั่งให้ตรงสถานการณ์'],
              deliverable: 'ใบฝึกพร้อมรหัสวิเคราะห์ 8 ข้อ',
            },
            notebook: {
              title: 'จัดกลุ่มคำหลังช่องว่างลงสมุด',
              steps: ['เขียนข้อ 1–5 แยกหมวด: วัน/เวลา/ตำแหน่ง/คำสั่ง/ห้าม', 'จดคำแปลกริยาบอกทางที่ใช้บ่อย'],
              deliverable: 'บันทึกวิเคราะห์ 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เขียนบอกเส้นทางและกำหนดการกิจกรรมโรงเรียนพร้อมป้ายกฎระเบียบได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดเพื่อนว่าบนป้ายห้ามใช้ Don’t + V.1 และวันที่มีตัวเลขใช้ on เสมอ',
          channels: {
            system: {
              title: 'ทำใบงาน M1-U8 (Sports & Leisure)',
              steps: ['เข้า /challenge/worksheets/M1-U8', 'ฝึกคำศัพท์กิจกรรมกีฬาและการนัดหมาย'],
              resourceRef: '/challenge/worksheets/M1-U8',
              deliverable: 'คะแนนใบงาน M1-U8',
            },
            paper: {
              title: 'ใบภารกิจ School Map & Pool Rules',
              steps: ['วาดเส้นทางจากประตูโรงเรียนไปห้องวิทยาศาสตร์ตามคำใบ้', 'เขียนป้ายกฎ 2 ข้อและกำหนดการงานวันวิทยาศาสตร์ (วัน+เวลา)'],
              deliverable: 'ใบแผนที่และกฎระเบียบ 1 แผ่น',
            },
            notebook: {
              title: 'ออกแบบแผนที่ย่อ + คำบอกทาง 3 ประโยค',
              steps: ['วาดแผนผังสถานที่ 4 แห่งในสมุด (ใช้ between / next to)', 'เขียนบอกทาง 2 ประโยค (Walk..., Turn...) + วันเวลาเปิด-ปิดด้วย on/at'],
              deliverable: 'แผนผังและคำบอกทางในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "Friday morning ใช้ in หรือ on? และทำไม?"',
          summaryTakeaway: 'ใหญ่→เล็ก: in (ปี/เดือน) > on (วัน/วันที่) > at (โมง) • คำสั่งขึ้นด้วย V.1 / ห้ามใช้ Don’t + V.1',
        },
      },
      tbl: {
        taskType: 'information_gap',
        focusType: 'focused',
        realWorldContext: 'การนำทางนักท่องเที่ยวต่างชาติไปพิพิธภัณฑ์และแจ้งกำหนดการงานเทศกาล',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'แสดงแผนที่โรงเรียน/ย่านเมืองที่มีจุด A (ทางเข้า) และจุดลึกลับ 3 แห่ง แล้วถามว่าถ้าเพื่อนหลงทางเราจะสั่งเดินอย่างไร',
          schemaQuestions: ['บอกให้เดินตรงไป เลี้ยวซ้าย เลี้ยวขวา ใช้คำกริยาอะไร?', 'ถ้านัดเจอวันศุกร์ตอน 9 โมงเช้า ใช้บุพบทคู่ไหน?'],
          usefulLanguage: [
            { phrase: 'Walk along / Turn left at...', meaning: 'เดินตามถนน / เลี้ยวซ้ายตรง...' },
            { phrase: 'between A and B', meaning: 'อยู่ระหว่าง A กับ B' },
            { phrase: 'on + วัน/วันที่ (on Friday / on April 13th)', meaning: 'ในวัน.../วันที่...' },
            { phrase: 'Do not + V.1', meaning: 'ห้ามทำ...' },
          ],
          taskFraming: 'ภารกิจ: คู่ A (นักท่องเที่ยว) ถามทางไป 2 สถานที่ และเวลาจัดงาน คู่ B (เจ้าถิ่น) บอกทางด้วย Imperatives + between + on/at',
        },
        taskCycle: {
          taskGoal: 'นำทางเพื่อนบนแผนที่ไปถึงจุดหมายและบันทึกวันเวลาจัดงานได้ถูกต้องโดยไม่ชี้จอให้ดู',
          communicationGap: 'คนบอกทางมีแผนที่ที่ระบุชื่อตึกครบ แต่คนเดินมีแผนที่ว่างต้องลากเส้นตามคำบอก',
          outcome: 'แผนที่ที่ลากเส้นถึงจุดหมายถูกต้อง + กฎสถานที่ 2 ข้อ',
          channels: {
            system: {
              title: 'ฝึกคำศัพท์สถานที่/กีฬาต่อใน M1-U8',
              steps: ['เข้า /challenge/worksheets/M1-U8', 'ทำแบบฝึกทบทวนศัพท์กิจกรรม'],
              resourceRef: '/challenge/worksheets/M1-U8',
              deliverable: 'ผลใบงาน M1-U8',
            },
            paper: {
              title: 'ใบแผนที่ A/B School Treasure Map',
              steps: ['B บอกทางด้วย Walk along / Turn right / between A and B', 'A ลากเส้นและจดเวลาเปิดงาน (on ... at ...) ลงกระดาษ'],
              deliverable: 'แผนที่ที่ลากเส้นครบ 2 เส้นทาง',
            },
            notebook: {
              title: 'สมุดแผนผังบอกทาง & กฎ 2 ข้อ',
              steps: ['วาดบล็อกถนน 4 ช่องในสมุดของ B แล้วบอกทางให้ A วาดตามในสมุดของ A', 'เทียบสมุดทั้งสองเล่มว่าตรงจุดหมายเดียวกันไหม'],
              deliverable: 'แผนผังคู่ในสมุด',
            },
          },
          planningChecklist: ['ประโยคบอกทางขึ้นต้นด้วย V.1 (ไม่มีประธาน You) แล้วหรือยัง', 'between มี 2 สถานที่เชื่อมด้วย and แล้วหรือยัง'],
          reportFormat: 'สุ่ม 2 คู่โชว์แผนที่เทียบกันและอ่านคำบอกทาง 1 เส้นทางหน้าห้อง',
          teacherFeedbackFocus: 'แก้คำผิดฮิต เช่น in Friday morning (ต้อง on) หรือ Don’t running (ต้อง Don’t run)',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า Friday morning — มีคำว่า morning อยู่ข้างหลัง ทำไมยังใช้ on ไม่ใช่ in?', 'ทำไมป้ายเตือนจึงใช้ Do not run ไม่ใช่ Does not run?'],
          cheatSheetId: 'prepositions-collocations',
          followUpHomework: 'ทำใบงาน M1-U5 (Adverbs 1) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'in the morning vs on Friday morning',
            summary: 'ถ้ามี "ชื่อวัน" นำหน้าช่วงเวลาของวัน ต้องเปลี่ยนเป็น on เสมอ',
            correct: 'The fair starts on Friday morning at 9:00 a.m.',
            wrong: 'The fair starts in Friday morning at 9:00 a.m.',
          },
          {
            topic: 'April (เดือน) vs April 13th (วันที่)',
            summary: 'เดือนอย่างเดียวใช้ in แต่ทันทีที่มีตัวเลขวันที่พ่วงเข้ามาต้องใช้ on',
            correct: 'Songkran is celebrated on April 13th.',
            wrong: 'Songkran is celebrated in April 13th.',
          },
        ],
        examScanSteps: [
          '1. ดูคำหลังช่องว่าง: มีชื่อวัน/เลขวันที่ → on',
          '2. เป็นเวลาตามหน้าปัดนาฬิกา (6:45, 9:00 a.m.) → at',
          '3. เป็นเดือนล้วน/ปี/ฤดู → in',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'between vs among',
            summary: 'between ใช้กับของ 2 สิ่งที่เชื่อมด้วย and; among ใช้กับ 3 สิ่งขึ้นไป',
            correct: 'between the bookstore and the flower shop',
            wrong: 'among the bookstore and the flower shop',
          },
          {
            topic: 'ประโยคคำสั่งห้าม (Negative Imperative)',
            summary: 'ขึ้นต้นด้วย Don’t / Do not + V.1 เสมอ ห้ามเติม ing หรือใช้ No + V.1',
            correct: 'Do not run near the swimming pool.',
            wrong: 'Do not running near the swimming pool.',
          },
        ],
        examScanSteps: [
          '1. เช็กว่าประโยคไม่มีประธาน (ขึ้นต้นช่องว่างทันที) หรือมี please → ประโยคคำสั่ง',
          '2. คำสั่งให้ทำใช้ V.1 (Walk, Turn off); คำสั่งห้ามใช้ Don’t / Do not + V.1',
          '3. เช็กสถานที่หลังช่องว่าง: 2 แห่งเชื่อมด้วย and → between',
        ],
      },
    },
    questionAnalysis: {
      'u13-p1': {
        howToApproach: ['ดูคำหลังช่องว่าง "April 13th" มีตัวเลขวันที่ 13th กำกับ', 'ทันทีที่มีวันที่ ให้เลือก on ไม่ใช่ in'],
        mustKnowRule: 'on + วันในสัปดาห์ / วันที่ (on April 13th)',
        essentialVocab: [{ term: 'celebrate', partOfSpeech: 'v.', meaning: 'เฉลิมฉลอง' }, { term: 'festival', partOfSpeech: 'n.', meaning: 'เทศกาล' }],
        keyTakeaway: 'มีตัวเลขวันที่ (April 13th) → ใช้ on เสมอ',
      },
      'u13-p2': {
        howToApproach: ['เห็นเวลาตามหน้าปัดนาฬิกา "6:45 p.m."', 'เวลาเจาะจงชั่วโมง–นาทีใช้ at เสมอ'],
        mustKnowRule: 'at + เวลาตามนาฬิกา (at 6:45 p.m.)',
        essentialVocab: [{ term: 'platform', partOfSpeech: 'n.', meaning: 'ชานชาลา' }, { term: 'leave', partOfSpeech: 'v.', meaning: 'ออกเดินทาง' }],
        keyTakeaway: 'เวลาตามหน้าปัดนาฬิกา → ใช้ at',
      },
      'u13-p3': {
        howToApproach: ['สังเกตโครงสร้าง "___ the bookstore and the flower shop"', 'มีสถานที่ 2 แห่งเชื่อมด้วย and ต้องใช้ between'],
        mustKnowRule: 'between A and B = อยู่ระหว่าง A กับ B',
        essentialVocab: [{ term: 'located', partOfSpeech: 'adj.', meaning: 'ตั้งอยู่' }, { term: 'bakery', partOfSpeech: 'n.', meaning: 'ร้านเบเกอรี่' }],
        keyTakeaway: 'เห็น 2 สิ่งเชื่อมด้วย and → ตอบ between',
      },
      'u13-p4': {
        howToApproach: ['ไม่มีประธานและลงท้ายด้วย please (ประโยคคำสั่ง/ขอร้อง)', 'ใช้ V.1 รูปเดิมขึ้นต้นประโยคคือ Turn off'],
        mustKnowRule: 'Imperative Sentence: ขึ้นต้นด้วย V.1 ไม่ผัน (Turn off)',
        essentialVocab: [{ term: 'turn off', partOfSpeech: 'phr.v.', meaning: 'ปิด (เครื่องใช้ไฟฟ้า)' }, { term: 'during', partOfSpeech: 'prep.', meaning: 'ในระหว่าง' }],
        keyTakeaway: 'ประโยคคำสั่ง/ขอร้อง ขึ้นต้นด้วย V.1 รูปเดิมทันที',
      },
      'u13-p5': {
        howToApproach: ['ดูบริบท "it is against the rules" (ผิดกฎ = ห้ามทำ)', 'เลือกคำสั่งห้ามที่วางหน้า V.1 feed ได้คือ Don’t'],
        mustKnowRule: 'Don’t / Do not + V.1 = อย่า / ห้าม...',
        essentialVocab: [{ term: 'against the rules', partOfSpeech: 'phr.', meaning: 'ผิดกฎ / ฝ่าฝืนกฎ' }, { term: 'feed', partOfSpeech: 'v.', meaning: 'ให้อาหาร' }],
        keyTakeaway: 'ประโยคห้ามทำ + กริยา V.1 ใช้ Don’t (ไม่ใช่ Not หรือ Doesn’t)',
      },
      'u13-onet1': {
        howToApproach: ['นักท่องเที่ยวถามทาง "How can I get to..."', 'คนท้องถิ่นตอบบอกทาง จึงขึ้นต้นด้วย V.1 (Walk)'],
        mustKnowRule: 'การบอกทางใช้ Imperative: Walk along / Turn left / Go straight',
        essentialVocab: [{ term: 'museum', partOfSpeech: 'n.', meaning: 'พิพิธภัณฑ์' }, { term: 'walk along', partOfSpeech: 'v.phr.', meaning: 'เดินไปตามถนน' }],
        keyTakeaway: 'ถามทาง → ตอบบอกทางขึ้นต้นด้วย V.1 (Walk)',
      },
      'u13-onet2': {
        howToApproach: ['ช่องแรก "Friday morning" มีชื่อวัน Friday นำหน้า → on', 'ช่องสอง "9:00 a.m." เป็นเวลาตามนาฬิกา → at'],
        mustKnowRule: 'on + วัน+ช่วงเวลา (on Friday morning), at + เวลา (at 9:00 a.m.)',
        essentialVocab: [{ term: 'science fair', partOfSpeech: 'n.', meaning: 'งานนิทรรศการวิทยาศาสตร์' }, { term: 'take place', partOfSpeech: 'phr.v.', meaning: 'จัดขึ้น' }],
        keyTakeaway: 'มีชื่อวันติดช่วงเวลาใช้ on • ตามด้วยชั่วโมงใช้ at',
      },
      'u13-onet3': {
        howToApproach: ['อ่านสถานที่: ป้ายริมสระว่ายน้ำ + คำว่า near the edge', 'เลือกคำเตือนความปลอดภัยที่ถูกไวยากรณ์คือ Do not run'],
        mustKnowRule: 'ป้ายเตือน/ข้อห้ามใช้ Do not + V.1',
        essentialVocab: [{ term: 'accompanied by', partOfSpeech: 'v.phr.', meaning: 'มี...คอยดูแล/มาด้วย' }, { term: 'edge', partOfSpeech: 'n.', meaning: 'ขอบ (สระน้ำ)' }],
        keyTakeaway: 'ป้ายเตือนห้ามทำใช้ Do not + V.1 (Do not run)',
      },
    },
  },
  16: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'prepositions-collocations',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ถามนักเรียนเร็วๆ 2 ข้อ: "What is your idol like?" กับ "What does your idol look like?" ต่างกันตรงไหน?',
          quickCheckQuestions: ['ข้อไหนถามนิสัย ข้อไหนถามหน้าตา?', 'เวลารับโทรศัพท์แล้วขอให้รอสายพูดว่าอะไร?'],
          activityNote: 'ให้นักเรียนทาย 1 คำบรรยายเพื่อนข้างๆ',
        },
        present: {
          focusSlideHint: 'เน้น 2 กลุ่ม: แยก 3 คำถามตระกูล like (หน้าตา/นิสัย/ความชอบ) และสำนวนโทรศัพท์ 5 สำนวน (Hold on, speak to, leave a message, wrong number)',
          notebookSummaryTarget: 'จดตาราง 3 คำถาม like + คู่สำนวนโทรศัพท์ (ถาม–ตอบ) 4 คู่',
        },
        practice: {
          guidedModeTip: 'ฝึก 5 ข้อ + O-NET 3 ข้อ โดยให้นักเรียนสวมบทบาทอ่านคำตอบของฝ่ายตรงข้ามก่อนเลือกประโยคถาม',
          channels: {
            system: {
              title: 'ฝึกบทสนทนา Unit 16 ใน /challenge/grammar',
              steps: ['เปิด Unit 16 แท็บฝึกทำ', 'กดฟังเสียงอ่านสำนวนและดูบริบททั้ง 8 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 16 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดคำใบ้ในคำตอบ 8 ข้อ',
              steps: ['ขีดเส้นใต้คำอธิบายหน้าตา vs นิสัย vs ฝากข้อความ', 'จับคู่ประโยคถาม–ตอบให้เข้ากับสถานการณ์'],
              deliverable: 'ใบโจทย์พร้อมคำใบ้ 8 ข้อ',
            },
            notebook: {
              title: 'จดคลังสำนวน 5 สถานการณ์ลงสมุด',
              steps: ['บันทึกสำนวนทักทาย/เห็นใจ/รับสาย/โทรผิด/ฝากข้อความ', 'เขียนความหมายภาษาไทยที่ใช้งานจริง'],
              deliverable: 'คลังสำนวนในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'สื่อสารบทสนทนาสั้นทางโทรศัพท์และการบรรยายบุคลิก–หน้าตาของบุคคลได้อย่างเหมาะสม',
          peerCheckPrompt: 'ตรวจคู่ว่าใช้ look like กับหน้าตา และ be like กับนิสัยตรงตามคำตอบ',
          channels: {
            system: {
              title: 'เสริมคลังคำคุณศัพท์ผ่าน M1-U4 (Sorting Adjectives)',
              steps: ['เข้า /challenge/worksheets/M1-U4', 'แยกคำคุณศัพท์บรรยายหน้าตาและนิสัย'],
              resourceRef: '/challenge/worksheets/M1-U4',
              deliverable: 'คะแนนใบงาน M1-U4',
            },
            paper: {
              title: 'การ์ดบทสนทนา Telephone Call Rescue',
              steps: ['จับคู่เขียนบทสนทนาโทรหาเพื่อนแต่โทรผิดหรือไม่อยู่ 4 บรรทัด', 'ใช้สำนวน Hold on / leave a message / wrong number อย่างน้อย 2 คำ'],
              deliverable: 'บทสนทนา 1 แผ่นต่อคู่',
            },
            notebook: {
              title: 'เขียนบทสนทนา 4 บรรทัด + แนะนำเพื่อนในฝัน',
              steps: ['เขียนบทสนทนาโทรศัพท์สั้น 4 บรรทัดลงสมุด', 'เขียนถาม-ตอบหน้าตาและนิสัยของดารา/เพื่อน 1 คู่'],
              deliverable: 'บทสนทนาและถาม-ตอบในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "ถ้าอยากรู้ว่าเพื่อนใจดีไหม ต้องถาม What does she look like หรือ What is she like?"',
          summaryTakeaway: 'look like = หน้าตา • is/are like = นิสัย • Hold on = รอสักครู่ • What a pity! = น่าเสียดายจัง',
        },
      },
      tbl: {
        taskType: 'creative_task',
        focusType: 'unfocused',
        realWorldContext: 'การโทรติดต่อสำนักงาน/เพื่อน และถามข้อมูลนักเรียนแลกเปลี่ยนคนใหม่',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ครูจำลองเสียงโทรศัพท์ดังแล้วพูด "Sorry, there’s no Somchai at this number." — ถามนักเรียนว่าเกิดอะไรขึ้นและควรตอบกลับอย่างไร',
          schemaQuestions: ['เวลาโทรหาใครแล้วเขาติดประชุม เลขาฯ ควรถามอะไรผู้โทร?', 'ถ้าเพื่อนเล่าว่าทำกระเป๋าตังค์หาย เราควรแสดงความเห็นใจอย่างไร?'],
          usefulLanguage: [
            { phrase: 'Could I speak to ...?', meaning: 'ขอสายคุณ ... หน่อยได้ไหมคะ/ครับ' },
            { phrase: 'Hold on a moment, please.', meaning: 'กรุณาถือสายรอสักครู่' },
            { phrase: 'Would you like to leave a message?', meaning: 'ต้องการฝากข้อความไว้ไหมคะ/ครับ' },
            { phrase: 'What is she like? / What a pity!', meaning: 'เธอนิสัยเป็นยังไง? / น่าเสียดายจัง!' },
          ],
          taskFraming: 'ภารกิจ: จับคู่สร้างบทสนทนา "Phone Call Rescue" (สายที่โทรเข้าบริษัทหรือถามข่าวนักเรียนใหม่) แล้วซ้อมพูด 20 วินาที',
        },
        taskCycle: {
          taskGoal: 'แก้สถานการณ์โทรศัพท์ (คนไม่อยู่ / โอนสาย / โทรผิด / ฝากข้อความ) ให้จบการสนทนาอย่างสุภาพและธรรมชาติ',
          communicationGap: 'ผู้โทรต้องการคุยกับคนสำคัญหรือรู้ข้อมูลบุคคล ส่วนผู้รับสายมีเงื่อนไขลับที่ต้องแจ้ง (ติดประชุม/ผิดเบอร์)',
          outcome: 'บทสนทนาสั้น 4–6 บรรทัดและการแสดงบทบาทสมมติหน้าชั้น',
          channels: {
            system: {
              title: 'แยกศัพท์บรรยายนิสัย–รูปร่างผ่าน M1-U4',
              steps: ['เข้า /challenge/worksheets/M1-U4', 'เก็บคำศัพท์คุณศัพท์ไปใช้บรรยายในบทสนทนา'],
              resourceRef: '/challenge/worksheets/M1-U4',
              deliverable: 'ผลคะแนน M1-U4',
            },
            paper: {
              title: 'บัตรสถานการณ์ Role-Play (3 แบบ)',
              steps: ['จับฉลากการ์ดสถานการณ์ (ต่อสายผิด / ฝากข้อความ / ถามลักษณะคน)', 'ร่างบทสนทนา 4 บรรทัดและซ้อมพูด'],
              deliverable: 'สคริปต์บทสนทนาในกระดาษ',
            },
            notebook: {
              title: 'เขียนสคริปต์คู่ลงสมุด',
              steps: ['แบ่งบท A (ผู้โทร) และ B (ผู้รับสาย) เขียน 4–6 บรรทัดลงสมุด', 'ขีดเส้นใต้สำนวนโทรศัพท์ที่ใช้'],
              deliverable: 'สคริปต์บทสนทนาในสมุด',
            },
          },
          planningChecklist: ['น้ำเสียงและคำลงท้ายสุภาพ (please / thank you) แล้วหรือยัง', 'แยก What does he look like? vs What is he like? ถูกแล้วหรือยัง'],
          reportFormat: 'สุ่ม 3 คู่ด้วยวงล้อออกมาเล่นบทสนทนาสั้นคู่ละ 20 วินาทีหน้าชั้น',
          teacherFeedbackFocus: 'ชื่นชมความคล่องและการตอบสนองตามสถานการณ์ แล้วเก็บสำนวนที่คนไทยมักแปลตรงตัวมาปรับใน Language Focus',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำตอบ cheerful, friendly, helpful — ทำไมคำถามต้องใช้ What is she like? ไม่ใช่ look like?', 'ทำไมบอกผู้โทรที่โทรผิดว่า I’m afraid you have the wrong number ถึงสุภาพกว่า You’re wrong?'],
          cheatSheetId: 'prepositions-collocations',
          followUpHomework: 'ทบทวนสำนวน Unit 16 ใน /challenge/grammar แล้วทำ Quiz 8 ข้อซ้ำอีกครั้ง',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'What is she like? vs What does she look like?',
            summary: 'is ... like ถามนิสัยใจคอ/บุคลิกภาพ; look like ถามรูปร่างหน้าตาที่มองเห็นด้วยตา',
            correct: 'What is she like? — She is friendly and helpful.',
            wrong: 'What does she look like? — She is friendly and helpful.',
          },
          {
            topic: 'ตอบทักทายเมื่อมีข่าวดี',
            summary: 'How’s it going? เมื่อเพิ่งสอบผ่าน ใช้ Couldn’t be better! (ดีสุดๆ ไปเลย)',
            correct: 'How’s it going? — Couldn’t be better! I passed!',
            wrong: 'How’s it going? — Same old, nothing special. I passed!',
          },
        ],
        examScanSteps: [
          '1. อ่านคำตอบของคู่สนทนาก่อนว่าเป็น อารมณ์(ดี/แย่), หน้าตา(สูง/ผมสั้น), หรือ นิสัย(ใจดี/ขยัน)',
          '2. ถ้าถามหน้าตาหาคำว่า look like; ถ้าถามนิสัยหา verb to be + like',
          '3. ถ้าเพื่อนเจอข่าวร้าย (ทำกระเป๋าหาย/สอบตก) เลือกคำแสดงความเห็นใจ (What a pity! / I’m sorry to hear that)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'ขอสาย vs ฝากข้อความ',
            summary: 'ผู้โทรขอคุยใช้ Could I speak to...; เลขาฯ เสนอให้ฝากเรื่องใช้ Would you like to leave a message?',
            correct: 'Secretary: Would you like to leave a message? — Caller: Yes, please tell her...',
            wrong: 'Secretary: Could I speak to Ms. Linda? — Caller: Yes, please tell her...',
          },
          {
            topic: 'Hold on vs Hang up',
            summary: 'Hold on = ถือสายรอสักครู่; Hang up = วางสายทิ้ง',
            correct: 'Hold on a moment, please. I’ll put you through.',
            wrong: 'Hang up a moment, please. I’ll put you through.',
          },
        ],
        examScanSteps: [
          '1. ดูชื่อบทบาทของผู้พูด (Caller vs Secretary/Operator)',
          '2. หาคำสำคัญ: in a meeting (ฝากข้อความ), put you through (Hold on), no X at this number (wrong number)',
          '3. ตัดประโยคที่ไม่ตรงบทบาทผู้พูดทิ้งทันที',
        ],
      },
    },
    questionAnalysis: {
      'u16-p1': {
        howToApproach: ['ดูข่าวที่ Mark เล่าตามหลัง: "I just passed my driving test!" (ข่าวดี)', 'เลือกสำนวนตอบทักทายที่แปลว่าดีมากๆ (Couldn’t be better)'],
        mustKnowRule: 'Couldn’t be better! = ดีที่สุดเท่าที่จะดีได้แล้ว (ตอบรับข่าวดี)',
        essentialVocab: [{ term: 'pass a test', partOfSpeech: 'v.phr.', meaning: 'สอบผ่าน' }, { term: 'How’s it going?', partOfSpeech: 'idiom', meaning: 'เป็นอย่างไรบ้าง?' }],
        keyTakeaway: 'เพิ่งสอบผ่าน (ข่าวดี) → ตอบรับว่า Couldn’t be better!',
      },
      'u16-p2': {
        howToApproach: ['อ่านคำตอบ: medium height, wears black glasses, short brown hair (สิ่งที่มองเห็น)', 'เลือกคำถามที่มี look like'],
        mustKnowRule: 'What does + S + look like? ใช้ถามรูปลักษณ์ภายนอก',
        essentialVocab: [{ term: 'medium height', partOfSpeech: 'n.phr.', meaning: 'ส่วนสูงปานกลาง' }, { term: 'look like', partOfSpeech: 'v.phr.', meaning: 'หน้าตา/รูปร่างเป็นอย่างไร' }],
        keyTakeaway: 'คำตอบบรรยายหน้าตา/ผม/แว่น → ถามด้วย What does ... look like?',
      },
      'u16-p3': {
        howToApproach: ['ผู้พูดคือ Caller โทรเข้าบริษัทและเอ่ยชื่อ Mr. Robert', 'ใช้สำนวนขอสายสุภาพ: Could I speak to ...?'],
        mustKnowRule: 'Could I speak to [Name], please? = ขอเรียนสายคุณ...',
        essentialVocab: [{ term: 'receptionist', partOfSpeech: 'n.', meaning: 'พนักงานต้อนรับ' }, { term: 'speak to', partOfSpeech: 'v.phr.', meaning: 'ขอสาย / พูดคุยกับ' }],
        keyTakeaway: 'Caller ขอคุยกับพนักงาน → Could I speak to ...?',
      },
      'u16-p4': {
        howToApproach: ['ดูบริบท: เลขาฯ แจ้งว่าติดประชุม และผู้โทรตอบว่า "Yes, please tell her..."', 'คำถามต้องถามว่าต้องการฝากข้อความไหม'],
        mustKnowRule: 'Would you like to leave a message? ใช้ถามผู้โทรเมื่อคนรับสายไม่ว่าง',
        essentialVocab: [{ term: 'leave a message', partOfSpeech: 'v.phr.', meaning: 'ฝากข้อความ' }, { term: 'in a meeting', partOfSpeech: 'prep.phr.', meaning: 'กำลังประชุมอยู่' }],
        keyTakeaway: 'ตอบว่า "Yes, please tell her..." → คำถามคือ Would you like to leave a message?',
      },
      'u16-p5': {
        howToApproach: ['เห็นคำว่า "a moment, please" และ "put you through" (โอนสายให้)', 'เลือกกริยาวลีแปลว่าถือสายรอสักครู่ (Hold on)'],
        mustKnowRule: 'Hold on (a moment) = ถือสายรอสักครู่ (ตรงข้ามกับ hang up วางสาย)',
        essentialVocab: [{ term: 'hold on', partOfSpeech: 'phr.v.', meaning: 'ถือสายรอสักครู่' }, { term: 'put through', partOfSpeech: 'phr.v.', meaning: 'โอนสายให้' }],
        keyTakeaway: 'รอโอนสาย (... a moment, please) → Hold on',
      },
      'u16-onet1': {
        howToApproach: ['คำตอบของ Pam คือ "cheerful, friendly, and helpful" (ล้วนเป็นนิสัย)', 'เลือก What is she like? แทนที่จะหลงไปตอบ look like'],
        mustKnowRule: 'What + is/are + S + like? ใช้ถามนิสัยใจคอ/บุคลิกภาพ',
        essentialVocab: [{ term: 'cheerful', partOfSpeech: 'adj.', meaning: 'ร่าเริงสดใส' }, { term: 'exchange student', partOfSpeech: 'n.', meaning: 'นักเรียนแลกเปลี่ยน' }],
        keyTakeaway: 'คำตอบเป็นนิสัย (friendly, helpful) → What is she like?',
      },
      'u16-onet2': {
        howToApproach: ['ประโยคถัดมาอธิบายว่า "There is no Somchai at this number"', 'แสดงว่าผู้โทรกดเบอร์ผิด'],
        mustKnowRule: 'I’m afraid you have the wrong number = เกรงว่าคุณจะโทรผิดเบอร์',
        essentialVocab: [{ term: 'wrong number', partOfSpeech: 'n.phr.', meaning: 'โทรผิดเบอร์' }, { term: 'I’m afraid...', partOfSpeech: 'phr.', meaning: 'เกรงว่า... (พูดปฏิเสธอย่างสุภาพ)' }],
        keyTakeaway: 'ไม่มีชื่อนี้ที่เบอร์นี้ → I’m afraid you have the wrong number',
      },
      'u16-onet3': {
        howToApproach: ['เพื่อนพูดว่า "I lost my wallet" (ทำกระเป๋าสตางค์หาย = ข่าวร้าย)', 'ต้องพูดแสดงความเสียใจ/เห็นใจ (What a pity!)'],
        mustKnowRule: 'What a pity! / What a shame! = น่าเสียดายจัง (แสดงความเห็นใจ)',
        essentialVocab: [{ term: 'wallet', partOfSpeech: 'n.', meaning: 'กระเป๋าสตางค์' }, { term: 'What a pity!', partOfSpeech: 'idiom', meaning: 'น่าเสียดายจัง! / แย่จังเลย' }],
        keyTakeaway: 'เพื่อนเจอข่าวร้ายต้องพูดแสดงความเห็นใจ (What a pity!)',
      },
    },
  },
  19: {
    dualModePlan: {
      defaultMode: 'tbl',
      recommendedCheatSheetId: 'parts-of-speech',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'เทียบ 2 คำ: "employer" vs "employee" และ "electric" vs "electronic" แล้วให้เดาว่าคำไหนแปลว่าลูกจ้าง / สมาร์ตโฟน',
          quickCheckQuestions: ['-er มักหมายถึงผู้กระทำ แล้ว -ee มักหมายถึงใคร?', 'สมาร์ตโฟนและแท็บเล็ตจัดเป็น electric หรือ electronic?'],
          activityNote: 'เล่นจับคู่เร็ว 1 นาทีผ่านคำถามปากเปล่า',
        },
        present: {
          focusSlideHint: 'เน้นความต่างคู่สับสน (-er/-ee, electric/electrical/electronic) + วลีสมัครงาน (apply for, fill out) และศัพท์ดิจิทัลปลอดภัย (password, download)',
          notebookSummaryTarget: 'จดตารางคู่ศัพท์สับสน 2 คู่ + คลังคำศัพท์อาชีพและไอที 8 คำพร้อมคำแปล',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้หาคำใบ้หน้าที่อาชีพ/บุพบทคู่แท้ (เช่น apply + for)',
          channels: {
            system: {
              title: 'ฝึกโจทย์อาชีพและไอทีใน /challenge/grammar',
              steps: ['เปิด Unit 19 แท็บฝึกทำ', 'คลิกฟังเสียงอ่านคำศัพท์อาชีพและเทคโนโลยีทุกข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 19 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดคำใบ้นิยามอาชีพและบุพบท',
              steps: ['ขีดเส้นใต้คำอธิบายงาน (เช่น designed buildings, write news)', 'วงคำบุพบทหลังช่องว่าง (for)'],
              deliverable: 'ใบฝึกที่มีคำใบ้ 8 ข้อ',
            },
            notebook: {
              title: 'สรุปคู่คำใบ้ → คำศัพท์ลงสมุด',
              steps: ['จดนิยามสั้นๆ ของ architect, journalist, employee', 'จดความหมายวลี apply for และ fill out'],
              deliverable: 'ตารางศัพท์อาชีพในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'อธิบายหน้าที่อาชีพและแนะนำการใช้งาน/ความปลอดภัยเทคโนโลยีเป็นภาษาอังกฤษได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดเพื่อนว่าแยก employer/employee และ electric/electronic ถูกต้อง',
          channels: {
            system: {
              title: 'ทำใบงาน M1-U7 (Jobs) หรือ M1-U9 (Digital & Tech)',
              steps: ['เข้า /challenge/worksheets/M1-U7 (หรือ M1-U9)', 'ทำโจทย์คำศัพท์อาชีพและเทคโนโลยีดิจิทัล'],
              resourceRef: '/challenge/worksheets/M1-U7',
              deliverable: 'คะแนนใบงาน M1-U7 / M1-U9',
            },
            paper: {
              title: 'ใบภารกิจ Career & Digital Matchmaker',
              steps: ['อ่านโปรไฟล์ปัญหา 4 กรณี แล้วเลือกอาชีพ+อุปกรณ์อิเล็กทรอนิกส์ที่ช่วยแก้ปัญหา', 'เขียนประโยคอธิบายเหตุผลสั้นๆ'],
              deliverable: 'ใบจับคู่อาชีพ–ไอที 4 ข้อ',
            },
            notebook: {
              title: 'แต่งปริศนา "Who am I?" 2 อาชีพ + กฎไอที 1 ข้อ',
              steps: ['เขียนประโยคใบ้อาชีพด้วยโครงสร้าง A ___ is a person who ... 2 ข้อ', 'เขียนคำแนะนำความปลอดภัยออนไลน์ด้วย should never ... 1 ข้อ'],
              deliverable: 'คำใบ้อาชีพและกฎไอที 3 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "ถ้าอยากสมัครงานใช้ apply คู่กับบุพบทคำว่าอะไร และลูกจ้างสะกดอย่างไร?"',
          summaryTakeaway: 'employer = นายจ้าง, employee = ลูกจ้าง • electronic ใช้กับอุปกรณ์ชิป/ดิจิทัล • apply for = สมัครงาน',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'focused',
        realWorldContext: 'งาน Job & Tech Fair ของโรงเรียน: จับคู่อาชีพ เครื่องมือดิจิทัล และกฎความปลอดภัยไซเบอร์',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ขึ้น 3 โจทย์ปัญหาจริง (1. อยากออกแบบตึกใหม่ 2. อยากทำข่าวโรงเรียน 3. อยากปลอดภัยจากแฮกเกอร์) แล้วถามว่าต้องพึ่งอาชีพและศัพท์ดิจิทัลคำใดบ้าง',
          schemaQuestions: ['คนออกแบบอาคารภาษาอังกฤษเรียกว่าอะไร?', 'ถ้าไม่ให้คนอื่นแฮกบัญชีเรา ห้ามแชร์อะไร?'],
          usefulLanguage: [
            { phrase: 'employer vs employee', meaning: 'นายจ้าง vs ลูกจ้าง/พนักงาน' },
            { phrase: 'electronic devices', meaning: 'อุปกรณ์อิเล็กทรอนิกส์ (มือถือ/แล็ปท็อป)' },
            { phrase: 'apply for a job / fill out a form', meaning: 'สมัครงาน / กรอกแบบฟอร์ม' },
            { phrase: 'protect personal information / password', meaning: 'ปกป้องข้อมูลส่วนตัว / รหัสผ่าน' },
          ],
          taskFraming: 'ภารกิจ: ทีมจัดบูธ Job & Tech Fair จับคู่ปัญหา 4 เคสกับอาชีพที่ใช่ เครื่องมือที่ต้องใช้ และคำแนะนำออนไลน์ 1 ข้อ',
        },
        taskCycle: {
          taskGoal: 'แก้ปัญหาทั้ง 4 เคสด้วยคำศัพท์อาชีพและเทคโนโลยีที่ถูกต้อง พร้อมสร้างคำใบ้ทายอาชีพ 1 ข้อ',
          communicationGap: 'ข้อมูลอาชีพและอุปกรณ์แยกกันอยู่ในกลุ่ม ต้องสื่อสารอธิบายหน้าที่ (who designs/writes...) ให้เพื่อนทายชื่ออาชีพ',
          outcome: 'แผนผัง Job & Tech Fair 4 เคส + เกมทายอาชีพหน้าชั้น',
          channels: {
            system: {
              title: 'ทำใบงาน M1-U7 และ M1-U9 ในระบบ',
              steps: ['ทำ M1-U7 (Jobs) หรือ M1-U9 (Digital)', 'เช็กคำศัพท์ที่ใช้ในบูธของทีม'],
              resourceRef: '/challenge/worksheets/M1-U7',
              deliverable: 'คะแนน M1-U7 / M1-U9',
            },
            paper: {
              title: 'ใบภารกิจ Job & Tech Matchmaker',
              steps: ['จับคู่เคสปัญหา 4 เคสกับอาชีพและคำศัพท์เทคโนโลยี', 'เขียนประโยค Who am I? ลงการ์ดท้ายใบงาน'],
              deliverable: 'ใบภารกิจสมบูรณ์ 1 แผ่น',
            },
            notebook: {
              title: 'สมุดคลังคำใบ้ "Who am I?" + กฎไซเบอร์',
              steps: ['เขียนประโยคใบ้อาชีพ 2 ข้อด้วย who ... ลงสมุด', 'เขียนคำเตือนออนไลน์ 1 ประโยคโดยใช้ password / download'],
              deliverable: 'ข้อความ 3 ข้อในสมุด',
            },
          },
          planningChecklist: ['สะกดคำว่า employee, architect, journalist ถูกไหม', 'ใช้ electronic กับอุปกรณ์ไอที ไม่ใช่ electric แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 กลุ่มอ่านคำใบ้อาชีพหน้าชั้นให้เพื่อนทั้งห้องทายชื่ออาชีพ',
          teacherFeedbackFocus: 'ชี้จุดหลอก -er vs -ee และความต่างของ electric / electrical / electronic',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า employees ในข้อ 1 กับข้อ 8 — ทำไมไม่เลือก employers?', 'หลัง apply มีบุพบทตัวไหนที่ต้องจำคู่กันเสมอ?'],
          cheatSheetId: 'parts-of-speech',
          followUpHomework: 'ทำใบงาน M1-U11 (Business & Workplace) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'Employer vs Employee',
            summary: '-er = ผู้กระทำ/ผู้จ้าง (นายจ้าง); -ee = ผู้ถูกกระทำ/ผู้รับจ้าง (ลูกจ้าง/พนักงาน)',
            correct: 'All employees receive a yearly bonus.',
            wrong: 'All employers work in three shifts every day.',
          },
          {
            topic: 'apply for vs apply to',
            summary: 'สมัครงาน/ทุน ใช้ apply for + ชื่องาน; ส่งใบสมัครให้หน่วยงานใช้ apply to + องค์กร',
            correct: 'apply for this summer job',
            wrong: 'apply to this summer job',
          },
        ],
        examScanSteps: [
          '1. ดูคำอธิบายหน้าที่หลัง who (design buildings → architect, write news → journalist)',
          '2. แยกให้ขาดว่าบริบทพูดถึง "นายจ้าง" หรือ "พนักงานทำงานเป็นกะ/รับโบนัส"',
          '3. ถ้ามีคำว่า ___ for a job ให้เลือก apply ทันที',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'Electric vs Electrical vs Electronic',
            summary: 'อุปกรณ์ไอทีที่มีชิป/ดิจิทัล (สมาร์ตโฟน/แล็ปท็อป) ใช้ electronic',
            correct: 'Smartphones and laptops are electronic devices.',
            wrong: 'Smartphones and laptops are electric devices.',
          },
          {
            topic: 'Download vs Upload',
            summary: 'ดึงไฟล์จากเว็บมาลงเครื่องใช้ download; ส่งไฟล์จากเครื่องขึ้นเว็บใช้ upload',
            correct: 'download this app from the school website',
            wrong: 'upload this app from the school website',
          },
        ],
        examScanSteps: [
          '1. เห็น smartphones/tablets/laptops → เลือก electronic',
          '2. ดูทิศทางไฟล์ (from website → download) และความปลอดภัยข้อมูลส่วนตัว (password)',
          '3. เช็กชนิดคำหน้าคำนาม (Adj + Noun) เช่น electronic devices',
        ],
      },
    },
    questionAnalysis: {
      'u19-p1': {
        howToApproach: ['ดูบริบท "work in three shifts every day" (ทำงานเป็นกะ = พนักงาน/ลูกจ้าง)', 'หลังจำนวน 500 ต้องเป็นพหูพจน์เติม s'],
        mustKnowRule: 'employee = ลูกจ้าง/พนักงาน (ลงท้าย -ee), employer = นายจ้าง (ลงท้าย -er)',
        essentialVocab: [{ term: 'employee', partOfSpeech: 'n.', meaning: 'พนักงาน / ลูกจ้าง' }, { term: 'shift', partOfSpeech: 'n.', meaning: 'กะการทำงาน' }],
        keyTakeaway: 'คนทำงานเป็นกะในโรงงานคือ employees (-ee)',
      },
      'u19-p2': {
        howToApproach: ['อ่านส่วนขยายหลัง who: "designed many modern office buildings" (ออกแบบอาคาร)', 'จับคู่คำนิยามกับอาชีพสถาปนิก (architect)'],
        mustKnowRule: 'architect = สถาปนิก (ผู้ออกแบบอาคาร)',
        essentialVocab: [{ term: 'architect', partOfSpeech: 'n.', meaning: 'สถาปนิก' }, { term: 'design', partOfSpeech: 'v.', meaning: 'ออกแบบ' }],
        keyTakeaway: 'ออกแบบตึก/อาคาร → architect',
      },
      'u19-p3': {
        howToApproach: ['ดูตัวอย่างหน้าประโยค: Smartphones, tablets, laptops (อุปกรณ์ดิจิทัล)', 'วางหน้าคำนาม devices ต้องเป็น Adjective ที่แปลว่าอิเล็กทรอนิกส์'],
        mustKnowRule: 'electronic = เกี่ยวกับอิเล็กทรอนิกส์/ชิปดิจิทัล (electronic devices)',
        essentialVocab: [{ term: 'electronic', partOfSpeech: 'adj.', meaning: 'อิเล็กทรอนิกส์' }, { term: 'device', partOfSpeech: 'n.', meaning: 'อุปกรณ์' }],
        keyTakeaway: 'มือถือ/แท็บเล็ต/โน้ตบุ๊ก = electronic devices',
      },
      'u19-p4': {
        howToApproach: ['ดูทิศทาง: "from the school website" (ดึงมาจากเว็บโรงเรียน)', 'หลัง can ต้องเป็น V.1 จึงตอบ download'],
        mustKnowRule: 'download [app/file] from [website] = ดาวน์โหลดจากเว็บไซต์',
        essentialVocab: [{ term: 'download', partOfSpeech: 'v.', meaning: 'ดาวน์โหลด' }, { term: 'for free', partOfSpeech: 'adv.phr.', meaning: 'ฟรี / ไม่เสียค่าใช้จ่าย' }],
        keyTakeaway: 'ดึงแอปจากเว็บลงเครื่อง (... from website) = download',
      },
      'u19-p5': {
        howToApproach: ['สังเกตคำคู่แท้หลังช่องว่าง: "___ for this summer job"', 'เห็น fill out this application form ยืนยันเรื่องการสมัครงาน'],
        mustKnowRule: 'apply for [a job] = สมัครงาน',
        essentialVocab: [{ term: 'apply for', partOfSpeech: 'v.phr.', meaning: 'สมัคร (งาน/ทุน)' }, { term: 'application form', partOfSpeech: 'n.', meaning: 'ใบสมัคร' }],
        keyTakeaway: 'เห็น ___ for a job → ตอบ apply ทันที',
      },
      'u19-onet1': {
        howToApproach: ['อ่านนิยาม: "write news articles for newspapers, magazines, or TV"', 'เลือกอาชีพนักข่าว/ผู้สื่อข่าว (journalist)'],
        mustKnowRule: 'journalist = นักข่าว / ผู้สื่อข่าว',
        essentialVocab: [{ term: 'journalist', partOfSpeech: 'n.', meaning: 'นักข่าว' }, { term: 'article', partOfSpeech: 'n.', meaning: 'บทความ / ข่าว' }],
        keyTakeaway: 'write news articles → journalist',
      },
      'u19-onet2': {
        howToApproach: ['ดูบริบท: ปกป้องข้อมูลส่วนตัวออนไลน์ (protect personal information)', 'สิ่งที่ห้ามแชร์กับคนแปลกหน้าคือรหัสผ่าน (password)'],
        mustKnowRule: 'share your password with strangers = แชร์รหัสผ่านให้คนแปลกหน้า',
        essentialVocab: [{ term: 'password', partOfSpeech: 'n.', meaning: 'รหัสผ่าน' }, { term: 'stranger', partOfSpeech: 'n.', meaning: 'คนแปลกหน้า' }],
        keyTakeaway: 'ความปลอดภัยออนไลน์: ห้ามแชร์ password',
      },
      'u19-onet3': {
        howToApproach: ['ดูบริบท: ได้รับโบนัสประจำปีและประกันสุขภาพจากบริษัท ("receive a yearly bonus")', 'มีคำว่า All นำหน้าจึงใช้พหูพจน์ employees'],
        mustKnowRule: 'All + Plural Noun: employees (พนักงานทุกคน)',
        essentialVocab: [{ term: 'yearly bonus', partOfSpeech: 'n.phr.', meaning: 'โบนัสประจำปี' }, { term: 'health insurance', partOfSpeech: 'n.', meaning: 'ประกันสุขภาพ' }],
        keyTakeaway: 'คนทำงานรับโบนัสในบริษัท = employees',
      },
    },
  },
  21: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'adjective-order',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'เขียน 2 วลีบนกระดาน: "two advices" vs "a leather small brown bag" แล้วถามว่าผิดตรงไหนบ้าง?',
          quickCheckQuestions: ['advice, information, luggage เติม s ได้ไหม?', 'ถ้ามีคำว่า small กับ leather คำไหนมาก่อนคำนาม?'],
          activityNote: 'ให้นักเรียนช่วยกันจับผิด 2 วลีนี้ภายใน 1 นาที',
        },
        present: {
          focusSlideHint: 'เน้น 3 เรื่องฮิต: นามนับไม่ได้ห้ามเติม s/ใช้ is (advice, news, information, luggage, Mathematics) + ’s vs s’ + สูตรเรียง Adj (OSASCOMP)',
          notebookSummaryTarget: 'จดรายชื่อ 7 นามนับไม่ได้ตัวหลอก + วิธีใส่ ’s (1 คน vs หลายคน) + ตารางสูตร OSASCOMP',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้ใช้วิธีตัดช้อยส์ที่มี advices/informations/furnitures ออกก่อนเลย',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 21 ใน /challenge/grammar',
              steps: ['เปิด Unit 21 แท็บฝึกทำ', 'เปิดใบสรุปแกรมม่าข้างกายเรื่อง Nouns & Adjective Order เทียบ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 21 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดฆ่าตัวลวงนามนับไม่ได้ & เขียนอักษรย่อ O-S-A-S-C-O-M-P',
              steps: ['ขีดฆ่าตัวเลือกที่เติม s ผิดกฎ (advices, furnitures)', 'เขียนตัวอักษร O-S-Sh-C-O-M กำกับบน Adjective ในช้อยส์'],
              deliverable: 'ใบฝึกพร้อมรหัส OSASCOMP 8 ข้อ',
            },
            notebook: {
              title: 'จดคำอธิบาย 5 ข้อลงสมุด',
              steps: ['เขียนแยก 2 คอลัมน์: นามนับไม่ได้ที่พบบ่อย vs ลำดับ OSASCOMP', 'สรุปเหตุผลข้อเจ้าของ Tom’s and Jane’s'],
              deliverable: 'สรุป 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'บรรยายสิ่งของและระบุความเป็นเจ้าของพร้อมเรียงลำดับ Adjective ได้ถูกต้องตามสูตร OSASCOMP',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าเรียง Opinion → Size/Shape → Origin/Material → Noun และไม่มีนามนับไม่ได้เติม s',
          channels: {
            system: {
              title: 'ทำใบงาน M1-U3 (Opposites & Adjectives)',
              steps: ['เข้า /challenge/worksheets/M1-U3', 'ฝึกคำคุณศัพท์และคำตรงข้ามในระบบ'],
              resourceRef: '/challenge/worksheets/M1-U3',
              deliverable: 'คะแนนใบงาน M1-U3',
            },
            paper: {
              title: 'ใบประกาศของหาย Lost & Found Tag',
              steps: ['ออกแบบป้ายประกาศของหาย 2 ชิ้น (กระเป๋า, สัมภาระ/โต๊ะ)', 'บรรยายด้วย Adj อย่างน้อย 3 ตัวเรียงตาม OSASCOMP + ใส่ ’s แสดงเจ้าของ'],
              deliverable: 'ป้ายของหาย 2 ชิ้นในกระดาษ',
            },
            notebook: {
              title: 'เขียนป้ายของหายในสมุด 3 ข้อ',
              steps: ['บรรยายของตัวเอง 1 ชิ้น (ใช้ Adj 3 ตัว เช่น a cute small black bag)', 'เขียนประโยคใช้ advice/information และ Tom’s / students’ อย่างละ 1 ข้อ'],
              deliverable: 'ประโยค 3 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "Mathematics และ news ใช้ is หรือ are? และ OSASCOMP ตัวแรกคือหมวดอะไร?"',
          summaryTakeaway: 'advice/information/luggage/news/furniture ห้ามเติม s และใช้ is • เรียง Adj: Opinion มาก่อน Material ท้ายสุดติดคำนาม',
        },
      },
      tbl: {
        taskType: 'listing_sorting',
        focusType: 'focused',
        realWorldContext: 'เคาน์เตอร์รับแจ้งของหายของโรงเรียน (School Lost & Found Counter)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ครูสมมติมีกล่องของหายที่นักเรียนมาแจ้ง 3 ชิ้น แต่เขียนสลับมั่ว เช่น "a leather brown old bag" — ถามว่าจะจัดเรียงคำยังไงให้เจ้าหน้าที่อ่านแล้วหยิบถูกทันที',
          schemaQuestions: ['เวลาบรรยายของ 1 ชิ้น เราควรบอกความสวยงาม ขนาด สี หรือวัสดุก่อน?', 'ถ้าเป็นกระเป๋าของนักเรียนหลายคน ใช้ student’s หรือ students’?'],
          usefulLanguage: [
            { phrase: 'Opinion → Size → Shape → Color → Origin → Material', meaning: 'ลำดับคำคุณศัพท์ OSASCOMP' },
            { phrase: 'students’ bicycles / Tom’s and Jane’s laptops', meaning: 'ของหลายคน / ของคนละเครื่อง' },
            { phrase: 'some useful advice / information / luggage', meaning: 'คำแนะนำ / ข้อมูล / สัมภาระ (ห้ามเติม s)' },
          ],
          taskFraming: 'ภารกิจ: เจ้าหน้าที่ Lost & Found คัดแยกและเขียนป้ายประกาศของหาย 3 รายการให้เรียงลำดับถูกต้องและระบุเจ้าของชัดเจน',
        },
        taskCycle: {
          taskGoal: 'จัดเรียงคำคุณศัพท์ 3–4 ตัวหน้าคำนามตามลำดับธรรมชาติและระบุเครื่องหมายเจ้าของ (’s / s’) ได้ถูกต้อง',
          communicationGap: 'ป้ายของหายมีคำศัพท์กระจัดกระจาย คู่ต้องเรียงและตัดคำนามนับไม่ได้ที่เติม s ผิดออกก่อนติดบอร์ด',
          outcome: 'ป้าย Lost & Found 3 รายการที่เรียงสมบูรณ์',
          channels: {
            system: {
              title: 'เสริมศัพท์ Adj ผ่าน M1-U3',
              steps: ['ทำใบงาน M1-U3 ในระบบ', 'เลือก Adj มาใช้บรรยายของหายเพิ่ม 2 คำ'],
              resourceRef: '/challenge/worksheets/M1-U3',
              deliverable: 'คะแนน M1-U3',
            },
            paper: {
              title: 'บัตรเรียงคำ Lost & Found',
              steps: ['นำชุดคำสลับตำแหน่ง 3 ชิ้นมาเรียงใหม่ให้ถูกสูตร OSASCOMP', 'ตรวจสอบคำนามนับไม่ได้และ ’s ของเจ้าของ'],
              deliverable: 'บัตร Lost & Found 3 ใบ',
            },
            notebook: {
              title: 'เขียนรายการของหาย 3 ชิ้นลงสมุด',
              steps: ['เขียนบรรยายของหาย 2 ชิ้นด้วย Adj 3 ตัว (เช่น lovely round wooden table)', 'เขียนข้อความแจ้งข่าวสาร (information is / news is) 1 ข้อ'],
              deliverable: 'รายการ 3 ข้อในสมุด',
            },
          },
          planningChecklist: ['Opinion (beautiful/lovely) อยู่หน้าสุด และ Material (wooden/leather) ติดคำนามหรือยัง', 'ไม่มีคำว่า advices / informations / luggages แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 คู่อ่านป้ายของหายหน้าห้องให้เพื่อนเช็กความถูกต้องของลำดับ OSASCOMP',
          teacherFeedbackFocus: 'ย้ำ Tom and Jane’s (ของร่วมกัน 1 ชิ้น) vs Tom’s and Jane’s (มีหลายคน/หลายเครื่อง laptops เติม s)',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า Tom’s and Jane’s laptops — ทำไมต้องใส่ ’s ทั้งสองชื่อ?', 'ทำไม Mathematics และ news ลงท้าย s แต่ยังใช้ is?'],
          cheatSheetId: 'adjective-order',
          followUpHomework: 'ทำใบงาน M1-U11 (Business & Workplace) ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'นามนับไม่ได้ตัวหลอกยอดฮิต',
            summary: 'advice, information, luggage, furniture, news ห้ามเติม s/es และใช้กริยาเอกพจน์เสมอ',
            correct: 'All the information is on the board.',
            wrong: 'All the informations are on the board.',
          },
          {
            topic: 'เจ้าของร่วมกัน vs แยกกันเป็นเจ้าของ',
            summary: 'ของชิ้นเดียวร่วมกันใส่ ’s ตัวหลัง; มีหลายชิ้นของใครของมันใส่ ’s ทั้งสองชื่อ',
            correct: 'Both Tom’s and Jane’s laptops were left.',
            wrong: 'Both Tom and Jane’s laptops were left.',
          },
        ],
        examScanSteps: [
          '1. ตัดช้อยส์ที่มี advices, informations, luggages, furnitures ทิ้งทันที',
          '2. วิชาลงท้าย -ics (Mathematics, Physics) และ news → ใช้กริยาเอกพจน์ (is)',
          '3. เช็กคำนามหลัง ’s ว่าเป็นพหูพจน์ (students’ bicycles) หรือคนละชิ้น (A’s and B’s)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'ลำดับ OSASCOMP (ความเห็นมาก่อน วัสดุติดนาม)',
            summary: 'Opinion (lovely/beautiful) อยู่หน้าสุดเสมอ ส่วน Material (wooden/leather) อยู่ติดคำนามหลัก',
            correct: 'a beautiful small Italian leather bag',
            wrong: 'an Italian leather beautiful small bag',
          },
          {
            topic: 'Compound Noun ติดท้ายสุด',
            summary: 'coffee table เป็นคำประสมหลัก จึงวางต่อท้ายวัสดุ (wooden coffee table)',
            correct: 'a lovely round wooden coffee table',
            wrong: 'a round wooden lovely coffee table',
          },
        ],
        examScanSteps: [
          '1. หาคำความเห็น (beautiful, lovely, nice) → ต้องอยู่หน้าสุด',
          '2. หาวัสดุ (wooden, leather, plastic) → ต้องอยู่ติดคำนามหลักท้ายสุด',
          '3. เรียงกลางทาง: Size (small) → Shape (round) → Origin (Italian)',
        ],
      },
    },
    questionAnalysis: {
      'u21-p1': {
        howToApproach: ['สังเกตคำว่า advice (คำแนะนำ)', 'ตัดช้อยส์ที่มี a/an และ advices เติม s ออกทั้งหมด'],
        mustKnowRule: 'advice เป็นนามนับไม่ได้ ใช้ some / a piece of (ห้ามเติม a/an หรือ s)',
        essentialVocab: [{ term: 'advice', partOfSpeech: 'n.(U)', meaning: 'คำแนะนำ' }, { term: 'examination', partOfSpeech: 'n.', meaning: 'การสอบ' }],
        keyTakeaway: 'advice ห้ามเติม a และห้ามเติม s → ตอบ some useful advice',
      },
      'u21-p2': {
        howToApproach: ['คำว่า information เป็นนามนับไม่ได้ → ตัด informations ทิ้ง', 'นามนับไม่ได้ใช้กริยาเอกพจน์ is แม้มี All the อยู่หน้า'],
        mustKnowRule: 'All the + Uncountable Noun (information) + Singular Verb (is)',
        essentialVocab: [{ term: 'information', partOfSpeech: 'n.(U)', meaning: 'ข้อมูล' }, { term: 'scholarship', partOfSpeech: 'n.', meaning: 'ทุนการศึกษา' }],
        keyTakeaway: 'information ห้ามเติม s และต้องใช้ is',
      },
      'u21-p3': {
        howToApproach: ['สังเกตคำว่า those และ bicycles (หลายคัน = นักเรียนหลายคน)', 'คำพหูพจน์ที่ลงท้าย s อยู่แล้วให้ใส่แค่เครื่องหมาย ’ ข้างหลัง'],
        mustKnowRule: 'Plural Noun ลงท้ายด้วย s แสดงความเป็นเจ้าของโดยเติม ’ ท้าย s (students’)',
        essentialVocab: [{ term: 'park', partOfSpeech: 'v.', meaning: 'จอด (รถ/จักรยาน)' }, { term: 'outside', partOfSpeech: 'prep.', meaning: 'ด้านนอก' }],
        keyTakeaway: 'ของนักเรียนหลายคน (those ... bicycles) ใช้ students’',
      },
      'u21-p4': {
        howToApproach: ['เช็กคำแรก: beautiful (Opinion) ต้องมาก่อน', 'เช็กคำสุดท้ายติด bag: leather (Material) → แล้วไล่ Size (small) → Origin (Italian)'],
        mustKnowRule: 'OSASCOMP: Opinion → Size → Origin → Material + Noun',
        essentialVocab: [{ term: 'Italian', partOfSpeech: 'adj.', meaning: 'สัญชาติอิตาลี' }, { term: 'leather', partOfSpeech: 'n./adj.', meaning: 'ทำจากหนัง' }],
        keyTakeaway: 'ความเห็น(beautiful) หน้าสุด + วัสดุ(leather) ติดคำนาม',
      },
      'u21-p5': {
        howToApproach: ['ช่องแรก Mathematics (ชื่อวิชาลงท้าย -ics) เป็นเอกพจน์ → is', 'ช่องสอง the news (ข่าว) เป็นนามนับไม่ได้เอกพจน์เสมอ → is'],
        mustKnowRule: 'ชื่อวิชา (-ics) และ news ใช้กริยาเอกพจน์ (is) เสมอ',
        essentialVocab: [{ term: 'Mathematics', partOfSpeech: 'n.', meaning: 'วิชาคณิตศาสตร์' }, { term: 'contest', partOfSpeech: 'n.', meaning: 'การประกวด/แข่งขัน' }],
        keyTakeaway: 'Mathematics และ news หน้าตาลงท้าย s แต่ใช้ is ทั้งคู่',
      },
      'u21-o1': {
        howToApproach: ['เรียง OSASCOMP: lovely (Opinion) → round (Shape) → wooden (Material)', 'วางติดคำนามประสม coffee table'],
        mustKnowRule: 'Opinion (lovely) → Shape (round) → Material (wooden) + Noun',
        essentialVocab: [{ term: 'coffee table', partOfSpeech: 'n.', meaning: 'โต๊ะกาแฟ/โต๊ะกลาง' }, { term: 'wooden', partOfSpeech: 'adj.', meaning: 'ทำจากไม้' }],
        keyTakeaway: 'lovely (Opinion) มาก่อน round (Shape) และ wooden (Material) ท้ายสุด',
      },
      'u21-o2': {
        howToApproach: ['สังเกตคำว่า "Both" และ "laptops" (เติม s = มีหลายเครื่อง)', 'เมื่อเป็นของคนละเครื่องกัน ต้องใส่ ’s ทั้ง 2 ชื่อ'],
        mustKnowRule: 'A’s and B’s + Plural Noun = เป็นของแยกกันคนละชิ้น',
        essentialVocab: [{ term: 'laptop', partOfSpeech: 'n.', meaning: 'คอมพิวเตอร์พกพา' }, { term: 'library', partOfSpeech: 'n.', meaning: 'ห้องสมุด' }],
        keyTakeaway: 'laptops เติม s = คนละเครื่องกัน → Tom’s and Jane’s',
      },
      'u21-o3': {
        howToApproach: ['เห็นคำถาม "How much ___"', 'How much ใช้ได้เฉพาะกับนามนับไม่ได้ (luggage ห้ามเติม s)'],
        mustKnowRule: 'How much + Uncountable Noun (luggage / baggage ห้ามเติม s)',
        essentialVocab: [{ term: 'luggage', partOfSpeech: 'n.(U)', meaning: 'สัมภาระ / กระเป๋าเดินทาง' }, { term: 'trip', partOfSpeech: 'n.', meaning: 'การเดินทาง' }],
        keyTakeaway: 'How much ตามด้วยนามนับไม่ได้เท่านั้น (luggage ไม่เติม s)',
      },
    },
  },
  22: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'modals-sva',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'โชว์ 2 ประโยค: "Everyone are happy" vs "The teacher, along with students, are going" — ถามเด็กว่าประโยคไหนถูก? (คำตอบคือผิดทั้งคู่!)',
          quickCheckQuestions: ['never / always วางหน้าหรือหลัง is/am/are?', 'good กับ well คำไหนใช้ขยายกริยา speaks?'],
          activityNote: 'เฉลยเซอร์ไพรส์ว่าผิดทั้ง 2 ประโยคเพื่อดึงความสนใจเข้าเนื้อหา',
        },
        present: {
          focusSlideHint: 'เน้น 2 แกน: ตำแหน่ง Adverb of Frequency (หน้าแท้ หลัง Be) + Adverb (-ly / well / hardly) และกฎ S-V Agreement ข้อยกเว้น 4 กลุ่ม (Everyone, The number of, Neither...nor, along with)',
          notebookSummaryTarget: 'จดสูตรตำแหน่ง Adv (หน้าแท้–หลัง Be) + 4 กฎเหล็ก S-V ข้อยกเว้น',
        },
        practice: {
          guidedModeTip: 'พาทำ 5 ข้อ + 3 ข้อ O-NET ให้วงตัวชี้ขาดประธาน (Everyone / The number / nor + B / along with) ก่อนเลือก is/are',
          channels: {
            system: {
              title: 'ฝึกโจทย์ Unit 22 ใน /challenge/grammar',
              steps: ['เปิด Unit 22 แท็บฝึกทำ', 'เทียบตาราง S-V Agreement ในใบสรุปแกรมม่าข้างกาย'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน Unit 22 ครบ 8 ข้อ',
            },
            paper: {
              title: 'ขีดฆ่าส่วนขยาย along with & วงประธานตัวหลัง nor',
              steps: ['ขีดเส้นใต้กฎประจำข้อ 1–8 ในใบฝึก', 'แยกคำบอกความหมายปฏิเสธ (hardly) ออกจาก hard'],
              deliverable: 'ใบฝึกที่มีเครื่องหมายวิเคราะห์ 8 ข้อ',
            },
            notebook: {
              title: 'ตารางแยก 4 กฎ S-V ข้อยกเว้นลงสมุด',
              steps: ['เขียนข้อ 1–5 ระบุกฎที่ใช้ตัดสิน (หน้าแท้/หลัง Be, -ly, Everyone, The number, Neither...nor)', 'บันทึกความต่าง good vs well และ hard vs hardly'],
              deliverable: 'สรุป 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'ใช้ Adverbs of Frequency/Manner และจับคู่ Subject-Verb Agreement ข้อยกเว้นในการเขียนจริงได้ถูกต้อง',
          peerCheckPrompt: 'ตรวจสมุดเพื่อนว่าวาง never/always หลัง is/am/are และหน้ากริยาแท้ และใช้กริยาเอกพจน์กับ Everyone',
          channels: {
            system: {
              title: 'ทำใบงาน M1-U6 (Adverbs 2)',
              steps: ['เข้า /challenge/worksheets/M1-U6', 'ฝึกเลือกใช้คำกริยาวิเศษณ์ในประโยคจริง'],
              resourceRef: '/challenge/worksheets/M1-U6',
              deliverable: 'คะแนนใบงาน M1-U6',
            },
            paper: {
              title: 'ใบสำรวจ Class Habit Poll (3 เพื่อน)',
              steps: ['ถามกิจวัตรเพื่อน 3 คนด้วย How often', 'เขียนสรุปผลด้วย Everyone... / Neither A nor B... / The number of students...'],
              deliverable: 'ใบสำรวจพร้อมประโยคสรุป 4 ข้อ',
            },
            notebook: {
              title: 'เขียน "นิสัยการเรียนของกลุ่มฉัน" 4 ประโยค',
              steps: ['ใช้ is never / always + V 2 ประโยค + well/carefully 1 ประโยค', 'ใช้ Everyone / Neither A nor B อีก 1 ประโยค'],
              deliverable: 'ประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "The number of students ใช้ is หรือ are? และ A number of students ใช้อะไร?"',
          summaryTakeaway: 'Adv ความถี่: หลัง Be หน้าแท้ • Everyone / The number of / along with → เอกพจน์ • Neither A nor B → ดู B',
        },
      },
      tbl: {
        taskType: 'sharing_experience',
        focusType: 'focused',
        realWorldContext: 'การทำโพลสำรวจนิสัยการเรียนและการใช้ชีวิตของนักเรียนในห้อง (Class Habit Report)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'ตั้งโพลเร็วหน้าห้อง 3 ข้อ (มาสายไหม / ซ้อมพูดอังกฤษบ่อยแค่ไหน / ขับรถ-เดินระวังแค่ไหน) แล้วถามว่าจะสรุปผลของทั้งห้องเป็นภาษาอังกฤษอย่างไร',
          schemaQuestions: ['เวลาบอกว่า "ทุกคนในห้องตั้งใจเรียน" กริยาใช้ is หรือ are?', 'คำว่า hardly แปลว่า ขยัน หรือ แทบจะไม่?'],
          usefulLanguage: [
            { phrase: 'is never late / always sets', meaning: 'ไม่เคยสาย / ตั้งเวลาเสมอ' },
            { phrase: 'speaks English well / drives carefully', meaning: 'พูดอังกฤษได้ดี / ขับอย่างระมัดระวัง' },
            { phrase: 'Everyone in my group is...', meaning: 'ทุกคนในกลุ่มฉัน...' },
            { phrase: 'The number of ... is ...', meaning: 'จำนวนของ... คือ...' },
          ],
          taskFraming: 'ภารกิจ: สำรวจนิสัยเพื่อน 3 คนในกลุ่ม แล้วเขียนรายงานสรุป Class Habit Report 4 ประโยคเพื่อนำเสนอหน้าชั้น',
        },
        taskCycle: {
          taskGoal: 'รวบรวมข้อมูลจริงของกลุ่มและเขียนรายงานที่วาง Adverb ถูกตำแหน่งและใช้ S-V Agreement ข้อยกเว้นได้ถูกต้อง',
          communicationGap: 'แต่ละคนไม่รู้นิสัยการเรียน/มาโรงเรียนของเพื่อนคนอื่น ต้องสัมภาษณ์แล้วสรุปแนวโน้มรวมของกลุ่ม',
          outcome: 'รายงาน Class Habit Report 4 ประโยคต่อกลุ่ม',
          channels: {
            system: {
              title: 'ฝึกคำกริยาวิเศษณ์เพิ่มใน M1-U6',
              steps: ['เข้า /challenge/worksheets/M1-U6', 'นำคำศัพท์ที่ได้มาปรับใช้ในรายงานกลุ่ม'],
              resourceRef: '/challenge/worksheets/M1-U6',
              deliverable: 'คะแนน M1-U6',
            },
            paper: {
              title: 'ใบโพล Class Habit Survey',
              steps: ['สัมภาษณ์เพื่อน 3 คน ติ๊กความถี่และลักษณะการทำงาน', 'เขียนประโยคสรุป 4 ข้อ (ใช้ Everyone / Neither...nor / The number of / Adverb)'],
              deliverable: 'ใบรายงานโพล 1 แผ่น',
            },
            notebook: {
              title: 'ตารางโพล + ประโยคสรุป 4 ข้อในสมุด',
              steps: ['ตีตารางความถี่ของเพื่อน 3 คนในสมุด', 'เขียนรายงานสรุปผล 4 ประโยคด้วยโครงสร้างเป้าหมาย'],
              deliverable: 'ตารางและสรุปผลในสมุด',
            },
          },
          planningChecklist: ['วาง always/never หลัง is/am/are และหน้ากริยาแท้หรือยัง', 'เช็ก Everyone, The number of และ along with ใช้กริยาเอกพจน์แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 กลุ่มอ่านรายงานโพลหน้าชั้น ให้ห้องจับผิดว่ากริยากับประธานตรงกันไหม',
          teacherFeedbackFocus: 'ชี้ตัวลวง good vs well, hard vs hardly และ Neither A nor B ที่ต้องดูตัวหลัง',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า speak English well — ทำไมใช้ well ไม่ใช่ good?', 'ดู The teacher, along with all her students, is going — ทำไมยังมี students เติม s แต่ยังใช้ is?'],
          cheatSheetId: 'modals-sva',
          followUpHomework: 'ทำใบงาน M1-U4 (Sorting Adjectives) และ M1-U10 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: {
        spotDifferences: [
          {
            topic: 'ตำแหน่ง Adverb of Frequency',
            summary: 'วาง "หลัง" Verb to be (is/am/are) แต่ "หน้า" กริยาแท้ทั่วไป (go, play, set)',
            correct: 'My sister is never late for school.',
            wrong: 'My sister never is late for school.',
          },
          {
            topic: 'good vs well และ hard vs hardly',
            summary: 'good (Adj) ขยายนาม; well (Adv) ขยายกริยา | hard = หนัก/ยาก; hardly = แทบจะไม่',
            correct: 'Nok speaks English very well. / I can hardly hear you.',
            wrong: 'Nok speaks English very good. / I can hard hear you.',
          },
        ],
        examScanSteps: [
          '1. เช็กว่ากริยาในช่องเป็น Verb to be (Adv ตามหลัง) หรือกริยาแท้ (Adv นำหน้า)',
          '2. ถ้าขยายกริยาแท้ (drive, speak) ให้มองหา Adverb (-ly หรือ well)',
          '3. เช็กความหมายปฏิเสธซ่อนรูปของ hardly (แทบจะไม่)',
        ],
      },
      1: {
        spotDifferences: [
          {
            topic: 'The number of vs A number of',
            summary: 'The number of (จำนวนของ...) = เอกพจน์ (is); A number of (จำนวนมาก) = พหูพจน์ (are)',
            correct: 'The number of tourists is increasing.',
            wrong: 'The number of tourists are increasing.',
          },
          {
            topic: 'along with / as well as vs Neither...nor',
            summary: 'along with ยึดประธานตัวหน้าสุด; Neither A nor B ยึดประธานตัวหลัง (B)',
            correct: 'The teacher, along with students, is going. / Neither manager nor employees are...',
            wrong: 'The teacher, along with students, are going. / Neither manager nor employees is...',
          },
        ],
        examScanSteps: [
          '1. เจอ Everyone/Someone/Nobody → ตอบกริยาเอกพจน์ทันที',
          '2. เจอ along with / together with / as well as → ปิดหลังคอมมาแล้วยึดตัวหน้า',
          '3. เจอ Neither A nor B / Either A or B → ดูตัวที่อยู่ใกล้ช่องว่าง (B)',
        ],
      },
    },
    questionAnalysis: {
      'u22-p1': {
        howToApproach: ['หาชนิดกริยาในช้อยส์คือ Verb to be (is)', 'วาง Adverb of Frequency (never) ไว้หลัง is เป็น is never late'],
        mustKnowRule: 'Verb to be + Adverb of Frequency (is never late)',
        essentialVocab: [{ term: 'never', partOfSpeech: 'adv.', meaning: 'ไม่เคย' }, { term: 'alarm', partOfSpeech: 'n.', meaning: 'นาฬิกาปลุก' }],
        keyTakeaway: 'never ต้องอยู่หลัง is/am/are → is never late',
      },
      'u22-p2': {
        howToApproach: ['ช่องว่างวางหลังกริยาแท้ "drive" เพื่อบอกลักษณะการขับ', 'ใช้ Adverb ลงท้าย -ly ที่เหมาะกับถนนลื่นคือ carefully'],
        mustKnowRule: 'Verb + Adverb of Manner (-ly) เพื่อบอกอาการของการกระทำ',
        essentialVocab: [{ term: 'carefully', partOfSpeech: 'adv.', meaning: 'อย่างระมัดระวัง' }, { term: 'slippery', partOfSpeech: 'adj.', meaning: 'ลื่น' }],
        keyTakeaway: 'ขยายกริยา drive + ถนนลื่น = carefully',
      },
      'u22-p3': {
        howToApproach: ['ดูประธานตัวแรกคือ "Everyone" (สรรพนามไม่ชี้เฉพาะ)', 'Everyone/Everybody ใช้กริยาเอกพจน์เสมอแม้มีคำว่า band'],
        mustKnowRule: 'Indefinite Pronouns (-one / -body / -thing) ใช้กริยาเอกพจน์ (is/was) เสมอ',
        essentialVocab: [{ term: 'everyone', partOfSpeech: 'pron.', meaning: 'ทุกคน' }, { term: 'competition', partOfSpeech: 'n.', meaning: 'การแข่งขัน' }],
        keyTakeaway: 'Everyone = เอกพจน์เสมอ ตอบ is',
      },
      'u22-p4': {
        howToApproach: ['สังเกตคำขึ้นต้น "The number of tourists"', 'คำว่า The number (จำนวน) เป็นเอกพจน์ จึงใช้ is'],
        mustKnowRule: 'The number of + Plural Noun + Singular Verb (is)',
        essentialVocab: [{ term: 'the number of', partOfSpeech: 'n.phr.', meaning: 'จำนวนของ...' }, { term: 'increase', partOfSpeech: 'v.', meaning: 'เพิ่มขึ้น' }],
        keyTakeaway: 'ขึ้นต้นด้วย The number of → ใช้ is (จำสลับกับ A number of ที่ใช้ are)',
      },
      'u22-p5': {
        howToApproach: ['เห็นโครงสร้าง "Neither A nor B"', 'ยึดประธานตัวหลัง (B = the employees เติม s) จึงตอบ are'],
        mustKnowRule: 'Neither A nor B ผันกริยาตามตัวใกล้ช่องว่าง (B)',
        essentialVocab: [{ term: 'neither ... nor', partOfSpeech: 'conj.', meaning: 'ไม่ทั้ง...และไม่ทั้ง...' }, { term: 'schedule', partOfSpeech: 'n.', meaning: 'ตารางเวลา' }],
        keyTakeaway: 'Neither A nor B → ดูตัวหลัง employees (พหูพจน์) ตอบ are',
      },
      'u22-o1': {
        howToApproach: ['อ่านคำสั่งต้นประโยค "Speak up, please!" (พูดดังหน่อย!)', 'แสดงว่าผู้พูด "แทบจะไม่ได้ยิน" จึงใช้ hardly'],
        mustKnowRule: 'hardly = แทบจะไม่ (ความหมายเชิงปฏิเสธ ไม่ได้แปลว่าอย่างหนัก)',
        essentialVocab: [{ term: 'speak up', partOfSpeech: 'phr.v.', meaning: 'พูดดังขึ้น' }, { term: 'hardly', partOfSpeech: 'adv.', meaning: 'แทบจะไม่' }],
        keyTakeaway: 'ขอให้พูดดังขึ้นเพราะแทบไม่ได้ยิน → I can hardly hear',
      },
      'u22-o2': {
        howToApproach: ['เห็นวลีเชื่อม "along with all her students" ขั้นกลาง', 'ตัดส่วนหลัง along with ออก แล้วยึดประธานตัวหน้า (The teacher = 1 คน)'],
        mustKnowRule: '[A, along with / together with / as well as B] ผันกริยาตามประธาน A ตัวหน้าสุด',
        essentialVocab: [{ term: 'along with', partOfSpeech: 'prep.phr.', meaning: 'พร้อมด้วย / ร่วมกับ' }, { term: 'field trip', partOfSpeech: 'n.', meaning: 'ทัศนศึกษา' }],
        keyTakeaway: 'เห็น along with ให้มองตัวหน้า (The teacher) → ตอบ is',
      },
      'u22-o3': {
        howToApproach: ['ขยายกริยา "speaks English" (พูดภาษาอังกฤษได้...)', 'ไม่ใช้ good (Adj) กับกริยาแท้ และไม่มีคำว่า than จึงใช้ Adverb (well)'],
        mustKnowRule: 'good (Adjective ขยายนาม) vs well (Adverb ขยายกริยา)',
        essentialVocab: [{ term: 'native speaker', partOfSpeech: 'n.phr.', meaning: 'เจ้าของภาษา' }, { term: 'well', partOfSpeech: 'adv.', meaning: 'อย่างดี' }],
        keyTakeaway: 'ขยายกริยา speaks ใช้ well ไม่ใช่ good',
      },
    },
  },
};
