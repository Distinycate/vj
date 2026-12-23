'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CloudCheck,
  Download,
  Image as ImageIcon,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Trophy,
  Users,
  XCircle,
} from 'lucide-react';
import {
  CLOZE_COLORS,
  COLOR_ORDER,
  PRODUCTION_SLOT_ORDER,
  type ChoiceKey,
  type ClozeColor,
} from '@/data/clozeDetective/clozeDetectiveData';
import { HOMEWORK_CLOZE_ITEMS } from '@/data/clozeDetective/homeworkData';
import {
  PRODUCTION_SCENES,
  type ProductionSceneId,
} from '@/data/clozeDetective/productionScenes';

const CHOICES: ChoiceKey[] = ['A', 'B', 'C', 'D'];
const STORAGE_KEY = 'vj_cloze_detective_hw_v1';

interface SavedHomework {
  name: string;
  no: string;
  room: string;
  quizAnswers: Record<string, ChoiceKey>;
  quizScore: number;
  quizTotal: number;
  sceneId: ProductionSceneId;
  slots: Record<ClozeColor, string>;
  submittedAt: string;
  savedToCloud?: boolean;
}

interface CloudSubmission {
  id: string;
  name: string;
  no: string;
  room: string;
  quizScore: number;
  quizTotal: number;
  sceneId: ProductionSceneId;
  slots: Record<ClozeColor, string>;
  submittedAt: string;
}

interface CloudStats {
  total: number;
  avgScorePct: number;
  byRoom: Record<string, number>;
  byScene: Record<string, number>;
}

const EMPTY_SLOTS: Record<ClozeColor, string> = {
  green: '',
  blue: '',
  red: '',
  orange: '',
};

const EMPTY_STATS: CloudStats = {
  total: 0,
  avgScorePct: 0,
  byRoom: {},
  byScene: {},
};

export default function HomeworkClozeDetective() {
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<'student' | 'results'>(() =>
    searchParams?.get('view') === 'results' ? 'results' : 'student'
  );

  // Student identity (no login required)
  const [name, setName] = useState('');
  const [no, setNo] = useState('');
  const [room, setRoom] = useState('ม.3/');

  // Part 1: Boss Rematch Quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<string, ChoiceKey>>({});

  // Part 2: 5-Scene Sentence Builder
  const [sceneIdx, setSceneIdx] = useState(0);
  const [slots, setSlots] = useState<Record<ClozeColor, string>>({ ...EMPTY_SLOTS });
  const [activeSlot, setActiveSlot] = useState<ClozeColor>('green');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [customMode, setCustomMode] = useState(false);

  // Submission state
  const [submitted, setSubmitted] = useState<SavedHomework | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // DPA Evidence Results Board state
  const [cloudRows, setCloudRows] = useState<CloudSubmission[]>([]);
  const [cloudStats, setCloudStats] = useState<CloudStats>(EMPTY_STATS);
  const [loadingResults, setLoadingResults] = useState(false);
  const [roomFilter, setRoomFilter] = useState<string>('ALL');
  const [cloudAvailable, setCloudAvailable] = useState(true);

  const loadResults = useCallback(async () => {
    setLoadingResults(true);
    try {
      const res = await fetch('/api/cloze-detective/homework', { cache: 'no-store' });
      if (!res.ok) throw new Error('fetch failed');
      const data = await res.json();
      setCloudRows(Array.isArray(data?.submissions) ? data.submissions : []);
      setCloudStats(data?.stats ?? EMPTY_STATS);
      setCloudAvailable(Boolean(data?.cloud));
    } catch {
      setCloudAvailable(false);
    } finally {
      setLoadingResults(false);
    }
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedHomework;
      if (parsed?.name && parsed?.submittedAt) {
        setName(parsed.name);
        setNo(parsed.no);
        setRoom(parsed.room);
        setQuizAnswers(parsed.quizAnswers ?? {});
        const foundIdx = PRODUCTION_SCENES.findIndex((s) => s.id === parsed.sceneId);
        if (foundIdx >= 0) setSceneIdx(foundIdx);
        setSlots({ ...EMPTY_SLOTS, ...(parsed.slots ?? {}) });
        setSubmitted(parsed);
      }
    } catch {
      // Ignore corrupt localStorage entries
    }
  }, []);

  useEffect(() => {
    if (viewMode === 'results') {
      loadResults();
    }
  }, [viewMode, loadResults]);

  const activeScene = PRODUCTION_SCENES[sceneIdx] ?? PRODUCTION_SCENES[0];

  const quizScore = useMemo(
    () => HOMEWORK_CLOZE_ITEMS.filter((it) => quizAnswers[it.id] === it.correctKey).length,
    [quizAnswers]
  );

  const quizAnsweredCount = Object.keys(quizAnswers).length;
  const allSlotsFilled = PRODUCTION_SLOT_ORDER.every((c) => slots[c].trim().length > 0);

  const filteredRows = useMemo(
    () => (roomFilter === 'ALL' ? cloudRows : cloudRows.filter((r) => r.room === roomFilter)),
    [cloudRows, roomFilter]
  );

  const roomKeys = useMemo(() => Object.keys(cloudStats.byRoom).sort(), [cloudStats.byRoom]);

  const handleSelectWord = (color: ClozeColor, word: string) => {
    setSlots((prev) => ({ ...prev, [color]: word }));
    const curPos = PRODUCTION_SLOT_ORDER.indexOf(color);
    const nextEmpty = PRODUCTION_SLOT_ORDER.find((c, i) => i > curPos && !slots[c].trim());
    if (nextEmpty) setActiveSlot(nextEmpty);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !no.trim() || !room.trim()) {
      setFormError('กรุณากรอก ชื่อ-สกุล เลขที่ และห้องเรียนให้ครบก่อนส่งงาน');
      return;
    }
    if (!allSlotsFilled) {
      setFormError('กรุณาเลือกหรือพิมพ์คำให้ครบทั้ง 4 สี (Green / Blue / Red / Orange)');
      return;
    }
    setFormError('');
    setSubmitting(true);

    const payload = {
      name: name.trim(),
      no: no.trim(),
      room: room.trim(),
      quizScore,
      quizTotal: HOMEWORK_CLOZE_ITEMS.length,
      sceneId: activeScene.id,
      slots: {
        green: slots.green.trim(),
        blue: slots.blue.trim(),
        red: slots.red.trim(),
        orange: slots.orange.trim(),
      },
    };

    let savedToCloud = false;
    try {
      const res = await fetch('/api/cloze-detective/homework', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => null);
      savedToCloud = Boolean(res.ok && json?.savedToCloud);
    } catch {
      savedToCloud = false;
    }

    const record: SavedHomework = {
      ...payload,
      quizAnswers,
      submittedAt: new Date().toLocaleString('th-TH', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      savedToCloud,
    };

    setSubmitted(record);
    setSubmitting(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Storage quota fallback
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exportCsv = () => {
    const header = 'name,no,room,quiz_score,quiz_total,scene,adj_green,noun_blue,verb_red,adv_orange,sentence,submitted_at';
    const body = filteredRows.map((r) => {
      const sentence = `The ${r.slots.green} ${r.slots.blue} ${r.slots.red} ${r.slots.orange}.`;
      const esc = (v: string) => `"${String(v).replace(/"/g, '""')}"`;
      return [
        esc(r.name),
        esc(r.no),
        esc(r.room),
        r.quizScore,
        r.quizTotal,
        esc(r.sceneId),
        esc(r.slots.green),
        esc(r.slots.blue),
        esc(r.slots.red),
        esc(r.slots.orange),
        esc(sentence),
        esc(new Date(r.submittedAt).toLocaleString('th-TH')),
      ].join(',');
    });
    const blob = new Blob([`\uFEFF${[header, ...body].join('\n')}`], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `detective-cloze-homework-pa183.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ==================== VIEW B: DPA EVIDENCE DISPLAY BOARD (SCREENSHOT-READY) ====================
  if (viewMode === 'results') {
    const generatedAt = new Date().toLocaleString('th-TH', {
      dateStyle: 'long',
      timeStyle: 'short',
    });

    return (
      <div className="min-h-screen bg-[#F6F3EC] text-slate-900 pb-12">
        <header className="bg-[#FAF8F3] border-b border-stone-200 px-4 py-3 print:hidden">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode('student')}
                className="px-3 py-1.5 rounded-xl bg-white border border-stone-300 text-xs font-bold text-stone-700 cursor-pointer"
              >
                ← หน้าส่งการบ้าน
              </button>
              <a
                href="/admin/teach"
                className="px-3 py-1.5 rounded-xl bg-white border border-stone-300 text-xs font-bold text-[#1E4D7B]"
              >
                กลับโหมดการสอน VJ
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={loadResults}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-stone-300 text-xs font-bold cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingResults ? 'animate-spin' : ''}`} />
                รีเฟรช
              </button>
              <button
                type="button"
                onClick={exportCsv}
                disabled={filteredRows.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2A5E32] disabled:opacity-40 text-white text-xs font-black cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
            </div>
          </div>
        </header>

        {/* Screenshot-ready Official Evidence Frame */}
        <main className="max-w-6xl mx-auto px-4 pt-5 space-y-4">
          <section className="rounded-3xl bg-white border-2 border-[#1E4D7B] shadow-md overflow-hidden">
            {/* Official Banner */}
            <div className="bg-[#1E4D7B] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black">
                  <Trophy className="w-3.5 h-3.5" /> เอกสารหลักฐานวิทยฐานะ • DPA คศ.2 (ว9/2564) • ตัวชี้วัด 1.8.3
                </div>
                <h1 className="text-xl sm:text-2xl font-black">
                  สรุปผลการส่งการบ้าน Detective Cloze (อ23102 ม.3)
                </h1>
                <p className="text-xs sm:text-sm text-sky-100">
                  การเรียนรู้ด้วยตนเองหลังคาบเรียน: Boss Rematch 6 ข้อ + 5-Scene 4-Color Sentence Builder
                </p>
              </div>
              <div className="text-right text-xs text-sky-100">
                <div className="font-bold">ข้อมูล ณ วันที่</div>
                <div className="font-mono">{generatedAt}</div>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {!cloudAvailable && (
                <div className="rounded-2xl bg-[#FCF0E2] border border-[#9A5113]/40 px-4 py-2.5 text-xs font-bold text-[#9A5113]">
                  ขณะนี้ยังเชื่อมต่อฐานข้อมูลกลางไม่ได้ — กรุณาตรวจสอบการตั้งค่า Supabase หรือรีเฟรชอีกครั้ง
                </div>
              )}

              {/* 3 Big KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[#E6EEF7] border border-[#1E4D7B]/30 p-4 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#1E4D7B] text-white flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1E4D7B]">จำนวนนักเรียนที่ส่ง</div>
                    <div className="text-3xl font-black text-slate-900 font-mono leading-tight">
                      {cloudStats.total} <span className="text-sm font-bold text-slate-600">คน</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#E8F3E8] border border-[#2A5E32]/30 p-4 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#2A5E32] text-white flex items-center justify-center shrink-0">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#2A5E32]">คะแนนเฉลี่ย Boss Rematch</div>
                    <div className="text-3xl font-black text-slate-900 font-mono leading-tight">
                      {cloudStats.avgScorePct}%
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FCF0E2] border border-[#9A5113]/30 p-4 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#9A5113] text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#9A5113]">จำนวนห้องที่ร่วมส่งงาน</div>
                    <div className="text-3xl font-black text-slate-900 font-mono leading-tight">
                      {roomKeys.length} <span className="text-sm font-bold text-slate-600">ห้อง</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scene Distribution + Room Filter */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setRoomFilter('ALL')}
                    className={`px-3 py-1 rounded-xl text-xs font-black cursor-pointer border ${
                      roomFilter === 'ALL'
                        ? 'bg-[#1E4D7B] border-[#1E4D7B] text-white'
                        : 'bg-stone-50 border-stone-200 text-stone-700'
                    }`}
                  >
                    ทุกห้อง ({cloudStats.total})
                  </button>
                  {roomKeys.map((rm) => (
                    <button
                      key={rm}
                      type="button"
                      onClick={() => setRoomFilter(rm)}
                      className={`px-3 py-1 rounded-xl text-xs font-black cursor-pointer border ${
                        roomFilter === rm
                          ? 'bg-[#1E4D7B] border-[#1E4D7B] text-white'
                          : 'bg-stone-50 border-stone-200 text-stone-700'
                      }`}
                    >
                      {rm} ({cloudStats.byRoom[rm]})
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold text-stone-600">
                  {PRODUCTION_SCENES.map((sc) => (
                    <span
                      key={sc.id}
                      className="px-2 py-0.5 rounded-lg bg-stone-100 border border-stone-200"
                    >
                      {sc.titleTh}: <strong className="text-stone-900">{cloudStats.byScene[sc.id] ?? 0}</strong>
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean Color-Coded Submission Table */}
              {filteredRows.length === 0 ? (
                <div className="rounded-2xl border-2 border-dashed border-stone-300 py-14 text-center space-y-2 text-stone-500">
                  <div className="text-base font-black">ยังไม่มีรายการส่งการบ้านในหมวดนี้</div>
                  <div className="text-xs">
                    เมื่อนักเรียนสแกน QR และกด Submit Homework รายการจะแสดงที่นี่ทันทีเพื่อใช้แคปหน้าจอส่งวิทยฐานะ
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-stone-200">
                  <table className="w-full text-sm border-collapse">
                    <thead className="bg-stone-100 text-stone-700 text-xs uppercase">
                      <tr>
                        <th className="px-3 py-2.5 text-left font-black">#</th>
                        <th className="px-3 py-2.5 text-left font-black">ชื่อ-สกุล</th>
                        <th className="px-3 py-2.5 text-center font-black">เลขที่</th>
                        <th className="px-3 py-2.5 text-center font-black">ห้อง</th>
                        <th className="px-3 py-2.5 text-center font-black">คะแนน</th>
                        <th className="px-3 py-2.5 text-left font-black">สถานที่</th>
                        <th className="px-3 py-2.5 text-left font-black">ประโยค 4 สี (Adj. / N. / V.-s / Adv.)</th>
                        <th className="px-3 py-2.5 text-right font-black">เวลาส่ง</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {filteredRows.map((row, idx) => {
                        const sc =
                          PRODUCTION_SCENES.find((s) => s.id === row.sceneId) ??
                          PRODUCTION_SCENES[0];
                        return (
                          <tr key={row.id} className="hover:bg-stone-50">
                            <td className="px-3 py-2.5 font-mono text-xs text-stone-500">{idx + 1}</td>
                            <td className="px-3 py-2.5 font-bold whitespace-nowrap">{row.name}</td>
                            <td className="px-3 py-2.5 text-center font-mono font-bold">{row.no}</td>
                            <td className="px-3 py-2.5 text-center font-bold whitespace-nowrap">{row.room}</td>
                            <td className="px-3 py-2.5 text-center">
                              <span className="px-2 py-0.5 rounded-full bg-[#E6EEF7] text-[#1E4D7B] font-mono font-black text-xs">
                                {row.quizScore}/{row.quizTotal}
                              </span>
                            </td>
                            <td className="px-3 py-2.5 text-xs font-bold text-stone-700 whitespace-nowrap">
                              {sc.titleTh}
                            </td>
                            <td className="px-3 py-2.5">
                              <div className="flex flex-wrap items-center gap-1 font-bold text-xs">
                                <span>The</span>
                                {PRODUCTION_SLOT_ORDER.map((cid) => {
                                  const meta = CLOZE_COLORS[cid];
                                  return (
                                    <span
                                      key={cid}
                                      className="px-2 py-0.5 rounded-md border font-black"
                                      style={{
                                        backgroundColor: meta.bgHex,
                                        borderColor: `${meta.hex}66`,
                                        color: meta.hex,
                                      }}
                                    >
                                      {row.slots[cid]}
                                    </span>
                                  );
                                })}
                                <span>.</span>
                              </div>
                            </td>
                            <td className="px-3 py-2.5 text-right text-[11px] text-stone-500 whitespace-nowrap">
                              {new Date(row.submittedAt).toLocaleString('th-TH', {
                                dateStyle: 'short',
                                timeStyle: 'short',
                              })}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Footer Sign-off Hint for DPA Screenshot */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-200 text-[11px] text-stone-500">
                <span>
                  รหัสสี: Blue = Noun (N.) • Green = Adjective (Adj.) • Red = Verb (V.-s) • Orange = Adverb (Adv.)
                </span>
                <span className="font-bold text-stone-700">
                  Vocab Journey • Detective Cloze (PA 1.8.3 Evidence Board)
                </span>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  // ==================== VIEW A1: STUDENT CONFIRMATION CARD (SCREENSHOT-READY) ====================
  if (submitted) {
    const doneScene =
      PRODUCTION_SCENES.find((s) => s.id === submitted.sceneId) ?? PRODUCTION_SCENES[0];
    return (
      <div className="min-h-screen bg-[#F6F3EC] text-slate-900 px-4 py-6">
        <div className="max-w-lg mx-auto space-y-4">
          <div className="rounded-3xl bg-white border-2 border-[#2A5E32] shadow-lg overflow-hidden">
            <div className="bg-[#2A5E32] text-white px-5 py-4 text-center space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/15 text-xs font-bold">
                <Trophy className="w-3.5 h-3.5" /> PA 1.8.3 • Self-Directed Homework
              </div>
              <h1 className="text-xl font-black">ส่งการบ้านสำเร็จ! แคปหน้าจอส่งครูได้เลย</h1>
              <p className="text-xs text-emerald-100">{submitted.submittedAt}</p>
            </div>

            <div className="p-5 space-y-4">
              {submitted.savedToCloud ? (
                <div className="rounded-2xl bg-[#E8F3E8] border border-[#2A5E32]/40 px-3 py-2 text-xs font-black text-[#2A5E32] flex items-center justify-center gap-1.5">
                  <CloudCheck className="w-4 h-4" /> บันทึกเข้าระบบกลางเรียบร้อย (ครูเปิดดูในหน้าสรุปวิทยฐานะได้ทันที)
                </div>
              ) : (
                <div className="rounded-2xl bg-[#FCF0E2] border border-[#9A5113]/40 px-3 py-2 text-xs font-bold text-[#9A5113] text-center">
                  บันทึกไว้ในเครื่องนี้แล้ว — กรุณาแคปหน้าจอนี้ส่งครูโดยตรง
                </div>
              )}

              <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F6F3EC] p-3 text-center">
                <div>
                  <div className="text-[10px] font-bold text-slate-500">ชื่อ-สกุล</div>
                  <div className="text-sm font-black truncate">{submitted.name}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500">เลขที่</div>
                  <div className="text-sm font-black">{submitted.no}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500">ห้อง</div>
                  <div className="text-sm font-black">{submitted.room}</div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
                <span className="text-sm font-bold text-slate-700">Part 1: Boss Rematch Score</span>
                <span className="text-lg font-black text-[#1E4D7B]">
                  {submitted.quizScore} / {submitted.quizTotal}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                  <span>
                    Part 2: ฉากที่เลือก — {doneScene.number}. {doneScene.titleTh} ({doneScene.titleEn})
                  </span>
                </div>
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/9] flex items-center justify-center">
                  {imgErrors[doneScene.id] ? (
                    <div className="text-slate-400 text-xs font-bold flex flex-col items-center gap-1">
                      <ImageIcon className="w-6 h-6" />
                      {doneScene.titleEn}
                    </div>
                  ) : (
                    <img
                      src={doneScene.imageSrc}
                      alt={doneScene.titleEn}
                      className="w-full h-full object-cover"
                      onError={() => setImgErrors((p) => ({ ...p, [doneScene.id]: true }))}
                    />
                  )}
                </div>

                <div className="rounded-2xl border-2 border-slate-200 bg-[#FCFBF8] p-4 flex flex-wrap items-center justify-center gap-2 text-lg font-black">
                  <span>The</span>
                  {PRODUCTION_SLOT_ORDER.map((cid) => {
                    const meta = CLOZE_COLORS[cid];
                    return (
                      <span
                        key={cid}
                        className="px-3 py-1.5 rounded-xl border-2 flex flex-col items-center leading-tight"
                        style={{
                          backgroundColor: meta.bgHex,
                          borderColor: meta.hex,
                          color: meta.hex,
                        }}
                      >
                        <span>{submitted.slots[cid]}</span>
                        <span className="text-[10px] font-bold">{meta.shortEn}</span>
                      </span>
                    );
                  })}
                  <span>.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setFormError('');
              }}
              className="py-3 rounded-2xl bg-white border border-slate-300 text-sm font-bold text-slate-700 inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> แก้ไข / ทำใหม่
            </button>
            <button
              type="button"
              onClick={() => setViewMode('results')}
              className="py-3 rounded-2xl bg-[#1E4D7B] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <BarChart3 className="w-4 h-4" /> ดูบอร์ดส่งงาน
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== VIEW A: STUDENT HOMEWORK FORM ====================
  return (
    <div className="min-h-screen bg-[#F6F3EC] text-slate-900 pb-12">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-[#FAF8F3]/95 backdrop-blur border-b border-stone-200 px-4 py-3">
        <div className="max-w-2xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-black text-[#9A5113] uppercase tracking-wider">
              Detective Cloze • M.3 (อ23102)
            </div>
            <h1 className="text-base sm:text-lg font-black text-[#1E4D7B]">
              ภารกิจฝึกเพิ่มเติม &amp; การบ้าน 4 สี
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('results')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#1E4D7B]/40 text-[#1E4D7B] text-[11px] font-black cursor-pointer"
            >
              <BarChart3 className="w-3.5 h-3.5" /> ดูผลส่งงาน (วิทยฐานะ)
            </button>
            <span className="px-2.5 py-1 rounded-full bg-[#E8F3E8] border border-[#2A5E32]/40 text-[#2A5E32] text-[11px] font-black">
              PA 1.8.3
            </span>
          </div>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto px-4 pt-5 space-y-6">
        {/* Student Identity */}
        <section className="rounded-3xl bg-white border border-stone-200 p-4 sm:p-5 space-y-3 shadow-sm">
          <h2 className="text-sm font-black text-stone-800">ข้อมูลนักเรียน (ไม่ต้องสมัครสมาชิก)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <label className="sm:col-span-6 space-y-1">
              <span className="text-xs font-bold text-stone-600">ชื่อ-สกุล</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="เช่น ด.ช.สมชาย ใจดี"
                className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E4D7B]"
              />
            </label>
            <label className="sm:col-span-3 space-y-1">
              <span className="text-xs font-bold text-stone-600">เลขที่</span>
              <input
                type="text"
                inputMode="numeric"
                value={no}
                onChange={(e) => setNo(e.target.value)}
                placeholder="12"
                className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E4D7B]"
              />
            </label>
            <label className="sm:col-span-3 space-y-1">
              <span className="text-xs font-bold text-stone-600">ห้อง</span>
              <input
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                placeholder="ม.3/1"
                className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E4D7B]"
              />
            </label>
          </div>
        </section>

        {/* 4-Color Quick Reference Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {COLOR_ORDER.map((cid) => {
            const meta = CLOZE_COLORS[cid];
            return (
              <div
                key={cid}
                className="rounded-2xl border px-3 py-2 text-center"
                style={{
                  backgroundColor: meta.bgHex,
                  borderColor: `${meta.hex}66`,
                  color: meta.hex,
                }}
              >
                <div className="text-xs font-black">{meta.labelEn}</div>
                <div className="text-[11px] font-semibold">{meta.labelTh}</div>
              </div>
            );
          })}
        </section>

        {/* Part 1: Boss Rematch (Self-Paced Cloze Quiz) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-black text-[#8C2D23] inline-flex items-center gap-1.5">
              <Sparkles className="w-5 h-5" /> Part 1: Boss Rematch ({HOMEWORK_CLOZE_ITEMS.length} ข้อ)
            </h2>
            <span className="text-xs font-black px-2.5 py-1 rounded-full bg-white border border-stone-300">
              คะแนน {quizScore}/{HOMEWORK_CLOZE_ITEMS.length} • ตอบแล้ว {quizAnsweredCount}
            </span>
          </div>

          <div className="space-y-3">
            {HOMEWORK_CLOZE_ITEMS.map((item) => {
              const picked = quizAnswers[item.id];
              const isCorrect = picked === item.correctKey;
              const correctMeta = CLOZE_COLORS[item.correctColor];
              return (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white border border-stone-200 p-4 sm:p-5 space-y-3 shadow-sm"
                >
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-[#1E4D7B] text-white text-xs font-black flex items-center justify-center">
                      {item.number}
                    </span>
                    <p className="text-base font-bold leading-snug">
                      {item.before}{' '}
                      <span
                        className="inline-block px-2 py-0.5 rounded-lg border-b-2 font-black"
                        style={
                          picked
                            ? {
                                backgroundColor: correctMeta.bgHex,
                                borderColor: correctMeta.hex,
                                color: correctMeta.hex,
                              }
                            : { backgroundColor: '#F1F5F9', borderColor: '#94A3B8', color: '#475569' }
                        }
                      >
                        {picked ? item.choices[item.correctKey] : '__________'}
                      </span>{' '}
                      {item.after}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {CHOICES.map((k) => {
                      const isPicked = picked === k;
                      const isKey = k === item.correctKey;
                      let cls = 'bg-stone-50 border-stone-200 text-stone-800 hover:bg-stone-100';
                      if (picked) {
                        if (isKey) {
                          cls = 'bg-[#E8F3E8] border-[#2A5E32] text-[#2A5E32]';
                        } else if (isPicked && !isKey) {
                          cls = 'bg-[#F9E8E6] border-[#8C2D23] text-[#8C2D23]';
                        } else {
                          cls = 'bg-stone-50 border-stone-200 text-stone-400';
                        }
                      }
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [item.id]: k }))}
                          className={`rounded-xl border-2 px-3 py-2.5 text-left text-sm font-bold flex items-center gap-2 cursor-pointer transition ${cls}`}
                        >
                          <span className="font-black">{k}.</span>
                          <span>{item.choices[k]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {picked && (
                    <div
                      className="rounded-2xl border p-3 text-xs sm:text-sm space-y-1"
                      style={{
                        backgroundColor: isCorrect ? '#E8F3E8' : '#FCF0E2',
                        borderColor: isCorrect ? '#2A5E3266' : '#9A511366',
                      }}
                    >
                      <div
                        className="font-black flex items-center gap-1.5"
                        style={{ color: isCorrect ? '#2A5E32' : '#9A5113' }}
                      >
                        {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        {isCorrect ? 'ถูกต้อง!' : `เฉลยคือ ${item.correctKey}. ${item.choices[item.correctKey]}`}
                        <span
                          className="ml-auto px-2 py-0.5 rounded-full text-[11px] font-black border"
                          style={{
                            backgroundColor: correctMeta.bgHex,
                            borderColor: correctMeta.hex,
                            color: correctMeta.hex,
                          }}
                        >
                          {correctMeta.labelEn}
                        </span>
                      </div>
                      <p className="text-stone-700 leading-relaxed">
                        <span className="font-bold">Clue:</span> {item.clueEn} — {item.explanationTh}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Part 2: 5-Scene Sentence Builder (Homework Mission) */}
        <section className="rounded-3xl bg-white border-2 border-[#1E4D7B]/25 p-4 sm:p-5 space-y-4 shadow-sm">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-black text-[#1E4D7B]">
              Part 2: 5-Scene Sentence Builder (เลือก 1 ภาพแต่งประโยค 4 สี)
            </h2>
            <p className="text-xs text-stone-600">
              เลือกรูป 1 สถานที่ แล้วเรียงประโยคตามโครงสร้าง: The + [Green Adj.] + [Blue N.] + [Red V.-s] + [Orange Adv.] .
            </p>
          </div>

          {/* Scene Carousel */}
          <div className="space-y-2.5">
            <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 aspect-[16/10] flex items-center justify-center">
              {imgErrors[activeScene.id] ? (
                <div className="text-stone-400 text-sm font-bold flex flex-col items-center gap-1">
                  <ImageIcon className="w-8 h-8" />
                  <span>
                    {activeScene.number}. {activeScene.titleEn}
                  </span>
                </div>
              ) : (
                <img
                  src={activeScene.imageSrc}
                  alt={activeScene.titleEn}
                  className="w-full h-full object-cover"
                  onError={() => setImgErrors((p) => ({ ...p, [activeScene.id]: true }))}
                />
              )}
              <button
                type="button"
                onClick={() =>
                  setSceneIdx((i) => (i - 1 + PRODUCTION_SCENES.length) % PRODUCTION_SCENES.length)
                }
                aria-label="ภาพก่อนหน้า"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-slate-900 shadow flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setSceneIdx((i) => (i + 1) % PRODUCTION_SCENES.length)}
                aria-label="ภาพถัดไป"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-slate-900 shadow flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-950/80 text-white text-xs font-black whitespace-nowrap">
                ภาพที่ {activeScene.number}/5: {activeScene.titleTh} ({activeScene.titleEn})
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 justify-center">
              {PRODUCTION_SCENES.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold cursor-pointer border transition ${
                    sceneIdx === idx
                      ? 'bg-[#1E4D7B] border-[#1E4D7B] text-white'
                      : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  {sc.number}. {sc.titleTh}
                </button>
              ))}
            </div>
          </div>

          {/* 4-Color Sentence Slots */}
          <div className="rounded-2xl bg-[#FAF8F3] border border-stone-200 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-stone-600">ประโยคของคุณ</span>
              <button
                type="button"
                onClick={() => setCustomMode((v) => !v)}
                className="text-xs font-bold text-[#1E4D7B] underline cursor-pointer"
              >
                {customMode ? 'กลับไปแตะเลือกคำ' : 'พิมพ์คำเอง'}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-lg font-black text-stone-800">The</span>
              {PRODUCTION_SLOT_ORDER.map((cid) => {
                const meta = CLOZE_COLORS[cid];
                const isActive = activeSlot === cid && !customMode;
                return customMode ? (
                  <div key={cid} className="flex flex-col items-center gap-0.5">
                    <input
                      type="text"
                      value={slots[cid]}
                      onChange={(e) => setSlots((p) => ({ ...p, [cid]: e.target.value }))}
                      placeholder={meta.shortEn}
                      className="w-28 rounded-xl border-2 px-2.5 py-1.5 text-center text-sm font-black focus:outline-none"
                      style={{
                        backgroundColor: meta.bgHex,
                        borderColor: meta.hex,
                        color: meta.hex,
                      }}
                    />
                    <span className="text-[10px] font-bold" style={{ color: meta.hex }}>
                      {meta.shortEn} {meta.labelTh}
                    </span>
                  </div>
                ) : (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => setActiveSlot(cid)}
                    className={`min-w-[84px] px-3 py-2 rounded-xl border-2 text-sm font-black cursor-pointer transition flex flex-col items-center leading-tight ${
                      isActive ? 'ring-2 ring-offset-1 ring-slate-900 scale-[1.03]' : ''
                    }`}
                    style={{
                      backgroundColor: meta.bgHex,
                      borderColor: meta.hex,
                      color: meta.hex,
                    }}
                  >
                    <span>{slots[cid] || '____'}</span>
                    <span className="text-[10px] font-bold opacity-90">{meta.shortEn}</span>
                  </button>
                );
              })}
              <span className="text-lg font-black text-stone-800">.</span>
            </div>
          </div>

          {/* 24-Word Bank (grouped by 4 colors, NO star/difficulty tiers) */}
          {!customMode && (
            <div className="space-y-2.5">
              <div className="text-xs font-bold text-stone-600">
                แตะคำศัพท์เพื่อเติมช่อง{' '}
                <span style={{ color: CLOZE_COLORS[activeSlot].hex }} className="font-black">
                  {CLOZE_COLORS[activeSlot].labelEn}
                </span>
              </div>
              <div className="space-y-2">
                {PRODUCTION_SLOT_ORDER.map((cid) => {
                  const meta = CLOZE_COLORS[cid];
                  const isCurrent = activeSlot === cid;
                  return (
                    <div
                      key={cid}
                      className={`rounded-2xl border p-2.5 space-y-1.5 transition ${
                        isCurrent ? 'ring-2 ring-slate-800/30' : 'opacity-85'
                      }`}
                      style={{ backgroundColor: meta.bgHex, borderColor: `${meta.hex}66` }}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveSlot(cid)}
                        className="text-[11px] font-black cursor-pointer"
                        style={{ color: meta.hex }}
                      >
                        {meta.labelEn} — {meta.labelTh}
                      </button>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        {meta.vocabPreview.map((v) => {
                          const selected = slots[cid] === v.word;
                          return (
                            <button
                              key={v.word}
                              type="button"
                              onClick={() => handleSelectWord(cid, v.word)}
                              className={`rounded-xl border px-2.5 py-1.5 text-left text-xs font-bold cursor-pointer transition ${
                                selected
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white border-white/80 text-stone-800 hover:border-stone-400'
                              }`}
                            >
                              <div className="font-black">{v.word}</div>
                              <div className={`text-[10px] ${selected ? 'text-stone-300' : 'text-stone-500'}`}>
                                {v.meaningTh}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {formError && (
          <div className="rounded-2xl bg-[#F9E8E6] border border-[#8C2D23] px-4 py-2.5 text-sm font-bold text-[#8C2D23]">
            {formError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 rounded-2xl bg-[#2A5E32] hover:bg-emerald-800 disabled:opacity-60 text-white text-base font-black shadow-md inline-flex items-center justify-center gap-2 cursor-pointer transition"
        >
          <Send className="w-5 h-5" /> {submitting ? 'กำลังบันทึก...' : 'Submit Homework (ส่งการบ้าน)'}
        </button>
      </form>
    </div>
  );
}
