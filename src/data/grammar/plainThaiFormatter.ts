// Plain-Thai De-Abbreviation Engine & Beginner-Friendly Grammar Glossary
// อ้างอิงทฤษฎีภาระทางปัญญา (Sweller's Cognitive Load Theory):
// ลดตัวย่อทางภาษาศาสตร์ที่ทำให้ผู้เริ่มต้นสับสน เปลี่ยนเป็นภาษาไทยเต็มที่เข้าใจทันที

export interface GrammarGlossaryEntry {
  thaiTerm: string;
  englishFull: string;
  oldShorthand: string;
  plainExplanation: string;
  example: string;
  exampleTranslation: string;
}

export const GRAMMAR_GLOSSARY_ITEMS: GrammarGlossaryEntry[] = [
  {
    thaiTerm: 'ประธานของประโยค',
    englishFull: 'Subject',
    oldShorthand: 'S',
    plainExplanation: 'คน สัตว์ หรือสิ่งของที่เป็นผู้ทำกริยา หรือเป็นตัวหลักที่ประโยคกำลังพูดถึง (วางอยู่หน้ากริยา)',
    example: 'My younger brother reads comic books.',
    exampleTranslation: 'น้องชายของฉัน (ประธาน) อ่านหนังสือการ์ตูน',
  },
  {
    thaiTerm: 'กริยาช่องที่ 1 รูปเดิม (ไม่ผัน)',
    englishFull: 'Base Verb / Infinitive without to',
    oldShorthand: 'V.inf / V.0',
    plainExplanation: 'คำกริยาหน้าตาเดิมๆ จากพจนานุกรม ห้ามเติม -s, -es, -ed หรือ -ing เด็ดขาด (มักใช้ตามหลัง do/does/did/will/can/must/should)',
    example: 'She does not go to school on Sunday.',
    exampleTranslation: 'เธอไม่ได้ไปโรงเรียนในวันอาทิตย์ (หลัง does not ใช้ go รูปเดิม ห้ามเติม -es)',
  },
  {
    thaiTerm: 'กริยาช่องที่ 1 (รูปปัจจุบัน)',
    englishFull: 'Present Verb (Form 1)',
    oldShorthand: 'V.1',
    plainExplanation: 'คำกริยาที่ใช้เล่ากิจวัตรหรือความจริงในปัจจุบัน (ถ้าประธานมีคนเดียว/สิ่งเดียว ต้องเติม -s หรือ -es)',
    example: 'He wakes up at six o’clock every day.',
    exampleTranslation: 'เขาตื่นนอนเวลา 6 โมงทุกวัน',
  },
  {
    thaiTerm: 'กริยาช่องที่ 2 (รูปอดีต)',
    englishFull: 'Past Simple Verb (Form 2)',
    oldShorthand: 'V.2',
    plainExplanation: 'คำกริยาที่ใช้เล่าเหตุการณ์ที่เกิดขึ้นและจบไปแล้วในอดีต (เติม -ed หรือเปลี่ยนรูป เช่น go → went)',
    example: 'We visited Ayutthaya last weekend.',
    exampleTranslation: 'พวกเราไปเที่ยวอยุธยาเมื่อสุดสัปดาห์ที่แล้ว',
  },
  {
    thaiTerm: 'กริยาช่องที่ 3 (รูปสมบูรณ์ / ถูกกระทำ)',
    englishFull: 'Past Participle (Form 3)',
    oldShorthand: 'V.3',
    plainExplanation: 'คำกริยาที่ใช้คู่กับ have/has/had (ทำเสร็จแล้ว/เคยทำ) หรือคู่กับ is/am/are/was/were (ถูกกระทำ)',
    example: 'This temple was built two hundred years ago.',
    exampleTranslation: 'วัดแห่งนี้ถูกสร้างขึ้นเมื่อสองร้อยปีก่อน',
  },
  {
    thaiTerm: 'กริยาเติม -ing',
    englishFull: 'Present Participle / Gerund',
    oldShorthand: 'V-ing',
    plainExplanation: 'คำกริยาที่เติม -ing ใช้ได้ 2 แบบใหญ่ คือ บอกว่ากำลังทำอยู่ (คู่กับ is/am/are) หรือแปลงเป็นคำนาม ("การ...")',
    example: 'Swimming is good for your health.',
    exampleTranslation: 'การว่ายน้ำดีต่อสุขภาพของคุณ',
  },
  {
    thaiTerm: 'คำนำหน้านาม',
    englishFull: 'Determiner',
    oldShorthand: 'Det',
    plainExplanation: 'คำที่วางเปิดหัวหน้าคำนามเพื่อบอกจำนวนหรือความเป็นเจ้าของ เช่น a, an, the, my, your, this, that, some, many',
    example: 'My new backpack is on that table.',
    exampleTranslation: 'กระเป๋าเป้ใบใหม่ของฉันอยู่บนโต๊ะตัวนั้น (My และ that คือคำนำหน้านาม)',
  },
  {
    thaiTerm: 'คำคุณศัพท์ (ขยายคำนาม)',
    englishFull: 'Adjective',
    oldShorthand: 'Adj',
    plainExplanation: 'คำบอกลักษณะ สี ขนาด ความรู้สึก วางไว้ "หน้าคำนาม" หรือ "หลัง is/am/are/feel/look"',
    example: 'The spicy papaya salad tastes delicious.',
    exampleTranslation: 'ส้มตำรสเผ็ดจานนี้รสชาติอร่อย (spicy และ delicious คือคำคุณศัพท์)',
  },
  {
    thaiTerm: 'คำกริยาวิเศษณ์ (ขยายกริยา)',
    englishFull: 'Adverb',
    oldShorthand: 'Adv',
    plainExplanation: 'คำที่บอกว่าทำ "อย่างไร" (อย่างช้าๆ/อย่างชัดเจน), "บ่อยแค่ไหน" (เสมอ/บางครั้ง), "ที่ไหน" หรือ "เมื่อไร"',
    example: 'She explains every lesson clearly.',
    exampleTranslation: 'เธออธิบายทุกบทเรียนอย่างชัดเจน',
  },
  {
    thaiTerm: 'คำบุพบท',
    englishFull: 'Preposition',
    oldShorthand: 'Prep',
    plainExplanation: 'คำเชื่อมบอกตำแหน่ง เวลา หรือทิศทาง เช่น in (ใน), on (บน), at (ที่), of (ของ), with (กับ), for (สำหรับ)',
    example: 'Our class starts at 8:30 in the morning.',
    exampleTranslation: 'คาบเรียนของเราเริ่มเวลา 8.30 น. ในตอนเช้า',
  },
  {
    thaiTerm: 'กริยาเชื่อมบอกสภาพ',
    englishFull: 'Linking Verb',
    oldShorthand: 'LV',
    plainExplanation: 'กริยาที่ไม่ได้บอกท่าทาง แต่เชื่อมประธานเข้ากับสภาพหรือความรู้สึก เช่น is, am, are, feel, look, sound, taste, smell, become',
    example: 'The students look confident today.',
    exampleTranslation: 'นักเรียนดูมั่นใจมากในวันนี้ (หลัง look ใช้คำคุณศัพท์ confident)',
  },
  {
    thaiTerm: 'การผันกริยาให้ตรงกับประธาน',
    englishFull: 'Subject-Verb Agreement',
    oldShorthand: 'SVA',
    plainExplanation: 'กฎสำคัญที่ประธาน 1 คน/สิ่ง ต้องใช้กริยาเอกพจน์ (is, was, has, does, กริยาเติม -s) ส่วนประธานหลายคน/สิ่ง ใช้กริยาพหูพจน์ (are, were, have, do)',
    example: 'The basket of mangoes is heavy.',
    exampleTranslation: 'ตะกร้ามะม่วงใบนั้นหนักมาก (ประธานหลักคือตะกร้า 1 ใบ จึงใช้ is)',
  },
];

const REPLACEMENT_RULES: Array<[RegExp, string]> = [
  // Multi-token structural patterns first (longest match first)
  [/S\s*\+\s*LV\s*\+\s*C\b/g, 'ประธาน + กริยาเชื่อม (is/am/are/feel/look) + คำบอกสภาพหรือคำนาม'],
  [/S\s*\+\s*V\s*\+\s*IO\s*\(คน\)\s*\+\s*DO\s*\(สิ่งของ\)/g, 'ประธาน + กริยา + กรรมรอง (ผู้รับที่เป็นคน) + กรรมตรง (สิ่งของ)'],
  [/S\s*\+\s*V\s*\+\s*IO\s*\+\s*DO\b/g, 'ประธาน + กริยา + กรรมรอง (คน) + กรรมตรง (สิ่งของ)'],
  [/S\s*\+\s*V\s*\+\s*O\s*\+\s*OC\b/g, 'ประธาน + กริยา + กรรม + คำบอกสภาพของกรรม'],
  [/S\s*\+\s*V\s*\+\s*O\b/g, 'ประธาน + กริยา + กรรม'],
  [/S\s*\+\s*V\b(?![\.\-\d])/g, 'ประธาน + กริยา'],

  // Verb forms
  [/\bV\.inf\b/gi, 'กริยาช่องที่ 1 รูปเดิม (ไม่เติม -s/-ed/-ing)'],
  [/\bV\.0\b/gi, 'กริยาช่องที่ 1 รูปเดิม (ไม่ผัน)'],
  [/\bV0\b/g, 'กริยาช่องที่ 1 รูปเดิม (ไม่ผัน)'],
  [/\bV\.1\s*\(-?s\/-?es\)/gi, 'กริยาช่องที่ 1 (เติม -s/-es เมื่อประธานมีคนเดียว)'],
  [/\bV\.1\s*\(s\/es\)/gi, 'กริยาช่องที่ 1 (เติม -s/-es เมื่อประธานมีคนเดียว)'],
  [/\bV1\+s\/es\b/gi, 'กริยาช่องที่ 1 เติม -s/-es'],
  [/\bV1\+s\b/gi, 'กริยาช่องที่ 1 เติม -s'],
  [/\bV\.s\b/gi, 'กริยาเติม -s/-es'],
  [/\bV\.1\b/gi, 'กริยาช่องที่ 1'],
  [/\bV1\b/g, 'กริยาช่องที่ 1'],
  [/\bV\.2\b/gi, 'กริยาช่องที่ 2 (รูปอดีต)'],
  [/\bV2\b/g, 'กริยาช่องที่ 2 (รูปอดีต)'],
  [/\bV\.3\b/gi, 'กริยาช่องที่ 3'],
  [/\bV3\b/g, 'กริยาช่องที่ 3'],
  [/\bV-ing\b/gi, 'กริยาเติม -ing'],
  [/\bV\.ing\b/gi, 'กริยาเติม -ing'],
  [/\bVing\b/g, 'กริยาเติม -ing'],

  // Syntactic shorthand
  [/\bPrep\+N\b/gi, 'คำเชื่อมบอกตำแหน่ง/เวลา + คำนาม (เช่น in / on / at / of + คำนาม)'],
  [/\bObj\/Comp\b/gi, 'กรรม หรือ ส่วนเติมเต็ม'],
  [/\bSubj\b/g, 'ประธาน'],
  [/\bObj\b/g, 'กรรม'],
  [/\bAux\b/g, 'กริยาช่วย'],
  [/\bDet\b/g, 'คำนำหน้านาม (a/an/the/my)'],
  [/\bSVA\b/g, 'การผันกริยาให้ตรงกับประธาน'],
  [/\bM-P-T\b/g, 'ลำดับ อย่างไร → ที่ไหน → เมื่อไร'],
  [/\bAdj\./gi, 'คำบอกลักษณะ (คำคุณศัพท์)'],
  [/\bAdj\b/g, 'คำบอกลักษณะ (คำคุณศัพท์)'],
  [/\bAdv\./gi, 'คำบอกอาการ/เวลา (คำกริยาวิเศษณ์)'],
  [/\bAdv\b/g, 'คำบอกอาการ/เวลา (คำกริยาวิเศษณ์)'],
  [/\bPrep\./gi, 'คำเชื่อมบอกตำแหน่ง/เวลา (คำบุพบท)'],
  [/\bPrep\b/g, 'คำเชื่อมบอกตำแหน่ง/เวลา (คำบุพบท)'],
  [/\bConj\b/g, 'คำเชื่อมประโยค'],
  [/\bPron\b/g, 'คำสรรพนาม (คำเรียกแทนคน/สิ่งของ)'],
  [/\bN\.\s*นับได้/g, 'คำนามนับได้'],
  [/\bN\.\s*นับไม่ได้/g, 'คำนามนับไม่ได้'],
  [/\bN\.\s*เอกพจน์/g, 'คำนามเอกพจน์ (มี 1 ชิ้น)'],
  [/\bN\.\s*พหูพจน์/g, 'คำนามพหูพจน์ (มีหลายชิ้น)'],
  [/\bN\s*\(เอกพจน์\)/g, 'คำนามมี 1 ชิ้น'],
  [/\bN\s*\(พหูพจน์\)/g, 'คำนามมีหลายชิ้น'],
  [/\b\+ N\b/g, '+ คำนาม'],
  [/\bCEFR\s*(?:Pre-)?[A-C][12](?:\s*[–-]\s*[A-C][12])?\b/g, 'ระดับพื้นฐาน'],

  // Standalone S + patterns like "S + will +" or "Do / Does + S +" or "S₁ + V₁"
  [/S₁\s*\+\s*V₁/g, 'ประธานชุดที่ 1 + กริยาแท้ชุดที่ 1'],
  [/S₂\s*\+\s*V₂/g, 'ประธานชุดที่ 2 + กริยาแท้ชุดที่ 2'],
  [/\+\s*S\s*\+/g, '+ ประธาน +'],
  [/(^|[\s:•|(\[])S\s*\+\s*/gm, '$1ประธาน + '],
  [/\bหน้า S\b/g, 'หน้าประธาน'],
  [/\bหน้า V\b/g, 'หน้ากริยา'],
  [/\bหลัง V\b/g, 'หลังกริยา'],
  [/\bหลัง Prep\b/g, 'หลังคำเชื่อมบอกตำแหน่ง/เวลา'],
  [/\bหลัง Adj\b/g, 'หลังคำบอกลักษณะ'],
];

/**
 * Expands cryptic Thai cram-school grammar abbreviations into clear, plain Thai labels
 * while preserving full English words and example sentences.
 */
export function expandGrammarAbbreviations(input: string): string {
  if (!input) return input;
  let out = input;
  for (const [pattern, replacement] of REPLACEMENT_RULES) {
    out = out.replace(pattern, replacement);
  }
  return out;
}
