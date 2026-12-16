import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, Layers } from 'lucide-react';
import { getKbLessonsByModule, getModuleById } from '@/data/grammar/kb/index';
import { LEGACY_MODULE_MAPPINGS } from '@/lib/grammar/legacyMapping';

interface ModulePageProps {
  params: Promise<{ curriculum: string; moduleId: string }>;
}

export default async function GrammarModulePage({ params }: ModulePageProps) {
  const { moduleId } = await params;
  const mod = getModuleById(moduleId);
  if (!mod) notFound();

  const lessons = getKbLessonsByModule(mod.id, false);
  const legacyMap = LEGACY_MODULE_MAPPINGS[mod.id];

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/grammar"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับหน้าหลักสูตร Grammar</span>
          </Link>
          <span className="text-xs font-black text-emerald-300">
            {mod.id} • {mod.cefrRange}
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        <section className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-black">
              {mod.curriculum === 'foundation' ? 'Foundation (ม.1–3)' : 'Advanced (ม.4–6)'}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-bold">
              {mod.lessonIds.length} บทเรียนตามหลักสูตร
            </span>
          </div>
          <h1 className="text-2xl font-black text-white">{mod.title.en}</h1>
          <p className="text-base font-bold text-emerald-300">{mod.title.th}</p>
          <p className="text-sm text-slate-300">{mod.goalTh}</p>

          {legacyMap && legacyMap.grammarBibleIds.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400 font-bold">อ่านเพิ่มเติมในคัมภีร์แกรมม่า:</span>
              {legacyMap.grammarBibleIds.map((bId) => (
                <Link
                  key={bId}
                  href={`/challenge/grammar-bible?topic=${encodeURIComponent(bId)}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold border border-slate-700"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{bId}</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-black text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-400" />
            <span>รายการบทเรียน ({lessons.length} / {mod.lessonIds.length})</span>
          </h2>

          <div className="space-y-2.5">
            {lessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/grammar/lesson/${lesson.id}`}
                className="rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-4 flex items-center justify-between gap-4 transition group"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black text-emerald-300">{lesson.id}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {lesson.difficulty}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      ~{lesson.estimatedMinutes} นาที
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-white group-hover:text-emerald-300 transition truncate">
                    {lesson.title.en}
                  </h3>
                  <p className="text-xs text-slate-300 truncate">{lesson.title.th}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0 text-xs font-black text-sky-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>เข้าเรียน</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
