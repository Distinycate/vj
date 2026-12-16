'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Compass, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { getAllKbLessons } from '@/data/grammar/kb/index';
import { getRuntimeShuffledOptions, hashString } from '@/lib/grammar/optionShuffle';
import { gradeQuestionResponse, normalizeAnswerText, type GradeResult } from '@/lib/grammar/validation';
import type { GrammarQuestion } from '@/lib/grammar/types';

export default function GrammarDiagnosticPage() {
  const [sessionSeed, setSessionSeed] = useState<number>(() => hashString('diagnostic-v1'));

  useEffect(() => {
    setSessionSeed(Math.floor(Math.random() * 2147483647) || 1);
  }, []);
  const diagnosticQuestions = useMemo(() => {
    const all = getAllKbLessons(false);
    // Pick 1 representative assessment question per available module (up to 12 items: Foundation + Advanced)
    const byModule = new Map<string, GrammarQuestion>();
    for (const lesson of all) {
      if (byModule.has(lesson.moduleId)) continue;
      const q = lesson.assessment.find((item) => item.options && item.options.length >= 2);
      if (q) byModule.set(lesson.moduleId, q);
    }
    return Array.from(byModule.values()).slice(0, 12);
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
        levelTh: 'แนะนำเริ่มที่ Advanced (ม.4–ม.6)',
        detailTh: 'พื้นฐานของคุณแข็งแรงมาก สามารถต่อยอดระดับ Advanced หรือเลือกทบทวนเฉพาะโมดูลที่ตอบผิดได้ทันที',
        href: '/grammar',
      };
    }
    if (scorePercent >= 50) {
      return {
        levelTh: 'แนะนำทบทวน Foundation (F-M06–F-M13) ก่อนต่อยอด Advanced',
        detailTh: 'คุณเข้าใจหลักการเบื้องต้นแล้ว แนะนำเก็บความแม่นยำเรื่อง Verb, Tense และ Clause ก่อนขึ้นระดับสูง',
        href: '/grammar',
      };
    }
    return {
      levelTh: 'แนะนำปูพื้นฐาน Foundation ตั้งแต่ F-M01–F-M05',
      detailTh: 'เริ่มจากชนิดของคำ หน้าที่ในประโยค และ 7 Sentence Patterns เพื่อวางรากฐานที่มั่นคง',
      href: '/grammar/foundation/F-M01',
    };
  }, [results, scorePercent]);

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/grammar"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับหน้าหลักสูตร Grammar</span>
          </Link>
          <span className="text-xs font-black text-sky-300 flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            <span>Diagnostic Placement</span>
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        <section className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 space-y-2">
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-emerald-400" />
            <span>แบบทดสอบวัดระดับก่อนเรียน (Diagnostic Placement)</span>
          </h1>
          <p className="text-sm text-slate-300">
            ช่วยแนะนำจุดเริ่มต้นที่เหมาะสมระหว่าง Foundation (ม.1–3) และ Advanced (ม.4–6) โดยไม่ปิดกั้นบทเรียนอื่น
          </p>
        </section>

        {results && recommendation && (
          <section className="rounded-3xl bg-emerald-950/30 border border-emerald-500/40 p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-emerald-300">ผลการประเมินระดับ</p>
                <h2 className="text-xl font-black text-white">{recommendation.levelTh}</h2>
              </div>
              <span className="px-4 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-sm font-black">
                {scorePercent}%
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200">{recommendation.detailTh}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href={recommendation.href}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black"
              >
                ไปยังหลักสูตรที่แนะนำ →
              </Link>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ทำใหม่อีกครั้ง</span>
              </button>
            </div>
          </section>
        )}

        <div className="space-y-4">
          {diagnosticQuestions.map((q, idx) => {
            const selected = answers[q.id] ?? '';
            const res = results?.find((r) => r.questionId === q.id);
            const displayOptions = getRuntimeShuffledOptions(q, sessionSeed + idx * 19);
            const correctText = displayOptions
              .filter((o) =>
                q.acceptedAnswers.some(
                  (a) => normalizeAnswerText(a) === normalizeAnswerText(o.canonicalId),
                ),
              )
              .map((o) => `${o.displayLabel}. ${o.text}`)
              .join(' / ');
            return (
              <div
                key={q.id}
                className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-black text-sky-300">ข้อที่ {idx + 1}</span>
                  <span className="text-slate-400">{q.lessonId}</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-white">{q.promptTh}</p>
                {q.promptEn && <p className="text-xs sm:text-sm text-sky-300">{q.promptEn}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {displayOptions.map((opt) => (
                    <button
                      key={opt.canonicalId}
                      type="button"
                      disabled={Boolean(results)}
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.canonicalId }))}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer flex items-start gap-2 ${
                        selected === opt.canonicalId
                          ? 'bg-sky-500/20 border-sky-400 text-white'
                          : 'bg-slate-950/70 border-slate-800 text-slate-300'
                      }`}
                    >
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 text-[11px] font-black">
                        {opt.displayLabel}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  ))}
                </div>
                {res && (
                  <div
                    className={`p-3 rounded-xl border text-xs ${
                      res.isCorrect
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                        : 'bg-rose-950/40 border-rose-500/40 text-rose-100'
                    }`}
                  >
                    <p className="font-black flex items-center gap-1.5">
                      {res.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-400" />
                      )}
                      <span>
                        {res.isCorrect
                          ? 'ถูกต้อง'
                          : `คำตอบที่ถูก: ${correctText || res.acceptedAnswers.join(' / ')}`}
                      </span>
                    </p>
                    <p className="mt-1 text-slate-200">{res.explanationTh}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!results && diagnosticQuestions.length > 0 && (
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black cursor-pointer"
          >
            วิเคราะห์ระดับความพร้อม
          </button>
        )}
      </main>
    </div>
  );
}
