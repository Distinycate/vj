'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  HelpCircle,
  Layers,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type {
  GrammarLesson,
  GrammarQuestion,
} from '@/lib/grammar/types';
import {
  GRAMMATICAL_FUNCTIONS,
  WORD_CLASS_TAXONOMY,
  getMasteryBand,
} from '@/lib/grammar/taxonomy';
import {
  gradeQuestionResponse,
  normalizeAnswerText,
  type GradeResult,
} from '@/lib/grammar/validation';
import { getRuntimeShuffledOptions, hashString } from '@/lib/grammar/optionShuffle';
import { findUnifiedStepByKbLessonId } from '@/lib/grammar/unifiedCourseMeta';
import SyntaxTreeVisualizer from './SyntaxTreeVisualizer';
import { speakWithWebSpeech, cancelAudio } from '@/utils/audio';

interface LessonRendererViewProps {
  lesson: GrammarLesson;
  backHref: string;
  backLabel: string;
}

type LessonTab = 'learn' | 'nuance' | 'practice' | 'assessment' | 'summary';

export default function LessonRendererView({
  lesson,
  backHref,
  backLabel,
}: LessonRendererViewProps) {
  const [deepMode, setDeepMode] = useState(false);
  const [sessionSeed, setSessionSeed] = useState<number>(() => hashString(lesson.id));
  const [activeTab, setActiveTab] = useState<LessonTab>('learn');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [show3DAnalysis, setShow3DAnalysis] = useState(true);

  useEffect(() => {
    setSessionSeed(Math.floor(Math.random() * 2147483647) || 1);
  }, [lesson.id]);

  const unifiedStep = useMemo(() => findUnifiedStepByKbLessonId(lesson.id), [lesson.id]);

  const quickExamples = useMemo(() => {
    const picked: typeof lesson.examples = [];
    for (const lvl of ['easy', 'medium', 'hard'] as const) {
      const found = lesson.examples.find((ex) => ex.level === lvl && !picked.includes(ex));
      if (found) picked.push(found);
    }
    for (const ex of lesson.examples) {
      if (picked.length >= 3) break;
      if (!picked.includes(ex)) picked.push(ex);
    }
    return picked.slice(0, 3);
  }, [lesson.examples]);

  // Guided & Independent Practice local interactive state
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({});
  const [practiceChecked, setPracticeChecked] = useState<Record<string, GradeResult>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  // Assessment state (no answers revealed before submit!)
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, string>>({});
  const [assessmentSubmitting, setAssessmentSubmitting] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState<{
    scorePercent: number;
    correctCount: number;
    totalCount: number;
    isMastered: boolean;
    results: GradeResult[];
    persisted: boolean;
  } | null>(null);
  const [assessmentError, setAssessmentError] = useState<string | null>(null);

  const speak = (text: string) => {
    if (!soundEnabled) return;
    cancelAudio();
    speakWithWebSpeech(text);
  };

  const handleCheckPracticeItem = (q: GrammarQuestion) => {
    const ans = practiceAnswers[q.id];
    if (!ans || !ans.trim()) return;
    const res = gradeQuestionResponse(q, ans);
    setPracticeChecked((prev) => ({ ...prev, [q.id]: res }));
  };

  const handleSubmitAssessment = async () => {
    setAssessmentError(null);
    const payloadAnswers = lesson.assessment.map((q) => ({
      questionId: q.id,
      answer: assessmentAnswers[q.id] ?? '',
    }));

    if (payloadAnswers.some((a) => !a.answer.trim())) {
      setAssessmentError('กรุณาตอบคำถามให้ครบทุกข้อก่อนส่งคำตอบ');
      return;
    }

    setAssessmentSubmitting(true);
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
        setAssessmentResult({
          scorePercent: data.scorePercent,
          correctCount: data.correctCount,
          totalCount: data.totalCount,
          isMastered: data.isMastered,
          results: data.results,
          persisted: Boolean(data.persisted),
        });
        return;
      }

      // Fallback local grading if previewing without student session
      const localResults = lesson.assessment.map((q) =>
        gradeQuestionResponse(q, assessmentAnswers[q.id] ?? ''),
      );
      const correctCount = localResults.filter((r) => r.isCorrect).length;
      const scorePercent = Math.round((correctCount / localResults.length) * 100);
      setAssessmentResult({
        scorePercent,
        correctCount,
        totalCount: localResults.length,
        isMastered: scorePercent >= lesson.masteryThreshold,
        results: localResults,
        persisted: false,
      });
    } catch {
      setAssessmentError('ไม่สามารถส่งคำตอบได้ กรุณาลองใหม่อีกครั้ง');
    } finally {
      setAssessmentSubmitting(false);
    }
  };

  const resetAssessment = () => {
    setAssessmentAnswers({});
    setAssessmentResult(null);
    setAssessmentError(null);
    setSessionSeed(Math.floor(Math.random() * 2147483647) || Date.now());
  };

  const assessmentBand = useMemo(
    () => (assessmentResult ? getMasteryBand(assessmentResult.scorePercent) : null),
    [assessmentResult],
  );

  const renderPracticeQuestion = (q: GrammarQuestion, isGuided: boolean) => {
    const selected = practiceAnswers[q.id] ?? '';
    const checked = practiceChecked[q.id];
    const hintOpen = Boolean(openHints[q.id]);
    const displayOptions =
      q.options && q.options.length > 0 ? getRuntimeShuffledOptions(q, sessionSeed) : [];
    const correctAnswerText =
      displayOptions.length > 0
        ? displayOptions
            .filter((o) =>
              q.acceptedAnswers.some(
                (a) => normalizeAnswerText(a) === normalizeAnswerText(o.canonicalId),
              ),
            )
            .map((o) => `${o.displayLabel}. ${o.text}`)
            .join(' / ')
        : q.acceptedAnswers.join(' / ');

    return (
      <div
        key={q.id}
        className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            {q.id} • {q.difficulty}
          </span>
          {isGuided && q.hints && q.hints.length > 0 && (
            <button
              type="button"
              onClick={() => setOpenHints((p) => ({ ...p, [q.id]: !p[q.id] }))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-bold cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{hintOpen ? 'ซ่อนคำใบ้' : 'ดูคำใบ้ (Hint)'}</span>
            </button>
          )}
        </div>

        <p className="text-sm sm:text-base font-bold text-white">{q.promptTh}</p>
        {q.promptEn && <p className="text-xs sm:text-sm text-sky-300 font-medium">{q.promptEn}</p>}
        {q.context && (
          <p className="text-xs text-slate-400 bg-slate-950/70 px-3 py-2 rounded-xl border border-slate-800">
            บริบท: {q.context}
          </p>
        )}

        {hintOpen && q.hints && (
          <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200 space-y-1">
            {q.hints.map((h, i) => (
              <p key={i}>💡 {h}</p>
            ))}
          </div>
        )}

        {displayOptions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {displayOptions.map((opt) => {
              const isSelected = selected === opt.canonicalId || selected === opt.text;
              return (
                <button
                  key={opt.canonicalId}
                  type="button"
                  onClick={() =>
                    setPracticeAnswers((prev) => ({ ...prev, [q.id]: opt.canonicalId }))
                  }
                  className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition cursor-pointer flex items-start gap-2 ${
                    isSelected
                      ? 'bg-sky-500/20 border-sky-400 text-white'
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
            value={selected}
            onChange={(e) =>
              setPracticeAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
            }
            placeholder="พิมพ์คำตอบที่นี่..."
            aria-label={`คำตอบสำหรับ ${q.id}`}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-sky-400"
          />
        )}

        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleCheckPracticeItem(q)}
            disabled={!selected.trim()}
            className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-xs font-black cursor-pointer"
          >
            ตรวจคำตอบ
          </button>
        </div>

        {checked && (
          <div
            className={`p-3 rounded-xl border text-xs sm:text-sm space-y-1.5 ${
              checked.isCorrect
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                : 'bg-rose-950/40 border-rose-500/40 text-rose-100'
            }`}
          >
            <div className="flex items-center gap-1.5 font-black">
              {checked.isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>ถูกต้อง!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span>ยังไม่ถูก — คำตอบที่ถูกคือ: {correctAnswerText}</span>
                </>
              )}
            </div>
            {checked.distractorExplanationTh && (
              <p className="text-amber-200 text-xs">
                เหตุผลของตัวเลือกนี้: {checked.distractorExplanationTh}
              </p>
            )}
            <p className="text-slate-200 text-xs leading-relaxed">{checked.explanationTh}</p>
          </div>
        )}
      </div>
    );
  };

  if (!deepMode) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Top Nav */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200"
          >
            <span>← {backLabel}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              aria-label={soundEnabled ? 'ปิดเสียงอ่าน' : 'เปิดเสียงอ่าน'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-500" />
              )}
              <span>{soundEnabled ? 'เสียงเปิด' : 'ปิดเสียง'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDeepMode(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-sky-300 cursor-pointer"
            >
              <span>🔬 ดูแบบเจาะลึก</span>
            </button>
          </div>
        </div>

        {/* Simple Title Card */}
        <section className="rounded-3xl bg-slate-900/85 border border-slate-800 p-5 sm:p-6 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {unifiedStep && (
              <span className="px-3 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-black">
                บทที่ {unifiedStep.order}
              </span>
            )}
            <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-xs font-bold">
              สรุปอ่านง่าย (อ่านจบใน 2 นาที)
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white">{lesson.title.th}</h1>
          <p className="text-xs sm:text-sm font-bold text-sky-300">{lesson.title.en}</p>
        </section>

        {/* 1. หลักจำ */}
        <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
          <h2 className="text-base font-black text-emerald-300 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            <span>1. หลักจำง่ายๆ</span>
          </h2>
          {lesson.structurePatterns.slice(0, 2).map((p) => (
            <div key={p.id} className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 space-y-1.5">
              <div className="px-3 py-2 rounded-lg bg-sky-950/50 border border-sky-500/30 text-sm sm:text-base font-black text-sky-200 font-mono">
                {p.formula}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{p.usageNoteTh}</p>
            </div>
          ))}
          {lesson.grammarRules[0] && (
            <p className="text-xs sm:text-sm text-slate-200 bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 leading-relaxed">
              📌 {lesson.grammarRules[0].ruleTh}
            </p>
          )}
        </section>

        {/* 2. ตัวอย่าง 3 ประโยค */}
        <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
          <h2 className="text-base font-black text-sky-300 flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span>2. ตัวอย่าง 3 ประโยค (กดฟังเสียงได้)</span>
          </h2>
          <div className="space-y-2.5">
            {quickExamples.map((ex) => (
              <div
                key={ex.id}
                className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-black text-white">{ex.sentence}</p>
                  <p className="text-xs sm:text-sm text-emerald-300">{ex.translationTh}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speak(ex.sentence)}
                  aria-label={`ฟังเสียงประโยค ${ex.sentence}`}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>ฟังเสียง</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 3. จุดที่ชอบทำผิด */}
        {lesson.commonErrors.length > 0 && (
          <section className="rounded-2xl bg-slate-900/80 border border-rose-500/30 p-5 space-y-3">
            <h2 className="text-base font-black text-rose-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span>3. จุดที่ชอบทำผิด (ระวัง!)</span>
            </h2>
            <div className="space-y-2.5">
              {lesson.commonErrors.slice(0, 3).map((err) => (
                <div
                  key={err.id}
                  className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 space-y-1 text-xs sm:text-sm"
                >
                  <p className="text-rose-300 line-through font-bold">✗ {err.incorrect}</p>
                  <p className="text-emerald-300 font-black">✓ {err.corrected}</p>
                  <p className="text-slate-300 text-xs">{err.whyTh}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. สรุปสั้น */}
        {lesson.summary.keyTakeawaysTh.length > 0 && (
          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-2.5">
            <h2 className="text-base font-black text-white">4. สรุปสั้นๆ ก่อนทำแบบฝึก</h2>
            <ul className="space-y-1.5">
              {lesson.summary.keyTakeawaysTh.map((item, i) => (
                <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* CTAs */}
        <section className="flex flex-wrap items-center gap-3 pt-1">
          {unifiedStep && (
            <Link
              href={`/grammar/practice/${unifiedStep.order}`}
              className="flex-1 min-w-[200px] text-center px-5 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black transition shadow-lg"
            >
              ✏️ ทำแบบฝึก 10 ข้อ (บทที่ {unifiedStep.order})
            </Link>
          )}
          <Link
            href={`/grammar/games/sentence-builder?module=${encodeURIComponent(lesson.moduleId)}`}
            className="flex-1 min-w-[180px] text-center px-5 py-3.5 rounded-2xl bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/40 text-violet-200 text-sm font-black transition"
          >
            🎮 เล่นเกมบทนี้ (ไม่เก็บคะแนน)
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Top Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200"
        >
          <span>← {backLabel}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDeepMode(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-xs font-black text-emerald-300 cursor-pointer"
          >
            <span>📖 โหมดสรุปอ่านง่าย</span>
          </button>
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label={soundEnabled ? 'ปิดเสียงอ่าน' : 'เปิดเสียงอ่าน'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            <span>{soundEnabled ? 'เสียงเปิดอยู่' : 'ปิดเสียง'}</span>
          </button>
        </div>
      </div>

      {/* Header Card (Metadata + 1. Objectives + 2. Prerequisites) */}
      <section className="rounded-3xl bg-slate-900/80 border border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-black">
            {lesson.id}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-500/40 text-sky-300 text-xs font-bold">
            {lesson.curriculum === 'foundation' ? 'Foundation (ม.1–3)' : 'Advanced (ม.4–6)'}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-bold">
            ~{lesson.estimatedMinutes} นาที • Mastery {lesson.masteryThreshold}%
          </span>
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white">{lesson.title.en}</h1>
          <p className="text-sm sm:text-base font-bold text-emerald-300 mt-0.5">{lesson.title.th}</p>
        </div>

        {/* 1. Learning Objectives */}
        <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
          <h2 className="text-xs font-black uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
            <Target className="w-4 h-4" />
            <span>จุดประสงค์การเรียนรู้ (Learning Objectives)</span>
          </h2>
          <ul className="space-y-1.5">
            {lesson.objectives.map((obj) => (
              <li key={obj.id} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{obj.descriptionTh}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Prerequisites */}
        {lesson.prerequisites.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-bold">บทเรียนพื้นฐานที่ควรรู้ก่อน:</span>
            {lesson.prerequisites.map((preId) => (
              <Link
                key={preId}
                href={`/grammar/lesson/${preId}`}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold border border-slate-700"
              >
                {preId}
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Progressive Disclosure Tabs */}
      <nav
        aria-label="ส่วนประกอบบทเรียน"
        className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800"
      >
        {(
          [
            { id: 'learn', label: '1. เนื้อหา & ตัวอย่าง', icon: BookOpen },
            { id: 'nuance', label: '2. เปรียบเทียบ & จุดผิด', icon: AlertTriangle },
            { id: 'practice', label: `3. ฝึกปฏิบัติ (${lesson.guidedPractice.length + lesson.independentPractice.length})`, icon: Sparkles },
            { id: 'assessment', label: `4. แบบทดสอบ (${lesson.assessment.length})`, icon: ShieldCheck },
            { id: 'summary', label: '5. สรุป & บทถัดไป', icon: Compass },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                active
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* TAB 1: LEARN (3. Definition, 4. Concepts, 5. Rules, 6. Patterns, 7. Examples, 8. Visual Analysis & Syntax Tree) */}
      {activeTab === 'learn' && (
        <div className="space-y-6">
          {/* 3. Definition */}
          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-black text-white">นิยาม (Definition)</h2>
            {lesson.definitions.map((def, i) => (
              <div key={i} className="space-y-2">
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">{def.th}</p>
                <p className="text-xs sm:text-sm text-sky-300 italic">{def.en}</p>
                {def.alternativeAnalysisNoteTh && (
                  <p className="text-xs text-amber-200 bg-amber-950/30 border border-amber-500/30 rounded-xl p-3">
                    หมายเหตุเชิงวิเคราะห์: {def.alternativeAnalysisNoteTh}
                  </p>
                )}
              </div>
            ))}
          </section>

          {/* 4. Concept Explanation */}
          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-4">
            <h2 className="text-base font-black text-white">หลักคิดและเหตุผล (Concept & Why)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lesson.concepts.map((c, i) => (
                <div key={i} className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                  <h3 className="text-sm font-black text-emerald-300">{c.headingTh}</h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{c.explanationTh}</p>
                  <p className="text-xs text-sky-300 pt-1 border-t border-slate-800/80">
                    ทำไมเรื่องนี้สำคัญ: {c.whyItMattersTh}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Grammar Rules & 6. Structure Patterns */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
              <h2 className="text-base font-black text-white">กฎไวยากรณ์และขอบเขตการใช้</h2>
              <ul className="space-y-3">
                {lesson.grammarRules.map((r) => (
                  <li key={r.id} className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-1">
                    <p className="text-xs sm:text-sm font-bold text-slate-100">{r.ruleTh}</p>
                    <p className="text-xs text-slate-400">ขอบเขต: {r.scopeTh}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
              <h2 className="text-base font-black text-white">โครงสร้างและสูตร (Structure Patterns)</h2>
              <div className="space-y-3">
                {lesson.structurePatterns.map((p) => (
                  <div key={p.id} className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-2">
                    <div className="px-3 py-2 rounded-lg bg-sky-950/50 border border-sky-500/30 text-sm font-black text-sky-200 font-mono">
                      {p.formula}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {p.symbolLegend.map((sym, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
                        >
                          <strong className="text-amber-300">{sym.symbol}</strong> = {sym.meaningTh}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-300">{p.usageNoteTh}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Examples + 8. Visual Analysis (3D Token Tags) */}
          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>ตัวอย่างจากง่ายไปยาก & การวิเคราะห์ 3 มิติ</span>
              </h2>
              <button
                type="button"
                onClick={() => setShow3DAnalysis((v) => !v)}
                className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                {show3DAnalysis ? 'ซ่อนป้ายวิเคราะห์คำ' : 'แสดงป้ายวิเคราะห์ 3 มิติ'}
              </button>
            </div>

            <div className="space-y-3">
              {lesson.examples.map((ex) => (
                <div key={ex.id} className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-black px-2 py-0.5 rounded-full ${
                        ex.level === 'easy'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : ex.level === 'medium'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {ex.level === 'easy' ? 'ระดับง่าย' : ex.level === 'medium' ? 'ระดับกลาง' : 'ระดับประยุกต์'}
                    </span>
                    <button
                      type="button"
                      onClick={() => speak(ex.sentence)}
                      aria-label={`ฟังเสียงประโยค ${ex.sentence}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>ฟังเสียง</span>
                    </button>
                  </div>

                  <p className="text-base font-bold text-white">{ex.sentence}</p>
                  <p className="text-xs sm:text-sm text-emerald-300">{ex.translationTh}</p>

                  {show3DAnalysis && ex.tokens && ex.tokens.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {ex.tokens.map((tok) => {
                        const wc = WORD_CLASS_TAXONOMY[tok.wordClass];
                        const fn = tok.grammaticalFunction
                          ? GRAMMATICAL_FUNCTIONS[tok.grammaticalFunction]
                          : null;
                        return (
                          <div
                            key={tok.index}
                            className={`px-2.5 py-1.5 rounded-xl border text-xs flex flex-col gap-0.5 ${wc?.pillClass ?? 'bg-slate-800 border-slate-700 text-slate-200'}`}
                          >
                            <span className="font-black text-white">{tok.text}</span>
                            <div className="flex flex-wrap items-center gap-1 text-[10px]">
                              <span className="font-bold">{wc?.id ?? tok.wordClass}</span>
                              {tok.phraseCategory && (
                                <span className="px-1 rounded bg-slate-950/60 text-sky-300">
                                  {tok.phraseCategory}
                                </span>
                              )}
                              {fn && (
                                <span className="px-1 rounded bg-slate-950/60 text-amber-300">
                                  Fn:{fn.id}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <p className="text-xs text-slate-300 bg-slate-900/70 px-3 py-2 rounded-lg">
                    วิเคราะห์: {ex.analysisTh}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Syntax Trees */}
          <section className="space-y-3">
            {lesson.syntaxTrees.map((tree) => (
              <SyntaxTreeVisualizer key={tree.id} tree={tree} />
            ))}
          </section>
        </div>
      )}

      {/* TAB 2: NUANCE (9. Comparisons, 10. Exceptions, 11. Common Errors) */}
      {activeTab === 'nuance' && (
        <div className="space-y-6">
          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-black text-white">เปรียบเทียบกับโครงสร้างที่คล้ายกัน</h2>
            <div className="space-y-3">
              {lesson.comparisons.map((cmp) => (
                <div key={cmp.id} className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-black">
                    <span className="text-sky-300">{cmp.structureA}</span>
                    <span className="text-slate-500">vs</span>
                    <span className="text-emerald-300">{cmp.structureB}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200">{cmp.differenceTh}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                    <div className="p-2.5 rounded-lg bg-sky-950/30 border border-sky-500/20 text-sky-200">
                      {cmp.exampleA}
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-emerald-200">
                      {cmp.exampleB}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-black text-white">ข้อยกเว้นและระดับภาษา (Exceptions & Register)</h2>
            <div className="space-y-3">
              {lesson.exceptions.map((exc) => (
                <div key={exc.id} className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-1.5">
                  <h3 className="text-sm font-black text-amber-300">{exc.titleTh}</h3>
                  <p className="text-xs sm:text-sm text-slate-200">{exc.detailTh}</p>
                  <p className="text-xs text-sky-300 font-semibold">ตัวอย่าง: {exc.example}</p>
                  {exc.registerNoteTh && (
                    <p className="text-xs text-slate-400">Register: {exc.registerNoteTh}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-black text-white">ข้อผิดพลาดที่พบบ่อย (Common Errors)</h2>
            <div className="space-y-3">
              {lesson.commonErrors.map((err) => (
                <div key={err.id} className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                    <span className="px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 line-through">
                      ✗ {err.incorrect}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-500" />
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
                      ✓ {err.corrected}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">เหตุผล: {err.whyTh}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: PRACTICE (12. Guided Practice with hints + 13. Independent Practice) */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          <section className="space-y-3">
            <h2 className="text-base font-black text-amber-300">
              1. ฝึกแบบมีผู้ช่วย (Guided Practice — มีคำใบ้ให้ดูได้)
            </h2>
            {lesson.guidedPractice.map((q) => renderPracticeQuestion(q, true))}
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-black text-sky-300">
              2. ฝึกด้วยตนเอง (Independent Practice)
            </h2>
            {lesson.independentPractice.map((q) => renderPracticeQuestion(q, false))}
          </section>
        </div>
      )}

      {/* TAB 4: ASSESSMENT (14. Assessment without revealing answers before submit + 15. Explanations) */}
      {activeTab === 'assessment' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black text-white">แบบทดสอบท้ายบท (Assessment)</h2>
              <p className="text-xs text-slate-400">
                ตอบให้ครบทุกข้อแล้วกดส่งเพื่อดูคะแนนและคำอธิบายเฉลย (เกณฑ์ Mastery: {lesson.masteryThreshold}%)
              </p>
            </div>
            {assessmentResult && (
              <button
                type="button"
                onClick={resetAssessment}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ทำแบบทดสอบใหม่</span>
              </button>
            )}
          </div>

          {assessmentResult && assessmentBand && (
            <div className="rounded-2xl bg-slate-900 border border-emerald-500/40 p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-400 font-bold">ผลคะแนนแบบทดสอบ</p>
                  <p className="text-2xl font-black text-white">
                    {assessmentResult.correctCount} / {assessmentResult.totalCount} ข้อ ({assessmentResult.scorePercent}%)
                  </p>
                </div>
                <span className={`px-3 py-1.5 rounded-xl border text-xs font-black ${assessmentBand.badgeClass}`}>
                  {assessmentBand.th} ({assessmentBand.en})
                </span>
              </div>
              <p className="text-xs text-slate-300">{assessmentBand.descriptionTh}</p>
              {!assessmentResult.persisted && (
                <p className="text-[11px] text-amber-300">
                  * โหมดทดลอง/ผู้สอน: คะแนนนี้คำนวณเพื่อตรวจสอบผล ไม่ได้บันทึกในบัญชีนักเรียน
                </p>
              )}
            </div>
          )}

          {lesson.assessment.map((q: GrammarQuestion, idx) => {
            const selected = assessmentAnswers[q.id] ?? '';
            const itemResult = assessmentResult?.results.find((r) => r.questionId === q.id);
            const displayOptions =
              q.options && q.options.length > 0
                ? getRuntimeShuffledOptions(q, sessionSeed + idx * 13)
                : [];
            const correctText =
              displayOptions.length > 0
                ? displayOptions
                    .filter((o) =>
                      q.acceptedAnswers.some(
                        (a) => normalizeAnswerText(a) === normalizeAnswerText(o.canonicalId),
                      ),
                    )
                    .map((o) => `${o.displayLabel}. ${o.text}`)
                    .join(' / ')
                : q.acceptedAnswers.join(' / ');

            return (
              <div
                key={q.id}
                className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-sky-300">ข้อที่ {idx + 1}</span>
                  <span className="text-[11px] text-slate-400">{q.difficulty}</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-white">{q.promptTh}</p>
                {q.promptEn && <p className="text-xs sm:text-sm text-sky-300">{q.promptEn}</p>}

                {displayOptions.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {displayOptions.map((opt) => {
                      const isSelected = selected === opt.canonicalId;
                      return (
                        <button
                          key={opt.canonicalId}
                          type="button"
                          disabled={Boolean(assessmentResult)}
                          onClick={() =>
                            setAssessmentAnswers((prev) => ({ ...prev, [q.id]: opt.canonicalId }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition cursor-pointer flex items-start gap-2 ${
                            isSelected
                              ? 'bg-sky-500/20 border-sky-400 text-white'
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
                    disabled={Boolean(assessmentResult)}
                    value={selected}
                    onChange={(e) =>
                      setAssessmentAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="พิมพ์คำตอบที่นี่..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm"
                  />
                )}

                {itemResult && (
                  <div
                    className={`p-3 rounded-xl border text-xs space-y-1 ${
                      itemResult.isCorrect
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                        : 'bg-rose-950/40 border-rose-500/40 text-rose-100'
                    }`}
                  >
                    <p className="font-black">
                      {itemResult.isCorrect
                        ? '✓ ถูกต้อง'
                        : `✗ ผิด — คำตอบที่ถูก: ${correctText || itemResult.acceptedAnswers.join(' / ')}`}
                    </p>
                    {itemResult.distractorExplanationTh && (
                      <p className="text-amber-200">
                        ตัวลวง: {itemResult.distractorExplanationTh}
                      </p>
                    )}
                    <p className="text-slate-200">{itemResult.explanationTh}</p>
                  </div>
                )}
              </div>
            );
          })}

          {assessmentError && (
            <p className="text-xs sm:text-sm text-rose-400 font-bold">{assessmentError}</p>
          )}

          {!assessmentResult && (
            <button
              type="button"
              disabled={assessmentSubmitting}
              onClick={handleSubmitAssessment}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-sm font-black cursor-pointer"
            >
              {assessmentSubmitting ? 'กำลังตรวจคำตอบ...' : 'ส่งคำตอบแบบทดสอบ'}
            </button>
          )}
        </div>
      )}

      {/* TAB 5: SUMMARY & NEXT STEP (16. Summary + 17. Related Lessons & Next Step) */}
      {activeTab === 'summary' && (
        <div className="space-y-6">
          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-black text-white">สรุปสาระสำคัญ (Key Takeaways)</h2>
            <ul className="space-y-2">
              {lesson.summary.keyTakeawaysTh.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {lesson.summary.summaryEn && (
              <p className="text-xs text-sky-300 pt-2 border-t border-slate-800">
                {lesson.summary.summaryEn}
              </p>
            )}
          </section>

          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-4">
            <h2 className="text-base font-black text-white">บทเรียนที่เกี่ยวข้องและก้าวถัดไป</h2>
            <div className="flex flex-wrap gap-2">
              {lesson.relatedLessons.map((relId) => (
                <Link
                  key={relId}
                  href={`/grammar/lesson/${relId}`}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-sky-300"
                >
                  {relId}
                </Link>
              ))}
            </div>

            {lesson.nextLessonId && (
              <Link
                href={`/grammar/lesson/${lesson.nextLessonId}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black"
              >
                <span>ไปบทเรียนถัดไป: {lesson.nextLessonId}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
