import React from 'react';
import { notFound } from 'next/navigation';
import GrammarGameRunner from '@/components/grammar/GrammarGameRunner';
import { GRAMMAR_GAMES_CATALOG } from '@/lib/grammar/gamesCatalog';
import { buildGrammarGameBundle } from '@/lib/grammar/gameBundleServer';
import { hashString } from '@/lib/grammar/optionShuffle';
import type { GrammarCurriculumId, GrammarGameType } from '@/lib/grammar/types';

interface GamePageProps {
  params: Promise<{ gameType: string }>;
  searchParams: Promise<{ module?: string | string[] }>;
}

export default async function GrammarGamePage({ params, searchParams }: GamePageProps) {
  const { gameType } = await params;
  const sp = await searchParams;
  const rawModule = Array.isArray(sp.module) ? sp.module[0] : sp.module;
  const meta = GRAMMAR_GAMES_CATALOG.find((g) => g.id === gameType);
  if (!meta) notFound();

  const initialModuleId = rawModule?.trim() || undefined;
  const initialCurriculum: GrammarCurriculumId = initialModuleId?.startsWith('A-')
    ? 'advanced'
    : initialModuleId?.startsWith('F-')
      ? 'foundation'
      : meta.curriculumFocus === 'advanced'
        ? 'advanced'
        : 'foundation';

  const initialSeed = hashString(`${gameType}:${initialModuleId ?? 'all'}`);
  const initialBundle = buildGrammarGameBundle(gameType as GrammarGameType, {
    curriculum: initialCurriculum,
    moduleId: initialModuleId,
    limit: 10,
    seed: initialSeed,
  });

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      <GrammarGameRunner
        gameType={gameType as GrammarGameType}
        initialModuleId={initialModuleId}
        initialBundle={initialBundle}
        initialSeed={initialSeed}
      />
    </div>
  );
}
