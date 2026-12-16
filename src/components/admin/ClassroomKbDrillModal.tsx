'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Lightbulb,
  Shuffle,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { GrammarQuestion } from '@/lib/grammar/types';
import {
  getRuntimeShuffledOptions,
  seededShuffle,
} from '@/lib/grammar/optionShuffle';
import { normalizeAnswerText } from '@/lib/grammar/validation';
import { speakWithWebSpeech } from '@/utils/audio';
import { puzzleAudio } from '@/lib/puzzle/puzzleAudio';

interface ClassroomKbDrillModalProps {
  open: boolean;
  titleTh: string;
  questions: GrammarQuestion[];
  onClose: () => void;
}

/**
 * Big-Screen / Projector-Friendly Teacher-Led Classroom Q&A.
 * No student devices required: teacher reads question -> class answers aloud ->
 * teacher reveals hint or answer + Thai explanation -> click for next shuffled question.
 */
export default function ClassroomKbDrillModal({
  open,
  titleTh,
  questions,
  onClose,
}: ClassroomKbDrillModalProps) {
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 2147483647) || 1);
  const [idx, setIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [pickedCanonicalId, setPickedCanonicalId] = useState<string | null>(null);

  const orderedQuestions = useMemo(
    () => seededShuffle(questions, seed),
    [questions, seed],
  );

  const currentQ = orderedQuestions[idx % Math.max(1, orderedQuestions.length)];

  const displayOptions = useMemo(
    () => (currentQ ? getRuntimeShuffledOptions(currentQ, seed + idx * 31) : []),
    [currentQ, seed, idx],
  );

  if (!open || !currentQ) return null;

  const isCorrectId = (canonicalId: string) =>
    currentQ.acceptedAnswers.some(
      (a) => normalizeAnswerText(a) === normalizeAnswerText(canonicalId),
    );

  const handleNext = () => {
    setShowHint(false);
    setRevealed(false);
    setPickedCanonicalId(null);
    setIdx((prev) => (prev + 1) % orderedQuestions.length);
  };

  const handleReshuffle = () => {
    setSeed(Math.floor(Math.random() * 2147483647) || Date.now());
    setIdx(0);
    setShowHint(false);
    setRevealed(false);
    setPickedCanonicalId(null);
  };

  const handlePickOption = (canonicalId: string) => {
    setPickedCanonicalId(canonicalId);
    setRevealed(true);
    if (isCorrectId(canonicalId)) {
      puzzleAudio.playWordSuccess();
    } else {
      puzzleAudio.playSelect();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col">
      {/* Top Projector Bar */}
      <header className="px-4 sm:px-8 py-4 border-b border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs sm:text-sm font-black shrink-0">
            🎯 โหมดครูพาทำหน้าชั้น (จอใหญ่)
          </span>
          <h2 className="text-sm sm:text-lg font-black text-white truncate">{titleTh}</h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs sm:text-sm font-bold text-slate-400 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
            ข้อที่ {idx + 1} / {orderedQuestions.length}
          </span>
          <button
            type="button"
            onClick={handleReshuffle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-sky-300 cursor-pointer"
          >
            <Shuffle className="w-4 h-4" />
            <span>สุ่มชุดใหม่</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-xs sm:text-sm font-black text-rose-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>ปิดหน้าจอ</span>
          </button>
        </div>
      </header>

      {/* Main Big-Screen Question Area */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-10 flex items-center justify-center">
        <div className="w-full max-w-5xl space-y-6">
          {/* Prompt Card */}
          <div className="rounded-3xl bg-slate-900/90 border border-slate-700 p-6 sm:p-8 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-300">
                <Sparkles className="w-4 h-4" />
                <span>ชวนนักเรียนช่วยกันตอบก่อนกดเฉลย</span>
              </span>
              {currentQ.promptEn && (
                <button
                  type="button"
                  onClick={() => speakWithWebSpeech(currentQ.promptEn!)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs sm:text-sm font-bold cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>ฟังเสียง</span>
                </button>
              )}
            </div>

            <p className="text-xl sm:text-3xl font-black text-white leading-snug">
              {currentQ.promptTh}
            </p>
            {currentQ.promptEn && (
              <p className="text-lg sm:text-2xl font-bold text-sky-300 leading-snug">
                {currentQ.promptEn}
              </p>
            )}
            {currentQ.context && (
              <p className="text-sm sm:text-base text-slate-300 bg-slate-950/70 px-4 py-3 rounded-2xl border border-slate-800">
                บริบท: {currentQ.context}
              </p>
            )}
          </div>

          {/* 4 Large Choices (Shuffled Every Time!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {displayOptions.map((opt) => {
              const correct = isCorrectId(opt.canonicalId);
              const isPicked = pickedCanonicalId === opt.canonicalId;

              let cardStyle =
                'bg-slate-900/80 hover:bg-slate-800 border-slate-700 text-white';
              if (revealed) {
                if (correct) {
                  cardStyle =
                    'bg-emerald-500/20 border-emerald-400 text-emerald-100 ring-2 ring-emerald-400/50';
                } else if (isPicked) {
                  cardStyle = 'bg-rose-500/20 border-rose-400 text-rose-100';
                } else {
                  cardStyle = 'bg-slate-950/60 border-slate-800 text-slate-500';
                }
              }

              return (
                <button
                  key={opt.canonicalId}
                  type="button"
                  onClick={() => handlePickOption(opt.canonicalId)}
                  className={`text-left p-5 sm:p-6 rounded-2xl border-2 transition cursor-pointer flex items-start gap-4 ${cardStyle}`}
                >
                  <span className="w-10 h-10 rounded-xl bg-slate-800 text-white text-lg sm:text-xl font-black flex items-center justify-center shrink-0">
                    {opt.displayLabel}
                  </span>
                  <span className="text-lg sm:text-2xl font-bold leading-snug pt-0.5">
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hint Box */}
          {showHint && !revealed && (
            <div className="p-5 rounded-2xl bg-amber-950/40 border border-amber-400/40 text-amber-100 text-base sm:text-lg font-bold">
              💡 คำใบ้:{' '}
              {currentQ.hints && currentQ.hints.length > 0
                ? currentQ.hints[0]
                : 'สังเกตคำบอกเวลา ประธานเอกพจน์/พหูพจน์ และตำแหน่งคำในประโยค'}
            </div>
          )}

          {/* Answer Reveal + Explanation */}
          {revealed && (
            <div className="p-6 rounded-3xl bg-emerald-950/40 border border-emerald-400/50 space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 text-lg sm:text-xl font-black">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <span>
                  เฉลย:{' '}
                  {displayOptions
                    .filter((o) => isCorrectId(o.canonicalId))
                    .map((o) => `${o.displayLabel}. ${o.text}`)
                    .join(' / ')}
                </span>
              </div>
              <p className="text-base sm:text-xl text-slate-100 leading-relaxed">
                {currentQ.explanationTh}
              </p>
            </div>
          )}

          {/* Teacher Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap gap-3">
              {!revealed && (
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-sm sm:text-base font-black cursor-pointer"
                >
                  <Lightbulb className="w-5 h-5" />
                  <span>{showHint ? 'ซ่อนคำใบ้' : 'แง้มคำใบ้ให้เด็ก'}</span>
                </button>
              )}
              {!revealed && (
                <button
                  type="button"
                  onClick={() => {
                    setRevealed(true);
                    puzzleAudio.playWordSuccess();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm sm:text-base font-black cursor-pointer"
                >
                  <Eye className="w-5 h-5" />
                  <span>เฉลยคำตอบ</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-base sm:text-lg font-black cursor-pointer shadow-lg"
            >
              <span>ข้อถัดไป →</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
