import { createFullLesson } from '../lessonFactory.ts';
import type { GrammarLesson } from '../../../../lib/grammar/types.ts';

export const F_M01_LESSONS: GrammarLesson[] = [
  // =========================================================================
  // F-M01-L01: Noun
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L01',
    titleEn: 'Noun: Types and Classification',
    titleTh: 'คำนาม: ชนิดและการจำแนกคำนาม',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: [],
    objectives: [
      {
        th: 'จำแนกคำนามทั่วไป (Common) กับคำนามเฉพาะ (Proper) และคำนามรูปธรรม (Concrete) กับนามธรรม (Abstract) ได้',
        en: 'Distinguish between common/proper nouns and concrete/abstract nouns.',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะคำนามนับได้ (Countable) กับคำนามนับไม่ได้ (Uncountable) รวมถึงรูปเอกพจน์และพหูพจน์ได้ถูกต้อง',
        en: 'Differentiate countable and uncountable nouns, including singular and plural forms.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้คำนามและรูปพหูพจน์ให้สอดคล้องกับบริบทของประโยคภาษาอังกฤษได้อย่างถูกต้อง',
        en: 'Use nouns and their plural forms accurately in sentence contexts.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำนาม (Noun, ตัวย่อ N) คือคำที่ใช้เรียกชื่อคน สัตว์ สิ่งของ สถานที่ ภาวะ หรือแนวคิด เช่น student, Bangkok, water, happiness สามารถทำหน้าที่เป็นคำหลักของนามวลี (NP) เพื่อเป็นประธานหรือกรรมในประโยค',
      en: 'A noun (N) is a word that names a person, animal, thing, place, quality, or idea, serving as the head of a noun phrase (NP) in subject or object positions.',
      altNoteTh: 'คำนามที่วางหน้าคำนามอื่นเพื่อขยายความหมาย เช่น school ใน school bus ยังคงมีชนิดคำเป็น Noun (N) ไม่เปลี่ยนเป็น Adjective',
    },
    concepts: [
      {
        headingTh: '1. การจำแนกตามความเฉพาะเจาะจงและลักษณะการรับรู้',
        explanationTh: 'คำนามแบ่งออกเป็น Common Noun (คำนามทั่วไป ไม่ขึ้นต้นด้วยตัวพิมพ์ใหญ่ เช่น city, teacher) กับ Proper Noun (ชื่อเฉพาะ ขึ้นต้นด้วยตัวพิมพ์ใหญ่เสมอ เช่น Thailand, Somchai) และยังแบ่งเป็น Concrete Noun (จับต้องหรือรับรู้ผ่านประสาทสัมผัสได้ เช่น book, music) กับ Abstract Noun (แนวคิด ความรู้สึก หรือภาวะ เช่น happiness, freedom)',
        whyItMattersTh: 'การรู้ว่าคำใดเป็น Proper Noun ช่วยให้เขียนตัวพิมพ์ใหญ่ได้ถูกต้อง และการแยก Concrete/Abstract ช่วยให้เข้าใจว่าคำนามไม่จำเป็นต้องเป็นสิ่งที่มองเห็นได้เสมอไป',
      },
      {
        headingTh: '2. คำนามนับได้ (Countable) vs คำนามนับไม่ได้ (Uncountable)',
        explanationTh: 'Countable Noun นับเป็นจำนวนชิ้น/หน่วยได้ มีทั้งรูปเอกพจน์ (a book) และพหูพจน์ (two books) ส่วน Uncountable Noun เป็นมวล สาร ของเหลว หรือแนวคิดที่นับแยกหน่วยโดยตรงไม่ได้ (เช่น water, rice, advice, happiness) จึงไม่เติม -s และไม่ใช้ a/an นำหน้าโดยตรง',
        whyItMattersTh: 'การแยก Countable กับ Uncountable เป็นพื้นฐานสำคัญในการเลือกใช้ a/an, many/much และกริยาเอกพจน์/พหูพจน์ให้ถูกต้อง',
      },
    ],
    rules: [
      {
        ruleTh: 'คำนามเฉพาะ (Proper Noun) เช่น ชื่อคน เมือง ประเทศ วัน เดือน ต้องขึ้นต้นด้วยอักษรตัวพิมพ์ใหญ่เสมอ',
        scopeTh: 'ใช้กับชื่อเฉพาะทุกตำแหน่งในประโยค',
      },
      {
        ruleTh: 'คำนามนับไม่ได้ (Uncountable Noun) ใช้ในรูปเอกพจน์เสมอ ไม่เติม -s/-es และไม่วางหลัง a/an โดยตรง (ต้องใช้ภาชนะหรือหน่วยนับช่วย เช่น a glass of water)',
        scopeTh: 'ใช้กับของเหลว วัสดุ และคำนามนามธรรมส่วนใหญ่ เช่น water, information, happiness',
      },
      {
        ruleTh: 'คำนามนับได้เอกพจน์มักเติม -s หรือ -es เพื่อสร้างรูปพหูพจน์ ยกเว้นคำนามพหูพจน์ไม่ปกติ (Irregular Plurals) เช่น child → children, person → people',
        scopeTh: 'ใช้กับคำนามนับได้เมื่อมีจำนวนตั้งแต่สองขึ้นไป',
      },
    ],
    patterns: [
      {
        formula: '(Det) + N (Singular/Plural/Uncountable)',
        symbols: [
          { symbol: 'Det', meaningTh: 'คำกำหนดนาม (ไม่บังคับในกรณีพหูพจน์ทั่วไปหรือนามนับไม่ได้)' },
          { symbol: 'N', meaningTh: 'คำนามหลักของนามวลี' },
        ],
        usageNoteTh: 'คำนามนับได้เอกพจน์มักต้องมี Determiner นำหน้า (เช่น a book) ขณะที่คำนามพหูพจน์ (books) และคำนามนับไม่ได้ (water) สามารถปรากฏเดี่ยว ๆ ได้',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Students read books.',
        translationTh: 'นักเรียนอ่านหนังสือ',
        analysisTh: 'Students เป็นคำนามนับได้พหูพจน์ทำหน้าที่ประธาน และ books เป็นคำนามนับได้พหูพจน์ทำหน้าที่กรรม',
        tokens: [
          { text: 'Students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Common, Countable, Plural Noun' },
          { text: 'read', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'books', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Common, Countable, Plural Noun' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Nida drinks water.',
        translationTh: 'นิดาดื่มน้ำ',
        analysisTh: 'Nida เป็น Proper Noun (ขึ้นต้นด้วยตัวพิมพ์ใหญ่) และ water เป็น Uncountable Concrete Noun',
        tokens: [
          { text: 'Nida', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Proper Noun' },
          { text: 'drinks', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักเอกพจน์' },
          { text: 'water', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Uncountable Concrete Noun' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Money cannot buy happiness.',
        translationTh: 'เงินไม่สามารถซื้อความสุขได้',
        analysisTh: 'Money เป็นคำนามนับไม่ได้ และ happiness เป็น Abstract Uncountable Noun แสดงภาวะอารมณ์',
        tokens: [
          { text: 'Money', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Uncountable Noun' },
          { text: 'cannot', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาช่วยแสดงทัศนภาวะรูปปฏิเสธ' },
          { text: 'buy', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปฐาน' },
          { text: 'happiness', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Abstract Uncountable Noun' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Bangkok attracts many tourists.',
        translationTh: 'กรุงเทพมหานครดึงดูดนักท่องเที่ยวจำนวนมาก',
        analysisTh: 'Bangkok เป็น Proper Noun ชื่อสถานที่ ส่วน tourists เป็น Common Countable Plural Noun',
        tokens: [
          { text: 'Bangkok', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Proper Noun' },
          { text: 'attracts', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'many', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier ใช้กับนามนับได้พหูพจน์' },
          { text: 'tourists', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Countable Plural Noun' },
        ],
      },
      {
        level: 'hard',
        sentence: 'The children shared useful information.',
        translationTh: 'เด็ก ๆ แบ่งปันข้อมูลที่เป็นประโยชน์',
        analysisTh: 'children เป็นรูปพหูพจน์ไม่ปกติของ child ส่วน information เป็น Uncountable Abstract Noun จึงไม่เติม -s',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'children', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Irregular Plural Noun' },
          { text: 'shared', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลักรูปอดีต' },
          { text: 'useful', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'คุณศัพท์ขยาย information' },
          { text: 'information', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Uncountable Abstract Noun' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มีคำนามเป็นประธานและกรรม',
      sentence: 'The children shared useful information.',
      translationTh: 'เด็ก ๆ แบ่งปันข้อมูลที่เป็นประโยชน์',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N children]] [VP [V shared] [NP [Adj useful] [N information]]]]',
    },
    comparisons: [
      {
        structureA: 'Countable Noun (คำนามนับได้)',
        structureB: 'Uncountable Noun (คำนามนับไม่ได้)',
        differenceTh: 'คำนามนับได้มีรูปเอกพจน์และพหูพจน์ ใช้กับ a/an และตัวเลขได้ ส่วนคำนามนับไม่ได้มีรูปเดียว ไม่เติม -s และต้องใช้หน่วยนับช่วยเมื่อต้องการระบุปริมาณ',
        exampleA: 'I bought three books yesterday.',
        exampleB: 'I drank two glasses of water yesterday.',
      },
      {
        structureA: 'Common Noun (คำนามทั่วไป)',
        structureB: 'Proper Noun (คำนามเฉพาะ)',
        differenceTh: 'Common Noun เรียกชื่อทั่วไปและเขียนตัวพิมพ์เล็กกลางประโยค ส่วน Proper Noun เป็นชื่อเฉพาะและต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่เสมอ',
        exampleA: 'She lives in a large city.',
        exampleB: 'She lives in Chiang Mai.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำนามนับไม่ได้ที่ลงท้ายด้วย -s (ไม่ใช่พหูพจน์)',
        detailTh: 'คำนามบางคำ เช่น news, physics, mathematics ลงท้ายด้วย -s แต่เป็นคำนามนับไม่ได้เอกพจน์ ต้องใช้กับกริยาเอกพจน์เสมอ',
        registerNoteTh: 'พบบ่อยในข้อสอบระดับมัธยมและบทความข่าว',
        example: 'The news is very exciting today.',
      },
      {
        titleTh: 'คำนามที่เปลี่ยนความหมายเมื่อนับได้ vs นับไม่ได้',
        detailTh: 'คำอย่าง coffee, paper, hair อาจเป็นได้ทั้ง Uncountable (สาร/วัสดุ) และ Countable (แก้ว/ฉบับ/เส้น)',
        example: 'I need some paper. / He read a morning paper.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She gave me many good advices.',
        corrected: 'She gave me a lot of good advice.',
        whyTh: 'advice เป็นคำนามนับไม่ได้ (Uncountable Noun) จึงห้ามเติม -s และห้ามใช้ many',
      },
      {
        incorrect: 'I saw two childs in the park.',
        corrected: 'I saw two children in the park.',
        whyTh: 'child มีรูปพหูพจน์ไม่ปกติคือ children ไม่ใช่ childs',
      },
      {
        incorrect: 'He visited bangkok last monday.',
        corrected: 'He visited Bangkok last Monday.',
        whyTh: 'ชื่อเมือง (Bangkok) และชื่อวัน (Monday) เป็น Proper Noun ต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่เสมอ',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำนามใดต่อไปนี้เป็น Proper Noun (คำนามเฉพาะ)?',
        options: [
          { id: 'A', text: 'river' },
          { id: 'B', text: 'Chao Phraya' },
          { id: 'C', text: 'mountain' },
          { id: 'D', text: 'country' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Chao Phraya เป็นชื่อเฉพาะของแม่น้ำ จึงเป็น Proper Noun และขึ้นต้นด้วยตัวพิมพ์ใหญ่',
        hints: ['สังเกตคำที่เป็นชื่อเฉพาะและขึ้นต้นด้วยอักษรตัวพิมพ์ใหญ่'],
      },
      {
        promptTh: 'ข้อใดเป็นคำนามนามธรรม (Abstract Noun)?',
        options: [
          { id: 'A', text: 'table' },
          { id: 'B', text: 'water' },
          { id: 'C', text: 'happiness' },
          { id: 'D', text: 'pencil' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'happiness (ความสุข) เป็นความรู้สึกที่ไม่สามารถจับต้องได้ จึงเป็น Abstract Noun',
        hints: ['Abstract Noun คือสิ่งที่รับรู้ด้วยความคิดหรือความรู้สึก ไม่ใช่สิ่งของที่จับต้องได้'],
      },
      {
        promptTh: 'เติมรูปพหูพจน์ที่ถูกต้องของคำว่า "child": Two ____ are playing outside.',
        acceptedAnswers: ['children'],
        explanationTh: 'รูปพหูพจน์ของ child คือ children (Irregular Plural)',
        hints: ['คำนี้เป็นคำนามพหูพจน์ไม่ปกติ ไม่ได้เติม -s'],
      },
      {
        promptTh: 'คำว่า "water" ในประโยค "Please drink more water." จัดเป็นคำนามชนิดใด?',
        options: [
          { id: 'A', text: 'Countable singular noun' },
          { id: 'B', text: 'Uncountable noun' },
          { id: 'C', text: 'Proper noun' },
          { id: 'D', text: 'Abstract noun' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'water เป็นของเหลวที่นับแยกชิ้นโดยตรงไม่ได้ จึงเป็น Uncountable Noun (และเป็น Concrete Noun)',
        hints: ['ของเหลวอย่างน้ำ นม น้ำผลไม้ มักนับเป็นชิ้นโดยตรงไม่ได้'],
      },
      {
        promptTh: 'ระบุคำนามทั้งหมดในประโยค: "Malee bought a new book." (พิมพ์คั่นด้วยเครื่องหมายจุลภาค เช่น Malee, book)',
        acceptedAnswers: ['Malee, book', 'malee, book'],
        explanationTh: 'Malee เป็น Proper Noun ทำหน้าที่ประธาน และ book เป็น Common Noun ทำหน้าที่กรรม',
        hints: ['หาคำที่หมายถึงคนและสิ่งของ (ไม่รวมคำกำหนดนาม a และคำคุณศัพท์ new)'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ใช้คำนามนับไม่ได้ถูกต้อง',
        options: [
          { id: 'A', text: 'We need more informations about the trip.' },
          { id: 'B', text: 'We need more information about the trip.' },
          { id: 'C', text: 'We need an information about the trip.' },
          { id: 'D', text: 'We need many information about the trip.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'information เป็นคำนามนับไม่ได้ ไม่เติม -s ไม่ใช้ an และไม่ใช้ many',
      },
      {
        promptTh: 'คำว่า "freedom" จัดเป็นคำนามประเภทใด?',
        options: [
          { id: 'A', text: 'Concrete countable noun' },
          { id: 'B', text: 'Abstract uncountable noun' },
          { id: 'C', text: 'Proper noun' },
          { id: 'D', text: 'Plural noun' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'freedom (เสรีภาพ) เป็นแนวคิดนามธรรมและนับไม่ได้',
      },
      {
        promptTh: 'แก้คำนามที่ผิดให้ถูกต้อง: "There are five person in the room." (พิมพ์เฉพาะคำที่แก้ไข)',
        acceptedAnswers: ['people', 'persons'],
        explanationTh: 'เมื่อมีจำนวน five ต้องใช้รูปพหูพจน์คือ people (หรือ persons ในภาษาทางการ)',
      },
      {
        promptTh: 'ในประโยค "The school bus arrived early." คำว่า "school" มีชนิดคำ (Word Class) เป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Noun (N)' },
          { id: 'B', text: 'Adjective (Adj)' },
          { id: 'C', text: 'Verb (V)' },
          { id: 'D', text: 'Determiner (Det)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'school ทำหน้าที่ขยาย bus (Noun Modifier) แต่ชนิดคำของ school ยังคงเป็น Noun (N)',
      },
      {
        promptTh: 'ประโยคใดมีการใช้ Proper Noun ผิดหลักการเขียน?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Suda lives in Phuket.' },
          { id: 'B', text: 'Our English class starts on Monday.' },
          { id: 'C', text: 'We will travel to japan in april.' },
          { id: 'D', text: 'Mount Everest is very high.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ชื่อประเทศ (Japan) และชื่อเดือน (April) เป็น Proper Noun ต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่',
      },
      {
        promptTh: 'เติมคำนามที่เหมาะสม: "The ____ is very good today; our team won!" (ใช้คำว่า news หรือ book)',
        acceptedAnswers: ['news'],
        explanationTh: 'news เป็นคำนามเอกพจน์ที่ลงท้ายด้วย -s ใช้กับกริยา is และเข้ากับบริบทที่ทีมชนะ',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดเป็นคำนามนับได้พหูพจน์ที่ไม่ปกติ (Irregular Plural) ทั้งหมด?',
        options: [
          { id: 'A', text: 'books, cats, pens' },
          { id: 'B', text: 'children, men, teeth' },
          { id: 'C', text: 'water, rice, sugar' },
          { id: 'D', text: 'happiness, love, hope' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'children (child), men (man), teeth (tooth) ต่างเปลี่ยนรูปเมื่อเป็นพหูพจน์โดยไม่เติม -s',
        distractorExplanations: {
          A: 'books, cats, pens เป็นพหูพจน์ปกติที่เติม -s',
          C: 'water, rice, sugar เป็นคำนามนับไม่ได้ ไม่มีรูปพหูพจน์',
          D: 'happiness, love, hope เป็นคำนามนามธรรมที่นับไม่ได้',
        },
      },
      {
        promptTh: 'ประโยคใดใช้คำนามได้อย่างถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'He drank three waters after running.' },
          { id: 'B', text: 'She bought two loafs of breads.' },
          { id: 'C', text: 'The teacher gave us helpful advice.' },
          { id: 'D', text: 'Those informations are very useful.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'advice เป็นคำนามนับไม่ได้ จึงใช้ในรูปเอกพจน์และไม่เติม -s',
        distractorExplanations: {
          A: 'water เป็นคำนามนับไม่ได้ ไม่เติม -s เมื่อพูดถึงน้ำทั่วไป',
          B: 'bread เป็นคำนามนับไม่ได้ไม่เติม -s และพหูพจน์ของ loaf คือ loaves',
          D: 'information เป็นคำนามนับไม่ได้ ใช้กับ those และ are ไม่ได้',
        },
      },
      {
        promptTh: 'ในประโยค "Honesty builds trust among friends." คำว่า "Honesty" และ "trust" เป็นคำนามชนิดใด?',
        options: [
          { id: 'A', text: 'Proper Noun' },
          { id: 'B', text: 'Concrete Countable Noun' },
          { id: 'C', text: 'Abstract Uncountable Noun' },
          { id: 'D', text: 'Irregular Plural Noun' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Honesty (ความซื่อสัตย์) และ trust (ความไว้วางใจ) เป็นนามธรรมและนับไม่ได้ทั้งคู่',
        distractorExplanations: {
          A: 'ไม่ใช่ชื่อเฉพาะ (Honesty ขึ้นต้นตัวพิมพ์ใหญ่เพราะอยู่ต้นประโยค)',
          B: 'จับต้องไม่ได้และนับจำนวนชิ้นไม่ได้',
          D: 'ไม่ใช่รูปพหูพจน์',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำกริยากับคำนามนับไม่ได้ที่ลงท้ายด้วย -s ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Physics are my favorite subject.' },
          { id: 'B', text: 'The news were shocking to everyone.' },
          { id: 'C', text: 'Mathematics is important for engineering.' },
          { id: 'D', text: 'These news are fake.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Mathematics เป็นคำนามนับไม่ได้เอกพจน์ จึงใช้กับกริยาเอกพจน์ is',
        distractorExplanations: {
          A: 'Physics ใช้กับกริยาเอกพจน์ is ไม่ใช่ are',
          B: 'news เป็นเอกพจน์ ต้องใช้ was ไม่ใช่ were',
          D: 'news ใช้กับ these และ are ไม่ได้ ต้องใช้ This news is...',
        },
      },
      {
        promptTh: 'คำว่า "Bangkok" ในประโยค "I love Bangkok." เป็นคำนามประเภทใด?',
        options: [
          { id: 'A', text: 'Common, Abstract' },
          { id: 'B', text: 'Proper, Concrete' },
          { id: 'C', text: 'Common, Plural' },
          { id: 'D', text: 'Uncountable, Abstract' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Bangkok เป็นชื่อเฉพาะของเมือง (Proper) และเป็นสถานที่จริงที่มีอยู่ (Concrete)',
        distractorExplanations: {
          A: 'Bangkok เป็นชื่อเฉพาะ ไม่ใช่ Common และไม่ใช่ Abstract',
          C: 'เป็นชื่อเฉพาะและเป็นเอกพจน์',
          D: 'สถานที่จริงจัดเป็น Concrete ไม่ใช่ Abstract',
        },
      },
      {
        promptTh: 'หากต้องการนับจำนวน "bread" ให้ถูกต้องตามหลักไวยากรณ์ควรใช้ข้อใด?',
        options: [
          { id: 'A', text: 'two breads' },
          { id: 'B', text: 'a bread' },
          { id: 'C', text: 'two slices of bread' },
          { id: 'D', text: 'many bread' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'bread เป็นคำนามนับไม่ได้ จึงต้องใช้หน่วยนับ (slices of) มาช่วยระบุจำนวน',
        distractorExplanations: {
          A: 'bread ไม่เติม -s เพื่อบอกจำนวนชิ้น',
          B: 'คำนามนับไม่ได้ไม่ใช้ a นำหน้าโดยตรง',
          D: 'many ใช้กับคำนามนับได้พหูพจน์เท่านั้น',
        },
      },
    ],
    summary: [
      'คำนาม (Noun) แบ่งได้ตามความเฉพาะเจาะจง (Common/Proper), การรับรู้ (Concrete/Abstract) และความสามารถในการนับ (Countable/Uncountable)',
      'คำนามเฉพาะ (Proper Noun) ต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่เสมอ',
      'คำนามนับไม่ได้ (Uncountable Noun) เช่น water, advice, information, news ใช้รูปเอกพจน์เสมอและไม่เติม -s',
    ],
    summaryEn: 'Nouns are classified into common/proper, concrete/abstract, and countable/uncountable; proper nouns are capitalized and uncountable nouns take singular verbs without plural -s.',
    relatedLessons: ['F-M01-L02', 'F-M01-L08', 'F-M02-L08'],
    nextLessonId: 'F-M01-L02',
  }),

  // =========================================================================
  // F-M01-L02: Pronoun
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L02',
    titleEn: 'Pronoun: Replacing Nouns in Context',
    titleTh: 'คำสรรพนาม: การใช้คำแทนคำนามและรูปต่าง ๆ',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01'],
    objectives: [
      {
        th: 'จำแนกชนิดของคำสรรพนาม (Subject, Object, Possessive, Reflexive, Demonstrative, Indefinite) ได้',
        en: 'Identify subject, object, possessive, reflexive, demonstrative, and indefinite pronouns.',
        bloom: 'recognition',
      },
      {
        th: 'แยกรูป Possessive Pronoun (เช่น mine) ออกจาก Possessive Determiner (เช่น my) ได้ถูกต้อง',
        en: 'Distinguish possessive pronouns from possessive determiners.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้รูปคำสรรพนามให้สอดคล้องกับตำแหน่งในประโยคและคำนามที่อ้างถึง (Antecedent)',
        en: 'Select the correct pronoun form matching sentence position and antecedent.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำสรรพนาม (Pronoun, ตัวย่อ Pron) คือคำที่ใช้แทนคำนามหรือนามวลี (NP) เพื่อหลีกเลี่ยงการกล่าวซ้ำ เช่น I, me, mine, myself, this, someone โดยคำสรรพนามจะเปลี่ยนรูปตามหน้าที่ในประโยค',
      en: 'A pronoun (Pron) is a word that replaces a noun or noun phrase to avoid repetition, changing form according to grammatical case, person, number, and function.',
      altNoteTh: 'คำอย่าง my, your, his (ตามด้วยคำนาม เช่น my book) ในหลักไวยากรณ์สมัยใหม่จัดเป็น Determiner (Det) ส่วน mine, yours, hers (ใช้เดี่ยวแทนทั้งนามวลี) เป็น Pronoun (Pron)',
    },
    concepts: [
      {
        headingTh: '1. ระบบรูปคำตามหน้าที่: Subject, Object, Possessive, Reflexive',
        explanationTh: 'สรรพนามบุรุษเปลี่ยนรูปตามตำแหน่ง: Subject (I, you, he, she, it, we, they) ใช้หน้ากริยา; Object (me, you, him, her, it, us, them) ใช้หลังกริยาหรือบุพบท; Possessive Pronoun (mine, yours, his, hers, ours, theirs) ใช้แทนทั้งนามวลีที่เป็นเจ้าของ; Reflexive (myself, yourself, himself, herself, itself, ourselves, themselves) ใช้เมื่อผู้กระทำและผู้ถูกกระทำเป็นคนเดียวกัน หรือเพื่อเน้นย้ำ',
        whyItMattersTh: 'คนไทยมักสับสนระหว่าง I กับ me หลังบุพบท (เช่น between you and me) หรือใช้ my แทน mine ซึ่งทำให้ประโยคผิดโครงสร้าง',
      },
      {
        headingTh: '2. Demonstrative และ Indefinite Pronouns',
        explanationTh: 'Demonstrative Pronouns (this, that, these, those) ใช้ชี้เฉพาะเมื่อยืนเดี่ยวแทนคำนาม (เช่น This is great.) ส่วน Indefinite Pronouns (someone, anyone, everyone, nothing, everything) ใช้อ้างถึงคนหรือสิ่งของที่ไม่ระบุเจาะจง และกลุ่ม -one/-body/-thing ใช้กริยาเอกพจน์เสมอ',
        whyItMattersTh: 'ช่วยแยกแยะ this ที่เป็น Pronoun (ยืนเดี่ยว) กับ Determiner (นำหน้าคำนาม) และช่วยให้ผันกริยากับ everyone/someone ได้ถูกต้อง',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ Subject Pronoun ในตำแหน่งประธาน และใช้ Object Pronoun หลังคำกริยาสกรรมหรือหลังคำบุพบท (Preposition) เสมอ',
        scopeTh: 'ใช้กับสรรพนามบุรุษทุกตัว เช่น between you and me (ไม่ใช้ between you and I)',
      },
      {
        ruleTh: 'Possessive Pronoun (mine, yours, hers, ours, theirs) ห้ามมีคำนามตามหลัง เพราะตัวมันเองแทนทั้ง "คำแสดงความเป็นเจ้าของ + คำนาม" แล้ว',
        scopeTh: 'ใช้เมื่อละคำนามที่กล่าวถึงแล้ว เช่น This book is mine.',
      },
      {
        ruleTh: 'Indefinite Pronouns ที่ลงท้ายด้วย -one, -body, -thing (เช่น everyone, someone, nothing) ถือเป็นเอกพจน์ ต้องใช้กับกริยาเอกพจน์',
        scopeTh: 'ใช้ในประโยคบอกเล่า คำถาม และปฏิเสธ',
      },
    ],
    patterns: [
      {
        formula: 'Pron (Subject) + V + Pron (Object)',
        symbols: [
          { symbol: 'Pron (Subject)', meaningTh: 'สรรพนามรูปประธาน (I, he, she, they)' },
          { symbol: 'V', meaningTh: 'กริยาหลัก' },
          { symbol: 'Pron (Object)', meaningTh: 'สรรพนามรูปกรรม (me, him, her, them)' },
        ],
        usageNoteTh: 'สรรพนามทำหน้าที่เป็นนามวลี (NP) ได้เต็มตัวโดยไม่ต้องมี Determiner นำหน้า',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She helped me.',
        translationTh: 'เธอช่วยฉัน',
        analysisTh: 'She เป็น Subject Pronoun อยู่หน้ากริยา ส่วน me เป็น Object Pronoun อยู่หลังกริยา',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Subject Pronoun' },
          { text: 'helped', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Object Pronoun' },
        ],
      },
      {
        level: 'easy',
        sentence: 'This is mine.',
        translationTh: 'อันนี้เป็นของฉัน',
        analysisTh: 'This ยืนเดี่ยวเป็น Demonstrative Pronoun และ mine เป็น Possessive Pronoun แทนคำว่า my + noun',
        tokens: [
          { text: 'This', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Demonstrative Pronoun' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking verb' },
          { text: 'mine', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'SC', noteTh: 'Possessive Pronoun' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He blamed himself.',
        translationTh: 'เขาโทษตัวเอง',
        analysisTh: 'himself เป็น Reflexive Pronoun เพราะผู้กระทำ (He) และผู้ถูกกระทำเป็นคนเดียวกัน',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Subject Pronoun' },
          { text: 'blamed', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาสกรรม' },
          { text: 'himself', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Reflexive Pronoun' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Everyone knows the answer.',
        translationTh: 'ทุกคนรู้คำตอบ',
        analysisTh: 'Everyone เป็น Indefinite Pronoun ที่ถือเป็นเอกพจน์ กริยา knows จึงต้องเติม -s',
        tokens: [
          { text: 'Everyone', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Indefinite Pronoun (เอกพจน์)' },
          { text: 'knows', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาเอกพจน์' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite article' },
          { text: 'answer', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามกรรม' },
        ],
      },
      {
        level: 'hard',
        sentence: 'They sat between us.',
        translationTh: 'พวกเขานั่งอยู่ระหว่างพวกเรา',
        analysisTh: 'They เป็น Subject Pronoun ส่วน us เป็น Object Pronoun เพราะอยู่หลังบุพบท between',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Subject Pronoun' },
          { text: 'sat', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาอกรรม' },
          { text: 'between', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'คำบุพบท' },
          { text: 'us', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Object Pronoun หลังบุพบท' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มีสรรพนามรูปประธานและกรรม',
      sentence: 'They sat between us.',
      translationTh: 'พวกเขานั่งอยู่ระหว่างพวกเรา',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron They]] [VP [V sat] [PP [P between] [NP [Pron us]]]]] ',
    },
    comparisons: [
      {
        structureA: 'Possessive Determiner (my, your, her)',
        structureB: 'Possessive Pronoun (mine, yours, hers)',
        differenceTh: 'Possessive Determiner ต้องมีคำนามตามหลังเสมอเพื่อขยายคำนามนั้น ส่วน Possessive Pronoun ใช้ยืนเดี่ยวแทนทั้งคำแสดงความเป็นเจ้าของและคำนาม',
        exampleA: 'That is her backpack.',
        exampleB: 'That backpack is hers.',
      },
      {
        structureA: 'Demonstrative Determiner (this + N)',
        structureB: 'Demonstrative Pronoun (this ยืนเดี่ยว)',
        differenceTh: 'เมื่อ this/that/these/those อยู่หน้าคำนามจะเป็น Determiner แต่เมื่ออยู่เดี่ยวโดยไม่มีคำนามตามหลังจะเป็น Pronoun',
        exampleA: 'This phone is expensive.',
        exampleB: 'This is expensive.',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ Singular "they" เมื่อไม่ระบุเพศ',
        detailTh: 'แม้ everyone/someone จะใช้กริยาเอกพจน์ แต่ในภาษาอังกฤษสมัยใหม่สามารถใช้ they/them/their อ้างถึงบุคคลที่ไม่ระบุเพศได้',
        registerNoteTh: 'เป็นที่ยอมรับทั้งในภาษาพูดและงานเขียนวิชาการสมัยใหม่',
        example: 'Someone forgot their umbrella here.',
      },
      {
        titleTh: 'its (Determiner) vs it’s (it is / it has)',
        detailTh: 'its ไม่มี apostrophe ใช้แสดงความเป็นเจ้าของ ส่วน it’s เป็นรูปย่อของ it is หรือ it has ไม่ใช่รูปแสดงความเป็นเจ้าของ',
        example: 'The dog wagged its tail. / It’s raining.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Keep this secret between you and I.',
        corrected: 'Keep this secret between you and me.',
        whyTh: 'between เป็นคำบุพบท จึงต้องตามด้วย Object Pronoun (me) ไม่ใช่ Subject Pronoun (I)',
      },
      {
        incorrect: 'This seat is my.',
        corrected: 'This seat is mine.',
        whyTh: 'my เป็น Possessive Determiner ต้องมีคำนามตามหลัง เมื่อไม่มีคำนามตามหลังต้องใช้ Possessive Pronoun คือ mine',
      },
      {
        incorrect: 'Everyone are ready for the test.',
        corrected: 'Everyone is ready for the test.',
        whyTh: 'Indefinite Pronoun ที่ลงท้ายด้วย -one เป็นเอกพจน์เสมอ ต้องใช้กริยาเอกพจน์ is',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกสรรพนามที่ถูกต้อง: "Please give the message to ____."',
        options: [
          { id: 'A', text: 'he' },
          { id: 'B', text: 'him' },
          { id: 'C', text: 'his' },
          { id: 'D', text: 'himself' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลังคำบุพบท to ต้องใช้ Object Pronoun คือ him',
        hints: ['ตำแหน่งหลังคำบุพบท (to) ต้องใช้รูปกรรม (Object Pronoun)'],
      },
      {
        promptTh: 'ข้อใดเป็น Reflexive Pronoun?',
        options: [
          { id: 'A', text: 'ours' },
          { id: 'B', text: 'them' },
          { id: 'C', text: 'myself' },
          { id: 'D', text: 'those' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'myself เป็น Reflexive Pronoun ที่ลงท้ายด้วย -self',
        hints: ['สังเกตคำที่ลงท้ายด้วย -self หรือ -selves'],
      },
      {
        promptTh: 'เติม Possessive Pronoun ที่สอดคล้องกับ "we": "These books are ____."',
        acceptedAnswers: ['ours'],
        explanationTh: 'รูป Possessive Pronoun ของ we คือ ours (ไม่มีคำนามตามหลัง)',
        hints: ['we → our (มีคำนามตาม) → ____ (ยืนเดี่ยว)'],
      },
      {
        promptTh: 'คำว่า "Nobody" ในประโยค "Nobody likes waiting." เป็นสรรพนามชนิดใด?',
        options: [
          { id: 'A', text: 'Subject Pronoun' },
          { id: 'B', text: 'Reflexive Pronoun' },
          { id: 'C', text: 'Indefinite Pronoun' },
          { id: 'D', text: 'Demonstrative Pronoun' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Nobody หมายถึง "ไม่มีใคร" แบบไม่เจาะจง จึงเป็น Indefinite Pronoun',
        hints: ['สรรพนามที่ไม่ได้ระบุว่าหมายถึงบุคคลใดโดยเฉพาะ'],
      },
      {
        promptTh: 'ในประโยค "Those are my shoes." คำว่า "Those" มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Pronoun (Pron)' },
          { id: 'B', text: 'Determiner (Det)' },
          { id: 'C', text: 'Noun (N)' },
          { id: 'D', text: 'Adjective (Adj)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Those ยืนเดี่ยวหน้ากริยา are โดยไม่มีคำนามตามหลัง จึงเป็น Demonstrative Pronoun',
        hints: ['สังเกตว่ามีคำนามตามหลัง Those ทันทีหรือไม่'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'เลือกประโยคที่ถูกต้องตามหลักไวยากรณ์',
        options: [
          { id: 'A', text: 'Me and Tom went to the library.' },
          { id: 'B', text: 'Tom and I went to the library.' },
          { id: 'C', text: 'Tom and me went to the library.' },
          { id: 'D', text: 'I and him went to the library.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ในตำแหน่งประธานต้องใช้ Subject Pronoun (I) และนิยมวางผู้พูดไว้หลังชื่อผู้อื่น',
      },
      {
        promptTh: 'เติม Reflexive Pronoun ที่ถูกต้อง: "The cat cleaned ____ after eating."',
        acceptedAnswers: ['itself'],
        explanationTh: 'ประธานคือ The cat (เอกพจน์ สัตว์/สิ่งของ) จึงใช้ itself',
      },
      {
        promptTh: 'คำใดในประโยค "I saw myself in the mirror." เป็น Reflexive Pronoun? (พิมพ์คำตอบ)',
        acceptedAnswers: ['myself'],
        explanationTh: 'myself สะท้อนกลับไปยังประธาน I',
      },
      {
        promptTh: 'ประโยคใดใช้คำสรรพนามผิด?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Everyone has a dream.' },
          { id: 'B', text: 'The decision is yours.' },
          { id: 'C', text: 'Each of the girls brought their own pen.' },
          { id: 'D', text: 'Someone have left the door open.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'Someone เป็น Indefinite Pronoun เอกพจน์ ต้องใช้ has ไม่ใช่ have',
      },
      {
        promptTh: 'เปลี่ยนวลีที่ขีดเส้นใต้เป็น Possessive Pronoun: "My car is blue, and [your car] is red." (พิมพ์คำเดียว)',
        type: 'transformation',
        acceptedAnswers: ['yours'],
        explanationTh: 'yours แทนคำว่า your car ได้โดยตรง',
      },
      {
        promptTh: 'ในประโยค "Give it to them." มี Pronoun กี่คำ?',
        options: [
          { id: 'A', text: '1 คำ' },
          { id: 'B', text: '2 คำ' },
          { id: 'C', text: '3 คำ' },
          { id: 'D', text: 'ไม่มีเลย' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มี Pronoun 2 คำคือ it (กรรมตรง) และ them (กรรมของบุพบท to)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้คำสรรพนามในตำแหน่งกรรมของบุพบทได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The prize was divided between she and I.' },
          { id: 'B', text: 'The prize was divided between her and I.' },
          { id: 'C', text: 'The prize was divided between her and me.' },
          { id: 'D', text: 'The prize was divided between hers and mine.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลังบุพบท between ต้องใช้ Object Pronoun ทั้งคู่คือ her และ me',
        distractorExplanations: {
          A: 'she และ I เป็น Subject Pronoun ใช้หลังบุพบทไม่ได้',
          B: 'I เป็น Subject Pronoun ต้องเปลี่ยนเป็น me',
          D: 'hers และ mine เป็น Possessive Pronoun ไม่สอดคล้องกับความหมายบุคคล',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Possessive Pronoun ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'This notebook is her.' },
          { id: 'B', text: 'That bicycle is their.' },
          { id: 'C', text: 'The blue umbrella is ours.' },
          { id: 'D', text: 'The red bag is my.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ours เป็น Possessive Pronoun ที่ใช้ยืนเดี่ยวโดยไม่มีคำนามตามหลังได้ถูกต้อง',
        distractorExplanations: {
          A: 'her เป็น Object Pronoun หรือ Possessive Determiner เมื่อยืนเดี่ยวต้องใช้ hers',
          B: 'their เป็น Possessive Determiner ต้องมีคำนามตามหลัง หรือใช้ theirs',
          D: 'my เป็น Possessive Determiner เมื่อยืนเดี่ยวต้องใช้ mine',
        },
      },
      {
        promptTh: 'ข้อใดเป็นคำกริยาที่ถูกต้องสำหรับ Indefinite Pronoun "Everything"?',
        options: [
          { id: 'A', text: 'Everything seem fine today.' },
          { id: 'B', text: 'Everything are ready now.' },
          { id: 'C', text: 'Everything looks wonderful.' },
          { id: 'D', text: 'Everything were packed.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Everything เป็นเอกพจน์ จึงใช้กริยาเอกพจน์ looks',
        distractorExplanations: {
          A: 'seem เป็นรูปพหูพจน์ ต้องเติม -s เป็น seems',
          B: 'are ใช้กับพหูพจน์ แต่ Everything เป็นเอกพจน์',
          D: 'were ใช้กับพหูพจน์ ต้องใช้ was',
        },
      },
      {
        promptTh: 'ในประโยค "I made this cake myself." คำว่า "myself" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'แสดงความเป็นเจ้าของ' },
          { id: 'B', text: 'เน้นย้ำว่าประธานทำด้วยตนเอง' },
          { id: 'C', text: 'ชี้เฉพาะสิ่งของที่อยู่ใกล้' },
          { id: 'D', text: 'เชื่อมอนุประโยคเข้าด้วยกัน' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'myself ในตำแหน่งท้ายประโยคนี้เป็น Reflexive/Intensive Pronoun เพื่อเน้นย้ำว่าฉันทำเอง',
        distractorExplanations: {
          A: 'การแสดงความเป็นเจ้าของใช้ my หรือ mine',
          C: 'คำชี้เฉพาะคือ this/that/these/those',
          D: 'คำเชื่อมอนุประโยคคือ Conjunction หรือ Relative Pronoun',
        },
      },
      {
        promptTh: 'ประโยคใดมีคำว่า "this" ทำหน้าที่เป็น Pronoun (ไม่ใช่ Determiner)?',
        options: [
          { id: 'A', text: 'This lesson is easy.' },
          { id: 'B', text: 'I like this song.' },
          { id: 'C', text: 'This is my favorite song.' },
          { id: 'D', text: 'Read this page carefully.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C คำว่า This ยืนเดี่ยวหน้ากริยา is โดยไม่มีคำนามตามหลัง จึงเป็น Pronoun',
        distractorExplanations: {
          A: 'this อยู่หน้าคำนาม lesson จึงเป็น Determiner',
          B: 'this อยู่หน้าคำนาม song จึงเป็น Determiner',
          D: 'this อยู่หน้าคำนาม page จึงเป็น Determiner',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Reflexive Pronoun ผิดหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'She taught herself to play the guitar.' },
          { id: 'B', text: 'They enjoyed themselves at the party.' },
          { id: 'C', text: 'Please help yourself to some fruit.' },
          { id: 'D', text: 'He hurt hisself during practice.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'รูป Reflexive Pronoun ที่ถูกต้องของ he คือ himself ไม่มีคำว่า hisself ในภาษาอังกฤษมาตรฐาน',
        distractorExplanations: {
          A: 'She คู่กับ herself ถูกต้อง',
          B: 'They คู่กับ themselves ถูกต้อง',
          C: 'ประโยคคำสั่งละประธาน you จึงใช้ yourself ถูกต้อง',
        },
      },
    ],
    summary: [
      'Pronoun ใช้แทนคำนามหรือนามวลี และเปลี่ยนรูปตามตำแหน่ง Subject (I/he/they) กับ Object (me/him/them)',
      'Possessive Pronoun (mine, hers, ours) ยืนเดี่ยวโดยไม่มีคำนามตามหลัง ต่างจาก Determiner (my, her, our)',
      'Indefinite Pronoun กลุ่ม -one/-body/-thing (everyone, someone, nothing) ใช้กับกริยาเอกพจน์เสมอ',
    ],
    summaryEn: 'Pronouns replace nouns and inflect for subject/object/possessive/reflexive roles; -one/-body/-thing indefinite pronouns take singular verbs.',
    relatedLessons: ['F-M01-L01', 'F-M01-L08', 'F-M01-L12'],
    nextLessonId: 'F-M01-L03',
  }),

  // =========================================================================
  // F-M01-L03: Main Verb
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L03',
    titleEn: 'Main Verb: Action, Stative, Linking, and Transitivity',
    titleTh: 'กริยาหลัก: กริยาแสดงการกระทำ สภาวะ เชื่อม และกรรม',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M01-L02'],
    objectives: [
      {
        th: 'แยกแยะกริยาแสดงการกระทำ (Action), กริยาแสดงสภาวะ (Stative) และกริยาเชื่อม (Linking Verb) ได้',
        en: 'Distinguish action, stative, and linking verbs.',
        bloom: 'recognition',
      },
      {
        th: 'จำแนกกริยาสกรรม (Transitive) ที่ต้องมีกรรม กับกริยาอกรรม (Intransitive) ที่ไม่ต้องมีกรรมได้',
        en: 'Differentiate transitive and intransitive verbs.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้รูปกริยาหลักและส่วนขยายหลังกริยา (Object vs Complement/Adverb) ได้อย่างถูกต้อง',
        en: 'Use main verbs accurately with objects, complements, or adverbs.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาหลัก (Main Verb, ตัวย่อ V) คือคำกริยาที่สื่อความหมายหลักของภาคแสดง (Predicate) โดยอาจบอกการกระทำ (run, eat) สภาวะ/ความรู้สึก (know, like) หรือเชื่อมประธานกับส่วนเติมเต็ม (be, seem, become)',
      en: 'A main verb (V) is the lexical head of a verb phrase that expresses an action, a state, or a link between the subject and its complement.',
      altNoteTh: 'be, do, have อาจเป็นได้ทั้ง Main Verb (เมื่ออยู่เดี่ยว) หรือ Primary Auxiliary (เมื่อช่วยกริยาอื่น) ซึ่งจะเจาะลึกในบท F-M01-L04',
    },
    concepts: [
      {
        headingTh: '1. Action Verb vs Stative Verb vs Linking Verb',
        explanationTh: 'Action Verb บอกการกระทำที่มองเห็นหรือเกิดขึ้น (run, write, eat) สามารถใช้ในรูป -ing (Progressive) ได้ ส่วน Stative Verb บอกความรู้ ความคิด ความรู้สึก หรือการครอบครอง (know, believe, love, own) มักไม่ใช้ในรูป -ing และ Linking Verb (be, seem, feel, look, become) ทำหน้าที่เชื่อมประธานกับคำคุณศัพท์หรือคำนามที่เป็น Subject Complement',
        whyItMattersTh: 'ช่วยให้เข้าใจว่าทำไมจึงไม่พูดว่า I am knowing และทำไมหลัง seem หรือ feel จึงตามด้วย Adjective (She seems happy) ไม่ใช่ Adverb',
      },
      {
        headingTh: '2. Transitive (สกรรม) vs Intransitive (อกรรม)',
        explanationTh: 'Transitive Verb (เช่น eat, buy, love) ต้องการกรรม (Object) มารับการกระทำ จึงจะสมบูรณ์ ส่วน Intransitive Verb (เช่น sleep, arrive, fly) ไม่ต้องการกรรม สามารถจบประโยคหรือตามด้วย Adverbial ได้เลย ทั้งนี้กริยาหลายคำเช่น eat หรือ run ใช้ได้ทั้งสองแบบขึ้นอยู่กับบริบท',
        whyItMattersTh: 'ช่วยให้ตรวจสอบความสมบูรณ์ของประโยคได้และรู้ว่ากริยาใดสร้างประโยค Passive Voice ได้ (เฉพาะ Transitive Verb)',
      },
    ],
    rules: [
      {
        ruleTh: 'Stative Verbs (เช่น know, understand, love, want, belong) โดยทั่วไปไม่ใช้ในรูป Continuous (-ing)',
        scopeTh: 'ใช้กับรูป Simple Tense ในความหมายปกติ',
      },
      {
        ruleTh: 'หลัง Linking Verbs (be, seem, become, look, sound, feel, taste) ใช้ Adjective ทำหน้าที่ Subject Complement เพื่อขยายประธาน ไม่ใช้ Adverb',
        scopeTh: 'ใช้เมื่อกริยานั้นทำหน้าที่เชื่อมบอกสภาพของประธาน',
      },
      {
        ruleTh: 'กริยาสกรรม (Transitive Verb) ต้องมีกรรม (Object) มารองรับ เช่น She bought a bag. (ไม่พูดว่า She bought. ลอย ๆ)',
        scopeTh: 'ใช้กับกริยาที่ต้องการผู้ถูกกระทำ',
      },
    ],
    patterns: [
      {
        formula: 'NP (Subject) + V (Transitive) + NP (Object)',
        symbols: [
          { symbol: 'NP', meaningTh: 'นามวลีทำหน้าที่ประธาน/กรรม' },
          { symbol: 'V', meaningTh: 'กริยาหลักที่ต้องการกรรม' },
        ],
        usageNoteTh: 'สำหรับ Intransitive Verb จะเป็น NP + V (+ AdvP/PP) และสำหรับ Linking Verb จะเป็น NP + V + AdjP/NP',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Birds fly.',
        translationTh: 'นกบิน',
        analysisTh: 'fly เป็น Action Verb และเป็น Intransitive Verb จึงสมบูรณ์ได้โดยไม่ต้องมีกรรม',
        tokens: [
          { text: 'Birds', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'fly', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Action, Intransitive Verb' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I eat apples.',
        translationTh: 'ฉันกินแอปเปิล',
        analysisTh: 'eat เป็น Action Verb และใช้แบบ Transitive เพราะมีกรรมคือ apples มารองรับ',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'eat', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Action, Transitive Verb' },
          { text: 'apples', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She knows the truth.',
        translationTh: 'เธอรู้ความจริง',
        analysisTh: 'knows เป็น Stative Verb แสดงความรู้ จึงใช้ในรูป Present Simple ไม่ใช้ is knowing',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'knows', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Stative, Transitive Verb' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'truth', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The soup tastes delicious.',
        translationTh: 'ซุปนี้รสชาติอร่อย',
        analysisTh: 'tastes ทำหน้าที่เป็น Linking Verb เชื่อม The soup กับคำคุณศัพท์ delicious',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'soup', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'tastes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'delicious', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Subject Complement' },
        ],
      },
      {
        level: 'hard',
        sentence: 'He arrived early yesterday.',
        translationTh: 'เขามาถึงเร็วเมื่อวานนี้',
        analysisTh: 'arrived เป็น Intransitive Verb ไม่รับกรรม ส่วน early และ yesterday เป็น Adverbial ขยายเวลา',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'arrived', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Action, Intransitive Verb' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverbial' },
          { text: 'yesterday', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverbial of time' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Linking Verb และส่วนเติมเต็ม',
      sentence: 'The soup tastes delicious.',
      translationTh: 'ซุปนี้รสชาติอร่อย',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [N soup]] [VP [V tastes] [AdjP [Adj delicious]]]]',
    },
    comparisons: [
      {
        structureA: 'Action Verb + Adverb (การกระทำ)',
        structureB: 'Linking Verb + Adjective (สภาพของประธาน)',
        differenceTh: 'กริยาเดียวกันเช่น look หรือ taste ถ้าแปลว่า "มองดู/ชิม" (Action) จะขยายด้วย Adverb แต่ถ้าแปลว่า "ดูเหมือน/มีรสชาติ" (Linking) จะตามด้วย Adjective',
        exampleA: 'He looked carefully at the map.',
        exampleB: 'He looked tired after work.',
      },
      {
        structureA: 'Transitive Verb (มีกรรม)',
        structureB: 'Intransitive Verb (ไม่มีกรรม)',
        differenceTh: 'Transitive Verb ต้องมี Noun/Pronoun มารับการกระทำ ส่วน Intransitive Verb จบในตัวเองได้หรือมีเพียง Adverbial/PP ตามหลัง',
        exampleA: 'She opened the window.',
        exampleB: 'The baby slept peacefully.',
      },
    ],
    exceptions: [
      {
        titleTh: 'Stative Verb ที่เปลี่ยนความหมายเป็น Action ได้',
        detailTh: 'กริยาบางตัวเช่น have, think, see สามารถใช้รูป -ing ได้เมื่อเปลี่ยนความหมายเป็นการกระทำ เช่น I am having lunch (กำลังกิน) หรือ I am thinking about it (กำลังครุ่นคิด)',
        example: 'I have a car. (Stative) vs I am having dinner. (Action)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'I am knowing the answer now.',
        corrected: 'I know the answer now.',
        whyTh: 'know เป็น Stative Verb แสดงความรู้ จึงไม่ใช้ในรูป Continuous (-ing)',
      },
      {
        incorrect: 'She seems happily today.',
        corrected: 'She seems happy today.',
        whyTh: 'seem เป็น Linking Verb จึงต้องตามด้วย Adjective (happy) ไม่ใช่ Adverb (happily)',
      },
      {
        incorrect: 'We arrived Bangkok at noon.',
        corrected: 'We arrived in Bangkok at noon.',
        whyTh: 'arrive เป็น Intransitive Verb รับกรรมตรงไม่ได้ ต้องมีบุพบท in หรือ at คั่นก่อนสถานที่',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'กริยาในข้อใดเป็น Linking Verb?',
        options: [
          { id: 'A', text: 'run' },
          { id: 'B', text: 'seem' },
          { id: 'C', text: 'kick' },
          { id: 'D', text: 'write' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'seem ใช้เชื่อมประธานกับส่วนเติมเต็ม เช่น He seems tired.',
        hints: ['กริยาที่เชื่อมประธานกับคุณศัพท์เพื่อบอกสภาพ ไม่ใช่การกระทำ'],
      },
      {
        promptTh: 'ในประโยค "They love music." คำว่า "love" เป็นกริยาประเภทใด?',
        options: [
          { id: 'A', text: 'Stative Verb' },
          { id: 'B', text: 'Intransitive Action Verb' },
          { id: 'C', text: 'Modal Auxiliary' },
          { id: 'D', text: 'Linking Verb' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'love แสดงความรู้สึก/สภาวะทางอารมณ์ จึงเป็น Stative Verb',
        hints: ['เป็นกริยาที่บอกความรู้สึกและมักไม่ใช้รูป -ing'],
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "Your idea sounds ____."',
        options: [
          { id: 'A', text: 'greatly' },
          { id: 'B', text: 'great' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'sound เป็น Linking Verb จึงตามด้วย Adjective (great)',
        hints: ['หลัง Linking Verb ใช้ Adjective'],
      },
      {
        promptTh: 'ในประโยค "The train arrived." กริยา arrived เป็น Transitive หรือ Intransitive?',
        acceptedAnswers: ['Intransitive', 'intransitive'],
        explanationTh: 'arrived ไม่มีกรรมมารับและประโยคสมบูรณ์แล้ว จึงเป็น Intransitive Verb',
        hints: ['สังเกตว่ามีคำนามที่เป็นกรรมตามหลังหรือไม่'],
      },
      {
        promptTh: 'แก้ประโยคให้ถูกต้อง: "I am wanting a new phone." (พิมพ์เฉพาะคำกริยาที่แก้แล้ว)',
        acceptedAnswers: ['want'],
        explanationTh: 'want เป็น Stative Verb จึงใช้รูป Present Simple (want) แทน am wanting',
        hints: ['want เป็นกริยาแสดงสภาวะ ไม่ใช้รูป -ing'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดเป็น Stative Verb ทั้งหมด?',
        options: [
          { id: 'A', text: 'jump, swim, dance' },
          { id: 'B', text: 'know, believe, own' },
          { id: 'C', text: 'eat, drink, cook' },
          { id: 'D', text: 'walk, talk, laugh' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'know, believe, own ต่างแสดงความรู้ ความเชื่อ และการครอบครอง ซึ่งเป็นสภาวะ',
      },
      {
        promptTh: 'ประโยคใดใช้กริยาแบบ Intransitive Verb?',
        options: [
          { id: 'A', text: 'She read a novel.' },
          { id: 'B', text: 'He kicked the ball.' },
          { id: 'C', text: 'The baby cried loudly.' },
          { id: 'D', text: 'We built a sandcastle.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'cried ไม่มีกรรมมารองรับ มีเพียง Adverb (loudly) ขยายวิธีการร้อง',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "These flowers smell ____." (sweet / sweetly)',
        acceptedAnswers: ['sweet'],
        explanationTh: 'smell ในความหมาย "มีกลิ่น" เป็น Linking Verb จึงตามด้วย Adjective (sweet)',
      },
      {
        promptTh: 'ประโยคใดผิดหลักการใช้ Stative Verb?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She understands the problem.' },
          { id: 'B', text: 'He is running in the park.' },
          { id: 'C', text: 'They are believing his story.' },
          { id: 'D', text: 'We like Thai food.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'believe เป็น Stative Verb ไม่ควรใช้รูป Continuous (are believing) ควรใช้ believe',
      },
      {
        promptTh: 'ในประโยค "She became a doctor." คำว่า "became" ทำหน้าที่เป็นกริยาชนิดใด?',
        options: [
          { id: 'A', text: 'Linking Verb' },
          { id: 'B', text: 'Intransitive Action Verb' },
          { id: 'C', text: 'Primary Auxiliary' },
          { id: 'D', text: 'Modal Auxiliary' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'become เชื่อมประธาน She กับส่วนเติมเต็ม a doctor จึงเป็น Linking Verb',
      },
      {
        promptTh: 'ระบุคำกริยาหลัก (Main Verb) ในประโยค: "My brother plays football every weekend."',
        acceptedAnswers: ['plays'],
        explanationTh: 'plays เป็นกริยาหลักแสดงการกระทำของประธาน My brother',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ Linking Verb กับส่วนเติมเต็มได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The music sounds wonderfully.' },
          { id: 'B', text: 'The teacher looked angrily at the noise.' },
          { id: 'C', text: 'The cake smells delicious.' },
          { id: 'D', text: 'He became happily after the news.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'smells เป็น Linking Verb เชื่อม The cake กับ Adjective delicious ได้ถูกต้อง',
        distractorExplanations: {
          A: 'sounds เป็น Linking Verb ต้องใช้ Adjective (wonderful) ไม่ใช่ Adverb',
          B: 'looked ในที่นี้เป็น Action Verb (มองดูอย่างโกรธ) ไม่ใช่ Linking Verb',
          D: 'became เป็น Linking Verb ต้องใช้ happy ไม่ใช่ happily',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Stative Verb ผิดหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'I remember her name clearly.' },
          { id: 'B', text: 'This bag belongs to my sister.' },
          { id: 'C', text: 'She is knowing three languages.' },
          { id: 'D', text: 'We need more time.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'know เป็น Stative Verb ไม่ใช้ในรูป Continuous (is knowing) ต้องใช้ knows',
        distractorExplanations: {
          A: 'remember ใช้รูป Simple ได้ถูกต้อง',
          B: 'belong ใช้รูป Simple ได้ถูกต้อง',
          D: 'need ใช้รูป Simple ได้ถูกต้อง',
        },
      },
      {
        promptTh: 'ในประโยค "The chef tasted the soup." คำว่า "tasted" เป็นกริยาประเภทใด?',
        options: [
          { id: 'A', text: 'Linking Verb' },
          { id: 'B', text: 'Transitive Action Verb' },
          { id: 'C', text: 'Intransitive Verb' },
          { id: 'D', text: 'Primary Auxiliary' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ในบริบทนี้เชฟ "ชิม" (การกระทำ) โดยมี the soup เป็นกรรม จึงเป็น Transitive Action Verb',
        distractorExplanations: {
          A: 'ไม่ได้บอกรสชาติของเชฟ จึงไม่ใช่ Linking Verb',
          C: 'มีกรรมคือ the soup มารับ จึงไม่ใช่ Intransitive',
          D: 'taste ไม่ใช่กริยาช่วยหลัก (be/do/have)',
        },
      },
      {
        promptTh: 'ข้อใดเป็นกริยาอกรรม (Intransitive Verb) ในประโยคที่กำหนด?',
        options: [
          { id: 'A', text: 'She wrote a letter.' },
          { id: 'B', text: 'The sun rises in the east.' },
          { id: 'C', text: 'He painted the fence.' },
          { id: 'D', text: 'They bought new shoes.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'rises ไม่มีกรรมมารองรับ (in the east เป็น Prepositional Phrase บอกสถานที่)',
        distractorExplanations: {
          A: 'wrote มีกรรมคือ a letter',
          C: 'painted มีกรรมคือ the fence',
          D: 'bought มีกรรมคือ new shoes',
        },
      },
      {
        promptTh: 'คำว่า "have" ในประโยคใดทำหน้าที่เป็น Action Verb (ไม่ใช่ Stative)?',
        options: [
          { id: 'A', text: 'I have two brothers.' },
          { id: 'B', text: 'She has a blue bicycle.' },
          { id: 'C', text: 'We are having lunch right now.' },
          { id: 'D', text: 'This house has three bedrooms.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'having lunch หมายถึง "กำลังรับประทานอาหารกลางวัน" ซึ่งเป็น Action จึงใช้รูป -ing ได้',
        distractorExplanations: {
          A: 'have หมายถึงมี/ครอบครอง เป็น Stative',
          B: 'has หมายถึงมี/ครอบครอง เป็น Stative',
          D: 'has หมายถึงมีส่วนประกอบ เป็น Stative',
        },
      },
      {
        promptTh: 'ประโยคใดมีโครงสร้างไม่สมบูรณ์เพราะขาดกรรมของ Transitive Verb?',
        options: [
          { id: 'A', text: 'The students laughed.' },
          { id: 'B', text: 'The plane landed safely.' },
          { id: 'C', text: 'She enjoys very much.' },
          { id: 'D', text: 'Everyone slept well.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'enjoy เป็น Transitive Verb ที่ต้องมีกรรมมารองรับ เช่น She enjoys the movie very much.',
        distractorExplanations: {
          A: 'laugh เป็น Intransitive Verb สมบูรณ์ได้โดยไม่มีกรรม',
          B: 'land เป็น Intransitive Verb ในบริบทนี้',
          D: 'sleep เป็น Intransitive Verb',
        },
      },
    ],
    summary: [
      'Main Verb แบ่งเป็น Action (การกระทำ), Stative (สภาวะ/ความคิด มักไม่ใช้ -ing) และ Linking (เชื่อมประธานกับ Adjective/Noun)',
      'Transitive Verb ต้องมีกรรมมารองรับ ส่วน Intransitive Verb ไม่ต้องมีกรรม',
      'กริยาบางคำเปลี่ยนประเภทได้ตามบริบท เช่น taste/look/have',
    ],
    summaryEn: 'Main verbs include action, stative, and linking verbs, and are categorized as transitive or intransitive depending on whether they require an object.',
    relatedLessons: ['F-M01-L04', 'F-M01-L06', 'F-M03-L01'],
    nextLessonId: 'F-M01-L04',
  }),

  // =========================================================================
  // F-M01-L04: Primary Auxiliary
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L04',
    titleEn: 'Primary Auxiliary: be, do, have in Context',
    titleTh: 'กริยาช่วยหลัก: be, do, have ในฐานะกริยาช่วยและกริยาหลัก',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L03'],
    objectives: [
      {
        th: 'อธิบายหน้าที่ของกริยาช่วยหลัก be, do, have ในการสร้าง Tense, Passive, คำถาม และปฏิเสธได้',
        en: 'Explain how be, do, and have function as primary auxiliaries.',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะได้ว่า be, do, have ในประโยคหนึ่งทำหน้าที่เป็น Primary Auxiliary (Aux) หรือ Main Verb (V)',
        en: 'Distinguish whether be, do, or have acts as an auxiliary or a main verb in context.',
        bloom: 'recognition',
      },
      {
        th: 'ใช้กริยาช่วย be, do, have ร่วมกับกริยาหลักได้ถูกต้องตามโครงสร้างประโยค',
        en: 'Use primary auxiliaries accurately with main verbs.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาช่วยหลัก (Primary Auxiliary, ตัวย่อ Aux) ได้แก่ be, do, have เมื่อทำหน้าที่ช่วยกริยาหลัก (Main Verb) เพื่อสร้างโครงสร้างทางไวยากรณ์ ได้แก่ Continuous/Passive (be), คำถาม/ปฏิเสธ/เน้นย้ำ (do), และ Perfect Tense (have) แต่หากอยู่ตัวเดียวไม่มีกริยาหลักอื่นตามมา คำเหล่านี้จะทำหน้าที่เป็น Main Verb (V)',
      en: 'Primary auxiliaries (Aux) are the verbs be, do, and have when they combine with a main verb to express aspect, voice, or clause operators (questions/negation). Standing alone, they act as main verbs (V).',
    },
    concepts: [
      {
        headingTh: '1. บทบาทของ be, do, have เมื่อเป็น Primary Auxiliary (Aux)',
        explanationTh: '• be + V-ing สร้าง Continuous (She is reading.) / be + V3 สร้าง Passive (The door was opened.)\n• do/does/did + V-base สร้างประโยคคำถามและปฏิเสธใน Simple Tense (Do you study? He does not know.)\n• have/has/had + V3 สร้าง Perfect Tense (They have finished.)',
        whyItMattersTh: 'ช่วยให้แยกโครงสร้างประโยคได้ชัดว่าคำไหนเป็นกริยาช่วยที่เปลี่ยนรูปตาม Tense/ประธาน และคำไหนเป็นกริยาหลักที่ถือความหมาย',
      },
      {
        headingTh: '2. หลักการแยก Auxiliary (Aux) vs Main Verb (V)',
        explanationTh: 'วิธีทดสอบง่ายที่สุดคือดูว่ามี "กริยาหลักอีกตัว" ตามหลังหรือไม่: ในประโยค "Do you study?" คำว่า Do เป็น Aux และ study เป็น Main Verb แต่ในประโยค "I do my homework." ไม่มีกริยาตัวอื่นตามมา ดังนั้น do จึงเป็น Main Verb (V) เช่นเดียวกับ "I have a pen." ที่ have เป็น Main Verb',
        whyItMattersTh: 'ป้องกันความสับสนเมื่อเจอประโยคที่มี do/have ซ้อนกัน เช่น "Do you have a pen?" (Do = Aux, have = Main Verb)',
      },
    ],
    rules: [
      {
        ruleTh: 'ใช้ do/does/did (Aux) + V-base เพื่อสร้างคำถามและปฏิเสธใน Present/Past Simple เมื่อไม่มี be หรือ Modal',
        scopeTh: 'กริยาหลักที่ตามหลัง do/does/did ต้องกลับเป็นรูปฐาน (base form) เสมอ',
      },
      {
        ruleTh: 'หาก be, do, have เป็นกริยาเพียงตัวเดียวในอนุประโยค คำนั้นทำหน้าที่เป็น Main Verb (V) ไม่ใช่ Aux',
        scopeTh: 'ใช้พิจารณาชนิดคำในบริบทจริง เช่น She is happy. (is = V)',
      },
      {
        ruleTh: 'กริยาช่วยหลัก (be, do, have) ผันรูปตามประธานและกาลเวลา (เช่น is/are, does/do, has/have)',
        scopeTh: 'ต่างจาก Modal Auxiliary ที่ไม่เติม -s และไม่ผันรูปตามประธาน',
      },
    ],
    patterns: [
      {
        formula: 'Aux (be / do / have) + Main Verb (V)',
        symbols: [
          { symbol: 'Aux', meaningTh: 'กริยาช่วยหลักที่ผันตามประธานและ Tense' },
          { symbol: 'V', meaningTh: 'กริยาหลักในรูปที่สอดคล้อง (V-ing, V3 หรือ V-base)' },
        ],
        usageNoteTh: 'ในประโยคคำถาม Aux จะย้ายมาหน้าประธาน: Aux + NP (Subject) + V',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Do you study?',
        translationTh: 'คุณเรียนหนังสือไหม?',
        analysisTh: 'Do เป็น Primary Auxiliary ช่วยสร้างประโยคคำถาม ส่วน study เป็น Main Verb รูปฐาน',
        tokens: [
          { text: 'Do', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary สร้างคำถาม' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูปฐาน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I have a pen.',
        translationTh: 'ฉันมีปากกาหนึ่งด้าม',
        analysisTh: 'have อยู่ตัวเดียวไม่มีกริยาหลักอื่นตามมา จึงทำหน้าที่เป็น Main Verb (V) แปลว่า "มี"',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'have', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb แสดงการครอบครอง' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'pen', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She is reading a book.',
        translationTh: 'เธอกำลังอ่านหนังสือ',
        analysisTh: 'is เป็น Primary Auxiliary (be) เพื่อสร้าง Present Continuous ส่วน reading เป็น Main Verb',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'is', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary (be)' },
          { text: 'reading', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูป V-ing' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'book', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They have finished their work.',
        translationTh: 'พวกเขาทำงานเสร็จแล้ว',
        analysisTh: 'have เป็น Primary Auxiliary (have) คู่กับ finished (V3) เพื่อสร้าง Present Perfect',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'have', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary (have)' },
          { text: 'finished', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูป V3' },
          { text: 'their', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive Determiner' },
          { text: 'work', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Does he do his homework?',
        translationTh: 'เขาทำการบ้านของเขาไหม?',
        analysisTh: 'Does ตัวแรกเป็น Primary Auxiliary สร้างคำถาม ส่วน do ตัวที่สองเป็น Main Verb แปลว่า "ทำ"',
        tokens: [
          { text: 'Does', wordClass: 'Aux', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Primary Auxiliary (สร้างคำถาม)' },
          { text: 'he', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'do', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb แปลว่า ทำ' },
          { text: 'his', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive Determiner' },
          { text: 'homework', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Primary Auxiliary และ Main Verb',
      sentence: 'She is reading a book.',
      translationTh: 'เธอกำลังอ่านหนังสือ',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [Aux is] [V reading] [NP [Det a] [N book]]]]',
    },
    comparisons: [
      {
        structureA: 'be / do / have เป็น Primary Auxiliary (Aux)',
        structureB: 'be / do / have เป็น Main Verb (V)',
        differenceTh: 'เมื่อเป็น Aux จะมีกริยาหลักตัวอื่นตามมาเพื่อสร้าง Tense, Passive หรือคำถาม/ปฏิเสธ แต่เมื่อเป็น Main Verb จะอยู่เดี่ยวโดยไม่มีกริยาหลักอื่นตาม',
        exampleA: 'He has eaten lunch. (has = Aux)',
        exampleB: 'He has a new bike. (has = Main Verb)',
      },
    ],
    exceptions: [
      {
        titleTh: 'การใช้ do เพื่อเน้นย้ำ (Emphatic do) ในประโยคบอกเล่า',
        detailTh: 'แม้เป็นประโยคบอกเล่า เราสามารถใช้ do/does/did หน้ากริยาหลักรูปฐานเพื่อเน้นย้ำความจริงจังหรือความขัดแย้งได้',
        registerNoteTh: 'พบบ่อยในภาษาพูดและงานเขียนเชิงโน้มน้าว',
        example: 'I do appreciate your help!',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Does she likes chocolate?',
        corrected: 'Does she like chocolate?',
        whyTh: 'เมื่อมี Does เป็นกริยาช่วยแล้ว กริยาหลักต้องกลับเป็นรูปฐาน (like) ไม่เติม -s',
      },
      {
        incorrect: 'Have you a pen?',
        corrected: 'Do you have a pen?',
        whyTh: 'ในภาษาอังกฤษมาตรฐานทั่วไป เมื่อ have เป็น Main Verb แปลว่า "มี" ต้องใช้ Do/Does ช่วยสร้างคำถาม',
      },
      {
        incorrect: 'He did not went to school.',
        corrected: 'He did not go to school.',
        whyTh: 'หลัง did not ต้องใช้กริยาหลักรูปฐาน (go) ไม่ใช่รูปอดีต (went)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "They are playing football." คำว่า "are" มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Primary Auxiliary (Aux)' },
          { id: 'B', text: 'Main Verb (V)' },
          { id: 'C', text: 'Modal Auxiliary (Modal)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'are ช่วยกริยาหลัก playing เพื่อสร้าง Present Continuous จึงเป็น Primary Auxiliary',
        hints: ['ดูว่ามีกริยาหลักตัวอื่นตามหลัง are หรือไม่'],
      },
      {
        promptTh: 'ในประโยค "She has a cute cat." คำว่า "has" เป็น Aux หรือ Main Verb?',
        options: [
          { id: 'A', text: 'Primary Auxiliary (Aux)' },
          { id: 'B', text: 'Main Verb (V)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ไม่มีกริยาตัวอื่นตามหลัง has และ has แปลว่า "มี" จึงเป็น Main Verb',
        hints: ['มีคำกริยาอื่นตามหลัง has หรือไม่?'],
      },
      {
        promptTh: 'เติมกริยาช่วยที่ถูกต้อง: "____ your brother live in Bangkok?"',
        acceptedAnswers: ['Does', 'does'],
        explanationTh: 'ประธาน your brother เป็นเอกพจน์ และมี Main Verb คือ live จึงใช้ Does ช่วยสร้างคำถาม',
        hints: ['your brother เป็นเอกพจน์บุรุษที่ 3'],
      },
      {
        promptTh: 'ข้อใดใช้กริยาช่วยเพื่อสร้าง Passive Voice?',
        options: [
          { id: 'A', text: 'She is cooking dinner.' },
          { id: 'B', text: 'The window was broken by the wind.' },
          { id: 'C', text: 'Do you like coffee?' },
          { id: 'D', text: 'I have lost my keys.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'was (be) + broken (V3) เป็นโครงสร้าง Passive Voice',
        hints: ['Passive Voice ใช้โครงสร้าง be + V3'],
      },
      {
        promptTh: 'แก้คำที่ผิด: "Did he finished his project?" (พิมพ์เฉพาะคำกริยาหลักที่แก้แล้ว)',
        acceptedAnswers: ['finish'],
        explanationTh: 'หลัง Did กริยาหลักต้องเป็นรูปฐานคือ finish ไม่เติม -ed',
        hints: ['หลัง do/does/did ใช้กริยารูปฐาน'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ประโยคใดที่คำว่า "do" ทำหน้าที่เป็น Main Verb?',
        options: [
          { id: 'A', text: 'Do you speak English?' },
          { id: 'B', text: 'I do not know him.' },
          { id: 'C', text: 'We do the dishes every evening.' },
          { id: 'D', text: 'Did she call you?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C คำว่า do แปลว่า "ทำ/ล้างจาน" และไม่มีกริยาอื่นตามมา จึงเป็น Main Verb',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "She ____ never been to Chiang Mai."',
        acceptedAnswers: ['has'],
        explanationTh: 'ใช้ has (Aux) คู่กับ been (V3) ในรูป Present Perfect สำหรับประธานเอกพจน์ She',
      },
      {
        promptTh: 'ประโยคใดใช้ Primary Auxiliary ผิด?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'They do not like spicy food.' },
          { id: 'B', text: 'He does not goes to the gym.' },
          { id: 'C', text: 'Are you listening to me?' },
          { id: 'D', text: 'We have lived here for five years.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลัง does not ต้องใช้ go (รูปฐาน) ไม่ใช่ goes',
      },
      {
        promptTh: 'ในประโยค "I am a student." คำว่า "am" มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Primary Auxiliary (Aux)' },
          { id: 'B', text: 'Main Verb (V)' },
          { id: 'C', text: 'Adjective (Adj)' },
          { id: 'D', text: 'Pronoun (Pron)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'am เป็นกริยาเพียงตัวเดียวในประโยค ทำหน้าที่เป็น Linking Main Verb',
      },
      {
        promptTh: 'เปลี่ยนประโยคบอกเล่าเป็นคำถาม: "He plays tennis." -> "____ he ____ tennis?" (พิมพ์คำตอบสองคำคั่นด้วยช่องว่าง)',
        type: 'transformation',
        acceptedAnswers: ['Does play', 'does play'],
        explanationTh: 'ใช้ Does นำหน้าประธาน และเปลี่ยน plays กลับเป็นรูปฐาน play',
      },
      {
        promptTh: 'ในประโยค "Have you finished?" คำว่า "Have" ช่วยสร้างโครงสร้างใด?',
        options: [
          { id: 'A', text: 'Present Continuous' },
          { id: 'B', text: 'Present Perfect' },
          { id: 'C', text: 'Passive Voice' },
          { id: 'D', text: 'Past Simple' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'have + V3 (finished) เป็นโครงสร้าง Present Perfect',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดแยกหน้าที่ของคำว่า "have" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: '"I have a dog." → have เป็น Aux' },
          { id: 'B', text: '"She has eaten breakfast." → has เป็น Main Verb' },
          { id: 'C', text: '"They have finished the race." → have เป็น Aux' },
          { id: 'D', text: '"Do you have time?" → Do เป็น Main Verb' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C คำว่า have ช่วยกริยาหลัก finished เพื่อสร้าง Present Perfect จึงเป็น Aux',
        distractorExplanations: {
          A: 'ใน I have a dog ไม่มีกริยาตัวอื่นตามมา have จึงเป็น Main Verb',
          B: 'has ช่วยกริยาหลัก eaten จึงเป็น Aux ไม่ใช่ Main Verb',
          D: 'Do เป็น Aux ช่วยสร้างคำถาม ส่วน have เป็น Main Verb',
        },
      },
      {
        promptTh: 'ประโยคใดใช้โครงสร้าง do-support ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Did she saw the movie?' },
          { id: 'B', text: 'Does your friend works here?' },
          { id: 'C', text: 'He does not want any help.' },
          { id: 'D', text: 'They did not went home early.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'does not + want (รูปฐาน) ถูกต้องตามหลักไวยากรณ์',
        distractorExplanations: {
          A: 'หลัง Did ต้องใช้ see ไม่ใช่ saw',
          B: 'หลัง Does ต้องใช้ work ไม่ใช่ works',
          D: 'หลัง did not ต้องใช้ go ไม่ใช่ went',
        },
      },
      {
        promptTh: 'ในประโยค "What are you doing?" คำว่า "are" และ "doing" มีชนิดคำตามลำดับอย่างไร?',
        options: [
          { id: 'A', text: 'V, Aux' },
          { id: 'B', text: 'Aux, V' },
          { id: 'C', text: 'Aux, Aux' },
          { id: 'D', text: 'V, V' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'are เป็น Primary Auxiliary (be) และ doing เป็น Main Verb (รูป V-ing)',
        distractorExplanations: {
          A: 'สลับลำดับกัน',
          C: 'doing ในที่นี้เป็นกริยาหลัก (ทำ)',
          D: 'are ทำหน้าที่ช่วยสร้าง Continuous จึงเป็น Aux',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Primary Auxiliary ผิด?',
        options: [
          { id: 'A', text: 'Is the library open today?' },
          { id: 'B', text: 'Has he arrived yet?' },
          { id: 'C', text: 'Do she live near here?' },
          { id: 'D', text: 'We were watching a movie.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ประธานคือ she (เอกพจน์บุรุษที่ 3) ต้องใช้ Does ไม่ใช่ Do',
        distractorExplanations: {
          A: 'Is ใช้กับ the library (เอกพจน์) ถูกต้อง',
          B: 'Has ใช้กับ he ถูกต้อง',
          D: 'were ใช้กับ We ถูกต้อง',
        },
      },
      {
        promptTh: 'ข้อใดแสดงการใช้ "be" เป็น Main Verb (ไม่ใช่ Aux)?',
        options: [
          { id: 'A', text: 'The letter was written yesterday.' },
          { id: 'B', text: 'They are studying in the library.' },
          { id: 'C', text: 'My father is a doctor.' },
          { id: 'D', text: 'She is waiting for the bus.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'is ใน "My father is a doctor." เป็นกริยาตัวเดียวในประโยค ทำหน้าที่เป็น Linking Main Verb',
        distractorExplanations: {
          A: 'was ช่วยสร้าง Passive กับ written',
          B: 'are ช่วยสร้าง Continuous กับ studying',
          D: 'is ช่วยสร้าง Continuous กับ waiting',
        },
      },
      {
        promptTh: 'ประโยค "I did tell you!" ใช้คำว่า "did" เพื่อวัตถุประสงค์ใด?',
        options: [
          { id: 'A', text: 'สร้างประโยคคำถาม' },
          { id: 'B', text: 'สร้างประโยคปฏิเสธ' },
          { id: 'C', text: 'เน้นย้ำความจริงจังของประโยคบอกเล่า' },
          { id: 'D', text: 'สร้าง Passive Voice' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'การวาง do/does/did หน้ากริยารูปฐานในประโยคบอกเล่าใช้เพื่อเน้นย้ำ (Emphatic do)',
        distractorExplanations: {
          A: 'เป็นประโยคบอกเล่า ไม่ใช่คำถาม',
          B: 'ไม่มีคำปฏิเสธ not',
          D: 'Passive Voice ใช้ be + V3',
        },
      },
    ],
    summary: [
      'Primary Auxiliary มี 3 กลุ่มคือ be, do, have ใช้ช่วยสร้าง Tense, Passive Voice, คำถาม และปฏิเสธ',
      'เมื่อ be, do, have ปรากฏตัวเดียวไม่มีกริยาหลักอื่นตามมา จะทำหน้าที่เป็น Main Verb (V)',
      'หลังกริยาช่วย do/does/did กริยาหลักต้องกลับเป็นรูปฐาน (base form) เสมอ',
    ],
    summaryEn: 'Primary auxiliaries (be, do, have) support tense, voice, questions, and negation, whereas they act as main verbs when standing alone.',
    relatedLessons: ['F-M01-L03', 'F-M01-L05', 'F-M02-L02'],
    nextLessonId: 'F-M01-L05',
  }),

  // =========================================================================
  // F-M01-L05: Modal Auxiliary
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L05',
    titleEn: 'Modal Auxiliary: Form, Meaning, and Rules',
    titleTh: 'กริยาช่วยแสดงทัศนภาวะ (Modal Auxiliary)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L04'],
    objectives: [
      {
        th: 'จดจำกลุ่ม Modal Auxiliary หลัก 9 คำ (can, could, will, would, may, might, shall, should, must) และความหมายพื้นฐานได้',
        en: 'Identify the 9 core modal auxiliaries and their basic meanings.',
        bloom: 'recognition',
      },
      {
        th: 'อธิบายกฎทางโครงสร้างของ Modal (ตามด้วย base form, ไม่เติม -s, ไม่ใช้ do-support, ไม่เรียงซ้อนกัน) ได้',
        en: 'Explain the structural rules of modals (followed by base form, no -s, no do-support, no stacking).',
        bloom: 'understanding',
      },
      {
        th: 'สร้างประโยคบอกเล่า ปฏิเสธ และคำถามด้วย Modal Auxiliary ได้อย่างถูกต้อง',
        en: 'Form affirmative, negative, and interrogative sentences using modal auxiliaries.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'กริยาช่วยแสดงทัศนภาวะ (Modal Auxiliary, ตัวย่อ Modal) คือคำกริยาช่วยเฉพาะกลุ่ม ได้แก่ can, could, will, would, may, might, shall, should, must ที่ใช้แสดงความสามารถ ความเป็นไปได้ การขออนุญาต คำแนะนำ หรือความจำเป็น โดยต้องตามด้วยกริยารูปฐาน (base form) เสมอ',
      en: 'A modal auxiliary (Modal) is a closed class of auxiliary verbs (can, could, will, would, may, might, shall, should, must) expressing ability, possibility, permission, advice, or obligation, always followed by a bare infinitive (base form).',
    },
    concepts: [
      {
        headingTh: '1. กฎเหล็กทางไวยากรณ์ของ Modal Auxiliary',
        explanationTh: 'Modal ต่างจากกริยาทั่วไปและกริยาช่วยหลัก (be/do/have) ตรงที่: (1) ไม่เติม -s/-ed/-ing แม้ประธานจะเป็นเอกพจน์ (She can swim. ไม่ใช่ She cans), (2) ตามด้วยกริยารูปฐานไม่มี to (must go ไม่ใช่ must to go), (3) ไม่ใช้ do/does/did มาช่วยตั้งคำถามหรือปฏิเสธ (Can you help? / You must not go.) และ (4) ห้ามวาง Modal แท้ 2 ตัวซ้อนกัน (ไม่ใช้ will can)',
        whyItMattersTh: 'ข้อผิดพลาดที่พบบ่อยที่สุดของผู้เรียนคือการเติม -s หลัง Modal การใส่ to หลัง Modal และการเอา do มาช่วย Modal',
      },
      {
        headingTh: '2. ความหมายหลักของ Modal ทั้ง 9 คำ',
        explanationTh: '• ความสามารถ/ขออนุญาต: can, could, may\n• ความเป็นไปได้: may, might, could\n• อนาคต/ความตั้งใจ/คำขอสุภาพ: will, would, shall\n• คำแนะนำ/หน้าที่: should\n• ความจำเป็น/ข้อบังคับ: must',
        whyItMattersTh: 'ช่วยให้เลือกใช้ Modal ได้ตรงกับระดับความสุภาพและความหมายที่ต้องการสื่อ',
      },
    ],
    rules: [
      {
        ruleTh: 'Modal + V-base (ห้ามมี to คั่น และห้ามผันกริยาหลักที่ตามมา)',
        scopeTh: 'ใช้กับ Modal แท้ทั้ง 9 คำ: can, could, will, would, may, might, shall, should, must',
      },
      {
        ruleTh: 'Modal ไม่เติม -s เมื่อประธานเป็น he, she, it และไม่ใช้ do/does/did ในประโยคคำถามหรือปฏิเสธ (ใช้ Modal + not และย้าย Modal มาหน้าประธานได้เลย)',
        scopeTh: 'เช่น Can she speak? / He should not stay.',
      },
      {
        ruleTh: 'ห้ามใช้ Modal แท้สองตัวเรียงติดกัน หากต้องการสื่อ "จะสามารถ" ให้ใช้ will be able to และ "จะต้อง" ให้ใช้ will have to',
        scopeTh: 'ใช้เมื่อต้องการรวมความหมายของ Modal สองความหมายเข้าด้วยกัน',
      },
    ],
    patterns: [
      {
        formula: 'NP (Subject) + Modal + V (base form)',
        symbols: [
          { symbol: 'Modal', meaningTh: 'can / could / will / would / may / might / shall / should / must' },
          { symbol: 'V', meaningTh: 'กริยาหลักรูปฐาน (ไม่ผัน ไม่เติม -s/-ed/-ing)' },
        ],
        usageNoteTh: 'ในประโยคปฏิเสธเติม not หลัง Modal (เช่น must not) และในประโยคคำถามย้าย Modal ไปหน้า Subject',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She can swim.',
        translationTh: 'เธอว่ายน้ำได้',
        analysisTh: 'can ไม่เติม -s แม้ประธานคือ She และตามด้วยกริยารูปฐาน swim',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานเอกพจน์' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal แสดงความสามารถ' },
          { text: 'swim', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูปฐาน' },
        ],
      },
      {
        level: 'easy',
        sentence: 'You must study hard.',
        translationTh: 'คุณต้องตั้งใจเรียนให้หนัก',
        analysisTh: 'must แสดงความจำเป็น ตามด้วยกริยารูปฐาน study (ไม่มี to)',
        tokens: [
          { text: 'You', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'must', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal แสดงความจำเป็น' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูปฐาน' },
          { text: 'hard', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb ขยาย study' },
        ],
      },
      {
        level: 'medium',
        sentence: 'May I open the window?',
        translationTh: 'ฉันขออนุญาตเปิดหน้าต่างได้ไหม?',
        analysisTh: 'สร้างประโยคคำถามโดยย้าย Modal May มาไว้หน้าประธาน I โดยไม่ใช้ Do',
        tokens: [
          { text: 'May', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal ขออนุญาต' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'open', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูปฐาน' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'window', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'It might rain tonight.',
        translationTh: 'คืนนี้ฝนอาจจะตก',
        analysisTh: 'might แสดงความเป็นไปได้ และ rain เป็นกริยาหลักรูปฐานไม่เติม -s',
        tokens: [
          { text: 'It', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'might', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal แสดงความเป็นไปได้' },
          { text: 'rain', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูปฐาน' },
          { text: 'tonight', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb บอกเวลา' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Students should not ignore safety rules.',
        translationTh: 'นักเรียนไม่ควรละเลยกฎความปลอดภัย',
        analysisTh: 'สร้างรูปปฏิเสธโดยเติม not หลัง should โดยตรง ไม่ใช้ do not should',
        tokens: [
          { text: 'Students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานพหูพจน์' },
          { text: 'should', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal แสดงคำแนะนำ' },
          { text: 'not', wordClass: 'Adv', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'คำปฏิเสธ' },
          { text: 'ignore', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูปฐาน' },
          { text: 'safety', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Noun Modifier' },
          { text: 'rules', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Modal Auxiliary และกริยารูปฐาน',
      sentence: 'She can speak English.',
      translationTh: 'เธอสามารถพูดภาษาอังกฤษได้',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [Modal can] [V speak] [NP [N English]]]]',
    },
    comparisons: [
      {
        structureA: 'Modal Auxiliary (can, must, should)',
        structureB: 'Primary Auxiliary (be, do, have)',
        differenceTh: 'Modal ไม่ผันรูปตามประธาน ไม่เติม -s ไม่ใช้ do-support และตามด้วย V-base เสมอ ส่วน Primary Auxiliary ผันรูปตามประธานและเวลาได้ (is/are, does/do, has/have)',
        exampleA: 'He must leave early.',
        exampleB: 'He has left early.',
      },
    ],
    exceptions: [
      {
        titleTh: 'Semi-modals (have to, ought to, be able to)',
        detailTh: 'คำกึ่ง Modal เช่น have to และ ought to มี to คั่นก่อนกริยารูปฐาน และ have to ต้องผันตามประธาน (has to) และใช้ do-support ในคำถาม/ปฏิเสธ (Do you have to go?)',
        example: 'She has to work today. / Does she have to work?',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He cans play the piano.',
        corrected: 'He can play the piano.',
        whyTh: 'Modal Auxiliary ห้ามเติม -s แม้ประธานจะเป็นเอกพจน์บุรุษที่ 3',
      },
      {
        incorrect: 'You should to see a doctor.',
        corrected: 'You should see a doctor.',
        whyTh: 'หลัง Modal แท้ (should, must, can ฯลฯ) ต้องใช้กริยารูปฐานโดยไม่มี to คั่น',
      },
      {
        incorrect: 'Do you can help me?',
        corrected: 'Can you help me?',
        whyTh: 'Modal ไม่ใช้ do-support ในการตั้งคำถาม ให้ย้าย Modal ไปหน้าประธานได้เลย',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือกประโยคที่ใช้ Modal Auxiliary ได้ถูกต้อง',
        options: [
          { id: 'A', text: 'She musts finish her homework.' },
          { id: 'B', text: 'She must to finish her homework.' },
          { id: 'C', text: 'She must finish her homework.' },
          { id: 'D', text: 'She does must finish her homework.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'must ไม่เติม -s ไม่มี to คั่น และไม่ใช้ does ช่วย',
        hints: ['จำ 3 กฎ: ไม่เติม -s, ไม่มี to, ไม่ใช้ do-support'],
      },
      {
        promptTh: 'ข้อใดเป็นคำถามที่ถูกต้องด้วย Modal?',
        options: [
          { id: 'A', text: 'Do you will come tomorrow?' },
          { id: 'B', text: 'Will you come tomorrow?' },
          { id: 'C', text: 'Will you to come tomorrow?' },
          { id: 'D', text: 'Do will you come tomorrow?' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ย้าย Modal (Will) มาไว้หน้าประธาน you ได้โดยตรง',
        hints: ['Modal ไม่ใช้ Do มาช่วยตั้งคำถาม'],
      },
      {
        promptTh: 'เติมกริยาในวงเล็บให้ถูกต้อง: "He might ____ (be) late today."',
        acceptedAnswers: ['be'],
        explanationTh: 'หลัง Modal (might) ใช้กริยารูปฐานคือ be ไม่ใช่ is',
        hints: ['รูปฐาน (base form) ของ is/am/are คืออะไร?'],
      },
      {
        promptTh: 'Modal ใดเหมาะสำหรับให้คำแนะนำ (Advice)?',
        options: [
          { id: 'A', text: 'should' },
          { id: 'B', text: 'will' },
          { id: 'C', text: 'might' },
          { id: 'D', text: 'shall' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'should แปลว่า "ควรจะ" ใช้ให้คำแนะนำ',
        hints: ['คำที่แปลว่า "ควรจะ"'],
      },
      {
        promptTh: 'แก้คำที่ผิด: "We will can travel next month." (ใช้รูปกึ่ง Modal แทน can)',
        acceptedAnswers: ['be able to'],
        explanationTh: 'ห้ามวาง will กับ can ซ้อนกัน ต้องเปลี่ยน can เป็น be able to → We will be able to travel...',
        hints: ['ใช้โครงสร้าง be ___ ___ แทน can หลัง will'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ประโยคใดผิดหลักการใช้ Modal?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'Could you pass the salt, please?' },
          { id: 'B', text: 'They might arrive at six.' },
          { id: 'C', text: 'She cannot speaks French.' },
          { id: 'D', text: 'We must wear a helmet.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง cannot (Modal) ต้องใช้กริยารูปฐานคือ speak ไม่เติม -s',
      },
      {
        promptTh: 'เปลี่ยนประโยคให้เป็นรูปปฏิเสธ: "You must touch that wire." -> "You ____ ____ touch that wire."',
        type: 'transformation',
        acceptedAnswers: ['must not', "mustn't"],
        explanationTh: 'เติม not หลัง must ได้โดยตรงโดยไม่ต้องใช้ do',
      },
      {
        promptTh: 'ในประโยค "May I use your pen?" คำว่า "May" มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Modal Auxiliary (Modal)' },
          { id: 'B', text: 'Primary Auxiliary (Aux)' },
          { id: 'C', text: 'Main Verb (V)' },
          { id: 'D', text: 'Noun (N)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'May ในบริบทนี้เป็น Modal Auxiliary ใช้ขออนุญาต',
      },
      {
        promptTh: 'ข้อใดใช้กริยาหลัง Modal ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'He would likes some tea.' },
          { id: 'B', text: 'He would liking some tea.' },
          { id: 'C', text: 'He would like some tea.' },
          { id: 'D', text: 'He would to like some tea.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลัง would ต้องใช้กริยารูปฐานคือ like',
      },
      {
        promptTh: 'เติม Modal ที่แสดงความจำเป็นหรือข้อบังคับ: "Drivers ____ stop at a red light."',
        acceptedAnswers: ['must', 'should'],
        explanationTh: 'must แสดงข้อบังคับตามกฎจราจร (หรือ should สำหรับคำแนะนำ)',
      },
      {
        promptTh: 'ประโยคใดแสดงการใช้ Modal 2 ตัวซ้อนกันอย่างผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She will be able to join us.' },
          { id: 'B', text: 'He might must leave early.' },
          { id: 'C', text: 'You should have to study more.' },
          { id: 'D', text: 'They could help you tomorrow.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'might และ must เป็น Modal แท้ทั้งคู่ ห้ามวางเรียงซ้อนกัน',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดปฏิบัติตามกฎของ Modal Auxiliary ได้ครบถ้วนถูกต้อง?',
        options: [
          { id: 'A', text: 'Does she can drive a car?' },
          { id: 'B', text: 'He musts wear a uniform.' },
          { id: 'C', text: 'They should arrive before noon.' },
          { id: 'D', text: 'We might to go to the beach.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'should ไม่ผันรูป ไม่ใช้ do-support และตามด้วยกริยารูปฐาน arrive โดยไม่มี to',
        distractorExplanations: {
          A: 'Modal ไม่ใช้ Does ช่วยตั้งคำถาม ต้องใช้ Can she drive...?',
          B: 'Modal ไม่เติม -s หลัง he',
          D: 'หลัง might ไม่ใช้ to คั่นก่อนกริยารูปฐาน',
        },
      },
      {
        promptTh: 'ประโยคใดแก้ไขข้อผิดพลาดจาก "She don’t can swim." ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'She doesn’t can swim.' },
          { id: 'B', text: 'She cannot swim.' },
          { id: 'C', text: 'She can not to swim.' },
          { id: 'D', text: 'She not can swim.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'รูปปฏิเสธของ can คือ cannot (หรือ can’t) โดยไม่ใช้ do/does',
        distractorExplanations: {
          A: 'ห้ามใช้ doesn’t ร่วมกับ can',
          C: 'ห้ามใส่ to หลัง can',
          D: 'ต้องวาง not หลัง Modal ไม่ใช่หน้า Modal',
        },
      },
      {
        promptTh: 'ข้อใดใช้แทนความหมาย "จะสามารถ" ได้ถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'will can' },
          { id: 'B', text: 'can will' },
          { id: 'C', text: 'will be able to' },
          { id: 'D', text: 'will to can' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'เมื่อต้องการใช้ can ร่วมกับ will ต้องเปลี่ยนเป็น be able to เพราะห้ามวาง Modal แท้ซ้อนกัน',
        distractorExplanations: {
          A: 'ห้ามวาง Modal แท้ will และ can ซ้อนกัน',
          B: 'ห้ามวาง Modal แท้ can และ will ซ้อนกัน',
          D: 'โครงสร้างผิดทั้งการใช้ to และ Modal ซ้อนกัน',
        },
      },
      {
        promptTh: 'คำว่า "could" ในประโยค "Could you open the door?" แสดงความหมายใด?',
        options: [
          { id: 'A', text: 'ความสามารถในอดีต' },
          { id: 'B', text: 'การขอร้องอย่างสุภาพ' },
          { id: 'C', text: 'ข้อบังคับที่ต้องทำ' },
          { id: 'D', text: 'เหตุการณ์ที่เกิดขึ้นแน่นอน' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Could you ...? ใช้เพื่อขอร้องอย่างสุภาพในปัจจุบัน',
        distractorExplanations: {
          A: 'แม้ could จะเป็นรูปอดีตของ can ได้ แต่ในประโยคคำถามนี้เป็นคำขอร้องสุภาพ',
          C: 'ข้อบังคับใช้ must',
          D: 'ความแน่นอนใช้ will/must ไม่ใช่ could',
        },
      },
      {
        promptTh: 'ข้อใดเป็นกริยาหลักที่ตามหลัง Modal ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'go, be, study' },
          { id: 'B', text: 'goes, is, studies' },
          { id: 'C', text: 'going, being, studying' },
          { id: 'D', text: 'to go, to be, to study' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'หลัง Modal ต้องเป็นกริยารูปฐาน (base form) เช่น go, be, study เท่านั้น',
        distractorExplanations: {
          B: 'เป็นรูปผัน -s ไม่ใช่รูปฐาน',
          C: 'เป็นรูป -ing ใช้หลัง Modal โดยตรงไม่ได้',
          D: 'มี to นำหน้า ใช้หลัง Modal แท้ไม่ได้',
        },
      },
      {
        promptTh: 'ประโยคใดที่ใช้คำว่า "can" ไม่ใช่ในฐานะ Modal Auxiliary?',
        options: [
          { id: 'A', text: 'I can help you.' },
          { id: 'B', text: 'Can they come tonight?' },
          { id: 'C', text: 'She bought a can of soda.' },
          { id: 'D', text: 'Birds can fly high.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C คำว่า can อยู่หลัง article a และแปลว่า "กระป๋อง" จึงเป็น Noun (N)',
        distractorExplanations: {
          A: 'can ช่วยกริยา help เป็น Modal',
          B: 'Can ช่วยกริยา come เป็น Modal',
          D: 'can ช่วยกริยา fly เป็น Modal',
        },
      },
    ],
    summary: [
      'Modal Auxiliary (can, could, will, would, may, might, shall, should, must) ตามด้วยกริยารูปฐาน (base form) เสมอ',
      'Modal ไม่เติม -s ไม่ใช้ do-support ในคำถาม/ปฏิเสธ และห้ามวางซ้อนกัน 2 ตัว',
      'หากต้องการความหมายซ้อนกัน เช่น "จะสามารถ" ให้ใช้ will be able to แทน will can',
    ],
    summaryEn: 'Modal auxiliaries take a bare infinitive base form, never inflect with -s, never use do-support, and cannot be stacked.',
    relatedLessons: ['F-M01-L04', 'F-M01-L12', 'F-M02-L02'],
    nextLessonId: 'F-M01-L06',
  }),

  // =========================================================================
  // F-M01-L06: Adjective
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L06',
    titleEn: 'Adjective: Positions and Functions',
    titleTh: 'คำคุณศัพท์: ตำแหน่งและหน้าที่การขยายคำนาม',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M01-L03'],
    objectives: [
      {
        th: 'ระบุตำแหน่งหลักของ Adjective (หน้าคำนามและหลัง Linking Verb) ได้ถูกต้อง',
        en: 'Identify the two main positions of adjectives (attributive and predicative).',
        bloom: 'recognition',
      },
      {
        th: 'แยกแยะ Adjective ออกจาก Noun Modifier (คำนามที่วางหน้าคำนาม) และ Adverb ได้',
        en: 'Distinguish adjectives from noun modifiers and adverbs.',
        bloom: 'understanding',
      },
      {
        th: 'วางตำแหน่งคำคุณศัพท์และใช้รูปไม่เติม -s กับคำนามพหูพจน์ได้ถูกต้อง',
        en: 'Place adjectives accurately without pluralizing them.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำคุณศัพท์ (Adjective, ตัวย่อ Adj) คือคำที่ใช้บอกลักษณะ คุณสมบัติ ขนาด สี หรือสภาพของคำนามหรือสรรพนาม มักวางหน้าคำนาม (Attributive: a happy child) หรือหลัง Linking Verb (Predicative: She is happy.)',
      en: 'An adjective (Adj) is a word that describes or modifies a noun or pronoun, typically appearing before a noun (attributive) or after a linking verb (predicative).',
    },
    concepts: [
      {
        headingTh: '1. สองตำแหน่งหลักของ Adjective',
        explanationTh: '• หน้าคำนาม (Attributive Position): วางระหว่าง Determiner กับ Noun เช่น a happy child, the tall building\n• หลัง Linking Verb (Predicative Position): วางหลัง be, seem, look, feel, become เพื่อขยายประธาน เช่น She is happy. / The movie looks interesting.',
        whyItMattersTh: 'ภาษาไทยวางคำขยายไว้หลังคำนาม (เด็กที่มีความสุข) แต่ภาษาอังกฤษวาง Adjective ไว้หน้าคำนาม (a happy child) การจำตำแหน่งนี้ช่วยลดการเรียงคำผิดแบบไทย',
      },
      {
        headingTh: '2. Adjective ไม่เปลี่ยนรูปเป็นพหูพจน์',
        explanationTh: 'ในภาษาอังกฤษ Adjective ไม่มีรูปพหูพจน์ ไม่ว่าคำนามที่ถูกขยายจะเป็นเอกพจน์หรือพหูพจน์ก็ตาม เช่น red apples (ไม่ใช้ reds apples)',
        whyItMattersTh: 'ป้องกันการเติม -s เกินความจำเป็นที่คำคุณศัพท์เมื่อพูดถึงสิ่งของหลายชิ้น',
      },
    ],
    rules: [
      {
        ruleTh: 'วาง Adjective หน้าคำนามที่ขยายเสมอ (Det + Adj + N) ยกเว้นหลัง Indefinite Pronoun เช่น something new',
        scopeTh: 'ใช้กับคำนามทั่วไปและนามวลีในทุกตำแหน่ง',
      },
      {
        ruleTh: 'Adjective ไม่เติม -s/-es แม้คำนามที่ตามหลังจะเป็นพหูพจน์',
        scopeTh: 'เช่น three big dogs, many beautiful flowers',
      },
      {
        ruleTh: 'หลัง Linking Verb (be, seem, feel, look, taste, smell, sound, become) ใช้ Adjective ไม่ใช้ Adverb',
        scopeTh: 'ใช้เมื่อกริยาเชื่อมบอกสภาพของประธาน',
      },
    ],
    patterns: [
      {
        formula: 'Det + Adj + N  /  NP + V (Linking) + Adj',
        symbols: [
          { symbol: 'Det', meaningTh: 'คำกำหนดนาม (a, the, my)' },
          { symbol: 'Adj', meaningTh: 'คำคุณศัพท์ขยายคำนาม' },
          { symbol: 'N', meaningTh: 'คำนามหลัก' },
        ],
        usageNoteTh: 'สามารถมี Adverb บอกระดับ (เช่น very) มาวางหน้า Adjective ได้: a very happy child',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'A happy child smiled.',
        translationTh: 'เด็กที่มีความสุขยิ้ม',
        analysisTh: 'happy เป็น Adjective วางหน้าคำนาม child (Attributive Position)',
        tokens: [
          { text: 'A', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'happy', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective หน้าคำนาม' },
          { text: 'child', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามหลัก' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
        ],
      },
      {
        level: 'easy',
        sentence: 'She is happy.',
        translationTh: 'เธอมีความสุข',
        analysisTh: 'happy วางหลัง Linking Verb is เพื่อขยายประธาน She (Predicative Position)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'happy', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Subject Complement' },
        ],
      },
      {
        level: 'medium',
        sentence: 'They bought three red apples.',
        translationTh: 'พวกเขาซื้อแอปเปิลสีแดงสามผล',
        analysisTh: 'red เป็น Adjective ขยาย apples ที่เป็นพหูพจน์ แต่ red ไม่เติม -s',
        tokens: [
          { text: 'They', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'bought', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'three', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier' },
          { text: 'red', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective (ไม่เติม -s)' },
          { text: 'apples', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามพหูพจน์' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The tall boy seems tired.',
        translationTh: 'เด็กชายตัวสูงดูเหมือนเหนื่อย',
        analysisTh: 'tall วางหน้าคำนาม boy และ tired วางหลัง Linking Verb seems',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'tall', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective หน้าคำนาม' },
          { text: 'boy', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามหลัก' },
          { text: 'seems', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'tired', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Adjective หลัง Linking Verb' },
        ],
      },
      {
        level: 'hard',
        sentence: 'I have something important.',
        translationTh: 'ฉันมีเรื่องสำคัญบางอย่าง',
        analysisTh: 'important เป็น Adjective แต่ต้องวางหลัง Indefinite Pronoun something',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'have', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'something', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Indefinite Pronoun' },
          { text: 'important', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective หลัง -thing' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Adjective หน้าคำนามและหลัง Linking Verb',
      sentence: 'The tall boy seems tired.',
      translationTh: 'เด็กชายตัวสูงดูเหมือนเหนื่อย',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det The] [Adj tall] [N boy]] [VP [V seems] [AdjP [Adj tired]]]]',
    },
    comparisons: [
      {
        structureA: 'Adjective (คำคุณศัพท์)',
        structureB: 'Noun Modifier (คำนามขยายคำนาม)',
        differenceTh: 'Adjective เช่น happy, tall มีไว้บอกคุณสมบัติและวางหลัง Linking Verb หรือขยายด้วย very ได้ (very tall) ส่วน Noun Modifier เช่น school ใน school bus ยังคงเป็น Noun และใช้ very ขยายไม่ได้',
        exampleA: 'a very tall bus',
        exampleB: 'a school bus (ไม่ใช้ a very school bus)',
      },
    ],
    exceptions: [
      {
        titleTh: 'Adjective ที่วางหลัง Indefinite Pronoun',
        detailTh: 'เมื่อขยายคำสรรพนามกลุ่ม -thing, -one, -body (เช่น something, anyone, nobody) ต้องวาง Adjective ไว้ด้านหลังเสมอ',
        example: 'Let us try something new. (ไม่ใช่ new something)',
      },
      {
        titleTh: 'Adjective ที่ใช้ได้เฉพาะหลัง Linking Verb',
        detailTh: 'คำคุณศัพท์กลุ่มขึ้นต้นด้วย a- เช่น asleep, awake, afraid, alone มักวางหลัง Linking Verb (The baby is asleep.) ไม่วางหน้าคำนามโดยตรง',
        example: 'The child is asleep. (ไม่ใช้ an asleep child)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'She has a car red.',
        corrected: 'She has a red car.',
        whyTh: 'ภาษาอังกฤษวาง Adjective ไว้หน้าคำนามที่ขยาย (red car) ไม่ใช่วางไว้ข้างหลังแบบภาษาไทย',
      },
      {
        incorrect: 'They are beautifuls flowers.',
        corrected: 'They are beautiful flowers.',
        whyTh: 'Adjective ไม่เติม -s แม้คำนามที่ขยายจะเป็นพหูพจน์',
      },
      {
        incorrect: 'He looks happily today.',
        corrected: 'He looks happy today.',
        whyTh: 'looks เป็น Linking Verb จึงตามด้วย Adjective (happy) ไม่ใช่ Adverb',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ประโยคใดวางตำแหน่ง Adjective ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'a house big' },
          { id: 'B', text: 'a big house' },
          { id: 'C', text: 'big a house' },
          { id: 'D', text: 'a bigs house' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'เรียงลำดับ Determiner + Adjective + Noun คือ a big house',
        hints: ['ลำดับที่ถูกต้องคือ Det + Adj + N'],
      },
      {
        promptTh: 'ในประโยค "The coffee tastes bitter." คำว่า "bitter" ทำหน้าที่อะไร?',
        options: [
          { id: 'A', text: 'Noun' },
          { id: 'B', text: 'Adjective' },
          { id: 'C', text: 'Adverb' },
          { id: 'D', text: 'Verb' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'bitter อยู่หลัง Linking Verb tastes เพื่อบอกลักษณะของกาแฟ จึงเป็น Adjective',
        hints: ['คำที่บอกรสชาติหลัง Linking Verb'],
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "I want to buy ____ ____." (ใช้ new และ something)',
        acceptedAnswers: ['something new'],
        explanationTh: 'Adjective (new) ต้องวางหลัง Indefinite Pronoun (something)',
        hints: ['คำลงท้ายด้วย -thing ต้องวาง Adjective ไว้ข้างหลัง'],
      },
      {
        promptTh: 'แก้คำที่ผิด: "We saw many talls trees in the forest." (พิมพ์คำที่แก้ไข)',
        acceptedAnswers: ['tall'],
        explanationTh: 'Adjective (tall) ไม่เติม -s แม้ trees จะเป็นพหูพจน์',
        hints: ['Adjective ไม่มีรูปพหูพจน์'],
      },
      {
        promptTh: 'ระบุคำคุณศัพท์ (Adjective) ในประโยค: "My sister wears a blue dress."',
        acceptedAnswers: ['blue'],
        explanationTh: 'blue บอกสีของ dress จึงเป็น Adjective (My เป็น Determiner)',
        hints: ['คำที่บอกลักษณะหรือสีของ dress'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้ Adjective ผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She is an intelligent student.' },
          { id: 'B', text: 'Those shoes are expensives.' },
          { id: 'C', text: 'The weather feels cold today.' },
          { id: 'D', text: 'We ate fresh fruit.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'expensive เป็น Adjective ไม่เติม -s',
      },
      {
        promptTh: 'ในประโยค "The young man became famous." มี Adjective กี่คำ?',
        options: [
          { id: 'A', text: '1 คำ' },
          { id: 'B', text: '2 คำ' },
          { id: 'C', text: '3 คำ' },
          { id: 'D', text: 'ไม่มีเลย' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มี 2 คำคือ young (หน้าคำนาม man) และ famous (หลัง Linking Verb became)',
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "There is ____ in the box."',
        options: [
          { id: 'A', text: 'special nothing' },
          { id: 'B', text: 'nothing special' },
          { id: 'C', text: 'a special nothing' },
          { id: 'D', text: 'nothing specially' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'วาง Adjective (special) หลัง Indefinite Pronoun (nothing)',
      },
      {
        promptTh: 'คำว่า "friendly" ในประโยค "The staff is very friendly." มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Adjective (Adj)' },
          { id: 'B', text: 'Adverb (Adv)' },
          { id: 'C', text: 'Noun (N)' },
          { id: 'D', text: 'Verb (V)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'แม้ friendly จะลงท้ายด้วย -ly แต่มาจาก Noun (friend + -ly) และใช้หลัง Linking Verb is จึงเป็น Adjective',
      },
      {
        promptTh: 'เรียงคำให้เป็นนามวลีที่ถูกต้อง: "red / two / apples"',
        type: 'sentence_reorder',
        acceptedAnswers: ['two red apples'],
        explanationTh: 'เรียงเป็น Quantifier (two) + Adjective (red) + Noun (apples)',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "Your voice sounds ____ on the phone." (clear / clearly)',
        acceptedAnswers: ['clear'],
        explanationTh: 'sounds เป็น Linking Verb จึงตามด้วย Adjective (clear)',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ Adjective ได้ถูกต้องตามหลักไวยากรณ์ทุกประการ?',
        options: [
          { id: 'A', text: 'We met two friendlys tourists.' },
          { id: 'B', text: 'He gave me an advice useful.' },
          { id: 'C', text: 'The children look excited about the trip.' },
          { id: 'D', text: 'Did you meet interesting anyone?' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'excited เป็น Adjective วางหลัง Linking Verb look ได้ถูกต้อง',
        distractorExplanations: {
          A: 'Adjective (friendly) ไม่เติม -s',
          B: 'advice นับไม่ได้ไม่ใช้ an และ useful ต้องวางหน้า advice',
          D: 'anyone ต้องมาก่อน interesting (anyone interesting)',
        },
      },
      {
        promptTh: 'ข้อใดเป็น Adjective ที่ลงท้ายด้วย -ly (ไม่ใช่ Adverb)?',
        options: [
          { id: 'A', text: 'quickly' },
          { id: 'B', text: 'carefully' },
          { id: 'C', text: 'lovely' },
          { id: 'D', text: 'slowly' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'lovely (น่ารัก) มาจาก Noun (love + -ly) เป็น Adjective ส่วนคำอื่นมาจาก Adj + -ly เป็น Adverb',
        distractorExplanations: {
          A: 'quickly เป็น Adverb ขยายกริยา',
          B: 'carefully เป็น Adverb ขยายกริยา',
          D: 'slowly เป็น Adverb ขยายกริยา',
        },
      },
      {
        promptTh: 'คำว่า "asleep" มักใช้ในตำแหน่งใด?',
        options: [
          { id: 'A', text: 'หน้าคำนามเท่านั้น เช่น an asleep baby' },
          { id: 'B', text: 'หลัง Linking Verb เช่น The baby is asleep.' },
          { id: 'C', text: 'หน้ากริยาหลักเพื่อบอกความถี่' },
          { id: 'D', text: 'หลังคำบุพบทโดยไม่มีคำนาม' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Adjective กลุ่มขึ้นต้นด้วย a- (asleep, awake, alone) ใช้หลัง Linking Verb',
        distractorExplanations: {
          A: 'ไม่ใช้ asleep หน้าคำนามโดยตรง (มักใช้ sleeping แทน)',
          C: 'asleep เป็น Adjective ไม่ใช่ Adverb บอกความถี่',
          D: 'ไม่ใช่วิธีใช้ของ Adjective กลุ่มนี้',
        },
      },
      {
        promptTh: 'ในประโยค "The cold wind blew hard." คำว่า "cold" และ "hard" มีชนิดคำตามลำดับอย่างไร?',
        options: [
          { id: 'A', text: 'Adj, Adj' },
          { id: 'B', text: 'Adv, Adj' },
          { id: 'C', text: 'Adj, Adv' },
          { id: 'D', text: 'Adv, Adv' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'cold ขยายคำนาม wind จึงเป็น Adj ส่วน hard ขยายกริยา blew จึงเป็น Adv',
        distractorExplanations: {
          A: 'hard ขยายกริยา blew ไม่ได้ขยายคำนาม',
          B: 'cold ขยายคำนาม wind จึงเป็น Adj',
          D: 'cold เป็น Adj ไม่ใช่ Adv',
        },
      },
      {
        promptTh: 'ข้อใดใช้ตำแหน่ง Adjective ขยาย Indefinite Pronoun ถูกต้อง?',
        options: [
          { id: 'A', text: 'I heard strange something.' },
          { id: 'B', text: 'Is there anything wrong?' },
          { id: 'C', text: 'Nobody famous came to the event? (ผิดโครงสร้าง)' },
          { id: 'D', text: 'Everyone happy was smiling.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'anything wrong วาง Adjective (wrong) หลัง anything ถูกต้อง',
        distractorExplanations: {
          A: 'ต้องเป็น something strange',
          C: 'ประโยคบอกเล่าไม่ควรใช้เครื่องหมายคำถาม',
          D: 'แม้ placement หลัง everyone ได้ในบางบริบท แต่ข้อ B เป็นมาตรฐานชัดเจนที่สุด',
        },
      },
      {
        promptTh: 'หากต้องการพูดว่า "ซุปร้อน ๆ สองชาม" ข้อใดถูกต้อง?',
        options: [
          { id: 'A', text: 'two hots bowls of soup' },
          { id: 'B', text: 'two bowls of soup hot' },
          { id: 'C', text: 'two hot bowls of soup' },
          { id: 'D', text: 'two bowls hot of soup' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'วาง Adjective hot หน้าคำนามโดยไม่เติม -s',
        distractorExplanations: {
          A: 'Adjective ไม่เติม -s',
          B: 'ไม่วาง Adjective ไว้หลังคำนามในโครงสร้างปกติ',
          D: 'แทรก Adjective ระหว่าง noun และ of ไม่ได้',
        },
      },
    ],
    summary: [
      'Adjective ขยายคำนามและสรรพนาม โดยวางหน้าคำนาม (Det + Adj + N) หรือหลัง Linking Verb (She is happy.)',
      'Adjective ไม่เปลี่ยนรูปเป็นพหูพจน์ (ไม่เติม -s)',
      'เมื่อขยาย Indefinite Pronoun (-thing, -one, -body) ให้วาง Adjective ไว้ข้างหลัง เช่น something new',
    ],
    summaryEn: 'Adjectives modify nouns/pronouns before nouns or after linking verbs, never take plural -s, and follow -thing/-one/-body pronouns.',
    relatedLessons: ['F-M01-L01', 'F-M01-L03', 'F-M01-L07'],
    nextLessonId: 'F-M01-L07',
  }),

  // =========================================================================
  // F-M01-L07: Adverb
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L07',
    titleEn: 'Adverb: Types, Functions, and Placement',
    titleTh: 'คำกริยาวิเศษณ์: ประเภท หน้าที่ และตำแหน่งการวาง',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L03', 'F-M01-L06'],
    objectives: [
      {
        th: 'จำแนก Adverb 5 ประเภทหลัก (Time, Place, Manner, Frequency, Degree) ได้ถูกต้อง',
        en: 'Classify adverbs into time, place, manner, frequency, and degree.',
        bloom: 'recognition',
      },
      {
        th: 'ระบุได้ว่า Adverb ขยายคำชนิดใดในประโยค (Verb, Adjective, Adverb อื่น หรือทั้งประโยค)',
        en: 'Identify what an adverb modifies (verb, adjective, another adverb, or whole clause).',
        bloom: 'understanding',
      },
      {
        th: 'วางตำแหน่ง Adverb โดยเฉพาะ Adverb of Frequency และแยกแยะรูปที่ไม่ลงท้ายด้วย -ly (เช่น fast, well) ได้',
        en: 'Place adverbs accurately and distinguish irregular adverbs like fast and well.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำกริยาวิเศษณ์ (Adverb, ตัวย่อ Adv) คือคำที่ใช้ขยายกริยา (run fast), คำคุณศัพท์ (very happy), กริยาวิเศษณ์อื่น (extremely quickly) หรือทั้งประโยค เพื่อบอกเวลา สถานที่ ลักษณะอาการ ความถี่ หรือระดับความเข้มข้น',
      en: 'An adverb (Adv) is a word that modifies a verb, an adjective, another adverb, or a whole sentence, expressing time, place, manner, frequency, or degree.',
    },
    concepts: [
      {
        headingTh: '1. Adverb 5 ประเภทหลัก',
        explanationTh: '• Time (เวลา): yesterday, now, soon, today\n• Place (สถานที่): here, there, outside, everywhere\n• Manner (ลักษณะอาการ): quickly, carefully, fast, well\n• Frequency (ความถี่): always, often, sometimes, never\n• Degree (ระดับ): very, extremely, quite, too',
        whyItMattersTh: 'Adverb ไม่ได้มีแค่คำที่ลงท้ายด้วย -ly เท่านั้น คำอย่าง very, often, yesterday, here, fast ก็เป็น Adverb เช่นกัน',
      },
      {
        headingTh: '2. ตำแหน่งมาตรฐานของ Adverb',
        explanationTh: '• Adverb of Degree (เช่น very, quite) วางหน้า Adj หรือ Adv ที่ขยาย (very tall)\n• Adverb of Frequency (เช่น always, often, never) วาง "หน้ากริยาหลัก" (She often reads.) แต่ "หลังกริยา be" (She is always late.)\n• Adverb of Manner/Place/Time มักวางท้ายประโยคหรือหลังกริยา/กรรม (He drove carefully yesterday.)',
        whyItMattersTh: 'การวาง Adverb of Frequency ผิดตำแหน่ง (เช่น She reads often เป็นเรื่องรอง แต่ She always is late ผิด) เป็นจุดที่มักเสียคะแนนในการเขียน',
      },
    ],
    rules: [
      {
        ruleTh: 'วาง Adverb of Frequency (always, usually, often, sometimes, never) หน้ากริยาหลัก แต่หลังกริยา be และหลังกริยาช่วยตัวแรก',
        scopeTh: 'เช่น He never lies. / He is never late. / He has never lied.',
      },
      {
        ruleTh: 'ใช้ Adverb (ไม่ใช่ Adjective) ขยาย Action Verb เช่น She sings well. (ไม่ใช้ She sings good.)',
        scopeTh: 'ระวังคำกริยาวิเศษณ์ที่ไม่เติม -ly เช่น fast, hard, late, early, well',
      },
      {
        ruleTh: 'Adverb of Degree (very, extremely, too) วางหน้า Adjective หรือ Adverb ที่ต้องการขยายเสมอ',
        scopeTh: 'เช่น very fast, extremely happy',
      },
    ],
    patterns: [
      {
        formula: 'NP + (Adv-Freq) + V + (Adv-Manner) + (Adv-Time)',
        symbols: [
          { symbol: 'Adv-Freq', meaningTh: 'Adverb บอกความถี่ (วางหน้า V หลัก)' },
          { symbol: 'Adv-Manner', meaningTh: 'Adverb บอกลักษณะอาการ' },
          { symbol: 'Adv-Time', meaningTh: 'Adverb บอกเวลา' },
        ],
        usageNoteTh: 'เมื่อมี Adverb ท้ายประโยคหลายตัว นิยมเรียงตามลำดับ Manner → Place → Time',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'She runs fast.',
        translationTh: 'เธอวิ่งเร็ว',
        analysisTh: 'fast ขยายกริยา runs (Manner) โดยไม่เติม -ly (ไม่มีคำว่า fastly)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'runs', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'fast', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb of Manner (รูปไม่เติม -ly)' },
        ],
      },
      {
        level: 'easy',
        sentence: 'We met yesterday.',
        translationTh: 'พวกเราพบกันเมื่อวานนี้',
        analysisTh: 'yesterday เป็น Adverb of Time วางท้ายประโยคเพื่อบอกเวลา',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'met', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'yesterday', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb of Time' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He often studies here.',
        translationTh: 'เขามักจะอ่านหนังสือที่นี่',
        analysisTh: 'often (Frequency) วางหน้ากริยาหลัก studies และ here (Place) วางท้ายประโยค',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'often', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb of Frequency' },
          { text: 'studies', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'here', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb of Place' },
        ],
      },
      {
        level: 'medium',
        sentence: 'The test was very easy.',
        translationTh: 'ข้อสอบง่ายมาก',
        analysisTh: 'very เป็น Adverb of Degree ขยายคำคุณศัพท์ easy',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'test', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'was', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'very', wordClass: 'Adv', phraseCategory: 'AdjP', grammaticalFunction: 'M', noteTh: 'Adverb of Degree' },
          { text: 'easy', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Adjective' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She spoke extremely clearly.',
        translationTh: 'เธอพูดอย่างชัดเจนมาก',
        analysisTh: 'extremely (Degree) ขยาย Adverb clearly (Manner) ซึ่งขยายกริยา spoke อีกที',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'spoke', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'extremely', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'M', noteTh: 'Adverb of Degree ขยาย clearly' },
          { text: 'clearly', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb of Manner ขยาย spoke' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Adverb of Degree ขยาย Adverb of Manner',
      sentence: 'She spoke extremely clearly.',
      translationTh: 'เธอพูดอย่างชัดเจนมาก',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [V spoke] [AdvP [Adv extremely] [Adv clearly]]]]',
    },
    comparisons: [
      {
        structureA: 'Adjective (good, fast, hard)',
        structureB: 'Adverb (well, fast, hard)',
        differenceTh: 'good (Adj) คู่กับ well (Adv) ส่วน fast และ hard ใช้รูปเดียวกันทั้ง Adj และ Adv; คำว่า hardly แปลว่า "แทบจะไม่" ไม่ได้แปลว่า "อย่างหนัก"',
        exampleA: 'He is a good driver. / That is a fast car.',
        exampleB: 'He drives well. / He drives fast.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำที่ลงท้ายด้วย -ly แต่มีความหมายเปลี่ยนไป',
        detailTh: 'hard (อย่างหนัก) vs hardly (แทบจะไม่) และ late (สาย) vs lately (เมื่อเร็ว ๆ นี้) เป็นคนละคำกัน แม้ลงท้ายด้วย -ly เหมือนกัน',
        example: 'She works hard every day. / She hardly sleeps.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'He speaks English very good.',
        corrected: 'He speaks English very well.',
        whyTh: 'good เป็น Adjective ใช้ขยายคำนาม ไม่ใช้ขยายกริยา speaks ต้องใช้ Adverb คือ well',
      },
      {
        incorrect: 'They always are on time.',
        corrected: 'They are always on time.',
        whyTh: 'Adverb of Frequency (always) ต้องวางหลังกริยา be ไม่ใช่หน้ากริยา be',
      },
      {
        incorrect: 'The rabbit ran fastly.',
        corrected: 'The rabbit ran fast.',
        whyTh: 'ไม่มีคำว่า fastly ในภาษาอังกฤษมาตรฐาน คำว่า fast เป็นได้ทั้ง Adjective และ Adverb',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำว่า "often" ในประโยค "We often visit our grandparents." เป็น Adverb ประเภทใด?',
        options: [
          { id: 'A', text: 'Adverb of Manner' },
          { id: 'B', text: 'Adverb of Frequency' },
          { id: 'C', text: 'Adverb of Place' },
          { id: 'D', text: 'Adverb of Degree' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'often แปลว่า "บ่อย ๆ" บอกความถี่ จึงเป็น Adverb of Frequency',
        hints: ['บ่อย ๆ สม่ำเสมอ เป็นการบอกความถี่'],
      },
      {
        promptTh: 'เลือกประโยคที่วางตำแหน่ง "never" ถูกต้อง',
        options: [
          { id: 'A', text: 'She never is late.' },
          { id: 'B', text: 'She is never late.' },
          { id: 'C', text: 'Never she is late.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'วาง Adverb of Frequency หลังกริยา be (is never)',
        hints: ['วางหลัง verb to be'],
      },
      {
        promptTh: 'เติม Adverb ที่เหมาะสม: "He plays the guitar very ____." (good / well)',
        acceptedAnswers: ['well'],
        explanationTh: 'ขยายกริยา plays ต้องใช้ Adverb คือ well',
        hints: ['รูป Adverb ของ good คืออะไร?'],
      },
      {
        promptTh: 'ในประโยค "The box is too heavy." คำว่า "too" ขยายคำใด?',
        acceptedAnswers: ['heavy'],
        explanationTh: 'too เป็น Adverb of Degree ขยาย Adjective heavy (หนักเกินไป)',
        hints: ['Adverb of Degree วางหน้าคำที่มันขยาย'],
      },
      {
        promptTh: 'ระบุ Adverb of Place ในประโยค: "Please wait outside."',
        acceptedAnswers: ['outside'],
        explanationTh: 'outside บอกสถานที่ว่าให้รอข้างนอก จึงเป็น Adverb of Place',
        hints: ['คำที่บอกสถานที่ในประโยคนี้'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดเป็น Adverb of Degree ทั้งหมด?',
        options: [
          { id: 'A', text: 'very, quite, extremely' },
          { id: 'B', text: 'always, never, sometimes' },
          { id: 'C', text: 'here, there, upstairs' },
          { id: 'D', text: 'yesterday, tomorrow, soon' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'very, quite, extremely ใช้บอกระดับความมากน้อยของ Adj หรือ Adv',
      },
      {
        promptTh: 'ประโยคใดใช้ Adverb ผิด?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She danced gracefully.' },
          { id: 'B', text: 'He ran fastly to catch the bus.' },
          { id: 'C', text: 'They arrived yesterday.' },
          { id: 'D', text: 'We usually eat dinner at seven.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ไม่มีคำว่า fastly ต้องใช้ fast',
      },
      {
        promptTh: 'คำว่า "hardly" ในประโยค "I can hardly hear you." แปลว่าอะไร?',
        options: [
          { id: 'A', text: 'อย่างหนัก' },
          { id: 'B', text: 'แทบจะไม่' },
          { id: 'C', text: 'อย่างรวดเร็ว' },
          { id: 'D', text: 'อย่างสม่ำเสมอ' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'hardly เป็น Adverb เชิงปฏิเสธ แปลว่า "แทบจะไม่"',
      },
      {
        promptTh: 'เปลี่ยน Adjective ในวงเล็บเป็น Adverb: "The nurse spoke ____ (gentle) to the patient."',
        acceptedAnswers: ['gently'],
        explanationTh: 'gentle เปลี่ยน -le เป็น -ly ได้ gently เพื่อขยายกริยา spoke',
      },
      {
        promptTh: 'ในประโยค "She always finishes her work early." มี Adverb กี่คำ?',
        options: [
          { id: 'A', text: '1 คำ' },
          { id: 'B', text: '2 คำ' },
          { id: 'C', text: '3 คำ' },
          { id: 'D', text: 'ไม่มีเลย' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มี 2 คำคือ always (Frequency) และ early (Time)',
      },
      {
        promptTh: 'วางคำว่า "often" ในประโยค "They go to the beach." ให้ถูกต้อง (พิมพ์ทั้งประโยค)',
        type: 'sentence_reorder',
        acceptedAnswers: ['They often go to the beach.', 'They often go to the beach'],
        explanationTh: 'วาง often หน้ากริยาหลัก go',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้ Adverb ขยายกริยาได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Our team played very good today.' },
          { id: 'B', text: 'She writes neat and fast.' },
          { id: 'C', text: 'He answered every question carefully.' },
          { id: 'D', text: 'They worked hardly all night.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'carefully เป็น Adverb of Manner ขยายกริยา answered ได้ถูกต้อง',
        distractorExplanations: {
          A: 'ต้องใช้ well แทน good เพื่อขยาย played',
          B: 'neat เป็น Adj ต้องใช้ neatly',
          D: 'hardly แปลว่าแทบจะไม่ หากจะสื่อว่าทำงานหนักต้องใช้ hard',
        },
      },
      {
        promptTh: 'ข้อใดวางตำแหน่ง Adverb of Frequency ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'My teacher always is helpful.' },
          { id: 'B', text: 'We have been never to Japan.' },
          { id: 'C', text: 'He usually drinks coffee in the morning.' },
          { id: 'D', text: 'She goes sometimes to the library.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'usually วางหน้ากริยาหลัก drinks ถูกต้อง',
        distractorExplanations: {
          A: 'ต้องวางหลัง be เป็น is always',
          B: 'ต้องวางหลังกริยาช่วยตัวแรก เป็น have never been',
          D: 'ควรวางหน้ากริยาหลัก เป็น sometimes goes',
        },
      },
      {
        promptTh: 'ในประโยค "The movie was surprisingly good." คำว่า "surprisingly" ขยายคำใด?',
        options: [
          { id: 'A', text: 'movie' },
          { id: 'B', text: 'was' },
          { id: 'C', text: 'good' },
          { id: 'D', text: 'The' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'surprisingly (Adverb) วางหน้าและขยาย Adjective good (ดีอย่างน่าประหลาดใจ)',
        distractorExplanations: {
          A: 'movie เป็นคำนาม ขยายด้วย Adverb ไม่ได้',
          B: 'ไม่ได้ขยาย linking verb was โดยตรง แต่ขยายระดับของ good',
          D: 'The เป็น Determiner',
        },
      },
      {
        promptTh: 'ข้อใดมีคำที่ทำหน้าที่เป็น Adverb แม้ไม่ได้ลงท้ายด้วย -ly?',
        options: [
          { id: 'A', text: 'This is a fast train.' },
          { id: 'B', text: 'She is a friendly neighbor.' },
          { id: 'C', text: 'Please come here immediately.' },
          { id: 'D', text: 'He gave a hard test.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'here เป็น Adverb of Place ที่ไม่ได้ลงท้ายด้วย -ly',
        distractorExplanations: {
          A: 'fast ขยายคำนาม train จึงเป็น Adjective',
          B: 'friendly เป็น Adjective',
          D: 'hard ขยายคำนาม test จึงเป็น Adjective',
        },
      },
      {
        promptTh: 'ข้อใดจับคู่ประเภทของ Adverb กับตัวอย่างได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Degree: yesterday, soon' },
          { id: 'B', text: 'Frequency: always, rarely' },
          { id: 'C', text: 'Place: very, extremely' },
          { id: 'D', text: 'Manner: outside, upstairs' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'always และ rarely บอกความถี่ จึงเป็น Adverb of Frequency',
        distractorExplanations: {
          A: 'yesterday, soon เป็น Adverb of Time',
          C: 'very, extremely เป็น Adverb of Degree',
          D: 'outside, upstairs เป็น Adverb of Place',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ "late" และ "lately" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Why did you arrive lately today?' },
          { id: 'B', text: 'I haven’t seen him late.' },
          { id: 'C', text: 'Have you been busy lately?' },
          { id: 'D', text: 'The bus is lately again.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'lately แปลว่า "เมื่อเร็ว ๆ นี้" ใช้กับ Present Perfect ได้ถูกต้อง',
        distractorExplanations: {
          A: 'มาสายต้องใช้ late ไม่ใช่ lately',
          B: 'ต้องใช้ lately (เมื่อเร็ว ๆ นี้)',
          D: 'รถบัสมาสายต้องใช้ late',
        },
      },
    ],
    summary: [
      'Adverb แบ่งเป็น Time, Place, Manner, Frequency และ Degree โดยไม่จำเป็นต้องลงท้ายด้วย -ly เสมอไป',
      'Adverb of Frequency (always, often, never) วางหน้ากริยาหลัก แต่หลังกริยา be และกริยาช่วยตัวแรก',
      'ใช้ well (Adv) ขยาย Action Verb และจำว่า fast/hard ใช้รูปเดิมได้ทั้ง Adj และ Adv',
    ],
    summaryEn: 'Adverbs express time, place, manner, frequency, or degree; frequency adverbs precede main verbs but follow be, and irregular forms like fast and well must be used carefully.',
    relatedLessons: ['F-M01-L03', 'F-M01-L06', 'F-M01-L12'],
    nextLessonId: 'F-M01-L08',
  }),

  // =========================================================================
  // F-M01-L08: Determiner
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L08',
    titleEn: 'Determiner: Articles, Demonstratives, Possessives, and Quantifiers',
    titleTh: 'คำกำหนดนาม (Determiner)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M01-L02'],
    objectives: [
      {
        th: 'จำแนก Determiner 4 กลุ่มหลัก (Articles, Demonstratives, Possessives, Quantifiers) ได้ถูกต้อง',
        en: 'Identify articles, demonstratives, possessives, and quantifiers as determiners.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจความแตกต่างระหว่าง Determiner (วางหน้านาม) กับ Pronoun (ยืนเดี่ยว) และ Adjective (บอกลักษณะ)',
        en: 'Distinguish determiners from pronouns and adjectives.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้ Determiner ให้สอดคล้องกับคำนามนับได้เอกพจน์ พหูพจน์ และคำนามนับไม่ได้',
        en: 'Select determiners matching singular countable, plural countable, and uncountable nouns.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำกำหนดนาม (Determiner, ตัวย่อ Det) คือคำที่วางไว้หน้าคำนามหรือนามวลี (NP) เพื่อระบุความชี้เฉพาะ ความเป็นเจ้าของ ระยะใกล้-ไกล หรือปริมาณ ได้แก่ Articles (a, an, the), Demonstratives (this, that, these, those), Possessives (my, your, his, her, our, their) และ Quantifiers (some, any, many, much, three)',
      en: 'A determiner (Det) is a word placed at the start of a noun phrase to specify definiteness, possession, proximity, or quantity, including articles, demonstratives, possessives, and quantifiers.',
    },
    concepts: [
      {
        headingTh: '1. Determiner 4 กลุ่มหลัก',
        explanationTh: '• Articles: a, an (ไม่ชี้เฉพาะ ใช้นำหน้านามนับได้เอกพจน์), the (ชี้เฉพาะ ใช้ได้กับนามทุกชนิด)\n• Demonstratives: this, that (เอกพจน์/นับไม่ได้), these, those (พหูพจน์)\n• Possessives: my, your, his, her, its, our, their (ต้องมีคำนามตามหลังเสมอ)\n• Quantifiers: some, any, many (พหูพจน์), much (นับไม่ได้), a few, a little, each, every, ตัวเลข',
        whyItMattersTh: 'คำนามนับได้เอกพจน์ในภาษาอังกฤษ (เช่น book, student) แทบไม่สามารถอยู่ลอย ๆ ได้ ต้องมี Determiner นำหน้าเสมอ เช่น a book หรือ my book',
      },
      {
        headingTh: '2. ข้อห้าม: ไม่วาง Central Determiners ซ้อนกัน',
        explanationTh: 'ไม่สามารถวาง Article, Demonstrative และ Possessive ซ้อนกันหน้าคำนามเดียวกันได้ เช่น ไม่พูดว่า "the my book" หรือ "a this pen"',
        whyItMattersTh: 'ช่วยป้องกันโครงสร้างนามวลีผิดแบบที่ผู้เรียนมักแปลตรงตัวจากภาษาไทยหรือภาษาอื่น',
      },
    ],
    rules: [
      {
        ruleTh: 'คำนามนับได้เอกพจน์ (Singular Countable Noun) ต้องมี Determiner นำหน้าเสมอ เช่น I have a dog. (ไม่ใช้ I have dog.)',
        scopeTh: 'ใช้กับคำนามนับได้เอกพจน์ทั่วไปในประโยค',
      },
      {
        ruleTh: 'ใช้ a นำหน้าเสียงพยัญชนะ (a book, a university) และใช้ an นำหน้าเสียงสระ (an apple, an hour)',
        scopeTh: 'ยึด "เสียง" ที่ขึ้นต้นคำถัดไป ไม่ใช่ตัวอักษร',
      },
      {
        ruleTh: 'ใช้ many/few กับนามนับได้พหูพจน์ และใช้ much/little กับนามนับไม่ได้ ส่วน some/any/a lot of ใช้ได้ทั้งคู่',
        scopeTh: 'ใช้กับการระบุปริมาณ (Quantifiers)',
      },
    ],
    patterns: [
      {
        formula: 'Det + (Adj) + N',
        symbols: [
          { symbol: 'Det', meaningTh: 'Article / Demonstrative / Possessive / Quantifier' },
          { symbol: 'Adj', meaningTh: 'คำคุณศัพท์ (ถ้ามี)' },
          { symbol: 'N', meaningTh: 'คำนามหลัก' },
        ],
        usageNoteTh: 'Determiner จะอยู่หน้าสุดของนามวลีเสมอ นำหน้าทั้ง Adjective และ Noun Modifier',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'The dog chased a cat.',
        translationTh: 'สุนัขตัวนั้นไล่แมวตัวหนึ่ง',
        analysisTh: 'The เป็น Definite Article (ชี้เฉพาะ) และ a เป็น Indefinite Article (ไม่ชี้เฉพาะ)',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Definite Article' },
          { text: 'dog', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามเอกพจน์' },
          { text: 'chased', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Indefinite Article' },
          { text: 'cat', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'easy',
        sentence: 'My friend has some water.',
        translationTh: 'เพื่อนของฉันมีน้ำอยู่บ้าง',
        analysisTh: 'My เป็น Possessive Determiner และ some เป็น Quantifier หน้าคำนามนับไม่ได้ water',
        tokens: [
          { text: 'My', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive Determiner' },
          { text: 'friend', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามเอกพจน์' },
          { text: 'has', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'some', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier' },
          { text: 'water', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนามนับไม่ได้' },
        ],
      },
      {
        level: 'medium',
        sentence: 'These old books belong to her.',
        translationTh: 'หนังสือเก่าเหล่านี้เป็นของเธอ',
        analysisTh: 'These เป็น Demonstrative Determiner ใช้กับนามพหูพจน์ books และวางหน้า Adjective old',
        tokens: [
          { text: 'These', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Demonstrative Determiner' },
          { text: 'old', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'books', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามพหูพจน์' },
          { text: 'belong', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition' },
          { text: 'her', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Object Pronoun' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She waited an hour.',
        translationTh: 'เธอรอเป็นเวลาหนึ่งชั่วโมง',
        analysisTh: 'ใช้ an หน้า hour เพราะ h ไม่ออกเสียง จึงขึ้นต้นด้วยเสียงสระ /aʊ/',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'waited', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'an', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Article หน้าเสียงสระ' },
          { text: 'hour', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'คำนามเอกพจน์' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Many students need much patience.',
        translationTh: 'นักเรียนจำนวนมากต้องการความอดทนอย่างมาก',
        analysisTh: 'Many ใช้กับนามนับได้พหูพจน์ (students) ส่วน much ใช้กับนามนับไม่ได้ (patience)',
        tokens: [
          { text: 'Many', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier (นับได้พหูพจน์)' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามพหูพจน์' },
          { text: 'need', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'much', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Quantifier (นับไม่ได้)' },
          { text: 'patience', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Abstract Uncountable Noun' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างนามวลีที่มี Determiner วางหน้า Adjective และ Noun',
      sentence: 'These old books disappeared.',
      translationTh: 'หนังสือเก่าเหล่านี้หายไป',
      mode: 'simplified',
      bracketNotation: '[S [NP [Det These] [Adj old] [N books]] [VP [V disappeared]]]',
    },
    comparisons: [
      {
        structureA: 'Determiner (วางหน้าคำนาม)',
        structureB: 'Pronoun (ยืนเดี่ยวแทนคำนาม)',
        differenceTh: 'คำอย่าง this, that, some, many เมื่อมีคำนามตามหลังจะทำหน้าที่เป็น Determiner แต่เมื่อยืนเดี่ยวโดยไม่มีคำนามตามหลังจะเป็น Pronoun',
        exampleA: 'This book is mine. (This = Det)',
        exampleB: 'This is mine. (This = Pron)',
      },
    ],
    exceptions: [
      {
        titleTh: 'a university vs an hour (ยึดเสียงอ่านเป็นหลัก)',
        detailTh: 'แม้ university จะขึ้นต้นด้วยตัว u แต่เสียงอ่านขึ้นต้นด้วย /j/ (เสียงพยัญชนะ y) จึงใช้ a university ส่วน hour ขึ้นต้นด้วย h ที่ไม่ออกเสียง จึงใช้ an hour',
        example: 'a European city / an honest person',
      },
    ],
    commonErrors: [
      {
        incorrect: 'The my phone is on the table.',
        corrected: 'My phone is on the table.',
        whyTh: 'ห้ามวาง Article (the) และ Possessive Determiner (my) ซ้อนกันหน้าคำนามเดียวกัน',
      },
      {
        incorrect: 'He bought a umbrella.',
        corrected: 'He bought an umbrella.',
        whyTh: 'umbrella ออกเสียงขึ้นต้นด้วยเสียงสระ /ʌ/ จึงต้องใช้ an ไม่ใช่ a',
      },
      {
        incorrect: 'There are much cars on the road.',
        corrected: 'There are many cars on the road.',
        whyTh: 'cars เป็นคำนามนับได้พหูพจน์ ต้องใช้ many ไม่ใช่ much',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เลือก Article ที่ถูกต้อง: "She is ____ honest girl."',
        options: [
          { id: 'A', text: 'a' },
          { id: 'B', text: 'an' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'honest ไม่ออกเสียง h จึงขึ้นต้นด้วยเสียงสระ /ɒ/ ใช้ an',
        hints: ['ลองออกเสียงคำว่า honest ดูว่าขึ้นต้นด้วยเสียงสระหรือพยัญชนะ'],
      },
      {
        promptTh: 'ข้อใดใช้ Quantifier ถูกต้องกับคำนามนับไม่ได้ "sugar"?',
        options: [
          { id: 'A', text: 'many sugar' },
          { id: 'B', text: 'a few sugar' },
          { id: 'C', text: 'a little sugar' },
          { id: 'D', text: 'these sugar' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'a little ใช้กับคำนามนับไม่ได้ (sugar) ส่วน many, a few, these ใช้กับนับได้พหูพจน์',
        hints: ['sugar เป็นนามนับไม่ได้'],
      },
      {
        promptTh: 'คำว่า "their" ในประโยค "Their classroom is clean." มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Determiner (Det)' },
          { id: 'B', text: 'Pronoun (Pron)' },
          { id: 'C', text: 'Adjective (Adj)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'their เป็น Possessive Determiner ที่วางหน้าคำนาม classroom',
        hints: ['their แสดงความเป็นเจ้าของและมีคำนามตามหลัง'],
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "____ books on the shelf are mine." (This / These)',
        acceptedAnswers: ['These', 'these'],
        explanationTh: 'books เป็นพหูพจน์ จึงใช้ These',
        hints: ['สังเกตว่า books เติม -s เป็นพหูพจน์'],
      },
      {
        promptTh: 'แก้ประโยคที่ผิด: "I want to be teacher." (เติม Determiner ที่หายไปหน้า teacher)',
        acceptedAnswers: ['a teacher'],
        explanationTh: 'teacher เป็นคำนามนับได้เอกพจน์ ต้องมี Determiner นำหน้าเป็น a teacher',
        hints: ['คำนามนับได้เอกพจน์อยู่ลอย ๆ ไม่ได้ ต้องมี a/an นำหน้า'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้ a / an ผิด?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'a university' },
          { id: 'B', text: 'an hour' },
          { id: 'C', text: 'a honest man' },
          { id: 'D', text: 'an orange' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'honest ขึ้นต้นด้วยเสียงสระ จึงต้องใช้ an honest man',
      },
      {
        promptTh: 'ประโยคใดใช้ Determiner ถูกต้อง?',
        options: [
          { id: 'A', text: 'This my bag is heavy.' },
          { id: 'B', text: 'That bag is heavy.' },
          { id: 'C', text: 'A this bag is heavy.' },
          { id: 'D', text: 'Mine bag is heavy.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใช้ Determiner ตัวเดียวคือ That นำหน้า bag ได้ถูกต้อง',
      },
      {
        promptTh: 'เติม Quantifier ที่ถูกต้อง: "How ____ money do you have?" (many / much)',
        acceptedAnswers: ['much'],
        explanationTh: 'money เป็นคำนามนับไม่ได้ จึงใช้ much',
      },
      {
        promptTh: 'ในประโยค "Every student brought a pen." มี Determiner กี่คำ?',
        options: [
          { id: 'A', text: '1 คำ' },
          { id: 'B', text: '2 คำ' },
          { id: 'C', text: '3 คำ' },
          { id: 'D', text: 'ไม่มีเลย' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'มี 2 คำคือ Every (หน้า student) และ a (หน้า pen)',
      },
      {
        promptTh: 'ประโยคใดใช้ "some" เป็น Determiner?',
        options: [
          { id: 'A', text: 'I have some.' },
          { id: 'B', text: 'Some of them left.' },
          { id: 'C', text: 'She drank some milk.' },
          { id: 'D', text: 'Give me some!' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'some อยู่หน้าคำนาม milk จึงเป็น Determiner',
      },
      {
        promptTh: 'เรียงคำในนามวลีให้ถูกต้อง: "new / my / bicycle"',
        type: 'sentence_reorder',
        acceptedAnswers: ['my new bicycle'],
        explanationTh: 'วาง Determiner (my) หน้า Adjective (new) และ Noun (bicycle)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้ Article (a/an/the) ได้ถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'an university, a hour' },
          { id: 'B', text: 'a university, an hour' },
          { id: 'C', text: 'an uniform, a honest boy' },
          { id: 'D', text: 'a umbrella, an European' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'university ออกเสียง /j/ (พยัญชนะ) ใช้ a และ hour ไม่ออกเสียง h (เสียงสระ) ใช้ an',
        distractorExplanations: {
          A: 'สลับกันทั้งคู่',
          C: 'uniform ออกเสียง /j/ ต้องใช้ a; honest ออกเสียงสระต้องใช้ an',
          D: 'umbrella ออกเสียงสระใช้ an; European ออกเสียง /j/ ใช้ a',
        },
      },
      {
        promptTh: 'ข้อใดวาง Determiner ซ้อนกันอย่างผิดหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'all the students' },
          { id: 'B', text: 'the her notebook' },
          { id: 'C', text: 'my two sisters' },
          { id: 'D', text: 'three red pens' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'the (Article) และ her (Possessive) เป็น Central Determiner ทั้งคู่ จึงวางซ้อนกันไม่ได้',
        distractorExplanations: {
          A: 'all เป็น Predeterminer วางหน้า the ได้',
          C: 'my วางหน้าตัวเลข two (Postdeterminer) ได้',
          D: 'three วางหน้า Adjective red ได้',
        },
      },
      {
        promptTh: 'ข้อใดใช้ Quantifier สอดคล้องกับชนิดของคำนาม?',
        options: [
          { id: 'A', text: 'We have many homework tonight.' },
          { id: 'B', text: 'She bought much apples at the market.' },
          { id: 'C', text: 'There are a few chairs in the room.' },
          { id: 'D', text: 'He drank a few water.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'a few ใช้กับคำนามนับได้พหูพจน์ (chairs) ถูกต้อง',
        distractorExplanations: {
          A: 'homework เป็นนามนับไม่ได้ ต้องใช้ much ไม่ใช่ many',
          B: 'apples เป็นนามนับได้พหูพจน์ ต้องใช้ many',
          D: 'water เป็นนามนับไม่ได้ ต้องใช้ a little',
        },
      },
      {
        promptTh: 'ประโยคใดมีคำว่า "those" ทำหน้าที่เป็น Determiner?',
        options: [
          { id: 'A', text: 'Those are delicious.' },
          { id: 'B', text: 'I prefer those.' },
          { id: 'C', text: 'Those mangoes are sweet.' },
          { id: 'D', text: 'Look at those!' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Those วางหน้าคำนาม mangoes เพื่อกำหนดนามวลี จึงเป็น Determiner',
        distractorExplanations: {
          A: 'Those ยืนเดี่ยวเป็น Pronoun',
          B: 'those ยืนเดี่ยวเป็น Pronoun',
          D: 'those ยืนเดี่ยวหลังบุพบทเป็น Pronoun',
        },
      },
      {
        promptTh: 'ข้อใดต้องเติม Determiner เพราะขาดคำกำหนดหน้านามนับได้เอกพจน์?',
        options: [
          { id: 'A', text: 'Water is essential for life.' },
          { id: 'B', text: 'Dogs are loyal animals.' },
          { id: 'C', text: 'She bought umbrella yesterday.' },
          { id: 'D', text: 'Happiness matters to everyone.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'umbrella เป็นคำนามนับได้เอกพจน์ ต้องมี Determiner (an umbrella)',
        distractorExplanations: {
          A: 'Water เป็นนามนับไม่ได้ อยู่เดี่ยวได้',
          B: 'Dogs เป็นนามพหูพจน์ทั่วไป อยู่เดี่ยวได้',
          D: 'Happiness เป็นนามนับไม่ได้ อยู่เดี่ยวได้',
        },
      },
      {
        promptTh: 'ในประโยค "Each student received their own book." คำใดบ้างที่เป็น Determiner?',
        options: [
          { id: 'A', text: 'Each, their' },
          { id: 'B', text: 'student, book' },
          { id: 'C', text: 'received, own' },
          { id: 'D', text: 'Each เท่านั้น' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Each กำหนด student และ their กำหนด book ทั้งคู่เป็น Determiner',
        distractorExplanations: {
          B: 'student และ book เป็น Noun',
          C: 'received เป็น Verb และ own เป็น Adjective/Determiner เสริม',
          D: 'their หน้า own book ก็เป็น Possessive Determiner ด้วย',
        },
      },
    ],
    summary: [
      'Determiner วางหน้าสุดของนามวลี แบ่งเป็น Articles, Demonstratives, Possessives และ Quantifiers',
      'คำนามนับได้เอกพจน์ต้องมี Determiner นำหน้าเสมอ และห้ามวาง Central Determiners ซ้อนกัน (เช่น the my)',
      'ใช้ a/an ตามเสียงขึ้นต้นคำถัดไป และเลือก Quantifier ให้ตรงกับนามนับได้/นับไม่ได้',
    ],
    summaryEn: 'Determiners (articles, demonstratives, possessives, quantifiers) open noun phrases, are required before singular countable nouns, and agree with noun countability.',
    relatedLessons: ['F-M01-L01', 'F-M01-L02', 'F-M01-L12'],
    nextLessonId: 'F-M01-L09',
  }),

  // =========================================================================
  // F-M01-L09: Preposition
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L09',
    titleEn: 'Preposition: Time, Place, Direction, and Manner',
    titleTh: 'คำบุพบท: เวลา สถานที่ ทิศทาง และวิธีการ',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M01-L02'],
    objectives: [
      {
        th: 'จำแนกคำบุพบทตามความหมาย (Time, Place, Direction, Manner) และโครงสร้าง Prepositional Phrase (PP) ได้',
        en: 'Classify prepositions of time, place, direction, and manner and recognize PPs.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจความแตกต่างของ in / on / at และแยกแยะ to ที่เป็น Preposition ออกจาก Infinitive Marker ได้',
        en: 'Differentiate in/on/at and distinguish prepositional "to" from infinitive "to".',
        bloom: 'understanding',
      },
      {
        th: 'ใช้คำบุพบทคู่กับคำนาม สรรพนามรูปกรรม หรือ V-ing (Gerund) ได้อย่างถูกต้อง',
        en: 'Use prepositions accurately with noun phrases, object pronouns, or gerunds.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำบุพบท (Preposition, ตัวย่อ P) คือคำที่เชื่อมคำนาม นามวลี หรือสรรพนาม (ซึ่งทำหน้าที่เป็นส่วนเติมเต็มของบุพบท) เข้ากับส่วนอื่นของประโยคเพื่อบอกเวลา (at noon) สถานที่ (in class) ทิศทาง (to school) หรือวิธีการ/เครื่องมือ (with friends, by bus)',
      en: 'A preposition (P) is a word that links a noun phrase or pronoun to another element in a sentence to express time, place, direction, or manner, forming a prepositional phrase (PP).',
    },
    concepts: [
      {
        headingTh: '1. โครงสร้าง Prepositional Phrase (PP = P + NP)',
        explanationTh: 'คำบุพบทต้องมีส่วนเติมเต็ม (มักเป็น NP เช่น in class, at noon, with friends) ตามหลังเสมอ ถ้าใช้สรรพนามหลังบุพบทต้องเป็น Object Pronoun (เช่น with me, for them) และถ้าตามด้วยคำกริยา กริยานั้นต้องอยู่ในรูป V-ing (Gerund) เช่น before leaving (ไม่ใช่ before leave)',
        whyItMattersTh: 'ช่วยให้แยกได้ว่าคำอย่าง to เมื่อตามด้วยคำนาม (to school) เป็น Preposition แต่เมื่อตามด้วย V-base (to study) เป็น Infinitive Marker (Inf)',
      },
      {
        headingTh: '2. หลักจำ at / on / in สำหรับเวลาและสถานที่',
        explanationTh: '• at: จุดเวลาเฉพาะ (at noon, at 7:00) / จุดสถานที่เฉพาะ (at the door, at school)\n• on: วันและวันที่ (on Monday, on May 5) / พื้นผิว (on the table, on the wall)\n• in: ช่วงเวลายาว (in May, in 2026, in the morning) / พื้นที่ปิดหรือขอบเขตกว้าง (in class, in Bangkok)',
        whyItMattersTh: 'การเลือกใช้ at/on/in ถูกต้องช่วยลดข้อผิดพลาดพื้นฐานที่พบบ่อยที่สุดในการสื่อสารภาษาอังกฤษ',
      },
    ],
    rules: [
      {
        ruleTh: 'หลังคำบุพบท (Preposition) ต้องตามด้วย Noun Phrase, Object Pronoun (me, him, us, them) หรือ V-ing เท่านั้น',
        scopeTh: 'ห้ามใช้ Subject Pronoun (I, he) หรือ V-base หลัง Preposition',
      },
      {
        ruleTh: 'ใช้ at กับเวลาที่เป็นจุด (at noon), on กับวัน/วันที่ (on Friday) และ in กับเดือน/ปี/ฤดู (in July)',
        scopeTh: 'ยกเว้นสำนวนเฉพาะเช่น at night, in the morning/afternoon/evening',
      },
      {
        ruleTh: 'to + NP เป็น Preposition (เช่น go to school) ส่วน to + V-base เป็น Infinitive Marker (เช่น want to study)',
        scopeTh: 'ใช้แยกชนิดคำของ to ตามคำที่ตามหลัง',
      },
    ],
    patterns: [
      {
        formula: 'PP = P + NP (or Pron-Object / V-ing)',
        symbols: [
          { symbol: 'PP', meaningTh: 'บุพบทวลี (Prepositional Phrase)' },
          { symbol: 'P', meaningTh: 'คำบุพบท (at, in, on, to, with, by)' },
          { symbol: 'NP', meaningTh: 'นามวลีที่ทำหน้าที่เป็นกรรมของบุพบท' },
        ],
        usageNoteTh: 'บุพบทวลี (PP) สามารถขยายคำนาม (a boy with a hat) หรือขยายกริยา (study with friends) ได้',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'We eat lunch at noon.',
        translationTh: 'พวกเรากินอาหารกลางวันตอนเที่ยง',
        analysisTh: 'at เป็น Preposition บอกเวลา ร่วมกับ noon เป็น Prepositional Phrase (PP)',
        tokens: [
          { text: 'We', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'eat', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'lunch', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'at', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition of Time' },
          { text: 'noon', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'easy',
        sentence: 'The students are in class.',
        translationTh: 'นักเรียนอยู่ในห้องเรียน',
        analysisTh: 'in เป็น Preposition บอกสถานที่ ร่วมกับ class เป็น PP',
        tokens: [
          { text: 'The', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'students', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก (be)' },
          { text: 'in', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition of Place' },
          { text: 'class', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She walks to school every morning.',
        translationTh: 'เธอเดินไปโรงเรียนทุกเช้า',
        analysisTh: 'to นำหน้าคำนาม school เพื่อบอกทิศทาง จึงเป็น Preposition (ไม่ใช่ Infinitive Marker)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'walks', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition of Direction' },
          { text: 'school', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
          { text: 'every', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'morning', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'A', noteTh: 'คำนามบอกเวลา' },
        ],
      },
      {
        level: 'medium',
        sentence: 'He studied with his friends.',
        translationTh: 'เขาอ่านหนังสือกับเพื่อน ๆ ของเขา',
        analysisTh: 'with เป็น Preposition บอกลักษณะการร่วมกระทำ (Manner/Accompaniment)',
        tokens: [
          { text: 'He', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'studied', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'with', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition of Manner' },
          { text: 'his', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Possessive Determiner' },
          { text: 'friends', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Thank you for helping me.',
        translationTh: 'ขอบคุณสำหรับการช่วยเหลือฉัน',
        analysisTh: 'หลังบุพบท for กริยาต้องเปลี่ยนเป็นรูป V-ing (helping) ไม่ใช่ help',
        tokens: [
          { text: 'Thank', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'you', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition' },
          { text: 'helping', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'O', noteTh: 'Gerund หลังบุพบท' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ helping' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Prepositional Phrase (PP)',
      sentence: 'She walks to school.',
      translationTh: 'เธอเดินไปโรงเรียน',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [V walks] [PP [P to] [NP [N school]]]]] ',
    },
    comparisons: [
      {
        structureA: 'to + Noun Phrase (Preposition)',
        structureB: 'to + Base Verb (Infinitive Marker)',
        differenceTh: 'to ที่ตามด้วยคำนาม/สถานที่บอกทิศทางเป็น Preposition (P) แต่ to ที่ตามด้วยกริยารูปฐานเป็น Infinitive Marker (Inf)',
        exampleA: 'We went to the museum. (to = P)',
        exampleB: 'We want to visit the museum. (to = Inf)',
      },
    ],
    exceptions: [
      {
        titleTh: 'สำนวนที่มี "to" เป็น Preposition แล้วตามด้วย V-ing',
        detailTh: 'ในสำนวนบางกลุ่ม เช่น look forward to, be used to, object to คำว่า to เป็น Preposition จึงต้องตามด้วย V-ing ไม่ใช่ V-base',
        example: 'I look forward to seeing you. (ไม่ใช่ to see)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'My birthday is in Monday.',
        corrected: 'My birthday is on Monday.',
        whyTh: 'ชื่อวัน (Monday) และวันที่ต้องใช้บุพบท on ไม่ใช่ in',
      },
      {
        incorrect: 'She left without say goodbye.',
        corrected: 'She left without saying goodbye.',
        whyTh: 'หลังคำบุพบท (without) คำกริยาต้องอยู่ในรูป V-ing (Gerund) เสมอ',
      },
      {
        incorrect: 'We arrived at Bangkok at midnight.',
        corrected: 'We arrived in Bangkok at midnight.',
        whyTh: 'เมืองใหญ่หรือประเทศใช้ arrive in ส่วนสถานที่ย่อยหรือเวลาจุดใช้ at',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'เติมคำบุพบทบอกเวลา: "The class starts ____ 8:30 a.m."',
        options: [
          { id: 'A', text: 'in' },
          { id: 'B', text: 'on' },
          { id: 'C', text: 'at' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ใช้ at กับเวลาที่เป็นจุดนาฬิกา (at 8:30 a.m.)',
        hints: ['เวลาตามนาฬิกาใช้จุดเวลา (at)'],
      },
      {
        promptTh: 'เติมคำบุพบทบอกวัน: "We have an exam ____ Friday."',
        acceptedAnswers: ['on'],
        explanationTh: 'วันในสัปดาห์ใช้ on',
        hints: ['วันในสัปดาห์ใช้ in, on หรือ at?'],
      },
      {
        promptTh: 'คำว่า "to" ในประโยค "He walked to the station." มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Preposition (P)' },
          { id: 'B', text: 'Infinitive Marker (Inf)' },
          { id: 'C', text: 'Adverb (Adv)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'to ตามด้วยนามวลี the station เพื่อบอกทิศทาง จึงเป็น Preposition',
        hints: ['สังเกตว่าคำที่ตามหลัง to เป็นคำนามหรือคำกริยา'],
      },
      {
        promptTh: 'แก้คำกริยาในวงเล็บ: "He is good at ____ (draw) cartoons."',
        acceptedAnswers: ['drawing'],
        explanationTh: 'หลังคำบุพบท at ต้องใช้รูป V-ing (drawing)',
        hints: ['หลังบุพบท กริยาต้องเติม -ing'],
      },
      {
        promptTh: 'ระบุคำบุพบทในประโยค: "The keys are under the book."',
        acceptedAnswers: ['under'],
        explanationTh: 'under บอกตำแหน่งใต้หนังสือ จึงเป็น Preposition',
        hints: ['คำที่เชื่อม The keys กับตำแหน่งของ the book'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้คำบุพบทบอกเวลาถูกต้องทั้งหมด?',
        options: [
          { id: 'A', text: 'at Monday, in noon, on 2025' },
          { id: 'B', text: 'on Monday, at noon, in 2025' },
          { id: 'C', text: 'in Monday, on noon, at 2025' },
          { id: 'D', text: 'on Monday, in noon, at 2025' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'on + วัน (Monday), at + จุดเวลา (noon), in + ปี (2025)',
      },
      {
        promptTh: 'ประโยคใดใช้รูปคำหลังบุพบทผิด?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She went home by bus.' },
          { id: 'B', text: 'Before leave, please lock the door.' },
          { id: 'C', text: 'Come with us to the park.' },
          { id: 'D', text: 'The cat jumped onto the sofa.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'หลังบุพบท Before ต้องใช้ V-ing คือ Before leaving',
      },
      {
        promptTh: 'ในประโยค "They traveled by train." คำว่า "by" แสดงความหมายประเภทใด?',
        options: [
          { id: 'A', text: 'Time (เวลา)' },
          { id: 'B', text: 'Place (สถานที่)' },
          { id: 'C', text: 'Manner / Means (วิธีการ/พาหนะ)' },
          { id: 'D', text: 'Direction (ทิศทาง)' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'by train บอกวิธีการเดินทาง',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "I look forward to ____ (meet) you soon."',
        acceptedAnswers: ['meeting'],
        explanationTh: 'ในสำนวน look forward to คำว่า to เป็น Preposition จึงตามด้วย V-ing (meeting)',
      },
      {
        promptTh: 'ประโยคใดมีคำว่า "to" เป็น Preposition?',
        options: [
          { id: 'A', text: 'She wants to sleep.' },
          { id: 'B', text: 'I forgot to call him.' },
          { id: 'C', text: 'We flew to Chiang Mai.' },
          { id: 'D', text: 'He tried to help.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'to Chiang Mai เป็น PP บอกทิศทาง (ตามด้วยคำนาม) ส่วนข้ออื่นตามด้วย V-base',
      },
      {
        promptTh: 'เติมคำบุพบทที่เหมาะสม: "The picture is hanging ____ the wall." (in / on / at)',
        acceptedAnswers: ['on'],
        explanationTh: 'พื้นผิวของผนังใช้ on the wall',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดใช้คำบุพบท in / on / at ได้ถูกต้องทุกจุด?',
        options: [
          { id: 'A', text: 'We will meet at the morning on June.' },
          { id: 'B', text: 'She was born in 2010 on May 12.' },
          { id: 'C', text: 'The train arrives on 6:00 p.m. in Bangkok.' },
          { id: 'D', text: 'Put the book in the desk at the room.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'in 2010 (ปี) และ on May 12 (วันที่) ถูกต้องทั้งคู่',
        distractorExplanations: {
          A: 'ต้องใช้ in the morning และ in June',
          C: 'เวลา 6:00 p.m. ต้องใช้ at ไม่ใช่ on',
          D: 'บนโต๊ะใช้ on the desk และในห้องใช้ in the room',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำตามหลัง Preposition ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'This gift is for he.' },
          { id: 'B', text: 'She left without to say a word.' },
          { id: 'C', text: 'He is interested in learning coding.' },
          { id: 'D', text: 'Sit between you and I.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลังบุพบท in ตามด้วย V-ing (learning) ได้ถูกต้อง',
        distractorExplanations: {
          A: 'หลังบุพบท for ต้องใช้ Object Pronoun (him)',
          B: 'หลัง without ต้องใช้ saying ไม่ใช่ to say',
          D: 'หลัง between ต้องใช้ me ไม่ใช่ I',
        },
      },
      {
        promptTh: 'ข้อใดคำว่า "to" ทำหน้าที่ต่างจากข้ออื่น?',
        options: [
          { id: 'A', text: 'They walked to the library.' },
          { id: 'B', text: 'Send this email to the manager.' },
          { id: 'C', text: 'She decided to study abroad.' },
          { id: 'D', text: 'The bus goes to the airport.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ในข้อ C คำว่า to นำหน้ากริยา study จึงเป็น Infinitive Marker (Inf) ส่วนข้ออื่นเป็น Preposition (P)',
        distractorExplanations: {
          A: 'to the library เป็น PP (to = P)',
          B: 'to the manager เป็น PP (to = P)',
          D: 'to the airport เป็น PP (to = P)',
        },
      },
      {
        promptTh: 'ในประโยค "I am used to waking up early." ทำไมจึงใช้ waking (V-ing)?',
        options: [
          { id: 'A', text: 'เพราะเป็น Continuous Tense' },
          { id: 'B', text: 'เพราะ to ในสำนวนนี้เป็น Preposition' },
          { id: 'C', text: 'เพราะ waking เป็น Adjective' },
          { id: 'D', text: 'เพราะ early บังคับให้เติม -ing' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'be used to (เคยชินกับ) มี to เป็น Preposition จึงต้องตามด้วย Noun หรือ V-ing',
        distractorExplanations: {
          A: 'am used เป็นสภาพ/ความคุ้นเคย ไม่ใช่ Continuous',
          C: 'waking ในที่นี้เป็น Gerund (ทำหน้าที่คล้ายนามหลังบุพบท)',
          D: 'early ไม่ได้มีผลต่อรูป -ing',
        },
      },
      {
        promptTh: 'ประโยคใดมี Prepositional Phrase (PP) ที่บอก "วิธีการ" (Manner)?',
        options: [
          { id: 'A', text: 'She arrived at nine o’clock.' },
          { id: 'B', text: 'He cut the paper with scissors.' },
          { id: 'C', text: 'They live in Chiang Mai.' },
          { id: 'D', text: 'The dog ran into the garden.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'with scissors บอกเครื่องมือ/วิธีการในการตัดกระดาษ',
        distractorExplanations: {
          A: 'at nine o’clock บอกเวลา',
          C: 'in Chiang Mai บอกสถานที่',
          D: 'into the garden บอกทิศทาง',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำบุพบทผิดความหมายหรือผิดหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'The meeting is at noon.' },
          { id: 'B', text: 'We will travel in December.' },
          { id: 'C', text: 'She thanked me for help her.' },
          { id: 'D', text: 'Put your bag on the chair.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'หลังบุพบท for ต้องใช้ V-ing คือ helping ไม่ใช่ help',
        distractorExplanations: {
          A: 'at noon ถูกต้อง',
          B: 'in December ถูกต้อง',
          D: 'on the chair ถูกต้อง',
        },
      },
    ],
    summary: [
      'Preposition (P) เชื่อมนามวลีเพื่อบอกเวลา สถานที่ ทิศทาง หรือวิธีการ เกิดเป็น Prepositional Phrase (PP)',
      'หลัง Preposition ต้องตามด้วย NP, Object Pronoun (me/him/them) หรือ V-ing เสมอ',
      'แยก to + NP (Preposition) ออกจาก to + V-base (Infinitive Marker)',
    ],
    summaryEn: 'Prepositions link noun phrases to indicate time, place, direction, or manner; they take NPs, object pronouns, or gerunds (-ing) as complements.',
    relatedLessons: ['F-M01-L02', 'F-M01-L12', 'F-M04-L05'],
    nextLessonId: 'F-M01-L10',
  }),

  // =========================================================================
  // F-M01-L10: Conjunction
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L10',
    titleEn: 'Conjunction: Coordinating and Subordinating',
    titleTh: 'คำสันธาน: การเชื่อมคำ วลี และอนุประโยค',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 15,
    prerequisites: ['F-M01-L01', 'F-M01-L03'],
    objectives: [
      {
        th: 'จำแนก Coordinating Conjunction (FANBOYS) กับ Subordinating Conjunction (เช่น because, although, if, when) ได้',
        en: 'Distinguish coordinating conjunctions (FANBOYS) from subordinating conjunctions.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจความแตกต่างของการเชื่อมหน่วยที่มีศักดิ์เท่ากัน (Coordination) กับการเชื่อมอนุประโยคหลัก-อนุประโยครอง (Subordination)',
        en: 'Understand equal-rank coordination versus main-subordinate clause relationships.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้คำสันธานที่สอดคล้องกับความสัมพันธ์ทางความหมายและหลีกเลี่ยงการใช้ because คู่กับ so หรือ although คู่กับ but',
        en: 'Use conjunctions accurately and avoid double-conjunction errors like although...but.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำสันธาน (Conjunction, ตัวย่อ Conj) คือคำที่ใช้เชื่อมคำ วลี หรืออนุประโยคเข้าด้วยกัน แบ่งเป็น Coordinating Conjunction (เชื่อมสิ่งที่ระดับเท่ากัน เช่น and, but, or, so) และ Subordinating Conjunction (เชื่อมอนุประโยครองเข้ากับอนุประโยคหลัก เช่น because, although, if, when)',
      en: 'A conjunction (Conj) is a word that joins words, phrases, or clauses, categorized primarily into coordinating conjunctions (and, but, or, so) and subordinating conjunctions (because, although, if, when).',
    },
    concepts: [
      {
        headingTh: '1. Coordinating Conjunction (FANBOYS)',
        explanationTh: 'คำสันธานประสาน ได้แก่ For, And, Nor, But, Or, Yet, So ใช้เชื่อมคำกับคำ (tea and coffee), วลีกับวลี หรือประโยคหลักสองประโยคเข้าด้วยกัน (I wanted to go, but it rained.)',
        whyItMattersTh: 'ช่วยให้เชื่อมประโยคได้อย่างลื่นไหลและรักษาความขนาน (Parallelism) ของคำหรือวลีที่นำมาเชื่อม',
      },
      {
        headingTh: '2. Subordinating Conjunction (คำสันธานอนุประโยครอง)',
        explanationTh: 'คำสันธานกลุ่มนี้ เช่น because (เหตุผล), although/even though (ขัดแย้ง), if (เงื่อนไข), when/while/before/after (เวลา) จะนำหน้าอนุประโยครอง (Dependent Clause) ที่อยู่เดี่ยวไม่ได้ ต้องมีอนุประโยคหลัก (Main Clause) มารองรับเสมอ',
        whyItMattersTh: 'คนไทยมักใช้ "Although ... but ..." หรือ "Because ... so ..." พร้อมกันทั้งสองคำตามความเคยชินภาษาไทย ซึ่งในภาษาอังกฤษถือว่าผิดหลักไวยากรณ์ (ต้องเลือกใช้เพียงคำเดียว)',
      },
    ],
    rules: [
      {
        ruleTh: 'ห้ามใช้ although/even though คู่กับ but ในประโยคเดียวกัน และห้ามใช้ because คู่กับ so ในประโยคเดียวกัน',
        scopeTh: 'เลือกใช้อย่างใดอย่างหนึ่ง: Although it rained, we went out. หรือ It rained, but we went out.',
      },
      {
        ruleTh: 'อนุประโยคที่ขึ้นต้นด้วย Subordinating Conjunction (เช่น Because he was tired.) ไม่สามารถยืนเดี่ยวเป็นประโยคสมบูรณ์ได้ (Fragment) ต้องเชื่อมกับ Main Clause เสมอ',
        scopeTh: 'ใช้ในการเขียนประโยคซ้อน (Complex Sentence)',
      },
      {
        ruleTh: 'เมื่อ Subordinating Clause ขึ้นต้นประโยค ให้ใส่เครื่องหมายจุลภาค (,) คั่นก่อน Main Clause',
        scopeTh: 'เช่น When the bell rang, the students left.',
      },
    ],
    patterns: [
      {
        formula: 'Clause + Conj (Coord) + Clause  /  Conj (Subord) + Clause, Clause',
        symbols: [
          { symbol: 'Conj (Coord)', meaningTh: 'and, but, or, so' },
          { symbol: 'Conj (Subord)', meaningTh: 'because, although, if, when' },
        ],
        usageNoteTh: 'Coordinating Conjunction ยังใช้เชื่อมคำหรือวลีระดับเดียวกันได้ เช่น N + Conj + N (cats and dogs)',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Cats and dogs are popular pets.',
        translationTh: 'แมวและสุนัขเป็นสัตว์เลี้ยงยอดนิยม',
        analysisTh: 'and เป็น Coordinating Conjunction เชื่อมคำนาม Cats กับ dogs',
        tokens: [
          { text: 'Cats', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนาม' },
          { text: 'and', wordClass: 'Conj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Coordinating Conjunction' },
          { text: 'dogs', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนาม' },
          { text: 'are', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'popular', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective' },
          { text: 'pets', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'SC', noteTh: 'Subject Complement' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I was tired, so I slept early.',
        translationTh: 'ฉันเหนื่อย ดังนั้นฉันจึงนอนเร็ว',
        analysisTh: 'so เป็น Coordinating Conjunction เชื่อมประโยคเหตุและผล',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'was', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'tired', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Adjective' },
          { text: 'so', wordClass: 'Conj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'Coordinating Conjunction' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'slept', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'early', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb' },
        ],
      },
      {
        level: 'medium',
        sentence: 'She smiled because she won.',
        translationTh: 'เธอยิ้มเพราะเธอชนะ',
        analysisTh: 'because เป็น Subordinating Conjunction นำหน้าอนุประโยคบอกเหตุผล',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'smiled', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'because', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Subordinating Conjunction' },
          { text: 'she', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานอนุประโยครอง' },
          { text: 'won', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาอนุประโยครอง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Although it rained, they played.',
        translationTh: 'แม้ว่าฝนจะตก พวกเขาก็เล่นกัน',
        analysisTh: 'Although เป็น Subordinating Conjunction แสดงความขัดแย้ง (ไม่ใส่ but ในประโยคนี้)',
        tokens: [
          { text: 'Although', wordClass: 'Conj', phraseCategory: 'Clause', grammaticalFunction: 'M', noteTh: 'Subordinating Conjunction' },
          { text: 'it', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'rained', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'they', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธานหลัก' },
          { text: 'played', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
        ],
      },
      {
        level: 'hard',
        sentence: 'You can study now or rest later.',
        translationTh: 'คุณสามารถอ่านหนังสือตอนนี้หรือพักทีหลังก็ได้',
        analysisTh: 'or เป็น Coordinating Conjunction เชื่อมทางเลือกสองทางในระดับเดียวกัน',
        tokens: [
          { text: 'You', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal' },
          { text: 'study', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'now', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb' },
          { text: 'or', wordClass: 'Conj', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Coordinating Conjunction' },
          { text: 'rest', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'later', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Coordinating Conjunction เชื่อมคำนาม',
      sentence: 'Tom and Jane read books.',
      translationTh: 'ทอมและเจนอ่านหนังสือ',
      mode: 'simplified',
      bracketNotation: '[S [NP [N Tom] [Conj and] [N Jane]] [VP [V read] [NP [N books]]]]',
    },
    comparisons: [
      {
        structureA: 'because (Conjunction + Clause)',
        structureB: 'because of (Preposition + NP)',
        differenceTh: 'because เป็นคำสันธาน ต้องตามด้วยประโยคที่มีประธานและกริยา (S + V) ส่วน because of เป็นคำบุพบท ต้องตามด้วยคำนามหรือนามวลีเท่านั้น',
        exampleA: 'We stayed home because it rained.',
        exampleB: 'We stayed home because of the rain.',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำที่เป็นได้ทั้ง Preposition และ Subordinating Conjunction (before, after, until, since)',
        detailTh: 'ถ้าตามด้วย NP (before noon) คำนั้นเป็น Preposition (P) แต่ถ้าตามด้วยอนุประโยคที่มี S + V (before he left) คำนั้นเป็น Subordinating Conjunction (Conj)',
        example: 'before noon (P) vs before he arrived (Conj)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Although he was sick, but he went to school.',
        corrected: 'Although he was sick, he went to school.',
        whyTh: 'ห้ามใช้ Although และ but ซ้อนกันในประโยคเดียว ให้เลือกใช้อย่างใดอย่างหนึ่ง',
      },
      {
        incorrect: 'Because she studied hard, so she passed.',
        corrected: 'Because she studied hard, she passed.',
        whyTh: 'ห้ามใช้ Because และ so ซ้อนกันในประโยคเดียว',
      },
      {
        incorrect: 'They canceled the match because the rain.',
        corrected: 'They canceled the match because of the rain.',
        whyTh: 'the rain เป็นนามวลี ไม่มีกริยา จึงต้องใช้ because of (Preposition) แทน because (Conjunction)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำสันธานใดอยู่ในกลุ่ม Coordinating Conjunction (FANBOYS)?',
        options: [
          { id: 'A', text: 'because' },
          { id: 'B', text: 'although' },
          { id: 'C', text: 'but' },
          { id: 'D', text: 'if' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'but เป็นหนึ่งใน FANBOYS (For, And, Nor, But, Or, Yet, So)',
        hints: ['นึกถึงตัวย่อ FANBOYS'],
      },
      {
        promptTh: 'เติมคำสันธานที่เหมาะสม: "I wanted to buy the jacket, ____ it was too expensive."',
        acceptedAnswers: ['but', 'yet'],
        explanationTh: 'ใช้ but (หรือ yet) เพื่อเชื่อมความหมายที่ขัดแย้งกัน',
        hints: ['เชื่อมความหมายที่ขัดแย้งกัน (อยากซื้อแต่แพงเกินไป)'],
      },
      {
        promptTh: 'แก้ประโยคที่ผิด: "Although it was cold, but we went swimming." (ตัดคำใดออก?)',
        acceptedAnswers: ['but'],
        explanationTh: 'มี Although แล้วต้องตัด but ออก',
        hints: ['Although กับ but ใช้ด้วยกันไม่ได้'],
      },
      {
        promptTh: 'เลือกคำที่ถูกต้อง: "We stayed inside ____ the heavy rain."',
        options: [
          { id: 'A', text: 'because' },
          { id: 'B', text: 'because of' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'the heavy rain เป็นนามวลี (ไม่มีกริยา) จึงใช้ because of',
        hints: ['ดูว่าข้างหลังเป็นนามวลีหรือประโยคที่มีประธาน+กริยา'],
      },
      {
        promptTh: 'ระบุคำสันธาน (Conjunction) ในประโยค: "Call me when you arrive."',
        acceptedAnswers: ['when'],
        explanationTh: 'when เป็น Subordinating Conjunction เชื่อมเวลา',
        hints: ['คำที่เชื่อมประโยคหลักกับอนุประโยคบอกเวลา'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดใช้คำสันธานผิดหลักไวยากรณ์?',
        type: 'error_detection',
        options: [
          { id: 'A', text: 'She likes tea and coffee.' },
          { id: 'B', text: 'Because he was late, so he missed the bus.' },
          { id: 'C', text: 'If you study, you will succeed.' },
          { id: 'D', text: 'He was tired, yet he kept working.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'ใช้ Because คู่กับ so ซ้อนกันไม่ได้',
      },
      {
        promptTh: 'เติมคำที่ถูกต้อง: "____ she was tired, she finished her report." (Although / But)',
        acceptedAnswers: ['Although', 'although'],
        explanationTh: 'อยู่ต้นประโยคเพื่อนำอนุประโยครองแสดงความขัดแย้ง ใช้ Although',
      },
      {
        promptTh: 'คำว่า "after" ในประโยค "After the movie ended, we went home." มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Conjunction (Conj)' },
          { id: 'B', text: 'Preposition (P)' },
          { id: 'C', text: 'Adverb (Adv)' },
          { id: 'D', text: 'Pronoun (Pron)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'after ตามด้วยอนุประโยคที่มีประธานและกริยา (the movie ended) จึงเป็น Subordinating Conjunction',
      },
      {
        promptTh: 'ข้อใดเป็นประโยคไม่สมบูรณ์ (Fragment) เพราะมีเพียงอนุประโยครอง?',
        options: [
          { id: 'A', text: 'I slept early.' },
          { id: 'B', text: 'Because I was very sleepy.' },
          { id: 'C', text: 'She read a book and drank tea.' },
          { id: 'D', text: 'If it rains, we will stay home.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Because I was very sleepy. มีแต่ Subordinating Clause ไม่มี Main Clause จึงไม่สมบูรณ์',
      },
      {
        promptTh: 'เชื่อมประโยคให้ถูกต้องโดยใช้ because: "He stayed home." + "He had a fever."',
        type: 'transformation',
        acceptedAnswers: [
          'He stayed home because he had a fever.',
          'He stayed home because he had a fever',
          'Because he had a fever, he stayed home.',
          'Because he had a fever, he stayed home',
        ],
        explanationTh: 'ใช้ because เชื่อมเหตุผล (he had a fever) เข้ากับผล (he stayed home)',
      },
      {
        promptTh: 'เลือกคำสันธานที่แสดงทางเลือก: "Would you like water ____ juice?"',
        acceptedAnswers: ['or'],
        explanationTh: 'or ใช้เชื่อมทางเลือกสองอย่าง',
      },
    ],
    assessment: [
      {
        promptTh: 'ประโยคใดใช้คำสันธานถูกต้องตามหลักไวยากรณ์?',
        options: [
          { id: 'A', text: 'Although he tried hard, but he failed.' },
          { id: 'B', text: 'Because of it was raining, we stayed inside.' },
          { id: 'C', text: 'Even though the test was hard, she passed.' },
          { id: 'D', text: 'Because I forgot my key, so I waited outside.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Even though นำอนุประโยคขัดแย้งและเชื่อมกับ Main Clause โดยไม่ใส่ but ซ้อน',
        distractorExplanations: {
          A: 'ห้ามใช้ Although คู่กับ but',
          B: 'because of ตามด้วยนามวลี ไม่ใช่ประโยค (it was raining)',
          D: 'ห้ามใช้ Because คู่กับ so',
        },
      },
      {
        promptTh: 'ข้อใดเป็น Subordinating Conjunction ทั้งหมด?',
        options: [
          { id: 'A', text: 'and, but, or' },
          { id: 'B', text: 'because, although, if' },
          { id: 'C', text: 'so, yet, for' },
          { id: 'D', text: 'in, on, at' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'because, although, if ต่างเป็น Subordinating Conjunction ที่นำอนุประโยครอง',
        distractorExplanations: {
          A: 'and, but, or เป็น Coordinating Conjunction',
          C: 'so, yet, for เป็น Coordinating Conjunction',
          D: 'in, on, at เป็น Preposition',
        },
      },
      {
        promptTh: 'ประโยคใดใช้ "because" กับ "because of" ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'The flight was delayed because the fog.' },
          { id: 'B', text: 'The flight was delayed because of it was foggy.' },
          { id: 'C', text: 'The flight was delayed because of the fog.' },
          { id: 'D', text: 'Because of she was sick, she stayed home.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'because of ตามด้วยนามวลี the fog ถูกต้อง',
        distractorExplanations: {
          A: 'the fog เป็นนามวลี ต้องใช้ because of',
          B: 'it was foggy เป็นประโยค ต้องใช้ because',
          D: 'she was sick เป็นประโยค ต้องใช้ Because',
        },
      },
      {
        promptTh: 'คำว่า "before" ในข้อใดทำหน้าที่เป็น Conjunction (ไม่ใช่ Preposition)?',
        options: [
          { id: 'A', text: 'Wash your hands before dinner.' },
          { id: 'B', text: 'We arrived before noon.' },
          { id: 'C', text: 'Turn off the lights before you leave.' },
          { id: 'D', text: 'Call me before five o’clock.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'before ตามด้วยอนุประโยค you leave (S + V) จึงเป็น Subordinating Conjunction',
        distractorExplanations: {
          A: 'before dinner เป็น PP (before = P)',
          B: 'before noon เป็น PP (before = P)',
          D: 'before five o’clock เป็น PP (before = P)',
        },
      },
      {
        promptTh: 'ข้อใดเป็นประโยคสมบูรณ์ (Complete Sentence) ไม่ใช่ Fragment?',
        options: [
          { id: 'A', text: 'Although she loves music very much.' },
          { id: 'B', text: 'When the teacher entered the classroom.' },
          { id: 'C', text: 'If you finish early, you can go home.' },
          { id: 'D', text: 'Because the traffic was very heavy.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'ข้อ C มีทั้ง Subordinating Clause (If you finish early) และ Main Clause (you can go home)',
        distractorExplanations: {
          A: 'มีแต่อนุประโยครอง ขาด Main Clause',
          B: 'มีแต่อนุประโยครอง ขาด Main Clause',
          D: 'มีแต่อนุประโยครอง ขาด Main Clause',
        },
      },
      {
        promptTh: 'ในประโยค "Study hard, or you will fail." คำว่า "or" เชื่อมความสัมพันธ์แบบใด?',
        options: [
          { id: 'A', text: 'เหตุและผล' },
          { id: 'B', text: 'ทางเลือกหรือผลที่ตามมาหากไม่ทำ' },
          { id: 'C', text: 'การเพิ่มเติมข้อมูล' },
          { id: 'D', text: 'เวลาที่เกิดพร้อมกัน' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'or ในประโยคคำสั่ง/เงื่อนไขหมายถึง "มิฉะนั้น" (ทางเลือกหรือผลตรงข้าม)',
        distractorExplanations: {
          A: 'เหตุและผลใช้ so หรือ because',
          C: 'เพิ่มเติมข้อมูลใช้ and',
          D: 'เวลาเกิดพร้อมกันใช้ while หรือ when',
        },
      },
    ],
    summary: [
      'Coordinating Conjunction (FANBOYS: and, but, or, so) เชื่อมคำ วลี หรือประโยคระดับเดียวกัน',
      'Subordinating Conjunction (because, although, if, when) นำอนุประโยครอง และต้องมี Main Clause มารองรับ',
      'ห้ามใช้ although...but หรือ because...so ซ้อนกัน และแยก because (+ Clause) กับ because of (+ NP)',
    ],
    summaryEn: 'Coordinating conjunctions link equal elements, while subordinating conjunctions introduce dependent clauses; never pair although with but or because with so.',
    relatedLessons: ['F-M01-L09', 'F-M01-L12', 'A-M03-L01'],
    nextLessonId: 'F-M01-L11',
  }),

  // =========================================================================
  // F-M01-L11: Interjection
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L11',
    titleEn: 'Interjection: Expressing Emotion and Reaction',
    titleTh: 'คำอุทาน (Interjection)',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 10,
    prerequisites: [],
    objectives: [
      {
        th: 'ระบุคำอุทาน (Interjection) เช่น wow, oh, ouch, hey, alas ในประโยคและบทสนทนาได้',
        en: 'Identify interjections such as wow, oh, ouch, and hey in sentences and dialogues.',
        bloom: 'recognition',
      },
      {
        th: 'เข้าใจลักษณะทางไวยากรณ์ของ Interjection ที่แยกอิสระจากโครงสร้างหลัก (S-V-O) และการใช้เครื่องหมายวรรคตอน (! หรือ ,)',
        en: 'Understand the syntactic independence of interjections and their punctuation.',
        bloom: 'understanding',
      },
      {
        th: 'เลือกใช้คำอุทานและระดับภาษา (Register) ให้เหมาะสมกับบริบทของสถานการณ์',
        en: 'Use interjections appropriately according to context and register.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'คำอุทาน (Interjection, ตัวย่อ Interj) คือคำหรือวลีสั้น ๆ ที่ใช้แสดงอารมณ์ ความรู้สึก หรือปฏิกิริยาฉับพลัน เช่น wow (ทึ่ง), oh (ประหลาดใจ/เข้าใจ), ouch (เจ็บ), hey (เรียก) โดยแยกอิสระจากโครงสร้างไวยากรณ์หลักของประโยค',
      en: 'An interjection (Interj) is a word or short expression used to express sudden emotion, feeling, or reaction (e.g., wow, oh, ouch), standing syntactically independent of the main clause.',
    },
    concepts: [
      {
        headingTh: '1. ความเป็นอิสระทางโครงสร้าง (Syntactic Independence)',
        explanationTh: 'Interjection ไม่ได้ทำหน้าที่เป็น Subject, Verb หรือ Object ของประโยค หากตัด Interjection ออก ประโยคหลักยังคงสมบูรณ์ตามหลักไวยากรณ์ เช่น "Wow, that is amazing!" → ตัด Wow ออก เหลือ "That is amazing!" ซึ่งยังสมบูรณ์',
        whyItMattersTh: 'ช่วยให้วิเคราะห์โครงสร้างประโยค (Syntax Tree) ได้ง่ายขึ้นโดยไม่สับสนว่าคำอุทานไปขยายคำใด',
      },
      {
        headingTh: '2. เครื่องหมายวรรคตอนและระดับภาษา (Register)',
        explanationTh: '• อารมณ์รุนแรง: ใช้เครื่องหมายอัศเจรีย์ (!) เช่น Ouch! That hurts.\n• อารมณ์อ่อน/กล่าวเกริ่น: ใช้เครื่องหมายจุลภาค (,) เช่น Oh, I forgot my keys.\n• ระดับภาษา: Interjection ใช้มากในภาษาพูด บทสนทนา และนิยาย แต่หลีกเลี่ยงในงานเขียนวิชาการที่เป็นทางการ',
        whyItMattersTh: 'การเลือกใช้เครื่องหมายวรรคตอนและรู้กาลเทศะในการใช้ Interjection ช่วยให้งานเขียนเป็นธรรมชาติและเหมาะสมกับบริบท',
      },
    ],
    rules: [
      {
        ruleTh: 'คำอุทานที่แสดงอารมณ์แรงให้จบด้วยเครื่องหมาย ! (เช่น Wow! Ouch!) ส่วนคำอุทานที่กลมกลืนเข้ากับประโยคให้คั่นด้วย , (เช่น Oh, I see.)',
        scopeTh: 'ใช้ในบทสนทนาและงานเขียนไม่เป็นทางการ',
      },
      {
        ruleTh: 'ไม่ใช้ Interjection ในเรียงความวิชาการหรือรายงานทางการ',
        scopeTh: 'ใช้เฉพาะในบริบทสื่อสารทั่วไป เรื่องเล่า หรือบทสนทนา',
      },
    ],
    patterns: [
      {
        formula: 'Interj! / Interj, + S',
        symbols: [
          { symbol: 'Interj', meaningTh: 'คำอุทาน (Wow, Oh, Ouch, Hey)' },
          { symbol: 'S', meaningTh: 'ประโยคหลัก (Sentence)' },
        ],
        usageNoteTh: 'Interjection อยู่แยกหน้าประโยคหลักโดยไม่ผูกพันกับประธานหรือกริยาในประโยค',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'Wow! That car is fast.',
        translationTh: 'ว้าว! รถคันนั้นเร็วมาก',
        analysisTh: 'Wow เป็น Interjection แสดงความทึ่ง แยกอิสระด้วยเครื่องหมาย !',
        tokens: [
          { text: 'Wow', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'Interjection แสดงความประหลาดใจ' },
          { text: 'That', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'car', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'is', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Linking Verb' },
          { text: 'fast', wordClass: 'Adj', phraseCategory: 'AdjP', grammaticalFunction: 'SC', noteTh: 'Adjective' },
        ],
      },
      {
        level: 'easy',
        sentence: 'Ouch! I stepped on a stone.',
        translationTh: 'โอ๊ย! ฉันเหยียบก้อนหิน',
        analysisTh: 'Ouch เป็น Interjection แสดงความเจ็บปวดฉับพลัน',
        tokens: [
          { text: 'Ouch', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'Interjection แสดงความเจ็บ' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'stepped', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'on', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'stone', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของบุพบท' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Oh, I remember now.',
        translationTh: 'อ๋อ ฉันจำได้แล้วตอนนี้',
        analysisTh: 'Oh แสดงความเข้าใจ/นึกขึ้นได้ ใช้จุลภาคคั่นเพราะอารมณ์ไม่รุนแรง',
        tokens: [
          { text: 'Oh', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'Interjection' },
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'remember', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'now', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb of Time' },
        ],
      },
      {
        level: 'medium',
        sentence: 'Hey, wait for me!',
        translationTh: 'เฮ้ รอฉันด้วย!',
        analysisTh: 'Hey เป็น Interjection ใช้เรียกความสนใจก่อนประโยคคำสั่ง',
        tokens: [
          { text: 'Hey', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'Interjection เรียกความสนใจ' },
          { text: 'wait', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาคำสั่ง' },
          { text: 'for', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition' },
          { text: 'me', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Object Pronoun' },
        ],
      },
      {
        level: 'hard',
        sentence: 'Well, we can try again tomorrow.',
        translationTh: 'เอาล่ะ พวกเราลองใหม่พรุ่งนี้ได้',
        analysisTh: 'Well ในตำแหน่งต้นประโยคคั่นด้วยจุลภาคทำหน้าที่เป็น Discourse Interjection (ไม่ใช่ Adverb)',
        tokens: [
          { text: 'Well', wordClass: 'Interj', phraseCategory: 'S', grammaticalFunction: 'M', noteTh: 'Interjection เกริ่นนำ' },
          { text: 'we', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal' },
          { text: 'try', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'again', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb' },
          { text: 'tomorrow', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่มี Interjection แยกหน้าประโยค',
      sentence: 'Oh, I remember now.',
      translationTh: 'อ๋อ ฉันจำได้แล้วตอนนี้',
      mode: 'simplified',
      bracketNotation: '[S [Interj Oh] [NP [Pron I]] [VP [V remember] [AdvP [Adv now]]]]',
    },
    comparisons: [
      {
        structureA: 'Well (Interjection)',
        structureB: 'well (Adverb)',
        differenceTh: 'Well หน้าประโยคที่คั่นด้วยจุลภาคใช้เกริ่นหรือเปลี่ยนเรื่องเป็น Interjection ส่วน well หลังกริยาแปลว่า "อย่างดี" เป็น Adverb',
        exampleA: 'Well, let us begin. (Interj)',
        exampleB: 'She sings very well. (Adv)',
      },
    ],
    exceptions: [
      {
        titleTh: 'คำชนิดอื่นที่นำมาใช้เป็น Interjection ชั่วคราว',
        detailTh: 'คำบางคำอย่าง Great!, Really?, Help! เดิมเป็น Adj/Adv/V แต่เมื่อเปล่งเดี่ยวเพื่อแสดงอารมณ์ฉับพลันอาจทำงานคล้าย Interjection ได้',
        example: 'Great! See you at five.',
      },
    ],
    commonErrors: [
      {
        incorrect: 'Wow that view is amazing!',
        corrected: 'Wow! That view is amazing!',
        whyTh: 'ต้องมีเครื่องหมายวรรคตอน (! หรือ ,) คั่นระหว่างคำอุทานกับประโยคหลักเสมอ',
      },
      {
        incorrect: 'Ouch! In my academic essay, the data shows...',
        corrected: 'The data clearly shows...',
        whyTh: 'ไม่ควรใช้คำอุทานในงานเขียนเชิงวิชาการหรือรายงานทางการ',
      },
      {
        incorrect: 'Hooray! I failed the exam.',
        corrected: 'Oh no! I failed the exam.',
        whyTh: 'Hooray ใช้แสดงความดีใจ ไม่สอดคล้องกับความหมายเชิงลบของการสอบตก',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'คำอุทานใดใช้เมื่อรู้สึกเจ็บปวดฉับพลัน?',
        options: [
          { id: 'A', text: 'Wow!' },
          { id: 'B', text: 'Ouch!' },
          { id: 'C', text: 'Hooray!' },
          { id: 'D', text: 'Shh!' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Ouch! ใช้แสดงความรู้สึกเจ็บ',
        hints: ['เสียงอุทานเมื่อเดินชนโต๊ะหรือโดนเข็มตำ'],
      },
      {
        promptTh: 'คำอุทานใดใช้เมื่อต้องการให้คนอื่นเงียบเสียงลง?',
        acceptedAnswers: ['Shh', 'shh', 'Shh!'],
        explanationTh: 'Shh! ใช้ขอให้เงียบเสียง',
        hints: ['ขึ้นต้นด้วย Sh...'],
      },
      {
        promptTh: 'ในประโยค "Wow, you solved it!" คำว่า "Wow" มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Interjection (Interj)' },
          { id: 'B', text: 'Adverb (Adv)' },
          { id: 'C', text: 'Adjective (Adj)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Wow เป็นคำอุทานแสดงความทึ่ง จึงเป็น Interjection',
        hints: ['คำแสดงอารมณ์ที่แยกจากโครงสร้างหลัก'],
      },
      {
        promptTh: 'เติมเครื่องหมายวรรคตอนให้เหมาะสม: "Ouch____ That hot pan burned my finger."',
        acceptedAnswers: ['!', ','],
        explanationTh: 'ใช้เครื่องหมายอัศเจรีย์ (!) เพื่อแสดงอารมณ์เจ็บปวดรุนแรง (หรือจุลภาค ,)',
        hints: ['อารมณ์เจ็บปวดรุนแรงใช้เครื่องหมายอัศเจรีย์'],
      },
      {
        promptTh: 'ถ้าตัดคำว่า "Oh," ออกจาก "Oh, she is here." ประโยคที่เหลือยังสมบูรณ์หรือไม่? (ตอบ Yes หรือ No)',
        acceptedAnswers: ['Yes', 'yes'],
        explanationTh: 'สมบูรณ์ เพราะ Interjection แยกอิสระจากโครงสร้างหลักของประโยค',
        hints: ['She is here. มีประธานและกริยาครบถ้วนหรือไม่?'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดจับคู่คำอุทานกับอารมณ์ถูกต้อง?',
        options: [
          { id: 'A', text: 'Ouch — ความดีใจ' },
          { id: 'B', text: 'Wow — ความประหลาดใจ/ทึ่ง' },
          { id: 'C', text: 'Oops — ความโกรธจัด' },
          { id: 'D', text: 'Hooray — ความเสียใจ' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Wow แสดงความทึ่งหรือประหลาดใจในทางบวก',
      },
      {
        promptTh: 'ประโยคใดใช้ Interjection ผิดบริบท (Register)?',
        type: 'error_detection',
        options: [
          { id: 'A', text: '"Ouch! I bit my tongue," said Tom.' },
          { id: 'B', text: 'Hey, did you see my backpack?' },
          { id: 'C', text: 'Oops! In conclusion, global temperatures rose by 1.2°C.' },
          { id: 'D', text: 'Oh, I see what you mean.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Oops! ไม่เหมาะสมกับงานเขียนวิชาการที่เป็นทางการ',
      },
      {
        promptTh: 'ในประโยค "Well, I think we should go." คำว่า "Well" เป็นคำชนิดใด?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Interjection (Interj)' },
          { id: 'B', text: 'Adverb (Adv)' },
          { id: 'C', text: 'Adjective (Adj)' },
          { id: 'D', text: 'Noun (N)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Well ต้นประโยคคั่นด้วยจุลภาคทำหน้าที่เกริ่นนำความคิด จึงเป็น Interjection',
      },
      {
        promptTh: 'เติมคำอุทานเมื่อทำของตกโดยไม่ตั้งใจ: "____! I dropped my phone."',
        acceptedAnswers: ['Oops', 'oops', 'Oh no'],
        explanationTh: 'Oops! ใช้เมื่อเกิดความผิดพลาดเล็กน้อยโดยไม่ได้ตั้งใจ',
      },
      {
        promptTh: 'ระบุ Interjection ในประโยค: "Alas, the old library closed last year."',
        acceptedAnswers: ['Alas', 'alas'],
        explanationTh: 'Alas เป็นคำอุทานแสดงความเศร้าเสียดาย',
      },
      {
        promptTh: 'แก้ประโยคให้มีวรรคตอนถูกต้อง: "Hey pass me the ball" (พิมพ์เฉพาะส่วน Hey ที่เติมเครื่องหมายแล้ว)',
        acceptedAnswers: ['Hey,', 'Hey!'],
        explanationTh: 'ต้องคั่น Hey ด้วยเครื่องหมาย , หรือ !',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดกล่าวถึงลักษณะทางไวยากรณ์ของ Interjection ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'ต้องทำหน้าที่เป็นประธานของประโยคเสมอ' },
          { id: 'B', text: 'แยกอิสระจากโครงสร้างหลัก ตัดออกได้โดยประโยคยังสมบูรณ์' },
          { id: 'C', text: 'ต้องวางหลัง Linking Verb เสมอ' },
          { id: 'D', text: 'ต้องผันรูปตาม Tense ของกริยาหลัก' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Interjection มีความเป็นอิสระทางวากยสัมพันธ์ ไม่ผูกกับโครงสร้าง S-V-O',
        distractorExplanations: {
          A: 'Interjection ไม่ทำหน้าที่เป็นประธาน',
          C: 'หลัง Linking Verb ใช้ Adjective หรือ Noun',
          D: 'Interjection ไม่ผันรูปตาม Tense',
        },
      },
      {
        promptTh: 'คำว่า "Well" ในข้อใดเป็น Interjection?',
        options: [
          { id: 'A', text: 'She speaks English well.' },
          { id: 'B', text: 'I hope you get well soon.' },
          { id: 'C', text: 'Well, let me think about it.' },
          { id: 'D', text: 'They dug a deep water well.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Well, ที่ต้นประโยคใช้เกริ่น/หยุดคิดเป็น Interjection',
        distractorExplanations: {
          A: 'well เป็น Adverb ขยาย speaks',
          B: 'well เป็น Adjective (สุขภาพดี) หลัง get',
          D: 'well เป็น Noun (บ่อน้ำ)',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำอุทานได้สอดคล้องกับสถานการณ์ที่สุด?',
        options: [
          { id: 'A', text: 'Oops! I won first prize!' },
          { id: 'B', text: 'Hooray! My laptop screen broke.' },
          { id: 'C', text: 'Wow! Look at that colorful rainbow!' },
          { id: 'D', text: 'Ouch! This chocolate cake is delicious.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'Wow! แสดงความประหลาดใจและชื่นชมต่อสายรุ้งได้อย่างเหมาะสม',
        distractorExplanations: {
          A: 'Oops ใช้กับความผิดพลาด ไม่ใช่การชนะรางวัล',
          B: 'Hooray ใช้กับความดีใจ ไม่ใช่ของพัง',
          D: 'Ouch ใช้กับความเจ็บปวด ไม่ใช่ความอร่อย',
        },
      },
      {
        promptTh: 'ควรหลีกเลี่ยงการใช้ Interjection ในงานเขียนประเภทใด?',
        options: [
          { id: 'A', text: 'บทสนทนาในนิยาย' },
          { id: 'B', text: 'ข้อความแชทกับเพื่อน' },
          { id: 'C', text: 'บทความวิจัยทางวิทยาศาสตร์' },
          { id: 'D', text: 'การ์ตูนช่อง' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'งานเขียนวิชาการและรายงานวิจัยต้องการภาษาที่เป็นทางการ ไม่ใช้คำอุทาน',
        distractorExplanations: {
          A: 'บทสนทนาในนิยายใช้คำอุทานเพื่อสื่ออารมณ์ตัวละครได้',
          B: 'แชทกับเพื่อนเป็นภาษาไม่เป็นทางการ ใช้ได้',
          D: 'การ์ตูนใช้คำอุทานเพื่อสื่อเสียงและอารมณ์',
        },
      },
      {
        promptTh: 'ประโยคใดใส่วรรคตอนสำหรับ Interjection ได้ถูกต้อง?',
        options: [
          { id: 'A', text: 'Oh I forgot my umbrella.' },
          { id: 'B', text: 'Oh, I forgot my umbrella.' },
          { id: 'C', text: 'Oh; I forgot my umbrella.' },
          { id: 'D', text: 'Oh: I forgot my umbrella.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'คั่นคำอุทาน Oh ด้วยเครื่องหมายจุลภาค (,) ได้ถูกต้อง',
        distractorExplanations: {
          A: 'ขาดเครื่องหมายคั่นหลัง Oh',
          C: 'ไม่ใช้ semicolon คั่นคำอุทาน',
          D: 'ไม่ใช้ colon คั่นคำอุทาน',
        },
      },
      {
        promptTh: 'คำอุทานใดใช้เมื่อทำผิดพลาดเล็กน้อยโดยไม่ตั้งใจ?',
        options: [
          { id: 'A', text: 'Oops!' },
          { id: 'B', text: 'Bravo!' },
          { id: 'C', text: 'Shh!' },
          { id: 'D', text: 'Hurrah!' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Oops! ใช้เมื่อเผลอทำพลาดเล็กน้อย',
        distractorExplanations: {
          B: 'Bravo! ใช้ชมเชยการแสดง',
          C: 'Shh! ใช้บอกให้เงียบ',
          D: 'Hurrah! ใช้แสดงความยินดี',
        },
      },
    ],
    summary: [
      'Interjection (wow, oh, ouch, hey) ใช้แสดงอารมณ์หรือปฏิกิริยา โดยแยกอิสระจากโครงสร้างหลักของประโยค',
      'คั่นคำอุทานด้วยเครื่องหมายอัศเจรีย์ (!) สำหรับอารมณ์แรง หรือจุลภาค (,) สำหรับอารมณ์อ่อน',
      'หลีกเลี่ยงการใช้คำอุทานในงานเขียนเชิงวิชาการที่เป็นทางการ',
    ],
    summaryEn: 'Interjections express emotion independently of clause syntax, are punctuated with ! or commas, and are avoided in formal academic writing.',
    relatedLessons: ['F-M01-L07', 'F-M01-L10', 'F-M01-L12'],
    nextLessonId: 'F-M01-L12',
  }),

  // =========================================================================
  // F-M01-L12: Word Class in Context
  // =========================================================================
  createFullLesson({
    id: 'F-M01-L12',
    titleEn: 'Word Class in Context: Syntactic Diagnostics',
    titleTh: 'การวิเคราะห์ชนิดคำจากบริบทและตำแหน่งในประโยค',
    difficulty: 'beginner',
    gradeLevels: [7, 8, 9],
    estimatedMinutes: 20,
    prerequisites: [
      'F-M01-L01',
      'F-M01-L02',
      'F-M01-L03',
      'F-M01-L04',
      'F-M01-L05',
      'F-M01-L06',
      'F-M01-L07',
      'F-M01-L08',
      'F-M01-L09',
      'F-M01-L10',
      'F-M01-L11',
    ],
    objectives: [
      {
        th: 'ใช้ตำแหน่งทางโครงสร้างและคำข้างเคียง (Syntactic Diagnostics) เพื่อระบุชนิดคำของคำที่รูปเดียวกันแต่ต่างหน้าที่ได้',
        en: 'Use syntactic position and neighboring words to diagnose word classes of homographs.',
        bloom: 'understanding',
      },
      {
        th: 'แยกแยะคู่คำสำคัญในบริบทจริง: water (N/V), fast (Adj/Adv), can (Modal/N), this (Det/Pron), to (P/Inf) ได้แม่นยำ',
        en: 'Distinguish water (N/V), fast (Adj/Adv), can (Modal/N), this (Det/Pron), and to (P/Inf) in context.',
        bloom: 'recognition',
      },
      {
        th: 'วิเคราะห์ชนิดคำของทุกคำในประโยคจริงได้อย่างเป็นระบบโดยไม่จำแบบตายตัว',
        en: 'Analyze word classes systematically across full sentences rather than memorizing fixed word lists.',
        bloom: 'application',
      },
    ],
    definition: {
      th: 'ในภาษาอังกฤษ คำหนึ่งคำสามารถมีชนิดคำ (Word Class) ได้มากกว่าหนึ่งชนิดขึ้นอยู่กับ "บริบทและตำแหน่งทางโครงสร้าง" เช่น water เป็นได้ทั้ง Noun และ Verb, fast เป็นได้ทั้ง Adjective และ Adverb, can เป็นได้ทั้ง Modal และ Noun, this เป็นได้ทั้ง Determiner และ Pronoun และ to เป็นได้ทั้ง Preposition และ Infinitive Marker',
      en: 'In English, a word’s class is determined by its syntactic position and distribution in context rather than its isolated spelling: e.g., water (N/V), fast (Adj/Adv), can (Modal/N), this (Det/Pron), and to (P/Inf).',
    },
    concepts: [
      {
        headingTh: '1. ชุดทดสอบวินิจฉัยชนิดคำ (Diagnostic Tests)',
        explanationTh: '• ทดสอบ Noun (N): มี Determiner (a/the/my) นำหน้าได้ และเปลี่ยนเป็นพหูพจน์/กรรมได้ (a can, some water)\n• ทดสอบ Verb (V): อยู่หลังประธานหรือ Modal และผัน Tense ได้ (They water the plants.)\n• ทดสอบ Adj vs Adv: ขยายคำนามหรือตามหลัง Linking Verb = Adj (a fast car / is fast); ขยายกริยา = Adv (runs fast)\n• ทดสอบ Det vs Pron: มีคำนามตามหลัง = Det (this book); ยืนเดี่ยวแทนทั้งนามวลี = Pron (This is good.)',
        whyItMattersTh: 'การท่องจำว่า "water เป็นคำนาม" หรือ "fast เป็นคุณศัพท์" แบบตายตัวจะทำให้วิเคราะห์ประโยคจริงผิดพลาดเมื่อคำนั้นเปลี่ยนหน้าที่',
      },
      {
        headingTh: '2. การแยก to (Preposition) vs to (Infinitive Marker) และ can (Modal) vs can (Noun)',
        explanationTh: '• to + NP (เช่น to school, to me) → to เป็น Preposition (P)\n• to + V-base (เช่น to drink, to study) → to เป็น Infinitive Marker (Inf)\n• can + V-base (เช่น can swim) → can เป็น Modal\n• Det + can (เช่น a can of soda) → can เป็น Noun (กระป๋อง)',
        whyItMattersTh: 'คู่คำทั้ง 5 ชุดนี้ (water, fast, can, this, to) เป็นหัวใจของการแยกชนิดคำจากบริบทและออกสอบบ่อยที่สุด',
      },
    ],
    rules: [
      {
        ruleTh: 'ห้ามตัดสินชนิดคำจากตัวสะกดเพียงอย่างเดียว ต้องดูคำที่อยู่ข้างหน้าและข้างหลังในประโยคนั้นเสมอ',
        scopeTh: 'ใช้ได้กับคำหลายหน้าที่ทุกคำในภาษาอังกฤษ',
      },
      {
        ruleTh: 'หลัง Determiner (a, the, this, my) ต้องมีหัวหน้าวลีเป็น Noun (N) เสมอ แม้คำนั้นจะคุ้นตาในฐานะกริยาหรือ Modal (เช่น a can, the water)',
        scopeTh: 'ใช้แยก Noun ออกจาก Verb/Modal',
      },
      {
        ruleTh: 'คำว่า to ที่ตามด้วยกริยารูปฐานเป็น Infinitive Marker (Inf) ส่วนที่ตามด้วยนามวลีเป็น Preposition (P)',
        scopeTh: 'ใช้แยกชนิดคำของ to ในทุกโครงสร้าง',
      },
    ],
    patterns: [
      {
        formula: 'Det + N  vs  NP + V  |  P + NP  vs  Inf + V-base',
        symbols: [
          { symbol: 'Det + N', meaningTh: 'รูปแบบชี้ชัดว่าคำหลัง Det เป็น Noun (เช่น a can, this book)' },
          { symbol: 'Inf + V-base', meaningTh: 'รูปแบบชี้ชัดว่า to เป็น Infinitive Marker (เช่น to water)' },
        ],
        usageNoteTh: 'ใช้กรอบโครงสร้างรอบข้างเป็นตัวตัดสินชนิดคำเสมอ',
      },
    ],
    examples: [
      {
        level: 'easy',
        sentence: 'I drink water.',
        translationTh: 'ฉันดื่มน้ำ',
        analysisTh: 'water อยู่หลังกริยา drink ทำหน้าที่เป็นกรรม จึงเป็น Noun (N)',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'drink', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'water', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Noun (กรรม)' },
        ],
      },
      {
        level: 'easy',
        sentence: 'I water the plants.',
        translationTh: 'ฉันรดน้ำต้นไม้',
        analysisTh: 'water อยู่หลังประธาน I และมีกรรม the plants ตามหลัง จึงเป็น Main Verb (V) แปลว่า "รดน้ำ"',
        tokens: [
          { text: 'I', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'water', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb (รดน้ำ)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'plants', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมตรง' },
        ],
      },
      {
        level: 'medium',
        sentence: 'This fast train goes fast.',
        translationTh: 'รถไฟด่วนขบวนนี้วิ่งเร็ว',
        analysisTh: 'This อยู่หน้าคำนามเป็น Det; fast ตัวแรกขยาย train เป็น Adj; fast ตัวที่สองขยาย goes เป็น Adv',
        tokens: [
          { text: 'This', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner หน้า train' },
          { text: 'fast', wordClass: 'Adj', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Adjective ขยาย train' },
          { text: 'train', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'คำนามหลัก' },
          { text: 'goes', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'fast', wordClass: 'Adv', phraseCategory: 'AdvP', grammaticalFunction: 'A', noteTh: 'Adverb ขยาย goes' },
        ],
      },
      {
        level: 'medium',
        sentence: 'This can hold a can.',
        translationTh: 'อันนี้สามารถบรรจุกระป๋องได้หนึ่งใบ',
        analysisTh: 'This ยืนเดี่ยวเป็น Pron; can ตัวแรกช่วย hold เป็น Modal; can ตัวที่สองหลัง a เป็น Noun',
        tokens: [
          { text: 'This', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'Demonstrative Pronoun' },
          { text: 'can', wordClass: 'Modal', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Modal Auxiliary' },
          { text: 'hold', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb' },
          { text: 'a', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'can', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'Noun (กระป๋อง)' },
        ],
      },
      {
        level: 'hard',
        sentence: 'She went to the garden to water flowers.',
        translationTh: 'เธอไปที่สวนเพื่อรดน้ำดอกไม้',
        analysisTh: 'to ตัวแรกนำหน้า the garden เป็น Preposition (P); to ตัวที่สองนำหน้า water (V-base) เป็น Infinitive Marker (Inf)',
        tokens: [
          { text: 'She', wordClass: 'Pron', phraseCategory: 'NP', grammaticalFunction: 'S', noteTh: 'ประธาน' },
          { text: 'went', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'กริยาหลัก' },
          { text: 'to', wordClass: 'P', phraseCategory: 'PP', grammaticalFunction: 'A', noteTh: 'Preposition (+ NP)' },
          { text: 'the', wordClass: 'Det', phraseCategory: 'NP', grammaticalFunction: 'M', noteTh: 'Determiner' },
          { text: 'garden', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'คำนาม' },
          { text: 'to', wordClass: 'Inf', phraseCategory: 'VP', grammaticalFunction: 'M', noteTh: 'Infinitive Marker (+ V)' },
          { text: 'water', wordClass: 'V', phraseCategory: 'VP', grammaticalFunction: 'V', noteTh: 'Main Verb รูปฐาน' },
          { text: 'flowers', wordClass: 'N', phraseCategory: 'NP', grammaticalFunction: 'O', noteTh: 'กรรมของ water' },
        ],
      },
    ],
    tree: {
      titleTh: 'โครงสร้างประโยคที่แยก to (Preposition) และ to (Infinitive Marker)',
      sentence: 'She went to school to study.',
      translationTh: 'เธอไปโรงเรียนเพื่อเรียนหนังสือ',
      mode: 'simplified',
      bracketNotation: '[S [NP [Pron She]] [VP [V went] [PP [P to] [NP [N school]]] [VP [Inf to] [V study]]]]',
    },
    comparisons: [
      {
        structureA: 'water (N) / can (N) / fast (Adj) / this (Det) / to (P)',
        structureB: 'water (V) / can (Modal) / fast (Adv) / this (Pron) / to (Inf)',
        differenceTh: 'ทั้ง 5 คำนี้เป็นตัวแทนหลักของการเปลี่ยนชนิดคำตามบริบท โดยดูที่คำข้างเคียง: มี Det นำหน้า = N; อยู่หลัง S = V/Modal; ขยาย N = Adj vs ขยาย V = Adv; หน้า N = Det vs ยืนเดี่ยว = Pron; หน้า NP = P vs หน้า V-base = Inf',
        exampleA: 'Drink water. / a can / a fast car / this book / go to school',
        exampleB: 'Water the tree. / I can swim. / run fast / This is mine. / want to go',
      },
    ],
    exceptions: [
      {
        titleTh: 'Noun Modifier (คำนามวางหน้าคำนาม ไม่กลายเป็น Adjective)',
        detailTh: 'แม้บริบทจะเปลี่ยนชนิดคำได้ แต่คำนามที่วางหน้าคำนามอื่นเพื่อบอกประเภท เช่น water bottle หรือ school bus ยังคงมีชนิดคำเป็น Noun (N) ไม่ใช่ Adjective',
        example: 'a water bottle (water = N ทำหน้าที่ Noun Modifier ขยาย bottle)',
      },
    ],
    commonErrors: [
      {
        incorrect: 'เห็นคำว่า water แล้วสรุปทันทีว่าเป็น Noun ในทุกประโยค',
        corrected: 'ต้องดูตำแหน่งก่อน เช่น ใน "We water the garden." คำว่า water อยู่ตำแหน่งกริยา จึงเป็น Verb',
        whyTh: 'การจำชนิดคำแบบตายตัวโดยไม่ดูตำแหน่งประโยคทำให้วิเคราะห์คำหลายหน้าที่ผิดพลาด',
      },
      {
        incorrect: 'จัด fast ใน "He drives fast." เป็น Adjective',
        corrected: 'fast ใน "He drives fast." เป็น Adverb เพราะขยายกริยา drives',
        whyTh: 'fast ไม่มีรูป fastly จึงต้องดูว่ามันขยายคำนาม (Adj) หรือขยายกริยา (Adv)',
      },
      {
        incorrect: 'จัด to ใน "to school" และ "to study" เป็นชนิดคำเดียวกัน',
        corrected: 'to school (to = Preposition) ส่วน to study (to = Infinitive Marker)',
        whyTh: 'คำที่ตามหลัง to เป็นตัวกำหนดว่า to เป็น P (+ NP) หรือ Inf (+ V-base)',
      },
    ],
    guidedPractice: [
      {
        promptTh: 'ในประโยค "Please water the flowers." คำว่า "water" มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Noun (N)' },
          { id: 'B', text: 'Main Verb (V)' },
          { id: 'C', text: 'Adjective (Adj)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'water ทำหน้าที่เป็นกริยาหลักในประโยคคำสั่ง โดยมี the flowers เป็นกรรม',
        hints: ['ประโยคนี้แปลว่า "กรุณารดน้ำดอกไม้"'],
      },
      {
        promptTh: 'ในประโยค "She is a fast runner." คำว่า "fast" มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Adjective (Adj)' },
          { id: 'B', text: 'Adverb (Adv)' },
          { id: 'C', text: 'Noun (N)' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'fast วางหน้าและขยายคำนาม runner จึงเป็น Adjective',
        hints: ['runner เป็นคำนาม คำที่วางหน้าเพื่อขยายคำนามคือ...'],
      },
      {
        promptTh: 'ในประโยค "Open a can of soup." คำว่า "can" มีชนิดคำเป็นอะไร?',
        type: 'word_class_tag',
        options: [
          { id: 'A', text: 'Modal Auxiliary (Modal)' },
          { id: 'B', text: 'Noun (N)' },
          { id: 'C', text: 'Main Verb (V)' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'can อยู่หลัง article a และแปลว่ากระป๋อง จึงเป็น Noun',
        hints: ['มี Determiner "a" นำหน้าอยู่'],
      },
      {
        promptTh: 'ในประโยค "This is my favorite song." คำว่า "This" เป็น Determiner หรือ Pronoun?',
        acceptedAnswers: ['Pronoun', 'pronoun', 'Pron'],
        explanationTh: 'This ยืนเดี่ยวหน้ากริยา is โดยไม่มีคำนามตามหลัง จึงเป็น Pronoun',
        hints: ['มีคำนามตามหลัง This ทันทีหรือไม่?'],
      },
      {
        promptTh: 'ในประโยค "He wants to play." คำว่า "to" เป็น Preposition (P) หรือ Infinitive Marker (Inf)?',
        acceptedAnswers: ['Infinitive Marker', 'Inf', 'inf'],
        explanationTh: 'to นำหน้ากริยารูปฐาน play จึงเป็น Infinitive Marker (Inf)',
        hints: ['play เป็นคำกริยา ไม่ใช่คำนาม'],
      },
    ],
    independentPractice: [
      {
        promptTh: 'ข้อใดคำว่า "fast" ทำหน้าที่เป็น Adverb?',
        options: [
          { id: 'A', text: 'He has a fast computer.' },
          { id: 'B', text: 'The cheetah runs very fast.' },
          { id: 'C', text: 'That was a fast decision.' },
          { id: 'D', text: 'We took the fast train.' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'fast ในข้อ B ขยายกริยา runs (และถูกขยายโดย very) จึงเป็น Adverb',
      },
      {
        promptTh: 'ข้อใดคำว่า "can" ทำหน้าที่เป็น Modal Auxiliary?',
        options: [
          { id: 'A', text: 'Recycle that aluminum can.' },
          { id: 'B', text: 'She bought a can of beans.' },
          { id: 'C', text: 'They can solve this puzzle.' },
          { id: 'D', text: 'Put the cans in the bin.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'can ในข้อ C ช่วยกริยารูปฐาน solve จึงเป็น Modal Auxiliary',
      },
      {
        promptTh: 'ในประโยค "I want to go to the beach." คำว่า "to" ตัวแรกและตัวที่สองมีชนิดคำตามลำดับอย่างไร?',
        options: [
          { id: 'A', text: 'P, Inf' },
          { id: 'B', text: 'Inf, P' },
          { id: 'C', text: 'Inf, Inf' },
          { id: 'D', text: 'P, P' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'to ตัวแรกนำหน้ากริยา go (Inf) และ to ตัวที่สองนำหน้านามวลี the beach (P)',
      },
      {
        promptTh: 'ข้อใดคำว่า "this" ทำหน้าที่เป็น Determiner?',
        options: [
          { id: 'A', text: 'This is very helpful.' },
          { id: 'B', text: 'Look at this!' },
          { id: 'C', text: 'I will take this.' },
          { id: 'D', text: 'This lesson is clear.' },
        ],
        acceptedAnswers: ['D'],
        explanationTh: 'This วางหน้าคำนาม lesson จึงเป็น Determiner',
      },
      {
        promptTh: 'ในประโยค "We need clean water to water the garden." คำว่า "water" ตัวแรกและตัวที่สองเป็นคำชนิดใดตามลำดับ?',
        options: [
          { id: 'A', text: 'V, N' },
          { id: 'B', text: 'N, V' },
          { id: 'C', text: 'N, N' },
          { id: 'D', text: 'V, V' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'clean water (N หลังคุณศัพท์) และ to water (V หลัง Infinitive Marker to)',
      },
      {
        promptTh: 'ระบุชนิดคำของ "school" ในวลี "a school uniform" (พิมพ์ N, Adj หรือ Adv)',
        type: 'word_class_tag',
        acceptedAnswers: ['N', 'Noun', 'noun'],
        explanationTh: 'school เป็นคำนามที่มาขยายคำนาม uniform (Noun Modifier) ชนิดคำยังคงเป็น Noun (N)',
      },
    ],
    assessment: [
      {
        promptTh: 'ข้อใดวิเคราะห์ชนิดคำของคำที่ขีดเส้นใต้ใน "[This] [can] [water] the [fast] plants [to] grow" (จากประโยคดัดแปลง: "This can help") — จงเลือกคู่ที่วิเคราะห์ถูกต้องทั้งหมด',
        options: [
          { id: 'A', text: 'water ใน "Drink water." = V / fast ใน "run fast" = Adj' },
          { id: 'B', text: 'water ใน "Water the tree." = V / can ใน "a soda can" = N' },
          { id: 'C', text: 'this ใน "This is mine." = Det / to ใน "to school" = Inf' },
          { id: 'D', text: 'can ใน "I can swim." = N / to ใน "to swim" = P' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Water ในประโยคคำสั่ง "Water the tree." เป็น Verb และ can หลัง "a soda" เป็น Noun ถูกต้องทั้งคู่',
        distractorExplanations: {
          A: 'water หลัง Drink เป็น Noun และ fast หลัง run เป็น Adverb',
          C: 'This ใน "This is mine." เป็น Pronoun และ to ใน "to school" เป็น Preposition',
          D: 'can ใน "I can swim." เป็น Modal และ to ใน "to swim" เป็น Infinitive Marker',
        },
      },
      {
        promptTh: 'ในประโยค "This is a fast train, so it travels fast." คำว่า "This", "fast" (ตัวแรก), และ "fast" (ตัวที่สอง) มีชนิดคำตามลำดับอย่างไร?',
        options: [
          { id: 'A', text: 'Det, Adj, Adv' },
          { id: 'B', text: 'Pron, Adj, Adv' },
          { id: 'C', text: 'Pron, Adv, Adj' },
          { id: 'D', text: 'Det, Adv, Adj' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'This ยืนเดี่ยว = Pron; fast หน้า train = Adj; fast หลัง travels = Adv',
        distractorExplanations: {
          A: 'This ไม่มีคำนามตามหลัง จึงเป็น Pron ไม่ใช่ Det',
          C: 'fast หน้า train เป็น Adj และหลัง travels เป็น Adv',
          D: 'สลับชนิดคำทั้งหมด',
        },
      },
      {
        promptTh: 'ประโยคใดมีคำว่า "to" ทำหน้าที่เป็น Preposition (P)?',
        options: [
          { id: 'A', text: 'She loves to read.' },
          { id: 'B', text: 'He forgot to bring his book.' },
          { id: 'C', text: 'They walked to the park.' },
          { id: 'D', text: 'We hope to win.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'to ตามด้วยนามวลี the park จึงเป็น Preposition',
        distractorExplanations: {
          A: 'to read (read เป็น V-base → Inf)',
          B: 'to bring (bring เป็น V-base → Inf)',
          D: 'to win (win เป็น V-base → Inf)',
        },
      },
      {
        promptTh: 'ในประโยค "Can you open this can?" คำว่า "Can" ตัวแรก และ "can" ตัวที่สองมีชนิดคำตามลำดับอย่างไร?',
        options: [
          { id: 'A', text: 'Modal, N' },
          { id: 'B', text: 'N, Modal' },
          { id: 'C', text: 'Aux, V' },
          { id: 'D', text: 'V, N' },
        ],
        acceptedAnswers: ['A'],
        explanationTh: 'Can ตัวแรกช่วยกริยา open จึงเป็น Modal ส่วน can ตัวที่สองอยู่หลัง Determiner this จึงเป็น Noun',
        distractorExplanations: {
          B: 'สลับลำดับกัน',
          C: 'Can เป็น Modal ไม่ใช่ Primary Aux และตัวหลังเป็น Noun',
          D: 'Can ตัวแรกเป็น Modal ไม่ใช่ Main Verb',
        },
      },
      {
        promptTh: 'เหตุใดคำว่า "water" ใน "a water bottle" จึงยังคงจัดเป็น Noun (N)?',
        options: [
          { id: 'A', text: 'เพราะคำนามทุกคำในภาษาอังกฤษเปลี่ยนเป็น Adj ไม่ได้' },
          { id: 'B', text: 'เพราะ water ทำหน้าที่เป็น Noun Modifier ขยาย bottle โดยชนิดคำยังคงเป็น Noun' },
          { id: 'C', text: 'เพราะ water เป็นคำนามนับไม่ได้จึงเป็น Adj ไม่ได้' },
          { id: 'D', text: 'เพราะวางอยู่หลัง a จึงต้องเป็น Adj' },
        ],
        acceptedAnswers: ['B'],
        explanationTh: 'Noun Modifier คือคำนามที่ทำหน้าที่ขยายคำนามอื่น โดยยังคงชนิดคำเป็น Noun (N)',
        distractorExplanations: {
          A: 'เหตุผลที่ถูกต้องคือการแยก Word Class กับ Grammatical Function',
          C: 'ไม่เกี่ยวกับการนับได้หรือนับไม่ได้',
          D: 'หลัง a เป็น NP ที่มี bottle เป็นคำหลัก',
        },
      },
      {
        promptTh: 'ข้อใดใช้คำว่า "this" ได้ถูกต้องในฐานะ Determiner?',
        options: [
          { id: 'A', text: 'This is my pen.' },
          { id: 'B', text: 'Give this to Tom.' },
          { id: 'C', text: 'This pen writes smoothly.' },
          { id: 'D', text: 'I like this.' },
        ],
        acceptedAnswers: ['C'],
        explanationTh: 'This วางหน้าคำนาม pen เพื่อกำหนดนามวลี จึงเป็น Determiner',
        distractorExplanations: {
          A: 'This ยืนเดี่ยวเป็น Pronoun',
          B: 'this ยืนเดี่ยวเป็น Pronoun',
          D: 'this ยืนเดี่ยวเป็น Pronoun',
        },
      },
    ],
    summary: [
      'ชนิดคำของคำภาษาอังกฤษขึ้นอยู่กับตำแหน่งและบริบท เช่น water (N/V), fast (Adj/Adv), can (Modal/N), this (Det/Pron), to (P/Inf)',
      'ใช้คำข้างเคียงเป็นตัวทดสอบ: หลัง Det = N, หน้า N = Det/Adj, ขยาย V = Adv, to + NP = P, to + V-base = Inf',
      'แยกให้ออกระหว่าง Word Class (ชนิดคำ) กับ Grammatical Function (หน้าที่ เช่น Noun Modifier)',
    ],
    summaryEn: 'English word classes depend on syntactic context: use neighboring words and structural tests to distinguish homographs like water (N/V), fast (Adj/Adv), can (Modal/N), this (Det/Pron), and to (P/Inf).',
    relatedLessons: ['F-M01-L01', 'F-M01-L05', 'F-M02-L01'],
    nextLessonId: 'F-M02-L01',
  }),
];
