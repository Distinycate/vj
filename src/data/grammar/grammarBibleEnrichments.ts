// DEEP PEDAGOGICAL ENRICHMENTS FOR ALL 20 CORE GRAMMAR BIBLE CHAPTERS
// เพิ่ม:
// 1. การจัดระดับตามบันได 6 ขั้น (masteryStage 1–6)
// 2. คำอธิบายเปิดเรื่องแบบภาษาไทยเข้าใจง่าย (plainThaiIntro)
// 3. กล่องเทียบวิธีคิดแบบไทย vs ตรรกะอังกฤษ (thaiContrastBox)
// 4. ตัวอย่างวิธีคิดทีละก้าว (workedSteps)
// 5. ประโยคตัวอย่างเพิ่มเติมพร้อมหมายเหตุ (extraExamplesBySection)

import type {
  BibleMasteryStage,
  CheatSheetExtraExample,
  CheatSheetThaiContrast,
  CheatSheetWorkedStep,
  QuickGrammarCheatSheet,
} from './cheatSheetTypes.ts';

export interface BibleChapterEnrichment {
  masteryStage: BibleMasteryStage;
  masteryStageLabel: string;
  plainThaiIntro: string;
  thaiContrastBox: CheatSheetThaiContrast[];
  workedSteps: CheatSheetWorkedStep[];
  /** Extra examples appended to section 0 row 0, section 0 row 1, etc. keyed by `${sectionIdx}-${rowIdx}` */
  extraExamples?: Record<string, CheatSheetExtraExample[]>;
}

export const GRAMMAR_BIBLE_ENRICHMENTS: Record<string, BibleChapterEnrichment> = {
  'parts-of-speech': {
    masteryStage: 3,
    masteryStageLabel: 'ระดับที่ 3 • สื่อสารคล่อง (A2 / ม.1–ม.3)',
    plainThaiIntro:
      'คำทุกคำในภาษาอังกฤษมี "หน้าที่" ประจำตัวคล้ายตำแหน่งนักฟุตบอลในสนาม หากเรารู้ว่าคำไหนเป็นคำนาม (ชื่อสิ่งของ) คำไหนเป็นกริยา (การกระทำ) คำไหนเป็นคำคุณศัพท์ (ขยายคำนาม) และคำไหนเป็นคำกริยาวิเศษณ์ (ขยายกริยา) เราจะวางตำแหน่งคำในประโยคได้ถูกต้องและอ่านประโยคยาวๆ ออกโดยไม่ต้องเดาสุ่ม',
    thaiContrastBox: [
      {
        thaiThinking: 'ภาษาไทยใช้คำเดียวกันได้หลายหน้าที่โดยไม่เปลี่ยนหน้าตา เช่น "วิ่งเร็ว" กับ "รถเร็ว"',
        englishLogic: 'ภาษาอังกฤษมักเปลี่ยนหางคำตามหน้าที่ เช่น ขยายคำนามใช้คำคุณศัพท์ (careful student) ขยายกริยาใช้คำกริยาวิเศษณ์ (writes carefully)',
        example: 'She is a careful writer, and she checks every sentence carefully.',
        translation: 'เธอเป็นนักเขียนที่รอบคอบ (careful ขยาย writer) และเธอตรวจทุกประโยคอย่างรอบคอบ (carefully ขยาย checks)',
      },
      {
        thaiThinking: 'คนไทยมักแปล "เธอสวย" โดยวางคำคุณศัพท์ติดประธานเลย',
        englishLogic: 'คำคุณศัพท์ไม่สามารถทำหน้าที่กริยาได้ ต้องมีกริยาเชื่อม (is/am/are/feel/look/seem) มาคั่นกลางเสมอ',
        example: 'The new study guide looks clear and easy to follow.',
        translation: 'คู่มือเรียนเล่มใหม่ดูชัดเจนและอ่านตามได้ง่าย',
      },
    ],
    workedSteps: [
      {
        title: 'วิธีดูช่องว่างในข้อสอบว่าต้องเติมคำชนิดไหน',
        question: 'เลือกคำให้ถูก: "The students showed great ______ during the science fair." (creative / creativity / creatively)',
        steps: [
          '1. ดูคำหน้าช่องว่างคือ "great" (คำคุณศัพท์ที่ทำหน้าที่ขยายคำนาม)',
          '2. ตำแหน่งหลังคำคุณศัพท์ต้องเป็น "คำนาม"',
          '3. เช็กหางคำ: -ive (คุณศัพท์), -ity (คำนาม), -ly (กริยาวิเศษณ์) → เลือก creativity!',
        ],
        answer: 'The students showed great creativity during the science fair.',
      },
    ],
    extraExamples: {
      '0-0': [
        {
          sentence: 'Chiang Mai is a peaceful city in northern Thailand.',
          translation: 'เชียงใหม่เป็นเมืองที่สงบทางภาคเหนือของประเทศไทย',
          note: 'Chiang Mai และ Thailand เป็นคำนามชี้เฉพาะ (ขึ้นต้นตัวใหญ่) ส่วน city เป็นคำนามทั่วไป',
        },
      ],
      '0-1': [
        {
          sentence: 'Can you give me some information about the English camp?',
          translation: 'คุณช่วยบอกข้อมูลเกี่ยวกับค่ายภาษาอังกฤษให้ฉันหน่อยได้ไหม?',
          note: 'information เป็นคำนามนับไม่ได้ ห้ามใส่ an และห้ามเติม -s',
        },
      ],
      '2-0': [
        {
          sentence: 'After resting for an hour, my grandmother felt much better.',
          translation: 'หลังจากพักผ่อนไปหนึ่งชั่วโมง คุณยายของฉันรู้สึกดีขึ้นมาก',
          note: 'felt เป็นกริยาเชื่อม (Linking Verb) จึงตามด้วยคำคุณศัพท์ better',
        },
      ],
    },
  },

  'sentence-syntax': {
    masteryStage: 3,
    masteryStageLabel: 'ระดับที่ 3 • โครงสร้างประโยค (A2 → B1)',
    plainThaiIntro:
      'ประโยคภาษาอังกฤษไม่ว่าจะยาวแค่ไหน ล้วนสร้างจาก "โครงสร้างแกนหลักเพียง 5 แบบ" แล้วค่อยต่อส่วนขยายเพิ่มเข้าไป บทนี้ช่วยให้มองประโยคเป็น "ก้อนสีที่มีหน้าที่ชัดเจน" ตั้งแต่การสร้างกลุ่มคำนาม (คำนำหน้านาม + คำขยาย + คำนามหลักขวาสุด) ไปจนถึงการตัดส่วนขยายทิ้งเพื่อหาประธานและกริยาแท้ของประโยคยาว',
    thaiContrastBox: [
      {
        thaiThinking: 'ภาษาไทยวางคำนามหลักไว้หน้าสุด แล้วต่อคำขยายไปด้านหลัง ("แมวอ้วนสีส้มของฉัน")',
        englishLogic: 'ภาษาอังกฤษเรียงกลับด้าน: คำนำหน้านาม + คำขยายทั้งหมดอยู่หน้า แล้ว "คำนามหลักอยู่ขวาสุดเสมอ"',
        example: 'My fat orange cat sleeps peacefully on the sofa.',
        translation: 'แมวอ้วนสีส้มของฉันนอนหลับอย่างสงบบนโซฟา (cat อยู่ขวาสุดของกลุ่มคำนาม)',
      },
      {
        thaiThinking: 'ภาษาไทยเชื่อม 2 ประโยคด้วย "แม้ว่า...แต่..." และ "เพราะว่า...ดังนั้น..." คู่กัน',
        englishLogic: 'ภาษาอังกฤษให้ใช้สะพานเชื่อมเพียง "ตัวเดียว" เท่านั้น (เลือก Although หรือ but อย่างใดอย่างหนึ่ง ห้ามใส่คู่กัน!)',
        example: 'Although the passage was long, she understood the main idea quickly.',
        translation: 'แม้ว่าบทความจะยาว เธอก็เข้าใจใจความสำคัญได้อย่างรวดเร็ว (ห้ามใส่ but หลังลูกน้ำ!)',
      },
    ],
    workedSteps: [
      {
        title: 'วิธีผ่าประโยคยาวเพื่อหาประธานและกริยาแท้ใน 5 วินาที',
        question: 'เติม is หรือ are: "The box of freshly picked mangoes from the farm ______ ready."',
        steps: [
          '1. ใส่วงเล็บตัดกลุ่มคำบุพบท (of ... / from ...) ทิ้งไปในใจ → เหลือแค่ "The box ______ ready."',
          '2. เห็นประธานตัวจริงทันทีคือ "The box" (กล่อง 1 ใบ = เอกพจน์ ไม่ใช่ mangoes)',
          '3. เลือกกริยาเอกพจน์คือ is!',
        ],
        answer: 'The box (of freshly picked mangoes) (from the farm) is ready.',
      },
    ],
    extraExamples: {
      '0-0': [
        {
          sentence: 'Every student in this class brings a water bottle to school.',
          translation: 'นักเรียนทุกคนในห้องนี้นำขวดน้ำมาโรงเรียน',
          note: 'Every, this และ a ล้วนทำหน้าที่เป็นคำนำหน้านาม (Determiners)',
        },
      ],
      '1-2': [
        {
          sentence: 'The green curry smells spicy, and the mango looks ripe.',
          translation: 'แกงเขียวหวานกลิ่นหอมเผ็ด และมะม่วงดูสุกน่ากิน',
          note: 'หลังกริยาเชื่อม smells และ looks ใช้คำคุณศัพท์ (spicy, ripe) เสมอ',
        },
      ],
    },
  },

  tenses: {
    masteryStage: 3,
    masteryStageLabel: 'ระดับที่ 3–5 • ระบบ 12 กาล (A1 → B2)',
    plainThaiIntro:
      'อย่าตกใจกับตัวเลข "12 Tenses"! จริงๆ แล้วมันไม่ใช่กฎ 12 เรื่องที่แยกจากกัน แต่คือการจับคู่ตาราง 3 × 4 ระหว่าง "3 ช่วงเวลา (ปัจจุบัน–อดีต–อนาคต)" กับ "4 ลักษณะเหตุการณ์ (ธรรมดา / กำลังทำ / เสร็จแล้วเชื่อมเวลา / ทำต่อเนื่องยาวนาน)" ถ้าเข้าใจแกน 4 ลักษณะนี้ จะสร้างโครงสร้างได้ครบทั้ง 12 กาลโดยไม่ต้องท่องจำมั่ว',
    thaiContrastBox: [
      {
        thaiThinking: 'ภาษาไทยไม่เปลี่ยนรูปกริยา แค่ใส่คำว่า "ทุกวัน / เมื่อวาน / กำลัง / เคย / พรุ่งนี้"',
        englishLogic: 'ภาษาอังกฤษบังคับให้เปลี่ยนหน้าตากริยาตามเวลาและลักษณะเหตุการณ์ด้วยเสมอ',
        example: 'I study every day. / I am studying now. / I studied yesterday. / I have studied for two hours.',
        translation: 'ฉันเรียนทุกวัน / ตอนนี้ฉันกำลังเรียน / เมื่อวานฉันเรียน / ฉันเรียนมาสองชั่วโมงแล้ว',
      },
      {
        thaiThinking: 'แปล "เมื่อฉันจะถึงบ้าน ฉันจะโทรหาเธอ" แล้วใส่ will หลัง when',
        englishLogic: 'หลังคำเชื่อมเวลา (when, as soon as, before, after, until) ห้ามใส่ will ให้ใช้ Present Simple แทน',
        example: 'I will message you as soon as I arrive at the station.',
        translation: 'ฉันจะส่งข้อความหาเธอทันทีที่ถึงสถานี (ใช้ arrive ไม่ใช่ will arrive)',
      },
    ],
    workedSteps: [
      {
        title: 'สูตรเลือก Tense 3 ขั้นในห้องสอบและชีวิตจริง',
        question: 'เลือกกริยา: "By the time we reached the theater, the concert ______ (already / start)."',
        steps: [
          '1. หาจุดเวลา: มีคำว่า reached (อดีต) และมี 2 เหตุการณ์เกิดไม่พร้อมกัน',
          '2. เรียงลำดับเวลา: คอนเสิร์ตเริ่ม "ก่อน" ที่เราจะไปถึง → เหตุการณ์เกิดก่อนในอดีตใช้ Past Perfect (had + ช่องที่ 3)',
          '3. เติมคำตอบ: had already started',
        ],
        answer: 'By the time we reached the theater, the concert had already started.',
      },
    ],
    extraExamples: {
      '1-0': [
        {
          sentence: 'My father does not drink coffee after 4:00 p.m. because it keeps him awake.',
          translation: 'พ่อของฉันไม่ดื่มกาแฟหลังสี่โมงเย็นเพราะมันทำให้พ่อนอนไม่หลับ',
          note: 'หลัง does not ใช้ drink รูปเดิม ส่วนประโยคหลัง it เป็นเอกพจน์จึงเติม -s ที่ keeps',
        },
      ],
      '1-2': [
        {
          sentence: 'We have known each other since primary school.',
          translation: 'พวกเรารู้จักกันมาตั้งแต่สมัยประถมแล้ว (และตอนนี้ก็ยังรู้จักกันอยู่)',
          note: 'เริ่มต้นในอดีตและยังต่อเนื่องมาถึงปัจจุบัน ใช้ Present Perfect (have known)',
        },
      ],
      '2-0': [
        {
          sentence: 'Did you enjoy the science exhibition yesterday?',
          translation: 'เมื่อวานคุณสนุกกับนิทรรศการวิทยาศาสตร์ไหม?',
          note: 'ประโยคคำถามอดีตใช้ Did + ประธาน + กริยาช่องที่ 1 รูปเดิม (enjoy)',
        },
      ],
    },
  },

  'nouns-countable': {
    masteryStage: 2,
    masteryStageLabel: 'ระดับที่ 2 • สร้างประโยคแม่น (A1)',
    plainThaiIntro:
      'ภาษาอังกฤษแบ่งคำนามออกเป็น 2 กลุ่มใหญ่คือ "นับได้เป็นชิ้น" (เช่น แอปเปิล หนังสือ นักเรียน) กับ "นับไม่ได้เป็นชิ้น" (เช่น น้ำ ข้อมูล คำแนะนำ การบ้าน เงิน ข่าวสาร) การแยก 2 กลุ่มนี้ให้ขาดจะช่วยให้ใช้ a/an, เติม -s และเลือก much/many/is/are ได้ถูกต้องทุกครั้ง',
    thaiContrastBox: [
      {
        thaiThinking: 'ภาษาไทยนับคำว่า "ข่าวสาร การบ้าน คำแนะนำ เฟอร์นิเจอร์" เป็นชิ้นหรือข้อได้ (การบ้าน 2 ชิ้น)',
        englishLogic: 'ในภาษาอังกฤษคำกลุ่มนี้ (news, homework, advice, information, equipment, furniture) นับไม่ได้! ห้ามใส่ a/an ห้ามเติม -s และใช้กริยาเอกพจน์ (is)',
        example: 'This advice is very useful. (ถ้าจะนับให้ใส่หน่วยภาชนะ/ชิ้น: two pieces of advice)',
        translation: 'คำแนะนำนี้มีประโยชน์มาก (ไม่เติม -s ที่ advice และใช้ is)',
      },
    ],
    workedSteps: [
      {
        title: 'วิธีเลือก many กับ much และกริยา is กับ are',
        question: 'เติมคำให้ถูก: "How ______ homework ______ we have tonight?"',
        steps: [
          '1. เช็กคำนาม: homework เป็นคำนามนับไม่ได้',
          '2. นามนับไม่ได้ใช้ How much (ไม่ใช่ How many)',
          '3. ประธานในประโยคคำถามคือ we จึงใช้ do → How much homework do we have tonight?',
        ],
        answer: 'How much homework do we have tonight?',
      },
    ],
  },

  'nouns-plural': {
    masteryStage: 1,
    masteryStageLabel: 'ระดับที่ 1–2 • พื้นฐานเริ่มต้น (Pre-A1 → A1)',
    plainThaiIntro:
      'เมื่อพูดถึงสิ่งของตั้งแต่ 2 ชิ้นขึ้นไป ภาษาไทยไม่ต้องเปลี่ยนรูปคำนาม แต่ภาษาอังกฤษต้องเปลี่ยนคำนามเป็นรูปพหูพจน์ ซึ่งมีทั้งการเติม -s/-es ตามกฎสะกด และคำกลุ่มพิเศษที่เปลี่ยนรูปไปเลย (เช่น child → children, person → people)',
    thaiContrastBox: [
      {
        thaiThinking: 'ภาษาไทยพูด "เด็กสามคน / ฟันทุกซี่" โดยคำว่าเด็กและฟันไม่เปลี่ยนรูป',
        englishLogic: 'ภาษาอังกฤษต้องเปลี่ยนรูปคำนามทันทีที่มีตั้งแต่ 2 ขึ้นไป และคำเปลี่ยนรูปห้ามเติม -s ซ้ำ (ห้ามเขียน childrens หรือ peoples)',
        example: 'Many children brush their teeth twice a day.',
        translation: 'เด็กหลายคนแปรงฟันวันละสองครั้ง (child → children, tooth → teeth)',
      },
    ],
    workedSteps: [
      {
        title: 'เช็กรูปพหูพจน์ของคำนามพิเศษ',
        question: 'เปลี่ยนเป็นพหูพจน์: a leaf, a box, a baby, a woman',
        steps: [
          '1. ลงท้าย f/fe เปลี่ยนเป็น -ves: leaf → leaves',
          '2. ลงท้าย s, ss, sh, ch, x, o เติม -es: box → boxes',
          '3. ลงท้ายพยัญชนะ + y เปลี่ยนเป็น -ies: baby → babies | คำเปลี่ยนรูป: woman → women',
        ],
        answer: 'leaves, boxes, babies, women',
      },
    ],
  },

  pronouns: {
    masteryStage: 2,
    masteryStageLabel: 'ระดับที่ 2 • สร้างประโยคแม่น (A1)',
    plainThaiIntro:
      'คำสรรพนามใช้เรียกแทนคำนามเพื่อไม่ต้องพูดชื่อซ้ำๆ จุดที่คนไทยมักพลาดคือภาษาไทยใช้คำว่า "ฉัน" หรือ "เขา" รูปเดียวไม่ว่าจะอยู่หน้าหรือหลังประโยค แต่ภาษาอังกฤษเปลี่ยนรูปคำสรรพนามตามตำแหน่ง (ผู้ทำอยู่หน้ากริยา / ผู้ถูกทำอยู่หลังกริยา / แสดงความเป็นเจ้าของ)',
    thaiContrastBox: [
      {
        thaiThinking: 'พูดว่า "ฉันรักเธอ" และ "เธอรักฉัน" ใช้คำว่า "ฉัน" เหมือนกันทั้งสองตำแหน่ง',
        englishLogic: 'ภาษาอังกฤษเปลี่ยนรูป: อยู่หน้ากริยาใช้ I (ผู้ทำ) แต่อยู่หลังกริยาหรือหลังคำบุพบทต้องเปลี่ยนเป็น me (ผู้ถูกทำ)',
        example: 'I helped her with the project, and she thanked me warmly.',
        translation: 'ฉันช่วยเธอทำโครงงาน และเธอก็ขอบคุณฉันอย่างอบอุ่น',
      },
    ],
    workedSteps: [
      {
        title: 'แยกคำแสดงความเป็นเจ้าของที่มีคำนามตาม (my/her) กับแบบยืนเดี่ยว (mine/hers)',
        question: 'เติมคำให้ถูก: "This is ______ (my / mine) umbrella. Where is ______ (your / yours)?"',
        steps: [
          '1. ช่องแรกมีคำนาม "umbrella" ตามหลัง → ใช้แบบมีคำนามตาม: my umbrella',
          'ขั้นที่ 2 — ช่องที่สองไม่มีคำนามตามหลังแล้ว → ใช้แบบยืนเดี่ยวแทน "your umbrella": yours',
        ],
        answer: 'This is my umbrella. Where is yours?',
      },
    ],
  },

  'modals-sva': {
    masteryStage: 3,
    masteryStageLabel: 'ระดับที่ 3 • สื่อสารคล่อง (A2 → B1)',
    plainThaiIntro:
      'บทนี้รวม 2 หัวใจสำคัญที่ออกสอบและใช้สื่อสารทุกวัน คือ (1) กริยาช่วยบอกเจตนา เช่น สามารถ (can), ควร (should), ต้อง (must/have to) ซึ่งบังคับให้ตามด้วยกริยาช่องที่ 1 รูปเดิมเสมอ และ (2) กฎการผันกริยาให้ตรงกับประธาน โดยเฉพาะประธานหลอกตาอย่าง everyone, each, A number of กับ The number of',
    thaiContrastBox: [
      {
        thaiThinking: 'แปลคำว่า "ต้องไม่ทำ" กับ "ไม่จำเป็นต้องทำ" ปนกัน หรือเติม to หลัง must/can',
        englishLogic: 'must not (mustn’t) = ห้ามทำเด็ดขาด! แต่ don’t have to = ไม่จำเป็นต้องทำ (จะทำก็ได้ไม่ทำก็ได้) และหลัง must/can/should ห้ามใส่ to',
        example: 'You must not cheat on the exam, but you do not have to memorize every page.',
        translation: 'เธอห้ามโกงข้อสอบเด็ดขาด แต่เธอไม่จำเป็นต้องท่องจำทุกหน้าก็ได้',
      },
    ],
    workedSteps: [
      {
        title: 'แยก A number of (หลาย...) ออกจาก The number of (จำนวนของ...)',
        question: 'เลือก is หรือ are: "A number of students ______ joining the club, while the number of seats ______ limited."',
        steps: [
          '1. "A number of + คำนามพหูพจน์" แปลว่า "หลาย..." (เหมือน Many) → ใช้กริยาพหูพจน์ are',
          '2. "The number of + คำนามพหูพจน์" แปลว่า "ตัวเลขจำนวนของ..." (ประธานคือ The number 1 ตัวเลข) → ใช้กริยาเอกพจน์ is',
        ],
        answer: 'A number of students are joining the club, while the number of seats is limited.',
      },
    ],
  },

  'irregular-verbs': {
    masteryStage: 3,
    masteryStageLabel: 'ระดับที่ 3 • สื่อสารคล่อง (A2)',
    plainThaiIntro:
      'กริยาปกติในภาษาอังกฤษแค่เติม -ed ก็เป็นอดีตได้แล้ว แต่กริยาที่ใช้บ่อยที่สุดในชีวิตประจำวันประมาณ 80–100 คำ (เช่น go, eat, see, buy, write) จะเปลี่ยนรูปไปเลย บทนี้จัดกลุ่มกริยาเปลี่ยนรูปตาม "ลักษณะเสียงที่คล้ายกัน" เพื่อให้จำได้ง่ายและเร็วกว่าการท่องเรียง A–Z',
    thaiContrastBox: [
      {
        thaiThinking: 'สับสนเวลาใช้ช่องที่ 2 กับช่องที่ 3 เพราะเห็นเป็นอดีตเหมือนกัน',
        englishLogic: 'ช่องที่ 2 ยืนเดี่ยวได้เลยในอดีต (I ate rice.) ส่วนช่องที่ 3 ห้ามยืนเดี่ยว ต้องมี have/has/had หรือ is/am/are/was/were นำหน้าเสมอ (I have eaten rice.)',
        example: 'She wrote a letter yesterday. / She has written three letters this week.',
        translation: 'เมื่อวานเธอเขียนจดหมายหนึ่งฉบับ (ช่อง 2) / สัปดาห์นี้เธอเขียนจดหมายไปแล้วสามฉบับ (have/has + ช่อง 3)',
      },
    ],
    workedSteps: [
      {
        title: 'เลือกใช้ช่องที่ 2 หรือช่องที่ 3 ให้ถูก',
        question: 'เลือกคำ: "My brother ______ (broke / broken) his glasses yesterday, so they have not been ______ (fix / fixed) yet."',
        steps: [
          '1. ช่องแรกไม่มี have/has/be นำหน้า และมีคำว่า yesterday → ใช้กริยาช่องที่ 2: broke',
          '2. ช่องที่สองมี have not been นำหน้า (ถูกกระทำ) → ต้องใช้กริยาช่องที่ 3: fixed',
        ],
        answer: 'My brother broke his glasses yesterday, so they have not been fixed yet.',
      },
    ],
  },

  'passive-voice': {
    masteryStage: 4,
    masteryStageLabel: 'ระดับที่ 4 • ประโยคซับซ้อน (B1 → B2)',
    plainThaiIntro:
      'ประโยคถูกกระทำ (Passive Voice) ใช้เมื่อเราอยากเน้น "สิ่งที่ได้รับผล" หรือไม่จำเป็นต้องบอกว่าใครเป็นคนทำ เช่น ข่าวสาร กระบวนการผลิต หรือกฎระเบียบ โครงสร้างหลักมีแกนเดียวคือ [Verb to be ที่ผันตามกาล] + [กริยาช่องที่ 3]',
    thaiContrastBox: [
      {
        thaiThinking: 'เข้าใจว่า Passive ใช้เฉพาะเรื่องแย่ๆ (โดนดุ ถูกชน) และเผลอใช้กับคำว่า happen',
        englishLogic: 'ภาษาอังกฤษใช้ Passive กับเรื่องทั่วไปและเรื่องดีด้วย (was awarded, is celebrated) และห้ามใช้กับกริยาที่ไม่มีกรรมอย่าง happen, occur, arrive',
        example: 'The annual lantern festival is celebrated across northern Thailand every November.',
        translation: 'เทศกาลโคมลอยประจำปีถูกจัดเฉลิมฉลองทั่วภาคเหนือของไทยทุกเดือนพฤศจิกายน',
      },
    ],
    workedSteps: [
      {
        title: 'แปลงประโยคทำเอง (Active) เป็นถูกกระทำ (Passive)',
        question: 'แปลงประโยค: "Students are cleaning the science lab now."',
        steps: [
          '1. ย้ายกรรม (the science lab) ขึ้นมาเป็นประธาน',
          '2. คงกาลเดิมไว้: are cleaning เป็นกำลังทำในปัจจุบัน → ใช้ is being (เพราะ the science lab เป็นเอกพจน์)',
          '3. เปลี่ยน cleaning เป็นกริยาช่องที่ 3 (cleaned) แล้วเติม by students ท้ายประโยค',
        ],
        answer: 'The science lab is being cleaned by students now.',
      },
    ],
  },

  'gerund-infinitive': {
    masteryStage: 4,
    masteryStageLabel: 'ระดับที่ 4 • ประโยคซับซ้อน (B1)',
    plainThaiIntro:
      'ในภาษาไทยเราวางกริยาสองตัวติดกันได้เลย เช่น "ฉันชอบว่ายน้ำ / เขาอยากไปเที่ยว" แต่ภาษาอังกฤษห้ามวางกริยาแท้ 2 ตัวชนกันตรงๆ กริยาตัวที่สองต้องแปลงร่างเป็น "กริยาเติม -ing (Gerund)" หรือ "to + กริยาช่องที่ 1 รูปเดิม (Infinitive)" ขึ้นอยู่กับกริยาตัวหน้าและเจตนาที่ต้องการสื่อ',
    thaiContrastBox: [
      {
        thaiThinking: 'วางกริยาสองตัวติดกันตรงๆ เช่น "I enjoy read" หรือ "She wants go"',
        englishLogic: 'ต้องเชื่อมกริยาตัวที่สองให้ถูกกลุ่ม: หลัง enjoy / finish / avoid / keep / suggest ใช้ -ing | หลัง want / decide / plan / hope / promise ใช้ to + กริยาช่องที่ 1 รูปเดิม',
        example: 'I enjoy reading mysteries, and I plan to write a short story soon.',
        translation: 'ฉันสนุกกับการอ่านนิยายสืบสวน และฉันวางแผนว่าจะเขียนเรื่องสั้นเร็วๆ นี้',
      },
    ],
    workedSteps: [
      {
        title: 'แยกคู่คำที่ความหมายเปลี่ยน: stop doing vs stop to do',
        question: 'เติมคำให้ถูก: "He stopped ______ (play) games to study, and later he stopped ______ (buy) a bottle of water."',
        steps: [
          '1. ช่องแรกหมายถึง "เลิกทำสิ่งเดิม (เลิกเล่นเกม)" → ใช้ stop + กริยาเติม -ing: stopped playing',
          '2. ช่องที่สองหมายถึง "หยุดเดินเพื่อแวะทำอีกอย่าง (แวะซื้อน้ำ)" → ใช้ stop + to + กริยาช่องที่ 1 รูปเดิม: stopped to buy',
        ],
        answer: 'He stopped playing games to study, and later he stopped to buy a bottle of water.',
      },
    ],
  },

  connectors: {
    masteryStage: 4,
    masteryStageLabel: 'ระดับที่ 4–5 • เชื่อมเหตุผล & บทความ (B1 → B2)',
    plainThaiIntro:
      'คำเชื่อมคือ "สะพานความคิด" ที่บอกผู้อ่านว่าข้อความท่อนหลังเป็นเหตุผล ผลลัพธ์ การขัดแย้ง หรือการเสริมข้อมูล จุดสำคัญที่สุดที่ออกสอบทุกปีไม่ใช่แค่รู้คำแปล แต่คือรู้ว่า **คำเชื่อมตัวไหนตามด้วย "ประโยคเต็ม (ประธาน + กริยา)" และตัวไหนตามด้วย "กลุ่มคำนามหรือกริยาเติม -ing"**',
    thaiContrastBox: [
      {
        thaiThinking: 'แปล "ถึงแม้ว่า...แต่..." และ "เพราะว่า...ดังนั้น..." แล้วใส่คำเชื่อมพร้อมกัน 2 ตัว',
        englishLogic: 'ใช้คำเชื่อมเพียง 1 ตัวต่อ 1 คู่ประโยคเท่านั้น (ห้ามเขียน Although..., but... และห้ามเขียน Because..., so...)',
        example: 'Although the rain was heavy, the students arrived on time. (หรือ Despite the heavy rain, ...)',
        translation: 'แม้ว่าฝนจะตกหนัก นักเรียนก็มาถึงตรงเวลา (สังเกต Although + ประโยค / Despite + กลุ่มคำนาม)',
      },
    ],
    workedSteps: [
      {
        title: 'แยก because vs because of และ although vs despite ใน 3 วินาที',
        question: 'เลือกคำ: "______ the traffic jam, we arrived late, ______ we left early."',
        steps: [
          '1. ดูหลังช่องแรก: "the traffic jam" เป็นแค่กลุ่มคำนาม ไม่มีกริยา → เลือก Because of (หรือ Due to)',
          '2. ดูหลังช่องที่สอง: "we left early" มีครบทั้งประธาน (we) และกริยา (left) → เลือก although / even though',
        ],
        answer: 'Because of the traffic jam, we arrived late, although we left early.',
      },
    ],
  },

  comparisons: {
    masteryStage: 3,
    masteryStageLabel: 'ระดับที่ 3 • สื่อสารคล่อง (A2)',
    plainThaiIntro:
      'การเปรียบเทียบในภาษาอังกฤษแบ่งเป็น 3 ระดับง่ายๆ คือ เท่ากัน (`as ... as`), มากกว่า (`-er / more ... than`), และที่สุด (`the -est / the most ...`) พร้อมโครงสร้างบอกระดับความมาก–พอดีอย่าง `too` และ `enough`',
    thaiContrastBox: [
      {
        thaiThinking: 'ใช้ more ซ้ำกับ -er (เช่น more better, more bigger) หรือวาง enough ไว้หน้าคำคุณศัพท์แบบไทย ("พอโตแล้ว")',
        englishLogic: 'ห้ามใช้ more ซ้อนกับ -er เด็ดขาด และคำว่า enough ต้องวาง "หลัง" คำคุณศัพท์เสมอ (old enough, big enough)',
        example: 'This bridge is much stronger than the old one, and it is wide enough for bicycles.',
        translation: 'สะพานนี้แข็งแรงกว่าสะพานเก่ามาก และกว้างพอสำหรับจักรยาน',
      },
    ],
    workedSteps: [
      {
        title: 'แยกตำแหน่งของ enough หน้าคำนาม vs หลังคำคุณศัพท์',
        question: 'เรียงคำให้ถูก: (time / enough) และ (clear / enough)',
        steps: [
          '1. time เป็นคำนาม → วาง enough ไว้ "หน้า" คำนาม: enough time',
          '2. clear เป็นคำคุณศัพท์ → วาง enough ไว้ "หลัง" คำคุณศัพท์: clear enough',
        ],
        answer: 'We have enough time to make every explanation clear enough for beginners.',
      },
    ],
  },

  'adjective-order': {
    masteryStage: 3,
    masteryStageLabel: 'ระดับที่ 3 • สื่อสารคล่อง (A2 → B1)',
    plainThaiIntro:
      'เมื่อต้องใช้คำคุณศัพท์หลายคำขยายคำนามตัวเดียวในภาษาอังกฤษ หลักการธรรมชาติที่สุดคือเรียงจาก **"ความเห็นส่วนตัว (น่ารัก สวย ดี)" มาก่อน "ข้อเท็จจริงที่วัดได้ (ขนาด อายุ สี สัญชาติ วัสดุ)"** แล้วจึงปิดท้ายด้วยคำนามหลัก (ในห้องสอบมีสูตรช่วยจำชื่อ OSASCOMP)',
    thaiContrastBox: [
      {
        thaiThinking: 'ภาษาไทยวางคำขยายทั้งหมดไว้หลังคำนามและสลับลำดับค่อนข้างยืดหยุ่น',
        englishLogic: 'ภาษาอังกฤษวางไว้หน้าคำนามและเรียงจาก "ความเห็น → ขนาด → สี → ที่มา/วัสดุ → คำนามหลัก"',
        example: 'She carried a beautiful small blue Thai silk bag.',
        translation: 'เธอถือกระเป๋าผ้าไหมไทยสีน้ำเงินใบเล็กที่สวยงามหนึ่งใบ',
      },
    ],
    workedSteps: [
      {
        title: 'เรียงคำขยาย 3 คำอย่างเป็นธรรมชาติโดยไม่ต้องเกร็ง',
        question: 'เรียงคำขยายหน้าคำว่า "table": wooden / large / lovely',
        steps: [
          '1. หาคำที่เป็น "ความเห็น" (Opinion) ไว้หน้าสุด → lovely',
          '2. หาคำบอก "ขนาด" (Size) ไว้ตรงกลาง → large',
          '3. หาคำบอก "วัสดุ" (Material) ไว้ชิดคำนามหลักมากที่สุด → wooden',
        ],
        answer: 'a lovely large wooden table',
      },
    ],
  },

  'relative-pronouns': {
    masteryStage: 4,
    masteryStageLabel: 'ระดับที่ 4 • ประโยคซับซ้อน (B1 → B2)',
    plainThaiIntro:
      'คำเชื่อมขยายคำนาม (who, whom, whose, which, that, where) คือตัวช่วยรวมประโยคสั้นๆ 2 ประโยคเข้าด้วยกันให้สละสลวยและอ่านเป็นธรรมชาติเหมือนภาษาอังกฤษระดับกลาง–สูง เช่น แทนที่จะพูดว่า "I have a friend. He lives in Phuket." ก็เชื่อมเป็น "I have a friend who lives in Phuket."',
    thaiContrastBox: [
      {
        thaiThinking: 'แปลตรงตัวจากไทยว่า "หนังสือที่ฉันซื้อมันเมื่อวาน" แล้วใส่ it ซ้ำเข้าไปด้วย',
        englishLogic: 'คำว่า which / that ทำหน้าที่แทนคำนามนั้นอยู่แล้ว ห้ามใส่กรรมซ้ำ (it / him / them) เข้ามาอีกเด็ดขาด!',
        example: 'The book that I bought yesterday is full of clear examples.',
        translation: 'หนังสือที่ฉันซื้อเมื่อวานเต็มไปด้วยตัวอย่างที่ชัดเจน (ห้ามเขียน that I bought it)',
      },
    ],
    workedSteps: [
      {
        title: 'แยก who vs whom vs whose ใน 3 วินาที',
        question: 'เลือกคำ: "The student ______ mother is a nurse is the one ______ won the medal."',
        steps: [
          '1. ช่องแรกหลังช่องว่างเป็น "คำนามที่แสดงความเป็นเจ้าของ (mother)" → ใช้ whose (ซึ่งแม่ของเขา)',
          '2. ช่องที่สองหลังช่องว่างเป็น "คำกริยา (won)" → ต้องการประธานที่เป็นคน → ใช้ who',
        ],
        answer: 'The student whose mother is a nurse is the one who won the medal.',
      },
    ],
  },

  'prepositions-collocations': {
    masteryStage: 3,
    masteryStageLabel: 'ระดับที่ 3–5 • บุพบท & คำคู่ธรรมชาติ (A2 → B2)',
    plainThaiIntro:
      'คำบุพบทในภาษาอังกฤษ (in, on, at, of, for, with, about) ไม่สามารถแปลตรงตัวจากภาษาไทยได้ทุกครั้ง เพราะคำกริยาและคำคุณศัพท์หลายคำมี "คำบุพบทคู่หูประจำตัว" (เช่น interested in, good at, proud of, depend on) การจำคู่คำเหล่านี้เป็นก้อนจะช่วยลดข้อผิดพลาดได้ทันที',
    thaiContrastBox: [
      {
        thaiThinking: 'แปล "ขึ้นอยู่กับ / แต่งงานกับ / ฟังเพลง" ด้วยคำว่า with หรือลืมใส่คำบุพบท',
        englishLogic: 'จำคู่คำแท้ของภาษาอังกฤษ: depend ON (ไม่ใช่ with), married TO (ไม่ใช่ with), listen TO music (ต้องมี to)',
        example: 'Our success depends on daily practice, and she is very proud of her progress.',
        translation: 'ความสำเร็จของเราขึ้นอยู่กับการฝึกทุกวัน และเธอภูมิใจในความก้าวหน้าของตัวเองมาก',
      },
    ],
    workedSteps: [
      {
        title: 'ตรวจคำกริยาที่ "ต้องมี" และ "ห้ามมี" คำบุพบท',
        question: 'แก้ประโยค: "We discussed about the plan and listened the teacher carefully."',
        steps: [
          '1. discuss แปลว่า "อภิปรายเกี่ยวกับ..." อยู่แล้ว ห้ามใส่ about ซ้ำ → discuss the plan',
          '2. listen ต้องมี to นำหน้าสิ่งที่ฟังเสมอ → listened to the teacher',
        ],
        answer: 'We discussed the plan and listened to the teacher carefully.',
      },
    ],
  },

  'conditionals-advanced': {
    masteryStage: 4,
    masteryStageLabel: 'ระดับที่ 4–5 • เงื่อนไขครบทุกระดับ (B1 → B2)',
    plainThaiIntro:
      'ประโยคเงื่อนไข (If-Clause) ช่วยให้เราพูดได้ตั้งแต่ความจริงทางวิทยาศาสตร์ แผนในอนาคต การจินตนาการเรื่องสมมติ ไปจนถึงการย้อนนึกเสียดายเหตุการณ์ในอดีต (และแบบผสมที่อดีตส่งผลมาถึงปัจจุบัน) ทั้งหมดยึดหลักการจับคู่กาล 2 ฝั่งอย่างเป็นระบบ',
    thaiContrastBox: [
      {
        thaiThinking: 'ใช้คำว่า "ถ้า...จะ..." รูปเดียวกับทั้งอนาคต เรื่องสมมติ และเรื่องอดีตที่ผ่านไปแล้ว',
        englishLogic: 'ภาษาอังกฤษขยับกาลถอยหลังลง 1 ขั้นตามระดับความเป็นไปได้: เป็นไปได้จริง (ปัจจุบัน+will) → สมมติตอนนี้ (อดีต+would) → ย้อนแก้ไขอดีต (had+ช่อง 3 และ would have+ช่อง 3)',
        example: 'If I had slept earlier last night, I would feel fresh right now.',
        translation: 'หากเมื่อคืนฉันนอนเร็วกว่านี้ ตอนนี้ฉันคงรู้สึกสดชื่นแล้ว (เงื่อนไขแบบผสม: อดีต → ผลปัจจุบัน)',
      },
    ],
    workedSteps: [
      {
        title: 'แยกเงื่อนไขแบบที่ 3 ออกจากแบบผสม (Mixed Conditional)',
        question: 'สังเกตคำว่า "now" ท้ายประโยค: "If she had studied medicine, she ______ (be) a doctor now."',
        steps: [
          '1. ฝั่ง If เป็นอดีต (had studied = เงื่อนไขแบบที่ 3)',
          '2. แต่ฝั่งผลลัพธ์มีคำว่า "now" (ผลเกิดขึ้นในปัจจุบันตอนนี้!) → ใช้ would + กริยาช่องที่ 1 รูปเดิม (would be) ไม่ใช่ would have been',
        ],
        answer: 'If she had studied medicine, she would be a doctor now.',
      },
    ],
  },

  'past-modals-deduction': {
    masteryStage: 5,
    masteryStageLabel: 'ระดับที่ 5 • วิเคราะห์ & วิชาการ (B2)',
    plainThaiIntro:
      'เมื่อเราต้องการ "คาดเดาจากหลักฐาน" หรือ "แสดงความเสียดาย/ตำหนิ" เกี่ยวกับสิ่งที่ผ่านไปแล้วในอดีต ภาษาอังกฤษใช้สูตร [กริยาช่วย + have + กริยาช่องที่ 3] เช่น must have (ต้องเคยเกิดขึ้นแน่ๆ), might have (อาจจะเคยเกิดขึ้น), can’t have (เป็นไปไม่ได้เลยที่จะเกิดขึ้น) และ should have (น่าจะได้ทำแต่ไม่ได้ทำ)',
    thaiContrastBox: [
      {
        thaiThinking: 'สับสนคำว่า "must have" กับ "should have" เพราะจำว่า must = ต้อง และ should = ควร',
        englishLogic: 'must have + ช่อง 3 = สันนิษฐานมั่นใจ 95% จากหลักฐานตรงหน้า | should have + ช่อง 3 = เสียดายว่าน่าจะทำแต่จริงๆ ไม่ได้ทำ!',
        example: 'The ground is wet; it must have rained last night. I should have closed the window!',
        translation: 'พื้นเปียกหมดเลย เมื่อคืนฝนต้องตกแน่ๆ ฉันน่าจะปิดหน้าต่างไว้แท้ๆ (แต่ไม่ได้ปิด!)',
      },
    ],
    workedSteps: [
      {
        title: 'เลือกกริยาช่วยคาดเดาอดีตให้ตรงระดับความมั่นใจ',
        question: 'เติมคำ: "Ploy isn’t in Bangkok today—she’s in Japan! You ______ (can’t have seen / must have seen) her at the mall."',
        steps: [
          '1. หลักฐานชัดว่าพลอยอยู่ญี่ปุ่น (เป็นไปไม่ได้ 100% ที่จะเจอที่ห้างในกรุงเทพฯ)',
          '2. คำว่า "เป็นไปไม่ได้ที่จะเกิดขึ้นในอดีต" ใช้ can’t have + กริยาช่องที่ 3 (ห้ามใช้ mustn’t have!)',
        ],
        answer: 'You can’t have seen her at the mall.',
      },
    ],
  },

  'participle-clauses-inversion': {
    masteryStage: 5,
    masteryStageLabel: 'ระดับที่ 5 • วิเคราะห์ & วิชาการ (B2)',
    plainThaiIntro:
      'ในบทความข่าวและงานเขียนระดับ B2 ขึ้นไป เจ้าของภาษามักย่อประโยคยาวให้กระชับและสละสลวยด้วยการตัดคำเชื่อมกับประธานซ้ำออก แล้วขึ้นต้นด้วย "กริยาเติม -ing (เมื่อประธานทำเอง)" หรือ "กริยาช่องที่ 3 (เมื่อประธานถูกกระทำ)" รวมถึงการสลับตำแหน่งเพื่อเน้นความ',
    thaiContrastBox: [
      {
        thaiThinking: 'เลือกใช้ -ing หรือช่องที่ 3 จากความคุ้นตา โดยไม่เช็กว่า "ประธานตัวหลังลูกน้ำ" เป็นผู้ทำหรือผู้ถูกทำ',
        englishLogic: 'กฎเหล็ก Participle Clause: ประธานหลังลูกน้ำต้องเป็นตัวเดียวกับผู้ทำ/ผู้ถูกทำในท่อนหน้าเสมอ!',
        example: 'Written in plain Thai, the new guide helps beginners learn twice as fast.',
        translation: 'เมื่อถูกเขียนด้วยภาษาไทยที่เข้าใจง่าย คู่มือเล่มใหม่จึงช่วยให้ผู้เริ่มต้นเรียนเร็วขึ้นสองเท่า (คู่มือ "ถูกเขียน" จึงใช้ Written)',
      },
    ],
    workedSteps: [
      {
        title: 'เลือกกริยาเติม -ing หรือช่องที่ 3 หน้าเครื่องหมายลูกน้ำ',
        question: 'เลือกคำ: "______ (Seeing / Seen) the dark clouds, the students hurried indoors."',
        steps: [
          '1. กระโดดไปดูประธานหลังลูกน้ำทันที: "the students" (นักเรียน)',
          '2. ถามว่านักเรียน "มองเห็นเมฆเอง" หรือ "ถูกเมฆมอง"? → นักเรียนมองเห็นเอง (Active)',
          '3. ทำเองเลือกกริยาเติม -ing: Seeing',
        ],
        answer: 'Seeing the dark clouds, the students hurried indoors.',
      },
    ],
  },

  'academic-hedging-essay': {
    masteryStage: 5,
    masteryStageLabel: 'ระดับที่ 5 • เรียงความวิชาการ (B2)',
    plainThaiIntro:
      'การเขียนเรียงความวิชาการที่ดีไม่ได้วัดที่การใช้คำศัพท์หรูฟุ่มเฟือย แต่วัดที่ 3 สิ่ง คือ (1) โครงสร้างย่อหน้าชัดเจนมีประเด็นหลัก–หลักฐาน–คำอธิบาย (PEEL), (2) การใช้ภาษาแบบระมัดระวังไม่ฟันธงเกินหลักฐาน (Hedging เช่น tend to, appear to, may suggest) และ (3) การถอดความด้วยภาษาของตัวเอง (Paraphrasing)',
    thaiContrastBox: [
      {
        thaiThinking: 'นักเรียนไทยมักเขียนสรุปแบบฟันธง 100% เช่น "All teenagers are addicted to phones. This proves that..."',
        englishLogic: 'งานเขียนวิชาการสากลหลีกเลี่ยงการเหมารวม ใช้คำลดระดับความเด็ดขาด (Hedging) เพื่อให้ข้อโต้แย้งน่าเชื่อถือและโต้แย้งได้ยาก',
        example: 'Excessive screen time tends to reduce sleep quality among many teenagers.',
        translation: 'การใช้หน้าจอมากเกินไปมีแนวโน้มจะลดคุณภาพการนอนหลับในวัยรุ่นจำนวนมาก',
      },
    ],
    workedSteps: [
      {
        title: 'ปรับประโยคฟันธงเกินจริงให้เป็นภาษาวิชาการระดับ B2',
        question: 'ปรับประโยค: "Memorizing rules never helps students speak English."',
        steps: [
          '1. ลดคำฟันธง "never" เป็น "rarely" หรือ "alone may not be sufficient to"',
          '2. ระบุให้ชัดว่าเป็น "การท่องจำอย่างเดียวโดยไม่ฝึกใช้" (Memorizing isolated rules alone...)',
          '3. เชื่อมด้วยคำว่า tend to หรือ may',
        ],
        answer: 'Memorizing isolated rules alone is rarely sufficient to help learners speak English fluently.',
      },
    ],
  },

  'reported-speech': {
    masteryStage: 4,
    masteryStageLabel: 'ระดับที่ 4–5 • การรายงานคำพูด (B1 → B2)',
    plainThaiIntro:
      'เมื่อเรานำคำพูด คำถาม หรือคำสั่งของคนอื่นมาเล่าต่อให้คนที่สามฟัง (Reported Speech) มี 3 จุดที่ต้องปรับให้สัมพันธ์กับมุมมองคนเล่า คือ (1) คำสรรพนาม (I → he/she), (2) กาลของกริยา (มักถอยหลัง 1 ขั้นเมื่อกริยานำเป็นอดีต said/told) และ (3) คำบอกเวลา/สถานที่ (today → that day, here → there)',
    thaiContrastBox: [
      {
        thaiThinking: 'เล่าคำถามของคนอื่นแล้วเผลอเรียงเป็นรูปคำถามซ้ำ เช่น "He asked me where do I live."',
        englishLogic: 'คำถามที่นำมาเล่าต่อ (Reported Question) ไม่ใช่คำถามตรงแล้ว ต้องเรียงเหมือนประโยคบอกเล่า "คำถาม + ประธาน + กริยา" และไม่ใส่เครื่องหมาย ?!',
        example: 'He asked me where I lived. (ห้ามเขียน where did I live?)',
        translation: 'เขาถามฉันว่าฉันอาศัยอยู่ที่ไหน',
      },
    ],
    workedSteps: [
      {
        title: 'แปลงคำถาม Yes/No เป็น Reported Speech',
        question: 'แปลงคำพูด: She asked, "Have you finished the worksheet?"',
        steps: [
          '1. คำถาม Yes/No เชื่อมด้วยคำว่า if หรือ whether',
          '2. เปลี่ยนสรรพนาม you → I และเรียง ประธาน + กริยา (I + had ...)',
          '3. ถอยกาล have finished → had finished และตัดเครื่องหมาย ? ทิ้ง',
        ],
        answer: 'She asked if I had finished the worksheet.',
      },
    ],
  },
};

export function applyGrammarBibleEnrichment(
  sheet: QuickGrammarCheatSheet,
): QuickGrammarCheatSheet {
  const enrich = GRAMMAR_BIBLE_ENRICHMENTS[sheet.id];
  if (!enrich) return sheet;

  const updatedSections = sheet.sections.map((sec, sIdx) => ({
    ...sec,
    rows: sec.rows.map((row, rIdx) => {
      const extras = enrich.extraExamples?.[`${sIdx}-${rIdx}`];
      if (!extras || extras.length === 0) return row;
      return {
        ...row,
        extraExamples: [...(row.extraExamples ?? []), ...extras],
      };
    }),
  }));

  return {
    ...sheet,
    masteryStage: sheet.masteryStage ?? enrich.masteryStage,
    masteryStageLabel: sheet.masteryStageLabel ?? enrich.masteryStageLabel,
    plainThaiIntro: sheet.plainThaiIntro ?? enrich.plainThaiIntro,
    thaiContrastBox: sheet.thaiContrastBox ?? enrich.thaiContrastBox,
    workedSteps: sheet.workedSteps ?? enrich.workedSteps,
    sections: updatedSections,
  };
}
