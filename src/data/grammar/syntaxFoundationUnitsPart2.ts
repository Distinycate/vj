// VISUAL SYNTAX FOUNDATION UNIT 318 (ผ่าประโยคความรวม & ประโยคความซ้อนแบบสี — จากง่ายสู่ประโยคยาวระดับข้อสอบ)
// ครอบคลุม Simple vs Compound (FANBOYS) vs Complex ครบทั้ง 3 อนุประโยค: Adverb Clause, Relative Clause และ Noun Clause

import type {
  DualModeLessonPlan,
  GrammarTeachingUnit,
  TeachingQuestionSlide,
} from './types.ts';

function makeQuestion(
  q: Omit<TeachingQuestionSlide, 'teacherScript'> & { teacherScript?: string },
): TeachingQuestionSlide {
  return {
    ...q,
    essentialVocab:
      q.essentialVocab && q.essentialVocab.length >= 2
        ? q.essentialVocab
        : [
            {
              term: 'main clause / subordinate clause',
              partOfSpeech: 'syntax',
              meaning: 'ประโยคหลัก (ยืนเดี่ยวได้) / อนุประโยคย่อย (มีคำเชื่อมเกาะหน้า)',
              usageNote: 'ตัดอนุประโยคย่อยออกจะเห็นประธานและกริยาหลักทันที',
            },
            {
              term: 'conjunction / relative pronoun',
              partOfSpeech: 'syntax',
              meaning: 'คำสันธานเชื่อมประโยค / สรรพนามเชื่อมขยายนาม (who/which/whose/where)',
              usageNote: 'จำนวนคำเชื่อม = จำนวน Verb แท้ - 1 เสมอ',
            },
          ],
    teacherScript:
      q.teacherScript ??
      `ให้เด็กแยกก้อนสีฟ้าอมเขียว (คำเชื่อม/อนุประโยค) ออกก่อน แล้วถามปากเปล่าว่าส่วนไหนคือประโยคหลัก (Main Clause) และส่วนไหนคือประโยคย่อย`,
  };
}

const UNIT_318_PLAN: DualModeLessonPlan = {
  defaultMode: '2w3p',
  recommendedCheatSheetId: 'sentence-syntax',
  twoW3P: {
    timeBudget: {
      warmUpMinutes: 6,
      presentMinutes: 16,
      practiceMinutes: 14,
      productionMinutes: 10,
      wrapUpMinutes: 4,
    },
    warmUp: {
      hookPrompt:
        'ชูประโยคสั้น 2 ประโยค "The boy is my friend." + "He won the prize." แล้วถามเด็กว่าจะยุบรวมให้เป็นประโยคเดียวที่ดูโปรขึ้นได้กี่แบบ? (เชื่อมด้วย and / because / who)',
      quickCheckQuestions: [
        'ใน 1 ประโยคที่ไม่มีคำเชื่อม มีกริยาแท้ (Verb สีแดง) ได้กี่ตัว?',
        'ประโยค "Although it rained, but we played." ผิดตรงไหน?',
      ],
      activityNote:
        'ใช้ปุ่ม "ซ่อนสีให้เด็กทายปากเปล่า" แล้วให้เด็กชี้หาคำเชื่อมสีฟ้าอมเขียว (Conj/Rel) ก่อนเสมอ ทุกครั้งที่เห็นประโยคยาว!',
    },
    present: {
      focusSlideHint:
        'สอนทีละขั้น: 1) ความรวม FANBOYS (น้ำหนักเท่ากัน) → 2) ความซ้อน Adverb Clause (เหตุ/ขัดแย้ง/เวลา) → 3) ความซ้อน Relative Clause แทรกกลางขยายนาม → 4) ความซ้อน Noun Clause (ทั้งก้อน = นาม 1 ตัว)',
      notebookSummaryTarget:
        'วาดผัง 4 กล่อง: Simple (1 S+V) • Compound (S+V , FANBOYS S+V) • Complex 3 ชนิด (Adverb / Relative / Noun Clause)',
    },
    practice: {
      guidedModeTip:
        'ทำแบบฝึกหัด 15 ข้อร่วมกันหน้าห้อง ฝึกนับจำนวน Verb แท้กับจำนวนคำเชื่อม: สูตรทอง = "จำนวนคำเชื่อม = จำนวน Verb แท้ - 1"',
      channels: {
        system: {
          title: 'ทบทวนผังประโยคความรวม-ความซ้อน และโจทย์ 15 ข้อใน /challenge/grammar',
          steps: [
            'เปิดบท Syntax Part 2 แล้วฝึกแยก Main Clause กับ Subordinate Clause',
            'ทำโจทย์ 15 ข้อให้ครบทั้ง Simple/Compound/Complex',
          ],
          resourceRef: '/challenge/grammar',
          deliverable: 'แยกประโยคหลัก-ประโยคย่อยและเลือกคำเชื่อมถูกครบ 15 ข้อ',
        },
        paper: {
          title: 'ใบงานใส่วงเล็บ [] ผ่าประโยคยาวระดับข้อสอบ',
          steps: ['ใส่วงเล็บ [] ครอบอนุประโยคซ้อน แล้วขีดเส้นใต้ประธาน-กริยาหลักนอกวงเล็บ'],
          deliverable: 'ผ่าโครงสร้างประโยคยาว 5 ข้อได้ถูกต้อง',
        },
        notebook: {
          title: 'จดสูตรนับคำเชื่อม + กฎ 3 อนุประโยคลงสมุด',
          steps: ['จดตัวอย่าง Adverb Clause, Relative Clause, Noun Clause อย่างละ 1 ประโยคพร้อมสี'],
          deliverable: 'หน้าสรุป Complex Sentences 1 หน้า',
        },
      },
    },
    production: {
      productionGoal:
        'ให้นักเรียนเขียน "ประโยคเชื่อมชีวิตจริง" 3 ประโยคด้วยตัวเอง: 1) ประโยคความรวม (but/so) 2) ประโยคความซ้อน (because/although) 3) ประโยคที่มี Relative Clause (who/which)',
      peerCheckPrompt:
        'ตรวจกับเพื่อน 2 จุด: 1) ใส่คำเชื่อม 1 ตัวต่อกริยาแท้ 2 ตัวใช่ไหม 2) ไม่ใส่ although คู่กับ but ซ้อนกันใช่ไหม',
      channels: {
        system: {
          title: 'เทียบโครงสร้างกับคัมภีร์ Sentence Syntax',
          steps: ['เปิด /challenge/grammar-bible?topic=sentence-syntax เช็กกฎลูกน้ำและตัวเชื่อม'],
          resourceRef: '/challenge/grammar-bible?topic=sentence-syntax',
          deliverable: 'ประโยคที่ตรวจทานแล้ว 3 ประโยค',
        },
        paper: {
          title: 'เกมต่อประโยค 2 ท่อน (Clause Combiner)',
          steps: ['รับประโยคสั้น 2 ท่อน แล้วรวมเป็นประโยคซ้อนด้วยคำเชื่อมที่เหมาะสม'],
          deliverable: 'รวมประโยคถูกต้อง 3 ชุด',
        },
        notebook: {
          title: 'เขียน 3 ประโยคพร้อมวงเล็บ [] ระบุอนุประโยคย่อย',
          steps: ['เขียนประโยค Compound, Adverb Clause, และ Relative Clause อย่างละ 1 ประโยค'],
          deliverable: 'งานเขียน 3 ประโยคในสมุด',
        },
      },
    },
    wrapUp: {
      exitTicketPrompt:
        'ถามปากเปล่า: ในประโยค "The girl [who sits near the window] always helps friends [when they have problems]." ประโยคหลัก (Main Clause) จริงๆ เหลือแค่คำว่าอะไรบ้าง?',
      summaryTakeaway:
        'สูตรทองผ่าประโยคยาว: 1) นับ Verb แท้ 2) วงเล็บตัดอนุประโยคซ้อน [who.../when.../that...] ออก 3) เหลือแกนหลัก S + V ที่อ่านเข้าใจทันที!',
    },
  },
  tbl: {
    taskType: 'problem_solving',
    focusType: 'focused',
    realWorldContext: 'เป็นบรรณาธิการข่าวโรงเรียน แก้ไขประโยคสั้นกระท่อนกระแท่นให้เป็นประโยคความรวมและประโยคความซ้อนที่สละสลวย',
    timeBudget: {
      preTaskMinutes: 8,
      taskMinutes: 15,
      planningMinutes: 8,
      reportMinutes: 7,
      analysisMinutes: 7,
      practiceMinutes: 5,
    },
    preTask: {
      hookPrompt:
        'ชูประโยคสั้น 2 ท่อน "The boy is my friend." + "He won the prize." แล้วถามเด็กว่าจะเชื่อมให้เป็นประโยคเดียวอย่างไรให้ดูโปรขึ้น',
      schemaQuestions: [
        'ในประโยคที่มี Verb แท้ 2 ตัว ต้องมีคำเชื่อมกี่ตัว?',
        'ทำไมประโยค "Although it rained, but we played." จึงผิดไวยากรณ์?',
      ],
      taskFraming:
        'รับข้อความข่าวสั้นๆ 6 ประโยคที่เขียนแยกเป็นท่อนๆ แล้วช่วยกันเชื่อมให้เหลือ 3 ประโยคที่อ่านลื่นไหลด้วย FANBOYS, because/although, และ who/which',
      usefulLanguage: [
        { phrase: '..., but ... / ..., so ...', meaning: 'เชื่อมประโยคความรวม (Compound)' },
        { phrase: 'Although S+V, S+V.', meaning: 'เชื่อมขัดแย้งความซ้อน (ห้ามมี but ซ้ำ)' },
        { phrase: 'The student who + V ... is ...', meaning: 'Relative Clause แทรกกลางขยายประธาน' },
      ],
    },
    taskCycle: {
      taskGoal: 'เชื่อมประโยคสั้น 6 ท่อนเป็นย่อหน้าข่าวสั้น 3 ประโยคพร้อมระบุสีของ Main Clause vs Sub-Clause',
      communicationGap: 'แต่ละกลุ่มเลือกคำเชื่อมต่างกันแล้วนำมาเทียบความหมายและโครงสร้างหน้าห้อง',
      outcome: 'ย่อหน้าข่าวสั้น 3 ประโยคที่ครบทั้ง Compound และ Complex พร้อมวงเล็บระบุอนุประโยคย่อย',
      channels: {
        system: {
          title: 'เทียบกฎในคัมภีร์ Sentence Syntax',
          steps: ['เปิด /challenge/grammar-bible?topic=sentence-syntax เช็กคำเชื่อมและเครื่องหมายลูกน้ำ'],
          resourceRef: '/challenge/grammar-bible?topic=sentence-syntax',
          deliverable: 'ย่อหน้าข่าว 3 ประโยคที่ถูกไวยากรณ์',
        },
        paper: {
          title: 'กระดาษเชื่อมประโยคเป็นกลุ่ม',
          steps: ['เขียนประโยคที่เชื่อมแล้วพร้อมขีดสีฟ้าอมเขียวใต้คำเชื่อม'],
          deliverable: 'ย่อหน้าข่าว 1 แผ่น',
        },
        notebook: {
          title: 'จดประโยคตัวอย่างที่ดีที่สุดลงสมุด',
          steps: ['คัดลอกพร้อมระบุว่าแต่ละประโยคเป็น Compound หรือ Complex'],
          deliverable: 'บันทึก 3 ประโยคในสมุด',
        },
      },
      planningChecklist: [
        'ไม่มี Comma Splice (ไม่เชื่อม 2 ประโยคด้วยลูกน้ำอย่างเดียว)',
        'ไม่ใส่ Although คู่ but ซ้อนกัน',
        'Relative Clause แทรกกลางมี Main Verb ครบ',
      ],
      reportFormat: 'ตัวแทนกลุ่มอ่านย่อหน้าข่าวหน้าห้อง เพื่อนช่วยกันวงกลมหา Main Verb ตัวจริง',
      teacherFeedbackFocus: 'ชี้จุดผิดยอดฮิต: Comma Splice, คำเชื่อมซ้อน 2 ตัว และ Noun Clause คำถามอ้อมห้ามสลับ V หน้า S',
    },
    languageFocus: {
      noticingPrompts: [
        'เมื่อตัดวงเล็บ [who/which...] ออกแล้ว ประโยคหลักยังเหลือ S + V ครบหรือไม่?',
        'ทำไม Noun Clause ที่เป็นประธาน ([What he said]...) ต้องใช้กริยาเอกพจน์เสมอ?',
      ],
      cheatSheetId: 'sentence-syntax',
      followUpHomework: 'เขียนประโยคความรวม (FANBOYS) 1 ข้อ + ความซ้อน Adverb Clause 1 ข้อ + Relative Clause 1 ข้อลงสมุด',
    },
  },
};

export const SYNTAX_UNIT_318: GrammarTeachingUnit = {
  unitNumber: 318,
  id: 'syntax-318-compound-complex-clauses',
  title: 'Unit 318 [ปูพื้นฐาน Syntax 2]: ผ่าประโยคความรวม & ประโยคความซ้อน (Compound • Adverb / Relative / Noun Clauses)',
  subtitle:
    'ต่อยอดจากประโยคพื้นฐานสู่ประโยคยาว! แยกประโยคหลัก-ประโยคย่อยด้วยสี ตั้งแต่ FANBOYS, because/although, who/which แทรกกลาง ไปจนถึง Noun Clause',
  gradeLevel: 'M2',
  gradeLabel: 'ปูพื้นฐาน Syntax ขั้นต่อยอด (ม.2–ม.ปลาย)',
  category: 'foundation',
  categoryLabel: 'Syntax & ประโยคความซ้อน',
  durationMinutes: 50,
  cefrBand: 'A2',
  thaiStandards: ['ต 1.1', 'ต 1.3', 'ต 2.2'],
  targetSkills: ['reading', 'writing'],
  l1InterferenceFocus: [
    'เชื่อม 2 ประโยคด้วยลูกน้ำอย่างเดียวโดยไม่ใส่คำเชื่อม (Comma Splice)',
    'ใส่คำเชื่อมซ้อน 2 ตัวแบบภาษาไทย ("แม้ว่า...แต่..." → Although..., but...)',
    'เห็น Relative Clause แทรกกลางแล้วลืมใส่กริยาหลักให้ประธานตัวแรก',
  ],
  onetPartFocus: 'แยก Simple / Compound / Complex Sentences • ผ่าประโยคยาว Reading & Writing',
  goldenTrick:
    'กฎทองนับกริยา: "1 ประโยคมี Verb แท้กี่ตัว ต้องมีคำเชื่อม = (จำนวน Verb แท้ - 1)" และห้ามใช้ลูกน้ำ (,) เชื่อม 2 ประโยคเดี่ยวๆ โดยไม่มีคำเชื่อม!',
  overview:
    'สอนให้เด็กที่กลัวประโยคภาษาอังกฤษยาวๆ มองโครงสร้างออกเป็นบล็อกสีชัดเจน: แยกประโยคความเดี่ยว (Simple), ประโยคความรวม (Compound ด้วย FANBOYS), และประโยคความซ้อน (Complex) ครบทั้ง 3 ชนิด (Adverb Clause, Relative Clause, Noun Clause) พร้อมสูตรผ่าประโยคยาวระดับข้อสอบ',
  dualModePlan: UNIT_318_PLAN,
  conceptSlides: [
    // ─────────────────────────────────────────────────────────────────────────
    // SLIDE 1: SIMPLE vs COMPOUND (FANBOYS)
    // ─────────────────────────────────────────────────────────────────────────
    {
      slideTitle: '1. ประโยคความเดี่ยว (Simple) vs ประโยคความรวม (Compound: , FANBOYS)',
      keyFormula:
        'Simple = [🔵 S + 🔴 V]  |  Compound = [🔵 S₁ + 🔴 V₁] , + [🩵 FANBOYS (for/and/nor/but/or/yet/so)] + [🔵 S₂ + 🔴 V₂]',
      bulletPoints: [
        '【Simple Sentence (ประโยคความเดี่ยว)】 มีชุด ประธาน + กริยาแท้ เพียง 1 ชุดหลัก แม้จะมีคำขยายยาวแค่ไหนก็ยังเป็น Simple (เช่น The tall boy in the room plays football every day.)',
        '【Compound Sentence (ประโยคความรวม)】 เอาประโยคสมบูรณ์ 2 ประโยค (น้ำหนักเท่ากัน ยืนเดี่ยวได้ทั้งคู่) มาเชื่อมด้วยลูกน้ำ + FANBOYS (For, And, Nor, But, Or, Yet, So)',
        '【กฎเหล็กห้ามทำ Comma Splice!】 ห้ามเชื่อม 2 ประโยคด้วยลูกน้ำ (,) เฉยๆ เช่น ❌ "It rained, we stayed home." ➔ ต้องใส่คำเชื่อมเสมอ ✅ "It rained, so we stayed home."',
        '【สูตรนับคำเชื่อม】 ประโยคมีกริยาแท้ (สีแดง) 2 ตัว = ต้องมีคำเชื่อม (สีฟ้าอมเขียว) 1 ตัวเสมอ!',
      ],
      signalTable: [
        {
          categoryBadge: '🩵 สูตรจำ FANBOYS 7 ตัว',
          colorTheme: 'blue',
          signal: 'F (for เพราะ) • A (and และ) • N (nor และไม่) • B (but แต่) • O (or หรือ) • Y (yet แต่กระนั้น) • S (so ดังนั้น)',
          ruleOrMeaning: 'เชื่อมประโยคสมบูรณ์ 2 ประโยคที่มีความสำคัญเท่ากัน (ใส่ลูกน้ำหน้าตัวเชื่อมเสมอ)',
          example: 'The test was hard, yet every student tried their best.',
          exampleTranslation: 'ข้อสอบค่อนข้างยาก แต่กระนั้นนักเรียนทุกคนก็พยายามอย่างเต็มที่',
        },
      ],
      syntaxBreakdowns: [
        {
          levelBadge: 'ตัวอย่างที่ 1: ประโยคความรวม (Compound) เชื่อมด้วย , but',
          patternFormula: '[🔵 S₁] + [🔴 V₁] + [🟢 O₁] , + [🩵 Conj] + [🔵 S₂] + [🔴 V₂] + [🟢 O₂]',
          sentence: 'Ploy loves English grammar, but her brother prefers science.',
          translation: 'พลอยชอบแกรมม่าภาษาอังกฤษ แต่น้องชายของเธอชอบวิทยาศาสตร์มากกว่า',
          tokens: [
            { text: 'Ploy', role: 'noun_subject', posTag: 'S₁', thaiRole: 'ประธานท่อน 1' },
            { text: 'loves', role: 'verb', posTag: 'V₁', thaiRole: 'กริยาแท้ตัวที่ 1' },
            { text: 'English grammar,', role: 'object_complement', posTag: 'O₁', thaiRole: 'กรรมท่อน 1' },
            {
              text: 'but',
              role: 'conjunction_clause',
              posTag: 'FANBOYS (ขัดแย้ง)',
              thaiRole: 'คำเชื่อมความรวม (แต่)',
              tip: 'เชื่อมประโยค 2 ท่อนที่สมบูรณ์ทั้งคู่ จึงต้องมีลูกน้ำ (,) ข้างหน้า but เสมอ',
            },
            { text: 'her brother', role: 'noun_subject', posTag: 'S₂', thaiRole: 'ประธานท่อน 2' },
            { text: 'prefers', role: 'verb', posTag: 'V₂', thaiRole: 'กริยาแท้ตัวที่ 2' },
            { text: 'science.', role: 'object_complement', posTag: 'O₂', thaiRole: 'กรรมท่อน 2' },
          ],
          trickNote: 'นับสีแดงได้ 2 ตัว (loves, prefers) จึงต้องมีตัวเชื่อมสีฟ้าอมเขียว 1 ตัว (but) คั่นตรงกลาง!',
        },
        {
          levelBadge: 'ตัวอย่างที่ 2: ประโยคความรวมบอกผลลัพธ์ (, so) vs ประโยคเดี่ยวกริยา 2 ตัว',
          patternFormula: '[🔵 S₁] + [🔴 V₁] , + [🩵 so] + [🔵 S₂] + [🔴 V₂] + [🟢 O₂]',
          sentence: 'The bus arrived late, so the students missed the first class.',
          translation: 'รถบัสมาสาย ดังนั้นนักเรียนจึงเข้าเรียนคาบแรกไม่ทัน',
          tokens: [
            { text: 'The bus', role: 'noun_subject', posTag: 'S₁', thaiRole: 'ประธาน 1 (รถบัส)' },
            { text: 'arrived', role: 'verb', posTag: 'V₁', thaiRole: 'กริยาแท้ 1 (มาถึง)' },
            { text: 'late,', role: 'adverb', posTag: 'Adv', thaiRole: 'ขยายกริยา (สาย)' },
            {
              text: 'so',
              role: 'conjunction_clause',
              posTag: 'FANBOYS (ผลลัพธ์)',
              thaiRole: 'เชื่อมผลลัพธ์ (ดังนั้น)',
              tip: 'ด้านหน้าคือสาเหตุ ด้านหลังคือผลลัพธ์ ➔ ใช้ , so',
            },
            { text: 'the students', role: 'noun_subject', posTag: 'S₂', thaiRole: 'ประธาน 2 (นักเรียน)' },
            { text: 'missed', role: 'verb', posTag: 'V₂', thaiRole: 'กริยาแท้ 2 (พลาด)' },
            { text: 'the first class.', role: 'object_complement', posTag: 'O₂', thaiRole: 'กรรม 2 (คาบแรก)' },
          ],
          trickNote: 'แยกให้ออก: ถ้าไม่มีประธานตัวที่ 2 (She woke up and ran.) เป็น Simple กริยาคู่ แต่ถ้ามีประธานใหม่หลังตัวเชื่อม เป็น Compound!',
        },
      ],
      commonTrap: {
        trap: '❌ The exam was easy, everyone passed it. (เอาลูกน้ำเชื่อม 2 ประโยคโดยไม่มีคำเชื่อม!)',
        howToFix: '✅ ใส่คำเชื่อม FANBOYS หลังลูกน้ำ: The exam was easy, so everyone passed it.',
      },
      teacherScript:
        'ชู 2 นิ้วถามเด็ก: "ถ้าในประโยคมี Verb แท้ 2 ตัว ต้องมีสะพาน (คำเชื่อม) กี่ตัว?" คำตอบคือ 1 ตัวเสมอ ห้ามเชื่อมด้วยลูกน้ำเปล่าๆ!',
    },

    // ─────────────────────────────────────────────────────────────────────────
    // SLIDE 2: COMPLEX TYPE 1 — ADVERB CLAUSE
    // ─────────────────────────────────────────────────────────────────────────
    {
      slideTitle: '2. ประโยคความซ้อน แบบที่ 1 — Adverb Clause (เหตุผล • ขัดแย้ง • เวลา • เงื่อนไข)',
      keyFormula:
        '[🔵 ประโยคหลัก Main Clause] + [🩵 คำเชื่อม + S + V]   |   หรือสลับหน้า: [🩵 คำเชื่อม + S + V] , + [🔵 ประโยคหลัก Main Clause]',
      bulletPoints: [
        '【ประโยคความซ้อน (Complex) ต่างจาก Compound อย่างไร?】 มี 1 "ประโยคหลัก (Main Clause)" ที่ยืนเดี่ยวได้ + 1 "ประโยคย่อย (Subordinate Clause)" ที่ขึ้นต้นด้วยคำเชื่อม (because / although / when / if) ซึ่งยืนเดี่ยวๆ ไม่สมบูรณ์!',
        '【Adverb Clause ทำหน้าที่เหมือน Adverb ขนาดยักษ์】 ใช้ขยายประโยคหลักเพื่อบอกว่า ทำไม (because/since), แม้ว่า (although/even though), เมื่อไร (when/while/before/after), หรือเงื่อนไขอะไร (if/unless)',
        '【กฎลูกน้ำ (,) ง่ายนิดเดียว!】 ถ้าเอาอนุประโยคย่อยขึ้นต้นประโยค ➔ ต้องใส่ลูกน้ำ (,) คั่นก่อนเข้าประโยคหลัก! แต่ถ้าวางประโยคหลักขึ้นก่อน ➔ ไม่ต้องใส่ลูกน้ำ',
        '【กฎเหล็กห้ามแปลตรงตัวจากไทย!】 ห้ามใส่ Although คู่กับ but และห้ามใส่ Because คู่กับ so ในประโยคเดียวกันเด็ดขาด (เลือกใช้แค่ 1 ตัว!)',
      ],
      signalTable: [
        {
          categoryBadge: '🩵 คำเชื่อม Adverb Clause 4 กลุ่ม',
          colorTheme: 'emerald',
          signal: 'เหตุ: because / since • แย้ง: although / even though • เวลา: when / while / before / after • เงื่อนไข: if / unless',
          ruleOrMeaning: 'ทุกคำในกลุ่มนี้ต้องตามด้วย [ประธาน + กริยา] ครบชุดเสมอ!',
          example: 'Although the weather was stormy, the school festival continued.',
          exampleTranslation: 'แม้ว่าอากาศจะมีพายุ แต่งานเทศกาลโรงเรียนก็ยังคงดำเนินต่อไป (สังเกต: มีลูกน้ำคั่น ไม่มี but!)',
        },
      ],
      syntaxBreakdowns: [
        {
          levelBadge: 'ตัวอย่างที่ 1: เอาประโยคย่อย (Although + S + V) ขึ้นต้นประโยค',
          patternFormula: '[🩵 Conj + S + V (ประโยคย่อย)] , + [🔵 Main S] + [🔴 Main V] + [🟢 Main O]',
          sentence: 'Although he had no strong background, he mastered English syntax.',
          translation: 'แม้ว่าเขาจะไม่มีพื้นฐานแน่นมาก่อน เขาก็เข้าใจโครงสร้างภาษาอังกฤษได้เป็นอย่างดี',
          tokens: [
            {
              text: 'Although',
              role: 'conjunction_clause',
              posTag: 'Sub-Conj (ขัดแย้ง)',
              thaiRole: 'คำเชื่อมประโยคย่อย (แม้ว่า)',
              tip: 'พอมี Although นำหน้า ก้อนนี้จะกลายเป็น "ประโยคย่อย" ทันที และห้ามใส่ but ที่ท่อนหลัง!',
            },
            {
              text: 'he had no strong background,',
              role: 'conjunction_clause',
              posTag: 'Adverb Clause (S+V)',
              thaiRole: 'อนุประโยคย่อย (ต้องมี , คั่น)',
              tip: 'ยืนเดี่ยวไม่ได้เพราะมี Although เกาะอยู่ ต้องปิดท้ายด้วยลูกน้ำ (,) ก่อนเข้าประโยคหลัก',
            },
            { text: 'he', role: 'noun_subject', posTag: 'Main Subject', thaiRole: 'ประธานหลัก' },
            { text: 'mastered', role: 'verb', posTag: 'Main Verb', thaiRole: 'กริยาหลัก (เชี่ยวชาญ)' },
            {
              text: 'English syntax.',
              role: 'object_complement',
              posTag: 'Main Object',
              thaiRole: 'กรรมหลัก',
            },
          ],
          trickNote: 'สลับที่กันได้: "He mastered English syntax although he had no strong background." (เอาหลักขึ้นก่อน ไม่ต้องใส่ลูกน้ำ!)',
        },
        {
          levelBadge: 'ตัวอย่างที่ 2: เอาประโยคหลักขึ้นก่อน + ประโยคย่อยบอกเวลา (when + S + V)',
          patternFormula: '[🔵 Main S] + [🔴 Main V] + [🟢 Main O] + [🩵 when + S + V (ประโยคย่อย)]',
          sentence: 'The students smiled happily when the teacher showed the color chart.',
          translation: 'นักเรียนยิ้มอย่างมีความสุขเมื่อคุณครูเปิดแผนภูมิสีให้ดู',
          tokens: [
            { text: 'The students', role: 'noun_subject', posTag: 'Main Subject', thaiRole: 'ประธานหลัก' },
            { text: 'smiled', role: 'verb', posTag: 'Main Verb', thaiRole: 'กริยาหลัก (ยิ้ม)' },
            { text: 'happily', role: 'adverb', posTag: 'Adv (Manner)', thaiRole: 'ขยายกริยา (อย่างมีความสุข)' },
            {
              text: 'when',
              role: 'conjunction_clause',
              posTag: 'Sub-Conj (เวลา)',
              thaiRole: 'เชื่อมเวลา (เมื่อ)',
            },
            {
              text: 'the teacher showed the color chart.',
              role: 'conjunction_clause',
              posTag: 'Adverb Clause (S+V)',
              thaiRole: 'อนุประโยคบอกเวลา (S+V)',
              tip: 'ขยายประโยคหลักทั้งหมดว่า "ยิ้มเมื่อไร?"',
            },
          ],
          trickNote: 'วิธีแยกประโยคหลักใน 2 วินาที: ท่อนที่ "ไม่มีคำเชื่อมเกาะอยู่ข้างหน้า" คือประโยคหลัก (Main Clause) เสมอ!',
        },
      ],
      commonTrap: {
        trap: '❌ Because I was sick, so I stayed at home. / Although she is young, but she is very wise.',
        howToFix: '✅ ตัดตัวเชื่อมส่วนเกินออก 1 ตัว: Because I was sick, I stayed at home. / Although she is young, she is very wise.',
      },
      teacherScript:
        'ย้ำกับเด็กว่าภาษาอังกฤษใช้ "คำเชื่อม 1 ตัว = สะพาน 1 อัน" ใส่ทั้ง Because และ so พร้อมกันเหมือนสร้างสะพานซ้อนกันสองอัน พังทันที!',
    },

    // ─────────────────────────────────────────────────────────────────────────
    // SLIDE 3: COMPLEX TYPE 2 — RELATIVE CLAUSE (อนุประโยคขยายคำนามแทรกกลาง!)
    // ─────────────────────────────────────────────────────────────────────────
    {
      slideTitle: '3. ประโยคความซ้อน แบบที่ 2 — Relative Clause (อนุประโยคขยายนามแทรกกลางประโยค!)',
      keyFormula: '[🔵 ประธานตัวจริง] + [🩵 who / which / whose / where / that + ส่วนขยาย] + [🔴 กริยาหลักของประธานตัวจริง!]',
      bulletPoints: [
        '【Relative Clause ทำหน้าที่เหมือน Adjective ขนาดยักษ์!】 แทนที่จะขยายด้วยคำเดียว (a tall boy) เราขยายคำนามด้วยประโยคย่อยที่วาง "ติดหลังคำนามนั้นทันที" (the boy [who sits next to me])',
        '【เลือกคำเชื่อม 4 ตัวหลักใน 2 วินาที】 who = คน | which = สัตว์/สิ่งของ | whose + นาม = ของใคร | where = สถานที่ (ที่ซึ่ง)',
        '【กับดักที่เด็กงงที่สุดเมื่ออ่านประโยคยาว!】 Relative Clause ชอบ "แทรกกลาง" คั่นระหว่าง ประธานตัวจริง กับ กริยาหลัก ทำให้ประธานกับกริยาอยู่ห่างกันมาก!',
        '【สูตรวงเล็บตัดกลาง】 เห็น who/which/that แทรกกลางประโยค ให้ใส่วงเล็บ [who...] ครอบตั้งแต่ตัวเชื่อมไปจนก่อนถึง Verb แท้ตัวที่ 2 ➔ Verb แท้ตัวที่ 2 นั่นแหละคือกริยาหลักของประธานตัวแรก!',
      ],
      signalTable: [
        {
          categoryBadge: '🩵 คำเชื่อมขยายนาม (Relative)',
          colorTheme: 'purple',
          signal: 'คน + who  |  สิ่งของ + which  |  เจ้าของ + whose + นาม  |  สถานที่ + where',
          ruleOrMeaning: 'วางติดหลังคำนามที่ต้องการขยายทันที แล้วใส่วงเล็บครอบเพื่อดูโครงสร้างหลักง่ายขึ้น',
          example: 'The book [which I borrowed yesterday] is very useful.',
          exampleTranslation: 'หนังสือ [ซึ่งฉันยืมมาเมื่อวาน] มีประโยชน์มาก (แกนหลักคือ The book is very useful)',
        },
      ],
      syntaxBreakdowns: [
        {
          levelBadge: 'ตัวอย่างที่ 1: Relative Clause แทรกกลางประโยค (ขยายประธานที่เป็นคน)',
          patternFormula: '[🔵 Real S] + [🩵 who + V (ขยาย S)] + [🔴 Main Verb] + [🟢 Main Comp]',
          sentence: 'The student who practices every day becomes confident quickly.',
          translation: 'นักเรียน [ผู้ซึ่งฝึกฝนทุกวัน] กลายเป็นคนมั่นใจได้อย่างรวดเร็ว',
          tokens: [
            { text: 'The student', role: 'noun_subject', posTag: 'Real Subject (เอกพจน์)', thaiRole: 'ประธานตัวจริง' },
            {
              text: 'who practices every day',
              role: 'conjunction_clause',
              posTag: 'Relative Clause (ขยาย student)',
              thaiRole: 'อนุประโยคขยายประธาน (ตัดออกในใจได้!)',
              tip: 'practices เป็นกริยาในวงเล็บ (ขยาย student) ยังไม่ใช่กริยาหลักของประโยค!',
            },
            {
              text: 'becomes',
              role: 'verb',
              posTag: 'Main Verb (ตัวที่ 2!)',
              thaiRole: 'กริยาหลักของ The student',
              tip: 'พอลบ [who practices every day] ออก จะเหลือ "The student becomes confident" — กริยาหลักผันเติม -s ตาม The student!',
            },
            { text: 'confident', role: 'object_complement', posTag: 'Adj (Comp)', thaiRole: 'ส่วนเติมเต็ม (มั่นใจ)' },
            { text: 'quickly.', role: 'adverb', posTag: 'Adv (Manner)', thaiRole: 'อย่างรวดเร็ว' },
          ],
          trickNote: 'เจอ 2 กริยาติดกัน (practices ... becomes) อย่าตกใจ! ตัวแรกอยู่ในวงเล็บ [who...] ส่วนตัวที่ 2 คือกริยาหลักของประธาน!',
        },
        {
          levelBadge: 'ตัวอย่างที่ 2: Relative Clause ขยายกรรมท้ายประโยค (สิ่งของ + which)',
          patternFormula: '[🔵 S] + [🔴 V] + [🟢 Object] + [🩵 which + S + V (ขยาย Object)]',
          sentence: 'We visited the museum which displays ancient Thai coins.',
          translation: 'พวกเราไปเยี่ยมชมพิพิธภัณฑ์ [ซึ่งจัดแสดงเหรียญไทยโบราณ]',
          tokens: [
            { text: 'We', role: 'noun_subject', posTag: 'Subject', thaiRole: 'ประธาน' },
            { text: 'visited', role: 'verb', posTag: 'Main Verb', thaiRole: 'กริยาหลัก (เยี่ยมชม)' },
            { text: 'the museum', role: 'object_complement', posTag: 'Object (สิ่งของ)', thaiRole: 'กรรม (พิพิธภัณฑ์)' },
            {
              text: 'which',
              role: 'conjunction_clause',
              posTag: 'Relative (สิ่งของ)',
              thaiRole: 'ซึ่ง (แทน museum)',
              tip: 'ใช้ which เพราะคำนามข้างหน้าคือ the museum (สิ่งของ/สถานที่ในฐานะประธานของ displays)',
            },
            {
              text: 'displays ancient Thai coins.',
              role: 'conjunction_clause',
              posTag: 'Relative Clause (V+O)',
              thaiRole: 'ส่วนขยาย museum',
              tip: 'displays เติม -s เพราะ which แทน the museum (1 แห่ง)',
            },
          ],
          trickNote: 'เช็กคำนามด้านหน้าช่องว่างเสมอ: คนใช้ who | สิ่งของใช้ which | แสดงเจ้าของ (+ นาม) ใช้ whose!',
        },
      ],
      commonTrap: {
        trap: '❌ The girl who sits in the front row very smart. (ลืมใส่กริยาหลัก "is" หลัง Relative Clause!)',
        howToFix: '✅ ตัด [who sits in the front row] ออกแล้วเช็ก: The girl ___ very smart ➔ ต้องเติม is!',
      },
      teacherScript:
        'เอามือปิดก้อนสีฟ้าอมเขียว [who practices every day] บนจอให้เด็กดู แล้วอ่านประโยคที่เหลือ เด็กจะร้องอ๋อทันทีว่าทำไมต้องมีกริยาหลักตัวที่ 2!',
    },

    // ─────────────────────────────────────────────────────────────────────────
    // SLIDE 4: COMPLEX TYPE 3 — NOUN CLAUSE & 4-STEP LONG SENTENCE DISSECTOR
    // ─────────────────────────────────────────────────────────────────────────
    {
      slideTitle: '4. ประโยคความซ้อน แบบที่ 3 — Noun Clause (ทั้งก้อน = นาม 1 ตัว) + สูตรผ่าประโยคยาว 4 ขั้น',
      keyFormula:
        'Noun Clause = [🩵 that / what / whether / where + S + V] (แทนที่ช่อง 🔵 ประธาน หรือ 🟢 กรรม ได้ทั้งก้อน!)',
      bulletPoints: [
        '【Noun Clause คืออะไร?】 คือ "อนุประโยคที่ทำหน้าที่เหมือนคำนาม 1 ก้อน" สามารถเอาไปวางเป็นกรรมหลังกริยา (I know [that you can do it]) หรือเป็นประธานหน้ากริยาหลัก ([What she said] surprised everyone)',
        '【กฎเหล็ก Noun Clause เป็นประธาน】 อนุประโยค Noun Clause 1 ก้อน ถือเป็น "เอกพจน์" เสมอ! (เช่น [What you need] IS practice — ใช้ is เสมอ!)',
        '【กฎเรียงคำถามใน Noun Clause!】 ห้ามเอา do/does/did หรือ is/are มาวางหน้าประธานใน Noun Clause เด็ดขาด! ต้องเรียงเป็น [WH + S + V] เสมอ (I don’t know [where he lives] ❌ ไม่ใช่ where does he live!)',
        '【สูตรผ่าประโยคยาว 4 ขั้น (ใช้ได้กับทุกข้อสอบ Reading/Writing)】 1) วงกลม Verb แท้ทั้งหมด → 2) หาคำเชื่อมสีฟ้าอมเขียว → 3) วงเล็บครอบ Prep+N และอนุประโยคย่อย → 4) อ่านแกนหลัก S + V + O ที่เหลือ!',
      ],
      signalTable: [
        {
          categoryBadge: '🩵 Noun Clause เป็นกรรม vs ประธาน',
          colorTheme: 'amber',
          signal: 'S + know / think / believe / hope + [that / what / where + S + V]   |   [What / That + S + V] + V.เอกพจน์',
          ruleOrMeaning: 'แทนที่คำว่า "สิ่งนั้น / เรื่องนั้น (it)" ได้ทั้งก้อน และในคำถามอ้อมต้องเรียง S + V เสมอ',
          example: 'Everyone knows [that daily practice builds confidence].',
          exampleTranslation: 'ทุกคนรู้ [ว่าการฝึกทุกวันสร้างความมั่นใจ] (ทั้งก้อนในวงเล็บคือกรรมของ knows)',
        },
      ],
      syntaxBreakdowns: [
        {
          levelBadge: 'ตัวอย่างที่ 1: Noun Clause ทำหน้าที่เป็น "กรรม" (แทนคำว่า it ได้ทั้งก้อน!)',
          patternFormula: '[🔵 S] + [🔴 V] + [🩵 Noun Clause = กรรมทั้งก้อน (WH + S + V)]',
          sentence: 'I understand why sentence structure is so important.',
          translation: 'ฉันเข้าใจ [ว่าทำไมโครงสร้างประโยคจึงสำคัญมาก]',
          tokens: [
            { text: 'I', role: 'noun_subject', posTag: 'Main Subject', thaiRole: 'ประธานหลัก' },
            { text: 'understand', role: 'verb', posTag: 'Main Verb', thaiRole: 'กริยาหลัก (เข้าใจ)' },
            {
              text: 'why',
              role: 'conjunction_clause',
              posTag: 'Noun Clause Marker',
              thaiRole: 'เชื่อมคำถามอ้อม (ทำไม)',
              tip: 'หลัง why ในประโยคบอกเล่า ต้องเรียงเป็น ประธาน + กริยา (ห้ามใช้ why is sentence structure!)',
            },
            {
              text: 'sentence structure is so important.',
              role: 'conjunction_clause',
              posTag: 'Noun Clause (S + V + C)',
              thaiRole: 'ก้อนกรรมของ understand (= it)',
              tip: 'ลองแทนทั้งก้อน [why sentence structure is so important] ด้วยคำว่า "it" ➔ "I understand it." ได้พอดีเป๊ะ!',
            },
          ],
          trickNote: 'ทดสอบ Noun Clause ง่ายที่สุด: ลองเอาคำว่า "it (สิ่งนั้น)" ไปแทนทั้งก้อน ถ้าประโยคยังสมบูรณ์ = ก้อนนั้นคือ Noun Clause!',
        },
        {
          levelBadge: 'ตัวอย่างที่ 2: Noun Clause ทำหน้าที่เป็น "ประธาน" (กริยาหลักต้องเป็นเอกพจน์!)',
          patternFormula: '[🩵 What + S + V (ประธานทั้งก้อน = เอกพจน์)] + [🔴 Main Verb เอกพจน์] + [🟢 Obj]',
          sentence: 'What the teacher explained today helps every student in the class.',
          translation: '[สิ่งที่คุณครูอธิบายวันนี้] ช่วยนักเรียนทุกคนในห้อง',
          tokens: [
            {
              text: 'What the teacher explained today',
              role: 'conjunction_clause',
              posTag: 'Noun Clause (Subject เอกพจน์!)',
              thaiRole: 'ประธานทั้งก้อน (= สิ่งนั้น / It)',
              tip: 'ทั้งก้อนนี้ทำหน้าที่เป็นประธานเอกพจน์ 1 ก้อน จึงบังคับให้กริยาหลักด้านหลังเติม -s!',
            },
            {
              text: 'helps',
              role: 'verb',
              posTag: 'Main Verb (เอกพจน์)',
              thaiRole: 'กริยาหลัก (ช่วย)',
              tip: 'ต้องเติม -s (helps) เพราะประธานคือ Noun Clause 1 ก้อน (= It helps)',
            },
            { text: 'every student', role: 'object_complement', posTag: 'Object', thaiRole: 'กรรม (นักเรียนทุกคน)' },
            { text: 'in the class.', role: 'preposition_phrase', posTag: 'Prep Phrase', thaiRole: 'ส่วนขยาย (ในห้อง)' },
          ],
          trickNote: 'แทนก้อนสีฟ้าอมเขียวด้วย "It" ➔ "It helps every student in the class." เห็นโครงสร้าง S + V + O ชัดแจ๋วทันที!',
        },
      ],
      commonTrap: {
        trap: '❌ Can you tell me where does the library locate? / What he told us are very helpful.',
        howToFix: '✅ Can you tell me where the library is located? (เรียง S+V) / What he told us is very helpful. (Noun Clause ประธาน = เอกพจน์!)',
      },
      teacherScript:
        'สอนสูตรแทนที่ด้วยคำว่า "IT": ก้อน [that...] หรือ [what...] ที่แทนด้วย "it" ได้ คือ Noun Clause เสมอ และถ้าอยู่หน้าสุด = ประธานเอกพจน์!',
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // 10 PRACTICE QUESTIONS + 5 EXAM APPLICATION QUESTIONS (15 ข้อจุกๆ!)
  // ═══════════════════════════════════════════════════════════════════════════
  practiceQuestions: [
    makeQuestion({
      id: 'u318-p1',
      questionNumber: 1,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 1/10)',
      prompt: 'Which type of sentence is: "The tall boy in the library reads English books every afternoon."?',
      promptTranslation: 'ประโยคนี้จัดเป็นประโยคประเภทใด (Simple / Compound / Complex)?',
      choices: [
        'Simple Sentence (ประโยคความเดี่ยว)',
        'Compound Sentence (ประโยคความรวม)',
        'Complex Sentence (ประโยคความซ้อน)',
        'Incomplete Fragment (ประโยคไม่สมบูรณ์)',
      ],
      correctIndex: 0,
      clueText: 'นับกริยาแท้สีแดงได้แค่ 1 ตัว (reads) และไม่มีคำเชื่อมประโยคเลย!',
      howToApproach: [
        'ตัดส่วนขยาย (in the library) และ (every afternoon) ออก',
        'เหลือแกนหลัก 1 ชุดเดียว: The tall boy (S) + reads (V) + English books (O)',
        'มี S+V เพียง 1 ชุดหลัก ➔ Simple Sentence (แม้ประโยคจะยาวก็ตาม!)',
      ],
      mustKnowRule: 'ประโยคยาวไม่ได้แปลว่าเป็นความซ้อนเสมอไป — ดูที่จำนวนชุด S + V แท้เป็นหลัก!',
      eliminatedIndices: [1, 2, 3],
      eliminationReason: 'ไม่มี FANBOYS (ไม่ใช่ Compound) และไม่มีอนุประโยคย่อย (ไม่ใช่ Complex)',
      explanation: 'แม้จะมีคำขยายหลายคำ แต่ประโยคนี้มีประธานและกริยาแท้เพียงชุดเดียว (The tall boy reads) จึงเป็น Simple Sentence',
      keyTakeaway: '1 ชุด S + V หลัก = Simple Sentence เสมอ ไม่ว่าคำขยายจะยาวแค่ไหน!',
      choiceBreakdowns: [
        '✅ ถูกต้อง! มีกริยาแท้เพียง 1 ตัว (reads) ไม่มีคำเชื่อมประโยค',
        '❌ ไม่มีคำเชื่อม FANBOYS เชื่อม 2 ประโยค',
        '❌ ไม่มีอนุประโยคย่อย (because/who/that)',
        '❌ เป็นประโยคสมบูรณ์ครบ S+V+O',
      ],
    }),
    makeQuestion({
      id: 'u318-p2',
      questionNumber: 2,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 2/10)',
      prompt: 'Somsri wanted to join the English club, ______ she had to help her parents at home.',
      promptTranslation: 'สมศรีอยากเข้าร่วมชมรมภาษาอังกฤษ แต่เธอต้องช่วยพ่อแม่ทำงานที่บ้าน',
      choices: ['so', 'but', 'because', 'or'],
      correctIndex: 1,
      clueText: 'ประโยคหน้า (อยากเข้าชมรม) ขัดแย้งกับประโยคหลัง (ต้องกลับไปช่วยที่บ้าน) + มีลูกน้ำ (,) นำหน้าช่องว่าง',
      howToApproach: [
        'เช็กความหมาย 2 ท่อน: อยากไป vs ต้องอยู่ช่วยที่บ้าน = ขัดแย้งกัน',
        'ดูโครงสร้าง Compound Sentence: S+V , + [FANBOYS ขัดแย้ง] + S+V',
        'เลือก but (แต่)',
      ],
      mustKnowRule: 'Compound Sentence ขัดแย้ง = S₁ + V₁ , but / yet + S₂ + V₂',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'so บอกผล, or บอกทางเลือก, because ไม่ใช่ FANBOYS ความขัดแย้ง',
      explanation: 'ใช้ , but เชื่อม 2 ประโยคที่มีความหมายขัดแย้งกันเป็น Compound Sentence ที่สมบูรณ์',
      keyTakeaway: 'ความหมายขัดแย้งหลังลูกน้ำ (,) ➔ ตอบ but หรือ yet!',
      choiceBreakdowns: [
        '❌ so แปลว่า "ดังนั้น" (ไม่ขัดแย้ง)',
        '✅ ถูกต้อง! , but เชื่อมประโยคความรวมที่ขัดแย้งกัน',
        '❌ because แปลว่า "เพราะว่า" ความหมายขัดกัน',
        '❌ or แปลว่า "หรือ" ไม่ตรงบริบท',
      ],
    }),
    makeQuestion({
      id: 'u318-p3',
      questionNumber: 3,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 3/10)',
      prompt: 'Choose the grammatically CORRECT complex sentence:',
      promptTranslation: 'เลือกประโยคความซ้อน (Complex Sentence) ที่ถูกต้องตามหลักไวยากรณ์',
      choices: [
        'Although it rained heavily, but the students arrived on time.',
        'Although it rained heavily, the students arrived on time.',
        'Because it rained heavily, so the students arrived late.',
        'It rained heavily, the students arrived on time.',
      ],
      correctIndex: 1,
      clueText: 'เช็กกฎเหล็ก 2 ข้อ: ห้ามใช้คำเชื่อม 2 ตัวซ้อนกัน (Although...but / Because...so) และห้ามใช้ลูกน้ำเปล่าๆ เชื่อม 2 ประโยค',
      howToApproach: [
        'ข้อ A: มีทั้ง Although และ but ซ้อนกัน ➔ ตัดทิ้ง!',
        'ข้อ C: มีทั้ง Because และ so ซ้อนกัน ➔ ตัดทิ้ง!',
        'ข้อ D: Comma Splice (เชื่อมด้วย , ไม่มีคำเชื่อมเลย) ➔ ตัดทิ้ง!',
        'ข้อ B: [Although + S+V] , [S+V] ➔ ถูกต้อง 100%!',
      ],
      mustKnowRule: 'Verb แท้ 2 ตัว ต้องใช้คำเชื่อมแค่ 1 ตัวเท่านั้น! (ห้าม Although...but / Because...so)',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'ข้อ A/C คำเชื่อมซ้อนกัน 2 ตัว ส่วนข้อ D ขาดคำเชื่อม',
      explanation: 'ประโยคความซ้อนที่ขึ้นต้นด้วย Although ต้องมีลูกน้ำ (,) คั่นแล้วเข้าประโยคหลักทันทีโดยไม่ใส่ but ซ้ำ',
      keyTakeaway: 'กฎสะพานเดียว: Verb 2 ตัว = คำเชื่อม 1 ตัว (ห้าม Although...but เด็ดขาด!)',
      choiceBreakdowns: [
        '❌ ห้ามใส่ but ซ้ำเมื่อมี Although แล้ว',
        '✅ ถูกต้องเป๊ะ! ประโยคย่อยขึ้นต้น + ลูกน้ำ + ประโยคหลัก',
        '❌ ห้ามใส่ so ซ้ำเมื่อมี Because แล้ว',
        '❌ Comma Splice ขาดคำเชื่อมระหว่าง 2 ประโยค',
      ],
    }),
    makeQuestion({
      id: 'u318-p4',
      questionNumber: 4,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 4/10)',
      prompt: 'The teacher ______ explained the syntax color chart is from Chiang Mai.',
      promptTranslation: 'คุณครู [ผู้ซึ่งอธิบายแผนภูมิสี Syntax] มาจากจังหวัดเชียงใหม่',
      choices: ['which', 'who', 'where', 'what'],
      correctIndex: 1,
      clueText: 'คำนามด้านหน้าช่องว่างคือ "The teacher" (คน) และด้านหลังเป็นคำกริยา (explained)',
      howToApproach: [
        'ดูคำนามข้างหน้า: The teacher = คน (Person)',
        'ดูคำข้างหลัง: explained = กริยา (ขาดประธานของอนุประโยค)',
        'ขยาย "คน" + ตามด้วยกริยา ➔ ใช้ who',
      ],
      mustKnowRule: 'Relative Clause: คน + who + V | สิ่งของ + which + V/S+V | เจ้าของ + whose + Noun',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'which ใช้กับสิ่งของ, where ใช้กับสถานที่, what ไม่ใช้วางหลังคำนาม',
      explanation: 'ใช้ who เพื่อเชื่อม Relative Clause ขยายคำนามบุคคล (The teacher)',
      keyTakeaway: 'หน้าช่องเป็น "คน" + หลังช่องเป็น "กริยา" ➔ ตอบ who ทันที!',
      choiceBreakdowns: [
        '❌ which ใช้แทนสัตว์หรือสิ่งของ ไม่ใช่คน',
        '✅ ถูกต้อง! who แทน The teacher และทำหน้าที่ประธานของ explained',
        '❌ where ใช้กับสถานที่',
        '❌ what ไม่ใช่ Relative Pronoun ที่วางหลังคำนาม',
      ],
    }),
    makeQuestion({
      id: 'u318-p5',
      questionNumber: 5,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 5/10)',
      prompt: 'The students who attend the extra grammar class every Tuesday ______ much better scores now.',
      promptTranslation: 'นักเรียน [ผู้ซึ่งเข้าเรียนแกรมม่าเสริมทุกวันอังคาร] ได้คะแนนดีขึ้นมากในตอนนี้',
      choices: ['gets', 'get', 'getting', 'is getting'],
      correctIndex: 1,
      clueText: 'วงเล็บตัด Relative Clause "[who attend the extra grammar class every Tuesday]" ออก ➔ เหลือประธาน The students (พหูพจน์!)',
      howToApproach: [
        'ใส่วงเล็บครอบ [who attend the extra grammar class every Tuesday] แล้วตัดออกในใจ',
        'ประธานหลักที่เหลือคือ The students (เติม -s = พหูพจน์)',
        'ประโยคยังไม่มี Main Verb ➔ ต้องเลือกกริยาแท้พหูพจน์คือ get',
      ],
      mustKnowRule: 'ตัด Relative Clause [who/which...] แทรกกลางออก แล้วผัน Main Verb ตามประธานตัวแรก!',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'gets/is getting เป็นเอกพจน์ ส่วน getting ไม่ใช่กริยาแท้',
      explanation: 'ประธานหลักคือ The students (พหูพจน์) จึงต้องใช้กริยาหลักพหูพจน์ get (ห้ามโดนคำว่า Tuesday หน้าช่องว่างหลอก!)',
      keyTakeaway: 'ตัดก้อน [who...] ทิ้ง จะเห็นประธานตัวจริง + กริยาหลักทันที!',
      choiceBreakdowns: [
        '❌ เอกพจน์ (โดน Tuesday หลอก)',
        '✅ ถูกต้อง! The students (พหูพจน์) + get',
        '❌ V-ing โดดๆ ไม่มี is/are ไม่ใช่กริยาแท้',
        '❌ is เป็นเอกพจน์ ใช้กับ The students ไม่ได้',
      ],
    }),
    makeQuestion({
      id: 'u318-p6',
      questionNumber: 6,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 6/10)',
      prompt: 'This is the science laboratory ______ M.2 students conduct their weekly experiments.',
      promptTranslation: 'นี่คือห้องปฏิบัติการวิทยาศาสตร์ [ที่ซึ่งนักเรียน ม.2 ทำการทดลองประจำสัปดาห์]',
      choices: ['who', 'which', 'where', 'whose'],
      correctIndex: 2,
      clueText: 'คำนามข้างหน้าคือ "laboratory" (สถานที่) และท่อนหลังมี S+V+O ครบแล้ว ("M.2 students conduct their weekly experiments")',
      howToApproach: [
        'ดูคำนามข้างหน้า: the science laboratory = สถานที่',
        'เช็กท่อนหลัง: M.2 students (S) + conduct (V) + experiments (O) ➔ ครบทุกส่วนแล้ว ขาดแค่ความหมาย "ในที่นั้น"',
        'สถานที่ + ประโยคหลังครบ S+V+O ➔ ใช้ where (= in which)',
      ],
      mustKnowRule: 'สถานที่ + where + [S + V + O ครบ]  vs  สถานที่ + which + [V / ขาดกรรม]',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'who ใช้กับคน, whose ต้องตามด้วยคำนามเจ้าของ, which ต้องมีช่องว่าง S หรือ O ในท่อนหลัง',
      explanation: 'ใช้ where ขยายคำนามสถานที่เมื่ออนุประโยคด้านหลังมีประธานและกรรมครบสมบูรณ์แล้ว',
      keyTakeaway: 'สถานที่ + ด้านหลังครบ S+V+O ➔ ใช้ where!',
      choiceBreakdowns: [
        '❌ who ใช้กับคน',
        '❌ ใช้ which ได้เฉพาะเมื่อขาดประธาน/กรรม หรือมี in which',
        '✅ ถูกต้อง! where = ในห้องแล็บนั้น',
        '❌ whose แสดงความเป็นเจ้าของ',
      ],
    }),
    makeQuestion({
      id: 'u318-p7',
      questionNumber: 7,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 7/10)',
      prompt: 'The girl ______ notebook won the cleanest-notes award sits in the second row.',
      promptTranslation: 'เด็กหญิง [ซึ่งสมุดโน้ตของเธอชนะรางวัลสมุดสะอาดที่สุด] นั่งอยู่แถวที่สอง',
      choices: ['who', 'whom', 'whose', 'which'],
      correctIndex: 2,
      clueText: 'หลังช่องว่างมีคำนาม "notebook" (สมุดโน้ตของเธอ) ตามติดมาทันที!',
      howToApproach: [
        'ดูหน้าช่องว่าง: The girl (คน)',
        'ดูหลังช่องว่าง: notebook (คำนามที่เป็นของเด็กหญิงคนนั้น)',
        'โครงสร้าง [คน + ___ + คำนาม] แสดงเจ้าของ ➔ ตอบ whose ทันที!',
      ],
      mustKnowRule: 'whose + Noun = ของใคร (ใช้แสดงความเป็นเจ้าของใน Relative Clause)',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'who/whom/which ไม่สามารถวางหน้าคำนามเพื่อแสดงความเป็นเจ้าของได้',
      explanation: 'whose notebook แปลว่า "สมุดโน้ตของเธอ" เชื่อมขยาย The girl และทำหน้าที่ประธานของ won ในอนุประโยคย่อย',
      keyTakeaway: 'เห็น [คำนาม + ___ + คำนาม (ของสิ่งหน้า)] ➔ ตอบ whose ใน 2 วินาที!',
      choiceBreakdowns: [
        '❌ who ตามด้วยกริยา ไม่ตามด้วยคำนามเจ้าของ',
        '❌ whom ใช้แทนกรรมบุคคล',
        '✅ ถูกต้อง! whose + notebook (สมุดโน้ตของเด็กหญิง)',
        '❌ which ใช้กับสิ่งของ',
      ],
    }),
    makeQuestion({
      id: 'u318-p8',
      questionNumber: 8,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 8/10)',
      prompt: 'Could you please tell me ______?',
      promptTranslation: 'คุณช่วยบอกฉันหน่อยได้ไหมว่าห้องเรียนภาษาอังกฤษอยู่ที่ไหน?',
      choices: [
        'where is the English classroom',
        'where the English classroom is',
        'where does the English classroom',
        'is where the English classroom',
      ],
      correctIndex: 1,
      clueText: 'ช่องว่างเป็น Noun Clause (กรรมของ tell me) ➔ ต้องเรียงแบบประโยคบอกเล่า [WH + Subject + Verb]!',
      howToApproach: [
        'สังเกตท่อนหน้า: Could you please tell me [___]? = คำถามอ้อม (Noun Clause)',
        'กฎเหล็ก Noun Clause: ห้ามสลับกริยาช่วย (is/does) ขึ้นหน้าประธาน!',
        'เรียง WH (where) + S (the English classroom) + V (is) ➔ ข้อ B',
      ],
      mustKnowRule: 'Noun Clause คำถามอ้อม = WH / if / whether + Subject + Verb (ห้ามสลับ V ขึ้นหน้า S!)',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'ข้อ A/C/D สลับกริยาขึ้นหน้าประธานแบบคำถามตรงทั้งหมด',
      explanation: 'ในประโยคคำถามอ้อม (Embedded Question / Noun Clause) ท่อนหลัง where ต้องเรียงประธานก่อนกริยาเป็น where the English classroom is',
      keyTakeaway: 'Noun Clause หลัง tell me / I don’t know = WH + S + V (เรียงบอกเล่าเสมอ!)',
      choiceBreakdowns: [
        '❌ สลับ is มาหน้าประธาน ผิดกฎ Noun Clause',
        '✅ ถูกต้องเป๊ะ! where + S (the English classroom) + V (is)',
        '❌ ห้ามใช้ does และไม่มีกริยาแท้',
        '❌ เรียงลำดับผิดโครงสร้าง',
      ],
    }),
    makeQuestion({
      id: 'u318-p9',
      questionNumber: 9,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 9/10)',
      prompt: 'What the students practiced during the syntax workshop ______ them read long texts easily.',
      promptTranslation: '[สิ่งที่นักเรียนฝึกฝนระหว่างเวิร์กชอป Syntax] ช่วยให้พวกเขาอ่านบทความยาวได้ง่ายขึ้น',
      choices: ['help', 'helps', 'helping', 'are helping'],
      correctIndex: 1,
      clueText: 'ประธานทั้งก้อนคือ Noun Clause "[What the students practiced...]" ➔ แทนด้วย "It" (เอกพจน์ 1 ก้อน!)',
      howToApproach: [
        'จับก้อน Noun Clause หน้าช่องว่าง: [What the students practiced during the syntax workshop]',
        'แทนทั้งก้อนนั้นด้วยคำว่า "It" (เอกพจน์เสมอ!)',
        'It + [___] + them read ➔ ต้องใช้กริยาแท้เอกพจน์คือ helps',
      ],
      mustKnowRule: 'Noun Clause ที่ทำหน้าที่เป็นประธาน ถือเป็น "เอกพจน์" เสมอ (ใช้ is / was / has / V.s)',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'help และ are helping เป็นพหูพจน์ ส่วน helping ไม่ใช่กริยาแท้',
      explanation: 'อนุประโยคนาม (What...) 1 ก้อนถือเป็นประธานเอกพจน์ จึงต้องใช้กริยาเอกพจน์ helps',
      keyTakeaway: 'Noun Clause เป็นประธาน = แทนด้วย "It" ➔ กริยาเติม -s / ใช้ is เสมอ!',
      choiceBreakdowns: [
        '❌ รูปพหูพจน์ (โดน students ข้างในหลอก)',
        '✅ ถูกต้อง! แทนก้อนประธานด้วย It ➔ It helps',
        '❌ V-ing โดดๆ ไม่ใช่กริยาแท้',
        '❌ พหูพจน์ ใช้กับ Noun Clause ประธานไม่ได้',
      ],
    }),
    makeQuestion({
      id: 'u318-p10',
      questionNumber: 10,
      sourceTag: 'ฝึกแยกประโยคความรวม-ซ้อน (ข้อ 10/10)',
      prompt: 'In "The movie that we watched last night won three awards.", what is the MAIN CLAUSE?',
      promptTranslation: 'ในประโยคนี้ ส่วนใดคือ "ประโยคหลัก (Main Clause)" ตัวจริง?',
      choices: [
        'that we watched last night',
        'we watched last night',
        'The movie won three awards.',
        'watched last night won three awards',
      ],
      correctIndex: 2,
      clueText: 'ตัด Relative Clause "[that we watched last night]" ออก ➔ เหลือประโยคหลักทันที!',
      howToApproach: [
        'หาคำเชื่อมสีฟ้าอมเขียว: that ➔ ใส่วงเล็บครอบ [that we watched last night]',
        'เอามือปิดวงเล็บนั้นไว้แล้วอ่านคำที่เหลือ',
        'เหลือแกนหลักชัดเจน: "The movie won three awards."',
      ],
      mustKnowRule: 'ตัดอนุประโยคซ้อน [who/which/that + ...] ออก ส่วนที่เหลือครบ S + V คือ Main Clause!',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'ข้อ A/B เป็นอนุประโยคย่อย ส่วนข้อ D ไม่มีประธาน',
      explanation: 'เมื่อนำ Relative Clause [that we watched last night] ออก ประโยคหลักคือ The movie won three awards.',
      keyTakeaway: 'ปิดวงเล็บอนุประโยคซ้อน = เห็นประโยคหลัก (Main Clause) ชัดเจนใน 2 วินาที!',
      choiceBreakdowns: [
        '❌ นี่คืออนุประโยคย่อย (Relative Clause)',
        '❌ เป็นส่วนในอนุประโยคย่อยไม่ใช่ประโยคหลัก',
        '✅ ถูกต้อง! The movie (S) + won (V) + three awards (O) คือประโยคหลัก',
        '❌ ไม่มีประธานและเอากริยา 2 ตัวมาชนกัน',
      ],
    }),
  ],

  realOnetQuestions: [
    makeQuestion({
      id: 'u318-e1',
      questionNumber: 1,
      sourceTag: 'ประยุกต์สอบจริง — แยก Clause vs Phrase (ข้อ 1/5)',
      prompt: '______ the heavy rain outside, all M.3 students arrived at the exam hall on time.',
      promptTranslation: 'แม้ว่าจะมีฝนตกหนักด้านนอก นักเรียน ม.3 ทุกคนก็มาถึงห้องสอบตรงเวลา',
      choices: ['Although', 'Despite', 'Because', 'However'],
      correctIndex: 1,
      clueText: 'ดูหลังช่องว่าง: "the heavy rain outside" เป็นแค่กลุ่มคำนาม (Noun Phrase ไม่มี Verb!) ➔ ต้องใช้คำบุพบทเชื่อมขัดแย้ง!',
      howToApproach: [
        'สแกนหลังช่องว่างจนถึงลูกน้ำ: the heavy rain outside ➔ ไม่มีกริยาแท้เลย! (เป็น Phrase ไม่ใช่ Clause)',
        'Although และ Because ต้องตามด้วย S+V ➔ ตัดข้อ A และ C ทันที',
        'However ต้องมีลูกน้ำตามหลังทันที (However,) ➔ ตัดข้อ D',
        'Despite + Noun Phrase (ความหมายขัดแย้ง) ➔ ตอบข้อ B!',
      ],
      mustKnowRule: 'Although + [S + V]  vs  Despite / In spite of + [Noun Phrase / V-ing]',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'Although/Because ต้องการ S+V ส่วน However ต้องมีลูกน้ำตามทันที',
      explanation: 'the heavy rain outside เป็นกลุ่มคำนามที่ไม่มีคำกริยา จึงต้องใช้ Despite (บุพบท) ไม่ใช่ Although',
      keyTakeaway: 'เช็กหลังช่องก่อนเสมอ: มี Verb แท้ = Clause (Although) | ไม่มี Verb แท้ = Phrase (Despite)!',
      choiceBreakdowns: [
        '❌ ต้องตามด้วย S + V (เช่น Although it rained heavily)',
        '✅ ถูกต้อง! Despite + Noun Phrase (the heavy rain outside)',
        '❌ ความหมายไม่ขัดแย้งและต้องการ S + V',
        '❌ ต้องใช้เป็น However, + S + V',
      ],
    }),
    makeQuestion({
      id: 'u318-e2',
      questionNumber: 2,
      sourceTag: 'ประยุกต์สอบจริง — Relative Clause แทรกกลางขาดกริยาหลัก (ข้อ 2/5)',
      prompt: 'The new dictionary which the school bought for every classroom ______ very easy to use.',
      promptTranslation: 'พจนานุกรมเล่มใหม่ [ซึ่งโรงเรียนซื้อให้ทุกห้องเรียน] ใช้งานง่ายมาก',
      choices: ['are', 'is', 'being', 'to be'],
      correctIndex: 1,
      clueText: 'ตัดก้อน "[which the school bought for every classroom]" ออก ➔ เหลือ "The new dictionary ___ very easy to use."',
      howToApproach: [
        'วงเล็บตัด Relative Clause [which the school bought for every classroom]',
        'ประโยคหลักเหลือแค่: The new dictionary (เอกพจน์) + [___] + very easy to use',
        'ประโยคหลักยังไม่มี Main Verb ➔ ต้องใส่ Linking Verb เอกพจน์คือ is',
      ],
      mustKnowRule: 'อย่าลืมเช็กว่าประโยคหลักมี Main Verb แล้วหรือยัง (being / to be ไม่ใช่กริยาแท้!)',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'are ใช้กับพหูพจน์ ส่วน being และ to be ไม่สามารถทำหน้าที่เป็น Main Verb แท้ได้',
      explanation: 'bought เป็นกริยาของอนุประโยคย่อยเท่านั้น ประโยคหลักต้องการกริยาแท้เอกพจน์ (is) เพื่อคู่กับ The new dictionary',
      keyTakeaway: 'ตัด [which...] ออกแล้วเช็ก Main Verb เสมอ — being / to be ไม่ใช่ Verb แท้!',
      choiceBreakdowns: [
        '❌ พหูพจน์ ไม่ตรงกับ The new dictionary (1 เล่ม)',
        '✅ ถูกต้อง! The new dictionary (เอกพจน์) + is',
        '❌ V-ing โดดๆ ไม่ใช่กริยาแท้',
        '❌ to + V.1 ไม่ใช่กริยาแท้ของประโยค',
      ],
    }),
    makeQuestion({
      id: 'u318-e3',
      questionNumber: 3,
      sourceTag: 'ประยุกต์สอบจริง — เลือกคำเชื่อม 2 ประโยค (ข้อ 3/5)',
      prompt: 'You will not improve your reading speed ______ you practice analyzing sentence structures regularly.',
      promptTranslation: 'คุณจะไม่สามารถเพิ่มความเร็วในการอ่านได้ ถ้าคุณไม่ฝึกวิเคราะห์โครงสร้างประโยคอย่างสม่ำเสมอ',
      choices: ['unless', 'although', 'so', 'because of'],
      correctIndex: 0,
      clueText: 'ท่อนหน้าปฏิเสธ (will not improve) + ท่อนหลังเป็นเงื่อนไขบอกเล่า (you practice...) ➔ แปลว่า "ถ้าไม่ / เว้นแต่ว่า"',
      howToApproach: [
        'ดูหลังช่องว่าง: you practice... = มี S + V ➔ ตัด because of ทิ้งทันที',
        'เช็กตรรกะความหมาย: จะไม่เก่งขึ้น [ถ้าไม่] ฝึกสม่ำเสมอ',
        'unless = if ... not (ตามด้วยประโยคบอกเล่า) ➔ ตอบข้อ A',
      ],
      mustKnowRule: 'unless + ประโยคบอกเล่า = if ... not (เชื่อมเงื่อนไขใน Complex Sentence)',
      eliminatedIndices: [1, 2, 3],
      eliminationReason: 'because of ตามด้วยนามเท่านั้น, although/so ความหมายขัดกับตรรกะประโยค',
      explanation: 'unless เชื่อมอนุประโยคเงื่อนไขแปลว่า "เว้นแต่ว่า / ถ้าไม่" เข้ากับท่อนหน้า will not improve ได้ลงตัว',
      keyTakeaway: 'เจอ will not ... [___] + บอกเล่า ➔ ลองแทนด้วย unless (= ถ้าไม่) ก่อนเลย!',
      choiceBreakdowns: [
        '✅ ถูกต้อง! unless (= ถ้าคุณไม่ฝึกสม่ำเสมอ)',
        '❌ แปลว่า "แม้ว่า" ความหมายผิดตรรกะ',
        '❌ แปลว่า "ดังนั้น" ไม่ตรงโครงสร้างและเหตุผล',
        '❌ because of ต้องตามด้วยคำนาม ห้ามตามด้วย S+V',
      ],
    }),
    makeQuestion({
      id: 'u318-e4',
      questionNumber: 4,
      sourceTag: 'ประยุกต์สอบจริง — Noun Clause Object & Word Order (ข้อ 4/5)',
      prompt: 'The principal announced ______ would receive a special scholarship next semester.',
      promptTranslation: 'ผู้อำนวยการประกาศ [ว่านักเรียนที่ขยันที่สุดจะได้รับทุนการศึกษาพิเศษในเทอมหน้า]',
      choices: [
        'which the hardest-working student',
        'that the hardest-working student',
        'what did the hardest-working student',
        'why the hardest-working student did',
      ],
      correctIndex: 1,
      clueText: 'หลังกริยา announced ต้องการ Noun Clause บอกเนื้อหาที่ประกาศ: that + ประธาน + would receive...',
      howToApproach: [
        'กริยาประกาศ/บอก (announced / said / explained) ตามด้วย Noun Clause ขึ้นต้นด้วย that + S + V',
        'หลังช่องว่างมีกริยา would receive รออยู่แล้ว ➔ ช่องว่างต้องเป็น [that + Subject]',
        'ตอบข้อ B: that the hardest-working student',
      ],
      mustKnowRule: 'S + announce / say / believe / know + [that + S + V] (Noun Clause เป็นกรรม)',
      eliminatedIndices: [0, 2, 3],
      eliminationReason: 'ข้อ A/C/D ใช้คำเชื่อมผิดความหมายและมี did เกินมาชนกับ would receive',
      explanation: 'that นำหน้า Noun Clause แปลว่า "ว่า..." ตามด้วยประธาน the hardest-working student คู่กับกริยา would receive',
      keyTakeaway: 'หลัง announce / say / know / think + "ว่า..." ➔ ใช้ that + S + V!',
      choiceBreakdowns: [
        '❌ which ไม่ใช้เชื่อมหลัง announced ในความหมาย "ว่า..."',
        '✅ ถูกต้อง! that + S (the hardest-working student) + would receive',
        '❌ มี did ซ้อนกับ would และผิดความหมาย',
        '❌ มี did เกินมาชนกับ would receive',
      ],
    }),
    makeQuestion({
      id: 'u318-e5',
      questionNumber: 5,
      sourceTag: 'ประยุกต์สอบจริง — ผ่าประโยคยาวที่มี 2 อนุประโยคซ้อน (ข้อ 5/5)',
      prompt: 'In "When the bell rang, the students who had finished the test handed their papers to the teacher.", which pair is the MAIN SUBJECT and MAIN VERB?',
      promptTranslation: 'ในประโยคยาวนี้ คู่ใดคือ "ประธานหลัก (Main Subject)" และ "กริยาหลัก (Main Verb)" ของประโยค?',
      choices: [
        'the bell / rang',
        'the students / had finished',
        'the students / handed',
        'the teacher / handed',
      ],
      correctIndex: 2,
      clueText: 'ตัด Adverb Clause "[When the bell rang,]" และตัด Relative Clause "[who had finished the test]" ออกพร้อมกัน!',
      howToApproach: [
        'ตัดท่อน 1 (ขึ้นต้นด้วย When): [When the bell rang,]',
        'ตัดท่อน 2 (ขึ้นต้นด้วย who): [who had finished the test]',
        'เหลือแกนหลักที่แท้จริง: "the students handed their papers to the teacher."',
        'Main Subject = the students | Main Verb = handed ➔ ข้อ C!',
      ],
      mustKnowRule: 'ผ่าประโยคยาวระดับข้อสอบ = ตัดอนุประโยคทุกตัวที่มีคำเชื่อม (When.../who...) ออก ➔ เหลือ S + V หลักทันที!',
      eliminatedIndices: [0, 1, 3],
      eliminationReason: 'the bell rang อยู่ใน When-clause, had finished อยู่ใน who-clause, ส่วน the teacher เป็นกรรมหลังบุพบท to',
      explanation: 'เมื่อตัดอนุประโยคย่อยทั้ง 2 ก้อนออก จะเหลือประโยคหลักคือ the students (ประธานหลัก) handed (กริยาหลัก)',
      keyTakeaway: 'ฝึกตัดก้อนสีฟ้าอมเขียวออกทุกครั้ง อ่านข้อสอบยาว 3 บรรทัดได้ขาดใน 5 วินาที!',
      choiceBreakdowns: [
        '❌ อยู่ใน Adverb Clause (When...)',
        '❌ had finished อยู่ใน Relative Clause (who...)',
        '✅ ถูกต้อง 100%! the students + handed คือแกนหลักของประโยค',
        '❌ the teacher อยู่หลังบุพบท to เป็นกรรมของบุพบท',
      ],
    }),
  ],
};
