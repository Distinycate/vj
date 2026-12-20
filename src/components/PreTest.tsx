'use client';
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Volume2 } from 'lucide-react';
import { playWordAudio } from '@/utils/audio';
import { useAssessmentSubmission } from '@/hooks/useAssessmentSubmission';
import AssessmentSaveStatus from './AssessmentSaveStatus';
import type {
  PublicAssessmentChoice,
  PublicAssessmentQuestion,
  SubmittedAssessmentAnswer,
} from '@/lib/assessmentPrivate';

export default function PreTest({
  onExit,
  onDashboard,
}: {
  onExit?: () => void;
  onDashboard?: () => void;
} = {}) {
  const { student, progress, setProgress, setScreen, logout } = useAppStore();
  const [attemptId, setAttemptId] = useState('');
  const [questions, setQuestions] = useState<PublicAssessmentQuestion[]>([]);
  const [answers, setAnswers] = useState<SubmittedAssessmentAnswer[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [serverScore, setServerScore] = useState<number | null>(null);
  const [serverFirstScore, setServerFirstScore] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [pretestCount, setPretestCount] = useState(0);
  const [previousPretests, setPreviousPretests] = useState<any[]>([]);
  const [epoch, setEpoch] = useState('');
  const [loadError, setLoadError] = useState('');
  const [savedCount, setSavedCount] = useState<number | null>(null);
  const submission = useAssessmentSubmission();
  const requiredRounds = student?.user_type === 'EXTERNAL' ? 1 : 5;

  const fetchPretestData = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const response = await fetch('/api/student/assessment/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'PRE_TEST' }),
        cache: 'no-store',
      });
      const state = await response.json();
      if (!response.ok || !state.success) {
        throw new Error(state.error || 'โหลดข้อสอบไม่สำเร็จ');
      }

      if (state.summary?.completed) {
        setProgress(state.progress);
        setScreen('dashboard');
        return;
      }

      setAttemptId(state.attemptId);
      setEpoch(state.epoch);
      setPretestCount(state.summary?.count || 0);
      setPreviousPretests([...(state.pretests || [])].reverse());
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
  }, [setProgress, setScreen]);

  useEffect(() => {
    fetchPretestData();
  }, [student.id, fetchPretestData]);

  const acceptSavedResult = (result: any) => {
    setSavedCount(result.count);
    setServerScore(typeof result.score === 'number' ? result.score : null);
    setServerFirstScore(typeof result.firstScore === 'number' ? result.firstScore : null);
    setIsFinished(true);
    setProgress({
      ...progress,
      current_stage: result.newStage ?? progress?.current_stage ?? 1,
      pretest_score: result.preScore,
      pretest_date: result.completedAll ? new Date().toISOString() : null,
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
        type: 'PRE_TEST',
        answers: nextAnswers,
        timeSpentSec: duration,
        epoch,
      });
      if (result) acceptSavedResult(result);
    }
  };

  const retrySave = async () => {
    const result = await submission.submit();
    if (result) acceptSavedResult(result);
  };

  const handleNextAttempt = () => {
    submission.reset();
    setSavedCount(null);
    setServerScore(null);
    setServerFirstScore(null);
    setIsFinished(false);
    fetchPretestData();
  };

  const handleExit = () => {
    if (onExit) {
      onExit();
      return;
    }
    logout();
  };

  const handleDashboard = () => {
    if (onDashboard) {
      onDashboard();
      return;
    }
    setScreen('dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center">
        <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-400">กำลังเตรียมข้อสอบ Pre-Test (ตรวจบน Server)...</p>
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
        onRetry={fetchPretestData}
      />
    );
  }
  if (submission.saving || submission.error) {
    return <AssessmentSaveStatus {...submission} onRetry={retrySave} />;
  }

  if (isFinished) {
    const currentAttemptNum = savedCount ?? pretestCount + 1;
    const isAllCompleted = currentAttemptNum >= requiredRounds;

    return (
      <div data-testid="pretest-result" className="min-h-screen bg-slate-950 flex justify-center items-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="vj-surface-elevated p-8 text-center w-full max-w-md"
        >
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">{isAllCompleted ? '🎉' : '🏆'}</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            {isAllCompleted ? `จบการประเมินครบ ${requiredRounds} ครั้ง!` : `จบการประเมินรอบที่ ${currentAttemptNum}`}
          </h2>

          <p className="text-slate-300 text-lg mb-2">
            คะแนนรอบนี้ (ตรวจบน Server):{' '}
            <strong className="text-emerald-400 text-2xl font-bold">
              {serverScore ?? '-'} / {questions.length}
            </strong>
          </p>
          {serverFirstScore !== null && (
            <p className="text-xs text-slate-400 mb-6">
              คะแนนครั้งแรกล็อกสำหรับงานวิจัย: {serverFirstScore} / {questions.length}
            </p>
          )}

          {!isAllCompleted ? (
            <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 mb-8 text-left space-y-2">
              <p className="text-slate-200 text-sm font-bold">ข้อมูลความก้าวหน้าการประเมิน</p>
              <p className="text-slate-400 text-xs leading-relaxed">
                ทำ Pre-Test ให้ครบ {requiredRounds} ครั้ง เพื่อสร้างฐานคะแนนก่อนปลดล็อกด่านจริง
                (ทำไปแล้ว {currentAttemptNum}/{requiredRounds} ครั้ง)
              </p>
            </div>
          ) : (
            <div className="bg-emerald-500/10 rounded-2xl p-4 border border-emerald-500/30 mb-8">
              <p className="text-emerald-300 font-bold text-sm">
                บันทึกฐานคะแนนครบเรียบร้อย พร้อมเริ่มด่าน 1 แล้ว!
              </p>
            </div>
          )}

          <div className="flex flex-col gap-3">
            {!isAllCompleted ? (
              <button
                onClick={handleNextAttempt}
                className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold cursor-pointer"
              >
                ทำรอบที่ {currentAttemptNum + 1} ต่อ
              </button>
            ) : (
              <button
                onClick={handleDashboard}
                className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold cursor-pointer"
              >
                เข้าสู่หน้าหลักเพื่อเริ่มผจญภัย
              </button>
            )}
            <button
              onClick={handleExit}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer"
            >
              ออกจากระบบ
            </button>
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
        backgroundImage: 'radial-gradient(circle at 18% 12%, rgba(16, 185, 129, 0.14) 0%, transparent 45%)',
      }}
    >
      <div className="w-full max-w-xl space-y-5 relative z-10">
        {/* Progress Header */}
        <div className="vj-surface p-4 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-400 block">
              วัดระดับก่อนเรียน (Pre-Test) • รอบที่ {pretestCount + 1} / {requiredRounds}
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
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question Card */}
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
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 transition cursor-pointer"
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
                className="w-full min-h-[52px] px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-400/60 text-white font-semibold text-base transition cursor-pointer vj-focus"
              >
                {choice.text}
              </button>
            ))}
          </div>
        </motion.div>

        {previousPretests.length > 0 && (
          <p className="text-center text-xs text-slate-500">
            บันทึกแล้ว {previousPretests.length} รอบในภาคเรียนนี้ • ตรวจคำตอบบน Server 100%
          </p>
        )}
      </div>
    </div>
  );
}
