'use client';

import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { LISTENING_UNITS } from '@/data/skills/listeningUnits';
import type { CefrBand } from '@/data/grammar/types';
import {
  cancelAudio,
  speakDialogueSequence,
  type EnglishAccent,
} from '@/utils/audio';
import {
  CEFR_BAND_ORDER,
  loadSkillRecords,
  saveSkillCompletion,
} from '@/lib/skills/cefrProgress';

const CHOICE_LABELS = ['A', 'B', 'C', 'D'] as const;
const emptySubscribe = () => () => {};

export default function ListeningLabPage() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [selectedBand, setSelectedBand] = useState<'ALL' | CefrBand>('ALL');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(LISTENING_UNITS[0].id);
  const [rate, setRate] = useState<number>(LISTENING_UNITS[0].recommendedRate);
  const [accent, setAccent] = useState<EnglishAccent>('en-US');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [showThTranslation, setShowThTranslation] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [sessionCompletedIds, setSessionCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    return () => cancelAudio();
  }, []);

  const completedIds = useMemo(() => {
    const ids = new Set<string>(sessionCompletedIds);
    if (isClient) {
      for (const r of loadSkillRecords()) {
        if (r.skill === 'listening') ids.add(r.itemId);
      }
    }
    return ids;
  }, [isClient, sessionCompletedIds]);

  const filteredUnits = useMemo(() => {
    if (selectedBand === 'ALL') return LISTENING_UNITS;
    return LISTENING_UNITS.filter((u) => u.cefrBand === selectedBand);
  }, [selectedBand]);

  const currentUnit = useMemo(() => {
    return (
      filteredUnits.find((u) => u.id === selectedUnitId) ??
      filteredUnits[0] ??
      LISTENING_UNITS[0]
    );
  }, [filteredUnits, selectedUnitId]);

  const handleSelectUnit = (unitId: string) => {
    cancelAudio();
    setIsPlaying(false);
    setActiveLineIdx(-1);
    setSelectedUnitId(unitId);
    const next = LISTENING_UNITS.find((u) => u.id === unitId);
    if (next) setRate(next.recommendedRate);
    setShowTranscript(false);
    setShowThTranslation(false);
    setAnswers({});
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      cancelAudio();
      setIsPlaying(false);
      setActiveLineIdx(-1);
      return;
    }
    setIsPlaying(true);
    speakDialogueSequence(currentUnit.dialogue, {
      rate,
      accent,
      onLineChange: (idx) => setActiveLineIdx(idx),
      onComplete: () => {
        setIsPlaying(false);
        setActiveLineIdx(-1);
      },
    });
  };

  const handleAnswer = (qId: string, choiceIdx: number) => {
    if (answers[qId] !== undefined) return;
    const nextAnswers = { ...answers, [qId]: choiceIdx };
    setAnswers(nextAnswers);

    if (Object.keys(nextAnswers).length === currentUnit.questions.length) {
      const correctCount = currentUnit.questions.filter(
        (q) => nextAnswers[q.id] === q.correctIndex,
      ).length;
      const pct = Math.round((correctCount / currentUnit.questions.length) * 100);
      saveSkillCompletion({
        skill: 'listening',
        itemId: currentUnit.id,
        cefrBand: currentUnit.cefrBand,
        scorePercent: pct,
      });
      setSessionCompletedIds((prev) =>
        prev.includes(currentUnit.id) ? prev : [...prev, currentUnit.id],
      );
    }
  };

  const answeredAll =
    Object.keys(answers).length === currentUnit.questions.length;
  const correctTotal = currentUnit.questions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300"
            >
              <ArrowLeft className="w-4 h-4" />
              หน้าแรก
            </Link>
            <div className="flex items-center gap-2">
              <Headphones className="w-5 h-5 text-sky-400" />
              <h1 className="text-base sm:text-lg font-black text-white">
                Listening Lab (Pre-A1 → B2)
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(['ALL', ...CEFR_BAND_ORDER] as const).map((band) => (
              <button
                key={band}
                type="button"
                onClick={() => {
                  setSelectedBand(band);
                  const first =
                    band === 'ALL'
                      ? LISTENING_UNITS[0]
                      : LISTENING_UNITS.find((u) => u.cefrBand === band);
                  if (first) handleSelectUnit(first.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  selectedBand === band
                    ? 'bg-sky-400 text-slate-950 border-sky-300'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                {band === 'ALL' ? 'ทุก CEFR (10)' : band}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar: Unit Picker */}
        <aside className="lg:col-span-4 space-y-2.5">
          <div className="text-xs font-black uppercase tracking-wider text-slate-400 px-1">
            เลือกบทฝึกฟัง ({filteredUnits.length} ชุด)
          </div>
          <div className="space-y-2">
            {filteredUnits.map((unit) => {
              const active = unit.id === currentUnit.id;
              const done = completedIds.has(unit.id);
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => handleSelectUnit(unit.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-sky-500/15 border-sky-400/60 shadow-lg'
                      : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-sky-400/20 text-sky-300 text-[10px] font-black">
                      {unit.cefrBand} • {unit.thaiStandards.join(', ')}
                    </span>
                    {done && (
                      <span className="text-[11px] font-black text-emerald-400">
                        ✓ ฝึกแล้ว
                      </span>
                    )}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                    {unit.title}
                  </div>
                  <div className="text-[11px] text-slate-400 line-clamp-2">
                    {unit.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Listening Studio */}
        <section className="lg:col-span-8 space-y-5">
          {/* Audio Player Card */}
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 border border-slate-800 p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-sky-400 text-slate-950 text-xs font-black">
                    CEFR {currentUnit.cefrBand}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-amber-300 text-xs font-bold">
                    มาตรฐาน {currentUnit.thaiStandards.join(' • ')}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">
                    {currentUnit.topic}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  {currentUnit.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">{currentUnit.subtitle}</p>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleTogglePlay}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-sm transition cursor-pointer shadow-lg ${
                  isPlaying
                    ? 'bg-rose-500 hover:bg-rose-400 text-white'
                    : 'bg-sky-400 hover:bg-sky-300 text-slate-950'
                }`}
              >
                {isPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'หยุดเสียง' : '▶ เล่นบทสนทนา / เสียงบรรยาย'}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
                  {[
                    { val: 0.75, label: 'ช้า 0.75x' },
                    { val: 0.92, label: 'ปกติ 0.92x' },
                    { val: 1.1, label: 'เร็ว 1.1x' },
                  ].map((s) => (
                    <button
                      key={s.val}
                      type="button"
                      onClick={() => setRate(s.val)}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                        Math.abs(rate - s.val) < 0.08
                          ? 'bg-amber-400 text-slate-950'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
                  {(['en-US', 'en-GB'] as EnglishAccent[]).map((acc) => (
                    <button
                      key={acc}
                      type="button"
                      onClick={() => setAccent(acc)}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                        accent === acc
                          ? 'bg-emerald-400 text-slate-950'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {acc === 'en-US' ? '🇺🇸 US' : '🇬🇧 UK'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* L1 Tip & Transcript Toggle */}
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-xs sm:text-sm text-amber-100 space-y-1">
              <div className="font-black text-amber-300">
                🇹🇭 กลยุทธ์การฟังสำหรับนักเรียนไทย (L1 Tip):
              </div>
              <p>{currentUnit.l1ListeningTipTh}</p>
              <p className="text-xs text-rose-200">
                ⚠️ จุดหลอก (Distractor): {currentUnit.distractorNoteTh}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 cursor-pointer"
              >
                {showTranscript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showTranscript ? 'ซ่อนบทพูด (Transcript)' : 'เปิดดูบทพูด (Transcript)'}
              </button>
              {showTranscript && (
                <button
                  type="button"
                  onClick={() => setShowThTranslation((v) => !v)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-300 border border-slate-700 cursor-pointer"
                >
                  {showThTranslation ? 'ซ่อนคำแปลไทย' : '🇹🇭 แสดงคำแปลไทย'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-400 border border-slate-800 cursor-pointer ml-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                ทำใหม่
              </button>
            </div>

            {showTranscript && (
              <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 space-y-3">
                <div className="space-y-2">
                  {currentUnit.dialogue.map((line, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-xs sm:text-sm transition ${
                        activeLineIdx === idx
                          ? 'bg-sky-500/20 border-sky-400 text-white'
                          : 'bg-slate-900/70 border-slate-800 text-slate-200'
                      }`}
                    >
                      <span className="font-black text-sky-300 mr-2">{line.speaker}:</span>
                      <span>{line.text}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-1.5">
                  <span className="text-[11px] font-black text-emerald-300 mr-1">
                    🔊 จุดเชื่อมเสียง/โฟนิกส์:
                  </span>
                  {currentUnit.connectedSpeechHighlights.map((h, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-200 border border-emerald-500/30 text-[11px] font-semibold"
                    >
                      {h}
                    </span>
                  ))}
                </div>
                {showThTranslation && (
                  <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-400/25 text-xs sm:text-sm text-amber-100">
                    🇹🇭 {currentUnit.transcriptTh}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Comprehension Questions */}
          <div className="space-y-4">
            {currentUnit.questions.map((q, qIdx) => {
              const picked = answers[q.id];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-black">
                      ข้อที่ {qIdx + 1} • {q.skillFocus}
                    </span>
                    <Volume2 className="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-white">{q.prompt}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{q.promptTh}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.choices.map((c, idx) => {
                      let cls =
                        'bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-100';
                      if (isAnswered && idx === q.correctIndex) {
                        cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                      } else if (isAnswered && picked === idx && idx !== q.correctIndex) {
                        cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleAnswer(q.id, idx)}
                          className={`p-3.5 rounded-2xl border text-left flex items-start gap-2.5 transition cursor-pointer ${cls}`}
                        >
                          <span className="w-6 h-6 rounded-lg bg-slate-950 border border-slate-700 text-xs font-black flex items-center justify-center shrink-0">
                            {CHOICE_LABELS[idx]}
                          </span>
                          <span className="text-sm font-bold">{c}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`p-3.5 rounded-2xl border text-xs sm:text-sm space-y-1 ${
                        isCorrect
                          ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                          : 'bg-rose-950/40 border-rose-500/40 text-rose-100'
                      }`}
                    >
                      <div className="font-black flex items-center gap-1.5">
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400" />
                        )}
                        {isCorrect
                          ? 'ถูกต้อง!'
                          : `เฉลยคือข้อ ${CHOICE_LABELS[q.correctIndex]}`}
                      </div>
                      <p className="text-slate-200">{q.explanationTh}</p>
                      <p className="text-amber-300 font-semibold">💡 {q.l1TipTh}</p>
                    </div>
                  )}
                </div>
              );
            })}

            {answeredAll && (
              <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/40 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm font-black text-emerald-200">
                  🎉 จบชุดฝึกฟัง {currentUnit.cefrBand}: ได้ {correctTotal}/{currentUnit.questions.length} ข้อ (บันทึกความก้าวหน้าแล้ว)
                </div>
                <Link
                  href="/challenge/speaking"
                  className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-black"
                >
                  ไปฝึกพูดต่อ (Speaking Lab) →
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
