'use client';

import { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  HelpCircle,
  RotateCcw,
  Send,
  Sparkles,
  Star,
  Trophy,
  XCircle,
  FileText,
  Check,
  Eye,
  Lock,
} from 'lucide-react';
import { getOnetPublicYearConfig, NATIONAL_BENCHMARKS } from '@/data/onet/onetPublicMeta';

interface PageProps {
  params: Promise<{ year: string }>;
}

export default function OnetExamRoomPage({ params }: PageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const yearNum = Number(resolvedParams.year);
  const config = getOnetPublicYearConfig(yearNum);

  // States
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [activeTab, setActiveTab] = useState<'pdf' | 'sheet'>('pdf');
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMobileSheetModal, setShowMobileSheetModal] = useState(false);
  const [examResult, setExamResult] = useState<any | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');
  const [isAllowed, setIsAllowed] = useState<boolean | null>(null);
  const [authRequired, setAuthRequired] = useState(false);
  const [accessError, setAccessError] = useState<string | null>(null);
  const [accessCheckNonce, setAccessCheckNonce] = useState(0);
  const [isTeacherPreview, setIsTeacherPreview] = useState(false);
  const [studentId, setStudentId] = useState<string | null>(null);
  const [submissionId, setSubmissionId] = useState<string>('');
  const [studentClassroom, setStudentClassroom] = useState<string>('');
  const [mobileQNumber, setMobileQNumber] = useState<number>(1);
  const [orderingStep, setOrderingStep] = useState<number>(0);

  const questionRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const pillRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const secondsElapsedRef = useRef(0);
  useEffect(() => {
    secondsElapsedRef.current = secondsElapsed;
  }, [secondsElapsed]);

  // Auto-scroll active question pill into view in mobile dock
  useEffect(() => {
    const el = pillRefs.current[mobileQNumber];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [mobileQNumber]);

  // Check access permission on mount (fail-closed on auth or connectivity errors)
  useEffect(() => {
    let cancelled = false;
    async function checkAccess() {
      setAccessError(null);
      setIsAllowed(null);
      try {
        const res = await fetch('/api/student/onet', { credentials: 'include' });
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (res.status === 401 || res.status === 403) {
          setAuthRequired(true);
          setAccessError(null);
          setIsAllowed(false);
          return;
        }
        if (res.ok && data.success) {
          setAuthRequired(false);
          setAccessError(null);
          setIsTeacherPreview(Boolean(data.isTeacherPreview));
          setStudentId(typeof data.studentId === 'string' ? data.studentId : null);
          setStudentClassroom(data.studentClassroom || '');
          const access = data.yearAccess?.[String(yearNum)];
          if (access?.isAllowed === true) {
            setIsAllowed(true);
          } else {
            setIsAllowed(false);
          }
        } else {
          setAccessError(data.error || 'ไม่สามารถตรวจสอบสิทธิ์การเข้าสอบได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง');
          setIsAllowed(false);
        }
      } catch {
        if (cancelled) return;
        setAccessError('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์เพื่อตรวจสอบสิทธิ์การเข้าสอบได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง');
        setIsAllowed(false);
      }
    }
    checkAccess();
    return () => {
      cancelled = true;
    };
  }, [yearNum, accessCheckNonce]);

  // Timer
  useEffect(() => {
    if (examResult || isAllowed !== true) return;
    const interval = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [examResult, isAllowed]);

  // Helper for per-account draft key (prevents leakage across students on shared school computers)
  const draftStorageKey = studentId ? `vj_onet_draft_v2_${studentId}_${yearNum}` : null;

  const generateSubmissionId = () =>
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `sub_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

  // Load account-scoped draft answers from localStorage once studentId is known
  useEffect(() => {
    if (!draftStorageKey) {
      setSubmissionId(generateSubmissionId());
      return;
    }
    try {
      const raw = localStorage.getItem(draftStorageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.answers && typeof parsed.answers === 'object') {
          setAnswers(parsed.answers);
          setSubmissionId(typeof parsed.submissionId === 'string' ? parsed.submissionId : generateSubmissionId());
          return;
        }
      }
    } catch (e) {
      console.warn('Failed to load draft:', e);
    }
    setAnswers({});
    setSubmissionId(generateSubmissionId());
  }, [draftStorageKey]);

  // Save account-scoped draft answers to localStorage
  const updateAnswer = (questionNumber: number, value: any) => {
    const updated = { ...answers, [String(questionNumber)]: value };
    setAnswers(updated);
    setSubmitError(null);
    if (!draftStorageKey) return;
    try {
      const activeSubId = submissionId || generateSubmissionId();
      if (!submissionId) setSubmissionId(activeSubId);
      localStorage.setItem(
        draftStorageKey,
        JSON.stringify({ answers: updated, submissionId: activeSubId, updatedAt: new Date().toISOString() })
      );
    } catch (e) {
      console.warn('Failed to save draft:', e);
    }
  };

  // Initial ping to server so student immediately shows as active in live arena
  useEffect(() => {
    if (examResult || !config || isAllowed !== true || isTeacherPreview) return;
    const sendInitialPing = () => {
      fetch('/api/student/onet/live', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year: yearNum,
          answers: answers || {},
          durationSeconds: secondsElapsedRef.current,
        }),
      }).catch(() => {});
    };
    sendInitialPing();
  }, [yearNum, isAllowed, isTeacherPreview]);

  // Debounced live sync to server so teacher can see realtime progress without clock clearing timeout
  useEffect(() => {
    if (examResult || !config || isAllowed !== true || isTeacherPreview) return;

    const timer = setTimeout(() => {
      fetch('/api/student/onet/live', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year: yearNum,
          answers,
          durationSeconds: secondsElapsedRef.current,
        }),
      }).catch(() => {});
    }, 400);

    return () => clearTimeout(timer);
  }, [answers, yearNum, examResult, isAllowed, isTeacherPreview]);

  const updateOrderingAnswer = (questionNumber: number, stepIndex: number, letter: string) => {
    const current = Array.isArray(answers[String(questionNumber)])
      ? [...answers[String(questionNumber)]]
      : ['', '', '', '', '', ''];
    current[stepIndex] = letter;
    updateAnswer(questionNumber, current);
  };

  if (!config) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-black mb-2">ไม่พบชุดข้อสอบปี {resolvedParams.year}</h1>
        <p className="text-slate-400 text-sm mb-6">ชุดข้อสอบนี้ยังไม่เปิดให้เข้าใช้งาน หรือกำลังเตรียมข้อมูล</p>
        <Link href="/challenge/onet" className="px-5 py-2.5 bg-indigo-600 rounded-xl font-bold text-xs">
          กลับหน้ารวม O-NET
        </Link>
      </div>
    );
  }

  // Answered count calculation
  const totalQuestions = config.questions.length;
  let answeredCount = 0;
  config.questions.forEach((q) => {
    const a = answers[String(q.number)];
    if (q.type === 'single' && a) answeredCount++;
    else if (q.type === 'ordering' && Array.isArray(a) && a.filter(Boolean).length === 6) answeredCount++;
  });

  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);
  const currentMobileQ =
    config.questions.find((q) => q.number === mobileQNumber) || config.questions[0];

  // Format stopwatch
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const scrollToQuestion = (qNum: number) => {
    if (activeTab === 'pdf') {
      setActiveTab('sheet');
    }
    setTimeout(() => {
      const el = questionRefs.current[qNum];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const handleSubmit = async () => {
    setShowConfirmModal(false);
    setSubmitError(null);
    if (isTeacherPreview) {
      alert('ขณะนี้อยู่ในโหมดดูตัวอย่างสำหรับครู (Preview) ระบบจะไม่บันทึกคะแนนลงบัญชีนักเรียน');
      return;
    }
    setIsSubmitting(true);
    const activeSubmissionId = submissionId || generateSubmissionId();
    if (!submissionId) setSubmissionId(activeSubmissionId);
    try {
      const res = await fetch('/api/student/onet', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year: yearNum,
          answers,
          durationSeconds: secondsElapsed,
          submissionId: activeSubmissionId,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setExamResult(data);
        setSubmitError(null);
        // Clear account-scoped draft only AFTER server confirms persistence
        try {
          if (draftStorageKey) {
            localStorage.removeItem(draftStorageKey);
          }
          setSubmissionId(generateSubmissionId());
        } catch (e) {
          console.warn('Failed to clear local onet draft:', e);
        }
      } else {
        setSubmitError(
          data.error || 'บันทึกคำตอบไม่สำเร็จ กรุณากดลองส่งใหม่ (คำตอบของคุณยังถูกเก็บไว้อยู่ครบ)'
        );
      }
    } catch (e) {
      console.error('Submit error:', e);
      setSubmitError('เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณากดลองส่งใหม่ (คำตอบของคุณยังถูกเก็บไว้อยู่ครบ)');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authRequired) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans text-slate-100">
        <div className="max-w-md w-full bg-slate-900 border border-cyan-500/30 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center text-3xl mx-auto border border-cyan-500/30">
            🔑
          </div>
          <h2 className="text-xl font-black text-white">กรุณาเข้าสู่ระบบนักเรียนก่อนเข้าสอบ</h2>
          <p className="text-sm text-slate-300">
            เข้าสู่ระบบด้วยเลขประจำตัวประชาชนและรหัสนักเรียนก่อน ระบบจะพากลับมาทำข้อสอบ O-NET ปี {yearNum} ให้อัตโนมัติ
          </p>
          <div className="pt-2">
            <Link
              href={`/?next=/challenge/onet/${yearNum}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              เข้าสู่ระบบนักเรียนเพื่อเริ่มสอบ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (accessError) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans text-slate-100">
        <div className="max-w-md w-full bg-slate-900 border border-rose-500/30 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-300 flex items-center justify-center text-3xl mx-auto border border-rose-500/30">
            📡
          </div>
          <h2 className="text-xl font-black text-white">ตรวจสอบสิทธิ์การเข้าสอบไม่สำเร็จ</h2>
          <p className="text-sm text-slate-300">{accessError}</p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setAccessCheckNonce((n) => n + 1)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              ลองตรวจสอบสิทธิ์ใหม่
            </button>
            <Link
              href="/challenge/onet"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> กลับหน้า O-NET
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isAllowed === null) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans text-slate-100">
        <div className="max-w-sm w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-3 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-2xl mx-auto border border-indigo-500/30 animate-pulse">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-base font-black text-white">กำลังตรวจสอบสิทธิ์เข้าห้องสอบ...</h2>
          <p className="text-xs text-slate-400">กรุณารอสักครู่ ระบบกำลังยืนยันบัญชีและชุดข้อสอบปี {yearNum}</p>
        </div>
      </div>
    );
  }

  if (isAllowed === false) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans text-slate-100">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-3xl mx-auto border border-amber-500/30">
            🔒
          </div>
          <h2 className="text-xl font-black text-white">ชุดข้อสอบปี {yearNum} ยังไม่เปิดให้เข้าทำ</h2>
          <p className="text-sm text-slate-300">
            คุณครูยังไม่ได้เปิดชุดข้อสอบปีนี้สำหรับห้องเรียนของน้อง {studentClassroom && <strong className="text-cyan-400">(ห้อง {studentClassroom})</strong>}
          </p>
          <p className="text-xs text-slate-500">
            กรุณารอคุณครูประจำวิชาเปิดระบบห้องสอบเมื่อถึงคาบเรียน หรือเลือกลุยข้อสอบปีอื่นที่คุณครูเปิดไว้แล้ว
          </p>
          <div className="pt-2">
            <Link
              href="/challenge/onet"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" /> กลับสู่หน้าชาเลนจ์ O-NET
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen h-[100dvh] w-full max-w-full overflow-hidden bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* ── Top Header Bar ─────────────────────────────────────────── */}
      {submitError && (
        <div className="bg-rose-950/95 border-b border-rose-500/40 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-rose-100 z-40 shrink-0">
          <span className="font-bold">⚠️ {submitError}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-3 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 font-black cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'กำลังส่ง...' : 'ลองส่งคำตอบใหม่'}
            </button>
            <button
              type="button"
              onClick={() => setSubmitError(null)}
              className="px-2 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
            >
              ปิด
            </button>
          </div>
        </div>
      )}
      <header className="h-14 sm:h-16 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 sticky top-0 w-full max-w-full">
        <div className="flex items-center gap-3">
          <Link
            href="/challenge/onet"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="กลับไปเลือกปี"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                ปี {yearNum}
              </span>
              {isTeacherPreview && (
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  โหมดครูดูตัวอย่าง
                </span>
              )}
              <h1 className="text-xs sm:text-sm font-black text-white hidden sm:inline">
                {config.title}
              </h1>
            </div>
            <p className="text-[10px] text-slate-400">
              โจทย์ข้อสอบจริง {totalQuestions} ข้อ • ไม่จำกัดเวลาทำ
            </p>
          </div>
        </div>

        {/* Center Progress & Timer */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
            <Clock className="w-3.5 h-3.5 text-purple-400" />
            <span>{formatTime(secondsElapsed)}</span>
          </div>

          <div className="hidden md:flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400 font-bold">ตอบแล้ว:</span>
            <span className="font-black text-cyan-400 font-mono">
              {answeredCount} / {totalQuestions}
            </span>
            <div className="w-20 bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Action */}
        <div className="flex items-center gap-2">
          {/* Mobile view review button */}
          <button
            type="button"
            onClick={() => setShowMobileSheetModal(true)}
            className="flex lg:hidden items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold active:scale-95 transition-transform"
          >
            <span>📋 ตรวจทาน</span>
            <span className="text-[10px] bg-indigo-400 text-slate-950 px-1.5 py-0.2 rounded-full font-black">
              {answeredCount}/{totalQuestions}
            </span>
          </button>

          <button
            onClick={() => {
              if (answeredCount < totalQuestions) {
                setShowConfirmModal(true);
              } else {
                handleSubmit();
              }
            }}
            disabled={isSubmitting}
            className={`px-4 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1.5 shadow-lg transition-transform active:scale-95 ${
              answeredCount === totalQuestions
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 animate-bounce'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSubmitting ? 'กำลังตรวจ...' : 'ส่งคำตอบ'}</span>
          </button>
        </div>
      </header>

      {/* ── Main Split-Screen Workspace ───────────────────────────── */}
      <div className="flex-1 flex overflow-hidden w-full max-w-full min-w-0 relative">
        {/* LEFT PANEL: PDF Viewer (Always mounted so PDF never reloads or bounces) */}
        <div className="flex-1 min-w-0 max-w-full w-full flex flex-col bg-slate-900 border-r border-slate-800">
          {/* PDF Sub-header */}
          <div className="h-9 bg-slate-950/80 px-4 flex items-center justify-between text-xs text-slate-400 border-b border-slate-800/80 shrink-0">
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-bold text-slate-300">ตัวข้อสอบฉบับคมชัด (Clean B&W)</span>
            </div>
            <a
              href={config.pdfCleanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-cyan-300 hover:text-cyan-200 flex items-center gap-1 font-bold bg-cyan-500/15 px-2.5 py-0.5 rounded-lg border border-cyan-500/30 transition-colors"
            >
              <ExternalLink className="w-3 h-3" /> เปิดซูมเต็มจอ ↗
            </a>
          </div>

          {/* Embedded Native PDF Viewer - permanently mounted */}
          <div className="flex-1 w-full h-full min-w-0 max-w-full bg-slate-950 relative overflow-hidden">
            <iframe
              src={`${config.pdfCleanUrl}#toolbar=0&navpanes=0`}
              title="O-NET Exam PDF"
              className="w-full h-full border-0 block"
            />
          </div>

          {/* ── MOBILE SEAMLESS ANSWER DOCK (Always visible at bottom on mobile) ── */}
          <div className="lg:hidden w-full max-w-full overflow-hidden bg-slate-900/98 backdrop-blur-xl border-t border-slate-800 p-2.5 shadow-2xl shrink-0 z-20 space-y-2">
            {/* Row 1: Fast Question Selector Strip 1..32 */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 px-0.5 no-scrollbar border-b border-slate-800/80">
              {config.questions.map((q) => {
                const ans = answers[String(q.number)];
                const isDone = q.type === 'single' ? Boolean(ans) : Array.isArray(ans) && ans.filter(Boolean).length === 6;
                const isCurrent = mobileQNumber === q.number;
                return (
                  <button
                    key={q.number}
                    ref={(el) => { pillRefs.current[q.number] = el; }}
                    type="button"
                    onClick={() => {
                      setMobileQNumber(q.number);
                      if (q.type === 'ordering') setOrderingStep(0);
                    }}
                    className={`h-7 px-2.5 rounded-lg text-xs font-mono font-bold shrink-0 transition-all flex items-center gap-1 cursor-pointer active:scale-95 ${
                      isCurrent
                        ? 'bg-cyan-400 text-slate-950 font-black shadow-md ring-2 ring-inset ring-cyan-200 scale-105'
                        : isDone
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-800/90 text-slate-400 border border-slate-700/60 hover:text-white'
                    }`}
                  >
                    <span>{q.number}</span>
                    {isDone && <span className="text-[10px] text-emerald-400 font-bold">✓</span>}
                  </button>
                );
              })}
            </div>

            {/* Row 2: Question Header & Navigation */}
            <div className="flex items-center justify-between gap-2 w-full max-w-full">
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileQNumber(Math.max(1, mobileQNumber - 1))}
                  disabled={mobileQNumber <= 1}
                  className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white flex items-center justify-center font-black cursor-pointer text-xs transition-transform active:scale-95"
                  aria-label="ข้อก่อนหน้า"
                >
                  ◀
                </button>
                <div className="px-2.5 py-1 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center gap-1.5">
                  <span className="text-xs font-black text-cyan-300">
                    ข้อที่ {mobileQNumber}/{totalQuestions}
                  </span>
                  {answers[String(mobileQNumber)] ? (
                    <span className="text-[10px] text-emerald-400 font-bold">✓ ตอบแล้ว</span>
                  ) : (
                    <span className="text-[10px] text-amber-400/80 font-bold">ยังไม่ตอบ</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setMobileQNumber(Math.min(totalQuestions, mobileQNumber + 1))}
                  disabled={mobileQNumber >= totalQuestions}
                  className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white flex items-center justify-center font-black cursor-pointer text-xs transition-transform active:scale-95"
                  aria-label="ข้อถัดไป"
                >
                  ▶
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowMobileSheetModal(true)}
                className="text-[11px] font-black text-indigo-300 hover:text-white flex items-center gap-1 bg-indigo-500/20 px-2.5 py-1.5 rounded-xl border border-indigo-500/30 cursor-pointer shrink-0 transition-transform active:scale-95"
              >
                <span>📋 สรุป ({answeredCount}/{totalQuestions})</span>
              </button>
            </div>

            {/* Row 3: Answer Controls (Single choice OR Ordering Question 10) */}
            {currentMobileQ?.type === 'single' ? (
              <div className="grid grid-cols-4 gap-2 w-full max-w-full">
                {(['A', 'B', 'C', 'D'] as const).map((choice, cIdx) => {
                  const isChosen = String(answers[String(mobileQNumber)] || '').toUpperCase() === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => {
                        updateAnswer(mobileQNumber, choice);
                        // Smoothly advance to next question so student can immediately read next question in PDF
                        if (mobileQNumber < totalQuestions) {
                          setTimeout(() => {
                            setMobileQNumber((prev) => Math.min(totalQuestions, prev + 1));
                          }, 220);
                        }
                      }}
                      className={`h-11 w-full rounded-2xl font-black text-base flex flex-col items-center justify-center transition-all cursor-pointer active:scale-95 ${
                        isChosen
                          ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/30 ring-2 ring-inset ring-cyan-200'
                          : 'bg-slate-950 border border-slate-700/80 text-white hover:border-slate-500'
                      }`}
                    >
                      <span>{choice}</span>
                      <span className={`text-[9px] ${isChosen ? 'text-slate-900 font-bold' : 'text-slate-500'}`}>
                        ({cIdx + 1})
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Question 10 Ordering: Native in-dock step-by-step picker */
              <div className="space-y-1.5 p-2 bg-slate-950/80 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-amber-300 font-bold">
                    ข้อ 10: เรียงลำดับขั้นตอน A - F ให้ตรงกับภาพ (1) ถึง (6)
                  </span>
                  <span className="text-slate-400 text-[10px]">
                    เลือกภาพ ({orderingStep + 1}):
                  </span>
                </div>

                {/* 6 Image Step Tabs */}
                <div className="grid grid-cols-6 gap-1">
                  {[0, 1, 2, 3, 4, 5].map((idx) => {
                    const currentLetter = Array.isArray(answers[String(mobileQNumber)])
                      ? answers[String(mobileQNumber)][idx]
                      : '';
                    const isStepActive = orderingStep === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setOrderingStep(idx)}
                        className={`py-1 rounded-lg text-center border transition-all cursor-pointer ${
                          isStepActive
                            ? 'bg-amber-400 text-slate-950 font-black border-amber-300 ring-2 ring-inset ring-amber-200'
                            : currentLetter
                            ? 'bg-slate-800 text-amber-300 border-amber-500/40 font-bold'
                            : 'bg-slate-900 text-slate-400 border-slate-800'
                        }`}
                      >
                        <div className="text-[9px]">({idx + 1})</div>
                        <div className="text-xs font-black">{currentLetter || '—'}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Letters A - F Choice Row */}
                <div className="grid grid-cols-6 gap-1 pt-0.5">
                  {['A', 'B', 'C', 'D', 'E', 'F'].map((letter) => {
                    const currentLetter = Array.isArray(answers[String(mobileQNumber)])
                      ? answers[String(mobileQNumber)][orderingStep]
                      : '';
                    const isChosen = currentLetter === letter;
                    return (
                      <button
                        key={letter}
                        type="button"
                        onClick={() => {
                          updateOrderingAnswer(mobileQNumber, orderingStep, letter);
                          if (orderingStep < 5) {
                            setOrderingStep(orderingStep + 1);
                          }
                        }}
                        className={`h-9 rounded-xl font-black text-xs flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
                          isChosen
                            ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-inset ring-amber-200'
                            : 'bg-slate-900 border border-slate-700 text-white hover:border-slate-500'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Digital OMR Answer Sheet (Desktop only) */}
        <div className="hidden lg:flex w-[480px] xl:w-[520px] flex-col bg-slate-950 shrink-0 border-l border-slate-800/80 transition-all overflow-x-hidden">
          {/* Quick Jump Bar */}
          <div className="p-3 bg-slate-900/60 border-b border-slate-800/80 shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
                กระโดดไปข้อสอบ:
              </span>
              <span className="text-[11px] text-emerald-400 font-bold">
                ตอบแล้ว {answeredCount}/{totalQuestions}
              </span>
            </div>
            <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto p-1 bg-slate-950/60 rounded-xl border border-slate-800">
              {config.questions.map((q) => {
                const ans = answers[String(q.number)];
                const isAnswered =
                  q.type === 'single'
                    ? Boolean(ans)
                    : Array.isArray(ans) && ans.filter(Boolean).length === 6;

                return (
                  <button
                    key={q.number}
                    onClick={() => scrollToQuestion(q.number)}
                    className={`w-7 h-7 rounded-lg text-[11px] font-bold font-mono transition-all flex items-center justify-center ${
                      isAnswered
                        ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/20'
                        : 'bg-slate-800/80 text-slate-400 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Questions Scrollable List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            <div className="text-xs text-slate-400 bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3 flex items-start gap-2.5">
              <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>
                อ่านโจทย์จาก PDF ฝั่งซ้าย แล้วแตะเลือกคำตอบฝั่งนี้ ระบบจะบันทึกคำตอบอัตโนมัติ ไม่ต้องกลัวคำตอบหาย
              </span>
            </div>

            {config.questions.map((q) => {
              const currentAns = answers[String(q.number)];

              return (
                <div
                  key={q.number}
                  ref={(el) => {
                    questionRefs.current[q.number] = el;
                  }}
                  className={`p-4 rounded-2xl border transition-all ${
                    currentAns
                      ? 'bg-slate-900/90 border-slate-700/80 shadow-md'
                      : 'bg-slate-900/40 border-slate-800/80'
                  }`}
                >
                  {/* Question header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-mono font-black text-xs flex items-center justify-center">
                        {q.number}
                      </span>
                      <span className="text-xs font-bold text-white">
                        ข้อที่ {q.number}
                      </span>
                    </div>

                    {q.type === 'ordering' && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        เรียงลำดับขั้นตอน (A - F)
                      </span>
                    )}
                  </div>

                  {/* Standard 4-choice questions */}
                  {q.type === 'single' && (
                    <div className="grid grid-cols-4 gap-2 w-full max-w-full">
                      {(['A', 'B', 'C', 'D'] as const).map((choice, cIdx) => {
                        const isSelected = currentAns === choice;
                        return (
                          <button
                            key={choice}
                            onClick={() => updateAnswer(q.number, choice)}
                            className={`py-2.5 w-full rounded-xl font-black text-xs sm:text-sm flex flex-col items-center justify-center transition-all active:scale-95 ${
                              isSelected
                                ? 'bg-gradient-to-br from-cyan-400 to-indigo-600 text-slate-950 font-black shadow-lg shadow-cyan-500/20 ring-2 ring-inset ring-cyan-200'
                                : 'bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700/60'
                            }`}
                          >
                            <span className="text-sm font-black">{choice}</span>
                            <span className={`text-[9px] ${isSelected ? 'text-slate-900 font-bold' : 'text-slate-500'}`}>
                              ({cIdx + 1})
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Ordering question (Item 10) */}
                  {q.type === 'ordering' && (
                    <div className="space-y-2 mt-2">
                      <p className="text-[11px] text-slate-400">
                        เลือกขั้นตอน A - F ให้ตรงกับภาพลำดับที่ (1) ถึง (6) ในโจทย์:
                      </p>
                      {[0, 1, 2, 3, 4, 5].map((idx) => {
                        const currentLetter = Array.isArray(currentAns) ? currentAns[idx] : '';
                        return (
                          <div
                            key={idx}
                            className="flex items-center gap-2 p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs"
                          >
                            <span className="w-16 text-[11px] font-bold text-cyan-400">
                              ภาพ ({idx + 1})
                            </span>
                            <div className="flex-1 flex gap-1">
                              {['A', 'B', 'C', 'D', 'E', 'F'].map((letter) => {
                                const isPicked = currentLetter === letter;
                                return (
                                  <button
                                    key={letter}
                                    onClick={() => updateOrderingAnswer(q.number, idx, letter)}
                                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                      isPicked
                                        ? 'bg-amber-400 text-slate-950 font-black shadow-md'
                                        : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                                    }`}
                                  >
                                    {letter}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Bottom Submit Banner */}
            <div className="pt-4 pb-12">
              <button
                onClick={() => {
                  if (answeredCount < totalQuestions) {
                    setShowConfirmModal(true);
                  } else {
                    handleSubmit();
                  }
                }}
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:opacity-95 text-slate-950 font-black rounded-2xl shadow-xl shadow-indigo-950/30 text-sm flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? 'กำลังตรวจคะแนน...'
                    : `ส่งกระดาษคำตอบ (${answeredCount}/${totalQuestions} ข้อ)`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile Overview / Answer Sheet Bottom Drawer ───────────── */}
      {showMobileSheetModal && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex flex-col justify-end sm:justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="bg-slate-900 border-t sm:border border-slate-700/80 rounded-t-3xl sm:rounded-3xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden w-full max-w-2xl mx-auto">
            {/* Modal Header */}
            <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    ปี {yearNum}
                  </span>
                  <h3 className="text-sm font-black text-white">กระดาษคำตอบของคุณ</h3>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  ตอบแล้ว <strong className="text-cyan-400">{answeredCount}</strong> จาก {totalQuestions} ข้อ
                  {answeredCount < totalQuestions ? (
                    <span className="text-amber-400 ml-1.5">(เหลือ {totalQuestions - answeredCount} ข้อ)</span>
                  ) : (
                    <span className="text-emerald-400 ml-1.5 font-bold">✓ ครบทุกข้อแล้ว</span>
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowMobileSheetModal(false)}
                className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center font-black text-sm cursor-pointer"
                title="ปิด"
              >
                ✕
              </button>
            </div>

            {/* Questions Grid */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              <p className="text-[11px] text-slate-400">
                แตะข้อที่ต้องการเพื่อกระโดดไปอ่านและตอบข้อนั้นได้ทันที:
              </p>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {config.questions.map((q) => {
                  const ans = answers[String(q.number)];
                  const isDone =
                    q.type === 'single'
                      ? Boolean(ans)
                      : Array.isArray(ans) && ans.filter(Boolean).length === 6;
                  const isCurrent = mobileQNumber === q.number;

                  return (
                    <button
                      key={q.number}
                      type="button"
                      onClick={() => {
                        setMobileQNumber(q.number);
                        if (q.type === 'ordering') setOrderingStep(0);
                        setShowMobileSheetModal(false);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-cyan-500/20 border-cyan-400 ring-2 ring-cyan-300'
                          : isDone
                          ? 'bg-slate-950/80 border-emerald-500/40 hover:border-emerald-400'
                          : 'bg-slate-950/40 border-amber-500/30 hover:border-amber-400'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mb-0.5">
                        <span className="font-mono font-bold">ข้อ {q.number}</span>
                        {isDone && <span className="text-emerald-400 font-bold">✓</span>}
                      </div>
                      <div className="text-xs font-black font-mono">
                        {isDone ? (
                          q.type === 'ordering' ? (
                            <span className="text-amber-300 text-[10px]">A-F ครบ</span>
                          ) : (
                            <span className="text-emerald-300 font-bold">{ans}</span>
                          )
                        ) : (
                          <span className="text-amber-400 text-[10px]">ยังไม่ตอบ</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowMobileSheetModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
              >
                กลับไปอ่านข้อสอบ (PDF)
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowMobileSheetModal(false);
                  if (answeredCount < totalQuestions) {
                    setShowConfirmModal(true);
                  } else {
                    handleSubmit();
                  }
                }}
                disabled={isSubmitting}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs shadow-lg cursor-pointer"
              >
                ส่งกระดาษคำตอบ ({answeredCount}/{totalQuestions})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Unanswered Confirmation Modal ──────────────────────────── */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl text-center space-y-4 animate-in fade-in zoom-in-95">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center mx-auto text-2xl">
              ⚠️
            </div>
            <h3 className="text-lg font-black text-white">ยังมีข้อที่ยังไม่ได้ตอบ!</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              คุณตอบไปแล้ว <strong className="text-cyan-400">{answeredCount}</strong> จากทั้งหมด{' '}
              <strong className="text-white">{totalQuestions} ข้อ</strong> (เหลืออีก{' '}
              <span className="text-amber-400 font-bold">{totalQuestions - answeredCount} ข้อ</span>)
              <br />
              คุณต้องการส่งตรวจเลยหรือไม่?
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold text-xs"
              >
                กลับไปทำต่อ
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-black text-xs"
              >
                ยืนยันส่งตรวจ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Exam Result Modal ───────────────────────────────────────── */}
      {examResult && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="max-w-2xl w-full bg-slate-900 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 my-auto animate-in fade-in zoom-in-95">
            {/* Header */}
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-3xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mx-auto text-3xl shadow-inner">
                {examResult.isPassed ? '🏆' : '📚'}
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {examResult.isPassed ? 'ยอดเยี่ยมมาก! ผ่านเกณฑ์แล้ว' : 'พยายามได้ดีมาก! มาฝึกฝนกันต่อ'}
              </h2>
              <p className="text-xs text-slate-400">
                ผลการทดสอบ O-NET ภาษาอังกฤษ ม.3 ปี {yearNum}
              </p>
            </div>

            {/* Score & Stars Display */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950/70 border border-slate-800 text-center">
              <div>
                <span className="text-[11px] text-slate-400 block mb-1">คะแนนรวม</span>
                <strong className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 font-mono">
                  {examResult.score100}
                </strong>
                <span className="text-[10px] text-slate-500 block">/ 100 คะแนน</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block mb-1">ตอบถูก</span>
                <strong className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
                  {examResult.correctCount}
                </strong>
                <span className="text-[10px] text-slate-500 block">/ {examResult.totalQuestions} ข้อ</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block mb-1">ระดับดาว</span>
                <div className="flex justify-center text-amber-400 mt-1">
                  {[1, 2, 3].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= examResult.stars ? 'fill-amber-400 text-amber-400' : 'text-slate-800'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-slate-500 block mt-1">
                  {examResult.percentage}%
                </span>
              </div>
            </div>

            {/* National Benchmark Comparison Banner */}
            {(() => {
              const nationalData = NATIONAL_BENCHMARKS[yearNum] || { nationalMean: 30.93 };
              const diff = Number((examResult.score100 - nationalData.nationalMean).toFixed(2));
              const isAbove = diff >= 0;
              return (
                <div
                  className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs ${
                    isAbove
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : 'bg-amber-950/30 border-amber-500/30 text-amber-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{isAbove ? '🎉' : '📈'}</span>
                    <div>
                      <div className="font-black text-sm">
                        {isAbove
                          ? `คะแนนของคุณสูงกว่าค่าเฉลี่ยระดับประเทศ +${diff} คะแนน!`
                          : `คะแนนของคุณต่ำกว่าค่าเฉลี่ยระดับประเทศ ${Math.abs(diff)} คะแนน`}
                      </div>
                      <div className="text-[11px] opacity-80 mt-0.5">
                        คะแนนของคุณ: <strong className="text-white">{examResult.score100}</strong> / 100 • ค่าเฉลี่ยระดับประเทศ (สทศ.): <strong className="text-white">{nationalData.nationalMean}</strong> / 100
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 shrink-0">
                    {isAbove ? '🟢 เหนือเกณฑ์ประเทศ' : '🟡 ฝึกฝนอีกนิด'}
                  </span>
                </div>
              );
            })()}

            {/* Rewards Won */}
            <div className="p-3.5 bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-emerald-500/10 rounded-2xl border border-amber-500/20 flex items-center justify-around text-xs">
              <div className="flex items-center gap-1.5 font-black text-amber-400">
                <span>🪙</span> +{examResult.rewards.coins} Coins
              </div>
              <div className="flex items-center gap-1.5 font-black text-cyan-400">
                <span>⚡</span> +{examResult.rewards.exp} EXP
              </div>
              {examResult.rewards.tickets > 0 && (
                <div className="flex items-center gap-1.5 font-black text-purple-400">
                  <span>🎟️</span> +{examResult.rewards.tickets} ตั๋วสุ่ม
                </div>
              )}
            </div>

            {/* Review Breakdown */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-white flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-indigo-400" /> ตรวจทานเฉลยคำตอบ
                </h4>
                <div className="flex gap-1 text-[11px] bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setReviewFilter('all')}
                    className={`px-2.5 py-0.5 rounded-md font-bold ${
                      reviewFilter === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    ทั้งหมด ({examResult.results.length})
                  </button>
                  <button
                    onClick={() => setReviewFilter('wrong')}
                    className={`px-2.5 py-0.5 rounded-md font-bold ${
                      reviewFilter === 'wrong' ? 'bg-rose-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    เฉพาะที่ผิด ({examResult.totalQuestions - examResult.correctCount})
                  </button>
                </div>
              </div>

              <div className="max-h-60 overflow-y-auto space-y-2 p-2 bg-slate-950/70 rounded-2xl border border-slate-800">
                {examResult.results
                  .filter((r: any) => (reviewFilter === 'wrong' ? !r.isCorrect : true))
                  .map((r: any) => (
                    <div
                      key={r.questionNumber}
                      className={`p-2.5 rounded-xl border flex items-start justify-between text-xs ${
                        r.isCorrect
                          ? 'bg-emerald-950/20 border-emerald-500/30'
                          : 'bg-rose-950/20 border-rose-500/30'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black font-mono">ข้อ {r.questionNumber}:</span>
                          {r.isCorrect ? (
                            <span className="text-emerald-400 font-bold inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> ถูกต้อง
                            </span>
                          ) : (
                            <span className="text-rose-400 font-bold inline-flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> ผิด
                            </span>
                          )}
                        </div>

                        <div className="text-[11px] text-slate-400 mt-1">
                          คุณตอบ:{' '}
                          <span className="font-bold text-white">
                            {Array.isArray(r.studentAnswer)
                              ? r.studentAnswer.join(' - ') || 'ไม่ได้ตอบ'
                              : r.studentAnswer || 'ไม่ได้ตอบ'}
                          </span>{' '}
                          | เฉลยที่ถูก:{' '}
                          <span className="font-black text-emerald-400">
                            {Array.isArray(r.correctAnswer)
                              ? r.correctAnswer.join(' - ')
                              : r.correctAnswer}
                          </span>
                        </div>

                        {r.explanation && (
                          <p className="text-[10px] text-slate-400 mt-1 italic">
                            💡 {r.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  setExamResult(null);
                  setAnswers({});
                  setSecondsElapsed(0);
                }}
                className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> ทำใหม่อีกรอบ
              </button>
              <Link
                href="/challenge/onet"
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-lg"
              >
                <Trophy className="w-3.5 h-3.5" /> หน้ารวม O-NET
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

