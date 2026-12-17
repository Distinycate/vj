'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowLeft, Star, Lock, ChevronRight } from 'lucide-react';
import {
  getWorksheetsByGrade,
  WorksheetGrade,
  WORKSHEET_PASS_ACCURACY_MIN,
  isWorksheetPassed,
} from '@/data/worksheets/index';
import { VJ_SPRING_GENTLE } from '@/lib/design/motion';
import { StatePanel } from '@/components/ui/StatePanel';

const GRADES: Array<{ key: WorksheetGrade; label: string; sub: string }> = [
  { key: 'M1', label: 'มัธยมศึกษาปีที่ 1', sub: 'ระดับ A2 • 18 บท' },
  { key: 'M2', label: 'มัธยมศึกษาปีที่ 2', sub: 'ระดับ A2 • 19 บท' },
  { key: 'M3', label: 'มัธยมศึกษาปีที่ 3', sub: 'ระดับ A2/B1 • 20 บท' },
];

export default function WorksheetsHubPage() {
  const router = useRouter();
  const [selectedGrade, setSelectedGrade] = useState<WorksheetGrade>('M1');
  const [loading, setLoading] = useState<boolean>(true);
  const [studentClassroom, setStudentClassroom] = useState<string>('');
  const [unitAccess, setUnitAccess] = useState<Record<string, { isOpen: boolean; isAllowed: boolean }>>({});
  const [submissions, setSubmissions] = useState<Record<string, any>>({});
  const [authRequired, setAuthRequired] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/worksheets');
        if (res.status === 401) {
          setAuthRequired(true);
          return;
        }
        const json = await res.json();
        if (res.ok && json.success) {
          setStudentClassroom(json.studentClassroom || '');
          setUnitAccess(json.unitAccess || {});
          setSubmissions(json.submissions || {});

          if (json.studentClassroom?.includes('ม.2')) setSelectedGrade('M2');
          else if (json.studentClassroom?.includes('ม.3')) setSelectedGrade('M3');
        } else {
          setLoadError(json.error || 'ไม่สามารถโหลดสถานะใบงานได้');
        }
      } catch (e) {
        console.error('Failed to load worksheets hub:', e);
        setLoadError('เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ กรุณารีเฟรชหน้านี้');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const currentUnits = getWorksheetsByGrade(selectedGrade);
  const passedCountInGrade = currentUnits.filter((u) => {
    const sub = submissions[u.unitId];
    if (!sub) return false;
    return typeof sub.isPassed === 'boolean'
      ? sub.isPassed
      : isWorksheetPassed(Number(sub.score || 0), Number(sub.maxScore || 1));
  }).length;

  const gradeProgressPct = Math.round((passedCountInGrade / Math.max(1, currentUnits.length)) * 100);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col pb-16">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 bg-[#070b14]/95 backdrop-blur-md border-b border-slate-800/80 px-4 py-3">
          <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/"
              className="vj-focus min-h-10 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-200 hover:text-white px-3 py-1.5 rounded-xl bg-[#0d1322] hover:bg-[#141c31] border border-slate-700/80 transition"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>หน้าแรก</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-400">
                ห้องเรียน: {studentClassroom || 'ทั่วไป'}
              </span>
              <Link
                href="/grammar"
                className="vj-focus min-h-9 inline-flex items-center text-[11px] font-bold text-sky-300 hover:text-sky-200 px-2.5 py-1 rounded-xl bg-sky-500/10 border border-sky-400/35 transition"
              >
                📚 ไวยากรณ์
              </Link>
              <Link
                href="/admin/worksheets"
                className="vj-focus min-h-9 inline-flex items-center text-[11px] font-bold text-amber-300 hover:text-amber-200 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-400/35 transition"
              >
                ครูผู้สอน
              </Link>
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto w-full px-4 pt-5 flex-1 space-y-5">
          {/* Hero Banner */}
          <section className="vj-surface-elevated rounded-3xl p-5 sm:p-6 relative overflow-hidden space-y-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
            />
            <div className="space-y-1.5">
              <span className="inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
                OXFORD 3000 A2 • 10 QUESTIONS / ROUND
              </span>
              <h1 className="vj-heading text-xl sm:text-2xl font-bold text-white">
                📖 แบบฝึกหัดคำศัพท์ภาษาอังกฤษ
              </h1>
              <p className="vj-body text-xs sm:text-sm text-slate-300">
                ใบงานดิจิทัลฝึกคำศัพท์ ม.1–ม.3 รอบละ 10 ข้อ แตะเติมคำสะดวกบนมือถือ ตรวจทันทีพร้อมสะสมดาวและเหรียญ
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
                🎯 เกณฑ์ผ่าน: มากกว่า {WORKSHEET_PASS_ACCURACY_MIN}%
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-sky-500/15 border border-sky-400/35 text-sky-300">
                🔀 เลือกทำบทไหนก่อนก็ได้
              </span>
              {!authRequired && (
                <span className="px-2.5 py-1 rounded-xl bg-[#090e1a] border border-slate-800 text-slate-200 tabular-nums">
                  ผ่านแล้ว {passedCountInGrade} / {currentUnits.length} บท ({gradeProgressPct}%)
                </span>
              )}
            </div>

            {!authRequired && (
              <div className="w-full h-2 rounded-full bg-[#090e1a] border border-slate-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${gradeProgressPct}%` }}
                  transition={VJ_SPRING_GENTLE}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-400"
                />
              </div>
            )}
          </section>

          {/* Auth / Load Error Banners */}
          {authRequired && (
            <div className="vj-surface border-amber-400/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-amber-100 font-bold">
                🔐 กรุณาเข้าสู่ระบบนักเรียนก่อนทำใบงาน เพื่อบันทึกคะแนน ดาว และเหรียญลงระบบจริง
              </div>
              <Link
                href="/"
                className="vj-focus min-h-10 inline-flex items-center justify-center shrink-0 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs"
              >
                ไปหน้าเข้าสู่ระบบ →
              </Link>
            </div>
          )}
          {loadError && !authRequired && (
            <StatePanel
              variant="error"
              title="โหลดสถานะใบงานไม่สำเร็จ"
              description={loadError}
              actionLabel="ลองโหลดใหม่"
              onAction={() => window.location.reload()}
            />
          )}

          {/* Spotlight Beam Grade Tabs */}
          <div
            role="tablist"
            aria-label="เลือกระดับชั้นใบงานคำศัพท์"
            className="grid grid-cols-3 gap-1.5 bg-[#0d1322] border border-slate-800 p-1.5 rounded-2xl shadow-lg shadow-black/30"
          >
            {GRADES.map((g) => {
              const isSelected = selectedGrade === g.key;
              return (
                <button
                  key={g.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGrade(g.key)}
                  className={`vj-focus relative p-3 rounded-xl text-center transition-colors cursor-pointer overflow-hidden ${
                    isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isSelected && (
                    <>
                      <motion.span
                        layoutId="worksheets-grade-pill"
                        transition={VJ_SPRING_GENTLE}
                        className="absolute inset-0 rounded-xl bg-[#141c31] border border-emerald-400/35"
                      />
                      <motion.span
                        layoutId="worksheets-grade-bar"
                        transition={VJ_SPRING_GENTLE}
                        aria-hidden="true"
                        className="absolute top-0 inset-x-4 h-[2.5px] rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
                      />
                      <motion.span
                        layoutId="worksheets-grade-beam"
                        transition={VJ_SPRING_GENTLE}
                        aria-hidden="true"
                        className="vj-spotlight-beam pointer-events-none absolute inset-x-1 top-0 bottom-0"
                      />
                    </>
                  )}
                  <div className="vj-heading text-xs sm:text-sm font-bold relative z-10">
                    {g.label}
                  </div>
                  <div className="text-[10px] opacity-80 mt-0.5 relative z-10">{g.sub}</div>
                </button>
              );
            })}
          </div>

          {/* Units List */}
          {loading ? (
            <StatePanel variant="loading" skeletonCount={4} />
          ) : (
            <div className="space-y-3">
              {currentUnits.map((u) => {
                const access = unitAccess[u.unitId];
                const isAllowed = access?.isAllowed !== false;
                const sub = submissions[u.unitId];
                const isCompleted = Boolean(sub);
                const isPassed = sub
                  ? typeof sub.isPassed === 'boolean'
                    ? sub.isPassed
                    : isWorksheetPassed(Number(sub.score || 0), Number(sub.maxScore || 1))
                  : false;

                return (
                  <article
                    key={u.unitId}
                    className={`p-4 sm:p-5 transition ${
                      !isAllowed
                        ? 'vj-surface opacity-60'
                        : isPassed
                          ? 'vj-card-interactive border-emerald-500/35'
                          : isCompleted
                            ? 'vj-card-interactive border-amber-500/40'
                            : 'vj-card-interactive'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-[#090e1a] border border-slate-800 text-slate-300">
                            {u.unitId}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-300">
                            {u.type === 'cloze'
                              ? 'เติมคำในช่องว่าง'
                              : u.type === 'choice'
                                ? 'ข้อสอบช้อยส์'
                                : 'จับคู่ความหมาย'}
                          </span>
                          {isCompleted && (
                            <>
                              <div className="flex items-center gap-0.5" aria-label={`${sub.stars} ดาว`}>
                                {[1, 2, 3].map((starIdx) => (
                                  <Star
                                    key={starIdx}
                                    aria-hidden="true"
                                    className={`w-3.5 h-3.5 ${
                                      starIdx <= sub.stars
                                        ? 'fill-amber-400 text-amber-400'
                                        : 'fill-slate-800 text-slate-800'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                  isPassed
                                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                                    : 'bg-rose-500/15 text-rose-300 border-rose-400/35'
                                }`}
                              >
                                {isPassed
                                  ? 'ผ่านเกณฑ์'
                                  : `ยังไม่ผ่าน (ต้อง > ${WORKSHEET_PASS_ACCURACY_MIN}%)`}
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="vj-heading text-base font-bold text-white">{u.title}</h3>
                        {u.subtitle && (
                          <p className="vj-body text-xs text-slate-400">{u.subtitle}</p>
                        )}
                      </div>

                      <div className="shrink-0 flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                        {isCompleted && (
                          <div className="text-right">
                            <span
                              className={`text-xs font-mono font-bold tabular-nums ${
                                isPassed ? 'text-emerald-300' : 'text-amber-300'
                              }`}
                            >
                              {sub.score} / {sub.maxScore} คะแนน (
                              {sub.accuracy ??
                                Math.round((sub.score / Math.max(1, sub.maxScore)) * 100)}
                              %)
                            </span>
                          </div>
                        )}

                        {authRequired ? (
                          <Link
                            href="/"
                            className="vj-focus min-h-10 inline-flex items-center px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs"
                          >
                            เข้าสู่ระบบก่อนทำ
                          </Link>
                        ) : !isAllowed ? (
                          <span className="min-h-10 px-3 py-1.5 rounded-xl bg-[#090e1a] border border-slate-800 text-slate-500 font-bold text-xs inline-flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>คุณครูยังไม่เปิดบทนี้</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => router.push(`/challenge/worksheets/${u.unitId}`)}
                            className={`vj-focus min-h-10 px-4 py-2 rounded-xl font-black text-xs transition cursor-pointer inline-flex items-center gap-1.5 active:scale-[0.98] ${
                              isPassed
                                ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-200'
                                : isCompleted
                                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                            }`}
                          >
                            <span>
                              {isPassed ? 'ทำซ้ำ' : isCompleted ? 'ทำใหม่ให้ผ่าน' : 'เริ่มทำ'}
                            </span>
                            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </MotionConfig>
  );
}
