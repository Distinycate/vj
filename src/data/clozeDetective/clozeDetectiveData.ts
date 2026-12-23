/**
 * Isolated data bank for the DPA คศ.2 special mode:
 * "Detective Cloze: Solving O-NET Cloze Tests with Parts of Speech Color-Coding" (2W3P Model).
 * Theme: นักเรียนรวมพลังล่าบอสครูเต้ — วิเคราะห์คำหน้า-หลังช่องว่างไม่ต้องแปลทุกคำ!
 * 24-word single Vocabulary Recycling bank (6 words × 4 POS) reused across ALL 5 stages.
 */

export type ClozeColor = 'blue' | 'green' | 'red' | 'orange';
export type ChoiceKey = 'A' | 'B' | 'C' | 'D';
export type GroupId = 1 | 2 | 3 | 4 | 5;
export type ClozeFighterId = 'striker' | 'knight' | 'brawler' | 'ninja';

export const GROUPS: readonly GroupId[] = [1, 2, 3, 4, 5];

export const BOSS_IMAGE_SRC = '/images/battle/boss-kru-tae.png';

export interface FighterOption {
  id: ClozeFighterId;
  name: string;
  titleTh: string;
  accentHex: string;
  moveName: string;
  spriteSrc: string;
  attackSpriteSrc: string;
  cutInSrc: string;
}

/** Reuses existing VJ Battle sprites — zero new assets needed. */
export const CLOZE_FIGHTERS: readonly FighterOption[] = [
  {
    id: 'striker',
    name: 'Cyber Striker',
    titleTh: 'คาราเต้พลังฟ้า',
    accentHex: '#0EA5E9',
    moveName: 'CYBER HADOUKEN!',
    spriteSrc: '/images/battle/fighter-striker.png',
    attackSpriteSrc: '/images/battle/fighter-striker-attack.png',
    cutInSrc: '/images/battle/cutin-striker.jpg',
  },
  {
    id: 'knight',
    name: 'Emerald Striker',
    titleTh: 'อัศวินมรกต',
    accentHex: '#10B981',
    moveName: 'CRESCENT WAVE!',
    spriteSrc: '/images/battle/fighter-knight.png',
    attackSpriteSrc: '/images/battle/fighter-knight-attack.png',
    cutInSrc: '/images/battle/cutin-knight.jpg',
  },
  {
    id: 'brawler',
    name: 'Flame Brawler',
    titleTh: 'มวยไทยเพลิงแดง',
    accentHex: '#EF4444',
    moveName: 'INFERNO UPPER!',
    spriteSrc: '/images/battle/fighter-brawler.png',
    attackSpriteSrc: '/images/battle/fighter-brawler.png',
    cutInSrc: '/images/battle/cutin-brawler.jpg',
  },
  {
    id: 'ninja',
    name: 'Volt Ninja',
    titleTh: 'นินจาสายฟ้า',
    accentHex: '#F59E0B',
    moveName: 'THUNDER BLINK!',
    spriteSrc: '/images/battle/fighter-ninja.png',
    attackSpriteSrc: '/images/battle/fighter-ninja-attack.png',
    cutInSrc: '/images/battle/cutin-ninja.jpg',
  },
];

export const DEFAULT_GROUP_FIGHTERS: Record<GroupId, ClozeFighterId> = {
  1: 'striker',
  2: 'knight',
  3: 'brawler',
  4: 'ninja',
  5: 'striker',
};

export function getClozeFighter(id?: ClozeFighterId): FighterOption {
  return CLOZE_FIGHTERS.find((f) => f.id === id) ?? CLOZE_FIGHTERS[0];
}

export interface ColorMeta {
  id: ClozeColor;
  labelEn: string;
  shortEn: string;
  labelTh: string;
  roleTh: string;
  hex: string;
  bgHex: string;
  clues: string[];
  examples: string[];
  /** Exact 24-word recycled bank (6 words/category, no star labels). */
  vocabPreview: { word: string; meaningTh: string }[];
}

export const CLOZE_COLORS: Record<ClozeColor, ColorMeta> = {
  blue: {
    id: 'blue',
    labelEn: 'Noun (N.)',
    shortEn: 'N.',
    labelTh: 'คำนาม',
    roleTh: 'ตัวที่โดนชี้',
    hex: '#1E4D7B',
    bgHex: '#E6EEF7',
    clues: [
      'ตามหลัง a / an / the / our / my / new / young',
      'ตามหลังสีเขียว (Adjective) เช่น a playful ____',
      'ทำหน้าที่เป็นประธานหรือกรรมของประโยค',
    ],
    examples: ['a puppy', 'our classmate', 'a volunteer'],
    vocabPreview: [
      { word: 'student', meaningTh: 'นักเรียน' },
      { word: 'dog', meaningTh: 'สุนัข' },
      { word: 'teacher', meaningTh: 'ครู' },
      { word: 'volunteer', meaningTh: 'อาสาสมัคร' },
      { word: 'puppy', meaningTh: 'ลูกสุนัข' },
      { word: 'classmate', meaningTh: 'เพื่อนร่วมชั้น' },
    ],
  },
  green: {
    id: 'green',
    labelEn: 'Adjective (Adj.)',
    shortEn: 'Adj.',
    labelTh: 'คำคุณศัพท์',
    roleTh: 'ตัวแต่งหน้าคำนาม',
    hex: '#2A5E32',
    bgHex: '#E8F3E8',
    clues: [
      'วางหน้าสีน้ำเงิน (Noun) เช่น many ____ students',
      'ตามหลัง is / am / are / was / were / very',
      'บอกลักษณะหรือความรู้สึกของคน สัตว์ สิ่งของ',
    ],
    examples: ['a playful puppy', 'a helpful student', 'is very focused'],
    vocabPreview: [
      { word: 'happy', meaningTh: 'มีความสุข' },
      { word: 'cute', meaningTh: 'น่ารัก' },
      { word: 'kind', meaningTh: 'ใจดี' },
      { word: 'helpful', meaningTh: 'ชอบช่วยเหลือ' },
      { word: 'playful', meaningTh: 'ขี้เล่น' },
      { word: 'focused', meaningTh: 'มีสมาธิ' },
    ],
  },
  red: {
    id: 'red',
    labelEn: 'Verb (V.)',
    shortEn: 'V.',
    labelTh: 'คำกริยา',
    roleTh: 'ตัวออกแรง',
    hex: '#8C2D23',
    bgHex: '#F9E8E6',
    clues: [
      'ตามหลังประธาน (He / She / The puppy)',
      'ตามหลัง can / will / should / must / to (ใช้ V.1)',
      'บอกการกระทำของประโยค (ประธานเอกพจน์เติม -s/-es)',
    ],
    examples: ['can sweep', 'must study', 'will guide'],
    vocabPreview: [
      { word: 'cleans', meaningTh: 'ทำความสะอาด' },
      { word: 'runs', meaningTh: 'วิ่ง' },
      { word: 'eats', meaningTh: 'กิน' },
      { word: 'sweeps', meaningTh: 'กวาด' },
      { word: 'guides', meaningTh: 'แนะนำ/สอน' },
      { word: 'studies', meaningTh: 'เรียน/อ่าน' },
    ],
  },
  orange: {
    id: 'orange',
    labelEn: 'Adverb (Adv.)',
    shortEn: 'Adv.',
    labelTh: 'คำกริยาวิเศษณ์',
    roleTh: 'ตัวบอกลีลา',
    hex: '#9A5113',
    bgHex: '#FCF0E2',
    clues: [
      'มักลงท้ายด้วย -ly (เช่น neatly, quietly, patiently)',
      'วางหลังสีแดง (Verb) เพื่อบอกว่าทำอย่างไร',
      'ข้อยกเว้นที่ต้องจำ: well, fast (ไม่เติม -ly!)',
    ],
    examples: ['sweeps neatly', 'guides patiently', 'studies quietly', 'runs quickly'],
    vocabPreview: [
      { word: 'quickly', meaningTh: 'อย่างเร็ว' },
      { word: 'happily', meaningTh: 'อย่างมีความสุข' },
      { word: 'well', meaningTh: 'อย่างดี' },
      { word: 'neatly', meaningTh: 'อย่างเรียบร้อย' },
      { word: 'patiently', meaningTh: 'อย่างอดทน' },
      { word: 'quietly', meaningTh: 'อย่างเงียบ ๆ' },
    ],
  },
};

export const COLOR_ORDER: readonly ClozeColor[] = ['blue', 'green', 'red', 'orange'];

export const SENTENCE_FRAME =
  'We choose [A–D]. It is [Color / POS] because of [Keyword Clue].';

export const PRODUCTION_SENTENCE_FRAME =
  'Look here! Our skill is: The [Adj.] [N.] [V.-s] [Adv.].';

export const STAGE_DURATIONS_SEC = {
  warmupMystery: 150, // 2.5 min
  warmupCrash: 210, // 3.5 min
  presentation: 720, // 12 min
  practice: 960, // 16 min
  production: 420, // 7 min build countdown
  wrapup: 540, // 9 min
} as const;

export const BOSS_STORY_INTRO = {
  bossName: 'บอสครูเต้',
  titleTh: 'บอสครูเต้ท้าทายพิชิต O-NET Writing!',
  subtitleTh:
    'เคล็ดลับล่าบอส: ข้อสอบ Cloze Test ไม่ต้องแปลทุกคำ! แค่วิเคราะห์ "คำข้างหน้า" และ "คำข้างหลัง" ช่องว่าง ก็ตอบได้ทันที!',
  missions: [
    { step: '1. Warm-up', label: 'รับคำท้าจากบอสครูเต้', desc: 'ส่องกล่องปริศนา & จับผิดประโยคไทย-อังกฤษ' },
    { step: '2. Presentation', label: 'ฝึกวิชากับอาจารย์', desc: 'เรียนรหัส 4 สี + ศัพท์ 24 คำชุดเดียว' },
    { step: '3. Practice', label: 'ลานประลองฝึกฝีมือ', desc: 'กดส่องคำหน้า-หลังช่องว่างจนคล่อง (3 รอบ)' },
    { step: '4. Production', label: 'คิดค้นท่าไม้ตาย', desc: 'เรียงบัตรคำ 24 ใบบนโต๊ะแล้วส่งขึ้นทีวี' },
    { step: '5. Wrap-up', label: 'รวมพลังล่าบอสครูเต้!', desc: 'ตอบถูก 4 ข้อ สั่งโจมตีบอสท้ายคาบ!' },
  ],
};

// ---------------- Tab 1: Warm-up ----------------
export const WARMUP_MYSTERY_BOX = {
  id: 'wu-1',
  blurredPrefix: '████ ███ ████',
  promptTail: 'was very (1) __________.',
  clue: 'was very',
  options: [
    { key: 'A' as ChoiceKey, label: 'helpful' },
    { key: 'B' as ChoiceKey, label: 'helpfully' },
    { key: 'C' as ChoiceKey, label: 'help' },
    { key: 'D' as ChoiceKey, label: 'helped' },
  ],
  correctKey: 'A' as ChoiceKey,
  correctColor: 'green' as ClozeColor,
  explanationTh:
    '1) ดูคำหน้าช่องว่าง: "was very" • 2) หลัง verb to be + very ต้องตามด้วย Adjective (สีเขียว) • 3) ตอบ A. helpful (ชอบช่วยเหลือ) ส่วน helpfully (Adv.), help (V./N.), helped (V.2/V.3)',
};

export interface ThaiEngCrashItem {
  id: string;
  broken: string;
  meaningTh: string;
  wrongHintTh: string;
  fixedTokens: { text: string; color?: ClozeColor }[];
  noteTh: string;
}

export const THAI_ENG_CRASH_ITEMS: ThaiEngCrashItem[] = [
  {
    id: 'crash-1',
    broken: 'I see puppy playful.',
    meaningTh: 'ฉันเห็นลูกสุนัขขี้เล่น',
    wrongHintTh: 'วางลำดับคำผิด! ในภาษาอังกฤษ คำคุณศัพท์ (playful) ต้องวางหน้าคำนาม (puppy)',
    fixedTokens: [
      { text: 'I see a' },
      { text: 'playful', color: 'green' },
      { text: 'puppy', color: 'blue' },
      { text: '.' },
    ],
    noteTh: 'ภาษาอังกฤษวาง Adjective (เขียว) "หน้า" Noun (น้ำเงิน) และเติม a → a playful puppy',
  },
  {
    id: 'crash-2',
    broken: 'He runs fastly.',
    meaningTh: 'เขาวิ่งอย่างเร็ว',
    wrongHintTh: 'คำว่า fastly ไม่มีในภาษาอังกฤษ!',
    fixedTokens: [
      { text: 'He' },
      { text: 'runs', color: 'red' },
      { text: 'quickly / fast', color: 'orange' },
      { text: '.' },
    ],
    noteTh: 'ขยายกริยา runs ต้องใช้ Adverb (ส้ม): quickly หรือข้อยกเว้น fast (ห้ามเติม -ly เป็น *fastly)',
  },
  {
    id: 'crash-3',
    broken: 'She is a help student.',
    meaningTh: 'เธอเป็นนักเรียนที่ชอบช่วยเหลือ',
    wrongHintTh: 'ใช้ชนิดคำผิด! help (V./N.) นำมาขยาย student (N.) ตรงๆ ไม่ได้',
    fixedTokens: [
      { text: 'She is a' },
      { text: 'helpful', color: 'green' },
      { text: 'student', color: 'blue' },
      { text: '.' },
    ],
    noteTh: 'อยู่ระหว่าง a กับ student (คำนาม) ต้องเปลี่ยนเป็น Adjective (เขียว) → helpful student',
  },
];

// ---------------- Tab 2: Presentation Flashcards (from 24-word bank) ----------------
export const PRESENTATION_FLASHCARDS: {
  id: string;
  clueText: string;
  targetColor: ClozeColor;
  answerExample: string;
}[] = [
  { id: 'fc-1', clueText: 'can ____', targetColor: 'red', answerExample: 'can sweep (V.1)' },
  { id: 'fc-2', clueText: 'a ____ puppy', targetColor: 'green', answerExample: 'a playful puppy (Adj.)' },
  { id: 'fc-3', clueText: 'guides ____', targetColor: 'orange', answerExample: 'guides patiently (Adv.)' },
  { id: 'fc-4', clueText: 'every ____', targetColor: 'blue', answerExample: 'every volunteer (N.)' },
  { id: 'fc-5', clueText: 'was very ____', targetColor: 'green', answerExample: 'was very focused (Adj.)' },
  { id: 'fc-6', clueText: 'must ____', targetColor: 'red', answerExample: 'must study (V.1)' },
];

// ---------------- Tab 3: Practice (3 Rounds — Recycled 24-word context) ----------------
export interface DrillRound1Item {
  id: string;
  number: number;
  prompt: string;
  clue: string;
  correctColor: ClozeColor;
  exampleWord: string;
  explanationTh: string;
}

export const PRACTICE_ROUND_1: DrillRound1Item[] = [
  {
    id: 'r1-1',
    number: 1,
    prompt: 'The volunteer can __________.',
    clue: 'can',
    correctColor: 'red',
    exampleWord: 'clean / sweep / guide',
    explanationTh: 'ดูคำหน้าช่องว่าง: "can" (กริยาช่วย) → ต้องตามด้วย Verb ช่อง 1 (สีแดง) เสมอ!',
  },
  {
    id: 'r1-2',
    number: 2,
    prompt: 'A __________ puppy.',
    clue: 'A ____ puppy',
    correctColor: 'green',
    exampleWord: 'playful / cute / happy',
    explanationTh: 'ดูคำหน้า-หลัง: อยู่ระหว่าง "A" กับ "puppy" (คำนาม) → ต้องใช้ Adjective (สีเขียว) แต่งหน้าคำนาม!',
  },
  {
    id: 'r1-3',
    number: 3,
    prompt: 'The teacher guides __________.',
    clue: 'guides',
    correctColor: 'orange',
    exampleWord: 'patiently / well / quietly',
    explanationTh: 'ดูคำหน้าช่องว่าง: "guides" (คำกริยา) → ต้องใช้ Adverb (สีส้ม) ขยายบอกว่าสอน/แนะนำอย่างไร!',
  },
  {
    id: 'r1-4',
    number: 4,
    prompt: 'I helped my new __________.',
    clue: 'my new',
    correctColor: 'blue',
    exampleWord: 'classmate / student / volunteer',
    explanationTh: 'ดูคำหน้าช่องว่าง: "my new" (คำนำหน้า + Adj.) → ต้องปิดท้ายด้วย Noun (สีน้ำเงิน)!',
  },
  {
    id: 'r1-5',
    number: 5,
    prompt: 'We should __________ together.',
    clue: 'should',
    correctColor: 'red',
    exampleWord: 'clean / study / sweep',
    explanationTh: 'ดูคำหน้าช่องว่าง: "should" (กริยาช่วย) → ต้องตามด้วย Verb ช่อง 1 (สีแดง) ห้ามเติม -s หรือ -ing!',
  },
];

export interface WordFamilySet {
  id: string;
  title: string;
  words: { word: string; color: ClozeColor }[];
  blanks: {
    id: string;
    label: string;
    prompt: string;
    clue: string;
    correctWord: string;
    correctColor: ClozeColor;
    explanationTh: string;
  }[];
}

export const PRACTICE_ROUND_2_SETS: WordFamilySet[] = [
  {
    id: 'wf-help',
    title: 'Set 1: help / helpful / helpfully',
    words: [
      { word: 'help', color: 'red' },
      { word: 'helpful', color: 'green' },
      { word: 'helpfully', color: 'orange' },
    ],
    blanks: [
      {
        id: 'r2-1a',
        label: '(a)',
        prompt: 'Our classmate is very _______.',
        clue: 'is very',
        correctWord: 'helpful',
        correctColor: 'green',
        explanationTh: 'คำหน้าคือ "is very" → ตามด้วย Adjective (สีเขียว) ตอบ helpful = ชอบช่วยเหลือ',
      },
      {
        id: 'r2-1b',
        label: '(b)',
        prompt: 'The teacher guides students _______.',
        clue: 'guides students',
        correctWord: 'helpfully',
        correctColor: 'orange',
        explanationTh: 'ขยายกริยา "guides" (สอน/แนะนำอย่างไร?) → ใช้ Adverb ลงท้าย -ly (สีส้ม) ตอบ helpfully',
      },
      {
        id: 'r2-1c',
        label: '(c)',
        prompt: 'Volunteers always _______ the school.',
        clue: 'Volunteers always',
        correctWord: 'help',
        correctColor: 'red',
        explanationTh: 'หลังประธานพหูพจน์ Volunteers (+ always) → ตามด้วย Verb (สีแดง) ตอบ help (ไม่เติม -s)',
      },
    ],
  },
  {
    id: 'wf-quiet',
    title: 'Set 2: quiet / quietly / quietness',
    words: [
      { word: 'quiet', color: 'green' },
      { word: 'quietly', color: 'orange' },
      { word: 'quietness', color: 'blue' },
    ],
    blanks: [
      {
        id: 'r2-2a',
        label: '(a)',
        prompt: 'The focused girl studies _______.',
        clue: 'studies',
        correctWord: 'quietly',
        correctColor: 'orange',
        explanationTh: 'ขยายกริยา "studies" (อ่าน/เรียนอย่างไร?) → ใช้ Adverb (สีส้ม) ตอบ quietly = อย่างเงียบ ๆ',
      },
      {
        id: 'r2-2b',
        label: '(b)',
        prompt: 'Please be _______ in the library.',
        clue: 'be',
        correctWord: 'quiet',
        correctColor: 'green',
        explanationTh: 'คำหน้าคือ "be" (verb to be) → ตามด้วย Adjective (สีเขียว) ตอบ quiet = เงียบ',
      },
      {
        id: 'r2-2c',
        label: '(c)',
        prompt: 'We love the _______ of the school yard.',
        clue: 'the ____ of',
        correctWord: 'quietness',
        correctColor: 'blue',
        explanationTh: 'วางอยู่ระหว่าง "the" กับ "of" → ต้องเป็น Noun (สีน้ำเงิน) ตอบ quietness = ความเงียบสงบ',
      },
    ],
  },
];

export interface ClozeItem {
  id: string;
  number: number;
  clue: string;
  beforeWord: string;
  beforeNoteTh: string;
  beforeColor: ClozeColor;
  afterWord: string;
  afterNoteTh: string;
  afterColor: ClozeColor;
  options: { key: ChoiceKey; label: string }[];
  correctKey: ChoiceKey;
  correctColor: ClozeColor;
  explanationTh: string;
}

export const PRACTICE_ROUND_3_PASSAGE = {
  title: 'The Green School Project',
  segments: [
    'Last month, our school started a clean-up day with ',
    { role: 'before', blankNumber: 1, text: 'many' },
    ' ',
    { blankNumber: 1 },
    ' ',
    { role: 'after', blankNumber: 1, text: 'students' },
    '. Our kind teacher explained that we ',
    { role: 'before', blankNumber: 2, text: 'can' },
    ' ',
    { blankNumber: 2 },
    ' ',
    { role: 'after', blankNumber: 2, text: 'the yard' },
    ' together before class. Every Friday afternoon, every student ',
    { role: 'before', blankNumber: 3, text: 'works' },
    ' ',
    { blankNumber: 3 },
    ' ',
    { role: 'after', blankNumber: 3, text: 'to sweep' },
    ' the leaves and sort plastic bottles. We also welcome a ',
    { role: 'before', blankNumber: 4, text: 'new' },
    ' ',
    { blankNumber: 4 },
    ' ',
    { role: 'after', blankNumber: 4, text: 'to join' },
    ' our green team.',
  ] as (string | { blankNumber: number; role?: 'before' | 'after'; text?: string })[],
  items: [
    {
      id: 'r3-1',
      number: 1,
      clue: 'many ____ students',
      beforeWord: 'many',
      beforeNoteTh: 'many = บอกจำนวน ต้องตามด้วยนามพหูพจน์ (หรือ Adj. + N.)',
      beforeColor: 'green',
      afterWord: 'students',
      afterNoteTh: 'students = คำนาม (N.) → คำที่วางหน้าคำนามต้องเป็น Adj.!',
      afterColor: 'blue',
      options: [
        { key: 'A', label: 'help' },
        { key: 'B', label: 'helpful' },
        { key: 'C', label: 'helpfully' },
        { key: 'D', label: 'helped' },
      ],
      correctKey: 'B',
      correctColor: 'green',
      explanationTh:
        '1) กดส่องคำหน้า "many" + คำหลัง "students (N.)" • 2) ช่องว่างหน้าคำนามต้องเป็น Adjective (สีเขียว) • 3) ตอบ B. helpful (-ful = Adj.)',
    },
    {
      id: 'r3-2',
      number: 2,
      clue: 'can ____ the yard',
      beforeWord: 'can',
      beforeNoteTh: 'can = กริยาช่วย (Modal) → บังคับตามด้วย V.1 เสมอ!',
      beforeColor: 'red',
      afterWord: 'the yard',
      afterNoteTh: 'the yard = กรรม (N.) → กริยาที่หายไปคือการกระทำต่อสนาม',
      afterColor: 'blue',
      options: [
        { key: 'A', label: 'clean' },
        { key: 'B', label: 'cleaner' },
        { key: 'C', label: 'cleanly' },
        { key: 'D', label: 'cleanliness' },
      ],
      correctKey: 'A',
      correctColor: 'red',
      explanationTh:
        '1) กดส่องคำหน้า "can" + คำหลัง "the yard (N.)" • 2) หลัง can ต้องใช้ Verb ช่อง 1 (สีแดง) • 3) ตอบ A. clean (ทำความสะอาด) ส่วน cleanly = Adv., cleanliness = N.',
    },
    {
      id: 'r3-3',
      number: 3,
      clue: 'works ____ to sweep',
      beforeWord: 'works',
      beforeNoteTh: 'works = คำกริยา (V.) → ขยายกริยาว่าทำงานอย่างไร ใช้ Adv.!',
      beforeColor: 'red',
      afterWord: 'to sweep',
      afterNoteTh: 'to sweep = บอกจุดประสงค์ (ไม่ต้องมีกรรมตรงนี้ จึงเติม Adv.)',
      afterColor: 'orange',
      options: [
        { key: 'A', label: 'neat' },
        { key: 'B', label: 'neatly' },
        { key: 'C', label: 'neatness' },
        { key: 'D', label: 'neater' },
      ],
      correctKey: 'B',
      correctColor: 'orange',
      explanationTh:
        '1) กดส่องคำหน้า "works (V.)" + คำหลัง "to sweep" • 2) ขยายคำกริยาต้องใช้ Adverb ลงท้าย -ly (สีส้ม) • 3) ตอบ B. neatly (อย่างเรียบร้อย)',
    },
    {
      id: 'r3-4',
      number: 4,
      clue: 'a new ____ to join',
      beforeWord: 'new',
      beforeNoteTh: 'a new = คำนำหน้า + Adj. (สีเขียว) → ต้องตามด้วยคำนาม!',
      beforeColor: 'green',
      afterWord: 'to join',
      afterNoteTh: 'to join = จบวลีคำนามแล้ว → ช่องว่างนี้คือตัวปิดท้าย = N.',
      afterColor: 'blue',
      options: [
        { key: 'A', label: 'volunteer' },
        { key: 'B', label: 'voluntary' },
        { key: 'C', label: 'voluntarily' },
        { key: 'D', label: 'volunteered' },
      ],
      correctKey: 'A',
      correctColor: 'blue',
      explanationTh:
        '1) กดส่องคำหน้า "new (Adj.)" + คำหลัง "to join" • 2) หลัง a new ต้องปิดด้วย Noun เอกพจน์ (สีน้ำเงิน) • 3) ตอบ A. volunteer (อาสาสมัคร)',
    },
  ] as ClozeItem[],
};

// ---------------- Tab 4: Production Word Bank (Exact 24 recycled words) ----------------
export const PRODUCTION_WORD_BANK: Record<ClozeColor, string[]> = {
  green: ['happy', 'cute', 'kind', 'helpful', 'playful', 'focused'],
  blue: ['student', 'dog', 'teacher', 'volunteer', 'puppy', 'classmate'],
  red: ['cleans', 'runs', 'eats', 'sweeps', 'guides', 'studies'],
  orange: ['quickly', 'happily', 'well', 'neatly', 'patiently', 'quietly'],
};

export const PRODUCTION_SLOT_ORDER: readonly ClozeColor[] = ['green', 'blue', 'red', 'orange'];

// ---------------- Tab 5: Wrap-up Co-op Boss Raid (บอสครูเต้ — 4 Qs = 25% HP each) ----------------
export interface BossRaidItem {
  id: string;
  number: number;
  prompt: string;
  clue: string;
  options: { key: ChoiceKey; label: string }[];
  correctKey: ChoiceKey;
  correctColor: ClozeColor;
  explanationTh: string;
}

export const BOSS_RAID_ITEMS: BossRaidItem[] = [
  {
    id: 'boss-1',
    number: 1,
    prompt: 'The focused student studies __________ in the school yard.',
    clue: 'studies',
    options: [
      { key: 'A', label: 'quiet' },
      { key: 'B', label: 'quietly' },
      { key: 'C', label: 'quietness' },
      { key: 'D', label: 'quieter' },
    ],
    correctKey: 'B',
    correctColor: 'orange',
    explanationTh:
      '1) คำหน้า: "studies" (V.) • 2) ขยายกริยาว่าเรียน/อ่านอย่างไร ต้องใช้ Adverb (สีส้ม) • 3) ตอบ B. quietly (อย่างเงียบ ๆ)',
  },
  {
    id: 'boss-2',
    number: 2,
    prompt: 'A kind teacher can __________ students with difficult homework.',
    clue: 'can',
    options: [
      { key: 'A', label: 'guide' },
      { key: 'B', label: 'guidance' },
      { key: 'C', label: 'guided' },
      { key: 'D', label: 'guiding' },
    ],
    correctKey: 'A',
    correctColor: 'red',
    explanationTh:
      '1) คำหน้า: "can" (กริยาช่วย) • 2) หลัง can ต้องใช้ Verb ช่อง 1 (สีแดง) • 3) ตอบ A. guide (แนะนำ/สอน)',
  },
  {
    id: 'boss-3',
    number: 3,
    prompt: 'Our school thanked every young __________ after the clean-up day.',
    clue: 'every young',
    options: [
      { key: 'A', label: 'voluntary' },
      { key: 'B', label: 'voluntarily' },
      { key: 'C', label: 'volunteer' },
      { key: 'D', label: 'volunteered' },
    ],
    correctKey: 'C',
    correctColor: 'blue',
    explanationTh:
      '1) คำหน้า: "every young" (Adj.) • 2) หลังคำคุณศัพท์ต้องเป็น Noun เอกพจน์ (สีน้ำเงิน) • 3) ตอบ C. volunteer (อาสาสมัคร)',
  },
  {
    id: 'boss-4',
    number: 4,
    prompt: 'The cute puppy was very __________ when it saw the yellow ball.',
    clue: 'was very',
    options: [
      { key: 'A', label: 'play' },
      { key: 'B', label: 'playful' },
      { key: 'C', label: 'playfully' },
      { key: 'D', label: 'played' },
    ],
    correctKey: 'B',
    correctColor: 'green',
    explanationTh:
      '1) คำหน้า: "was very" • 2) หลัง verb to be + very ต้องเป็น Adjective (สีเขียว) • 3) ตอบ B. playful (ขี้เล่น)',
  },
];
