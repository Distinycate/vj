// BOOK-END GRAMMAR BIBLE CHAPTERS:
// 1) Chapter #1 (ระดับ 1): คัมภีร์ตัวอักษร A–Z, สระสั้น–ยาว, Magic E และการผสมเสียงอ่านคำ (Pre-A1)
// 2) Chapter #25 (ระดับ 7): คัมภีร์ CEFR C2 Proficiency — โครงสร้างย่อสัมบูรณ์, Lexico-Grammar, น้ำเสียงขั้นสูง & CPE Blueprint

import type { QuickGrammarCheatSheet } from './cheatSheetTypes.ts';

export const ALPHABET_PHONICS_BIBLE_SHEET: QuickGrammarCheatSheet = {
  id: 'alphabet-phonics-decoding',
  category: 'foundation',
  masteryStage: 1,
  masteryStageLabel: 'ระดับที่ 1 • ก้าวแรก A–Z & เสียง (Pre-A1)',
  title: 'ตัวอักษร A–Z, สระสั้น–ยาว, กฎ Magic E และพยัญชนะคู่ (คู่มืออ่านออกเสียงจากศูนย์)',
  shortTitle: 'ตัวอักษร A–Z & โฟนิกส์ (เริ่มจากศูนย์)',
  icon: '🔤',
  badge: 'ระดับที่ 1 เริ่มจากศูนย์ • Pre-A1',
  plainThaiIntro:
    'บทแรกสุดสำหรับผู้ที่อยากเริ่มปูพื้นฐานภาษาอังกฤษใหม่ทั้งหมดตั้งแต่นับหนึ่ง: รู้จักตัวอักษร 26 ตัว แยกความต่างระหว่าง "ชื่อตัวอักษร (ไว้สะกด)" กับ "เสียงอ่านจริง (ไว้ผสมคำ)" และจำกฎ Magic E + สระคู่ + พยัญชนะคู่ เพื่อให้เห็นคำใหม่แล้วอ่านออกเสียงเองได้ทันที',
  summaryFormula:
    '• 26 ตัวอักษร = พยัญชนะ 21 ตัว + สระ 5 ตัว (A, E, I, O, U)\n• สระสั้น (พยัญชนะ+สระ+พยัญชนะ): cap, pet, bit, hop, cut\n• กฎ Magic E (มีตัว e ปิดท้าย): ตัว e เงียบเสียง แต่สระหน้าเปลี่ยนเป็นเสียงยาวตามชื่อตัวอักษร (cape, bite, hope, cute)\n• พยัญชนะคู่สร้างเสียงใหม่: sh (ช.ลากลม) • ch (ช.สั้น) • th (แลบลิ้นแตะฟันบน) • ph (ฟ.) • ng (ง.)',
  memoryTip:
    'แยก b กับ d ไม่ให้สลับด้วยคำว่า "bed" (หัวเตียง b – ปลายเตียง d) และจำกลุ่มตัวอักษรเงียบ 3 ชุด: kn- ตัด k (know), wr- ตัด w (write), -mb ตัด b (climb)!',
  thaiContrastBox: [
    {
      thaiThinking: 'จำแต่ชื่อตัวอักษร (เอ บี ซี ดี) แล้วเอาไปผสมคำอ่านเองไม่ได้',
      englishLogic: 'เวลาอ่านคำต้องใช้ "เสียงโฟนิกส์" (แอะ เบอะ เคอะ เดอะ) เช่น c-a-t = เคอะ-แอะ-เทอะ = แค็ท',
      example: 'A big red cat sat on a clean mat.',
      translation: 'แมวสีแดงตัวใหญ่ตัวหนึ่งนั่งอยู่บนเสื่อที่สะอาด',
    },
    {
      thaiThinking: 'ออกเสียงตัว V เป็น ว.แหวน และไม่ปล่อยลมท้ายคำแบบภาษาไทย',
      englishLogic: 'V ใช้ฟันบนแตะริมฝีปากล่างพร้อมสั่นคอ และต้องปล่อยลมท้ายคำเบาๆ เพื่อแยกความหมายคำ (nice / nine / night)',
      example: 'Five friendly volunteers visited our village last Friday.',
      translation: 'อาสาสมัครที่เป็นมิตรห้าคนมาเยี่ยมหมู่บ้านของเราเมื่อวันศุกร์ที่แล้ว',
    },
  ],
  relatedUnitNumber: 501,
  sections: [
    {
      heading: '1. ตัวอักษร A–Z ทั้ง 26 ตัว และกฎการใช้ตัวพิมพ์ใหญ่ 4 จุด',
      color: 'blue',
      description: 'ตัวพิมพ์ใหญ่ใช้ขึ้นต้นประโยค, คำว่า I (ฉัน), ชื่อเฉพาะของคน/เมือง/ประเทศ/ภาษา และวัน–เดือน',
      rows: [
        {
          label: 'ตารางเทียบตัวอักษร 26 ตัวกับเสียงอ่านจริง',
          rule: '• A–G: Aa (แอะ), Bb (เบอะ), Cc (เคอะ/ซ), Dd (เดอะ), Ee (เอะ), Ff (เฟอะ), Gg (เกอะ)\n• H–N: Hh (เฮอะ), Ii (อิ), Jj (เจอะ), Kk (เคอะ), Ll (เลอะ), Mm (เมอะ), Nn (เนอะ)\n• O–T: Oo (เอาะ), Pp (เพอะ), Qq (เควอะ — คู่ u), Rr (เรอะ), Ss (เซอะ), Tt (เทอะ)\n• U–Z: Uu (อะ), Vv (ฟ.สั่นคอ), Ww (ว.), Xx (คส), Yy (ย./อี), Zz (ซ.สั่นคอ)',
          example: 'On Monday in May, I study English with Mali in Bangkok.',
          translation: 'ในวันจันทร์ของเดือนพฤษภาคม ฉันเรียนภาษาอังกฤษกับมะลิที่กรุงเทพฯ (ครบกฎตัวพิมพ์ใหญ่ทุกข้อ)',
        },
      ],
    },
    {
      heading: '2. สระสั้น vs Magic E, สระประสม และพยัญชนะคู่ (ถอดรหัสอ่านคำใหม่)',
      color: 'emerald',
      description: 'จำ 3 กุญแจนี้จะอ่านคำภาษาอังกฤษใหม่ๆ ได้เองมากกว่า 80%',
      rows: [
        {
          label: 'คู่เทียบสระสั้น (CVC) กับสระยาว (Magic E)',
          rule: '• a: cap (แค็พ) → cape (เคพ) | mad → made\n• i: bit (บิท) → bite (ไบท์) | kit → kite\n• o: hop (ฮอพ) → hope (โฮพ) | not → note\n• u: cut (คัท) → cute (คิวท์) | tub → tube',
          example: 'Mike likes to ride his white bike and write short notes.',
          translation: 'ไมค์ชอบปั่นจักรยานสีขาวของเขาและเขียนโน้ตสั้นๆ',
          extraExamples: [
            {
              sentence: 'The cute puppy can hop over the small tub.',
              translation: 'ลูกหมาตัวน่ารักสามารถกระโดดข้ามอ่างใบเล็กได้',
              note: 'เทียบ cute (Magic E) กับ hop / tub (สระเสียงสั้น)',
            },
          ],
        },
        {
          label: 'สระประสม 6 คู่ & พยัญชนะคู่ 5 ชุด + ตัวอักษรเงียบ',
          rule: '• สระประสม: ai/ay (เอ: rain, day) • ee/ea (อี: tree, tea) • oa (โอ: boat) • oo (อู/อุ: moon, book) • ou/ow (เอา: house) • oi/oy (ออย: boy)\n• พยัญชนะคู่: sh (ship) • ch (chair) • th (think/this) • ph (phone = ฟ.) • ng (sing)\n• ตัวเงียบ: kn- (know) • wr- (write) • -mb (climb) • -gh- (night)',
          example: 'I know how to write clean notes on my phone at night.',
          translation: 'ฉันรู้วิธีเขียนโน้ตสะอาดเรียบร้อยบนโทรศัพท์ในตอนกลางคืน',
        },
      ],
    },
  ],
  workedSteps: [
    {
      title: 'ถอดรหัสอ่านคำใหม่ "shine" โดยไม่ต้องเดา',
      question: 'คำว่า "shine" อ่านว่าอะไร?',
      steps: [
        '1. มองพยัญชนะคู่ต้นคำ: sh → เสียง ช.ช้างลากลม',
        '2. มองท้ายคำ: มี Magic E → ตัว e เงียบเสียง และตัว i ข้างหน้าออกเสียงยาว "ไอ"',
        '3. รวมกับตัวสะกด n: ช. + ไอ + น. = ไชน์ (shine = ส่องแสง)',
      ],
      answer: 'shine = /ʃaɪn/ (ไชน์ = ส่องแสง)',
    },
  ],
  examTraps: [
    {
      wrong: '❌ อ่านคำว่า know เป็น "เคอ-โน" และอ่าน write เป็น "เวอ-ไรท์"',
      right: '✅ know อ่าน "โน" (ตัดเสียง k) และ write อ่าน "ไรท์" (ตัดเสียง w)',
      why: 'กลุ่มตัวอักษรเงียบ kn- และ wr- ต้นคำจะไม่ออกเสียงพยัญชนะตัวแรกเสมอ',
    },
    {
      wrong: '❌ เขียน "i live in thailand and study english."',
      right: '✅ I live in Thailand and study English.',
      why: 'คำว่า I (ฉัน), ชื่อประเทศ และชื่อภาษาต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่เสมอ',
    },
  ],
};

export const C2_PROFICIENCY_BIBLE_SHEET: QuickGrammarCheatSheet = {
  id: 'c2-proficiency-mastery',
  category: 'c2_proficiency',
  masteryStage: 7,
  masteryStageLabel: 'ระดับที่ 7 • เชี่ยวชาญสูงสุด (CEFR C2)',
  title: 'คัมภีร์ CEFR C2 Proficiency (โครงสร้างย่อสัมบูรณ์, Lexico-Grammar, น้ำเสียงขั้นสูง & พิชิต CPE)',
  shortTitle: 'คัมภีร์ CEFR C2 Proficiency (สูงสุด)',
  icon: '👑',
  badge: 'ระดับที่ 7 สูงสุด • CEFR C2 / CPE / IELTS 8.5–9.0',
  plainThaiIntro:
    'บทสูงสุดของคัมภีร์ไวยากรณ์สำหรับผู้เตรียมสอบ CEFR C2 (Cambridge C2 Proficiency / IELTS 8.5–9.0): รวมโครงสร้างย่อความระดับวาทศิลป์ (Absolute Clauses, Locative Inversion, Fronted Concession), ศัพท์โครงสร้างบังคับ (Lexico-Grammar & กริยาวลี 3 คำ), เฉดน้ำเสียงกริยาช่วยขั้นสูง และหลักการทำข้อสอบ Key Word Transformation กับ Synthesis Essay',
  summaryFormula:
    '• ย่อความประธานต่างตัว (Absolute Clause): [ประธานอิสระ] + [-ing / กริยาช่อง 3], [ประโยคหลัก] (Weather permitting, / All things considered,)\n• ยอมรับขัดแย้งขั้นสูง: Much as + ประธาน + กริยา | กริยาช่อง 1 รูปเดิม + as + ประธาน + might | [คำนามไม่มี a/an] + though + ประธาน + be\n• ศัพท์บังคับบุพบท + -ing: tantamount to / averse to / conducive to / face up to + กริยาเติม -ing | devoid of | fraught with\n• น้ำเสียง C2: may well have (คงจะ...แน่ๆ) • You might have told me! (ตำหนิ) • if need be • suffice it to say • far be it from me',
  memoryTip:
    'จำ 3 จุดตัดคะแนนในสนามสอบ C2: 1) ยกคำนามขึ้นหน้า though/as ต้องตัด a/an ทิ้ง  2) to หลัง tantamount/averse/conducive/face up to เป็นบุพบทจึงตามด้วย -ing เสมอ  3) Key Word Transformation ห้ามเปลี่ยนรูปคำหลักเด็ดขาด!',
  thaiContrastBox: [
    {
      thaiThinking: 'แปล "You might have told me!" ว่า "เธออาจจะบอกฉันไปแล้ว"',
      englishLogic: 'ในระดับ C2 ประโยคนี้ใช้ "ตำหนิ/ตัดพ้อ" ว่า "เธอก็น่าจะบอกฉันสักหน่อยสิ!" ไม่ใช่การคาดเดา',
      example: 'You might have warned us that the venue had been relocated!',
      translation: 'เธอก็น่าจะเตือนพวกเราล่วงหน้าหน่อยสิว่าสถานที่จัดงานถูกย้ายไปแล้ว!',
    },
    {
      thaiThinking: 'เห็น to หลัง tantamount to / averse to แล้วตามด้วยกริยาช่องที่ 1 รูปเดิม',
      englishLogic: 'คำว่า to ในสำนวนเหล่านี้เป็นคำบุพบท จึงบังคับให้ตามด้วยคำนามหรือกริยาเติม -ing เสมอ',
      example: 'Skipping foundational phonics is tantamount to building without a blueprint.',
      translation: 'การข้ามโฟนิกส์พื้นฐานแทบจะเทียบเท่ากับการก่อสร้างโดยไม่มีพิมพ์เขียว',
    },
  ],
  relatedUnitNumber: 601,
  sections: [
    {
      heading: '1. ไวยากรณ์เชิงวาทศิลป์และกระชับความระดับ C2',
      color: 'purple',
      description: 'ย่อความให้แน่น คุมจังหวะข้อมูล (Information Flow) และสร้างน้ำหนักทางภาษา',
      rows: [
        {
          label: 'Absolute Clauses & Perfect Participle Passive',
          rule: '• Weather permitting / Time permitting / All things considered / That being said\n• Having been + กริยาช่องที่ 3 (ถูกกระทำเสร็จสมบูรณ์ก่อนเหตุการณ์หลัก)\n• [ประธานอิสระ] + having been + ช่อง 3, [ประโยคหลัก]',
          example: 'The funding having been secured, the researchers launched the nationwide trial.',
          translation: 'เมื่อได้รับเงินทุนเรียบร้อยแล้ว นักวิจัยจึงเริ่มการทดลองระดับประเทศ',
        },
        {
          label: 'Fronted Concession & Locative Inversion',
          rule: '• Much as + ประธาน + กริยาความเห็น (Much as I respect...)\n• กริยาช่อง 1 รูปเดิม + as + ประธาน + may/might (Try as she might...)\n• [คำนามตัด a/an] + though/as + ประธาน + be (Gifted writer though he is...)\n• Locative Inversion: [สถานที่] + กริยาแท้ + ประธานคำนาม (ห้ามใช้กับประธานสรรพนาม he/it!)',
          example: 'Beneath every fluent speech lies years of deliberate listening and reading.',
          translation: 'เบื้องหลังทุกสุนทรพจน์ที่ไหลลื่นซ่อนไว้ซึ่งการฝึกฟังและอ่านอย่างตั้งใจนานหลายปี',
        },
      ],
    },
    {
      heading: '2. ศัพท์โครงสร้าง (Lexico-Grammar), กริยาวลี 3 คำ & เฉดน้ำเสียง C2',
      color: 'blue',
      description: 'หัวใจหลักของ Cambridge C2 Use of English Parts 1–4 และ Writing/Speaking ระดับ C2',
      rows: [
        {
          label: 'คำคุณศัพท์บังคับบุพบท & กริยาวลี 3 คำที่ออกสอบ C2 ทุกปี',
          rule: '• + to (+ คำนาม / -ing): tantamount to, conducive to, amenable to, averse to\n• + of: devoid of | + with: fraught with\n• กริยาวลี 3 คำ: face up to (เผชิญความจริง), come down to (สรุปแล้วขึ้นอยู่กับ), live up to (สมความคาดหวัง), do away with (ยกเลิกทิ้ง), fall back on (พึ่งพาเป็นแผนสำรอง), catch up on (ตามเก็บงานค้าง)',
          example: 'Ultimately, C2 success comes down to doing away with guesswork and facing up to weak points.',
          translation: 'ท้ายที่สุดแล้ว ความสำเร็จระดับ C2 ขึ้นอยู่กับการเลิกเดาสุ่มและกล้าเผชิญหน้ากับจุดอ่อนของตัวเอง',
        },
        {
          label: 'เฉดกริยาช่วยขั้นสูง & สำนวน Subjunctive คงรูป',
          rule: '• may/might well (+ have + ช่อง 3) = มีความเป็นไปได้สูงมาก\n• could not have been unaware = ย่อมรู้ดีอยู่แล้วแน่นอน\n• You might have + ช่อง 3! = ตำหนิ/ตัดพ้อ\n• สำนวนคงรูป: If need be • Suffice it to say • Far be it from me to... • Be that as it may',
          example: 'Far be it from me to oversimplify exam prep; suffice it to say, steady daily exposure wins.',
          translation: 'ฉันไม่บังอาจทำให้การเตรียมสอบดูง่ายเกินจริงหรอกนะ กล่าวสั้นๆ เพียงว่าการสัมผัสภาษาสม่ำเสมอทุกวันคือผู้ชนะ',
        },
      ],
    },
  ],
  workedSteps: [
    {
      title: 'แก้โจทย์ Key Word Transformation (KEY WORD: ACCOUNT)',
      question: 'แปลง "You must never publish unverified student data." → "On ______ unverified student data."',
      steps: [
        '1. เห็นคำหลัก ACCOUNT คู่ความหมาย "must never" → ใช้สำนวน On no account',
        '2. On no account อยู่ต้นประโยคต้องสลับ กริยาช่วย + ประธาน → must you',
        '3. ประกอบครบและไม่เปลี่ยนรูปคำหลัก: "no account must you publish"',
      ],
      answer: 'On no account must you publish unverified student data.',
    },
  ],
  examTraps: [
    {
      wrong: '❌ A talented pianist though she is, she still practices scales daily.',
      right: '✅ Talented pianist though she is, she still practices scales daily.',
      why: 'เมื่อยกคำนามขึ้นหน้า though/as ต้องตัด a/an ออกเสมอ',
    },
    {
      wrong: '❌ Skipping review is tantamount to forget half the lessons.',
      right: '✅ Skipping review is tantamount to forgetting half the lessons.',
      why: 'to หลัง tantamount เป็นคำบุพบท ต้องตามด้วยกริยาเติม -ing (forgetting)',
    },
    {
      wrong: '❌ Into the hall walked he with great confidence.',
      right: '✅ Into the hall he walked. (หรือ Into the hall walked the keynote speaker.)',
      why: 'Locative Inversion สลับตำแหน่งกริยาแท้กับประธานได้เฉพาะเมื่อประธานเป็นคำนามเท่านั้น ห้ามใช้กับคำสรรพนามสั้นๆ',
    },
  ],
};
