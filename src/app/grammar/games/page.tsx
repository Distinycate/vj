import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Gamepad2, Sparkles } from 'lucide-react';
import GrammarGamesGrid from '@/components/grammar/GrammarGamesGrid';

export default function GrammarGamesHubPage() {
  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/grammar?tab=games"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับหน้าไวยากรณ์</span>
          </Link>
          <span className="text-xs font-black text-violet-300 flex items-center gap-1.5">
            <Gamepad2 className="w-4 h-4" />
            <span>ฝึกสนุก • ไม่เก็บคะแนน</span>
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-8">
        <section className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 space-y-2">
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-violet-400" />
            <span>เกมฝึกไวยากรณ์ (เล่นฟรี ไม่เก็บคะแนน)</span>
          </h1>
          <p className="text-sm text-slate-300">
            สุ่มโจทย์และสับช้อยส์ใหม่ทุกรอบ เลือกกรองเล่นเฉพาะหัวข้อที่เพิ่งเรียนในห้องได้ทันที
          </p>
        </section>

        <GrammarGamesGrid />
      </main>
    </div>
  );
}
