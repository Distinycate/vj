import React from 'react';
import { notFound } from 'next/navigation';
import GrammarGameRunner from '@/components/grammar/GrammarGameRunner';
import { GRAMMAR_GAMES_CATALOG } from '@/lib/grammar/gamesCatalog';
import type { GrammarGameType } from '@/lib/grammar/types';

interface GamePageProps {
  params: Promise<{ gameType: string }>;
  searchParams: Promise<{ module?: string | string[] }>;
}

export default async function GrammarGamePage({ params, searchParams }: GamePageProps) {
  const { gameType } = await params;
  const sp = await searchParams;
  const rawModule = Array.isArray(sp.module) ? sp.module[0] : sp.module;
  const valid = GRAMMAR_GAMES_CATALOG.some((g) => g.id === gameType);
  if (!valid) notFound();

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      <GrammarGameRunner
        gameType={gameType as GrammarGameType}
        initialModuleId={rawModule?.trim() || undefined}
      />
    </div>
  );
}
