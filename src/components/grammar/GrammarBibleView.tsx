'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Printer,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {
  BIBLE_STAGE_FILTERS,
  CHEAT_SHEET_CATEGORIES,
  QUICK_GRAMMAR_CHEAT_SHEETS,
  type BibleMasteryStage,
  type CheatSheetCategory,
  type QuickGrammarCheatSheet,
} from '@/data/grammar/quickGrammarCheatSheets';
import { GRAMMAR_GLOSSARY_ITEMS } from '@/data/grammar/plainThaiFormatter';
import { cancelAudio, speakWithOptions } from '@/utils/audio';

interface GrammarBibleViewProps {
  initialSheetId?: string;
  onGoToUnit?: (unitNumber: number) => void;
  embedded?: boolean;
}

const SECTION_THEMES = {
  blue: {
    border: 'border-sky-500/35',
    headerBg: 'bg-sky-950/60 border-sky-500/30 text-sky-100',
    badge: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
    rowTitle: 'text-sky-300',
  },
  emerald: {
    border: 'border-emerald-500/35',
    headerBg: 'bg-emerald-950/60 border-emerald-500/30 text-emerald-100',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    rowTitle: 'text-emerald-300',
  },
  amber: {
    border: 'border-amber-500/35',
    headerBg: 'bg-amber-950/60 border-amber-500/30 text-amber-100',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    rowTitle: 'text-amber-300',
  },
  purple: {
    border: 'border-violet-500/35',
    headerBg: 'bg-violet-950/60 border-violet-500/30 text-violet-100',
    badge: 'bg-violet-500/20 text-violet-300 border-violet-400/30',
    rowTitle: 'text-violet-300',
  },
  rose: {
    border: 'border-rose-500/35',
    headerBg: 'bg-rose-950/60 border-rose-500/30 text-rose-100',
    badge: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
    rowTitle: 'text-rose-300',
  },
} as const;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function printChapterA4(sheet: QuickGrammarCheatSheet) {
  const win = window.open('', '_blank', 'width=900,height=1100');
  if (!win) return;

  const sectionsHtml = sheet.sections
    .map(
      (sec) => `
      <section class="sec">
        <h2>${escapeHtml(sec.heading)}</h2>
        ${sec.description ? `<p class="desc">${escapeHtml(sec.description)}</p>` : ''}
        ${sec.rows
          .map(
            (r) => `
          <div class="row">
            <div class="row-title">${escapeHtml(r.label)}</div>
            <div class="row-rule">${escapeHtml(r.rule).replace(/\n/g, '<br/>')}</div>
            <div class="row-ex">
              <strong>Example:</strong> ${escapeHtml(r.example)}
              ${r.translation ? `<div class="row-th">${escapeHtml(r.translation)}</div>` : ''}
            </div>
          </div>`
          )
          .join('')}
      </section>`
    )
    .join('');

  const trapsHtml =
    sheet.examTraps.length > 0
      ? `<section class="traps">
          <h2>⚠️ กับดักข้อสอบที่พลาดบ่อย (Exam Traps)</h2>
          ${sheet.examTraps
            .map(
              (t) => `
            <div class="trap">
              <div class="wrong">${escapeHtml(t.wrong)}</div>
              <div class="right">${escapeHtml(t.right)}</div>
              <div class="why">เหตุผล: ${escapeHtml(t.why)}</div>
            </div>`
            )
            .join('')}
        </section>`
      : '';

  const html = `<!doctype html>
<html lang="th">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(sheet.shortTitle)} — คัมภีร์แกรมม่า Vocab Journey</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Sarabun", "Noto Sans Thai", sans-serif; color: #0f172a; line-height: 1.5; font-size: 11.5pt; }
    h1 { font-size: 16pt; margin: 0 0 6px; color: #0f172a; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 6px; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; font-size: 9.5pt; font-weight: 700; margin-bottom: 6px; }
    .formula { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 8px; padding: 10px 12px; margin: 8px 0; font-weight: 600; white-space: pre-line; }
    .tip { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 8px 12px; margin: 8px 0 14px; color: #78350f; }
    .sec { margin-bottom: 14px; page-break-inside: avoid; }
    .sec h2 { font-size: 13pt; margin: 0 0 6px; padding: 5px 10px; background: #eff6ff; border-left: 4px solid #2563eb; color: #1e3a8a; }
    .desc { font-size: 10pt; color: #475569; margin: 0 0 8px; }
    .row { border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 10px; margin-bottom: 7px; page-break-inside: avoid; }
    .row-title { font-weight: 800; color: #0f172a; margin-bottom: 3px; }
    .row-rule { font-size: 10.5pt; color: #1e293b; margin-bottom: 5px; }
    .row-ex { background: #f8fafc; padding: 6px 8px; border-radius: 6px; font-size: 10.5pt; }
    .row-th { color: #475569; font-size: 9.8pt; margin-top: 2px; }
    .traps { border: 1.5px solid #fecdd3; background: #fff1f2; border-radius: 8px; padding: 10px 12px; page-break-inside: avoid; }
    .traps h2 { font-size: 12.5pt; color: #9f1239; margin: 0 0 8px; }
    .trap { background: #ffffff; border: 1px solid #fecdd3; border-radius: 6px; padding: 7px 9px; margin-bottom: 6px; }
    .wrong { color: #be123c; font-weight: 700; }
    .right { color: #047857; font-weight: 700; }
    .why { color: #334155; font-size: 10pt; margin-top: 2px; }
    @media print { button { display: none; } }
  </style>
</head>
<body>
  <div class="badge">${escapeHtml(sheet.badge)}</div>
  <h1>${escapeHtml(sheet.title)}</h1>
  <div class="formula">${escapeHtml(sheet.summaryFormula)}</div>
  <div class="tip"><strong>💡 เทคนิคจำง่าย:</strong> ${escapeHtml(sheet.memoryTip)}</div>
  ${sectionsHtml}
  ${trapsHtml}
  <script>window.onload = () => { window.print(); };</script>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
}

export default function GrammarBibleView({
  initialSheetId = 'parts-of-speech',
  onGoToUnit,
  embedded = false,
}: GrammarBibleViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CheatSheetCategory>('all');
  const [selectedStage, setSelectedStage] = useState<'all' | BibleMasteryStage>('all');
  const [showGlossary, setShowGlossary] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeSheetId, setActiveSheetId] = useState<string>(() => {
    const exists = QUICK_GRAMMAR_CHEAT_SHEETS.some((s) => s.id === initialSheetId);
    return exists ? initialSheetId : 'parts-of-speech';
  });
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      cancelAudio();
    };
  }, []);

  const filteredSheets = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return QUICK_GRAMMAR_CHEAT_SHEETS.filter((sheet) => {
      if (!q && selectedCategory !== 'all' && sheet.category !== selectedCategory) {
        return false;
      }
      if (!q && selectedStage !== 'all') {
        const s = sheet.masteryStage ?? 3;
        if (selectedStage === 1) {
          if (s !== 1 && s !== 2) return false;
        } else if (s !== selectedStage) {
          return false;
        }
      }
      if (!q) return true;
      if (
        sheet.title.toLowerCase().includes(q) ||
        sheet.shortTitle.toLowerCase().includes(q) ||
        sheet.summaryFormula.toLowerCase().includes(q) ||
        sheet.memoryTip.toLowerCase().includes(q) ||
        (sheet.plainThaiIntro ?? '').toLowerCase().includes(q)
      ) {
        return true;
      }
      return sheet.sections.some(
        (sec) =>
          sec.heading.toLowerCase().includes(q) ||
          (sec.description ?? '').toLowerCase().includes(q) ||
          sec.rows.some(
            (r) =>
              r.label.toLowerCase().includes(q) ||
              r.rule.toLowerCase().includes(q) ||
              r.example.toLowerCase().includes(q) ||
              (r.translation ?? '').toLowerCase().includes(q)
          )
      );
    });
  }, [searchText, selectedCategory, selectedStage]);

  const currentSheet: QuickGrammarCheatSheet = useMemo(() => {
    return (
      filteredSheets.find((s) => s.id === activeSheetId) ??
      filteredSheets[0] ??
      QUICK_GRAMMAR_CHEAT_SHEETS[0]
    );
  }, [filteredSheets, activeSheetId]);

  const handleSelectSheet = (id: string) => {
    setActiveSheetId(id);
    setCollapsedSections({});
  };

  const handleSpeak = (text: string) => {
    setSpeakingText(text);
    speakWithOptions(text, {
      rate: 0.92,
      onEnd: () => setSpeakingText((curr) => (curr === text ? null : curr)),
    });
  };

  const toggleAllSections = (collapse: boolean) => {
    const next: Record<string, boolean> = {};
    currentSheet.sections.forEach((_, idx) => {
      next[`${currentSheet.id}-${idx}`] = collapse;
    });
    setCollapsedSections(next);
  };

  return (
    <div className={embedded ? 'space-y-5' : 'max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6'}>
      {/* Core Spotlight Banner: Parts of Speech, Sentence Syntax & 12 Tenses 1-Click Jump */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory('all');
            setSearchText('');
            handleSelectSheet('parts-of-speech');
          }}
          className={`text-left p-4 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
            currentSheet.id === 'parts-of-speech'
              ? 'bg-sky-500/15 border-sky-400/60 shadow-lg shadow-sky-950/40'
              : 'bg-slate-900/80 border-slate-800 hover:border-sky-400/40'
          }`}
        >
          <span className="text-2xl shrink-0">🧩</span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-sm font-black text-white">Parts of Speech 8 ชนิด</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-sky-500/20 text-sky-300 border border-sky-400/30">
                หัวใจ #1
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              แยกครบทุกกลุ่มย่อย + Suffixes + สูตรสแกนตำแหน่งคำในข้อสอบ 5 วินาที
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setSelectedCategory('all');
            setSearchText('');
            handleSelectSheet('sentence-syntax');
          }}
          className={`text-left p-4 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
            currentSheet.id === 'sentence-syntax'
              ? 'bg-amber-500/15 border-amber-400/60 shadow-lg shadow-amber-950/40'
              : 'bg-slate-900/80 border-slate-800 hover:border-amber-400/40'
          }`}
        >
          <span className="text-2xl shrink-0">🏗️</span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-sm font-black text-white">Sentence Syntax โครงสร้างประโยค</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-400/30">
                หัวใจ #2
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Determiner → 5 โครงสร้างหลัก → ตำแหน่ง Adv/Prep → ประโยคความรวม &amp; ความซ้อน
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setSelectedCategory('all');
            setSearchText('');
            handleSelectSheet('tenses');
          }}
          className={`text-left p-4 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
            currentSheet.id === 'tenses'
              ? 'bg-emerald-500/15 border-emerald-400/60 shadow-lg shadow-emerald-950/40'
              : 'bg-slate-900/80 border-slate-800 hover:border-emerald-400/40'
          }`}
        >
          <span className="text-2xl shrink-0">⏱️</span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-sm font-black text-white">12 Tenses + 6 คู่เทียบออกสอบ</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                หัวใจ #3
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              ผัง 3×4 • บอกเล่า/ปฏิเสธ/คำถาม • Stative Verbs • ตารางเทียบคู่ Tense
            </p>
          </div>
        </button>
      </div>

      {/* Filter & Search Bar + Mastery Stage Filter + Glossary Toggle */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CHEAT_SHEET_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key && !searchText;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.key);
                    setSelectedStage('all');
                    setSearchText('');
                    const first = QUICK_GRAMMAR_CHEAT_SHEETS.find(
                      (s) => cat.key === 'all' || s.category === cat.key
                    );
                    if (first) handleSelectSheet(first.id);
                  }}
                  className={`min-h-10 px-3 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer inline-flex items-center ${
                    active
                      ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => setShowGlossary((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-black border shrink-0 transition cursor-pointer ${
                showGlossary
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-amber-500/15 text-amber-200 border-amber-400/35 hover:bg-amber-500/25'
              }`}
            >
              📘 พจนานุกรมคำไวยากรณ์
            </button>
            <div className="relative flex-1 lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="ค้นหาเรื่อง, กฎ, ตัวอย่าง..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-8 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
              />
              {searchText && (
                <button
                  type="button"
                  onClick={() => setSearchText('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  aria-label="ล้างคำค้นหา"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 6-Stage Mastery Level Filter Strip */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/80">
          <span className="text-[11px] font-black text-slate-400 mr-1">กรองตามระดับความชำนาญ:</span>
          {BIBLE_STAGE_FILTERS.map((st) => {
            const active = selectedStage === st.key && !searchText;
            return (
              <button
                key={String(st.key)}
                type="button"
                onClick={() => {
                  setSelectedStage(st.key);
                  setSelectedCategory('all');
                  setSearchText('');
                }}
                className={`min-h-9 px-3 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer inline-flex items-center ${
                  active
                    ? 'bg-sky-400 text-slate-950 border-sky-300'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-sky-400/50'
                }`}
              >
                {st.label}
              </button>
            );
          })}
        </div>

        {/* Collapsible Plain-Thai Grammar Glossary (Zero-Jargon Support) */}
        {showGlossary && (
          <div className="pt-3 border-t border-amber-500/25 space-y-2.5">
            <div className="text-xs font-black text-amber-300">
              📘 พจนานุกรมคำศัพท์ไวยากรณ์ฉบับเข้าใจง่าย (เทียบคำไทยเต็มกับตัวย่อที่มักเจอในตำราเก่า)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {GRAMMAR_GLOSSARY_ITEMS.map((g) => (
                <div key={g.oldShorthand} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-white">{g.thaiTerm}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-bold text-amber-300">
                      เดิมย่อ: {g.oldShorthand}
                    </span>
                  </div>
                  <div className="text-[11px] text-sky-300 font-semibold">{g.englishFull}</div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{g.plainExplanation}</p>
                  <div className="text-[11px] text-emerald-300 font-semibold pt-1 border-t border-slate-800/70">
                    {g.example} — <span className="text-slate-400 font-normal">{g.exampleTranslation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Split Layout: Chapter List (Left) + Detailed Bible Reader (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Mobile Chapter Dropdown */}
        <div className="lg:hidden">
          <label className="block text-xs font-bold text-slate-400 mb-1.5">
            เลือกบทในคัมภีร์แกรมม่า ({filteredSheets.length} บท)
          </label>
          <select
            aria-label="เลือกบทในคัมภีร์แกรมม่า"
            value={currentSheet.id}
            onChange={(e) => handleSelectSheet(e.target.value)}
            className="w-full bg-slate-900 border border-emerald-500/40 rounded-xl px-3.5 py-2.5 text-sm font-black text-emerald-200 focus:outline-none focus:border-emerald-400"
          >
            {filteredSheets.map((s, idx) => (
              <option key={s.id} value={s.id}>
                {idx + 1}. {s.icon} {s.shortTitle}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Chapter Index Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 rounded-2xl bg-slate-900/90 border border-slate-800 p-3 space-y-1.5 sticky top-4 max-h-[80vh] overflow-y-auto">
          <div className="px-2 py-1.5 flex items-center justify-between text-xs font-black text-slate-400 uppercase tracking-wider">
            <span>สารบัญคัมภีร์</span>
            <span>{filteredSheets.length} บท</span>
          </div>
          {filteredSheets.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-slate-400">
              ไม่พบบทที่ตรงกับคำค้นหา “{searchText}”
            </p>
          ) : (
            filteredSheets.map((sheet, idx) => {
              const active = sheet.id === currentSheet.id;
              return (
                <button
                  key={sheet.id}
                  type="button"
                  onClick={() => handleSelectSheet(sheet.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border transition cursor-pointer flex items-center gap-2.5 ${
                    active
                      ? 'bg-emerald-500/15 border-emerald-400/60 text-white shadow'
                      : 'bg-slate-950/60 border-transparent text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <span className="text-base shrink-0">{sheet.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black leading-snug truncate">
                      {idx + 1}. {sheet.shortTitle}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate mt-0.5">{sheet.badge}</div>
                  </div>
                </button>
              );
            })
          )}
        </aside>

        {/* Active Chapter Article Reader */}
        <article className="lg:col-span-8 xl:col-span-9 space-y-5">
          {/* Chapter Header Hero */}
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/35 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-black">
                <BookOpen className="w-3.5 h-3.5" />
                {currentSheet.icon} {currentSheet.badge}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => printChapterA4(currentSheet)}
                  className="min-h-10 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-bold transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-sky-300" />
                  พิมพ์ชีท A4 บทนี้
                </button>

                {currentSheet.relatedUnitNumber && onGoToUnit ? (
                  <button
                    type="button"
                    onClick={() => onGoToUnit(currentSheet.relatedUnitNumber!)}
                    className="min-h-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-black transition cursor-pointer"
                  >
                    เปิดสไลด์สอนบทนี้ <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    href="/challenge/grammar"
                    className="min-h-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-black transition"
                  >
                    ฝึกทำโจทย์แกรมม่า <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
              {currentSheet.title}
            </h2>

            {/* Plain-Thai Beginner-Friendly Intro */}
            {currentSheet.plainThaiIntro && (
              <div className="rounded-2xl bg-sky-950/35 border border-sky-500/30 p-4 space-y-1.5">
                <div className="text-[11px] font-black uppercase tracking-wider text-sky-300">
                  💡 เรื่องนี้คืออะไร? เอาไว้ใช้ตอนไหน?
                </div>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {currentSheet.plainThaiIntro}
                </p>
              </div>
            )}

            {/* Thai vs English Contrast Box */}
            {currentSheet.thaiContrastBox && currentSheet.thaiContrastBox.length > 0 && (
              <div className="rounded-2xl bg-slate-950/85 border border-violet-500/35 p-4 space-y-3">
                <div className="text-[11px] font-black uppercase tracking-wider text-violet-300">
                  🇹🇭 เทียบวิธีคิดแบบไทย vs 🇬🇧 ตรรกะภาษาอังกฤษ
                </div>
                <div className="space-y-2.5">
                  {currentSheet.thaiContrastBox.map((box, bIdx) => (
                    <div key={bIdx} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                      <div className="text-xs text-rose-300 font-bold">นิสัยภาษาไทย: {box.thaiThinking}</div>
                      <div className="text-xs sm:text-sm text-emerald-300 font-bold">ตรรกะอังกฤษ: {box.englishLogic}</div>
                      <div className="text-xs sm:text-sm text-white font-semibold pt-1 border-t border-slate-800/80 flex items-start justify-between gap-2">
                        <span>
                          ตัวอย่าง: {box.example}
                          <span className="block text-xs text-slate-400 font-normal mt-0.5">{box.translation}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSpeak(box.example)}
                          className="shrink-0 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 cursor-pointer"
                          title="ฟังเสียงอ่าน"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Core Formula Box */}
            <div className="rounded-2xl bg-slate-950/90 border border-emerald-500/35 p-4">
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400 mb-1.5">
                📌 สรุปแก่นหลัก (Core Summary)
              </div>
              <div className="text-sm sm:text-base font-bold text-emerald-100 whitespace-pre-line leading-relaxed">
                {currentSheet.summaryFormula}
              </div>
            </div>

            {/* Memory Tip */}
            <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-amber-100 leading-relaxed">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-black text-amber-300 mr-1.5">เทคนิคจำแม่นเข้าห้องสอบ:</span>
                {currentSheet.memoryTip}
              </div>
            </div>

            {currentSheet.sections.length > 2 && (
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => toggleAllSections(false)}
                  className="text-xs font-bold text-slate-400 hover:text-white cursor-pointer"
                >
                  กางทุกหัวข้อ
                </button>
                <span className="text-slate-700">•</span>
                <button
                  type="button"
                  onClick={() => toggleAllSections(true)}
                  className="text-xs font-bold text-slate-400 hover:text-white cursor-pointer"
                >
                  พับทุกหัวข้อ
                </button>
              </div>
            )}
          </div>

          {/* Detailed Sections */}
          <div className="space-y-4">
            {currentSheet.sections.map((section, secIdx) => {
              const fallback = (['blue', 'emerald', 'amber', 'purple', 'rose'] as const)[secIdx % 5];
              const theme = SECTION_THEMES[section.color || fallback];
              const secKey = `${currentSheet.id}-${secIdx}`;
              const isCollapsed = Boolean(collapsedSections[secKey]);

              return (
                <section
                  key={secKey}
                  className={`rounded-2xl bg-slate-900/90 border ${theme.border} overflow-hidden`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedSections((prev) => ({ ...prev, [secKey]: !prev[secKey] }))
                    }
                    className={`w-full px-4 sm:px-5 py-3.5 border-b ${theme.headerBg} flex items-center justify-between gap-3 text-left cursor-pointer`}
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-black leading-snug">
                        {section.heading}
                      </h3>
                      {section.description && (
                        <p className="text-xs text-slate-300/90 mt-1 font-medium">
                          {section.description}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 p-1 rounded-lg bg-slate-950/40">
                      {isCollapsed ? (
                        <ChevronRight className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {!isCollapsed && (
                    <div className="p-4 sm:p-5 space-y-3.5">
                      {section.rows.map((row, rowIdx) => (
                        <div
                          key={`${secKey}-r-${rowIdx}`}
                          className="rounded-xl bg-slate-950/75 border border-slate-800 p-4 space-y-2.5"
                        >
                          <div className={`text-sm sm:text-base font-black ${theme.rowTitle}`}>
                            {row.label}
                          </div>

                          <div className="text-xs sm:text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                            {row.rule}
                          </div>

                          <div className="rounded-xl bg-slate-900 border border-slate-800/90 p-3 space-y-2.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-1 min-w-0">
                                <div className="text-xs sm:text-sm font-bold text-white leading-relaxed">
                                  <span className="text-emerald-400 mr-1.5">ตัวอย่าง:</span>
                                  {row.example}
                                </div>
                                {row.translation && (
                                  <div className="text-xs text-slate-400 leading-relaxed">
                                    {row.translation}
                                  </div>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => handleSpeak(row.example)}
                                className={`shrink-0 p-2 rounded-lg border transition cursor-pointer ${
                                  speakingText === row.example
                                    ? 'bg-sky-500/25 border-sky-400 text-sky-200'
                                    : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
                                }`}
                                title="ฟังเสียงอ่านตัวอย่างประโยค"
                                aria-label="ฟังเสียงอ่านตัวอย่างประโยค"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>

                            {row.extraExamples && row.extraExamples.length > 0 && (
                              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                                {row.extraExamples.map((ex, eIdx) => (
                                  <div key={eIdx} className="flex items-start justify-between gap-3 pl-2 border-l-2 border-sky-500/40">
                                    <div className="space-y-0.5 min-w-0">
                                      <div className="text-xs sm:text-sm font-bold text-slate-100 leading-relaxed">
                                        <span className="text-sky-400 mr-1.5">ตัวอย่างเพิ่ม {eIdx + 2}:</span>
                                        {ex.sentence}
                                      </div>
                                      <div className="text-xs text-slate-400 leading-relaxed">{ex.translation}</div>
                                      {ex.note && (
                                        <div className="text-[11px] text-amber-300/90 font-medium">💡 {ex.note}</div>
                                      )}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handleSpeak(ex.sentence)}
                                      className="shrink-0 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 cursor-pointer"
                                      title="ฟังเสียงอ่านตัวอย่างเพิ่ม"
                                    >
                                      <Volume2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Step-by-Step Worked Examples Section */}
          {currentSheet.workedSteps && currentSheet.workedSteps.length > 0 && (
            <section className="rounded-2xl bg-violet-950/25 border border-violet-500/40 p-5 space-y-3">
              <div className="text-base sm:text-lg font-black text-violet-200">
                🧭 ตัวอย่างวิธีคิดทีละก้าว (อ่านแล้วทำตามได้ทันที)
              </div>
              <div className="space-y-3">
                {currentSheet.workedSteps.map((ws, idx) => (
                  <div key={idx} className="rounded-xl bg-slate-950/90 border border-violet-500/25 p-4 space-y-2">
                    <div className="text-sm font-black text-violet-300">{ws.title}</div>
                    <div className="text-xs sm:text-sm font-bold text-amber-200">{ws.question}</div>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {ws.steps.map((st, sIdx) => (
                        <li key={sIdx}>{st}</li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-slate-800 text-xs sm:text-sm font-black text-emerald-300">
                      ✅ คำตอบที่ถูกต้อง: {ws.answer}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Exam Traps Section */}
          {currentSheet.examTraps.length > 0 && (
            <section className="rounded-2xl bg-rose-950/25 border border-rose-500/40 p-5 space-y-3">
              <div className="flex items-center gap-2 text-rose-300">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <h3 className="text-base sm:text-lg font-black">
                  กับดักข้อสอบที่นักเรียนพลาดบ่อยที่สุด ({currentSheet.examTraps.length} จุด)
                </h3>
              </div>

              <div className="space-y-3">
                {currentSheet.examTraps.map((trap, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-slate-950/90 border border-rose-500/25 p-3.5 space-y-1.5"
                  >
                    <div className="text-xs sm:text-sm font-bold text-rose-300">{trap.wrong}</div>
                    <div className="text-xs sm:text-sm font-bold text-emerald-300">{trap.right}</div>
                    <div className="text-xs text-slate-300 leading-relaxed pt-1 border-t border-slate-800/80">
                      <span className="font-black text-amber-300 mr-1">ทำไมถึงผิด:</span>
                      {trap.why}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  );
}
