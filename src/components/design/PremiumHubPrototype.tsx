'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Gamepad2,
  Gift,
  GraduationCap,
  Layers,
  Play,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { UNIFIED_COURSE_PATH } from '@/lib/grammar/unifiedCourseMeta';
import { GRAMMAR_GAMES_CATALOG } from '@/lib/grammar/gamesCatalog';
import {
  VJ_SPRING_GENTLE,
  celebrationPopVariants,
  panelVariants,
  staggerItemVariants,
  staggerListVariants,
} from '@/lib/design/motion';
import { StatePanel } from '@/components/ui/StatePanel';

type PrototypeTab = 'learn' | 'games' | 'teacher_preview';
type PreviewUiState = 'live' | 'loading' | 'empty' | 'error' | 'success';

interface MasterySummary {
  lesson_id: string;
  best_score_percent: number;
  is_mastered: boolean;
}

const TABS: Array<{
  id: PrototypeTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'learn', label: 'แบบฝึกหัด 20 บท', icon: ClipboardCheck },
  { id: 'games', label: 'เกมฝึกสนุก', icon: Gamepad2 },
  { id: 'teacher_preview', label: 'ตัวอย่างหน้าครู', icon: Users },
];

const PHASE_META = [
  { phase: 1, label: 'ช่วง 1: พื้นฐานประโยค', color: 'bg-emerald-400', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' },
  { phase: 2, label: 'ช่วง 2: Tenses หลัก', color: 'bg-sky-400', badge: 'bg-sky-500/15 text-sky-300 border-sky-400/30' },
  { phase: 3, label: 'ช่วง 3: โครงสร้างขยาย', color: 'bg-violet-400', badge: 'bg-violet-500/15 text-violet-300 border-violet-400/30' },
  { phase: 4, label: 'ช่วง 4: ตะลุยโจทย์ O-NET', color: 'bg-amber-400', badge: 'bg-amber-500/15 text-amber-300 border-amber-400/30' },
] as const;

export default function PremiumHubPrototype() {
  const [activeTab, setActiveTab] = useState<PrototypeTab>('learn');
  const [phaseFilter, setPhaseFilter] = useState<number>(0); // 0 = all
  const [previewState, setPreviewState] = useState<PreviewUiState>('live');
  const [isCardFlipped, setIsCardFlipped] = useState<boolean>(false);
  const [isRewardOpened, setIsRewardOpened] = useState<boolean>(false);
  const [masteryMap, setMasteryMap] = useState<Record<string, MasterySummary>>({});
  const [loadingRealProgress, setLoadingRealProgress] = useState<boolean>(true);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Fetch REAL student progress from existing API (never mock business data)
  useEffect(() => {
    let active = true;
    fetch('/api/grammar/progress')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.mastery)) return;
        const map: Record<string, MasterySummary> = {};
        for (const row of data.mastery as MasterySummary[]) {
          map[row.lesson_id] = row;
        }
        setMasteryMap(map);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingRealProgress(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const passedCount = useMemo(
    () =>
      UNIFIED_COURSE_PATH.filter((step) => {
        const m = masteryMap[step.kbLessonId];
        return m && (m.is_mastered || m.best_score_percent >= 80);
      }).length,
    [masteryMap],
  );

  const nextStep = useMemo(
    () =>
      UNIFIED_COURSE_PATH.find((step) => {
        const m = masteryMap[step.kbLessonId];
        return !(m && (m.is_mastered || m.best_score_percent >= 80));
      }) ?? UNIFIED_COURSE_PATH[0],
    [masteryMap],
  );

  const visibleSteps = useMemo(
    () =>
      phaseFilter === 0
        ? UNIFIED_COURSE_PATH
        : UNIFIED_COURSE_PATH.filter((s) => s.phaseNumber === phaseFilter),
    [phaseFilter],
  );

  const phaseBreakdown = useMemo(
    () =>
      PHASE_META.map((pm) => {
        const lessons = UNIFIED_COURSE_PATH.filter((s) => s.phaseNumber === pm.phase);
        const passed = lessons.filter((s) => {
          const m = masteryMap[s.kbLessonId];
          return m && (m.is_mastered || m.best_score_percent >= 80);
        }).length;
        const pct = lessons.length > 0 ? Math.round((passed / lessons.length) * 100) : 0;
        return { ...pm, total: lessons.length, passed, pct };
      }),
    [masteryMap],
  );

  const progressPct = Math.round((passedCount / UNIFIED_COURSE_PATH.length) * 100);
  const coreGames = useMemo(
    () => GRAMMAR_GAMES_CATALOG.filter((g) => g.tier === 'core'),
    [],
  );

  // Full WAI-ARIA keyboard navigation for tabs (ArrowLeft / ArrowRight / Home / End)
  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TABS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(TABS[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen text-slate-100 pb-20"
        style={{ backgroundColor: 'var(--vj-surface-canvas)' }}
      >
        {/* ═══ STICKY COMPACT NAVIGATION BAR (adapted from IMG_6981) ═══ */}
        <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#070b14]/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                href="/grammar"
                className="vj-focus min-h-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0d1322] hover:bg-[#141c31] border border-slate-700/70 text-xs sm:text-sm font-bold text-slate-200 shrink-0 transition"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">กลับหน้าปัจจุบัน</span>
              </Link>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 shrink-0">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h1 className="vj-heading text-sm sm:text-base font-bold text-white truncate">
                    Vocab Journey — Premium Design Prototype
                  </h1>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[11px] font-bold text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Phase 4 Prototype • รออนุมัติก่อนขยายทั้งระบบ
              </span>
              <div className="px-3 py-1.5 rounded-xl bg-[#0d1322] border border-slate-800 text-xs font-bold text-amber-300 tabular-nums flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span>
                  {passedCount}/{UNIFIED_COURSE_PATH.length} บท
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          {/* ═══ PROTOTYPE STATE INSPECTOR (Review all 4 Design System States Live) ═══ */}
          <section
            aria-label="แผงทดสอบสถานะระบบ"
            className="vj-surface px-4 py-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Sparkles className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
              <span className="font-bold">ทดสอบสถานะ UI มาตรฐาน (Design System States):</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'live', label: 'ข้อมูลจริง (Live)' },
                  { id: 'loading', label: 'Loading Skeleton' },
                  { id: 'empty', label: 'Empty State' },
                  { id: 'error', label: 'Error + Retry' },
                  { id: 'success', label: 'Success State' },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setPreviewState(st.id)}
                  aria-pressed={previewState === st.id}
                  className={`vj-focus min-h-8 px-3 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                    previewState === st.id
                      ? 'bg-sky-500 text-slate-950 border-sky-400'
                      : 'bg-[#090e1a] text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </section>

          {/* ═══ BENTO GRID HERO (adapted from IMG_6986 + IMG_6980 + IMG_6949) ═══ */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Left 2x2 Dominant Hero Tile (lg:col-span-7) */}
            <div className="lg:col-span-7 vj-surface-elevated rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
                    <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                    ภารกิจถัดไปของคุณ
                  </span>
                  <span className="text-xs font-semibold text-slate-400 tabular-nums">
                    ผ่านเกณฑ์ ≥80% • สุ่ม 10 ข้อ/รอบ
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="vj-heading text-2xl sm:text-3xl font-bold text-white">
                    บทที่ {nextStep.order}: {nextStep.titleTh}
                  </h2>
                  <p className="vj-body text-sm sm:text-base text-slate-300 max-w-2xl">
                    {nextStep.shortDescTh}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={`/grammar/practice/${nextStep.order}`}
                    className="vj-focus min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-slate-950 text-sm font-black transition shadow-lg shadow-emerald-950/50"
                  >
                    <span>เริ่มทำแบบฝึก 10 ข้อ</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/grammar/lesson/${nextStep.kbLessonId}`}
                    className="vj-focus min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-bold transition"
                  >
                    <BookOpen className="w-4 h-4 text-sky-400" aria-hidden="true" />
                    <span>อ่านสรุป 2 นาที</span>
                  </Link>
                </div>
              </div>

              {/* Clean Mastery Progress Track */}
              <div className="pt-4 border-t border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-300">เส้นทางไวยากรณ์หลัก (ม.1–ม.3)</span>
                  <span className="text-emerald-300 tabular-nums">
                    {passedCount} / {UNIFIED_COURSE_PATH.length} บท ({progressPct}%)
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={progressPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="ความก้าวหน้าเส้นทางไวยากรณ์"
                  className="w-full h-2.5 rounded-full bg-[#090e1a] border border-slate-800 overflow-hidden"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPct}%` }}
                    transition={VJ_SPRING_GENTLE}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-400"
                  />
                </div>
              </div>
            </div>

            {/* Right Bento Stack (lg:col-span-5): 3D Flip Card + 2 Crisp 1x1 Tiles */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Top Tile: Accessible 3D Quick-Flip Formula Card */}
              <div className="vj-flip-scene min-h-[192px] flex">
                <button
                  type="button"
                  onClick={() => setIsCardFlipped((v) => !v)}
                  aria-pressed={isCardFlipped}
                  aria-label={
                    isCardFlipped
                      ? 'พลิกกลับไปดูสูตรจำของบทนี้'
                      : 'พลิกการ์ดดูตัวอย่างประโยคและจุดระวัง'
                  }
                  className="vj-focus w-full text-left cursor-pointer rounded-3xl"
                >
                  <div
                    data-flipped={isCardFlipped ? 'true' : 'false'}
                    className="vj-flip-card w-full h-full min-h-[192px]"
                  >
                    {/* Front Face */}
                    <div
                      aria-hidden={isCardFlipped}
                      className={`vj-flip-face absolute inset-0 vj-surface rounded-3xl p-4 sm:p-5 flex flex-col justify-between border-sky-500/30 ${
                        isCardFlipped ? 'pointer-events-none opacity-0 md:opacity-100' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-[11px] font-bold">
                          การ์ดทบทวนไว • 3D Flip
                        </span>
                        <RotateCw className="w-4 h-4 text-slate-400" aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5 py-2">
                        <p className="vj-heading text-base sm:text-lg font-bold text-white">
                          Present Simple (บทที่ 6)
                        </p>
                        <div className="px-3 py-1.5 rounded-xl bg-[#090e1a] border border-sky-500/30 font-mono text-xs sm:text-sm font-bold text-sky-300">
                          S + V.1 (เติม -s/-es เมื่อประธานเอกพจน์)
                        </div>
                      </div>
                      <p className="text-xs font-bold text-sky-300">
                        แตะเพื่อพลิกดูตัวอย่างและจุดผิดบ่อย →
                      </p>
                    </div>

                    {/* Back Face */}
                    <div
                      aria-hidden={!isCardFlipped}
                      className={`vj-flip-face vj-flip-back absolute inset-0 vj-surface-elevated rounded-3xl p-4 sm:p-5 flex flex-col justify-between border-emerald-500/35 ${
                        !isCardFlipped ? 'pointer-events-none opacity-0 md:opacity-100' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[11px] font-bold">
                          ตัวอย่าง &amp; จุดระวัง
                        </span>
                        <RotateCw className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 py-1 text-xs">
                        <div className="px-2.5 py-1.5 rounded-xl bg-[#090e1a] border border-slate-800">
                          <span className="font-bold text-white">She studies English.</span>
                          <span className="text-emerald-300 ml-1.5">(ประธานเอกพจน์)</span>
                        </div>
                        <div className="px-2.5 py-1.5 rounded-xl bg-rose-950/25 border border-rose-500/30 flex flex-wrap gap-x-2">
                          <span className="text-rose-300 line-through">✗ He don&apos;t like</span>
                          <span className="text-emerald-300 font-bold">✓ He doesn&apos;t like</span>
                        </div>
                      </div>
                      <p className="text-xs font-bold text-slate-400">
                        แตะอีกครั้งเพื่อพลิกกลับ
                      </p>
                    </div>
                  </div>
                </button>
              </div>

              {/* Bottom 2 Crisp 1x1 Bento Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {/* 1x1 Tile A: 20-Lesson Mastery Stamp Grid (adapted from IMG_6986) */}
                <div className="vj-surface rounded-3xl p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">สะสมตราผ่านบท</span>
                    <span className="text-xs font-black text-amber-300 tabular-nums">
                      {passedCount}/20
                    </span>
                  </div>
                  <div
                    className="grid grid-cols-5 gap-1.5"
                    aria-label={`ผ่านแล้ว ${passedCount} จาก 20 บท`}
                  >
                    {UNIFIED_COURSE_PATH.map((step) => {
                      const m = masteryMap[step.kbLessonId];
                      const done = Boolean(m && (m.is_mastered || m.best_score_percent >= 80));
                      const isCur = step.order === nextStep.order && !done;
                      return (
                        <span
                          key={step.order}
                          title={`บทที่ ${step.order}: ${step.titleTh}`}
                          className={`h-5 rounded-md border flex items-center justify-center text-[10px] font-bold tabular-nums transition ${
                            done
                              ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200'
                              : isCur
                                ? 'bg-sky-500/25 border-sky-400/60 text-sky-200'
                                : 'bg-[#090e1a] border-slate-800 text-slate-500'
                          }`}
                        >
                          {step.order}
                        </span>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    เขียว = ผ่าน ≥80% • ฟ้า = บทถัดไป
                  </p>
                </div>

                {/* 1x1 Tile B: Interactive Mastery Reward Unboxing Card (adapted from IMG_6949) */}
                <div className="vj-surface rounded-3xl p-4 flex flex-col justify-between gap-2 relative overflow-hidden border-amber-500/25">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                      <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>กล่องรางวัล ≥80%</span>
                    </span>
                    {isRewardOpened && (
                      <button
                        type="button"
                        onClick={() => setIsRewardOpened(false)}
                        aria-label="เล่นแอนิเมชันเปิดกล่องอีกครั้ง"
                        className="vj-focus inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#090e1a] border border-slate-700 text-[10px] font-bold text-slate-300 hover:text-white cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        <span>Replay</span>
                      </button>
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    {!isRewardOpened ? (
                      <motion.button
                        key="box-closed"
                        type="button"
                        onClick={() => setIsRewardOpened(true)}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="vj-focus flex-1 min-h-[88px] rounded-2xl bg-[#090e1a] border border-amber-400/30 hover:border-amber-300/60 p-3 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <span className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-300 flex items-center justify-center">
                          <Gift className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-black text-amber-200">
                          แตะเพื่อเปิดรางวัลตัวอย่าง
                        </span>
                      </motion.button>
                    ) : (
                      <motion.div
                        key="box-opened"
                        variants={celebrationPopVariants}
                        initial="initial"
                        animate="animate"
                        className="flex-1 min-h-[88px] rounded-2xl bg-emerald-950/35 border border-emerald-400/45 p-3 flex flex-col items-center justify-center text-center gap-1"
                      >
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 text-[10px] font-black">
                          <Award className="w-3 h-3" aria-hidden="true" />
                          MASTERY BADGE
                        </span>
                        <p className="vj-heading text-sm font-bold text-white">
                          ผ่านเกณฑ์บทที่ {nextStep.order}!
                        </p>
                        <p className="text-[11px] text-emerald-300 font-semibold">
                          +25 XP • ปลดล็อกบทถัดไป
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* ═══ SPOTLIGHT BEAM WAI-ARIA TABLIST (adapted from IMG_6952 + IMG_6954) ═══ */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="มุมมองระบบการเรียนรู้"
              className="inline-flex p-1.5 rounded-2xl bg-[#0d1322] border border-slate-800 shadow-lg shadow-black/40 gap-1 w-full sm:w-auto overflow-hidden"
            >
              {TABS.map((tab, idx) => {
                const Icon = tab.icon;
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    id={`proto-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`proto-panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`vj-focus relative flex-1 sm:flex-none min-h-11 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 overflow-hidden ${
                      selected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {selected && (
                      <>
                        {/* Soft dark-elevated pill backing */}
                        <motion.span
                          layoutId="vj-spotlight-pill"
                          transition={VJ_SPRING_GENTLE}
                          className="absolute inset-0 rounded-xl bg-[#141c31] border border-emerald-400/35"
                        />
                        {/* Top crisp light bar */}
                        <motion.span
                          layoutId="vj-spotlight-bar"
                          transition={VJ_SPRING_GENTLE}
                          aria-hidden="true"
                          className="absolute top-0 inset-x-4 h-[2.5px] rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
                        />
                        {/* Subtle downward spotlight cone (IMG_6952 signature) */}
                        <motion.span
                          layoutId="vj-spotlight-cone"
                          transition={VJ_SPRING_GENTLE}
                          aria-hidden="true"
                          className="vj-spotlight-beam pointer-events-none absolute inset-x-1 top-0 bottom-0"
                        />
                      </>
                    )}
                    <Icon
                      className={`w-4 h-4 relative z-10 shrink-0 ${
                        selected ? 'text-emerald-300' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {activeTab === 'learn' && previewState === 'live' && (
              <div className="flex flex-wrap gap-1.5" aria-label="กรองตามช่วงการเรียน">
                {[
                  { id: 0, label: 'ทั้งหมด (20)' },
                  { id: 1, label: 'ช่วง 1: พื้นฐาน' },
                  { id: 2, label: 'ช่วง 2: Tenses' },
                  { id: 3, label: 'ช่วง 3: โครงสร้าง' },
                  { id: 4, label: 'ช่วง 4: O-NET' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={phaseFilter === f.id}
                    onClick={() => setPhaseFilter(f.id)}
                    className={`vj-focus min-h-9 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      phaseFilter === f.id
                        ? 'bg-sky-500/20 text-sky-200 border-sky-400/50'
                        : 'bg-[#0d1322] text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ═══ TAB PANEL CONTENT WITH SMOOTH MOTION TRANSITIONS ═══ */}
          <AnimatePresence mode="wait">
            {/* Non-live preview states for design review */}
            {previewState !== 'live' ? (
              <motion.div
                key={`state-${previewState}`}
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <StatePanel
                  variant={previewState}
                  title={
                    previewState === 'empty'
                      ? 'ยังไม่มีบทเรียนที่ตรงกับตัวกรองนี้'
                      : previewState === 'error'
                        ? 'ไม่สามารถโหลดคะแนนจากเซิร์ฟเวอร์ได้'
                        : previewState === 'success'
                          ? 'เยี่ยมมาก! คุณผ่านเกณฑ์ 80% แล้ว'
                          : undefined
                  }
                  description={
                    previewState === 'empty'
                      ? 'ลองล้างตัวกรองเพื่อแสดงบทเรียนหลักทั้ง 20 บท'
                      : previewState === 'success'
                        ? 'ระบบบันทึกคะแนนสูงสุดของคุณเรียบร้อยแล้ว พร้อมไปบทถัดไปได้เลย'
                        : undefined
                  }
                  actionLabel="กลับสู่ข้อมูลจริง (Live)"
                  onAction={() => setPreviewState('live')}
                />
              </motion.div>
            ) : activeTab === 'learn' ? (
              <motion.section
                key={`panel-learn-${phaseFilter}`}
                role="tabpanel"
                id="proto-panel-learn"
                aria-labelledby="proto-tab-learn"
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4"
              >
                {loadingRealProgress ? (
                  <StatePanel variant="loading" skeletonCount={4} />
                ) : (
                  <motion.div
                    variants={staggerListVariants}
                    initial="initial"
                    animate="animate"
                    className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
                  >
                    {visibleSteps.map((step) => {
                      const m = masteryMap[step.kbLessonId];
                      const passed = Boolean(m && (m.is_mastered || m.best_score_percent >= 80));
                      const isNext = step.order === nextStep.order && !passed;

                      return (
                        <motion.article
                          key={step.order}
                          variants={staggerItemVariants}
                          className={`vj-card-interactive p-4 flex flex-col justify-between gap-4 ${
                            passed
                              ? 'border-emerald-500/35'
                              : isNext
                                ? 'border-sky-400/55'
                                : ''
                          }`}
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <div
                              className={`w-11 h-11 rounded-xl flex items-center justify-center text-sm font-black shrink-0 border tabular-nums ${
                                passed
                                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                                  : isNext
                                    ? 'bg-sky-500/15 text-sky-300 border-sky-400/45'
                                    : 'bg-[#090e1a] text-slate-300 border-slate-800'
                              }`}
                            >
                              {passed ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                              ) : (
                                String(step.order).padStart(2, '0')
                              )}
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-[11px] font-bold text-slate-400">
                                  บทที่ {step.order}
                                </span>
                                {m ? (
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold border tabular-nums ${
                                      passed
                                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                                        : 'bg-amber-500/15 text-amber-300 border-amber-400/35'
                                    }`}
                                  >
                                    {passed ? 'ผ่านแล้ว' : 'ยังไม่ผ่าน'} {m.best_score_percent}%
                                  </span>
                                ) : isNext ? (
                                  <span className="px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-200 border border-sky-400/40 text-[11px] font-bold">
                                    แนะนำทำต่อ
                                  </span>
                                ) : (
                                  <span className="text-[11px] font-semibold text-slate-500">
                                    พร้อมทำ
                                  </span>
                                )}
                              </div>
                              <h3 className="vj-heading text-base font-bold text-white">
                                {step.titleTh}
                              </h3>
                              <p className="vj-body text-xs text-slate-400">
                                {step.shortDescTh}
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Link
                              href={`/grammar/practice/${step.order}`}
                              className={`vj-focus min-h-11 flex-1 inline-flex items-center justify-center px-3.5 py-2 rounded-xl text-xs font-black transition ${
                                passed
                                  ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-200'
                                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                              }`}
                            >
                              {passed ? 'ทำซ้ำ (10 ข้อ)' : 'ทำแบบฝึก 10 ข้อ'}
                            </Link>
                            <Link
                              href={`/grammar/lesson/${step.kbLessonId}`}
                              className="vj-focus min-h-11 inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-xs font-bold transition"
                            >
                              อ่านสรุป
                            </Link>
                          </div>
                        </motion.article>
                      );
                    })}
                  </motion.div>
                )}
              </motion.section>
            ) : activeTab === 'games' ? (
              <motion.section
                key="panel-games"
                role="tabpanel"
                id="proto-panel-games"
                aria-labelledby="proto-tab-games"
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="vj-heading text-base sm:text-lg font-bold text-white">
                    4 เกมฝึกสนุกสำหรับ ม.1–ม.3 (ไม่เก็บคะแนน)
                  </h2>
                  <Link
                    href="/grammar?tab=games"
                    className="text-xs font-bold text-violet-300 hover:text-violet-200"
                  >
                    ดูครบทั้ง 8 เกม →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {coreGames.map((game) => (
                    <Link
                      key={game.id}
                      href={`/grammar/games/${game.id}`}
                      className="vj-focus vj-card-interactive p-5 flex flex-col justify-between gap-4 border-violet-500/25 hover:border-violet-400/50"
                    >
                      <div className="space-y-2">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-300 text-[11px] font-bold">
                          {game.targetGradesTh} • ไม่เก็บคะแนน
                        </span>
                        <h3 className="vj-heading text-base font-bold text-white">
                          {game.titleTh}
                        </h3>
                        <p className="vj-body text-xs text-slate-400">{game.descriptionTh}</p>
                      </div>
                      <span className="text-xs font-black text-sky-300 inline-flex items-center gap-1">
                        <span>เริ่มเล่น</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </motion.section>
            ) : (
              /* Enterprise Dashboard Cohesion Preview (adapted from IMG_6999) */
              <motion.section
                key="panel-teacher"
                role="tabpanel"
                id="proto-panel-teacher"
                aria-labelledby="proto-tab-teacher"
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4"
              >
                <div className="vj-surface p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="vj-heading text-lg font-bold text-white flex items-center gap-2">
                        <Layers className="w-5 h-5 text-sky-400" aria-hidden="true" />
                        <span>ตัวอย่างภาษาการออกแบบฝั่งครู (Enterprise Analytics Cohesion)</span>
                      </h2>
                      <p className="vj-body text-xs sm:text-sm text-slate-400">
                        นำโครงสร้าง KPI Strip + แถบความคืบหน้าแยกช่วงจาก Reference Dashboard มาใช้ในโทนสีเดียวกัน เพื่อตัดสินใจหน้าห้องได้ใน 3 วินาที
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href="/admin/teach"
                        className="vj-focus min-h-10 inline-flex items-center px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition"
                      >
                        ไปโหมดสอนจริง →
                      </Link>
                      <Link
                        href="/admin/grammar"
                        className="vj-focus min-h-10 inline-flex items-center px-4 py-2 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition"
                      >
                        ดูตารางคะแนนจริง →
                      </Link>
                    </div>
                  </div>

                  {/* KPI Summary Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-2xl bg-[#090e1a] border border-slate-800 space-y-1">
                      <p className="text-xs font-bold text-slate-400">เส้นทางสอนหลัก</p>
                      <p className="vj-heading text-2xl font-bold text-white tabular-nums">
                        {UNIFIED_COURSE_PATH.length} บท
                      </p>
                      <p className="text-[11px] text-emerald-300 font-semibold">
                        ทุกห้องเริ่มบทที่ 1 ตรงกัน 100%
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#090e1a] border border-slate-800 space-y-1">
                      <p className="text-xs font-bold text-slate-400">ความสมดุลเฉลยทั้งคลัง</p>
                      <p className="vj-heading text-2xl font-bold text-sky-300 tabular-nums">
                        ~25% / ช้อยส์
                      </p>
                      <p className="text-[11px] text-slate-400 font-semibold">
                        กระจาย A / B / C / D + สับช้อยส์ทุกรอบ
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#090e1a] border border-slate-800 space-y-1">
                      <p className="text-xs font-bold text-slate-400">ขนาดโหลดหน้าแรก</p>
                      <p className="vj-heading text-2xl font-bold text-amber-300 tabular-nums">
                        0 MB KB
                      </p>
                      <p className="text-[11px] text-slate-400 font-semibold">
                        ตัดก้อน 7.15 MB ออกจากหน้าเริ่มต้นแล้ว
                      </p>
                    </div>
                  </div>

                  {/* Phase-by-Phase Progress Breakdown (IMG_6999 clean bar style — backed by real curriculum & progress) */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#090e1a] border border-slate-800 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="vj-heading text-sm font-bold text-white flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        <span>โครงสร้าง 4 ช่วงการเรียนรู้ (ข้อมูลจริงจากเส้นทางหลัก)</span>
                      </h3>
                      <span className="text-[11px] font-bold text-slate-400 tabular-nums">
                        เกณฑ์ผ่าน ≥80%
                      </span>
                    </div>

                    <div className="space-y-3">
                      {phaseBreakdown.map((item) => (
                        <div key={item.phase} className="space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${item.badge}`}
                              >
                                {item.label}
                              </span>
                              <span className="text-slate-400 tabular-nums">
                                {item.passed}/{item.total} บท
                              </span>
                            </div>
                            <span className="font-bold text-slate-200 tabular-nums">
                              {item.pct}%
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-[#141c31] overflow-hidden">
                            <div
                              className={`h-full rounded-full ${item.color} transition-all duration-300`}
                              style={{ width: `${Math.max(item.pct, 4)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
