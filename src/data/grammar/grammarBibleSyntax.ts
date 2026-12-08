// COMPREHENSIVE GRAMMAR BIBLE CHAPTER #20: SENTENCE SYNTAX & WORD PLACEMENT
// คัมภีร์ผ่าโครงสร้างประโยคแบบ Syntax: ตั้งแต่ Determiner → กลุ่มคำนาม → 5 โครงสร้างประโยค → ส่วนขยาย → ประโยคความรวม/ความซ้อน

import type { QuickGrammarCheatSheet } from './cheatSheetTypes.ts';

export const SENTENCE_SYNTAX_BIBLE_SHEET: QuickGrammarCheatSheet = {
  id: 'sentence-syntax',
  category: 'foundation',
  title: 'Sentence Syntax ฉบับสมบูรณ์ (ผ่าโครงสร้างประโยค: Determiner → 5 Patterns → ประโยคความรวม & ความซ้อน)',
  shortTitle: 'Sentence Syntax (ผ่าโครงสร้างประโยค)',
  icon: '🏗️',
  badge: 'ปูพื้นฐานสำคัญมาก • ม.1 → ม.ปลาย',
  summaryFormula:
    '• กลุ่มคำนาม (Noun Phrase): [🟡 Determiner] + [🩷 Adv] + [🟣 Adj] + [🔵 Head Noun (หัวอยู่ขวาสุด!)]\n• ประโยคเดี่ยว 5 แบบ: S+V  |  S+V+O  |  S+LV+C  |  S+V+IO+DO  |  S+V+O+OC\n• ส่วนขยายท้ายประโยค: [Manner อย่างไร] ➔ [Place ที่ไหน] ➔ [Time เมื่อไร]\n• ประโยคยาว (Compound / Complex): จำนวนคำเชื่อม = (จำนวน Verb แท้ - 1) เสมอ!',
  memoryTip:
    'เจอประโยคยาวแค่ไหนให้ทำ 3 ขั้น: 1) หา Verb แท้ทั้งหมด 2) ใส่วงเล็บตัด Prep+N (of/in/on/with...) และอนุประโยคซ้อน [who/which/when/that...] ออก 3) อ่านแกนหลัก S + V + O ที่เหลือทันที!',
  relatedUnitNumber: 317,
  sections: [
    {
      heading: '1. โครงสร้างกลุ่มคำนาม (Noun Phrase): เริ่มจาก Determiner จนถึงคำนามหลัก',
      color: 'amber',
      description: 'ภาษาอังกฤษเรียงกลับด้านกับภาษาไทย — คำขยายทั้งหมดยืนต่อแถวด้านหน้า คำนามหลัก (Head Noun) อยู่ขวาสุดเสมอ!',
      rows: [
        {
          label: '🟡 4 ตระกูล Determiners (คำเปิดกลุ่มคำนาม — ห้ามซ้อนกันในกลุ่มหลัก!)',
          rule: '• 1. Articles: a, an, the\n• 2. Possessives (เจ้าของ): my, your, our, their, his, her, its\n• 3. Demonstratives (ชี้เฉพาะ): this, that, these, those\n• 4. Quantifiers / Numbers (จำนวน): one, two, some, any, many, much, every, each, several\n• กฎเหล็ก: คำนามนับได้เอกพจน์ (1 ชิ้น เช่น book, cat, student) ห้ามยืนเปลือยๆ ต้องมี Determiner นำหน้าเสมอ! และห้ามใช้ซ้อนกัน (❌ my a book / ❌ the my pen)',
          example: 'Those three diligent Thai students share one modern science textbook.',
          translation: 'นักเรียนไทยที่ขยัน 3 คนนั้นใช้หนังสือวิทยาศาสตร์สมัยใหม่ 1 เล่มร่วมกัน',
        },
        {
          label: 'สูตรเต็มกลุ่มคำนาม: [Det] + [Adv (-ly)] + [Adj (OSASCOMP)] + [Head Noun]',
          rule: '• Adverb (very / extremely / deeply) วางหน้า Adjective\n• Adjective (OSASCOMP: Opinion → Size → Age → Shape → Color → Origin → Material → Purpose) วางหน้าคำนามหลัก\n• คำนามหลัก (Head Noun) อยู่ขวาสุด และเป็นตัวเดียวที่เติม -s พหูพจน์ได้!',
          example: 'She received a really lovely small Italian leather bag.',
          translation: 'เธอได้รับกระเป๋าหนังอิตาลีใบเล็กน่ารักมากหนึ่งใบ (bag = หัวขวาสุด)',
        },
      ],
    },
    {
      heading: '2. ผ่า 5 โครงสร้างประโยคพื้นฐาน (5 Basic Sentence Patterns)',
      color: 'blue',
      description: 'ประโยคภาษาอังกฤษทุกประโยคถูกสร้างจาก 5 โครงสร้างแม่แบบนี้เท่านั้น — แยกให้ขาดว่าหลัง Verb ต้องการอะไร!',
      rows: [
        {
          label: 'แบบที่ 1 : S + V (อกรรมกริยา — จบสมบูรณ์ในตัว ไม่ต้องมีกรรม)',
          rule: 'ใช้กับ Intransitive Verbs เช่น sleep, smile, arrive, happen, occur, rise, run',
          example: 'The tired baby sleeps peacefully.',
          translation: 'ทารกที่เหนื่อยนอนหลับอย่างสงบ (ไม่มีกรรมมารองรับ)',
        },
        {
          label: 'แบบที่ 2 : S + V + O (สกรรมกริยา — ต้องมีกรรมมารับการกระทำ)',
          rule: 'ถามต่อหลังกริยาว่า "ทำอะไร / ใคร?" คำตอบที่เป็น Noun/Pronoun คือ Object (กรรม)',
          example: 'Every student studies English grammar.',
          translation: 'นักเรียนทุกคนเรียนไวยากรณ์ภาษาอังกฤษ',
        },
        {
          label: 'แบบที่ 3 : S + Linking Verb + C (ประธาน + กริยาเชื่อม + ส่วนเติมเต็ม — ห้ามละ Verb to be!)',
          rule: 'Linking Verbs: is/am/are/was/were, feel, look, seem, sound, taste, smell, become, remain\n• ตามด้วย Adjective (บอกสภาพ) หรือ Noun (บอกว่าเป็นใคร/อะไร) ห้ามใช้ Adverb (-ly)!',
          example: 'Our new classroom is spacious, and the food smells delicious.',
          translation: 'ห้องเรียนใหม่ของเรากว้างขวาง และอาหารกลิ่นหอมอร่อย',
        },
        {
          label: 'แบบที่ 4 : S + V + IO (คน) + DO (สิ่งของ) — กริยาที่มีกรรม 2 ตัว',
          rule: 'give, send, buy, show, teach, tell:\n• แบบ A (คนขึ้นก่อน ไม่มี to): S + gave + [คน] + [สิ่งของ]\n• แบบ B (ของขึ้นก่อน ต้องมี to/for): S + gave + [สิ่งของ] + to + [คน]',
          example: 'The teacher gave us helpful syntax charts. (= gave helpful syntax charts to us)',
          translation: 'คุณครูให้แผนภูมิ Syntax ที่มีประโยชน์แก่พวกเรา',
        },
        {
          label: 'แบบที่ 5 : S + V + O + OC (ทำให้กรรมมีสภาพ/ตำแหน่งอย่างไร)',
          rule: 'make, keep, find, call, name + Object + Adjective / Noun\n• ระวังออกสอบ: หลัง make/keep + กรรม ต้องใช้ Adjective เท่านั้น (ห้าม -ly!)',
          example: 'Clear color diagrams make English syntax easy to understand.',
          translation: 'แผนภาพสีที่ชัดเจนทำให้โครงสร้างประโยคภาษาอังกฤษเข้าใจง่าย',
        },
      ],
    },
    {
      heading: '3. ทริควางตำแหน่งส่วนขยาย (Adverb & Prepositional Phrase) + สูตรตัดส่วนขยายหา Verb แท้',
      color: 'emerald',
      description: 'รู้ตำแหน่งวางคำขยาย 4 กฎนี้ จะแต่งประโยคไม่เพี้ยนและไม่โดนประโยคยาวหลอกในข้อสอบ',
      rows: [
        {
          label: 'กฎวาง Adverb of Frequency & Adverb of Manner',
          rule: '• ความถี่ (always, usually, often, sometimes, rarely, never): วาง "หน้า Verb แท้" (She always studies) | "หลัง Verb to be" (She is always early) | "คั่นกลาง Modal + V.inf" (She can always help)\n• อาการ (clearly, fluently, carefully): ห้ามแทรกระหว่าง Verb กับ Object! วางหลังกรรมเสมอ (speaks English fluently)',
          example: 'Nida is always focused, and she explains her ideas clearly.',
          translation: 'นิดามีสมาธิเสมอ และเธออธิบายความคิดของเธอได้อย่างชัดเจน',
        },
        {
          label: 'กฎท้ายประโยค M-P-T (Manner → Place → Time) & สูตรตัด Prep+N หาประธานจริง',
          rule: '• ลำดับท้ายประโยค: Manner (อย่างไร) ➔ Place (ที่ไหน) ➔ Time (เมื่อไร) — สถานที่มาก่อนเวลาเสมอ!\n• สูตรตัด Prep+N: เห็น of/in/on/at/with/near + คำนาม คั่นระหว่างประธานกับกริยา ให้ใส่วงเล็บตัดทิ้งในใจทันที ประธานตัวจริงอยู่หน้า Preposition ตัวแรก!',
          example: 'The box (of old books) on the shelf is heavy. / We practiced well at school yesterday.',
          translation: 'กล่อง (หนังสือเก่า) บนชั้นหนักมาก (ประธาน = The box → is) / เราซ้อมได้ดีที่โรงเรียนเมื่อวานนี้ (M→P→T)',
        },
      ],
    },
    {
      heading: '4. ประโยคความเดี่ยว (Simple) • ความรวม (Compound) • ความซ้อน 3 ชนิด (Complex)',
      color: 'purple',
      description: 'ต่อยอดจากประโยค 1 ท่อนสู่ประโยคยาวระดับข้อสอบ O-NET และ ม.ปลาย ด้วยสูตรนับ Verb และวงเล็บตัดอนุประโยค',
      rows: [
        {
          label: 'Simple vs Compound Sentence (ประโยคความรวมด้วย , FANBOYS)',
          rule: '• Simple = มีชุด S + V แท้ 1 ชุดหลัก (แม้ส่วนขยายยาวแค่ไหนก็ตาม)\n• Compound = [S₁ + V₁] , + FANBOYS (for, and, nor, but, or, yet, so) + [S₂ + V₂]\n• กฎเหล็กห้าม Comma Splice: ห้ามเอาลูกน้ำ (,) เปล่าๆ เชื่อม 2 ประโยคโดยไม่มีคำเชื่อม!',
          example: 'The grammar test was challenging, yet every student stayed calm.',
          translation: 'ข้อสอบแกรมม่าค่อนข้างท้าทาย แต่กระนั้นนักเรียนทุกคนก็ยังใจเย็น',
        },
        {
          label: 'Complex ชนิดที่ 1 : Adverb Clause (เหตุ • ขัดแย้ง • เวลา • เงื่อนไข)',
          rule: '• คำเชื่อม: because/since, although/even though, when/while/before/after, if/unless (+ S + V เสมอ!)\n• กฎลูกน้ำ: ประโยคย่อยขึ้นต้น ต้องมีลูกน้ำ (,) คั่นก่อนเข้าประโยคหลัก | ประโยคหลักขึ้นก่อน ไม่ต้องใส่ลูกน้ำ\n• กฎสะพานเดียว: ห้ามใส่ Although คู่ but และห้ามใส่ Because คู่ so เด็ดขาด!',
          example: 'Although the passage was long, she found the main verb in five seconds.',
          translation: 'แม้ว่าบทความจะยาว เธอก็หากริยาหลักเจอภายใน 5 วินาที',
        },
        {
          label: 'Complex ชนิดที่ 2 : Relative Clause (อนุประโยคขยายคำนามแทรกกลาง!)',
          rule: '• คน + who | สิ่งของ + which | เจ้าของ + whose + นาม | สถานที่ + where (+ S+V+O ครบ)\n• สูตรวงเล็บตัดกลาง: เห็น [who/which/that ...] แทรกหลังประธาน ให้ตัดวงเล็บออกในใจ ➔ Verb แท้ตัวที่ 2 คือกริยาหลักของประธานตัวแรก!',
          example: 'The students [who review syntax daily] understand long articles easily.',
          translation: 'นักเรียน [ผู้ซึ่งทบทวน Syntax ทุกวัน] เข้าใจบทความยาวๆ ได้ง่าย (แกนหลัก: The students understand...)',
        },
        {
          label: 'Complex ชนิดที่ 3 : Noun Clause (ทั้งอนุประโยค = คำนาม 1 ก้อน)',
          rule: '• ขึ้นต้นด้วย that / what / whether / if / WH-word + S + V (แทนด้วยคำว่า "it" ได้ทั้งก้อน!)\n• กฎที่ 1 (เป็นประธาน): ก้อน Noun Clause 1 ก้อน = เอกพจน์เสมอ ([What he said] is true)\n• กฎที่ 2 (คำถามอ้อม): ห้ามสลับ V/do/does/did มาหน้า S! เรียง WH + S + V เสมอ (I know where he lives)',
          example: 'What you learn today helps you understand where each word belongs.',
          translation: '[สิ่งที่คุณเรียนวันนี้] ช่วยให้คุณเข้าใจ [ว่าคำแต่ละคำควรวางอยู่ตรงไหน]',
        },
      ],
    },
  ],
  examTraps: [
    {
      wrong: '❌ My a friend very kind. / She bought bag blue.',
      right: '✅ My friend is very kind. / She bought a blue bag.',
      why: 'ห้ามใช้ Determiner ซ้อน (my+a), ห้ามละ Verb to be หน้า Adjective (is kind), และคำนามหลักต้องอยู่ขวาสุด (a blue bag)',
    },
    {
      wrong: '❌ She speaks fluently English at school every day.',
      right: '✅ She speaks English fluently at school every day.',
      why: 'ห้ามเอา Adverb of Manner (fluently) ไปแทรกคั่นระหว่าง Verb (speaks) กับ Object (English)',
    },
    {
      wrong: '❌ The box of new colored pens are on the desk.',
      right: '✅ The box of new colored pens is on the desk.',
      why: 'ตัดส่วนขยาย (of new colored pens) ออก ประธานตัวจริงคือ The box (1 ใบ = เอกพจน์) จึงต้องใช้ is',
    },
    {
      wrong: '❌ Although the lesson was hard, but everyone understood it.',
      right: '✅ Although the lesson was hard, everyone understood it.',
      why: 'กริยาแท้ 2 ตัว ใช้คำเชื่อมได้แค่ 1 ตัวเท่านั้น ห้ามใช้ Although คู่กับ but ซ้อนกัน',
    },
    {
      wrong: '❌ The boy who won the medal very proud of himself.',
      right: '✅ The boy who won the medal is very proud of himself.',
      why: 'won เป็นกริยาใน Relative Clause [who won the medal] ประโยคหลักยังขาด Main Verb ต้องเติม is',
    },
    {
      wrong: '❌ Can you tell me what time does the train leave?',
      right: '✅ Can you tell me what time the train leaves?',
      why: 'หลัง tell me เป็น Noun Clause (คำถามอ้อม) ต้องเรียงแบบประโยคบอกเล่า [WH + S + V] ห้ามใช้ does มาสลับหน้าประธาน',
    },
  ],
};
