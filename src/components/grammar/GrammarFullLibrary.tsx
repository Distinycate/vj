'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Layers, Search } from 'lucide-react';
import {
  ADVANCED_MODULES,
  FOUNDATION_MODULES,
  getAllKbLessons,
  searchKbLessons,
} from '@/data/grammar/kb/index';
import type { GrammarCurriculumId } from '@/lib/grammar/types';

export interface MasterySummary {
  lesson_id: string;
  best_score_percent: number;
  latest_score_percent: number;
  is_mastered: boolean;
}

interface GrammarFullLibraryProps {
  masteryMap: Record<string, MasterySummary>;
  initialCurriculum?: GrammarCurriculumId;
}

export default function GrammarFullLibrary({ masteryMap, initialCurriculum = 'foundation' }: GrammarFullLibraryProps) {
  const [activeCurriculum, setActiveCurriculum] = useState<GrammarCurriculumId>(initialCurriculum);
  const [searchQuery, setSearchQuery] = useState('');

  const allPublished = useMemo(() => getAllKbLessons(false), []);
  const modules = activeCurriculum === 'foundation' ? FOUNDATION_MODULES : ADVANCED_MODULES;

  const filteredLessons = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchKbLessons({
      curriculum: activeCurriculum,
      query: searchQuery,
    });
  }, [activeCurriculum, searchQuery]);

  return (
    <div className="space-y-4 pt-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveCurriculum('foundation')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black border cursor-pointer transition ${
              activeCurriculum === 'foundation'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
            }`}
          >
            Foundation ม.1–3 (13 โมดูล)
          </button>
          <button
            type="button"
            onClick={() => setActiveCurriculum('advanced')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black border cursor-pointer transition ${
              activeCurriculum === 'advanced'
                ? 'bg-sky-500 text-slate-950 border-sky-400'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
            }`}
          >
            Advanced ม.4–6 (12 โมดูล)
          </button>
        </div>

        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาบทเรียนเพิ่มเติม (เช่น Passive, Inversion)..."
            aria-label="ค้นหาในคลังเต็ม 283 บท"
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
          />
        </div>
      </div>

      {searchQuery.trim() && (
        <div className="space-y-2">
          <p className="text-xs font-bold text-sky-300">ผลการค้นหา ({filteredLessons.length} บท)</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredLessons.slice(0, 24).map((lesson) => {
              const m = masteryMap[lesson.id];
              return (
                <Link
                  key={lesson.id}
                  href={`/grammar/lesson/${lesson.id}`}
                  className="rounded-2xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-3.5 space-y-1 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black text-emerald-300">{lesson.id}</span>
                    {m?.is_mastered && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {m.best_score_percent}%
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs sm:text-sm font-black text-white">{lesson.title.th}</h4>
                  <p className="text-[11px] text-slate-400">{lesson.title.en}</p>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {modules.map((mod) => {
          const modLessons = allPublished.filter((l) => l.moduleId === mod.id);
          const masteredInMod = modLessons.filter((l) => masteryMap[l.id]?.is_mastered).length;
          return (
            <Link
              key={mod.id}
              href={`/grammar/${mod.curriculum}/${mod.id}`}
              className="rounded-2xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/50 p-4 flex flex-col justify-between gap-3 transition"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-slate-800 text-sky-300 text-[11px] font-black">
                    {mod.id}
                  </span>
                  <span className="text-[11px] text-slate-400 font-bold">
                    {mod.cefrRange} • {mod.lessonIds.length} บท
                  </span>
                </div>
                <h4 className="text-sm font-black text-white flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{mod.title.th}</span>
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2">{mod.goalTh}</p>
              </div>
              <div className="text-[11px] text-emerald-400 font-bold">
                ผ่านแล้ว {masteredInMod}/{mod.lessonIds.length} บท →
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
