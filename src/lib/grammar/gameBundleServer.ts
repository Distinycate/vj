import {
  buildGrammarDetectiveItems,
  buildPhrasePuzzleItems,
  buildSentenceBuilderItems,
  buildWordClassHunterItems,
  getSharedQuestionPoolForGame,
  getSyntaxTreeItemsForGame,
  type GrammarDetectiveItem,
  type PhrasePuzzleItem,
  type SentenceBuilderItem,
  type WordClassHunterItem,
} from './gameAdapters';
import type { GrammarCurriculumId, GrammarGameType, GrammarQuestion } from './types';

export interface GrammarGameBundle {
  wchItems: WordClassHunterItem[];
  sbItems: SentenceBuilderItem[];
  ppItems: PhrasePuzzleItem[];
  gdItems: GrammarDetectiveItem[];
  stItems: ReturnType<typeof getSyntaxTreeItemsForGame>;
  mcqItems: GrammarQuestion[];
}

export function buildGrammarGameBundle(
  gameType: GrammarGameType,
  opts: {
    curriculum?: GrammarCurriculumId;
    moduleId?: string;
    limit?: number;
    seed?: number;
  },
): GrammarGameBundle {
  const filterOpts = {
    curriculum: opts.curriculum,
    moduleId: opts.moduleId,
    limit: Math.min(Math.max(opts.limit ?? 10, 1), 30),
    seed: opts.seed,
  };

  return {
    wchItems: gameType === 'word-class-hunter' ? buildWordClassHunterItems(filterOpts) : [],
    sbItems: gameType === 'sentence-builder' ? buildSentenceBuilderItems(filterOpts) : [],
    ppItems: gameType === 'phrase-puzzle' ? buildPhrasePuzzleItems(filterOpts) : [],
    gdItems: gameType === 'grammar-detective' ? buildGrammarDetectiveItems(filterOpts) : [],
    stItems: gameType === 'syntax-tree-builder' ? getSyntaxTreeItemsForGame(filterOpts) : [],
    mcqItems:
      gameType === 'transformation-challenge' ||
      gameType === 'sentence-decoder' ||
      gameType === 'grammar-boss-battle'
        ? getSharedQuestionPoolForGame(gameType, filterOpts)
        : [],
  };
}
