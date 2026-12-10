// COMPREHENSIVE GRAMMAR BIBLE: STAGE 6 (C1 MASTERY — ระดับเชี่ยวชาญและเป็นธรรมชาติ)
// 3 บทคัมภีร์ระดับเชี่ยวชาญ เขียนด้วยภาษาไทยชัดเจน ไม่มีตัวย่อชวนงง พร้อมตัวอย่างหลากหลายบริบท

import type { QuickGrammarCheatSheet } from './cheatSheetTypes.ts';

export const C1_MASTERY_BIBLE_SHEETS: QuickGrammarCheatSheet[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // C1 CHAPTER 1: การเน้นน้ำหนักประโยคและการสลับกริยาช่วยขึ้นหน้า
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'c1-cleft-inversion',
    category: 'c1_mastery',
    masteryStage: 6,
    masteryStageLabel: 'ระดับที่ 6 • เชี่ยวชาญ (C1)',
    title: 'การเน้นน้ำหนักประโยคและการสลับกริยาช่วยขึ้นหน้า (Cleft Sentences & Negative Inversion)',
    shortTitle: 'เน้นน้ำหนักประโยค & สลับกริยาช่วย (C1)',
    icon: '💎',
    badge: 'ระดับที่ 6 เชี่ยวชาญ • C1 / A-Level / IELTS',
    plainThaiIntro:
      'เมื่อผู้เรียนสื่อสารได้ถูกต้องตามหลักไวยากรณ์แล้ว ก้าวต่อไปสู่ระดับเชี่ยวชาญคือการ "คุมน้ำหนักและจุดโฟกัสของประโยค" ให้ชวนฟังและทรงพลัง บทนี้รวม 2 เครื่องมือหลักที่พบในบทความวิชาการ สุนทรพจน์ และข้อสอบระดับสูง คือ ประโยคเน้นความ (Cleft Sentences) และการสลับกริยาช่วยขึ้นหน้าเมื่อขึ้นต้นด้วยคำเชิงปฏิเสธหรือจำกัด (Negative Inversion)',
    summaryFormula:
      '• เน้นจุดเฉพาะด้วย It: It is / It was + [จุดที่เน้น] + that / who + ส่วนที่เหลือ\n• เน้นสิ่งที่ต้องการ/ผลลัพธ์ด้วย What: What + ประธาน + กริยา + is / was + [คำตอบที่เน้น]\n• สลับตำแหน่งเมื่อขึ้นต้นด้วยคำเชิงลบ: [Never / Rarely / Not only / Little / No sooner] + [กริยาช่วย] + [ประธาน] + [กริยาแท้]',
    memoryTip:
      'เมื่อวางคำเชิงปฏิเสธหรือจำกัดไว้หน้าสุดของประโยค ให้สลับ "กริยาช่วย + ประธาน" เหมือนตอนตั้งคำถามทุกครั้ง (และถ้าเป็น Only after / Only when / Not until ให้ไปสลับที่ประโยคหลักท่อนที่ 2!)',
    thaiContrastBox: [
      {
        thaiThinking: 'ภาษาไทยเน้นคำด้วยการเติมคำลงท้ายว่า "ต่างหาก / นั่นแหละ" โดยเรียงคำเหมือนเดิม',
        englishLogic: 'ภาษาอังกฤษดึงคำที่อยากเน้นมาวางหลัง "It is / It was ..." แล้วเชื่อมด้วย "that / who"',
        example: 'It was daily listening practice that transformed her pronunciation.',
        translation: 'การฝึกฟังทุกวันต่างหากที่เปลี่ยนการออกเสียงของเธอไปอย่างสิ้นเชิง',
      },
      {
        thaiThinking: 'ภาษาไทยขึ้นต้นว่า "ไม่เพียงแต่เธอจะเก่ง..." แล้วตามด้วย ประธาน + กริยา ตามปกติ',
        englishLogic: 'ภาษาอังกฤษเมื่อขึ้นต้นด้วย "Not only" ต้องดึงกริยาช่วย (does/did/has) มาวางหน้าประธานทันที',
        example: 'Not only does she speak clearly, but she also listens attentively.',
        translation: 'ไม่เพียงแต่เธอจะพูดได้ชัดเจน แต่เธอยังตั้งใจฟังอย่างมากอีกด้วย',
      },
    ],
    relatedUnitNumber: 401,
    sections: [
      {
        heading: '1. ประโยคเน้นความ (Cleft Sentences) — ส่องสปอตไลต์ไปที่คำสำคัญ',
        color: 'blue',
        description: 'แบ่งประโยคธรรมดาออกเป็น 2 ส่วน เพื่อชี้จุดโฟกัสให้ชัดหรือแก้ความเข้าใจผิด',
        rows: [
          {
            label: 'แบบที่ 1 : It-Cleft (It is / It was + จุดที่เน้น + that / who)',
            rule: '• ใช้ It is กับปัจจุบัน และ It was กับอดีต\n• เน้นคนใช้ who หรือ that | เน้นสิ่งของ เวลา สถานที่ เหตุผล ใช้ that เสมอ\n• ใช้แก้ความเข้าใจผิดได้อย่างคมชัดด้วยรูปแบบ "It was not A, but B that ..."',
            example: 'It was my English teacher who encouraged me to enter the speech contest.',
            translation: 'คุณครูภาษาอังกฤษของฉันต่างหากที่เป็นคนสนับสนุนให้ฉันลงแข่งสุนทรพจน์',
            extraExamples: [
              {
                sentence: 'It was not luck, but steady preparation that earned them first place.',
                translation: 'ไม่ใช่โชคช่วย แต่เป็นการเตรียมตัวอย่างสม่ำเสมอต่างหากที่ทำให้พวกเขาได้ที่หนึ่ง',
                note: 'ใช้โครงสร้างปฏิเสธเทียบความจริง (not A, but B)',
              },
              {
                sentence: 'It was only last year that the school launched its bilingual reading club.',
                translation: 'เพิ่งจะเมื่อปีที่แล้วนี่เองที่โรงเรียนเปิดตัวชมรมการอ่านสองภาษา',
                note: 'เน้นช่วงเวลาโดยใช้ that เชื่อม (ไม่ใช้ when)',
              },
            ],
          },
          {
            label: 'แบบที่ 2 : What-Cleft (What + ประธาน + กริยา + is / was + คำตอบ)',
            rule: '• แปลในใจว่า "สิ่งที่ ... คือ ..."\n• เหมาะอย่างยิ่งสำหรับเปิดประเด็นสำคัญหรือสรุปข้อคิดในเรียงความและการพูดนำเสนอ',
            example: 'What beginners truly need is step-by-step guidance without confusing jargon.',
            translation: 'สิ่งที่ผู้เริ่มต้นต้องการอย่างแท้จริงคือคำแนะนำทีละขั้นโดยไม่มีศัพท์เทคนิคที่ชวนงง',
            extraExamples: [
              {
                sentence: 'What surprised the researchers was how quickly students improved with worked examples.',
                translation: 'สิ่งที่ทำให้นักวิจัยประหลาดใจคือความรวดเร็วที่นักเรียนพัฒนาขึ้นเมื่อได้ดูตัวอย่างวิธีคิดทีละขั้น',
                note: 'ใช้ was เพราะเล่าเรื่องในอดีต',
              },
            ],
          },
        ],
      },
      {
        heading: '2. การสลับตำแหน่งกริยาช่วยเมื่อขึ้นต้นด้วยคำเชิงลบ (Negative Inversion)',
        color: 'purple',
        description: 'ใช้สร้างน้ำหนักอารมณ์และความเป็นทางการในระดับสูง โดยสลับ "กริยาช่วย + ประธาน"',
        rows: [
          {
            label: 'กลุ่มที่ 1 : Never / Rarely / Seldom / Little (ไม่เคยเลย / น้อยครั้งมาก / แทบไม่รู้เลย)',
            rule: '• วางคำเหล่านี้หน้าสุด → สลับกริยาช่วย (have/has/had/do/does/did/can/will) มาหน้าประธานทันที\n• หลัง do / does / did กริยาแท้ต้องกลับเป็นกริยาช่องที่ 1 รูปเดิมเสมอ',
            example: 'Never have I read an explanation as clear and practical as this.',
            translation: 'ฉันไม่เคยอ่านคำอธิบายที่ชัดเจนและนำไปใช้ได้จริงขนาดนี้มาก่อนเลย',
            extraExamples: [
              {
                sentence: 'Rarely does a single lesson connect Thai habits and English logic so clearly.',
                translation: 'น้อยครั้งมากที่บทเรียนเดียวจะเชื่อมโยงนิสัยภาษาไทยกับตรรกะภาษาอังกฤษได้ชัดเจนเพียงนี้',
                note: 'ดึง does มาหน้าประธาน และคืน connect เป็นรูปเดิม',
              },
              {
                sentence: 'Little did we realize how important pronunciation rhythm was until we visited London.',
                translation: 'พวกเราแทบไม่รู้ตัวเลยว่าจังหวะการออกเสียงสำคัญขนาดไหนจนกระทั่งได้ไปเยือนลอนดอน',
                note: 'Little did + ประธาน + realize/know',
              },
            ],
          },
          {
            label: 'กลุ่มที่ 2 : Not only ... but also และคู่เหตุการณ์ฉับพลัน (No sooner ... than / Hardly ... when)',
            rule: '• Not only: สลับกริยาช่วยเฉพาะท่อนหน้า ส่วนท่อนหลัง (but ... also) เรียงปกติ\n• No sooner + had + ประธาน + กริยาช่องที่ 3 + than + อดีตปกติ\n• Hardly / Scarcely + had + ประธาน + กริยาช่องที่ 3 + when + อดีตปกติ',
            example: 'Not only did the workshop boost confidence, but it also halved common grammar mistakes.',
            translation: 'เวิร์กชอปไม่เพียงแต่เพิ่มความมั่นใจ แต่ยังลดข้อผิดพลาดไวยากรณ์ที่พบบ่อยลงได้ถึงครึ่งหนึ่ง',
            extraExamples: [
              {
                sentence: 'No sooner had the results been announced than the entire hall erupted in applause.',
                translation: 'พอผลประกาศจบลงปุ๊บ ทั้งหอประชุมก็ส่งเสียงปรบมือดังสนั่นทันที',
                note: 'No sooner คู่ than เสมอ',
              },
            ],
          },
          {
            label: 'กลุ่มที่ 3 : Only after / Only when / Only by / Not until (สลับที่ประโยคหลักท่อนหลัง!)',
            rule: '• ท่อนขยายเวลา/เงื่อนไขด้านหน้าเรียงตามปกติ\n• ไปสลับ "กริยาช่วย + ประธาน" ที่ประโยคหลักท่อนที่ 2 เท่านั้น',
            example: 'Only after students saw real-life examples did the rule finally make sense.',
            translation: 'ต่อเมื่อนักเรียนได้เห็นตัวอย่างจากชีวิตจริงเท่านั้น กฎนั้นจึงเริ่มเข้าใจได้อย่างแท้จริง',
            extraExamples: [
              {
                sentence: 'Not until we compare Thai and English side by side do we spot why we omit "is/am/are".',
                translation: 'จนกระทั่งเราเทียบภาษาไทยกับอังกฤษเคียงข้างกันนั่นแหละ เราจึงเห็นชัดว่าทำไมเราถึงชอบลืม is/am/are',
                note: 'สลับ do + we ในประโยคหลักท่อนหลัง',
              },
            ],
          },
        ],
      },
    ],
    workedSteps: [
      {
        title: 'แปลงประโยคธรรมดาเป็น Negative Inversion',
        question: 'แปลงประโยค "She rarely misses an opportunity to practice English." ให้ขึ้นต้นด้วย Rarely',
        steps: [
          '1. ย้าย Rarely มาวางต้นประโยค',
          '2. กริยาเดิมคือ misses (ปัจจุบัน เอกพจน์ ไม่มีกริยาช่วย) → ดึง does มาวางหน้าประธาน she',
          '3. ถอด -es ออกจาก misses กลับเป็น miss รูปเดิม',
        ],
        answer: 'Rarely does she miss an opportunity to practice English.',
      },
    ],
    examTraps: [
      {
        wrong: '❌ Not only she speaks English fluently, but she also writes well.',
        right: '✅ Not only does she speak English fluently, but she also writes well.',
        why: 'เมื่อขึ้นต้นด้วย Not only ต้องดึงกริยาช่วย (does) มาวางหน้าประธาน และถอด -s ออกจาก speaks',
      },
      {
        wrong: '❌ No sooner had I arrived home when the phone rang.',
        right: '✅ No sooner had I arrived home than the phone rang.',
        why: 'No sooner ใช้คู่กับคำว่า than เสมอ (ส่วน when ใช้กับ Hardly หรือ Scarcely)',
      },
      {
        wrong: '❌ Only after did he finish the book, he understood the plot.',
        right: '✅ Only after he finished the book did he understand the plot.',
        why: 'โครงสร้าง Only after / Only when ต้องสลับกริยาช่วย + ประธาน ที่ประโยคหลักท่อนหลัง ไม่ใช่ท่อนหน้า',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // C1 CHAPTER 2: ประโยคเงื่อนไขแบบละ If และรูปเสนอแนะทางการ (Subjunctive)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'c1-advanced-conditionals-subjunctive',
    category: 'c1_mastery',
    masteryStage: 6,
    masteryStageLabel: 'ระดับที่ 6 • เชี่ยวชาญ (C1)',
    title: 'ประโยคเงื่อนไขแบบละ If และรูปเสนอแนะทางการ (Inverted Conditionals & Subjunctive)',
    shortTitle: 'เงื่อนไขละ If & รูปทางการ (C1)',
    icon: '📜',
    badge: 'ระดับที่ 6 เชี่ยวชาญ • อีเมลทางการ & วิชาการ',
    plainThaiIntro:
      'บทนี้รวบรวม 2 โครงสร้างระดับสูงที่มักทำให้คนไทยสับสนเวลาอ่านอีเมลทางการหรือบทความวิจัย ได้แก่ การละคำว่า If แล้วสลับ Should / Were / Had ขึ้นต้นประโยค และรูปกริยาไม่ผันหลังคำเสนอแนะหรือความจำเป็น (เช่น suggest that he attend, essential that she be)',
    summaryFormula:
      '• ละ If แบบที่ 1 (สุภาพ/อนาคต): Should + ประธาน + กริยาช่องที่ 1 รูปเดิม, ...\n• ละ If แบบที่ 2 (สมมติปัจจุบัน): Were + ประธาน (+ to + กริยาช่องที่ 1 รูปเดิม), ... would ...\n• ละ If แบบที่ 3 (สมมติอดีต): Had + ประธาน + กริยาช่องที่ 3, ... would have + กริยาช่องที่ 3\n• รูปเสนอแนะ/จำเป็น (Subjunctive): suggest / recommend / essential + that + ประธาน + (not) + กริยาช่องที่ 1 รูปเดิม / be',
    memoryTip:
      'จำ 2 กฎทอง: 1) เงื่อนไขละ If ห้ามย่อปฏิเสธ (ใช้ Had + ประธาน + not ห้าม Hadn’t)  2) ใน Subjunctive ให้จินตนาการว่ามีคำว่า "(should)" ล่องหนอยู่หน้ากริยา จะเห็นทันทีว่าทำไมไม่เติม -s และใช้ be แทน is!',
    thaiContrastBox: [
      {
        thaiThinking: 'คนไทยมักแปล "แนะนำให้เขาไป..." เป็น "suggest him to go..."',
        englishLogic: 'คำว่า suggest ห้ามตามด้วย คน + to ต้องใช้ "suggest that + ประธาน + กริยาช่องที่ 1 รูปเดิม"',
        example: 'The doctor suggested that he get eight hours of sleep every night.',
        translation: 'คุณหมอแนะนำให้เขานอนหลับคืนละ 8 ชั่วโมง',
      },
      {
        thaiThinking: 'เห็น Should / Had ต้นประโยคแล้วคิดว่าเป็นประโยคคำถาม',
        englishLogic: 'ถ้าไม่มีเครื่องหมาย ? และมีเครื่องหมายลูกน้ำคั่น แปลว่า "หากว่า..." (รูปทางการของ If)',
        example: 'Should you need any further details, please feel free to reply.',
        translation: 'หากคุณต้องการรายละเอียดเพิ่มเติมใดๆ สามารถตอบกลับอีเมลนี้ได้ทันทีครับ',
      },
    ],
    relatedUnitNumber: 402,
    sections: [
      {
        heading: '1. ประโยคเงื่อนไขแบบละ If ทั้ง 3 รูปแบบ (Inverted Conditionals)',
        color: 'blue',
        description: 'ตัดคำว่า If ออกแล้วดึง Should / Were / Had มาวางหน้าประธานเพื่อให้ภาษาสุภาพและกระชับ',
        rows: [
          {
            label: 'แบบที่ 1 (สุภาพ/อีเมล) : Should + ประธาน + กริยาช่องที่ 1 รูปเดิม',
            rule: 'ใช้แทน "If + ประธาน + (should) + กริยาช่องที่ 1" เพื่อสื่อว่า "หากเผื่อว่า..." นิยมมากในประกาศและอีเมลธุรกิจ',
            example: 'Should any technical issue arise, our support team will respond promptly.',
            translation: 'หากเกิดปัญหาทางเทคนิคใดๆ ทีมสนับสนุนของเราจะรีบตอบกลับอย่างรวดเร็ว',
            extraExamples: [
              {
                sentence: 'Should you decide to join the exchange program, submit your form by Monday.',
                translation: 'หากคุณตัดสินใจเข้าร่วมโครงการแลกเปลี่ยน ให้ส่งใบสมัครภายในวันจันทร์',
                note: 'ประโยคหลักสามารถเป็นประโยคคำสั่งสุภาพได้',
              },
            ],
          },
          {
            label: 'แบบที่ 2 (สมมติปัจจุบัน) : Were + ประธาน (+ to + กริยาช่องที่ 1 รูปเดิม)',
            rule: '• ถ้ากริยาเดิมเป็น Verb to be ให้ยก Were มาหน้าประธานเลย (Were I you...)\n• ถ้ากริยาเดิมเป็นกริยาการกระทำ ให้ใช้ Were + ประธาน + to + กริยาช่องที่ 1 รูปเดิม',
            example: 'Were I able to speak three languages, I would apply for an international fellowship.',
            translation: 'หากฉันสามารถพูดได้สามภาษา ฉันคงสมัครทุนแลกเปลี่ยนนานาชาติไปแล้ว',
            extraExamples: [
              {
                sentence: 'Were the school to add a speaking lab, students would gain confidence much faster.',
                translation: 'หากโรงเรียนเพิ่มห้องฝึกพูด นักเรียนคงมีความมั่นใจเร็วขึ้นมาก',
                note: 'มี to + กริยาช่องที่ 1 รูปเดิม (to add)',
              },
            ],
          },
          {
            label: 'แบบที่ 3 (สมมติย้อนอดีต) : Had + ประธาน + (not) + กริยาช่องที่ 3',
            rule: 'ใช้แทน "If + ประธาน + had + กริยาช่องที่ 3" รูปปฏิเสธให้วาง not หลังประธาน ห้ามย่อเป็น Hadn’t เด็ดขาด',
            example: 'Had we started preparing a month earlier, the final presentation would have been effortless.',
            translation: 'หากพวกเราเริ่มเตรียมตัวเร็วกว่านี้สักหนึ่งเดือน การนำเสนอรอบสุดท้ายคงเป็นเรื่องง่ายมาก',
            extraExamples: [
              {
                sentence: 'Had she not checked the instructions twice, she would have overlooked an important step.',
                translation: 'หากเธอไม่ได้ตรวจคำสั่งซ้ำสองรอบ เธอคงมองข้ามขั้นตอนสำคัญไปแล้ว',
                note: 'วาง not หลัง she ห้ามเขียน Hadn’t she',
              },
            ],
          },
        ],
      },
      {
        heading: '2. รูปกริยาไม่ผันหลังคำเสนอแนะและข้อกำหนดทางการ (Mandative Subjunctive)',
        color: 'emerald',
        description: 'ใช้กริยาช่องที่ 1 รูปเดิม (ไม่เติม -s, ใช้ be แทน is/are, ปฏิเสธใช้ not + รูปเดิม) กับประธานทุกตัว',
        rows: [
          {
            label: 'หลังกริยาเสนอแนะ/เรียกร้อง (suggest, recommend, insist, demand, request, propose)',
            rule: '• ประธาน + suggest / recommend / insist + that + ประธาน + กริยาช่องที่ 1 รูปเดิม\n• ห้ามเติม -s แม้ประธานจะเป็น he/she/it และห้ามผันเป็นอดีตตามกริยาหน้า',
            example: 'The mentor recommended that Nida record her voice daily to hear her own progress.',
            translation: 'พี่เลี้ยงแนะนำให้นิดาอัดเสียงตัวเองทุกวันเพื่อฟังความก้าวหน้าของตัวเอง',
            extraExamples: [
              {
                sentence: 'The parents requested that the school provide clearer study guides for home review.',
                translation: 'ผู้ปกครองขอให้โรงเรียนจัดทำคู่มืออ่านทบทวนที่บ้านให้ชัดเจนยิ่งขึ้น',
                note: 'the school เป็นเอกพจน์แต่ใช้ provide ไม่เติม -s',
              },
            ],
          },
          {
            label: 'หลังคำคุณศัพท์บอกความจำเป็น (It is essential / vital / crucial / necessary / imperative + that)',
            rule: '• รูปบอกเล่า: ใช้ กริยาช่องที่ 1 รูปเดิม หรือ be\n• รูปถูกกระทำ (Passive): ใช้ be + กริยาช่องที่ 3\n• รูปปฏิเสธ: ใช้ not + กริยาช่องที่ 1 รูปเดิม (ห้ามใช้ don’t / doesn’t)',
            example: 'It is crucial that every grammar point be illustrated with at least three clear examples.',
            translation: 'เป็นเรื่องสำคัญยิ่งที่ประเด็นไวยากรณ์ทุกหัวข้อจะต้องมีตัวอย่างชัดเจนอย่างน้อยสามตัวอย่างประกอบ',
            extraExamples: [
              {
                sentence: 'It is vital that a beginner not feel intimidated by technical abbreviations.',
                translation: 'เป็นสิ่งสำคัญอย่างยิ่งที่ผู้เริ่มต้นจะต้องไม่รู้สึกกลัวหรือถูกข่มด้วยตัวย่อทางเทคนิค',
                note: 'ปฏิเสธวาง not หน้า feel ทันที',
              },
            ],
          },
        ],
      },
    ],
    workedSteps: [
      {
        title: 'ตรวจสอบและแก้ประโยค Subjunctive',
        question: 'แก้ประโยค: "It is essential that every participant arrives early and is ready."',
        steps: [
          '1. เห็นสัญญาณ "It is essential that ..." → ต้องใช้รูปกริยาช่องที่ 1 รูปเดิมทั้งหมดในอนุประโยคนี้',
          '2. เปลี่ยน arrives → arrive (ถอด -s ออก)',
          '3. เปลี่ยน is → be (รูปเดิมของ Verb to be)',
        ],
        answer: 'It is essential that every participant arrive early and be ready.',
      },
    ],
    examTraps: [
      {
        wrong: '❌ The teacher suggested me to review Unit 1 again.',
        right: '✅ The teacher suggested that I review Unit 1 again. (หรือ suggested reviewing Unit 1)',
        why: 'คำว่า suggest ห้ามตามด้วย กรรมคน + to เด็ดขาด',
      },
      {
        wrong: '❌ Hadn’t they practiced daily, they would have struggled.',
        right: '✅ Had they not practiced daily, they would have struggled.',
        why: 'ประโยคเงื่อนไขแบบละ If ห้ามใช้รูปย่อปฏิเสธ ต้องวาง not ไว้หลังประธาน',
      },
      {
        wrong: '❌ It is necessary that he doesn’t miss the orientation.',
        right: '✅ It is necessary that he not miss the orientation.',
        why: 'รูปปฏิเสธของ Subjunctive ใช้ not วางหน้ากริยาช่องที่ 1 รูปเดิมตรงๆ ไม่ใช้ don’t / doesn’t',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // C1 CHAPTER 3: คำคู่ธรรมชาติ น้ำเสียงสุภาพ และการสื่อสารข้ามวัฒนธรรม
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'c1-pragmatics-collocations-mediation',
    category: 'c1_mastery',
    masteryStage: 6,
    masteryStageLabel: 'ระดับที่ 6 • เชี่ยวชาญ (C1)',
    title: 'กลุ่มคำคู่ธรรมชาติ ภาษาสุภาพเชิงการทูต และการจับนัยยะแฝง (Collocations, Diplomacy & Mediation)',
    shortTitle: 'คำคู่ธรรมชาติ & น้ำเสียงระดับสูง (C1)',
    icon: '🌏',
    badge: 'ระดับที่ 6 เชี่ยวชาญ • สื่อสารเป็นธรรมชาติ',
    plainThaiIntro:
      'กุญแจสำคัญที่แยกผู้ใช้ภาษาอังกฤษระดับกลางออกจากระดับเชี่ยวชาญไม่ใช่แค่การจำกฎไวยากรณ์ แต่คือการเลือก "คำคู่ที่ใช้ร่วมกันตามธรรมชาติ (Collocations)", การคุมน้ำเสียงให้สุภาพนุ่มนวลเวลาแสดงความเห็นต่าง, การอ่านนัยยะแฝงที่ไม่ได้พูดตรงๆ และการอธิบายบริบทไทยให้ต่างชาติเข้าใจได้จริง (Mediation)',
    summaryFormula:
      '• คำคู่ธรรมชาติ (Collocations): จำเป็นก้อน เช่น make a mistake, heavy rain, draw a conclusion, pose a challenge, bridge the gap\n• ภาษาสุภาพเวลาเห็นต่าง: [ยอมรับมุมมองก่อน] + [though / however] + [เสนอข้อสังเกตแบบลดความแข็ง: might / tend to / worth considering]\n• อ่านนัยยะแฝง: ระวังคำเตือนสุภาพ เช่น "on paper", "interesting approach, though...", "stop short of..."',
    memoryTip:
      'ก่อนพูดหรือเขียนคำคู่ที่แปลมาจากไทย ให้หยุดถามตัวเอง 1 วินาทีว่า "เจ้าของภาษาจับคู่คำนี้กันจริงไหม?" (เช่น ฝนหนัก = heavy rain ไม่ใช่ big rain, ทำผิด = make a mistake ไม่ใช่ do a mistake)',
    thaiContrastBox: [
      {
        thaiThinking: 'แปลตรงตัวจากภาษาไทยว่า "ฝนตกหนัก / รถติดหนัก / ทำผิดพลาด / เปิดไฟ"',
        englishLogic: 'ใช้คู่คำธรรมชาติของเจ้าของภาษาโดยตรง ไม่แปลทีละคำ',
        example: 'Heavy rain caused heavy traffic, so I made a mistake and took the wrong exit.',
        translation: 'ฝนที่ตกหนักทำให้รถติดหนัก ฉันเลยพลาดเลี้ยวออกผิดทาง',
      },
      {
        thaiThinking: 'แย้งเพื่อนตรงๆ ว่า "You are wrong. You must fix this."',
        englishLogic: 'ยอมรับความพยายามก่อน แล้วเสนอจุดปรับปรุงด้วยคำลดความแข็ง (might / could)',
        example: 'That is a thoughtful draft; one thing we might refine is adding clearer examples.',
        translation: 'ร่างนี้คิดมาดีมากเลยครับ จุดหนึ่งที่เราอาจจะปรับให้คมขึ้นได้คือการเพิ่มตัวอย่างให้ชัดขึ้น',
      },
    ],
    relatedUnitNumber: 403,
    sections: [
      {
        heading: '1. คลังคำคู่ธรรมชาติ (High-Value Collocations) แทนคำแปลตรงตัวจากไทย',
        color: 'blue',
        description: 'คัดเฉพาะคู่คำที่คนไทยพลาดบ่อยและใช้ยกระดับการพูด–เขียนได้ทันที',
        rows: [
          {
            label: 'แยกคู่คำ make vs do ที่คนไทยสับสนที่สุด',
            rule: '• ใช้ make กับ: make a mistake (ทำผิด), make a decision (ตัดสินใจ), make progress (ก้าวหน้า), make an effort (พยายาม), make a difference (สร้างความเปลี่ยนแปลง)\n• ใช้ do กับ: do homework (ทำการบ้าน), do research (ทำวิจัย), do exercise (ออกกำลังกาย), do someone a favor (ช่วยเหลือ)',
            example: 'You will make remarkable progress once you do focused practice for twenty minutes a day.',
            translation: 'คุณจะก้าวหน้าอย่างเห็นได้ชัดเมื่อฝึกฝนอย่างมีสมาธิวันละ 20 นาที',
            extraExamples: [
              {
                sentence: 'Our group did thorough research before making a final decision.',
                translation: 'กลุ่มของเราทำวิจัยอย่างละเอียดก่อนตัดสินใจขั้นสุดท้าย',
                note: 'do research + make a decision',
              },
            ],
          },
          {
            label: 'คู่คำระดับวิชาการและการทำงาน (C1 Upgrade)',
            rule: '• bridge the gap (เชื่อมช่องว่าง) • raise awareness (สร้างความตระหนักรู้) • pose a challenge (ก่อให้เกิดความท้าทาย)\n• draw a conclusion (สรุปผล) • yield results (ให้ผลลัพธ์) • stark contrast (ความแตกต่างชัดเจน) • viable solution (ทางออกที่ใช้ได้จริง)',
            example: 'This structured curriculum bridges the gap between classroom grammar and authentic communication.',
            translation: 'หลักสูตรที่เป็นระบบนี้ช่วยเชื่อมช่องว่างระหว่างไวยากรณ์ในห้องเรียนกับการสื่อสารจริง',
            extraExamples: [
              {
                sentence: 'Before drawing any conclusion, the team looked for a viable solution to the underlying problem.',
                translation: 'ก่อนจะสรุปผลใดๆ ทีมงานได้มองหาทางออกที่ใช้ได้จริงสำหรับต้นตอของปัญหา',
                note: 'รวม 3 คู่คำธรรมชาติระดับสูงในประโยคเดียวอย่างลื่นไหล',
              },
            ],
          },
        ],
      },
      {
        heading: '2. ภาษาสุภาพเชิงการทูต (Diplomatic Softening) & การอ่านนัยยะแฝง',
        color: 'purple',
        description: 'วิธีแสดงความเห็นต่าง เสนอแนะ และตีความน้ำเสียงของผู้พูดอย่างมืออาชีพ',
        rows: [
          {
            label: 'ชุดประโยคเห็นต่างและให้ข้อเสนอแนะแบบถนอมน้ำใจ',
            rule: '• เห็นต่างอย่างสุภาพ: "I see where you’re coming from, though..." / "That’s a valid point; however, ..."\n• ให้ข้อเสนอแนะ: "It might be worth + กริยาเติม -ing" / "Have you considered + กริยาเติม -ing?" / "One area we could strengthen is..."',
            example: 'I see where you’re coming from, though it might be worth testing the lesson with beginners first.',
            translation: 'ผมเข้าใจเหตุผลของคุณครับ แต่อาจจะคุ้มค่ามากถ้าเราลองทดสอบบทเรียนกับผู้เริ่มต้นก่อน',
            extraExamples: [
              {
                sentence: 'Have you considered replacing the abbreviations with plain Thai labels?',
                translation: 'คุณเคยลองคิดเรื่องการเปลี่ยนตัวย่อเป็นคำอธิบายภาษาไทยเต็มดูไหมครับ?',
                note: 'ฟังดูเป็นมิตรและชวนร่วมมือมากกว่า "You should replace..."',
              },
            ],
          },
          {
            label: 'จับสัญญาณความหมายโดยนัย (Implicit Meaning) และ Mediation',
            rule: '• "looks good on paper" = ดูดีในทฤษฎีแต่ใช้จริงอาจมีปัญหา\n• "stop short of + กริยาเติม -ing" = ยังไม่ไปถึงขั้น...\n• "would be an understatement" = พูดแค่นั้นยังน้อยกว่าความจริงมาก\n• Mediation: อธิบายคำวัฒนธรรมไทย (เกรงใจ, น้ำใจ, พอเพียง) ด้วยแก่นความหมาย แทนการแปลตรงตัว',
            example: 'The plan looks efficient on paper, yet it stops short of addressing beginner anxiety.',
            translation: 'แผนงานดูมีประสิทธิภาพดีในเชิงทฤษฎี แต่ยังไม่ไปถึงขั้นแก้ความกังวลของผู้เรียนมือใหม่',
            extraExamples: [
              {
                sentence: 'In Thai culture, "Kreng-jai" reflects deep consideration for others so as not to burden or inconvenience them.',
                translation: 'ในวัฒนธรรมไทย "ความเกรงใจ" สะท้อนถึงความใส่ใจผู้อื่นอย่างลึกซึ้งเพื่อไม่ให้เป็นการรบกวนหรือสร้างภาระให้เขา',
                note: 'ตัวอย่างการทำ Mediation ถ่ายทอดบริบทวัฒนธรรมไทยเป็นภาษาอังกฤษที่ต่างชาติเข้าใจทันที',
              },
            ],
          },
        ],
      },
    ],
    workedSteps: [
      {
        title: 'อัปเกรดประโยคแปลตรงตัวให้เป็นธรรมชาติระดับ C1',
        question: 'ปรับประโยค: "Big rain made big traffic, so we did a late arrival."',
        steps: [
          '1. เปลี่ยน Big rain → Heavy rain และ big traffic → heavy traffic',
          '2. เปลี่ยน did a late arrival → arrived late หรือ delayed our arrival',
          '3. เชื่อมประโยคให้กระชับและสละสลวย',
        ],
        answer: 'Heavy rain caused heavy traffic, which delayed our arrival.',
      },
    ],
    examTraps: [
      {
        wrong: '❌ Students often do mistakes when they open the computer without checking.',
        right: '✅ Students often make mistakes when they turn on the computer without checking.',
        why: 'ความผิดพลาดใช้ make a mistake และเปิดอุปกรณ์ไฟฟ้าใช้ turn on (ไม่ใช่ open)',
      },
      {
        wrong: '❌ You are completely wrong about this grammar point.',
        right: '✅ I see your point, though I think this grammar rule works a little differently here.',
        why: 'การปฏิเสธตรงๆ ด้วยคำว่า You are wrong ฟังดูแข็งกร้าวมากในวัฒนธรรมการสื่อสารภาษาอังกฤษ',
      },
    ],
  },
];
