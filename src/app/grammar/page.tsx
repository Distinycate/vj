import React from 'react';
import GrammarHub, { type GrammarHubTab } from '@/components/grammar/GrammarHub';

interface GrammarPageProps {
  searchParams: Promise<{ tab?: string | string[] }>;
}

export default async function GrammarPage({ searchParams }: GrammarPageProps) {
  const sp = await searchParams;
  const rawTab = Array.isArray(sp.tab) ? sp.tab[0] : sp.tab;
  const initialTab: GrammarHubTab =
    rawTab === 'games' || rawTab === 'bible' || rawTab === 'advanced' || rawTab === 'curriculum40' ? rawTab : 'exercises';

  return <GrammarHub initialTab={initialTab} />;
}
