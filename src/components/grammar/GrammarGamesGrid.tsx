import React from 'react';
import Link from 'next/link';
import { GRAMMAR_GAMES_CATALOG } from '@/lib/grammar/gamesCatalog';

const ACCENT_CLASSES: Record<string, string> = {
  blue: 'border-blue-500/40 hover:border-blue-400 bg-blue-950/20',
  emerald: 'border-emerald-500/40 hover:border-emerald-400 bg-emerald-950/20',
  amber: 'border-amber-500/40 hover:border-amber-400 bg-amber-950/20',
  violet: 'border-violet-500/40 hover:border-violet-400 bg-violet-950/20',
  rose: 'border-rose-500/40 hover:border-rose-400 bg-rose-950/20',
  cyan: 'border-cyan-500/40 hover:border-cyan-400 bg-cyan-950/20',
  indigo: 'border-indigo-500/40 hover:border-indigo-400 bg-indigo-950/20',
  orange: 'border-orange-500/40 hover:border-orange-400 bg-orange-950/20',
};

interface GrammarGamesGridProps {
  moduleId?: string;
}

export default function GrammarGamesGrid({ moduleId }: GrammarGamesGridProps) {
  const coreGames = GRAMMAR_GAMES_CATALOG.filter((g) => g.tier === 'core');
  const supplementalGames = GRAMMAR_GAMES_CATALOG.filter((g) => g.tier === 'supplemental');
  const query = moduleId ? `?module=${encodeURIComponent(moduleId)}` : '';

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="text-base font-black text-emerald-300">
          เกมแนะนำสำหรับ ม.1–ม.3 (4 เกมหลัก)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreGames.map((game) => (
            <Link
              key={game.id}
              href={`/grammar/games/${game.id}${query}`}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition ${
                ACCENT_CLASSES[game.accentColor] ?? 'border-slate-800 bg-slate-900/70'
              }`}
            >
              <div className="space-y-2">
                <span className="inline-block text-[11px] font-black px-2 py-0.5 rounded-full bg-slate-900/80 text-emerald-300 border border-emerald-500/30">
                  {game.targetGradesTh}
                </span>
                <h3 className="text-base font-black text-white">{game.titleTh}</h3>
                <p className="text-[11px] font-bold text-slate-400">{game.titleEn}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{game.descriptionTh}</p>
              </div>
              <span className="text-xs font-black text-sky-300">เข้าเล่นเกม →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-black text-slate-400">
          เกมเสริม / ระดับขั้นสูง (4 เกม)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {supplementalGames.map((game) => (
            <Link
              key={game.id}
              href={`/grammar/games/${game.id}${query}`}
              className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition opacity-90 hover:opacity-100 ${
                ACCENT_CLASSES[game.accentColor] ?? 'border-slate-800 bg-slate-900/70'
              }`}
            >
              <div className="space-y-1.5">
                <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-900/80 text-slate-300 border border-slate-700">
                  {game.targetGradesTh}
                </span>
                <h3 className="text-sm font-black text-white">{game.titleTh}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{game.descriptionTh}</p>
              </div>
              <span className="text-xs font-bold text-sky-300">เข้าเล่น →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
