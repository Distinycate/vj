import { getAllKbLessons, getAllSharedQuestions } from '../../data/grammar/kb/index.ts';
import { hashString, seededShuffle } from './optionShuffle.ts';
import { GRAMMAR_GAMES_CATALOG, type GameMetadata } from './gamesCatalog.ts';
import type {
  GrammarCurriculumId,
  GrammarGameType,
  GrammarLesson,
  GrammarQuestion,
} from './types.ts';

export { GRAMMAR_GAMES_CATALOG, type GameMetadata };

export interface GameFilterOptions {
  curriculum?: GrammarCurriculumId;
  moduleId?: string;
  limit?: number;
  seed?: number;
}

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

export interface SyntaxTreeQuizItem {
  id: string;
  lessonId: string;
  tree: GrammarLesson['syntaxTrees'][number];
  promptTh: string;
  options: Array<{ id: string; text: string }>;
  correctOptionId: string;
  explanationTh: string;
}

function getFilteredLessons(opts: GameFilterOptions): GrammarLesson[] {
  const seed = opts.seed ?? 1337;
  const all = getAllKbLessons(false).filter((l) => {
    if (opts.moduleId && l.moduleId !== opts.moduleId) return false;
    if (opts.curriculum && l.curriculum !== opts.curriculum) return false;
    return true;
  });
  return seededShuffle(all, seed);
}

/** Round-robin interleave across buckets so answers are diverse every round. */
function roundRobinPick<T>(buckets: Map<string, T[]>, limit: number, seed: number): T[] {
  const keys = seededShuffle(Array.from(buckets.keys()), seed ^ 0x51f2);
  const shuffledBuckets = new Map<string, T[]>();
  for (const k of keys) {
    shuffledBuckets.set(k, seededShuffle(buckets.get(k) ?? [], (seed ^ hashString(k)) >>> 0));
  }

  const out: T[] = [];
  let round = 0;
  while (out.length < limit) {
    let addedInRound = false;
    for (const k of keys) {
      const arr = shuffledBuckets.get(k) ?? [];
      if (round < arr.length) {
        out.push(arr[round]);
        addedInRound = true;
        if (out.length >= limit) break;
      }
    }
    if (!addedInRound) break;
    round++;
  }
  return seededShuffle(out, seed ^ 0x9e3779b9);
}

const CORE_GAME_WORD_CLASSES = new Set([
  'N',
  'V',
  'Adj',
  'Adv',
  'Pron',
  'Det',
  'P',
  'Conj',
  'Aux',
  'Modal',
  'Interj',
]);

export function buildWordClassHunterItems(opts: GameFilterOptions = {}): WordClassHunterItem[] {
  const limit = opts.limit ?? 10;
  const seed = opts.seed ?? 101;
  const lessons = getFilteredLessons(opts);
  const byWordClass = new Map<string, WordClassHunterItem[]>();

  for (const lesson of lessons) {
    for (const ex of lesson.examples) {
      if (!ex.tokens || ex.tokens.length < 2) continue;
      const eligibleTokens = ex.tokens.filter((t) => CORE_GAME_WORD_CLASSES.has(t.wordClass));
      if (eligibleTokens.length === 0) continue;
      // Add eligible tokens as candidates (round-robin will diversify across word classes)
      const shuffledTokens = seededShuffle(eligibleTokens, (seed ^ hashString(ex.id)) >>> 0);
      for (const target of shuffledTokens.slice(0, 2)) {
        const list = byWordClass.get(target.wordClass) ?? [];
        if (list.length < limit * 2) {
          list.push({
            id: `${ex.id}-WCH-${target.index}`,
            lessonId: lesson.id,
            sentence: ex.sentence,
            translationTh: ex.translationTh,
            targetTokenIndex: target.index,
            targetWord: target.text,
            correctWordClass: target.wordClass,
            explanationTh: target.noteTh || ex.analysisTh,
            tokens: ex.tokens.map((t) => ({
              index: t.index,
              text: t.text,
              wordClass: t.wordClass,
            })),
          });
          byWordClass.set(target.wordClass, list);
        }
      }
    }
  }
  return roundRobinPick(byWordClass, limit, seed);
}

function scrambleWords(words: string[], seed: number): string[] {
  if (words.length < 2) return [...words];
  for (let attempt = 0; attempt < 12; attempt++) {
    const candidate = seededShuffle(words, (seed + attempt * 7919) >>> 0);
    const identical = candidate.every((w, i) => w === words[i]);
    if (!identical) return candidate;
  }
  // Guaranteed derangement fallback: rotate by 1
  return [...words.slice(1), words[0]];
}

export function buildSentenceBuilderItems(opts: GameFilterOptions = {}): SentenceBuilderItem[] {
  const limit = opts.limit ?? 10;
  const seed = opts.seed ?? 202;
  const lessons = getFilteredLessons(opts);
  const candidates: SentenceBuilderItem[] = [];

  for (const lesson of lessons) {
    const examples = seededShuffle(lesson.examples, (seed ^ hashString(lesson.id)) >>> 0);
    for (const ex of examples) {
      const words = ex.sentence.replace(/[.!?]+$/, '').split(/\s+/).filter(Boolean);
      if (words.length < 3 || words.length > 9) continue;
      const scrambled = scrambleWords(words, (seed ^ hashString(ex.id)) >>> 0);
      candidates.push({
        id: `${ex.id}-SB`,
        lessonId: lesson.id,
        promptTh: `เรียงคำให้เป็นประโยคที่ถูกต้อง: "${ex.translationTh}"`,
        chunks: scrambled,
        acceptedSentences: [ex.sentence, ex.sentence.replace(/[.!?]+$/, '')],
        explanationTh: ex.analysisTh,
      });
      if (candidates.length >= limit * 4) break;
    }
    if (candidates.length >= limit * 4) break;
  }
  return seededShuffle(candidates, seed ^ 0x3c6ef372).slice(0, limit);
}

const VALID_PHRASE_CATS = ['NP', 'VP', 'AdjP', 'AdvP', 'PP'] as const;
type ValidPhraseCat = (typeof VALID_PHRASE_CATS)[number];

export function buildPhrasePuzzleItems(opts: GameFilterOptions = {}): PhrasePuzzleItem[] {
  const limit = opts.limit ?? 10;
  const seed = opts.seed ?? 303;
  const lessons = getFilteredLessons(opts);
  const byCategory = new Map<string, PhrasePuzzleItem[]>();

  for (const lesson of lessons) {
    for (const ex of lesson.examples) {
      if (!ex.tokens || ex.tokens.length < 3) continue;

      // Extract contiguous phrase spans so VP, PP, AdjP, AdvP, NP are all represented!
      let i = 0;
      while (i < ex.tokens.length) {
        const cat = ex.tokens[i].phraseCategory as ValidPhraseCat | undefined;
        if (!cat || !(VALID_PHRASE_CATS as readonly string[]).includes(cat)) {
          i++;
          continue;
        }
        const spanTokens = [ex.tokens[i]];
        let j = i + 1;
        while (j < ex.tokens.length && ex.tokens[j].phraseCategory === cat) {
          spanTokens.push(ex.tokens[j]);
          j++;
        }
        const phraseWords = spanTokens.map((t) => t.text).join(' ');
        const list = byCategory.get(cat) ?? [];
        if (list.length < limit * 2 && phraseWords.trim().length > 0) {
          list.push({
            id: `${ex.id}-PP-${i}`,
            lessonId: lesson.id,
            sentence: ex.sentence,
            translationTh: ex.translationTh,
            targetPhraseText: phraseWords,
            correctCategory: cat,
            explanationTh: ex.analysisTh,
          });
          byCategory.set(cat, list);
        }
        i = j;
      }
    }
  }
  return roundRobinPick(byCategory, limit, seed);
}

export function buildGrammarDetectiveItems(opts: GameFilterOptions = {}): GrammarDetectiveItem[] {
  const limit = opts.limit ?? 10;
  const seed = opts.seed ?? 404;
  const lessons = getFilteredLessons(opts);
  const errItems: GrammarDetectiveItem[] = [];
  const okItems: GrammarDetectiveItem[] = [];

  for (const lesson of lessons) {
    for (const err of lesson.commonErrors) {
      if (errItems.length < limit * 2) {
        errItems.push({
          id: `${err.id}-GD-ERR`,
          lessonId: lesson.id,
          sentence: err.incorrect,
          hasError: true,
          correctedSentence: err.corrected,
          whyTh: err.whyTh,
          options: [
            { id: 'fix', text: 'มีจุดผิดไวยากรณ์ (Has an error)' },
            { id: 'ok', text: 'ประโยคนี้ถูกต้องแล้ว (No error)' },
          ],
          correctOptionId: 'fix',
        });
      }
    }
    const shuffledEx = seededShuffle(lesson.examples, (seed ^ hashString(lesson.id)) >>> 0);
    if (shuffledEx[0] && okItems.length < limit * 2) {
      const ex = shuffledEx[0];
      okItems.push({
        id: `${ex.id}-GD-OK`,
        lessonId: lesson.id,
        sentence: ex.sentence,
        hasError: false,
        correctedSentence: ex.sentence,
        whyTh: `ประโยคนี้ถูกต้องตามหลักไวยากรณ์แล้ว — ${ex.analysisTh}`,
        options: [
          { id: 'fix', text: 'มีจุดผิดไวยากรณ์ (Has an error)' },
          { id: 'ok', text: 'ประโยคนี้ถูกต้องแล้ว (No error)' },
        ],
        correctOptionId: 'ok',
      });
    }
  }

  // Strict 50/50 mix of error vs correct sentences, then shuffled
  const half = Math.ceil(limit / 2);
  const picked = [
    ...seededShuffle(errItems, seed ^ 0x1111).slice(0, half),
    ...seededShuffle(okItems, seed ^ 0x2222).slice(0, limit - half),
  ];
  return seededShuffle(picked, seed ^ 0x3333).slice(0, limit);
}

export function getSharedQuestionPoolForGame(
  gameType: GrammarGameType,
  opts: GameFilterOptions = {},
): GrammarQuestion[] {
  const limit = opts.limit ?? 10;
  const seed = opts.seed ?? 505;
  const all = getAllSharedQuestions({
    curriculum: opts.curriculum,
    moduleId: opts.moduleId,
  }).filter((q) => q.options && q.options.length >= 2);

  let pool = all;
  if (gameType === 'transformation-challenge' && !opts.moduleId) {
    const trans = all.filter(
      (q) =>
        q.type === 'transformation' ||
        q.lessonId.startsWith('F-M12') ||
        q.lessonId.startsWith('A-M07') ||
        q.lessonId.startsWith('A-M08'),
    );
    if (trans.length >= 4) pool = trans;
  } else if (gameType === 'sentence-decoder' && !opts.moduleId) {
    const dec = all.filter(
      (q) =>
        q.type === 'clause_decode' ||
        q.lessonId.startsWith('A-M02') ||
        q.lessonId.startsWith('A-M03') ||
        q.lessonId.startsWith('A-M11') ||
        q.lessonId.startsWith('F-M11'),
    );
    if (dec.length >= 4) pool = dec;
  }

  return seededShuffle(pool, seed).slice(0, limit);
}

const STRUCTURE_PATTERNS_FALLBACK = [
  'NP (ประธาน) + VP (กริยา + กรรม)',
  'NP (ประธาน) + VP (Linking Verb + ส่วนเติมเต็ม)',
  'NP (ประธาน) + VP (กริยาอกรรม) + PP (บุพบทวลี)',
  'AdvP / Clause นำหน้า + NP (ประธาน) + VP (กริยาหลัก)',
  'NP (ประธาน) + Aux/Modal + VP (กริยาหลัก) + NP',
  'NP (ประธาน) + VP + Embedded Clause (อนุประโยค)',
];

function summarizeTopConstituents(tree: GrammarLesson['syntaxTrees'][number]): string {
  const children = tree.root.children ?? [];
  if (children.length === 0) return tree.root.label;
  return children
    .map((child) => {
      const sub = (child.children ?? []).map((c) => c.label).slice(0, 3).join(' + ');
      return sub ? `${child.label} (${sub})` : child.label;
    })
    .join('  +  ');
}

export function getSyntaxTreeItemsForGame(opts: GameFilterOptions = {}): SyntaxTreeQuizItem[] {
  const limit = opts.limit ?? 8;
  const seed = opts.seed ?? 606;
  const lessons = getFilteredLessons(opts);

  const allTrees: Array<{ lessonId: string; tree: GrammarLesson['syntaxTrees'][number]; summary: string }> = [];
  for (const l of lessons) {
    for (const t of l.syntaxTrees) {
      allTrees.push({ lessonId: l.id, tree: t, summary: summarizeTopConstituents(t) });
    }
  }

  const distinctSummaries = Array.from(new Set(allTrees.map((x) => x.summary)));
  const picked = seededShuffle(allTrees, seed).slice(0, limit);

  return picked.map((entry, idx) => {
    const otherSummaries = seededShuffle(
      distinctSummaries.filter((s) => s !== entry.summary),
      (seed ^ hashString(entry.tree.id) ^ (idx + 1)) >>> 0,
    ).slice(0, 3);

    while (otherSummaries.length < 3) {
      const fb = STRUCTURE_PATTERNS_FALLBACK[otherSummaries.length];
      if (fb !== entry.summary && !otherSummaries.includes(fb)) {
        otherSummaries.push(fb);
      } else {
        otherSummaries.push(`NP + VP + AdvP (${otherSummaries.length + 1})`);
      }
    }

    const rawOptions = [
      { id: 'correct', text: entry.summary },
      ...otherSummaries.map((text, di) => ({ id: `d${di}`, text })),
    ];
    const shuffledOptions = seededShuffle(rawOptions, (seed ^ hashString(`${entry.tree.id}:opts`)) >>> 0);

    return {
      id: `${entry.tree.id}-STQ`,
      lessonId: entry.lessonId,
      tree: entry.tree,
      promptTh: 'โครงสร้างองค์ประกอบหลัก (Syntax Tree) ของประโยคนี้ตรงกับข้อใด?',
      options: shuffledOptions,
      correctOptionId: 'correct',
      explanationTh: `${entry.tree.titleTh} — Bracket: ${entry.tree.bracketNotation}`,
    };
  });
}
