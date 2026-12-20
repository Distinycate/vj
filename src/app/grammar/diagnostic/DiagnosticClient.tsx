'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Compass, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { getRuntimeShuffledOptions, hashString } from '@/lib/grammar/optionShuffle';
import { gradeQuestionResponse, normalizeAnswerText, type GradeResult } from '@/lib/grammar/validation';
import type { GrammarQuestion } from '@/lib/grammar/types';

export default function DiagnosticClient({
  diagnosticQuestions,
}: {
  diagnosticQuestions: GrammarQuestion[];
}) {
  const [sessionSeed, setSessionSeed] = useState<number>(() => hashString('diagnostic-v1'));

  useEffect(() => {
    setSessionSeed(Math.floor(Math.random() * 2147483647) || 1);
  }, []);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<GradeResult[] | null>(null);

  const handleSubmit = () => {
    const graded = diagnosticQuestions.map((q) =>
      gradeQuestionResponse(q, answers[q.id] ?? ''),
    );
    setResults(graded);
  };

  const reset = () => {
    setAnswers({});
    setResults(null);
    setSessionSeed(Math.floor(Math.random() * 2147483647) || Date.now());
  };

  const scorePercent = useMemo(() => {
    if (!results || results.length === 0) return 0;
    const correct = results.filter((r) => r.isCorrect).length;
    return Math.round((correct / results.length) * 100);
  }, [results]);

  const recommendation = useMemo(() => {
    if (!results) return null;
    if (scorePercent >= 80) {
      return {
        levelTh: 'แนะนำต่อยอดแท็บ "การเรียนขั้นสูง" (ม.4–ม.6)',
        detailTh: 'พื้นฐานของคุณแข็งแรงมาก สามารถต่อยอดระดับขั้นสูงหรือเลือกทบทวนเฉพาะข้อที่ตอบผิดได้ทันที',
        href: '/grammar',
      };
    }
    if (scorePercent >= 50) {
      return {
        levelTh: 'แนะนำทบทวนพื้นฐานบทกลางก่อนต่อยอดขั้นสูง',
        detailTh: 'คุณเข้าใจหลักการเบื้องต้นแล้ว แนะนำเก็บความแม่นยำเรื่องคำกริยา กาล (Tense) และอนุประโยคก่อนขึ้นระดับสูง',
        href: '/grammar',
      };
    }
    return {
      levelTh: 'แนะนำเริ่มที่พื้นฐานบทที่ 1–4',
      detailTh: 'เริ่มต้นปูพื้นฐานชนิดของคำ หน้าที่ของคำ และโครงสร้างประโยคให้แน่นก่อนเรียนบทถัดไป',
      href: '/grammar',
    };
  }, [results, scorePercent]);

  const answeredCount = diagnosticQuestions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/95">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/grammar"
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-800 vj-focus"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>กลับหน้าหลักสูตร</span>
          </Link>
          <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
            <Compass className="h-4 w-4 shrink-0" />
            <span>วัดระดับไวยากรณ์</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <section className="vj-surface-elevated p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl text-balance">
                <Sparkles className="h-5 w-5 text-cyan-300 shrink-0" />
                แบบทดสอบวัดระดับก่อนเรียน
              </h1>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                ช่วยแนะนำจุดเริ่มต้นที่เหมาะสมระหว่างบทเรียนพื้นฐาน (ม.1–3) และแท็บการเรียนขั้นสูง (ม.4–6) โดยไม่ปิดกั้นบทเรียนอื่น
              </p>
            </div>
            <span className="rounded-xl bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs font-mono text-slate-300">
              ตอบแล้ว {answeredCount}/{diagnosticQuestions.length}
            </span>
          </div>
        </section>

        {results && recommendation && (
          <section className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-emerald-300">ผลการประเมินเบื้องต้น</div>
                <div className="text-3xl font-bold text-white">{scorePercent}%</div>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-600 bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                ทำใหม่อีกครั้ง
              </button>
            </div>
            <div className="rounded-xl bg-slate-950/60 p-4">
              <div className="font-bold text-emerald-200">{recommendation.levelTh}</div>
              <p className="mt-1 text-sm text-slate-300 leading-relaxed">{recommendation.detailTh}</p>
            </div>
            <Link
              href={recommendation.href}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
            >
              ไปยังแผนการเรียนที่แนะนำ
            </Link>
          </section>
        )}

        <div className="space-y-4">
          {diagnosticQuestions.map((q, idx) => {
            const graded = results?.[idx];
            const options = q.options ? getRuntimeShuffledOptions(q, sessionSeed + idx) : [];
            const selected = answers[q.id] ?? '';
            return (
              <article key={q.id} className="vj-surface p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-sky-400">ข้อที่ {idx + 1} / {diagnosticQuestions.length}</span>
                  {graded && (
                    <span className={`inline-flex items-center gap-1 font-bold ${graded.isCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
                      {graded.isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                      {graded.isCorrect ? 'ถูกต้อง' : 'ควรทบทวน'}
                    </span>
                  )}
                </div>
                <p className="text-base font-semibold text-white leading-relaxed">{q.promptTh}</p>
                <div className="space-y-2">
                  {options.map((opt) => {
                                        const active = selected === opt.canonicalId;
                    return (
                      <button
                        key={opt.canonicalId}
                        type="button"
                        disabled={Boolean(results)}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.canonicalId }))}
                        className={`flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition cursor-pointer vj-focus ${
                          active
                            ? 'border-sky-400 bg-sky-500/15 text-white'
                            : 'border-slate-800 bg-slate-950/70 text-slate-200 hover:border-slate-600'
                        }`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-slate-200">
                          {opt.displayLabel}
                        </span>
                        <span>{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
                {graded && !graded.isCorrect && q.explanationTh && (
                  <p className="rounded-xl bg-slate-900 border border-slate-700 p-3 text-xs text-slate-300 leading-relaxed">
                    {normalizeAnswerText(q.explanationTh)}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        {!results && (
          <button
            type="button"
            disabled={answeredCount === 0}
            onClick={handleSubmit}
            className="w-full min-h-12 rounded-2xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-50 cursor-pointer"
          >
            ตรวจผลวัดระดับ ({answeredCount}/{diagnosticQuestions.length} ข้อ)
          </button>
        )}
      </main>
    </div>
  );
}
