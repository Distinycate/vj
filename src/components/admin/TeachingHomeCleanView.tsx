'use client';

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardList,
  FileText,
  Flame,
  GraduationCap,
  Play,
  Plus,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import {
  ALL_TEACHING_UNITS,
  type ClassroomTrackId,
  type GrammarTeachingUnit,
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
import { UNIFIED_COURSE_PATH } from '@/lib/grammar/unifiedCourseMeta';
import { StatePanel } from '@/components/ui/StatePanel';

const GrammarBibleView = dynamic(() => import('@/components/grammar/GrammarBibleView'), {
  ssr: false,
  loading: () => <StatePanel variant="loading" skeletonCount={2} />,
});

const TextbookReaderView = dynamic(() => import('@/components/grammar/TextbookReaderView'), {
  ssr: false,
  loading: () => <StatePanel variant="loading" skeletonCount={2} />,
});

interface TeachingHomeCleanViewProps {
  activeTrackId: ClassroomTrackId;
  onSelectTrack: (trackId: ClassroomTrackId) => void;
  onStartTrackLesson: (
    trackId: ClassroomTrackId,
    unitNumber: number,
    stage?: 'verbs' | 'warmup' | 'concept' | 'practice' | 'onet',
  ) => void;
  onOpenUnitDirect: (unitNumber: number, stage?: 'verbs' | 'concept' | 'practice' | 'onet') => void;
  onOpenPdfModal: () => void;
}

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
    title: 'ปูพื้นฐานการออกเสียงและสะกดคำ',
    subtitle: 'เหมาะสำหรับห้องที่ต้องการปูพื้นเสียงอ่านตั้งแต่ต้น',
    accentClass: 'border-sky-500/35 bg-sky-950/20 text-sky-300',
    unitNumbers: [201],
  },
  {
    id: 'conversation_culture',
    icon: '💬',
    title: 'บทสนทนาชีวิตจริง',
    subtitle: 'ฝึกพูดโต้ตอบในสถานการณ์จริง (ทักทาย ซื้อของ ร้านอาหาร)',
    accentClass: 'border-emerald-500/35 bg-emerald-950/20 text-emerald-300',
    unitNumbers: [16, 17, 25],
  },
  {
    id: 'everyday_vocab',
    icon: '🗂️',
    title: 'คำศัพท์และประโยคตามหมวดชีวิตประจำวัน',
    subtitle: 'ครอบครัว บ้าน โรงเรียน อาหาร สุขภาพ กีฬา เดินทาง อาชีพ',
    accentClass: 'border-violet-500/35 bg-violet-950/20 text-violet-300',
    unitNumbers: [302, 303, 307, 19, 20],
  },
  {
    id: 'mixed_review_onet_archive',
    icon: '🏆',
    title: 'ทบทวนรวมและข้อสอบย้อนหลัง',
    subtitle: 'บททบทวนรวมหลายหัวข้อและข้อสอบจริงปี 2565–2566',
    accentClass: 'border-amber-500/35 bg-amber-950/20 text-amber-300',
    unitNumbers: [4, 6, 10, 107, 106],
  },
];

type ExtraToolTab = 'none' | 'bible' | 'textbook' | 'supplemental';

export default function TeachingHomeCleanView({
  activeTrackId,
  onSelectTrack,
  onStartTrackLesson,
  onOpenUnitDirect,
  onOpenPdfModal,
}: TeachingHomeCleanViewProps) {
  const didEnsureCoreRef = useRef(false);
  const [addingRoom, setAddingRoom] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [extraTool, setExtraTool] = useState<ExtraToolTab>('none');

  useEffect(() => {
    if (!didEnsureCoreRef.current) {
      didEnsureCoreRef.current = true;
      if (activeTrackId !== 'CORE') {
        onSelectTrack('CORE');
      }
    }
  }, [activeTrackId, onSelectTrack]);

  const effectiveTrackId: ClassroomTrackId = 'CORE';

  const pacingState = useSyncExternalStore(
    subscribePacingStore,
    getPacingClientSnapshot,
    getPacingServerSnapshot,
  );

  const trackRooms = pacingState.roomsByTrack[effectiveTrackId] ?? [];
  const activeRoomName =
    pacingState.activeRoomByTrack[effectiveTrackId] ?? trackRooms[0] ?? 'ม.1/1';
  const roomEntry = useMemo(
    () => getRoomEntry(pacingState, effectiveTrackId, activeRoomName),
    [pacingState, activeRoomName],
  );
  const completedSet = useMemo(() => new Set(roomEntry.completedUnits), [roomEntry.completedUnits]);
  const nextRecommendation = useMemo(
    () => getRecommendedNextLessonForRoom(pacingState, effectiveTrackId, activeRoomName),
    [pacingState, activeRoomName],
  );

  const nextStep = useMemo(
    () =>
      UNIFIED_COURSE_PATH.find((s) => s.teachUnitNumber === nextRecommendation.unitNumber) ??
      UNIFIED_COURSE_PATH[0],
    [nextRecommendation.unitNumber],
  );

  const progressPercent = Math.round(
    (nextRecommendation.completedCount / Math.max(1, UNIFIED_COURSE_PATH.length)) * 100,
  );

  const unitMap = useMemo(() => {
    const map = new Map<number, GrammarTeachingUnit>();
    for (const u of ALL_TEACHING_UNITS) {
      map.set(u.unitNumber, u);
    }
    return map;
  }, []);

  const groupedPhases = useMemo(() => {
    const map = new Map<
      number,
      { phaseNumber: number; phaseTitle: string; steps: typeof UNIFIED_COURSE_PATH }
    >();
    for (const step of UNIFIED_COURSE_PATH) {
      if (!map.has(step.phaseNumber)) {
        map.set(step.phaseNumber, {
          phaseNumber: step.phaseNumber,
          phaseTitle: step.phaseTitle,
          steps: [],
        });
      }
      map.get(step.phaseNumber)!.steps.push(step);
    }
    return Array.from(map.values());
  }, []);

  const handleAddRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    updatePacingStore((prev) => addClassroomRoomInState(prev, effectiveTrackId, newRoomName));
    setNewRoomName('');
    setAddingRoom(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* ═══ CLEAN SINGLE-SCREEN HEADER ═══ */}
      <header className="vj-surface-elevated rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
        />
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
            <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ศูนย์สอนหน้าห้อง (บทที่ 1–20 ตรงกับหน้าเด็ก 100%)</span>
          </div>
          <h1 className="vj-heading text-xl sm:text-2xl font-bold text-white">
            เลือกห้องเรียน แล้วกดฉายสอนหรือพาทำข้อสอบทีละข้อได้เลย
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/admin/grammar"
            className="vj-focus min-h-11 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-200 text-xs sm:text-sm font-bold transition"
          >
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
            <span>ดูคะแนนเด็กแยกห้อง</span>
          </Link>
          <button
            type="button"
            onClick={onOpenPdfModal}
            className="vj-focus min-h-11 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs sm:text-sm font-bold cursor-pointer transition"
          >
            <FileText className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>พิมพ์เอกสาร PDF</span>
          </button>
        </div>
      </header>

      {/* ═══ STEP 1: ROOM SELECTOR + NEXT LESSON HERO ═══ */}
      <section className="vj-surface-elevated rounded-3xl p-5 sm:p-6 space-y-5 border-emerald-500/30">
        {/* Room Chips */}
        <div className="rounded-2xl bg-[#090e1a] border border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-400 mr-1">
                📌 เลือกห้องที่กำลังสอน:
              </span>
              {trackRooms.map((room) => {
                const active = room === activeRoomName;
                const roomProg = getRecommendedNextLessonForRoom(
                  pacingState,
                  effectiveTrackId,
                  room,
                );
                return (
                  <div key={room} className="inline-flex items-center">
                    <button
                      type="button"
                      onClick={() =>
                        updatePacingStore((prev) => ({
                          ...prev,
                          activeRoomByTrack: {
                            ...prev.activeRoomByTrack,
                            [effectiveTrackId]: room,
                          },
                        }))
                      }
                      className={`vj-focus min-h-9 px-3 py-1 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        active
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow'
                          : 'bg-[#0d1322] text-slate-300 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      {room}{' '}
                      <span className="opacity-80 tabular-nums">
                        ({roomProg.completedCount}/{UNIFIED_COURSE_PATH.length})
                      </span>
                    </button>
                    {active && trackRooms.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          updatePacingStore((prev) =>
                            removeClassroomRoomInState(prev, effectiveTrackId, room),
                          )
                        }
                        className="vj-focus ml-1 p-1.5 rounded-lg text-slate-500 hover:text-rose-400 cursor-pointer"
                        title={`ลบห้อง ${room}`}
                        aria-label={`ลบห้อง ${room}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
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
                    aria-label="ชื่อห้องเรียนใหม่"
                    className="vj-focus w-24 px-2.5 py-1.5 rounded-lg bg-[#0d1322] border border-sky-400 text-xs text-white"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="vj-focus px-2.5 py-1.5 rounded-lg bg-sky-400 text-slate-950 text-xs font-black cursor-pointer"
                  >
                    เพิ่ม
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAddingRoom(false);
                      setNewRoomName('');
                    }}
                    aria-label="ยกเลิกเพิ่มห้อง"
                    className="vj-focus p-1 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingRoom(true)}
                  className="vj-focus min-h-9 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#0d1322] hover:bg-[#141c31] border border-dashed border-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>เพิ่มห้อง</span>
                </button>
              )}
            </div>

            <span className="text-xs font-bold text-emerald-300 tabular-nums">
              ห้อง {activeRoomName}: สอนแล้ว {nextRecommendation.completedCount}/
              {UNIFIED_COURSE_PATH.length} บท ({progressPercent}%)
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all duration-300"
            />
          </div>
        </div>

        {/* Next Lesson Recommendation */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-bold">
              {nextRecommendation.allDone
                ? `ห้อง ${activeRoomName} สอนครบทั้ง 20 บทแล้ว 🎉`
                : `คาบถัดไปของห้อง ${activeRoomName} • บทที่ ${nextStep.order}`}
            </span>
            <h2 className="vj-heading text-lg sm:text-2xl font-bold text-white">
              บทที่ {nextStep.order}: {nextStep.titleTh}
            </h2>
            <p className="vj-body text-xs sm:text-sm text-slate-300">{nextStep.shortDescTh}</p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onStartTrackLesson(effectiveTrackId, nextStep.teachUnitNumber, 'concept')}
              className="vj-focus min-h-12 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black transition cursor-pointer shadow"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>ฉายสอนบทที่ {nextStep.order}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onStartTrackLesson(effectiveTrackId, nextStep.teachUnitNumber, 'practice')
              }
              className="vj-focus min-h-12 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-sky-200 text-sm font-bold transition cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              <span>พาทำข้อสอบทีละข้อ</span>
            </button>
            <button
              type="button"
              onClick={() => onStartTrackLesson(effectiveTrackId, nextStep.teachUnitNumber, 'verbs')}
              className="vj-focus min-h-12 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-rose-200 text-xs font-bold transition cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5" aria-hidden="true" />
              <span>ท่องกริยา 3 ช่อง</span>
            </button>
          </div>
        </div>
      </section>

      {/* ═══ STEP 2: 20 PLAIN-THAI LESSONS (100% MATCHED WITH STUDENT /grammar) ═══ */}
      <div className="space-y-6">
        {groupedPhases.map((phase) => {
          const doneInPhase = phase.steps.filter((s) => completedSet.has(s.teachUnitNumber)).length;
          return (
            <section key={phase.phaseNumber} className="space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <h3 className="vj-heading text-sm sm:text-base font-bold text-sky-300">
                  {phase.phaseTitle}
                </h3>
                <span className="text-xs font-bold text-slate-400 tabular-nums">
                  สอนแล้ว {doneInPhase}/{phase.steps.length} บท
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {phase.steps.map((step) => {
                  const isDone = completedSet.has(step.teachUnitNumber);
                  const isNext = !nextRecommendation.allDone && nextStep.order === step.order;

                  return (
                    <article
                      key={step.order}
                      className={`vj-card-interactive p-4 flex flex-col justify-between gap-4 ${
                        isDone
                          ? 'border-emerald-500/35'
                          : isNext
                            ? 'border-amber-400/55'
                            : ''
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="px-2.5 py-0.5 rounded-lg bg-[#090e1a] border border-slate-700 text-xs font-black text-white tabular-nums shrink-0">
                              บทที่ {step.order}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-400 truncate">
                              {step.englishRef}
                            </span>
                            {isNext && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black shrink-0">
                                คาบถัดไป
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              updatePacingStore((prev) =>
                                toggleUnitCompletedInState(
                                  prev,
                                  effectiveTrackId,
                                  activeRoomName,
                                  step.teachUnitNumber,
                                ),
                              )
                            }
                            className={`vj-focus inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer shrink-0 ${
                              isDone
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                                : 'bg-[#090e1a] text-slate-400 border-slate-700 hover:text-white'
                            }`}
                          >
                            {isDone ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>สอนแล้ว</span>
                              </>
                            ) : (
                              <>
                                <Circle className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>ติ๊กสอนแล้ว</span>
                              </>
                            )}
                          </button>
                        </div>

                        <h4 className="vj-heading text-base font-bold text-white">
                          {step.titleTh}
                        </h4>
                        <p className="vj-body text-xs text-slate-400">{step.shortDescTh}</p>
                      </div>

                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            onStartTrackLesson(effectiveTrackId, step.teachUnitNumber, 'concept')
                          }
                          className="vj-focus min-h-11 flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          <span>ฉายสอนหน้าห้อง</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onStartTrackLesson(effectiveTrackId, step.teachUnitNumber, 'practice')
                          }
                          className="vj-focus min-h-11 flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700 text-sky-200 text-xs font-bold transition cursor-pointer"
                        >
                          <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>พาทำข้อสอบทีละข้อ</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* ═══ COLLAPSED EXTRA TEACHER TOOLS (Zero Daily Clutter, Nothing Deleted!) ═══ */}
      <details className="vj-surface rounded-3xl p-5">
        <summary className="vj-focus text-sm font-bold text-slate-300 hover:text-white cursor-pointer select-none flex items-center gap-2 rounded-lg">
          <Wrench className="w-4 h-4 text-slate-400" aria-hidden="true" />
          <span>เครื่องมือเสริมสำหรับครู (คัมภีร์ / หนังสือเรียน 51 บท / บทเสริมเพิ่มเติม)</span>
        </summary>

        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'bible', label: '📖 เปิดคัมภีร์แกรมม่า' },
                { id: 'textbook', label: '📚 เปิดหนังสือเรียน (51 บท)' },
                { id: 'supplemental', label: '🗂️ บทเสริม (โฟนิกส์ / สนทนา / ข้อสอบเก่า)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setExtraTool((prev) => (prev === btn.id ? 'none' : btn.id))}
                className={`vj-focus min-h-10 px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                  extraTool === btn.id
                    ? 'bg-sky-500 text-slate-950 border-sky-400 font-black'
                    : 'bg-[#090e1a] text-slate-300 border-slate-700 hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {extraTool === 'bible' && (
            <div className="rounded-2xl border border-slate-800 overflow-hidden">
              <GrammarBibleView initialSheetId="sentence-syntax" />
            </div>
          )}

          {extraTool === 'textbook' && (
            <TextbookReaderView
              embedded
              onOpenSlidesForUnit={(uNum, stage) => onOpenUnitDirect(uNum, stage ?? 'concept')}
              onOpenBibleTopic={() => setExtraTool('bible')}
            />
          )}

          {extraTool === 'supplemental' && (
            <div className="space-y-4">
              {SUPPLEMENTAL_UNIT_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="p-4 rounded-2xl bg-[#090e1a] border border-slate-800 space-y-2.5"
                >
                  <div>
                    <h4 className="vj-heading text-sm font-bold text-white">
                      {group.icon} {group.title}
                    </h4>
                    <p className="text-xs text-slate-400">{group.subtitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.unitNumbers.map((uNum) => {
                      const u = unitMap.get(uNum);
                      if (!u) return null;
                      return (
                        <button
                          key={uNum}
                          type="button"
                          onClick={() => onOpenUnitDirect(uNum, 'concept')}
                          className="vj-focus px-3 py-2 rounded-xl bg-[#0d1322] hover:bg-[#141c31] border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer flex items-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                          <span>{u.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </details>
    </div>
  );
}
