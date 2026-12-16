'use client';

import { useState, use, useMemo, useEffect, useRef } from 'react';
import { enqueueOfflineSubmission } from '@/lib/offline/syncQueue';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Trophy,
  Star,
  Send,
  RotateCcw,
  Lightbulb,
  Eye,
} from 'lucide-react';
import {
  getWorksheetUnit,
  WORKSHEET_PASS_ACCURACY_MIN,
  isWorksheetPassed,
} from '@/data/worksheets/index';
import { buildShuffledWorksheetSession, hashSeed } from '@/lib/worksheets/shuffle';
import WordBankChips from '@/components/worksheets/WordBankChips';
import WorksheetQuestionCard, {
  type QuestionReviewResult,
} from '@/components/worksheets/WorksheetQuestionCard';
import { puzzleAudio } from '@/lib/puzzle/puzzleAudio';

interface PageProps {
  params: Promise<{ unitId: string }>;
}

export default function WorksheetRoomPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const unitId = resolvedParams.unitId;

  const unit = useMemo(() => getWorksheetUnit(unitId), [unitId]);

  // Anti-pattern randomization seed: deterministic on SSR (no hydration mismatch),
  // randomized on client mount and on every retry ("ทำใหม่อีกครั้ง").
  const [attemptSeed, setAttemptSeed] = useState<number>(() => hashSeed(unitId));

  useEffect(() => {
    setAttemptSeed(Math.floor(Math.random() * 2147483647));
  }, [unitId]);

  const shuffledSession = useMemo(() => {
    if (!unit) return { questions: [], wordBank: [] };
    return buildShuffledWorksheetSession(unit, attemptSeed);
  }, [unit, attemptSeed]);

  const displayedQuestions = shuffledSession.questions;
  const displayedWordBank = shuffledSession.wordBank;

  // States
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [focusedQuestionId, setFocusedQuestionId] = useState<string>('');
  const [showAllHints, setShowAllHints] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitResult, setSubmitResult] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [accessState, setAccessState] = useState<'checking' | 'ok' | 'unauthenticated' | 'locked'>('checking');
  const [accessError, setAccessError] = useState<string | null>(null);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, [unitId]);

  useEffect(() => {
    let active = true;
    async function verifyAccess() {
      try {
        const res = await fetch('/api/worksheets');
        if (!active) return;
        if (res.status === 401) {
          setAccessState('unauthenticated');
          return;
        }
        const json = await res.json();
        if (!active) return;
        if (res.ok && json.success) {
          const cfg = json.unitAccess?.[unitId];
          if (cfg && cfg.isAllowed === false) {
            setAccessState('locked');
            setAccessError(`คุณครูยังไม่เปิดใบงาน ${unitId} สำหรับห้อง ${json.studentClassroom || ''}`);
          } else {
            setAccessState('ok');
          }
        } else {
          setAccessState('ok');
        }
      } catch {
        if (active) setAccessState('ok');
      }
    }
    verifyAccess();
    return () => {
      active = false;
    };
  }, [unitId]);

  // Set initial focus (or keep focused question valid when order refreshes)
  useEffect(() => {
    if (displayedQuestions.length > 0 && !displayedQuestions.some((q) => q.id === focusedQuestionId)) {
      setFocusedQuestionId(displayedQuestions[0].id);
    }
  }, [displayedQuestions, focusedQuestionId]);

  const reviewByQuestionId = useMemo(() => {
    const map: Record<string, QuestionReviewResult> = {};
    if (submitResult?.results) {
      for (const r of submitResult.results) {
        map[r.questionId] = r;
      }
    }
    return map;
  }, [submitResult]);

  if (!unit) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-xl font-black mb-2">ไม่พบแบบฝึกหัดชุดนี้ ({unitId})</h1>
        <Link
          href="/challenge/worksheets"
          className="px-5 py-2.5 bg-indigo-600 rounded-xl font-bold text-xs"
        >
          กลับหน้ารวมแบบฝึกหัด
        </Link>
      </div>
    );
  }

  // Calculate used words
  const usedWords = new Set<string>(
    Object.values(answers)
      .filter(Boolean)
      .map((w) => w.toLowerCase())
  );

  // Handle word selection from the Word Bank
  const handleWordSelect = (word: string) => {
    if (!focusedQuestionId || submitResult) return;

    // Fill the word
    const nextAnswers = { ...answers, [focusedQuestionId]: word };
    setAnswers(nextAnswers);
    puzzleAudio.playSelect();

    // Automatically advance to the next unfilled question in displayed order
    const currIdx = displayedQuestions.findIndex((q) => q.id === focusedQuestionId);
    for (let i = 1; i <= displayedQuestions.length; i++) {
      const nextIdx = (currIdx + i) % displayedQuestions.length;
      const nextQ = displayedQuestions[nextIdx];
      if (!nextAnswers[nextQ.id]) {
        setFocusedQuestionId(nextQ.id);
        document
          .getElementById(`question-${nextQ.id}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        break;
      }
    }
  };

  const handleClear = (qId: string) => {
    if (submitResult) return;
    const nextAnswers = { ...answers };
    delete nextAnswers[qId];
    setAnswers(nextAnswers);
    setFocusedQuestionId(qId);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const durationSeconds = startedAtRef.current
        ? Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000))
        : 0;
      const res = await fetch('/api/worksheets/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          unitId: unit.unitId,
          answers,
          questionIds: displayedQuestions.map((q) => q.id),
          durationSeconds,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setSubmitResult(data);
        setIsModalOpen(true);
        if (data.stars >= 2) {
          puzzleAudio.playStageClear();
        } else {
          puzzleAudio.playWordSuccess();
        }
      } else {
        alert(data.error || 'เกิดข้อผิดพลาดในการส่งคำตอบ');
      }
    } catch (e) {
      console.error('Worksheet submit failed:', e);
      const durationSeconds = startedAtRef.current
        ? Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000))
        : 0;
      enqueueOfflineSubmission({
        kind: 'worksheet_submit',
        dedupeKey: unit.unitId,
        endpoint: '/api/worksheets/submit',
        payload: {
          unitId: unit.unitId,
          answers,
          questionIds: displayedQuestions.map((q) => q.id),
          durationSeconds,
        },
      });
      alert('อินเทอร์เน็ตขัดข้อง — ระบบบันทึกคำตอบใบงานไว้ในคิวออฟไลน์แล้ว และจะส่งซิงก์ให้อัตโนมัติเมื่อเน็ตกลับมาครับ');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetryWorksheet = () => {
    const nextSeed = Math.floor(Math.random() * 2147483647);
    setSubmitResult(null);
    setIsModalOpen(false);
    setAnswers({});
    setFocusedQuestionId('');
    setAttemptSeed(nextSeed);
    startedAtRef.current = Date.now();
  };

  const answeredCount = Object.values(answers).filter(Boolean).length;
  const totalCount = displayedQuestions.length;
  const isResultPassed = submitResult
    ? typeof submitResult.isPassed === 'boolean'
      ? submitResult.isPassed
      : isWorksheetPassed(submitResult.score, submitResult.maxScore)
    : false;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Header */}
      <div className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
          <Link
            href="/challenge/worksheets"
            className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            บทเรียนทั้งหมด
          </Link>

          <div className="text-center">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
              {unit.unitId}
            </span>
            <div className="text-sm font-extrabold text-white truncate max-w-[200px]">
              {unit.title}
            </div>
          </div>

          <div className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
            {answeredCount} / {totalCount} ข้อ
          </div>
        </div>
      </div>

      {/* Main Questions List */}
      <div className="max-w-2xl mx-auto w-full px-4 pt-4 pb-6 flex-1 space-y-4">
        {accessState === 'unauthenticated' && (
          <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-bold text-amber-100">
              🔐 คุณยังไม่ได้เข้าสู่ระบบ — กรุณาเข้าสู่ระบบก่อนจึงจะส่งใบงานและบันทึกคะแนนได้
            </p>
            <Link
              href="/"
              className="shrink-0 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs text-center"
            >
              เข้าสู่ระบบ →
            </Link>
          </div>
        )}
        {accessState === 'locked' && (
          <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-400/40 text-xs sm:text-sm font-bold text-rose-100">
            🔒 {accessError || 'คุณครูยังไม่เปิดใบงานชุดนี้สำหรับห้องเรียนของคุณ'}
          </div>
        )}
        {/* Instructions & Global Hint Toggle Card */}
        <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="space-y-1">
            <div>
              💡 <span className="font-bold text-white">คำสั่ง:</span> {unit.instructions}
            </div>
            <div className="text-[11px] font-bold text-emerald-300">
              🎯 เกณฑ์ผ่าน: ต้องได้คะแนนมากกว่า {WORKSHEET_PASS_ACCURACY_MIN}% (ทำข้ามบทไปทำบทไหนก่อนก็ได้)
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowAllHints((prev) => !prev)}
            className={`self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
              showAllHints
                ? 'bg-amber-400/20 text-amber-300 border-amber-400/50'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>{showAllHints ? 'ซ่อนคำใบ้ทั้งหมด' : 'เปิดคำใบ้ทั้งหมด'}</span>
          </button>
        </div>

        {/* Questions Cards (shuffled per attempt) */}
        {displayedQuestions.map((q, idx) => (
          <div key={q.id} id={`question-${q.id}`}>
            <WorksheetQuestionCard
              question={q}
              index={idx}
              value={answers[q.id] || ''}
              isActive={focusedQuestionId === q.id}
              showAllHints={showAllHints}
              reviewResult={reviewByQuestionId[q.id]}
              onFocus={() => setFocusedQuestionId(q.id)}
              onClear={() => handleClear(q.id)}
              onSelectChoice={(choice) => {
                if (submitResult) return;
                setAnswers({ ...answers, [q.id]: choice });
                puzzleAudio.playSelect();
              }}
            />
          </div>
        ))}
      </div>

      {/* Sticky Bottom Dock: Word Bank & Submit Bar (in flow so last question is never covered) */}
      <div className="sticky bottom-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800/80 p-3 sm:p-4">
        <div className="max-w-2xl mx-auto flex flex-col gap-2.5">
          {/* Word Bank Chips (shuffled per attempt) */}
          {displayedWordBank.length > 0 && !submitResult && (
            <WordBankChips
              words={displayedWordBank}
              usedWords={usedWords}
              onSelectWord={handleWordSelect}
            />
          )}

          {/* Submit or Review Action Bar */}
          {submitResult ? (
            <div className="flex items-center justify-between gap-3">
              <div className={`text-xs font-bold ${isResultPassed ? 'text-emerald-300' : 'text-amber-300'}`}>
                ตรวจแล้ว: ได้ {submitResult.score}/{submitResult.maxScore} คะแนน ({submitResult.accuracy}%) •{' '}
                {isResultPassed ? 'ผ่านเกณฑ์ ✓' : `ยังไม่ผ่าน (ต้อง > ${WORKSHEET_PASS_ACCURACY_MIN}%)`}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>สรุปผลคะแนน</span>
                </button>
                <button
                  type="button"
                  onClick={handleRetryWorksheet}
                  className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>ทำใหม่อีกครั้ง</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs text-slate-400 font-bold">
                ความคืบหน้า: {answeredCount} จาก {totalCount} ข้อ ({Math.round((answeredCount / totalCount) * 100)}%)
              </div>

              <button
                type="button"
                disabled={isSubmitting || answeredCount === 0 || accessState === 'unauthenticated' || accessState === 'locked'}
                onClick={handleSubmit}
                className={`px-6 py-3 rounded-2xl font-black text-sm flex items-center gap-2 transition-all cursor-pointer ${
                  answeredCount === totalCount
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 shadow-lg shadow-emerald-500/30 active:scale-95'
                    : answeredCount > 0
                    ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? (
                  <span>กำลังตรวจคำตอบ...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>ส่งแบบฝึกหัด</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Results Modal */}
      {submitResult && isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className={`max-w-md w-full rounded-3xl bg-slate-900 border-2 p-6 text-center shadow-2xl my-auto ${
            isResultPassed ? 'border-emerald-500/40' : 'border-amber-500/40'
          }`}>
            <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center mx-auto mb-3 ${
              isResultPassed
                ? 'bg-emerald-500/20 border-emerald-400'
                : 'bg-amber-500/20 border-amber-400'
            }`}>
              <Trophy className={`w-8 h-8 ${isResultPassed ? 'text-emerald-300' : 'text-amber-300'}`} />
            </div>

            <h2 className="text-2xl font-black text-white">
              {isResultPassed ? 'ผ่านเกณฑ์แบบฝึกหัดแล้ว!' : 'ยังไม่ผ่านเกณฑ์'}
            </h2>
            <p className="text-xs text-slate-300 mt-1">{unit.title}</p>
            <div className="mt-2">
              <span className={`inline-block text-[11px] font-black px-3 py-1 rounded-full border ${
                isResultPassed
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                  : 'bg-rose-500/15 text-rose-300 border-rose-500/40'
              }`}>
                {isResultPassed
                  ? `ผ่านเกณฑ์ (ได้มากกว่า ${WORKSHEET_PASS_ACCURACY_MIN}%)`
                  : `ต้องได้มากกว่า ${WORKSHEET_PASS_ACCURACY_MIN}% ถึงจะถือว่าผ่าน`}
              </span>
            </div>

            {/* Stars */}
            <div className="flex items-center justify-center gap-2 my-4">
              {[1, 2, 3].map((starIdx) => (
                <Star
                  key={starIdx}
                  className={`w-8 h-8 ${
                    starIdx <= submitResult.stars
                      ? 'fill-amber-400 text-amber-400 animate-bounce'
                      : 'fill-slate-800 text-slate-800'
                  }`}
                  style={{ animationDelay: `${starIdx * 150}ms` }}
                />
              ))}
            </div>

            {/* Score Summary */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                <span className="text-[10px] text-slate-400 font-bold block">คะแนนที่ได้</span>
                <span className="text-xl font-black text-emerald-400">
                  {submitResult.score} / {submitResult.maxScore}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                <span className="text-[10px] text-slate-400 font-bold block">ความแม่นยำ</span>
                <span className="text-xl font-black text-amber-400">
                  {submitResult.accuracy}%
                </span>
              </div>
            </div>

            {/* Coins / EXP Rewards */}
            {submitResult.previewOnly ? (
              <div className="mb-5 text-xs font-bold text-sky-300 bg-sky-500/10 border border-sky-400/30 rounded-xl px-3 py-2">
                👩‍🏫 โหมดทดสอบของครูผู้สอน (ตรวจคำตอบจริง ไม่บันทึกคะแนนลงบัญชีนักเรียน)
              </div>
            ) : (
              <div className="flex items-center justify-center gap-4 mb-5 text-xs font-black text-amber-300">
                <span>🪙 +{submitResult.earnedCoins} Coins</span>
                <span>⚡ +{submitResult.earnedExp} EXP</span>
              </div>
            )}

            {/* Review of Results (ordered to match student's displayed questions) */}
            <div className="text-left max-h-56 overflow-y-auto space-y-2 mb-5 p-2 rounded-2xl bg-slate-950/60 border border-slate-800">
              {displayedQuestions.map((q, idx) => {
                const r = reviewByQuestionId[q.id];
                if (!r) return null;
                return (
                  <div key={q.id} className="text-xs p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-300">ข้อที่ {idx + 1}</span>
                      {r.isCorrect ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> ถูกต้อง ({r.expected})
                        </span>
                      ) : (
                        <span className="text-rose-400 font-bold flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" /> ตอบ: {r.submitted} (เฉลย: {r.expected})
                        </span>
                      )}
                    </div>
                    {r.thaiMeaning && (
                      <div className="text-[11px] text-amber-300/90 mt-1">💡 {r.thaiMeaning}</div>
                    )}
                    {r.explanationTh && (
                      <div className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                        📌 {r.explanationTh}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-full py-3 rounded-2xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>ดูเฉลยละเอียดในหน้าใบงาน</span>
              </button>

              <button
                type="button"
                onClick={handleRetryWorksheet}
                className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ทำใหม่อีกครั้ง</span>
              </button>

              <Link
                href="/challenge/worksheets"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-sm block shadow-lg transition-all"
              >
                กลับหน้ารวมแบบฝึกหัด
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
