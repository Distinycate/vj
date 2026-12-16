'use client';

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  Flame,
  GraduationCap,
  Headphones,
  Layers,
  Mic,
  PenTool,
  Play,
  Plus,
  Puzzle,
  Search,
  Sparkles,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import {
  ALL_TEACHING_UNITS,
  CLASSROOM_TEACHING_TRACKS,
  THAI_MASTERY_LADDER,
  getClassroomTrack,
  getMasteryStage,
  type ClassroomTrackId,
  type GrammarTeachingUnit,
  type MasteryStageNumber,
  type OrderedTrackLesson,
} from '@/data/grammar/grammarPresentationData';
import {
  addClassroomRoomInState,
  getPacingClientSnapshot,
  getPacingServerSnapshot,
  getRecommendedNextLessonForRoom,
  getRoomEntry,
  removeClassroomRoomInState,
  subscribePacingStore,
  toggleUnitCompletedInState,
  updatePacingStore,
} from '@/data/grammar/classroomPacingStore';
import { QUICK_GRAMMAR_CHEAT_SHEETS } from '@/data/grammar/quickGrammarCheatSheets';
import GrammarBibleView from '@/components/grammar/GrammarBibleView';
import TextbookReaderView from '@/components/grammar/TextbookReaderView';

type HomePillar = 'core_tracks' | 'grammar_bible' | 'supplemental';

interface TeachingHomeCleanViewProps {
  activeTrackId: ClassroomTrackId;
  onSelectTrack: (trackId: ClassroomTrackId) => void;
  onStartTrackLesson: (
    trackId: ClassroomTrackId,
    unitNumber: number,
    stage?: 'verbs' | 'warmup' | 'concept' | 'practice' | 'onet'
  ) => void;
  onOpenUnitDirect: (unitNumber: number, stage?: 'verbs' | 'concept' | 'practice' | 'onet') => void;
  onOpenPdfModal: () => void;
}

const TRACK_ACCENT_STYLES: Record<
  'sky' | 'emerald' | 'amber' | 'violet',
  {
    pillActive: string;
    pillIdle: string;
    heroBorder: string;
    badge: string;
    btnPrimary: string;
    phaseHeader: string;
    barFill: string;
  }
> = {
  sky: {
    pillActive: 'bg-sky-400 text-slate-950 border-sky-300 shadow-lg shadow-sky-500/15',
    pillIdle: 'bg-slate-900 text-slate-300 border-slate-800 hover:border-sky-400/50',
    heroBorder: 'border-sky-500/35 from-slate-900 via-slate-900 to-sky-950/35',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-400/35',
    btnPrimary: 'bg-sky-400 hover:bg-sky-300 text-slate-950',
    phaseHeader: 'text-sky-300 border-sky-500/30 bg-sky-950/35',
    barFill: 'bg-sky-400',
  },
  emerald: {
    pillActive: 'bg-emerald-400 text-slate-950 border-emerald-300 shadow-lg shadow-emerald-500/15',
    pillIdle: 'bg-slate-900 text-slate-300 border-slate-800 hover:border-emerald-400/50',
    heroBorder: 'border-emerald-500/35 from-slate-900 via-slate-900 to-emerald-950/35',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    btnPrimary: 'bg-emerald-400 hover:bg-emerald-300 text-slate-950',
    phaseHeader: 'text-emerald-300 border-emerald-500/30 bg-emerald-950/35',
    barFill: 'bg-emerald-400',
  },
  amber: {
    pillActive: 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/15',
    pillIdle: 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-400/50',
    heroBorder: 'border-amber-500/35 from-slate-900 via-slate-900 to-amber-950/35',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
    btnPrimary: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
    phaseHeader: 'text-amber-300 border-amber-500/30 bg-amber-950/35',
    barFill: 'bg-amber-400',
  },
  violet: {
    pillActive: 'bg-violet-400 text-slate-950 border-violet-300 shadow-lg shadow-violet-500/15',
    pillIdle: 'bg-slate-900 text-slate-300 border-slate-800 hover:border-violet-400/50',
    heroBorder: 'border-violet-500/35 from-slate-900 via-slate-900 to-violet-950/35',
    badge: 'bg-violet-500/15 text-violet-300 border-violet-400/35',
    btnPrimary: 'bg-violet-400 hover:bg-violet-300 text-slate-950',
    phaseHeader: 'text-violet-300 border-violet-500/30 bg-violet-950/35',
    barFill: 'bg-violet-400',
  },
};

// 14 Supplemental Units outside the 4 Core Grammar Tracks, cleanly organized into 4 sub-shelves
export const SUPPLEMENTAL_UNIT_GROUPS: Array<{
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  accentClass: string;
  unitNumbers: number[];
}> = [
  {
    id: 'phonics_foundation',
    icon: '🔤',
    title: 'โฟนิกส์ & ปูพื้นเสียงอ่าน (Pre-A1)',
    subtitle: 'เหมาะสำหรับปูพื้นฐานการออกเสียงและสะกดคำให้ห้องที่พื้นฐานยังอ่อน',
    accentClass: 'border-sky-500/35 bg-sky-950/20 text-sky-300',
    unitNumbers: [201],
  },
  {
    id: 'conversation_culture',
    icon: '💬',
    title: 'บทสนทนาชีวิตจริง & วัฒนธรรมสากล',
    subtitle: 'ฝึกพูดโต้ตอบในสถานการณ์จริง (ทักทาย ซื้อของ ร้านอาหาร และมารยาทสากล)',
    accentClass: 'border-emerald-500/35 bg-emerald-950/20 text-emerald-300',
    unitNumbers: [16, 17, 25],
  },
  {
    id: 'everyday_vocab',
    icon: '🗂️',
    title: 'คำศัพท์ & รูปประโยคตามหมวดชีวิตประจำวัน',
    subtitle: 'ครอบครัว บ้าน โรงเรียน อาหาร สุขภาพ กีฬา เดินทาง อาชีพ และสิ่งแวดล้อม',
    accentClass: 'border-violet-500/35 bg-violet-950/20 text-violet-300',
    unitNumbers: [302, 303, 307, 19, 20],
  },
  {
    id: 'mixed_review_onet_archive',
    icon: '🏆',
    title: 'ทบทวนรวมมิตร การเขียน & ข้อสอบจริง O-NET ย้อนหลัง',
    subtitle: 'บททบทวนรวมหลายหัวข้อ, Paragraph Writing และข้อสอบจริงปี 2566–2565',
    accentClass: 'border-amber-500/35 bg-amber-950/20 text-amber-300',
    unitNumbers: [4, 6, 10, 107, 106],
  },
];

function renderDifficultyStars(level: 1 | 2 | 3 | 4): string {
  return '★'.repeat(level) + '☆'.repeat(4 - level);
}

export default function TeachingHomeCleanView({
  activeTrackId,
  onSelectTrack,
  onStartTrackLesson,
  onOpenUnitDirect,
  onOpenPdfModal,
}: TeachingHomeCleanViewProps) {
  const [activePillar, setActivePillar] = useState<HomePillar>('core_tracks');
  const [curriculumViewMode, setCurriculumViewMode] = useState<'textbook' | 'mastery_ladder' | 'grade_rooms'>('grade_rooms');
  const didEnsureCoreRef = useRef(false);

  useEffect(() => {
    if (!didEnsureCoreRef.current) {
      didEnsureCoreRef.current = true;
      if (activeTrackId !== 'CORE') {
        onSelectTrack('CORE');
      }
    }
  }, [activeTrackId, onSelectTrack]);
  const [activeStageNum, setActiveStageNum] = useState<MasteryStageNumber>(1);
  const [bibleInitialSheetId, setBibleInitialSheetId] = useState<string>('parts-of-speech');
  const [archiveSearch, setArchiveSearch] = useState<string>('');
  const [addingRoom, setAddingRoom] = useState<boolean>(false);
  const [newRoomName, setNewRoomName] = useState<string>('');

  const activeMasteryStage = useMemo(() => getMasteryStage(activeStageNum), [activeStageNum]);

  // Hydration-safe per-classroom pacing store
  const pacingState = useSyncExternalStore(
    subscribePacingStore,
    getPacingClientSnapshot,
    getPacingServerSnapshot,
  );

  const activeTrack = useMemo(() => getClassroomTrack(activeTrackId), [activeTrackId]);
  const accent = TRACK_ACCENT_STYLES[activeTrack.accentColor];

  const trackRooms = pacingState.roomsByTrack[activeTrackId] ?? [];
  const activeRoomName = pacingState.activeRoomByTrack[activeTrackId] ?? trackRooms[0] ?? 'ห้องหลัก';
  const roomEntry = useMemo(
    () => getRoomEntry(pacingState, activeTrackId, activeRoomName),
    [pacingState, activeTrackId, activeRoomName],
  );
  const completedSet = useMemo(() => new Set(roomEntry.completedUnits), [roomEntry.completedUnits]);
  const nextRecommendation = useMemo(
    () => getRecommendedNextLessonForRoom(pacingState, activeTrackId, activeRoomName),
    [pacingState, activeTrackId, activeRoomName],
  );
  const progressPercent = Math.round(
    (nextRecommendation.completedCount / Math.max(1, nextRecommendation.total)) * 100,
  );

  const unitMap = useMemo(() => {
    const map = new Map<number, GrammarTeachingUnit>();
    for (const u of ALL_TEACHING_UNITS) {
      map.set(u.unitNumber, u);
    }
    return map;
  }, []);

  const bibleTitleMap = useMemo(() => {
    const map = new Map<string, { shortTitle: string; icon: string }>();
    for (const s of QUICK_GRAMMAR_CHEAT_SHEETS) {
      map.set(s.id, { shortTitle: s.shortTitle, icon: s.icon });
    }
    return map;
  }, []);

  const groupedPhases = useMemo(() => {
    const groups: Array<{
      phaseNumber: 1 | 2 | 3 | 4;
      phaseTitle: string;
      items: Array<{ lesson: OrderedTrackLesson; unit: GrammarTeachingUnit }>;
    }> = [];

    for (const lesson of activeTrack.lessons) {
      const unit = unitMap.get(lesson.unitNumber);
      if (!unit) continue;
      let existing = groups.find((g) => g.phaseNumber === lesson.phaseNumber);
      if (!existing) {
        existing = {
          phaseNumber: lesson.phaseNumber,
          phaseTitle: lesson.phaseTitle,
          items: [],
        };
        groups.push(existing);
      }
      existing.items.push({ lesson, unit });
    }
    return groups;
  }, [activeTrack, unitMap]);

  const filteredArchiveUnits = useMemo(() => {
    const q = archiveSearch.trim().toLowerCase();
    if (!q) return ALL_TEACHING_UNITS;
    return ALL_TEACHING_UNITS.filter(
      (u) =>
        u.title.toLowerCase().includes(q) ||
        u.subtitle.toLowerCase().includes(q) ||
        (u.cefrBand ?? '').toLowerCase().includes(q) ||
        (u.gradeLabel ?? '').toLowerCase().includes(q) ||
        String(u.unitNumber).includes(q)
    );
  }, [archiveSearch]);

  const openBibleChapter = (sheetId: string) => {
    setBibleInitialSheetId(sheetId);
    setActivePillar('grammar_bible');
  };

  const handleAddRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    updatePacingStore((prev) => addClassroomRoomInState(prev, activeTrackId, newRoomName));
    setNewRoomName('');
    setAddingRoom(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10">
      {/* ═══════════════════════════════════════════════════════════════════════
          CLEAN 3-PILLAR NAVIGATION (งานสอนหลัก | คัมภีร์แกรมม่า | แบบฝึกเสริม)
          ═══════════════════════════════════════════════════════════════════════ */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-bold">
            <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
            ระบบสอนแกรมม่า &amp; เทคนิคพิชิตข้อสอบ
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            เลือกห้องเรียน แล้วสอนเรียงจากง่าย → ยากได้ทันที
          </h1>
        </div>

        {/* 3 Main Pillars — Unified Indigo Active State (reserving Amber for Primary Start CTA) */}
        <div className="grid grid-cols-3 gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 shrink-0">
          <button
            type="button"
            onClick={() => setActivePillar('core_tracks')}
            className={`min-h-11 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activePillar === 'core_tracks'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>งานสอนหลัก</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePillar('grammar_bible')}
            className={`min-h-11 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activePillar === 'grammar_bible'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>คัมภีร์แกรมม่า</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePillar('supplemental')}
            className={`min-h-11 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activePillar === 'supplemental'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Puzzle className="w-4 h-4 shrink-0" />
            <span>แบบฝึกเสริม</span>
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          PILLAR 1: งานสอนหลัก (บันได 6 ระดับ พื้นฐาน → เชี่ยวชาญ | โหมดห้องเรียน ม.1–ม.ปลาย)
          ═══════════════════════════════════════════════════════════════════════ */}
      {activePillar === 'core_tracks' && (
        <div className="space-y-6">
          {/* Clean View Mode Switcher: Textbook Reader vs 7-Part Ladder vs Grade Rooms */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900/90 border border-slate-800 p-3">
            <div className="text-xs sm:text-sm font-bold text-slate-300">
              เลือกมุมมองบทเรียน:
            </div>
            <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setCurriculumViewMode('grade_rooms')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-black transition cursor-pointer ${
                  curriculumViewMode === 'grade_rooms'
                    ? 'bg-emerald-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                🎯 เส้นทางสอนหลัก (ทุกห้อง บทที่ 1→20)
              </button>
              <button
                type="button"
                onClick={() => setCurriculumViewMode('textbook')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-black transition cursor-pointer ${
                  curriculumViewMode === 'textbook'
                    ? 'bg-sky-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                📖 หนังสือเรียน (51 บท)
              </button>
              <button
                type="button"
                onClick={() => setCurriculumViewMode('mastery_ladder')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-black transition cursor-pointer ${
                  curriculumViewMode === 'mastery_ladder'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                🪜 สารบัญ 7 ภาค (Pre-A1 → C2)
              </button>
            </div>
          </div>

          {curriculumViewMode === 'textbook' && (
            <TextbookReaderView
              embedded
              onOpenSlidesForUnit={(uNum, stage) => onOpenUnitDirect(uNum, stage ?? 'concept')}
              onOpenBibleTopic={(sheetId) => openBibleChapter(sheetId)}
            />
          )}

          {curriculumViewMode === 'mastery_ladder' && (
            <div className="space-y-5">
              {/* 7-Part Mastery Selector Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
                {THAI_MASTERY_LADDER.map((st) => {
                  const isSelected = st.stage === activeStageNum;
                  return (
                    <button
                      key={st.stage}
                      type="button"
                      onClick={() => setActiveStageNum(st.stage)}
                      className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow-lg shadow-emerald-500/15'
                          : 'bg-slate-900 text-slate-200 border-slate-800 hover:border-emerald-400/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-black">ระดับที่ {st.stage}</span>
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                            isSelected ? 'bg-slate-950/15 text-slate-950' : 'bg-slate-800 text-emerald-300'
                          }`}
                        >
                          {st.cefrBand}
                        </span>
                      </div>
                      <div className="text-xs font-extrabold mt-1 leading-snug line-clamp-2">
                        {st.thaiStageName.replace(/^ระดับที่ \d+:\s*/, '')}
                      </div>
                      <div className={`text-[10px] mt-1 font-bold ${isSelected ? 'text-slate-900/80' : 'text-slate-400'}`}>
                        {st.lessons.length} บทเรียน
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Mastery Stage Overview Card */}
              <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/35 border border-emerald-500/35 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/35 text-xs font-black">
                      ระดับที่ {activeMasteryStage.stage} • CEFR {activeMasteryStage.cefrBand}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/80 text-sky-300 border border-slate-700 text-xs font-bold">
                      🎯 {activeMasteryStage.gradeAlignment}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/80 text-amber-300 border border-slate-700 text-xs font-bold">
                      📚 เป้าหมายศัพท์: {activeMasteryStage.vocabTarget}
                    </span>
                  </div>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white">
                  {activeMasteryStage.thaiStageName}
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">
                  <strong className="text-emerald-300">เมื่อจบระดับนี้ผู้เรียนจะทำได้:</strong>{' '}
                  {activeMasteryStage.canDoGoal}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong className="text-sky-300">ฐานงานวิจัยรองรับ:</strong>{' '}
                  {activeMasteryStage.researchRationale}
                </p>
              </div>

              {/* Clean Sequential Lesson Cards (1.1, 1.2 ... 6.3) */}
              <div className="space-y-3">
                {activeMasteryStage.lessons.map((lesson) => {
                  const unit = unitMap.get(lesson.unitNumber);
                  if (!unit) return null;
                  return (
                    <div
                      key={lesson.code}
                      className="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-400/45 p-4 sm:p-5 transition flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-2 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-1 rounded-xl bg-emerald-400 text-slate-950 text-xs font-black">
                            บทที่ {lesson.code}
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-sky-300 text-[11px] font-bold">
                            {unit.conceptSlides.length} สไลด์เนื้อหา
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-amber-300 text-[11px] font-bold">
                            {unit.practiceQuestions.length + unit.realOnetQuestions.length} ข้อฝึกหัด
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                          {lesson.cleanTitle}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {lesson.focusSummary}
                        </p>
                        <div className="text-xs text-amber-200/95 bg-amber-950/25 border border-amber-500/25 rounded-xl px-3 py-2">
                          <strong className="text-amber-300">🇹🇭 จุดแก้ปัญหาเฉพาะคนไทย:</strong>{' '}
                          {lesson.thaiL1Focus}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {lesson.grammarBibleIds.map((bId) => {
                            const info = bibleTitleMap.get(bId);
                            if (!info) return null;
                            return (
                              <button
                                key={bId}
                                type="button"
                                onClick={() => openBibleChapter(bId)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold cursor-pointer"
                              >
                                <span>{info.icon}</span>
                                <span>คัมภีร์: {info.shortTitle}</span>
                              </button>
                            );
                          })}
                          {lesson.linkedSkillRoute && lesson.linkedSkillLabel && (
                            <Link
                              href={lesson.linkedSkillRoute}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[11px] font-bold"
                            >
                              <span>🎧</span>
                              <span>{lesson.linkedSkillLabel}</span>
                            </Link>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-row lg:flex-col gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenUnitDirect(lesson.unitNumber, 'concept')}
                          className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow cursor-pointer"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          <span>เปิดสอนเนื้อหา</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenUnitDirect(lesson.unitNumber, 'practice')}
                          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>ไปแบบฝึกหัด</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {curriculumViewMode === 'grade_rooms' && (
            <div className="space-y-6">
          {/* Unified CORE Track Pill + Collapsed Legacy / High School Tracks */}
          <div className="space-y-3">
            {CLASSROOM_TEACHING_TRACKS.filter((t) => t.id === 'CORE').map((track) => {
              const isSelected = track.id === activeTrackId;
              const style = TRACK_ACCENT_STYLES[track.accentColor];
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(track.id)}
                  className={`w-full p-4 rounded-2xl border text-left transition cursor-pointer flex flex-wrap items-center justify-between gap-3 ${
                    isSelected ? style.pillActive : style.pillIdle
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base sm:text-lg font-black">{track.label}</span>
                      <span
                        className={`text-[11px] font-black px-2 py-0.5 rounded-full ${
                          isSelected ? 'bg-slate-950/15 text-slate-950' : 'bg-slate-800 text-emerald-300'
                        }`}
                      >
                        {track.lessons.length} บท
                      </span>
                    </div>
                    <p
                      className={`text-xs font-bold mt-0.5 ${
                        isSelected ? 'text-slate-900/80' : 'text-slate-400'
                      }`}
                    >
                      {track.description}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-black px-3 py-1 rounded-xl ${
                      isSelected ? 'bg-slate-950/15 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    CEFR {track.cefrRange}
                  </span>
                </button>
              );
            })}

            <details className="rounded-2xl bg-slate-900/60 border border-slate-800 px-4 py-3">
              <summary className="text-xs font-bold text-slate-400 hover:text-slate-200 cursor-pointer select-none">
                เส้นทางเดิม / เสริม (ม.ปลาย, O-NET)
              </summary>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mt-3">
                {CLASSROOM_TEACHING_TRACKS.filter((t) => t.id !== 'CORE').map((track) => {
                  const isSelected = track.id === activeTrackId;
                  const style = TRACK_ACCENT_STYLES[track.accentColor];
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => onSelectTrack(track.id)}
                      className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                        isSelected ? style.pillActive : style.pillIdle
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-black">{track.shortLabel}</span>
                        <span
                          className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            isSelected ? 'bg-slate-950/15 text-slate-950' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {track.lessons.length} บท
                        </span>
                      </div>
                      <div
                        className={`text-[11px] font-bold mt-1 ${
                          isSelected ? 'text-slate-900/80' : 'text-slate-400'
                        }`}
                      >
                        CEFR {track.cefrRange}
                      </div>
                    </button>
                  );
                })}
              </div>
            </details>
          </div>

          {/* Active Track + Per-Classroom Pacing Tracker Bar */}
          <div
            className={`rounded-3xl bg-gradient-to-br border p-5 space-y-4 ${accent.heroBorder}`}
          >
            {/* Room Selector & Pacing Progress */}
            <div className="rounded-2xl bg-slate-950/75 border border-slate-800 p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-black text-slate-400 mr-1">
                    📌 บันทึกการสอนห้อง:
                  </span>
                  {trackRooms.map((room) => {
                    const active = room === activeRoomName;
                    const roomProg = getRecommendedNextLessonForRoom(pacingState, activeTrackId, room);
                    return (
                      <div key={room} className="inline-flex items-center">
                        <button
                          type="button"
                          onClick={() =>
                            updatePacingStore((prev) => ({
                              ...prev,
                              activeRoomByTrack: { ...prev.activeRoomByTrack, [activeTrackId]: room },
                            }))
                          }
                          className={`px-3 py-1 rounded-xl text-xs font-black border transition cursor-pointer ${
                            active
                              ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow'
                              : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
                          }`}
                        >
                          {room}{' '}
                          <span className="opacity-80 font-bold">
                            ({roomProg.completedCount}/{roomProg.total})
                          </span>
                        </button>
                        {active && trackRooms.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updatePacingStore((prev) =>
                                removeClassroomRoomInState(prev, activeTrackId, room),
                              )
                            }
                            className="ml-1 p-1 rounded-lg text-slate-500 hover:text-rose-400 cursor-pointer"
                            title={`ลบห้อง ${room}`}
                            aria-label={`ลบห้อง ${room}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}

                  {addingRoom ? (
                    <form onSubmit={handleAddRoom} className="inline-flex items-center gap-1">
                      <input
                        type="text"
                        value={newRoomName}
                        onChange={(e) => setNewRoomName(e.target.value)}
                        placeholder="เช่น ม.1/3"
                        className="w-24 px-2.5 py-1 rounded-lg bg-slate-900 border border-sky-400 text-xs text-white focus:outline-none"
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="px-2.5 py-1 rounded-lg bg-sky-400 text-slate-950 text-xs font-black cursor-pointer"
                      >
                        เพิ่ม
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAddingRoom(false);
                          setNewRoomName('');
                        }}
                        className="p-1 text-slate-400 hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAddingRoom(true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-dashed border-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      เพิ่มห้อง
                    </button>
                  )}
                </div>

                <span className="text-xs font-black text-emerald-300 tabular-nums">
                  {activeRoomName}: สอนแล้ว {nextRecommendation.completedCount}/{nextRecommendation.total} บท ({progressPercent}%)
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  style={{ width: `${progressPercent}%` }}
                  className={`h-full rounded-full transition-all duration-300 ${accent.barFill}`}
                />
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-black ${accent.badge}`}>
                    CEFR {activeTrack.cefrRange}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    เรียงลำดับความยากง่าย Phase 1 → Phase {groupedPhases[groupedPhases.length - 1]?.phaseNumber ?? 4} ({activeTrack.lessons.length} บทต่อเนื่อง)
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white">{activeTrack.label}</h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeTrack.description}
                </p>
                <p className="text-xs text-emerald-300 font-bold">
                  🎯 เป้าหมายห้องนี้: {activeTrack.targetGoal}
                </p>
              </div>

              <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onStartTrackLesson(
                      activeTrack.id,
                      nextRecommendation.unitNumber,
                      nextRecommendation.unitNumber >= 106 && nextRecommendation.unitNumber <= 109
                        ? 'onet'
                        : 'concept',
                    )
                  }
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black transition cursor-pointer shadow ${accent.btnPrimary}`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  {nextRecommendation.completedCount === 0
                    ? 'เริ่มสอนบทที่ 1'
                    : nextRecommendation.allDone
                      ? `ทบทวนบทที่ ${nextRecommendation.order} (สอนครบแล้ว 🎉)`
                      : `สอนต่อ ${activeRoomName} • บทที่ ${nextRecommendation.order}`}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onStartTrackLesson(activeTrack.id, nextRecommendation.unitNumber, 'verbs')
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-rose-200 text-xs font-black transition cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5" />
                  ท่องกริยา 3 ช่องเปิดคาบ
                </button>
              </div>
            </div>
          </div>

          {/* Ordered Phases & Lesson Cards */}
          <div className="space-y-6">
            {groupedPhases.map((group) => (
              <section key={`${activeTrack.id}-phase-${group.phaseNumber}`} className="space-y-3">
                <div
                  className={`px-4 py-2.5 rounded-2xl border flex items-center justify-between gap-2 ${accent.phaseHeader}`}
                >
                  <h3 className="text-sm sm:text-base font-black">{group.phaseTitle}</h3>
                  <span className="text-xs font-bold opacity-85">{group.items.length} บท</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {group.items.map(({ lesson, unit }) => {
                    const isDone = completedSet.has(lesson.unitNumber);
                    const isNextUp =
                      !nextRecommendation.allDone &&
                      nextRecommendation.unitNumber === lesson.unitNumber;

                    return (
                      <div
                        key={`${activeTrack.id}-u-${lesson.unitNumber}`}
                        className={`rounded-2xl border p-4 flex flex-col justify-between gap-3.5 transition ${
                          isDone
                            ? 'bg-emerald-950/15 border-emerald-500/40'
                            : isNextUp
                              ? 'bg-slate-900 border-amber-400/60 shadow-lg shadow-amber-950/20'
                              : 'bg-slate-900/90 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div className="space-y-2.5">
                          {/* Top metadata row + Taught Checkbox */}
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="px-2.5 py-0.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-black text-white">
                                บทที่ {lesson.order}/{activeTrack.lessons.length}
                              </span>
                              <span
                                className="text-xs font-black text-amber-400 tracking-tight"
                                title={`ระดับความยาก ${lesson.difficulty}/4`}
                              >
                                {renderDifficultyStars(lesson.difficulty)}
                              </span>
                              {lesson.isSharedCore && (
                                <span className="px-2 py-0.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-[10px] font-black">
                                  ฐานร่วม
                                </span>
                              )}
                              {isNextUp && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
                                  คาบถัดไปของ {activeRoomName}
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                updatePacingStore((prev) =>
                                  toggleUnitCompletedInState(
                                    prev,
                                    activeTrackId,
                                    activeRoomName,
                                    lesson.unitNumber,
                                  ),
                                )
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-black border transition cursor-pointer ${
                                isDone
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                                  : 'bg-slate-950 text-slate-400 border-slate-700 hover:text-white'
                              }`}
                              title={`ติ๊กบันทึกว่าห้อง ${activeRoomName} สอนบทนี้แล้ว`}
                            >
                              {isDone ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  สอนแล้ว
                                </>
                              ) : (
                                <>
                                  <Circle className="w-3.5 h-3.5" />
                                  ติ๊กสอนแล้ว
                                </>
                              )}
                            </button>
                          </div>

                          {/* Title & 1-line subtitle */}
                          <div>
                            <h4 className="text-sm sm:text-base font-black text-white leading-snug">
                              {unit.title}
                            </h4>
                            <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                              {unit.subtitle}
                            </p>
                          </div>

                          {/* Topic Connection Box */}
                          <div className="rounded-xl bg-slate-950/75 border border-slate-800/90 p-2.5 space-y-1 text-[11px] leading-relaxed">
                            <div className="text-slate-300">
                              <span className="font-black text-sky-400 mr-1">เชื่อมจากบทก่อน:</span>
                              {lesson.prerequisiteNote}
                            </div>
                            <div className="text-slate-400">
                              <span className="font-black text-emerald-400 mr-1">ต่อยอดไป:</span>
                              {lesson.nextLinkNote}
                            </div>
                          </div>

                          {/* Grammar Bible Quick Pills */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-bold text-slate-500">คัมภีร์ประกอบ:</span>
                            {lesson.grammarBibleIds.map((bibleId) => {
                              const info = bibleTitleMap.get(bibleId);
                              if (!info) return null;
                              return (
                                <button
                                  key={bibleId}
                                  type="button"
                                  onClick={() => openBibleChapter(bibleId)}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold transition cursor-pointer"
                                >
                                  <span>{info.icon}</span>
                                  <span>{info.shortTitle}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Single Clear Action Row */}
                        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                          <button
                            type="button"
                            onClick={() =>
                              onStartTrackLesson(
                                activeTrack.id,
                                lesson.unitNumber,
                                lesson.unitNumber >= 106 && lesson.unitNumber <= 109
                                  ? 'onet'
                                  : 'concept'
                              )
                            }
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${accent.btnPrimary}`}
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            {isDone ? 'เปิดทบทวนบทนี้' : 'เริ่มสอนบทนี้'}
                          </button>

                          {unit.practiceQuestions.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                onStartTrackLesson(activeTrack.id, lesson.unitNumber, 'practice')
                              }
                              className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition cursor-pointer"
                              title="ข้ามไปหน้าฝึกทำโจทย์ทันที"
                            >
                              ฝึกทำ ({unit.practiceQuestions.length})
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          PILLAR 2: คัมภีร์ไวยากรณ์ฉบับสมบูรณ์ (23 บท • พื้นฐาน Pre-A1 → เชี่ยวชาญ C1)
          ═══════════════════════════════════════════════════════════════════════ */}
      {activePillar === 'grammar_bible' && (
        <GrammarBibleView
          key={bibleInitialSheetId}
          initialSheetId={bibleInitialSheetId}
          embedded
          onGoToUnit={(uNum) => onOpenUnitDirect(uNum, 'concept')}
        />
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          PILLAR 3: แบบฝึกเสริม กิจกรรม 14 บทเสริมแยกหมวดย่อย & คลังค้นหาทั้งหมด 60 บท
          ═══════════════════════════════════════════════════════════════════════ */}
      {activePillar === 'supplemental' && (
        <div className="space-y-6">
          {/* Quick Classroom Activities & Student Practice Links */}
          <section className="rounded-3xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h2 className="text-base sm:text-lg font-black text-white">
                  🧩 กิจกรรมเสริมทักษะ ใบงาน และเอกสารสอน
                </h2>
                <p className="text-xs text-slate-400">
                  แยกไว้เป็นหมวดหมู่ชัดเจน ไม่ปะปนกับเส้นทางสอนแกรมม่าหลักของแต่ละห้องเรียน
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenPdfModal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-200 text-xs font-black cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                เปิดไฟล์ PDF ใบงาน &amp; ข้อสอบ
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onStartTrackLesson(activeTrackId, nextRecommendation.unitNumber, 'verbs')}
                className="text-left p-4 rounded-2xl bg-rose-950/25 hover:bg-rose-950/40 border border-rose-500/35 transition cursor-pointer space-y-1.5"
              >
                <div className="flex items-center gap-2 text-rose-300 font-black text-sm">
                  <Flame className="w-4 h-4" />
                  ท่องกริยา 3 ช่องเปิดคาบ (3–5 นาที)
                </div>
                <p className="text-xs text-slate-300">
                  สุ่มฝึกออกเสียง V.1–V.2–V.3 จากคลัง Irregular Verbs พร้อมปิด-เปิดคำตอบหน้าห้อง
                </p>
              </button>

              <Link
                href="/admin/battle"
                className="p-4 rounded-2xl bg-amber-950/30 hover:bg-amber-950/50 border border-amber-400/45 transition space-y-1.5 block"
              >
                <div className="flex items-center gap-2 text-amber-300 font-black text-sm">
                  <Trophy className="w-4 h-4" />
                  ⚔️ Live Battle Arena (แข่งตอบศัพท์ 2 ฝั่งบนมือถือ)
                </div>
                <p className="text-xs text-slate-300">
                  เปิดห้อง QR ให้นักเรียนดวลคำศัพท์ทุกด่านสไตล์ Street Fighter พร้อมท่าไม้ตาย Ultimate
                </p>
              </Link>

              <Link
                href="/challenge/worksheets"
                className="p-4 rounded-2xl bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800 transition space-y-1.5 block"
              >
                <div className="flex items-center gap-2 text-amber-300 font-black text-sm">
                  <FileText className="w-4 h-4" />
                  ใบงานคำศัพท์ออนไลน์ (57 ชุด ม.1–ม.3)
                </div>
                <p className="text-xs text-slate-400">
                  นักเรียนเข้าไปทำใบงานเก็บคะแนนและบันทึกสถิติเข้าระบบครูอัตโนมัติ
                </p>
              </Link>

              <Link
                href="/challenge/grammar-bible"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800 transition space-y-1.5 block"
              >
                <div className="flex items-center gap-2 text-emerald-300 font-black text-sm">
                  <BookOpen className="w-4 h-4" />
                  ลิงก์คัมภีร์แกรมม่าสำหรับนักเรียน
                </div>
                <p className="text-xs text-slate-400">
                  เปิดหน้า /challenge/grammar-bible ให้นักเรียนทบทวนเองหรือพิมพ์ชีท A4
                </p>
              </Link>

              <Link
                href="/challenge/listening"
                className="p-4 rounded-2xl bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800 transition space-y-1.5 block"
              >
                <div className="flex items-center gap-2 text-sky-300 font-black text-sm">
                  <Headphones className="w-4 h-4" />
                  4 ทักษะ CEFR: Listening &amp; Reading
                </div>
                <p className="text-xs text-slate-400">
                  แบบฝึกฟังเสียง UK/US พร้อมจับใจความสำคัญ ตั้งแต่ระดับ A1 ถึง B2
                </p>
              </Link>

              <Link
                href="/challenge/speaking"
                className="p-4 rounded-2xl bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800 transition space-y-1.5 block"
              >
                <div className="flex items-center gap-2 text-teal-300 font-black text-sm">
                  <Mic className="w-4 h-4" />
                  4 ทักษะ CEFR: Speaking &amp; Writing
                </div>
                <p className="text-xs text-slate-400">
                  ฝึกพูด Shadowing ออกเสียงและเขียนเรียงความตรวจโครงสร้างอัตโนมัติ
                </p>
              </Link>

              <Link
                href="/challenge/projects"
                className="p-4 rounded-2xl bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800 transition space-y-1.5 block"
              >
                <div className="flex items-center gap-2 text-violet-300 font-black text-sm">
                  <Sparkles className="w-4 h-4" />
                  Mini-Projects สร้างองค์ความรู้ (10 ชิ้นงาน)
                </div>
                <p className="text-xs text-slate-400">
                  โครงงานท้ายคาบและใบงานสร้างสรรค์ตามแนว 2W3P / TBL ครบทุกช่วงชั้น
                </p>
              </Link>
            </div>
          </section>

          {/* 14 Supplemental Units Categorized into 4 Clean Sub-Shelves */}
          <section className="space-y-4">
            <div className="px-1">
              <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                บทเรียนเสริมนอกเส้นทางหลัก (14 บท • แยก 4 หมวดพร้อมสอนแทรก)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                จัดหมวดย่อยไว้ชัดเจนสำหรับหยิบมาสอนเสริมตามความพร้อมของแต่ละห้อง (รองรับการเพิ่มหัวข้อใหม่ในอนาคต)
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {SUPPLEMENTAL_UNIT_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-3xl bg-slate-900/90 border border-slate-800 p-4 space-y-3"
                >
                  <div className={`px-3.5 py-2.5 rounded-2xl border ${group.accentClass}`}>
                    <div className="text-sm font-black">
                      {group.icon} {group.title} ({group.unitNumbers.length} บท)
                    </div>
                    <div className="text-[11px] text-slate-300/90 mt-0.5">{group.subtitle}</div>
                  </div>

                  <div className="space-y-2">
                    {group.unitNumbers.map((uNum) => {
                      const u = unitMap.get(uNum);
                      if (!u) return null;
                      return (
                        <div
                          key={u.id}
                          className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-sky-300">
                                Unit {u.unitNumber}
                              </span>
                              {u.cefrBand && <span>CEFR {u.cefrBand}</span>}
                            </div>
                            <div className="text-xs sm:text-sm font-bold text-white truncate mt-0.5">
                              {u.title}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenUnitDirect(
                                u.unitNumber,
                                u.unitNumber >= 106 && u.unitNumber <= 109 ? 'onet' : 'concept',
                              )
                            }
                            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-sky-400 hover:text-slate-950 text-slate-200 text-xs font-black transition cursor-pointer"
                          >
                            เปิดสอน <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Full 60-Unit Searchable Archive */}
          <section className="rounded-3xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-black text-white">
                  📚 ค้นหาด่วนจากคลังทั้งหมด ({ALL_TEACHING_UNITS.length} บท)
                </h2>
                <p className="text-xs text-slate-400">
                  พิมพ์คำค้นหาเพื่อกระโดดไปยังบทเรียนใดก็ได้ทันที
                </p>
              </div>
              <div className="relative sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={archiveSearch}
                  onChange={(e) => setArchiveSearch(e.target.value)}
                  placeholder="พิมพ์ชื่อเรื่อง เช่น Passive, Tense..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-8 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
                />
                {archiveSearch && (
                  <button
                    type="button"
                    onClick={() => setArchiveSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    aria-label="ล้างคำค้นหา"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
              {filteredArchiveUnits.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() =>
                    onOpenUnitDirect(
                      u.unitNumber,
                      u.unitNumber >= 106 && u.unitNumber <= 109 ? 'onet' : 'concept'
                    )
                  }
                  className="text-left p-3 rounded-xl bg-slate-950/75 hover:bg-slate-800/80 border border-slate-800 hover:border-sky-500/40 transition cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 text-sky-300">
                        Unit {u.unitNumber}
                      </span>
                      {u.cefrBand && <span>CEFR {u.cefrBand}</span>}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white truncate mt-1">
                      {u.title}
                    </div>
                  </div>
                  <PenTool className="w-4 h-4 text-slate-500 shrink-0" />
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
