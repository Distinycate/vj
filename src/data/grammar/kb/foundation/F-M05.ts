import { createFullLesson } from '../lessonFactory.ts';
import type { GrammarLesson } from '../../../../lib/grammar/types.ts';

export const F_M05_LESSONS: GrammarLesson[] = [
  // =========================================================================
  // F-M05-L01: Singular and Plural
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L01',
    titleEn: 'Singular and Plural Nouns',
    titleTh: 'คำนามเอกพจน์และพหูพจน์',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01'],
    objectives: [
      {
        th: 'แยกแยะรูปคำนามเอกพจน์ (Singular) และพหูพจน์ (Plural) ทั้งแบบปกติและไม่ปกติได้',
        en: 'Distinguish singular and plural nouns, including regular and irregular forms.',
        bloom: 'recognition',
      },
      {
        th: 'ผันคำนามนับได้เอกพจน์เป็นรูปพหูพจน์ตามกฎการเติม -s, -es, -ies และ -ves ได้ถูกต้อง',
        en: 'Form regular plural nouns using -s, -es, -ies, and -ves spelling rules accurately.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้รูปเอกพจน์และพหูพจน์ให้สอดคล้องกับตัวเลข คำกำหนดนาม และกริยาในประโยคได้',
        en: 'Use singular and plural nouns appropriately with numbers, determiners, and verbs in sentences.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำนามเอกพจน์ (Singular Noun) ใช้เรียกสิ่งที่มีจำนวน 1 หน่วย (เช่น book, child) ส่วนคำนามพหูพจน์ (Plural Noun) ใช้เรียกสิ่งที่มีจำนวนตั้งแต่ 2 หน่วยขึ้นไป โดยทั่วไปเติม -s หรือ -es (เช่น books, boxes) แต่บางคำเปลี่ยนรูปหรือคงรูปเดิม (เช่น children, sheep)',
      en: 'A singular noun refers to one person, place, or thing (e.g., book, child), whereas a plural noun refers to two or more, usually formed by adding -s or -es (e.g., books, boxes) or through irregular forms (e.g., children, sheep).',
      altNoteTh: 'เฉพาะคำนามนับได้ (Countable Noun) เท่านั้นที่มีรูปพหูพจน์ คำนามนับไม่ได้ไม่มีรูปพหูพจน์',
    },
    concepts: [
      {
        headingTh: '1. กฎการสร้างพหูพจน์ปกติ (Regular Plurals)',
        explanationTh: 'คำนามทั่วไปเติม -s ได้ทันที (book → books) คำที่ลงท้ายด้วย s, ss, sh, ch, x, z เติม -es (bus → buses, box → boxes) คำที่ลงท้ายด้วยพยัญชนะ + y เปลี่ยน y เป็น i แล้วเติม -es (city → cities) และคำบางคำที่ลงท้ายด้วย f/fe เปลี่ยนเป็น -ves (leaf → leaves, knife → knives)',
        whyItMattersTh: 'การสะกดรูปพหูพจน์ถูกต้องช่วยให้เขียนภาษาอังกฤษได้แม่นยำและป้องกันความสับสนกับกริยาเติม -s',
      },
      {
        headingTh: '2. คำนามพหูพจน์ไม่ปกติ (Irregular Plurals) และรูปคงเดิม',
        explanationTh: 'คำนามที่ใช้บ่อยหลายคำไม่เติม -s แต่เปลี่ยนสระหรือเปลี่ยนรูป เช่น child → children, man → men, woman → women, foot → feet, tooth → teeth, mouse → mice, person → people นอกจากนี้บางคำมีรูปเอกพจน์และพหูพจน์เหมือนกัน เช่น sheep, deer, fish',
        whyItMattersTh: 'คำกลุ่มนี้พบบ่อยมากในชีวิตประจำวันและข้อสอบ หากเติม -s ผิด (เช่น childs, mens) จะผิดไวยากรณ์ทันที',
      },
    ],
    rules: [
      {
        ruleTh: 'คำนามที่ลงท้ายด้วย -s, -ss, -sh, -ch, -x, -z ให้เติม -es เพื่อออกเสียงเพิ่มอีก 1 พยางค์ เช่น glass → glasses, watch → watches',
        scopeTh: 'ใช้กับคำนามนับได้ทั่วไป ยกเว้นคำที่ -ch ออกเสียง /k/ เช่น stomach → stomachs',
      },
      {
        ruleTh: 'คำนามที่ลงท้ายด้วยพยัญชนะ + y ให้เปลี่ยน y เป็น i แล้วเติม -es (baby → babies) แต่ถ้าหน้า y เป็นสระ (a, e, i, o, u) ให้เติม -s ทันที (boy → boys)',
        scopeTh: 'ใช้กับคำนามทั่วไป (ยกเว้นชื่อเฉพาะบางคำ)',
      },
      {
        ruleTh: 'คำนามนับได้เอกพจน์ต้องมี Determiner นำหน้า (เช่น a, the, my, one) เมื่อใช้ในประโยค ส่วนคำนามพหูพจน์สามารถใช้ลอย ๆ เพื่อกล่าวถึงสิ่งนั้นโดยทั่วไปได้',
        scopeTh: 'ใช้กับการสร้างประโยคในภาษาอังกฤษมาตรฐาน',
      },
    ],
    patterns: [
      {
        formula: 'Det (a/an/one) + N(singular)  vs.  (Det/Number >= 2) + N(plural)',
        symbols: [
          { symbol: 'N(singular)', meaningTh: 'คำนามเอกพจน์ (1 หน่วย)' },
          { symbol: 'N(plural)', meaningTh: 'คำนามพหูพจน์ (2 หน่วยขึ้นไป)' },
        ],
        usageNoteTh: 'เมื่อมีจำนวนตั้งแต่ 2 ขึ้นไป (two, three, many, several) คำนามนับได้ต้องอยู่ในรูปพหูพจน์เสมอ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I have one book.',
        translationTh: 'ฉันมีหนังสือหนึ่งเล่ม',
        analysisTh: 'book เป็นคำนามเอกพจน์เพราะมีจำนวนเพียง one (1 เล่ม)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'have', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'one', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'จำนวนนับ 1' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She bought three books.',
        translationTh: 'เธอซื้อหนังสือสามเล่ม',
        analysisTh: 'books เติม -s เป็นพหูพจน์เพื่อให้สอดคล้องกับจำนวน three',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'three', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'จำนวนนับ 3' },
          { text: 'books', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์ปกติ' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Two buses stopped near the school.',
        translationTh: 'รถบัสสองคันจอดใกล้โรงเรียน',
        analysisTh: 'bus ลงท้ายด้วย s จึงเติม -es เป็น buses เมื่อมีจำนวน two',
        tokens: [
          { text: 'Two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'จำนวนนับ 2' },
          { text: 'buses', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามพหูพจน์เติม -es' },
          { text: 'stopped', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'near', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำนำหน้านามชี้เฉพาะ' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The children like sweet berries.',
        translationTh: 'เด็ก ๆ ชอบผลเบอร์รีรสหวาน',
        analysisTh: 'children เป็นพหูพจน์ไม่ปกติของ child ส่วน berries เปลี่ยน y เป็น ies',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำนำหน้านาม' },
          { text: 'children', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'พหูพจน์ไม่ปกติของ child' },
          { text: 'like', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปพหูพจน์' },
          { text: 'sweet', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์ขยาย berries' },
          { text: 'berries', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'พหูพจน์จาก berry → berries' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Five sheep crossed the narrow bridge.',
        translationTh: 'แกะห้าตัวข้ามสะพานแคบ ๆ',
        analysisTh: 'sheep มีรูปเอกพจน์และพหูพจน์เหมือนกัน จึงไม่เติม -s แม้จะมีจำนวน Five',
        tokens: [
          { text: 'Five', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'จำนวนนับ 5' },
          { text: 'sheep', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามพหูพจน์รูปคงเดิม' },
          { text: 'crossed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำนำหน้านาม' },
          { text: 'narrow', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'bridge', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามเอกพจน์' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่ใช้คำนามพหูพจน์ไม่ปกติเป็นประธาน',
      sentence: 'The children like sweet berries.',
      translationTh: 'เด็ก ๆ ชอบผลเบอร์รีรสหวาน',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N children]] [VP [V like] [NP [Adj sweet] [N berries]]]]',
    },
    comparisons: [
      {
        structureA: 'Regular Plural (-s / -es)',
        structureB: 'Irregular Plural (เปลี่ยนรูป / คงรูป)',
        differenceTh: 'Regular Plural เติม -s/-es ตามกฎสะกดคำ ส่วน Irregular Plural ต้องจำรูปเฉพาะ เช่น child → children, tooth → teeth, sheep → sheep',
        exampleA: 'Two boxes are on the table.',
        exampleB: 'Two men are in the room.',
      },
      {
        structureA: 'Consonant + y → -ies',
        structureB: 'Vowel + y → -s',
        differenceTh: 'ถ้าหน้า y เป็นพยัญชนะให้เปลี่ยน y เป็น ies แต่ถ้าหน้า y เป็นสระ (a, e, i, o, u) ให้เติม s ทันที',
        exampleA: 'Many cities have tall buildings.',
        exampleB: 'Two boys are playing soccer.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำนามที่ลงท้ายด้วย -o และ -f/-fe มีข้อยกเว้นในการเติม',
        detailTh: 'คำที่ลงท้ายด้วย -o บางคำเติม -es (tomatoes, potatoes, heroes) แต่คำย่อหรือคำดนตรีเติม -s (photos, pianos, radios) เช่นเดียวกับ -f บางคำที่ไม่เปลี่ยนเป็น -ves (roofs, chiefs, cliffs)',
        registerNoteTh: 'ควรสังเกตและจำคำที่ใช้บ่อยเป็นกลุ่ม',
        example: 'She took many photos of the tomatoes.',
      },
      {
        titleTh: 'คำนามรูปพหูพจน์เสมอ (Pluralia Tantum)',
        detailTh: 'สิ่งของที่มีสองข้างประกอบกัน เช่น glasses (แว่นตา), scissors (กรรไกร), trousers/jeans (กางเกง) มักอยู่ในรูปพหูพจน์เสมอและใช้กับกริยาพหูพจน์',
        example: 'My glasses are on the desk.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The childs are playing in the garden.',
        corrected: 'The children are playing in the garden.',
        whyTh: 'child เป็นคำนามพหูพจน์ไม่ปกติ ต้องเปลี่ยนเป็น children ไม่เติม -s',
      },
      {
        incorrect: 'There are two big boxs on the floor.',
        corrected: 'There are two big boxes on the floor.',
        whyTh: 'คำนามที่ลงท้ายด้วย x ต้องเติม -es ไม่ใช่ -s',
      },
      {
        incorrect: 'I saw three sheeps on the farm.',
        corrected: 'I saw three sheep on the farm.',
        whyTh: 'sheep มีรูปเอกพจน์และพหูพจน์เหมือนกัน ไม่เติม -s',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'รูปพหูพจน์ที่ถูกต้องของคำว่า "box" คือข้อใด?',
        options: [
          { id: 'A', text: 'boxs' },
          { id: 'B', text: 'boxes' },
          { id: 'C', text: 'boxies' },
          { id: 'D', text: 'box' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'box ลงท้ายด้วย x จึงต้องเติม -es เป็น boxes',
        hints: ['คำที่ลงท้ายด้วย s, ss, sh, ch, x, z ให้เติม -es'],
      },
      {
        promptTh: 'เติมรูปพหูพจน์ของ "child": Three ____ are reading in the library.',
        acceptedAnswers: ['children'],
        explanationTh: 'พหูพจน์ของ child คือ children (รูปไม่ปกติ)',
        hints: ['คำนี้ไม่เติม -s แต่เปลี่ยนรูปเป็นคำที่ลงท้ายด้วย -ren'],
      },
      {
        promptTh: 'รูปพหูพจน์ของคำว่า "city" คือข้อใด?',
        options: [
          { id: 'A', text: 'citys' },
          { id: 'B', text: 'cites' },
          { id: 'C', text: 'cities' },
          { id: 'D', text: 'cityes' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'city ลงท้ายด้วยพยัญชนะ t + y จึงเปลี่ยน y เป็น i แล้วเติม -es เป็น cities',
        hints: ['สังเกตตัวอักษรหน้า y ว่าเป็นพยัญชนะหรือสระ'],
      },
      {
        promptTh: 'เติมรูปพหูพจน์ของ "tooth": You should brush your ____ twice a day.',
        acceptedAnswers: ['teeth'],
        explanationTh: 'tooth เปลี่ยนสระ oo เป็น ee เป็น teeth ในรูปพหูพจน์',
        hints: ['เหมือนคำว่า foot → feet'],
      },
      {
        promptTh: 'ข้อใดใช้รูปพหูพจน์ของ "key" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'keies' },
          { id: 'B', text: 'keyes' },
          { id: 'C', text: 'keys' },
          { id: 'D', text: 'key' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'key ลงท้ายด้วยสระ e + y จึงเติม -s ได้ทันทีเป็น keys',
        hints: ['หน้า y เป็นสระ e ไม่ต้องเปลี่ยน y เป็น i'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'แปลงคำนามในวงเล็บเป็นรูปพหูพจน์: We saw two (deer) in the forest.',
        acceptedAnswers: ['deer'],
        explanationTh: 'deer เป็นคำนามที่มีรูปเอกพจน์และพหูพจน์เหมือนกัน ไม่เติม -s',
      },
      {
        promptTh: 'เลือกประโยคที่สะกดรูปพหูพจน์ถูกต้องทั้งหมด',
        options: [
          { id: 'A', text: 'The leafs fell from the trees.' },
          { id: 'B', text: 'The leaves fell from the trees.' },
          { id: 'C', text: 'The leafes fell from the trees.' },
          { id: 'D', text: 'The leaf fell from the trees.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'leaf ลงท้ายด้วย f เปลี่ยนเป็น -ves เป็น leaves',
      },
      {
        promptTh: 'เติมรูปพหูพจน์ของ "woman": Four ____ attended the meeting.',
        acceptedAnswers: ['women'],
        explanationTh: 'พหูพจน์ของ woman คือ women',
      },
      {
        promptTh: 'ข้อใดเป็นคำนามพหูพจน์ไม่ปกติ (Irregular Plural) ทั้งหมด?',
        options: [
          { id: 'A', text: 'books, watches, babies' },
          { id: 'B', text: 'men, mice, feet' },
          { id: 'C', text: 'toys, buses, knives' },
          { id: 'D', text: 'cats, dogs, birds' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'men (man), mice (mouse), feet (foot) ล้วนเป็นพหูพจน์ไม่ปกติที่ไม่เติม -s',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "I bought two new watchs yesterday." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['watches'],
        explanationTh: 'watch ลงท้ายด้วย -ch (ออกเสียง /tʃ/) ต้องเติม -es เป็น watches',
      },
      {
        promptTh: 'ประโยคใดใช้รูปเอกพจน์และพหูพจน์ถูกต้อง?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'There are five person in the car.' },
          { id: 'B', text: 'She has two white mouse.' },
          { id: 'C', text: 'My new glasses are on the bed.' },
          { id: 'D', text: 'He read three book last week.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'glasses เป็นคำนามพหูพจน์เสมอและใช้คู่กับกริยาพหูพจน์ are ได้ถูกต้อง',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเติมรูปพหูพจน์ได้ถูกต้องทุกคำ?',
        options: [
          { id: 'A', text: 'boxes, cities, boys, children' },
          { id: 'B', text: 'boxs, citys, boies, childs' },
          { id: 'C', text: 'boxes, citys, boys, childs' },
          { id: 'D', text: 'boxs, cities, boies, children' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'boxes (-es), cities (พยัญชนะ+y → ies), boys (สระ+y → s), children (ไม่ปกติ) ถูกต้องทั้งหมด',
        distractorExplanations: {
          B: 'ผิดทุกคำ: boxs, citys, boies, childs สะกดไม่ถูกต้อง',
          C: 'citys และ childs ผิดหลักการสร้างพหูพจน์',
          D: 'boxs และ boies สะกดผิด',
        },
      },
      {
        promptTh: 'ประโยคใดใช้คำนามพหูพจน์ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'The fishermen caught many fish.' },
          { id: 'B', text: 'Two knives are in the kitchen.' },
          { id: 'C', text: 'Several mans waited at the bus stop.' },
          { id: 'D', text: 'We took many photos at the beach.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'พหูพจน์ของ man คือ men ไม่ใช่ mans',
        distractorExplanations: {
          A: 'fish ใช้เป็นรูปพหูพจน์คงเดิมได้ถูกต้อง',
          B: 'knife เปลี่ยนเป็น knives ถูกต้อง',
          D: 'photo เป็นคำย่อ เติม -s เป็น photos ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำนามได้สอดคล้องกับจำนวน "one" และ "two"?',
        options: [
          { id: 'A', text: 'one tomatoes, two potato' },
          { id: 'B', text: 'one tomato, two potatoes' },
          { id: 'C', text: 'one tomato, two potatos' },
          { id: 'D', text: 'one tomatoes, two potatoes' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'one ใช้กับเอกพจน์ tomato และ two ใช้กับพหูพจน์ potatoes (เติม -es)',
        distractorExplanations: {
          A: 'สลับเอกพจน์และพหูพจน์ผิดตำแหน่ง',
          C: 'potatoes ต้องเติม -es ไม่ใช่ -s',
          D: 'one ต้องตามด้วยคำนามเอกพจน์ tomato',
        },
      },
      {
        promptTh: 'คำนามคู่ใดมีรูปเอกพจน์และพหูพจน์เหมือนกันทั้งคู่?',
        options: [
          { id: 'A', text: 'sheep, deer' },
          { id: 'B', text: 'child, person' },
          { id: 'C', text: 'foot, tooth' },
          { id: 'D', text: 'leaf, wife' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้ง sheep และ deer มีรูปเอกพจน์และพหูพจน์เหมือนกัน',
        distractorExplanations: {
          B: 'child → children และ person → people เปลี่ยนรูป',
          C: 'foot → feet และ tooth → teeth เปลี่ยนสระ',
          D: 'leaf → leaves และ wife → wives เปลี่ยนเป็น -ves',
        },
      },
      {
        promptTh: 'ประโยคใดใช้คำนามรูปพหูพจน์เสมอ (Pluralia Tantum) ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'This scissors is very sharp.' },
          { id: 'B', text: 'These scissors are very sharp.' },
          { id: 'C', text: 'A scissor is on the table.' },
          { id: 'D', text: 'My jean is blue.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'scissors เป็นรูปพหูพจน์เสมอ จึงใช้กับ These และกริยา are',
        distractorExplanations: {
          A: 'scissors ต้องใช้กับ These และ are ไม่ใช่ This/is',
          C: 'ไม่นิยมใช้ a scissor โดด ๆ (ถ้าจะนับให้ใช้ a pair of scissors)',
          D: 'กางเกงยีนส์ต้องเป็น jeans (พหูพจน์) และใช้ are',
        },
      },
      {
        promptTh: 'ข้อใดเขียนประโยคได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'Three babys cried loudly.' },
          { id: 'B', text: 'The roofs of the houses are red.' },
          { id: 'C', text: 'Two womans entered the shop.' },
          { id: 'D', text: 'I saw five mouses in the barn.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'roof เป็นข้อยกเว้นของคำลงท้ายด้วย f ที่เติม -s เป็น roofs และ houses เติม -s ถูกต้อง',
        distractorExplanations: {
          A: 'baby ต้องเปลี่ยน y เป็น ies เป็น babies',
          C: 'พหูพจน์ของ woman คือ women',
          D: 'พหูพจน์ของ mouse คือ mice',
        },
      },
    ],
    summary: [
      'คำนามนับได้เอกพจน์ (1 หน่วย) ต้องมี Determiner นำหน้า ส่วนพหูพจน์ (2 หน่วยขึ้นไป) มักเติม -s, -es, -ies หรือ -ves',
      'คำนามพหูพจน์ไม่ปกติ (children, men, women, feet, teeth, mice, people) และคำคงรูป (sheep, deer, fish) ต้องจดจำรูปเฉพาะ',
      'คำนามคู่ที่มีสองส่วนประกอบกัน (glasses, scissors, jeans) อยู่ในรูปพหูพจน์เสมอและใช้กับกริยาพหูพจน์',
    ],
    summaryEn: 'Countable nouns distinguish singular (1) and plural (2+) via regular suffixes (-s, -es, -ies, -ves) or irregular/unchanged forms.',
    relatedLessons: ['F-M01-L01', 'F-M05-L02', 'F-M05-L10'],
    nextLessonId: 'F-M05-L02',
  }),

  // =========================================================================
  // F-M05-L02: Countable and Uncountable
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L02',
    titleEn: 'Countable and Uncountable Nouns',
    titleTh: 'คำนามนับได้และคำนามนับไม่ได้',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L01'],
    objectives: [
      {
        th: 'จำแนกคำนามนับได้ (Countable) และคำนามนับไม่ได้ (Uncountable) ในภาษาอังกฤษได้',
        en: 'Distinguish countable nouns from uncountable nouns in English.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจข้อจำกัดทางไวยากรณ์ของคำนามนับไม่ได้ เช่น ห้ามใช้ a/an และห้ามเติม -s',
        en: 'Understand grammatical constraints of uncountable nouns such as no a/an and no plural -s.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้หน่วยนับ (Partitives) เช่น a piece of information, a glass of water ได้อย่างถูกต้อง',
        en: 'Use partitive expressions like a piece of information or a glass of water accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำนามนับได้ (Countable Noun) คือคำนามที่นับแยกเป็นชิ้นหรือหน่วยได้โดยตรง มีทั้งเอกพจน์และพหูพจน์ (apple / apples) ส่วนคำนามนับไม่ได้ (Uncountable Noun) คือสิ่งที่เป็นมวล ของเหลว หรือแนวคิดที่นับแยกชิ้นไม่ได้ (water, information) จึงมีรูปเดียว ไม่เติม -s และไม่ใช้กับ a/an',
      en: 'Countable nouns refer to discrete items that can be counted and have singular/plural forms (apple/apples), whereas uncountable nouns refer to substances, masses, or abstract ideas (water, information) that have no plural form and cannot take a/an directly.',
      altNoteTh: 'คำบางคำนับได้ในภาษาไทย (เช่น ข่าว 1 ข่าว, คำแนะนำ 1 ข้อ) แต่นับไม่ได้ในภาษาอังกฤษ (news, advice, information)',
    },
    concepts: [
      {
        headingTh: '1. ลักษณะของคำนามนับได้ vs คำนามนับไม่ได้',
        explanationTh: 'คำนามนับได้ใช้กับ a/an, ตัวเลข (one, two), many, few และเปลี่ยนรูปเป็นพหูพจน์ได้ เช่น an apple, two apples ส่วนคำนามนับไม่ได้ใช้กับกริยาเอกพจน์เสมอ ใช้คู่กับ much, little, some, a lot of และห้ามใช้ a/an หรือเติม -s เช่น water, rice, music, advice, information',
        whyItMattersTh: 'ความแตกต่างระหว่างภาษาไทยกับภาษาอังกฤษทำให้ผู้เรียนมักเผลอใช้ a information หรือ many advices ซึ่งเป็นข้อผิดพลาดที่พบบ่อยที่สุด',
      },
      {
        headingTh: '2. การนับคำนามนับไม่ได้ด้วยหน่วยนับ (Partitives / Measure Words)',
        explanationTh: 'เมื่อต้องการระบุจำนวนของคำนามนับไม่ได้ เราจะนับที่ภาชนะ ปริมาณ หรือหน่วยแทน เช่น a glass of water (น้ำ 1 แก้ว), two cups of coffee (กาแฟ 2 ถ้วย), a piece of information (ข้อมูล 1 ชิ้น), a piece of advice (คำแนะนำ 1 ข้อ)',
        whyItMattersTh: 'ช่วยให้สื่อสารจำนวนที่ชัดเจนได้โดยไม่ผิดหลักไวยากรณ์ (เช่น ใช้ a piece of information แทน a information)',
      },
    ],
    rules: [
      {
        ruleTh: 'ห้ามใช้ a/an และห้ามเติม -s/-es กับคำนามนับไม่ได้เด็ดขาด เช่น information (ไม่ใช่ an information หรือ informations)',
        scopeTh: 'ใช้กับคำนามนับไม่ได้ทุกคำในบริบททั่วไป',
      },
      {
        ruleTh: 'คำนามนับไม่ได้เมื่อทำหน้าที่เป็นประธานต้องใช้กริยาเอกพจน์เสมอ เช่น The water is cold. / This information is useful.',
        scopeTh: 'ใช้กับการผันกริยาให้สอดคล้องกับประธาน',
      },
      {
        ruleTh: 'คำนามนับได้เอกพจน์ไม่สามารถปรากฏเดี่ยว ๆ โดยไม่มี Determiner ได้ ต้องมี a/an, the, my ฯลฯ นำหน้า (เช่น I have a book. ไม่ใช่ I have book.)',
        scopeTh: 'ใช้กับคำนามนับได้เอกพจน์ทุกตำแหน่งที่เป็นนามวลีสมบูรณ์',
      },
    ],
    patterns: [
      {
        formula: 'a/an + N(countable-sg)  vs.  (some) + N(uncountable)  vs.  Number + piece(s)/glass(es) + of + N(uncountable)',
        symbols: [
          { symbol: 'N(countable-sg)', meaningTh: 'คำนามนับได้เอกพจน์' },
          { symbol: 'N(uncountable)', meaningTh: 'คำนามนับไม่ได้' },
        ],
        usageNoteTh: 'เมื่อใช้หน่วยนับ เช่น two pieces of advice คำที่เติม -s คือคำว่า piece (หน่วยนับ) ไม่ใช่ advice',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She eats an apple.',
        translationTh: 'เธอกินแอปเปิลหนึ่งลูก',
        analysisTh: 'apple เป็นคำนามนับได้เอกพจน์ จึงใช้ an นำหน้าได้',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'eats', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักเอกพจน์' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำนำหน้านามนับได้เอกพจน์' },
          { text: 'apple', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับได้เอกพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'We need clean water.',
        translationTh: 'เราต้องการน้ำสะอาด',
        analysisTh: 'water เป็นคำนามนับไม่ได้ จึงไม่เติม -s และไม่ใช้ a/an',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'need', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'clean', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์ขยาย water' },
          { text: 'water', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับไม่ได้' },
        ],
      },
      {
        level: 'medium',
        sentence: 'This information is very helpful.',
        translationTh: 'ข้อมูลนี้มีประโยชน์มาก',
        analysisTh: 'information เป็นคำนามนับไม่ได้ ใช้กับ This และกริยาเอกพจน์ is',
        tokens: [
          { text: 'This', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative ใช้กับเอกพจน์/นับไม่ได้' },
          { text: 'information', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามนับไม่ได้' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb เอกพจน์' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M', noteTh: 'กริยาวิเศษณ์ขยาย helpful' },
          { text: 'helpful', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He gave me two pieces of advice.',
        translationTh: 'เขาให้คำแนะนำฉันสองข้อ',
        analysisTh: 'advice นับไม่ได้ จึงนับผ่านคำว่า two pieces of แทนการเติม -s ที่ advice',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'gave', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO', noteTh: 'กรรมรอง' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'จำนวนนับ' },
          { text: 'pieces', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO', noteTh: 'หน่วยนับรูปพหูพจน์' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบทเชื่อมหน่วยนับ' },
          { text: 'advice', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามนับไม่ได้' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The new furniture looks modern.',
        translationTh: 'เฟอร์นิเจอร์ชุดใหม่ดูทันสมัย',
        analysisTh: 'furniture เป็นคำนามนับไม่ได้ในภาษาอังกฤษ แม้จะหมายถึงหลายชิ้นรวมกัน จึงใช้กริยาเอกพจน์ looks',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คำนำหน้านาม' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'furniture', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามนับไม่ได้' },
          { text: 'looks', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb เอกพจน์' },
          { text: 'modern', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มีคำนามนับไม่ได้เป็นประธาน',
      sentence: 'This information is very helpful.',
      translationTh: 'ข้อมูลนี้มีประโยชน์มาก',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det This] [N information]] [VP [V is] [AdjP [Adv very] [Adj helpful]]]]',
    },
    comparisons: [
      {
        structureA: 'Countable Noun (apple, book)',
        structureB: 'Uncountable Noun (water, information)',
        differenceTh: 'Countable ใช้ a/an และเติม -s ได้ ส่วน Uncountable ห้ามใช้ a/an และห้ามเติม -s ต้องใช้หน่วยนับช่วย',
        exampleA: 'I ate an apple and two bananas.',
        exampleB: 'I drank a glass of water and read some information.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำนามที่เป็นได้ทั้ง Countable และ Uncountable ตามความหมาย',
        detailTh: 'คำนามบางคำเปลี่ยนความหมายเมื่อใช้แบบนับได้กับนับไม่ได้ เช่น paper (กระดาษทั่วไป = นับไม่ได้ / หนังสือพิมพ์หรือรายงาน = นับได้), time (เวลา = นับไม่ได้ / ครั้ง = นับได้), chicken (เนื้อไก่ = นับไม่ได้ / ไก่เป็นตัว = นับได้)',
        example: 'I need some paper. / He bought a paper (newspaper).',
      },
      {
        titleTh: 'คำนามนับไม่ได้ที่มักเข้าใจผิดว่านับได้ในภาษาไทย',
        detailTh: 'information, advice, news, furniture, luggage, equipment, homework, traffic ล้วนเป็นคำนามนับไม่ได้ในภาษาอังกฤษทั้งหมด',
        example: 'We have a lot of homework today.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I need a information about the exam.',
        corrected: 'I need some information (or a piece of information) about the exam.',
        whyTh: 'information เป็นคำนามนับไม่ได้ ห้ามใช้ a/an นำหน้าโดยตรง',
      },
      {
        incorrect: 'I have book in my bag.',
        corrected: 'I have a book in my bag.',
        whyTh: 'book เป็นคำนามนับได้เอกพจน์ ต้องมี Determiner (เช่น a, my, the) นำหน้าเสมอ',
      },
      {
        incorrect: 'The teacher gave us many homeworks.',
        corrected: 'The teacher gave us a lot of homework.',
        whyTh: 'homework เป็นคำนามนับไม่ได้ ไม่เติม -s และไม่ใช้กับ many',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำนามใดต่อไปนี้เป็นคำนามนับไม่ได้ (Uncountable Noun)?',
        options: [
          { id: 'A', text: 'apple' },
          { id: 'B', text: 'chair' },
          { id: 'C', text: 'information' },
          { id: 'D', text: 'student' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'information เป็นคำนามนับไม่ได้ ไม่มีรูปพหูพจน์และไม่ใช้กับ a/an',
        hints: ['ลองคิดดูว่าคำใดเติม -s หรือใส่ตัวเลข 1, 2 ข้างหน้าโดยตรงไม่ได้'],
      },
      {
        promptTh: 'เติมคำในช่องว่างให้ถูกต้อง: I bought ____ apple from the market. (a / an / some)',
        acceptedAnswers: ['an'],
        explanationTh: 'apple เป็นคำนามนับได้เอกพจน์ขึ้นต้นด้วยเสียงสระ จึงใช้ an',
        hints: ['apple นับได้ 1 ลูก และขึ้นต้นด้วยเสียงสระ /æ/'],
      },
      {
        promptTh: 'ข้อใดใช้หน่วยนับ (Partitive) กับคำนามนับไม่ได้ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a advice' },
          { id: 'B', text: 'two advices' },
          { id: 'C', text: 'a piece of advice' },
          { id: 'D', text: 'an advice' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'advice นับไม่ได้ จึงต้องใช้หน่วยนับ a piece of advice',
        hints: ['คำนามนับไม่ได้ต้องมีคำบอกหน่วย เช่น a piece of ...'],
      },
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: The news ____ very surprising today. (is / are)',
        acceptedAnswers: ['is'],
        explanationTh: 'news แม้ลงท้ายด้วย -s แต่เป็นคำนามนับไม่ได้เอกพจน์ จึงใช้ is',
        hints: ['news ไม่ใช่รูปพหูพจน์ของ new'],
      },
      {
        promptTh: 'ประโยคใดใช้คำนามนับได้เอกพจน์ถูกต้อง?',
        options: [
          { id: 'A', text: 'She has pen.' },
          { id: 'B', text: 'She has a pen.' },
          { id: 'C', text: 'She has a pens.' },
          { id: 'D', text: 'She has penes.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'pen เป็นคำนามนับได้เอกพจน์ ต้องมี Determiner เช่น a นำหน้า',
        hints: ['คำนามนับได้เอกพจน์อยู่ตัวเดียวโดยไม่มี a/the/my ไม่ได้'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ประโยคใดถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'We bought new furnitures for the house.' },
          { id: 'B', text: 'We bought a new furniture for the house.' },
          { id: 'C', text: 'We bought some new furniture for the house.' },
          { id: 'D', text: 'We bought many new furniture for the house.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'furniture เป็นคำนามนับไม่ได้ ใช้กับ some ได้ แต่ไม่เติม -s ไม่ใช้ a และไม่ใช้ many',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: Can you give me two ____ of water? (glass / glasses)',
        acceptedAnswers: ['glasses'],
        explanationTh: 'two ต้องตามด้วยหน่วยนับพหูพจน์ glasses ส่วน water คงรูปเดิม',
      },
      {
        promptTh: 'ในประโยคใดที่คำว่า "paper" ทำหน้าที่เป็นคำนามนับได้ (Countable)?',
        options: [
          { id: 'A', text: 'Please give me some paper to write on.' },
          { id: 'B', text: 'This printer needs more paper.' },
          { id: 'C', text: 'He reads a morning paper every day.' },
          { id: 'D', text: 'Paper is made from wood.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'a morning paper หมายถึงหนังสือพิมพ์ 1 ฉบับ จึงเป็นคำนามนับได้',
      },
      {
        promptTh: 'แก้ไขประโยคที่ผิด: "Thank you for the useful informations." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['information'],
        explanationTh: 'information เป็นคำนามนับไม่ได้ ห้ามเติม -s',
      },
      {
        promptTh: 'ข้อใดประกอบด้วยคำนามนับไม่ได้ทั้งหมด?',
        options: [
          { id: 'A', text: 'luggage, traffic, rice' },
          { id: 'B', text: 'bag, car, apple' },
          { id: 'C', text: 'homework, desk, chair' },
          { id: 'D', text: 'water, bottle, cup' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'luggage, traffic, rice เป็นคำนามนับไม่ได้ทั้งหมด',
      },
      {
        promptTh: 'เลือกประโยคที่ผิดหลักไวยากรณ์',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'I have a lot of homework tonight.' },
          { id: 'B', text: 'She drank three cups of tea.' },
          { id: 'C', text: 'He gave me an useful information.' },
          { id: 'D', text: 'There is some sugar in the jar.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'information นับไม่ได้ ใช้ an ไม่ได้ และ useful ขึ้นต้นด้วยเสียง /j/ ด้วย',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้คำนามนับได้และนับไม่ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I need a advice and two book.' },
          { id: 'B', text: 'I need some advice and two books.' },
          { id: 'C', text: 'I need an advice and two books.' },
          { id: 'D', text: 'I need many advices and two books.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'advice นับไม่ได้ใช้กับ some และไม่เติม -s ส่วน book นับได้เมื่อมีจำนวน two ต้องเป็น books',
        distractorExplanations: {
          A: 'advice ใช้ a ไม่ได้ และ two book ขาด -s',
          C: 'advice ใช้ an ไม่ได้',
          D: 'advice ใช้ many และเติม -s ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดใช้หน่วยนับกับคำนามนับไม่ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'three pieces of informations' },
          { id: 'B', text: 'three piece of information' },
          { id: 'C', text: 'three pieces of information' },
          { id: 'D', text: 'three informations' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หน่วยนับ piece ต้องเติม -s เป็น pieces ตามจำนวน three แต่ information คงรูปเดิม',
        distractorExplanations: {
          A: 'information ห้ามเติม -s',
          B: 'หลัง three คำว่า piece ต้องเป็นพหูพจน์ pieces',
          D: 'information ห้ามเติม -s และต้องใช้หน่วยนับ',
        },
      },
      {
        promptTh: 'ข้อใดใช้กริยาได้สอดคล้องกับคำนามนับไม่ได้?',
        options: [
          { id: 'A', text: 'The traffic are very heavy this morning.' },
          { id: 'B', text: 'My luggages are already in the car.' },
          { id: 'C', text: 'This equipment is easy to use.' },
          { id: 'D', text: 'The furnitures look expensive.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'equipment เป็นคำนามนับไม่ได้ จึงใช้กับ This และกริยาเอกพจน์ is',
        distractorExplanations: {
          A: 'traffic นับไม่ได้ ต้องใช้ is',
          B: 'luggage นับไม่ได้ ไม่เติม -s และใช้ is',
          D: 'furniture นับไม่ได้ ไม่เติม -s และใช้ looks',
        },
      },
      {
        promptTh: 'ประโยคใดขาด Determiner หน้าคำนามนับได้เอกพจน์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She wants to buy a new laptop.' },
          { id: 'B', text: 'He is reading book in the park.' },
          { id: 'C', text: 'They drink milk every morning.' },
          { id: 'D', text: 'Students love long holidays.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'book เป็นคำนามนับได้เอกพจน์ ต้องมี a/the/his นำหน้า เช่น reading a book',
        distractorExplanations: {
          A: 'มี a นำหน้า laptop ถูกต้องแล้ว',
          C: 'milk นับไม่ได้ ไม่ต้องมี a/an',
          D: 'Students และ holidays เป็นพหูพจน์ ใช้ลอย ๆ ได้',
        },
      },
      {
        promptTh: 'ในประโยคใดคำว่า "time" เป็นคำนามนับไม่ได้?',
        options: [
          { id: 'A', text: 'I have visited Chiang Mai three times.' },
          { id: 'B', text: 'We had a great time at the party.' },
          { id: 'C', text: 'She does not have much time to finish the test.' },
          { id: 'D', text: 'How many times did you call him?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'much time หมายถึงเวลา (ปริมาณต่อเนื่อง) จึงเป็นคำนามนับไม่ได้',
        distractorExplanations: {
          A: 'three times หมายถึง 3 ครั้ง (นับได้)',
          B: 'a great time หมายถึงช่วงเวลาหนึ่ง (นับได้)',
          D: 'many times หมายถึงกี่ครั้ง (นับได้)',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำนามทุกคำในประโยคได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She gave me good advices about my career.' },
          { id: 'B', text: 'We need an information before Friday.' },
          { id: 'C', text: 'Please bring two bottles of water and an apple.' },
          { id: 'D', text: 'There are a lot of traffics on the road.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'two bottles of water (หน่วยนับพหูพจน์ + นามนับไม่ได้) และ an apple (นามนับได้เอกพจน์) ถูกต้องทั้งหมด',
        distractorExplanations: {
          A: 'advice นับไม่ได้ ห้ามเติม -s',
          B: 'information นับไม่ได้ ห้ามใช้ an',
          D: 'traffic นับไม่ได้ ห้ามเติม -s และใช้กับ is',
        },
      },
    ],
    summary: [
      'คำนามนับได้มีรูปเอกพจน์/พหูพจน์ และรูปเอกพจน์ต้องมี Determiner นำหน้า (เช่น a book) ส่วนคำนามนับไม่ได้ไม่มีรูปพหูพจน์และห้ามใช้ a/an',
      'คำที่มักจำผิดว่านับได้ ได้แก่ information, advice, news, furniture, luggage, equipment, homework, traffic (ทั้งหมดใช้กับกริยาเอกพจน์)',
      'หากต้องการนับคำนามนับไม่ได้ ให้ใช้หน่วยนับ เช่น a piece of information, two glasses of water',
    ],
    summaryEn: 'Countable nouns take a/an and plural -s, while uncountable nouns (e.g., information, water) take singular verbs and require partitives for counting.',
    relatedLessons: ['F-M05-L01', 'F-M05-L03', 'F-M05-L07'],
    nextLessonId: 'F-M05-L03',
  }),

  // =========================================================================
  // F-M05-L03: Articles (a/an/the)
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L03',
    titleEn: 'Articles: a, an, and the',
    titleTh: 'คำนำหน้านาม: a, an และ the',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L02'],
    objectives: [
      {
        th: 'เลือกใช้ a กับ an ตามเสียงขึ้นต้นของคำถัดไปได้อย่างถูกต้อง (ไม่ใช่ดูแค่ตัวอักษร)',
        en: 'Choose between a and an based on initial pronunciation rather than spelling.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจความแตกต่างระหว่าง Indefinite Articles (a/an) กับ Definite Article (the) ตามบริบท',
        en: 'Understand the difference between indefinite (a/an) and definite (the) articles in context.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ a, an และ the นำหน้านามวลีในประโยคได้ถูกต้องและเป็นธรรมชาติ',
        en: 'Use a, an, and the accurately before noun phrases in sentences.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Article คือคำกำหนดนาม (Determiner) ที่ใช้นำหน้าคำนาม แบ่งเป็น Indefinite Articles (a, an) ใช้กล่าวถึงคำนามนับได้เอกพจน์ที่ไม่เจาะจง (ใช้ตามเสียงขึ้นต้น) และ Definite Article (the) ใช้กล่าวถึงคำนามที่ผู้พูดและผู้ฟังรู้ร่วมกันหรือชี้เฉพาะเจาะจงจากบริบท',
      en: 'Articles are determiners placed before nouns: indefinite articles (a, an) introduce non-specific singular countable nouns based on initial sound, while the definite article (the) marks nouns that are specific or identifiable in context.',
      altNoteTh: 'การเลือก a หรือ an ตัดสินที่ "เสียง" (Phonetics) ของคำที่ตามมาติด ๆ ไม่ใช่ตัวอักษรแรก',
    },
    concepts: [
      {
        headingTh: '1. การเลือกใช้ a vs an ตามเสียงขึ้นต้น',
        explanationTh: 'ใช้ a หน้าคำที่ขึ้นต้นด้วยเสียงพยัญชนะ เช่น a book, a university (/juː/ เสียง ย), a European city, a one-way street (/w/ เสียง ว) และใช้ an หน้าคำที่ขึ้นต้นด้วยเสียงสระ (a, e, i, o, u) เช่น an apple, an hour (h ไม่ออกเสียง เป็นเสียง /aʊ/), an honest person, an MP3 player (/em/)',
        whyItMattersTh: 'ผู้เรียนมักดูแค่ตัวอักษร a, e, i, o, u ทำให้เขียนผิดเป็น a hour หรือ an university',
      },
      {
        headingTh: '2. การใช้ the ตามบริบท (Contextual Definiteness)',
        explanationTh: 'ใช้ the เมื่อ: (1) กล่าวถึงซ้ำเป็นครั้งที่สอง (I saw a dog. The dog was cute.) (2) ผู้พูดและผู้ฟังรู้ตรงกันว่าหมายถึงสิ่งใด (Close the door, please.) (3) มีสิ่งเดียวในบริบทหรือในโลก (the sun, the moon) (4) มีส่วนขยายเจาะจง (the book on the table) ทั้งนี้ the ใช้ได้กับนามเอกพจน์ พหูพจน์ และนามนับไม่ได้',
        whyItMattersTh: 'การใช้ the ผิดที่ทำให้ประโยคฟังดูเหมือนเจาะจงทั้งที่ยังไม่เคยกล่าวถึง หรือขาดความชัดเจนเมื่อกล่าวถึงสิ่งที่รู้กันอยู่แล้ว',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ a หน้าคำที่ออกเสียงขึ้นต้นเป็นพยัญชนะ (รวมถึง u/eu ที่ออกเสียง /juː/ เช่น a university) และใช้ an หน้าคำที่ออกเสียงขึ้นต้นเป็นสระ (รวมถึง silent h เช่น an hour)',
        scopeTh: 'ใช้กับคำนามนับได้เอกพจน์ที่กล่าวถึงแบบไม่เจาะจง',
      },
      {
        ruleTh: 'ใช้ a/an กับคำนามนับได้เอกพจน์เท่านั้น ห้ามใช้กับคำนามพหูพจน์หรือคำนามนับไม่ได้',
        scopeTh: 'กฎพื้นฐานของ Indefinite Articles',
      },
      {
        ruleTh: 'ใช้ the เมื่อคำนามนั้นชี้เฉพาะเจาะจงจากบริบท การกล่าวซ้ำ หรือเป็นสิ่งที่มีเอกลักษณ์หนึ่งเดียว',
        scopeTh: 'ใช้ได้กับทั้งนามนับได้เอกพจน์ พหูพจน์ และนามนับไม่ได้',
      },
    ],
    patterns: [
      {
        formula: 'a/an + (Adj) + N(countable-sg)   |   the + (Adj) + N(sg/pl/uncountable)',
        symbols: [
          { symbol: 'a/an', meaningTh: 'นำหน้านามนับได้เอกพจน์ไม่เจาะจง (a/an ขึ้นกับเสียงของคำถัดไปทันที)' },
          { symbol: 'the', meaningTh: 'นำหน้านามที่ชี้เฉพาะตามบริบท' },
        ],
        usageNoteTh: 'ถ้ามี Adjective คั่นอยู่ เช่น an English teacher เสียงที่ต้องดูคือเสียงของ English (/ɪ/) ไม่ใช่ teacher',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I waited for an hour.',
        translationTh: 'ฉันรอเป็นเวลาหนึ่งชั่วโมง',
        analysisTh: 'hour ขึ้นต้นด้วย h ที่ไม่ออกเสียง จึงขึ้นต้นด้วยเสียงสระ /aʊ/ และใช้ an',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'waited', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกระยะเวลา' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ใช้ an เพราะ hour ออกเสียงสระ' },
          { text: 'hour', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She studies at a university.',
        translationTh: 'เธอเรียนอยู่ที่มหาวิทยาลัยแห่งหนึ่ง',
        analysisTh: 'university ขึ้นต้นด้วยตัว u แต่เวลาอ่านออกเสียง /juː/ (เสียงพยัญชนะ) จึงใช้ a',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'studies', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกสถานที่' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ใช้ a เพราะ university ออกเสียง /juː/' },
          { text: 'university', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามนับได้เอกพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We met an English teacher.',
        translationTh: 'เราพบครูสอนภาษาอังกฤษคนหนึ่ง',
        analysisTh: 'English ขึ้นต้นด้วยเสียงสระ /ɪ/ จึงใช้ an นำหน้าวลี English teacher',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'met', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ใช้ an ตามเสียงของ English' },
          { text: 'English', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์/คำขยาย' },
          { text: 'teacher', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามหลัก' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Please close the window.',
        translationTh: 'กรุณาปิดหน้าต่างบานนั้นด้วย',
        analysisTh: 'ใช้ the เพราะผู้พูดและผู้ฟังรู้ตรงกันในห้องว่าหมายถึงหน้าต่างบานไหน',
        tokens: [
          { text: 'Please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำสุภาพ' },
          { text: 'close', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักคำสั่ง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article ชี้เฉพาะตามบริบท' },
          { text: 'window', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The sun shines brightly today.',
        translationTh: 'วันนี้ดวงอาทิตย์ส่องแสงจ้า',
        analysisTh: 'sun เป็นสิ่งที่มีเพียงหนึ่งเดียวในบริบทโลกของเรา จึงใช้ the เสมอ',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article สำหรับสิ่งที่มีหนึ่งเดียว' },
          { text: 'sun', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามหลัก' },
          { text: 'shines', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักเอกพจน์' },
          { text: 'brightly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์ขยายกริยา' },
          { text: 'today', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์บอกเวลา' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี an นำหน้าคุณศัพท์เสียงสระ',
      sentence: 'We met an English teacher.',
      translationTh: 'เราพบครูสอนภาษาอังกฤษคนหนึ่ง',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron We]] [VP [V met] [NP [Det an] [Adj English] [N teacher]]]]',
    },
    comparisons: [
      {
        structureA: 'a / an (Indefinite Article)',
        structureB: 'the (Definite Article)',
        differenceTh: 'a/an ใช้เมื่อกล่าวถึงสิ่งหนึ่งแบบไม่เจาะจงเป็นครั้งแรก (เฉพาะนามนับได้เอกพจน์) ส่วน the ใช้เมื่อทั้งสองฝ่ายรู้ชัดว่าหมายถึงสิ่งใดหรือกล่าวซ้ำ',
        exampleA: 'I saw a cat in the yard.',
        exampleB: 'The cat was sleeping under a tree.',
      },
      {
        structureA: 'a + เสียงพยัญชนะ',
        structureB: 'an + เสียงสระ',
        differenceTh: 'ยึดเสียงอ่านจริง ไม่ใช่ตัวสะกด เช่น a uniform (/j/) แต่ an umbrella (/ʌ/)',
        exampleA: 'He wears a uniform to school.',
        exampleB: 'She carried an umbrella.',
      },
    ],
    exceptions: [
      {
        titleTh: 'ตัวย่อ (Acronyms) กับการใช้ a และ an',
        detailTh: 'ตัวย่อต้องอ่านออกเสียงตัวอักษรตัวแรก เช่น FBI (/ef/), SMS (/es/), MBA (/em/) ขึ้นต้นด้วยเสียงสระ จึงใช้ an FBI agent แต่ UFO (/juː/) ขึ้นต้นด้วยเสียงพยัญชนะ จึงใช้ a UFO',
        example: 'She sent an SMS to a VIP guest.',
      },
      {
        titleTh: 'การใช้ the กับขั้นสูงสุด (Superlatives) และลำดับที่',
        detailTh: 'คำคุณศัพท์ขั้นสูงสุด (the best, the tallest) และลำดับที่ (the first, the second) มักใช้ the เพราะชี้เฉพาะเจาะจงเพียงหนึ่งเดียว',
        example: 'This is the best day of my life.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She is a English teacher.',
        corrected: 'She is an English teacher.',
        whyTh: 'English ขึ้นต้นด้วยเสียงสระ /ɪ/ จึงต้องใช้ an แทน a',
      },
      {
        incorrect: 'He arrived a hour ago.',
        corrected: 'He arrived an hour ago.',
        whyTh: 'h ในคำว่า hour ไม่ออกเสียง คำนี้จึงขึ้นต้นด้วยเสียงสระ /aʊ/ ต้องใช้ an',
      },
      {
        incorrect: 'My sister goes to an university in Bangkok.',
        corrected: 'My sister goes to a university in Bangkok.',
        whyTh: 'university ออกเสียงขึ้นต้นด้วย /juː/ ซึ่งเป็นเสียงพยัญชนะ จึงต้องใช้ a',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เติม a หรือ an: My father is ____ honest man.',
        acceptedAnswers: ['an'],
        explanationTh: 'honest ไม่ออกเสียง h จึงขึ้นต้นด้วยเสียงสระ /ɒ/ ใช้ an',
        hints: ['ลองออกเสียงคำว่า honest ว่าขึ้นต้นด้วยเสียง อ หรือ ฮ'],
      },
      {
        promptTh: 'ข้อใดใช้ article ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a umbrella' },
          { id: 'B', text: 'an university' },
          { id: 'C', text: 'a European country' },
          { id: 'D', text: 'a hour' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'European ออกเสียงขึ้นต้นด้วย /j/ (เสียงพยัญชนะ) จึงใช้ a ได้ถูกต้อง',
        hints: ['คำว่า European ขึ้นต้นด้วยเสียงคล้าย "ยู"'],
      },
      {
        promptTh: 'เติม a, an หรือ the: I bought a pen yesterday. ____ pen is blue.',
        acceptedAnswers: ['The', 'the'],
        explanationTh: 'กล่าวถึง pen ซ้ำเป็นครั้งที่สอง จึงชี้เฉพาะด้วย The',
        hints: ['เมื่อพูดถึงสิ่งเดิมเป็นครั้งที่สอง ต้องใช้ article ตัวใด?'],
      },
      {
        promptTh: 'เติม a หรือ an: Turn right onto ____ one-way street.',
        acceptedAnswers: ['a'],
        explanationTh: 'one ออกเสียง /wʌn/ ขึ้นต้นด้วยเสียงพยัญชนะ /w/ จึงใช้ a',
        hints: ['one ออกเสียงว่า "วัน" (เสียง ว)'],
      },
      {
        promptTh: 'ข้อใดใช้ "the" เพื่อระบุสิ่งที่มีหนึ่งเดียวตามบริบท?',
        options: [
          { id: 'A', text: 'The moon is bright tonight.' },
          { id: 'B', text: 'A moon is bright tonight.' },
          { id: 'C', text: 'An moon is bright tonight.' },
          { id: 'D', text: 'Moon is bright tonight.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ดวงจันทร์ (moon) เป็นสิ่งที่มีหนึ่งเดียวที่รู้กันทั่วไป จึงใช้ The moon',
        hints: ['สิ่งที่มีเพียงหนึ่งเดียวในโลกหรือท้องฟ้ามักใช้ the'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ใช้ a/an ถูกต้อง',
        options: [
          { id: 'A', text: 'She wants to be a astronaut.' },
          { id: 'B', text: 'He works in an hospital.' },
          { id: 'C', text: 'They stayed at a hotel near the beach.' },
          { id: 'D', text: 'I saw an UFO in the movie.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'hotel ออกเสียง /h/ ชัดเจน จึงใช้ a hotel ส่วน astronaut ใช้ an, hospital ใช้ a, UFO (/juː/) ใช้ a',
      },
      {
        promptTh: 'เติม a, an หรือ the: Look at ____ sky! It is full of stars.',
        acceptedAnswers: ['the'],
        explanationTh: 'sky (ท้องฟ้า) เป็นสิ่งที่มีหนึ่งเดียวที่เห็นร่วมกัน จึงใช้ the',
      },
      {
        promptTh: 'ข้อใดใช้ a/an กับคำย่อได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a MBA degree' },
          { id: 'B', text: 'an VIP ticket' },
          { id: 'C', text: 'an MP3 player' },
          { id: 'D', text: 'an USB drive' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'M ใน MP3 อ่านว่า /em/ (เสียงสระ) จึงใช้ an MP3 player',
      },
      {
        promptTh: 'แก้คำที่ผิด: "My brother is a honest boy." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['an'],
        explanationTh: 'honest ไม่ออกเสียง h จึงต้องใช้ an honest boy',
      },
      {
        promptTh: 'เติม article ที่เหมาะสม: She is ____ best singer in our class.',
        acceptedAnswers: ['the'],
        explanationTh: 'best เป็นคำคุณศัพท์ขั้นสูงสุด จึงใช้ the นำหน้า',
      },
      {
        promptTh: 'ประโยคใดใช้ article ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'He gave me a useful tip.' },
          { id: 'B', text: 'I ate an orange after lunch.' },
          { id: 'C', text: 'Please pass me the salt.' },
          { id: 'D', text: 'She bought a expensive dress.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'expensive ขึ้นต้นด้วยเสียงสระ /ɪ/ ต้องใช้ an expensive dress',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเลือกใช้ a และ an ตามเสียงขึ้นต้นได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'an hour, a university, an English book' },
          { id: 'B', text: 'a hour, an university, a English book' },
          { id: 'C', text: 'an hour, an university, an English book' },
          { id: 'D', text: 'a hour, a university, an English book' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'hour (/aʊ/) ใช้ an, university (/juː/) ใช้ a, English (/ɪ/) ใช้ an',
        distractorExplanations: {
          B: 'ผิดทั้งสามคำ: hour ต้องใช้ an, university ใช้ a, English ใช้ an',
          C: 'university ออกเสียง /j/ ต้องใช้ a ไม่ใช่ an',
          D: 'hour ไม่ออกเสียง h ต้องใช้ an',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ "the" ได้ถูกต้องตามหลักการกล่าวซ้ำ?',
        options: [
          { id: 'A', text: 'I saw the movie yesterday. A movie was funny.' },
          { id: 'B', text: 'I saw a movie yesterday. The movie was funny.' },
          { id: 'C', text: 'I saw a movie yesterday. A movie was funny.' },
          { id: 'D', text: 'I saw movie yesterday. The movie was funny.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'กล่าวครั้งแรกไม่เจาะจงใช้ a movie และเมื่อกล่าวซ้ำครั้งที่สองใช้ The movie',
        distractorExplanations: {
          A: 'สลับลำดับ a และ the ผิดบริบท',
          C: 'กล่าวซ้ำครั้งที่สองควรใช้ The ไม่ใช่ A',
          D: 'movie เอกพจน์ครั้งแรกขาด article',
        },
      },
      {
        promptTh: 'ข้อใดใช้ a/an ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'He waited for half an hour.' },
          { id: 'B', text: 'She wears a uniform at work.' },
          { id: 'C', text: 'This is a one-time offer.' },
          { id: 'D', text: 'We need a informations.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'information เป็นคำนามนับไม่ได้ ห้ามใช้ a และห้ามเติม -s',
        distractorExplanations: {
          A: 'an hour ถูกต้อง',
          B: 'a uniform (/j/) ถูกต้อง',
          C: 'a one-time (/w/) ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้ article กับวลีที่มีคุณศัพท์ขยายได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a honest answer' },
          { id: 'B', text: 'an European tour' },
          { id: 'C', text: 'an old house' },
          { id: 'D', text: 'a exciting game' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'old ขึ้นต้นด้วยเสียงสระ /oʊ/ จึงใช้ an old house',
        distractorExplanations: {
          A: 'honest ขึ้นต้นด้วยเสียงสระ ต้องใช้ an',
          B: 'European ขึ้นต้นด้วยเสียง /j/ ต้องใช้ a',
          D: 'exciting ขึ้นต้นด้วยเสียงสระ /ɪ/ ต้องใช้ an',
        },
      },
      {
        promptTh: 'เติม article ในช่องว่าง: Could you turn off ____ light before leaving?',
        options: [
          { id: 'A', text: 'a' },
          { id: 'B', text: 'an' },
          { id: 'C', text: 'the' },
          { id: 'D', text: 'many' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ผู้พูดและผู้ฟังรู้กันในห้องว่าหมายถึงไฟดวงไหน จึงใช้ the light',
        distractorExplanations: {
          A: 'a ไม่เจาะจง ไม่เหมาะกับคำขอปิดไฟในห้องที่อยู่ด้วยกัน',
          B: 'light ขึ้นต้นด้วยเสียงพยัญชนะและเป็นบริบทชี้เฉพาะ',
          D: 'many ใช้กับพหูพจน์',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องทั้งสองประโยค?',
        options: [
          { id: 'A', text: 'He is an artist. / She is a doctor.' },
          { id: 'B', text: 'He is a artist. / She is an doctor.' },
          { id: 'C', text: 'He is artist. / She is doctor.' },
          { id: 'D', text: 'He is an artist. / She is doctor.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'อาชีพที่เป็นคำนามนับได้เอกพจน์ต้องมี a/an นำหน้า และ artist (/ɑː/) ใช้ an ส่วน doctor (/d/) ใช้ a',
        distractorExplanations: {
          B: 'ใช้ a และ an สลับกันผิดเสียงขึ้นต้น',
          C: 'ขาด a/an หน้าคำนามอาชีพเอกพจน์',
          D: 'ขาด a หน้า doctor',
        },
      },
    ],
    summary: [
      'การเลือก a หรือ an ให้ดูที่ "เสียงขึ้นต้น" ของคำถัดไปทันที ไม่ใช่ตัวอักษร (เช่น an hour, an English teacher, a university, a one-way street)',
      'a/an ใช้กับคำนามนับได้เอกพจน์ที่ไม่เจาะจงเท่านั้น ห้ามใช้กับพหูพจน์หรือคำนามนับไม่ได้',
      'the ใช้เมื่อคำนามนั้นชี้เฉพาะเจาะจง กล่าวถึงซ้ำ หรือผู้พูดและผู้ฟังรู้ตรงกันในบริบท',
    ],
    summaryEn: 'Choose a/an by initial sound (an hour, a university), and use the for contextually specific or previously mentioned nouns.',
    relatedLessons: ['F-M05-L02', 'F-M05-L04', 'F-M05-L05'],
    nextLessonId: 'F-M05-L04',
  }),

  // =========================================================================
  // F-M05-L04: Zero Article
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L04',
    titleEn: 'Zero Article',
    titleTh: 'การไม่ใส่คำนำหน้านาม (Zero Article)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L03'],
    objectives: [
      {
        th: 'เข้าใจความหมายและหน้าที่ของการไม่ใส่ Article (Zero Article) ในภาษาอังกฤษ',
        en: 'Understand the meaning and function of the zero article in English.',
        bloom: 'recognition',
      },
      {
        th: 'ระบุกรณีที่ต้องละ Article ได้ เช่น นามพหูพจน์ทั่วไป นามนับไม่ได้ทั่วไป ภาษา วิชา และมื้ออาหาร',
        en: 'Identify contexts requiring zero article, such as general plural/uncountable nouns, languages, subjects, and meals.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ Zero Article หรือ the ได้ถูกต้องตามความหมายทั่วไป vs ความหมายเฉพาะเจาะจง',
        en: 'Choose accurately between zero article and "the" for general vs. specific reference.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Zero Article (สัญลักษณ์ Ø) คือการไม่ใส่ a, an หรือ the หน้าคำนาม เพื่อกล่าวถึงสิ่งนั้น "โดยทั่วไป" (General meaning) ซึ่งใช้กับคำนามนับได้พหูพจน์ (Dogs are friendly.) และคำนามนับไม่ได้ (I like music.) รวมถึงชื่อเฉพาะส่วนใหญ่ มื้ออาหาร กีฬา ภาษา และวิชาเรียน',
      en: 'Zero article (Ø) is the absence of a, an, or the before a noun, used to express general reference with plural countable nouns (Dogs are friendly) and uncountable nouns (I like music), as well as most proper names, meals, sports, languages, and school subjects.',
      altNoteTh: 'คำนามนับได้เอกพจน์ทั่วไป (เช่น book, cat) ไม่สามารถใช้ Zero Article ได้ ต้องมี a/an/the หรือเปลี่ยนเป็นรูปพหูพจน์',
    },
    concepts: [
      {
        headingTh: '1. การกล่าวถึงสิ่งต่าง ๆ โดยทั่วไป (General Reference)',
        explanationTh: 'เมื่อพูดถึงสิ่งใดสิ่งหนึ่งโดยรวมไม่ได้เจาะจงกลุ่มใดกลุ่มหนึ่ง ให้ใช้ Zero Article หน้าคำนามนับไม่ได้ (I like music. / Water is essential.) หรือหน้าคำนามพหูพจน์ (Cats love fish. / Books are useful.) หากใส่ the ความหมายจะเปลี่ยนเป็นเจาะจงเฉพาะกลุ่มทันที (The music in this room is loud.)',
        whyItMattersTh: 'ผู้เรียนมักสับสนและใส่ the หน้าคำนามทั่วไป เช่น I like the music เมื่อพูดถึงดนตรีโดยรวม ซึ่งทำให้ความหมายผิดจากที่ตั้งใจ',
      },
      {
        headingTh: '2. หมวดคำที่ไม่ใช้ Article โดยปกติ',
        explanationTh: 'ไม่ต้องใส่ a/an/the หน้า: (1) ชื่อวิชาและภาษา: math, science, English, Thai (2) กีฬาและเกม: football, tennis, chess (3) มื้ออาหารทั่วไป: breakfast, lunch, dinner (4) ชื่อคน ประเทศส่วนใหญ่ และเมือง: Somchai, Thailand, Bangkok (5) พาหนะหลัง by: by bus, by train',
        whyItMattersTh: 'ช่วยให้หลีกเลี่ยงความผิดพลาดอย่าง play the football, eat the breakfast หรือ study the English',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ Zero Article หน้าคำนามนับไม่ได้และคำนามพหูพจน์ เมื่อหมายถึงสิ่งนั้นโดยทั่วไปไม่เจาะจง (เช่น I like music. / Apples are healthy.)',
        scopeTh: 'ใช้เมื่อกล่าวถึงแนวคิดหรือกลุ่มสิ่งของโดยรวม',
      },
      {
        ruleTh: 'ไม่ใช้ Article หน้าชื่อวิชา ภาษา กีฬา มื้ออาหารทั่วไป และวลีการเดินทางด้วย by + พาหนะ (by bus)',
        scopeTh: 'ใช้ในบริบททั่วไปที่ไม่ได้มีคำขยายชี้เฉพาะ',
      },
    ],
    patterns: [
      {
        formula: 'Ø + N(uncountable / plural)  [General]   vs.   the + N  [Specific]',
        symbols: [
          { symbol: 'Ø', meaningTh: 'ไม่ใส่คำนำหน้านาม (Zero Article)' },
          { symbol: 'the', meaningTh: 'ใส่เมื่อเจาะจงกลุ่มหรือสิ่งนั้น' },
        ],
        usageNoteTh: 'เปรียบเทียบ: I like music. (ชอบดนตรีทั่วไป) vs. I like the music at this party. (ชอบดนตรีในงานนี้)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I like music.',
        translationTh: 'ฉันชอบดนตรี',
        analysisTh: 'music เป็นคำนามนับไม่ได้ที่ใช้ในความหมายทั่วไป จึงไม่ใส่ article',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'like', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'music', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับไม่ได้ (Zero Article)' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Students study English.',
        translationTh: 'นักเรียนเรียนภาษาอังกฤษ',
        analysisTh: 'Students (พหูพจน์ทั่วไป) และ English (ชื่อวิชา/ภาษา) ใช้ Zero Article ทั้งคู่',
        tokens: [
          { text: 'Students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามพหูพจน์ทั่วไป' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'English', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'ชื่อวิชา/ภาษา (Zero Article)' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They play football after school.',
        translationTh: 'พวกเขาเล่นฟุตบอลหลังเลิกเรียน',
        analysisTh: 'football เป็นชื่อกีฬา และ after school เป็นสำนวนสถานที่/เวลาแบบไม่ใส่ article',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'play', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'football', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'ชื่อกีฬา (Zero Article)' },
          { text: 'after', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามในสำนวนหลังเลิกเรียน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We eat breakfast at seven.',
        translationTh: 'เรากินอาหารเช้าตอนเจ็ดโมง',
        analysisTh: 'breakfast เป็นมื้ออาหารทั่วไป จึงไม่ใส่ a หรือ the',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'eat', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'breakfast', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'มื้ออาหารทั่วไป (Zero Article)' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกเวลา' },
          { text: 'seven', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำบอกเวลา' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Dogs are loyal animals.',
        translationTh: 'สุนัขเป็นสัตว์ที่ซื่อสัตย์',
        analysisTh: 'กล่าวถึงสุนัขทุกตัวโดยทั่วไป จึงใช้พหูพจน์ Dogs และ animals แบบ Zero Article',
        tokens: [
          { text: 'Dogs', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'พหูพจน์ทั่วไป (Zero Article)' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb' },
          { text: 'loyal', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'animals', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธานพหูพจน์' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่ใช้ Zero Article หน้าคำนามนับไม่ได้',
      sentence: 'I like music.',
      translationTh: 'ฉันชอบดนตรี',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron I]] [VP [V like] [NP [N music]]]]',
    },
    comparisons: [
      {
        structureA: 'Zero Article (ความหมายทั่วไป)',
        structureB: 'the (ความหมายเจาะจง)',
        differenceTh: 'Zero Article กล่าวถึงสิ่งนั้นโดยรวมทั้งหมด ส่วน the จำกัดเฉพาะสิ่งใดสิ่งหนึ่งที่รู้กันในบริบท',
        exampleA: 'I love coffee.',
        exampleB: 'The coffee on the table is hot.',
      },
    ],
    exceptions: [
      {
        titleTh: 'มื้ออาหารหรือสถานที่ที่ใช้ a / the ได้เมื่อเจาะจง',
        detailTh: 'ปกติมื้ออาหารใช้ Zero Article (have lunch) แต่ถ้ามีคำคุณศัพท์ขยายหรือเจาะจงมื้อใดมื้อหนึ่งสามารถใช้ a/the ได้ (We had a delicious lunch. / The dinner she cooked was great.) และประเทศที่มีคำแสดงกลุ่มหรือพหูพจน์ใช้ the (the United States, the Philippines)',
        example: 'We had a wonderful dinner last night.',
      },
      {
        titleTh: 'school, hospital, bed, prison กับความหมายหน้าที่ vs สถานที่',
        detailTh: 'เมื่อหมายถึงจุดประสงค์หลักของสถานที่นั้น ไม่ใช้ the (go to school ไปเรียน, go to bed เข้านอน) แต่ถ้าไปในฐานะผู้มาเยี่ยมหรือพูดถึงตัวอาคารให้ใช้ the (go to the school เพื่อไปพบครู)',
        example: 'Children go to school at eight.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I like the music very much.',
        corrected: 'I like music very much.',
        whyTh: 'เมื่อหมายถึงดนตรีโดยทั่วไป ไม่ควรใส่ the',
      },
      {
        incorrect: 'He plays the basketball every evening.',
        corrected: 'He plays basketball every evening.',
        whyTh: 'ชื่อกีฬาในภาษาอังกฤษไม่ใส่ the',
      },
      {
        incorrect: 'She goes to work by the bus.',
        corrected: 'She goes to work by bus.',
        whyTh: 'หลัง by เพื่อบอกวิธีการเดินทาง (by bus, by car, by train) ไม่ใส่ article',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ข้อใดใช้ Zero Article ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'I like the music.' },
          { id: 'B', text: 'I like music.' },
          { id: 'C', text: 'I like a music.' },
          { id: 'D', text: 'I like an music.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เมื่อพูดถึงดนตรีโดยทั่วไป ใช้ Zero Article คือ I like music.',
        hints: ['music เป็นคำนามนับไม่ได้ และประโยคนี้ไม่ได้เจาะจงเพลงใดเพลงหนึ่ง'],
      },
      {
        promptTh: 'เติมคำให้สมบูรณ์ (ถ้าไม่ต้องเติมให้พิมพ์ -): My favorite subject is ____ mathematics.',
        acceptedAnswers: ['-'],
        explanationTh: 'ชื่อวิชาเรียน (mathematics) ไม่ใส่ article',
        hints: ['ชื่อวิชาเรียนอย่าง math, science, history ไม่ต้องมี a/an/the'],
      },
      {
        promptTh: 'ข้อใดใช้ชื่อกีฬาถูกต้อง?',
        options: [
          { id: 'A', text: 'We play the tennis on Sundays.' },
          { id: 'B', text: 'We play a tennis on Sundays.' },
          { id: 'C', text: 'We play tennis on Sundays.' },
          { id: 'D', text: 'We play tennises on Sundays.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ชื่อกีฬาใช้ Zero Article คือ play tennis',
        hints: ['ชื่อกีฬาไม่ใส่ a หรือ the'],
      },
      {
        promptTh: 'เลือกประโยคที่กล่าวถึง "แมวโดยทั่วไป" ได้ถูกต้อง',
        options: [
          { id: 'A', text: 'Cat likes milk.' },
          { id: 'B', text: 'Cats like milk.' },
          { id: 'C', text: 'The cats like the milk.' },
          { id: 'D', text: 'A cats like milk.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'กล่าวถึงสิ่งมีชีวิตโดยทั่วไปให้ใช้รูปพหูพจน์ Cats แบบ Zero Article',
        hints: ['ใช้คำนามพหูพจน์ + นามนับไม่ได้ โดยไม่ใส่ the'],
      },
      {
        promptTh: 'ข้อใดใช้วลีบอกการเดินทางถูกต้อง?',
        options: [
          { id: 'A', text: 'by the train' },
          { id: 'B', text: 'by a train' },
          { id: 'C', text: 'by train' },
          { id: 'D', text: 'by trains' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'by + พาหนะ ไม่ใส่ article และใช้รูปเอกพจน์เสมอ (by train)',
        hints: ['สำนวน by bus, by car, by train ไม่ต้องมี article'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ใช้ Zero Article ถูกต้อง',
        options: [
          { id: 'A', text: 'She speaks the Japanese fluently.' },
          { id: 'B', text: 'She speaks Japanese fluently.' },
          { id: 'C', text: 'She speaks a Japanese fluently.' },
          { id: 'D', text: 'She speaks an Japanese fluently.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ชื่อภาษา (Japanese) เมื่อใช้เดี่ยว ๆ ไม่ใส่ article',
      },
      {
        promptTh: 'ประโยคใดต้องใช้ "the" เพราะมีความหมายเจาะจง?',
        options: [
          { id: 'A', text: '____ water is important for life.' },
          { id: 'B', text: '____ water in this glass is cold.' },
          { id: 'C', text: 'I drink ____ water every day.' },
          { id: 'D', text: 'Fish live in ____ water.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'in this glass เจาะจงว่าเป็นน้ำในแก้วนี้ จึงต้องใช้ The water',
      },
      {
        promptTh: 'แก้ไขประโยคที่ผิด: "We always have the dinner at 7 p.m." (พิมพ์วลีที่ถูกต้องแทน the dinner)',
        acceptedAnswers: ['dinner'],
        explanationTh: 'มื้ออาหารทั่วไปไม่ใส่ the จึงใช้ have dinner',
      },
      {
        promptTh: 'ข้อใดใช้ชื่อประเทศถูกต้อง?',
        options: [
          { id: 'A', text: 'the Thailand' },
          { id: 'B', text: 'a Thailand' },
          { id: 'C', text: 'Thailand' },
          { id: 'D', text: 'an Thailand' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ชื่อประเทศทั่วไปเช่น Thailand, Japan, France ไม่ใส่ article',
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Happiness is hard to buy.' },
          { id: 'B', text: 'Elephants are intelligent animals.' },
          { id: 'C', text: 'Book is useful for students.' },
          { id: 'D', text: 'He goes to school by bicycle.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Book เป็นคำนามนับได้เอกพจน์ ใช้ Zero Article ไม่ได้ ต้องแก้เป็น Books are หรือ A book is',
      },
      {
        promptTh: 'เลือกประโยคที่แสดงความหมายทั่วไปได้ถูกต้อง',
        options: [
          { id: 'A', text: 'I love the chocolate.' },
          { id: 'B', text: 'I love chocolate.' },
          { id: 'C', text: 'I love a chocolate.' },
          { id: 'D', text: 'I love chocolates.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'chocolate ในความหมายทั่วไปใช้นับไม่ได้แบบ Zero Article: I love chocolate.',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Zero Article และ the แตกต่างกันได้อย่างถูกต้องตามบริบท?',
        options: [
          { id: 'A', text: 'I like music. / The music at the concert was amazing.' },
          { id: 'B', text: 'I like the music. / Music at the concert was amazing.' },
          { id: 'C', text: 'I like a music. / The music at the concert was amazing.' },
          { id: 'D', text: 'I like music. / A music at the concert was amazing.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ประโยคแรกพูดถึงดนตรีทั่วไป (Zero Article) ประโยคหลังเจาะจงดนตรีในคอนเสิร์ต (The music)',
        distractorExplanations: {
          B: 'สลับความหมายทั่วไปกับเจาะจง',
          C: 'music นับไม่ได้ ใช้ a ไม่ได้',
          D: 'music นับไม่ได้ ใช้ A ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดไม่ใส่ Article ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'play football, have lunch, speak Thai, by bus' },
          { id: 'B', text: 'play the football, have lunch, speak Thai, by bus' },
          { id: 'C', text: 'play football, have a lunch, speak the Thai, by bus' },
          { id: 'D', text: 'play football, have lunch, speak Thai, by the bus' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'กีฬา มื้ออาหารทั่วไป ภาษา และ by + พาหนะ ล้วนใช้ Zero Article',
        distractorExplanations: {
          B: 'play the football ผิด',
          C: 'have a lunch (ไม่มีคำขยาย) และ speak the Thai ผิด',
          D: 'by the bus ผิด',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ Zero Article ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Trees produce oxygen.' },
          { id: 'B', text: 'Teacher helps students every day.' },
          { id: 'C', text: 'We study science on Monday.' },
          { id: 'D', text: 'Coffee keeps me awake.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Teacher เป็นคำนามนับได้เอกพจน์ ใช้ลอย ๆ แบบ Zero Article ไม่ได้ ต้องเป็น Teachers help หรือ A teacher helps',
        distractorExplanations: {
          A: 'Trees พหูพจน์ทั่วไปและ oxygen นับไม่ได้ ถูกต้อง',
          C: 'science ชื่อวิชาและ Monday ชื่อวัน ถูกต้อง',
          D: 'Coffee นับไม่ได้ทั่วไป ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้ "the" ได้ถูกต้องแม้จะเป็นมื้ออาหารหรือชื่อประเทศ?',
        options: [
          { id: 'A', text: 'We visited the Thailand last year.' },
          { id: 'B', text: 'The breakfast you made was delicious.' },
          { id: 'C', text: 'I eat the breakfast at 8 a.m. every day.' },
          { id: 'D', text: 'She lives in the Bangkok.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'The breakfast you made เจาะจงมื้ออาหารที่คุณทำ จึงใช้ The ได้ถูกต้อง',
        distractorExplanations: {
          A: 'Thailand ไม่ใช้ the',
          C: 'มื้ออาหารทั่วไปไม่ใช้ the',
          D: 'ชื่อเมือง Bangkok ไม่ใช้ the',
        },
      },
      {
        promptTh: 'ประโยคใดหมายถึงการไปโรงเรียนเพื่อเรียนหนังสือตามปกติ?',
        options: [
          { id: 'A', text: 'Tom goes to school at 7:30.' },
          { id: 'B', text: 'Tom goes to a school at 7:30.' },
          { id: 'C', text: 'Tom goes to the school at 7:30.' },
          { id: 'D', text: 'Tom goes to schools at 7:30.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'go to school (Zero Article) หมายถึงไปเรียนตามหน้าที่นักเรียน',
        distractorExplanations: {
          B: 'a school หมายถึงโรงเรียนแห่งหนึ่ง',
          C: 'the school เน้นตัวอาคารหรือไปทำธุระอื่น',
          D: 'go to schools ผิดสำนวน',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องตามหลักการใช้ Article?',
        options: [
          { id: 'A', text: 'She likes the dogs because they are cute.' },
          { id: 'B', text: 'Honesty is the best policy.' },
          { id: 'C', text: 'He went to Chiang Mai by the car.' },
          { id: 'D', text: 'We had the math class at nine.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Honesty เป็นคำนามนามธรรมทั่วไป ใช้ Zero Article และ the best ใช้ the หน้าขั้นสูงสุดถูกต้อง',
        distractorExplanations: {
          A: 'กล่าวถึงสุนัขโดยทั่วไปไม่ควรใส่ the',
          C: 'by car ไม่ใส่ the',
          D: 'math class มักใช้ math class หรือ a math class ไม่ใช่ the math class แบบไม่เจาะจง',
        },
      },
    ],
    summary: [
      'Zero Article (ไม่ใส่ a/an/the) ใช้หน้าคำนามพหูพจน์และคำนามนับไม่ได้เมื่อกล่าวถึงสิ่งนั้นโดยทั่วไป (เช่น I like music. / Cats are cute.)',
      'ชื่อวิชา ภาษา กีฬา มื้ออาหารทั่วไป ชื่อคน/เมือง/ประเทศส่วนใหญ่ และสำนวน by + พาหนะ ไม่ต้องใส่ Article',
      'คำนามนับได้เอกพจน์ห้ามใช้ Zero Article เดี่ยว ๆ และหากต้องการเจาะจงสิ่งใดเป็นพิเศษให้ใช้ the',
    ],
    summaryEn: 'Zero article expresses general reference with plural/uncountable nouns and is used before languages, subjects, sports, meals, and by + transport.',
    relatedLessons: ['F-M05-L03', 'F-M05-L02', 'F-M05-L05'],
    nextLessonId: 'F-M05-L05',
  }),

  // =========================================================================
  // F-M05-L05: Demonstratives
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L05',
    titleEn: 'Demonstratives: this, that, these, those',
    titleTh: 'คำชี้เฉพาะ: this, that, these, those',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L01', 'F-M05-L02'],
    objectives: [
      {
        th: 'จับคู่ this, that, these, those กับคำนามเอกพจน์ นามนับไม่ได้ และนามพหูพจน์ได้ถูกต้อง',
        en: 'Match this, that, these, and those with singular, uncountable, and plural nouns accurately.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะความแตกต่างระหว่างการใช้ชี้ใกล้ (this/these) กับชี้ไกล (that/those) และหน้าที่ Determiner vs Pronoun',
        en: 'Distinguish near (this/these) vs. far (that/those) reference and Determiner vs. Pronoun functions.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ Demonstratives ทั้งแบบนำหน้าคำนาม (Det) และใช้เดี่ยว (Pron) ในประโยคได้ถูกต้อง',
        en: 'Use demonstratives correctly both as determiners before nouns and as standalone pronouns.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Demonstratives (this, that, these, those) คือคำชี้เฉพาะระยะใกล้-ไกลและจำนวน โดย this/that ใช้กับนามเอกพจน์หรือนามนับไม่ได้ (ใกล้/ไกล) และ these/those ใช้กับนามพหูพจน์ (ใกล้/ไกล) เมื่อวางหน้าคำนามทำหน้าที่เป็น Determiner (Det) และเมื่อใช้เดี่ยว ๆ แทนคำนามทำหน้าที่เป็น Pronoun (Pron)',
      en: 'Demonstratives (this, that, these, those) indicate distance and number: this/that pair with singular or uncountable nouns (near/far), while these/those pair with plural nouns (near/far). They function as Determiners (Det) before a noun and as Pronouns (Pron) when standing alone.',
      altNoteTh: 'ตามกรอบการสอนของบทเรียนนี้ เมื่อ this/that/these/those ใช้เดี่ยวไม่มีคำนามตามหลัง ให้จัดชนิดคำเป็น Pronoun (Pron)',
    },
    concepts: [
      {
        headingTh: '1. กฎการจับคู่จำนวนและระยะทาง (Number & Distance)',
        explanationTh: 'this (นี่) = ใกล้ + เอกพจน์/นับไม่ได้ (this book, this water); that (นั่น) = ไกล + เอกพจน์/นับไม่ได้ (that house, that music); these (เหล่านี้) = ใกล้ + พหูพจน์ (these books); those (เหล่านั้น) = ไกล + พหูพจน์ (those houses)',
        whyItMattersTh: 'ข้อผิดพลาดที่พบบ่อยที่สุดคือการนำ this/that ไปใช้กับนามพหูพจน์ เช่น this books แทนที่จะใช้ these books',
      },
      {
        headingTh: '2. หน้าที่ Determiner (Det) vs Pronoun (Pron)',
        explanationTh: 'เมื่อวางหน้าคำนามเพื่อขยายและชี้เฉพาะ เช่น "This book is new." คำว่า This เป็น Determiner (Det) แต่เมื่อวางเดี่ยวไม่มีคำนามตามหลัง เช่น "This is a new book." หรือ "I like those." คำว่า This และ those ทำหน้าที่เป็น Pronoun (Pron)',
        whyItMattersTh: 'ช่วยให้อ่านโครงสร้างประโยคและวิเคราะห์ชนิดคำ (Word Class) ได้แม่นยำตามบริบทจริง',
      },
    ],
    rules: [
      {
        ruleTh: 'this และ that ต้องตามด้วยคำนามเอกพจน์ หรือคำนามนับไม่ได้เท่านั้น (ใช้กริยาเอกพจน์)',
        scopeTh: 'ใช้ทั้งในรูป Determiner และ Pronoun',
      },
      {
        ruleTh: 'these และ those ต้องตามด้วยคำนามพหูพจน์เท่านั้น (ใช้กริยาพหูพจน์)',
        scopeTh: 'ใช้ทั้งในรูป Determiner และ Pronoun',
      },
      {
        ruleTh: 'เมื่อมีคำนามตามหลัง this/that/these/those เป็น Determiner (Det) แต่เมื่อใช้เดี่ยวเป็นประธานหรือกรรมจัดเป็น Pronoun (Pron)',
        scopeTh: 'ใช้ในการวิเคราะห์ชนิดคำและโครงสร้างวลี',
      },
    ],
    patterns: [
      {
        formula: 'Det (this/that) + N(sg/uncount)  |  Det (these/those) + N(pl)  |  Pron (this/that/these/those) + V',
        symbols: [
          { symbol: 'Det', meaningTh: 'วางหน้าคำนามเพื่อชี้เฉพาะ' },
          { symbol: 'Pron', meaningTh: 'ใช้เดี่ยวแทนคำนาม' },
        ],
        usageNoteTh: 'สังเกตกริยาให้ตรงกันด้วย: This/That + is/was, These/Those + are/were',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'This pen is blue.',
        translationTh: 'ปากกาด้ามนี้สีน้ำเงิน',
        analysisTh: 'This วางหน้าคำนามเอกพจน์ pen จึงเป็น Determiner (Det) ชี้สิ่งใกล้',
        tokens: [
          { text: 'This', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative Determiner (ใกล้/เอกพจน์)' },
          { text: 'pen', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามเอกพจน์' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb เอกพจน์' },
          { text: 'blue', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'These apples are sweet.',
        translationTh: 'แอปเปิลเหล่านี้รสหวาน',
        analysisTh: 'These ใช้กับคำนามพหูพจน์ apples และกริยาพหูพจน์ are',
        tokens: [
          { text: 'These', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative Determiner (ใกล้/พหูพจน์)' },
          { text: 'apples', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามพหูพจน์' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb พหูพจน์' },
          { text: 'sweet', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'That is my backpack.',
        translationTh: 'นั่นคือกระเป๋าเป้ของฉัน',
        analysisTh: 'That ใช้เดี่ยว ๆ ไม่มีคำนามตามหลัง จึงเป็น Demonstrative Pronoun (Pron)',
        tokens: [
          { text: 'That', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Demonstrative Pronoun (ใช้เดี่ยว)' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb เอกพจน์' },
          { text: 'my', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'backpack', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'I want those shoes.',
        translationTh: 'ฉันอยากได้รองเท้าคู่นั้น',
        analysisTh: 'shoes เป็นคำนามพหูพจน์ จึงใช้ those (ไกล/พหูพจน์)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'want', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'those', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative Determiner (ไกล/พหูพจน์)' },
          { text: 'shoes', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์' },
        ],
      },
      {
        level: 'hard',
        sentence: 'This coffee tastes bitter.',
        translationTh: 'กาแฟแก้วนี้รสขม',
        analysisTh: 'coffee เป็นคำนามนับไม่ได้ จึงใช้กับ This และกริยาเอกพจน์ tastes',
        tokens: [
          { text: 'This', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative Determiner กับนามนับไม่ได้' },
          { text: 'coffee', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามนับไม่ได้' },
          { text: 'tastes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb เอกพจน์' },
          { text: 'bitter', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่ใช้ Demonstrative เป็น Determiner',
      sentence: 'These apples are sweet.',
      translationTh: 'แอปเปิลเหล่านี้รสหวาน',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det These] [N apples]] [VP [V are] [AdjP [Adj sweet]]]]',
    },
    comparisons: [
      {
        structureA: 'Demonstrative Determiner (Det + N)',
        structureB: 'Demonstrative Pronoun (Pron เดี่ยว)',
        differenceTh: 'ถ้ามีคำนามตามหลังคือ Determiner แต่ถ้าใช้เดี่ยวแทนคำนามคือ Pronoun',
        exampleA: 'These books are interesting.',
        exampleB: 'These are interesting books.',
      },
      {
        structureA: 'this / that (เอกพจน์ / นับไม่ได้)',
        structureB: 'these / those (พหูพจน์)',
        differenceTh: 'this/that ใช้กับนามเอกพจน์และนับไม่ได้ ส่วน these/those ใช้กับนามพหูพจน์เท่านั้น',
        exampleA: 'That water is clean.',
        exampleB: 'Those bottles are clean.',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ this / that กับเวลาและการแนะนำตัวทางโทรศัพท์',
        detailTh: 'this/these มักใช้กับเหตุการณ์ปัจจุบันหรือสิ่งที่กำลังพูดถึง (this morning, these days) ส่วน that/those ใช้กับอดีตหรือสิ่งที่เพิ่งจบไป (that day) นอกจากนี้ในการพูดโทรศัพท์ใช้ "This is..." เพื่อแนะนำตัวเอง',
        example: 'Hello, this is Nida speaking.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'This books are very expensive.',
        corrected: 'These books are very expensive.',
        whyTh: 'books เป็นคำนามพหูพจน์ ต้องใช้ These (ไม่ใช่ This)',
      },
      {
        incorrect: 'Those student is from Chiang Mai.',
        corrected: 'That student is from Chiang Mai.',
        whyTh: 'student เป็นเอกพจน์และกริยาคือ is จึงต้องใช้ That (ไม่ใช่ Those)',
      },
      {
        incorrect: 'These information is helpful.',
        corrected: 'This information is helpful.',
        whyTh: 'information เป็นคำนามนับไม่ได้ ใช้กับ These ไม่ได้ ต้องใช้ This/That',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เติมคำที่ถูกต้อง: ____ flowers in my hand smell great. (This / These)',
        acceptedAnswers: ['These', 'these'],
        explanationTh: 'flowers เป็นพหูพจน์และอยู่ใกล้ (in my hand) จึงใช้ These',
        hints: ['flowers เติม -s เป็นพหูพจน์'],
      },
      {
        promptTh: 'ในประโยค "Those are my keys." คำว่า "Those" ทำหน้าที่เป็นชนิดคำใด?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Determiner (Det)' },
          { id: 'B', text: 'Pronoun (Pron)' },
          { id: 'C', text: 'Noun (N)' },
          { id: 'D', text: 'Adjective (Adj)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Those อยู่เดี่ยว ๆ หน้ากริยา are โดยไม่มีคำนามตามหลัง จึงเป็น Pronoun (Pron)',
        hints: ['มีคำนามตามหลัง Those ติดกันหรือไม่?'],
      },
      {
        promptTh: 'ข้อใดใช้กับคำนามนับไม่ได้ "milk" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'these milk' },
          { id: 'B', text: 'those milk' },
          { id: 'C', text: 'this milk' },
          { id: 'D', text: 'these milks' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'milk เป็นคำนามนับไม่ได้ ใช้คู่กับ this หรือ that (ไม่ใช้ these/those)',
        hints: ['คำนามนับไม่ได้ใช้เหมือนเอกพจน์'],
      },
      {
        promptTh: 'เติมคำชี้เฉพาะระยะไกล: Look at ____ birds flying in the sky over there.',
        acceptedAnswers: ['those'],
        explanationTh: 'birds เป็นพหูพจน์และอยู่ไกล (over there) จึงใช้ those',
        hints: ['อยู่ไกล (over there) + พหูพจน์ (birds)'],
      },
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: That car ____ very fast. (is / are)',
        acceptedAnswers: ['is'],
        explanationTh: 'That car เป็นเอกพจน์ จึงใช้กริยา is',
        hints: ['That ใช้กับเอกพจน์'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง',
        options: [
          { id: 'A', text: 'This shoes are too small for me.' },
          { id: 'B', text: 'These shoes are too small for me.' },
          { id: 'C', text: 'That shoes are too small for me.' },
          { id: 'D', text: 'These shoe is too small for me.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'shoes เป็นพหูพจน์ จึงต้องใช้ These shoes are',
      },
      {
        promptTh: 'ในประโยค "I prefer that jacket." คำว่า "that" มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Pronoun (Pron)' },
          { id: 'B', text: 'Determiner (Det)' },
          { id: 'C', text: 'Adverb (Adv)' },
          { id: 'D', text: 'Preposition (P)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'that วางหน้าคำนาม jacket จึงเป็น Determiner (Det)',
      },
      {
        promptTh: 'แก้คำที่ผิด: "These water tastes strange." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['This', 'That'],
        explanationTh: 'water เป็นคำนามนับไม่ได้ ต้องใช้ This หรือ That แทน These',
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: Who are ____ people standing across the street?',
        acceptedAnswers: ['those'],
        explanationTh: 'people เป็นคำนามพหูพจน์และอยู่ไกล (across the street) จึงใช้ those',
      },
      {
        promptTh: 'ข้อใดใช้ Demonstrative เป็น Pronoun ทั้งคู่?',
        options: [
          { id: 'A', text: 'This is mine, and that is yours.' },
          { id: 'B', text: 'This bag is mine, and that bag is yours.' },
          { id: 'C', text: 'These pens are blue.' },
          { id: 'D', text: 'I like that song.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทั้ง This และ that ในข้อ A ใช้เดี่ยวไม่มีคำนามตามหลัง จึงเป็น Pronoun ทั้งคู่',
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'This homework is easy.' },
          { id: 'B', text: 'Those children are polite.' },
          { id: 'C', text: 'That mountains look tall.' },
          { id: 'D', text: 'These cookies taste great.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'mountains เป็นพหูพจน์ ต้องใช้ Those mountains ไม่ใช่ That mountains',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ this/that/these/those ถูกต้อง?',
        options: [
          { id: 'A', text: 'This books belong to Suda.' },
          { id: 'B', text: 'Those rice is from Thailand.' },
          { id: 'C', text: 'These students are ready for the test.' },
          { id: 'D', text: 'That glasses are broken.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'These + students (พหูพจน์) + are ถูกต้องสอดคล้องกันทั้งหมด',
        distractorExplanations: {
          A: 'books เป็นพหูพจน์ ใช้ This ไม่ได้',
          B: 'rice นับไม่ได้ ใช้ Those และ is คู่กันไม่ได้ ต้องใช้ That rice',
          D: 'glasses เป็นพหูพจน์ ต้องใช้ Those glasses',
        },
      },
      {
        promptTh: 'ข้อใดวิเคราะห์ชนิดคำของ "this" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: '"This is my desk." → Determiner' },
          { id: 'B', text: '"This desk is mine." → Pronoun' },
          { id: 'C', text: '"I want this." → Pronoun' },
          { id: 'D', text: '"I like this color." → Pronoun' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ใน "I want this." คำว่า this ใช้เดี่ยวเป็นกรรม จึงเป็น Pronoun',
        distractorExplanations: {
          A: 'This ใช้เดี่ยวเป็น Pronoun',
          B: 'This วางหน้า desk เป็น Determiner',
          D: 'this วางหน้า color เป็น Determiner',
        },
      },
      {
        promptTh: 'เติมคำให้เหมาะสมกับบริบท: "Can you hand me ____ pencils on the shelf over there?"',
        options: [
          { id: 'A', text: 'this' },
          { id: 'B', text: 'that' },
          { id: 'C', text: 'these' },
          { id: 'D', text: 'those' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'pencils เป็นพหูพจน์และอยู่ไกล (on the shelf over there) จึงใช้ those',
        distractorExplanations: {
          A: 'this ใช้กับเอกพจน์ใกล้',
          B: 'that ใช้กับเอกพจน์ไกล',
          C: 'these ใช้กับพหูพจน์ใกล้',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'This news is exciting.' },
          { id: 'B', text: 'Those men work here.' },
          { id: 'C', text: 'These advice is useful.' },
          { id: 'D', text: 'That tree is very old.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'advice เป็นคำนามนับไม่ได้ ใช้ These ไม่ได้ ต้องใช้ This/That advice',
        distractorExplanations: {
          A: 'news นับไม่ได้ ใช้ This news is ถูกต้อง',
          B: 'men เป็นพหูพจน์ ใช้ Those men work ถูกต้อง',
          D: 'tree เอกพจน์ ใช้ That tree is ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Demonstratives ทั้งแบบชี้ใกล้และชี้ไกลถูกต้อง?',
        options: [
          { id: 'A', text: 'This chair here is mine, and that chair there is yours.' },
          { id: 'B', text: 'That chair here is mine, and this chair there is yours.' },
          { id: 'C', text: 'These chair here is mine, and those chair there is yours.' },
          { id: 'D', text: 'This chairs here are mine, and that chairs there are yours.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'here (ใกล้) ใช้ This chair และ there (ไกล) ใช้ that chair',
        distractorExplanations: {
          B: 'สลับระยะใกล้-ไกลผิด',
          C: 'chair เป็นเอกพจน์ ใช้ These/those ไม่ได้',
          D: 'chairs เป็นพหูพจน์ ใช้ This/that ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำพูดแนะนำตัวทางโทรศัพท์ได้ถูกต้องเป็นธรรมชาติ?',
        options: [
          { id: 'A', text: 'Hello, I am Tom speaking.' },
          { id: 'B', text: 'Hello, this is Tom speaking.' },
          { id: 'C', text: 'Hello, these is Tom speaking.' },
          { id: 'D', text: 'Hello, those is Tom speaking.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'การแนะนำตัวทางโทรศัพท์ในภาษาอังกฤษนิยมใช้ This is [ชื่อ] speaking.',
        distractorExplanations: {
          A: 'ทางโทรศัพท์นิยมใช้ This is... แทน I am...',
          C: 'these ใช้กับ is ไม่ได้',
          D: 'those ใช้กับ is ไม่ได้',
        },
      },
    ],
    summary: [
      'this (ใกล้) และ that (ไกล) ใช้กับคำนามเอกพจน์และคำนามนับไม่ได้ ส่วน these (ใกล้) และ those (ไกล) ใช้กับคำนามพหูพจน์',
      'เมื่อวางหน้าคำนามทำหน้าที่เป็น Determiner (Det) เช่น This book; เมื่อใช้เดี่ยวทำหน้าที่เป็น Pronoun (Pron) เช่น This is my book.',
      'ต้องตรวจความสอดคล้องของกริยาด้วยเสมอ: this/that + is, these/those + are',
    ],
    summaryEn: 'This/that pair with singular/uncountable nouns and these/those with plural nouns; they act as Det before nouns and Pron when standalone.',
    relatedLessons: ['F-M05-L01', 'F-M05-L03', 'F-M05-L06'],
    nextLessonId: 'F-M05-L06',
  }),

  // =========================================================================
  // F-M05-L06: Possessive Determiners
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L06',
    titleEn: 'Possessive Determiners vs. Possessive Pronouns',
    titleTh: 'คำกำหนดนามแสดงความเป็นเจ้าของ (my, your, his, her, its, our, their)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L05'],
    objectives: [
      {
        th: 'จดจำและใช้ Possessive Determiners (my, your, his, her, its, our, their) ให้ตรงกับผู้ครอบครองได้',
        en: 'Recall and match possessive determiners (my, your, his, her, its, our, their) to their antecedents.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะความแตกต่างระหว่าง Possessive Determiners (my + N) กับ Possessive Pronouns (mine) ได้',
        en: 'Distinguish possessive determiners (my + noun) from possessive pronouns (mine).',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ Possessive Determiners และ Possessive Pronouns ในประโยคได้ถูกต้องและไม่สับสน its กับ it’s',
        en: 'Use possessive determiners and pronouns accurately and avoid confusing "its" with "it\'s".',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Possessive Determiners (my, your, his, her, its, our, their) คือคำกำหนดนามแสดงความเป็นเจ้าของที่ต้องวางหน้าคำนามเสมอ (เช่น my book) แตกต่างจาก Possessive Pronouns (mine, yours, his, hers, ours, theirs) ที่ใช้เดี่ยวแทนทั้งคำแสดงความเป็นเจ้าของและคำนาม (เช่น This book is mine.)',
      en: 'Possessive determiners (my, your, his, her, its, our, their) express ownership before a noun (e.g., my book), whereas possessive pronouns (mine, yours, his, hers, ours, theirs) stand alone to replace the noun phrase (e.g., This book is mine.).',
      altNoteTh: 'Possessive Determiners ไม่เปลี่ยนรูปตามจำนวนของสิ่งที่ถูกครอบครอง (เช่น my book และ my books ใช้ my เหมือนกัน)',
    },
    concepts: [
      {
        headingTh: '1. ตาราง Possessive Determiners vs Possessive Pronouns',
        explanationTh: 'I → my / mine; you → your / yours; he → his / his; she → her / hers; it → its / (ไม่นิยมใช้เดี่ยว); we → our / ours; they → their / theirs สังเกตว่า my/your/her/our/their ต้องมีคำนามตามหลังเสมอ ส่วน mine/yours/hers/ours/theirs ห้ามมีคำนามตามหลัง',
        whyItMattersTh: 'ช่วยป้องกันความผิดพลาดอย่าง my is blue หรือ mine book is blue',
      },
      {
        headingTh: '2. ข้อควรระวัง: its vs it’s และ their vs there',
        explanationTh: 'its (ไม่มี apostrophe) เป็น Possessive Determiner แปลว่า "ของมัน" (The dog wagged its tail.) ส่วน it’s ย่อมาจาก it is หรือ it has (It’s raining.) และ their แปลว่า "ของพวกเขา" (their car) ต่างจาก there ที่แปลว่า "ที่นั่น"',
        whyItMattersTh: 'เป็นจุดที่ออกข้อสอบบ่อยมากและทำให้ความหมายของประโยคผิดพลาดได้ง่าย',
      },
    ],
    rules: [
      {
        ruleTh: 'Possessive Determiner (my, your, his, her, its, our, their) ต้องตามด้วยคำนาม (หรือ Adj + N) เสมอ และห้ามใช้ซ้อนกับ a/an/the (เช่น ไม่ใช้ the my book)',
        scopeTh: 'ใช้ในนามวลีทุกตำแหน่ง',
      },
      {
        ruleTh: 'Possessive Pronoun (mine, yours, his, hers, ours, theirs) ใช้แทนที่ทั้ง Determiner + Noun จึงห้ามวางหน้าคำนาม',
        scopeTh: 'ใช้เป็นประธาน กรรม หรือส่วนเติมเต็มของประโยค',
      },
    ],
    patterns: [
      {
        formula: 'Det(Possessive) + (Adj) + N   vs.   Pron(Possessive) [standalone]',
        symbols: [
          { symbol: 'Det(Possessive)', meaningTh: 'my, your, his, her, its, our, their' },
          { symbol: 'Pron(Possessive)', meaningTh: 'mine, yours, his, hers, ours, theirs' },
        ],
        usageNoteTh: 'คำว่า his ใช้ได้ทั้งสองตำแหน่ง: This is his pen. (Det) / This pen is his. (Pron)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'My brother plays guitar.',
        translationTh: 'พี่ชายของฉันเล่นกีตาร์',
        analysisTh: 'My เป็น Possessive Determiner วางหน้าคำนาม brother',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'brother', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามเอกพจน์' },
          { text: 'plays', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'guitar', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนาม' },
        ],
      },
      {
        level: 'easy',
        sentence: 'This notebook is mine.',
        translationTh: 'สมุดเล่มนี้เป็นของฉัน',
        analysisTh: 'mine เป็น Possessive Pronoun ใช้เดี่ยวไม่ต้องมีคำนามตามหลัง',
        tokens: [
          { text: 'This', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative determiner' },
          { text: 'notebook', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามเอกพจน์' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb' },
          { text: 'mine', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'SC', noteTh: 'Possessive pronoun' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The cat licked its paws.',
        translationTh: 'แมวเลียอุ้งเท้าของมัน',
        analysisTh: 'its เป็น Possessive Determiner ของ The cat และไม่ใช้ apostrophe',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'cat', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามเอกพจน์' },
          { text: 'licked', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'its', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner ของสัตว์/สิ่งของ' },
          { text: 'paws', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Their classroom is bigger than ours.',
        translationTh: 'ห้องเรียนของพวกเขาใหญ่กว่าของเรา',
        analysisTh: 'Their เป็น Det นำหน้า classroom ส่วน ours เป็น Pron ใช้เดี่ยวแทน our classroom',
        tokens: [
          { text: 'Their', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'classroom', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามเอกพจน์' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb' },
          { text: 'bigger', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'คุณศัพท์ขั้นกว่า' },
          { text: 'than', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำเชื่อมเปรียบเทียบ' },
          { text: 'ours', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Possessive pronoun (= our classroom)' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Her parents praised her new project.',
        translationTh: 'พ่อแม่ของเธอชื่นชมโครงงานใหม่ของเธอ',
        analysisTh: 'Her ทั้งสองตำแหน่งเป็น Possessive Determiner ขยาย parents (พหูพจน์) และ new project (เอกพจน์)',
        tokens: [
          { text: 'Her', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'parents', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามพหูพจน์' },
          { text: 'praised', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'her', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'new', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'project', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามเอกพจน์' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่ใช้ Possessive Determiner และ Possessive Pronoun',
      sentence: 'This notebook is mine.',
      translationTh: 'สมุดเล่มนี้เป็นของฉัน',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det This] [N notebook]] [VP [V is] [NP [Pron mine]]]]',
    },
    comparisons: [
      {
        structureA: 'Possessive Determiner (my, your, her, our, their)',
        structureB: 'Possessive Pronoun (mine, yours, hers, ours, theirs)',
        differenceTh: 'Possessive Determiner ต้องมีคำนามตามหลังเสมอ ส่วน Possessive Pronoun ใช้เดี่ยวแทนคำนาม ไม่ต้องมีคำนามตามหลัง',
        exampleA: 'That is your seat.',
        exampleB: 'That seat is yours.',
      },
      {
        structureA: 'its (แสดงความเป็นเจ้าของ)',
        structureB: "it's (it is / it has)",
        differenceTh: 'its ไม่มี apostrophe ใช้แสดงความเป็นเจ้าของหน้าคำนาม ส่วน it’s เป็นรูปย่อของ it is หรือ it has',
        exampleA: 'The bird hurt its wing.',
        exampleB: "It's flying back to the nest.",
      },
    ],
    exceptions: [
      {
        titleTh: 'โครงสร้าง a friend of mine (Double Genitive)',
        detailTh: 'เมื่อต้องการบอกว่า "เพื่อนคนหนึ่งของฉัน" ไม่ใช้ a my friend (เพราะ Det ซ้อนกันไม่ได้) แต่ให้ใช้ a friend of mine (of + Possessive Pronoun)',
        example: 'He is a good friend of mine.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'This bag is my.',
        corrected: 'This bag is mine.',
        whyTh: 'my เป็น Determiner ใช้เดี่ยวไม่ได้ ต้องใช้ Possessive Pronoun คือ mine',
      },
      {
        incorrect: 'The dog chased it’s tail.',
        corrected: 'The dog chased its tail.',
        whyTh: 'การแสดงความเป็นเจ้าของของ it ใช้ its (ไม่มี apostrophe) ส่วน it’s ย่อมาจาก it is/it has',
      },
      {
        incorrect: 'She lost the her keys.',
        corrected: 'She lost her keys.',
        whyTh: 'ห้ามวาง article (the/a/an) ซ้อนกับ Possessive Determiner (her)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เติมคำแสดงความเป็นเจ้าของ: Suda forgot ____ umbrella at home.',
        acceptedAnswers: ['her'],
        explanationTh: 'Suda เป็นผู้หญิง ใช้ Possessive Determiner หน้า umbrella คือ her',
        hints: ['หน้าคำนาม umbrella ต้องใช้ Possessive Determiner ของผู้หญิง'],
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: These books are ____. (our / ours)',
        acceptedAnswers: ['ours'],
        explanationTh: 'ไม่มีคำนามตามหลัง จึงใช้ Possessive Pronoun คือ ours',
        hints: ['ใช้เดี่ยวท้ายประโยค ไม่มีคำนามตามหลัง'],
      },
      {
        promptTh: 'ข้อใดใช้ "its" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The company changed it’s logo.' },
          { id: 'B', text: 'The company changed its logo.' },
          { id: 'C', text: 'Its a rainy day today.' },
          { id: 'D', text: 'The cat washed it tail.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'its logo แสดงความเป็นเจ้าของโดยไม่ใส่ apostrophe',
        hints: ['ของมัน = its (ไม่มีเครื่องหมาย apostrophe)'],
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: We finished ____ homework early.',
        acceptedAnswers: ['our'],
        explanationTh: 'ประธานคือ We และมีคำนาม homework ตามหลัง จึงใช้ our',
        hints: ['We → ____ + คำนาม'],
      },
      {
        promptTh: 'ข้อใดใช้ Possessive Pronoun ถูกต้อง?',
        options: [
          { id: 'A', text: 'That bike is him.' },
          { id: 'B', text: 'That bike is hers.' },
          { id: 'C', text: 'That bike is her.' },
          { id: 'D', text: 'That bike is their.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'hers เป็น Possessive Pronoun ใช้เดี่ยวท้ายประโยคได้ถูกต้อง',
        hints: ['มองหาคำที่ลงท้ายด้วย -s (yours, hers, ours, theirs) หรือ mine/his'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง',
        options: [
          { id: 'A', text: 'Mine phone is on the desk.' },
          { id: 'B', text: 'My phone is on the desk.' },
          { id: 'C', text: 'The my phone is on the desk.' },
          { id: 'D', text: 'Me phone is on the desk.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'My เป็น Determiner วางหน้าคำนาม phone โดยไม่ซ้อนกับ the',
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: Your room is clean, and ____ is clean too. (ใช้คำแทน my room)',
        acceptedAnswers: ['mine'],
        explanationTh: 'mine แทนที่ my room ได้โดยไม่ต้องมีคำนามตามหลัง',
      },
      {
        promptTh: 'แก้คำที่ผิดในประโยค: "The students handed in there assignments." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['their'],
        explanationTh: 'แสดงความเป็นเจ้าของของ The students ใช้ their ไม่ใช่ there',
      },
      {
        promptTh: 'ข้อใดใช้ "a friend of..." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a my friend' },
          { id: 'B', text: 'a friend of me' },
          { id: 'C', text: 'a friend of mine' },
          { id: 'D', text: 'my a friend' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'โครงสร้างมาตรฐานคือ a friend of mine',
      },
      {
        promptTh: 'ในประโยค "Their ideas are better than yours." คำว่า "Their" และ "yours" เป็นชนิดคำใดตามลำดับ?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Det, Det' },
          { id: 'B', text: 'Pron, Pron' },
          { id: 'C', text: 'Det, Pron' },
          { id: 'D', text: 'Pron, Det' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Their วางหน้าคำนาม ideas จึงเป็น Det ส่วน yours ใช้เดี่ยวจึงเป็น Pron',
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'His sister lives in Phuket.' },
          { id: 'B', text: 'Is this pen yours?' },
          { id: 'C', text: 'The tree lost it’s leaves in autumn.' },
          { id: 'D', text: 'Our teacher gave us extra time.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ต้องใช้ its leaves (ไม่มี apostrophe) ไม่ใช่ it’s',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเติมคำแสดงความเป็นเจ้าของได้ถูกต้องทั้งสองช่อง: "____ house is near the park, while ____ is near the station."',
        options: [
          { id: 'A', text: 'Our / theirs' },
          { id: 'B', text: 'Ours / their' },
          { id: 'C', text: 'Our / their' },
          { id: 'D', text: 'Ours / theirs' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ช่องแรกมีคำนาม house ตามหลังใช้ Our (Det) ช่องที่สองไม่มีคำนามใช้ theirs (Pron)',
        distractorExplanations: {
          B: 'สลับ Det กับ Pron ผิดตำแหน่ง',
          C: 'their ต้องมีคำนามตามหลัง',
          D: 'Ours วางหน้าคำนาม house ไม่ได้',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ its และ it’s ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: "Look at that bird; its wing is hurt, so it's resting." },
          { id: 'B', text: "Look at that bird; it's wing is hurt, so its resting." },
          { id: 'C', text: 'Look at that bird; its wing is hurt, so its resting.' },
          { id: 'D', text: "Look at that bird; it's wing is hurt, so it's resting." },
        ],
        acceptedAnswers: ['A'],
        explanationTh: "its wing = ปีกของมัน (เจ้าของ), it's resting = it is resting",
        distractorExplanations: {
          B: "สลับ its กับ it's ผิดทั้งคู่",
          C: "its resting ขาด apostrophe (ต้องเป็น it's = it is)",
          D: "it's wing ใช้รูปย่อ it is ไม่ได้",
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'This laptop is his.' },
          { id: 'B', text: 'Are these keys yours?' },
          { id: 'C', text: 'That red car is her.' },
          { id: 'D', text: 'My shoes are under the chair.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ท้ายประโยคไม่มีคำนามตามหลัง ต้องใช้ Possessive Pronoun คือ hers (ไม่ใช่ her)',
        distractorExplanations: {
          A: 'his ใช้เป็น Possessive Pronoun ได้ถูกต้อง',
          B: 'yours ใช้เดี่ยวถูกต้อง',
          D: 'My วางหน้า shoes ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Possessive Determiner กับคำนามพหูพจน์ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'mys books' },
          { id: 'B', text: 'hers friends' },
          { id: 'C', text: 'their children' },
          { id: 'D', text: 'theirs bags' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Possessive Determiner ไม่เติม -s แม้คำนามที่ตามหลังจะเป็นพหูพจน์ (their children)',
        distractorExplanations: {
          A: 'my ไม่เติม -s',
          B: 'hers เป็น Pronoun วางหน้า friends ไม่ได้ (ต้องใช้ her)',
          D: 'theirs เป็น Pronoun วางหน้า bags ไม่ได้ (ต้องใช้ their)',
        },
      },
      {
        promptTh: 'ข้อใดมีคำที่ทำหน้าที่เป็น Possessive Pronoun?',
        options: [
          { id: 'A', text: 'Her dress is very pretty.' },
          { id: 'B', text: 'We met their parents yesterday.' },
          { id: 'C', text: 'My bag is heavy, but yours looks light.' },
          { id: 'D', text: 'The dog buried its bone.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'yours ในข้อ C ใช้เดี่ยวแทน your bag จึงเป็น Possessive Pronoun',
        distractorExplanations: {
          A: 'Her วางหน้า dress เป็น Determiner',
          B: 'their วางหน้า parents เป็น Determiner',
          D: 'its วางหน้า bone เป็น Determiner',
        },
      },
      {
        promptTh: 'ข้อใดแก้ประโยค "She is a my cousin." ให้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She is the my cousin.' },
          { id: 'B', text: 'She is a cousin of mine.' },
          { id: 'C', text: 'She is mine cousin.' },
          { id: 'D', text: 'She is a cousin of me.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใช้โครงสร้าง a + N + of + Possessive Pronoun คือ a cousin of mine (หรือใช้ She is my cousin.)',
        distractorExplanations: {
          A: 'the กับ my ซ้อนกันไม่ได้',
          C: 'mine วางหน้าคำนามไม่ได้',
          D: 'หลัง of ต้องใช้ mine ไม่ใช่ me',
        },
      },
    ],
    summary: [
      'Possessive Determiners (my, your, his, her, its, our, their) ต้องวางหน้าคำนามเสมอ และไม่ใช้ซ้อนกับ a/an/the',
      'Possessive Pronouns (mine, yours, his, hers, ours, theirs) ใช้เดี่ยวแทนคำนาม ห้ามมีคำนามตามหลัง',
      'ระวังความต่างระหว่าง its (ของมัน) กับ it’s (it is / it has) และ their (ของพวกเขา) กับ there (ที่นั่น)',
    ],
    summaryEn: 'Possessive determiners precede nouns (my book), while possessive pronouns stand alone (mine); keep "its" distinct from "it\'s".',
    relatedLessons: ['F-M05-L05', 'F-M05-L07', 'F-M01-L02'],
    nextLessonId: 'F-M05-L07',
  }),

  // =========================================================================
  // F-M05-L07: Quantifiers (some/any/much/many)
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L07',
    titleEn: 'Quantifiers: some, any, much, and many',
    titleTh: 'คำบอกปริมาณ: some, any, much และ many',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L02'],
    objectives: [
      {
        th: 'เลือกใช้ some และ any ให้เหมาะกับประโยคบอกเล่า ปฏิเสธ และคำถามได้',
        en: 'Use some and any appropriately in affirmative, negative, and interrogative sentences.',
        bloom: 'recognition',
      },
      {
        th: 'จับคู่ much กับคำนามนับไม่ได้ และ many กับคำนามนับได้พหูพจน์ได้ถูกต้อง',
        en: 'Pair much with uncountable nouns and many with plural countable nouns accurately.',
        bloom: 'understanding',
      },
      {
        th: 'ใช้ Quantifiers (some, any, much, many, a lot of) ในการสื่อสารปริมาณได้อย่างถูกต้อง',
        en: 'Apply quantifiers (some, any, much, many, a lot of) accurately in sentences.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Quantifiers คือคำกำหนดนามบอกปริมาณ เช่น some, any, much, many ซึ่งต้องเลือกใช้ให้ตรงกับ "ความนับได้ของคำนาม" และ "ชนิดของประโยค" (บอกเล่า ปฏิเสธ คำถาม)',
      en: 'Quantifiers are determiners that express quantity, such as some, any, much, and many, chosen according to noun countability and sentence polarity (affirmative, negative, interrogative).',
      altNoteTh: 'a lot of / lots of ใช้ได้ทั้งกับคำนามนับได้พหูพจน์และคำนามนับไม่ได้ในประโยคบอกเล่า',
    },
    concepts: [
      {
        headingTh: '1. some vs any (ตามชนิดประโยค)',
        explanationTh: 'ทั้ง some และ any ใช้ได้กับคำนามนับได้พหูพจน์ (some books) และคำนามนับไม่ได้ (some water) โดยปกติ some ใช้ในประโยคบอกเล่า (I have some money.) ส่วน any ใช้ในประโยคปฏิเสธและคำถาม (I do not have any money. / Do you have any books?)',
        whyItMattersTh: 'การเลือก some หรือ any ผิดทำให้ประโยคปฏิเสธหรือคำถามฟังดูไม่เป็นธรรมชาติ',
      },
      {
        headingTh: '2. much vs many (ตามความนับได้ของคำนาม)',
        explanationTh: 'many ใช้กับคำนามนับได้พหูพจน์เท่านั้น (many students, many apples) ส่วน much ใช้กับคำนามนับไม่ได้เท่านั้น (much water, much time) โดย much มักพบบ่อยในประโยคปฏิเสธ คำถาม (How much...?) หรือภาษาทางการ ส่วนประโยคบอกเล่าทั่วไปนิยมใช้ a lot of แทน much',
        whyItMattersTh: 'ผู้เรียนมักใช้ many กับคำนามนับไม่ได้ เช่น many water หรือ many homework ซึ่งเป็นข้อผิดพลาดที่พบบ่อย',
      },
    ],
    rules: [
      {
        ruleTh: 'many + คำนามนับได้พหูพจน์ (many books) และ much + คำนามนับไม่ได้ (much water) เสมอ',
        scopeTh: 'ใช้ในทุกตำแหน่งนามวลี',
      },
      {
        ruleTh: 'some ใช้ในประโยคบอกเล่า และ any ใช้ในประโยคปฏิเสธและคำถามทั่วไป',
        scopeTh: 'ใช้กับคำนามนับได้พหูพจน์และคำนามนับไม่ได้',
      },
    ],
    patterns: [
      {
        formula: 'some/any + N(pl / uncountable)   |   many + N(pl)   |   much + N(uncountable)',
        symbols: [
          { symbol: 'N(pl)', meaningTh: 'คำนามนับได้พหูพจน์' },
          { symbol: 'N(uncountable)', meaningTh: 'คำนามนับไม่ได้' },
        ],
        usageNoteTh: 'ในคำถามถามปริมาณ: How many + N(pl)...? vs. How much + N(uncountable)...?',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I bought some apples.',
        translationTh: 'ฉันซื้อแอปเปิลมาจำนวนหนึ่ง',
        analysisTh: 'ประโยคบอกเล่า ใช้ some กับคำนามพหูพจน์ apples',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'some', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier ในประโยคบอกเล่า' },
          { text: 'apples', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She has many friends.',
        translationTh: 'เธอมีเพื่อนหลายคน',
        analysisTh: 'friends เป็นคำนามนับได้พหูพจน์ จึงใช้ many',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'has', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'many', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier กับนามพหูพจน์' },
          { text: 'friends', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We do not have much time.',
        translationTh: 'พวกเราไม่มีเวลามากนัก',
        analysisTh: 'time เป็นคำนามนับไม่ได้ และเป็นประโยคปฏิเสธ จึงใช้ much',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'do', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วย' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'A', noteTh: 'คำปฏิเสธ' },
          { text: 'have', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'much', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier กับนามนับไม่ได้' },
          { text: 'time', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับไม่ได้' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Are there any cookies left?',
        translationTh: 'ยังมีคุกกี้เหลืออยู่บ้างไหม?',
        analysisTh: 'ประโยคคำถามทั่วไป ใช้ any กับคำนามพหูพจน์ cookies',
        tokens: [
          { text: 'Are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักในประโยคคำถาม' },
          { text: 'there', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Dummy subject' },
          { text: 'any', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier ในประโยคคำถาม' },
          { text: 'cookies', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามพหูพจน์' },
          { text: 'left', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์ขยาย cookies' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Would you like some tea?',
        translationTh: 'คุณรับชาสักหน่อยไหมครับ/คะ?',
        analysisTh: 'คำถามที่เป็นการเสนอหรือขอร้องอย่างสุภาพ ใช้ some แทน any',
        tokens: [
          { text: 'Would', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยแสดงความสุภาพ' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'like', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'some', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ใช้ some ในประโยคเสนอของ' },
          { text: 'tea', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับไม่ได้' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Quantifier ในนามวลี',
      sentence: 'She has many friends.',
      translationTh: 'เธอมีเพื่อนหลายคน',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [V has] [NP [Det many] [N friends]]]]',
    },
    comparisons: [
      {
        structureA: 'many (นับได้พหูพจน์)',
        structureB: 'much (นับไม่ได้)',
        differenceTh: 'many ใช้กับสิ่งที่นับเป็นชิ้น/คนได้ในรูปพหูพจน์ ส่วน much ใช้กับสิ่งที่นับไม่ได้และไม่มีรูปพหูพจน์',
        exampleA: 'How many books did you read?',
        exampleB: 'How much water did you drink?',
      },
      {
        structureA: 'some (บอกเล่า / เสนอ-ขอ)',
        structureB: 'any (ปฏิเสธ / คำถามทั่วไป)',
        differenceTh: 'some ใช้ในประโยคบอกเล่าและการเสนอ/ขอร้อง ส่วน any ใช้ในประโยคปฏิเสธและคำถามทั่วไป',
        exampleA: 'There is some milk in the fridge.',
        exampleB: 'Is there any milk in the fridge?',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ some ในประโยคคำถาม (Offers & Requests)',
        detailTh: 'แม้ปกติคำถามจะใช้ any แต่ถ้าเป็นคำถามเพื่อ "เสนอ" (Would you like some...?) หรือ "ขอ" (Can I have some...?) ที่คาดหวังคำตอบว่าใช่ ให้ใช้ some',
        example: 'Can I have some water, please?',
      },
      {
        titleTh: 'การใช้ any ในประโยคบอกเล่า (ความหมายว่า "อันไหนก็ได้")',
        detailTh: 'any สามารถใช้ในประโยคบอกเล่าได้เมื่อมีความหมายว่า "ไม่จำกัด / อันไหนก็ได้" โดยตามด้วยนามเอกพจน์หรือพหูพจน์ เช่น You can choose any book you like.',
        example: 'Call me at any time.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He drank many water after running.',
        corrected: 'He drank a lot of (or much) water after running.',
        whyTh: 'water เป็นคำนามนับไม่ได้ ห้ามใช้ many ต้องใช้ much หรือ a lot of',
      },
      {
        incorrect: 'I do not have some money.',
        corrected: 'I do not have any money.',
        whyTh: 'ในประโยคปฏิเสธต้องใช้ any แทน some',
      },
      {
        incorrect: 'How much students are in this class?',
        corrected: 'How many students are in this class?',
        whyTh: 'students เป็นคำนามนับได้พหูพจน์ ต้องถามด้วย How many ไม่ใช่ How much',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เติม many หรือ much: How ____ sugar do you want in your coffee?',
        acceptedAnswers: ['much'],
        explanationTh: 'sugar เป็นคำนามนับไม่ได้ จึงใช้ How much',
        hints: ['sugar นับเป็นเม็ดโดยตรงไม่ได้'],
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: There aren’t ____ chairs in this room. (some / any)',
        acceptedAnswers: ['any'],
        explanationTh: 'ประโยคปฏิเสธ (aren’t) ใช้ any',
        hints: ['สังเกตคำว่า aren’t ซึ่งเป็นรูปปฏิเสธ'],
      },
      {
        promptTh: 'ข้อใดใช้ Quantifier กับคำนามได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'many information' },
          { id: 'B', text: 'much books' },
          { id: 'C', text: 'many students' },
          { id: 'D', text: 'a lot of book' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'many ใช้กับคำนามนับได้พหูพจน์ students ได้ถูกต้อง',
        hints: ['many + พหูพจน์, much + นับไม่ได้'],
      },
      {
        promptTh: 'เติมคำในคำถามเชิงขอร้องอย่างสุภาพ: Could I have ____ more rice, please?',
        acceptedAnswers: ['some'],
        explanationTh: 'เป็นคำถามขอร้องที่คาดหวังคำตอบรับ จึงใช้ some',
        hints: ['คำถามขอร้อง (Could I have...?) นิยมใช้ some แทน any'],
      },
      {
        promptTh: 'เติม many หรือ much: She didn’t make ____ mistakes in the exam.',
        acceptedAnswers: ['many'],
        explanationTh: 'mistakes เป็นคำนามนับได้พหูพจน์ จึงใช้ many',
        hints: ['mistakes เติม -s เป็นพหูพจน์'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง',
        options: [
          { id: 'A', text: 'We don’t have much homework today.' },
          { id: 'B', text: 'We don’t have many homework today.' },
          { id: 'C', text: 'We don’t have some homework today.' },
          { id: 'D', text: 'We don’t have many homeworks today.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'homework เป็นคำนามนับไม่ได้และประโยคเป็นปฏิเสธ จึงใช้ much homework',
      },
      {
        promptTh: 'เติม some หรือ any: Do you have ____ questions before we start?',
        acceptedAnswers: ['any'],
        explanationTh: 'ประโยคคำถามทั่วไป ใช้ any',
      },
      {
        promptTh: 'แก้คำที่ผิด: "How many money did you spend?" (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['much'],
        explanationTh: 'money เป็นคำนามนับไม่ได้ ต้องใช้ How much',
      },
      {
        promptTh: 'ข้อใดใช้คำถามเสนอของได้อย่างสุภาพและถูกต้อง?',
        options: [
          { id: 'A', text: 'Would you like any coffee?' },
          { id: 'B', text: 'Would you like some coffee?' },
          { id: 'C', text: 'Would you like many coffee?' },
          { id: 'D', text: 'Would you like a coffeees?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Would you like some...? เป็นรูปแบบมาตรฐานของการเสนออาหาร/เครื่องดื่ม',
      },
      {
        promptTh: 'ในประโยค "You can take any bus to the station." คำว่า "any" มีความหมายว่าอะไร?',
        options: [
          { id: 'A', text: 'ไม่มีเลย' },
          { id: 'B', text: 'คันไหนก็ได้' },
          { id: 'C', text: 'จำนวนมาก' },
          { id: 'D', text: 'เพียงเล็กน้อย' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'any ในประโยคบอกเล่าหมายถึง "อันไหนก็ได้ / ไม่จำกัด"',
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'There are some apples in the basket.' },
          { id: 'B', text: 'I didn’t see any birds in the tree.' },
          { id: 'C', text: 'She has much friends at school.' },
          { id: 'D', text: 'How many brothers do you have?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'friends เป็นคำนามนับได้พหูพจน์ ต้องใช้ many (หรือ a lot of) ไม่ใช่ much',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเติมคำได้ถูกต้องทั้งสองช่อง: "How ____ apples and how ____ juice do we need?"',
        options: [
          { id: 'A', text: 'many / much' },
          { id: 'B', text: 'much / many' },
          { id: 'C', text: 'many / many' },
          { id: 'D', text: 'much / much' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'apples นับได้พหูพจน์ใช้ many ส่วน juice นับไม่ได้ใช้ much',
        distractorExplanations: {
          B: 'สลับ many กับ much ผิด',
          C: 'juice นับไม่ได้ ใช้ many ไม่ได้',
          D: 'apples นับได้พหูพจน์ ใช้ much ไม่ได้',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ some และ any ถูกต้อง?',
        options: [
          { id: 'A', text: 'I need any help with this box.' },
          { id: 'B', text: 'We didn’t buy some bread.' },
          { id: 'C', text: 'There is some orange juice in the fridge.' },
          { id: 'D', text: 'Do you have some brothers?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ประโยคบอกเล่าใช้ some กับคำนามนับไม่ได้ orange juice ได้ถูกต้อง',
        distractorExplanations: {
          A: 'ประโยคบอกเล่าทั่วไปใช้ some help',
          B: 'ประโยคปฏิเสธต้องใช้ any bread',
          D: 'ประโยคคำถามทั่วไปใช้ any brothers',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Can I have some water, please?' },
          { id: 'B', text: 'They don’t have any time today.' },
          { id: 'C', text: 'There isn’t many traffic on Sunday.' },
          { id: 'D', text: 'How many pages did you write?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'traffic เป็นคำนามนับไม่ได้ ต้องใช้ much traffic ไม่ใช่ many traffic',
        distractorExplanations: {
          A: 'คำถามขอร้องใช้ some ถูกต้อง',
          B: 'ประโยคปฏิเสธใช้ any ถูกต้อง',
          D: 'pages นับได้พหูพจน์ใช้ How many ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Quantifier ในประโยคบอกเล่าได้เป็นธรรมชาติและถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'She has a lot of books in her room.' },
          { id: 'B', text: 'She has much books in her room.' },
          { id: 'C', text: 'She has any books in her room.' },
          { id: 'D', text: 'She has many book in her room.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'a lot of ใช้ได้กับคำนามพหูพจน์ books ในประโยคบอกเล่าได้เป็นธรรมชาติ',
        distractorExplanations: {
          B: 'books เป็นพหูพจน์ ใช้ much ไม่ได้',
          C: 'ประโยคบอกเล่านี้ไม่ใช้ any',
          D: 'หลัง many คำนามต้องเป็นพหูพจน์ books',
        },
      },
      {
        promptTh: 'ข้อใดใช้ "any" ในประโยคบอกเล่าได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Any student can join this club.' },
          { id: 'B', text: 'I ate any apples this morning.' },
          { id: 'C', text: 'She drank any water after lunch.' },
          { id: 'D', text: 'We bought any new chairs.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Any student หมายถึง "นักเรียนคนไหนก็ได้" ซึ่งเป็นความหมายเฉพาะของ any ในประโยคบอกเล่า',
        distractorExplanations: {
          B: 'ประโยคบอกเล่าทั่วไปต้องใช้ some apples',
          C: 'ประโยคบอกเล่าทั่วไปต้องใช้ some water',
          D: 'ประโยคบอกเล่าทั่วไปต้องใช้ some new chairs',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องทั้งสองประโยค?',
        options: [
          { id: 'A', text: 'Would you like some tea? / I don’t have any sugar.' },
          { id: 'B', text: 'Would you like any tea? / I don’t have some sugar.' },
          { id: 'C', text: 'How much friends do you have? / I have many time.' },
          { id: 'D', text: 'She has many luggage. / He has much bags.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'เสนอใช้ some และปฏิเสธใช้ any ถูกต้องทั้งคู่',
        distractorExplanations: {
          B: 'สลับ some/any ผิดบริบท',
          C: 'friends ใช้ many ส่วน time ใช้ much',
          D: 'luggage นับไม่ได้ใช้ much ส่วน bags นับได้ใช้ many',
        },
      },
    ],
    summary: [
      'many + คำนามนับได้พหูพจน์ (many books) และ much + คำนามนับไม่ได้ (much water)',
      'some ใช้ในประโยคบอกเล่า รวมถึงคำถามเชิงเสนอ/ขอร้อง (Would you like some...?)',
      'any ใช้ในประโยคปฏิเสธและคำถามทั่วไป (และใช้ในประโยคบอกเล่าเมื่อหมายถึง "อันไหนก็ได้")',
    ],
    summaryEn: 'Pair many with plural countable nouns and much with uncountable nouns; use some in affirmatives/offers and any in negatives/general questions.',
    relatedLessons: ['F-M05-L02', 'F-M05-L08', 'F-M05-L10'],
    nextLessonId: 'F-M05-L08',
  }),

  // =========================================================================
  // F-M05-L08: Few and Little
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L08',
    titleEn: 'Quantifiers: a few, few, a little, and little',
    titleTh: 'การใช้ a few, few, a little และ little',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L07'],
    objectives: [
      {
        th: 'จับคู่ a few / few กับคำนามนับได้พหูพจน์ และ a little / little กับคำนามนับไม่ได้อย่างถูกต้อง',
        en: 'Pair a few/few with plural countable nouns and a little/little with uncountable nouns.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะนัยทางความหมายเชิงบวก (a few / a little = พอมีอยู่บ้าง) กับเชิงลบ (few / little = แทบไม่มี/ไม่พอ)',
        en: 'Distinguish positive nuance (a few/a little = some, enough) from negative nuance (few/little = almost none).',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ a few, few, a little และ little ให้สอดคล้องกับทั้งความนับได้และอารมณ์ความหมายของประโยค',
        en: 'Select a few, few, a little, or little accurately based on countability and intended nuance.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'a few, few, a little และ little ใช้บอกปริมาณน้อย แต่ต่างกันสองมิติ: (1) ความนับได้: a few/few ใช้กับนามนับได้พหูพจน์ ส่วน a little/little ใช้กับนามนับไม่ได้ (2) นัยความหมาย: แบบมี a (a few / a little) ให้ความหมายเชิงบวกว่า "มีอยู่บ้าง/พอใช้" ส่วนแบบไม่มี a (few / little) ให้ความหมายเชิงลบว่า "น้อยมากจนแทบไม่มี"',
      en: 'A few, few, a little, and little express small quantities across two dimensions: countability (a few/few + plural countable; a little/little + uncountable) and nuance (a few/a little = positive "some, enough"; few/little = negative "hardly any, not enough").',
      altNoteTh: 'การเติมคำว่า only หน้า a few / a little (เช่น only a few minutes) เป็นการเน้นว่าน้อย แต่ยังคงรูปมี a',
    },
    concepts: [
      {
        headingTh: '1. มิติความนับได้: few vs little',
        explanationTh: 'a few และ few ใช้กับคำนามนับได้พหูพจน์เท่านั้น เช่น a few friends, few mistakes ส่วน a little และ little ใช้กับคำนามนับไม่ได้เท่านั้น เช่น a little sugar, little time ห้ามสลับคู่กันเด็ดขาด',
        whyItMattersTh: 'หากใช้ little กับพหูพจน์ (little books) หรือ few กับนามนับไม่ได้ (few water) จะผิดไวยากรณ์ทันที',
      },
      {
        headingTh: '2. มิตินัยความหมาย: มี a (เชิงบวก) vs ไม่มี a (เชิงลบ)',
        explanationTh: 'a few / a little แปลว่า "มีอยู่บ้าง (พอสมควร/เพียงพอ)" เช่น I have a little money, so I can buy lunch. (พอมีเงินซื้อข้าว) ส่วน few / little แปลว่า "น้อยมาก แทบไม่มีเลย (ไม่พอ)" เช่น I have little money, so I cannot buy lunch. (แทบไม่มีเงินเลย)',
        whyItMattersTh: 'บริบทของประโยคหลังมักเป็นตัวบอกใบ้สำคัญว่าผู้พูดต้องการสื่อความหมายเชิงบวกหรือเชิงลบ',
      },
    ],
    rules: [
      {
        ruleTh: 'a few / few ต้องตามด้วยคำนามนับได้พหูพจน์ และ a little / little ต้องตามด้วยคำนามนับไม่ได้',
        scopeTh: 'กฎความสอดคล้องด้านความนับได้',
      },
      {
        ruleTh: 'ใช้ a few / a little เมื่อสื่อความหมายเชิงบวก (พอมีอยู่บ้าง) และใช้ few / little เมื่อสื่อความหมายเชิงลบ (แทบไม่มี/ไม่เพียงพอ)',
        scopeTh: 'กฎการเลือกนัยความหมายตามบริบท',
      },
    ],
    patterns: [
      {
        formula: '(a) few + N(pl)   |   (a) little + N(uncountable)',
        symbols: [
          { symbol: 'a few / a little', meaningTh: 'มีบ้างเล็กน้อย (เชิงบวก)' },
          { symbol: 'few / little', meaningTh: 'น้อยมาก แทบไม่มี (เชิงลบ)' },
        ],
        usageNoteTh: 'สังเกตคำเชื่อม: ประโยคที่ใช้ few/little มักตามด้วยปัญหาหรือข้อจำกัด เช่น "...so we must hurry."',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I have a few close friends.',
        translationTh: 'ฉันมีเพื่อนสนิทอยู่บ้างสองสามคน',
        analysisTh: 'friends เป็นพหูพจน์ ใช้ a few สื่อความหมายเชิงบวกว่ามีเพื่อนอยู่บ้าง',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'have', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ส่วนหนึ่งของ quantifier "a few"' },
          { text: 'few', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier พหูพจน์เชิงบวก' },
          { text: 'close', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'friends', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Please add a little sugar.',
        translationTh: 'กรุณาเติมน้ำตาลลงไปนิดหน่อย',
        analysisTh: 'sugar เป็นคำนามนับไม่ได้ ใช้ a little เพื่อบอกว่าใส่น้ำตาลลงไปบ้าง',
        tokens: [
          { text: 'Please', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'คำสุภาพ' },
          { text: 'add', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'ส่วนหนึ่งของ quantifier "a little"' },
          { text: 'little', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier นับไม่ได้เชิงบวก' },
          { text: 'sugar', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับไม่ได้' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Few students understood the difficult rule.',
        translationTh: 'มีนักเรียนน้อยมากที่เข้าใจกฎที่ยากข้อนี้',
        analysisTh: 'Few (ไม่มี a) สื่อความหมายเชิงลบว่านักเรียนส่วนใหญ่ไม่เข้าใจ',
        tokens: [
          { text: 'Few', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier พหูพจน์เชิงลบ' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามพหูพจน์' },
          { text: 'understood', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'difficult', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์' },
          { text: 'rule', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We have little time left.',
        translationTh: 'พวกเราเหลือเวลาแทบไม่พอแล้ว',
        analysisTh: 'time นับไม่ได้และใช้ little (ไม่มี a) เพื่อเน้นว่าเวลามีน้อยมากจนน่ากังวล',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'have', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'little', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier นับไม่ได้เชิงลบ' },
          { text: 'time', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับไม่ได้' },
          { text: 'left', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์ขยาย time' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Very few people know that secret.',
        translationTh: 'มีคนน้อยมาก ๆ ที่รู้ความลับนั้น',
        analysisTh: 'Very ขยาย few เพื่อย้ำนัยเชิงลบว่าแทบไม่มีใครรู้เลย',
        tokens: [
          { text: 'Very', wordClass: 'Adv', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'กริยาวิเศษณ์เน้นความน้อย' },
          { text: 'few', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier พหูพจน์เชิงลบ' },
          { text: 'people', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามพหูพจน์ไม่ปกติ' },
          { text: 'know', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'that', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative determiner' },
          { text: 'secret', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามเอกพจน์' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี few นำหน้าคำนามพหูพจน์',
      sentence: 'Few students understood the difficult rule.',
      translationTh: 'มีนักเรียนน้อยมากที่เข้าใจกฎที่ยากข้อนี้',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det Few] [N students]] [VP [V understood] [NP [Det the] [Adj difficult] [N rule]]]]',
    },
    comparisons: [
      {
        structureA: 'a few / a little (พอมีอยู่บ้าง - เชิงบวก)',
        structureB: 'few / little (แทบไม่มี - เชิงลบ)',
        differenceTh: 'ทั้งสองคู่มีความหมายปริมาณน้อยเหมือนกัน แต่แบบมี a มองในแง่บวกว่าพอมีให้ใช้ ส่วนแบบไม่มี a มองในแง่ลบว่าน้อยเกินไป/แทบไม่เหลือ',
        exampleA: 'I have a little money, so I can buy coffee.',
        exampleB: 'I have little money, so I cannot buy coffee.',
      },
    ],
    exceptions: [
      {
        titleTh: 'little ที่เป็น Adjective แปลว่า "ตัวเล็ก/น่ารัก"',
        detailTh: 'คำว่า little เมื่อวางหน้าคำนามนับได้เอกพจน์ (a little girl, a little dog) ทำหน้าที่เป็น Adjective แปลว่า "เล็ก" ไม่ใช่ Quantifier บอกปริมาณน้อย',
        example: 'A little bird sat on the window.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'There is a few milk in the bottle.',
        corrected: 'There is a little milk in the bottle.',
        whyTh: 'milk เป็นคำนามนับไม่ได้ ต้องใช้ a little (ไม่ใช่ a few)',
      },
      {
        incorrect: 'She made a little mistakes in the test.',
        corrected: 'She made a few mistakes in the test.',
        whyTh: 'mistakes เป็นคำนามนับได้พหูพจน์ ต้องใช้ a few (ไม่ใช่ a little)',
      },
      {
        incorrect: 'He has a few friends, so he feels very lonely.',
        corrected: 'He has few friends, so he feels very lonely.',
        whyTh: 'บริบทว่า "รู้สึกเหงามาก" เป็นเชิงลบ ต้องใช้ few (แทบไม่มีเพื่อน) ไม่ใช่ a few',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เติมคำให้ตรงกับความนับได้: I need ____ minutes to finish this. (a few / a little)',
        acceptedAnswers: ['a few'],
        explanationTh: 'minutes เป็นคำนามนับได้พหูพจน์ จึงใช้ a few',
        hints: ['minutes เติม -s เป็นพหูพจน์'],
      },
      {
        promptTh: 'เลือกคำที่ตรงกับบริบท: Hurry up! We have ____ time before the train leaves.',
        options: [
          { id: 'A', text: 'a few' },
          { id: 'B', text: 'few' },
          { id: 'C', text: 'little' },
          { id: 'D', text: 'a little' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'time นับไม่ได้และคำว่า "Hurry up!" ชี้ว่าเวลาแทบไม่พอ (เชิงลบ) จึงใช้ little',
        hints: ['time นับไม่ได้ และประโยคสั่งให้รีบ แสดงว่าเวลาไม่พอ'],
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: Don’t worry, we still have ____ money left for dinner. (a few / a little)',
        acceptedAnswers: ['a little'],
        explanationTh: 'money นับไม่ได้ และ "Don’t worry" แสดงนัยเชิงบวกว่ายังพอมีอยู่บ้าง จึงใช้ a little',
        hints: ['money นับไม่ได้ และประโยคบอกว่าไม่ต้องกังวล'],
      },
      {
        promptTh: 'ข้อใดใช้กับคำนามพหูพจน์ถูกต้อง?',
        options: [
          { id: 'A', text: 'little books' },
          { id: 'B', text: 'a little books' },
          { id: 'C', text: 'a few books' },
          { id: 'D', text: 'few book' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'a few ใช้กับคำนามพหูพจน์ books ได้ถูกต้อง',
        hints: ['few/a few + คำนามพหูพจน์'],
      },
      {
        promptTh: 'ในประโยค "A little boy is smiling." คำว่า "little" ทำหน้าที่เป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Adjective (แปลว่า เล็ก)' },
          { id: 'B', text: 'Quantifier (แปลว่า น้อย)' },
          { id: 'C', text: 'Pronoun' },
          { id: 'D', text: 'Adverb' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'วางหน้าคำนามนับได้เอกพจน์ boy จึงเป็น Adjective แปลว่าเด็กชายตัวเล็ก',
        hints: ['สังเกตว่า boy เป็นคำนามนับได้เอกพจน์'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่สอดคล้องกับความหมายเชิงลบ (ไม่พอ)',
        options: [
          { id: 'A', text: 'There is little hope of finding the lost ring.' },
          { id: 'B', text: 'There is a little hope of finding the lost ring.' },
          { id: 'C', text: 'There are few hope of finding the lost ring.' },
          { id: 'D', text: 'There are a few hope of finding the lost ring.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'hope นับไม่ได้และใช้ little (ไม่มี a) เพื่อสื่อว่าแทบไม่มีความหวังเลย',
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: Only ____ people came to the meeting, so it was canceled. (few / a few)',
        acceptedAnswers: ['a few'],
        explanationTh: 'หลัง Only นิยมใช้ a few (Only a few people) เพื่อเน้นว่ามีแค่ไม่กี่คน',
      },
      {
        promptTh: 'แก้คำที่ผิด: "She speaks few English, so she can order food easily." (พิมพ์เฉพาะวลี 2 คำที่ถูกต้องแทน few English)',
        acceptedAnswers: ['a little English'],
        explanationTh: 'English เป็นคำนามนับไม่ได้และบริบทเชิงบวก (สั่งอาหารได้ง่าย) จึงใช้ a little English',
      },
      {
        promptTh: 'ข้อใดใช้ a few / few / a little / little ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'I drank a little water.' },
          { id: 'B', text: 'She bought a few apples.' },
          { id: 'C', text: 'He has little friends in town.' },
          { id: 'D', text: 'Few tourists visit in the rainy season.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'friends เป็นคำนามนับได้พหูพจน์ ต้องใช้ few friends ไม่ใช่ little friends',
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: He is very busy and has ____ free time to relax. (little / a little)',
        acceptedAnswers: ['little'],
        explanationTh: 'very busy แสดงว่าแทบไม่มีเวลาว่างเลย (เชิงลบ) จึงใช้ little',
      },
      {
        promptTh: 'ประโยคใดหมายความว่า "ฉันมีเพื่อนอยู่บ้าง จึงไม่เหงา"?',
        options: [
          { id: 'A', text: 'I have few friends, so I am not lonely.' },
          { id: 'B', text: 'I have a few friends, so I am not lonely.' },
          { id: 'C', text: 'I have a little friends, so I am not lonely.' },
          { id: 'D', text: 'I have little friends, so I am not lonely.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'friends นับได้พหูพจน์ และนัยเชิงบวก (ไม่เหงา) ใช้ a few friends',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเติมคำได้ถูกต้องตามบริบท: "I have ____ questions to ask, and I have ____ time before class starts."',
        options: [
          { id: 'A', text: 'a few / a little' },
          { id: 'B', text: 'a little / a few' },
          { id: 'C', text: 'few / little' },
          { id: 'D', text: 'a few / a few' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'questions (พหูพจน์) ใช้ a few และ time (นับไม่ได้) ใช้ a little ในความหมายพอมีอยู่บ้าง',
        distractorExplanations: {
          B: 'สลับความนับได้ผิดทั้งสองช่อง',
          C: 'บริบทนี้ไม่ได้สื่อว่าไม่มีคำถามหรือไม่มีเวลา',
          D: 'time นับไม่ได้ ใช้ a few ไม่ได้',
        },
      },
      {
        promptTh: 'ข้อใดสื่อความหมายเชิงลบ (แทบไม่มี / ไม่เพียงพอ) ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'We have a little water left, so we are safe.' },
          { id: 'B', text: 'She knows a few words in French.' },
          { id: 'C', text: 'There was little rain this year, so the crops died.' },
          { id: 'D', text: 'I saved a few coins in my jar.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'little rain (ไม่มี a) หมายถึงฝนตกน้อยมากจนพืชผลตาย',
        distractorExplanations: {
          A: 'a little สื่อความหมายเชิงบวก (ปลอดภัย)',
          B: 'a few สื่อความหมายเชิงบวกว่าพอรู้บ้าง',
          D: 'a few สื่อความหมายเชิงบวกว่าเก็บออมได้บ้าง',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Few people attended the morning lecture.' },
          { id: 'B', text: 'We need a little more salt in the soup.' },
          { id: 'C', text: 'There are a little students in the library.' },
          { id: 'D', text: 'She has very little patience.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'students เป็นคำนามนับได้พหูพจน์ ต้องใช้ a few students ไม่ใช่ a little students',
        distractorExplanations: {
          A: 'Few people ถูกต้อง',
          B: 'a little more salt ถูกต้อง',
          D: 'very little patience ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้ "few" หรือ "little" ได้สอดคล้องกับผลลัพธ์ในประโยค?',
        options: [
          { id: 'A', text: 'He made few mistakes, so he got a high score.' },
          { id: 'B', text: 'He made a few mistakes, so he got 100%.' },
          { id: 'C', text: 'She had little sleep, so she feels very energetic.' },
          { id: 'D', text: 'There is a little food, so everyone is starving.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ทำผิดน้อยมาก (few mistakes) จึงได้คะแนนสูง สมเหตุสมผลทั้งไวยากรณ์และความหมาย',
        distractorExplanations: {
          B: 'ถ้าทำผิดบ้าง (a few) มักไม่ได้ 100%',
          C: 'นอนน้อยมาก (little sleep) ไม่น่าจะรู้สึกมีพลังมาก',
          D: 'a little food นัยเชิงบวก ขัดกับ everyone is starving',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องทั้งคำนามนับได้และนับไม่ได้?',
        options: [
          { id: 'A', text: 'a few advice, a little tips' },
          { id: 'B', text: 'a little advice, a few tips' },
          { id: 'C', text: 'few advice, little tips' },
          { id: 'D', text: 'a little advices, a few tip' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'advice นับไม่ได้ใช้ a little และ tips นับได้พหูพจน์ใช้ a few',
        distractorExplanations: {
          A: 'สลับคู่ผิด',
          C: 'advice ใช้ few ไม่ได้ และ tips ใช้ little ไม่ได้',
          D: 'advice ไม่เติม -s และ tip หลัง a few ต้องเติม -s',
        },
      },
      {
        promptTh: 'ข้อใดใช้ "Only" ร่วมกับ quantifier ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Only few students passed the quiz.' },
          { id: 'B', text: 'Only a few students passed the quiz.' },
          { id: 'C', text: 'Only little water remained.' },
          { id: 'D', text: 'Only a few water remained.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'โครงสร้างมาตรฐานคือ Only a few + N(pl) หรือ Only a little + N(uncountable)',
        distractorExplanations: {
          A: 'หลัง Only ต้องใช้ a few ไม่ใช่ few',
          C: 'หลัง Only ต้องใช้ a little ไม่ใช่ little',
          D: 'water นับไม่ได้ ใช้ a few ไม่ได้',
        },
      },
    ],
    summary: [
      'a few / few ใช้กับคำนามนับได้พหูพจน์ ส่วน a little / little ใช้กับคำนามนับไม่ได้',
      'a few และ a little (มี a) ให้ความหมายเชิงบวกว่า "พอมีอยู่บ้าง"',
      'few และ little (ไม่มี a) ให้ความหมายเชิงลบว่า "น้อยมากจนแทบไม่มี / ไม่เพียงพอ"',
    ],
    summaryEn: 'Use (a) few with plural countable nouns and (a) little with uncountable nouns; "a" signals a positive "some", while omitting "a" signals "hardly any".',
    relatedLessons: ['F-M05-L07', 'F-M05-L02', 'F-M05-L09'],
    nextLessonId: 'F-M05-L09',
  }),

  // =========================================================================
  // F-M05-L09: Numbers and Ordinals
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L09',
    titleEn: 'Numbers and Ordinals',
    titleTh: 'จำนวนนับและลำดับที่ (one, two, first, second)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L01'],
    objectives: [
      {
        th: 'แยกแยะจำนวนนับ (Cardinal Numbers: one, two, three) และลำดับที่ (Ordinal Numbers: first, second, third) ได้',
        en: 'Distinguish cardinal numbers (one, two, three) from ordinal numbers (first, second, third).',
        bloom: 'recognition',
      },
      {
        th: 'สะกดและสร้างรูปลำดับที่พื้นฐาน (1st–20th+) รวมถึงข้อยกเว้นอย่าง first, second, third, fifth ได้ถูกต้อง',
        en: 'Form and spell ordinal numbers accurately, including irregular forms like first, second, third, and fifth.',
        bloom: 'understanding',
      },
      {
        th: 'วางตำแหน่งของ Ordinal และ Cardinal Numbers ร่วมกับคำนามและ "the" ในนามวลีได้ถูกต้อง',
        en: 'Order ordinals and cardinals with nouns and "the" correctly inside noun phrases.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'จำนวนนับ (Cardinal Numbers: one, two, three...) ใช้บอกปริมาณหรือจำนวนของสิ่งต่าง ๆ ส่วนลำดับที่ (Ordinal Numbers: first, second, third...) ใช้บอกตำแหน่งหรืออันดับในลำดับ โดยมักมี "the" นำหน้าเมื่อชี้เฉพาะ (the first prize)',
      en: 'Cardinal numbers (one, two, three) express quantity, while ordinal numbers (first, second, third) indicate position or rank in a sequence and commonly take "the" when specific (the first prize).',
      altNoteTh: 'เมื่อใช้ทั้งลำดับที่และจำนวนนับในนามวลีเดียวกัน ให้วางลำดับที่ไว้หน้าจำนวนนับเสมอ เช่น the first two chapters',
    },
    concepts: [
      {
        headingTh: '1. Cardinal Numbers (จำนวนนับ) vs Ordinal Numbers (ลำดับที่)',
        explanationTh: 'Cardinal Numbers ตอบคำถามว่า "กี่อัน" (one book, two books, ten students) โดยตั้งแต่ 2 ขึ้นไปคำนามต้องเป็นพหูพจน์ ส่วน Ordinal Numbers ตอบคำถามว่า "ลำดับที่เท่าไร" เช่น first (1st), second (2nd), third (3rd), fourth (4th), fifth (5th), ninth (9th), twelfth (12th), twentieth (20th)',
        whyItMattersTh: 'การสะกดลำดับที่อย่าง fifth, ninth, twelfth มักสะกดผิดบ่อย และการใช้ลำดับที่กับวันที่หรือชั้นของอาคารต้องใช้ให้ถูก',
      },
      {
        headingTh: '2. การใช้ "the" และลำดับการเรียงในนามวลี',
        explanationTh: 'ลำดับที่มักใช้กับ the และคำนามเอกพจน์ (the first floor, the second question) ยกเว้นเมื่อมี Possessive Determiner แทน the (my first car) หากมีทั้งลำดับที่และจำนวนนับ ให้วางลำดับที่ก่อนจำนวนนับเสมอ: the first three days (ไม่ใช่ the three first days)',
        whyItMattersTh: 'ลำดับคำในนามวลีภาษาอังกฤษมีโครงสร้างชัดเจน การเรียงผิดจะทำให้ความหมายคลาดเคลื่อน',
      },
    ],
    rules: [
      {
        ruleTh: 'จำนวนนับตั้งแต่ two ขึ้นไปต้องตามด้วยคำนามนับได้พหูพจน์เสมอ (two books) ส่วน one ใช้กับคำนามเอกพจน์ (one book)',
        scopeTh: 'ใช้กับคำนามนับได้ทุกคำ',
      },
      {
        ruleTh: 'ลำดับที่ 1, 2, 3 มีรูปเฉพาะคือ first (1st), second (2nd), third (3rd) ส่วนลำดับที่อื่น ๆ เติม -th (เช่น fourth, sixth) โดยระวังการเปลี่ยนรูปบางคำ เช่น five → fifth, nine → ninth, twelve → twelfth',
        scopeTh: 'ใช้บอกอันดับ วันที่ และชั้นของอาคาร',
      },
    ],
    patterns: [
      {
        formula: 'Det(Cardinal >= 2) + N(pl)   |   Det(the/my) + Adj(Ordinal) + N(sg)   |   the + Ordinal + Cardinal + N(pl)',
        symbols: [
          { symbol: 'Cardinal', meaningTh: 'จำนวนนับ (one, two, three)' },
          { symbol: 'Ordinal', meaningTh: 'ลำดับที่ (first, second, third)' },
        ],
        usageNoteTh: 'ตัวอย่างการเรียงร่วมกัน: the first two pages (สองหน้าแรก)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I have two brothers.',
        translationTh: 'ฉันมีพี่ชาย/น้องชายสองคน',
        analysisTh: 'two เป็นจำนวนนับ (Cardinal) จึงตามด้วยคำนามพหูพจน์ brothers',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'have', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Cardinal number' },
          { text: 'brothers', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She won the first prize.',
        translationTh: 'เธอได้รับรางวัลที่หนึ่ง',
        analysisTh: 'first เป็นลำดับที่ (Ordinal) ชี้เฉพาะด้วย the และตามด้วยนามเอกพจน์ prize',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'won', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'first', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Ordinal number' },
          { text: 'prize', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Our classroom is on the third floor.',
        translationTh: 'ห้องเรียนของเราอยู่บนชั้นสาม',
        analysisTh: 'third เป็นลำดับที่ของ three ใช้บอกชั้นของอาคารร่วมกับ the',
        tokens: [
          { text: 'Our', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'classroom', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามเอกพจน์' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบทบอกตำแหน่ง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'third', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Ordinal number' },
          { text: 'floor', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Today is my twelfth birthday.',
        translationTh: 'วันนี้เป็นวันเกิดครบรอบปีที่สิบสองของฉัน',
        analysisTh: 'twelfth เป็นลำดับที่ของ twelve (เปลี่ยน ve เป็น f แล้วเติม th) และใช้ my แทน the',
        tokens: [
          { text: 'Today', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามทำหน้าที่ประธาน' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb' },
          { text: 'my', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'twelfth', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Ordinal number ของ 12' },
          { text: 'birthday', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'SC', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Read the first two chapters tonight.',
        translationTh: 'อ่านสองบทแรกคืนนี้',
        analysisTh: 'เรียง Ordinal (first) ไว้หน้า Cardinal (two) ตามด้วยคำนามพหูพจน์ chapters',
        tokens: [
          { text: 'Read', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักคำสั่ง' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'first', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Ordinal วางหน้า Cardinal' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Cardinal number' },
          { text: 'chapters', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์' },
          { text: 'tonight', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์บอกเวลา' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Ordinal และ Cardinal ร่วมกัน',
      sentence: 'She won the first prize.',
      translationTh: 'เธอได้รับรางวัลที่หนึ่ง',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [V won] [NP [Det the] [Adj first] [N prize]]]]',
    },
    comparisons: [
      {
        structureA: 'Cardinal Number (one, two, three)',
        structureB: 'Ordinal Number (first, second, third)',
        differenceTh: 'Cardinal ใช้บอกจำนวน/ปริมาณ (กี่ชิ้น) ส่วน Ordinal ใช้บอกอันดับ/ตำแหน่ง (ลำดับที่เท่าไร)',
        exampleA: 'We have three tests this week.',
        exampleB: 'The third test is on Friday.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำย่อและตัวเลขลงท้ายด้วย 11, 12, 13',
        detailTh: 'ตัวเลขที่ลงท้ายด้วย 1, 2, 3 ปกติใช้ st, nd, rd (21st, 22nd, 23rd) ยกเว้น 11, 12, 13 ที่ลงท้ายด้วย -th ทั้งหมดคือ 11th (eleventh), 12th (twelfth), 13th (thirteenth)',
        example: 'His birthday is on May 12th (twelfth).',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He lives on the two floor.',
        corrected: 'He lives on the second floor.',
        whyTh: 'การบอกชั้นของอาคารต้องใช้ลำดับที่ (second) ไม่ใช่จำนวนนับ (two)',
      },
      {
        incorrect: 'Please read the two first pages.',
        corrected: 'Please read the first two pages.',
        whyTh: 'เมื่อมีทั้ง Ordinal และ Cardinal ต้องวาง Ordinal (first) ไว้หน้า Cardinal (two)',
      },
      {
        incorrect: 'Today is the nineth of June.',
        corrected: 'Today is the ninth of June.',
        whyTh: 'ลำดับที่ของ nine ตัด e ออกเป็น ninth (ไม่ใช่ nineth)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เขียนรูปลำดับที่ของ "two" เป็นตัวอักษร: This is my ____ visit to Bangkok.',
        acceptedAnswers: ['second'],
        explanationTh: 'ลำดับที่ของ two คือ second',
        hints: ['1 = first, 2 = ...'],
      },
      {
        promptTh: 'ข้อใดสะกดลำดับที่ของเลข 5 ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'fiveth' },
          { id: 'B', text: 'fifth' },
          { id: 'C', text: 'fift' },
          { id: 'D', text: 'fivth' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'five เปลี่ยน ve เป็น f แล้วเติม th เป็น fifth',
        hints: ['เสียงอ่านคือ /fɪfθ/'],
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: My office is on the ____ floor. (ใช้เลข 3)',
        acceptedAnswers: ['third'],
        explanationTh: 'บอกชั้นใช้ลำดับที่ของ 3 คือ third',
        hints: ['1 = first, 2 = second, 3 = ...'],
      },
      {
        promptTh: 'ข้อใดเรียงลำดับคำในนามวลีถูกต้อง?',
        options: [
          { id: 'A', text: 'the three first chapters' },
          { id: 'B', text: 'the first three chapters' },
          { id: 'C', text: 'first the three chapters' },
          { id: 'D', text: 'three the first chapters' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เรียงตามลำดับ the + Ordinal (first) + Cardinal (three) + Noun (chapters)',
        hints: ['วางลำดับที่ไว้หน้าจำนวนนับ'],
      },
      {
        promptTh: 'เติมคำย่อตัวเลขลำดับที่ของ 12 (เช่น 1st, 2nd): December ____',
        acceptedAnswers: ['12th'],
        explanationTh: '12 เป็นข้อยกเว้นของเลขลงท้ายด้วย 2 จึงใช้ -th เป็น 12th (twelfth)',
        hints: ['11, 12, 13 ลงท้ายด้วย -th ทั้งหมด'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง',
        options: [
          { id: 'A', text: 'She finished in first place.' },
          { id: 'B', text: 'She finished in one place.' },
          { id: 'C', text: 'She finished in the oneth place.' },
          { id: 'D', text: 'She finished in firstly place.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'อันดับที่ 1 ใช้ first (in first place)',
      },
      {
        promptTh: 'สะกดลำดับที่ของ "nine" ให้ถูกต้อง: She came in ____ place.',
        acceptedAnswers: ['ninth'],
        explanationTh: 'nine ตัด e ออกแล้วเติม th เป็น ninth',
      },
      {
        promptTh: 'ข้อใดเขียนตัวย่อลำดับที่ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: '21st, 22nd, 23rd' },
          { id: 'B', text: '21th, 22th, 23th' },
          { id: 'C', text: '11st, 12nd, 13rd' },
          { id: 'D', text: '1th, 2nd, 3th' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: '21st (twenty-first), 22nd (twenty-second), 23rd (twenty-third) ถูกต้องทั้งหมด',
      },
      {
        promptTh: 'แก้คำที่ผิด: "We watched the two last episodes." (พิมพ์วลีที่ถูกต้องแทน two last)',
        acceptedAnswers: ['last two'],
        explanationTh: 'คำบอกลำดับ (last / first / next) ต้องวางหน้าจำนวนนับ (two): the last two episodes',
      },
      {
        promptTh: 'เติมจำนวนนับหรือลำดับที่ให้เหมาะสม: There are ____ days in a week. (seven / seventh)',
        acceptedAnswers: ['seven'],
        explanationTh: 'บอกจำนวนรวมใช้ Cardinal number คือ seven',
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Monday is the first day of the workweek.' },
          { id: 'B', text: 'I bought three notebooks.' },
          { id: 'C', text: 'He won the two prize in the contest.' },
          { id: 'D', text: 'Today is May 21st.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'รางวัลที่สองต้องใช้ลำดับที่คือ the second prize ไม่ใช่ the two prize',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Cardinal และ Ordinal Numbers ได้ถูกต้องทั้งสองประโยค?',
        options: [
          { id: 'A', text: 'I have two cats. / My second cat is white.' },
          { id: 'B', text: 'I have second cats. / My two cat is white.' },
          { id: 'C', text: 'I have two cat. / My second cat is white.' },
          { id: 'D', text: 'I have two cats. / My two cat is white.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'two cats (จำนวนนับ + พหูพจน์) และ My second cat (ลำดับที่ + เอกพจน์) ถูกต้องทั้งคู่',
        distractorExplanations: {
          B: 'สลับ Cardinal กับ Ordinal ผิด',
          C: 'two ต้องตามด้วยพหูพจน์ cats',
          D: 'My two cat ควรเป็น My second cat',
        },
      },
      {
        promptTh: 'ข้อใดสะกด Ordinal Numbers ถูกต้องทุกคำ?',
        options: [
          { id: 'A', text: 'first, second, third, fifth, ninth, twelfth' },
          { id: 'B', text: 'first, second, third, fiveth, nineth, twelveth' },
          { id: 'C', text: 'first, second, threeth, fifth, ninth, twelfth' },
          { id: 'D', text: 'oneth, second, third, fifth, nineth, twelfth' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'first, second, third, fifth, ninth, twelfth สะกดถูกต้องตามหลักทุกคำ',
        distractorExplanations: {
          B: 'fiveth, nineth, twelveth สะกดผิด',
          C: 'threeth สะกดผิด (ต้องเป็น third)',
          D: 'oneth และ nineth สะกดผิด',
        },
      },
      {
        promptTh: 'ข้อใดเรียงลำดับคำในนามวลีได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'the four first runners' },
          { id: 'B', text: 'the first four runners' },
          { id: 'C', text: 'first the four runners' },
          { id: 'D', text: 'the first four runner' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'the + first (Ordinal) + four (Cardinal) + runners (Plural Noun) ถูกต้องทั้งหมด',
        distractorExplanations: {
          A: 'สลับ Cardinal ไว้หน้า Ordinal ผิด',
          C: 'วาง first หน้า the ผิด',
          D: 'หลัง four คำนามต้องเป็นพหูพจน์ runners',
        },
      },
      {
        promptTh: 'ข้อใดใช้ตัวย่อลำดับที่ได้ถูกต้องสำหรับวันที่ 11, 12, 13?',
        options: [
          { id: 'A', text: '11st, 12nd, 13rd' },
          { id: 'B', text: '11th, 12th, 13th' },
          { id: 'C', text: '11th, 12nd, 13th' },
          { id: 'D', text: '11st, 12th, 13rd' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: '11, 12, 13 เป็นข้อยกเว้นที่ลงท้ายด้วย -th ทั้งหมด (11th, 12th, 13th)',
        distractorExplanations: {
          A: '11, 12, 13 ไม่ใช้ st, nd, rd',
          C: '12 ต้องใช้ 12th',
          D: '11 และ 13 ต้องใช้ 11th และ 13th',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'The library is on the fourth floor.' },
          { id: 'B', text: 'She read the first three chapters.' },
          { id: 'C', text: 'This is my one time visiting Japan.' },
          { id: 'D', text: 'There are twenty students in the room.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ควรใช้ลำดับที่คือ my first time (ไม่ใช่ my one time)',
        distractorExplanations: {
          A: 'fourth floor ถูกต้อง',
          B: 'the first three chapters ถูกต้อง',
          D: 'twenty students ถูกต้อง',
        },
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: "May ____ (23) is an important date, and we need ____ (3) days to prepare."',
        options: [
          { id: 'A', text: '23rd / three' },
          { id: 'B', text: '23th / third' },
          { id: 'C', text: '23rd / third' },
          { id: 'D', text: '23st / three' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'วันที่ใช้ลำดับที่ 23rd และจำนวนวันใช้จำนวนนับ three days',
        distractorExplanations: {
          B: '23 ใช้ -rd ไม่ใช่ -th และจำนวนวันใช้ three',
          C: 'จำนวนวันต้องใช้ three ไม่ใช่ third',
          D: '23 ใช้ -rd ไม่ใช่ -st',
        },
      },
    ],
    summary: [
      'จำนวนนับ (Cardinal: one, two, three) บอกปริมาณ โดยตั้งแต่ 2 ขึ้นไปคำนามต้องเป็นพหูพจน์',
      'ลำดับที่ (Ordinal: first, second, third, fourth, fifth...) บอกอันดับ ตำแหน่ง หรือวันที่ และมักมี the นำหน้า',
      'เมื่อใช้ร่วมกันในนามวลี ให้วาง Ordinal ไว้หน้า Cardinal เสมอ เช่น the first two chapters',
    ],
    summaryEn: 'Cardinals (one, two) state quantity, ordinals (first, second) state rank/position, and ordinals precede cardinals (the first two chapters).',
    relatedLessons: ['F-M05-L01', 'F-M05-L03', 'F-M05-L12'],
    nextLessonId: 'F-M05-L10',
  }),

  // =========================================================================
  // F-M05-L10: Subject-Verb Agreement
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L10',
    titleEn: 'Subject-Verb Agreement (Head Noun Focus)',
    titleTh: 'ความสอดคล้องระหว่างประธานและกริยา (Subject-Verb Agreement)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L01', 'F-M05-L02'],
    objectives: [
      {
        th: 'ผันกริยาให้สอดคล้องกับประธานเอกพจน์ พหูพจน์ และคำนามนับไม่ได้ได้อย่างถูกต้อง',
        en: 'Match verbs to singular, plural, and uncountable subjects accurately.',
        bloom: 'recognition',
      },
      {
        th: 'ระบุคำหลักของนามวลี (Head Noun) ในประธานที่ยาวหรือมีวลีบุพบทคั่น (เช่น The box of apples is...) ได้',
        en: 'Identify the head noun in complex subject NPs with prepositional modifiers.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้กริยาเอกพจน์หรือพหูพจน์ได้ถูกต้องแม้มีส่วนขยายคั่นระหว่างประธานกับกริยา',
        en: 'Select the correct singular or plural verb even when modifiers intervene between subject and verb.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Subject-Verb Agreement คือหลักที่กริยาในประโยคต้องผันให้สอดคล้องกับจำนวน (เอกพจน์/พหูพจน์) ของ "คำนามหลัก (Head Noun)" ในนามวลีประธาน เช่น The students are happy. โดยไม่หลงผันตามคำนามที่อยู่ในส่วนขยายหรือวลีบุพบทคั่นกลาง',
      en: 'Subject-verb agreement requires the main verb to match the number (singular or plural) of the head noun of the subject NP (e.g., The students are happy), rather than nouns inside modifying prepositional phrases.',
      altNoteTh: 'ใน Present Simple ประธานเอกพจน์บุรุษที่ 3 (he/she/it/คำนามเอกพจน์/นับไม่ได้) ใช้กริยาเติม -s/-es หรือ is/was/has',
    },
    concepts: [
      {
        headingTh: '1. การผันกริยาตามประธานเอกพจน์ vs พหูพจน์',
        explanationTh: 'ประธานเอกพจน์และคำนามนับไม่ได้ใช้กริยาเอกพจน์ (is, was, has, plays) เช่น The student is happy. / Water is cold. ส่วนประธานพหูพจน์ใช้กริยาพหูพจน์ (are, were, have, play) เช่น The students are happy.',
        whyItMattersTh: 'เป็นกฎหลักที่ทำให้ประโยคภาษาอังกฤษถูกต้องสมบูรณ์และตรวจจับความผิดพลาดได้ทันที',
      },
      {
        headingTh: '2. Head Noun สำคัญกว่าคำนามในส่วนขยาย (Prepositional Phrase)',
        explanationTh: 'เมื่อประธานมีส่วนขยาย เช่น "The color of the flowers is bright." คำหลัก (Head Noun) คือ color (เอกพจน์) ไม่ใช่ flowers (พหูพจน์) ที่อยู่หลัง of ดังนั้นกริยาจึงต้องเป็น is ในทำนองเดียวกัน "The students in that room are quiet." คำหลักคือ students (พหูพจน์) กริยาจึงเป็น are',
        whyItMattersTh: 'ข้อสอบมักวางคำนามพหูพจน์หรือเอกพจน์ไว้หน้ากริยาเพื่อลวงให้ผันกริยาผิด การหา Head Noun ช่วยให้ไม่โดนหลอก',
      },
    ],
    rules: [
      {
        ruleTh: 'กริยาต้องผันตาม Head Noun ของนามวลีประธานเสมอ ไม่ผันตามคำนามหลังบุพบท (of, in, on, with)',
        scopeTh: 'ใช้กับประโยคที่มีส่วนขยายคั่นระหว่างประธานกับกริยา',
      },
      {
        ruleTh: 'คำนามนับไม่ได้ (เช่น information, water, news) และคำสรรพนามไม่ชี้เฉพาะรูปเอกพจน์ (everyone, someone, each) ใช้กริยาเอกพจน์เสมอ',
        scopeTh: 'ใช้ในทุก Tense ที่มีการผันเอกพจน์/พหูพจน์',
      },
    ],
    patterns: [
      {
        formula: '[NP Head(sg) + (PP)] + V(sg)   |   [NP Head(pl) + (PP)] + V(pl)',
        symbols: [
          { symbol: 'Head(sg)', meaningTh: 'คำนามหลักเอกพจน์หรือนับไม่ได้' },
          { symbol: 'Head(pl)', meaningTh: 'คำนามหลักพหูพจน์' },
          { symbol: 'PP', meaningTh: 'วลีบุพบทขยาย (ไม่มีผลต่อการผันกริยา)' },
        ],
        usageNoteTh: 'วิธีเช็กง่าย ๆ: ลองตัดวลีหลัง of / in / on ออกชั่วคราว แล้วดูว่า Head Noun ที่เหลือเป็นเอกพจน์หรือพหูพจน์',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The students are happy.',
        translationTh: 'นักเรียนเหล่านั้นมีความสุข',
        analysisTh: 'students เป็น Head Noun พหูพจน์ จึงใช้กริยาพหูพจน์ are',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Head Noun พหูพจน์' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb พหูพจน์' },
          { text: 'happy', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'A dog barks loudly.',
        translationTh: 'สุนัขตัวหนึ่งเห่าเสียงดัง',
        analysisTh: 'dog เป็น Head Noun เอกพจน์ กริยา Present Simple จึงเติม -s เป็น barks',
        tokens: [
          { text: 'A', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'dog', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Head Noun เอกพจน์' },
          { text: 'barks', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเอกพจน์เติม -s' },
          { text: 'loudly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The box of apples is heavy.',
        translationTh: 'กล่องแอปเปิลใบนั้นหนัก',
        analysisTh: 'Head Noun ของประธานคือ box (เอกพจน์) ไม่ใช่ apples กริยาจึงเป็น is',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'box', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Head Noun เอกพจน์' },
          { text: 'of', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'apples', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามในส่วนขยาย (ไม่กำหนดกริยา)' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb เอกพจน์ตาม box' },
          { text: 'heavy', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The books on the desk belong to me.',
        translationTh: 'หนังสือที่อยู่บนโต๊ะเป็นของฉัน',
        analysisTh: 'Head Noun คือ books (พหูพจน์) ไม่ใช่ desk กริยาจึงเป็นรูปพหูพจน์ belong',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'books', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Head Noun พหูพจน์' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'desk', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามใน PP' },
          { text: 'belong', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาพหูพจน์ตาม books' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'สรรพนามกรรม' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Everyone in the two classes wants a prize.',
        translationTh: 'ทุกคนในทั้งสองห้องเรียนต้องการรางวัล',
        analysisTh: 'Everyone เป็นสรรพนามเอกพจน์เสมอ แม้มีส่วนขยายพหูพจน์ in the two classes กริยาจึงเติม -s เป็น wants',
        tokens: [
          { text: 'Everyone', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Indefinite pronoun เอกพจน์' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'M', noteTh: 'บุพบท' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'จำนวนนับ' },
          { text: 'classes', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'คำนามใน PP' },
          { text: 'wants', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเอกพจน์เติม -s' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'prize', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามเอกพจน์' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่แสดง Head Noun กับส่วนขยาย PP',
      sentence: 'The box of apples is heavy.',
      translationTh: 'กล่องแอปเปิลใบนั้นหนัก',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N box] [PP [P of] [NP [N apples]]]] [VP [V is] [AdjP [Adj heavy]]]]',
    },
    comparisons: [
      {
        structureA: 'Head Noun เอกพจน์ + PP(พหูพจน์)',
        structureB: 'Head Noun พหูพจน์ + PP(เอกพจน์)',
        differenceTh: 'กริยาผันตาม Head Noun ตัวหน้า ไม่ผันตามคำนามที่อยู่ติดกริยาใน PP',
        exampleA: 'The price of the shoes is high.',
        exampleB: 'The shoes in that shop are expensive.',
      },
    ],
    exceptions: [
      {
        titleTh: 'ประธานที่ใช้คำเชื่อม and กับคำที่คิดเป็นหน่วยเดียว',
        detailTh: 'ปกติ A and B ใช้กริยาพหูพจน์ (Tom and Lisa are here.) แต่ถ้าสองคำนั้นหมายถึงสิ่งเดียวกันหรืออาหารจานเดียวกัน (bread and butter, fish and chips) ใช้กริยาเอกพจน์ได้',
        example: 'Tom and Lisa are classmates. / Fish and chips is popular.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The students is happy today.',
        corrected: 'The students are happy today.',
        whyTh: 'students เป็นพหูพจน์ ต้องใช้กริยาพหูพจน์ are (ไม่ใช่ is)',
      },
      {
        incorrect: 'The list of items are on the table.',
        corrected: 'The list of items is on the table.',
        whyTh: 'Head Noun คือ list (เอกพจน์) ไม่ใช่ items จึงต้องใช้ is',
      },
      {
        incorrect: 'Everyone in the room have a book.',
        corrected: 'Everyone in the room has a book.',
        whyTh: 'Everyone เป็นประธานเอกพจน์เสมอ ต้องใช้ has (ไม่ใช่ have)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: The students ____ ready for the trip. (is / are)',
        acceptedAnswers: ['are'],
        explanationTh: 'students เป็นคำนามพหูพจน์ จึงใช้ are',
        hints: ['students เติม -s เป็นพหูพจน์'],
      },
      {
        promptTh: 'หา Head Noun แล้วเลือกกริยา: The color of those flowers ____ beautiful. (is / are)',
        acceptedAnswers: ['is'],
        explanationTh: 'Head Noun คือ color (เอกพจน์) ไม่ใช่ flowers กริยาจึงเป็น is',
        hints: ['ตัด "of those flowers" ออกก่อน จะเห็นคำนามหลักคือ color'],
      },
      {
        promptTh: 'เติมกริยาที่ถูกต้อง: The boys in this team ____ very fast. (run / runs)',
        acceptedAnswers: ['run'],
        explanationTh: 'Head Noun คือ boys (พหูพจน์) กริยาจึงไม่เติม -s คือ run',
        hints: ['คำหลักคือ boys ไม่ใช่ team'],
      },
      {
        promptTh: 'เลือกกริยาที่ถูกต้อง: Everyone ____ excited about the holiday. (is / are)',
        acceptedAnswers: ['is'],
        explanationTh: 'Everyone เป็นสรรพนามเอกพจน์เสมอ จึงใช้ is',
        hints: ['everyone, someone, nobody ใช้กริยาเอกพจน์'],
      },
      {
        promptTh: 'ข้อใดผันกริยาถูกต้อง?',
        options: [
          { id: 'A', text: 'A basket of oranges are on the counter.' },
          { id: 'B', text: 'A basket of oranges is on the counter.' },
          { id: 'C', text: 'Two baskets of oranges is on the counter.' },
          { id: 'D', text: 'The orange in the basket are sweet.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Head Noun คือ basket (เอกพจน์) จึงใช้ is ได้ถูกต้อง',
        hints: ['ดูคำนามหน้าคำว่า of / in เป็นหลัก'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้อง',
        options: [
          { id: 'A', text: 'The noise from the cars are loud.' },
          { id: 'B', text: 'The noise from the cars is loud.' },
          { id: 'C', text: 'The noises from the car is loud.' },
          { id: 'D', text: 'The car with red wheels are fast.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'noise เป็นคำนามนับไม่ได้เอกพจน์ จึงใช้ is',
      },
      {
        promptTh: 'เติมกริยา: Two bottles of water ____ in the bag. (is / are)',
        acceptedAnswers: ['are'],
        explanationTh: 'Head Noun คือ Two bottles (พหูพจน์) จึงใช้ are',
      },
      {
        promptTh: 'แก้คำที่ผิด: "The teacher with her students are visiting the museum." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['is'],
        explanationTh: 'Head Noun คือ The teacher (เอกพจน์) ส่วน with her students เป็นส่วนขยาย กริยาจึงต้องเป็น is',
      },
      {
        promptTh: 'เติมกริยา: Each student ____ a new notebook. (has / have)',
        acceptedAnswers: ['has'],
        explanationTh: 'Each + นามเอกพจน์ ใช้กริยาเอกพจน์คือ has',
      },
      {
        promptTh: 'ข้อใดใช้ Subject-Verb Agreement ถูกต้อง?',
        options: [
          { id: 'A', text: 'The news about the games are exciting.' },
          { id: 'B', text: 'The pages of this book is torn.' },
          { id: 'C', text: 'The quality of these products is great.' },
          { id: 'D', text: 'My friends at school likes music.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Head Noun คือ quality (เอกพจน์/นับไม่ได้) จึงใช้ is ถูกต้อง',
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'The children are playing outside.' },
          { id: 'B', text: 'This information is very useful.' },
          { id: 'C', text: 'The pictures on the wall looks nice.' },
          { id: 'D', text: 'Tom and his brother play tennis.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Head Noun คือ pictures (พหูพจน์) กริยาต้องเป็น look (ไม่เติม -s)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดผันกริยาตาม Head Noun ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The windows of the house need cleaning.' },
          { id: 'B', text: 'The windows of the house needs cleaning.' },
          { id: 'C', text: 'The window of the houses need cleaning.' },
          { id: 'D', text: 'The roof of the houses are red.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Head Noun คือ windows (พหูพจน์) จึงใช้กริยาพหูพจน์ need',
        distractorExplanations: {
          B: 'windows พหูพจน์ ไม่ใช้ needs',
          C: 'window เอกพจน์ ต้องใช้ needs',
          D: 'roof เอกพจน์ ต้องใช้ is',
        },
      },
      {
        promptTh: 'เติมกริยาในช่องว่างให้ถูกต้อง: "The leader of the three teams ____ speaking now."',
        options: [
          { id: 'A', text: 'is' },
          { id: 'B', text: 'are' },
          { id: 'C', text: 'were' },
          { id: 'D', text: 'have' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Head Noun คือ leader (เอกพจน์) และมี now จึงใช้ is',
        distractorExplanations: {
          B: 'are เป็นพหูพจน์ (หลงตาม teams)',
          C: 'were เป็นพหูพจน์และรูปอดีต',
          D: 'have เป็นพหูพจน์และไม่เข้ากับ speaking',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลัก Subject-Verb Agreement?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Somebody is knocking at the door.' },
          { id: 'B', text: 'The apples in the basket are fresh.' },
          { id: 'C', text: 'A pair of shoes are under the bed.' },
          { id: 'D', text: 'My sister and I walk to school.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Head Noun คือ A pair (เอกพจน์) ไม่ใช่ shoes กริยาจึงต้องเป็น is',
        distractorExplanations: {
          A: 'Somebody เอกพจน์ ใช้ is ถูกต้อง',
          B: 'apples พหูพจน์ ใช้ are ถูกต้อง',
          D: 'My sister and I พหูพจน์ ใช้ walk ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดใช้กริยากับคำนามนับไม่ได้และพหูพจน์ไม่ปกติถูกต้อง?',
        options: [
          { id: 'A', text: 'The sheep on the hill are grazing.' },
          { id: 'B', text: 'The furniture in those rooms are old.' },
          { id: 'C', text: 'The children in the park is laughing.' },
          { id: 'D', text: 'The information in these files are wrong.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'ในบริบทนี้ The sheep ... are grazing ใช้ sheep เป็นพหูพจน์คู่กับ are ได้ถูกต้อง',
        distractorExplanations: {
          B: 'furniture นับไม่ได้ ต้องใช้ is',
          C: 'children พหูพจน์ ต้องใช้ are',
          D: 'information นับไม่ได้ ต้องใช้ is',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องทั้งสองประโยค?',
        options: [
          { id: 'A', text: 'Every student has a pen. / All students have pens.' },
          { id: 'B', text: 'Every student have a pen. / All students has pens.' },
          { id: 'C', text: 'Every students has a pen. / All students have pens.' },
          { id: 'D', text: 'Every student has a pen. / All student have pens.' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Every + เอกพจน์ใช้ has และ All + พหูพจน์ใช้ have ถูกต้องทั้งคู่',
        distractorExplanations: {
          B: 'สลับ has/have ผิด',
          C: 'Every ตามด้วยเอกพจน์ student ไม่ใช่ students',
          D: 'All ต้องตามด้วยพหูพจน์ students',
        },
      },
      {
        promptTh: 'ระบุคำหลัก (Head Noun) ที่กำหนดรูปกริยาในประโยค "The price of these tickets is reasonable."',
        options: [
          { id: 'A', text: 'price' },
          { id: 'B', text: 'tickets' },
          { id: 'C', text: 'these' },
          { id: 'D', text: 'reasonable' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'price เป็น Head Noun เอกพจน์ของประธาน จึงกำหนดให้กริยาเป็น is',
        distractorExplanations: {
          B: 'tickets อยู่ในส่วนขยาย PP (of these tickets)',
          C: 'these เป็น Determiner ของ tickets',
          D: 'reasonable เป็น Adjective ส่วนเติมเต็ม',
        },
      },
    ],
    summary: [
      'กริยาต้องผันให้ตรงกับ Head Noun ของนามวลีประธาน (เอกพจน์/นับไม่ได้ → is/has/V-s; พหูพจน์ → are/have/V)',
      'อย่าหลงผันกริยาตามคำนามที่อยู่ในวลีบุพบทคั่นกลาง (of, in, on, with) เช่น The box of apples is heavy.',
      'สรรพนามเอกพจน์อย่าง everyone, somebody, each และคำนามนับไม่ได้ใช้กริยาเอกพจน์เสมอ',
    ],
    summaryEn: 'Verbs agree in number with the subject NP head noun (e.g., The students are, The box of apples is), ignoring nouns inside intervening PPs.',
    relatedLessons: ['F-M05-L01', 'F-M05-L02', 'F-M06-L05'],
    nextLessonId: 'F-M05-L11',
  }),

  // =========================================================================
  // F-M05-L11: Noun Modifiers
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L11',
    titleEn: 'Noun Modifiers and Compound Nouns',
    titleTh: 'คำนามขยายคำนาม (Noun Modifiers) และคำนามประสม',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L01', 'F-M04-L04'],
    objectives: [
      {
        th: 'เข้าใจหน้าที่ของ Noun Modifier (คำนามที่วางหน้าคำนามหลักเพื่อขยายความหมาย เช่น school bus, football player) ได้',
        en: 'Understand the role of noun modifiers (e.g., school bus, football player).',
        bloom: 'recognition',
      },
      {
        th: 'รู้ว่า Noun Modifier มักอยู่ในรูปเอกพจน์และยังคงชนิดคำเป็น Noun (N) รวมถึงรู้จักข้อยกเว้นรูปพหูพจน์อย่าง sports car',
        en: 'Recognize that noun modifiers are usually singular, retain word class N, and learn plural exceptions like sports car.',
        bloom: 'understanding',
      },
      {
        th: 'สร้างและใช้ Noun Modifier รวมถึงผันพหูพจน์เฉพาะที่ Head Noun ท้ายวลีได้อย่างถูกต้อง',
        en: 'Form noun-modified phrases and pluralize only the head noun accurately.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Noun Modifier คือคำนามที่วางหน้าคำนามอีกคำหนึ่งเพื่อขยายบอกชนิด หน้าที่ หรือวัสดุ (เช่น school bus, football player) โดยตัวขยายมักอยู่ในรูปเอกพจน์และยังคงมีชนิดคำเป็น Noun (N) เมื่อทำเป็นพหูพจน์จะเติม -s ที่คำนามหลักตัวหลังเท่านั้น (school buses)',
      en: 'A noun modifier is a noun placed before another head noun to classify or specify it (e.g., school bus, football player). It remains word class N, is typically singular, and pluralizes only on the head noun (school buses), with notable exceptions like sports car.',
      altNoteTh: 'คำนามขยายคำนาม (เช่น school ใน school bus) ไม่เปลี่ยนชนิดคำเป็น Adjective แต่ยังคงเป็น Noun (N) ที่ทำหน้าที่ Modifier (M)',
    },
    concepts: [
      {
        headingTh: '1. โครงสร้าง [N(Modifier) + N(Head)] และการทำเป็นพหูพจน์',
        explanationTh: 'ในภาษาอังกฤษ คำนามตัวหน้าทำหน้าที่ขยาย ส่วนคำนามตัวหลังเป็นคำหลัก (Head Noun) เช่น football player = นักเล่นฟุตบอล, apple tree = ต้นแอปเปิล คำตัวหน้ามักเป็นเอกพจน์เสมอแม้ความหมายจะรวมหลายชิ้น เช่น shoe shop (ร้านขายรองเท้า ไม่ใช่ shoes shop) และถ้ามีหลายแห่งจะเติม -s ที่ตัวหลังเป็น shoe shops',
        whyItMattersTh: 'ผู้เรียนมักเติม -s ที่คำหน้าตามความหมายภาษาไทย (เช่น teethbrush หรือ shoes shop) ซึ่งเป็นข้อผิดพลาดที่พบบ่อย',
      },
      {
        headingTh: '2. Compound Nouns และข้อยกเว้นรูปพหูพจน์ (sports car)',
        explanationTh: 'Noun + Noun ที่ใช้คู่กันประจำอาจรวมเป็น Compound Noun แบบเว้นวรรค (bus stop), มีขีดกลาง (check-in), หรือเขียนติดกัน (football, classroom) นอกจากนี้ยังมีข้อยกเว้นสำคัญที่ตัวขยายยังคงรูปพหูพจน์ตามความเคยชิน เช่น sports car (รถสปอร์ต), clothes shop, news reporter, glasses case',
        whyItMattersTh: 'การรู้จักข้อยกเว้นอย่าง sports car ช่วยให้ไม่สับสนว่าทำไมบางคำจึงมี -s ข้างหน้าได้',
      },
    ],
    rules: [
      {
        ruleTh: 'คำนามที่ทำหน้าที่ขยายคำนามอื่น (Noun Modifier) มักใช้รูปเอกพจน์เสมอ เช่น toothbrush (ไม่ใช่ teethbrush), five-star hotel (ไม่ใช่ five-stars hotel)',
        scopeTh: 'ใช้กับ Noun Modifier ทั่วไปและ Compound Modifiers ที่มีตัวเลข',
      },
      {
        ruleTh: 'เมื่อต้องการเปลี่ยนวลี N + N เป็นพหูพจน์ ให้ผันเฉพาะ Head Noun ตัวหลังเท่านั้น เช่น school buses, football players',
        scopeTh: 'ใช้กับนามวลีที่มี Noun Modifier ทุกคำ',
      },
    ],
    patterns: [
      {
        formula: '(Det) + N(Modifier, sg) + N(Head, sg/pl)',
        symbols: [
          { symbol: 'N(Modifier)', meaningTh: 'คำนามตัวขยาย (มักเป็นเอกพจน์, ชนิดคำยังคงเป็น N)' },
          { symbol: 'N(Head)', meaningTh: 'คำนามหลัก (ผันเอกพจน์/พหูพจน์ตามจำนวน)' },
        ],
        usageNoteTh: 'ในระบบนี้ ทั้ง N(Modifier) และ N(Head) มี Word Class เป็น N แต่ต่างกันที่ Function: ตัวหน้าเป็น M ตัวหลังเป็น H/S/O',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The school bus arrived early.',
        translationTh: 'รถโรงเรียนมาถึงแต่เช้า',
        analysisTh: 'school เป็น Noun (N) ทำหน้าที่ขยาย bus (Head Noun) โดยไม่เปลี่ยนเป็น Adjective',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun Modifier (N)' },
          { text: 'bus', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Head Noun เอกพจน์' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'กริยาวิเศษณ์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'He is a football player.',
        translationTh: 'เขาเป็นนักฟุตบอล',
        analysisTh: 'football ขยาย player เพื่อระบุว่าเป็นผู้เล่นกีฬาชนิดใด',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'football', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun Modifier (N)' },
          { text: 'player', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'SC', noteTh: 'Head Noun' },
        ],
      },
      {
        level: 'medium',
        sentence: 'We visited two shoe shops.',
        translationTh: 'เราแวะร้านขายรองเท้าสองร้าน',
        analysisTh: 'shoe เป็น Noun Modifier รูปเอกพจน์ ส่วน shops เป็น Head Noun รูปพหูพจน์ตามจำนวน two',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'visited', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'two', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'จำนวนนับ' },
          { text: 'shoe', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun Modifier รูปเอกพจน์' },
          { text: 'shops', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Head Noun พหูพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'That red sports car looks fast.',
        translationTh: 'รถสปอร์ตสีแดงคันนั้นดูเร็วมาก',
        analysisTh: 'sports เป็นข้อยกเว้นของ Noun Modifier ที่ยังคงรูปพหูพจน์เมื่อขยาย car',
        tokens: [
          { text: 'That', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative determiner' },
          { text: 'red', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์บอกสี' },
          { text: 'sports', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Plural Noun Modifier (ข้อยกเว้น)' },
          { text: 'car', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Head Noun เอกพจน์' },
          { text: 'looks', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb' },
          { text: 'fast', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'ส่วนเติมเต็มประธาน' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Our school buses carry many students.',
        translationTh: 'รถโรงเรียนของเราหลายคันรับนักเรียนจำนวนมาก',
        analysisTh: 'เมื่อมีหลายคัน ผันพหูพจน์เฉพาะ buses (Head Noun) ส่วน school คงรูปเอกพจน์',
        tokens: [
          { text: 'Our', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive determiner' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun Modifier เอกพจน์' },
          { text: 'buses', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Head Noun พหูพจน์' },
          { text: 'carry', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักพหูพจน์' },
          { text: 'many', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างนามวลีที่มี Noun Modifier ขยาย Head Noun',
      sentence: 'The school bus arrived early.',
      translationTh: 'รถโรงเรียนมาถึงแต่เช้า',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N school] [N bus]] [VP [V arrived] [AdvP [Adv early]]]]',
    },
    comparisons: [
      {
        structureA: 'Noun Modifier ทั่วไป (ใช้รูปเอกพจน์)',
        structureB: 'ข้อยกเว้น Plural Noun Modifier',
        differenceTh: 'โดยทั่วไป Noun Modifier ใช้รูปเอกพจน์แม้หมายถึงหลายสิ่ง (shoe shop, book fair) แต่มีข้อยกเว้นบางคำที่ใช้รูปพหูพจน์ เช่น sports car, clothes shop, news channel',
        exampleA: 'I bought a new toothbrush and visited a shoe shop.',
        exampleB: 'He drives a fast sports car.',
      },
    ],
    exceptions: [
      {
        titleTh: 'ข้อยกเว้น Noun Modifier ที่ใช้รูปพหูพจน์ (sports, clothes, news, customs)',
        detailTh: 'คำนามบางคำมักปรากฏในรูป -s เมื่อขยายคำนามอื่น เช่น sports car, sports center, clothes shop, news reporter, customs officer, savings account',
        example: 'She opened a savings account near the sports center.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I need to buy a new teethbrush.',
        corrected: 'I need to buy a new toothbrush.',
        whyTh: 'tooth ทำหน้าที่เป็น Noun Modifier จึงต้องใช้รูปเอกพจน์ (toothbrush)',
      },
      {
        incorrect: 'There are two shoes shops on this street.',
        corrected: 'There are two shoe shops on this street.',
        whyTh: 'shoe เป็นตัวขยายต้องคงรูปเอกพจน์ และเติม -s เฉพาะคำนามหลัก shops',
      },
      {
        incorrect: 'He wants to buy a sport car.',
        corrected: 'He wants to buy a sports car.',
        whyTh: 'sports car เป็นข้อยกเว้นที่ใช้คำขยายรูปพหูพจน์ sports',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "The school bus is yellow." คำว่า "school" มีชนิดคำ (Word Class) เป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Noun (N)' },
          { id: 'B', text: 'Adjective (Adj)' },
          { id: 'C', text: 'Verb (V)' },
          { id: 'D', text: 'Determiner (Det)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'school ทำหน้าที่ขยาย bus (Noun Modifier) แต่ชนิดคำยังคงเป็น Noun (N)',
        hints: ['คำนามที่ขยายคำนามอื่นยังคงมีชนิดคำเดิมคือ N'],
      },
      {
        promptTh: 'เลือกรูปที่ถูกต้อง: She works at a ____. (book shop / books shop)',
        acceptedAnswers: ['book shop'],
        explanationTh: 'book เป็น Noun Modifier จึงใช้รูปเอกพจน์ book shop',
        hints: ['คำนามตัวหน้าที่เป็นตัวขยายมักไม่เติม -s'],
      },
      {
        promptTh: 'เปลี่ยนวลี "a bus ticket" เป็นรูปพหูพจน์สำหรับ 2 ใบ: two ____',
        acceptedAnswers: ['bus tickets'],
        explanationTh: 'เติม -s เฉพาะที่คำนามหลัก ticket → tickets ส่วน bus คงรูปเอกพจน์',
        hints: ['ผันพหูพจน์เฉพาะคำนามตัวหลัง'],
      },
      {
        promptTh: 'ข้อใดเป็นข้อยกเว้นที่ใช้ Noun Modifier รูปพหูพจน์ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a sports car' },
          { id: 'B', text: 'a apples tree' },
          { id: 'C', text: 'a dogs house' },
          { id: 'D', text: 'a teethbrush' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'sports car เป็นข้อยกเว้นมาตรฐานที่ใช้ sports (รูป -s) ขยาย car',
        hints: ['นึกถึงคำว่ารถสปอร์ตในภาษาอังกฤษ'],
      },
      {
        promptTh: 'เติมคำให้ถูกต้อง: That is a five-____ hotel. (star / stars)',
        acceptedAnswers: ['star'],
        explanationTh: 'คำขยายประสมที่มีตัวเลข (five-star) ใช้รูปเอกพจน์ star ไม่เติม -s',
        hints: ['คำขยายที่มีขีดกลางอย่าง five-star, ten-minute ไม่เติม -s'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ใช้ Noun Modifier ถูกต้อง',
        options: [
          { id: 'A', text: 'We saw three apples trees in the yard.' },
          { id: 'B', text: 'We saw three apple trees in the yard.' },
          { id: 'C', text: 'We saw three apple tree in the yard.' },
          { id: 'D', text: 'We saw three apples tree in the yard.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'apple (เอกพจน์ขยาย) + trees (Head Noun พหูพจน์)',
      },
      {
        promptTh: 'ในวลี "football player" คำใดเป็น Head Noun (คำนามหลัก)?',
        options: [
          { id: 'A', text: 'football' },
          { id: 'B', text: 'player' },
          { id: 'C', text: 'ทั้งสองคำ' },
          { id: 'D', text: 'ไม่มี Head Noun' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ในภาษาอังกฤษ Head Noun อยู่ตำแหน่งท้ายสุดของกลุ่มคำนามคือ player (ผู้เล่น)',
      },
      {
        promptTh: 'แก้คำที่ผิด: "He opened a saving account at the bank." (พิมพ์วลีที่ถูกต้องแทน saving account)',
        acceptedAnswers: ['savings account'],
        explanationTh: 'savings account เป็นข้อยกเว้นที่ใช้ savings รูปพหูพจน์',
      },
      {
        promptTh: 'ข้อใดใช้ Compound Modifier ที่มีตัวเลขได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a ten-minutes break' },
          { id: 'B', text: 'a ten-minute break' },
          { id: 'C', text: 'a tens-minute break' },
          { id: 'D', text: 'ten-minutes breaks' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ten-minute ทำหน้าที่ขยาย break จึงใช้รูปเอกพจน์ minute',
      },
      {
        promptTh: 'เติมคำนามขยายที่ถูกต้อง: My father is a ____. (คนขับรถบัส: bus driver / buses driver)',
        acceptedAnswers: ['bus driver'],
        explanationTh: 'bus ขยาย driver โดยใช้รูปเอกพจน์',
      },
      {
        promptTh: 'ประโยคใดผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She bought a new clothes rack.' },
          { id: 'B', text: 'They waited at the bus stop.' },
          { id: 'C', text: 'We need two coffees cups.' },
          { id: 'D', text: 'He is a famous news reporter.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'coffee เป็น Noun Modifier ต้องใช้รูปเอกพจน์ คือ two coffee cups',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้วลีที่มี Noun Modifier ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'two school buses, a sports car, a shoe shop' },
          { id: 'B', text: 'two schools bus, a sport car, a shoes shop' },
          { id: 'C', text: 'two school bus, a sports car, a shoe shop' },
          { id: 'D', text: 'two schools buses, a sports car, a shoes shop' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'school buses (ผันที่ตัวหลัง), sports car (ข้อยกเว้น), shoe shop (ตัวหน้าเอกพจน์) ถูกต้องทั้งหมด',
        distractorExplanations: {
          B: 'ผิดทั้งสามวลี',
          C: 'two school bus ขาด -es ที่ buses',
          D: 'schools และ shoes เติม -s ที่ตัวขยายผิด',
        },
      },
      {
        promptTh: 'ข้อใดวิเคราะห์ชนิดคำและหน้าที่ของ "football" ใน "a football player" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Word Class: N, Function: Modifier (M)' },
          { id: 'B', text: 'Word Class: Adj, Function: Modifier (M)' },
          { id: 'C', text: 'Word Class: N, Function: Head (H)' },
          { id: 'D', text: 'Word Class: Det, Function: Modifier (M)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Noun Modifier ยังคงชนิดคำเป็น N แต่ทำหน้าที่ขยาย (Modifier) ให้กับ Head Noun (player)',
        distractorExplanations: {
          B: 'football ไม่เปลี่ยนชนิดคำเป็น Adj',
          C: 'Head Noun คือ player ไม่ใช่ football',
          D: 'football ไม่ใช่ Determiner',
        },
      },
      {
        promptTh: 'ประโยคใดผิดหลักการใช้ Noun Modifier?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'We had a 15-minute break.' },
          { id: 'B', text: 'She bought two pairs of sunglasses.' },
          { id: 'C', text: 'There are many flowers pots on the balcony.' },
          { id: 'D', text: 'He works at the sports center.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'flower เป็น Noun Modifier ต้องไม่เติม -s (ต้องใช้ flower pots)',
        distractorExplanations: {
          A: '15-minute break ถูกต้อง',
          B: 'sunglasses เป็นคำนามประสมถูกต้อง',
          D: 'sports center เป็นข้อยกเว้นถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องเมื่อต้องการกล่าวถึง "ร้านขายเสื้อผ้า 2 ร้าน"?',
        options: [
          { id: 'A', text: 'two cloth shop' },
          { id: 'B', text: 'two clothes shops' },
          { id: 'C', text: 'two clothe shops' },
          { id: 'D', text: 'two clothes shop' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'clothes เป็นข้อยกเว้นที่ใช้รูป -s ขยาย shop และ shops เติม -s ตามจำนวน two',
        distractorExplanations: {
          A: 'cloth แปลว่าผ้า (ไม่ใช่เสื้อผ้า) และขาด -s ที่ shop',
          C: 'clothe เป็นกริยา',
          D: 'หลัง two ต้องเติม -s ที่ shops',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Compound Noun และกริยาได้สอดคล้องกัน?',
        options: [
          { id: 'A', text: 'The school buses arrives at seven.' },
          { id: 'B', text: 'The school bus arrive at seven.' },
          { id: 'C', text: 'The school buses arrive at seven.' },
          { id: 'D', text: 'The schools bus arrives at seven.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Head Noun คือ buses (พหูพจน์) จึงใช้กริยาพหูพจน์ arrive ถูกต้อง',
        distractorExplanations: {
          A: 'buses พหูพจน์ ไม่ใช้ arrives',
          B: 'bus เอกพจน์ ต้องใช้ arrives',
          D: 'ตัวขยาย school ไม่เติม -s',
        },
      },
      {
        promptTh: 'ข้อใดเรียงคำสร้างวลี "ครูสอนภาษาอังกฤษคนใหม่" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'the English new teacher' },
          { id: 'B', text: 'the new English teacher' },
          { id: 'C', text: 'the teacher new English' },
          { id: 'D', text: 'new the English teacher' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Adjective (new) วางหน้า Noun/Origin modifier (English) และตามด้วย Head Noun (teacher)',
        distractorExplanations: {
          A: 'English ต้องวางชิดกับ teacher มากกว่า new',
          C: 'วางส่วนขยายหลัง Head Noun ผิดลำดับ',
          D: 'Determiner (the) ต้องวางหน้าสุด',
        },
      },
    ],
    summary: [
      'Noun Modifier คือคำนามที่วางหน้าคำนามหลักเพื่อขยายความหมาย (school bus, football player) โดยยังคงชนิดคำเป็น Noun (N)',
      'ตัวขยายมักอยู่ในรูปเอกพจน์เสมอ และเมื่อทำเป็นพหูพจน์จะเติม -s ที่คำนามหลักตัวหลังเท่านั้น (school buses)',
      'มีข้อยกเว้นบางคำที่ตัวขยายใช้รูปพหูพจน์ตามความเคยชิน เช่น sports car, clothes shop, news reporter, savings account',
    ],
    summaryEn: 'Noun modifiers stay word class N and usually take singular form (school buses), with conventional plural exceptions like sports car.',
    relatedLessons: ['F-M05-L01', 'F-M05-L12', 'F-M04-L04'],
    nextLessonId: 'F-M05-L12',
  }),

  // =========================================================================
  // F-M05-L12: Adjective Order
  // =========================================================================
  createFullLesson({
    id: 'F-M05-L12',
    titleEn: 'Adjective Order',
    titleTh: 'การเรียงลำดับคำคุณศัพท์ (Adjective Order)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M05-L11'],
    objectives: [
      {
        th: 'เข้าใจลำดับแนวโน้มการเรียงคำคุณศัพท์หน้าคำนาม (OSASCOMP: Opinion → Size → Age → Shape → Color → Origin → Material → Purpose) ได้',
        en: 'Understand the general ordering tendency of pre-nominal adjectives (OSASCOMP).',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจว่าการเรียง Adjective Order เป็น "แนวโน้มธรรมชาติ" ของภาษาอังกฤษ ไม่ใช่กฎตายตัวทุกบริบท',
        en: 'Recognize that adjective order reflects natural usage tendencies rather than rigid laws in every context.',
        bloom: 'understanding',
      },
      {
        th: 'เรียงคำคุณศัพท์ 2–3 คำหน้าคำนามหลักได้ถูกต้องและเป็นธรรมชาติ (เช่น a beautiful old wooden house)',
        en: 'Order 2–3 adjectives before a head noun naturally and accurately (e.g., a beautiful old wooden house).',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'Adjective Order คือลำดับแนวโน้มในการวางคำคุณศัพท์หลายคำไว้หน้าคำนามหลัก โดยคำที่แสดงความคิดเห็น (Opinion) จะอยู่ใกล้ Determiner ด้านหน้าสุด และคำที่บอกคุณสมบัติถาวร/วัตถุ (เช่น Age, Color, Origin, Material) จะอยู่ชิดคำนามหลักมากขึ้น เช่น a beautiful old wooden house',
      en: 'Adjective order refers to the natural tendency for arranging multiple pre-nominal adjectives, placing subjective opinions earlier and more intrinsic qualities like age, color, origin, and material closer to the head noun (e.g., a beautiful old wooden house).',
      altNoteTh: 'ในชีวิตจริงมักใช้ Adjective ขยายหน้าคำนามไม่เกิน 2–3 คำ และลำดับนี้เป็น "แนวโน้ม (tendency)" ไม่ใช่กฎตายตัว 100% หากต้องการเน้นคำใดเป็นพิเศษอาจมีการปรับได้',
    },
    concepts: [
      {
        headingTh: '1. แนวโน้มการเรียงลำดับ OSASCOMP',
        explanationTh: 'ลำดับที่พบบ่อยจากซ้ายไปขวาคือ: (1) Opinion ความเห็น (beautiful, nice) → (2) Size ขนาด (big, small) → (3) Age อายุ (old, new) → (4) Shape รูปร่าง (round, square) → (5) Color สี (red, black) → (6) Origin ที่มา (Thai, Japanese) → (7) Material วัสดุ (wooden, plastic) → (8) Purpose/Type จุดประสงค์ (sleeping ใน sleeping bag) + Head Noun',
        whyItMattersTh: 'ช่วยให้เรียงคำคุณศัพท์หลายคำหน้าคำนามได้อย่างเป็นธรรมชาติเหมือนเจ้าของภาษา',
      },
      {
        headingTh: '2. แนวโน้มธรรมชาติ ไม่ใช่กฎตายตัวทุกบริบท',
        explanationTh: 'หลักคิดสำคัญคือ: สิ่งที่เป็นความรู้สึก/ความเห็นของผู้พูด (beautiful) อยู่ไกลคำนาม ส่วนสิ่งที่ติดตัววัตถุและเปลี่ยนยาก (wooden, Thai) อยู่ชิดคำนาม อย่างไรก็ตาม OSASCOMP เป็นเพียงแนวโน้มทางภาษา ไม่ใช่กฎบังคับตายตัวทุกกรณี และโดยทั่วไปไม่นิยมใส่ Adjective ยาวเกิน 3 คำติดกันหน้าคำนาม',
        whyItMattersTh: 'ช่วยให้เข้าใจเหตุผลเบื้องหลังการเรียงคำ แทนที่จะท่องจำแบบแข็งทื่อ',
      },
    ],
    rules: [
      {
        ruleTh: 'คำคุณศัพท์แสดงความคิดเห็น (Opinion: beautiful, lovely, nice) มักวางไว้หน้าคำคุณศัพท์แสดงข้อเท็จจริง (Fact: big, old, red, wooden) เสมอ',
        scopeTh: 'ใช้เมื่อมี Adjective ตั้งแต่ 2 คำขึ้นไปหน้าคำนาม',
      },
      {
        ruleTh: 'คำคุณศัพท์บอกวัสดุ (Material: wooden, metal) และที่มา (Origin: Thai, French) มักวางชิดคำนามหลักมากที่สุด',
        scopeTh: 'ใช้ในการเรียง Adjective 2–3 คำหน้าคำนาม',
      },
    ],
    patterns: [
      {
        formula: 'Det + Opinion + Size + Age + Shape + Color + Origin + Material + Noun',
        symbols: [
          { symbol: 'Det', meaningTh: 'a, an, the, this, my ฯลฯ (อยู่หน้าสุดเสมอ)' },
          { symbol: 'Opinion → Material', meaningTh: 'แนวโน้มลำดับจากความเห็นส่วนตัวไปสู่คุณสมบัติทางกายภาพ' },
        ],
        usageNoteTh: 'ตัวอย่าง: a (Det) + beautiful (Opinion) + old (Age) + wooden (Material) + house (N)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I bought a nice blue shirt.',
        translationTh: 'ฉันซื้อเสื้อเชิ้ตสีฟ้าสวย ๆ ตัวหนึ่ง',
        analysisTh: 'nice (Opinion) วางหน้า blue (Color) ตามด้วยคำนาม shirt',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'nice', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Opinion adjective' },
          { text: 'blue', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Color adjective' },
          { text: 'shirt', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Head Noun' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She has a small white cat.',
        translationTh: 'เธอมีแมวสีขาวตัวเล็กตัวหนึ่ง',
        analysisTh: 'small (Size) วางหน้า white (Color) ตามแนวโน้ม Size → Color',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'has', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'small', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Size adjective' },
          { text: 'white', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Color adjective' },
          { text: 'cat', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Head Noun' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They live in a beautiful old wooden house.',
        translationTh: 'พวกเขาอาศัยอยู่ในบ้านไม้เก่าที่สวยงามหลังหนึ่ง',
        analysisTh: 'เรียงตามแนวโน้ม Opinion (beautiful) → Age (old) → Material (wooden) → Noun (house)',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'live', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'บุพบท' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'beautiful', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Opinion adjective' },
          { text: 'old', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Age adjective' },
          { text: 'wooden', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Material adjective' },
          { text: 'house', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'H', noteTh: 'Head Noun' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He gave me a round plastic box.',
        translationTh: 'เขาให้กล่องพลาสติกทรงกลมใบหนึ่งแก่ฉัน',
        analysisTh: 'round (Shape) วางหน้า plastic (Material) ตามด้วย box',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'gave', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'IO', noteTh: 'กรรมรอง' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite article' },
          { text: 'round', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Shape adjective' },
          { text: 'plastic', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Material adjective' },
          { text: 'box', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'DO', noteTh: 'Head Noun' },
        ],
      },
      {
        level: 'hard',
        sentence: 'We ate some delicious Thai food.',
        translationTh: 'พวกเรากินอาหารไทยแสนอร่อย',
        analysisTh: 'delicious (Opinion) วางหน้า Thai (Origin) และ food (Uncountable Noun)',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'สรรพนามประธาน' },
          { text: 'ate', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'some', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier' },
          { text: 'delicious', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Opinion adjective' },
          { text: 'Thai', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Origin adjective' },
          { text: 'food', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับไม่ได้' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างนามวลีที่มีการเรียง Adjective หลายคำ',
      sentence: 'I bought a nice blue shirt.',
      translationTh: 'ฉันซื้อเสื้อเชิ้ตสีฟ้าสวย ๆ ตัวหนึ่ง',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron I]] [VP [V bought] [NP [Det a] [Adj nice] [Adj blue] [N shirt]]]]',
    },
    comparisons: [
      {
        structureA: 'Opinion Adjective (ความเห็น)',
        structureB: 'Fact Adjective (Size, Age, Color, Material)',
        differenceTh: 'Opinion (เช่น beautiful, delicious, nice) อยู่หน้า Fact เสมอ และ Fact ที่ชิดคำนามที่สุดมักเป็น Origin หรือ Material',
        exampleA: 'a lovely little garden',
        exampleB: 'a small Japanese wooden table',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้เครื่องหมายจุลภาค (,) กับ Coordinate Adjectives และความยืดหยุ่นตามบริบท',
        detailTh: 'เมื่อใช้ Adjective หมวดเดียวกันหรือระดับเดียวกัน 2 คำ (เช่น a kind, gentle teacher) มักคั่นด้วยจุลภาคและสลับที่กันได้ นอกจากนี้ลำดับ OSASCOMP เป็นเพียงแนวโน้ม ไม่ใช่กฎตายตัวทุกบริบท',
        example: 'She is a smart, hardworking student.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'They live in a wooden old beautiful house.',
        corrected: 'They live in a beautiful old wooden house.',
        whyTh: 'ควรวาง Opinion (beautiful) ไว้หน้า Age (old) และ Material (wooden) ชิดคำนาม',
      },
      {
        incorrect: 'He bought a Japanese new car.',
        corrected: 'He bought a new Japanese car.',
        whyTh: 'Age (new) วางหน้า Origin (Japanese) ตามแนวโน้ม OSASCOMP',
      },
      {
        incorrect: 'She wore a silk red dress.',
        corrected: 'She wore a red silk dress.',
        whyTh: 'Color (red) วางหน้า Material (silk)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ข้อใดเรียงลำดับ Adjective ได้เป็นธรรมชาติที่สุด?',
        options: [
          { id: 'A', text: 'a wooden old house' },
          { id: 'B', text: 'an old wooden house' },
          { id: 'C', text: 'old an wooden house' },
          { id: 'D', text: 'wooden an old house' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Age (old) วางหน้า Material (wooden) และใช้ an ตามเสียงสระของ old',
        hints: ['Determiner (an) อยู่หน้าสุด และ Age มาก่อน Material'],
      },
      {
        promptTh: 'เรียงคำให้ถูกต้อง: a / bag / black / small (พิมพ์เฉพาะวลี 4 คำ)',
        acceptedAnswers: ['a small black bag'],
        explanationTh: 'Det (a) + Size (small) + Color (black) + Noun (bag)',
        hints: ['Size (ขนาด) มาก่อน Color (สี)'],
      },
      {
        promptTh: 'คำคุณศัพท์ประเภทใดควรวางไว้หน้าสุดหลัง Determiner?',
        options: [
          { id: 'A', text: 'Material (wooden)' },
          { id: 'B', text: 'Color (blue)' },
          { id: 'C', text: 'Opinion (beautiful)' },
          { id: 'D', text: 'Origin (Thai)' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Opinion (ความคิดเห็น) อยู่หน้า Fact Adjectives อื่น ๆ',
        hints: ['O ตัวแรกใน OSASCOMP ย่อมาจากอะไร?'],
      },
      {
        promptTh: 'เรียงคำให้ถูกต้อง: a / table / round / wooden (พิมพ์เฉพาะวลี 4 คำ)',
        acceptedAnswers: ['a round wooden table'],
        explanationTh: 'Det (a) + Shape (round) + Material (wooden) + Noun (table)',
        hints: ['Shape (รูปร่าง) มาก่อน Material (วัสดุ)'],
      },
      {
        promptTh: 'ข้อใดกล่าวถึง Adjective Order ได้ถูกต้องที่สุด?',
        options: [
          { id: 'A', text: 'เป็นกฎตายตัวที่ห้ามเปลี่ยนแปลงในทุกกรณี' },
          { id: 'B', text: 'เป็นแนวโน้มธรรมชาติในการเรียงคำคุณศัพท์หน้าคำนาม' },
          { id: 'C', text: 'คำคุณศัพท์ต้องวางหลังคำนามเสมอ' },
          { id: 'D', text: 'ต้องใส่ Adjective อย่างน้อย 5 คำต่อหนึ่งนามวลี' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Adjective Order เป็นแนวโน้มธรรมชาติของภาษา ไม่ใช่กฎตายตัวทุกบริบท',
        hints: ['บทเรียนเน้นว่าเป็น "แนวโน้ม" หรือ "กฎตายตัว"?'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่เรียง Adjective Order ได้ถูกต้องที่สุด',
        options: [
          { id: 'A', text: 'She bought a leather brown nice jacket.' },
          { id: 'B', text: 'She bought a nice brown leather jacket.' },
          { id: 'C', text: 'She bought a brown nice leather jacket.' },
          { id: 'D', text: 'She bought a nice leather brown jacket.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Opinion (nice) → Color (brown) → Material (leather) → Noun (jacket)',
      },
      {
        promptTh: 'เรียงคำให้ถูกต้อง: an / temple / Thai / ancient (พิมพ์เฉพาะวลี 4 คำ)',
        acceptedAnswers: ['an ancient Thai temple'],
        explanationTh: 'Det (an) + Age (ancient) + Origin (Thai) + Noun (temple)',
      },
      {
        promptTh: 'แก้ลำดับคำที่ผิด: "We ate some Thai delicious food." (พิมพ์วลี 3 คำที่ถูกต้อง)',
        acceptedAnswers: ['delicious Thai food'],
        explanationTh: 'Opinion (delicious) วางหน้า Origin (Thai)',
      },
      {
        promptTh: 'ข้อใดเรียงลำดับ Size → Age → Color ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a big new red car' },
          { id: 'B', text: 'a red new big car' },
          { id: 'C', text: 'a new big red car' },
          { id: 'D', text: 'a big red new car' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'big (Size) → new (Age) → red (Color) → car',
      },
      {
        promptTh: 'ข้อใดใช้ article (a/an) ได้ถูกต้องตามเสียงของ Adjective ตัวแรก?',
        options: [
          { id: 'A', text: 'a old wooden chair' },
          { id: 'B', text: 'an beautiful old chair' },
          { id: 'C', text: 'an interesting Thai book' },
          { id: 'D', text: 'a orange plastic cup' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'interesting ขึ้นต้นด้วยเสียงสระ จึงใช้ an และเรียง Opinion (interesting) → Origin (Thai) ถูกต้อง',
      },
      {
        promptTh: 'ประโยคใดเรียง Adjective Order ผิดแนวโน้มมาตรฐาน?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'He has a cute little puppy.' },
          { id: 'B', text: 'They sat at a large round table.' },
          { id: 'C', text: 'I found a metal small box.' },
          { id: 'D', text: 'She wore a lovely blue dress.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Size (small) ควรวางหน้า Material (metal): a small metal box',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเรียง Adjective Order ได้ถูกต้องเป็นธรรมชาติที่สุด?',
        options: [
          { id: 'A', text: 'a beautiful old wooden house' },
          { id: 'B', text: 'an old beautiful wooden house' },
          { id: 'C', text: 'a wooden old beautiful house' },
          { id: 'D', text: 'a beautiful wooden old house' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Opinion (beautiful) → Age (old) → Material (wooden) → Noun (house)',
        distractorExplanations: {
          B: 'Opinion (beautiful) ควรอยู่หน้า Age (old)',
          C: 'Material ไม่ควรอยู่หน้า Age และ Opinion',
          D: 'Age (old) ควรอยู่หน้า Material (wooden)',
        },
      },
      {
        promptTh: 'เรียงคำต่อไปนี้ให้เป็นนามวลีที่ถูกต้อง: "Japanese / small / a / camera / black"',
        options: [
          { id: 'A', text: 'a small black Japanese camera' },
          { id: 'B', text: 'a Japanese small black camera' },
          { id: 'C', text: 'a black small Japanese camera' },
          { id: 'D', text: 'a small Japanese black camera' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Det (a) + Size (small) + Color (black) + Origin (Japanese) + Noun (camera)',
        distractorExplanations: {
          B: 'Origin ไม่ควรอยู่หน้า Size และ Color',
          C: 'Size ควรอยู่หน้า Color',
          D: 'Color ควรอยู่หน้า Origin',
        },
      },
      {
        promptTh: 'ข้อใดเรียงคำผิดแนวโน้ม Adjective Order?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'a delicious hot soup' },
          { id: 'B', text: 'two big white dogs' },
          { id: 'C', text: 'a cotton soft shirt' },
          { id: 'D', text: 'an expensive Italian watch' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Opinion/Quality (soft) ควรวางหน้า Material (cotton): a soft cotton shirt',
        distractorExplanations: {
          A: 'Opinion (delicious) → Temperature/Fact (hot) ถูกต้อง',
          B: 'Number → Size → Color ถูกต้อง',
          D: 'Opinion → Origin ถูกต้อง',
        },
      },
      {
        promptTh: 'หากต้องการเติม "wooden" (Material) ลงในวลี "a lovely small ____ chair" ควรวางตำแหน่งใด?',
        options: [
          { id: 'A', text: 'หน้า lovely' },
          { id: 'B', text: 'ระหว่าง lovely กับ small' },
          { id: 'C', text: 'หลัง small (ชิดคำว่า chair)' },
          { id: 'D', text: 'หน้า a' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Material (wooden) อยู่ท้ายสุดของกลุ่ม Adjective ชิดกับ Head Noun (chair): a lovely small wooden chair',
        distractorExplanations: {
          A: 'Opinion (lovely) ต้องอยู่หน้า Material',
          B: 'Size (small) ต้องอยู่หน้า Material',
          D: 'Determiner (a) ต้องอยู่หน้าสุดเสมอ',
        },
      },
      {
        promptTh: 'ข้อใดถูกต้องทั้งการเลือก article (a/an) และการเรียง Adjective?',
        options: [
          { id: 'A', text: 'an old French painting' },
          { id: 'B', text: 'a old French painting' },
          { id: 'C', text: 'an French old painting' },
          { id: 'D', text: 'a French old painting' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Age (old) วางหน้า Origin (French) และ old ขึ้นต้นด้วยเสียงสระ จึงใช้ an',
        distractorExplanations: {
          B: 'old ขึ้นต้นด้วยเสียงสระ ต้องใช้ an',
          C: 'Origin ไม่ควรอยู่หน้า Age และ French ไม่ใช้ an',
          D: 'Origin ไม่ควรอยู่หน้า Age',
        },
      },
      {
        promptTh: 'เหตุใด OSASCOMP จึงถูกอธิบายว่าเป็น "แนวโน้ม" มากกว่า "กฎตายตัว"?',
        options: [
          { id: 'A', text: 'เพราะคำคุณศัพท์ไม่ต้องเรียงลำดับเลยก็ได้' },
          { id: 'B', text: 'เพราะเจ้าของภาษามักเรียงตามความรู้สึกไปสู่คุณสมบัติถาวร แต่อาจปรับได้ตามบริบทและการเน้นย้ำ' },
          { id: 'C', text: 'เพราะ Adjective ทุกคำต้องอยู่หลังคำนาม' },
          { id: 'D', text: 'เพราะภาษาอังกฤษไม่มีคำคุณศัพท์บอกสี' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'OSASCOMP สะท้อนแนวโน้มธรรมชาติจากความเห็นส่วนตัวไปสู่คุณสมบัติติดตัววัตถุ แต่ปรับได้เมื่อต้องการเน้นเฉพาะจุด',
        distractorExplanations: {
          A: 'การเรียงสลับมั่วทำให้ฟังผิดธรรมชาติ',
          C: 'Adjective ส่วนใหญ่ในนามวลีวางหน้าคำนาม',
          D: 'ภาษาอังกฤษมีคำคุณศัพท์บอกสีตามปกติ',
        },
      },
    ],
    summary: [
      'แนวโน้มการเรียง Adjective หน้าคำนามคือ OSASCOMP: Opinion → Size → Age → Shape → Color → Origin → Material → Purpose + Noun',
      'จำง่าย ๆ ว่าคำแสดงความคิดเห็น (beautiful, nice) อยู่ด้านหน้า ส่วนคุณสมบัติติดตัววัตถุ (old, Thai, wooden) อยู่ชิดคำนามหลัก',
      'OSASCOMP เป็นแนวโน้มธรรมชาติ ไม่ใช่กฎตายตัวทุกบริบท และปกติไม่นิยมเรียง Adjective หน้าคำนามเกิน 2–3 คำ',
    ],
    summaryEn: 'Pre-nominal adjectives tend to follow OSASCOMP (opinion before physical facts like age and material), functioning as natural tendencies rather than rigid laws.',
    relatedLessons: ['F-M05-L11', 'F-M05-L03', 'F-M06-L01'],
    nextLessonId: 'F-M06-L01',
  }),
];
