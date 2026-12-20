'use client';
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Volume2, Home, CheckCircle2, RotateCcw, BookOpen } from 'lucide-react';
import { playWordAudio } from '@/utils/audio';
import { useAssessmentSubmission } from '@/hooks/useAssessmentSubmission';
import AssessmentSaveStatus from './AssessmentSaveStatus';
import type {
  PublicAssessmentChoice,
  PublicAssessmentQuestion,
  SubmittedAssessmentAnswer,
  WrongWordReviewItem,
} from '@/lib/assessmentPrivate';

interface PostTestProps {
  onExit?: () => void;
  onDashboard?: () => void;
}

export default function PostTest({ onExit, onDashboard }: PostTestProps = {}) {
  const { student, progress, setProgress, setScreen } = useAppStore();
  const stageCheckpoint: number | undefined = progress?.assessment_checkpoint || undefined;
  const [attemptId, setAttemptId] = useState('');
  const [questions, setQuestions] = useState<PublicAssessmentQuestion[]>([]);
  const [answers, setAnswers] = useState<SubmittedAssessmentAnswer[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [epoch, setEpoch] = useState('');
  const [loadError, setLoadError] = useState('');

  // Server result & mandatory wrong-word review state
  const [resultData, setResultData] = useState<{
    score: number;
    totalQuestions: number;
    accuracy: number;
    passed: boolean;
    firstScore: number;
    bestScore: number;
    wrongWords: WrongWordReviewItem[];
    reviewRequired: boolean;
    reviewSessionId?: string;
  } | null>(null);
  const [reviewQueue, setReviewQueue] = useState<WrongWordReviewItem[]>([]);
  const [reviewSessionId, setReviewSessionId] = useState<string>('');
  const [markingReview, setMarkingReview] = useState(false);

  const submission = useAssessmentSubmission();

  const fetchPosttestData = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const response = await fetch('/api/student/assessment/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'POST_TEST',
          ...(stageCheckpoint ? { stageCheckpoint } : {}),
        }),
        cache: 'no-store',
      });
      const state = await response.json();
      if (!response.ok || !state.success) {
        throw new Error(state.error || 'โหลดข้อสอบไม่สำเร็จ');
      }

      setEpoch(state.epoch);

      // Mandatory 1-round wrong-word review before checkpoint retry
      if (state.reviewRequired) {
        setReviewQueue(state.wrongWordsToReview || []);
        setReviewSessionId(state.reviewSessionId || '');
        setQuestions([]);
        setAttemptId('');
        return;
      }

      setReviewQueue([]);
      setReviewSessionId('');
      setAttemptId(state.attemptId);
      setQuestions(state.publicQuestions || []);
      setAnswers([]);
      setCurrentIndex(0);
      setStartTime(Date.now());
    } catch (e) {
      console.error(e);
      setLoadError(e instanceof Error ? e.message : 'โหลดข้อสอบไม่สำเร็จ กรุณาลองใหม่');
    } finally {
      setLoading(false);
    }
  }, [stageCheckpoint]);

  useEffect(() => {
    fetchPosttestData();
  }, [student.id, fetchPosttestData]);

  const acceptSavedResult = (result: any) => {
    setIsFinished(true);
    setResultData({
      score: result.score ?? 0,
      totalQuestions: result.totalQuestions ?? questions.length,
      accuracy: result.accuracy ?? 0,
      passed: Boolean(result.passed),
      firstScore: result.firstScore ?? result.score ?? 0,
      bestScore: result.bestScore ?? result.score ?? 0,
      wrongWords: Array.isArray(result.wrongWords) ? result.wrongWords : [],
      reviewRequired: Boolean(result.reviewRequired),
      reviewSessionId: result.reviewSessionId,
    });
    if (result.reviewSessionId) setReviewSessionId(result.reviewSessionId);
    setProgress({
      ...progress,
      pretest_score: result.preScore ?? progress?.pretest_score ?? null,
      posttest_score: result.postScore ?? progress?.posttest_score ?? null,
      posttest_date: new Date().toISOString(),
    });
  };

  const handleAnswer = async (choice: PublicAssessmentChoice) => {
    if (submission.saving || submission.error || isFinished) return;
    const currentQuestion = questions[currentIndex];
    const nextAnswers: SubmittedAssessmentAnswer[] = [
      ...answers,
      { questionId: currentQuestion.questionId, choiceId: choice.choiceId },
    ];
    setAnswers(nextAnswers);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      const duration = Math.round((Date.now() - startTime) / 1000);
      const result = await submission.submit({
        attemptId,
        type: 'POST_TEST',
        answers: nextAnswers,
        timeSpentSec: duration,
        epoch,
        stageCheckpoint,
      });
      if (result) acceptSavedResult(result);
    }
  };

  const retrySave = async () => {
    const result = await submission.submit();
    if (result) acceptSavedResult(result);
  };

  const handleCompleteWrongWordReview = async () => {
    if (!reviewSessionId || markingReview) return;
    setMarkingReview(true);
    try {
      const res = await fetch('/api/student/assessment/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: reviewSessionId }),
      });
      if (!res.ok) throw new Error('บันทึกการทบทวนไม่สำเร็จ');
      submission.reset();
      setIsFinished(false);
      setResultData(null);
      await fetchPosttestData();
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'บันทึกการทบทวนไม่สำเร็จ');
    } finally {
      setMarkingReview(false);
    }
  };

  const handleBackToDashboard = () => {
    if (onDashboard) onDashboard();
    else if (onExit) onExit();
    else setScreen('dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center">
        <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-400 text-sm font-medium">กำลังเตรียมข้อสอบ Checkpoint Post-Test...</p>
      </div>
    );
  }

  // Mandatory wrong-word review gate before retrying a failed Checkpoint
  if (reviewQueue.length > 0 && !isFinished) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex justify-center items-center p-4">
        <div className="vj-surface-elevated p-6 sm:p-8 w-full max-w-lg space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-300">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                ทบทวนคำที่ตอบผิดก่อนสอบซ่อม {stageCheckpoint ? `(ด่าน ${stageCheckpoint})` : ''}
              </h2>
              <p className="text-xs text-slate-400">
                ทวนให้ครบ {reviewQueue.length} คำ แล้วกดปุ่มด้านล่างเพื่อเปิดสอบซ่อม
              </p>
            </div>
          </div>

          <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
            {reviewQueue.map((item) => (
              <div
                key={item.wordId}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800"
              >
                <div>
                  <div className="font-bold text-white">{item.word}</div>
                  <div className="text-xs text-emerald-300">{item.meaningTh}</div>
                </div>
                <button
                  type="button"
                  onClick={() => playWordAudio(item.word)}
                  aria-label={`ฟังเสียงคำว่า ${item.word}`}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              disabled={markingReview}
              onClick={handleCompleteWrongWordReview}
              className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <CheckCircle2 className="w-5 h-5" />
              {markingReview ? 'กำลังบันทึก...' : 'ทบทวนครบแล้ว — เริ่มสอบซ่อม'}
            </button>
            <button
              type="button"
              onClick={handleBackToDashboard}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer"
            >
              กลับหน้าหลัก
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loadError || (!loading && questions.length === 0)) {
    return (
      <AssessmentSaveStatus
        mode="load"
        saving={false}
        error={loadError || 'ยังไม่มีข้อสอบที่พร้อมใช้งาน กรุณาแจ้งครู'}
        reloadRequired={false}
        onRetry={fetchPosttestData}
      />
    );
  }
  if (submission.saving || submission.error) {
    return <AssessmentSaveStatus {...submission} onRetry={retrySave} />;
  }

  if (isFinished && resultData) {
    return (
      <div className="min-h-screen bg-slate-950 flex justify-center items-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="vj-surface-elevated p-6 sm:p-8 text-center w-full max-w-md space-y-5"
        >
          <div
            className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto ${
              resultData.passed ? 'bg-emerald-500/20' : 'bg-amber-500/20'
            }`}
          >
            <span className="text-4xl">{resultData.passed ? '🎉' : '📚'}</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">
              {resultData.passed
                ? `ผ่าน Checkpoint ${stageCheckpoint ? `ด่าน ${stageCheckpoint}` : ''}!`
                : 'ยังไม่ผ่านเกณฑ์ 70% — ทวนคำผิด 1 รอบก่อนสอบซ่อม'}
            </h2>
            <p className="text-slate-300 mt-2">
              คะแนนรอบนี้ (Server ตรวจ):{' '}
              <strong className={resultData.passed ? 'text-emerald-400 text-2xl' : 'text-amber-300 text-2xl'}>
                {resultData.score} / {resultData.totalQuestions}
              </strong>{' '}
              <span className="text-xs text-slate-400">({resultData.accuracy}%)</span>
            </p>
            <p className="text-xs text-slate-400 mt-1">
              คะแนนครั้งแรกล็อกเพื่อวิจัย: {resultData.firstScore} • คะแนนสูงสุด: {resultData.bestScore}
            </p>
          </div>

          {!resultData.passed && resultData.wrongWords.length > 0 && (
            <div className="text-left bg-slate-900/80 border border-slate-800 rounded-2xl p-3 max-h-48 overflow-y-auto space-y-2">
              <p className="text-xs font-bold text-amber-300">คำที่ต้องทบทวน ({resultData.wrongWords.length} คำ)</p>
              {resultData.wrongWords.map((w) => (
                <div key={w.wordId} className="flex justify-between text-xs border-b border-slate-800/60 pb-1">
                  <span className="font-bold text-white">{w.word}</span>
                  <span className="text-slate-300">{w.meaningTh}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            {!resultData.passed && resultData.reviewRequired ? (
              <button
                type="button"
                disabled={markingReview}
                onClick={handleCompleteWrongWordReview}
                className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                {markingReview ? 'กำลังบันทึก...' : 'ทบทวนครบแล้ว — สอบซ่อม'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleBackToDashboard}
                className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Home className="w-4 h-4" />
                {resultData.passed ? 'กลับแผนที่เพื่อไปโลกถัดไป' : 'กลับหน้าหลัก'}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 select-none relative overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(circle at 82% 14%, rgba(14, 165, 233, 0.14) 0%, transparent 45%)',
      }}
    >
      <div className="w-full max-w-xl space-y-5 relative z-10">
        <div className="vj-surface p-4 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-sky-400 block">
              Checkpoint Post-Test {stageCheckpoint ? `• ด่าน ${stageCheckpoint}` : ''} (เกณฑ์ผ่าน 70%)
            </span>
            <span className="text-sm font-bold text-white">
              ข้อที่ {currentIndex + 1} จาก {questions.length}
            </span>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-mono">
            {progressPct}%
          </span>
        </div>

        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <div
            className="h-full bg-sky-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <motion.div
          key={currentQuestion.questionId}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="vj-surface-elevated p-6 sm:p-8 text-center"
        >
          <p className="text-xs text-slate-400 mb-3">คำศัพท์นี้แปลว่าอะไร?</p>
          <div className="flex items-center justify-center gap-3 mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {currentQuestion.word}
            </h1>
            <button
              type="button"
              onClick={() => playWordAudio(currentQuestion.word)}
              aria-label="ฟังเสียงคำศัพท์"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 transition cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 text-left">
            {currentQuestion.choices.map((choice) => (
              <button
                key={choice.choiceId}
                type="button"
                onClick={() => handleAnswer(choice)}
                className="w-full min-h-[52px] px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-sky-400/60 text-white font-semibold text-base transition cursor-pointer vj-focus"
              >
                {choice.text}
              </button>
            ))}
          </div>
        </motion.div>

        <button
          type="button"
          onClick={handleBackToDashboard}
          className="w-full py-2.5 rounded-xl text-xs text-slate-400 hover:text-white transition cursor-pointer"
        >
          กลับหน้าหลัก
        </button>
      </div>
    </div>
  );
}
