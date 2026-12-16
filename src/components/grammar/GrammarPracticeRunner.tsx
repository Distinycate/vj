'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Send,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { GrammarLesson, GrammarQuestion } from '@/lib/grammar/types';
import type { UnifiedCourseStep } from '@/lib/grammar/unifiedCourseMeta';
import {
  getRuntimeShuffledOptions,
  hashString,
  sampleQuestionsForRound,
} from '@/lib/grammar/optionShuffle';
import {
  gradeQuestionResponse,
  normalizeAnswerText,
  type GradeResult,
} from '@/lib/grammar/validation';
import { puzzleAudio } from '@/lib/puzzle/puzzleAudio';

interface GrammarPracticeRunnerProps {
  step: UnifiedCourseStep;
  lesson: GrammarLesson;
}

function resolveCorrectAnswerText(q: GrammarQuestion, acceptedAnswers: string[]): string {
  if (q.options && q.options.length > 0) {
    const matched = q.options
      .filter((opt) =>
        acceptedAnswers.some(
          (a) => normalizeAnswerText(a) === normalizeAnswerText(opt.id),
        ),
      )
      .map((opt) => opt.text);
    if (matched.length > 0) return matched.join(' / ');
  }
  return acceptedAnswers.join(' / ');
}

export default function GrammarPracticeRunner({
  step,
  lesson,
}: GrammarPracticeRunnerProps) {
  const [seed, setSeed] = useState<number>(() => hashString(lesson.id));
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [result, setResult] = useState<{
    scorePercent: number;
    correctCount: number;
    totalCount: number;
    passed: boolean;
    persisted: boolean;
    results: GradeResult[];
  } | null>(null);

  // Randomize seed on client mount for fresh question selection & option order
  useEffect(() => {
    setSeed(Math.floor(Math.random() * 2147483647) || 1);
  }, [lesson.id]);

  // Fetch existing best score
  useEffect(() => {
    let active = true;
    fetch('/api/grammar/progress')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.mastery)) return;
        const row = data.mastery.find(
          (m: { lesson_id: string; best_score_percent: number }) => m.lesson_id === lesson.id,
        );
        if (row) setBestScore(Number(row.best_score_percent ?? 0));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [lesson.id]);

  const pool = useMemo(
    () => [...lesson.guidedPractice, ...lesson.independentPractice, ...lesson.assessment],
    [lesson],
  );

  const questions = useMemo(
    () => sampleQuestionsForRound(pool, 10, seed),
    [pool, seed],
  );

  const answeredCount = questions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;
  const allAnswered = questions.length > 0 && answeredCount === questions.length;
  const progressPct = Math.round((answeredCount / Math.max(1, questions.length)) * 100);

  const handleSubmit = async () => {
    if (!allAnswered || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    const payloadAnswers = questions.map((q) => ({
      questionId: q.id,
      answer: answers[q.id] ?? '',
    }));

    try {
      const res = await fetch('/api/grammar/attempt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: lesson.id,
          mode: 'assessment',
          answers: payloadAnswers,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const scorePercent = Number(data.scorePercent ?? 0);
        const passed = scorePercent >= 80;
        setResult({
          scorePercent,
          correctCount: Number(data.correctCount ?? 0),
          totalCount: Number(data.totalCount ?? questions.length),
          passed,
          persisted: Boolean(data.persisted),
          results: data.results ?? [],
        });
        if (data.persisted) {
          setBestScore((prev) => (prev === null ? scorePercent : Math.max(prev, scorePercent)));
        }
        if (passed) puzzleAudio.playStageClear();
        else puzzleAudio.playWordSuccess();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Fallback local grading (e.g. teacher preview / unauthenticated)
      const localResults = questions.map((q) => gradeQuestionResponse(q, answers[q.id] ?? ''));
      const correctCount = localResults.filter((r) => r.isCorrect).length;
      const scorePercent = Math.round((correctCount / Math.max(1, localResults.length)) * 100);
      const passed = scorePercent >= 80;
      setResult({
        scorePercent,
        correctCount,
        totalCount: localResults.length,
        passed,
        persisted: false,
        results: localResults,
      });
      if (passed) puzzleAudio.playStageClear();
      else puzzleAudio.playWordSuccess();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErrorMsg('ไม่สามารถส่งคำตอบได้ กรุณาลองใหม่อีกครั้ง');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setResult(null);
    setErrorMsg(null);
    setSeed(Math.floor(Math.random() * 2147483647) || Date.now());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-20">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/grammar?tab=exercises"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับหน้าแบบฝึก</span>
          </Link>

          <div className="flex items-center gap-2">
            {bestScore !== null && (
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-black">
                สูงสุด: {bestScore}%
              </span>
            )}
            <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-700 text-sky-300 text-xs font-black tabular-nums">
              ตอบแล้ว {answeredCount}/{questions.length}
            </span>
          </div>
        </div>
        {/* Slim Sticky Progress Bar */}
        <div className="w-full h-1 bg-slate-900 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Title Banner */}
        <section className="rounded-3xl bg-slate-900/80 border border-slate-800 p-5 sm:p-6 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-black">
              บทที่ {step.order} • แบบฝึกหัดเก็บคะแนน 10 ข้อ (ผ่าน 80%)
            </span>
            <Link
              href={`/grammar/lesson/${lesson.id}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-sky-300 hover:text-sky-200"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>อ่านสรุปบทนี้ก่อนทำ</span>
            </Link>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white">{step.titleTh}</h1>
          <p className="text-xs sm:text-sm text-slate-300">{step.shortDescTh}</p>

          {/* 1–10 Question Status & Quick Jump Strip */}
          {questions.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center gap-1.5">
              {questions.map((q, idx) => {
                const isDone = (answers[q.id] ?? '').trim().length > 0;
                const itemRes = result?.results.find((r) => r.questionId === q.id);
                let pillCls =
                  'bg-slate-950 border-slate-700 text-slate-400 hover:border-slate-500';
                if (itemRes) {
                  pillCls = itemRes.isCorrect
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-rose-500/20 border-rose-400 text-rose-200';
                } else if (isDone) {
                  pillCls = 'bg-sky-500/20 border-sky-400 text-sky-200';
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() =>
                      document
                        .getElementById(`practice-q-${idx + 1}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                    }
                    className={`w-8 h-8 rounded-lg border text-xs font-black transition cursor-pointer tabular-nums ${pillCls}`}
                    title={`ไปยังข้อที่ ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Result Summary Card */}
        {result && (
          <section
            className={`rounded-3xl border p-6 space-y-4 ${
              result.passed
                ? 'bg-emerald-950/35 border-emerald-500/50'
                : 'bg-amber-950/30 border-amber-500/40'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Trophy
                  className={`w-10 h-10 shrink-0 ${
                    result.passed ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                />
                <div>
                  <p className="text-xs font-bold text-slate-300">
                    {result.passed ? '🎉 ผ่านเกณฑ์แล้ว!' : '💪 ลองทบทวนแล้วทำใหม่ได้นะ'}
                  </p>
                  <p className="text-2xl sm:text-3xl font-black text-white">
                    {result.correctCount} / {result.totalCount} ข้อ ({result.scorePercent}%)
                  </p>
                </div>
              </div>
              <span
                className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-black ${
                  result.passed
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                }`}
              >
                {result.passed ? 'ผ่านเกณฑ์ (≥80%)' : 'ยังไม่ถึง 80%'}
              </span>
            </div>

            {!result.persisted && (
              <p className="text-xs text-amber-300 font-bold">
                * (ไม่ได้บันทึกคะแนน — ต้องเข้าสู่ระบบในฐานะนักเรียนเพื่อบันทึกคะแนนให้ครูตรวจ)
              </p>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>ทำใหม่ (สุ่มชุดใหม่)</span>
              </button>
              <Link
                href={`/grammar/lesson/${lesson.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold"
              >
                <BookOpen className="w-4 h-4" />
                <span>อ่านสรุปบทนี้</span>
              </Link>
              <Link
                href="/grammar?tab=exercises"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs sm:text-sm font-bold"
              >
                <span>กลับหน้าแบบฝึก</span>
              </Link>
            </div>
          </section>
        )}

        {/* 10 Questions */}
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const selected = answers[q.id] ?? '';
            const itemResult = result?.results.find((r) => r.questionId === q.id);
            const displayOptions =
              q.options && q.options.length > 0
                ? getRuntimeShuffledOptions(q, seed + idx * 17)
                : [];

            return (
              <div
                id={`practice-q-${idx + 1}`}
                key={q.id}
                className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-3 scroll-mt-24"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-black text-sky-300">ข้อที่ {idx + 1} / {questions.length}</span>
                  <span className="text-slate-400">{q.difficulty}</span>
                </div>

                <p className="text-sm sm:text-base font-bold text-white">{q.promptTh}</p>
                {q.promptEn && <p className="text-xs sm:text-sm text-sky-300">{q.promptEn}</p>}
                {q.context && (
                  <p className="text-xs text-slate-400 bg-slate-950/70 px-3 py-2 rounded-xl border border-slate-800">
                    บริบท: {q.context}
                  </p>
                )}

                {displayOptions.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {displayOptions.map((opt) => {
                      const isSelected = selected === opt.canonicalId;
                      return (
                        <button
                          key={opt.canonicalId}
                          type="button"
                          disabled={Boolean(result)}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.canonicalId }))
                          }
                          className={`min-h-12 text-left px-3.5 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition cursor-pointer disabled:cursor-default flex items-start gap-2.5 ${
                            isSelected
                              ? 'bg-sky-500/20 border-sky-400 text-white shadow-sm shadow-sky-500/20'
                              : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 text-[11px] font-black shrink-0">
                            {opt.displayLabel}
                          </span>
                          <span>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <input
                    type="text"
                    disabled={Boolean(result)}
                    value={selected}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="พิมพ์คำตอบที่นี่..."
                    aria-label={`คำตอบข้อที่ ${idx + 1}`}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-sky-400"
                  />
                )}

                {itemResult && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs sm:text-sm space-y-1 ${
                      itemResult.isCorrect
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                        : 'bg-rose-950/40 border-rose-500/40 text-rose-100'
                    }`}
                  >
                    <p className="font-black flex items-center gap-1.5">
                      {itemResult.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>ถูกต้อง!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          <span>
                            คำตอบที่ถูก: {resolveCorrectAnswerText(q, itemResult.acceptedAnswers)}
                          </span>
                        </>
                      )}
                    </p>
                    <p className="text-slate-200 text-xs leading-relaxed">
                      {itemResult.explanationTh}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {errorMsg && (
          <p className="text-sm font-bold text-rose-400">{errorMsg}</p>
        )}

        {!result && (
          <div className="sticky bottom-4 z-20 rounded-2xl bg-slate-950/95 backdrop-blur border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xl">
            <span className="text-xs sm:text-sm font-bold text-slate-300">
              ตอบแล้ว <strong className="text-white">{answeredCount}</strong> / {questions.length} ข้อ
            </span>
            <button
              type="button"
              disabled={!allAnswered || submitting}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-sm font-black cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'กำลังตรวจคำตอบ...' : 'ส่งคำตอบเก็บคะแนน'}</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
