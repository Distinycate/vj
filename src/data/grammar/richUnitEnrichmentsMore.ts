// ADDITIONAL RICH PEDAGOGICAL ENRICHMENTS FOR CORE UNITS (LEVELS 2–5)
// ขยายเนื้อหาและตัวอย่างให้ครบทุกเสาหลักสำคัญตั้งแต่ ม.1 → ม.ปลาย / B2

import type { RichUnitEnrichmentPack } from './richUnitEnrichments.ts';

export const RICH_UNIT_ENRICHMENTS_MORE: Record<number, RichUnitEnrichmentPack> = {
  // ─── ระดับ 2 • บทที่ 2.3 (Unit 12): คำสรรพนามครบทุกตำแหน่ง ───
  12: {
    slide1ThaiContrastIntro:
      'ภาษาไทยใช้คำว่า "ฉัน / เขา / เธอ / พวกเขา" หน้าตาเดิมได้ทุกที่ในประโยค ไม่ว่าจะอยู่หน้าหรือหลังกริยา แต่ภาษาอังกฤษเปลี่ยนหน้าตาคำสรรพนามตาม "ตำแหน่งและหน้าที่" เช่น อยู่หน้ากริยาใช้ he แต่ย้ายไปหลังกริยาต้องเปลี่ยนเป็น him ถ้าแสดงเจ้าของหน้าคำนามใช้ his ถ้าทำด้วยตัวเองใช้ himself การเข้าใจตำแหน่งทั้ง 5 ช่องจะทำให้แต่งประโยคไม่เพี้ยนทันที',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'ใช้คำสรรพนามช่องประธาน (I / she / they) วางหลังกริยาหรือหลังคำบุพบท',
        wrongLiteral: 'My teacher praised I and gave a book to she.',
        correctEnglish: 'My teacher praised me and gave a book to her.',
        explanation: 'หลังคำกริยา (praised) และหลังคำบุพบท (to, for, with, about) ต้องเปลี่ยนเป็นช่องกรรม (me, him, her, us, them) เสมอ',
      },
      {
        thaiHabit: 'ใช้ mine / yours / hers แล้วใส่คำนามตามหลังอีก',
        wrongLiteral: 'That is mine notebook and this is yours pen.',
        correctEnglish: 'That is my notebook (หรือ That notebook is mine), and this is your pen.',
        explanation: 'มีคำนามตามหลังใช้ my / your / her / their | ไม่มีคำนามตามหลัง (ยืนเดี่ยว) จึงใช้ mine / yours / hers / theirs',
      },
      {
        thaiHabit: 'ใช้ hisself หรือ theirselves ซึ่งไม่มีในภาษาอังกฤษ',
        wrongLiteral: 'He repaired the bike by hisself. / They cooked by theirselves.',
        correctEnglish: 'He repaired the bike by himself. / They cooked by themselves.',
        explanation: 'รูปทำด้วยตัวเองของ he คือ himself และของ they คือ themselves (เปลี่ยนเป็นช่องกรรม him/them + self/selves)',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างการใช้คำสรรพนามทั้ง 5 ตำแหน่งในชีวิตจริง',
    gradedExamplesFormula: 'หน้ากริยา (ผู้ทำ): I/he/she/we/they | หลังกริยา/บุพบท (ผู้รับ): me/him/her/us/them | หน้าคำนาม (เจ้าของ): my/his/her/our/their | ยืนเดี่ยว: mine/his/hers/ours/theirs | ทำเอง: myself/himself/themselves',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'I like Nida because she always helps me with math.',
        translation: 'ฉันชอบนิดาเพราะเธอมักช่วยฉันเรื่องคณิตศาสตร์เสมอ',
        note: 'ระดับพื้นฐาน: I/she เป็นผู้ทำ (หน้ากริยา) ส่วน me เป็นผู้รับ (หลัง helps)',
      },
      {
        level: 'basic',
        sentence: 'This is my lunchbox, and the blue one on the desk is yours.',
        translation: 'นี่คือกล่องข้าวของฉัน ส่วนใบสีฟ้าบนโต๊ะเป็นของเธอ',
        note: 'ระดับพื้นฐาน: my + lunchbox (มีคำนามตาม) เทียบกับ yours (ยืนเดี่ยวไม่ต้องมีคำนาม)',
      },
      {
        level: 'intermediate',
        sentence: 'Our group designed this poster by ourselves without copying anyone.',
        translation: 'กลุ่มของเราออกแบบโปสเตอร์นี้ด้วยตัวเองโดยไม่ได้ลอกใครเลย',
        note: 'ระดับกลาง: Our + group (เจ้าของ) และ by ourselves (ทำเอง — พหูพจน์ลงท้าย -selves)',
      },
      {
        level: 'intermediate',
        sentence: 'Between you and me, the new lessons are much easier to follow.',
        translation: 'พูดกันแค่ระหว่างเธอกับฉันนะ บทเรียนใหม่ๆ อ่านตามง่ายขึ้นเยอะเลย',
        note: 'ระดับกลาง: หลังคำบุพบท Between ต้องใช้ช่องกรรมคือ me (ห้ามเขียน Between you and I!)',
      },
      {
        level: 'applied',
        sentence: 'The students taught themselves how to build a solar fan and proudly presented their work to us.',
        translation: 'นักเรียนเรียนรู้ด้วยตนเองในการสร้างพัดลมพลังงานแสงอาทิตย์และนำเสนอผลงานของพวกเขาให้พวกเราดูอย่างภูมิใจ',
        note: 'ระดับประยุกต์: ใช้ครบ 3 ตำแหน่งในประโยคเดียว (themselves / their / us)',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)',
    workedExamplesFormula: 'เช็กตำแหน่งช่องว่าง 2 วินาที: อยู่หน้ากริยา (ผู้ทำ) / อยู่หลังกริยาหรือบุพบท (ผู้รับ) / มีคำนามตามหลังไหม (เจ้าของ)',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: เลือกระหว่าง I กับ me เมื่อมีสองคนคู่กัน',
        thaiPrompt: 'โจทย์: "The coach selected Somchai and ______ (I / me) for the school team."',
        steps: [
          'ขั้นที่ 1 — ลองใช้เทคนิค "ตัดชื่อเพื่อนออกชั่วคราว": เหลือ "The coach selected ______."',
          'ขั้นที่ 2 — ช่องว่างอยู่หลังกริยา selected (เป็นผู้ถูกเลือก = กรรม) จึงต้องใช้ me (ไม่ใช่ I)',
          'ขั้นที่ 3 — ใส่ชื่อเพื่อนกลับเข้าไป: The coach selected Somchai and me for the school team.',
        ],
        finalAnswer: 'The coach selected Somchai and me for the school team.',
        takeaway: 'เจอ "ชื่อคน + and + ___" ให้ลองตัดชื่อเพื่อนออกในใจ จะเห็นทันทีว่าต้องใช้ I (ประธาน) หรือ me (กรรม)!',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: แยก its (ของมัน) ออกจาก it’s (มันคือ)',
        thaiPrompt: 'โจทย์: "The puppy wagged ______ (its / it’s) tail because ______ (its / it’s) happy."',
        steps: [
          'ขั้นที่ 1 — ช่องแรกตามด้วยคำนาม tail (หางของมัน) → แสดงความเป็นเจ้าของใช้ its (ไม่มีเครื่องหมายอะพอสทรอฟี!)',
          'ขั้นที่ 2 — ช่องที่สองแปลว่า "มันมีความสุข (it is happy)" → ใช้รูปย่อ it’s',
        ],
        finalAnswer: 'The puppy wagged its tail because it’s happy.',
        takeaway: 'it’s = it is / it has | its (ไม่มีขีดบน) = ของมัน (เหมือน his / her)',
      },
    ],
    commonTrap: {
      trap: 'เขียน "Between you and I" หรือ "Its a sunny day"',
      howToFix: 'จำ 2 ข้อ: หลังคำบุพบท (to, for, with, between) ใช้ช่องกรรมเสมอ (between you and me) และ its ไม่มีขีดบนแปลว่า "ของมัน" ส่วน it’s แปลว่า "มันคือ"',
    },
    teacherScript:
      'สอนเทคนิค "เอามือปิดชื่อเพื่อน" เวลาเจอ "My friend and I/me" เด็กจะไม่โดนหลอกอีกตลอดชีวิต!',
  },

  // ─── ระดับ 2 • บทที่ 2.6 (Unit 1): คำถาม WH และกริยาช่วย Be / Do / Have ───
  1: {
    slide1ThaiContrastIntro:
      'ภาษาไทยตั้งคำถามง่ายมาก แค่เติมคำว่า "ไหม / อะไร / ที่ไหน / เมื่อไร" ไว้ท้ายประโยคโดยไม่ต้องสลับลำดับคำ (เช่น "คุณชอบเรียนภาษาอังกฤษไหม?") แต่ภาษาอังกฤษจะย้ายคำถาม (Who, What, Where, When, Why, How) ไปไว้ "หน้าสุดของประโยค" แล้วตามด้วยกริยาช่วย (do/does/did หรือ is/am/are) ก่อนถึงประธานเสมอ',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'แปลตรงตัวจาก "คุณอาศัยอยู่ที่ไหน?" โดยไม่ใส่ do/does หน้าประธาน',
        wrongLiteral: 'Where you live? / What she wants?',
        correctEnglish: 'Where do you live? / What does she want?',
        explanation: 'คำถามที่มีกริยาแท้ (live, want, go, study) ต้องดึงกริยาช่วย do / does / did มาวางหน้าประธานเสมอ',
      },
      {
        thaiHabit: 'สับสนระหว่าง Who’s (ใครคือ) กับ Whose (ของใคร)',
        wrongLiteral: 'Who’s backpack is this?',
        correctEnglish: 'Whose backpack is this? (คำตอบ: It is Ploy’s.)',
        explanation: 'ถ้ามีคำนามตามหลังทันทีเพื่อถามเจ้าของ ต้องใช้ Whose (ของใคร) ส่วน Who’s ย่อมาจาก Who is (ใครคือ)',
      },
      {
        thaiHabit: 'ใช้ How many กับคำนามนับไม่ได้ หรือถามราคาด้วย How many',
        wrongLiteral: 'How many is this notebook? / How many money do you have?',
        correctEnglish: 'How much is this notebook? / How much money do you have?',
        explanation: 'ถามราคาและนามนับไม่ได้ใช้ How much | ถามจำนวนของที่นับได้เป็นชิ้น/คน (เติม -s) ใช้ How many',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างการตั้งคำถามและตอบกลับในชีวิตจริง (ง่าย → ประยุกต์)',
    gradedExamplesFormula: 'สูตรตั้งคำถามมาตรฐาน: [คำถาม WH] + [กริยาช่วย: do/does/did หรือ is/am/are/can] + [ประธาน] + [กริยาแท้รูปเดิม]?',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'Where do you usually study after school? — At the school library.',
        translation: 'ปกติคุณอ่านหนังสือที่ไหนหลังเลิกเรียน? — ที่ห้องสมุดโรงเรียน',
        note: 'ระดับพื้นฐาน: Where ถามสถานที่ + do + you + study',
      },
      {
        level: 'basic',
        sentence: 'How much is this bowl of boat noodles? — It is 45 baht.',
        translation: 'ก๋วยเตี๋ยวเรือชามนี้ราคาเท่าไรครับ? — 45 บาทครับ',
        note: 'ระดับพื้นฐาน: ถามราคาใช้ How much is...?',
      },
      {
        level: 'intermediate',
        sentence: 'How often does your class practice speaking English? — Three times a week.',
        translation: 'ห้องของคุณฝึกพูดภาษาอังกฤษบ่อยแค่ไหน? — สัปดาห์ละสามครั้ง',
        note: 'ระดับกลาง: คำตอบบอกความถี่ (Three times a week) จับคู่กับ How often เสมอ',
      },
      {
        level: 'intermediate',
        sentence: 'Whose science notebook did the teacher find on the bench? — It belongs to Ton.',
        translation: 'สมุดวิทยาศาสตร์ของใครที่คุณครูเจอวางอยู่บนม้านั่ง? — ของต้นครับ',
        note: 'ระดับกลาง: Whose + คำนาม (science notebook) + did + ประธาน + กริยาช่องที่ 1 รูปเดิม (find)',
      },
      {
        level: 'applied',
        sentence: 'Why did the principal extend library hours? — To give students a quiet place to read before exams.',
        translation: 'ทำไมผู้อำนวยการถึงขยายเวลาเปิดห้องสมุด? — เพื่อให้นักเรียนมีที่เงียบๆ อ่านหนังสือก่อนสอบ',
        note: 'ระดับประยุกต์: คำตอบที่ขึ้นต้นด้วย Because... หรือ To + กริยาช่องที่ 1 รูปเดิม (เพื่อ...) จับคู่กับคำถาม Why เสมอ',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: จับคู่คำถามกับคำตอบใน 5 วินาที)',
    workedExamplesFormula: 'อ่าน "ประโยคคำตอบ" ก่อนเสมอ → ดูว่าตอบเป็น คน / สถานที่ / เวลา / ราคา / ความถี่ / เจ้าของ / เหตุผล → เลือกคำถามตรงตัว',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: จับคู่คำถาม WH จากประโยคคำตอบ',
        thaiPrompt: 'โจทย์: A: "______ does it take to travel from Chiang Mai to Lamphun?"  B: "About forty minutes by car."',
        steps: [
          'ขั้นที่ 1 — ข้ามไปอ่านคำตอบของ B ก่อนทันที: "About forty minutes" (บอกระยะเวลาที่ใช้)',
          'ขั้นที่ 2 — เทียบคู่คำถามเวลา: ถามกี่โมงใช้ What time | ถามระยะเวลานานแค่ไหนใช้ How long',
          'ขั้นที่ 3 — เลือก How long ทันที!',
        ],
        finalAnswer: 'How long does it take to travel from Chiang Mai to Lamphun?',
        takeaway: 'คำตอบเป็นระยะเวลา (40 minutes / 2 hours / 3 days) → ถามด้วย How long เสมอ!',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: แยกคำถามแบบมีคำกริยาแท้ vs มี is/am/are',
        thaiPrompt: 'โจทย์: แต่งคำถามว่า "ทำไมเธอถึงดูเหนื่อย?" กับ "ทำไมเธอถึงตื่นเช้า?"',
        steps: [
          'ขั้นที่ 1 — "เธอเหนื่อย" (She is tired) มี is อยู่แล้ว → ยก is มาหน้า she: Why is she tired?',
          'ขั้นที่ 2 — "เธอตื่นเช้า" (She wakes up early) มีกริยาแท้ wakes up → ดึง does มาช่วยและถอด -s ออก: Why does she wake up early?',
        ],
        finalAnswer: 'Why is she tired? / Why does she wake up early?',
        takeaway: 'มี is/am/are อยู่แล้วให้สลับขึ้นหน้าเลย | มีกริยาการกระทำให้ดึง do/does/did มาช่วย!',
      },
    ],
    commonTrap: {
      trap: 'ใส่กริยาช่วยซ้ำกับ is/am/are เช่น "Where does she is?" หรือลืมกริยาช่วยใน "What you want?"',
      howToFix: 'เช็ก 1 วินาที: ถ้ามีกริยาการกระทำใช้ do/does/did (What do you want?) ถ้าบอกสภาพ/สถานที่ใช้ is/am/are (Where is she?) ห้ามเอามาซ้อนกัน!',
    },
    teacherScript:
      'เล่นเกม "ครูพูดคำตอบ นักเรียนยิงคำถาม WH" เช่น ครูพูด "40 baht!" → ทั้งห้องตอบ "How much!" / ครูพูด "Twice a week!" → "How often!" / ครูพูด "Because I was sick!" → "Why!"',
  },

  // ─── ระดับ 3 • บทที่ 3.1 (Unit 317): โครงสร้างประโยคด้วยสี (5 รูปแบบประโยค) ───
  317: {
    slide1ThaiContrastIntro:
      'นักเรียนไทยหลายคนท่องคำศัพท์ได้หลายร้อยคำ แต่พอต้องแต่งประโยคเองหรืออ่านบทความยาวๆ กลับไม่รู้จะเอาคำไหนวางตรงไหน บทเรียนนี้ช่วยให้คุณมองประโยคภาษาอังกฤษเหมือน "ตัวต่อเลโก้ 6 สี" โดยเริ่มจากกลุ่มคำนาม (คำนำหน้านาม + คำขยาย + คำนามหลักขวาสุด) แล้วต่อเข้ากับ 5 โครงสร้างประโยคหลักที่ครอบคลุมประโยคภาษาอังกฤษเกือบ 100%',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'วางคำขยายลักษณะและสถานที่ปนกันแบบไทย เช่น "ฉันเรียนอย่างตั้งใจทุกวันที่ห้องสมุด"',
        wrongLiteral: 'I study every day in the library hard.',
        correctEnglish: 'I study hard in the library every day.',
        explanation: 'ท้ายประโยคภาษาอังกฤษเรียงตามธรรมชาติ: ทำอย่างไร (hard) → ที่ไหน (in the library) → เมื่อไร (every day) — สถานที่มาก่อนเวลาเสมอ!',
      },
      {
        thaiHabit: 'แทรกคำขยายอาการคั่นกลางระหว่างกริยากับกรรม',
        wrongLiteral: 'She speaks fluently English.',
        correctEnglish: 'She speaks English fluently.',
        explanation: 'ห้ามแยกกริยากับกรรมออกจากกัน! ให้วางกรรม (English) ชิดกริยา (speaks) แล้วค่อยวางคำขยาย (fluently) ไว้ด้านหลัง',
      },
      {
        thaiHabit: 'ใช้คำกริยาวิเศษณ์ (-ly) หลังคำว่า make / keep / look / feel',
        wrongLiteral: 'Clear diagrams make grammar easily.',
        correctEnglish: 'Clear diagrams make grammar easy.',
        explanation: 'หลัง make + กรรม (ทำให้กรรมมีสภาพเป็นอย่างไร) และหลังกริยาเชื่อม (feel, look, smell) ต้องใช้คำคุณศัพท์ (easy) ไม่ใช่ -ly',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่าง 5 รูปแบบประโยคหลักในชีวิตจริง (เห็นครบทุกโครงสร้าง)',
    gradedExamplesFormula: '5 โครงสร้างแม่แบบ: (1) ประธาน+กริยาจบในตัว  (2) ประธาน+กริยา+กรรม  (3) ประธาน+กริยาเชื่อม+คำบอกสภาพ  (4) ประธาน+กริยา+ผู้รับ(คน)+สิ่งของ  (5) ประธาน+กริยา+กรรม+สภาพของกรรม',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'The tired baby sleeps peacefully.',
        translation: 'ทารกที่เหนื่อยนอนหลับอย่างสงบ',
        note: 'แบบที่ 1 (ประธาน + กริยาจบในตัว): sleeps ไม่ต้องมีกรรมมารับ มีแค่คำขยาย peacefully',
      },
      {
        level: 'basic',
        sentence: 'Every student reads an English story.',
        translation: 'นักเรียนทุกคนอ่านนิทานภาษาอังกฤษหนึ่งเรื่อง',
        note: 'แบบที่ 2 (ประธาน + กริยา + กรรม): reads ต้องการกรรมมารับว่า "อ่านอะไร?" → an English story',
      },
      {
        level: 'basic',
        sentence: 'Our new library feels calm and comfortable.',
        translation: 'ห้องสมุดใหม่ของเรารู้สึกสงบและสบาย',
        note: 'แบบที่ 3 (ประธาน + กริยาเชื่อม + คำบอกสภาพ): feels เป็นกริยาเชื่อม ตามด้วยคำคุณศัพท์ calm and comfortable',
      },
      {
        level: 'intermediate',
        sentence: 'The teacher gave every student a clear study guide.',
        translation: 'คุณครูให้คู่มือเรียนที่ชัดเจนแก่นักเรียนทุกคน',
        note: 'แบบที่ 4 (กรรม 2 ตัว — คนขึ้นก่อนสิ่งของ): gave + ผู้รับ (every student) + สิ่งของ (a clear study guide)',
      },
      {
        level: 'applied',
        sentence: 'Color-coded examples make long English sentences easy to understand at school every day.',
        translation: 'ตัวอย่างแบบแบ่งสีทำให้ประโยคภาษาอังกฤษยาวๆ เข้าใจง่ายที่โรงเรียนทุกวัน',
        note: 'แบบที่ 5 (ทำให้กรรมมีสภาพเป็นอย่างไร) + ส่วนขยาย สถานที่ (at school) ก่อน เวลา (every day)',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: ต่อประโยคจาก 2 คำเป็นประโยคสมบูรณ์)',
    workedExamplesFormula: 'วิธีขยายประโยคแบบขั้นบันได: แกนหลัก 2 คำ → เติมคำขยายกลุ่มนาม → เติมกรรม/สภาพ → เติม อย่างไร + ที่ไหน + เมื่อไร',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: ขยายประโยคสั้น "Students practice." ให้สมบูรณ์และชัดเจน',
        thaiPrompt: 'โจทย์: ต่อประโยคจาก 2 คำให้กลายเป็นประโยคบรรยายภาพที่ชัดเจนขึ้น 3 ขั้น',
        steps: [
          'ขั้นที่ 1 (เติมคำนำหน้านาม + คำขยาย): The diligent M.2 students practice...',
          'ขั้นที่ 2 (เติมกรรม): ...practice English speaking...',
          'ขั้นที่ 3 (เติม อย่างไร → ที่ไหน → เมื่อไร): ...confidently in the language lab every afternoon.',
        ],
        finalAnswer: 'The diligent M.2 students practice English speaking confidently in the language lab every afternoon.',
        takeaway: 'ประโยคยาวแค่ไหนก็เกิดจากการต่อบล็อกทีละส่วนตามลำดับที่ตายตัว ไม่ต้องเดา!',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: สลับตำแหน่งกรรม 2 ตัว (คน vs สิ่งของ)',
        thaiPrompt: 'โจทย์: เขียนประโยค "แม่ซื้อกระเป๋าใบใหม่ให้ฉัน" ได้ 2 แบบอย่างไร?',
        steps: [
          'ขั้นที่ 1 (เอา "คน" ขึ้นก่อน ไม่ต้องมี for): My mother bought me a new bag.',
          'ขั้นที่ 2 (เอา "สิ่งของ" ขึ้นก่อน ต้องใส่ for หน้าคน): My mother bought a new bag for me.',
          'ขั้นที่ 3 — จำคู่บุพบทง่ายๆ: give/send/show/tell ใช้ to | buy/make/cook/get ใช้ for',
        ],
        finalAnswer: 'My mother bought me a new bag. = My mother bought a new bag for me.',
        takeaway: 'เอาคนขึ้นก่อนไม่ต้องมี to/for แต่ถ้าเอาสิ่งของขึ้นก่อนต้องใส่ to หรือ for หน้าคนเสมอ',
      },
    ],
    commonTrap: {
      trap: 'ใส่ to หน้าคนทั้งที่วางคนไว้หน้าสิ่งของแล้ว เช่น "She gave to me a pencil."',
      howToFix: 'วางคนไว้ติดกริยาได้เลยไม่ต้องมี to (She gave me a pencil.) หรือย้ายคนไปไว้ท้ายประโยคแล้วค่อยใส่ to (She gave a pencil to me.)',
    },
    teacherScript:
      'ให้นักเรียนลองเริ่มจากประโยค 2 คำ ("Cats sleep." / "Students read.") แล้วแข่งกันขยายเพิ่มทีละก้อนสีจนยาว 12 คำโดยไม่ผิดลำดับ!',
  },

  // ─── ระดับ 3 • บทที่ 3.5 (Unit 308): Future Forms (will vs be going to) ───
  308: {
    slide1ThaiContrastIntro:
      'ภาษาไทยมีคำว่า "จะ" เพียงคำเดียวใช้กับอนาคตทุกแบบ แต่ภาษาอังกฤษแยก "เจตนาและความแน่นอน" ออกเป็น 3 รูปแบบชัดเจน คือ (1) will = เพิ่งตัดสินใจเดี๋ยวนั้น/สัญญา/เดาจากความเห็น, (2) be going to = วางแผนไว้ล่วงหน้าแล้ว หรือมีหลักฐานชัดตรงหน้า, และ (3) is/am/are + กริยาเติม -ing = นัดหมายลงตารางเวลาชัดเจนแน่นอนแล้ว',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'ใช้ will กับทุกประโยคอนาคต แม้จะมีหลักฐานตรงหน้าหรือวางแผนไว้แล้ว',
        wrongLiteral: 'Look at those black clouds! It will rain. (ฟังดูเป็นแค่ความเห็น ไม่ใช่หลักฐานตรงหน้า)',
        correctEnglish: 'Look at those black clouds! It is going to rain soon.',
        explanation: 'เมื่อมีหลักฐานชัดเจนตรงหน้า (เมฆดำเต็มฟ้า) หรือตั้งใจวางแผนไว้แล้ว เจ้าของภาษาใช้ is/am/are going to + กริยาช่องที่ 1 รูปเดิม',
      },
      {
        thaiHabit: 'ใส่ will หลังคำเชื่อมเวลาในอนาคต (when, before, after, as soon as, until)',
        wrongLiteral: 'I will call you when I will arrive at the airport.',
        correctEnglish: 'I will call you when I arrive at the airport.',
        explanation: 'กฎเหล็กออกสอบทุกปี! หลัง when / before / after / as soon as / until ห้ามใส่ will ให้ใช้ Present Simple (arrive) แทน!',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างแยกความต่าง 3 รูปแบบอนาคตในชีวิตจริง',
    gradedExamplesFormula: 'ตัดสินใจเดี๋ยวนั้น/สัญญา = will | แผนที่วางไว้/หลักฐานตรงหน้า = be going to | นัดหมายลงปฏิทินเป๊ะ = is/am/are + กริยาเติม -ing',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'The bag looks heavy! Wait—I will help you carry it.',
        translation: 'กระเป๋าดูหนักมาก! เดี๋ยวฉันช่วยถือให้นะ',
        note: 'ตัดสินใจเสนอช่วยเดี๋ยวนั้นตอนพูด (ไม่ได้วางแผนมาก่อน) → ใช้ will',
      },
      {
        level: 'basic',
        sentence: 'Next semester, I am going to read one English story every week.',
        translation: 'เทอมหน้าฉันตั้งใจวางแผนไว้แล้วว่าจะอ่านนิทานภาษาอังกฤษสัปดาห์ละหนึ่งเรื่อง',
        note: 'เป็นความตั้งใจและแผนการที่คิดไว้ล่วงหน้าแล้ว → ใช้ am going to',
      },
      {
        level: 'intermediate',
        sentence: 'I am meeting my dentist at 4:00 p.m. tomorrow, so I cannot join practice.',
        translation: 'พรุ่งนี้ตอนสี่โมงเย็นฉันมีนัดหมอฟันเรียบร้อยแล้ว เลยไปซ้อมด้วยไม่ได้',
        note: 'นัดหมายลงวันเวลาไว้แน่นอนกับอีกฝ่ายแล้ว → ใช้ Present Continuous (am meeting)',
      },
      {
        level: 'applied',
        sentence: 'As soon as the rain stops, we will walk to the bus stop together.',
        translation: 'ทันทีที่ฝนหยุดตก พวกเราจะเดินไปป้ายรถเมล์ด้วยกัน',
        note: 'หลัง As soon as ห้ามใส่ will! ใช้ stops (Present Simple) แล้วค่อยใส่ will ในประโยคหลัก',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)',
    workedExamplesFormula: 'ถาม 2 ข้อ: (1) อยู่หลังคำเชื่อมเวลา when/before/as soon as ไหม? ถ้าใช่ห้ามใส่ will! → (2) ตัดสินใจสดๆ หรือวางแผน/มีหลักฐานแล้ว?',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: เลือก will หรือ is going to จากสถานการณ์',
        thaiPrompt: 'โจทย์: A: "We are out of milk."  B: "Really? I ______ (go) buy some right now."',
        steps: [
          'ขั้นที่ 1 — ดูคำอุทาน "Really?" (จริงเหรอ?) แสดงว่า B เพิ่งรู้เดี๋ยวนั้นเลย ไม่ได้วางแผนไว้ก่อน',
          'ขั้นที่ 2 — การตัดสินใจสดๆ ขณะพูดใช้ will + กริยาช่องที่ 1 รูปเดิม',
        ],
        finalAnswer: 'Really? I will (I’ll) go buy some right now.',
        takeaway: 'เพิ่งรู้และเพิ่งตัดสินใจสดๆ → will เสมอ!',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: หลบกับดักคำเชื่อมเวลา (as soon as / until)',
        thaiPrompt: 'โจทย์: "Please stay here until the teacher ______ (return / will return)."',
        steps: [
          'ขั้นที่ 1 — เห็นคำเชื่อมเวลา "until" นำหน้าช่องว่าง → ห้ามใส่ will เด็ดขาด!',
          'ขั้นที่ 2 — ใช้ Present Simple แทน และประธาน the teacher เป็นเอกพจน์ → เติม -s เป็น returns',
        ],
        finalAnswer: 'Please stay here until the teacher returns.',
        takeaway: 'หลัง when / until / before / after / as soon as ใช้ Present Simple แทนอนาคตเสมอ',
      },
    ],
    commonTrap: {
      trap: 'เขียน "going to" แล้วลืม Verb to be ข้างหน้า เช่น "I going to visit Phuket."',
      howToFix: 'be going to ต้องมี is / am / are ข้างหน้าเสมอ (I am going to visit / She is going to visit / They are going to visit)',
    },
    teacherScript:
      'เล่นบทบาทสมมติ 2 สถานการณ์: เพื่อนทำปากกาตก ("I’ll pick it up!" — ตัดสินใจสด) vs โชว์ตั๋วรถไฟที่ซื้อไว้แล้ว ("I’m going to Chiang Mai this Friday!" — วางแผน/จองแล้ว)',
  },

  // ─── ระดับ 4 • บทที่ 4.1 (Unit 318): ประโยคความรวม & ความซ้อน ───
  318: {
    slide1ThaiContrastIntro:
      'เมื่อก้าวขึ้นระดับกลาง–สูง (B1 ขึ้นไป) บทความและข้อสอบจะเต็มไปด้วยประโยคยาว 20–35 คำที่เอา 2–3 ประโยคมารวมกัน สาเหตุที่คนไทยอ่านแล้วหลงทางคือพยายามแปลทีละคำจากซ้ายไปขวา วิธีที่ถูกต้องคือ **"มองหาคำเชื่อมและวงเล็บตัดอนุประโยคขยายออกก่อน"** แล้วแกนหลัก ประธาน + กริยาแท้ จะโผล่ออกมาชัดใน 5 วินาที',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'เอาประโยคสมบูรณ์ 2 ประโยคมาคั่นด้วยลูกน้ำ (,) เปล่าๆ โดยไม่มีคำเชื่อม (Comma Splice)',
        wrongLiteral: 'The exam was long, everyone finished on time.',
        correctEnglish: 'The exam was long, yet everyone finished on time. (หรือ Although the exam was long, everyone finished on time.)',
        explanation: 'ลูกน้ำตัวเดียวไม่มีแรงพอจะเชื่อม 2 ประโยคเข้าด้วยกัน ต้องใส่คำเชื่อม (and, but, so, yet) หรือเปลี่ยนเป็นเครื่องหมายมหัพภาค (.)',
      },
      {
        thaiHabit: 'ใช้คำถามอ้อม (Noun Clause) แล้วเผลอสลับกริยาช่วยเหมือนคำถามตรง',
        wrongLiteral: 'Can you tell me where does the bus stop?',
        correctEnglish: 'Can you tell me where the bus stops?',
        explanation: 'ในคำถามอ้อมที่ฝังเป็นส่วนหนึ่งของประโยคใหญ่ ให้เรียงแบบประโยคบอกเล่าเสมอ: คำเชื่อม + ประธาน + กริยา (where the bus stops)',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างประโยคความรวมและความซ้อนทั้ง 3 ชนิด (อ่านยาวๆ ให้ทะลุ)',
    gradedExamplesFormula: 'จำนวนคำเชื่อมที่ต้องมี = (จำนวนกริยาแท้ทั้งหมด − 1) เสมอ | เห็น [who/which/that...] แทรกหลังประธาน ให้ใส่วงเล็บตัดออกเพื่อหากริยาหลัก',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'The sky turned dark, so we quickly brought the laundry inside.',
        translation: 'ท้องฟ้าเริ่มมืดครึ้ม ดังนั้นพวกเราจึงรีบเก็บผ้าเข้ามาข้างใน',
        note: 'ประโยคความรวม (Compound): เชื่อม 2 ประโยคเท่าเทียมกันด้วย , so',
      },
      {
        level: 'intermediate',
        sentence: 'Because the instructions were explained step by step, every student completed the task confidently.',
        translation: 'เพราะว่าคำสั่งถูกอธิบายทีละขั้น นักเรียนทุกคนจึงทำงานเสร็จอย่างมั่นใจ',
        note: 'อนุประโยคบอกเหตุ (Adverb Clause): ขึ้นต้นประโยคต้องมีลูกน้ำคั่น และห้ามใส่ so ซ้ำด้านหลัง',
      },
      {
        level: 'intermediate',
        sentence: 'The students [who read ten minutes before bed] expand their vocabulary much faster.',
        translation: 'นักเรียน [ผู้ซึ่งอ่านหนังสือสิบนาทีก่อนนอน] ขยายคลังคำศัพท์ของตัวเองได้เร็วกว่ามาก',
        note: 'อนุประโยคขยายคำนามแทรกกลาง (Relative Clause): ตัดวงเล็บออกจะเห็นแกนหลักทันที: The students expand...',
      },
      {
        level: 'applied',
        sentence: '[What you practice consistently every day] shapes how confidently you communicate in the future.',
        translation: '[สิ่งที่คุณฝึกฝนอย่างสม่ำเสมอทุกวัน] หล่อหลอมว่าคุณจะสื่อสารได้อย่างมั่นใจแค่ไหนในอนาคต',
        note: 'อนุประโยคทำหน้าที่คำนาม (Noun Clause): ก้อน What ทั้งก้อนเป็นประธานเอกพจน์ จึงเติม -s ที่ shapes และท้ายประโยคใช้ how confidently you communicate เรียงแบบบอกเล่า',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: ผ่าประโยคยาวไม่ให้หลงทาง)',
    workedExamplesFormula: '3 ก้าวผ่าประโยคยาว: 1) ขีดเส้นใต้กริยาแท้ทั้งหมด → 2) ใส่วงเล็บครอบส่วนขยาย [who/which/that/prep...] → 3) อ่านแกนหลักที่เหลือ',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: หาประธานและกริยาหลักในประโยคที่มีอนุประโยคแทรกกลาง',
        thaiPrompt: 'โจทย์: "The scholarship [that the alumni funded for rural schools] ______ (support / supports) twenty students each year."',
        steps: [
          'ขั้นที่ 1 — เจอส่วนขยายที่ขึ้นต้นด้วย that: [that the alumni funded for rural schools] → ใส่วงเล็บตัดออกในใจ',
          'ขั้นที่ 2 — ดูคำที่เหลือ: "The scholarship ______ twenty students each year."',
          'ขั้นที่ 3 — ประธานตัวจริงคือ The scholarship (ทุน 1 ทุน = เอกพจน์ ไม่ใช่ schools!) → เติม -s เป็น supports',
        ],
        finalAnswer: 'The scholarship that the alumni funded for rural schools supports twenty students each year.',
        takeaway: 'อย่าดูคำนามตัวสุดท้ายหน้าช่องว่าง! ให้ตัดส่วนขยาย [who/which/that/of/in/for...] ออกก่อนทุกครั้ง',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: แก้ประโยคคำถามอ้อม (Noun Clause)',
        thaiPrompt: 'โจทย์: แก้ประโยค "I don’t know what time does the train leave."',
        steps: [
          'ขั้นที่ 1 — ประโยคหลักคือ "I don’t know..." (เป็นประโยคบอกเล่า/ปฏิเสธ ไม่ใช่คำถามตรง)',
          'ขั้นที่ 2 — ตัดกริยาช่วย does ออกจากท่อนหลัง แล้วเรียง ประธาน + กริยา ตามปกติ',
          'ขั้นที่ 3 — พอตัด does ออกแล้ว ประธาน the train เป็นเอกพจน์ จึงคืน -s กลับที่ leave → leaves',
        ],
        finalAnswer: 'I don’t know what time the train leaves.',
        takeaway: 'คำถามที่ฝังอยู่หลัง I know / I wonder / Could you tell me ต้องเรียง ประธาน + กริยา เสมอ!',
      },
    ],
    commonTrap: {
      trap: 'เขียนประโยคมีกริยาแท้ 2 ตัวแต่ไม่มีคำเชื่อมเลย หรือใช้ Because คู่ so ในประโยคเดียว',
      howToFix: 'นับจำนวนกริยาแท้ทุกครั้ง: มีกริยาแท้ 2 ตัว ต้องมีคำเชื่อม 1 ตัวเท่านั้น (พอดีเป๊ะ ไม่ขาดและไม่เกิน!)',
    },
    teacherScript:
      'ให้นักเรียนใช้ปากกาไฮไลต์ขีดวงเล็บครอบอนุประโยคขยายในบทความข่าวสั้น 1 ย่อหน้า จะพบว่าประโยคยาวๆ แท้จริงแล้วอ่านเข้าใจง่ายมาก',
  },

  // ─── ระดับ 5 • บทที่ 5.2 (Unit 313): แผนที่ 12 กาลฉบับสมบูรณ์ ───
  313: {
    slide1ThaiContrastIntro:
      'ผู้เรียนจำนวนมากท่อง 12 Tenses แยกเป็น 12 สูตรแล้วจำสลับกันหมด แต่ในความจริง 12 Tenses คือระบบตรรกะที่งดงามและเรียบง่ายมาก: แค่จับคู่ "3 ช่วงเวลา (Present / Past / Future)" กับ "4 ลักษณะการกระทำ (Simple / Continuous / Perfect / Perfect Continuous)" บทนี้รวบยอดทั้ง 12 กาลให้เห็นภาพเชื่อมโยงเป็นแผนที่เดียวพร้อม 6 คู่เปรียบเทียบที่ออกสอบบ่อยที่สุด',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'สับสนระหว่าง Present Perfect (ผลลัพธ์) กับ Present Perfect Continuous (ความต่อเนื่องยาวนาน)',
        wrongLiteral: 'I have been reading three books today. (เน้นจำนวนเล่มที่จบแล้ว ไม่ควรใช้ -ing)',
        correctEnglish: 'I have read three books today. (เน้นผลลัพธ์) vs I have been reading all afternoon. (เน้นระยะเวลาต่อเนื่อง)',
        explanation: 'ถามว่า "ทำได้กี่ชิ้น/กี่ครั้งแล้ว" ใช้ have/has + กริยาช่องที่ 3 | ถามว่า "ทำต่อเนื่องมานานแค่ไหนแล้ว (จนเหนื่อย)" ใช้ have/has + been + กริยาเติม -ing',
      },
      {
        thaiHabit: 'ใช้ Past Simple ทั้งสองฝั่งแม้ต้องการย้ำว่าเหตุการณ์หนึ่งเสร็จก่อนอีกเหตุการณ์ในอดีต',
        wrongLiteral: 'By the time the ambulance arrived, the rain already stopped.',
        correctEnglish: 'By the time the ambulance arrived, the rain had already stopped.',
        explanation: 'เหตุการณ์ที่เกิดและจบ "ก่อน" อีกเหตุการณ์ในอดีต (อดีตของอดีต) ใช้ Past Perfect (had + กริยาช่องที่ 3)',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างเปรียบเทียบกาลระดับสูง (Past Perfect / Future Continuous / Future Perfect)',
    gradedExamplesFormula: 'กำลังทำ = Verb to be + กริยาเติม -ing | เสร็จสมบูรณ์เชื่อมเวลา = Verb to have + กริยาช่องที่ 3 | ทำต่อเนื่องยาวนาน = Verb to have + been + กริยาเติม -ing',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'At 9:00 a.m. tomorrow, our class will be taking the mock exam.',
        translation: 'พรุ่งนี้ตอนเก้าโมงเช้าเป๊ะ ห้องของเราจะกำลังนั่งทำข้อสอบจำลองอยู่',
        note: 'Future Continuous (will be + กริยาเติม -ing): เจาะจงจุดเวลาเป๊ะในอนาคตว่ากำลังทำอะไรอยู่',
      },
      {
        level: 'intermediate',
        sentence: 'By next Friday, we will have completed all ten lessons in Stage 5.',
        translation: 'ภายในวันศุกร์หน้า พวกเราจะเรียนจบครบทั้งสิบบทในระดับที่ 5 เรียบร้อยแล้ว',
        note: 'Future Perfect (will have + กริยาช่องที่ 3): สัญญาณชัดเจนคือคำว่า By + เส้นตายในอนาคต',
      },
      {
        level: 'intermediate',
        sentence: 'She was exhausted because she had been rehearsing her speech for three hours before the contest began.',
        translation: 'เธอเหนื่อยล้ามากเพราะเธอฝึกซ้อมสุนทรพจน์ต่อเนื่องมาสามชั่วโมงแล้วก่อนการแข่งขันจะเริ่ม',
        note: 'Past Perfect Continuous (had been + กริยาเติม -ing): ทำต่อเนื่องยาวนานก่อนจุดตัดในอดีต',
      },
      {
        level: 'applied',
        sentence: 'By the time he graduates next year, he will have been studying English for twelve years.',
        translation: 'กว่าเขาจะเรียนจบในปีหน้า เขาจะได้เรียนภาษาอังกฤษต่อเนื่องมาครบสิบสองปีพอดี',
        note: 'Future Perfect Continuous (will have been + กริยาเติม -ing): เน้นระยะเวลาสะสมต่อเนื่องจนถึงจุดหมายในอนาคต',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: ถอดรหัสโจทย์ Tense ระดับ B2)',
    workedExamplesFormula: '3 คำถามสแกนโจทย์: 1) เวลาอยู่ช่วงไหน (อดีต/ปัจจุบัน/อนาคต)? → 2) มีคำบอกเส้นตาย "by..." หรือ "for + ระยะเวลา" ไหม? → 3) ประธานทำเองหรือถูกทำ?',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: แยก Future Continuous ออกจาก Future Perfect',
        thaiPrompt: 'โจทย์: "By 8:00 p.m. tonight, I ______ (finish) my essay, whereas at 6:00 p.m. I ______ (still / write) it."',
        steps: [
          'ขั้นที่ 1 — ช่องแรกมีคำว่า "By 8:00 p.m." (ภายใน/ก่อนสองทุ่ม = เส้นตายที่งานจะเสร็จแล้ว) → ใช้ Future Perfect: will have finished',
          'ขั้นที่ 2 — ช่องที่สองมีคำว่า "at 6:00 p.m." + "still" (ณ หกโมงเย็นเป๊ะ จะยังกำลังเขียนอยู่) → ใช้ Future Continuous: will still be writing',
        ],
        finalAnswer: 'By 8:00 p.m. tonight, I will have finished my essay, whereas at 6:00 p.m. I will still be writing it.',
        takeaway: 'At + เวลาอนาคต = จะกำลังทำ (will be + -ing) | By + เส้นตายอนาคต = จะทำเสร็จแล้ว (will have + ช่อง 3)',
      },
    ],
    commonTrap: {
      trap: 'ใส่ Future Tense หลังคำว่า By the time เช่น "By the time he will arrive, we will have finished."',
      howToFix: 'หลัง By the time (เมื่อพูดถึงอนาคต) ห้ามใส่ will! ใช้ Present Simple แทน: "By the time he arrives, we will have finished."',
    },
    teacherScript:
      'วาดตาราง 3 แถว (Present/Past/Future) × 4 คอลัมน์ (Simple/Cont/Perf/Perf Cont) แล้วใช้ประโยคเดียว "I study English." ผันให้ครบทั้ง 12 ช่อง นักเรียนจะเห็นตรรกะทั้งระบบภายใน 5 นาที',
  },
};
