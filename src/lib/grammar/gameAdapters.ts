import { getAllKbLessons, getAllSharedQuestions } from '../../data/grammar/kb/index.ts';
import type {
  GrammarCurriculumId,
  GrammarGameType,
  GrammarLesson,
  GrammarQuestion,
} from './types.ts';

export interface GameMetadata {
  id: GrammarGameType;
  titleEn: string;
  titleTh: string;
  targetGradesTh: string;
  descriptionTh: string;
  accentColor: string;
  curriculumFocus: GrammarCurriculumId | 'both';
}

export const GRAMMAR_GAMES_CATALOG: GameMetadata[] = [
  {
    id: 'word-class-hunter',
    titleEn: 'Word Class Hunter',
    titleTh: 'นักล่าชนิดคำ',
    targetGradesTh: 'ม.1–6',
    descriptionTh: 'เลือกคำในประโยคและจำแนกชนิดคำตามบริบทจริง พร้อมคำอธิบายเหตุผล',
    accentColor: 'blue',
    curriculumFocus: 'both',
  },
  {
    id: 'sentence-builder',
    titleEn: 'Sentence Builder',
    titleTh: 'นักสร้างประโยค',
    targetGradesTh: 'ม.1–3',
    descriptionTh: 'เรียงคำและกลุ่มคำเป็นประโยคที่ถูกต้องตามโครงสร้าง รองรับหลายคำตอบที่ถูกหลัก',
    accentColor: 'emerald',
    curriculumFocus: 'foundation',
  },
  {
    id: 'phrase-puzzle',
    titleEn: 'Phrase Puzzle',
    titleTh: 'ต่อจิ๊กซอว์วลี',
    targetGradesTh: 'ม.2–6',
    descriptionTh: 'จัดกลุ่มคำเป็น NP / VP / PP / AdjP / AdvP และตรวจขอบเขตวลี',
    accentColor: 'amber',
    curriculumFocus: 'both',
  },
  {
    id: 'syntax-tree-builder',
    titleEn: 'Syntax Tree Builder',
    titleTh: 'สร้างแผนภูมิต้นไม้ประโยค',
    targetGradesTh: 'ม.2–6',
    descriptionTh: 'เชื่อมองค์ประกอบประโยคทั้งแบบ Simplified และ Advanced พร้อมแสดงโครงสร้างที่ถูกต้อง',
    accentColor: 'violet',
    curriculumFocus: 'both',
  },
  {
    id: 'grammar-detective',
    titleEn: 'Grammar Detective',
    titleTh: 'นักสืบจุดผิดไวยากรณ์',
    targetGradesTh: 'ม.1–6',
    descriptionTh: 'หาจุดผิดในประโยคและเลือกเหตุผล/วิธีแก้ไข (รวมข้อที่ถูกต้องอยู่แล้ว)',
    accentColor: 'rose',
    curriculumFocus: 'both',
  },
  {
    id: 'transformation-challenge',
    titleEn: 'Transformation Challenge',
    titleTh: 'ท้าประลองแปลงประโยค',
    targetGradesTh: 'ม.3–6',
    descriptionTh: 'แปลง Active/Passive, Reported Speech, Conditionals และ Reduction โดยคงความหมายเดิม',
    accentColor: 'cyan',
    curriculumFocus: 'both',
  },
  {
    id: 'sentence-decoder',
    titleEn: 'Sentence Decoder',
    titleTh: 'ถอดรหัสประโยคซับซ้อน',
    targetGradesTh: 'ม.4–6',
    descriptionTh: 'ระบุ Main Clause, Embedded Clauses, Head และ Modifiers ในประโยคยาว',
    accentColor: 'indigo',
    curriculumFocus: 'advanced',
  },
  {
    id: 'grammar-boss-battle',
    titleEn: 'Grammar Boss Battle',
    titleTh: 'ศึกบอสไวยากรณ์รวม',
    targetGradesTh: 'ม.1–6',
    descriptionTh: 'รวมโจทย์หลายจุดประสงค์และปรับระดับความยากตามความชำนาญของนักเรียน',
    accentColor: 'orange',
    curriculumFocus: 'both',
  },
];

export interface WordClassHunterItem {
  id: string;
  lessonId: string;
  sentence: string;
  translationTh: string;
  targetTokenIndex: number;
  targetWord: string;
  correctWordClass: string;
  explanationTh: string;
  tokens: Array<{ index: number; text: string; wordClass: string }>;
}

export interface SentenceBuilderItem {
  id: string;
  lessonId: string;
  promptTh: string;
  chunks: string[];
  acceptedSentences: string[];
  explanationTh: string;
}

export interface PhrasePuzzleItem {
  id: string;
  lessonId: string;
  sentence: string;
  translationTh: string;
  targetPhraseText: string;
  correctCategory: 'NP' | 'VP' | 'AdjP' | 'AdvP' | 'PP';
  explanationTh: string;
}

export interface GrammarDetectiveItem {
  id: string;
  lessonId: string;
  sentence: string;
  hasError: boolean;
  correctedSentence: string;
  whyTh: string;
  options: Array<{ id: string; text: string }>;
  correctOptionId: string;
}

export function buildWordClassHunterItems(
  curriculum?: GrammarCurriculumId,
  limit = 15,
): WordClassHunterItem[] {
  const lessons = getAllKbLessons(false).filter((l) => !curriculum || l.curriculum === curriculum);
  const items: WordClassHunterItem[] = [];
  for (const lesson of lessons) {
    for (const ex of lesson.examples) {
      if (!ex.tokens || ex.tokens.length < 2) continue;
      const target = ex.tokens[Math.floor(ex.tokens.length / 2)] ?? ex.tokens[0];
      items.push({
        id: `${ex.id}-WCH`,
        lessonId: lesson.id,
        sentence: ex.sentence,
        translationTh: ex.translationTh,
        targetTokenIndex: target.index,
        targetWord: target.text,
        correctWordClass: target.wordClass,
        explanationTh: target.noteTh || ex.analysisTh,
        tokens: ex.tokens.map((t) => ({ index: t.index, text: t.text, wordClass: t.wordClass })),
      });
      if (items.length >= limit) return items;
    }
  }
  return items;
}

export function buildSentenceBuilderItems(
  curriculum?: GrammarCurriculumId,
  limit = 15,
): SentenceBuilderItem[] {
  const lessons = getAllKbLessons(false).filter((l) => !curriculum || l.curriculum === curriculum);
  const items: SentenceBuilderItem[] = [];
  for (const lesson of lessons) {
    for (const ex of lesson.examples) {
      const words = ex.sentence.replace(/[.!?]+$/, '').split(/\s+/).filter(Boolean);
      if (words.length < 3 || words.length > 10) continue;
      items.push({
        id: `${ex.id}-SB`,
        lessonId: lesson.id,
        promptTh: `เรียงคำให้เป็นประโยคที่ถูกต้อง: "${ex.translationTh}"`,
        chunks: words,
        acceptedSentences: [ex.sentence, ex.sentence.replace(/[.!?]+$/, '')],
        explanationTh: ex.analysisTh,
      });
      if (items.length >= limit) return items;
    }
  }
  return items;
}

export function buildPhrasePuzzleItems(
  curriculum?: GrammarCurriculumId,
  limit = 15,
): PhrasePuzzleItem[] {
  const lessons = getAllKbLessons(false).filter((l) => !curriculum || l.curriculum === curriculum);
  const items: PhrasePuzzleItem[] = [];
  for (const lesson of lessons) {
    for (const ex of lesson.examples) {
      if (!ex.tokens || ex.tokens.length < 3) continue;
      const withPhrase = ex.tokens.filter(
        (t) =>
          t.phraseCategory &&
          (['NP', 'VP', 'AdjP', 'AdvP', 'PP'] as const).includes(
            t.phraseCategory as 'NP' | 'VP' | 'AdjP' | 'AdvP' | 'PP',
          ),
      );
      if (withPhrase.length === 0) continue;
      const chosenCat = withPhrase[0].phraseCategory as 'NP' | 'VP' | 'AdjP' | 'AdvP' | 'PP';
      const phraseWords = withPhrase
        .filter((t) => t.phraseCategory === chosenCat)
        .map((t) => t.text)
        .join(' ');
      items.push({
        id: `${ex.id}-PP`,
        lessonId: lesson.id,
        sentence: ex.sentence,
        translationTh: ex.translationTh,
        targetPhraseText: phraseWords,
        correctCategory: chosenCat,
        explanationTh: ex.analysisTh,
      });
      if (items.length >= limit) return items;
    }
  }
  return items;
}

export function buildGrammarDetectiveItems(
  curriculum?: GrammarCurriculumId,
  limit = 15,
): GrammarDetectiveItem[] {
  const lessons = getAllKbLessons(false).filter((l) => !curriculum || l.curriculum === curriculum);
  const items: GrammarDetectiveItem[] = [];
  for (const lesson of lessons) {
    for (const err of lesson.commonErrors) {
      items.push({
        id: `${err.id}-GD-ERR`,
        lessonId: lesson.id,
        sentence: err.incorrect,
        hasError: true,
        correctedSentence: err.corrected,
        whyTh: err.whyTh,
        options: [
          { id: 'fix', text: `แก้ไขเป็น: ${err.corrected}` },
          { id: 'ok', text: 'ประโยคนี้ถูกต้องอยู่แล้ว (No error)' },
        ],
        correctOptionId: 'fix',
      });
      if (items.length >= limit) return items;
    }
    if (lesson.examples[0]) {
      const ex = lesson.examples[0];
      items.push({
        id: `${ex.id}-GD-OK`,
        lessonId: lesson.id,
        sentence: ex.sentence,
        hasError: false,
        correctedSentence: ex.sentence,
        whyTh: `ประโยคนี้ถูกต้องตามหลักไวยากรณ์แล้ว (${ex.analysisTh})`,
        options: [
          { id: 'fix', text: 'ประโยคนี้มีจุดผิดไวยากรณ์' },
          { id: 'ok', text: 'ประโยคนี้ถูกต้องอยู่แล้ว (No error)' },
        ],
        correctOptionId: 'ok',
      });
      if (items.length >= limit) return items;
    }
  }
  return items;
}

export function getSharedQuestionPoolForGame(
  gameType: GrammarGameType,
  curriculum?: GrammarCurriculumId,
  limit = 15,
): GrammarQuestion[] {
  const all = getAllSharedQuestions({ curriculum });
  if (gameType === 'grammar-boss-battle') {
    return all.filter((q) => q.options && q.options.length >= 2).slice(0, limit);
  }
  if (gameType === 'transformation-challenge') {
    const trans = all.filter(
      (q) =>
        q.type === 'transformation' ||
        q.lessonId.startsWith('F-M12') ||
        q.lessonId.startsWith('A-M07') ||
        q.lessonId.startsWith('A-M08'),
    );
    return (trans.length > 0 ? trans : all).filter((q) => q.options && q.options.length >= 2).slice(0, limit);
  }
  if (gameType === 'sentence-decoder') {
    const dec = all.filter(
      (q) =>
        q.type === 'clause_decode' ||
        q.lessonId.startsWith('A-M02') ||
        q.lessonId.startsWith('A-M03') ||
        q.lessonId.startsWith('A-M11') ||
        q.lessonId.startsWith('F-M11'),
    );
    return (dec.length > 0 ? dec : all).filter((q) => q.options && q.options.length >= 2).slice(0, limit);
  }
  return all.filter((q) => q.options && q.options.length >= 2).slice(0, limit);
}

export function getSyntaxTreeItemsForGame(
  curriculum?: GrammarCurriculumId,
  limit = 12,
): Array<{ lessonId: string; tree: GrammarLesson['syntaxTrees'][number] }> {
  const lessons = getAllKbLessons(false).filter((l) => !curriculum || l.curriculum === curriculum);
  const out: Array<{ lessonId: string; tree: GrammarLesson['syntaxTrees'][number] }> = [];
  for (const l of lessons) {
    for (const t of l.syntaxTrees) {
      out.push({ lessonId: l.id, tree: t });
      if (out.length >= limit) return out;
    }
  }
  return out;
}
