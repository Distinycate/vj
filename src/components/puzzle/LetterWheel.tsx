'use client';

import { useState, useEffect, useCallback } from 'react';
import { RotateCw, Lightbulb, Delete, Check, Trash2 } from 'lucide-react';
import { puzzleAudio } from '@/lib/puzzle/puzzleAudio';

interface LetterWheelProps {
  letters: string[]; // e.g. ['H', 'E', 'A', 'R', 'T']
  onWordSubmit: (word: string) => boolean; // returns true if accepted
  onShuffle: () => void;
  onHint: () => void;
  coins: number;
}

export default function LetterWheel({
  letters,
  onWordSubmit,
  onShuffle,
  onHint,
  coins,
}: LetterWheelProps) {
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const currentWord = selectedIndices.map((idx) => letters[idx] || '').join('');
  const targetLength = letters.length;

  // Reset selection whenever the active letter set changes (word switch or shuffle)
  useEffect(() => {
    setSelectedIndices([]);
    setFeedback(null);
  }, [letters]);

  const handleLetterTap = useCallback((idx: number) => {
    setFeedback(null);
    setSelectedIndices((prev) => {
      const existingPos = prev.indexOf(idx);
      if (existingPos !== -1) {
        // Tapping an already-selected tile deselects it for quick corrections
        puzzleAudio.playSelect();
        return prev.filter((item) => item !== idx);
      }
      puzzleAudio.playSelect();
      return [...prev, idx];
    });
  }, []);

  const handleRemoveSlot = useCallback((slotPos: number) => {
    setFeedback(null);
    puzzleAudio.playSelect();
    setSelectedIndices((prev) => prev.filter((_, idx) => idx !== slotPos));
  }, []);

  const handleBackspace = useCallback(() => {
    setFeedback(null);
    setSelectedIndices((prev) => {
      if (prev.length === 0) return prev;
      puzzleAudio.playSelect();
      return prev.slice(0, -1);
    });
  }, []);

  const handleClear = useCallback(() => {
    setFeedback(null);
    if (selectedIndices.length > 0) {
      puzzleAudio.playSelect();
      setSelectedIndices([]);
    }
  }, [selectedIndices.length]);

  const handleSubmit = useCallback(() => {
    if (currentWord.length < 2) return;
    const accepted = onWordSubmit(currentWord.toLowerCase());
    if (accepted) {
      puzzleAudio.playWordSuccess();
      setSelectedIndices([]);
      setFeedback({ type: 'success', text: `ถูกต้อง! ${currentWord}` });
    } else {
      puzzleAudio.playWrong();
      setFeedback({
        type: 'error',
        text: `คำว่า "${currentWord}" ยังไม่ตรง กดลบเพื่อแก้หรือกดล้างได้`,
      });
    }
  }, [currentWord, onWordSubmit]);

  // Support keyboard input on laptops / school PCs (A-Z, Backspace, Enter, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClear();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
        return;
      }
      if (/^[a-zA-Z]$/.test(e.key)) {
        const upper = e.key.toUpperCase();
        const availableIdx = letters.findIndex(
          (ch, idx) => ch.toUpperCase() === upper && !selectedIndices.includes(idx)
        );
        if (availableIdx !== -1) {
          e.preventDefault();
          handleLetterTap(availableIdx);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [letters, selectedIndices, handleBackspace, handleClear, handleSubmit, handleLetterTap]);

  const isFull = targetLength > 0 && selectedIndices.length === targetLength;

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-3 select-none">
      {/* Live Answer Slots (tap any filled slot to remove that letter) */}
      <div className="w-full rounded-2xl bg-slate-900/90 border border-slate-800 px-3 py-2.5 shadow-xl">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[11px] font-bold text-slate-400">
            👆 แตะตัวอักษรด้านล่างทีละตัว ({selectedIndices.length}/{targetLength})
          </span>
          {selectedIndices.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-300 hover:text-rose-200 cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
              <span>ล้าง</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[44px]">
          {Array.from({ length: Math.max(targetLength, selectedIndices.length) }).map((_, slotIdx) => {
            const pickedLetterIdx = selectedIndices[slotIdx];
            const char = pickedLetterIdx !== undefined ? letters[pickedLetterIdx] : '';
            const hasChar = Boolean(char);
            return (
              <button
                key={`slot-${slotIdx}`}
                type="button"
                disabled={!hasChar}
                onClick={() => handleRemoveSlot(slotIdx)}
                title={hasChar ? 'แตะเพื่อนำตัวอักษรนี้ออก' : undefined}
                className={`w-10 h-11 sm:w-11 sm:h-12 rounded-xl font-black text-lg sm:text-xl font-mono flex items-center justify-center transition-all ${
                  hasChar
                    ? feedback?.type === 'error'
                      ? 'bg-rose-500/20 border-2 border-rose-400 text-rose-200 hover:bg-rose-500/30 active:scale-95 cursor-pointer'
                      : 'bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 shadow-md shadow-amber-500/25 hover:brightness-105 active:scale-95 cursor-pointer'
                    : 'bg-slate-950/70 border-2 border-dashed border-slate-700 text-slate-600 cursor-default'
                }`}
              >
                {char}
              </button>
            );
          })}
        </div>

        {feedback && (
          <p
            role="status"
            className={`mt-2 text-center text-xs font-bold ${
              feedback.type === 'success' ? 'text-emerald-300' : 'text-rose-300'
            }`}
          >
            {feedback.text}
          </p>
        )}
      </div>

      {/* Tap-to-Select Letter Tiles */}
      <div className="w-full rounded-3xl bg-slate-900/85 border border-indigo-500/35 p-3.5 shadow-2xl shadow-indigo-950/40 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {letters.map((letter, idx) => {
            const selectedOrder = selectedIndices.indexOf(idx);
            const isSelected = selectedOrder !== -1;
            return (
              <button
                key={`${letter}-${idx}`}
                type="button"
                onClick={() => handleLetterTap(idx)}
                aria-pressed={isSelected}
                aria-label={`ตัวอักษร ${letter}${isSelected ? ' (เลือกแล้ว แตะเพื่อยกเลิก)' : ''}`}
                className={`relative min-w-[52px] min-h-[52px] sm:min-w-[58px] sm:min-h-[58px] rounded-2xl flex items-center justify-center font-black text-2xl font-mono transition-all active:scale-90 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-800/60 text-slate-500 border-2 border-amber-400/40 shadow-inner'
                    : 'bg-gradient-to-b from-slate-800 to-slate-900 text-white border-2 border-slate-600 hover:border-amber-400 hover:text-amber-300 shadow-lg shadow-slate-950/60'
                }`}
              >
                <span>{letter}</span>
                {isSelected && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black flex items-center justify-center shadow">
                    {selectedOrder + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Action Controls: Shuffle, Backspace, Submit, Hint */}
        <div className="mt-3.5 grid grid-cols-[auto_auto_1fr_auto] items-center gap-2">
          <button
            type="button"
            onClick={() => {
              puzzleAudio.playSelect();
              onShuffle();
            }}
            className="h-12 px-3 rounded-2xl bg-slate-950 border border-slate-700/80 hover:border-amber-400 text-slate-300 hover:text-amber-300 flex flex-col items-center justify-center active:scale-95 transition-all cursor-pointer"
            title="สลับตำแหน่งอักษร"
          >
            <RotateCw className="w-4 h-4" />
            <span className="text-[10px] font-bold">สลับ</span>
          </button>

          <button
            type="button"
            onClick={handleBackspace}
            disabled={selectedIndices.length === 0}
            className="h-12 px-3 rounded-2xl bg-slate-950 border border-slate-700/80 hover:border-rose-400 text-slate-200 hover:text-rose-300 disabled:opacity-40 disabled:cursor-not-allowed flex flex-col items-center justify-center active:scale-95 transition-all cursor-pointer"
            title="ลบตัวอักษรล่าสุด"
          >
            <Delete className="w-4 h-4" />
            <span className="text-[10px] font-bold">ลบ</span>
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={currentWord.length < 2}
            className={`h-12 px-4 rounded-2xl font-black text-sm flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
              isFull
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 shadow-lg shadow-emerald-500/30 cursor-pointer'
                : currentWord.length >= 2
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 shadow-md cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>ตรวจคำตอบ</span>
          </button>

          <button
            type="button"
            onClick={onHint}
            disabled={coins < 20}
            className="h-12 px-3 rounded-2xl bg-slate-950 border border-slate-700/80 hover:border-amber-400 text-amber-300 disabled:opacity-40 flex flex-col items-center justify-center active:scale-95 transition-all cursor-pointer"
            title="เปิดคำใบ้ 1 อักษร (ใช้ 20 เหรียญ)"
          >
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span className="text-[10px] font-bold text-amber-400/90">20 🪙</span>
          </button>
        </div>
      </div>
    </div>
  );
}
