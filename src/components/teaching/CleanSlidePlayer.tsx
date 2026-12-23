'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookA,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Dices,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  Moon,
  Radio,
  Sun,
  Volume2,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import type { TeachingLesson, TeachingSlide, TeachingStepKind } from '@/data/teaching/types';
import { POS_COLOR_MAP } from '@/data/teaching/posColors';
import { speakWithWebSpeech } from '@/utils/audio';

interface CleanSlidePlayerProps {
  lesson: TeachingLesson;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isCompleted: boolean;
  onToggleCompleted: () => void;
  onOpenVerbBank: () => void;
  onOpenWheel: () => void;
  onToggleLivePoll: () => void;
  onSlideContextChange?: (label: string, defaultCorrect?: 'A' | 'B' | 'C' | 'D') => void;
  onExit: () => void;
}

const STEP_LABELS: Record<TeachingStepKind, string> = {
  warmup: 'วอร์มอัพ',
  concept: 'เนื้อหา',
  practice: 'แบบฝึกหัด',
};

function playAudioOrTts(text: string, audioUrl?: string) {
  if (audioUrl) {
    const audio = new Audio(audioUrl);
    audio.play().catch(() => speakWithWebSpeech(text));
    return;
  }
  speakWithWebSpeech(text);
}

function getSlideSpeakText(slide: TeachingSlide): string | null {
  if (slide.kind === 'concept' && slide.examples?.[0]) {
    return slide.examples[0].speakText || slide.examples[0].en;
  }
  if (slide.kind === 'pos' && slide.sentences[0]) {
    return slide.sentences[0].speakText;
  }
  if (slide.kind === 'phonics' && slide.items[0]) {
    return slide.items[0].exampleWord;
  }
  if (slide.kind === 'exercise') {
    return slide.speakText || slide.promptEn;
  }
  return null;
}

export default function CleanSlidePlayer({
  lesson,
  darkMode,
  onToggleDarkMode,
  isCompleted,
  onToggleCompleted,
  onOpenVerbBank,
  onOpenWheel,
  onToggleLivePoll,
  onSlideContextChange,
  onExit,
}: CleanSlidePlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const slides = lesson.slides;
  const safeIndex = Math.min(Math.max(0, currentIndex), Math.max(0, slides.length - 1));
  const slide = slides[safeIndex];

  const firstPracticeIdx = useMemo(
    () => slides.findIndex((s) => s.step === 'practice'),
    [slides]
  );

  useEffect(() => {
    setRevealed(false);
    if (slide && onSlideContextChange) {
      const defChoice = slide.kind === 'exercise' || slide.kind === 'onet-real' ? slide.correctKey : undefined;
      onSlideContextChange(`${lesson.id} ${lesson.titleTh} • ${slide.title}`, defChoice);
    }
  }, [safeIndex, slide, lesson.id, lesson.titleTh, onSlideContextChange]);

  const goPrev = useCallback(() => setCurrentIndex((i) => Math.max(0, i - 1)), []);
  const goNext = useCallback(() => setCurrentIndex((i) => Math.min(slides.length - 1, i + 1)), [slides.length]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => undefined);
    } else {
      document.exitFullscreen?.().catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'r' && (slide?.kind === 'exercise' || slide?.kind === 'onet-real')) {
        setRevealed((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, toggleFullscreen, slide?.kind]);

  if (!slide) {
    return null;
  }

  const speakText = getSlideSpeakText(slide);

  const shellCls = darkMode
    ? 'bg-slate-950 text-slate-100'
    : 'bg-slate-50 text-slate-900';
  const cardCls = darkMode
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';
  const barCls = darkMode
    ? 'bg-slate-900/95 border-slate-800 text-slate-200'
    : 'bg-white/95 border-slate-200 text-slate-700';
  const subTextCls = darkMode ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className={`min-h-screen flex flex-col ${shellCls}`}>
      {/* Slim Top Bar */}
      <header className={`h-14 shrink-0 px-4 border-b flex items-center justify-between gap-3 ${barCls}`}>
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-slate-200/60 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">สารบัญ</span>
          </button>
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
            {lesson.id}
          </span>
          <span className="font-bold text-sm sm:text-base truncate">{lesson.titleTh}</span>
        </div>

        {/* 3-step indicator */}
        <div className="hidden md:flex items-center gap-1.5 text-xs font-bold shrink-0">
          {(['warmup', 'concept', 'practice'] as TeachingStepKind[]).map((stepKey) => {
            const active = slide.step === stepKey;
            const clickable =
              (stepKey === 'warmup' && lesson.hasVerbBankShortcut) ||
              (stepKey === 'concept' && safeIndex !== 0) ||
              (stepKey === 'practice' && firstPracticeIdx >= 0);
            return (
              <button
                key={stepKey}
                type="button"
                disabled={!clickable && !active}
                onClick={() => {
                  if (stepKey === 'warmup') onOpenVerbBank();
                  else if (stepKey === 'concept') setCurrentIndex(0);
                  else if (stepKey === 'practice' && firstPracticeIdx >= 0) setCurrentIndex(firstPracticeIdx);
                }}
                className={`px-3 py-1 rounded-full border transition cursor-pointer disabled:opacity-40 disabled:cursor-default ${
                  active
                    ? 'bg-blue-700 text-white border-blue-700'
                    : darkMode
                      ? 'bg-slate-800 border-slate-700 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {STEP_LABELS[stepKey]}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-xs font-mono font-bold tabular-nums ${subTextCls}`}>
            {safeIndex + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={onToggleCompleted}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border cursor-pointer ${
              isCompleted
                ? 'bg-green-50 text-green-700 border-green-300'
                : darkMode
                  ? 'bg-slate-800 text-slate-300 border-slate-700'
                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
            }`}
            title="บันทึกสถานะการสอนบทนี้"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isCompleted ? 'สอนแล้ว' : 'ติ๊กสอนแล้ว'}</span>
          </button>
        </div>
      </header>

      {/* Main Slide Canvas (~90% screen) */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        <div
          className={`w-full max-w-5xl rounded-2xl border shadow-sm p-6 sm:p-10 md:p-12 space-y-6 ${cardCls}`}
        >
          {/* Slide Header */}
          <div className="space-y-1.5 border-b border-slate-200/70 pb-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-snug">
              {slide.title}
            </h1>
            {'subtitle' in slide && slide.subtitle && (
              <p className={`text-base sm:text-lg font-medium ${subTextCls}`}>{slide.subtitle}</p>
            )}
          </div>

          {/* Slide Body — renders ONLY current slide */}
          {slide.kind === 'concept' && (
            <div className="space-y-6">
              {slide.formula && (
                <div className="rounded-xl bg-blue-50 border border-blue-200 px-5 py-3.5 text-xl sm:text-2xl font-bold text-blue-800 text-center">
                  {slide.formula}
                </div>
              )}

              <ul className="space-y-3 text-lg sm:text-xl leading-relaxed">
                {slide.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-2.5 w-2 h-2 rounded-full bg-blue-700 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {slide.examples && slide.examples.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  {slide.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border px-4 py-3.5 flex items-center justify-between gap-3 ${
                        darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <p className="text-xl sm:text-2xl font-bold text-blue-700">{ex.en}</p>
                        <p className={`text-base sm:text-lg ${subTextCls}`}>{ex.th}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => playAudioOrTts(ex.speakText || ex.en, ex.audioUrl)}
                        className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-blue-700 hover:border-blue-300 cursor-pointer shrink-0"
                        title="ฟังเสียงอ่าน"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {slide.warningTh && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-red-800 text-base sm:text-lg">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{slide.warningTh}</span>
                </div>
              )}

              {slide.tipTh && (
                <div className="rounded-xl bg-blue-50/70 border border-blue-200 px-4 py-3 flex items-start gap-2.5 text-blue-900 text-base sm:text-lg">
                  <Lightbulb className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{slide.tipTh}</span>
                </div>
              )}
            </div>
          )}

          {slide.kind === 'table' && (
            <div className="space-y-5">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-blue-700 text-sm sm:text-base font-bold text-blue-800">
                      {slide.headers.map((h, i) => (
                        <th key={i} className="py-3 px-3">
                          {h}
                        </th>
                      ))}
                      {typeof slide.speakColumnIndex === 'number' && <th className="py-3 px-3 w-12" />}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-lg sm:text-xl">
                    {slide.rows.map((row, ri) => (
                      <tr key={ri} className={darkMode ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'}>
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`py-3.5 px-3 ${ci === 0 ? 'font-bold text-blue-700' : ''}`}
                          >
                            {cell}
                          </td>
                        ))}
                        {typeof slide.speakColumnIndex === 'number' && (
                          <td className="py-3.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => speakWithWebSpeech(row[slide.speakColumnIndex!])}
                              className="p-2 rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                              title="ฟังเสียง"
                            >
                              <Volume2 className="w-5 h-5" />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {slide.tipTh && (
                <div className="rounded-xl bg-blue-50/70 border border-blue-200 px-4 py-3 flex items-start gap-2.5 text-blue-900 text-base sm:text-lg">
                  <Lightbulb className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{slide.tipTh}</span>
                </div>
              )}
            </div>
          )}

          {slide.kind === 'phonics' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {slide.items.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => playAudioOrTts(item.exampleWord, item.audioUrl)}
                    className={`text-left rounded-2xl border p-4 transition hover:border-blue-400 hover:shadow-sm cursor-pointer ${
                      darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-3xl font-black text-blue-700 font-mono">{item.symbol}</span>
                      <Volume2 className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="mt-2 text-base font-semibold">
                      เสียง: {item.soundTh} {item.ipa && <span className={subTextCls}>{item.ipa}</span>}
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-200/70 flex items-baseline justify-between">
                      <span className="text-2xl font-bold">{item.exampleWord}</span>
                      <span className={`text-sm ${subTextCls}`}>{item.exampleMeaningTh}</span>
                    </div>
                  </button>
                ))}
              </div>
              {slide.tipTh && (
                <div className="rounded-xl bg-blue-50/70 border border-blue-200 px-4 py-3 flex items-start gap-2.5 text-blue-900 text-base sm:text-lg">
                  <Lightbulb className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{slide.tipTh}</span>
                </div>
              )}
            </div>
          )}

          {slide.kind === 'pos' && (
            <div className="space-y-6">
              {/* POS Legend */}
              <div className="flex flex-wrap gap-2">
                {slide.legendTags.map((tag) => {
                  const st = POS_COLOR_MAP[tag];
                  return (
                    <span
                      key={tag}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${st.bgClass} ${st.textClass} ${st.borderClass}`}
                    >
                      <span className={`px-1.5 py-0.5 rounded text-[10px] ${st.badgeClass}`}>{st.tag}</span>
                      {st.labelTh}
                    </span>
                  );
                })}
              </div>

              {/* Color-coded sentences */}
              <div className="space-y-5">
                {slide.sentences.map((sent, si) => (
                  <div
                    key={si}
                    className={`rounded-2xl border p-5 space-y-3 ${
                      darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap gap-2.5">
                        {sent.tokens.map((tok, ti) => {
                          if (!tok.pos) {
                            return (
                              <span key={ti} className="text-2xl sm:text-3xl font-bold px-1 py-1">
                                {tok.text}
                              </span>
                            );
                          }
                          const st = POS_COLOR_MAP[tok.pos];
                          return (
                            <span
                              key={ti}
                              className={`inline-flex flex-col items-center px-3 py-1.5 rounded-xl border ${st.bgClass} ${st.borderClass}`}
                            >
                              <span className={`text-2xl sm:text-3xl font-bold ${st.textClass}`}>
                                {tok.text}
                              </span>
                              <span className={`mt-1 text-[11px] font-black px-2 py-0.5 rounded-full ${st.badgeClass}`}>
                                {st.tag} · {st.labelTh}
                              </span>
                            </span>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakWithWebSpeech(sent.speakText)}
                        className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-blue-700 cursor-pointer shrink-0"
                        title="ฟังเสียงประโยค"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>
                    <p className={`text-lg sm:text-xl font-medium ${subTextCls}`}>{sent.th}</p>
                  </div>
                ))}
              </div>

              {slide.tipTh && (
                <div className="rounded-xl bg-blue-50/70 border border-blue-200 px-4 py-3 flex items-start gap-2.5 text-blue-900 text-base sm:text-lg">
                  <Lightbulb className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{slide.tipTh}</span>
                </div>
              )}
            </div>
          )}

          {slide.kind === 'exercise' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-2xl sm:text-3xl font-bold leading-snug">{slide.promptEn}</p>
                {slide.promptTh && <p className={`text-lg sm:text-xl ${subTextCls}`}>{slide.promptTh}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {slide.options.map((opt) => {
                  const isCorrect = revealed && opt.key === slide.correctKey;
                  return (
                    <div
                      key={opt.key}
                      className={`rounded-2xl border-2 px-5 py-4 flex items-center gap-3.5 text-xl sm:text-2xl font-semibold transition ${
                        isCorrect
                          ? 'bg-green-50 border-green-600 text-green-900'
                          : darkMode
                            ? 'bg-slate-800 border-slate-700 text-slate-100'
                            : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center text-base font-black shrink-0 ${
                          isCorrect ? 'bg-green-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span>{opt.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setRevealed((v) => !v)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
                    revealed
                      ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                      : 'bg-green-700 text-white hover:bg-green-800'
                  }`}
                >
                  {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {revealed ? 'ซ่อนเฉลย' : 'แสดงเฉลย (กด R)'}
                </button>
              </div>

              {revealed && (
                <div className="rounded-xl bg-green-50 border border-green-300 px-5 py-4 text-green-900 text-lg leading-relaxed">
                  <strong>เฉลยข้อ {slide.correctKey}:</strong> {slide.explanationTh}
                </div>
              )}
            </div>
          )}

          {slide.kind === 'onet-real' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold border border-blue-200">
                  O-NET ปี {slide.year}
                </span>
                <span className={`font-semibold ${subTextCls}`}>
                  {slide.partLabel} • ข้อที่ {slide.questionNumber}
                </span>
                <a
                  href={slide.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto text-blue-700 font-bold underline"
                >
                  เปิด PDF ข้อสอบจริง
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {slide.options.map((opt) => {
                  const isCorrect = revealed && opt.key === slide.correctKey;
                  return (
                    <div
                      key={opt.key}
                      className={`rounded-2xl border-2 px-5 py-4 flex items-center gap-3 text-xl font-bold ${
                        isCorrect
                          ? 'bg-green-50 border-green-600 text-green-900'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <span className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-sm font-black">
                        {opt.key}
                      </span>
                      <span>{opt.label}</span>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setRevealed((v) => !v)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 text-white text-sm font-bold cursor-pointer"
              >
                {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {revealed ? 'ซ่อนเฉลย' : 'แสดงเฉลย'}
              </button>
              {revealed && (
                <div className="rounded-xl bg-green-50 border border-green-300 px-5 py-4 text-green-900 text-lg">
                  <strong>เฉลยข้อ {slide.correctKey}:</strong> {slide.explanationTh}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Slim Bottom Control Bar (Only essential teaching tools) */}
      <footer className={`h-14 shrink-0 px-4 border-t flex items-center justify-between gap-2 ${barCls}`}>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={goPrev}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs sm:text-sm font-bold disabled:opacity-35 hover:bg-slate-100 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> ก่อนหน้า
          </button>
          <button
            type="button"
            disabled={safeIndex >= slides.length - 1}
            onClick={goNext}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-blue-700 text-white text-xs sm:text-sm font-bold disabled:opacity-35 hover:bg-blue-800 cursor-pointer"
          >
            ถัดไป <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {speakText && (
            <button
              type="button"
              onClick={() => speakWithWebSpeech(speakText)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold hover:bg-slate-100 cursor-pointer"
              title="อ่านออกเสียงสไลด์นี้"
            >
              <Volume2 className="w-4 h-4" /> <span className="hidden sm:inline">เสียง</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenVerbBank}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold hover:bg-slate-100 cursor-pointer"
            title="เปิดคลังกริยา 3 ช่อง A–Z"
          >
            <BookA className="w-4 h-4" /> <span className="hidden sm:inline">กริยา 3 ช่อง</span>
          </button>
          <button
            type="button"
            onClick={onOpenWheel}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold hover:bg-slate-100 cursor-pointer"
            title="สุ่มชื่อนักเรียนในห้อง"
          >
            <Dices className="w-4 h-4" /> <span className="hidden sm:inline">สุ่มชื่อ</span>
          </button>
          <button
            type="button"
            onClick={onToggleLivePoll}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-blue-300 bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 cursor-pointer"
            title="เปิด/ขยาย Live Poll"
          >
            <Radio className="w-4 h-4" /> <span className="hidden sm:inline">Live Poll</span>
          </button>
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 cursor-pointer"
            title="สลับโหมดสว่าง/มืด"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 cursor-pointer"
            title="ขยายเต็มจอ (F)"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </footer>
    </div>
  );
}
