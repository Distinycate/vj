'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Bomb,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  Play,
  QrCode,
  Shield,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  ADVANCED_CURRICULUM_UNITS,
  ALL_G40_LESSONS,
  BBL_ROLE_LABELS,
  GRAMMAR_CURRICULUM_40,
  type BblRole,
  type ClassroomGrade,
  type Curriculum40SubLesson,
} from '@/lib/grammar/curriculum40';
import type { MasterySummary } from './GrammarFullLibrary';

interface RoomLessonConfig {
  open: boolean;
  onetExtra: boolean;
}

type RoomConfigMap = Record<string, RoomLessonConfig>;

const GRADES: Array<{ id: ClassroomGrade; label: string; hint: string }> = [
  { id: 'M1', label: 'ม.1', hint: 'ห้อง ม.1 • ลำดับบทหลัก 1–10' },
  { id: 'M2', label: 'ม.2', hint: 'ห้อง ม.2 • ลำดับบทหลัก 1–10' },
  { id: 'M3', label: 'ม.3', hint: 'ห้อง ม.3 • เน้นต่อยอด O-NET' },
];

const BBL_ORDER: BblRole[] = ['subject', 'verb', 'object', 'modifier', 'connector'];

const configStorageKey = (grade: ClassroomGrade) => `vj_g40_room_cfg_${grade}`;
const artifactStorageKey = (grade: ClassroomGrade, code: string) =>
  `vj_g40_artifact_${grade}_${code}`;

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

interface Curriculum40BoardProps {
  masteryMap?: Record<string, MasterySummary>;
  onOpenAdvanced?: () => void;
}

export default function Curriculum40Board({
  masteryMap = {},
  onOpenAdvanced,
}: Curriculum40BoardProps) {
  const [grade, setGrade] = useState<ClassroomGrade>('M1');
  const [roomConfig, setRoomConfig] = useState<RoomConfigMap>({});
  const [openChapters, setOpenChapters] = useState<Record<number, boolean>>({ 1: true });
  const [expandedLessonCode, setExpandedLessonCode] = useState<string | null>('G01.1');
  const [artifacts, setArtifacts] = useState<Record<string, string>>({});
  const [savedNoticeCode, setSavedNoticeCode] = useState<string | null>(null);
  const [savedNoticeText, setSavedNoticeText] = useState<string>('✓ บันทึกแล้ว');
  const [syncBadge, setSyncBadge] = useState<'loading' | 'db' | 'migration_pending' | 'local'>('loading');
  const [configError, setConfigError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const artifactTimersRef = useRef<Record<string, number>>({});

  // Load localStorage immediately for instant UX, then reconcile with DB APIs
  useEffect(() => {
    let active = true;
    const loadedCfg = safeReadJson<RoomConfigMap>(configStorageKey(grade), {});
    setRoomConfig(loadedCfg);

    const localArtifacts: Record<string, string> = {};
    try {
      for (const lesson of ALL_G40_LESSONS) {
        const val = window.localStorage.getItem(artifactStorageKey(grade, lesson.code));
        if (val) localArtifacts[lesson.code] = val;
      }
    } catch {
      // ignore storage errors (private mode / quota)
    }
    setArtifacts(localArtifacts);
    setConfigError(null);
    setSyncBadge('loading');
    setHydrated(true);

    Promise.all([
      fetch(`/api/grammar/curriculum40/config?grade=${grade}`, { cache: 'no-store' }),
      fetch(`/api/grammar/curriculum40/artifact?grade=${grade}`, { cache: 'no-store' }),
    ])
      .then(async ([cfgRes, artRes]) => {
        if (!active) return;
        if (cfgRes.status === 401 || artRes.status === 401) {
          setSyncBadge('local');
          return;
        }
        const cfgData = cfgRes.ok ? await cfgRes.json() : null;
        const artData = artRes.ok ? await artRes.json() : null;

        if (cfgData?.storageMode === 'db') {
          const remoteCfg = (cfgData.configs ?? {}) as RoomConfigMap;
          setRoomConfig((prev) => {
            const merged = { ...prev, ...remoteCfg };
            try {
              window.localStorage.setItem(configStorageKey(grade), JSON.stringify(merged));
            } catch {
              // ignore storage errors
            }
            return merged;
          });
        }

        if (artData?.storageMode === 'db') {
          const remoteArt = (artData.artifacts ?? {}) as Record<string, string>;
          setArtifacts((prev) => {
            const merged = { ...prev, ...remoteArt };
            try {
              for (const [k, v] of Object.entries(remoteArt)) {
                window.localStorage.setItem(artifactStorageKey(grade, k), v);
              }
            } catch {
              // ignore storage errors
            }
            return merged;
          });
        }

        if (cfgData?.storageMode === 'db' && artData?.storageMode === 'db') {
          setSyncBadge('db');
        } else if (cfgData?.storageMode === 'fallback' || artData?.storageMode === 'fallback') {
          setSyncBadge('migration_pending');
        } else {
          setSyncBadge('local');
        }
      })
      .catch(() => {
        if (active) setSyncBadge('local');
      });

    const timers = artifactTimersRef.current;
    return () => {
      active = false;
      for (const id of Object.values(timers)) {
        window.clearTimeout(id);
      }
      artifactTimersRef.current = {};
    };
  }, [grade]);

  const getLessonConfig = (lesson: Curriculum40SubLesson): RoomLessonConfig => {
    return (
      roomConfig[lesson.code] ?? {
        open: true,
        onetExtra: lesson.hasOnetExtra,
      }
    );
  };

  const updateLessonConfig = (
    lesson: Curriculum40SubLesson,
    patch: Partial<RoomLessonConfig>,
  ) => {
    setConfigError(null);
    const prevConfig = roomConfig[lesson.code] ?? { open: true, onetExtra: lesson.hasOnetExtra };
    const nextConfig: RoomLessonConfig = { ...prevConfig, ...patch };

    setRoomConfig((prev) => {
      const next: RoomConfigMap = { ...prev, [lesson.code]: nextConfig };
      try {
        window.localStorage.setItem(configStorageKey(grade), JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    fetch('/api/grammar/curriculum40/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        grade,
        lessonCode: lesson.code,
        ...patch,
      }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (res.status === 403) {
          setConfigError(data?.error ?? 'เฉพาะครู/แอดมินที่เปลี่ยนสถานะเปิด–ปิดบทได้');
          setRoomConfig((prev) => {
            const reverted: RoomConfigMap = { ...prev, [lesson.code]: prevConfig };
            try {
              window.localStorage.setItem(configStorageKey(grade), JSON.stringify(reverted));
            } catch {
              // ignore storage errors
            }
            return reverted;
          });
          return;
        }
        if (res.status === 401) {
          setSyncBadge('local');
          return;
        }
        if (res.ok && data?.persisted) {
          setSyncBadge('db');
        } else if (res.ok && data?.reason === 'migration_pending') {
          setSyncBadge('migration_pending');
        }
      })
      .catch(() => {
        setSyncBadge('local');
      });
  };

  const saveArtifactDraft = (code: string, value: string) => {
    setArtifacts((prev) => ({ ...prev, [code]: value }));
    try {
      window.localStorage.setItem(artifactStorageKey(grade, code), value);
    } catch {
      // ignore storage errors
    }

    const prevTimer = artifactTimersRef.current[code];
    if (prevTimer) window.clearTimeout(prevTimer);

    setSavedNoticeCode(code);
    setSavedNoticeText('กำลังบันทึก...');

    artifactTimersRef.current[code] = window.setTimeout(() => {
      fetch('/api/grammar/curriculum40/artifact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ grade, lessonCode: code, content: value }),
      })
        .then(async (res) => {
          const data = await res.json().catch(() => null);
          setSavedNoticeCode(code);
          if (res.ok && data?.persisted) {
            setSyncBadge('db');
            setSavedNoticeText('✓ ซิงก์ฐานข้อมูลแล้ว');
          } else if (res.ok && data?.reason === 'migration_pending') {
            setSyncBadge('migration_pending');
            setSavedNoticeText('✓ บันทึกในเครื่อง (รอรัน SQL)');
          } else {
            setSavedNoticeText('✓ บันทึกในเครื่อง');
          }
        })
        .catch(() => {
          setSavedNoticeCode(code);
          setSavedNoticeText('✓ บันทึกในเครื่อง');
        });
    }, 550);
  };

  const toggleChapter = (chapterNumber: number) => {
    setOpenChapters((prev) => ({ ...prev, [chapterNumber]: !prev[chapterNumber] }));
  };

  const allExpanded = GRAMMAR_CURRICULUM_40.every((ch) => openChapters[ch.chapterNumber]);
  const toggleAllChapters = () => {
    if (allExpanded) {
      setOpenChapters({ 1: true });
    } else {
      const next: Record<number, boolean> = {};
      for (const ch of GRAMMAR_CURRICULUM_40) next[ch.chapterNumber] = true;
      setOpenChapters(next);
    }
  };

  const getLegacyMastery = (lesson: Curriculum40SubLesson) => {
    let best = 0;
    let hasAttempt = false;
    let mastered = false;
    for (const legacyId of lesson.legacyKbLessonIds) {
      const row = masteryMap[legacyId];
      if (!row) continue;
      hasAttempt = true;
      if (row.best_score_percent > best) best = row.best_score_percent;
      if (row.is_mastered || row.best_score_percent >= 80) mastered = true;
    }
    return { hasAttempt, best, mastered };
  };

  const stats = useMemo(() => {
    let openCount = 0;
    let onetCount = 0;
    let masteredCount = 0;
    for (const lesson of ALL_G40_LESSONS) {
      const cfg = roomConfig[lesson.code] ?? { open: true, onetExtra: lesson.hasOnetExtra };
      if (cfg.open) openCount += 1;
      if (cfg.open && cfg.onetExtra) onetCount += 1;
      if (
        lesson.legacyKbLessonIds.some((id) => {
          const r = masteryMap[id];
          return Boolean(r && (r.is_mastered || r.best_score_percent >= 80));
        })
      ) {
        masteredCount += 1;
      }
    }
    return { openCount, onetCount, masteredCount };
  }, [roomConfig, masteryMap]);

  const activeGradeMeta = GRADES.find((g) => g.id === grade) ?? GRADES[0];

  return (
    <div className="space-y-5">
      {/* Header / Grade Selector & Summary */}
      <section className="vj-surface-elevated rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
                10 บทหลัก • 40 บทย่อย (G01.1–G10.4)
              </span>
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                  syncBadge === 'db'
                    ? 'text-emerald-200 bg-emerald-500/15 border-emerald-400/35'
                    : syncBadge === 'migration_pending'
                      ? 'text-amber-200 bg-amber-500/15 border-amber-400/35'
                      : 'text-slate-300 bg-slate-800/80 border-slate-700'
                }`}
              >
                {syncBadge === 'db'
                  ? '✓ ซิงก์ฐานข้อมูลแล้ว'
                  : syncBadge === 'migration_pending'
                    ? 'บันทึกร่างในเครื่อง (รอรัน SQL migration)'
                    : syncBadge === 'loading'
                      ? 'กำลังตรวจสอบฐานข้อมูล...'
                      : 'บันทึกร่างในเครื่อง (โหมดออฟไลน์/ยังไม่ล็อกอิน)'}
              </span>
            </div>
            <h2 className="vj-heading text-lg sm:text-xl font-bold text-white">
              หลักสูตรไวยากรณ์ 5 ขั้นตอน (1 คาบต่อบทย่อย)
            </h2>
            <p className="vj-body text-xs sm:text-sm text-slate-300">
              แยกห้องเรียนจริง ม.1 / ม.2 / ม.3 แต่ใช้ลำดับบทเรียนเดียวกันทั้ง 3 ห้อง
              เชื่อมประวัติคะแนนเดิมอัตโนมัติ: สอนสี BBL → แบบฝึกในแอป → O-NET เสริม → ชิ้นงานนักเรียน → ปิดคาบ
            </p>
          </div>

          <div
            role="group"
            aria-label="เลือกระดับชั้น"
            className="inline-flex items-center gap-1 bg-[#090e1a] p-1.5 rounded-2xl border border-slate-800 shrink-0"
          >
            {GRADES.map((g) => {
              const selected = grade === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setGrade(g.id)}
                  className={`vj-focus min-h-10 min-w-[60px] px-3.5 py-2 rounded-xl text-sm font-black transition cursor-pointer ${
                    selected
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-950/50'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>

        {configError && (
          <div
            role="alert"
            className="rounded-xl bg-rose-500/15 border border-rose-400/40 px-3.5 py-2 text-xs font-bold text-rose-200"
          >
            {configError}
          </div>
        )}

        {/* Metrics + BBL Color Legend */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3 border-t border-slate-800/80 items-center">
          <div className="md:col-span-5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-[#090e1a] border border-slate-800 px-2.5 py-2">
              <div className="text-[11px] text-slate-400">เปิดสอน ({activeGradeMeta.label})</div>
              <div className="text-base font-black text-emerald-300 tabular-nums">
                {stats.openCount}/40
              </div>
            </div>
            <div className="rounded-xl bg-[#090e1a] border border-slate-800 px-2.5 py-2">
              <div className="text-[11px] text-slate-400">O-NET เสริม</div>
              <div className="text-base font-black text-sky-300 tabular-nums">
                {stats.onetCount}
              </div>
            </div>
            <div className="rounded-xl bg-[#090e1a] border border-slate-800 px-2.5 py-2">
              <div className="text-[11px] text-slate-400">ผ่านแล้ว</div>
              <div className="text-base font-black text-amber-300 tabular-nums">
                {stats.masteredCount}/40
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" aria-label="สีช่วยจำ BBL">
              {BBL_ORDER.map((role) => {
                const meta = BBL_ROLE_LABELS[role];
                return (
                  <span
                    key={role}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${meta.className}`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: meta.hex }}
                    />
                    {meta.labelTh}
                  </span>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleAllChapters}
              className="vj-focus min-h-9 px-3 py-1.5 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700/80 text-xs font-bold text-slate-200 cursor-pointer transition"
            >
              {allExpanded ? 'ย่อทั้งหมด' : 'กางครบ 10 บท'}
            </button>
          </div>
        </div>
      </section>

      {/* 10 Chapters × 40 Sub-Lessons */}
      <div className="space-y-3">
        {GRAMMAR_CURRICULUM_40.map((chapter) => {
          const isOpen = Boolean(openChapters[chapter.chapterNumber]);
          const masteredInChapter = chapter.lessons.filter(
            (l) => getLegacyMastery(l).mastered,
          ).length;

          return (
            <section
              key={chapter.chapterNumber}
              style={{ contentVisibility: 'auto' }}
              className="vj-surface rounded-2xl border border-slate-800/90 overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`g40-chapter-${chapter.chapterNumber}`}
                onClick={() => toggleChapter(chapter.chapterNumber)}
                className="vj-focus w-full px-4 sm:px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#10182b] transition cursor-pointer"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="vj-heading text-sm sm:text-base font-bold text-white">
                      {chapter.titleTh}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[11px] font-bold tabular-nums">
                      {chapter.lessons.length} คาบ
                    </span>
                    {masteredInChapter > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[11px] font-bold tabular-nums">
                        ผ่าน {masteredInChapter}/{chapter.lessons.length}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{chapter.goalTh}</p>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div
                  id={`g40-chapter-${chapter.chapterNumber}`}
                  className="px-4 sm:px-5 pb-4 pt-1 space-y-3 border-t border-slate-800/80"
                >
                  {chapter.lessons.map((lesson) => {
                    const bbl = BBL_ROLE_LABELS[lesson.bblFocus];
                    const cfg = getLessonConfig(lesson);
                    const legacy = getLegacyMastery(lesson);
                    const isLessonExpanded = expandedLessonCode === lesson.code;
                    const artifactValue = artifacts[lesson.code] ?? '';

                    return (
                      <article
                        key={lesson.code}
                        className={`rounded-2xl border transition ${
                          !cfg.open
                            ? 'bg-[#090e1a]/60 border-slate-800/60 opacity-75'
                            : legacy.mastered
                              ? 'bg-[#0b1221] border-emerald-500/35'
                              : 'bg-[#0b1221] border-slate-800'
                        }`}
                      >
                        <div className="p-3.5 sm:p-4 flex flex-wrap items-start justify-between gap-3">
                          <button
                            type="button"
                            aria-expanded={isLessonExpanded}
                            aria-controls={`g40-steps-${lesson.code}`}
                            onClick={() =>
                              setExpandedLessonCode(isLessonExpanded ? null : lesson.code)
                            }
                            className="vj-focus flex-1 min-w-[220px] text-left flex items-start gap-3 cursor-pointer"
                          >
                            <div
                              className={`mt-0.5 px-2.5 py-1.5 rounded-xl text-xs font-black tabular-nums shrink-0 ${bbl.className}`}
                            >
                              {lesson.code}
                            </div>
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-sm font-bold text-white">
                                  {lesson.titleTh}
                                </span>
                                {legacy.mastered && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[10px] font-bold tabular-nums">
                                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                                    ผ่านเดิม {legacy.best}%
                                  </span>
                                )}
                                {!legacy.mastered && legacy.hasAttempt && (
                                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-[10px] font-bold tabular-nums">
                                    ทำล่าสุด {legacy.best}%
                                  </span>
                                )}
                                {!cfg.open && (
                                  <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-bold">
                                    ปิดชั่วคราว ({activeGradeMeta.label})
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed">
                                {lesson.zeroJargonHintTh}
                              </p>
                              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                                <span>เน้นสี BBL: {bbl.labelTh}</span>
                                <span>•</span>
                                <span className="font-mono text-[10px] text-slate-500">
                                  เชื่อมรหัสเดิม: {lesson.legacyKbLessonIds.join(', ')}
                                </span>
                              </div>
                            </div>
                          </button>

                          {/* Per-room teacher toggles (local draft) */}
                          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              aria-pressed={cfg.open}
                              onClick={() => updateLessonConfig(lesson, { open: !cfg.open })}
                              className={`vj-focus min-h-9 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition ${
                                cfg.open
                                  ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/25'
                                  : 'bg-[#090e1a] border-slate-700 text-slate-400 hover:text-white'
                              }`}
                            >
                              {cfg.open ? (
                                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>{cfg.open ? 'เปิดสอน' : 'ปิดไว้'}</span>
                            </button>

                            <button
                              type="button"
                              aria-pressed={cfg.onetExtra}
                              onClick={() =>
                                updateLessonConfig(lesson, { onetExtra: !cfg.onetExtra })
                              }
                              className={`vj-focus min-h-9 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition ${
                                cfg.onetExtra
                                  ? 'bg-sky-500/15 border-sky-400/35 text-sky-200 hover:bg-sky-500/25'
                                  : 'bg-[#090e1a] border-slate-700 text-slate-400 hover:text-white'
                              }`}
                            >
                              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>O-NET</span>
                            </button>

                            <button
                              type="button"
                              aria-expanded={isLessonExpanded}
                              aria-label={
                                isLessonExpanded
                                  ? `ซ่อน 5 ขั้นตอนของ ${lesson.code}`
                                  : `เปิดดู 5 ขั้นตอนของ ${lesson.code}`
                              }
                              onClick={() =>
                                setExpandedLessonCode(isLessonExpanded ? null : lesson.code)
                              }
                              className="vj-focus min-h-9 min-w-9 rounded-xl bg-[#090e1a] hover:bg-slate-800 border border-slate-700 text-slate-300 inline-flex items-center justify-center cursor-pointer transition"
                            >
                              {isLessonExpanded ? (
                                <ChevronUp className="w-4 h-4" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="w-4 h-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* 5-Step Classroom Flow Panel */}
                        {isLessonExpanded && (
                          <div
                            id={`g40-steps-${lesson.code}`}
                            className="px-3.5 sm:px-4 pb-4 pt-3 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
                          >
                            {/* Step 1: BBL Teach */}
                            <div className="rounded-xl bg-[#090e1a] border border-slate-800 p-3 flex flex-col justify-between gap-2.5">
                              <div className="space-y-1">
                                <div className="text-[11px] font-bold text-indigo-300">
                                  ขั้นที่ 1 • สอนสี BBL หน้าห้อง
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                  เปิดสไลด์ 16:9 เน้นสี{' '}
                                  <span className="font-bold text-white">{bbl.labelTh}</span>
                                </p>
                              </div>
                              <Link
                                href={lesson.bblTeachHref}
                                className="vj-focus min-h-10 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-indigo-100 text-xs font-bold transition"
                              >
                                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>เปิดกระดานสอน ({lesson.code})</span>
                              </Link>
                            </div>

                            {/* Step 2: Practice + QR Live Poll */}
                            <div className="rounded-xl bg-[#090e1a] border border-slate-800 p-3 flex flex-col justify-between gap-2.5">
                              <div className="space-y-1">
                                <div className="text-[11px] font-bold text-emerald-300">
                                  ขั้นที่ 2 • แบบฝึกหัดในแอป
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed inline-flex items-center gap-1 flex-wrap">
                                  <QrCode className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                                  <span>รองรับโหมดสแกน QR ตอบสดหน้าห้อง</span>
                                </p>
                              </div>
                              <Link
                                href={lesson.practiceHref}
                                className="vj-focus min-h-10 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition"
                              >
                                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>เข้าแบบฝึก ({lesson.legacyKbLessonIds[0]})</span>
                              </Link>
                            </div>

                            {/* Step 3: Optional O-NET Extra */}
                            <div className="rounded-xl bg-[#090e1a] border border-slate-800 p-3 flex flex-col justify-between gap-2.5">
                              <div className="space-y-1">
                                <div className="text-[11px] font-bold text-sky-300">
                                  ขั้นที่ 3 • โจทย์ O-NET เสริม ({activeGradeMeta.label})
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                  {cfg.onetExtra
                                    ? 'เปิดเสริมสำหรับห้องนี้ (รองรับจอติวตอบสด)'
                                    : 'ปิดไว้ชั่วคราวสำหรับห้องนี้ (กดปุ่ม O-NET ด้านบนเพื่อเปิด)'}
                                </p>
                              </div>
                              <Link
                                href={lesson.onetExtraHref}
                                className={`vj-focus min-h-10 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition ${
                                  cfg.onetExtra
                                    ? 'bg-sky-500/20 hover:bg-sky-500/30 border-sky-400/40 text-sky-100'
                                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                                }`}
                              >
                                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{cfg.onetExtra ? 'เปิดสนามติว O-NET' : 'ดูโจทย์ O-NET (ปิดอยู่)'}</span>
                              </Link>
                            </div>

                            {/* Step 4: My Artifact */}
                            <div className="rounded-xl bg-[#090e1a] border border-slate-800 p-3 space-y-2 md:col-span-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <label
                                  htmlFor={`artifact-${lesson.code}`}
                                  className="text-[11px] font-bold text-amber-300 inline-flex items-center gap-1.5"
                                >
                                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>ขั้นที่ 4 • พื้นที่ส่งชิ้นงาน (My Artifact)</span>
                                </label>
                                <span className="text-[10px] text-slate-400">
                                  {savedNoticeCode === lesson.code
                                    ? savedNoticeText
                                    : hydrated
                                      ? syncBadge === 'db'
                                        ? 'ซิงก์อัตโนมัติกับฐานข้อมูล'
                                        : 'บันทึกอัตโนมัติบนเครื่อง'
                                      : ''}
                                </span>
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed">
                                โจทย์: {lesson.artifactPromptTh}
                              </p>
                              <textarea
                                id={`artifact-${lesson.code}`}
                                rows={2}
                                value={artifactValue}
                                onChange={(e) => saveArtifactDraft(lesson.code, e.target.value)}
                                placeholder="พิมพ์ประโยคตัวอย่างหรือร่างชิ้นงานของคาบนี้..."
                                className="vj-focus w-full rounded-xl bg-[#070b14] border border-slate-700/80 px-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 leading-relaxed resize-y"
                              />
                            </div>

                            {/* Step 5: Exit Activities */}
                            <div className="rounded-xl bg-[#090e1a] border border-slate-800 p-3 flex flex-col justify-between gap-2">
                              <div className="text-[11px] font-bold text-rose-300">
                                ขั้นที่ 5 • สรุปท้ายคาบ (ครูเปิดขึ้นจอ)
                              </div>
                              <div className="flex flex-col gap-1.5">
                                <Link
                                  href={lesson.exitActivities.exitTicketHref}
                                  className="vj-focus min-h-9 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-amber-100 text-xs font-bold transition"
                                >
                                  <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Exit Ticket (ตอบสด QR)</span>
                                </Link>
                                <div className="grid grid-cols-2 gap-1.5">
                                  <Link
                                    href={lesson.exitActivities.bombPassHref}
                                    className="vj-focus min-h-9 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-rose-100 text-[11px] font-bold transition"
                                  >
                                    <Bomb className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>Bomb Pass</span>
                                  </Link>
                                  <Link
                                    href={lesson.exitActivities.bossRaidHref}
                                    className="vj-focus min-h-9 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-400/35 text-purple-100 text-[11px] font-bold transition"
                                  >
                                    <Swords className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>Boss Raid</span>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Footer note linking ADV-01–ADV-03 to lazy-loaded Advanced Tab */}
      <section className="vj-surface-elevated rounded-3xl p-5 border border-indigo-500/30 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="vj-heading text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-300" aria-hidden="true" />
              <span>เนื้อหาขั้นสูง (แยกโหลดแบบ Lazy Loading เพื่อความเร็วบนมือถือ)</span>
            </h3>
            <p className="text-xs text-slate-300">
              Subjunctives, Inversion และ C1/C2 ทั้งหมดยังอยู่ครบในแท็บ &ldquo;การเรียนขั้นสูง (C1/C2)&rdquo;
            </p>
          </div>
          {onOpenAdvanced ? (
            <button
              type="button"
              onClick={onOpenAdvanced}
              className="vj-focus min-h-10 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <Shield className="w-4 h-4" aria-hidden="true" />
              <span>ไปแท็บการเรียนขั้นสูง</span>
            </button>
          ) : (
            <Link
              href="/grammar?tab=advanced"
              className="vj-focus min-h-10 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
            >
              <Shield className="w-4 h-4" aria-hidden="true" />
              <span>ไปแท็บการเรียนขั้นสูง</span>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {ADVANCED_CURRICULUM_UNITS.map((unit) => (
            <div
              key={unit.code}
              className="rounded-2xl bg-[#090e1a] border border-slate-800 p-3 space-y-1"
            >
              <div className="text-xs font-bold text-indigo-200">{unit.titleTh}</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{unit.summaryTh}</p>
              <div className="text-[10px] font-mono text-slate-500">
                รหัสโมดูล: {unit.legacyModuleIds.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
