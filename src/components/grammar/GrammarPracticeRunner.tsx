'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  RotateCcw,
  Scissors,
  Sparkles,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { PlainThaiLessonPack } from '@/lib/grammar/plainThaiLessonPack';
import type { TeachingQuestionSlide } from '@/data/grammar/types';
import {
  hashString,
  sampleQuestionsForRound,
  seededShuffle,
} from '@/lib/grammar/optionShuffle';
import {
  VJ_SPRING_GENTLE,
  celebrationPopVariants,
  panelVariants,
} from '@/lib/design/motion';
import { speakWithWebSpeech, cancelAudio } from '@/utils/audio';
import { puzzleAudio } from '@/lib/puzzle/puzzleAudio';

interface GrammarPracticeRunnerProps {
  pack: PlainThaiLessonPack;
  initialView?: 'summary' | 'quiz';
}

interface ShuffledChoiceOption {
  displayLabel: 'A' | 'B' | 'C' | 'D';
  canonicalIndex: 0 | 1 | 2 | 3;
  text: string;
  breakdown: string;
  isEliminated: boolean;
}

const CHOICE_LABELS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

function getShuffledChoicesForQuestion(
  q: TeachingQuestionSlide,
  seed: number,
): ShuffledChoiceOption[] {
  const indices: Array<0 | 1 | 2 | 3> = [0, 1, 2, 3];
  const order = seededShuffle(indices, seed ^ hashString(q.id));
  return order.map((canonicalIndex, pos) => ({
    displayLabel: CHOICE_LABELS[pos],
    canonicalIndex,
    text: q.choices[canonicalIndex],
    breakdown: q.choiceBreakdowns[canonicalIndex] ?? '',
    isEliminated: q.eliminatedIndices.includes(canonicalIndex),
  }));
}

export default function GrammarPracticeRunner({
  pack,
  initialView = 'quiz',
}: GrammarPracticeRunnerProps) {
  const { step, summary, questions: questionPool } = pack;
  const [viewMode, setViewMode] = useState<'summary' | 'quiz'>(initialView);
  const [seed, setSeed] = useState<number>(() => hashString(step.kbLessonId));
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Selected choice (before checking) and locked first-attempt checked answers
  const [draftChoice, setDraftChoice] = useState<Record<string, number>>({});
  const [checkedAnswers, setCheckedAnswers] = useState<
    Record<string, { chosenIndex: number; isCorrect: boolean }>
  >({});

  // Pre-answer & post-answer helper toggles (per user A2: available BEFORE answering!)
  const [openTranslation, setOpenTranslation] = useState<Record<string, boolean>>({});
  const [openVocab, setOpenVocab] = useState<Record<string, boolean>>({});
  const [openClue, setOpenClue] = useState<Record<string, boolean>>({});
  const [openApproach, setOpenApproach] = useState<Record<string, boolean>>({});
  const [openRule, setOpenRule] = useState<Record<string, boolean>>({});
  const [openElimination, setOpenElimination] = useState<Record<string, boolean>>({});

  // Round completion & server persistence
  const [showFinalSummary, setShowFinalSummary] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [bestScore, setBestScore] = useState<number | null>(null);

  useEffect(() => {
    setSeed(Math.floor(Math.random() * 2147483647) || 1);
  }, [step.order]);

  useEffect(() => {
    let active = true;
    fetch('/api/grammar/progress')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.mastery)) return;
        const row = data.mastery.find(
          (m: { lesson_id: string; best_score_percent: number }) =>
            m.lesson_id === step.kbLessonId,
        );
        if (row) setBestScore(Number(row.best_score_percent ?? 0));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [step.kbLessonId]);

  const roundQuestions = useMemo(
    () => sampleQuestionsForRound(questionPool, 10, seed),
    [questionPool, seed],
  );

  const currentQ = roundQuestions[currentIndex];
  const displayChoices = useMemo(() => {
    if (!currentQ) return [];
    return getShuffledChoicesForQuestion(currentQ, seed + currentIndex * 31);
  }, [currentQ, seed, currentIndex]);

  const checkedCount = roundQuestions.filter((q) => Boolean(checkedAnswers[q.id])).length;
  const correctCount = roundQuestions.filter((q) => checkedAnswers[q.id]?.isCorrect).length;
  const totalCount = roundQuestions.length;
  const scorePercent = Math.round((correctCount / Math.max(1, totalCount)) * 100);
  const passed = scorePercent >= 80;
  const progressPct = Math.round((checkedCount / Math.max(1, totalCount)) * 100);

  const currentChecked = currentQ ? checkedAnswers[currentQ.id] : undefined;
  const currentDraft = currentQ ? draftChoice[currentQ.id] : undefined;

  const speakSentence = (text: string) => {
    cancelAudio();
    speakWithWebSpeech(text);
  };

  const handleCheckCurrent = () => {
    if (!currentQ || currentDraft === undefined || currentChecked) return;
    const isCorrect = currentDraft === currentQ.correctIndex;
    setCheckedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: { chosenIndex: currentDraft, isCorrect },
    }));
    if (isCorrect) {
      puzzleAudio.playWordSuccess();
    } else {
      puzzleAudio.playSelect();
    }
  };

  const handleFinishRound = async () => {
    setShowFinalSummary(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (passed) puzzleAudio.playStageClear();
    else puzzleAudio.playWordSuccess();

    const payloadAnswers = roundQuestions.map((q) => ({
      questionId: q.id,
      answer: String(checkedAnswers[q.id]?.chosenIndex ?? -1),
    }));

    setSubmitting(true);
    try {
      const res = await fetch('/api/grammar/attempt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: step.kbLessonId,
          mode: 'assessment',
          answers: payloadAnswers,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setPersisted(Boolean(data.persisted));
        if (data.persisted) {
          setBestScore((prev) => (prev === null ? scorePercent : Math.max(prev, scorePercent)));
        }
      } else {
        setPersisted(false);
      }
    } catch {
      setPersisted(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < totalCount) {
      setCurrentIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleFinishRound();
    }
  };

  const handleRestartRound = () => {
    setDraftChoice({});
    setCheckedAnswers({});
    setOpenTranslation({});
    setOpenVocab({});
    setOpenClue({});
    setOpenApproach({});
    setOpenRule({});
    setOpenElimination({});
    setShowFinalSummary(false);
    setPersisted(null);
    setCurrentIndex(0);
    setSeed(Math.floor(Math.random() * 2147483647) || Date.now());
    setViewMode('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cleanSpeechText = useMemo(() => {
    if (!currentQ) return '';
    return currentQ.prompt
      .replace(
        /_{2,}|\.{3,}/g,
        currentChecked ? currentQ.choices[currentQ.correctIndex] : 'blank',
      )
      .replace(/\s+/g, ' ')
      .trim();
  }, [currentQ, currentChecked]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070b14] text-slate-100 pb-20">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 bg-[#070b14]/95 backdrop-blur-md border-b border-slate-800/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5">
            <Link
              href="/grammar"
              className="vj-focus min-h-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0d1322] hover:bg-[#141c31] border border-slate-700/80 text-xs sm:text-sm font-bold text-slate-200 transition"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>กลับหน้ารวม 20 บท</span>
            </Link>

            <div className="flex items-center gap-2">
              {bestScore !== null && (
                <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold tabular-nums">
                  คะแนนสูงสุด: {bestScore}%
                </span>
              )}
              <span className="px-2.5 py-1 rounded-xl bg-[#0d1322] border border-slate-700 text-sky-300 text-xs font-bold tabular-nums">
                ตรวจแล้ว {checkedCount}/{totalCount} ข้อ
              </span>
            </div>
          </div>

          <div className="w-full h-1 bg-[#090e1a] overflow-hidden">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={VJ_SPRING_GENTLE}
              className="h-full bg-gradient-to-r from-emerald-400 to-sky-400"
            />
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 space-y-5">
          {/* Lesson Title + Clean 2-Mode Switcher (อ่านสรุปก่อนทำ | ทำแบบฝึก 10 ข้อ) */}
          <section className="vj-surface-elevated rounded-3xl p-5 space-y-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
                  บทที่ {step.order} จาก 20
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {step.englishRef}
                </span>
              </div>
              <h1 className="vj-heading text-xl sm:text-2xl font-bold text-white">
                {step.titleTh}
              </h1>
              <p className="vj-body text-xs sm:text-sm text-slate-300">{step.shortDescTh}</p>
            </div>

            <div
              role="tablist"
              aria-label="เลือกโหมดการเรียนในบทนี้"
              className="grid grid-cols-2 gap-1.5 bg-[#090e1a] p-1.5 rounded-2xl border border-slate-800"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'summary'}
                onClick={() => setViewMode('summary')}
                className={`vj-focus min-h-11 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center justify-center gap-2 ${
                  viewMode === 'summary'
                    ? 'bg-sky-500 text-slate-950 font-black shadow'
                    : 'text-slate-300 hover:text-white hover:bg-[#141c31]'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>อ่านสรุปก่อนทำ (3 ขั้นง่าย ๆ)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'quiz'}
                onClick={() => setViewMode('quiz')}
                className={`vj-focus min-h-11 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center justify-center gap-2 ${
                  viewMode === 'quiz'
                    ? 'bg-emerald-500 text-slate-950 font-black shadow'
                    : 'text-slate-300 hover:text-white hover:bg-[#141c31]'
                }`}
              >
                <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>ทำแบบฝึก 10 ข้อ (ทีละข้อ)</span>
              </button>
            </div>
          </section>

          {/* ═══ MODE 1: BEGINNER PLAIN-THAI 3-CARD SUMMARY (Zero Abbreviations!) ═══ */}
          {viewMode === 'summary' && (
            <div className="space-y-4">
              {/* Card 1: ใช้ตอนไหน + สูตรจำภาษาไทยเต็ม */}
              <section className="vj-surface rounded-3xl p-5 sm:p-6 space-y-4">
                <h2 className="vj-heading text-lg font-bold text-sky-300 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>1. บทนี้ใช้ตอนไหน และสูตรจำภาษาไทยเต็ม (ไม่มีตัวย่อ)</span>
                </h2>
                <p className="vj-body text-sm text-slate-200">{summary.whenToUseTh}</p>

                {summary.goldenTrickTh && (
                  <div className="p-4 rounded-2xl bg-emerald-950/35 border border-emerald-400/35 space-y-1">
                    <p className="text-xs font-bold text-emerald-300">💡 ทริกจำให้แม่นใน 10 วินาที:</p>
                    <p className="vj-body text-sm font-bold text-white">{summary.goldenTrickTh}</p>
                  </div>
                )}

                {summary.keyFormulas.length > 0 && (
                  <div className="space-y-3">
                    {summary.keyFormulas.map((kf, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-[#090e1a] border border-slate-800 space-y-2"
                      >
                        <p className="text-xs font-bold text-sky-300">{kf.title}</p>
                        {kf.formula && (
                          <div className="px-3.5 py-2.5 rounded-xl bg-[#141c31] border border-sky-500/30 text-sm font-bold text-white">
                            {kf.formula}
                          </div>
                        )}
                        {kf.bullets.length > 0 && (
                          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5">
                            {kf.bullets.map((b, bIdx) => (
                              <li key={bIdx} className="leading-relaxed">
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Card 2: ตัวอย่างประโยคพร้อมคำแปล + ปุ่มฟังเสียง */}
              {summary.examples.length > 0 && (
                <section className="vj-surface rounded-3xl p-5 sm:p-6 space-y-3.5">
                  <h2 className="vj-heading text-lg font-bold text-emerald-300 flex items-center gap-2">
                    <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>2. ตัวอย่างประโยคจริง (กดฟังเสียงได้)</span>
                  </h2>
                  <div className="space-y-2.5">
                    {summary.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-[#090e1a] border border-slate-800 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <p className="text-sm sm:text-base font-bold text-white">{ex.sentence}</p>
                          <p className="text-xs sm:text-sm text-emerald-300 font-semibold">
                            คำแปล: {ex.translation}
                          </p>
                          {ex.note && (
                            <p className="text-xs text-slate-400">สังเกต: {ex.note}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => speakSentence(ex.sentence)}
                          aria-label={`ฟังเสียงประโยค ${ex.sentence}`}
                          className="vj-focus min-h-10 px-3 py-1.5 rounded-xl bg-[#141c31] hover:bg-slate-800 border border-slate-700 text-sky-300 text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>ฟัง</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Card 3: จุดที่เด็กไทยพลาดบ่อย */}
              {summary.traps.length > 0 && (
                <section className="vj-surface rounded-3xl p-5 sm:p-6 space-y-3.5 border-amber-500/30">
                  <h2 className="vj-heading text-lg font-bold text-amber-300 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>3. จุดที่เด็กไทยชอบพลาด (จำไว้จะได้ไม่โดนหลอก!)</span>
                  </h2>
                  <div className="space-y-2.5">
                    {summary.traps.map((t, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-[#090e1a] border border-amber-500/25 space-y-1.5"
                      >
                        <p className="text-xs sm:text-sm font-bold text-rose-300">
                          ⚠️ สิ่งที่มักทำผิด: {t.trap}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-emerald-300">
                          ✅ วิธีจำให้ถูก: {t.howToFix}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('quiz');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="vj-focus w-full min-h-13 py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm sm:text-base font-black inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-950/40 transition"
                >
                  <span>เข้าใจแล้ว! ไปทำแบบฝึก 10 ข้อ (ทีละข้อ)</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* ═══ MODE 2: 1-QUESTION-AT-A-TIME INTERACTIVE QUIZ WITH FULL HELPERS ═══ */}
          {viewMode === 'quiz' && !showFinalSummary && currentQ && (
            <div className="space-y-4">
              {/* 1–10 Question Stepper Strip */}
              <div className="vj-surface p-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-300 tabular-nums">
                  ข้อที่ <strong className="text-white">{currentIndex + 1}</strong> จาก {totalCount}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {roundQuestions.map((q, idx) => {
                    const chk = checkedAnswers[q.id];
                    const isCur = idx === currentIndex;
                    let cls = 'bg-[#090e1a] border-slate-800 text-slate-400 hover:border-slate-600';
                    if (chk) {
                      cls = chk.isCorrect
                        ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                        : 'bg-rose-500/20 border-rose-400/60 text-rose-200';
                    }
                    if (isCur) {
                      cls += ' ring-2 ring-sky-400';
                    }
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`ไปยังข้อที่ ${idx + 1}`}
                        className={`vj-focus w-8 h-8 rounded-lg border text-xs font-black tabular-nums cursor-pointer transition ${cls}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Single Focused Question Card */}
              <AnimatePresence mode="wait">
                <motion.article
                  key={currentQ.id}
                  variants={panelVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="vj-surface-elevated rounded-3xl p-5 sm:p-6 space-y-5"
                >
                  {/* Top Bar: Question Badge + Listen & Translate */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-xl bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-black tabular-nums">
                      ข้อที่ {currentIndex + 1} / {totalCount}
                    </span>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakSentence(cleanSpeechText)}
                        className="vj-focus min-h-9 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700 text-sky-300 text-xs font-bold cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>ฟังเสียงโจทย์</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={Boolean(openTranslation[currentQ.id])}
                        onClick={() =>
                          setOpenTranslation((p) => ({
                            ...p,
                            [currentQ.id]: !p[currentQ.id],
                          }))
                        }
                        className={`vj-focus min-h-9 px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition ${
                          openTranslation[currentQ.id]
                            ? 'bg-sky-500 text-slate-950 border-sky-400'
                            : 'bg-[#090e1a] hover:bg-slate-800 border-slate-700 text-slate-200'
                        }`}
                      >
                        💬 {openTranslation[currentQ.id] ? 'ซ่อนคำแปลโจทย์' : 'แปลโจทย์เป็นไทย'}
                      </button>
                    </div>
                  </div>

                  {/* Optional Passage Context (e.g. Dialogue / Short Reading) */}
                  {currentQ.passageContext && (
                    <div className="p-4 rounded-2xl bg-[#090e1a] border border-amber-400/30 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-amber-300">
                          📄 ข้อความประกอบโจทย์
                        </span>
                        <button
                          type="button"
                          onClick={() => speakSentence(currentQ.passageContext || '')}
                          className="vj-focus px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Volume2 className="w-3 h-3" aria-hidden="true" /> ฟังข้อความ
                        </button>
                      </div>
                      <p className="text-sm text-slate-100 leading-relaxed whitespace-pre-line">
                        {currentQ.passageContext}
                      </p>
                      {(openTranslation[currentQ.id] || currentChecked) &&
                        currentQ.passageContextTranslation && (
                          <p className="text-xs text-amber-200/90 border-t border-slate-800 pt-2 leading-relaxed">
                            คำแปล: {currentQ.passageContextTranslation}
                          </p>
                        )}
                    </div>
                  )}

                  {/* Prompt */}
                  <div className="space-y-2.5">
                    <p className="vj-heading text-lg sm:text-2xl font-bold text-white whitespace-pre-line leading-relaxed">
                      {currentQ.prompt}
                    </p>
                    {openTranslation[currentQ.id] && (
                      <p className="text-sm text-sky-200 bg-sky-950/35 border border-sky-400/35 rounded-2xl px-4 py-2.5 leading-relaxed">
                        💬 <strong>คำแปลโจทย์:</strong> {currentQ.promptTranslation}
                      </p>
                    )}
                  </div>

                  {/* ═══ PRE-ANSWER SCAFFOLDING HELPERS (Openable Before Answering!) ═══ */}
                  <div className="space-y-2.5 pt-1 border-t border-slate-800/80">
                    <p className="text-[11px] font-bold text-slate-400">
                      ตัวช่วยคิด (กดเปิดดูได้ก่อนตอบ เพื่อฝึกมองโจทย์ให้เป็น):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {currentQ.essentialVocab && currentQ.essentialVocab.length > 0 && (
                        <button
                          type="button"
                          aria-pressed={Boolean(openVocab[currentQ.id])}
                          onClick={() =>
                            setOpenVocab((p) => ({ ...p, [currentQ.id]: !p[currentQ.id] }))
                          }
                          className={`vj-focus min-h-9 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            openVocab[currentQ.id]
                              ? 'bg-teal-400 text-slate-950 border-teal-300'
                              : 'bg-[#090e1a] hover:bg-slate-800 text-teal-300 border-teal-500/35'
                          }`}
                        >
                          🔤 แปลคำศัพท์ ({currentQ.essentialVocab.length})
                        </button>
                      )}

                      <button
                        type="button"
                        aria-pressed={Boolean(openClue[currentQ.id])}
                        onClick={() =>
                          setOpenClue((p) => ({ ...p, [currentQ.id]: !p[currentQ.id] }))
                        }
                        className={`vj-focus min-h-9 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          openClue[currentQ.id]
                            ? 'bg-amber-400 text-slate-950 border-amber-300'
                            : 'bg-[#090e1a] hover:bg-slate-800 text-amber-300 border-amber-500/35'
                        }`}
                      >
                        <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>1. จุดสังเกต</span>
                      </button>

                      {currentQ.howToApproach && currentQ.howToApproach.length > 0 && (
                        <button
                          type="button"
                          aria-pressed={Boolean(openApproach[currentQ.id])}
                          onClick={() =>
                            setOpenApproach((p) => ({
                              ...p,
                              [currentQ.id]: !p[currentQ.id],
                            }))
                          }
                          className={`vj-focus min-h-9 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            openApproach[currentQ.id]
                              ? 'bg-sky-400 text-slate-950 border-sky-300'
                              : 'bg-[#090e1a] hover:bg-slate-800 text-sky-300 border-sky-500/35'
                          }`}
                        >
                          🧠 2. วิธีมองโจทย์ทีละขั้น
                        </button>
                      )}

                      {currentQ.mustKnowRule && (
                        <button
                          type="button"
                          aria-pressed={Boolean(openRule[currentQ.id])}
                          onClick={() =>
                            setOpenRule((p) => ({ ...p, [currentQ.id]: !p[currentQ.id] }))
                          }
                          className={`vj-focus min-h-9 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            openRule[currentQ.id]
                              ? 'bg-violet-400 text-slate-950 border-violet-300'
                              : 'bg-[#090e1a] hover:bg-slate-800 text-violet-300 border-violet-500/35'
                          }`}
                        >
                          📌 3. กฎที่ต้องใช้
                        </button>
                      )}

                      <button
                        type="button"
                        aria-pressed={Boolean(openElimination[currentQ.id])}
                        onClick={() =>
                          setOpenElimination((p) => ({
                            ...p,
                            [currentQ.id]: !p[currentQ.id],
                          }))
                        }
                        className={`vj-focus min-h-9 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          openElimination[currentQ.id]
                            ? 'bg-rose-500 text-white border-rose-400'
                            : 'bg-[#090e1a] hover:bg-slate-800 text-rose-300 border-rose-500/35'
                        }`}
                      >
                        <Scissors className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>✂️ ตัด 2 ช้อยส์หลอก</span>
                      </button>
                    </div>

                    {/* Expanded Helper Boxes */}
                    {openVocab[currentQ.id] &&
                      currentQ.essentialVocab &&
                      currentQ.essentialVocab.length > 0 && (
                        <div className="p-3.5 rounded-2xl bg-teal-950/30 border border-teal-400/35 space-y-2">
                          <p className="text-xs font-bold text-teal-300">🔤 คำศัพท์ช่วยแปลในข้อนี้:</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {currentQ.essentialVocab.map((v, vIdx) => (
                              <div
                                key={vIdx}
                                className="px-3 py-2 rounded-xl bg-[#090e1a] border border-slate-800 text-xs flex items-center justify-between gap-2"
                              >
                                <span className="font-bold text-white">{v.term}</span>
                                <span className="text-teal-200 text-right">{v.meaning}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {openClue[currentQ.id] && (
                      <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-400/35 text-xs sm:text-sm text-amber-100 leading-relaxed">
                        <strong className="text-amber-300">🔍 1. จุดสังเกตในประโยค:</strong>{' '}
                        {currentQ.clueText}
                      </div>
                    )}

                    {openApproach[currentQ.id] &&
                      currentQ.howToApproach &&
                      currentQ.howToApproach.length > 0 && (
                        <div className="p-4 rounded-2xl bg-sky-950/30 border border-sky-400/35 space-y-2 text-xs sm:text-sm text-sky-100">
                          <p className="font-bold text-sky-300">🧠 2. วิธีมองโจทย์ทีละขั้น:</p>
                          <ol className="space-y-1.5">
                            {currentQ.howToApproach.map((st, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2.5 leading-relaxed">
                                <span className="w-5 h-5 rounded-md bg-sky-400 text-slate-950 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                                  {sIdx + 1}
                                </span>
                                <span>{st}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                    {openRule[currentQ.id] && currentQ.mustKnowRule && (
                      <div className="p-3.5 rounded-2xl bg-violet-950/30 border border-violet-400/35 text-xs sm:text-sm text-violet-100 leading-relaxed">
                        <strong className="text-violet-300">📌 3. กฎที่ต้องใช้ในข้อนี้:</strong>{' '}
                        {currentQ.mustKnowRule}
                      </div>
                    )}

                    {openElimination[currentQ.id] && currentQ.eliminationReason && (
                      <div className="p-3.5 rounded-2xl bg-rose-950/30 border border-rose-400/35 text-xs sm:text-sm text-rose-100 leading-relaxed">
                        <strong className="text-rose-300">✂️ วิธีตัดช้อยส์หลอก:</strong>{' '}
                        {currentQ.eliminationReason}
                      </div>
                    )}
                  </div>

                  {/* 4 Shuffled Choices */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {displayChoices.map((opt) => {
                      const isSelected = currentDraft === opt.canonicalIndex;
                      const isRightChoice = opt.canonicalIndex === currentQ.correctIndex;
                      const isUserLockedChoice = currentChecked?.chosenIndex === opt.canonicalIndex;
                      const isCrossedOut =
                        !currentChecked && openElimination[currentQ.id] && opt.isEliminated;

                      let btnStyle =
                        'bg-[#090e1a] border-slate-800 text-slate-200 hover:border-slate-500';
                      if (currentChecked) {
                        if (isRightChoice) {
                          btnStyle = 'bg-emerald-950/45 border-emerald-400 text-white';
                        } else if (isUserLockedChoice) {
                          btnStyle = 'bg-rose-950/45 border-rose-400 text-rose-100';
                        } else {
                          btnStyle = 'bg-[#090e1a] border-slate-800/70 text-slate-400 opacity-75';
                        }
                      } else if (isSelected) {
                        btnStyle = 'bg-sky-500/20 border-sky-400 text-white shadow-sm';
                      } else if (isCrossedOut) {
                        btnStyle =
                          'bg-[#090e1a] border-rose-500/25 text-slate-500 line-through opacity-50';
                      }

                      return (
                        <button
                          key={opt.canonicalIndex}
                          type="button"
                          disabled={Boolean(currentChecked)}
                          onClick={() =>
                            setDraftChoice((prev) => ({
                              ...prev,
                              [currentQ.id]: opt.canonicalIndex,
                            }))
                          }
                          className={`vj-focus min-h-14 text-left px-4 py-3.5 rounded-2xl border text-sm sm:text-base font-bold transition cursor-pointer disabled:cursor-default flex items-center gap-3 ${btnStyle}`}
                        >
                          <span className="w-7 h-7 rounded-lg bg-[#141c31] border border-slate-700 text-xs font-black flex items-center justify-center shrink-0">
                            {opt.displayLabel}
                          </span>
                          <span className="flex-1">{opt.text}</span>
                          {currentChecked && isRightChoice && (
                            <CheckCircle2
                              className="w-5 h-5 text-emerald-400 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {currentChecked && isUserLockedChoice && !isRightChoice && (
                            <XCircle
                              className="w-5 h-5 text-rose-400 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Action Button BEFORE Check */}
                  {!currentChecked && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <span className="text-xs text-slate-400">
                        {currentDraft === undefined
                          ? 'เลือกคำตอบ A, B, C หรือ D ก่อนกดตรวจ'
                          : 'กด "ตรวจคำตอบข้อนี้" เพื่อดูเฉลยละเอียดและวิธีคิด'}
                      </span>
                      <button
                        type="button"
                        disabled={currentDraft === undefined}
                        onClick={handleCheckCurrent}
                        className="vj-focus min-h-12 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-sm font-black cursor-pointer disabled:cursor-not-allowed transition"
                      >
                        ตรวจคำตอบข้อนี้ →
                      </button>
                    </div>
                  )}

                  {/* ═══ IMMEDIATE DETAILED EXPLANATION AFTER CHECKING THIS QUESTION ═══ */}
                  {currentChecked && (
                    <motion.div
                      variants={celebrationPopVariants}
                      initial="initial"
                      animate="animate"
                      className={`p-5 rounded-2xl border space-y-4 ${
                        currentChecked.isCorrect
                          ? 'bg-emerald-950/30 border-emerald-400/45'
                          : 'bg-rose-950/25 border-rose-400/45'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="vj-heading text-base sm:text-lg font-bold flex items-center gap-2">
                          {currentChecked.isCorrect ? (
                            <>
                              <CheckCircle2
                                className="w-5 h-5 text-emerald-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-emerald-200">เก่งมาก! ตอบถูกต้อง</span>
                            </>
                          ) : (
                            <>
                              <XCircle
                                className="w-5 h-5 text-rose-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-rose-200">
                                คำตอบที่ถูกคือ:{' '}
                                <strong className="text-white">
                                  {currentQ.choices[currentQ.correctIndex]}
                                </strong>
                              </span>
                            </>
                          )}
                        </p>
                      </div>

                      {/* Full Thai Translation */}
                      <div className="p-3 rounded-xl bg-[#090e1a] border border-slate-800 text-xs sm:text-sm text-sky-200">
                        <strong>💬 คำแปลประโยค:</strong> {currentQ.promptTranslation}
                      </div>

                      {/* Main Plain-Thai Explanation */}
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-emerald-300">💡 เฉลยละเอียด:</p>
                        <p className="vj-body text-sm text-slate-100">{currentQ.explanation}</p>
                      </div>

                      {/* Step-by-Step How to Approach (shown automatically if student missed or wants to review) */}
                      {currentQ.howToApproach && currentQ.howToApproach.length > 0 && (
                        <div className="p-3.5 rounded-xl bg-[#090e1a] border border-slate-800 space-y-1.5">
                          <p className="text-xs font-bold text-sky-300">🧠 สรุปวิธีดูข้อนี้ทีละขั้น:</p>
                          <ol className="space-y-1 text-xs text-slate-200">
                            {currentQ.howToApproach.map((s, idx) => (
                              <li key={idx} className="leading-relaxed">
                                {idx + 1}. {s}
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {/* Choice-by-Choice Breakdown (Why Right / Why Wrong) */}
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-slate-300">
                          📋 ทำไมช้อยส์นี้ถูก / ทำไมช้อยส์อื่นถึงผิด:
                        </p>
                        <div className="grid grid-cols-1 gap-1.5">
                          {displayChoices.map((opt) => {
                            const isRight = opt.canonicalIndex === currentQ.correctIndex;
                            return (
                              <div
                                key={opt.canonicalIndex}
                                className={`px-3 py-2 rounded-xl border text-xs leading-relaxed ${
                                  isRight
                                    ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-100'
                                    : 'bg-[#090e1a] border-slate-800 text-slate-300'
                                }`}
                              >
                                <strong className={isRight ? 'text-emerald-300' : 'text-slate-200'}>
                                  {opt.displayLabel}. {opt.text}:
                                </strong>{' '}
                                {opt.breakdown}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                        {currentIndex > 0 ? (
                          <button
                            type="button"
                            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                            className="vj-focus min-h-11 px-4 py-2 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 cursor-pointer"
                          >
                            ← ย้อนดูข้อก่อนหน้า
                          </button>
                        ) : (
                          <span />
                        )}

                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="vj-focus min-h-12 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black inline-flex items-center gap-2 cursor-pointer shadow"
                        >
                          <span>
                            {currentIndex + 1 < totalCount
                              ? `ไปข้อถัดไป (ข้อที่ ${currentIndex + 2}/${totalCount})`
                              : checkedCount === totalCount
                                ? 'ดูสรุปคะแนนและบันทึกผล'
                                : 'สรุปคะแนน'}
                          </span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.article>
              </AnimatePresence>
            </div>
          )}

          {/* ═══ FINAL ROUND SUMMARY & MASTERY CELEBRATION ═══ */}
          {viewMode === 'quiz' && showFinalSummary && (
            <motion.section
              variants={celebrationPopVariants}
              initial="initial"
              animate="animate"
              className={`vj-surface-elevated rounded-3xl p-6 sm:p-8 space-y-5 border ${
                passed ? 'border-emerald-400/50' : 'border-amber-400/45'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${
                      passed
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                    }`}
                  >
                    <Trophy className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-300">
                      {passed
                        ? '🎉 ยอดเยี่ยม! คุณผ่านเกณฑ์บทนี้แล้ว'
                        : '💪 ทำได้ดีแล้ว ลองอ่านสรุปแล้วฝึกอีกรอบให้ถึง 80% นะ'}
                    </p>
                    <h2 className="vj-heading text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      ได้ {correctCount} / {totalCount} ข้อ ({scorePercent}%)
                    </h2>
                  </div>
                </div>

                <span
                  className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-black ${
                    passed
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-amber-500/15 text-amber-200 border border-amber-400/40'
                  }`}
                >
                  {passed ? 'ผ่านเกณฑ์ (≥80%)' : 'ยังไม่ถึงเกณฑ์ 80%'}
                </span>
              </div>

              <p className="text-xs text-slate-400">
                {submitting
                  ? 'กำลังบันทึกคะแนนเข้าสู่ระบบครู...'
                  : persisted
                    ? '✅ บันทึกคะแนนสูงสุดของคุณเข้าตารางคุณครูเรียบร้อยแล้ว'
                    : '* หากต้องการบันทึกคะแนนให้ครูตรวจ กรุณาเข้าสู่ระบบในฐานะนักเรียน'}
              </p>

              {/* Quick 10-Item Review Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {roundQuestions.map((q, idx) => {
                  const chk = checkedAnswers[q.id];
                  const ok = Boolean(chk?.isCorrect);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(idx);
                        setShowFinalSummary(false);
                      }}
                      className={`vj-focus text-left p-3 rounded-xl border text-xs flex items-center justify-between gap-2 cursor-pointer transition ${
                        ok
                          ? 'bg-emerald-950/25 border-emerald-500/35 text-emerald-100'
                          : 'bg-rose-950/25 border-rose-500/35 text-rose-100'
                      }`}
                    >
                      <span className="truncate font-bold">
                        ข้อ {idx + 1}: {q.prompt.slice(0, 42)}...
                      </span>
                      <span className="shrink-0 font-black">
                        {ok ? '✓ ถูก' : '✗ ดูเฉลย'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleRestartRound}
                  className="vj-focus min-h-11 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>ทำใหม่ (สุ่มชุดใหม่)</span>
                </button>
                {step.order < 20 && (
                  <Link
                    href={`/grammar/practice/${step.order + 1}?view=summary`}
                    className="vj-focus min-h-11 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-black"
                  >
                    <span>ไปบทถัดไป (บทที่ {step.order + 1})</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
                <Link
                  href="/grammar"
                  className="vj-focus min-h-11 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs sm:text-sm font-bold"
                >
                  <span>กลับหน้ารวม 20 บท</span>
                </Link>
              </div>
            </motion.section>
          )}
        </main>
      </div>
    </MotionConfig>
  );
}
