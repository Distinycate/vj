'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookA,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Moon,
  Play,
  BarChart3,
  QrCode,
  Search,
  Smartphone,
  Sparkles,
  Sun,
  Tv,
} from 'lucide-react';
import { TEACHING_CURRICULUM_META, TEACHING_STAGES } from '@/data/teaching/curriculum';
import type { TeachingLessonMeta, TeachingStageNumber } from '@/data/teaching/types';

export interface TeacherClassroomOption {
  id: string;
  label: string;
}

interface TeacherCurriculumHubProps {
  classrooms: TeacherClassroomOption[];
  selectedClassroomId: string;
  onSelectClassroom: (id: string) => void;
  completedIds: string[];
  lastLessonId: string | null;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenVerbBank: () => void;
  onExit: () => void;
  exitLabel: string;
}

export default function TeacherCurriculumHub({
  classrooms,
  selectedClassroomId,
  onSelectClassroom,
  completedIds,
  lastLessonId,
  darkMode,
  onToggleDarkMode,
  onOpenLesson,
  onOpenVerbBank,
  onExit,
  exitLabel,
}: TeacherCurriculumHubProps) {
  const [query, setQuery] = useState('');
  const [openStages, setOpenStages] = useState<Set<TeachingStageNumber>>(
    new Set([0, 1, 2])
  );

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const filteredByStage = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<TeachingStageNumber, TeachingLessonMeta[]>();
    for (const st of TEACHING_STAGES) {
      map.set(st.stage, []);
    }
    for (const meta of TEACHING_CURRICULUM_META) {
      if (
        q &&
        !meta.id.toLowerCase().includes(q) &&
        !meta.titleTh.toLowerCase().includes(q) &&
        !meta.titleEn.toLowerCase().includes(q)
      ) {
        continue;
      }
      map.get(meta.stage)?.push(meta);
    }
    return map;
  }, [query]);

  const implementedCount = useMemo(
    () => TEACHING_CURRICULUM_META.filter((m) => m.implemented).length,
    []
  );
  const completedCount = completedSet.size;
  const resumeLesson = useMemo(
    () =>
      (lastLessonId && TEACHING_CURRICULUM_META.find((m) => m.id === lastLessonId && m.implemented)) ||
      TEACHING_CURRICULUM_META.find((m) => m.implemented && !completedSet.has(m.id)) ||
      TEACHING_CURRICULUM_META.find((m) => m.implemented) ||
      null,
    [lastLessonId, completedSet]
  );

  const toggleStage = (st: TeachingStageNumber) => {
    setOpenStages((prev) => {
      const next = new Set(prev);
      if (next.has(st)) next.delete(st);
      else next.add(st);
      return next;
    });
  };

  const pageCls = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  const panelCls = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
  const subCls = darkMode ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className={`min-h-screen ${pageCls}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Top Single-Row Toolbar */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onExit}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${panelCls}`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{exitLabel}</span>
            </button>
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight truncate">
                กระดานสอนภาษาอังกฤษ (VJ Teach)
              </h1>
              <p className={`text-xs ${subCls}`}>
                1 เส้นทางหลัก • ปูพื้นฐาน Phonics → ไวยากรณ์ → ข้อสอบ O-NET จริง
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedClassroomId}
              onChange={(e) => onSelectClassroom(e.target.value)}
              className={`px-3 py-2 rounded-xl border text-sm font-semibold cursor-pointer ${panelCls}`}
              aria-label="เลือกห้องเรียน"
            >
              {classrooms.map((c) => (
                <option key={c.id} value={c.id}>
                  ห้อง {c.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onOpenVerbBank}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-semibold hover:border-blue-400 cursor-pointer ${panelCls}`}
            >
              <BookA className="w-4 h-4 text-blue-700" />
              กริยา 3 ช่อง A–Z
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              className={`p-2 rounded-xl border cursor-pointer ${panelCls}`}
              title="สลับโหมดสว่าง/มืด"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Progress + Resume Strip */}
        <section className={`rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 ${panelCls}`}>
          <div className="space-y-1">
            <div className="text-sm font-bold">
              ความคืบหน้าของห้องที่เลือก:{' '}
              <span className="text-blue-700 font-mono tabular-nums">
                {completedCount} / {TEACHING_CURRICULUM_META.length} บท
              </span>
            </div>
            <p className={`text-xs ${subCls}`}>
              พร้อมฉายสอนทันที {implementedCount} บทนำร่อง (Phase 1A: T-00, T-02, T-08) • บทที่เหลือกำลังทยอยเติมตาม Phase 1B–3
            </p>
          </div>

          {resumeLesson && (
            <button
              type="button"
              onClick={() => onOpenLesson(resumeLesson.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold cursor-pointer shrink-0"
            >
              <Play className="w-4 h-4" />
              สอนต่อ: {resumeLesson.id}
            </button>
          )}
        </section>

        {/* Special Lesson: Detective Cloze (DPA คศ.2 / ว9/2564) */}
        <section
          className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 shadow-sm ${
            darkMode
              ? 'bg-amber-950/25 border-amber-500/40'
              : 'bg-[#FAF8F3] border-[#9A5113]/40'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FCF0E2] border border-[#9A5113]/40 text-[#9A5113] text-[11px] font-black">
                <Sparkles className="w-3.5 h-3.5" /> บทเรียนพิเศษ • DPA คศ.2 (ว9/2564) • 2W3P Model (60 นาที)
              </div>
              <h2 className="text-lg sm:text-xl font-black text-[#1E4D7B]">
                Detective Cloze: Solving O-NET Cloze Tests with Parts of Speech Color-Coding
              </h2>
              <p className={`text-xs sm:text-sm ${subCls}`}>
                อ23102 ม.3 • รหัส 4 สี (Blue N. • Green Adj. • Red V. • Orange Adv.) + คลังศัพท์ 24 คำ + Boss Raid + Peer Checklist
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
            <a
              href="/teach/cloze-detective"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#1E4D7B] hover:bg-[#163a5c] text-white text-xs sm:text-sm font-black transition"
            >
              <Tv className="w-4 h-4 shrink-0" /> เปิดจอครู (Teacher TV)
            </a>
            <a
              href="/play/cloze-detective"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#2A5E32] hover:bg-emerald-800 text-white text-xs sm:text-sm font-black transition"
            >
              <Smartphone className="w-4 h-4 shrink-0" /> จอมือถือกลุ่ม (G1–G5)
            </a>
            <a
              href="/practice/cloze-detective-homework"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#9A5113] hover:bg-amber-800 text-white text-xs sm:text-sm font-black transition"
            >
              <QrCode className="w-4 h-4 shrink-0" /> หน้าการบ้าน (PA 1.8.3)
            </a>
            <a
              href="/practice/cloze-detective-homework?view=results"
              className={`inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-black transition ${
                darkMode
                  ? 'bg-slate-900 border-amber-400 text-amber-300'
                  : 'bg-white border-[#1E4D7B] text-[#1E4D7B] hover:bg-[#E6EEF7]'
              }`}
            >
              <BarChart3 className="w-4 h-4 shrink-0" /> ผลส่งการบ้าน (แคปวิทยฐานะ)
            </a>
          </div>
        </section>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาบทเรียน (เช่น T-02, กริยา 3 ช่อง, Passive, O-NET)..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${panelCls}`}
          />
        </div>

        {/* Single-Path Accordion Curriculum (Stages 0-6) */}
        <div className="space-y-3">
          {TEACHING_STAGES.map((st) => {
            const lessons = filteredByStage.get(st.stage) ?? [];
            if (lessons.length === 0) return null;
            const isOpen = query.trim().length > 0 || openStages.has(st.stage);
            const doneInStage = lessons.filter((l) => completedSet.has(l.id)).length;

            return (
              <div key={st.stage} className={`rounded-2xl border overflow-hidden ${panelCls}`}>
                <button
                  type="button"
                  onClick={() => toggleStage(st.stage)}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-100/50 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-base sm:text-lg truncate">{st.titleTh}</div>
                    <div className={`text-xs truncate ${subCls}`}>{st.descriptionTh}</div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`text-xs font-mono font-bold tabular-nums ${subCls}`}>
                      {doneInStage}/{lessons.length}
                    </span>
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="divide-y divide-slate-200/70 border-t border-slate-200/70">
                    {lessons.map((meta) => {
                      const done = completedSet.has(meta.id);
                      return (
                        <button
                          key={meta.id}
                          type="button"
                          disabled={!meta.implemented}
                          onClick={() => onOpenLesson(meta.id)}
                          className="w-full px-5 py-3 flex items-center justify-between gap-3 text-left transition hover:bg-blue-50/50 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                            )}
                            <span className="font-mono text-xs font-bold text-blue-700 w-10 shrink-0">
                              {meta.id}
                            </span>
                            <span className="font-semibold text-sm sm:text-base truncate">
                              {meta.titleTh}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 text-xs">
                            {meta.implemented ? (
                              <span className={`font-mono tabular-nums ${subCls}`}>
                                {meta.slideCount} สไลด์ · {meta.exerciseCount} ข้อ
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200">
                                รอเติมเนื้อหา
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
