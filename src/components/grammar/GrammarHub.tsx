'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Gamepad2,
  GraduationCap,
  Play,
  Sparkles,
} from 'lucide-react';
import { UNIFIED_COURSE_PATH } from '@/lib/grammar/unifiedCourseMeta';
import GrammarGamesGrid from './GrammarGamesGrid';
import type { MasterySummary } from './GrammarFullLibrary';

const GrammarFullLibrary = dynamic(() => import('./GrammarFullLibrary'), {
  ssr: false,
  loading: () => (
    <div className="p-6 text-center text-xs font-bold text-slate-400">
      กำลังโหลดคลังบทเรียนเต็ม 283 บท...
    </div>
  ),
});

const GrammarBibleView = dynamic(() => import('./GrammarBibleView'), {
  ssr: false,
  loading: () => (
    <div className="p-8 text-center text-xs font-bold text-slate-400">
      กำลังเปิดคัมภีร์ไวยากรณ์...
    </div>
  ),
});

export type GrammarHubTab = 'exercises' | 'games' | 'bible';

interface GrammarHubProps {
  initialTab: GrammarHubTab;
}

export default function GrammarHub({ initialTab }: GrammarHubProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<GrammarHubTab>(initialTab);
  const [masteryMap, setMasteryMap] = useState<Record<string, MasterySummary>>({});
  const [selectedGameModule, setSelectedGameModule] = useState<string>('');
  const [selectedBibleSheet, setSelectedBibleSheet] = useState<string>('sentence-syntax');
  const [libraryExpanded, setLibraryExpanded] = useState<boolean>(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    let active = true;
    fetch('/api/grammar/progress')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.mastery) return;
        const map: Record<string, MasterySummary> = {};
        for (const row of data.mastery as MasterySummary[]) {
          map[row.lesson_id] = row;
        }
        setMasteryMap(map);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const switchTab = (tab: GrammarHubTab) => {
    setActiveTab(tab);
    router.replace(`/grammar?tab=${tab}`, { scroll: false });
  };

  const phases = useMemo(() => {
    const map = new Map<
      number,
      { phaseNumber: number; phaseTitle: string; steps: typeof UNIFIED_COURSE_PATH }
    >();
    for (const step of UNIFIED_COURSE_PATH) {
      if (!map.has(step.phaseNumber)) {
        map.set(step.phaseNumber, {
          phaseNumber: step.phaseNumber,
          phaseTitle: step.phaseTitle,
          steps: [],
        });
      }
      map.get(step.phaseNumber)!.steps.push(step);
    }
    return Array.from(map.values());
  }, []);

  const passedCoreCount = useMemo(
    () =>
      UNIFIED_COURSE_PATH.filter((step) => {
        const m = masteryMap[step.kbLessonId];
        return m && (m.is_mastered || m.best_score_percent >= 80);
      }).length,
    [masteryMap],
  );

  const nextRecommendedStep = useMemo(
    () =>
      UNIFIED_COURSE_PATH.find((step) => {
        const m = masteryMap[step.kbLessonId];
        return !(m && (m.is_mastered || m.best_score_percent >= 80));
      }) ?? UNIFIED_COURSE_PATH[0],
    [masteryMap],
  );

  const progressPercent = Math.round((passedCoreCount / UNIFIED_COURSE_PATH.length) * 100);

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-20">
      {/* Sticky Header with Clean 3-Tab Switcher */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="min-h-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs sm:text-sm font-bold text-slate-200 shrink-0 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>หน้าหลัก</span>
            </Link>
            <h1 className="text-base sm:text-lg font-black text-white flex items-center gap-2 truncate">
              <GraduationCap className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="truncate">ไวยากรณ์ (Grammar)</span>
            </h1>
          </div>

          <nav
            aria-label="หมวดไวยากรณ์"
            className="grid grid-cols-3 gap-1.5 bg-slate-900/90 p-1 rounded-2xl border border-slate-800 w-full sm:w-auto"
          >
            <button
              type="button"
              onClick={() => switchTab('exercises')}
              className={`min-h-10 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'exercises'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span>แบบฝึกหัด</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('games')}
              className={`min-h-10 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'games'
                  ? 'bg-violet-500 text-white shadow-md shadow-violet-500/20'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Gamepad2 className="w-4 h-4 shrink-0" />
              <span>เกมฝึกหัด</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('bible')}
              className={`min-h-10 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'bible'
                  ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>คัมภีร์อ่านเอง</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* ═══ TAB 1: SCORED 10-QUESTION EXERCISES (บทที่ 1–20 ตรงกับหน้าสอนครู 100%) ═══ */}
        {activeTab === 'exercises' && (
          <div className="space-y-6">
            {/* Next Mission Hero Card (Game UI Pattern: Lead with Resume / Next Achievable Mission) */}
            <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/35 p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black">
                      <Play className="w-3 h-3 fill-current" />
                      {passedCoreCount === UNIFIED_COURSE_PATH.length
                        ? 'ผ่านครบทุกบทแล้ว!'
                        : 'บทถัดไปที่แนะนำ'}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      ครูบอกเลขบทไหน กดบทนั้นได้เลย • รอบละ 10 ข้อ • ผ่านที่ 80%
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-2xl font-black text-white leading-snug">
                    บทที่ {nextRecommendedStep.order}: {nextRecommendedStep.titleTh}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {nextRecommendedStep.shortDescTh}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap gap-2 shrink-0">
                  <Link
                    href={`/grammar/practice/${nextRecommendedStep.order}`}
                    className="min-h-11 flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black transition shadow-lg shadow-emerald-500/20"
                  >
                    <span>เริ่มทำแบบฝึก 10 ข้อ</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/grammar/lesson/${nextRecommendedStep.kbLessonId}`}
                    className="min-h-11 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs sm:text-sm font-bold transition"
                  >
                    <BookOpen className="w-4 h-4 text-sky-300" />
                    <span>อ่านสรุป 2 นาที</span>
                  </Link>
                </div>
              </div>

              {/* Overall Mastery Progress Bar */}
              <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-300">
                    ความก้าวหน้าทั้งหมด (ผ่านเกณฑ์ ≥80%)
                  </span>
                  <span className="text-emerald-300 font-black tabular-nums">
                    {passedCoreCount} / {UNIFIED_COURSE_PATH.length} บท ({progressPercent}%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </section>

            {/* 4 Phases × 20 Numbered Lessons */}
            {phases.map((phase) => {
              const passedInPhase = phase.steps.filter((s) => {
                const m = masteryMap[s.kbLessonId];
                return m && (m.is_mastered || m.best_score_percent >= 80);
              }).length;

              return (
                <section
                  key={phase.phaseNumber}
                  style={{ contentVisibility: 'auto' }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 px-1">
                    <h3 className="text-sm sm:text-base font-black text-sky-300">
                      {phase.phaseTitle}
                    </h3>
                    <span className="text-xs font-bold text-slate-400 tabular-nums">
                      ผ่าน {passedInPhase}/{phase.steps.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {phase.steps.map((step) => {
                      const m = masteryMap[step.kbLessonId];
                      const passed = Boolean(m && (m.is_mastered || m.best_score_percent >= 80));
                      const isNext = step.order === nextRecommendedStep.order && !passed;

                      return (
                        <div
                          key={step.order}
                          className={`rounded-2xl border p-4 flex flex-col justify-between gap-3.5 transition ${
                            passed
                              ? 'bg-emerald-950/20 border-emerald-500/40'
                              : isNext
                                ? 'bg-slate-900/95 border-sky-400/60 shadow-lg shadow-sky-950/30'
                                : 'bg-slate-900/75 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black shrink-0 border tabular-nums ${
                                passed
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                  : isNext
                                    ? 'bg-sky-500/20 text-sky-300 border-sky-400/50'
                                    : 'bg-slate-950 text-slate-300 border-slate-800'
                              }`}
                            >
                              {passed ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                              ) : (
                                String(step.order).padStart(2, '0')
                              )}
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <span className="text-[11px] font-black text-sky-300">
                                  บทที่ {step.order}
                                </span>
                                {m ? (
                                  <span
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-black border tabular-nums ${
                                      passed
                                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                        : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                                    }`}
                                  >
                                    {passed ? 'ผ่านแล้ว' : 'ยังไม่ผ่าน'} {m.best_score_percent}%
                                  </span>
                                ) : isNext ? (
                                  <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/40 text-[10px] font-black">
                                    แนะนำทำต่อ
                                  </span>
                                ) : (
                                  <span className="text-[11px] font-bold text-slate-500">
                                    พร้อมทำ
                                  </span>
                                )}
                              </div>
                              <h4 className="text-sm sm:text-base font-black text-white leading-snug">
                                {step.titleTh}
                              </h4>
                              <p className="text-xs text-slate-400 leading-relaxed">
                                {step.shortDescTh}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-1">
                            <Link
                              href={`/grammar/practice/${step.order}`}
                              className={`min-h-11 flex-1 min-w-[150px] inline-flex items-center justify-center px-3.5 py-2 rounded-xl text-xs font-black transition ${
                                passed
                                  ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-200'
                                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                              }`}
                            >
                              {passed ? '🔁 ฝึกทำซ้ำ (10 ข้อ)' : '✏️ ทำแบบฝึก 10 ข้อ'}
                            </Link>
                            <Link
                              href={`/grammar/lesson/${step.kbLessonId}`}
                              className="min-h-11 inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold transition"
                            >
                              📖 อ่านสรุป
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            {/* Collapsed Full 283-Lesson Library — Lazy-loaded ONLY when expanded! */}
            <details
              open={libraryExpanded}
              onToggle={(e) => setLibraryExpanded((e.currentTarget as HTMLDetailsElement).open)}
              className="rounded-3xl bg-slate-900/60 border border-slate-800 p-5"
            >
              <summary className="text-sm font-black text-slate-300 hover:text-white cursor-pointer select-none flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>คลังเต็ม 283 บท / ม.ปลาย (คลิกเพื่อโหลดเพิ่มเติม)</span>
              </summary>
              {libraryExpanded && <GrammarFullLibrary masteryMap={masteryMap} />}
            </details>
          </div>
        )}

        {/* ═══ TAB 2: UNGRADED PRACTICE GAMES ═══ */}
        {activeTab === 'games' && (
          <div className="space-y-6">
            <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/35 border border-violet-500/35 p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    🎮 เกมฝึกไวยากรณ์
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/40 text-violet-300 text-xs font-black">
                    เล่นฟรี ไม่เก็บคะแนน
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  สุ่มโจทย์และสับช้อยส์ใหม่ทุกรอบ เลือกฝึกเฉพาะบทที่เพิ่งเรียนในห้องได้เลย
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <label htmlFor="hub-game-topic" className="text-xs font-bold text-slate-300 shrink-0">
                  ฝึกเฉพาะบทที่กำลังเรียน:
                </label>
                <select
                  id="hub-game-topic"
                  value={selectedGameModule}
                  onChange={(e) => setSelectedGameModule(e.target.value)}
                  className="min-h-10 flex-1 sm:flex-none px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white max-w-[260px]"
                >
                  <option value="">คละทุกบท (ม.1–ม.3)</option>
                  {UNIFIED_COURSE_PATH.map((step) => (
                    <option key={step.order} value={step.kbModuleId}>
                      บทที่ {step.order}: {step.titleTh}
                    </option>
                  ))}
                </select>
              </div>
            </section>

            <GrammarGamesGrid moduleId={selectedGameModule || undefined} />
          </div>
        )}

        {/* ═══ TAB 3: SELF-STUDY BIBLE / CHEAT SHEETS (Lazy-loaded on tab open!) ═══ */}
        {activeTab === 'bible' && (
          <div className="space-y-5">
            <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/35 border border-sky-500/35 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    📖 คัมภีร์อ่านเอง &amp; สรุปสูตรลัด
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    เลือกเลขบทที่อยากทบทวนเพื่อเปิดอ่านสรุปภาษาไทยเข้าใจง่ายได้ทันที
                  </p>
                </div>
                <Link
                  href="/challenge/grammar"
                  className="min-h-10 inline-flex items-center px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-sky-300"
                >
                  ⚡ สูตรลัดและโจทย์ O-NET เดิม →
                </Link>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {UNIFIED_COURSE_PATH.map((step) => {
                  const active = selectedBibleSheet === step.bibleId;
                  return (
                    <button
                      key={step.order}
                      type="button"
                      onClick={() => setSelectedBibleSheet(step.bibleId)}
                      className={`min-h-9 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        active
                          ? 'bg-sky-500 text-slate-950 border-sky-400 font-black shadow'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      บทที่ {step.order}: {step.titleTh.split('(')[0].trim()}
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden">
              <GrammarBibleView key={selectedBibleSheet} initialSheetId={selectedBibleSheet} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
