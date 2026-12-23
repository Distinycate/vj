import type { ChoiceKey, ClozeColor } from './clozeDetectiveData.ts';

export interface HomeworkClozeItem {
  id: string;
  number: number;
  before: string;
  after: string;
  choices: Record<ChoiceKey, string>;
  correctKey: ChoiceKey;
  correctColor: ClozeColor;
  clueEn: string;
  explanationTh: string;
}

/**
 * Part 1 — Boss Rematch (Self-Paced O-NET Style Cloze Quiz)
 * Uses exact 4-color POS rules and recycled school vocabulary.
 */
export const HOMEWORK_CLOZE_ITEMS: readonly HomeworkClozeItem[] = [
  {
    id: 'hw-1',
    number: 1,
    before: 'Our class met a very',
    after: 'volunteer at the school garden.',
    choices: {
      A: 'help',
      B: 'helpful',
      C: 'helpfully',
      D: 'helped',
    },
    correctKey: 'B',
    correctColor: 'green',
    clueEn: 'very _____ volunteer (Noun)',
    explanationTh:
      'ช่องว่างอยู่หลังคำว่า very และหน้าคำนาม volunteer (Blue N.) จึงต้องใช้ Adjective (Green) เพื่อขยายคำนาม คือ helpful',
  },
  {
    id: 'hw-2',
    number: 2,
    before: 'Every morning, the focused student reads',
    after: 'in the school library.',
    choices: {
      A: 'quiet',
      B: 'quietness',
      C: 'quietly',
      D: 'quieter',
    },
    correctKey: 'C',
    correctColor: 'orange',
    clueEn: 'reads (Verb) _____',
    explanationTh:
      'ช่องว่างอยู่หลังคำกริยา reads (Red V.) เพื่อบอกอาการ/ลีลาในการอ่าน จึงต้องใช้ Adverb (Orange) ที่ลงท้าย -ly คือ quietly',
  },
  {
    id: 'hw-3',
    number: 3,
    before: 'A kind teacher can',
    after: 'new students through the project steps.',
    choices: {
      A: 'guide',
      B: 'guidance',
      C: 'guided',
      D: 'guiding',
    },
    correctKey: 'A',
    correctColor: 'red',
    clueEn: 'can _____ (Modal + V.1)',
    explanationTh:
      'หลัง Modal verb คำว่า can ต้องตามด้วย Verb ช่อง 1 ไม่เติม -s/-ed/-ing (Red V.) คือ guide',
  },
  {
    id: 'hw-4',
    number: 4,
    before: 'We cheered for our new',
    after: 'during the school sports day.',
    choices: {
      A: 'classmate',
      B: 'playful',
      C: 'happily',
      D: 'runs',
    },
    correctKey: 'A',
    correctColor: 'blue',
    clueEn: 'our new (Adj.) _____',
    explanationTh:
      'หลัง our new (คำคุณศัพท์ขยาย) ต้องตามด้วย Noun (Blue N.) ที่เป็นคน/สิ่งของ คือ classmate',
  },
  {
    id: 'hw-5',
    number: 5,
    before: 'The volunteers worked together and swept the canteen',
    after: '.',
    choices: {
      A: 'neat',
      B: 'neatness',
      C: 'neater',
      D: 'neatly',
    },
    correctKey: 'D',
    correctColor: 'orange',
    clueEn: 'swept the canteen _____',
    explanationTh:
      'ต้องการขยายคำกริยา swept ว่ากวาดอย่างไร จึงใช้ Adverb (Orange) คือ neatly (อย่างเรียบร้อย)',
  },
  {
    id: 'hw-6',
    number: 6,
    before: 'The cute puppy was very',
    after: 'when it played with the ball.',
    choices: {
      A: 'play',
      B: 'playfully',
      C: 'playful',
      D: 'played',
    },
    correctKey: 'C',
    correctColor: 'green',
    clueEn: 'was very _____',
    explanationTh:
      'หลัง was very (Linking verb + very) ต้องตามด้วย Adjective (Green Adj.) เพื่อบอกลักษณะของ puppy คือ playful',
  },
];
