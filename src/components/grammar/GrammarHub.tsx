'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Gamepad2,
  GraduationCap,
  Layers,
  Play,
} from 'lucide-react';
import { UNIFIED_COURSE_PATH } from '@/lib/grammar/unifiedCourseMeta';
import { VJ_SPRING_GENTLE, panelVariants } from '@/lib/design/motion';
import GrammarGamesGrid from './GrammarGamesGrid';
import type { MasterySummary } from './GrammarFullLibrary';

const LazyAdvancedLibrary = dynamic(() => import('./GrammarFullLibrary'), {
  loading: () => (
    <div className="vj-surface p-8 text-center text-sm text-slate-400">
      กำลังโหลดคลังการเรียนขั้นสูง (A-M01–A-M12 / C1–C2)...
    </div>
  ),
});

const LazyCurriculum40Board = dynamic(() => import('./Curriculum40Board'), {
  loading: () => (
    <div className="vj-surface p-8 text-center text-sm text-slate-400">
      กำลังโหลดแผนหลักสูตร 10 บท (40 คาบ)...
    </div>
  ),
});

export type GrammarHubTab = 'exercises' | 'curriculum40' | 'games' | 'advanced' | 'bible';

interface GrammarHubProps {
  initialTab: GrammarHubTab;
}

type VisibleGrammarTab = 'exercises' | 'curriculum40' | 'games' | 'advanced';

const normalizeVisibleTab = (tab: GrammarHubTab): VisibleGrammarTab =>
  tab === 'games' || tab === 'advanced' || tab === 'curriculum40' ? tab : 'exercises';

const HUB_TABS: Array<{
  id: VisibleGrammarTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'exercises', label: 'บทเรียน (20 บท)', icon: ClipboardCheck },
  { id: 'curriculum40', label: 'แผน 40 คาบ', icon: Layers },
  { id: 'games', label: 'เกมฝึก (4 เกม)', icon: Gamepad2 },
  { id: 'advanced', label: 'ขั้นสูง (C1/C2)', icon: GraduationCap },
];

export default function GrammarHub({ initialTab }: GrammarHubProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<VisibleGrammarTab>(() => normalizeVisibleTab(initialTab));
  const [masteryMap, setMasteryMap] = useState<Record<string, MasterySummary>>({});
  const [selectedGameModule, setSelectedGameModule] = useState<string>('');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    setActiveTab(normalizeVisibleTab(initialTab));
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

  const switchTab = (tab: VisibleGrammarTab) => {
    setActiveTab(tab);
    router.replace(`/grammar?tab=${tab}`, { scroll: false });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % HUB_TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + HUB_TABS.length) % HUB_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = HUB_TABS.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      switchTab(HUB_TABS[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070b14] text-slate-100 pb-20">
        {/* Sticky Header — Ultra-Clean 2-Tab Switcher */}
        <header className="sticky top-0 z-30 bg-[#070b14]/95 backdrop-blur-md border-b border-slate-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                href="/"
                className="vj-focus min-h-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0d1322] hover:bg-[#141c31] border border-slate-700/80 text-xs sm:text-sm font-bold text-slate-200 shrink-0 transition"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>หน้าหลัก</span>
              </Link>
              <h1 className="vj-heading text-base sm:text-lg font-bold text-white flex items-center gap-2 truncate">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 shrink-0">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="truncate">ไวยากรณ์ภาษาอังกฤษ (เริ่มจาก 0)</span>
              </h1>
            </div>

            <div
              role="tablist"
              aria-label="หมวดไวยากรณ์"
              className="grid grid-cols-2 sm:grid-cols-4 gap-1 bg-[#0d1322] p-1.5 rounded-2xl border border-slate-800 shadow-lg shadow-black/30 w-full lg:w-auto"
            >
              {HUB_TABS.map((tab, idx) => {
                const Icon = tab.icon;
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    id={`grammar-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`grammar-panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    type="button"
                    onClick={() => switchTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`vj-focus relative min-h-10 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 overflow-hidden ${
                      selected ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {selected && (
                      <>
                        <motion.span
                          layoutId="grammar-spotlight-pill"
                          transition={VJ_SPRING_GENTLE}
                          className="absolute inset-0 rounded-xl bg-[#141c31] border border-emerald-400/35"
                        />
                        <motion.span
                          layoutId="grammar-spotlight-bar"
                          transition={VJ_SPRING_GENTLE}
                          aria-hidden="true"
                          className="absolute top-0 inset-x-3 h-[2.5px] rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
                        />
                        <motion.span
                          layoutId="grammar-spotlight-beam"
                          transition={VJ_SPRING_GENTLE}
                          aria-hidden="true"
                          className="vj-spotlight-beam pointer-events-none absolute inset-x-0.5 top-0 bottom-0"
                        />
                      </>
                    )}
                    <Icon
                      className={`w-4 h-4 shrink-0 relative z-10 ${selected ? 'text-emerald-300' : ''}`}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          <AnimatePresence mode="wait">
            {/* ═══ TAB 1: PLAIN-THAI 20 LESSONS (SUMMARY + 1-BY-1 10-QUESTION PRACTICE) ═══ */}
            {activeTab === 'exercises' && (
              <motion.div
                key="panel-exercises"
                role="tabpanel"
                id="grammar-panel-exercises"
                aria-labelledby="grammar-tab-exercises"
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                {/* Bento Hero: Next Mission + 20-Lesson Quick Jump Grid */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                  <div className="lg:col-span-8 vj-surface-elevated rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
                    />

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[11px] font-bold">
                          <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                          {passedCoreCount === UNIFIED_COURSE_PATH.length
                            ? 'ผ่านครบทั้ง 20 บทแล้ว!'
                            : 'บทถัดไปที่แนะนำ'}
                        </span>
                        <span className="text-xs font-semibold text-slate-400">
                          อ่านสรุปภาษาไทยง่าย ๆ แล้วทำแบบฝึกทีละข้อ (10 ข้อ • ผ่าน 80%)
                        </span>
                      </div>
                      <h2 className="vj-heading text-xl sm:text-2xl font-bold text-white">
                        บทที่ {nextRecommendedStep.order}: {nextRecommendedStep.titleTh}
                      </h2>
                      <p className="vj-body text-xs sm:text-sm text-slate-300">
                        {nextRecommendedStep.shortDescTh}
                      </p>

                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <Link
                          href={`/grammar/practice/${nextRecommendedStep.order}?view=summary`}
                          className="vj-focus min-h-11 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-black transition"
                        >
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                          <span>อ่านสรุปก่อนทำ (2 นาที)</span>
                        </Link>
                        <Link
                          href={`/grammar/practice/${nextRecommendedStep.order}`}
                          className="vj-focus min-h-11 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-slate-950 text-sm font-black transition shadow-lg shadow-emerald-950/40"
                        >
                          <span>ทำแบบฝึก 10 ข้อเลย</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-300">ความก้าวหน้าทั้งหมด (ผ่าน ≥80%)</span>
                        <span className="text-emerald-300 font-black tabular-nums">
                          {passedCoreCount} / {UNIFIED_COURSE_PATH.length} บท ({progressPercent}%)
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-valuenow={progressPercent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="ความก้าวหน้าเส้นทางไวยากรณ์"
                        className="w-full h-2.5 rounded-full bg-[#090e1a] border border-slate-800 overflow-hidden"
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercent}%` }}
                          transition={VJ_SPRING_GENTLE}
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-400"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Quick Jump 1–20 Stamp Grid */}
                  <div className="lg:col-span-4 vj-surface rounded-3xl p-5 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="vj-heading text-sm font-bold text-white">
                        ข้ามไปบทที่ครูสั่ง (1–20)
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-black tabular-nums">
                        {passedCoreCount}/20
                      </span>
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                      {UNIFIED_COURSE_PATH.map((step) => {
                        const m = masteryMap[step.kbLessonId];
                        const passed = Boolean(m && (m.is_mastered || m.best_score_percent >= 80));
                        const isNext = step.order === nextRecommendedStep.order && !passed;
                        return (
                          <Link
                            key={step.order}
                            href={`/grammar/practice/${step.order}?view=summary`}
                            title={`บทที่ ${step.order}: ${step.titleTh}`}
                            className={`vj-focus h-9 rounded-xl border flex items-center justify-center text-xs font-black tabular-nums transition ${
                              passed
                                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30'
                                : isNext
                                  ? 'bg-sky-500/20 border-sky-400/60 text-sky-200 hover:bg-sky-500/30'
                                  : 'bg-[#090e1a] border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
                            }`}
                          >
                            {step.order}
                          </Link>
                        );
                      })}
                    </div>

                    <p className="text-[11px] text-slate-400">
                      กดเลขบทที่ต้องการได้เลย • เขียว = ผ่านแล้ว
                    </p>
                  </div>
                </section>

                {/* 4 Clear Plain-Thai Groups × 20 Numbered Lessons */}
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
                        <h3 className="vj-heading text-sm sm:text-base font-bold text-sky-300">
                          {phase.phaseTitle}
                        </h3>
                        <span className="text-xs font-bold text-slate-400 tabular-nums">
                          ผ่าน {passedInPhase}/{phase.steps.length}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {phase.steps.map((step) => {
                          const m = masteryMap[step.kbLessonId];
                          const passed = Boolean(
                            m && (m.is_mastered || m.best_score_percent >= 80),
                          );
                          const isNext = step.order === nextRecommendedStep.order && !passed;

                          return (
                            <article
                              key={step.order}
                              className={`vj-card-interactive p-4 flex flex-col justify-between gap-3.5 ${
                                passed
                                  ? 'border-emerald-500/35'
                                  : isNext
                                    ? 'border-sky-400/55'
                                    : ''
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <div
                                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black shrink-0 border tabular-nums ${
                                    passed
                                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                                      : isNext
                                        ? 'bg-sky-500/15 text-sky-300 border-sky-400/45'
                                        : 'bg-[#090e1a] text-slate-300 border-slate-800'
                                  }`}
                                >
                                  {passed ? (
                                    <CheckCircle2
                                      className="w-5 h-5 text-emerald-400"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    String(step.order).padStart(2, '0')
                                  )}
                                </div>

                                <div className="min-w-0 flex-1 space-y-1">
                                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                                    <span className="text-[11px] font-bold text-sky-300">
                                      บทที่ {step.order} •{' '}
                                      <span className="text-slate-400 font-semibold">
                                        {step.englishRef}
                                      </span>
                                    </span>
                                    {m ? (
                                      <span
                                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border tabular-nums ${
                                          passed
                                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                                            : 'bg-amber-500/15 text-amber-300 border-amber-400/35'
                                        }`}
                                      >
                                        {passed ? 'ผ่านแล้ว' : 'ยังไม่ผ่าน'} {m.best_score_percent}%
                                      </span>
                                    ) : isNext ? (
                                      <span className="px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-200 border border-sky-400/40 text-[10px] font-bold">
                                        แนะนำทำต่อ
                                      </span>
                                    ) : null}
                                  </div>
                                  <h4 className="vj-heading text-sm sm:text-base font-bold text-white">
                                    {step.titleTh}
                                  </h4>
                                  <p className="vj-body text-xs text-slate-400">
                                    {step.shortDescTh}
                                  </p>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-2 pt-1">
                                <Link
                                  href={`/grammar/practice/${step.order}?view=summary`}
                                  className="vj-focus min-h-11 inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700/80 text-sky-200 text-xs font-bold transition"
                                >
                                  📖 อ่านสรุปก่อนทำ
                                </Link>
                                <Link
                                  href={`/grammar/practice/${step.order}`}
                                  className={`vj-focus min-h-11 flex-1 min-w-[140px] inline-flex items-center justify-center px-3.5 py-2 rounded-xl text-xs font-black transition ${
                                    passed
                                      ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-200'
                                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                                  }`}
                                >
                                  {passed ? '🔁 ทำซ้ำ (10 ข้อ)' : '✏️ ทำแบบฝึก 10 ข้อ'}
                                </Link>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </motion.div>
            )}

            {/* ═══ TAB: 10 CHAPTERS / 40 SUB-LESSONS (G01.1–G10.4) ═══ */}
            {activeTab === 'curriculum40' && (
              <motion.div
                key="panel-curriculum40"
                role="tabpanel"
                id="grammar-panel-curriculum40"
                aria-labelledby="grammar-tab-curriculum40"
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4"
              >
                <LazyCurriculum40Board
                  masteryMap={masteryMap}
                  onOpenAdvanced={() => switchTab('advanced')}
                />
              </motion.div>
            )}

            {/* ═══ TAB 2: 4 CORE UNGRADED PRACTICE GAMES ═══ */}
            {activeTab === 'games' && (
              <motion.div
                key="panel-games"
                role="tabpanel"
                id="grammar-panel-games"
                aria-labelledby="grammar-tab-games"
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <section className="vj-surface-elevated rounded-3xl border-violet-500/30 p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="vj-heading text-lg sm:text-xl font-bold text-white">
                        🎮 เกมฝึกไวยากรณ์ (เล่นสนุก ไม่เก็บคะแนน)
                      </h2>
                    </div>
                    <p className="vj-body text-xs sm:text-sm text-slate-300">
                      เลือกฝึกเฉพาะบทที่เพิ่งเรียนในห้อง หรือคละทุกบทก็ได้ สุ่มโจทย์ใหม่ทุกรอบ
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    <label
                      htmlFor="hub-game-topic"
                      className="text-xs font-bold text-slate-300 shrink-0"
                    >
                      เลือกบทที่จะฝึก:
                    </label>
                    <select
                      id="hub-game-topic"
                      value={selectedGameModule}
                      onChange={(e) => setSelectedGameModule(e.target.value)}
                      className="vj-focus min-h-10 flex-1 sm:flex-none px-3 py-2 rounded-xl bg-[#090e1a] border border-slate-700 text-xs font-bold text-white max-w-[280px]"
                    >
                      <option value="">คละทุกบท (บทที่ 1–20)</option>
                      {UNIFIED_COURSE_PATH.map((step) => (
                        <option key={step.order} value={step.kbModuleId}>
                          บทที่ {step.order}: {step.titleTh}
                        </option>
                      ))}
                    </select>
                  </div>
                </section>

                <GrammarGamesGrid moduleId={selectedGameModule || undefined} hideSupplemental />
              </motion.div>
            )}

            {activeTab === 'advanced' && (
              <motion.div
                key="advanced"
                role="tabpanel"
                id="grammar-panel-advanced"
                aria-labelledby="grammar-tab-advanced"
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4"
              >
                <div className="vj-surface-elevated p-5 border-indigo-500/30">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-indigo-300" />
                    การเรียนขั้นสูง (A-M01–A-M12 / C1–C2)
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    แยกโหลดแบบ Dynamic Import (Lazy Loading) เพื่อไม่ให้มือถือของนักเรียนระดับพื้นฐานต้องโหลดเนื้อหาขั้นสูงล่วงหน้า
                  </p>
                </div>
                <LazyAdvancedLibrary masteryMap={masteryMap} initialCurriculum="advanced" />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
