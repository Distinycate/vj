import React from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, GraduationCap } from 'lucide-react';
import GrammarBibleView from '@/components/grammar/GrammarBibleView';

interface GrammarBiblePageProps {
  searchParams: Promise<{ topic?: string | string[] }>;
}

export default async function GrammarBiblePage({ searchParams }: GrammarBiblePageProps) {
  const params = await searchParams;
  const rawTopic = Array.isArray(params.topic) ? params.topic[0] : params.topic;
  const initialTopic = rawTopic?.trim() || 'parts-of-speech';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200 transition shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              หน้าหลัก
            </Link>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-black text-white flex items-center gap-2 truncate">
                <BookOpen className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="truncate">คัมภีร์แกรมม่าฉบับสมบูรณ์ (Grammar Bible)</span>
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                คู่มือทบทวนไวยากรณ์ละเอียดครบทั้ง 19 บท • Parts of Speech 8 ชนิด • 12 Tenses • เทคนิคพิชิตข้อสอบ
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/grammar"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 text-xs sm:text-sm font-black transition shrink-0"
            >
              <span>หลักสูตร Grammar KB</span>
            </Link>
            <Link
              href="/challenge/grammar"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-black transition shrink-0"
            >
              <GraduationCap className="w-4 h-4" />
              <span className="hidden sm:inline">ไปฝึกทำโจทย์แกรมม่า</span>
              <span className="sm:hidden">ฝึกโจทย์</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="pb-12">
        <GrammarBibleView key={initialTopic} initialSheetId={initialTopic} />
      </main>
    </div>
  );
}
