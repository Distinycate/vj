// COMPREHENSIVE GRAMMAR BIBLE: PARTS OF SPEECH (คัมภีร์ชนิดของคำ 8 ชนิด ฉบับสมบูรณ์)
// ครอบคลุมทุกกลุ่มย่อย ตำแหน่งวางในประโยค หางคำ Suffixes สูตรสแกนข้อสอบ 5 วินาที และกับดักออกสอบจริง

import type { QuickGrammarCheatSheet } from './cheatSheetTypes.ts';

export const PARTS_OF_SPEECH_BIBLE_SHEET: QuickGrammarCheatSheet = {
  id: 'parts-of-speech',
  category: 'foundation',
  title: 'Parts of Speech ครบทั้ง 8 ชนิด (แยกกลุ่มย่อย + ตำแหน่ง + หางคำ Suffix + สูตรสแกนข้อสอบ)',
  shortTitle: 'Parts of Speech (8 ชนิด ฉบับเต็ม)',
  icon: '🧩',
  badge: 'หัวใจแกรมม่า • พื้นฐาน → ม.ปลาย',
  summaryFormula:
    '• 4 คำหลักสร้างความหมาย: Noun (นาม) • Verb (กริยา) • Adjective (คุณศัพท์ขยายนาม) • Adverb (วิเศษณ์ขยายกริยา/Adj/Adv)\n• 4 คำช่วยโครงสร้าง: Pronoun (แทนคำนาม) • Preposition (บุพบทบอกตำแหน่ง/เวลา) • Conjunction (สันธานเชื่อม) • Interjection (อุทาน)\n• สูตรทอง 1 ประโยคต้องมีอย่างน้อย: Subject (Noun/Pronoun) + Verb แท้',
  memoryTip:
    'สแกนหางคำ 3 วินาที: -tion/-sion/-ment/-ness/-ity = Noun  |  -ize/-ify/-ate = Verb  |  -ful/-less/-ous/-ive/-al/-able = Adjective  |  -ly = Adverb (ระวัง! friendly, lovely, lonely เป็น Adjective ไม่ใช่ Adverb!)',
  relatedUnitNumber: 104,
  sections: [
    // ═════════════════════════════════════════════════════════════════════════
    // 1. NOUN (คำนาม)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '1. Noun (คำนาม) — แบ่งเป็น 6 กลุ่มย่อย + 4 ตำแหน่งหลัก + หางคำ Suffixes',
      color: 'blue',
      description: 'คำที่ใช้เรียกชื่อ คน สัตว์ สิ่งของ สถานที่ ความรู้สึก และแนวคิด เป็นแกนหลักของประธานและกรรมในประโยค',
      rows: [
        {
          label: 'กลุ่มที่ 1–2 : คำนามทั่วไป (Common) vs คำนามชี้เฉพาะ (Proper)',
          rule: '• Common Noun (นามทั่วไป): ไม่ขึ้นต้นตัวพิมพ์ใหญ่ เช่น student, school, city, book\n• Proper Noun (นามชี้เฉพาะ): ชื่อเฉพาะของคน เมือง ประเทศ วัน เดือน ภาษา — ต้องขึ้นต้นตัวพิมพ์ใหญ่เสมอ เช่น Thailand, Bangkok, Monday, English',
          example: 'Every student in Bangkok learns English at school.',
          translation: 'นักเรียนทุกคนในกรุงเทพฯ เรียนภาษาอังกฤษที่โรงเรียน (student/school = Common, Bangkok/English = Proper)',
        },
        {
          label: 'กลุ่มที่ 3–4 : คำนามนับได้ (Countable) vs คำนามนับไม่ได้ (Uncountable)',
          rule: '• Countable Noun (นับได้): แยก 1 ชิ้น (a/an) หรือหลายชิ้น (-s/-es) ได้ เช่น an apple ➔ three apples, a child ➔ children\n• Uncountable Noun (นับไม่ได้): ห้ามใส่ a/an และห้ามเติม -s เด็ดขาด ใช้กริยาเอกพจน์เสมอ! เช่น advice, information, equipment, furniture, homework, news, money, knowledge, luggage',
          example: 'The teacher gave us useful advice and two practice books.',
          translation: 'คุณครูให้คำแนะนำที่มีประโยชน์ (นับไม่ได้ ห้ามเติม -s) และหนังสือฝึกหัด 2 เล่ม (นับได้)',
        },
        {
          label: 'กลุ่มที่ 5–6 : คำนามรวมหมู่ (Collective) vs คำนามนามธรรม (Abstract)',
          rule: '• Collective Noun (นามรวมหมู่): ชื่อกลุ่ม/คณะ เช่น team, family, class, staff, audience, committee (มองเป็น 1 คณะ ใช้ is/has)\n• Abstract Noun (นามนามธรรม จับต้องไม่ได้): ความรู้สึก คุณสมบัติ แนวคิด เช่น happiness, education, freedom, patience, development',
          example: 'Our school team showed great determination during the final match.',
          translation: 'ทีมของโรงเรียนเราแสดงความมุ่งมั่นอย่างยิ่งใหญ่ระหว่างการแข่งขันรอบชิงชนะเลิศ',
        },
        {
          label: '4 ตำแหน่งวางคำนามในประโยค + หางคำ (Noun Suffixes) ที่ออกสอบทุกปี',
          rule: '• ตำแหน่งที่ 1: ประธาน (หน้า Verb) • ตำแหน่งที่ 2: กรรม (หลัง Verb / หลัง Preposition เช่น of, in, for, about)\n• ตำแหน่งที่ 3: หลัง Articles (a, an, the) และ Determiners (my, your, this, some, many, much)\n• ตำแหน่งที่ 4: หลัง Adjective (เช่น a beautiful [garden])\n• หางคำ Noun Suffixes: -tion/-sion (education, decision), -ment (development), -ness (happiness), -ity (ability), -ance/-ence (importance, difference), -ship (friendship), -hood (childhood), -er/-or/-ist (teacher, actor, scientist)',
          example: 'The rapid development of technology brings great convenience to society.',
          translation: 'การพัฒนาอย่างรวดเร็วของเทคโนโลยีนำความสะดวกสบายอย่างมากมาสู่สังคม (development, technology, convenience, society ล้วนเป็น Noun)',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 2. PRONOUN (คำสรรพนาม)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '2. Pronoun (คำสรรพนาม) — แบ่งครบ 7 ชนิด + ตารางผัน 5 ช่องออกสอบ',
      color: 'emerald',
      description: 'คำที่ใช้แทนคำนามเพื่อไม่ให้พูดคำเดิมซ้ำซาก ต้องเลือกให้ตรงทั้ง "เพศ/พจน์" และ "ตำแหน่งในประโยค"',
      rows: [
        {
          label: 'ชนิดที่ 1–3 : Personal (ประธาน/กรรม) • Possessive (แสดงเจ้าของ) • Reflexive (-self)',
          rule: 'ตารางผัน 5 ช่อง (ต้องจำแม่นทุกช่อง!):\n• 1. Subject (หน้า V): I / you / we / they / he / she / it\n• 2. Object (หลัง V / หลัง Prep): me / you / us / them / him / her / it\n• 3. Possessive Adj (+ นามเสมอ): my / your / our / their / his / her / its\n• 4. Possessive Pronoun (ไม่ต้องมีนามตาม): mine / yours / ours / theirs / his / hers\n• 5. Reflexive (ทำเอง/ย้อนกลับ): myself / yourself / yourselves / ourselves / themselves / himself / herself / itself',
          example: 'She finished her project by herself, while they did theirs together.',
          translation: 'เธอทำโครงงานของเธอเสร็จด้วยตัวเอง ในขณะที่พวกเขาทำของพวกเขาด้วยกัน',
        },
        {
          label: 'ชนิดที่ 4–5 : Demonstrative (ชี้เฉพาะ) & Indefinite (ไม่ชี้เฉพาะ)',
          rule: '• Demonstrative (ชี้ใกล้/ไกล): this / that (เอกพจน์) • these / those (พหูพจน์)\n• Indefinite (ไม่เจาะจง — กฎเหล็ก SVA!): everyone, everybody, someone, anyone, no one, everything, nothing, each ➔ ถือเป็น "เอกพจน์" ใช้กริยาเอกพจน์ (is / was / has / V.s) เสมอ!',
          example: 'Everyone in the classroom is excited about those new science kits.',
          translation: 'ทุกคนในห้องเรียนรู้สึกตื่นเต้นกับชุดทดลองวิทยาศาสตร์ใหม่เหล่านั้น (Everyone + is)',
        },
        {
          label: 'ชนิดที่ 6–7 : Interrogative (คำถาม) & Relative (เชื่อมขยายนาม)',
          rule: '• Interrogative Pronoun (ใช้ตั้งคำถาม): Who (ใคร), Whom (ใคร-กรรม), Whose (ของใคร), Which (อันไหน), What (อะไร)\n• Relative Pronoun (เชื่อมขยายคำนามข้างหน้า): who (คน-ประธาน), whom (คน-กรรม), which (สัตว์/สิ่งของ), whose (+ นาม แสดงเจ้าของ), that (คน/สิ่งของในประโยคไม่คั่นลูกน้ำ)',
          example: 'The student who won the gold medal is my cousin whose mother teaches math.',
          translation: 'นักเรียนที่ชนะเหรียญทองคือลูกพี่ลูกน้องของฉันซึ่งแม่ของเขาสอนคณิตศาสตร์',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 3. VERB (คำกริยา)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '3. Verb (คำกริยา) — แบ่งครบ 5 กลุ่มสำคัญ + กริยาห้ามทำ Passive + Suffixes',
      color: 'amber',
      description: 'หัวใจของประโยค บอกการกระทำ สภาพ หรือเวลา ทุกประโยคภาษาอังกฤษต้องมี Verb แท้อย่างน้อย 1 ตัวเสมอ',
      rows: [
        {
          label: 'กลุ่มที่ 1–2 : Action Verbs (กริยาแสดงการกระทำ) vs Linking Verbs (กริยาเชื่อมบอกสภาพ)',
          rule: '• Action Verb (กริยาแท้): บอกการกระทำจริง เช่น run, study, write, build, explain (ขยายด้วย Adverb เช่น run quickly)\n• Linking Verb (กริยาเชื่อม): บอกสภาพ/ความรู้สึก เช่น be (is/am/are/was/were), feel, look, seem, sound, taste, smell, become, grow, remain ➔ กฎเหล็ก! หลัง Linking Verb ต้องตามด้วย Adjective (ห้ามใช้ Adverb -ly!)',
          example: 'The soup smells delicious, and the chef cooked it very carefully.',
          translation: 'ซุปกลิ่นหอมอร่อย (smells = Linking Verb + Adj delicious) และเชฟปรุงมันอย่างระมัดระวัง (cooked = Action Verb + Adv carefully)',
        },
        {
          label: 'กลุ่มที่ 3–4 : Auxiliary Verbs (กริยาช่วย) & Modal Verbs (กริยาช่วยบอกเจตนา)',
          rule: '• Primary Auxiliaries (ผันตามประธานและ Tense):\n  - Verb to be (is/am/are/was/were) ➔ ใช้สร้าง Continuous (+ V-ing) และ Passive (+ V.3)\n  - Verb to do (do/does/did) ➔ ใช้สร้างปฏิเสธ/คำถาม (+ V.inf ไม่ผัน)\n  - Verb to have (have/has/had) ➔ ใช้สร้าง Perfect (+ V.3)\n• Modal Verbs: can, could, will, would, shall, should, may, might, must ➔ กฎเหล็ก! ตามด้วย V.inf (กริยาช่อง 1 ไม่เติม -s/-ed/-ing และไม่มี to)',
          example: 'Students must review their notes before they take the final exam.',
          translation: 'นักเรียนต้องทบทวนสมุดจดก่อนเข้าสอบปลายภาค (must + review รูปเดิม)',
        },
        {
          label: 'กลุ่มที่ 5 : Transitive (สกรรมกริยา) vs Intransitive (อกรรมกริยา) & Stative Verbs',
          rule: '• Transitive Verb (ต้องการกรรมมารับ): buy, make, eat, build ➔ เปลี่ยนเป็น Passive Voice ได้\n• Intransitive Verb (ไม่ต้องมีกรรม): happen, occur, arrive, sleep, die, rise, appear, exist ➔ กฎออกสอบ! ห้ามทำเป็น Passive Voice เด็ดขาด (ห้ามเขียน was happened!)\n• Stative Verbs (บอกสภาพ/ความรู้สึก ไม่นิยมใช้รูป -ing): know, believe, understand, love, hate, want, own, belong, consist of\n• หางคำ Verb Suffixes: -ize/-ise (organize), -ify (simplify), -ate (create), -en (strengthen, widen)',
          example: 'The traffic accident happened suddenly near the school gate.',
          translation: 'อุบัติเหตุจราจรเกิดขึ้นอย่างกะทันหันใกล้ประตูโรงเรียน (ใช้ happened เท่านั้น ห้ามใช้ was happened)',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 4. ADJECTIVE (คำคุณศัพท์)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '4. Adjective (คำคุณศัพท์) — แบ่งครบ 6 กลุ่ม + ตำแหน่ง + สูตรเรียง OSASCOMP + Suffixes',
      color: 'purple',
      description: 'คำที่ทำหน้าที่ขยาย "คำนาม" หรือ "คำสรรพนาม" เพื่อให้รู้ลักษณะ ปริมาณ สี ขนาด หรือความรู้สึก',
      rows: [
        {
          label: 'กลุ่มที่ 1–4 : Descriptive • Quantitative • Demonstrative • Possessive',
          rule: '• 1. Descriptive (บอกลักษณะ): tall, modern, difficult, clean, friendly\n• 2. Quantitative (บอกจำนวน/ปริมาณ): some, many, much, few, several, three\n• 3. Demonstrative (ชี้เฉพาะหน้านาม): this book, that house, these pens, those cars\n• 4. Possessive (แสดงเจ้าของหน้านาม): my bag, her phone, their classroom',
          example: 'Those three modern classrooms have spacious desks for every student.',
          translation: 'ห้องเรียนทันสมัยทั้งสามห้องนั้นมีโต๊ะที่กว้างขวางสำหรับนักเรียนทุกคน',
        },
        {
          label: 'กลุ่มที่ 5–6 : Participial Adjective (-ed vs -ing) & Compound Adjective (ขีดกลาง)',
          rule: '• 5. Participial Adj (ออกสอบทุกปี!):\n  - ลงท้าย -ed = "รู้สึก..." (ใช้กับคน/สิ่งมีชีวิตที่มีความรู้สึก) เช่น bored (รู้สึกเบื่อ), excited (รู้สึกตื่นเต้น), interested (รู้สึกสนใจ)\n  - ลงท้าย -ing = "น่า..." (ใช้กับสิ่งของ/เหตุการณ์/คนที่เป็นต้นเหตุ) เช่น boring (น่าเบื่อ), exciting (น่าตื่นเต้น), interesting (น่าสนใจ)\n• 6. Compound Adj (คำผสมมีขีดกลาง — ห้ามเติม -s ในส่วนผสม!): a five-star hotel, a ten-minute break, a well-known author',
          example: 'The students felt excited because the science experiment was truly exciting.',
          translation: 'นักเรียนรู้สึกตื่นเต้น (excited) เพราะการทดลองวิทยาศาสตร์นั้นน่าตื่นเต้นจริงๆ (exciting)',
        },
        {
          label: '2 ตำแหน่งวาง Adj + สูตรเรียง OSASCOMP + หางคำ Adjective Suffixes',
          rule: '• ตำแหน่งที่ 1: วาง "หน้าคำนาม" (a [creative] student)\n• ตำแหน่งที่ 2: วาง "หลัง Linking Verb" (is, am, are, was, were, feel, look, seem, become เช่น The test seems [easy])\n• สูตรเรียงลำดับ Adj หลายตัวหน้าคำนาม = OSASCOMP:\n  O (Opinion ความเห็น) ➔ S (Size ขนาด) ➔ A (Age อายุ) ➔ S (Shape รูปร่าง) ➔ C (Color สี) ➔ O (Origin สัญชาติ) ➔ M (Material วัสดุ) ➔ P (Purpose จุดประสงค์) + Noun\n• หางคำ Adj Suffixes: -ful (careful), -less (careless), -ous (dangerous), -ive (active), -al (national), -able/-ible (comfortable, possible), -ic (scientific), -y (rainy, healthy)',
          example: 'She bought a lovely small old round brown Thai wooden jewelry box.',
          translation: 'เธอซื้อกล่องใส่เครื่องประดับไม้ไทยสีน้ำตาลทรงกลมใบเล็กเก่าแก่น่ารักหนึ่งใบ (เรียงครบตามสูตร OSASCOMP)',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 5. ADVERB (คำกริยาวิเศษณ์)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '5. Adverb (คำกริยาวิเศษณ์) — แบ่งครบ 6 ชนิด + ตำแหน่งวาง + คำยกเว้นห้ามเติม -ly',
      color: 'rose',
      description: 'คำที่ทำหน้าที่ขยายได้ 3 อย่าง คือ ขยาย Verb, ขยาย Adjective และขยาย Adverb ด้วยกันเอง (แต่ห้ามขยาย Noun!)',
      rows: [
        {
          label: 'ชนิดที่ 1–2 : Adverb of Manner (อาการ) & Adverb of Frequency (ความถี่)',
          rule: '• 1. Manner (บอกอาการว่า "อย่างไร" — มักเติม -ly จาก Adj): quickly, carefully, politely, clearly, fluently (วางหลัง V แท้ หรือหลังกรรม)\n• 2. Frequency (บอกความถี่ 0%–100%): always (100%), usually (80%), often (70%), sometimes (50%), rarely/seldom (10%), never (0%)\n  - กฎตำแหน่ง Frequency: วาง "หลัง Verb to be" (She is always early) แต่ "หน้า Verb แท้" (She always arrives early)',
          example: 'Our teacher always explains difficult grammar rules very clearly.',
          translation: 'คุณครูของเรามักอธิบายกฎไวยากรณ์ที่ยากได้อย่างชัดเจนมากเสมอ (always หน้า explains, clearly ขยาย explains)',
        },
        {
          label: 'ชนิดที่ 3–5 : Adverb of Time (เวลา) • Place (สถานที่) • Degree (ระดับความเข้ม)',
          rule: '• 3. Time (บอกเวลา): now, today, yesterday, tomorrow, already, yet, soon, recently (มักวางท้ายประโยค)\n• 4. Place (บอกสถานที่): here, there, everywhere, outside, upstairs, abroad (มักวางหลัง V / ท้ายประโยค)\n• 5. Degree (บอกระดับ — วางหน้า Adj หรือ Adv ที่มันขยาย): very, really, quite, extremely, too, almost, completely, enough (เฉพาะ enough วาง "หลัง" Adj เช่น old enough)',
          example: 'The weather outside is extremely hot today.',
          translation: 'อากาศข้างนอกร้อนจัดมากวันนี้ (outside = Place, extremely = Degree ขยาย hot, today = Time)',
        },
        {
          label: 'ชนิดที่ 6 : Conjunctive Adverbs (วิเศษณ์เชื่อมประโยค) & คำยกเว้นรูปเหมือน Adj!',
          rule: '• 6. Conjunctive Adverbs (เชื่อม 2 ประโยค ใช้คู่ ; ... , หรือขึ้นประโยคใหม่): however (อย่างไรก็ตาม), therefore (ดังนั้น), moreover (ยิ่งไปกว่านั้น), nevertheless (กระนั้นก็ตาม), consequently (ผลที่ตามมา)\n• คำยกเว้นรูปเหมือน Adj (ห้ามเติม -ly!): fast (เร็ว), hard (หนัก), late (สาย), early (เช้า), high (สูง)\n• ระวังความหมายเปลี่ยนเมื่อเติม -ly!: hard (อย่างหนัก) ≠ hardly (แทบจะไม่) | late (สาย) ≠ lately (เมื่อเร็วๆ นี้) | near (ใกล้) ≠ nearly (เกือบจะ) | good (Adj) ➔ well (Adv)',
          example: 'He studied hard for the exam; therefore, he performed very well.',
          translation: 'เขาตั้งใจเรียนอย่างหนักเพื่อการสอบ ดังนั้นเขาจึงทำข้อสอบได้ดีมาก (hard เป็น Adv, well เป็น Adv ของ good)',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 6. PREPOSITION (คำบุพบท)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '6. Preposition (คำบุพบท) — แบ่งครบ 4 กลุ่ม + กฎเหล็กหลัง Preposition',
      color: 'blue',
      description: 'คำที่ใช้วางหน้าคำนาม/สรรพนาม/V-ing เพื่อเชื่อมบอกความสัมพันธ์ด้านเวลา สถานที่ ทิศทาง หรือจับคู่คำเฉพาะ',
      rows: [
        {
          label: 'กลุ่มที่ 1–2 : Prepositions of Time (เวลา) & Place (สถานที่ — พีระมิด in / on / at)',
          rule: '• IN (กว้าง/ใหญ่ที่สุด): ปี (in 2026), เดือน (in July), ฤดู (in winter), ช่วงวัน (in the morning), ประเทศ/เมือง/พื้นที่ปิด (in Thailand, in a room)\n• ON (แคบลง/พื้นผิว): วันในสัปดาห์ (on Monday), วันที่ (on May 5th), วันสำคัญ (on New Year’s Day), พื้นผิว/ถนน (on the table, on Sukhumvit Road)\n• AT (จุดเจาะจงเล็กที่สุด): เวลาเป๊ะ (at 8:30 a.m.), ช่วงจุดเวลา (at noon, at night), จุดสถานที่ (at school, at the bus stop, at home)',
          example: 'Our English camp starts at 9:00 a.m. on Saturday in December.',
          translation: 'ค่ายภาษาอังกฤษของเราเริ่มเวลา 9.00 น. ในวันเสาร์ของเดือนธันวาคม',
        },
        {
          label: 'กลุ่มที่ 3–4 : Movement (ทิศทาง) • Collocations ยอดฮิต & กฎเหล็ก Prep + N / V-ing',
          rule: '• Movement (ทิศทางการเคลื่อนที่): into (เข้าไปใน), onto (ขึ้นไปบน), through (ทะลุผ่าน), across (ข้าม), towards (มุ่งหน้าไปยัง), along (ไปตามทาง)\n• Preposition Collocations ออกสอบบ่อย: interested in, good/bad at, proud of, afraid of, famous for, responsible for, worried about, depend on, focus on, apologize for, look forward to (+ V-ing!)\n• กฎเหล็กออกสอบ: หลัง Preposition ทุกตัวต้องตามด้วย "Noun / Pronoun (กรรม) / Gerund (V-ing)" เท่านั้น ห้ามตามด้วย V.1 เด็ดขาด!',
          example: 'She is interested in learning English and looks forward to visiting London.',
          translation: 'เธอสนใจในการเรียนภาษาอังกฤษและตั้งตารอการไปเยือนลอนดอน (in + learning, look forward to + visiting)',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 7. CONJUNCTION (คำสันธาน)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '7. Conjunction (คำสันธาน) — แบ่งครบ 3 ตระกูลหลักที่ออกสอบทุกระดับ',
      color: 'emerald',
      description: 'คำเชื่อมที่ใช้ต่อคำ วลี หรือประโยคเข้าด้วยกันอย่างมีเหตุผล ช่วยให้เขียนและอ่านประโยคยาวได้เข้าใจทันที',
      rows: [
        {
          label: 'ตระกูลที่ 1 : Coordinating Conjunctions — สูตรจำ FANBOYS (เชื่อมระดับเท่ากัน)',
          rule: '• F = For (เพราะว่า — ทางการ)\n• A = And (และ — เสริมเพิ่ม)\n• N = Nor (และไม่...เช่นกัน)\n• B = But (แต่ — ขัดแย้ง)\n• O = Or (หรือ — ทางเลือก)\n• Y = Yet (แต่กระนั้น — ขัดแย้ง)\n• S = So (ดังนั้น — บอกผลลัพธ์)\nกฎคู่ขนาน (Parallelism): หน้า and/but/or เป็นคำชนิดไหน หลังต้องเป็นชนิดเดียวกัน (Adj + and + Adj / V-ing + and + V-ing)',
          example: 'The exam was challenging, yet most students stayed calm and focused.',
          translation: 'ข้อสอบค่อนข้างท้าทาย แต่กระนั้นนักเรียนส่วนใหญ่ยังคงใจเย็นและมีสมาธิ',
        },
        {
          label: 'ตระกูลที่ 2 : Subordinating Conjunctions (เชื่อมประโยคหลัก + อนุประโยค S+V)',
          rule: 'ต้องตามด้วย ประธาน + กริยา (S + V) เสมอ!\n• บอกเหตุผล: because, since, as (เพราะว่า)\n• บอกความขัดแย้ง: although, though, even though (แม้ว่า), whereas, while (ในขณะที่)\n• บอกเงื่อนไข: if (ถ้า), unless (ถ้าไม่), provided that (โดยมีเงื่อนไขว่า)\n• บอกเวลา: when, while, before, after, until, as soon as, since',
          example: 'Although it rained heavily, the football match continued until evening.',
          translation: 'แม้ว่าฝนจะตกหนัก แต่การแข่งขันฟุตบอลก็ดำเนินต่อไปจนถึงตอนเย็น (ห้ามใส่ but ซ้ำคู่ although!)',
        },
        {
          label: 'ตระกูลที่ 3 : Correlative Conjunctions (คำสันธานคู่หู — ห้ามจับคู่สลับ!)',
          rule: '• both A and B (ทั้ง A และ B ➔ กริยาพหูพจน์เสมอ)\n• either A or B (ไม่ A ก็ B ➔ กริยาผันตาม B ตัวใกล้!)\n• neither A nor B (ไม่ทั้ง A และไม่ทั้ง B ➔ กริยาผันตาม B ตัวใกล้!)\n• not only A but also B (ไม่เพียงแต่ A แต่ยัง B ด้วย ➔ กริยาผันตาม B ตัวใกล้!)\n• whether ... or ... (ไม่ว่า ... หรือ ...)',
          example: 'Neither the teacher nor the students were late for the morning assembly.',
          translation: 'ทั้งคุณครูและนักเรียนต่างก็ไม่มาสายสำหรับการเข้าแถวตอนเช้า (กริยา were ผันตาม students)',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 8. INTERJECTION (คำอุทาน)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '8. Interjection (คำอุทาน) — แสดงอารมณ์และการใช้เครื่องหมายในบทสนทนา',
      color: 'amber',
      description: 'คำสั้นๆ ที่เปล่งออกมาเพื่อแสดงอารมณ์กะทันหัน ไม่มีหน้าที่ทางไวยากรณ์ในโครงสร้าง S+V+O พบบ่อยในพาร์ท Conversation',
      rows: [
        {
          label: 'กลุ่มแสดงอารมณ์หลักและเครื่องหมายวรรคตอน (! vs ,)',
          rule: '• ประหลาดใจ/ชื่นชม: Wow!, Oh!, Amazing!, Unbelievable!\n• ดีใจ/ฉลอง: Yay!, Hurray!, Awesome!\n• เจ็บปวด/ตกใจ/พลาด: Ouch!, Oops!, Oh no!, Alas!\n• โล่งใจ/ลังเล: Phew!, Well,, Hmm,, Um,\n• เครื่องหมาย: อารมณ์แรงใช้เครื่องหมายอัศเจรีย์ (!) แยกประโยค / อารมณ์เบาใช้ลูกน้ำ (,) เชื่อมต่อประโยค',
          example: 'Phew! I barely caught the last school bus. Well, let’s get ready for class.',
          translation: 'เฮ้อ โล่งอก! ฉันเกือบขึ้นรถโรงเรียนคันสุดท้ายไม่ทัน แหม เตรียมตัวเข้าเรียนกันเถอะ',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 9. EXAM SLOT SCANNER (สูตรสแกนตำแหน่งคำในข้อสอบ 5 วินาที)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '9. สูตรสแกนตำแหน่งคำในข้อสอบ 5 วินาที (Word-Class Slot Map)',
      color: 'purple',
      description: 'เจอโจทย์ช้อยส์รากคำเดียวกัน (เช่น decide / decision / decisive / decisively) ให้ดูคำหน้าและคำหลังช่องว่างทันที!',
      rows: [
        {
          label: 'ช่องว่างต้องการ NOUN (คำนาม) เมื่อเจอ...',
          rule: '• a / an / the + [___] (+ of / Verb)\n• my / your / our / their / his / her + [___]\n• Adjective + [___] (เช่น great [___], modern [___])\n• Preposition (in / of / for / with / about) + [___]\n• มีคำนี้เป็นประธานหน้า Verb แท้: [___] + is / has / helps',
          example: 'Good [preparation] (Noun) leads to exam success.',
          translation: 'การเตรียมตัวที่ดีนำไปสู่ความสำเร็จในการสอบ (หลัง Adj Good + หน้า V leads = ต้องใส่ Noun)',
        },
        {
          label: 'ช่องว่างต้องการ ADJECTIVE (คำคุณศัพท์) เมื่อเจอ...',
          rule: '• a / an / the + [___] + Noun (คั่นกลางระหว่าง Article กับ Noun)\n• Linking Verb (is / am / are / was / were / feel / seem / look / become) + [___]\n• Adverb (very / quite / extremely / deeply) + [___] (+ Noun หรือจบประโยคหลัง be)',
          example: 'The new science museum is extremely [informative] (Adj).',
          translation: 'พิพิธภัณฑ์วิทยาศาสตร์แห่งใหม่ให้ความรู้ดีมาก (หลัง is + extremely = ต้องใส่ Adjective)',
        },
        {
          label: 'ช่องว่างต้องการ ADVERB (คำกริยาวิเศษณ์) เมื่อเจอ...',
          rule: '• Action Verb (+ กรรม) + [___] (ขยายการกระทำว่าทำอย่างไร)\n• [___] + Adjective (เช่น [deeply] grateful, [completely] different)\n• [___] + Verb แท้ หรืออยู่ระหว่าง กริยาช่วย + [___] + V.3 / V-ing (เช่น was [quickly] solved)\n• [___], + S + V (วางต้นประโยคคั่นด้วยลูกน้ำ เช่น [Fortunately], everyone passed)',
          example: 'The students solved the difficult puzzle [creatively] (Adv).',
          translation: 'นักเรียนแก้ปริศนาที่ยากได้อย่างสร้างสรรค์ (ขยายกริยา solved)',
        },
        {
          label: 'ช่องว่างต้องการ VERB (คำกริยา) เมื่อเจอ...',
          rule: '• Subject + [___] + Object (ประโยคยังไม่มีกริยาแท้เลย!)\n• Modal Verb (can / will / should / must) + [___] (ต้องใช้ V.inf ไม่ผัน)\n• to + [___] (Infinitive บอกจุดประสงค์ ต้องใช้ V.inf)',
          example: 'Schools should [encourage] (Verb) students to read daily.',
          translation: 'โรงเรียนควรส่งเสริมให้นักเรียนอ่านหนังสือทุกวัน (หลัง should = V.inf)',
        },
      ],
    },
  ],
  examTraps: [
    {
      wrong: '❌ The food tastes deliciously. / She looks happily today.',
      right: '✅ The food tastes delicious. / She looks happy today.',
      why: 'taste, look, feel, seem, smell, sound, become เป็น Linking Verbs ต้องตามด้วย Adjective เท่านั้น ห้ามใช้ Adverb (-ly)',
    },
    {
      wrong: '❌ He is a very friend person. / She spoke to us friendly.',
      right: '✅ He is a very friendly person. / She spoke to us in a friendly way.',
      why: 'friendly, lovely, lonely, silly, elderly ลงท้าย -ly แต่เป็น Adjective! ไม่สามารถเอาไปวางเป็น Adverb ขยายกริยาตรงๆ ได้',
    },
    {
      wrong: '❌ The movie was very bored, so I felt boring.',
      right: '✅ The movie was very boring, so I felt bored.',
      why: 'สิ่งของ/หนังน่าเบื่อใช้ -ing (boring) ส่วนคนรู้สึกเบื่อเองใช้ -ed (bored)',
    },
    {
      wrong: '❌ He studied hardly for the test, so he got a high score.',
      right: '✅ He studied hard for the test, so he got a high score.',
      why: 'hard เป็นได้ทั้ง Adj และ Adv แปลว่า "อย่างหนัก" ส่วน hardly แปลว่า "แทบจะไม่" (ความหมายตรงข้ามเลย!)',
    },
    {
      wrong: '❌ Although she was tired, but she finished her homework.',
      right: '✅ Although she was tired, she finished her homework.',
      why: 'ภาษาอังกฤษห้ามใช้คำสันธานเชื่อม 2 ตัวซ้อนกันในประโยคเดียว เลือกใช้ Although หรือ but เพียงตัวเดียว',
    },
    {
      wrong: '❌ The accident was happened at midnight yesterday.',
      right: '✅ The accident happened at midnight yesterday.',
      why: 'happen, occur, arrive, appear, die เป็น Intransitive Verbs (อกรรมกริยา ไม่มีกรรม) ห้ามทำเป็น Passive Voice เด็ดขาด',
    },
    {
      wrong: '❌ Everyone in the group are ready for the trip.',
      right: '✅ Everyone in the group is ready for the trip.',
      why: 'Indefinite Pronouns (everyone, everybody, someone, anyone, each, nothing) ถือเป็นเอกพจน์เสมอ ใช้กริยาเอกพจน์ (is / was / has / V.s)',
    },
  ],
};
