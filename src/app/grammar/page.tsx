'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Filter,
  Gamepad2,
  GraduationCap,
  Layers,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  ADVANCED_MODULES,
  FOUNDATION_MODULES,
  getAllKbLessons,
  searchKbLessons,
} from '@/data/grammar/kb/index';
import type { GrammarCurriculumId, LessonDifficulty } from '@/lib/grammar/types';

interface MasterySummary {
  lesson_id: string;
  best_score_percent: number;
  latest_score_percent: number;
  is_mastered: boolean;
}

export default function GrammarKnowledgeBaseHubPage() {
  const [activeCurriculum, setActiveCurriculum] = useState<GrammarCurriculumId>('foundation');
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<number | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<LessonDifficulty | 'all'>('all');
  const [masteryMap, setMasteryMap] = useState<Record<string, MasterySummary>>({});

  useEffect(() => {
    let active = true;
    fetch('/api/grammar/progress')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.mastery) return;
        const map: Record<string, MasterySummary> = {};
        for (const row of data.mastery as MasterySummary[]) {
          map[row.lesson_id] = row;
        }
        setMasteryMap(map);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const allPublished = useMemo(() => getAllKbLessons(false), []);

  const filteredLessons = useMemo(() => {
    return searchKbLessons({
      curriculum: activeCurriculum,
      grade: gradeFilter === 'all' ? undefined : gradeFilter,
      difficulty: difficultyFilter === 'all' ? undefined : difficultyFilter,
      query: searchQuery,
    });
  }, [activeCurriculum, gradeFilter, difficultyFilter, searchQuery]);

  const modules = activeCurriculum === 'foundation' ? FOUNDATION_MODULES : ADVANCED_MODULES;

  const foundationCount = useMemo(
    () => allPublished.filter((l) => l.curriculum === 'foundation').length,
    [allPublished],
  );
  const advancedCount = useMemo(
    () => allPublished.filter((l) => l.curriculum === 'advanced').length,
    [allPublished],
  );
  const masteredCount = useMemo(
    () => Object.values(masteryMap).filter((m) => m.is_mastered).length,
    [masteryMap],
  );

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>หน้าหลัก</span>
            </Link>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-black text-white flex items-center gap-2 truncate">
                <GraduationCap className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="truncate">VJ English Grammar Knowledge Base</span>
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                หลักสูตรไวยากรณ์อังกฤษ ม.1–ม.6 แบบโครงสร้าง 3 มิติ (Word Class • Phrase • Function)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/grammar/diagnostic"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-xs font-black text-amber-300"
            >
              <Compass className="w-4 h-4" />
              <span className="hidden md:inline">วัดระดับก่อนเรียน</span>
            </Link>
            <Link
              href="/grammar/games"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-xs sm:text-sm font-black transition"
            >
              <Gamepad2 className="w-4 h-4" />
              <span className="hidden sm:inline">8 เกมไวยากรณ์</span>
              <span className="sm:hidden">เกม</span>
            </Link>
            <Link
              href="/challenge/grammar-bible"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-emerald-300"
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden md:inline">คัมภีร์แกรมม่า</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Dual Curriculum Entry Points */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => {
              setActiveCurriculum('foundation');
              setGradeFilter('all');
            }}
            className={`text-left rounded-3xl p-5 sm:p-6 border transition cursor-pointer ${
              activeCurriculum === 'foundation'
                ? 'bg-emerald-950/40 border-emerald-400/70 shadow-lg shadow-emerald-950/30'
                : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-black border border-emerald-500/30">
                Foundation • ม.1–ม.3 (A1–B1)
              </span>
              <span className="text-xs font-bold text-slate-300">
                13 Modules • {foundationCount} บทพร้อมเรียน
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white mt-3">
              หลักสูตรพื้นฐาน (Foundation Grammar)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              ปูฐาน Word Classes, หน้าที่ในประโยค, 7 Sentence Patterns, วลี, ระบบนาม/กริยา, Tenses, Non-finite, Clauses และแนว O-NET
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveCurriculum('advanced');
              setGradeFilter('all');
            }}
            className={`text-left rounded-3xl p-5 sm:p-6 border transition cursor-pointer ${
              activeCurriculum === 'advanced'
                ? 'bg-sky-950/40 border-sky-400/70 shadow-lg shadow-sky-950/30'
                : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-black border border-sky-500/30">
                Advanced • ม.4–ม.6 (B1–C2)
              </span>
              <span className="text-xs font-bold text-slate-300">
                12 Modules • {advancedCount} บทพร้อมเรียน
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white mt-3">
              หลักสูตรขั้นสูง (Advanced Grammar)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              เจาะลึก Syntax, Structural Ambiguity, Modality, Inversion, Subjunctive, Discourse, Academic Writing และแนว TGAT/A-Level
            </p>
          </button>
        </section>

        {/* Progress Banner + Search & Filters */}
        <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-200">
              <Target className="w-4 h-4 text-emerald-400" />
              <span>ความก้าวหน้าของคุณ: ผ่านเกณฑ์ Mastery (≥85%) แล้ว {masteredCount} บทเรียน</span>
            </div>
            <Link
              href="/grammar/diagnostic"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-xs font-black text-amber-300"
            >
              <Compass className="w-4 h-4" />
              <span className="hidden md:inline">วัดระดับก่อนเรียน</span>
            </Link>
            <Link
              href="/grammar/games"
              className="text-xs font-black text-violet-300 hover:text-violet-200 inline-flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>ฝึกทักษะผ่านเกม 8 รูปแบบ →</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาบทเรียน (เช่น Noun, Passive, Inversion, F-M02)..."
                aria-label="ค้นหาบทเรียนไวยากรณ์"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                aria-label="กรองตามระดับชั้น"
                value={gradeFilter}
                onChange={(e) =>
                  setGradeFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white"
              >
                <option value="all">ทุกระดับชั้น</option>
                {activeCurriculum === 'foundation' ? (
                  <>
                    <option value={7}>ม.1 (Grade 7)</option>
                    <option value={8}>ม.2 (Grade 8)</option>
                    <option value={9}>ม.3 (Grade 9)</option>
                  </>
                ) : (
                  <>
                    <option value={10}>ม.4 (Grade 10)</option>
                    <option value={11}>ม.5 (Grade 11)</option>
                    <option value={12}>ม.6 (Grade 12)</option>
                  </>
                )}
              </select>
            </div>

            <select
              aria-label="กรองตามระดับความยาก"
              value={difficultyFilter}
              onChange={(e) =>
                setDifficultyFilter(e.target.value as LessonDifficulty | 'all')
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white"
            >
              <option value="all">ทุกระดับความยาก</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="upper_intermediate">Upper Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </section>

        {/* Filtered Search Results (if searching/filtering) */}
        {(searchQuery.trim() || gradeFilter !== 'all' || difficultyFilter !== 'all') && (
          <section className="space-y-3">
            <h2 className="text-sm font-black text-sky-300">
              ผลการค้นหา ({filteredLessons.length} บทเรียน)
            </h2>
            {filteredLessons.length === 0 ? (
              <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 text-center text-sm text-slate-400">
                ไม่พบบทเรียนที่ตรงกับเงื่อนไข ลองเปลี่ยนคำค้นหาหรือตัวกรอง
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredLessons.map((lesson) => {
                  const m = masteryMap[lesson.id];
                  return (
                    <Link
                      key={lesson.id}
                      href={`/grammar/lesson/${lesson.id}`}
                      className="rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-4 space-y-2 transition"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-emerald-300">{lesson.id}</span>
                        {m?.is_mastered && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" /> {m.best_score_percent}%
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-black text-white">{lesson.title.en}</h3>
                      <p className="text-xs text-slate-300">{lesson.title.th}</p>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Module Cards */}
        <section className="space-y-3">
          <h2 className="text-base font-black text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            <span>
              {activeCurriculum === 'foundation'
                ? 'โมดูลหลักสูตร Foundation (13 Modules)'
                : 'โมดูลหลักสูตร Advanced (12 Modules)'}
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modules.map((mod) => {
              const modLessons = allPublished.filter((l) => l.moduleId === mod.id);
              const masteredInMod = modLessons.filter(
                (l) => masteryMap[l.id]?.is_mastered,
              ).length;

              return (
                <Link
                  key={mod.id}
                  href={`/grammar/${mod.curriculum}/${mod.id}`}
                  className="rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/50 p-5 flex flex-col justify-between gap-4 transition group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-sky-300 text-xs font-black border border-slate-700">
                        {mod.id}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">
                        {mod.cefrRange} • {mod.lessonIds.length} บท
                      </span>
                    </div>
                    <h3 className="text-base font-black text-white group-hover:text-emerald-300 transition">
                      {mod.title.en}
                    </h3>
                    <p className="text-xs font-bold text-emerald-300/90">{mod.title.th}</p>
                    <p className="text-xs text-slate-400 line-clamp-2">{mod.goalTh}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-bold">
                      พร้อมเรียน {modLessons.length}/{mod.lessonIds.length} บท
                    </span>
                    <span className="text-emerald-400 font-black">
                      ผ่าน {masteredInMod}/{mod.lessonIds.length} →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
