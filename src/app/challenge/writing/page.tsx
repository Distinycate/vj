'use client';

import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  PenTool,
  Plus,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { WRITING_TASKS } from '@/data/skills/writingTasks';
import type { CefrBand } from '@/data/grammar/types';
import {
  analyzeThaiLearnerWriting,
  type WritingEvaluationResult,
} from '@/lib/writing/thaiL1Checker';
import {
  CEFR_BAND_ORDER,
  loadSkillRecords,
  saveSkillCompletionAsync,
  syncSkillRecordsFromServer,
} from '@/lib/skills/cefrProgress';

const BAND_COLORS: Record<CefrBand, string> = {
  'Pre-A1': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  A1: 'bg-sky-100 text-sky-800 border-sky-200',
  A2: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  B1: 'bg-amber-100 text-amber-900 border-amber-200',
  B2: 'bg-rose-100 text-rose-800 border-rose-200',
  C1: 'bg-violet-100 text-violet-900 border-violet-200',
  C2: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-200',
};

const emptySubscribe = () => () => {};

function readCompletedWritingMap(): Record<string, number> {
  const records = loadSkillRecords().filter((r) => r.skill === 'writing');
  const map: Record<string, number> = {};
  for (const r of records) {
    map[r.itemId] = Math.max(map[r.itemId] ?? 0, r.scorePercent);
  }
  return map;
}

function getWritingDraftKey(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem('vocab_journey_student');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return typeof parsed?.id === 'string' && parsed.id.trim()
      ? `vj_writing_drafts_v1:${parsed.id.trim()}`
      : null;
  } catch {
    return null;
  }
}

function loadWritingDrafts(): Record<string, string> {
  const key = getWritingDraftKey();
  if (!key) return {};
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function WritingStudioPage() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const [bandFilter, setBandFilter] = useState<'ALL' | CefrBand>('ALL');
  const [selectedId, setSelectedId] = useState<string>(WRITING_TASKS[0].id);
  const [draftsByTask, setDraftsByTask] = useState<Record<string, string>>({});
  const [evaluation, setEvaluation] = useState<WritingEvaluationResult | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [sessionScores, setSessionScores] = useState<Record<string, number>>({});

  useEffect(() => {
    setDraftsByTask(loadWritingDrafts());
    syncSkillRecordsFromServer().then((recs) => {
      const map: Record<string, number> = {};
      for (const r of recs) {
        if (r.skill === 'writing') {
          map[r.itemId] = Math.max(map[r.itemId] ?? 0, r.scorePercent);
        }
      }
      setSessionScores((prev) => ({ ...map, ...prev }));
    });
  }, []);

  const completedIds = useMemo(() => {
    const persisted = isClient ? readCompletedWritingMap() : {};
    const merged: Record<string, number> = { ...persisted };
    for (const [id, score] of Object.entries(sessionScores)) {
      merged[id] = Math.max(merged[id] ?? 0, score);
    }
    return merged;
  }, [isClient, sessionScores]);

  const filteredTasks = useMemo(
    () =>
      bandFilter === 'ALL'
        ? WRITING_TASKS
        : WRITING_TASKS.filter((t) => t.cefrBand === bandFilter),
    [bandFilter],
  );

  const currentTask = useMemo(
    () =>
      filteredTasks.find((t) => t.id === selectedId) ??
      filteredTasks[0] ??
      WRITING_TASKS[0],
    [filteredTasks, selectedId],
  );

  const draft = draftsByTask[currentTask.id] ?? '';

  const setDraft = (updater: string | ((prev: string) => string)) => {
    setDraftsByTask((prevMap) => {
      const prevVal = prevMap[currentTask.id] ?? '';
      const nextVal = typeof updater === 'function' ? updater(prevVal) : updater;
      const nextMap = { ...prevMap, [currentTask.id]: nextVal };
      const key = getWritingDraftKey();
      if (key) {
        try {
          window.localStorage.setItem(key, JSON.stringify(nextMap));
        } catch {
          // Ignore quota errors
        }
      }
      return nextMap;
    });
  };

  const liveWordCount = useMemo(() => {
    const trimmed = draft.trim();
    return trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
  }, [draft]);

  const selectTask = (id: string) => {
    if (id === selectedId) return;
    setSelectedId(id);
    setEvaluation(null);
    setShowModel(false);
    setSavedNotice(null);
    setSaveError(null);
  };

  const handleInsertStarter = (starter: string) => {
    setDraft((prev) => {
      if (!prev.trim()) return starter;
      const needsSpace = !/\s$/.test(prev);
      return `${prev}${needsSpace ? ' ' : ''}${starter}`;
    });
    setEvaluation(null);
    setSavedNotice(null);
    setSaveError(null);
  };

  const handleCheckWriting = async () => {
    const result = analyzeThaiLearnerWriting(draft, {
      minWords: currentTask.minWords,
      expectedConnectors: currentTask.expectedConnectors,
      checkHedging: currentTask.checkHedging,
    });
    setEvaluation(result);
    setSavedNotice(null);
    setSaveError(null);

    if (result.wordCount > 0) {
      setIsSaving(true);
      const saveRes = await saveSkillCompletionAsync({
        skill: 'writing',
        itemId: currentTask.id,
        cefrBand: currentTask.cefrBand,
        scorePercent: result.estimatedScorePercent,
      });
      setIsSaving(false);

      if (saveRes.ok) {
        setSessionScores((prev) => ({
          ...prev,
          [currentTask.id]: Math.max(prev[currentTask.id] ?? 0, result.estimatedScorePercent),
        }));
        setSavedNotice(
          `บันทึกผลฝึกการเขียน (ประเมินตนเอง) แล้ว (${result.estimatedScorePercent}%)`
        );
      } else {
        setSaveError(saveRes.error || 'บันทึกผลฝึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง (ร่างงานเขียนยังอยู่ครบ)');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-indigo-700 bg-slate-100 hover:bg-indigo-50 px-3 py-1.5 rounded-xl transition"
            >
              <ArrowLeft className="w-4 h-4" />
              หน้าหลัก
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <PenTool className="w-5 h-5 text-violet-600" />
                Guided Writing Studio & Thai L1 Checker (Pre-A1 → B2)
              </h1>
              <p className="text-xs text-slate-500">
                ฝึกเขียนทีละขั้นพร้อมระบบตรวจจุดผิดพลาดพบบ่อยของนักเรียนไทย (Zero-Copula, Double Conjunction, B2 Hedging)
              </p>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-violet-50 text-violet-700 border border-violet-200">
            ฝึกแล้ว {Object.keys(completedIds).length}/{WRITING_TASKS.length} ชิ้นงาน
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
        {/* CEFR Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setBandFilter('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
              bandFilter === 'ALL'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            ทุกระดับ ({WRITING_TASKS.length})
          </button>
          {CEFR_BAND_ORDER.map((band) => {
            const count = WRITING_TASKS.filter((t) => t.cefrBand === band).length;
            return (
              <button
                key={band}
                type="button"
                onClick={() => {
                  setBandFilter(band);
                  const first = WRITING_TASKS.find((t) => t.cefrBand === band);
                  if (first) selectTask(first.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                  bandFilter === band
                    ? 'bg-violet-600 text-white border-violet-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {band} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Task Sidebar */}
          <aside className="lg:col-span-4 space-y-2.5">
            {filteredTasks.map((task) => {
              const isSelected = task.id === currentTask.id;
              const bestScore = completedIds[task.id];
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => selectTask(task.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition ${
                    isSelected
                      ? 'bg-violet-50/80 border-violet-400 shadow-sm ring-2 ring-violet-100'
                      : 'bg-white border-slate-200 hover:border-violet-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[11px] font-black px-2 py-0.5 rounded-md border ${BAND_COLORS[task.cefrBand]}`}
                    >
                      {task.cefrBand}
                    </span>
                    {bestScore !== undefined && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        {bestScore}%
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-extrabold text-slate-900 leading-snug">{task.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{task.subtitle}</p>
                  <p className="text-[11px] font-semibold text-violet-700 mt-1.5">
                    {task.genre} • ขั้นต่ำ {task.minWords} คำ
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Active Writing Workspace */}
          <section className="lg:col-span-8 space-y-5">
            {/* Prompt Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-xs font-black px-2.5 py-1 rounded-lg border ${BAND_COLORS[currentTask.cefrBand]}`}
                >
                  CEFR {currentTask.cefrBand}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                  {currentTask.genre}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                  {currentTask.thaiStandards.join(' • ')}
                </span>
                {currentTask.checkHedging && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">
                    ตรวจ B2 Formal & Hedging
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-xl font-black text-slate-900">{currentTask.title}</h2>
                <p className="text-sm font-semibold text-slate-800 mt-2">{currentTask.promptEn}</p>
                <p className="text-xs text-slate-600 mt-1">{currentTask.promptTh}</p>
              </div>

              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
                <p className="font-extrabold text-amber-900 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  โฟกัสจุดผิดพบบ่อยของนักเรียนไทย (Thai L1 Focus)
                </p>
                <p className="leading-relaxed">{currentTask.l1WritingFocusTh}</p>
              </div>
            </div>

            {/* Step-by-step Scaffolds */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-black text-slate-900">
                โครงร่างช่วยเขียนทีละขั้น (คลิกปุ่มเพื่อแทรกประโยคเริ่มต้นลงกล่องเขียน)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentTask.scaffoldSections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs font-black text-violet-800">{sec.heading}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{sec.guideTh}</p>
                      <p className="text-xs font-mono text-slate-700 bg-white border border-slate-200 rounded-lg px-2 py-1 mt-2">
                        {sec.starterEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleInsertStarter(sec.starterEn)}
                      className="inline-flex items-center justify-center gap-1 text-xs font-bold text-violet-700 bg-violet-100 hover:bg-violet-200 px-2.5 py-1.5 rounded-lg transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      แทรกประโยคเริ่มต้น
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Editor & Thai L1 Checker */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="writing-draft" className="text-sm font-black text-slate-900">
                  พื้นที่เขียนงาน (Draft Editor)
                </label>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span
                    className={`px-2.5 py-1 rounded-full border ${
                      liveWordCount >= currentTask.minWords
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {liveWordCount} / เป้าหมาย {currentTask.minWords}–{currentTask.recommendedMaxWords} คำ
                  </span>
                </div>
              </div>

              <textarea
                id="writing-draft"
                rows={7}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  setSavedNotice(null);
                }}
                placeholder="พิมพ์งานเขียนภาษาอังกฤษของคุณที่นี่ หรือกดปุ่ม 'แทรกประโยคเริ่มต้น' ด้านบน..."
                className="w-full rounded-2xl border border-slate-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 p-4 text-sm sm:text-base leading-relaxed text-slate-900 outline-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={liveWordCount === 0 || isSaving}
                    onClick={handleCheckWriting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:bg-slate-300 text-white text-sm font-extrabold transition"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {isSaving ? 'กำลังบันทึก...' : 'ตรวจด้วย Thai L1 Checker & บันทึกผลฝึก'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft('');
                      setEvaluation(null);
                      setSavedNotice(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    ล้างข้อความ
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowModel((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline"
                >
                  {showModel ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {showModel ? 'ซ่อนงานเขียนต้นแบบ' : 'ดูงานเขียนต้นแบบ (Model Sample)'}
                </button>
              </div>

              {savedNotice && (
                <p className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2">
                  ✓ {savedNotice}
                </p>
              )}

              {saveError && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
                  <span>⚠️ {saveError}</span>
                  <button
                    type="button"
                    onClick={handleCheckWriting}
                    disabled={isSaving}
                    className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold"
                  >
                    ลองบันทึกใหม่
                  </button>
                </div>
              )}

              {/* Checker Report */}
              {evaluation && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-black text-slate-900">
                        ผลการตรวจงานเขียน (Thai L1 Diagnostic Report)
                      </h4>
                      <p className="text-xs text-slate-600">
                        {evaluation.wordCount} คำ • {evaluation.sentenceCount} ประโยค •{' '}
                        {evaluation.passedMinWords
                          ? 'ครบจำนวนคำขั้นต่ำแล้ว'
                          : `ยังขาดอีก ${currentTask.minWords - evaluation.wordCount} คำ`}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block text-lg font-black px-3 py-1 rounded-xl border ${
                          evaluation.estimatedScorePercent >= 70
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : 'bg-amber-100 text-amber-900 border-amber-300'
                        }`}
                      >
                        {evaluation.estimatedScorePercent}%
                      </span>
                    </div>
                  </div>

                  {/* Connector & Hedging Badges */}
                  <div className="flex flex-wrap gap-2 text-xs">
                    {currentTask.expectedConnectors.map((conn) => {
                      const hit = evaluation.connectorHits.includes(conn);
                      return (
                        <span
                          key={conn}
                          className={`px-2.5 py-1 rounded-full font-bold border ${
                            hit
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : 'bg-white text-slate-500 border-slate-200'
                          }`}
                        >
                          {hit ? '✓ ' : '+ '}คำเชื่อม: {conn}
                        </span>
                      );
                    })}
                    {currentTask.checkHedging && (
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold border ${
                          evaluation.hedgingHits.length > 0
                            ? 'bg-indigo-100 text-indigo-800 border-indigo-300'
                            : 'bg-white text-slate-500 border-slate-200'
                        }`}
                      >
                        B2 Hedging ที่พบ:{' '}
                        {evaluation.hedgingHits.length > 0
                          ? evaluation.hedgingHits.join(', ')
                          : 'ยังไม่พบ (ลองใช้ may / tend to / appears to)'}
                      </span>
                    )}
                  </div>

                  {/* Diagnostic Issues */}
                  {evaluation.issues.length === 0 ? (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm font-bold text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      ยอดเยี่ยม! ไม่พบข้อผิดพลาดรูปแบบ Thai L1 พื้นฐานในงานเขียนนี้
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {evaluation.issues.map((issue, idx) => (
                        <div
                          key={`${issue.code}-${idx}`}
                          className={`rounded-xl p-3.5 border text-sm space-y-1 ${
                            issue.severity === 'error'
                              ? 'bg-rose-50 border-rose-200 text-rose-950'
                              : 'bg-amber-50 border-amber-200 text-amber-950'
                          }`}
                        >
                          <p className="font-extrabold flex items-center gap-1.5">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            {issue.messageTh}
                          </p>
                          <p className="text-xs font-mono bg-white/80 rounded px-2 py-1 inline-block">
                            “{issue.excerpt}”
                          </p>
                          <p className="text-xs font-semibold">คำแนะนำ: {issue.suggestionTh}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Model Sample */}
              {showModel && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
                  <p className="text-xs font-black text-emerald-800">
                    งานเขียนต้นแบบระดับ {currentTask.cefrBand} (Model Sample)
                  </p>
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                    {currentTask.modelSampleEn}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {currentTask.modelSampleTh}
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
