'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Eye,
  EyeOff,
  Play,
  Search,
  Shuffle,
  Square,
  Volume2,
} from 'lucide-react';
import rawVerbWords from '@/data/verb-master-words.json';
import {
  cancelAudio,
  speakDialogueSequence,
  speakWithOptions,
  type EnglishAccent,
} from '@/utils/audio';

export interface IrregularVerbRow {
  order_no: number;
  base_form: string;
  pronunciation_base: string;
  past_simple: string;
  pronunciation_past: string;
  past_participle: string;
  pronunciation_participle: string;
  meaning_th: string;
  difficulty_rank: number;
  category: string;
}

const VERB_WORDS = rawVerbWords as IrregularVerbRow[];

function cleanSpokenVerb(raw: string): string {
  return raw.replace(/\//g, ' or ').trim();
}

interface IrregularVerbWarmupStageProps {
  onStartTimer?: (seconds: number) => void;
  onProceedNext?: () => void;
  nextLabel?: string;
}

export default function IrregularVerbWarmupStage({
  onStartTimer,
  onProceedNext,
  nextLabel = 'เริ่มขั้น Warm-up ของบทเรียน →',
}: IrregularVerbWarmupStageProps) {
  const [setSize, setSetSize] = useState<5 | 10>(5);
  const [setIndex, setSetIndex] = useState<number>(0);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [searchText, setSearchText] = useState<string>('');
  const [customRandomIds, setCustomRandomIds] = useState<number[] | null>(null);
  const [accent, setAccent] = useState<EnglishAccent>('en-US');
  const [rate, setRate] = useState<number>(0.85);
  const [hideV2, setHideV2] = useState<boolean>(false);
  const [hideV3, setHideV3] = useState<boolean>(false);
  const [hideMeaning, setHideMeaning] = useState<boolean>(false);
  const [showPhonetics, setShowPhonetics] = useState<boolean>(true);
  const [revealedCells, setRevealedCells] = useState<Record<string, boolean>>({});
  const [isChantingAll, setIsChantingAll] = useState<boolean>(false);
  const [activeChantRow, setActiveChantRow] = useState<number>(-1);

  useEffect(() => {
    return () => cancelAudio();
  }, []);

  const filteredPool = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return VERB_WORDS.filter((w) => {
      if (difficultyFilter !== 'all' && w.difficulty_rank !== difficultyFilter) {
        return false;
      }
      if (!q) return true;
      return (
        w.base_form.toLowerCase().includes(q) ||
        w.past_simple.toLowerCase().includes(q) ||
        w.past_participle.toLowerCase().includes(q) ||
        w.meaning_th.toLowerCase().includes(q)
      );
    });
  }, [difficultyFilter, searchText]);

  const totalSets = Math.max(1, Math.ceil(filteredPool.length / setSize));
  const safeSetIndex = Math.min(setIndex, totalSets - 1);

  const displayedVerbs = useMemo(() => {
    if (customRandomIds) {
      const idSet = new Set(customRandomIds);
      return VERB_WORDS.filter((w) => idSet.has(w.order_no));
    }
    const start = safeSetIndex * setSize;
    return filteredPool.slice(start, start + setSize);
  }, [customRandomIds, filteredPool, safeSetIndex, setSize]);

  const stopChant = () => {
    cancelAudio();
    setIsChantingAll(false);
    setActiveChantRow(-1);
  };

  const handleRandomize = () => {
    stopChant();
    const source = filteredPool.length > 0 ? filteredPool : VERB_WORDS;
    const poolCopy = [...source];
    for (let i = poolCopy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [poolCopy[i], poolCopy[j]] = [poolCopy[j], poolCopy[i]];
    }
    setCustomRandomIds(poolCopy.slice(0, setSize).map((w) => w.order_no));
    setRevealedCells({});
  };

  const handleSelectSet = (idx: number) => {
    stopChant();
    setCustomRandomIds(null);
    setSetIndex(idx);
    setRevealedCells({});
  };

  const handleSpeakRow = (row: IrregularVerbRow) => {
    stopChant();
    const spoken = `${cleanSpokenVerb(row.base_form)}, ${cleanSpokenVerb(row.past_simple)}, ${cleanSpokenVerb(row.past_participle)}`;
    speakWithOptions(spoken, { accent, rate });
  };

  const handleToggleChantAll = () => {
    if (isChantingAll) {
      stopChant();
      return;
    }
    if (displayedVerbs.length === 0) return;
    setIsChantingAll(true);
    speakDialogueSequence(
      displayedVerbs.map((row) => ({
        speaker: `Verb ${row.order_no}`,
        text: `${cleanSpokenVerb(row.base_form)}, ${cleanSpokenVerb(row.past_simple)}, ${cleanSpokenVerb(row.past_participle)}`,
        accent,
      })),
      {
        accent,
        rate,
        onLineChange: (idx) => setActiveChantRow(idx),
        onComplete: () => {
          setIsChantingAll(false);
          setActiveChantRow(-1);
        },
      },
    );
  };

  const toggleCell = (key: string) => {
    setRevealedCells((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const applyQuizPreset = () => {
    setHideV2(true);
    setHideV3(true);
    setHideMeaning(false);
    setRevealedCells({});
  };

  const revealEverything = () => {
    setHideV2(false);
    setHideV3(false);
    setHideMeaning(false);
    setRevealedCells({});
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-950/70 via-slate-900 to-rose-950/50 border border-amber-400/35 p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-xs font-black">
              🔥 ขั้นที่ 0: ท่องกริยา 3 ช่องเปิดคาบ (3–5 นาที) • คลังทั้งหมด {VERB_WORDS.length} คำ
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2">
              Daily Irregular Verbs Chant &amp; Recall Drill
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              ให้นักเรียนออกเสียงพร้อมกันเป็นจังหวะ V1 → V2 → V3 จากนั้นกด{' '}
              <strong className="text-amber-300">“โหมดปิดช่องทาย”</strong> เพื่อสุ่มเรียกนักเรียนตอบก่อนเข้าสู่บทเรียน
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onStartTimer && (
              <button
                type="button"
                onClick={() => onStartTimer(180)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-extrabold cursor-pointer"
              >
                <Clock className="w-4 h-4" />
                จับเวลา 3 นาที
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleChantAll}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer ${
                isChantingAll
                  ? 'bg-rose-500 text-white'
                  : 'bg-emerald-400 hover:bg-emerald-300 text-slate-950'
              }`}
            >
              {isChantingAll ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isChantingAll ? 'หยุดอ่านนำ' : 'อ่านนำทั้งชุด'}
            </button>
            {onProceedNext && (
              <button
                type="button"
                onClick={() => {
                  stopChant();
                  onProceedNext();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer shadow"
              >
                {nextLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Controls Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="เลือกชุดกริยา 3 ช่อง"
              value={customRandomIds ? -1 : safeSetIndex}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val >= 0) handleSelectSet(val);
              }}
              className="bg-slate-950 border border-slate-700 text-amber-200 text-xs font-bold rounded-xl px-3 py-2 cursor-pointer"
            >
              {customRandomIds && <option value={-1}>🎲 ชุดสุ่มประจำคาบ ({displayedVerbs.length} คำ)</option>}
              {Array.from({ length: totalSets }).map((_, idx) => (
                <option key={idx} value={idx}>
                  ชุดที่ {idx + 1} (คำที่ {idx * setSize + 1}–{Math.min((idx + 1) * setSize, filteredPool.length)})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                stopChant();
                setCustomRandomIds(null);
                setSetSize(setSize === 5 ? 10 : 5);
                setSetIndex(0);
              }}
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
            >
              ชุดละ {setSize} คำ
            </button>

            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-xs font-extrabold cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              สุ่ม {setSize} คำ
            </button>

            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              {(
                [
                  { key: 'all', label: 'ทุกระดับ' },
                  { key: 1, label: 'พื้นฐาน' },
                  { key: 2, label: 'กลาง' },
                  { key: 3, label: 'ท้าทาย' },
                ] as const
              ).map((lvl) => (
                <button
                  key={String(lvl.key)}
                  type="button"
                  onClick={() => {
                    stopChant();
                    setCustomRandomIds(null);
                    setDifficultyFilter(lvl.key);
                    setSetIndex(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    difficultyFilter === lvl.key
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => {
                  setCustomRandomIds(null);
                  setSearchText(e.target.value);
                  setSetIndex(0);
                }}
                placeholder="ค้นหากริยา..."
                className="pl-8 pr-3 py-1.5 w-36 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder:text-slate-500"
              />
            </div>

            <button
              type="button"
              onClick={() => setAccent(accent === 'en-US' ? 'en-GB' : 'en-US')}
              className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
            >
              {accent === 'en-US' ? '🇺🇸 US' : '🇬🇧 UK'}
            </button>
            <button
              type="button"
              onClick={() => setRate(rate === 0.72 ? 0.9 : 0.72)}
              className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
            >
              {rate === 0.72 ? '0.72x ช้าชัด' : '0.9x ปกติ'}
            </button>
          </div>
        </div>

        {/* Hide/Reveal Quiz Controls */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button
            type="button"
            onClick={applyQuizPreset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 text-xs font-extrabold cursor-pointer"
          >
            <EyeOff className="w-3.5 h-3.5" />
            โหมดปิดช่องทาย (ปิด V2 &amp; V3)
          </button>
          <button
            type="button"
            onClick={revealEverything}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-extrabold cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            เปิดเฉลยทั้งหมด
          </button>
          <button
            type="button"
            onClick={() => setHideV2((v) => !v)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              hideV2
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            {hideV2 ? '🔒 ซ่อน V2 อยู่' : 'ซ่อน V2'}
          </button>
          <button
            type="button"
            onClick={() => setHideV3((v) => !v)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              hideV3
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            {hideV3 ? '🔒 ซ่อน V3 อยู่' : 'ซ่อน V3'}
          </button>
          <button
            type="button"
            onClick={() => setHideMeaning((v) => !v)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              hideMeaning
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            {hideMeaning ? '🔒 ซ่อนคำแปลอยู่' : 'ซ่อนคำแปล'}
          </button>
          <button
            type="button"
            onClick={() => setShowPhonetics((v) => !v)}
            className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700 cursor-pointer"
          >
            {showPhonetics ? 'ซ่อนคำอ่านไทย' : 'แสดงคำอ่านไทย'}
          </button>
        </div>
      </div>

      {/* Big Projector Table */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 overflow-x-auto shadow-2xl">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
              <th className="py-3.5 px-4 w-14 text-center">#</th>
              <th className="py-3.5 px-4 text-sky-300">V.1 (Base Form)</th>
              <th className="py-3.5 px-4 text-amber-300">V.2 (Past Simple)</th>
              <th className="py-3.5 px-4 text-emerald-300">V.3 (Past Participle)</th>
              <th className="py-3.5 px-4 text-violet-300">ความหมายภาษาไทย</th>
              <th className="py-3.5 px-4 w-24 text-center">ฟังเสียง</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {displayedVerbs.map((row, idx) => {
              const v2Hidden = hideV2 && !revealedCells[`${row.order_no}-v2`];
              const v3Hidden = hideV3 && !revealedCells[`${row.order_no}-v3`];
              const thHidden = hideMeaning && !revealedCells[`${row.order_no}-th`];
              const isActive = activeChantRow === idx;

              return (
                <tr
                  key={row.order_no}
                  className={`transition ${
                    isActive
                      ? 'bg-emerald-500/20 ring-1 ring-inset ring-emerald-400/50'
                      : 'hover:bg-slate-800/40'
                  }`}
                >
                  <td className="py-4 px-4 text-center font-black text-slate-400 text-sm">
                    {row.order_no}
                  </td>

                  <td className="py-4 px-4">
                    <div className="text-xl sm:text-2xl font-black text-sky-200">{row.base_form}</div>
                    {showPhonetics && (
                      <div className="text-xs text-slate-400 mt-0.5">({row.pronunciation_base})</div>
                    )}
                  </td>

                  <td className="py-4 px-4">
                    {v2Hidden ? (
                      <button
                        type="button"
                        onClick={() => toggleCell(`${row.order_no}-v2`)}
                        className="px-4 py-2 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-dashed border-amber-400/50 text-amber-300 text-sm font-black cursor-pointer"
                      >
                        คลิกเปิด V.2
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => hideV2 && toggleCell(`${row.order_no}-v2`)}
                        className="text-left"
                      >
                        <div className="text-xl sm:text-2xl font-black text-amber-200">
                          {row.past_simple}
                        </div>
                        {showPhonetics && (
                          <div className="text-xs text-slate-400 mt-0.5">
                            ({row.pronunciation_past})
                          </div>
                        )}
                      </button>
                    )}
                  </td>

                  <td className="py-4 px-4">
                    {v3Hidden ? (
                      <button
                        type="button"
                        onClick={() => toggleCell(`${row.order_no}-v3`)}
                        className="px-4 py-2 rounded-xl bg-emerald-400/15 hover:bg-emerald-400/25 border border-dashed border-emerald-400/50 text-emerald-300 text-sm font-black cursor-pointer"
                      >
                        คลิกเปิด V.3
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => hideV3 && toggleCell(`${row.order_no}-v3`)}
                        className="text-left"
                      >
                        <div className="text-xl sm:text-2xl font-black text-emerald-200">
                          {row.past_participle}
                        </div>
                        {showPhonetics && (
                          <div className="text-xs text-slate-400 mt-0.5">
                            ({row.pronunciation_participle})
                          </div>
                        )}
                      </button>
                    )}
                  </td>

                  <td className="py-4 px-4">
                    {thHidden ? (
                      <button
                        type="button"
                        onClick={() => toggleCell(`${row.order_no}-th`)}
                        className="px-4 py-2 rounded-xl bg-violet-400/15 hover:bg-violet-400/25 border border-dashed border-violet-400/50 text-violet-300 text-sm font-black cursor-pointer"
                      >
                        คลิกเปิดคำแปล
                      </button>
                    ) : (
                      <span className="text-base sm:text-lg font-bold text-white">
                        {row.meaning_th}
                      </span>
                    )}
                  </td>

                  <td className="py-4 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => handleSpeakRow(row)}
                      className="inline-flex items-center justify-center p-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-200 cursor-pointer"
                      title="ฟังเสียงอ่าน V1 - V2 - V3"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
