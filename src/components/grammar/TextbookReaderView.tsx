'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Lightbulb,
  Play,
  Printer,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ALL_TEACHING_UNITS,
  COMPLETE_TEXTBOOK_CHAPTERS,
  THAI_MASTERY_LADDER,
  getTextbookChapter,
  type GrammarTeachingUnit,
  type TeachingQuestionSlide,
  type TextbookChapterItem,
} from '@/data/grammar/grammarPresentationData';
import { speakWithWebSpeech } from '@/utils/audio';
import SyntaxBreakdownPanel from '@/components/grammar/SyntaxBreakdownPanel';

const BOOK_PROGRESS_KEY = 'vj_complete_textbook_read_v1';
const CHOICE_LABELS = ['A', 'B', 'C', 'D'] as const;

const progressListeners = new Set<() => void>();
let cachedRaw = '';
let cachedChapters: number[] = [];
const EMPTY_CHAPTERS: number[] = [];

function getServerReadChapters(): number[] {
  return EMPTY_CHAPTERS;
}

function getClientReadChapters(): number[] {
  if (typeof window === 'undefined') return EMPTY_CHAPTERS;
  try {
    const raw = window.localStorage.getItem(BOOK_PROGRESS_KEY) ?? '[]';
    if (raw === cachedRaw) return cachedChapters;
    cachedRaw = raw;
    const parsed = JSON.parse(raw);
    cachedChapters = Array.isArray(parsed)
      ? parsed.filter((n): n is number => typeof n === 'number')
      : [];
    return cachedChapters;
  } catch {
    return EMPTY_CHAPTERS;
  }
}

function subscribeReadChapters(cb: () => void): () => void {
  progressListeners.add(cb);
  return () => {
    progressListeners.delete(cb);
  };
}

function toggleChapterRead(chapterNumber: number) {
  if (typeof window === 'undefined') return;
  const curr = getClientReadChapters();
  const exists = curr.includes(chapterNumber);
  const next = exists ? curr.filter((n) => n !== chapterNumber) : [...curr, chapterNumber];
  const serialized = JSON.stringify(next);
  try {
    window.localStorage.setItem(BOOK_PROGRESS_KEY, serialized);
  } catch {
    // ignore storage errors
  }
  cachedRaw = serialized;
  cachedChapters = next;
  progressListeners.forEach((fn) => fn());
}

interface TextbookReaderViewProps {
  initialChapter?: number;
  embedded?: boolean;
  onOpenSlidesForUnit?: (unitNumber: number, stage?: 'concept' | 'practice') => void;
  onOpenBibleTopic?: (sheetId: string) => void;
}

export default function TextbookReaderView({
  initialChapter = 1,
  embedded = false,
  onOpenSlidesForUnit,
  onOpenBibleTopic,
}: TextbookReaderViewProps) {
  const [currentChapterNum, setCurrentChapterNum] = useState<number>(
    Math.min(Math.max(1, initialChapter), COMPLETE_TEXTBOOK_CHAPTERS.length),
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [openParts, setOpenParts] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false,
  });
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExerciseBlock, setShowExerciseBlock] = useState<'practice' | 'exam'>('practice');

  const readChapters = useSyncExternalStore(
    subscribeReadChapters,
    getClientReadChapters,
    getServerReadChapters,
  );
  const readSet = useMemo(() => new Set(readChapters), [readChapters]);

  const unitMap = useMemo(() => {
    const map = new Map<number, GrammarTeachingUnit>();
    for (const u of ALL_TEACHING_UNITS) map.set(u.unitNumber, u);
    return map;
  }, []);

  const currentChapter: TextbookChapterItem = useMemo(
    () => getTextbookChapter(currentChapterNum),
    [currentChapterNum],
  );
  const currentUnit: GrammarTeachingUnit | undefined = unitMap.get(currentChapter.lesson.unitNumber);

  const prevChapter = currentChapterNum > 1 ? getTextbookChapter(currentChapterNum - 1) : null;
  const nextChapter =
    currentChapterNum < COMPLETE_TEXTBOOK_CHAPTERS.length
      ? getTextbookChapter(currentChapterNum + 1)
      : null;

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COMPLETE_TEXTBOOK_CHAPTERS;
    return COMPLETE_TEXTBOOK_CHAPTERS.filter(
      (ch) =>
        ch.lesson.cleanTitle.toLowerCase().includes(q) ||
        ch.lesson.focusSummary.toLowerCase().includes(q) ||
        ch.partTitle.toLowerCase().includes(q) ||
        ch.cefrBand.toLowerCase().includes(q) ||
        String(ch.chapterNumber) === q,
    );
  }, [searchQuery]);

  const goToChapter = (chapterNum: number) => {
    const target = getTextbookChapter(chapterNum);
    setCurrentChapterNum(target.chapterNumber);
    setOpenParts((prev) => ({ ...prev, [target.partNumber]: true }));
    setShowExerciseBlock('practice');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const progressPercent = Math.round(
    (readSet.size / Math.max(1, COMPLETE_TEXTBOOK_CHAPTERS.length)) * 100,
  );

  const renderQuestionCard = (q: TeachingQuestionSlide, idx: number) => {
    const picked = selectedAnswers[q.id];
    const isAnswered = picked !== undefined;
    const isCorrect = picked === q.correctIndex;

    return (
      <div
        key={q.id}
        className={`rounded-2xl border p-4 sm:p-5 space-y-3 transition ${
          isAnswered
            ? isCorrect
              ? 'bg-emerald-950/20 border-emerald-500/45'
              : 'bg-rose-950/20 border-rose-500/45'
            : 'bg-slate-950/80 border-slate-800'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <span className="inline-block text-[11px] font-black text-sky-300 bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 rounded-full">
              ข้อที่ {idx + 1}
            </span>
            <p className="text-sm sm:text-base font-extrabold text-white leading-relaxed">
              {q.prompt}
            </p>
            <p className="text-xs text-slate-400">{q.promptTranslation}</p>
          </div>
          <button
            type="button"
            onClick={() => speakWithWebSpeech(q.prompt.replace(/_{2,}/g, 'blank'))}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-sky-300 border border-slate-700 shrink-0 cursor-pointer"
            title="ฟังเสียงโจทย์"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {q.choices.map((choice, cIdx) => {
            const isRight = cIdx === q.correctIndex;
            const isPicked = picked === cIdx;
            let cls = 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-100';
            if (isAnswered && isRight) {
              cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100 ring-1 ring-emerald-400/50';
            } else if (isAnswered && isPicked && !isRight) {
              cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
            }
            return (
              <button
                key={cIdx}
                type="button"
                onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: cIdx }))}
                className={`text-left p-3 rounded-xl border text-xs sm:text-sm font-bold flex items-start gap-2.5 transition cursor-pointer ${cls}`}
              >
                <span className="w-6 h-6 rounded-lg bg-slate-950 border border-slate-700 flex items-center justify-center text-[11px] font-black shrink-0">
                  {CHOICE_LABELS[cIdx]}
                </span>
                <span className="leading-snug">{choice}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="rounded-xl bg-slate-900/95 border border-slate-800 p-3.5 space-y-2 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 font-black">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">ถูกต้อง! คำตอบคือข้อ {CHOICE_LABELS[q.correctIndex]}</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span className="text-rose-300">ยังไม่ถูก — คำตอบที่ถูกคือข้อ {CHOICE_LABELS[q.correctIndex]}</span>
                </>
              )}
            </div>
            <p className="text-slate-200 leading-relaxed">{q.explanation}</p>
            <div className="text-amber-300 font-semibold">
              🔍 จุดสังเกต: {q.clueText}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={embedded ? 'space-y-5' : 'max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6'}>
      {/* Book Masthead Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/50 to-emerald-950/35 border border-emerald-500/35 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/35 text-emerald-300 text-xs font-black">
            <BookOpen className="w-3.5 h-3.5" />
            หนังสือเรียนภาษาอังกฤษฉบับสมบูรณ์ (7 ภาค • {COMPLETE_TEXTBOOK_CHAPTERS.length} บท • A–Z ถึง CEFR C2)
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white leading-snug">
            อ่านเรียงทีละบทเหมือนหนังสือเรียนจริง ตั้งแต่ตัวอักษร เสียง คำ ประโยค จนพร้อมสอบ CEFR C2
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            ทุกบทเขียนด้วยภาษาไทยเต็มเข้าใจง่าย ไม่มีตัวย่อชวนงง พร้อมเทียบวิธีคิดไทย–อังกฤษ ตัวอย่าง 3 ระดับ วิธีคิดทีละก้าว และแบบฝึกหัดท้ายบทในหน้าเดียว
          </p>
        </div>

        <div className="shrink-0 rounded-2xl bg-slate-950/80 border border-slate-800 p-4 min-w-[220px] space-y-2">
          <div className="flex items-center justify-between text-xs font-black">
            <span className="text-slate-300">ความคืบหน้าการอ่านทั้งเล่ม</span>
            <span className="text-emerald-300">
              {readSet.size}/{COMPLETE_TEXTBOOK_CHAPTERS.length} บท ({progressPercent}%)
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-400 via-emerald-400 to-fuchsia-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="text-[11px] text-slate-400">
            กำลังอ่าน: <strong className="text-white">บทที่ {currentChapter.chapterNumber}</strong> ({currentChapter.cefrBand})
          </div>
        </div>
      </div>

      {/* Main Split Layout: Book Table of Contents (Left) + Continuous Textbook Page (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Mobile Chapter Picker */}
        <div className="lg:hidden space-y-2">
          <label className="block text-xs font-black text-slate-300">
            เลือกบทจากสารบัญหนังสือ ({COMPLETE_TEXTBOOK_CHAPTERS.length} บท):
          </label>
          <select
            aria-label="เลือกบทในหนังสือเรียน"
            value={currentChapterNum}
            onChange={(e) => goToChapter(Number(e.target.value))}
            className="w-full bg-slate-900 border border-emerald-500/40 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white"
          >
            {COMPLETE_TEXTBOOK_CHAPTERS.map((ch) => (
              <option key={ch.chapterNumber} value={ch.chapterNumber}>
                บทที่ {ch.chapterNumber} [{ch.cefrBand}]: {ch.lesson.cleanTitle}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Table of Contents Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 rounded-3xl bg-slate-900/95 border border-slate-800 p-3.5 space-y-3 sticky top-4 max-h-[84vh] overflow-y-auto">
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-black text-emerald-300 uppercase tracking-wider">
                📚 สารบัญทั้งเล่ม
              </span>
              <span className="text-[11px] font-bold text-slate-400">
                {COMPLETE_TEXTBOOK_CHAPTERS.length} บท
              </span>
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาบทเรียน, เรื่อง, CEFR..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          {searchQuery.trim() ? (
            <div className="space-y-1.5">
              {filteredChapters.map((ch) => {
                const active = ch.chapterNumber === currentChapterNum;
                const done = readSet.has(ch.chapterNumber);
                return (
                  <button
                    key={ch.chapterNumber}
                    type="button"
                    onClick={() => goToChapter(ch.chapterNumber)}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition cursor-pointer flex items-start gap-2 ${
                      active
                        ? 'bg-emerald-500/20 border-emerald-400/60 text-white font-black'
                        : 'bg-slate-950/60 border-transparent text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="shrink-0 mt-0.5 text-[11px] font-black text-emerald-300">
                      {done ? '✓' : `${ch.chapterNumber}.`}
                    </span>
                    <span className="line-clamp-2 leading-snug">{ch.lesson.cleanTitle}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {THAI_MASTERY_LADDER.map((part) => {
                const isExpanded = Boolean(openParts[part.stage]);
                const partChapters = COMPLETE_TEXTBOOK_CHAPTERS.filter(
                  (c) => c.partNumber === part.stage,
                );
                const doneInPart = partChapters.filter((c) => readSet.has(c.chapterNumber)).length;
                return (
                  <div
                    key={part.stage}
                    className="rounded-2xl bg-slate-950/70 border border-slate-800/90 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenParts((prev) => ({
                          ...prev,
                          [part.stage]: !prev[part.stage],
                        }))
                      }
                      className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-900 transition cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-black text-emerald-300">
                            ภาคที่ {part.stage}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-black text-sky-300">
                            {part.cefrBand}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            ({doneInPart}/{partChapters.length})
                          </span>
                        </div>
                        <div className="text-xs font-bold text-slate-200 truncate mt-0.5">
                          {part.thaiStageName.replace(/^ภาคที่ \d+:\s*|^ระดับที่ \d+:\s*/, '')}
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="px-2 pb-2 space-y-1 border-t border-slate-800/70 pt-1.5">
                        {partChapters.map((ch) => {
                          const active = ch.chapterNumber === currentChapterNum;
                          const done = readSet.has(ch.chapterNumber);
                          return (
                            <button
                              key={ch.chapterNumber}
                              type="button"
                              onClick={() => goToChapter(ch.chapterNumber)}
                              className={`w-full text-left px-2.5 py-2 rounded-xl border text-xs transition cursor-pointer flex items-start gap-2 ${
                                active
                                  ? 'bg-emerald-400 text-slate-950 border-emerald-300 font-black shadow'
                                  : done
                                    ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-100 hover:bg-slate-800'
                                    : 'bg-transparent border-transparent text-slate-300 hover:bg-slate-800/80'
                              }`}
                            >
                              <span className="shrink-0 font-black">
                                {done ? '✓' : `${ch.chapterNumber}.`}
                              </span>
                              <span className="line-clamp-2 leading-snug">
                                {ch.lesson.cleanTitle}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </aside>

        {/* Continuous Textbook Page Reader */}
        <article className="lg:col-span-8 xl:col-span-9 space-y-6">
          {currentUnit && (
            <>
              {/* Chapter Cover Header */}
              <header className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 sm:p-7 space-y-4 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-400 text-slate-950 text-xs font-black">
                      บทที่ {currentChapter.chapterNumber} / {COMPLETE_TEXTBOOK_CHAPTERS.length}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-black">
                      ภาคที่ {currentChapter.partNumber} • CEFR {currentChapter.cefrBand}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-950 border border-slate-700 text-amber-300 text-[11px] font-bold">
                      📚 เป้าหมายศัพท์: {currentChapter.vocabTarget}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5 text-sky-300" />
                      พิมพ์บทนี้
                    </button>
                    {onOpenSlidesForUnit && (
                      <button
                        type="button"
                        onClick={() => onOpenSlidesForUnit(currentUnit.unitNumber, 'concept')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        เปิดโหมดสไลด์สอนหน้าห้อง
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-400">{currentChapter.partTitle}</div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white leading-snug">
                    บทที่ {currentChapter.chapterNumber}: {currentChapter.lesson.cleanTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {currentUnit.overview}
                  </p>
                </div>

                {/* Thai L1 Fix + Golden Takeaway */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-amber-950/30 border border-amber-500/30 p-4 space-y-1">
                    <div className="text-xs font-black text-amber-300">
                      🇹🇭 จุดแก้ปัญหาเฉพาะคนไทยในบทนี้
                    </div>
                    <p className="text-xs sm:text-sm text-amber-100/95 leading-relaxed">
                      {currentChapter.lesson.thaiL1Focus}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-emerald-950/30 border border-emerald-500/30 p-4 space-y-1">
                    <div className="text-xs font-black text-emerald-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      หัวใจสำคัญที่ต้องจำให้แม่น
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-100/95 leading-relaxed font-semibold">
                      {currentUnit.goldenTrick}
                    </p>
                  </div>
                </div>

                {/* Linked Grammar Bible & 4-Skills Links */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {currentChapter.lesson.grammarBibleIds.map((bId) =>
                    onOpenBibleTopic ? (
                      <button
                        key={bId}
                        type="button"
                        onClick={() => onOpenBibleTopic(bId)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 border border-emerald-400/35 text-xs font-bold cursor-pointer"
                      >
                        📖 เปิดคัมภีร์เสริมบทนี้
                      </button>
                    ) : (
                      <Link
                        key={bId}
                        href={`/challenge/grammar-bible?topic=${encodeURIComponent(bId)}`}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 border border-emerald-400/35 text-xs font-bold"
                      >
                        📖 เปิดคัมภีร์เสริมบทนี้
                      </Link>
                    ),
                  )}
                  {currentChapter.lesson.linkedSkillRoute && currentChapter.lesson.linkedSkillLabel && (
                    <Link
                      href={currentChapter.lesson.linkedSkillRoute}
                      className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border border-sky-400/35 text-xs font-bold"
                    >
                      🎧 {currentChapter.lesson.linkedSkillLabel}
                    </Link>
                  )}
                </div>
              </header>

              {/* Continuous Textbook Sections (All Concept Slides Rendered as Clean Book Sections) */}
              <div className="space-y-6">
                {currentUnit.conceptSlides.map((slide, sIdx) => (
                  <section
                    key={`${currentUnit.id}-book-sec-${sIdx}`}
                    className="rounded-3xl bg-slate-900/90 border border-slate-800 p-5 sm:p-7 space-y-5 shadow-lg"
                  >
                    <div className="border-b border-slate-800 pb-3 flex items-center justify-between gap-2">
                      <h3 className="text-lg sm:text-xl font-black text-white leading-snug">
                        หัวข้อที่ {currentChapter.chapterNumber}.{sIdx + 1} —{' '}
                        {slide.slideTitle.replace(/^\d+\.\s*/, '')}
                      </h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 shrink-0">
                        หน้า {sIdx + 1}/{currentUnit.conceptSlides.length}
                      </span>
                    </div>

                    {/* Key Principle Card */}
                    <div className="rounded-2xl bg-sky-950/40 border border-sky-500/30 p-4 space-y-1.5">
                      <div className="text-[11px] font-black uppercase tracking-wider text-sky-300">
                        📌 หลักการสำคัญ
                      </div>
                      <p className="text-sm sm:text-base font-extrabold text-white whitespace-pre-line leading-relaxed">
                        {slide.keyFormula}
                      </p>
                    </div>

                    {/* Plain-Thai Intro + Thai vs English Contrast */}
                    {(slide.thaiContrastIntro ||
                      (slide.thaiVsEnglishPairs && slide.thaiVsEnglishPairs.length > 0)) && (
                      <div className="rounded-2xl bg-emerald-950/25 border border-emerald-500/30 p-4 sm:p-5 space-y-3.5">
                        <div className="text-xs sm:text-sm font-black text-emerald-300 flex items-center gap-1.5">
                          <Lightbulb className="w-4 h-4" />
                          อธิบายแบบคนไทย (เทียบวิธีคิดภาษาไทย vs ภาษาอังกฤษ)
                        </div>
                        {slide.thaiContrastIntro && (
                          <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                            {slide.thaiContrastIntro}
                          </p>
                        )}
                        {slide.thaiVsEnglishPairs && slide.thaiVsEnglishPairs.length > 0 && (
                          <div className="space-y-2.5">
                            {slide.thaiVsEnglishPairs.map((pair, pIdx) => (
                              <div
                                key={pIdx}
                                className="rounded-xl bg-slate-950/85 border border-slate-800 p-3.5 space-y-2 text-xs sm:text-sm"
                              >
                                <div className="font-black text-amber-300">
                                  จุดต่างที่ {pIdx + 1}: {pair.thaiHabit}
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  <div className="p-2.5 rounded-lg bg-rose-950/35 border border-rose-500/30 text-rose-200 line-through">
                                    ✗ {pair.wrongLiteral}
                                  </div>
                                  <div className="p-2.5 rounded-lg bg-emerald-950/35 border border-emerald-500/35 text-emerald-100 font-bold flex items-start justify-between gap-2">
                                    <span>✓ {pair.correctEnglish}</span>
                                    <button
                                      type="button"
                                      onClick={() => speakWithWebSpeech(pair.correctEnglish)}
                                      className="p-1 rounded bg-emerald-500/20 text-emerald-200 shrink-0 cursor-pointer"
                                      title="ฟังเสียงอ่าน"
                                    >
                                      <Volume2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                                <p className="text-slate-300 leading-relaxed">
                                  <strong className="text-sky-300">เหตุผล:</strong> {pair.explanation}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Visual Syntax Dissector (when available) */}
                    {slide.syntaxBreakdowns && slide.syntaxBreakdowns.length > 0 && (
                      <SyntaxBreakdownPanel examples={slide.syntaxBreakdowns} />
                    )}

                    {/* Detailed Points */}
                    {slide.bulletPoints.length > 0 && (
                      <div className="space-y-2.5">
                        {slide.bulletPoints.map((bp, bIdx) => (
                          <div
                            key={bIdx}
                            className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-sm sm:text-base text-slate-100 leading-relaxed"
                          >
                            <span className="w-6 h-6 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-400/30 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                              {bIdx + 1}
                            </span>
                            <span>{bp}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Signal & Examples Cards */}
                    {slide.signalTable.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {slide.signalTable.map((row, rIdx) => (
                          <div
                            key={rIdx}
                            className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4 space-y-2.5 flex flex-col justify-between"
                          >
                            <div className="space-y-2">
                              {row.categoryBadge && (
                                <span className="inline-block px-2.5 py-0.5 rounded-lg bg-sky-400/20 text-sky-300 border border-sky-400/30 text-xs font-black">
                                  {row.categoryBadge}
                                </span>
                              )}
                              <div className="text-sm font-extrabold text-amber-200 whitespace-pre-line leading-relaxed">
                                {row.signal}
                              </div>
                              <p className="text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                                {row.ruleOrMeaning}
                              </p>
                            </div>
                            <div className="pt-2.5 border-t border-slate-800/80 space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="text-sm font-black text-white leading-snug">
                                    {row.example}
                                  </div>
                                  <div className="text-xs text-amber-200/85 mt-0.5">
                                    {row.exampleTranslation}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakWithWebSpeech(row.example)}
                                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 shrink-0 cursor-pointer"
                                  title="ฟังเสียงอ่าน"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              </div>
                              {row.extraExamples?.map((ex, eIdx) => (
                                <div
                                  key={eIdx}
                                  className="pl-2.5 border-l-2 border-emerald-500/40 flex items-start justify-between gap-2 text-xs"
                                >
                                  <div>
                                    <div className="font-bold text-slate-100">{ex.sentence}</div>
                                    <div className="text-slate-400">{ex.translation}</div>
                                    {ex.note && <div className="text-sky-300 mt-0.5">💡 {ex.note}</div>}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => speakWithWebSpeech(ex.sentence)}
                                    className="p-1.5 rounded bg-slate-800 text-sky-300 shrink-0 cursor-pointer"
                                    title="ฟังเสียงอ่าน"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Graded 3-Level Real-Life Examples */}
                    {slide.gradedExamples && slide.gradedExamples.length > 0 && (
                      <div className="rounded-2xl bg-sky-950/20 border border-sky-500/30 p-4 sm:p-5 space-y-3">
                        <div className="text-xs sm:text-sm font-black text-sky-300">
                          🌟 ตัวอย่างประโยคชีวิตจริง ไล่ระดับง่าย → กลาง → ประยุกต์ ({slide.gradedExamples.length} ประโยค)
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {slide.gradedExamples.map((ex, gIdx) => (
                            <div
                              key={gIdx}
                              className="p-3.5 rounded-xl bg-slate-950/85 border border-slate-800 space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-black text-emerald-300">
                                  {ex.level === 'basic'
                                    ? '🟢 พื้นฐาน'
                                    : ex.level === 'intermediate'
                                      ? '🟡 ระดับกลาง'
                                      : '🔵 ประยุกต์'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => speakWithWebSpeech(ex.sentence)}
                                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 cursor-pointer"
                                  title="ฟังเสียงอ่าน"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="text-sm font-black text-white leading-snug">
                                {ex.sentence}
                              </div>
                              <div className="text-xs text-amber-200/90">{ex.translation}</div>
                              <div className="text-[11px] text-sky-300 pt-1 border-t border-slate-800/80">
                                💡 {ex.note}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step-by-Step Worked Examples */}
                    {slide.workedExamples && slide.workedExamples.length > 0 && (
                      <div className="rounded-2xl bg-violet-950/25 border border-violet-500/35 p-4 sm:p-5 space-y-3">
                        <div className="text-xs sm:text-sm font-black text-violet-200">
                          🧭 ตัวอย่างวิธีคิดทีละก้าว (อ่านตามทีละขั้นก่อนทำแบบฝึกหัด)
                        </div>
                        {slide.workedExamples.map((w, wIdx) => (
                          <div
                            key={wIdx}
                            className="p-4 rounded-xl bg-slate-950/90 border border-violet-500/25 space-y-2 text-xs sm:text-sm"
                          >
                            <div className="font-black text-violet-300">{w.title}</div>
                            <div className="font-bold text-amber-200">{w.thaiPrompt}</div>
                            <ol className="space-y-1.5 text-slate-200 leading-relaxed">
                              {w.steps.map((st, idx) => (
                                <li key={idx}>• {st}</li>
                              ))}
                            </ol>
                            <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/35 font-black text-emerald-200">
                              ✅ คำตอบ: {w.finalAnswer}
                            </div>
                            <div className="text-sky-300 font-semibold">🎯 สรุป: {w.takeaway}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Spot Differences */}
                    {slide.spotDifferences && slide.spotDifferences.length > 0 && (
                      <div className="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-2.5">
                        <div className="text-xs font-black text-amber-300">
                          🔎 เทียบประโยคที่ถูก (✓) กับประโยคที่ผิด (✗)
                        </div>
                        {slide.spotDifferences.map((d, dIdx) => (
                          <div key={dIdx} className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm">
                            <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-100 font-bold">
                              ✓ {d.correct}
                            </div>
                            <div className="p-2.5 rounded-lg bg-rose-950/30 border border-rose-500/30 text-rose-200 line-through">
                              ✗ {d.wrong}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Common Trap */}
                    <div className="rounded-2xl bg-rose-950/20 border border-rose-500/35 p-4 space-y-1 text-xs sm:text-sm">
                      <div className="font-black text-rose-300 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" />
                        ข้อควรระวังประจำหัวข้อนี้
                      </div>
                      <p className="text-slate-200">
                        <strong className="text-rose-200">จุดที่มักพลาด:</strong> {slide.commonTrap.trap}
                      </p>
                      <p className="text-emerald-200">
                        <strong className="text-emerald-300">วิธีแก้ให้ถูก:</strong> {slide.commonTrap.howToFix}
                      </p>
                    </div>
                  </section>
                ))}
              </div>

              {/* End-of-Chapter Exercises (แบบฝึกหัดท้ายบทในหน้าหนังสือเดียว) */}
              <section className="rounded-3xl bg-slate-900/95 border border-emerald-500/35 p-5 sm:p-7 space-y-4 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      ✍️ แบบฝึกหัดท้ายบทที่ {currentChapter.chapterNumber}
                    </h3>
                    <p className="text-xs text-slate-400">
                      ลองทำโจทย์เพื่อวัดความเข้าใจก่อนพลิกไปบทถัดไป กดเลือกคำตอบเพื่อดูเฉลยและเหตุผลทันที
                    </p>
                  </div>
                  <div className="inline-flex gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setShowExerciseBlock('practice')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer ${
                        showExerciseBlock === 'practice'
                          ? 'bg-emerald-400 text-slate-950'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      ฝึกซ้อมมือ ({currentUnit.practiceQuestions.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowExerciseBlock('exam')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer ${
                        showExerciseBlock === 'exam'
                          ? 'bg-amber-400 text-slate-950'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      ประยุกต์ &amp; ข้อสอบ ({currentUnit.realOnetQuestions.length})
                    </button>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {(showExerciseBlock === 'practice'
                    ? currentUnit.practiceQuestions
                    : currentUnit.realOnetQuestions
                  ).map((q, idx) => renderQuestionCard(q, idx))}
                </div>
              </section>

              {/* Textbook Page-Turning Footer */}
              <footer className="rounded-3xl bg-slate-900/95 border border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                {prevChapter ? (
                  <button
                    type="button"
                    onClick={() => goToChapter(prevChapter.chapterNumber)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>บทที่ {prevChapter.chapterNumber}</span>
                  </button>
                ) : (
                  <span className="text-xs text-slate-500 font-bold">จุดเริ่มต้นของหนังสือ (บทที่ 1)</span>
                )}

                <button
                  type="button"
                  onClick={() => toggleChapterRead(currentChapter.chapterNumber)}
                  className={`w-full sm:w-auto px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-black inline-flex items-center justify-center gap-2 transition cursor-pointer ${
                    readSet.has(currentChapter.chapterNumber)
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-950 border-slate-700 text-slate-200 hover:border-emerald-400/50'
                  }`}
                >
                  {readSet.has(currentChapter.chapterNumber) ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>อ่านจบบทที่ {currentChapter.chapterNumber} แล้ว</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" />
                      <span>ติ๊กบันทึกว่าอ่านจบบทนี้แล้ว</span>
                    </>
                  )}
                </button>

                {nextChapter ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (!readSet.has(currentChapter.chapterNumber)) {
                        toggleChapterRead(currentChapter.chapterNumber);
                      }
                      goToChapter(nextChapter.chapterNumber);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-slate-950 text-xs sm:text-sm font-black inline-flex items-center justify-center gap-2 shadow cursor-pointer"
                  >
                    <span>พลิกไปบทที่ {nextChapter.chapterNumber}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <span className="px-4 py-2 rounded-xl bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-200 text-xs font-black">
                    👑 จบเล่มครบถึงระดับ CEFR C2!
                  </span>
                )}
              </footer>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
