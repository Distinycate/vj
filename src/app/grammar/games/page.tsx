import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Gamepad2, Sparkles } from 'lucide-react';
import { GRAMMAR_GAMES_CATALOG } from '@/lib/grammar/gameAdapters';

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

export default function GrammarGamesHubPage() {
  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/grammar"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับหน้าหลักสูตร Grammar</span>
          </Link>
          <span className="text-xs font-black text-violet-300 flex items-center gap-1.5">
            <Gamepad2 className="w-4 h-4" />
            <span>8 Interactive Grammar Games</span>
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        <section className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 space-y-2">
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-violet-400" />
            <span>ศูนย์รวมเกมฝึกไวยากรณ์ 8 รูปแบบ</span>
          </h1>
          <p className="text-sm text-slate-300">
            ทุกเกมใช้คลังข้อสอบและเนื้อหากลางร่วมกันทั้ง Foundation (ม.1–3) และ Advanced (ม.4–6) พร้อมคำอธิบายเฉลยทุกข้อ
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GRAMMAR_GAMES_CATALOG.map((game) => (
            <Link
              key={game.id}
              href={`/grammar/games/${game.id}`}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition ${
                ACCENT_CLASSES[game.accentColor] ?? 'border-slate-800 bg-slate-900/70'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-slate-900/80 text-slate-200 border border-slate-700">
                    {game.targetGradesTh}
                  </span>
                </div>
                <h2 className="text-base font-black text-white">{game.titleEn}</h2>
                <p className="text-xs font-bold text-emerald-300">{game.titleTh}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{game.descriptionTh}</p>
              </div>
              <span className="text-xs font-black text-sky-300">เข้าเล่นเกม →</span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
