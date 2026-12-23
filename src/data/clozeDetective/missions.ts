import {
  BOSS_IMAGE_SRC,
  BOSS_RAID_ITEMS,
  BOSS_STORY_INTRO,
  CLOZE_COLORS,
  PRACTICE_ROUND_1,
  PRACTICE_ROUND_2_SETS,
  PRACTICE_ROUND_3_PASSAGE,
  PRESENTATION_FLASHCARDS,
  THAI_ENG_CRASH_ITEMS,
  WARMUP_MYSTERY_BOX,
  type BossRaidItem,
  type ChoiceKey,
  type ClozeColor,
  type ClozeItem,
  type ColorMeta,
  type DrillRound1Item,
  type ThaiEngCrashItem,
  type WordFamilySet,
} from './clozeDetectiveData.ts';
import type { ProductionSceneId } from './productionScenes.ts';

export type ClozeMissionId = 'kru-james' | 'kru-bee' | 'kru-chon' | 'kru-jin' | 'kru-tae';

export interface ClozeMissionPack {
  id: ClozeMissionId;
  order: number;
  shortLabelTh: string;
  badgeTh: string;
  titleTh: string;
  bossName: string;
  bossImage: string;
  defaultSceneId: ProductionSceneId;
  storyTitleTh: string;
  storySubtitleTh: string;
  colors: Record<ClozeColor, ColorMeta>;
  warmupMystery: typeof WARMUP_MYSTERY_BOX;
  thaiEngCrash: ThaiEngCrashItem[];
  flashcards: typeof PRESENTATION_FLASHCARDS;
  practiceRound1: DrillRound1Item[];
  practiceRound2Sets: WordFamilySet[];
  practiceRound3Passage: typeof PRACTICE_ROUND_3_PASSAGE;
  helperWords: { word: string; meaningTh: string }[];
  bossRaidItems: BossRaidItem[];
}

const BASE_HELPERS: { word: string; meaningTh: string }[] = [
  { word: 'The', meaningTh: 'นี้/นั้น' },
  { word: 'A', meaningTh: 'หนึ่ง' },
  { word: 'a', meaningTh: 'หนึ่ง' },
  { word: 'an', meaningTh: 'หนึ่ง (หน้าสระ)' },
  { word: 'the', meaningTh: 'นี้/นั้น' },
  { word: 'our', meaningTh: 'ของเรา' },
  { word: 'my', meaningTh: 'ของฉัน' },
  { word: 'is', meaningTh: 'เป็น/อยู่/คือ' },
  { word: 'are', meaningTh: 'เป็น/อยู่/คือ' },
  { word: 'very', meaningTh: 'มาก' },
  { word: 'can', meaningTh: 'สามารถ' },
  { word: 'in', meaningTh: 'ใน' },
  { word: 'at', meaningTh: 'ที่' },
  { word: 'to', meaningTh: 'เพื่อ/ไปยัง' },
  { word: 'with', meaningTh: 'กับ' },
  { word: 'and', meaningTh: 'และ' },
];

// ============================================================================
// 1. บอสครูเจมส์ — สนามกีฬาโรงเรียน (School Sports Field)
// ============================================================================
export const MISSION_KRU_JAMES: ClozeMissionPack = {
  id: 'kru-james',
  order: 1,
  shortLabelTh: '1. ครูเจมส์ (สนามกีฬา)',
  badgeTh: 'ด่านที่ 1 • สนามกีฬา',
  titleTh: 'ล่าบอสครูเจมส์ — School Sports Field',
  bossName: 'บอสครูเจมส์',
  bossImage: '/images/battle/boss-kru-james.png',
  defaultSceneId: 'sports',
  storyTitleTh: 'บอสครูเจมส์ท้าดวลสนามกีฬา O-NET Writing!',
  storySubtitleTh: 'เคล็ดลับ: ไม่ต้องแปลทุกคำ! แค่ส่อง "คำหน้า" และ "คำหลัง" ช่องว่าง ก็ถล่มบอสครูเจมส์ได้ทันที!',
  colors: {
    blue: {
      ...CLOZE_COLORS.blue,
      examples: ['a goalkeeper', 'our coach', 'a tired player'],
      vocabPreview: [
        { word: 'boy', meaningTh: 'เด็กชาย' },
        { word: 'student', meaningTh: 'นักเรียน' },
        { word: 'goalkeeper', meaningTh: 'ผู้รักษาประตู' },
        { word: 'coach', meaningTh: 'โค้ช' },
        { word: 'girl', meaningTh: 'เด็กหญิง' },
        { word: 'player', meaningTh: 'ผู้เล่น' },
      ],
    },
    green: {
      ...CLOZE_COLORS.green,
      examples: ['an energetic boy', 'a brave goalkeeper', 'is very strict'],
      vocabPreview: [
        { word: 'energetic', meaningTh: 'กระฉับกระเฉง' },
        { word: 'playful', meaningTh: 'ขี้เล่น' },
        { word: 'brave', meaningTh: 'กล้าหาญ' },
        { word: 'strict', meaningTh: 'เข้มงวด' },
        { word: 'cheerful', meaningTh: 'ร่าเริง' },
        { word: 'tired', meaningTh: 'เหนื่อย' },
      ],
    },
    red: {
      ...CLOZE_COLORS.red,
      examples: ['can catch', 'must kick', 'will cheer'],
      vocabPreview: [
        { word: 'runs', meaningTh: 'วิ่ง' },
        { word: 'kicks', meaningTh: 'เตะ' },
        { word: 'catches', meaningTh: 'รับลูก' },
        { word: 'blows', meaningTh: 'เป่านกหวีด' },
        { word: 'throws', meaningTh: 'ขว้าง' },
        { word: 'cheers', meaningTh: 'เชียร์' },
      ],
    },
    orange: {
      ...CLOZE_COLORS.orange,
      examples: ['kicks strongly', 'blows loudly', 'throws accurately'],
      vocabPreview: [
        { word: 'quickly', meaningTh: 'อย่างรวดเร็ว' },
        { word: 'strongly', meaningTh: 'อย่างแรง' },
        { word: 'well', meaningTh: 'อย่างดี (ไม่เติม -ly)' },
        { word: 'loudly', meaningTh: 'อย่างเสียงดัง' },
        { word: 'accurately', meaningTh: 'อย่างแม่นยำ' },
        { word: 'safely', meaningTh: 'อย่างปลอดภัย' },
      ],
    },
  },
  warmupMystery: {
    id: 'jm-wu-1',
    blurredPrefix: '████ ███ ████',
    promptTail: 'was very (1) __________.',
    clue: 'was very',
    options: [
      { key: 'A', label: 'energy' },
      { key: 'B', label: 'energetic' },
      { key: 'C', label: 'energetically' },
      { key: 'D', label: 'energize' },
    ],
    correctKey: 'B',
    correctColor: 'green',
    explanationTh: '1) คำหน้า: "was very" • 2) หลัง verb to be + very ต้องเป็น Adjective (สีเขียว) • 3) ตอบ B. energetic (กระฉับกระเฉง)',
  },
  thaiEngCrash: [
    {
      id: 'jm-c1',
      broken: 'I see goalkeeper brave.',
      meaningTh: 'ฉันเห็นผู้รักษาประตูที่กล้าหาญ',
      wrongHintTh: 'วางลำดับคำผิด! Adjective (brave) ต้องวางหน้า Noun (goalkeeper)',
      fixedTokens: [{ text: 'I see a' }, { text: 'brave', color: 'green' }, { text: 'goalkeeper', color: 'blue' }, { text: '.' }],
      noteTh: 'วาง Adjective (เขียว) หน้า Noun (น้ำเงิน) → a brave goalkeeper',
    },
    {
      id: 'jm-c2',
      broken: 'He catches goodly.',
      meaningTh: 'เขารับลูกบอลอย่างดี',
      wrongHintTh: 'ไม่มีคำว่า goodly! รูป Adverb ของ good คือ well',
      fixedTokens: [{ text: 'He' }, { text: 'catches', color: 'red' }, { text: 'well', color: 'orange' }, { text: '.' }],
      noteTh: 'well เป็น Adverb ข้อยกเว้น (ไม่เติม -ly) ขยายกริยา catches → catches well',
    },
    {
      id: 'jm-c3',
      broken: 'She is a cheer girl.',
      meaningTh: 'เธอเป็นเด็กหญิงที่ร่าเริง',
      wrongHintTh: 'cheer (V./N.) ขยาย girl (N.) ไม่ได้ ต้องใช้ Adjective!',
      fixedTokens: [{ text: 'She is a' }, { text: 'cheerful', color: 'green' }, { text: 'girl', color: 'blue' }, { text: '.' }],
      noteTh: 'หน้าคำนาม girl ต้องใช้ Adjective (เขียว) → cheerful girl',
    },
  ],
  flashcards: [
    { id: 'jm-fc1', clueText: 'can ____', targetColor: 'red', answerExample: 'can kick (V.1)' },
    { id: 'jm-fc2', clueText: 'a ____ goalkeeper', targetColor: 'green', answerExample: 'a brave goalkeeper (Adj.)' },
    { id: 'jm-fc3', clueText: 'blows ____', targetColor: 'orange', answerExample: 'blows loudly (Adv.)' },
    { id: 'jm-fc4', clueText: 'our strict ____', targetColor: 'blue', answerExample: 'our strict coach (N.)' },
    { id: 'jm-fc5', clueText: 'was very ____', targetColor: 'green', answerExample: 'was very tired (Adj.)' },
    { id: 'jm-fc6', clueText: 'throws ____', targetColor: 'orange', answerExample: 'throws accurately (Adv.)' },
  ],
  practiceRound1: [
    { id: 'jm-r1-1', number: 1, prompt: 'The goalkeeper can __________.', clue: 'can', correctColor: 'red', exampleWord: 'catch / jump / run', explanationTh: 'หลังกริยาช่วย can ต้องตามด้วย Verb ช่อง 1 (สีแดง) เสมอ!' },
    { id: 'jm-r1-2', number: 2, prompt: 'A __________ coach.', clue: 'A ____ coach', correctColor: 'green', exampleWord: 'strict / brave / cheerful', explanationTh: 'อยู่ระหว่าง A กับ coach (คำนาม) ต้องใช้ Adjective (สีเขียว)!' },
    { id: 'jm-r1-3', number: 3, prompt: 'The student kicks __________.', clue: 'kicks', correctColor: 'orange', exampleWord: 'strongly / accurately / well', explanationTh: 'ขยายกริยา kicks (เตะอย่างไร?) ต้องใช้ Adverb (สีส้ม)!' },
    { id: 'jm-r1-4', number: 4, prompt: 'We cheered for our brave __________.', clue: 'our brave', correctColor: 'blue', exampleWord: 'player / goalkeeper / boy', explanationTh: 'หลัง our brave (Adj.) ต้องปิดท้ายด้วย Noun (สีน้ำเงิน)!' },
    { id: 'jm-r1-5', number: 5, prompt: 'Every team should __________ safely.', clue: 'should', correctColor: 'red', exampleWord: 'play / run / train', explanationTh: 'หลัง should ต้องตามด้วย Verb ช่อง 1 (สีแดง) ห้ามเติม -s/-ing!' },
  ],
  practiceRound2Sets: [
    {
      id: 'jm-wf1',
      title: 'Set 1: strong / strongly / strength',
      words: [
        { word: 'strong', color: 'green' },
        { word: 'strongly', color: 'orange' },
        { word: 'strength', color: 'blue' },
      ],
      blanks: [
        { id: 'jm-r2-1a', label: '(a)', prompt: 'The boy kicked the ball _______.', clue: 'kicked', correctWord: 'strongly', correctColor: 'orange', explanationTh: 'ขยายกริยา kicked (เตะอย่างไร?) ใช้ Adverb (ส้ม) → strongly' },
        { id: 'jm-r2-1b', label: '(b)', prompt: 'Our goalkeeper is very _______.', clue: 'is very', correctWord: 'strong', correctColor: 'green', explanationTh: 'หลัง is very ตามด้วย Adjective (เขียว) → strong' },
        { id: 'jm-r2-1c', label: '(c)', prompt: 'Running builds leg _______.', clue: 'builds leg', correctWord: 'strength', correctColor: 'blue', explanationTh: 'เป็นกรรมของกริยา builds ต้องใช้ Noun (น้ำเงิน) → strength' },
      ],
    },
    {
      id: 'jm-wf2',
      title: 'Set 2: accurate / accurately / accuracy',
      words: [
        { word: 'accurate', color: 'green' },
        { word: 'accurately', color: 'orange' },
        { word: 'accuracy', color: 'blue' },
      ],
      blanks: [
        { id: 'jm-r2-2a', label: '(a)', prompt: 'The cheerful girl throws _______.', clue: 'throws', correctWord: 'accurately', correctColor: 'orange', explanationTh: 'ขยายกริยา throws (ขว้างอย่างไร?) ใช้ Adverb (ส้ม) → accurately' },
        { id: 'jm-r2-2b', label: '(b)', prompt: 'Her pass was very _______.', clue: 'was very', correctWord: 'accurate', correctColor: 'green', explanationTh: 'หลัง was very ใช้ Adjective (เขียว) → accurate' },
        { id: 'jm-r2-2c', label: '(c)', prompt: 'Good players practice their _______.', clue: 'their', correctWord: 'accuracy', correctColor: 'blue', explanationTh: 'หลัง their ต้องตามด้วย Noun (น้ำเงิน) → accuracy' },
      ],
    },
  ],
  practiceRound3Passage: {
    title: 'Afternoon at the School Sports Field',
    segments: [
      'During PE class, our ',
      { role: 'before', blankNumber: 1, text: 'strict' },
      ' ',
      { blankNumber: 1 },
      ' ',
      { role: 'after', blankNumber: 1, text: 'blows' },
      ' his whistle to start the match. An energetic boy runs along the track while a brave goalkeeper tries to catch ',
      { role: 'before', blankNumber: 2, text: 'the' },
      ' ',
      { blankNumber: 2 },
      ' ',
      { role: 'after', blankNumber: 2, text: 'ball' },
      ' near the goal. On the grass, a cheerful girl throws a frisbee ',
      { role: 'before', blankNumber: 3, text: 'very' },
      ' ',
      { blankNumber: 3 },
      ' ',
      { role: 'after', blankNumber: 3, text: 'to' },
      ' her friend. Everyone on the stands ',
      { role: 'before', blankNumber: 4, text: 'can' },
      ' ',
      { blankNumber: 4 },
      ' ',
      { role: 'after', blankNumber: 4, text: 'loudly' },
      ' for their classmates.',
    ],
    items: [
      {
        id: 'jm-r3-1', number: 1, clue: 'our strict ____ blows', beforeWord: 'strict', beforeNoteTh: 'our strict = คำนำหน้า + Adj. (เขียว) → ต้องตามด้วยคำนาม!', beforeColor: 'green', afterWord: 'blows', afterNoteTh: 'blows = กริยา (เป่านกหวีด) → ข้างหน้าคือประธาน (N.)!', afterColor: 'red',
        options: [{ key: 'A', label: 'coach' }, { key: 'B', label: 'coached' }, { key: 'C', label: 'coaching' }, { key: 'D', label: 'strictly' }],
        correctKey: 'A', correctColor: 'blue', explanationTh: '1) ส่องคำหน้า "our strict (Adj.)" + คำหลัง "blew (V.)" • 2) ตำแหน่งประธานต้องเป็น Noun (สีน้ำเงิน) • 3) ตอบ A. coach',
      },
      {
        id: 'jm-r3-2', number: 2, clue: 'the ____ ball', beforeWord: 'the', beforeNoteTh: 'the = คำนำหน้านาม → อยู่หน้าคำนาม ball ตรงกลางต้องเป็น Adj.!', beforeColor: 'green', afterWord: 'ball', afterNoteTh: 'ball = คำนาม (N.) → ข้างหน้าต้องเป็น Adjective ขยายลูกบอล!', afterColor: 'blue',
        options: [{ key: 'A', label: 'fastly' }, { key: 'B', label: 'fast' }, { key: 'C', label: 'fastness' }, { key: 'D', label: 'fasts' }],
        correctKey: 'B', correctColor: 'green', explanationTh: '1) ส่องคำหน้า "the" + คำหลัง "ball (N.)" • 2) หน้าคำนามใช้ Adjective (สีเขียว) • 3) ตอบ B. fast (ไม่มีคำว่า *fastly)',
      },
      {
        id: 'jm-r3-3', number: 3, clue: 'threw ... very ____ to', beforeWord: 'very', beforeNoteTh: 'ขยายกริยา throws (ขว้างอย่างไร?) + very → ใช้ Adv.!', beforeColor: 'orange', afterWord: 'to', afterNoteTh: 'to = บุพบท → จบส่วนขยายกริยาแล้ว ใช้ Adv.', afterColor: 'blue',
        options: [{ key: 'A', label: 'accurate' }, { key: 'B', label: 'accuracy' }, { key: 'C', label: 'accurately' }, { key: 'D', label: 'accuracies' }],
        correctKey: 'C', correctColor: 'orange', explanationTh: '1) ขยายกริยา throws • 2) ใช้ Adverb ลงท้าย -ly (สีส้ม) • 3) ตอบ C. accurately',
      },
      {
        id: 'jm-r3-4', number: 4, clue: 'can ____ loudly', beforeWord: 'can', beforeNoteTh: 'can = กริยาช่วย (Modal) → บังคับตามด้วย V.1 เสมอ!', beforeColor: 'red', afterWord: 'loudly', afterNoteTh: 'loudly = Adverb (ส้ม) → ขยายคำกริยาข้างหน้า!', afterColor: 'orange',
        options: [{ key: 'A', label: 'cheer' }, { key: 'B', label: 'cheerful' }, { key: 'C', label: 'cheerfully' }, { key: 'D', label: 'cheered' }],
        correctKey: 'A', correctColor: 'red', explanationTh: '1) ส่องคำหน้า "can" + คำหลัง "loudly (Adv.)" • 2) หลัง can ต้องเป็น Verb ช่อง 1 (สีแดง) • 3) ตอบ A. cheer',
      },
    ] as ClozeItem[],
  },
  helperWords: [...BASE_HELPERS, { word: 'the ball', meaningTh: 'ลูกบอล' }, { word: 'the field', meaningTh: 'สนามกีฬา' }],
  bossRaidItems: [
    { id: 'jm-b1', number: 1, prompt: 'The strict coach blows his whistle __________.', clue: 'blows', options: [{ key: 'A', label: 'loud' }, { key: 'B', label: 'loudly' }, { key: 'C', label: 'loudness' }, { key: 'D', label: 'louder' }], correctKey: 'B', correctColor: 'orange', explanationTh: '1) ขยายกริยา blows • 2) ใช้ Adverb (สีส้ม) • 3) ตอบ B. loudly' },
    { id: 'jm-b2', number: 2, prompt: 'The brave goalkeeper can __________ the fast ball.', clue: 'can', options: [{ key: 'A', label: 'catch' }, { key: 'B', label: 'catching' }, { key: 'C', label: 'caught' }, { key: 'D', label: 'catcher' }], correctKey: 'A', correctColor: 'red', explanationTh: '1) คำหน้า: "can" • 2) หลัง can ใช้ Verb V.1 (สีแดง) • 3) ตอบ A. catch' },
    { id: 'jm-b3', number: 3, prompt: 'The tired __________ drank cold water on the bench.', clue: 'The tired', options: [{ key: 'A', label: 'play' }, { key: 'B', label: 'playful' }, { key: 'C', label: 'player' }, { key: 'D', label: 'playing' }], correctKey: 'C', correctColor: 'blue', explanationTh: '1) คำหน้า: "The tired (Adj.)" • 2) ต้องตามด้วย Noun (สีน้ำเงิน) • 3) ตอบ C. player' },
    { id: 'jm-b4', number: 4, prompt: 'The boy in the red shirt was very __________ on the track.', clue: 'was very', options: [{ key: 'A', label: 'energy' }, { key: 'B', label: 'energetic' }, { key: 'C', label: 'energetically' }, { key: 'D', label: 'energize' }], correctKey: 'B', correctColor: 'green', explanationTh: '1) คำหน้า: "was very" • 2) หลัง was very ใช้ Adjective (สีเขียว) • 3) ตอบ B. energetic' },
  ],
};

// ============================================================================
// 2. บอสครูบี — ห้องสมุดโรงเรียน (School Library)
// ============================================================================
export const MISSION_KRU_BEE: ClozeMissionPack = {
  id: 'kru-bee',
  order: 2,
  shortLabelTh: '2. ครูบี (ห้องสมุด)',
  badgeTh: 'ด่านที่ 2 • ห้องสมุด',
  titleTh: 'ล่าบอสครูบี — School Library',
  bossName: 'บอสครูบี',
  bossImage: '/images/battle/boss-kru-bee.png',
  defaultSceneId: 'library',
  storyTitleTh: 'บอสครูบีท้าประลองห้องสมุด O-NET Writing!',
  storySubtitleTh: 'เคล็ดลับ: อ่านคำหน้า-หลังช่องว่างให้ขาด แล้วใช้พลัง 4 สีปราบบอสครูบี!',
  colors: {
    blue: {
      ...CLOZE_COLORS.blue,
      examples: ['a polite librarian', 'our classmate', 'a tall boy'],
      vocabPreview: [
        { word: 'girl', meaningTh: 'เด็กหญิง' },
        { word: 'teacher', meaningTh: 'คุณครู' },
        { word: 'student', meaningTh: 'นักเรียน' },
        { word: 'boy', meaningTh: 'เด็กชาย' },
        { word: 'volunteer', meaningTh: 'อาสาสมัคร' },
        { word: 'librarian', meaningTh: 'บรรณารักษ์' },
      ],
    },
    green: {
      ...CLOZE_COLORS.green,
      examples: ['a quiet girl', 'a polite librarian', 'is very focused'],
      vocabPreview: [
        { word: 'quiet', meaningTh: 'เงียบสงบ' },
        { word: 'kind', meaningTh: 'ใจดี' },
        { word: 'focused', meaningTh: 'มีสมาธิ' },
        { word: 'tall', meaningTh: 'ตัวสูง' },
        { word: 'helpful', meaningTh: 'ชอบช่วยเหลือ' },
        { word: 'polite', meaningTh: 'สุภาพ' },
      ],
    },
    red: {
      ...CLOZE_COLORS.red,
      examples: ['can organize', 'must study', 'will guide'],
      vocabPreview: [
        { word: 'reads', meaningTh: 'อ่าน' },
        { word: 'guides', meaningTh: 'แนะนำ/สอน' },
        { word: 'studies', meaningTh: 'เรียน' },
        { word: 'reaches', meaningTh: 'เอื้อมหยิบ' },
        { word: 'organizes', meaningTh: 'จัดระเบียบ' },
        { word: 'helps', meaningTh: 'ช่วยเหลือ' },
      ],
    },
    orange: {
      ...CLOZE_COLORS.orange,
      examples: ['reads peacefully', 'organizes neatly', 'reaches carefully'],
      vocabPreview: [
        { word: 'peacefully', meaningTh: 'อย่างสงบ' },
        { word: 'patiently', meaningTh: 'อย่างอดทน' },
        { word: 'quietly', meaningTh: 'อย่างเงียบ ๆ' },
        { word: 'carefully', meaningTh: 'อย่างระมัดระวัง' },
        { word: 'neatly', meaningTh: 'อย่างเรียบร้อย' },
        { word: 'happily', meaningTh: 'อย่างมีความสุข' },
      ],
    },
  },
  warmupMystery: {
    id: 'bee-wu-1',
    blurredPrefix: '████ ███ ████',
    promptTail: 'was very (1) __________.',
    clue: 'was very',
    options: [
      { key: 'A', label: 'polite' },
      { key: 'B', label: 'politely' },
      { key: 'C', label: 'politeness' },
      { key: 'D', label: 'politer' },
    ],
    correctKey: 'A',
    correctColor: 'green',
    explanationTh: '1) คำหน้า: "was very" • 2) หลัง verb to be + very ต้องเป็น Adjective (สีเขียว) • 3) ตอบ A. polite (สุภาพ)',
  },
  thaiEngCrash: [
    {
      id: 'bee-c1',
      broken: 'I meet librarian polite.',
      meaningTh: 'ฉันพบบรรณารักษ์ที่สุภาพ',
      wrongHintTh: 'วางลำดับคำผิด! Adjective (polite) ต้องอยู่หน้า Noun (librarian)',
      fixedTokens: [{ text: 'I meet a' }, { text: 'polite', color: 'green' }, { text: 'librarian', color: 'blue' }, { text: '.' }],
      noteTh: 'ภาษาอังกฤษวาง Adjective (เขียว) หน้า Noun (น้ำเงิน) → a polite librarian',
    },
    {
      id: 'bee-c2',
      broken: 'She reads peace.',
      meaningTh: 'เธออ่านหนังสืออย่างสงบ',
      wrongHintTh: 'peace เป็นคำนาม (ความสงบ) นำมาขยายกริยา reads ไม่ได้!',
      fixedTokens: [{ text: 'She' }, { text: 'reads', color: 'red' }, { text: 'peacefully', color: 'orange' }, { text: '.' }],
      noteTh: 'ขยายกริยา reads ต้องใช้ Adverb ลงท้าย -ly (ส้ม) → peacefully',
    },
    {
      id: 'bee-c3',
      broken: 'He is a patience teacher.',
      meaningTh: 'เขาเป็นครูที่อดทน',
      wrongHintTh: 'patience เป็นคำนาม (N.) ขยาย teacher ไม่ได้ ต้องใช้ Adjective!',
      fixedTokens: [{ text: 'He is a' }, { text: 'patient', color: 'green' }, { text: 'teacher', color: 'blue' }, { text: '.' }],
      noteTh: 'หน้าคำนาม teacher ต้องใช้ Adjective (เขียว) → patient teacher',
    },
  ],
  flashcards: [
    { id: 'bee-fc1', clueText: 'can ____', targetColor: 'red', answerExample: 'can organize (V.1)' },
    { id: 'bee-fc2', clueText: 'a ____ librarian', targetColor: 'green', answerExample: 'a polite librarian (Adj.)' },
    { id: 'bee-fc3', clueText: 'reads ____', targetColor: 'orange', answerExample: 'reads peacefully (Adv.)' },
    { id: 'bee-fc4', clueText: 'a tall ____', targetColor: 'blue', answerExample: 'a tall boy (N.)' },
    { id: 'bee-fc5', clueText: 'is very ____', targetColor: 'green', answerExample: 'is very quiet (Adj.)' },
    { id: 'bee-fc6', clueText: 'guides ____', targetColor: 'orange', answerExample: 'guides patiently (Adv.)' },
  ],
  practiceRound1: [
    { id: 'bee-r1-1', number: 1, prompt: 'The volunteer can __________.', clue: 'can', correctColor: 'red', exampleWord: 'organize / help / read', explanationTh: 'หลัง can ต้องตามด้วย Verb ช่อง 1 (สีแดง) เสมอ!' },
    { id: 'bee-r1-2', number: 2, prompt: 'A __________ librarian.', clue: 'A ____ librarian', correctColor: 'green', exampleWord: 'polite / kind / helpful', explanationTh: 'อยู่หน้าคำนาม librarian ต้องใช้ Adjective (สีเขียว)!' },
    { id: 'bee-r1-3', number: 3, prompt: 'The quiet girl reads __________.', clue: 'reads', correctColor: 'orange', exampleWord: 'peacefully / quietly / well', explanationTh: 'ขยายกริยา reads (อ่านอย่างไร?) ต้องใช้ Adverb (สีส้ม)!' },
    { id: 'bee-r1-4', number: 4, prompt: 'I returned the books to the polite __________.', clue: 'the polite', correctColor: 'blue', exampleWord: 'librarian / teacher / volunteer', explanationTh: 'หลัง the polite (Adj.) ต้องปิดท้ายด้วย Noun (สีน้ำเงิน)!' },
    { id: 'bee-r1-5', number: 5, prompt: 'Students should __________ quietly here.', clue: 'should', correctColor: 'red', exampleWord: 'study / read / work', explanationTh: 'หลัง should ต้องใช้ Verb ช่อง 1 (สีแดง)!' },
  ],
  practiceRound2Sets: [
    {
      id: 'bee-wf1',
      title: 'Set 1: peace / peaceful / peacefully',
      words: [
        { word: 'peace', color: 'blue' },
        { word: 'peaceful', color: 'green' },
        { word: 'peacefully', color: 'orange' },
      ],
      blanks: [
        { id: 'bee-r2-1a', label: '(a)', prompt: 'The girl reads on a beanbag _______.', clue: 'reads', correctWord: 'peacefully', correctColor: 'orange', explanationTh: 'ขยายกริยา reads (อ่านอย่างไร?) ใช้ Adverb (ส้ม) → peacefully' },
        { id: 'bee-r2-1b', label: '(b)', prompt: 'Our school library is very _______.', clue: 'is very', correctWord: 'peaceful', correctColor: 'green', explanationTh: 'หลัง is very ตามด้วย Adjective (เขียว) → peaceful' },
        { id: 'bee-r2-1c', label: '(c)', prompt: 'Students enjoy the _______ of the library.', clue: 'the ____ of', correctWord: 'peace', correctColor: 'blue', explanationTh: 'อยู่ระหว่าง the กับ of ต้องเป็น Noun (น้ำเงิน) → peace' },
      ],
    },
    {
      id: 'bee-wf2',
      title: 'Set 2: organize / organized / organization',
      words: [
        { word: 'organize', color: 'red' },
        { word: 'organized', color: 'green' },
        { word: 'organization', color: 'blue' },
      ],
      blanks: [
        { id: 'bee-r2-2a', label: '(a)', prompt: 'Volunteers help to _______ the shelves.', clue: 'to', correctWord: 'organize', correctColor: 'red', explanationTh: 'หลัง to ใช้ Verb ช่อง 1 (แดง) → organize' },
        { id: 'bee-r2-2b', label: '(b)', prompt: 'The bookshelf looks very _______.', clue: 'looks very', correctWord: 'organized', correctColor: 'green', explanationTh: 'หลัง looks very ใช้ Adjective (เขียว) → organized' },
        { id: 'bee-r2-2c', label: '(c)', prompt: 'Good _______ makes finding books easy.', clue: 'Good', correctWord: 'organization', correctColor: 'blue', explanationTh: 'หลัง Good (Adj.) เป็นประธาน ใช้ Noun (น้ำเงิน) → organization' },
      ],
    },
  ],
  practiceRound3Passage: {
    title: 'A Peaceful Afternoon in the School Library',
    segments: [
      'After lunch, many students visit the library to study. At the front desk, a ',
      { role: 'before', blankNumber: 1, text: 'polite' },
      ' ',
      { blankNumber: 1 },
      ' ',
      { role: 'after', blankNumber: 1, text: 'helps' },
      ' students return books. Near the shelf, a tall boy reaches ',
      { role: 'before', blankNumber: 2, text: 'very' },
      ' ',
      { blankNumber: 2 },
      ' ',
      { role: 'after', blankNumber: 2, text: 'for' },
      ' a top book, while a helpful volunteer ',
      { role: 'before', blankNumber: 3, text: 'can' },
      ' ',
      { blankNumber: 3 },
      ' ',
      { role: 'after', blankNumber: 3, text: 'the books' },
      ' neatly. In the corner, ',
      { role: 'before', blankNumber: 4, text: 'a' },
      ' ',
      { blankNumber: 4 },
      ' ',
      { role: 'after', blankNumber: 4, text: 'girl' },
      ' reads peacefully on a colorful cushion.',
    ],
    items: [
      {
        id: 'bee-r3-1', number: 1, clue: 'a polite ____ helps', beforeWord: 'polite', beforeNoteTh: 'a polite = คำนำหน้า + Adj. (เขียว) → ต้องตามด้วยคำนาม!', beforeColor: 'green', afterWord: 'helps', afterNoteTh: 'helps = กริยา → ข้างหน้าคือประธานเอกพจน์ (N.)!', afterColor: 'red',
        options: [{ key: 'A', label: 'librarian' }, { key: 'B', label: 'library' }, { key: 'C', label: 'politely' }, { key: 'D', label: 'helped' }],
        correctKey: 'A', correctColor: 'blue', explanationTh: '1) ส่องคำหน้า "a polite (Adj.)" + คำหลัง "helps" • 2) ประธานที่เป็นคน (ช่วยคืนหนังสือ) คือ Noun (สีน้ำเงิน) • 3) ตอบ A. librarian',
      },
      {
        id: 'bee-r3-2', number: 2, clue: 'reaches very ____ for', beforeWord: 'very', beforeNoteTh: 'ขยายกริยา reaches (เอื้อมหยิบอย่างไร?) → ใช้ Adv.!', beforeColor: 'orange', afterWord: 'for', afterNoteTh: 'for = บุพบท → ข้างหน้าคือ Adverb ขยายกริยา', afterColor: 'blue',
        options: [{ key: 'A', label: 'care' }, { key: 'B', label: 'careful' }, { key: 'C', label: 'carefully' }, { key: 'D', label: 'careless' }],
        correctKey: 'C', correctColor: 'orange', explanationTh: '1) ขยายกริยา reaches • 2) ใช้ Adverb ลงท้าย -ly (สีส้ม) • 3) ตอบ C. carefully',
      },
      {
        id: 'bee-r3-3', number: 3, clue: 'can ____ the books', beforeWord: 'can', beforeNoteTh: 'can = กริยาช่วย → บังคับตามด้วย Verb ช่อง 1 เสมอ!', beforeColor: 'red', afterWord: 'the books', afterNoteTh: 'the books = กรรม (N.) → ข้างหน้าคือกริยาที่กระทำต่อหนังสือ', afterColor: 'blue',
        options: [{ key: 'A', label: 'organize' }, { key: 'B', label: 'organization' }, { key: 'C', label: 'organized' }, { key: 'D', label: 'organizing' }],
        correctKey: 'A', correctColor: 'red', explanationTh: '1) ส่องคำหน้า "can" • 2) หลัง can ต้องใช้ Verb ช่อง 1 (สีแดง) • 3) ตอบ A. organize',
      },
      {
        id: 'bee-r3-4', number: 4, clue: 'a ____ girl', beforeWord: 'a', beforeNoteTh: 'a = คำนำหน้านาม → อยู่หน้าคำนาม girl ตรงกลางคือ Adj.!', beforeColor: 'green', afterWord: 'girl', afterNoteTh: 'girl = คำนาม (N.) → ข้างหน้าต้องเป็น Adjective ขยาย girl!', afterColor: 'blue',
        options: [{ key: 'A', label: 'quietly' }, { key: 'B', label: 'quiet' }, { key: 'C', label: 'quietness' }, { key: 'D', label: 'quieting' }],
        correctKey: 'B', correctColor: 'green', explanationTh: '1) ส่องคำหน้า "a" + คำหลัง "girl (N.)" • 2) หน้าคำนามใช้ Adjective (สีเขียว) • 3) ตอบ B. quiet',
      },
    ] as ClozeItem[],
  },
  helperWords: [...BASE_HELPERS, { word: 'the books', meaningTh: 'หนังสือ' }, { word: 'the library', meaningTh: 'ห้องสมุด' }],
  bossRaidItems: [
    { id: 'bee-b1', number: 1, prompt: 'The quiet girl reads __________ on the soft cushion.', clue: 'reads', options: [{ key: 'A', label: 'peace' }, { key: 'B', label: 'peaceful' }, { key: 'C', label: 'peacefully' }, { key: 'D', label: 'peacefulness' }], correctKey: 'C', correctColor: 'orange', explanationTh: '1) ขยายกริยา reads • 2) ใช้ Adverb (สีส้ม) • 3) ตอบ C. peacefully' },
    { id: 'bee-b2', number: 2, prompt: 'A helpful volunteer can __________ the books neatly.', clue: 'can', options: [{ key: 'A', label: 'organize' }, { key: 'B', label: 'organization' }, { key: 'C', label: 'organized' }, { key: 'D', label: 'organizing' }], correctKey: 'A', correctColor: 'red', explanationTh: '1) คำหน้า: "can" • 2) หลัง can ใช้ Verb V.1 (สีแดง) • 3) ตอบ A. organize' },
    { id: 'bee-b3', number: 3, prompt: 'We smiled at the polite __________ at the front desk.', clue: 'the polite', options: [{ key: 'A', label: 'library' }, { key: 'B', label: 'librarian' }, { key: 'C', label: 'politely' }, { key: 'D', label: 'politeness' }], correctKey: 'B', correctColor: 'blue', explanationTh: '1) คำหน้า: "the polite (Adj.)" • 2) ต้องตามด้วย Noun บุคคล (สีน้ำเงิน) • 3) ตอบ B. librarian' },
    { id: 'bee-b4', number: 4, prompt: 'The student using the laptop was very __________.', clue: 'was very', options: [{ key: 'A', label: 'focus' }, { key: 'B', label: 'focusing' }, { key: 'C', label: 'focused' }, { key: 'D', label: 'focuses' }], correctKey: 'C', correctColor: 'green', explanationTh: '1) คำหน้า: "was very" • 2) หลัง was very ใช้ Adjective (สีเขียว) • 3) ตอบ C. focused' },
  ],
};

// ============================================================================
// 3. บอสครูชล — สวนสาธารณะ (Public Park)
// ============================================================================
export const MISSION_KRU_CHON: ClozeMissionPack = {
  id: 'kru-chon',
  order: 3,
  shortLabelTh: '3. ครูชล (สวนสาธารณะ)',
  badgeTh: 'ด่านที่ 3 • สวนสาธารณะ',
  titleTh: 'ล่าบอสครูชล — Public Park',
  bossName: 'บอสครูชล',
  bossImage: '/images/battle/boss-kru-chon.png',
  defaultSceneId: 'park',
  storyTitleTh: 'บอสครูชลท้าพิชิตสวนสาธารณะ O-NET Writing!',
  storySubtitleTh: 'เคล็ดลับ: ไม่ต้องแปลทุกคำ! แค่จับคำใบ้หน้า-หลังช่องว่าง ก็จัดการบอสครูชลได้อยู่หมัด!',
  colors: {
    blue: {
      ...CLOZE_COLORS.blue,
      examples: ['a healthy woman', 'a kind grandfather', 'a focused artist'],
      vocabPreview: [
        { word: 'puppy', meaningTh: 'ลูกสุนัข' },
        { word: 'volunteer', meaningTh: 'อาสาสมัคร' },
        { word: 'woman', meaningTh: 'ผู้หญิง' },
        { word: 'grandfather', meaningTh: 'คุณตา' },
        { word: 'artist', meaningTh: 'จิตรกร/ศิลปิน' },
        { word: 'boy', meaningTh: 'เด็กชาย' },
      ],
    },
    green: {
      ...CLOZE_COLORS.green,
      examples: ['a healthy woman', 'a careful boy', 'is very gentle'],
      vocabPreview: [
        { word: 'playful', meaningTh: 'ขี้เล่น' },
        { word: 'helpful', meaningTh: 'ชอบช่วยเหลือ' },
        { word: 'healthy', meaningTh: 'สุขภาพดี' },
        { word: 'kind', meaningTh: 'ใจดี' },
        { word: 'focused', meaningTh: 'มีสมาธิ' },
        { word: 'careful', meaningTh: 'ระมัดระวัง' },
      ],
    },
    red: {
      ...CLOZE_COLORS.red,
      examples: ['can paint', 'must ride', 'will feed'],
      vocabPreview: [
        { word: 'runs', meaningTh: 'วิ่ง' },
        { word: 'cleans', meaningTh: 'ทำความสะอาด' },
        { word: 'jogs', meaningTh: 'วิ่งจ็อกกิ้ง' },
        { word: 'feeds', meaningTh: 'ให้อาหาร' },
        { word: 'paints', meaningTh: 'วาดภาพ' },
        { word: 'rides', meaningTh: 'ปั่นจักรยาน' },
      ],
    },
    orange: {
      ...CLOZE_COLORS.orange,
      examples: ['jogs energetically', 'feeds gently', 'rides safely'],
      vocabPreview: [
        { word: 'quickly', meaningTh: 'อย่างรวดเร็ว' },
        { word: 'neatly', meaningTh: 'อย่างเรียบร้อย' },
        { word: 'energetically', meaningTh: 'อย่างกระฉับกระเฉง' },
        { word: 'gently', meaningTh: 'อย่างอ่อนโยน' },
        { word: 'carefully', meaningTh: 'อย่างระมัดระวัง' },
        { word: 'safely', meaningTh: 'อย่างปลอดภัย' },
      ],
    },
  },
  warmupMystery: {
    id: 'ch-wu-1',
    blurredPrefix: '████ ███ ████',
    promptTail: 'was very (1) __________.',
    clue: 'was very',
    options: [
      { key: 'A', label: 'health' },
      { key: 'B', label: 'healthy' },
      { key: 'C', label: 'healthily' },
      { key: 'D', label: 'healthiness' },
    ],
    correctKey: 'B',
    correctColor: 'green',
    explanationTh: '1) คำหน้า: "was very" • 2) หลัง verb to be + very ต้องเป็น Adjective (สีเขียว) • 3) ตอบ B. healthy (สุขภาพดี)',
  },
  thaiEngCrash: [
    {
      id: 'ch-c1',
      broken: 'I see woman healthy.',
      meaningTh: 'ฉันเห็นผู้หญิงสุขภาพดี',
      wrongHintTh: 'วางลำดับคำผิด! Adjective (healthy) ต้องอยู่หน้า Noun (woman)',
      fixedTokens: [{ text: 'I see a' }, { text: 'healthy', color: 'green' }, { text: 'woman', color: 'blue' }, { text: '.' }],
      noteTh: 'ภาษาอังกฤษวาง Adjective (เขียว) หน้า Noun (น้ำเงิน) → a healthy woman',
    },
    {
      id: 'ch-c2',
      broken: 'Grandfather feeds gentle.',
      meaningTh: 'คุณตาให้อาหารนกอย่างอ่อนโยน',
      wrongHintTh: 'gentle เป็น Adjective ขยายกริยา feeds ไม่ได้ ต้องเปลี่ยนเป็น Adverb!',
      fixedTokens: [{ text: 'Grandfather' }, { text: 'feeds', color: 'red' }, { text: 'gently', color: 'orange' }, { text: '.' }],
      noteTh: 'ขยายกริยา feeds ใช้ Adverb ลงท้าย -ly (ส้ม) → gently',
    },
    {
      id: 'ch-c3',
      broken: 'He is a safety rider.',
      meaningTh: 'เขาเป็นนักปั่นที่ปลอดภัย',
      wrongHintTh: 'safety เป็นคำนาม (ความปลอดภัย) ขยาย rider ไม่ได้!',
      fixedTokens: [{ text: 'He is a' }, { text: 'safe', color: 'green' }, { text: 'rider', color: 'blue' }, { text: '.' }],
      noteTh: 'หน้าคำนาม rider ต้องใช้ Adjective (เขียว) → safe rider',
    },
  ],
  flashcards: [
    { id: 'ch-fc1', clueText: 'can ____', targetColor: 'red', answerExample: 'can paint (V.1)' },
    { id: 'ch-fc2', clueText: 'a ____ artist', targetColor: 'green', answerExample: 'a focused artist (Adj.)' },
    { id: 'ch-fc3', clueText: 'feeds ____', targetColor: 'orange', answerExample: 'feeds gently (Adv.)' },
    { id: 'ch-fc4', clueText: 'a healthy ____', targetColor: 'blue', answerExample: 'a healthy woman (N.)' },
    { id: 'ch-fc5', clueText: 'rides ____', targetColor: 'orange', answerExample: 'rides safely (Adv.)' },
    { id: 'ch-fc6', clueText: 'must ____', targetColor: 'red', answerExample: 'must clean (V.1)' },
  ],
  practiceRound1: [
    { id: 'ch-r1-1', number: 1, prompt: 'The artist can __________.', clue: 'can', correctColor: 'red', exampleWord: 'paint / draw / work', explanationTh: 'หลัง can ต้องตามด้วย Verb ช่อง 1 (สีแดง) เสมอ!' },
    { id: 'ch-r1-2', number: 2, prompt: 'A __________ woman.', clue: 'A ____ woman', correctColor: 'green', exampleWord: 'healthy / kind / careful', explanationTh: 'อยู่หน้าคำนาม woman ต้องใช้ Adjective (สีเขียว)!' },
    { id: 'ch-r1-3', number: 3, prompt: 'The kind grandfather feeds the birds __________.', clue: 'feeds', correctColor: 'orange', exampleWord: 'gently / happily / carefully', explanationTh: 'ขยายกริยา feeds (ให้อาหารอย่างไร?) ต้องใช้ Adverb (สีส้ม)!' },
    { id: 'ch-r1-4', number: 4, prompt: 'We watched a focused __________ by the pond.', clue: 'a focused', correctColor: 'blue', exampleWord: 'artist / boy / volunteer', explanationTh: 'หลัง a focused (Adj.) ต้องตามด้วย Noun (สีน้ำเงิน)!' },
    { id: 'ch-r1-5', number: 5, prompt: 'Every cyclist should __________ safely.', clue: 'should', correctColor: 'red', exampleWord: 'ride / stop / look', explanationTh: 'หลัง should ต้องใช้ Verb ช่อง 1 (สีแดง)!' },
  ],
  practiceRound2Sets: [
    {
      id: 'ch-wf1',
      title: 'Set 1: gentle / gently / gentleness',
      words: [
        { word: 'gentle', color: 'green' },
        { word: 'gently', color: 'orange' },
        { word: 'gentleness', color: 'blue' },
      ],
      blanks: [
        { id: 'ch-r2-1a', label: '(a)', prompt: 'Grandfather feeds the pigeons _______.', clue: 'feeds', correctWord: 'gently', correctColor: 'orange', explanationTh: 'ขยายกริยา feeds ใช้ Adverb (ส้ม) → gently' },
        { id: 'ch-r2-1b', label: '(b)', prompt: 'He has a very _______ voice.', clue: 'a very ____ voice', correctWord: 'gentle', correctColor: 'green', explanationTh: 'อยู่หน้าคำนาม voice ใช้ Adjective (เขียว) → gentle' },
        { id: 'ch-r2-1c', label: '(c)', prompt: 'Birds love his _______.', clue: 'his', correctWord: 'gentleness', correctColor: 'blue', explanationTh: 'หลัง his ต้องเป็น Noun (น้ำเงิน) → gentleness' },
      ],
    },
    {
      id: 'ch-wf2',
      title: 'Set 2: health / healthy / healthily',
      words: [
        { word: 'health', color: 'blue' },
        { word: 'healthy', color: 'green' },
        { word: 'healthily', color: 'orange' },
      ],
      blanks: [
        { id: 'ch-r2-2a', label: '(a)', prompt: 'Jogging in the park keeps us _______.', clue: 'keeps us', correctWord: 'healthy', correctColor: 'green', explanationTh: 'โครงสร้าง keep + กรรม + Adjective (เขียว) → healthy' },
        { id: 'ch-r2-2b', label: '(b)', prompt: 'She eats and lives _______.', clue: 'lives', correctWord: 'healthily', correctColor: 'orange', explanationTh: 'ขยายกริยา lives ใช้ Adverb (ส้ม) → healthily' },
        { id: 'ch-r2-2c', label: '(c)', prompt: 'Exercise is good for your _______.', clue: 'your', correctWord: 'health', correctColor: 'blue', explanationTh: 'หลัง your ต้องเป็น Noun (น้ำเงิน) → health' },
      ],
    },
  ],
  practiceRound3Passage: {
    title: 'A Sunny Morning in the Public Park',
    segments: [
      'Every Sunday morning, many people relax in the public park. On the jogging path, ',
      { role: 'before', blankNumber: 1, text: 'a' },
      ' ',
      { blankNumber: 1 },
      ' ',
      { role: 'after', blankNumber: 1, text: 'woman' },
      ' jogs energetically with her headphones on. Near the bench, a kind grandfather feeds ',
      { role: 'before', blankNumber: 2, text: 'pigeons' },
      ' ',
      { blankNumber: 2 },
      ' ',
      { role: 'after', blankNumber: 2, text: 'from' },
      ' a paper bag. Next to the pond, a ',
      { role: 'before', blankNumber: 3, text: 'focused' },
      ' ',
      { blankNumber: 3 },
      ' ',
      { role: 'after', blankNumber: 3, text: 'paints' },
      ' the landscape, while a careful boy wears a helmet so he ',
      { role: 'before', blankNumber: 4, text: 'can' },
      ' ',
      { blankNumber: 4 },
      ' ',
      { role: 'after', blankNumber: 4, text: 'safely' },
      ' on the bike lane.',
    ],
    items: [
      {
        id: 'ch-r3-1', number: 1, clue: 'a ____ woman', beforeWord: 'a', beforeNoteTh: 'a = คำนำหน้านาม → อยู่หน้า woman ตรงกลางต้องเป็น Adj.!', beforeColor: 'green', afterWord: 'woman', afterNoteTh: 'woman = คำนาม (N.) → คำข้างหน้าต้องเป็น Adjective!', afterColor: 'blue',
        options: [{ key: 'A', label: 'health' }, { key: 'B', label: 'healthy' }, { key: 'C', label: 'healthily' }, { key: 'D', label: 'healthiness' }],
        correctKey: 'B', correctColor: 'green', explanationTh: '1) ส่องคำหน้า "a" + คำหลัง "woman (N.)" • 2) หน้าคำนามใช้ Adjective (สีเขียว) • 3) ตอบ B. healthy',
      },
      {
        id: 'ch-r3-2', number: 2, clue: 'feeds pigeons ____ from', beforeWord: 'pigeons', beforeNoteTh: 'feeds pigeons = กริยา + กรรมครบแล้ว → คำขยายบอกว่าให้อาหารอย่างไร ใช้ Adv.!', beforeColor: 'red', afterWord: 'from', afterNoteTh: 'from = บุพบท → จบกริยาแล้ว ใช้ Adv. ขยาย!', afterColor: 'orange',
        options: [{ key: 'A', label: 'gentle' }, { key: 'B', label: 'gentleness' }, { key: 'C', label: 'gently' }, { key: 'D', label: 'gentler' }],
        correctKey: 'C', correctColor: 'orange', explanationTh: '1) ขยายกริยา feeds • 2) ใช้ Adverb ลงท้าย -ly (สีส้ม) • 3) ตอบ C. gently',
      },
      {
        id: 'ch-r3-3', number: 3, clue: 'a focused ____ paints', beforeWord: 'focused', beforeNoteTh: 'focused = Adj. (เขียว) → ต้องตามด้วยคำนาม!', beforeColor: 'green', afterWord: 'paints', afterNoteTh: 'paints = กริยา (วาดภาพ) → ข้างหน้าคือประธานที่เป็นคนวาด (N.)!', afterColor: 'red',
        options: [{ key: 'A', label: 'artist' }, { key: 'B', label: 'artistic' }, { key: 'C', label: 'artistically' }, { key: 'D', label: 'painted' }],
        correctKey: 'A', correctColor: 'blue', explanationTh: '1) ส่องคำหน้า "focused (Adj.)" + คำหลัง "paints" • 2) ตำแหน่งประธานต้องเป็น Noun (สีน้ำเงิน) • 3) ตอบ A. artist',
      },
      {
        id: 'ch-r3-4', number: 4, clue: 'can ____ safely', beforeWord: 'can', beforeNoteTh: 'can = กริยาช่วย → บังคับตามด้วย Verb ช่อง 1 เสมอ!', beforeColor: 'red', afterWord: 'safely', afterNoteTh: 'safely = Adverb (ส้ม) → ขยายคำกริยาข้างหน้า!', afterColor: 'orange',
        options: [{ key: 'A', label: 'ride' }, { key: 'B', label: 'rider' }, { key: 'C', label: 'riding' }, { key: 'D', label: 'rode' }],
        correctKey: 'A', correctColor: 'red', explanationTh: '1) ส่องคำหน้า "can" + คำหลัง "safely" • 2) หลัง can ใช้ Verb ช่อง 1 (สีแดง) • 3) ตอบ A. ride',
      },
    ] as ClozeItem[],
  },
  helperWords: [...BASE_HELPERS, { word: 'the park', meaningTh: 'สวนสาธารณะ' }, { word: 'a bike', meaningTh: 'จักรยาน' }],
  bossRaidItems: [
    { id: 'ch-b1', number: 1, prompt: 'The kind grandfather feeds the pigeons __________.', clue: 'feeds', options: [{ key: 'A', label: 'gentle' }, { key: 'B', label: 'gently' }, { key: 'C', label: 'gentleness' }, { key: 'D', label: 'gentler' }], correctKey: 'B', correctColor: 'orange', explanationTh: '1) ขยายกริยา feeds • 2) ใช้ Adverb (สีส้ม) • 3) ตอบ B. gently' },
    { id: 'ch-b2', number: 2, prompt: 'Wear a helmet so you can __________ safely in the park.', clue: 'can', options: [{ key: 'A', label: 'ride' }, { key: 'B', label: 'rider' }, { key: 'C', label: 'riding' }, { key: 'D', label: 'rode' }], correctKey: 'A', correctColor: 'red', explanationTh: '1) คำหน้า: "can" • 2) หลัง can ใช้ Verb V.1 (สีแดง) • 3) ตอบ A. ride' },
    { id: 'ch-b3', number: 3, prompt: 'A focused __________ painted the beautiful lotus pond.', clue: 'A focused', options: [{ key: 'A', label: 'artistic' }, { key: 'B', label: 'artistically' }, { key: 'C', label: 'artist' }, { key: 'D', label: 'paint' }], correctKey: 'C', correctColor: 'blue', explanationTh: '1) คำหน้า: "A focused (Adj.)" • 2) ต้องตามด้วย Noun บุคคล (สีน้ำเงิน) • 3) ตอบ C. artist' },
    { id: 'ch-b4', number: 4, prompt: 'The woman who jogs every morning is very __________.', clue: 'is very', options: [{ key: 'A', label: 'health' }, { key: 'B', label: 'healthy' }, { key: 'C', label: 'healthily' }, { key: 'D', label: 'healthiness' }], correctKey: 'B', correctColor: 'green', explanationTh: '1) คำหน้า: "is very" • 2) หลัง is very ใช้ Adjective (สีเขียว) • 3) ตอบ B. healthy' },
  ],
};

// ============================================================================
// 4. บอสครูจิน — ตลาดสด / ตลาดนัด (Local Market)
// ============================================================================
export const MISSION_KRU_JIN: ClozeMissionPack = {
  id: 'kru-jin',
  order: 4,
  shortLabelTh: '4. ครูจิน (ตลาดนัด)',
  badgeTh: 'ด่านที่ 4 • ตลาดนัด',
  titleTh: 'ล่าบอสครูจิน — Local Market',
  bossName: 'บอสครูจิน',
  bossImage: '/images/battle/boss-kru-jin.png',
  defaultSceneId: 'market',
  storyTitleTh: 'บอสครูจินท้าประลองตลาดนัด O-NET Writing!',
  storySubtitleTh: 'ด่านรองสุดท้ายก่อนเจอบอสครูเต้! ส่องคำหน้า-หลังช่องว่างให้ไว แล้วปราบบอสครูจิน!',
  colors: {
    blue: {
      ...CLOZE_COLORS.blue,
      examples: ['a friendly vendor', 'a busy chef', 'a careful shopper'],
      vocabPreview: [
        { word: 'student', meaningTh: 'นักเรียน' },
        { word: 'vendor', meaningTh: 'แม่ค้า/คนขาย' },
        { word: 'girl', meaningTh: 'เด็กหญิง' },
        { word: 'chef', meaningTh: 'พ่อครัว' },
        { word: 'rider', meaningTh: 'คนขี่รถ' },
        { word: 'cat', meaningTh: 'แมว' },
      ],
    },
    green: {
      ...CLOZE_COLORS.green,
      examples: ['a hungry student', 'a friendly vendor', 'is very busy'],
      vocabPreview: [
        { word: 'hungry', meaningTh: 'หิว' },
        { word: 'friendly', meaningTh: 'เป็นมิตร (ลงท้าย -ly แต่เป็น Adj.!)' },
        { word: 'helpful', meaningTh: 'ชอบช่วยเหลือ' },
        { word: 'busy', meaningTh: 'ยุ่ง' },
        { word: 'careful', meaningTh: 'ระมัดระวัง' },
        { word: 'cute', meaningTh: 'น่ารัก' },
      ],
    },
    red: {
      ...CLOZE_COLORS.red,
      examples: ['can cook', 'must drive', 'will choose'],
      vocabPreview: [
        { word: 'eats', meaningTh: 'กิน' },
        { word: 'weighs', meaningTh: 'ชั่งน้ำหนัก' },
        { word: 'walks', meaningTh: 'เดิน' },
        { word: 'cooks', meaningTh: 'ทำอาหาร' },
        { word: 'drives', meaningTh: 'ขับขี่' },
        { word: 'sits', meaningTh: 'นั่ง' },
      ],
    },
    orange: {
      ...CLOZE_COLORS.orange,
      examples: ['cooks skillfully', 'drives slowly', 'chooses wisely'],
      vocabPreview: [
        { word: 'happily', meaningTh: 'อย่างมีความสุข' },
        { word: 'carefully', meaningTh: 'อย่างระมัดระวัง' },
        { word: 'gently', meaningTh: 'อย่างนุ่มนวล' },
        { word: 'skillfully', meaningTh: 'อย่างชำนาญ' },
        { word: 'slowly', meaningTh: 'อย่างช้า ๆ' },
        { word: 'quietly', meaningTh: 'อย่างเงียบ ๆ' },
      ],
    },
  },
  warmupMystery: {
    id: 'jin-wu-1',
    blurredPrefix: '████ ███ ████',
    promptTail: 'was very (1) __________.',
    clue: 'was very',
    options: [
      { key: 'A', label: 'friend' },
      { key: 'B', label: 'friendly' },
      { key: 'C', label: 'friendship' },
      { key: 'D', label: 'friends' },
    ],
    correctKey: 'B',
    correctColor: 'green',
    explanationTh: '1) คำหน้า: "was very" • 2) ระวังคำหลอก O-NET! friendly ลงท้าย -ly แต่เป็น Adjective (สีเขียว) • 3) ตอบ B. friendly (เป็นมิตร)',
  },
  thaiEngCrash: [
    {
      id: 'jin-c1',
      broken: 'I see chef busy.',
      meaningTh: 'ฉันเห็นพ่อครัวที่ยุ่งมาก',
      wrongHintTh: 'วางลำดับคำผิด! Adjective (busy) ต้องอยู่หน้า Noun (chef)',
      fixedTokens: [{ text: 'I see a' }, { text: 'busy', color: 'green' }, { text: 'chef', color: 'blue' }, { text: '.' }],
      noteTh: 'ภาษาอังกฤษวาง Adjective (เขียว) หน้า Noun (น้ำเงิน) → a busy chef',
    },
    {
      id: 'jin-c2',
      broken: 'He cooks skill.',
      meaningTh: 'เขาทำอาหารอย่างชำนาญ',
      wrongHintTh: 'skill เป็นคำนาม (ทักษะ) นำมาขยายกริยา cooks ไม่ได้!',
      fixedTokens: [{ text: 'He' }, { text: 'cooks', color: 'red' }, { text: 'skillfully', color: 'orange' }, { text: '.' }],
      noteTh: 'ขยายกริยา cooks ต้องใช้ Adverb ลงท้าย -ly (ส้ม) → skillfully',
    },
    {
      id: 'jin-c3',
      broken: 'She is a hunger student.',
      meaningTh: 'เธอเป็นนักเรียนที่หิว',
      wrongHintTh: 'hunger เป็นคำนาม (ความหิว) ขยาย student ไม่ได้!',
      fixedTokens: [{ text: 'She is a' }, { text: 'hungry', color: 'green' }, { text: 'student', color: 'blue' }, { text: '.' }],
      noteTh: 'หน้าคำนาม student ต้องใช้ Adjective (เขียว) → hungry student',
    },
  ],
  flashcards: [
    { id: 'jin-fc1', clueText: 'can ____', targetColor: 'red', answerExample: 'can cook (V.1)' },
    { id: 'jin-fc2', clueText: 'a ____ vendor', targetColor: 'green', answerExample: 'a friendly vendor (Adj.)' },
    { id: 'jin-fc3', clueText: 'drives ____', targetColor: 'orange', answerExample: 'drives slowly (Adv.)' },
    { id: 'jin-fc4', clueText: 'a busy ____', targetColor: 'blue', answerExample: 'a busy chef (N.)' },
    { id: 'jin-fc5', clueText: 'cooks ____', targetColor: 'orange', answerExample: 'cooks skillfully (Adv.)' },
    { id: 'jin-fc6', clueText: 'must ____', targetColor: 'red', answerExample: 'must drive (V.1)' },
  ],
  practiceRound1: [
    { id: 'jin-r1-1', number: 1, prompt: 'The busy chef can __________.', clue: 'can', correctColor: 'red', exampleWord: 'cook / grill / serve', explanationTh: 'หลัง can ต้องตามด้วย Verb ช่อง 1 (สีแดง) เสมอ!' },
    { id: 'jin-r1-2', number: 2, prompt: 'A __________ vendor.', clue: 'A ____ vendor', correctColor: 'green', exampleWord: 'friendly / busy / careful', explanationTh: 'อยู่หน้าคำนาม vendor ต้องใช้ Adjective (สีเขียว)!' },
    { id: 'jin-r1-3', number: 3, prompt: 'The careful rider drives __________.', clue: 'drives', correctColor: 'orange', exampleWord: 'slowly / carefully / safely', explanationTh: 'ขยายกริยา drives (ขับอย่างไร?) ต้องใช้ Adverb (สีส้ม)!' },
    { id: 'jin-r1-4', number: 4, prompt: 'We bought sweet mangoes from a friendly __________.', clue: 'a friendly', correctColor: 'blue', exampleWord: 'vendor / chef / shopper', explanationTh: 'หลัง a friendly (Adj.) ต้องตามด้วย Noun (สีน้ำเงิน)!' },
    { id: 'jin-r1-5', number: 5, prompt: 'Shoppers should __________ fresh vegetables.', clue: 'should', correctColor: 'red', exampleWord: 'choose / buy / wash', explanationTh: 'หลัง should ต้องใช้ Verb ช่อง 1 (สีแดง)!' },
  ],
  practiceRound2Sets: [
    {
      id: 'jin-wf1',
      title: 'Set 1: skill / skillful / skillfully',
      words: [
        { word: 'skill', color: 'blue' },
        { word: 'skillful', color: 'green' },
        { word: 'skillfully', color: 'orange' },
      ],
      blanks: [
        { id: 'jin-r2-1a', label: '(a)', prompt: 'The busy chef grills meat _______.', clue: 'grills', correctWord: 'skillfully', correctColor: 'orange', explanationTh: 'ขยายกริยา grills ใช้ Adverb (ส้ม) → skillfully' },
        { id: 'jin-r2-1b', label: '(b)', prompt: 'He is a very _______ chef.', clue: 'a very ____ chef', correctWord: 'skillful', correctColor: 'green', explanationTh: 'อยู่หน้าคำนาม chef ใช้ Adjective (เขียว) → skillful' },
        { id: 'jin-r2-1c', label: '(c)', prompt: 'Cooking requires patience and _______.', clue: 'patience and', correctWord: 'skill', correctColor: 'blue', explanationTh: 'เชื่อมด้วย and กับ patience (N.) จึงต้องเป็น Noun (น้ำเงิน) → skill' },
      ],
    },
    {
      id: 'jin-wf2',
      title: 'Set 2: wise / wisely / wisdom',
      words: [
        { word: 'wise', color: 'green' },
        { word: 'wisely', color: 'orange' },
        { word: 'wisdom', color: 'blue' },
      ],
      blanks: [
        { id: 'jin-r2-2a', label: '(a)', prompt: 'The careful shopper chooses vegetables _______.', clue: 'chooses', correctWord: 'wisely', correctColor: 'orange', explanationTh: 'ขยายกริยา chooses ใช้ Adverb (ส้ม) → wisely' },
        { id: 'jin-r2-2b', label: '(b)', prompt: 'Buying fresh food is a _______ choice.', clue: 'a ____ choice', correctWord: 'wise', correctColor: 'green', explanationTh: 'อยู่หน้าคำนาม choice ใช้ Adjective (เขียว) → wise' },
        { id: 'jin-r2-2c', label: '(c)', prompt: 'Grandmother shared her _______ with us.', clue: 'her', correctWord: 'wisdom', correctColor: 'blue', explanationTh: 'หลัง her ต้องเป็น Noun (น้ำเงิน) → wisdom' },
      ],
    },
  ],
  practiceRound3Passage: {
    title: 'An Evening at the Local Market',
    segments: [
      'After school, the local market is full of delicious smells. At the fruit stall, a ',
      { role: 'before', blankNumber: 1, text: 'friendly' },
      ' ',
      { blankNumber: 1 },
      ' ',
      { role: 'after', blankNumber: 1, text: 'weighs' },
      ' sweet yellow mangoes carefully. Nearby, a busy chef grills ',
      { role: 'before', blankNumber: 2, text: 'meatballs' },
      ' ',
      { blankNumber: 2 },
      ' ',
      { role: 'after', blankNumber: 2, text: 'over' },
      ' hot charcoal while a cute cat sits quietly on a wooden stool. Because the lane is crowded, every rider ',
      { role: 'before', blankNumber: 3, text: 'must' },
      ' ',
      { blankNumber: 3 },
      ' ',
      { role: 'after', blankNumber: 3, text: 'slowly' },
      '. Next to the vegetable stand, ',
      { role: 'before', blankNumber: 4, text: 'a' },
      ' ',
      { blankNumber: 4 },
      ' ',
      { role: 'after', blankNumber: 4, text: 'student' },
      ' eats grilled snacks happily.',
    ],
    items: [
      {
        id: 'jin-r3-1', number: 1, clue: 'a friendly ____ weighs', beforeWord: 'friendly', beforeNoteTh: 'a friendly = คำนำหน้า + Adj. (เขียว) → ต้องตามด้วยคำนาม!', beforeColor: 'green', afterWord: 'weighs', afterNoteTh: 'weighs = กริยา (ชั่งน้ำหนัก) → ข้างหน้าคือประธาน (N.)!', afterColor: 'red',
        options: [{ key: 'A', label: 'vendor' }, { key: 'B', label: 'friendship' }, { key: 'C', label: 'weighing' }, { key: 'D', label: 'carefully' }],
        correctKey: 'A', correctColor: 'blue', explanationTh: '1) ส่องคำหน้า "a friendly (Adj.)" + คำหลัง "weighs" • 2) ตำแหน่งประธานบุคคลต้องเป็น Noun (สีน้ำเงิน) • 3) ตอบ A. vendor',
      },
      {
        id: 'jin-r3-2', number: 2, clue: 'grills meatballs ____ over', beforeWord: 'meatballs', beforeNoteTh: 'grills meatballs = กริยา + กรรมครบแล้ว → คำขยายบอกว่าปิ้งอย่างไร ใช้ Adv.!', beforeColor: 'red', afterWord: 'over', afterNoteTh: 'over = บุพบท → จบส่วนกริยาแล้ว ใช้ Adv. ขยาย!', afterColor: 'orange',
        options: [{ key: 'A', label: 'skill' }, { key: 'B', label: 'skillful' }, { key: 'C', label: 'skillfully' }, { key: 'D', label: 'skills' }],
        correctKey: 'C', correctColor: 'orange', explanationTh: '1) ขยายกริยา grills • 2) ใช้ Adverb ลงท้าย -ly (สีส้ม) • 3) ตอบ C. skillfully',
      },
      {
        id: 'jin-r3-3', number: 3, clue: 'must ____ slowly', beforeWord: 'must', beforeNoteTh: 'must = กริยาช่วย → บังคับตามด้วย Verb ช่อง 1 เสมอ!', beforeColor: 'red', afterWord: 'slowly', afterNoteTh: 'slowly = Adverb (ส้ม) → ขยายคำกริยาข้างหน้า!', afterColor: 'orange',
        options: [{ key: 'A', label: 'drive' }, { key: 'B', label: 'driver' }, { key: 'C', label: 'driving' }, { key: 'D', label: 'drove' }],
        correctKey: 'A', correctColor: 'red', explanationTh: '1) ส่องคำหน้า "must" + คำหลัง "slowly" • 2) หลัง must ใช้ Verb ช่อง 1 (สีแดง) • 3) ตอบ A. drive',
      },
      {
        id: 'jin-r3-4', number: 4, clue: 'a ____ student', beforeWord: 'a', beforeNoteTh: 'a = คำนำหน้านาม → อยู่หน้า student ตรงกลางคือ Adj.!', beforeColor: 'green', afterWord: 'student', afterNoteTh: 'student = คำนาม (N.) → คำข้างหน้าต้องเป็น Adjective!', afterColor: 'blue',
        options: [{ key: 'A', label: 'hunger' }, { key: 'B', label: 'hungry' }, { key: 'C', label: 'hungrily' }, { key: 'D', label: 'hungers' }],
        correctKey: 'B', correctColor: 'green', explanationTh: '1) ส่องคำหน้า "a" + คำหลัง "student (N.)" • 2) หน้าคำนามใช้ Adjective (สีเขียว) • 3) ตอบ B. hungry',
      },
    ] as ClozeItem[],
  },
  helperWords: [...BASE_HELPERS, { word: 'the market', meaningTh: 'ตลาดนัด' }, { word: 'mangoes', meaningTh: 'มะม่วง' }],
  bossRaidItems: [
    { id: 'jin-b1', number: 1, prompt: 'The busy chef cooks grilled meatballs __________.', clue: 'cooks', options: [{ key: 'A', label: 'skill' }, { key: 'B', label: 'skillful' }, { key: 'C', label: 'skillfully' }, { key: 'D', label: 'skills' }], correctKey: 'C', correctColor: 'orange', explanationTh: '1) ขยายกริยา cooks • 2) ใช้ Adverb (สีส้ม) • 3) ตอบ C. skillfully' },
    { id: 'jin-b2', number: 2, prompt: 'Every motorcycle rider must __________ slowly in the market.', clue: 'must', options: [{ key: 'A', label: 'drive' }, { key: 'B', label: 'driver' }, { key: 'C', label: 'driving' }, { key: 'D', label: 'drove' }], correctKey: 'A', correctColor: 'red', explanationTh: '1) คำหน้า: "must" • 2) หลัง must ใช้ Verb V.1 (สีแดง) • 3) ตอบ A. drive' },
    { id: 'jin-b3', number: 3, prompt: 'A friendly __________ weighed fresh mangoes for us.', clue: 'A friendly', options: [{ key: 'A', label: 'friendship' }, { key: 'B', label: 'vendor' }, { key: 'C', label: 'weigh' }, { key: 'D', label: 'slowly' }], correctKey: 'B', correctColor: 'blue', explanationTh: '1) คำหน้า: "A friendly (Adj.)" • 2) ต้องตามด้วย Noun บุคคล (สีน้ำเงิน) • 3) ตอบ B. vendor' },
    { id: 'jin-b4', number: 4, prompt: 'The student holding grilled meatballs was very __________.', clue: 'was very', options: [{ key: 'A', label: 'hunger' }, { key: 'B', label: 'hungry' }, { key: 'C', label: 'hungrily' }, { key: 'D', label: 'hungers' }], correctKey: 'B', correctColor: 'green', explanationTh: '1) คำหน้า: "was very" • 2) หลัง was very ใช้ Adjective (สีเขียว) • 3) ตอบ B. hungry' },
  ],
};

// ============================================================================
// 5. 👑 บอสครูเต้ (ด่านจริง คศ.2) — โรงอาหาร/ลานโรงเรียน (100% Preserved)
// ============================================================================
export const MISSION_KRU_TAE: ClozeMissionPack = {
  id: 'kru-tae',
  order: 5,
  shortLabelTh: '👑 5. ครูเต้ (คศ.2)',
  badgeTh: '👑 ด่านจริง (คศ.2)',
  titleTh: 'ล่าบอสครูเต้ — O-NET Writing',
  bossName: BOSS_STORY_INTRO.bossName,
  bossImage: BOSS_IMAGE_SRC,
  defaultSceneId: 'canteen',
  storyTitleTh: BOSS_STORY_INTRO.titleTh,
  storySubtitleTh: BOSS_STORY_INTRO.subtitleTh,
  colors: CLOZE_COLORS,
  warmupMystery: WARMUP_MYSTERY_BOX,
  thaiEngCrash: THAI_ENG_CRASH_ITEMS,
  flashcards: PRESENTATION_FLASHCARDS,
  practiceRound1: PRACTICE_ROUND_1,
  practiceRound2Sets: PRACTICE_ROUND_2_SETS,
  practiceRound3Passage: PRACTICE_ROUND_3_PASSAGE,
  helperWords: [...BASE_HELPERS, { word: 'the yard', meaningTh: 'สนามโรงเรียน' }, { word: 'the school', meaningTh: 'โรงเรียน' }],
  bossRaidItems: BOSS_RAID_ITEMS,
};

export const ALL_CLOZE_MISSIONS: readonly ClozeMissionPack[] = [
  MISSION_KRU_JAMES,
  MISSION_KRU_BEE,
  MISSION_KRU_CHON,
  MISSION_KRU_JIN,
  MISSION_KRU_TAE,
];

export const CLOZE_MISSIONS: Record<ClozeMissionId, ClozeMissionPack> = {
  'kru-james': MISSION_KRU_JAMES,
  'kru-bee': MISSION_KRU_BEE,
  'kru-chon': MISSION_KRU_CHON,
  'kru-jin': MISSION_KRU_JIN,
  'kru-tae': MISSION_KRU_TAE,
};

export function getClozeMission(id?: ClozeMissionId): ClozeMissionPack {
  return (id && CLOZE_MISSIONS[id]) || MISSION_KRU_TAE;
}
