'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileJson,
  GraduationCap,
  Upload,
  Users,
} from 'lucide-react';
import { UNIFIED_COURSE_PATH } from '@/lib/grammar/unifiedCourseMeta';
import { validatePublishedLesson } from '@/lib/grammar/validation';
import type { ContentStatus, GrammarLesson } from '@/lib/grammar/types';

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
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>กลับหน้า Admin</span>
            </Link>
            <h1 className="text-base sm:text-lg font-black text-white flex items-center gap-2 truncate">
              <GraduationCap className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="truncate">คะแนนแบบฝึกไวยากรณ์ (รายห้อง)</span>
            </h1>
          </div>

          <Link
            href="/admin/teach"
            className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black shrink-0"
          >
            เปิดโหมดสอน →
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {scoreWarning && (
          <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-xs sm:text-sm text-amber-200 flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <span>{scoreWarning}</span>
          </div>
        )}

        {/* Room Filter + Legend */}
        <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="grammar-room-select" className="text-xs sm:text-sm font-black text-slate-200 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-sky-400" />
              <span>เลือกห้องเรียน:</span>
            </label>
            <select
              id="grammar-room-select"
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm font-bold text-white"
            >
              <option value="ALL">ทุกห้อง ({students.length} คน)</option>
              {rooms.map((r) => (
                <option key={r} value={r}>
                  ห้อง {r} ({students.filter((s) => s.room === r).length} คน)
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> ผ่าน (≥80%)
            </span>
            <span className="inline-flex items-center gap-1 text-amber-300">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> พอใช้ (50–79%)
            </span>
            <span className="inline-flex items-center gap-1 text-rose-300">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" /> ควรทบทวน (&lt;50%)
            </span>
            <span className="text-slate-400">– ยังไม่ทำ</span>
          </div>
        </section>

        {/* Per-Room 20-Lesson Score Matrix */}
        <section className="rounded-3xl bg-slate-900/80 border border-slate-800 overflow-hidden">
          {loadingScores ? (
            <div className="p-10 text-center text-sm text-slate-400">กำลังโหลดคะแนนนักเรียน...</div>
          ) : visibleStudents.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              ยังไม่มีรายชื่อนักเรียนในห้องที่เลือก
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-950 border-b border-slate-800 text-slate-300">
                    <th className="sticky left-0 z-10 bg-slate-950 px-3 py-3 text-left font-black min-w-[180px] border-r border-slate-800">
                      ชื่อนักเรียน
                    </th>
                    <th className="px-2 py-3 text-center font-bold text-slate-400 min-w-[60px] border-r border-slate-800">
                      ห้อง
                    </th>
                    {UNIFIED_COURSE_PATH.map((step) => (
                      <th
                        key={step.order}
                        title={`บทที่ ${step.order}: ${step.titleTh}`}
                        className="px-2 py-3 text-center font-black text-sky-300 min-w-[48px] border-r border-slate-800/60 cursor-help"
                      >
                        บ.{step.order}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {visibleStudents.map((stu) => (
                    <tr key={stu.id} className="hover:bg-slate-800/30">
                      <td className="sticky left-0 z-10 bg-slate-900 px-3 py-2.5 font-bold text-white border-r border-slate-800">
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
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                            : cell.best >= 50
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                              : 'bg-rose-500/20 text-rose-300 border-rose-500/30';
                        return (
                          <td
                            key={step.order}
                            title={`บทที่ ${step.order}: สูงสุด ${cell.best}% (ทำ ${cell.attempts} ครั้ง)`}
                            className="px-1 py-2 text-center border-r border-slate-800/40"
                          >
                            <span
                              className={`inline-block px-1.5 py-0.5 rounded-md border font-black tabular-nums ${colorClass}`}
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
                  <tr className="bg-slate-950 border-t border-slate-700 font-black">
                    <td
                      colSpan={2}
                      className="sticky left-0 z-10 bg-slate-950 px-3 py-3 text-emerald-300 border-r border-slate-800"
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
        <details className="rounded-3xl bg-slate-900/60 border border-slate-800 p-5">
          <summary className="text-sm font-black text-slate-300 hover:text-white cursor-pointer select-none flex items-center gap-2">
            <FileJson className="w-4 h-4 text-sky-400" />
            <span>ตั้งค่าขั้นสูง: นำเข้าบทเรียน JSON &amp; สถิติข้อผิดบ่อย</span>
          </summary>

          <div className="mt-5 space-y-5">
            {analytics && analytics.topMissedItems.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-black text-rose-300">ข้อคำถามที่ตอบผิดบ่อยที่สุด</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {analytics.topMissedItems.slice(0, 12).map((item) => (
                    <div
                      key={item.questionId}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                    >
                      <span className="font-mono font-bold text-slate-200">{item.questionId}</span>
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-black">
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-xs font-bold text-sky-300 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{loadingSample ? 'กำลังโหลดตัวอย่าง...' : 'ดึงตัวอย่าง JSON'}</span>
                </button>
              </div>

              <textarea
                rows={8}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder="วาง JSON ของบทเรียน (GrammarLesson) ที่นี่..."
                aria-label="JSON บทเรียนไวยากรณ์"
                className="w-full p-3 rounded-2xl bg-slate-950 border border-slate-700 text-xs font-mono text-emerald-200 focus:outline-none focus:border-sky-400"
              />

              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="เลือกสถานะการเผยแพร่"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as ContentStatus)}
                  className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white"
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-xs font-black cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>ตรวจสอบและบันทึกบทเรียน</span>
                </button>
              </div>

              {statusMessage && (
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-200 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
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
