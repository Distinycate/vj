'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type { GrammarCurriculumId, GrammarGameType } from '@/lib/grammar/types';
import {
  GRAMMAR_GAMES_CATALOG,
  buildGrammarDetectiveItems,
  buildPhrasePuzzleItems,
  buildSentenceBuilderItems,
  buildWordClassHunterItems,
  getSharedQuestionPoolForGame,
  getSyntaxTreeItemsForGame,
} from '@/lib/grammar/gameAdapters';
import { WORD_CLASS_LIST, WORD_CLASS_TAXONOMY } from '@/lib/grammar/taxonomy';
import { normalizeAnswerText } from '@/lib/grammar/validation';
import SyntaxTreeVisualizer from './SyntaxTreeVisualizer';
import { puzzleAudio } from '@/lib/puzzle/puzzleAudio';

interface GrammarGameRunnerProps {
  gameType: GrammarGameType;
}

export default function GrammarGameRunner({ gameType }: GrammarGameRunnerProps) {
  const meta =
    GRAMMAR_GAMES_CATALOG.find((g) => g.id === gameType) ?? GRAMMAR_GAMES_CATALOG[0];

  const [curriculum, setCurriculum] = useState<GrammarCurriculumId | 'all'>(
    meta.curriculumFocus === 'both' ? 'all' : meta.curriculumFocus,
  );
  const [soundOn, setSoundOn] = useState(true);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
    detail: string;
  } | null>(null);
  const [selectedWordTokens, setSelectedWordTokens] = useState<string[]>([]);

  const curFilter = curriculum === 'all' ? undefined : curriculum;

  const wchItems = useMemo(
    () => (gameType === 'word-class-hunter' ? buildWordClassHunterItems(curFilter, 12) : []),
    [gameType, curFilter],
  );
  const sbItems = useMemo(
    () => (gameType === 'sentence-builder' ? buildSentenceBuilderItems(curFilter, 12) : []),
    [gameType, curFilter],
  );
  const ppItems = useMemo(
    () => (gameType === 'phrase-puzzle' ? buildPhrasePuzzleItems(curFilter, 12) : []),
    [gameType, curFilter],
  );
  const gdItems = useMemo(
    () => (gameType === 'grammar-detective' ? buildGrammarDetectiveItems(curFilter, 12) : []),
    [gameType, curFilter],
  );
  const stItems = useMemo(
    () => (gameType === 'syntax-tree-builder' ? getSyntaxTreeItemsForGame(curFilter, 10) : []),
    [gameType, curFilter],
  );
  const mcqItems = useMemo(
    () =>
      gameType === 'transformation-challenge' ||
      gameType === 'sentence-decoder' ||
      gameType === 'grammar-boss-battle'
        ? getSharedQuestionPoolForGame(gameType, curFilter, 12)
        : [],
    [gameType, curFilter],
  );

  const totalItems =
    wchItems.length ||
    sbItems.length ||
    ppItems.length ||
    gdItems.length ||
    stItems.length ||
    mcqItems.length;

  const isFinished = totalItems > 0 && index >= totalItems;

  const recordOutcome = (correct: boolean, message: string, detail: string) => {
    if (feedback) return;
    if (soundOn) {
      if (correct) puzzleAudio.playWordSuccess();
      else puzzleAudio.playSelect();
    }
    setAnsweredCount((c) => c + 1);
    if (correct) setScore((s) => s + 1);
    setFeedback({ correct, message, detail });
  };

  const nextItem = () => {
    setFeedback(null);
    setSelectedWordTokens([]);
    setIndex((i) => i + 1);
  };

  const resetGame = () => {
    setIndex(0);
    setScore(0);
    setAnsweredCount(0);
    setFeedback(null);
    setSelectedWordTokens([]);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/grammar/games"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับศูนย์เกม</span>
        </Link>

        <div className="flex items-center gap-2">
          <select
            aria-label="เลือกหลักสูตรสำหรับเกม"
            value={curriculum}
            onChange={(e) => {
              setCurriculum(e.target.value as GrammarCurriculumId | 'all');
              resetGame();
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200"
          >
            <option value="all">ทุกหลักสูตร (ม.1–6)</option>
            <option value="foundation">Foundation (ม.1–3)</option>
            <option value="advanced">Advanced (ม.4–6)</option>
          </select>

          <button
            type="button"
            onClick={() => setSoundOn((v) => !v)}
            aria-label={soundOn ? 'ปิดเสียงเอฟเฟกต์' : 'เปิดเสียงเอฟเฟกต์'}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Header */}
      <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white">{meta.titleEn}</h1>
          <p className="text-xs sm:text-sm font-bold text-emerald-300">
            {meta.titleTh} ({meta.targetGradesTh})
          </p>
          <p className="text-xs text-slate-400 mt-1">{meta.descriptionTh}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">คะแนน</p>
          <p className="text-xl font-black text-emerald-400">
            {score} / {answeredCount}
          </p>
        </div>
      </section>

      {totalItems === 0 ? (
        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-8 text-center space-y-2">
          <p className="text-sm font-bold text-slate-300">
            ยังไม่มีโจทย์ที่เผยแพร่สำหรับตัวกรองนี้
          </p>
          <button
            type="button"
            onClick={() => setCurriculum('all')}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black cursor-pointer"
          >
            แสดงทุกหลักสูตร
          </button>
        </div>
      ) : isFinished ? (
        <div className="rounded-3xl bg-slate-900/90 border border-emerald-500/40 p-8 text-center space-y-4">
          <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
          <h2 className="text-2xl font-black text-white">จบเกมแล้ว!</h2>
          <p className="text-base font-bold text-emerald-300">
            คุณตอบถูก {score} จาก {totalItems} ข้อ ({Math.round((score / totalItems) * 100)}%)
          </p>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>เล่นใหม่อีกครั้ง</span>
          </button>
        </div>
      ) : (
        <section className="rounded-3xl bg-slate-900/90 border border-slate-800 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>ข้อที่ {index + 1} / {totalItems}</span>
          </div>

          {/* 1. WORD CLASS HUNTER */}
          {gameType === 'word-class-hunter' && wchItems[index] && (() => {
            const item = wchItems[index];
            return (
              <div className="space-y-4">
                <p className="text-sm font-bold text-sky-300">
                  คำที่ไฮไลต์สีเหลืองในประโยคนี้ทำหน้าที่เป็นชนิดคำ (Word Class) ใด?
                </p>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-wrap gap-2">
                  {item.tokens.map((t) => (
                    <span
                      key={t.index}
                      className={`px-2.5 py-1 rounded-lg text-base font-bold ${
                        t.index === item.targetTokenIndex
                          ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300'
                          : 'bg-slate-900 text-slate-200'
                      }`}
                    >
                      {t.text}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-400">คำแปล: {item.translationTh}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {WORD_CLASS_LIST.slice(0, 11).map((wc) => (
                    <button
                      key={wc.id}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() =>
                        recordOutcome(
                          wc.id === item.correctWordClass,
                          wc.id === item.correctWordClass
                            ? `ถูกต้อง! "${item.targetWord}" เป็น ${wc.id} (${wc.th})`
                            : `ยังไม่ถูก — "${item.targetWord}" เป็น ${item.correctWordClass} (${WORD_CLASS_TAXONOMY[item.correctWordClass as keyof typeof WORD_CLASS_TAXONOMY]?.th ?? ''})`,
                          item.explanationTh,
                        )
                      }
                      className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-left text-xs font-bold text-white cursor-pointer"
                    >
                      <span className="text-emerald-300">{wc.id}</span> • {wc.th}
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* 2. SENTENCE BUILDER */}
          {gameType === 'sentence-builder' && sbItems[index] && (() => {
            const item = sbItems[index];
            const available = item.chunks.filter(
              (c, idx) =>
                selectedWordTokens.filter((s) => s === `${idx}:${c}`).length === 0,
            );
            const builtSentence = selectedWordTokens
              .map((s) => s.split(':').slice(1).join(':'))
              .join(' ');
            return (
              <div className="space-y-4">
                <p className="text-sm font-bold text-white">{item.promptTh}</p>
                <div className="min-h-14 p-3 rounded-2xl bg-slate-950 border border-slate-700 flex flex-wrap gap-2 items-center">
                  {selectedWordTokens.length === 0 ? (
                    <span className="text-xs text-slate-500">คลิกคำด้านล่างเพื่อเรียงประโยค...</span>
                  ) : (
                    selectedWordTokens.map((tokKey) => {
                      const word = tokKey.split(':').slice(1).join(':');
                      return (
                        <button
                          key={tokKey}
                          type="button"
                          disabled={Boolean(feedback)}
                          onClick={() =>
                            setSelectedWordTokens((prev) => prev.filter((k) => k !== tokKey))
                          }
                          className="px-3 py-1.5 rounded-xl bg-sky-500/20 border border-sky-400 text-sm font-bold text-white cursor-pointer"
                        >
                          {word}
                        </button>
                      );
                    })
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.chunks.map((c, idx) => {
                    const tokKey = `${idx}:${c}`;
                    const used = selectedWordTokens.includes(tokKey);
                    if (used) return null;
                    return (
                      <button
                        key={tokKey}
                        type="button"
                        disabled={Boolean(feedback)}
                        onClick={() => setSelectedWordTokens((prev) => [...prev, tokKey])}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-sm font-bold text-slate-100 cursor-pointer"
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={Boolean(feedback) || available.length > 0}
                    onClick={() => {
                      const normBuilt = normalizeAnswerText(builtSentence);
                      const ok = item.acceptedSentences.some(
                        (acc) => normalizeAnswerText(acc) === normBuilt,
                      );
                      recordOutcome(
                        ok,
                        ok ? 'เรียงประโยคถูกต้อง!' : `คำตอบที่ถูก: ${item.acceptedSentences[0]}`,
                        item.explanationTh,
                      );
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-500 disabled:opacity-40 text-slate-950 text-xs font-black cursor-pointer"
                  >
                    ตรวจประโยค
                  </button>
                </div>
              </div>
            );
          })()}

          {/* 3. PHRASE PUZZLE */}
          {gameType === 'phrase-puzzle' && ppItems[index] && (() => {
            const item = ppItems[index];
            const cats: Array<{ id: 'NP' | 'VP' | 'AdjP' | 'AdvP' | 'PP'; label: string }> = [
              { id: 'NP', label: 'NP (นามวลี)' },
              { id: 'VP', label: 'VP (กริยาวลี)' },
              { id: 'AdjP', label: 'AdjP (คุณศัพท์วลี)' },
              { id: 'AdvP', label: 'AdvP (กริยาวิเศษณ์วลี)' },
              { id: 'PP', label: 'PP (บุพบทวลี)' },
            ];
            return (
              <div className="space-y-4">
                <p className="text-sm font-bold text-sky-300">
                  กลุ่มคำว่า <span className="text-amber-300 underline">&ldquo;{item.targetPhraseText}&rdquo;</span> ในประโยคนี้เป็นวลีชนิดใด?
                </p>
                <p className="text-base font-bold text-white bg-slate-950 p-4 rounded-xl border border-slate-800">
                  {item.sentence}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {cats.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() =>
                        recordOutcome(
                          c.id === item.correctCategory,
                          c.id === item.correctCategory
                            ? `ถูกต้อง! เป็น ${c.label}`
                            : `ยังไม่ถูก — คำตอบคือ ${item.correctCategory}`,
                          item.explanationTh,
                        )
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-white cursor-pointer"
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* 4. SYNTAX TREE BUILDER */}
          {gameType === 'syntax-tree-builder' && stItems[index] && (() => {
            const item = stItems[index];
            return (
              <div className="space-y-4">
                <p className="text-sm font-bold text-sky-300">
                  ศึกษาโครงสร้างแผนภูมิต้นไม้และกดยืนยันความเข้าใจ (หรือตรวจ Bracket Notation)
                </p>
                <SyntaxTreeVisualizer tree={item.tree} />
                <button
                  type="button"
                  disabled={Boolean(feedback)}
                  onClick={() =>
                    recordOutcome(
                      true,
                      'วิเคราะห์โครงสร้างต้นไม้เรียบร้อย!',
                      `Bracket: ${item.tree.bracketNotation}`,
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black cursor-pointer"
                >
                  ฉันเข้าใจโครงสร้างนี้แล้ว (+1)
                </button>
              </div>
            );
          })()}

          {/* 5. GRAMMAR DETECTIVE */}
          {gameType === 'grammar-detective' && gdItems[index] && (() => {
            const item = gdItems[index];
            return (
              <div className="space-y-4">
                <p className="text-sm font-bold text-rose-300">
                  ตรวจสอบประโยคต่อไปนี้ว่ามีจุดผิดไวยากรณ์หรือไม่:
                </p>
                <p className="text-base font-bold text-white bg-slate-950 p-4 rounded-xl border border-slate-800">
                  {item.sentence}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {item.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() =>
                        recordOutcome(
                          opt.id === item.correctOptionId,
                          opt.id === item.correctOptionId
                            ? 'จับจุดได้แม่นยำ!'
                            : `ยังไม่ถูก — รูปที่ถูกต้องคือ: ${item.correctedSentence}`,
                          item.whyTh,
                        )
                      }
                      className="text-left px-4 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-white cursor-pointer"
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* 6, 7, 8: TRANSFORMATION / DECODER / BOSS BATTLE */}
          {(gameType === 'transformation-challenge' ||
            gameType === 'sentence-decoder' ||
            gameType === 'grammar-boss-battle') &&
            mcqItems[index] &&
            (() => {
              const q = mcqItems[index];
              return (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>บทเรียน: {q.lessonId} • {q.difficulty}</span>
                  </div>
                  <p className="text-base font-bold text-white">{q.promptTh}</p>
                  {q.promptEn && <p className="text-sm text-sky-300">{q.promptEn}</p>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options?.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(feedback)}
                        onClick={() => {
                          const ok = q.acceptedAnswers.some(
                            (a) => normalizeAnswerText(a) === normalizeAnswerText(opt.id),
                          );
                          recordOutcome(
                            ok,
                            ok ? 'ถูกต้อง!' : `ยังไม่ถูก — คำตอบที่ถูกคือ ${q.acceptedAnswers.join(' / ')}`,
                            q.explanationTh,
                          );
                        }}
                        className="text-left px-4 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-semibold text-white cursor-pointer flex items-start gap-2"
                      >
                        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 text-[11px] font-black">
                          {opt.label}
                        </span>
                        <span>{opt.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}

          {feedback && (
            <div
              className={`p-4 rounded-2xl border space-y-2 ${
                feedback.correct
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                  : 'bg-rose-950/40 border-rose-500/40 text-rose-100'
              }`}
            >
              <div className="flex items-center gap-2 font-black text-sm">
                {feedback.correct ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-400" />
                )}
                <span>{feedback.message}</span>
              </div>
              <p className="text-xs text-slate-200">{feedback.detail}</p>
              <button
                type="button"
                onClick={nextItem}
                className="px-4 py-2 rounded-xl bg-white text-slate-950 text-xs font-black cursor-pointer"
              >
                ข้อถัดไป →
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
