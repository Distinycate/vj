'use client';

import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { READING_PASSAGES } from '@/data/skills/readingPassages';
import type { CefrBand } from '@/data/grammar/types';
import ClickableWordText from '@/components/admin/ClickableWordText';
import {
  lookupWordLocally,
  translateWordOnline,
  type WordDefinition,
} from '@/data/grammar/dictionaryLookup';
import { cancelAudio, speakWithWebSpeech } from '@/utils/audio';
import {
  CEFR_BAND_ORDER,
  loadSkillRecords,
  saveSkillCompletion,
} from '@/lib/skills/cefrProgress';

const CHOICE_LABELS = ['A', 'B', 'C', 'D'] as const;
const emptySubscribe = () => () => {};

const SYNTAX_ROLE_CLASSES = {
  plain: 'text-slate-100',
  subject: 'bg-sky-500/25 text-sky-200 px-1.5 py-0.5 rounded-md border border-sky-400/40 font-bold',
  verb: 'bg-amber-400/25 text-amber-200 px-1.5 py-0.5 rounded-md border border-amber-400/40 font-black',
  modifier: 'bg-purple-500/20 text-purple-200 px-1.5 py-0.5 rounded-md border border-purple-400/35',
  connector: 'bg-emerald-500/20 text-emerald-200 px-1.5 py-0.5 rounded-md border border-emerald-400/35 font-bold',
} as const;

export default function ReadingStudioPage() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [selectedBand, setSelectedBand] = useState<'ALL' | CefrBand>('ALL');
  const [selectedId, setSelectedId] = useState<string>(READING_PASSAGES[0].id);
  const [showSyntaxMode, setShowSyntaxMode] = useState<boolean>(false);
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [lookup, setLookup] = useState<(WordDefinition & { loading?: boolean }) | null>(null);
  const [sessionCompletedIds, setSessionCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    return () => cancelAudio();
  }, []);

  const completedIds = useMemo(() => {
    const ids = new Set<string>(sessionCompletedIds);
    if (isClient) {
      for (const r of loadSkillRecords()) {
        if (r.skill === 'reading') ids.add(r.itemId);
      }
    }
    return ids;
  }, [isClient, sessionCompletedIds]);

  const filtered = useMemo(() => {
    if (selectedBand === 'ALL') return READING_PASSAGES;
    return READING_PASSAGES.filter((p) => p.cefrBand === selectedBand);
  }, [selectedBand]);

  const current = useMemo(() => {
    return filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? READING_PASSAGES[0];
  }, [filtered, selectedId]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setShowSyntaxMode(false);
    setShowTranslation(false);
    setAnswers({});
    setLookup(null);
  };

  const handleWordClick = async (rawWord: string) => {
    const clean = rawWord.replace(/[^a-zA-Z\s-]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return;
    const local = lookupWordLocally(clean);
    if (local) {
      setLookup({ ...local, loading: false });
      return;
    }
    setLookup({ word: clean, meaning: 'กำลังค้นหาคำแปล...', loading: true });
    const res = await translateWordOnline(clean);
    setLookup({ ...res, loading: false });
  };

  const handleAnswer = (qId: string, idx: number) => {
    if (answers[qId] !== undefined) return;
    const next = { ...answers, [qId]: idx };
    setAnswers(next);

    if (Object.keys(next).length === current.questions.length) {
      const correctCount = current.questions.filter((q) => next[q.id] === q.correctIndex).length;
      const pct = Math.round((correctCount / current.questions.length) * 100);
      saveSkillCompletion({
        skill: 'reading',
        itemId: current.id,
        cefrBand: current.cefrBand,
        scorePercent: pct,
      });
      setSessionCompletedIds((prev) =>
        prev.includes(current.id) ? prev : [...prev, current.id],
      );
    }
  };

  const answeredAll = Object.keys(answers).length === current.questions.length;
  const correctTotal = current.questions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300"
            >
              <ArrowLeft className="w-4 h-4" />
              หน้าแรก
            </Link>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <h1 className="text-base sm:text-lg font-black text-white">
                Graded Reading Studio (Pre-A1 → B2)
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
                      ? READING_PASSAGES[0]
                      : READING_PASSAGES.find((p) => p.cefrBand === band);
                  if (first) handleSelect(first.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  selectedBand === band
                    ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                {band === 'ALL' ? 'ทุก CEFR (10)' : band}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-4 space-y-2.5">
          <div className="text-xs font-black uppercase tracking-wider text-slate-400 px-1">
            คลังบทอ่านไล่ระดับ ({filtered.length} เรื่อง)
          </div>
          <div className="space-y-2">
            {filtered.map((item) => {
              const active = item.id === current.id;
              const done = completedIds.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-emerald-500/15 border-emerald-400/60 shadow-lg'
                      : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-400/20 text-emerald-300 text-[10px] font-black">
                      {item.cefrBand} • {item.thaiStandards.join(', ')}
                    </span>
                    {done && <span className="text-[11px] font-black text-emerald-400">✓ อ่านแล้ว</span>}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-400">{item.genre}</div>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="lg:col-span-8 space-y-5">
          {/* Passage Card */}
          <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-400 text-slate-950 text-xs font-black">
                    CEFR {current.cefrBand}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-amber-300 text-xs font-bold">
                    มาตรฐาน {current.thaiStandards.join(' • ')}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">{current.genre}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white">{current.title}</h2>
                <p className="text-xs sm:text-sm text-slate-300">{current.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => speakWithWebSpeech(current.passageText)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border border-sky-400/30 text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                ฟังบทอ่าน
              </button>
            </div>

            {/* Reading Tools Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSyntaxMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                  showSyntaxMode
                    ? 'bg-purple-400 text-slate-950 border-purple-300'
                    : 'bg-purple-500/15 hover:bg-purple-500/25 text-purple-200 border-purple-400/30'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {showSyntaxMode ? 'ปิดโหมดแยกโครงสร้างประโยค' : '🧩 แยกสีโครงสร้าง (Syntactic Parsing)'}
              </button>
              <button
                type="button"
                onClick={() => setShowTranslation((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-300 border border-slate-700 cursor-pointer"
              >
                {showTranslation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showTranslation ? 'ซ่อนคำแปลไทย' : '🇹🇭 แสดงคำแปลไทย'}
              </button>
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-xs font-bold text-slate-400 border border-slate-800 cursor-pointer ml-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                ทำใหม่
              </button>
            </div>

            {/* Passage Text (Clickable words) */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-4">
              <div className="text-[11px] font-bold text-slate-400">
                💡 แตะคำศัพท์ภาษาอังกฤษใดก็ได้ในบทอ่านเพื่อดูคำแปลทันที
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed whitespace-pre-line font-medium">
                <ClickableWordText text={current.passageText} onWordClick={handleWordClick} />
              </p>

              {current.secondaryPassageText && (
                <div className="pt-4 border-t border-slate-800 space-y-2">
                  <div className="text-xs font-black text-amber-300">
                    📄 {current.secondaryPassageTitle}
                  </div>
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed whitespace-pre-line font-medium">
                    <ClickableWordText
                      text={current.secondaryPassageText}
                      onWordClick={handleWordClick}
                    />
                  </p>
                </div>
              )}

              {/* Instant Dictionary Card */}
              {lookup && (
                <div className="p-3.5 rounded-2xl bg-slate-900 border border-amber-400/40 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-white text-base">{lookup.word}</span>
                      {lookup.pos && (
                        <span className="px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 text-[10px] font-bold">
                          {lookup.pos}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => speakWithWebSpeech(lookup.word)}
                        className="p-1 rounded-lg bg-amber-400/20 text-amber-300 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-sm font-bold text-amber-300">🇹🇭 {lookup.meaning}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLookup(null)}
                    className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Syntactic Parsing Breakdown */}
            {showSyntaxMode && (
              <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-400/35 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-black text-purple-200">
                    🧩 แยกโครงสร้างประโยคหลัก (Syntactic Parsing — แก้การแปลทีละคำ)
                  </span>
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                    <span className={SYNTAX_ROLE_CLASSES.subject}>ประธาน (S)</span>
                    <span className={SYNTAX_ROLE_CLASSES.verb}>กริยาแท้ (V)</span>
                    <span className={SYNTAX_ROLE_CLASSES.modifier}>ส่วนขยาย</span>
                    <span className={SYNTAX_ROLE_CLASSES.connector}>คำเชื่อม</span>
                  </div>
                </div>
                <p className="text-sm sm:text-base leading-loose">
                  {current.syntaxBreakdown.map((seg, i) => (
                    <span key={i} className={SYNTAX_ROLE_CLASSES[seg.role]}>
                      {seg.text}
                    </span>
                  ))}
                </p>
              </div>
            )}

            {showTranslation && (
              <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-400/30 text-xs sm:text-sm text-amber-100 whitespace-pre-line">
                <strong className="text-amber-300">🇹🇭 คำแปลบทอ่าน:</strong> {current.passageTranslationTh}
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-400/30 text-xs sm:text-sm text-sky-100 space-y-1">
              <div>
                <strong className="text-sky-300">🎯 กลยุทธ์การอ่าน:</strong> {current.readingStrategyTh}
              </div>
              <div className="text-xs text-amber-200">
                🇹🇭 ข้อควรระวังสำหรับเด็กไทย: {current.l1ReadingTipTh}
              </div>
            </div>
          </div>

          {/* Reading Comprehension Questions */}
          <div className="space-y-4">
            {current.questions.map((q, qIdx) => {
              const picked = answers[q.id];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 space-y-4"
                >
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-black">
                    ข้อที่ {qIdx + 1} • {q.skillFocus}
                  </span>
                  <div>
                    <p className="text-base font-extrabold text-white">{q.prompt}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{q.promptTh}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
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
                  🎉 จบบทอ่าน {current.cefrBand}: ได้ {correctTotal}/{current.questions.length} ข้อ (บันทึกความก้าวหน้าแล้ว)
                </div>
                <Link
                  href="/challenge/writing"
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black"
                >
                  ไปฝึกเขียนต่อ (Writing Studio) →
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
