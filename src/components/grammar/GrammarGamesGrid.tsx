import React from 'react';
import Link from 'next/link';
import { GRAMMAR_GAMES_CATALOG } from '@/lib/grammar/gamesCatalog';

const ACCENT_CLASSES: Record<string, string> = {
  blue: 'border-sky-500/35 hover:border-sky-400/70',
  emerald: 'border-emerald-500/35 hover:border-emerald-400/70',
  amber: 'border-amber-500/35 hover:border-amber-400/70',
  violet: 'border-violet-500/35 hover:border-violet-400/70',
  rose: 'border-rose-500/35 hover:border-rose-400/70',
  cyan: 'border-cyan-500/35 hover:border-cyan-400/70',
  indigo: 'border-indigo-500/35 hover:border-indigo-400/70',
  orange: 'border-orange-500/35 hover:border-orange-400/70',
};

interface GrammarGamesGridProps {
  moduleId?: string;
  hideSupplemental?: boolean;
}

export default function GrammarGamesGrid({
  moduleId,
  hideSupplemental = false,
}: GrammarGamesGridProps) {
  const coreGames = GRAMMAR_GAMES_CATALOG.filter((g) => g.tier === 'core');
  const supplementalGames = GRAMMAR_GAMES_CATALOG.filter((g) => g.tier === 'supplemental');
  const query = moduleId ? `?module=${encodeURIComponent(moduleId)}` : '';

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="vj-heading text-base font-bold text-emerald-300">
          เกมฝึกสนุกสำหรับ ม.1–ม.3 (4 เกมหลัก • ไม่เก็บคะแนน)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreGames.map((game) => (
            <Link
              key={game.id}
              href={`/grammar/games/${game.id}${query}`}
              className={`vj-focus vj-card-interactive p-5 flex flex-col justify-between gap-4 ${
                ACCENT_CLASSES[game.accentColor] ?? ''
              }`}
            >
              <div className="space-y-2">
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#090e1a] text-emerald-300 border border-emerald-400/35">
                  {game.targetGradesTh}
                </span>
                <h3 className="vj-heading text-base font-bold text-white">{game.titleTh}</h3>
                <p className="vj-body text-xs text-slate-300">{game.descriptionTh}</p>
              </div>
              <span className="text-xs font-black text-sky-300">เข้าเล่นเกม →</span>
            </Link>
          ))}
        </div>
      </section>

      {!hideSupplemental && (
        <section className="space-y-3">
          <h2 className="vj-heading text-sm font-bold text-slate-400">
            เกมเสริม / ระดับขั้นสูง (4 เกม)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {supplementalGames.map((game) => (
              <Link
                key={game.id}
                href={`/grammar/games/${game.id}${query}`}
                className={`vj-focus vj-card-interactive p-4 flex flex-col justify-between gap-3 opacity-90 hover:opacity-100 ${
                  ACCENT_CLASSES[game.accentColor] ?? ''
                }`}
              >
                <div className="space-y-1.5">
                  <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#090e1a] text-slate-300 border border-slate-700">
                    {game.targetGradesTh}
                  </span>
                  <h3 className="vj-heading text-sm font-bold text-white">{game.titleTh}</h3>
                  <p className="vj-body text-xs text-slate-400">{game.descriptionTh}</p>
                </div>
                <span className="text-xs font-bold text-sky-300">เข้าเล่น →</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
