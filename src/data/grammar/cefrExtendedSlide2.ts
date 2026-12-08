import type { ConceptSlide } from './types.ts';

/**
 * Second classroom-ready concept slide for Units 201–210 (Pre-A1 Bridge & B1+–B2)
 * focused on contrastive Thai-L1 error repair, exam scanning, and real-world production.
 */
export const CEFR_EXTENDED_SLIDE_2: Record<number, ConceptSlide> = {
  201: {
    slideTitle: '2. ฝึกแยกคู่เสียง Minimal Pairs & ออกเสียงท้ายคำในประโยคจริง',
    keyFormula: '/θ/ (think) ≠ /t/ (tink) | /v/ (very) ≠ /w/ (wery) | /ɪ/ (live) ≠ /iː/ (leave) | -s/-ed ออกเสียงท้ายทุกครั้ง',
    bulletPoints: [
      '【ฝึกเป็นจังหวะ 3 วินาที】 ให้เด็กพูดคู่เสียงติดกัน: ship–sheep, live–leave, thank–tank, very–wary, rice–lice',
      '【ออกเสียงท้ายคำในประโยคจริง】 “She walks to school and watches three videos.” — ชี้เสียง /s/, /ɪz/, /θ/, /v/',
    ],
    signalTable: [
      {
        categoryBadge: 'Minimal Pairs',
        colorTheme: 'blue',
        signal: 'ship /ʃɪp/ vs sheep /ʃiːp/ | live /lɪv/ vs leave /liːv/',
        ruleOrMeaning: 'ความยาวสระเปลี่ยนความหมายทันที',
        example: 'I live near the port where big ships leave.',
        exampleTranslation: 'ฉันอาศัยอยู่ใกล้ท่าเรือที่เรือลำใหญ่ออกเดินทาง',
      },
      {
        categoryBadge: 'Final -ed',
        colorTheme: 'emerald',
        signal: 'walked /t/ | played /d/ | wanted /ɪd/',
        ruleOrMeaning: 'ออกเสียง /ɪd/ เฉพาะคำที่ลงท้ายเสียง t หรือ d เท่านั้น',
        example: 'She walked home and wanted warm soup.',
        exampleTranslation: 'เธอเดินกลับบ้านและอยากกินซุปอุ่นๆ',
      },
    ],
    spotDifferences: [
      {
        topic: 'เสียง /v/ vs /w/ และ /θ/ vs /t/',
        summary: 'ฟันบนแตะริมฝีปากล่างสำหรับ v | ปลายลิ้นแตะฟันสำหรับ th',
        correct: 'Thank you for this very nice vest.',
        wrong: 'Tank you for dis wery nice west.',
      },
    ],
    examScanSteps: [
      'เช็กเสียงท้าย -ed: ถ้าลงท้ายด้วยตัวอักษร t หรือ d → ออกเสียงเพิ่มพยางค์ /ɪd/',
      'เช็กความยาวสระ: ตัวอักษรคู่ ee/ea มักเป็นสระยาว /iː/ ส่วน i เดี่ยวมักเป็นสระสั้น /ɪ/',
    ],
    commonTrap: {
      trap: '❌ กลืนเสียงท้าย -s / -ed / -t จนผู้ฟังแยกเอกพจน์-พหูพจน์หรืออดีต-ปัจจุบันไม่ได้',
      howToFix: '✅ ฝึกปล่อยลมเบาๆ ที่ท้ายคำทุกครั้งก่อนเชื่อมคำถัดไป',
    },
    teacherScript: 'ให้นักเรียนเปิด Speaking Lab (speak-pre-a1-1) กดฟังเสียงต้นแบบแล้วลองพูดเทียบเสียงของตัวเอง 2 รอบ',
  },
  202: {
    slideTitle: '2. แก้ 3 กับดักแปลตรงจากภาษาไทย (Zero-Copula • Adj+N • Subject หาย)',
    keyFormula: 'S + is/am/are + Adj (ห้ามละ be!) | Adj + Noun (วางคุณศัพท์หน้าคำนาม!) | It is + อากาศ/เวลา',
    bulletPoints: [
      '【กับดักที่ 1: ละ Verb to be】 ไทยพูด “ฉันหิว” แต่ภาษาอังกฤษต้องมีกริยาเสมอ → “I am hungry.”',
      '【กับดักที่ 2: วางคุณศัพท์หลังนาม】 ไทยพูด “บ้านใหญ่” แต่อังกฤษสลับหน้า → “a big house”',
      '【กับดักที่ 3: ลืมประธาน It】 ไทยพูด “วันนี้ร้อนมาก” แต่อังกฤษต้องมีประธาน It → “It is very hot today.”',
    ],
    signalTable: [
      {
        categoryBadge: 'ต้องมี BE',
        colorTheme: 'amber',
        signal: 'S + am/is/are + Adjective',
        ruleOrMeaning: 'หน้าคำคุณศัพท์ต้องมี Verb to be คั่นเสมอ',
        example: 'The exam is very easy today.',
        exampleTranslation: 'ข้อสอบวันนี้ง่ายมาก',
      },
      {
        categoryBadge: 'Adj + Noun',
        colorTheme: 'purple',
        signal: 'a/an + Adjective + Noun',
        ruleOrMeaning: 'คำขยายวางหน้าคำนามเสมอ',
        example: 'She bought a red umbrella.',
        exampleTranslation: 'เธอซื้อร่มสีแดงหนึ่งคัน',
      },
    ],
    spotDifferences: [
      {
        topic: 'แปลตรงจากภาษาไทย vs อังกฤษแท้',
        summary: 'เติม It is + สลับ Adj ไว้หน้าคำนาม',
        correct: 'It is sunny. I have a cute dog.',
        wrong: 'Today very sunny. I have dog cute.',
      },
    ],
    examScanSteps: [
      'เช็กทุกประโยคว่ามีครบทั้ง [ประธาน] และ [กริยาแท้] แล้วหรือยัง',
      'ถ้าตามหลังประธานเป็นคำคุณศัพท์ (happy, tall, busy) ให้เติม am/is/are ทันที',
    ],
    commonTrap: {
      trap: '❌ Today very cold and my hands cold too.',
      howToFix: '✅ It is very cold today, and my hands are cold too.',
    },
    teacherScript: 'ชี้ให้นักเรียนเห็นว่าแค่แก้ 3 จุดนี้ได้ ประโยคภาษาอังกฤษของเด็ก ม.1 จะถูกต้องเพิ่มขึ้นทันทีกว่า 80%',
  },
  203: {
    slideTitle: '2. เขียนเล่าเรื่องด้วย Narrative Tenses (ลำดับเหตุการณ์ 3 ชั้น)',
    keyFormula: 'ฉากหลัง (Past Cont.: was/were V-ing) → เหตุการณ์หลัก (Past Simple: V.2) → ย้อนอดีตก่อนหน้านั้น (Past Perfect: had + V.3)',
    bulletPoints: [
      '【เทคนิควางโครงเรื่อง】 เปิดฉากบรรยากาศด้วย Past Continuous ("Rain was falling...") → เล่าเหตุการณ์จุดเปลี่ยนด้วย Past Simple ("Suddenly, the door opened.") → อธิบายเบื้องหลังที่เกิดก่อนด้วย Past Perfect ("Someone had left a note.")',
      '【used to vs would】 used to ใช้ได้ทั้งนิสัยและสภาพในอดีต (used to live) ส่วน would ใช้เล่ากิจวัตรอดีตเท่านั้น (ห้ามใช้ would live!)',
    ],
    signalTable: [
      {
        categoryBadge: 'ฉากหลัง',
        colorTheme: 'blue',
        signal: 'while + was/were + V-ing',
        ruleOrMeaning: 'เหตุการณ์กำลังดำเนินอยู่เป็นฉากหลัง',
        example: 'While we were hiking, fog covered the trail.',
        exampleTranslation: 'ขณะที่เรากำลังเดินป่า หมอกก็ปกคลุมเส้นทาง',
      },
      {
        categoryBadge: 'เกิดก่อนหน้านั้น',
        colorTheme: 'emerald',
        signal: 'realized / saw + that + had + V.3',
        ruleOrMeaning: 'เพิ่งรู้ทีหลังว่าเหตุการณ์นั้นเกิดจบไปก่อนหน้าแล้ว',
        example: 'I realized that I had left my compass at camp.',
        exampleTranslation: 'ฉันเพิ่งรู้ตัวว่าลืมเข็มทิศไว้ที่แคมป์ก่อนหน้านั้น',
      },
    ],
    spotDifferences: [
      {
        topic: 'used to vs would กับ Stative Verb',
        summary: 'สภาพในอดีต (live, have, be) ใช้ used to เท่านั้น',
        correct: 'We used to live near the sea. Every Sunday we would walk on the beach.',
        wrong: 'We would live near the sea.',
      },
    ],
    examScanSteps: [
      'วาดเส้นเวลาในใจ: เหตุการณ์ไหนเกิดก่อน (had + V.3), กำลังเกิด (was/were V-ing), หรือเกิดแทรก (V.2)',
      'เช็กกริยาหลัง would: ถ้าเป็นกริยาบอกสภาพ (be/live/know/own) ห้ามใช้ would เล่าอดีต',
    ],
    commonTrap: {
      trap: '❌ When I arrived, the show already started.',
      howToFix: '✅ โชว์เริ่มไปก่อนเรามาถึง → When I arrived, the show had already started.',
    },
    teacherScript: 'ให้เด็กช่วยกันแต่งเรื่องสั้น 3 ประโยคต่อกันบนกระดานโดยบังคับใช้ครบทั้ง was/were V-ing, V.2 และ had V.3',
  },
  204: {
    slideTitle: '2. Mixed Conditionals & Wish / If only (จับคู่เวลาอดีต ↔ ปัจจุบัน)',
    keyFormula: 'Mixed (อดีตส่งผลถึงวันนี้): If + had + V.3, S + would + V.1 (now/today) | Wish ปัจจุบัน: wish + V.2/were | Wish อดีต: wish + had + V.3',
    bulletPoints: [
      '【สูตรแยก Type 3 vs Mixed】 ดูคำบอกเวลาฝั่งผลลัพธ์! ถ้ามีคำว่า now / today / right now → เป็น Mixed Conditional (would + V.1) ไม่ใช่ would have + V.3',
      '【Wish / If only (เสียดาย)】 เสียดายตอนนี้ (อยากให้ตอนนี้เปลี่ยน) ใช้ V.2/were | เสียดายอดีต (ย้อนเวลาไม่ได้) ใช้ had + V.3',
    ],
    signalTable: [
      {
        categoryBadge: 'Mixed (อดีต→ปัจจุบัน)',
        colorTheme: 'amber',
        signal: 'If + had + V.3, S + would + V.1 + now/today',
        ruleOrMeaning: 'ถ้าตอนนั้นทำอย่างอื่น ตอนนี้คงเป็นอีกแบบแล้ว',
        example: 'If I had slept earlier last night, I wouldn’t feel so tired now.',
        exampleTranslation: 'ถ้าเมื่อคืนฉันนอนเร็วกว่านี้ ตอนนี้ฉันคงไม่รู้สึกง่วงขนาดนี้',
      },
      {
        categoryBadge: 'Wish / If only',
        colorTheme: 'purple',
        signal: 'wish + V.2 (ตอนนี้) | wish + had + V.3 (เสียดายอดีต)',
        ruleOrMeaning: 'ปรารถนาสิ่งที่ตรงข้ามความจริง',
        example: 'I wish I had practiced speaking more before the interview.',
        exampleTranslation: 'ฉันเสียดายที่ไม่ได้ฝึกพูดให้มากกว่านี้ก่อนสัมภาษณ์',
      },
    ],
    spotDifferences: [
      {
        topic: 'Type 3 ล้วน vs Mixed Conditional',
        summary: 'ดูคำบอกเวลา now/today ในฝั่งผลลัพธ์',
        correct: 'If she had taken that job, she would live in London now.',
        wrong: 'If she had taken that job, she would have lived in London now.',
      },
    ],
    examScanSteps: [
      'เช็กฝั่ง If ก่อนว่าเป็น had + V.3 (อดีต) หรือไม่',
      'จากนั้นเช็กท้ายประโยคฝั่งผล: มี now/today → would + V.1 | ไม่มี (อดีตทั้งคู่) → would have + V.3',
    ],
    commonTrap: {
      trap: '❌ I wish I can speak Japanese fluently now.',
      howToFix: '✅ หลัง wish ต้องถอย Tense 1 ขั้น → I wish I could speak Japanese fluently now.',
    },
    teacherScript: 'ย้ำตัวชี้วัดสุดง่ายของ Mixed Conditional: เห็น “last year / yesterday” ฝั่ง If คู่กับ “now / today” ฝั่งผล = had V.3 คู่ would V.1!',
  },
  205: {
    slideTitle: '2. แยก Past Modals ให้คม: สันนิษฐานอดีต vs ตำหนิ/เสียดายอดีต',
    keyFormula: 'มั่นใจว่าเกิดแน่: must have V.3 | ไม่น่าเป็นไปได้: can’t/couldn’t have V.3 | อาจจะ: might/may have V.3 | ควรทำแต่ไม่ได้ทำ: should have V.3',
    bulletPoints: [
      '【จุดหลอกระดับ B2】 ปฏิเสธของ must have + V.3 คือ **can’t have + V.3** (ไม่ใช่ mustn’t have!)',
      '【should have V.3 vs shouldn’t have V.3】 ใช้แสดงความเสียดายหรือวิจารณ์การตัดสินใจในอดีต (เช่น You should have backed up your files.)',
    ],
    signalTable: [
      {
        categoryBadge: 'สันนิษฐาน 95% vs 0%',
        colorTheme: 'blue',
        signal: 'must have V.3 (ต้อง...แน่) ≠ can’t have V.3 (ไม่มีทาง...)',
        ruleOrMeaning: 'วิเคราะห์จากหลักฐานที่เห็นในปัจจุบันถึงเหตุการณ์อดีต',
        example: 'The ground is wet; it must have rained. / He can’t have taken the car—the keys are here.',
        exampleTranslation: 'พื้นเปียก ฝนต้องตกแน่ๆ / เขาไม่มีทางเอารถไปได้—กุญแจยังอยู่นี่',
      },
      {
        categoryBadge: 'เสียดาย / ไม่จำเป็น',
        colorTheme: 'rose',
        signal: 'should have V.3 (น่าจะทำ) | needn’t have V.3 (ทำไปแล้วทั้งที่ไม่จำเป็น)',
        ruleOrMeaning: 'สะท้อนย้อนหลังถึงการกระทำในอดีต',
        example: 'You needn’t have bought umbrellas; the hotel provides them free.',
        exampleTranslation: 'เธอไม่จำเป็นต้องซื้อร่มมาเลย (แต่ซื้อไปแล้ว) โรงแรมมีให้ฟรี',
      },
    ],
    spotDifferences: [
      {
        topic: 'mustn’t have (ผิด!) vs can’t have (ถูก!)',
        summary: 'คาดคะเนอดีตว่าเป็นไปไม่ได้ ใช้ can’t have + V.3',
        correct: 'She can’t have forgotten the meeting; she reminded us an hour ago.',
        wrong: 'She mustn’t have forgotten the meeting.',
      },
    ],
    examScanSteps: [
      'ดูหลักฐานในประโยค: ชัวร์ว่าใช่ (must have), ชัวร์ว่าไม่ใช่ (can’t have), ไม่แน่ใจ (might have), เสียดาย/ตำหนิ (should have)',
      'เช็กว่ากริยาหลัง have เป็น V.3 ครบถ้วนหรือไม่',
    ],
    commonTrap: {
      trap: '❌ He should studied harder for the test.',
      howToFix: '✅ เสียดายเรื่องในอดีตต้องมี have คั่น → He should have studied harder.',
    },
    teacherScript: 'เล่นเกมนักสืบ 1 นาที: "ห้องเรียนไฟเปิดอยู่ กระดานมีโจทย์เขียนไว้ แต่ไม่มีใครอยู่" ให้เด็กสันนิษฐานด้วย must have / might have / can’t have',
  },
  206: {
    slideTitle: '2. Reporting Passive & Causative (have/get something done) ในงานข่าวและวิชาการ',
    keyFormula: 'It is believed/reported that + S + V  ↔  S + is/are believed + to V.1 (ปัจจุบัน) / to have V.3 (อดีต) | have/get + สิ่งของ + V.3',
    bulletPoints: [
      '【Reporting Passive สไตล์ข่าว B2】 แปลงจาก “It is thought that he invented it.” → “He is thought to have invented it.” (ใช้อดีต = to have + V.3)',
      '【Causative (จ้างให้คนอื่นทำ)】 “I had my laptop repaired.” = ให้ช่างซ่อม (ไม่ได้ซ่อมเอง!) — เช็กว่ากรรมเป็น “สิ่งของ” ตามด้วย V.3 เสมอ',
    ],
    signalTable: [
      {
        categoryBadge: 'Reporting Passive',
        colorTheme: 'blue',
        signal: 'S + is/are said / believed / estimated + to V.1 / to have V.3',
        ruleOrMeaning: 'กล่าวกันว่า / เชื่อกันว่า (ภาษาข่าวและวิชาการ)',
        example: 'The ancient city is believed to have been founded in 1350.',
        exampleTranslation: 'เชื่อกันว่าเมืองโบราณแห่งนี้ถูกก่อตั้งขึ้นในปี 1350',
      },
      {
        categoryBadge: 'Causative',
        colorTheme: 'emerald',
        signal: 'have / get + สิ่งของ + V.3 (ให้คนอื่นทำให้)',
        ruleOrMeaning: 'เทียบกับ have + คน + V.1 (ให้คนทำ)',
        example: 'She got her eyes tested yesterday. / She had a mechanic check the brakes.',
        exampleTranslation: 'เธอไปตรวจสายตามาเมื่อวาน / เธอให้ช่างตรวจเบรก',
      },
    ],
    spotDifferences: [
      {
        topic: 'have + คน + V.1 vs have + สิ่งของ + V.3',
        summary: 'ดูคำหลัง have: ถ้าเป็นคนใช้ V.1 ถ้าเป็นสิ่งของใช้ V.3',
        correct: 'I had my hair cut. / I had the barber cut my hair.',
        wrong: 'I had my hair cutting.',
      },
    ],
    examScanSteps: [
      'หลัง have / get: ถ้ากรรมเป็นสิ่งของ (car, hair, phone, tooth) → เลือก V.3 ทันที',
      'หลัง is believed / is reported: เหตุการณ์ปัจจุบันใช้ to V.1 | เหตุการณ์เกิดไปแล้วในอดีตใช้ to have V.3',
    ],
    commonTrap: {
      trap: '❌ I cut my hair at the salon yesterday. (ความหมายเหมือนตัดเอง!)',
      howToFix: '✅ ถ้าให้ช่างตัดให้ ต้องพูดว่า I had my hair cut at the salon yesterday.',
    },
    teacherScript: 'เทียบสองประโยคให้เด็กขำแล้วจำแม่น: "I cut my hair." (ถือกรรไกรตัดเอง!) vs "I had my hair cut." (ไปร้านให้ช่างตัด!)',
  },
  207: {
    slideTitle: '2. ย่อประโยคแบบ B2 ด้วย Participle Clauses & แก้ Dangling Modifiers',
    keyFormula: 'Active (ประธานทำเอง): V-ing ... , S + V | Passive (ประธานถูกทำ): V.3 ... , S + V | Having + V.3 (ทำเสร็จก่อนแล้วค่อย...)',
    bulletPoints: [
      '【กฎทองลดรูป (Reduced Clauses)】 ประธานของส่วนหน้า (V-ing / V.3) ต้องเป็น **คนเดียวกับประธานหลังคอมม่า** เสมอ มิฉะนั้นจะเกิด Dangling Modifier ที่ผิดความหมาย!',
      '【Non-defining Relative Clause】 มีคอมม่าคั่น (, which / , who) ห้ามใช้ that แทน และห้ามละสรรพนามเชื่อมออกเด็ดขาด',
    ],
    signalTable: [
      {
        categoryBadge: 'Active vs Passive',
        colorTheme: 'purple',
        signal: 'Walking into the room, she... (ทำเอง) | Built in 1920, the bridge... (ถูกทำ)',
        ruleOrMeaning: 'เช็กประธานหลังคอมม่าว่าทำกริยาหน้าเองหรือถูกทำ',
        example: 'Exhausted by the long climb, the hikers rested by the stream.',
        exampleTranslation: 'ด้วยความเหนื่อยล้าจากการปีนเขาอันยาวนาน นักเดินป่าจึงพักริมลำธาร',
      },
      {
        categoryBadge: 'Having + V.3',
        colorTheme: 'amber',
        signal: 'Having + V.3 , S + V.2',
        ruleOrMeaning: 'ทำสิ่งแรกเสร็จเรียบร้อยก่อนแล้วจึงทำสิ่งถัดไป',
        example: 'Having checked all the data, the team published the findings.',
        exampleTranslation: 'หลังจากตรวจสอบข้อมูลทั้งหมดแล้ว ทีมวิจัยจึงตีพิมพ์ผลการค้นพบ',
      },
    ],
    spotDifferences: [
      {
        topic: 'Dangling Modifier (ประธานไม่ตรงกัน)',
        summary: 'ประธานหลังคอมม่าต้องเป็นผู้ทำกริยา V-ing หน้าประโยค',
        correct: 'Walking to school, I saw a stray puppy.',
        wrong: 'Walking to school, a stray puppy appeared. (ลูกหมาไม่ได้เดินไปโรงเรียน!)',
      },
    ],
    examScanSteps: [
      'มองข้ามคอมม่าไปดู “ประธานของประโยคหลัก” ทันที',
      'ถามว่าประธานนั้น “ทำเอง” (เลือก V-ing / Having V.3) หรือ “ถูกกระทำ” (เลือก V.3)',
    ],
    commonTrap: {
      trap: '❌ Bangkok, that is the capital of Thailand, is vibrant.',
      howToFix: '✅ หลังคอมม่า (Non-defining) ห้ามใช้ that! → Bangkok, which is the capital of Thailand, is vibrant.',
    },
    teacherScript: 'วาดลูกศรจากช่องว่างหน้าคอมม่าพุ่งไปชี้ประธานหลังคอมม่าเสมอ — นี่คือวิธีทำข้อสอบ Participle Clause ที่เร็วและแม่นที่สุด',
  },
  208: {
    slideTitle: '2. เน้นใจความให้ทรงพลัง: Negative Inversion & Cleft Sentences ในการเขียน B2',
    keyFormula: 'Negative Adv + กริยาช่วย (do/did/had/have/can) + S + V | It is/was + [ส่วนที่เน้น] + that/who ... | What + S + V + is ...',
    bulletPoints: [
      '【Inversion ที่ออกสอบบ่อยที่สุด】 Never have I seen..., Not only did he win..., Rarely do students..., Little did they know..., Only after + (เหตุการณ์) + did + S + V',
      '【Cleft Sentences เน้นจุดโฟกัส】 "It was consistent practice that improved her score." / "What matters most is clarity."',
    ],
    signalTable: [
      {
        categoryBadge: 'Not only ... but also',
        colorTheme: 'rose',
        signal: 'Not only + กริยาช่วย + S + V, but S also ...',
        ruleOrMeaning: 'เมื่อเอา Not only ขึ้นต้นประโยค ต้องกลับรูปเป็นกริยาช่วย + ประธาน',
        example: 'Not only did she master grammar, but she also spoke fluently.',
        exampleTranslation: 'ไม่เพียงแต่เธอจะเก่งไวยากรณ์ แต่เธอยังพูดได้อย่างคล่องแคล่วด้วย',
      },
      {
        categoryBadge: 'Only after / Only when',
        colorTheme: 'blue',
        signal: 'Only after + [ส่วนขยาย] + กริยาช่วย + S + V (กลับรูปที่ประโยคหลัก!)',
        ruleOrMeaning: 'ระวัง! กลับรูปตรงอนุประโยคหลัก ไม่ใช่ตรงหลัง Only after',
        example: 'Only after the rain stopped did the match resume.',
        exampleTranslation: 'ต่อเมื่อฝนหยุดตกแล้วเท่านั้น การแข่งขันจึงกลับมาเริ่มต่อ',
      },
    ],
    spotDifferences: [
      {
        topic: 'ตำแหน่งการกลับรูปหลัง Only when / Only after',
        summary: 'กลับรูป (did + S + V) ที่ประโยคหลัก ไม่ใช่ประโยคย่อย',
        correct: 'Only when I read the rubric did I understand the goal.',
        wrong: 'Only when did I read the rubric I understood the goal.',
      },
    ],
    examScanSteps: [
      'เห็นคำเชิงลบขึ้นต้นประโยค (Never, Rarely, Seldom, Not only, Little, Hardly, No sooner) → หาโครงสร้าง [กริยาช่วย + ประธาน + กริยาแท้]',
      'เช็กคู่คำ: No sooner ... THAN | Hardly / Scarcely ... WHEN',
    ],
    commonTrap: {
      trap: '❌ Hardly had we arrived than it began to rain.',
      howToFix: '✅ Hardly / Scarcely คู่ WHEN | No sooner คู่ THAN → Hardly had we arrived when...',
    },
    teacherScript: 'ให้เด็กอัปเกรดประโยคธรรมดา 1 ข้อ ("I have never seen such teamwork.") เป็น Inversion ระดับ B2 ("Never have I seen such teamwork!")',
  },
  209: {
    slideTitle: '2. อ่านวิพากษ์ระดับ B2: จับ Tone / Bias & สังเคราะห์ข้าม 2 บทความ',
    keyFormula: 'Tone (น้ำเสียง): Objective / Cautious / Skeptical / Enthusiastic | Synthesis: จุดร่วม (Agree) + จุดต่าง (Contrast) + ช่องว่างหลักฐาน',
    bulletPoints: [
      '【จับน้ำเสียงจากคำเลือกใช้ (Word Choice)】 “claims / allegedly / questionable” = สงสัย (Skeptical) | “data indicates / appears to” = เป็นกลางเชิงวิชาการ (Objective/Cautious)',
      '【เทคนิคทำข้อสอบ Dual-Passage Synthesis】 อ่าน Passage A หา Thesis → อ่าน Passage B หาจุดที่ “เห็นด้วยบางส่วน” หรือ “โต้แย้ง” → ระวังช้อยส์ที่ใช้คำสุดโต่ง (always, completely, only)',
    ],
    signalTable: [
      {
        categoryBadge: 'Fact vs Opinion',
        colorTheme: 'blue',
        signal: 'ตัวเลข/วันที่/ผลตรวจ (Fact) ≠ should / clearly / unfair (Opinion)',
        ruleOrMeaning: 'แยกข้อเท็จจริงที่พิสูจน์ได้ออกจากทัศนะของผู้เขียน',
        example: 'Survey data shows 68% use apps (Fact), yet screens harm focus (Opinion).',
        exampleTranslation: 'ผลสำรวจชี้ว่า 68% ใช้แอป (ข้อเท็จจริง) แต่หน้าจอทำลายสมาธิ (ความเห็น)',
      },
      {
        categoryBadge: 'Skeptical vs Objective',
        colorTheme: 'emerald',
        signal: 'supposedly / overly optimistic (Skeptical) | balanced evidence (Objective)',
        ruleOrMeaning: 'เลือกคำอธิบาย Attitude/Tone ให้ตรงหลักฐานในเรื่อง',
        example: 'The author remains cautiously optimistic about AI tutors.',
        exampleTranslation: 'ผู้เขียนมีมุมมองเชิงบวกอย่างระมัดระวังต่อติวเตอร์ AI',
      },
    ],
    spotDifferences: [
      {
        topic: 'ตัวเลือกสุดโต่ง (Extreme Distractors) ในข้อสอบ B2 Reading',
        summary: 'ผู้เขียนระดับ B2 มักมีมุมมองสมดุล ไม่ตัดสินแบบ 100%',
        correct: 'The author suggests AI may assist teachers under clear rules.',
        wrong: 'The author believes AI will completely replace all schools immediately.',
      },
    ],
    examScanSteps: [
      'ขีดเส้นใต้คำบอกจุดยืนผู้เขียน (however, yet, arguably, notably, surprisingly)',
      'ตัดช้อยส์ที่มีคำเหมาสุดโต่ง (all, never, completely, proves beyond doubt) ถ้าบทความไม่ได้พูดแรงขนาดนั้น',
    ],
    commonTrap: {
      trap: '❌ ตอบตามความรู้เดิมของตัวเองแทนที่จะอ้างอิงหลักฐานในบทความ',
      howToFix: '✅ ทุกคำตอบใน B2 Reading ต้องชี้บรรทัดอ้างอิงจาก Passage A หรือ B ได้จริง',
    },
    teacherScript: 'ชวนเด็กเปิด Reading Studio ชุด B2 Dual-Passage (read-b2-2) แล้วช่วยกันวงคำแสดงน้ำเสียงของผู้เขียนทั้งสองฝั่ง',
  },
  210: {
    slideTitle: '2. ยกระดับย่อหน้าจาก B1 → B2 ด้วย PEEL, Hedging & Paraphrasing',
    keyFormula: 'PEEL: Point (ประเด็น) → Evidence/Explanation → Example/Concession → Link | เปลี่ยนคำย่อ/คำเหมาเป็น Formal + Hedging',
    bulletPoints: [
      '【สูตรแปลงภาษาพูดเป็น B2 Formal】 don’t → do not | kids → children/adolescents | a lot of → considerable / numerous | always → tend to / frequently',
      '【3 เทคนิค Paraphrase ไม่คัดลอกโจทย์】 1) เปลี่ยนคำพ้องความหมาย (important → crucial) 2) สลับ Active ↔ Passive 3) เปลี่ยนชนิดคำ (educate → education)',
    ],
    signalTable: [
      {
        categoryBadge: 'Upgrade to B2',
        colorTheme: 'emerald',
        signal: "Kids don't always sleep enough → Adolescents often fail to obtain sufficient sleep.",
        ruleOrMeaning: 'ตัดคำย่อ + แทนคำภาษาพูดด้วย Academic Vocabulary + ใส่ Hedging',
        example: 'Research suggests that limited sleep may impair classroom concentration.',
        exampleTranslation: 'งานวิจัยชี้ว่าการนอนไม่เพียงพออาจบั่นทอนสมาธิในห้องเรียน',
      },
      {
        categoryBadge: 'Concession + Rebuttal',
        colorTheme: 'purple',
        signal: 'While it is true that [อีกฝั่ง], [จุดยืนเรา] appears to...',
        ruleOrMeaning: 'ยอมรับเหตุผลอีกฝั่งก่อนหักล้างอย่างมีเหตุผล',
        example: 'While online courses offer flexibility, face-to-face mentoring remains vital.',
        exampleTranslation: 'แม้คอร์สออนไลน์จะยืดหยุ่น แต่การดูแลแบบตัวต่อตัวยังคงจำเป็นอย่างยิ่ง',
      },
    ],
    spotDifferences: [
      {
        topic: 'งานเขียนเหมารวม (Overgeneralization) vs B2 Hedging',
        summary: 'หลีกเลี่ยง always / proves / 100% ในเรียงความวิชาการ',
        correct: 'Excessive screen time tends to reduce deep reading habits.',
        wrong: 'Screens always destroy every student’s brain 100%.',
      },
    ],
    examScanSteps: [
      'ก่อนส่งงานเขียน B2 เช็ก 4 จุด: 1) มีคำย่อ don’t/can’t ไหม 2) มีคำเชื่อมระดับ B2 อย่างน้อย 2 คำไหม 3) มี Hedging อย่างน้อย 2 จุดไหม 4) ครบจำนวนคำขั้นต่ำไหม',
    ],
    commonTrap: {
      trap: '❌ คัดลอกคำจากโจทย์มาวางตรงๆ ใน Topic Sentence โดยไม่ Paraphrase',
      howToFix: '✅ เปลี่ยนโครงสร้างและคำศัพท์อย่างน้อย 2 จุดในประโยคเปิดประเด็น',
    },
    teacherScript: 'ให้นักเรียนนำประโยคที่เขียนไปทดลองตรวจใน Writing Studio (`/challenge/writing`) เพื่อดูรายงาน Thai L1 Checker & B2 Hedging แบบเรียลไทม์',
  },
};
