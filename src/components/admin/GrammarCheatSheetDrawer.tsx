'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookmarkCheck, ChevronDown, ChevronRight, ExternalLink, Search, Volume2, X } from 'lucide-react';
import {
  CHEAT_SHEET_CATEGORIES,
  QUICK_GRAMMAR_CHEAT_SHEETS,
  type CheatSheetCategory,
  type QuickGrammarCheatSheet,
} from '@/data/grammar/quickGrammarCheatSheets';
import { cancelAudio, speakWithWebSpeech } from '@/utils/audio';
import ClickableWordText from './ClickableWordText';

interface GrammarCheatSheetDrawerProps {
  open: boolean;
  activeSheetId: string;
  onChangeActiveSheetId: (id: string) => void;
  onClose: () => void;
  onGoToUnit?: (unitNumber: number) => void;
  onWordClick?: (wordOrPhrase: string, e?: React.MouseEvent) => void;
}

const SECTION_STYLE_MAP = {
  blue: {
    border: 'border-sky-500/40',
    header: 'bg-sky-950/70 border-sky-500/30 text-sky-200',
    label: 'text-sky-300',
  },
  emerald: {
    border: 'border-emerald-500/40',
    header: 'bg-emerald-950/70 border-emerald-500/30 text-emerald-200',
    label: 'text-emerald-300',
  },
  amber: {
    border: 'border-amber-500/40',
    header: 'bg-amber-950/70 border-amber-500/30 text-amber-200',
    label: 'text-amber-300',
  },
  purple: {
    border: 'border-violet-500/40',
    header: 'bg-violet-950/70 border-violet-500/30 text-violet-200',
    label: 'text-violet-300',
  },
  rose: {
    border: 'border-rose-500/40',
    header: 'bg-rose-950/70 border-rose-500/30 text-rose-200',
    label: 'text-rose-300',
  },
} as const;

export default function GrammarCheatSheetDrawer({
  open,
  activeSheetId,
  onChangeActiveSheetId,
  onClose,
  onGoToUnit,
  onWordClick,
}: GrammarCheatSheetDrawerProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CheatSheetCategory>('all');
  const [searchText, setSearchText] = useState<string>('');
  const [wideMode, setWideMode] = useState<boolean>(false);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) {
      cancelAudio();
    }
    return () => {
      cancelAudio();
    };
  }, [open]);

  const filteredSheets = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return QUICK_GRAMMAR_CHEAT_SHEETS.filter((sheet) => {
      if (!q && selectedCategory !== 'all' && sheet.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      if (
        sheet.title.toLowerCase().includes(q) ||
        sheet.shortTitle.toLowerCase().includes(q) ||
        sheet.summaryFormula.toLowerCase().includes(q) ||
        sheet.memoryTip.toLowerCase().includes(q)
      ) {
        return true;
      }
      return sheet.sections.some(
        (sec) =>
          sec.heading.toLowerCase().includes(q) ||
          sec.rows.some(
            (r) =>
              r.label.toLowerCase().includes(q) ||
              r.rule.toLowerCase().includes(q) ||
              r.example.toLowerCase().includes(q) ||
              (r.translation ?? '').toLowerCase().includes(q),
          ),
      );
    });
  }, [searchText, selectedCategory]);

  const currentSheet: QuickGrammarCheatSheet = useMemo(() => {
    return (
      filteredSheets.find((s) => s.id === activeSheetId) ??
      filteredSheets[0] ??
      QUICK_GRAMMAR_CHEAT_SHEETS[0]
    );
  }, [filteredSheets, activeSheetId]);

  if (!open) return null;

  const toggleSection = (key: string) => {
    setCollapsedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <aside
      aria-label="คัมภีร์แกรมม่าข้างกาย"
      className={`border-t lg:border-t-0 lg:border-l border-emerald-500/35 bg-slate-900 flex flex-col shrink-0 min-h-0 transition-all z-30 ${
        wideMode ? 'w-full lg:w-[460px] xl:w-[540px]' : 'w-full lg:w-[350px] xl:w-[400px]'
      } h-[46vh] lg:h-full overflow-hidden shadow-2xl`}
    >
      {/* Compact Header — Clean, Uncluttered */}
      <div className="shrink-0 p-4 bg-slate-950 border-b border-slate-800 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <BookmarkCheck className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">
                📖 คัมภีร์แกรมม่าข้างกาย
              </h3>
              <p className="text-[11px] text-slate-400">
                เลือกหมวดแล้วเลือกเรื่องที่ต้องการดูเทียบ (เลื่อนอิสระจากฝั่งโจทย์)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/challenge/grammar-bible?topic=${encodeURIComponent(currentSheet.id)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 text-[11px] font-bold border border-emerald-500/40"
              title="เปิดหน้าเต็มจอ & พิมพ์ชีท A4"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">เต็มจอ / พิมพ์ A4</span>
            </Link>
            <button
              type="button"
              onClick={() => setWideMode((v) => !v)}
              className="hidden lg:inline-flex px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer"
            >
              {wideMode ? 'ย่อแถบ' : 'ขยายกว้าง'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 border border-slate-700 cursor-pointer"
              title="ปิดคัมภีร์ (G)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter + Clean Dropdown Picker (replaces crowded multi-row pills) */}
        <div className="flex flex-wrap gap-1.5">
          {CHEAT_SHEET_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key && !searchText;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.key);
                  setSearchText('');
                  const firstInCat = QUICK_GRAMMAR_CHEAT_SHEETS.find(
                    (s) => cat.key === 'all' || s.category === cat.key,
                  );
                  if (firstInCat) onChangeActiveSheetId(firstInCat.id);
                }}
                className={`px-2 py-1.5 rounded-lg text-[11px] font-extrabold border transition cursor-pointer text-center truncate ${
                  active
                    ? 'bg-sky-400 text-slate-950 border-sky-300 shadow'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
                }`}
                title={cat.label}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <select
            aria-label="เลือกหัวข้อไวยากรณ์"
            value={currentSheet.id}
            onChange={(e) => onChangeActiveSheetId(e.target.value)}
            className="flex-1 bg-slate-900 border border-emerald-500/40 rounded-xl px-3 py-2 text-xs sm:text-sm font-black text-emerald-200 focus:outline-none focus:border-emerald-400 cursor-pointer"
          >
            {filteredSheets.map((s) => (
              <option key={s.id} value={s.id}>
                {s.icon} {s.shortTitle}
              </option>
            ))}
          </select>

          <div className="relative sm:w-44">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="ค้นหาคำ..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-8 pr-7 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
            />
            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Scrollable Body (Independent Scroll from Main Screen!) */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-4">
        {/* Title & Core Summary */}
        <div className="rounded-2xl bg-gradient-to-br from-emerald-950/60 via-slate-900 to-teal-950/40 border border-emerald-400/35 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 text-[11px] font-black">
              {currentSheet.icon} {currentSheet.badge}
            </span>
            {currentSheet.relatedUnitNumber && onGoToUnit && (
              <button
                type="button"
                onClick={() => onGoToUnit(currentSheet.relatedUnitNumber!)}
                className="inline-flex items-center gap-1 text-xs font-bold text-sky-300 hover:text-sky-200 underline cursor-pointer"
              >
                เปิดบทสอนเต็ม <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          <h4 className="text-base sm:text-lg font-black text-white leading-snug">
            {currentSheet.title}
          </h4>

          <div className="p-3 rounded-xl bg-slate-950/90 border border-emerald-500/30 text-xs sm:text-sm font-bold text-emerald-200 whitespace-pre-line leading-relaxed">
            {onWordClick ? (
              <ClickableWordText text={currentSheet.summaryFormula} onWordClick={onWordClick} />
            ) : (
              currentSheet.summaryFormula
            )}
          </div>

          <div className="text-xs sm:text-sm text-amber-200 leading-relaxed">
            <span className="font-black text-amber-400 mr-1">💡 เทคนิคจำง่าย:</span>
            {currentSheet.memoryTip}
          </div>
        </div>

        {/* Categorized Sections (Collapsible so long references stay tidy) */}
        {currentSheet.sections.map((section, secIdx) => {
          const fallback = (['blue', 'emerald', 'amber', 'purple', 'rose'] as const)[secIdx % 5];
          const theme = SECTION_STYLE_MAP[section.color || fallback];
          const secKey = `${currentSheet.id}-${secIdx}`;
          const isCollapsed = Boolean(collapsedSections[secKey]);

          return (
            <div
              key={secKey}
              className={`rounded-2xl bg-slate-950/95 border overflow-hidden ${theme.border}`}
            >
              <button
                type="button"
                onClick={() => toggleSection(secKey)}
                className={`w-full px-4 py-3 border-b flex items-center justify-between gap-2 text-left cursor-pointer ${theme.header}`}
              >
                <div>
                  <div className="text-xs sm:text-sm font-black">{section.heading}</div>
                  {section.description && (
                    <div className="text-[11px] text-slate-300 mt-0.5">{section.description}</div>
                  )}
                </div>
                {isCollapsed ? (
                  <ChevronRight className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" />
                )}
              </button>

              {!isCollapsed && (
                <div className="divide-y divide-slate-800/80">
                  {section.rows.map((row, rIdx) => (
                    <div key={rIdx} className="p-3.5 space-y-2 hover:bg-slate-900/60">
                      <div className="flex items-start justify-between gap-2">
                        <span className={`text-sm sm:text-base font-black leading-snug ${theme.label}`}>
                          {onWordClick ? (
                            <ClickableWordText text={row.label} onWordClick={onWordClick} />
                          ) : (
                            row.label
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakWithWebSpeech(row.example)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-sky-500/20 text-sky-300 border border-slate-700 shrink-0 cursor-pointer"
                          title="ฟังเสียงอ่านตัวอย่าง"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-xs sm:text-sm text-slate-200 font-medium whitespace-pre-line leading-relaxed">
                        {onWordClick ? (
                          <ClickableWordText text={row.rule} onWordClick={onWordClick} />
                        ) : (
                          row.rule
                        )}
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                        <div className="text-xs sm:text-sm font-bold text-white leading-relaxed">
                          {onWordClick ? (
                            <ClickableWordText text={row.example} onWordClick={onWordClick} />
                          ) : (
                            row.example
                          )}
                        </div>
                        {row.translation && (
                          <div className="text-xs text-amber-200/90 leading-relaxed">
                            ➔ {row.translation}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Exam Traps */}
        {currentSheet.examTraps.length > 0 && (
          <div className="rounded-2xl bg-rose-950/30 border border-rose-500/35 p-4 space-y-2.5">
            <div className="text-xs sm:text-sm font-black text-rose-300">
              ⚠️ จุดหลอกที่ห้ามพลาด
            </div>
            <div className="space-y-2.5">
              {currentSheet.examTraps.map((trap, tIdx) => (
                <div
                  key={tIdx}
                  className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1 text-xs sm:text-sm"
                >
                  <div className="text-rose-300 font-bold">
                    {onWordClick ? <ClickableWordText text={trap.wrong} onWordClick={onWordClick} /> : trap.wrong}
                  </div>
                  <div className="text-emerald-300 font-bold">
                    {onWordClick ? <ClickableWordText text={trap.right} onWordClick={onWordClick} /> : trap.right}
                  </div>
                  <div className="text-xs text-slate-300 pt-0.5 leading-relaxed">
                    เหตุผล: {trap.why}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
