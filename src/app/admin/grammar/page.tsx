'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  Download,
  FileJson,
  GraduationCap,
  Target,
  TrendingUp,
  Upload,
  Users,
} from 'lucide-react';
import { UNIFIED_COURSE_PATH } from '@/lib/grammar/unifiedCourseMeta';
import { validatePublishedLesson } from '@/lib/grammar/validation';
import type { ContentStatus, GrammarLesson } from '@/lib/grammar/types';
import { StatePanel } from '@/components/ui/StatePanel';

interface StudentScoreRow {
  id: string;
  studentNumber: string;
  name: string;
  room: string;
  scores: Record<number, { best: number; attempts: number; passed: boolean }>;
}

interface TeacherAnalytics {
  customLessons: Array<{
    id: string;
    curriculum: string;
    module_id: string;
    status: ContentStatus;
    version: number;
    updated_at: string;
  }>;
  topMissedItems: Array<{ questionId: string; missCount: number }>;
}

const PHASE_STYLES = [
  { phase: 1, label: 'ช่วง 1: พื้นฐานประโยค', bar: 'bg-emerald-400', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35' },
  { phase: 2, label: 'ช่วง 2: Tenses หลัก', bar: 'bg-sky-400', badge: 'bg-sky-500/15 text-sky-300 border-sky-400/35' },
  { phase: 3, label: 'ช่วง 3: โครงสร้างขยาย', bar: 'bg-violet-400', badge: 'bg-violet-500/15 text-violet-300 border-violet-400/35' },
  { phase: 4, label: 'ช่วง 4: ตะลุยโจทย์ O-NET', bar: 'bg-amber-400', badge: 'bg-amber-500/15 text-amber-300 border-amber-400/35' },
] as const;

export default function AdminGrammarScoresPage() {
  const [rooms, setRooms] = useState<string[]>([]);
  const [students, setStudents] = useState<StudentScoreRow[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<string>('ALL');
  const [scoreWarning, setScoreWarning] = useState<string | null>(null);
  const [loadingScores, setLoadingScores] = useState(true);

  const [analytics, setAnalytics] = useState<TeacherAnalytics | null>(null);
  const [jsonInput, setJsonInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<ContentStatus>('draft');
  const [loadingSample, setLoadingSample] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/grammar/teacher/scores')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data?.success) return;
        const fetchedRooms: string[] = data.rooms ?? [];
        setRooms(fetchedRooms);
        setStudents(data.students ?? []);
        setScoreWarning(data.warning ?? null);
        if (fetchedRooms.length > 0) {
          setSelectedRoom(fetchedRooms[0]);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingScores(false);
      });

    fetch('/api/grammar/teacher/lessons')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.success) {
          setAnalytics({
            customLessons: data.customLessons ?? [],
            topMissedItems: data.topMissedItems ?? [],
          });
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const visibleStudents = useMemo(() => {
    if (selectedRoom === 'ALL') return students;
    return students.filter((s) => s.room === selectedRoom);
  }, [students, selectedRoom]);

  const passCountsByOrder = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const step of UNIFIED_COURSE_PATH) {
      counts[step.order] = visibleStudents.filter((s) => s.scores[step.order]?.passed).length;
    }
    return counts;
  }, [visibleStudents]);

  // Enterprise KPIs computed strictly from real student score records
  const kpiSummary = useMemo(() => {
    const totalStu = visibleStudents.length;
    let submittedCells = 0;
    let passedCells = 0;
    let activeStudents = 0;

    for (const s of visibleStudents) {
      const entries = Object.values(s.scores);
      if (entries.length > 0) activeStudents += 1;
      for (const cell of entries) {
        submittedCells += 1;
        if (cell.passed) passedCells += 1;
      }
    }

    const overallPassRate = submittedCells > 0 ? Math.round((passedCells / submittedCells) * 100) : 0;

    const lessonStats = UNIFIED_COURSE_PATH.map((step) => {
      const attempted = visibleStudents.filter((s) => Boolean(s.scores[step.order])).length;
      const passed = passCountsByOrder[step.order] ?? 0;
      const rate = attempted > 0 ? Math.round((passed / attempted) * 100) : null;
      return { order: step.order, titleTh: step.titleTh, attempted, passed, rate };
    });

    const attemptedLessons = lessonStats.filter((l) => l.attempted > 0 && l.rate !== null);
    const needsReview =
      attemptedLessons.length > 0
        ? [...attemptedLessons].sort((a, b) => (a.rate ?? 100) - (b.rate ?? 100))[0]
        : null;

    const phaseBreakdown = PHASE_STYLES.map((pm) => {
      const steps = UNIFIED_COURSE_PATH.filter((s) => s.phaseNumber === pm.phase);
      const maxSlots = Math.max(1, steps.length * totalStu);
      const totalPassed = steps.reduce((acc, s) => acc + (passCountsByOrder[s.order] ?? 0), 0);
      const pct = totalStu > 0 ? Math.round((totalPassed / maxSlots) * 100) : 0;
      return { ...pm, lessonCount: steps.length, totalPassed, pct };
    });

    return {
      totalStu,
      activeStudents,
      submittedCells,
      overallPassRate,
      needsReview,
      phaseBreakdown,
    };
  }, [visibleStudents, passCountsByOrder]);

  const handleExportSampleJson = async () => {
    setLoadingSample(true);
    try {
      const { getAllKbLessons } = await import('@/data/grammar/kb/index');
      const sample = getAllKbLessons(true)[0];
      if (!sample) return;
      setJsonInput(JSON.stringify(sample, null, 2));
      setStatusMessage(`โหลดตัวอย่าง JSON จาก ${sample.id} แล้ว`);
      setErrorMessage(null);
    } finally {
      setLoadingSample(false);
    }
  };

  const handleImportSubmit = async () => {
    setStatusMessage(null);
    setErrorMessage(null);
    let parsed: GrammarLesson;
    try {
      parsed = JSON.parse(jsonInput) as GrammarLesson;
    } catch {
      setErrorMessage('รูปแบบ JSON ไม่ถูกต้อง กรุณาตรวจสอบเครื่องหมายปีกกาและคอมมา');
      return;
    }

    parsed.status = selectedStatus;
    if (selectedStatus === 'published') {
      const val = validatePublishedLesson(parsed);
      if (!val.valid) {
        setErrorMessage(`ไม่ผ่านการตรวจสอบ 17 องค์ประกอบ: ${val.errors.join(' | ')}`);
        return;
      }
    }

    const res = await fetch('/api/grammar/teacher/lessons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lesson: parsed, status: selectedStatus }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setErrorMessage(data.error || 'บันทึกไม่สำเร็จ');
      return;
    }
    setStatusMessage(`บันทึกบทเรียน ${data.lessonId} (สถานะ: ${data.status}) เรียบร้อยแล้ว`);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 pb-16">
      <header className="sticky top-0 z-30 bg-[#070b14]/95 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/admin"
              className="vj-focus min-h-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0d1322] hover:bg-[#141c31] border border-slate-700/80 text-xs sm:text-sm font-bold text-slate-200 shrink-0 transition"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>กลับหน้า Admin</span>
            </Link>
            <h1 className="vj-heading text-base sm:text-lg font-bold text-white flex items-center gap-2 truncate">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 shrink-0">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="truncate">คะแนนแบบฝึกไวยากรณ์ (รายห้อง)</span>
            </h1>
          </div>

          <Link
            href="/admin/teach"
            className="vj-focus min-h-10 inline-flex items-center px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black shrink-0 transition"
          >
            เปิดโหมดสอน →
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {scoreWarning && (
          <div className="vj-surface border-amber-500/40 p-4 text-xs sm:text-sm text-amber-200 flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{scoreWarning}</span>
          </div>
        )}

        {/* Enterprise KPI Strip (adapted from IMG_6999 — 3-second teacher decision view) */}
        <section aria-label="สรุปตัวชี้วัดห้องเรียน" className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="vj-surface p-4 sm:p-5 space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>นักเรียนในมุมมอง</span>
              <Users className="w-4 h-4 text-sky-400" aria-hidden="true" />
            </div>
            <p className="vj-heading text-2xl sm:text-3xl font-bold text-white tabular-nums">
              {kpiSummary.totalStu} <span className="text-sm font-semibold text-slate-400">คน</span>
            </p>
            <p className="text-[11px] text-slate-400 tabular-nums">
              เริ่มส่งแบบฝึกแล้ว {kpiSummary.activeStudents} คน
            </p>
          </div>

          <div className="vj-surface p-4 sm:p-5 space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>อัตราผ่าน (≥80%)</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            </div>
            <p className="vj-heading text-2xl sm:text-3xl font-bold text-emerald-300 tabular-nums">
              {kpiSummary.overallPassRate}%
            </p>
            <p className="text-[11px] text-slate-400 tabular-nums">
              จากทั้งหมด {kpiSummary.submittedCells} รายการที่ส่ง
            </p>
          </div>

          <div className="vj-surface p-4 sm:p-5 space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>เส้นทางหลัก</span>
              <Target className="w-4 h-4 text-amber-400" aria-hidden="true" />
            </div>
            <p className="vj-heading text-2xl sm:text-3xl font-bold text-white tabular-nums">
              {UNIFIED_COURSE_PATH.length} <span className="text-sm font-semibold text-slate-400">บท</span>
            </p>
            <p className="text-[11px] text-emerald-300 font-semibold">
              เลขบทตรงกับ /admin/teach 100%
            </p>
          </div>

          <div className="vj-surface p-4 sm:p-5 space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>บทที่ควรทบทวนเพิ่ม</span>
              <AlertTriangle className="w-4 h-4 text-rose-400" aria-hidden="true" />
            </div>
            {kpiSummary.needsReview ? (
              <>
                <p className="vj-heading text-xl sm:text-2xl font-bold text-rose-300 tabular-nums">
                  บทที่ {kpiSummary.needsReview.order} ({kpiSummary.needsReview.rate}%)
                </p>
                <p className="text-[11px] text-slate-400 truncate" title={kpiSummary.needsReview.titleTh}>
                  {kpiSummary.needsReview.titleTh}
                </p>
              </>
            ) : (
              <>
                <p className="vj-heading text-xl font-bold text-slate-400">ยังไม่มีข้อมูล</p>
                <p className="text-[11px] text-slate-500">รอนักเรียนส่งแบบฝึกชุดแรก</p>
              </>
            )}
          </div>
        </section>

        {/* Room Filter + Phase Pass-Rate Breakdown */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 vj-surface p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <label
                htmlFor="grammar-room-select"
                className="text-xs sm:text-sm font-bold text-slate-200 flex items-center gap-1.5"
              >
                <Users className="w-4 h-4 text-sky-400" aria-hidden="true" />
                <span>เลือกห้องเรียนที่ต้องการตรวจคะแนน:</span>
              </label>
              <select
                id="grammar-room-select"
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className="vj-focus w-full min-h-11 px-3.5 py-2 rounded-xl bg-[#090e1a] border border-slate-700 text-xs sm:text-sm font-bold text-white"
              >
                <option value="ALL">ทุกห้อง ({students.length} คน)</option>
                {rooms.map((r) => (
                  <option key={r} value={r}>
                    ห้อง {r} ({students.filter((s) => s.room === r).length} คน)
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-3 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> ผ่าน (≥80%)
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-300">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> พอใช้ (50–79%)
              </span>
              <span className="inline-flex items-center gap-1.5 text-rose-300">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" /> ควรทบทวน (&lt;50%)
              </span>
              <span className="text-slate-400">– ยังไม่ทำ</span>
            </div>
          </div>

          <div className="lg:col-span-7 vj-surface p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="vj-heading text-sm font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>อัตราผ่านแยกตาม 4 ช่วงการเรียนรู้</span>
              </h2>
              <span className="text-[11px] font-bold text-slate-400">เกณฑ์ ≥80%</span>
            </div>
            <div className="space-y-2.5">
              {kpiSummary.phaseBreakdown.map((item) => (
                <div key={item.phase} className="space-y-1">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${item.badge}`}>
                      {item.label}
                    </span>
                    <span className="font-bold text-slate-200 tabular-nums">{item.pct}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#090e1a] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.bar} transition-all duration-300`}
                      style={{ width: `${Math.max(item.pct, 2)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Per-Room 20-Lesson Score Matrix */}
        <section className="vj-surface rounded-3xl overflow-hidden">
          {loadingScores ? (
            <div className="p-6">
              <StatePanel variant="loading" skeletonCount={4} />
            </div>
          ) : visibleStudents.length === 0 ? (
            <div className="p-6">
              <StatePanel
                variant="empty"
                title="ยังไม่มีรายชื่อนักเรียนในห้องที่เลือก"
                description="ลองเปลี่ยนตัวกรองเป็น 'ทุกห้อง' หรือตรวจสอบรายชื่อนักเรียนในระบบ"
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-[#090e1a] border-b border-slate-800 text-slate-300">
                    <th className="sticky left-0 z-10 bg-[#090e1a] px-3.5 py-3 text-left font-bold min-w-[180px] border-r border-slate-800">
                      ชื่อนักเรียน
                    </th>
                    <th className="px-2 py-3 text-center font-bold text-slate-400 min-w-[60px] border-r border-slate-800">
                      ห้อง
                    </th>
                    {UNIFIED_COURSE_PATH.map((step) => (
                      <th
                        key={step.order}
                        title={`บทที่ ${step.order}: ${step.titleTh}`}
                        className="px-2 py-3 text-center font-bold text-sky-300 min-w-[48px] border-r border-slate-800/60 cursor-help tabular-nums"
                      >
                        บ.{step.order}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {visibleStudents.map((stu) => (
                    <tr key={stu.id} className="hover:bg-[#141c31]/60 transition-colors">
                      <td className="sticky left-0 z-10 bg-[#0d1322] px-3.5 py-2.5 font-bold text-white border-r border-slate-800">
                        <div className="truncate max-w-[200px]">{stu.name}</div>
                        {stu.studentNumber && (
                          <div className="text-[10px] text-slate-400 font-mono">{stu.studentNumber}</div>
                        )}
                      </td>
                      <td className="px-2 py-2.5 text-center text-slate-300 font-bold border-r border-slate-800">
                        {stu.room}
                      </td>
                      {UNIFIED_COURSE_PATH.map((step) => {
                        const cell = stu.scores[step.order];
                        if (!cell) {
                          return (
                            <td
                              key={step.order}
                              className="px-1.5 py-2.5 text-center text-slate-600 border-r border-slate-800/40"
                            >
                              –
                            </td>
                          );
                        }
                        const colorClass =
                          cell.best >= 80
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                            : cell.best >= 50
                              ? 'bg-amber-500/15 text-amber-300 border-amber-400/35'
                              : 'bg-rose-500/15 text-rose-300 border-rose-400/35';
                        return (
                          <td
                            key={step.order}
                            title={`บทที่ ${step.order}: สูงสุด ${cell.best}% (ทำ ${cell.attempts} ครั้ง)`}
                            className="px-1 py-2 text-center border-r border-slate-800/40"
                          >
                            <span
                              className={`inline-block px-1.5 py-0.5 rounded-md border font-bold tabular-nums ${colorClass}`}
                            >
                              {cell.best}%
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-[#090e1a] border-t border-slate-700 font-bold">
                    <td
                      colSpan={2}
                      className="sticky left-0 z-10 bg-[#090e1a] px-3.5 py-3 text-emerald-300 border-r border-slate-800"
                    >
                      จำนวนคนผ่าน (≥80%)
                    </td>
                    {UNIFIED_COURSE_PATH.map((step) => (
                      <td
                        key={step.order}
                        className="px-1.5 py-3 text-center text-emerald-300 tabular-nums border-r border-slate-800/40"
                      >
                        {passCountsByOrder[step.order]}/{visibleStudents.length}
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </section>

        {/* Collapsed Advanced Section: JSON Import + Top Missed Items */}
        <details className="vj-surface rounded-3xl p-5">
          <summary className="vj-focus text-sm font-bold text-slate-300 hover:text-white cursor-pointer select-none flex items-center gap-2 rounded-lg">
            <FileJson className="w-4 h-4 text-sky-400" aria-hidden="true" />
            <span>ตั้งค่าขั้นสูง: นำเข้าบทเรียน JSON &amp; สถิติข้อผิดบ่อย</span>
          </summary>

          <div className="mt-5 space-y-5">
            {analytics && analytics.topMissedItems.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-rose-300">ข้อคำถามที่ตอบผิดบ่อยที่สุด</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {analytics.topMissedItems.slice(0, 12).map((item) => (
                    <div
                      key={item.questionId}
                      className="p-2.5 rounded-xl bg-[#090e1a] border border-slate-800 flex items-center justify-between text-xs"
                    >
                      <span className="font-mono font-bold text-slate-200">{item.questionId}</span>
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold tabular-nums">
                        ผิด {item.missCount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-slate-400">
                  นำเข้าหรือปรับปรุงบทเรียน KB ด้วย JSON (คลังกลาง 283 บท)
                </p>
                <button
                  type="button"
                  disabled={loadingSample}
                  onClick={handleExportSampleJson}
                  className="vj-focus min-h-9 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141c31] hover:bg-slate-800 border border-slate-700 disabled:opacity-50 text-xs font-bold text-sky-300 cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{loadingSample ? 'กำลังโหลดตัวอย่าง...' : 'ดึงตัวอย่าง JSON'}</span>
                </button>
              </div>

              <textarea
                rows={8}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder="วาง JSON ของบทเรียน (GrammarLesson) ที่นี่..."
                aria-label="JSON บทเรียนไวยากรณ์"
                className="vj-focus w-full p-3 rounded-2xl bg-[#090e1a] border border-slate-700 text-xs font-mono text-emerald-200"
              />

              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="เลือกสถานะการเผยแพร่"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as ContentStatus)}
                  className="vj-focus min-h-10 px-3 py-2 rounded-xl bg-[#090e1a] border border-slate-700 text-xs font-bold text-white"
                >
                  <option value="draft">Draft (ฉบับร่าง)</option>
                  <option value="reviewed">Reviewed (ตรวจทานแล้ว)</option>
                  <option value="published">Published (เผยแพร่ให้นักเรียน)</option>
                  <option value="archived">Archived (เก็บถาวร)</option>
                </select>

                <button
                  type="button"
                  onClick={handleImportSubmit}
                  disabled={!jsonInput.trim()}
                  className="vj-focus min-h-10 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-xs font-black cursor-pointer"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>ตรวจสอบและบันทึกบทเรียน</span>
                </button>
              </div>

              {statusMessage && (
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </div>
              )}
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-200 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </div>
          </div>
        </details>
      </main>
    </div>
  );
}
