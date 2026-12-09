'use client';

import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lightbulb, Volume2 } from 'lucide-react';
import type { SyntaxBreakdownExample, SyntaxRole } from '@/data/grammar/types';
import { cancelAudio, speakWithOptions } from '@/utils/audio';

export const SYNTAX_ROLE_STYLES: Record<
  SyntaxRole,
  {
    shortLabel: string;
    thaiLegend: string;
    box: string;
    badge: string;
    dot: string;
  }
> = {
  determiner: {
    shortLabel: 'Det',
    thaiLegend: 'คำนำหน้านาม (a/the/my/this)',
    box: 'bg-amber-500/15 border-amber-400/60 text-amber-100',
    badge: 'bg-amber-400 text-slate-950',
    dot: 'bg-amber-400',
  },
  adjective: {
    shortLabel: 'Adj',
    thaiLegend: 'คุณศัพท์ขยายนาม',
    box: 'bg-violet-500/15 border-violet-400/60 text-violet-100',
    badge: 'bg-violet-400 text-slate-950',
    dot: 'bg-violet-400',
  },
  noun_subject: {
    shortLabel: 'S / Noun',
    thaiLegend: 'ประธาน / คำนามหลัก',
    box: 'bg-sky-500/15 border-sky-400/60 text-sky-100',
    badge: 'bg-sky-400 text-slate-950',
    dot: 'bg-sky-400',
  },
  verb: {
    shortLabel: 'Verb',
    thaiLegend: 'คำกริยา (หัวใจประโยค)',
    box: 'bg-rose-500/15 border-rose-400/60 text-rose-100',
    badge: 'bg-rose-400 text-slate-950',
    dot: 'bg-rose-400',
  },
  object_complement: {
    shortLabel: 'Obj / Comp',
    thaiLegend: 'กรรม / ส่วนเติมเต็ม',
    box: 'bg-emerald-500/15 border-emerald-400/60 text-emerald-100',
    badge: 'bg-emerald-400 text-slate-950',
    dot: 'bg-emerald-400',
  },
  preposition_phrase: {
    shortLabel: 'Prep + N',
    thaiLegend: 'บุพบทวลี (ที่ไหน/เมื่อไร)',
    box: 'bg-orange-500/15 border-orange-400/60 text-orange-100',
    badge: 'bg-orange-400 text-slate-950',
    dot: 'bg-orange-400',
  },
  adverb: {
    shortLabel: 'Adv',
    thaiLegend: 'กริยาวิเศษณ์ (อาการ/ความถี่/เวลา)',
    box: 'bg-pink-500/15 border-pink-400/60 text-pink-100',
    badge: 'bg-pink-400 text-slate-950',
    dot: 'bg-pink-400',
  },
  conjunction_clause: {
    shortLabel: 'Conj / Clause',
    thaiLegend: 'คำเชื่อม / อนุประโยคซ้อน',
    box: 'bg-cyan-500/15 border-cyan-400/60 text-cyan-100',
    badge: 'bg-cyan-400 text-slate-950',
    dot: 'bg-cyan-400',
  },
};

const LEGEND_ORDER: SyntaxRole[] = [
  'determiner',
  'adjective',
  'noun_subject',
  'verb',
  'object_complement',
  'preposition_phrase',
  'adverb',
  'conjunction_clause',
];

interface SyntaxBreakdownPanelProps {
  examples: SyntaxBreakdownExample[];
  projectorMode?: boolean;
}

export default function SyntaxBreakdownPanel({
  examples,
  projectorMode = false,
}: SyntaxBreakdownPanelProps) {
  const [quizHideMode, setQuizHideMode] = useState<boolean>(false);
  const [revealedTokens, setRevealedTokens] = useState<Record<string, boolean>>({});
  const [activeTipKey, setActiveTipKey] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      cancelAudio();
    };
  }, []);

  if (!examples || examples.length === 0) return null;

  // Show only roles that actually appear in this slide's examples so legend stays focused and clean
  const presentRoles = LEGEND_ORDER.filter((role) =>
    examples.some((ex) => ex.tokens.some((t) => t.role === role)),
  );

  const toggleToken = (key: string, hasTip: boolean) => {
    if (quizHideMode) {
      setRevealedTokens((prev) => ({ ...prev, [key]: !prev[key] }));
    }
    if (hasTip) {
      setActiveTipKey((prev) => (prev === key ? null : key));
    }
  };

  return (
    <div className="bg-slate-900/95 border border-cyan-500/35 rounded-3xl overflow-hidden shadow-xl">
      {/* Header + Oral Q&A Quiz Toggle */}
      <div className="px-5 sm:px-6 py-4 bg-slate-950/85 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
            🎨 ผ่าโครงสร้างประโยคด้วยสี (Visual Syntax Dissector)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {quizHideMode
              ? 'โหมดถามปากเปล่าเปิดอยู่ — ให้นักเรียนทายหน้าที่คำแต่ละก้อน แล้วครูแตะทีละคำเพื่อเฉลยสี!'
              : 'สังเกตสีของแต่ละตำแหน่งในประโยค • แตะที่ก้อนคำเพื่อดูเหตุผลว่าทำไมคำนี้ต้องอยู่ตรงนี้'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setQuizHideMode((v) => !v);
            setRevealedTokens({});
          }}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
            quizHideMode
              ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
              : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700'
          }`}
        >
          {quizHideMode ? (
            <>
              <Eye className="w-3.5 h-3.5" />
              เปิดเฉลยสีทั้งหมด
            </>
          ) : (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              ซ่อนสีให้เด็กทายปากเปล่า
            </>
          )}
        </button>
      </div>

      {/* Color Legend Bar */}
      <div className="px-5 sm:px-6 py-3 bg-slate-950/50 border-b border-slate-800/80 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-black text-slate-400 mr-1">รหัสสีหน้าที่คำ:</span>
        {presentRoles.map((role) => {
          const st = SYNTAX_ROLE_STYLES[role];
          return (
            <span
              key={role}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-bold text-slate-200"
            >
              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${st.dot}`} />
              <span className="font-black text-white">{st.shortLabel}</span>
              <span className="text-slate-400">= {st.thaiLegend}</span>
            </span>
          );
        })}
      </div>

      {/* Sentence Breakdown Cards */}
      <div className="p-4 sm:p-6 space-y-4">
        {examples.map((ex, exIdx) => {
          const activeTipToken = ex.tokens.find(
            (_, tIdx) => activeTipKey === `${exIdx}-${tIdx}`,
          );

          return (
            <div
              key={exIdx}
              className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4 sm:p-5 space-y-3.5"
            >
              {/* Example Level + Pattern Formula + Audio */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/35 text-cyan-200 text-xs font-black">
                    {ex.levelBadge}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-amber-200 text-xs font-bold">
                    สูตร: {ex.patternFormula}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => speakWithOptions(ex.sentence, { rate: 0.9 })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-200 text-xs font-bold transition cursor-pointer"
                  title="ฟังเสียงอ่านทั้งประโยค"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  ฟังเสียง
                </button>
              </div>

              {/* Color-Coded Syntax Word/Chunk Blocks */}
              <div className="flex flex-wrap items-stretch gap-2.5 pt-1">
                {ex.tokens.map((token, tIdx) => {
                  const key = `${exIdx}-${tIdx}`;
                  const isHidden = quizHideMode && !revealedTokens[key];
                  const style = SYNTAX_ROLE_STYLES[token.role];
                  const isSelectedTip = activeTipKey === key;

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleToken(key, Boolean(token.tip))}
                      className={`text-left rounded-2xl border-2 px-3.5 py-2.5 transition cursor-pointer flex flex-col justify-between gap-1.5 ${
                        isHidden
                          ? 'bg-slate-900 border-slate-700 hover:border-amber-400/60 text-white'
                          : `${style.box} ${isSelectedTip ? 'ring-2 ring-white/70 scale-[1.02]' : 'hover:brightness-110'}`
                      }`}
                      title={
                        isHidden
                          ? 'คลิกเพื่อเปิดเฉลยหน้าที่คำ'
                          : token.tip || `${token.posTag}: ${token.thaiRole}`
                      }
                    >
                      <span
                        className={`font-black tracking-wide leading-snug ${
                          projectorMode ? 'text-lg sm:text-2xl' : 'text-base sm:text-lg'
                        }`}
                      >
                        {token.text}
                      </span>

                      {isHidden ? (
                        <span className="inline-block px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 text-[11px] font-black">
                          ? กดเฉลยหน้าที่
                        </span>
                      ) : (
                        <div className="space-y-0.5">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-black ${style.badge}`}
                          >
                            {token.posTag}
                          </span>
                          <div className="text-[11px] sm:text-xs font-bold opacity-95 leading-tight">
                            {token.thaiRole}
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Optional Per-Token Deep Tip when clicked */}
              {activeTipToken?.tip && (
                <div className="px-3.5 py-2.5 rounded-xl bg-sky-950/50 border border-sky-400/40 text-xs sm:text-sm text-sky-100 leading-relaxed">
                  <span className="font-black text-sky-300 mr-1.5">
                    🔎 เจาะลึก “{activeTipToken.text}” ({activeTipToken.posTag}):
                  </span>
                  {activeTipToken.tip}
                </div>
              )}

              {/* Thai Translation + Placement Trick */}
              <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                <div className="text-xs sm:text-sm text-slate-200 font-semibold">
                  🇹🇭 <span className="text-slate-400 mr-1">แปล:</span>
                  {ex.translation}
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 border border-amber-400/25 px-3 py-2 text-xs sm:text-sm text-amber-100 leading-relaxed">
                  <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-black text-amber-300 mr-1">ทริควางตำแหน่ง:</span>
                    {ex.trickNote}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
