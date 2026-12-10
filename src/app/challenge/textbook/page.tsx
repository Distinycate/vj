'use client';

import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';
import TextbookReaderView from '@/components/grammar/TextbookReaderView';

export default function CompleteEnglishTextbookPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <div className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link
              href="/challenge/grammar"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              กลับหน้าทบทวนแกรมม่า
            </Link>
            <Link
              href="/challenge/grammar-bible"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-xs font-black text-emerald-200"
            >
              <BookOpen className="w-3.5 h-3.5" />
              📖 คัมภีร์ไวยากรณ์ (25 บท)
            </Link>
          </div>
          <span className="text-xs font-black text-emerald-300">
            📚 หนังสือเรียนภาษาอังกฤษฉบับสมบูรณ์ (บทที่ 1 A–Z → บทที่ 51 CEFR C2)
          </span>
        </div>
      </div>

      <TextbookReaderView initialChapter={1} />
    </div>
  );
}
