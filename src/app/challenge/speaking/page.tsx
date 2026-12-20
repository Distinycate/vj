'use client';

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { SPEAKING_MISSIONS } from '@/data/skills/speakingMissions';
import type { CefrBand } from '@/data/grammar/types';
import { cancelAudio, speakWithOptions, type EnglishAccent } from '@/utils/audio';
import {
  CEFR_BAND_ORDER,
  loadSkillRecords,
  saveSkillCompletionAsync,
  syncSkillRecordsFromServer,
} from '@/lib/skills/cefrProgress';
import {
  evaluatePronunciation,
  type PronunciationEvaluation,
} from '@/lib/skills/speakingPronunciation';

interface BrowserSpeechRecognitionAlternative {
  transcript: string;
}

interface BrowserSpeechRecognitionResult {
  readonly length: number;
  [index: number]: BrowserSpeechRecognitionAlternative;
}

interface BrowserSpeechRecognitionEvent {
  readonly results: {
    readonly length: number;
    [index: number]: BrowserSpeechRecognitionResult;
  };
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

const BAND_COLORS: Record<CefrBand, string> = {
  'Pre-A1': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  A1: 'bg-sky-100 text-sky-800 border-sky-200',
  A2: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  B1: 'bg-amber-100 text-amber-900 border-amber-200',
  B2: 'bg-rose-100 text-rose-800 border-rose-200',
  C1: 'bg-violet-100 text-violet-900 border-violet-200',
  C2: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-200',
};

const MISSION_TYPE_LABELS = {
  phonics_minimal_pairs: 'Phonics & Minimal Pairs',
  final_sounds: 'Final Consonants',
  role_play: 'Real-Life Role-Play',
  opinion_talk: 'Structured Opinion',
  debate_interview: 'B2 Debate / Interview',
} as const;

const emptySubscribe = () => () => {};

function readPersistedSpeakingMap(): Record<string, number> {
  const records = loadSkillRecords().filter((r) => r.skill === 'speaking');
  const map: Record<string, number> = {};
  for (const r of records) {
    map[r.itemId] = Math.max(map[r.itemId] ?? 0, r.scorePercent);
  }
  return map;
}

export default function SpeakingLabPage() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [bandFilter, setBandFilter] = useState<'ALL' | CefrBand>('ALL');
  const [selectedId, setSelectedId] = useState<string>(SPEAKING_MISSIONS[0].id);
  const [accent, setAccent] = useState<EnglishAccent>('en-US');
  const [rate, setRate] = useState<number>(0.9);
  const [showModel, setShowModel] = useState(false);

  // Live speech recognition state
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  // MediaRecorder fallback state (works across Safari / iOS / Firefox / Chrome)
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recorderError, setRecorderError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // CEFR self-check rubric state & saved progress
  const [checkedRubric, setCheckedRubric] = useState<Record<number, boolean>>({});
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [sessionScores, setSessionScores] = useState<Record<string, number>>({});
  const [practicePhraseText, setPracticePhraseText] = useState<string | null>(null);
  const [aiCoachNote, setAiCoachNote] = useState<string | null>(null);
  const [aiFeedbackBusy, setAiFeedbackBusy] = useState(false);
  const [serverEvaluation, setServerEvaluation] = useState<PronunciationEvaluation | null>(null);

  useEffect(() => {
    syncSkillRecordsFromServer().then((recs) => {
      const map: Record<string, number> = {};
      for (const r of recs) {
        if (r.skill === 'speaking') {
          map[r.itemId] = Math.max(map[r.itemId] ?? 0, r.scorePercent);
        }
      }
      setSessionScores((prev) => ({ ...map, ...prev }));
    });
  }, []);

  const completedIds = useMemo(() => {
    const persisted = isClient ? readPersistedSpeakingMap() : {};
    const merged: Record<string, number> = { ...persisted };
    for (const [id, score] of Object.entries(sessionScores)) {
      merged[id] = Math.max(merged[id] ?? 0, score);
    }
    return merged;
  }, [isClient, sessionScores]);

  const filteredMissions = useMemo(
    () =>
      bandFilter === 'ALL'
        ? SPEAKING_MISSIONS
        : SPEAKING_MISSIONS.filter((m) => m.cefrBand === bandFilter),
    [bandFilter],
  );

  const currentMission = useMemo(
    () =>
      filteredMissions.find((m) => m.id === selectedId) ??
      filteredMissions[0] ??
      SPEAKING_MISSIONS[0],
    [filteredMissions, selectedId],
  );

  const speechApiSupported = useMemo(
    () => (isClient ? getSpeechRecognitionCtor() !== null : false),
    [isClient],
  );

  // Cleanup audio, speech recognition, MediaRecorder, and Object URLs on unmount
  useEffect(() => {
    return () => {
      cancelAudio();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
      }
    };
  }, [recordedAudioUrl]);

  const stopAllCapture = () => {
    cancelAudio();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsListeningMic(false);

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setIsRecordingAudio(false);
  };

  const resetMissionState = () => {
    stopAllCapture();
    setSpokenTranscript('');
    setSpeechError(null);
    setRecorderError(null);
    setRecordedAudioUrl(null);
    setCheckedRubric({});
    setSavedNotice(null);
    setShowModel(false);
    setPracticePhraseText(null);
    setAiCoachNote(null);
    setServerEvaluation(null);
  };

  const selectMission = (id: string) => {
    resetMissionState();
    setSelectedId(id);
  };

  const handleStartSpeechRecognition = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setSpeechError('เบราว์เซอร์นี้ไม่รองรับการถอดเสียงอัตโนมัติ (SpeechRecognition) กรุณาใช้ปุ่ม "อัดเสียงฟังเอง" ด้านข้างแทน');
      return;
    }
    stopAllCapture();
    setSpeechError(null);
    setSavedNotice(null);

    try {
      const recognition = new Ctor();
      recognition.lang = accent;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.onresult = (event: BrowserSpeechRecognitionEvent) => {
        const parts: string[] = [];
        for (let i = 0; i < event.results.length; i += 1) {
          const item = event.results[i];
          if (item && item[0]) {
            parts.push(item[0].transcript);
          }
        }
        setSpokenTranscript(parts.join(' ').trim());
      };
      recognition.onerror = (evt) => {
        setSpeechError(
          evt.error === 'not-allowed'
            ? 'กรุณาอนุญาตการใช้ไมโครโฟนในเบราว์เซอร์ก่อนครับ'
            : `ไม่สามารถรับเสียงได้ (${evt.error ?? 'unknown'}) — ลองใช้โหมดอัดเสียงฟังเองด้านข้างได้ครับ`,
        );
        setIsListeningMic(false);
      };
      recognition.onend = () => {
        setIsListeningMic(false);
      };
      recognitionRef.current = recognition;
      setIsListeningMic(true);
      recognition.start();
    } catch {
      setSpeechError('ไม่สามารถเริ่มระบบรับเสียงได้ กรุณาใช้ปุ่มอัดเสียงฟังเองแทนครับ');
      setIsListeningMic(false);
    }
  };

  const handleStopSpeechRecognition = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    setIsListeningMic(false);
  };

  const handleToggleAudioRecording = async () => {
    if (isRecordingAudio) {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      setIsRecordingAudio(false);
      return;
    }

    stopAllCapture();
    setRecorderError(null);
    setSavedNotice(null);

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setRecorderError('อุปกรณ์นี้ไม่รองรับการอัดเสียงในเบราว์เซอร์ นักเรียนสามารถฝึกอ่านออกเสียงแล้วเช็ก Rubric ด้านล่างได้เลยครับ');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };
      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedAudioUrl(url);
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((track) => track.stop());
          mediaStreamRef.current = null;
        }
        setIsRecordingAudio(false);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecordingAudio(true);
    } catch {
      setRecorderError('ไม่สามารถเข้าถึงไมโครโฟนได้ กรุณาตรวจสอบสิทธิ์ไมโครโฟนของเบราว์เซอร์');
      setIsRecordingAudio(false);
    }
  };

  const keywordMatches = useMemo(() => {
    const normalized = spokenTranscript.toLowerCase();
    return currentMission.expectedKeywords.map((kw) => ({
      keyword: kw,
      matched: normalized.includes(kw.toLowerCase()),
    }));
  }, [spokenTranscript, currentMission.expectedKeywords]);

  const keywordScorePercent = useMemo(() => {
    if (!spokenTranscript.trim() || currentMission.expectedKeywords.length === 0) return null;
    const hitCount = keywordMatches.filter((k) => k.matched).length;
    return Math.round((hitCount / currentMission.expectedKeywords.length) * 100);
  }, [spokenTranscript, keywordMatches, currentMission.expectedKeywords.length]);

  const rubricCheckedCount = Object.values(checkedRubric).filter(Boolean).length;
  const rubricTotal = currentMission.rubricChecklistTh.length;
  const rubricScorePercent =
    rubricTotal > 0 ? Math.round((rubricCheckedCount / rubricTotal) * 100) : 0;

  const canSaveCompletion =
    rubricCheckedCount > 0 || spokenTranscript.trim().length > 0 || recordedAudioUrl !== null;

  const activeReferenceText = practicePhraseText || currentMission.modelResponse;

  const livePronunciation = useMemo(() => {
    if (!spokenTranscript.trim()) return null;
    return evaluatePronunciation({
      referenceText: activeReferenceText,
      spokenTranscript,
      expectedKeywords: practicePhraseText ? undefined : currentMission.expectedKeywords,
    });
  }, [activeReferenceText, spokenTranscript, practicePhraseText, currentMission.expectedKeywords]);

  const activePronunciation = serverEvaluation ?? livePronunciation;

  const handleRequestAiFeedback = async () => {
    if (!spokenTranscript.trim() || aiFeedbackBusy) return;
    setAiFeedbackBusy(true);
    setAiCoachNote(null);
    try {
      const res = await fetch('/api/skills/speaking-feedback', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          missionId: currentMission.id,
          referenceText: activeReferenceText,
          spokenTranscript,
          expectedKeywords: practicePhraseText ? undefined : currentMission.expectedKeywords,
          l1TipTh: currentMission.l1PronunciationTipTh,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success && json.evaluation) {
        setServerEvaluation(json.evaluation);
        setAiCoachNote(
          json.aiCoachNoteTh ||
            json.evaluation.summaryTh
        );
      } else {
        setAiCoachNote(livePronunciation?.summaryTh || 'วิเคราะห์จากระบบในเครื่องเรียบร้อยแล้ว');
      }
    } catch {
      setAiCoachNote(livePronunciation?.summaryTh || 'ออฟไลน์ — แสดงผลวิเคราะห์การออกเสียงจากระบบในเครื่อง');
    } finally {
      setAiFeedbackBusy(false);
    }
  };

  const handleSaveProgress = async () => {
    const pronScore = activePronunciation ? activePronunciation.overallScore : keywordScorePercent;
    const computedScore =
      pronScore !== null && rubricCheckedCount > 0
        ? Math.round(pronScore * 0.65 + rubricScorePercent * 0.35)
        : pronScore !== null
          ? pronScore
          : rubricScorePercent;

    const saveRes = await saveSkillCompletionAsync({
      skill: 'speaking',
      itemId: currentMission.id,
      cefrBand: currentMission.cefrBand,
      scorePercent: computedScore,
    });

    if (saveRes.ok) {
      setSessionScores((prev) => ({
        ...prev,
        [currentMission.id]: Math.max(prev[currentMission.id] ?? 0, computedScore),
      }));
      setSavedNotice(`บันทึกผลฝึกพูดแล้ว (${computedScore}%)`);
    } else if (saveRes.queuedOffline) {
      setSavedNotice(`⏳ ${saveRes.error}`);
    } else {
      setSavedNotice(`⚠️ ${saveRes.error || 'บันทึกผลฝึกพูดไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="min-h-10 inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-indigo-700 bg-slate-100 hover:bg-indigo-50 px-3 py-2 rounded-xl transition"
            >
              <ArrowLeft className="w-4 h-4" />
              หน้าหลัก
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <Mic className="w-5 h-5 text-rose-600" />
                Speaking & Pronunciation Lab (Pre-A1 → B2)
              </h1>
              <p className="text-xs text-slate-500">
                ฝึกออกเสียง Minimal Pairs, Final Consonants, Role-Play และ B2 Debate/Interview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
              ฝึกแล้ว {Object.keys(completedIds).length}/{SPEAKING_MISSIONS.length} ภารกิจ
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
        {/* CEFR Band Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setBandFilter('ALL')}
            className={`min-h-10 px-3 py-2 rounded-xl text-xs font-extrabold border transition inline-flex items-center ${
              bandFilter === 'ALL'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            ทุกระดับ ({SPEAKING_MISSIONS.length})
          </button>
          {CEFR_BAND_ORDER.map((band) => {
            const count = SPEAKING_MISSIONS.filter((m) => m.cefrBand === band).length;
            return (
              <button
                key={band}
                type="button"
                onClick={() => {
                  setBandFilter(band);
                  const first = SPEAKING_MISSIONS.find((m) => m.cefrBand === band);
                  if (first) selectMission(first.id);
                }}
                className={`min-h-10 px-3 py-2 rounded-xl text-xs font-extrabold border transition inline-flex items-center ${
                  bandFilter === band
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {band} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Mission List */}
          <aside className="lg:col-span-4 space-y-2.5">
            {filteredMissions.map((mission) => {
              const isSelected = mission.id === currentMission.id;
              const bestScore = completedIds[mission.id];
              return (
                <button
                  key={mission.id}
                  type="button"
                  onClick={() => selectMission(mission.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition ${
                    isSelected
                      ? 'bg-rose-50/80 border-rose-400 shadow-sm ring-2 ring-rose-100'
                      : 'bg-white border-slate-200 hover:border-rose-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[11px] font-black px-2 py-0.5 rounded-md border ${BAND_COLORS[mission.cefrBand]}`}
                    >
                      {mission.cefrBand}
                    </span>
                    {bestScore !== undefined && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        {bestScore}%
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-extrabold text-slate-900 leading-snug">
                    {mission.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{mission.subtitle}</p>
                  <p className="text-[11px] font-semibold text-rose-700 mt-1.5">
                    {MISSION_TYPE_LABELS[mission.missionType]} • {mission.thaiStandards.join(', ')}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Active Speaking Studio */}
          <section className="lg:col-span-8 space-y-5">
            {/* Header & L1 Pronunciation Tip */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-xs font-black px-2.5 py-1 rounded-lg border ${BAND_COLORS[currentMission.cefrBand]}`}
                  >
                    CEFR {currentMission.cefrBand}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                    {MISSION_TYPE_LABELS[currentMission.missionType]}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                    {currentMission.thaiStandards.join(' • ')}
                  </span>
                </div>

                {/* Accent & Speed Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setAccent(accent === 'en-US' ? 'en-GB' : 'en-US')}
                    className="min-h-9 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 inline-flex items-center"
                  >
                    สำเนียง: {accent === 'en-US' ? '🇺🇸 US' : '🇬🇧 UK'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRate(rate === 0.75 ? 0.95 : 0.75)}
                    className="min-h-9 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 inline-flex items-center"
                  >
                    ความเร็ว: {rate === 0.75 ? '0.75x ช้าชัด' : '0.95x ปกติ'}
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-black text-slate-900">{currentMission.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{currentMission.realWorldScenarioTh}</p>
              </div>

              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
                <p className="font-extrabold text-amber-900 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  จุดระวังการออกเสียงสำหรับนักเรียนไทย (Thai L1 Tip)
                </p>
                <p className="leading-relaxed">{currentMission.l1PronunciationTipTh}</p>
              </div>
            </div>

            {/* Step 1: Listen & Shadow Target Phrases */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-black text-slate-900">
                ขั้นที่ 1: ฟังและพูดตาม (Shadowing Target Phrases)
              </h3>
              <div className="space-y-2.5">
                {currentMission.targetPhrases.map((phrase, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200"
                  >
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm sm:text-base">
                        {phrase.text}
                      </p>
                      {phrase.phoneticHint && (
                        <p className="text-xs font-mono text-indigo-700">{phrase.phoneticHint}</p>
                      )}
                      <p className="text-xs text-slate-500">{phrase.meaningTh}</p>
                    </div>
                    <div className="shrink-0 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speakWithOptions(phrase.text, { accent, rate })}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                      >
                        <Volume2 className="w-4 h-4" />
                        ฟังต้นแบบ
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPracticePhraseText(phrase.text);
                          setSpokenTranscript('');
                          setServerEvaluation(null);
                          setAiCoachNote(null);
                        }}
                        className={`inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border transition ${
                          practicePhraseText === phrase.text
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50'
                        }`}
                      >
                        <Mic className="w-3.5 h-3.5" />
                        {practicePhraseText === phrase.text ? 'กำลังฝึกประโยคนี้' : 'ฝึกประโยคนี้'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Speaking Task & Capture */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-black text-slate-900">
                  ขั้นที่ 2: ลงมือพูดจริง (Speaking Prompt)
                </h3>
                <button
                  type="button"
                  onClick={() => setShowModel((prev) => !prev)}
                  className="text-xs font-bold text-indigo-700 hover:underline"
                >
                  {showModel ? 'ซ่อนตัวอย่างคำตอบ' : 'ดู/ฟังตัวอย่างคำตอบ (Model Answer)'}
                </button>
              </div>

              <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4">
                <p className="text-sm font-bold text-indigo-950">{currentMission.promptCardTh}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {keywordMatches.map((item) => (
                    <span
                      key={item.keyword}
                      className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                        item.matched
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-white text-indigo-800 border-indigo-200'
                      }`}
                    >
                      {item.matched ? '✓ ' : ''}
                      {item.keyword}
                    </span>
                  ))}
                </div>
              </div>

              {showModel && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-emerald-800">
                      Model Response ({currentMission.cefrBand})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speakWithOptions(currentMission.modelResponse, { accent, rate })
                      }
                      className="min-h-9 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      <Play className="w-3.5 h-3.5" />
                      ฟังตัวอย่างเต็ม
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                    {currentMission.modelResponse}
                  </p>
                  <p className="text-xs text-slate-600">{currentMission.modelResponseTh}</p>
                </div>
              )}

              {/* Dual Capture Controls */}
              <div className="flex flex-wrap items-center gap-3">
                {speechApiSupported && (
                  <button
                    type="button"
                    onClick={
                      isListeningMic ? handleStopSpeechRecognition : handleStartSpeechRecognition
                    }
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold transition ${
                      isListeningMic
                        ? 'bg-rose-600 text-white animate-pulse'
                        : 'bg-rose-600 hover:bg-rose-700 text-white'
                    }`}
                  >
                    {isListeningMic ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    {isListeningMic ? 'หยุดรับเสียง (Speech-to-Text)' : 'พูดตรวจคำอัตโนมัติ'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleToggleAudioRecording}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold border transition ${
                    isRecordingAudio
                      ? 'bg-amber-500 text-white border-amber-500 animate-pulse'
                      : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300'
                  }`}
                >
                  {isRecordingAudio ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {isRecordingAudio ? 'หยุดอัดเสียง' : 'อัดเสียงไว้ฟังเอง (ทุกอุปกรณ์)'}
                </button>

                {(spokenTranscript || recordedAudioUrl) && (
                  <button
                    type="button"
                    onClick={resetMissionState}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    ล้างแล้วลองใหม่
                  </button>
                )}
              </div>

              {speechError && (
                <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                  {speechError}
                </p>
              )}
              {recorderError && (
                <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                  {recorderError}
                </p>
              )}

              {practicePhraseText && (
                <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm">
                    <span className="font-black text-rose-700">เป้าหมายการตรวจออกเสียงตอนนี้: </span>
                    <span className="font-bold text-slate-900">&ldquo;{practicePhraseText}&rdquo;</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPracticePhraseText(null);
                      setServerEvaluation(null);
                      setAiCoachNote(null);
                    }}
                    className="text-xs font-bold text-rose-700 hover:underline"
                  >
                    กลับไปฝึกภารกิจเต็ม
                  </button>
                </div>
              )}

              {spokenTranscript && (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
                    <span>ข้อความที่ระบบได้ยิน (Live Transcript):</span>
                    <div className="flex items-center gap-2">
                      {keywordScorePercent !== null && (
                        <span className="text-emerald-700 font-black">
                          คำสำคัญตรง {keywordScorePercent}%
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={aiFeedbackBusy}
                        onClick={handleRequestAiFeedback}
                        className="min-h-9 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold transition"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        {aiFeedbackBusy ? 'กำลังวิเคราะห์...' : 'วิเคราะห์รายคำด้วย AI'}
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-900 font-medium">{spokenTranscript}</p>

                  {activePronunciation && (
                    <div className="pt-3 border-t border-slate-200 space-y-3">
                      {/* Pronunciation Scorecard */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        <div className="bg-white rounded-xl border border-slate-200 p-3 text-center">
                          <div className="text-[11px] font-bold text-slate-500">คะแนนออกเสียงรวม</div>
                          <div className="text-2xl font-black text-rose-600">
                            {activePronunciation.overallScore}%
                          </div>
                          <div className="text-[10px] font-bold text-slate-500">
                            {activePronunciation.gradeLabelTh}
                          </div>
                        </div>
                        <div className="bg-white rounded-xl border border-slate-200 p-3 text-center">
                          <div className="text-[11px] font-bold text-slate-500">ความชัดรายคำ</div>
                          <div className="text-xl font-black text-emerald-600">
                            {activePronunciation.wordAccuracyScore}%
                          </div>
                        </div>
                        <div className="bg-white rounded-xl border border-slate-200 p-3 text-center">
                          <div className="text-[11px] font-bold text-slate-500">คำสำคัญ</div>
                          <div className="text-xl font-black text-indigo-600">
                            {activePronunciation.keywordScore}%
                          </div>
                        </div>
                        <div className="bg-white rounded-xl border border-slate-200 p-3 text-center">
                          <div className="text-[11px] font-bold text-slate-500">ความครบถ้วน</div>
                          <div className="text-xl font-black text-amber-600">
                            {activePronunciation.fluencyScore}%
                          </div>
                        </div>
                      </div>

                      {/* Word-by-word clickable pronunciation map */}
                      <div className="space-y-1.5">
                        <p className="text-xs font-extrabold text-slate-700">
                          ผลตรวจรายคำ (คลิกที่คำเพื่อฟังเสียงช้า 0.75x):
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activePronunciation.wordResults.map((item, idx) => (
                            <button
                              key={`${item.targetWord}-${idx}`}
                              type="button"
                              onClick={() => speakWithOptions(item.targetWord, { accent, rate: 0.75 })}
                              title={
                                item.status === 'correct'
                                  ? 'ออกเสียงชัดเจน (คลิกเพื่อฟังซ้ำ)'
                                  : item.tipTh || 'คลิกเพื่อฟังเสียงช้า'
                              }
                              className={`min-h-9 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition hover:scale-105 ${
                                item.status === 'correct'
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                  : item.status === 'close'
                                    ? 'bg-amber-50 text-amber-900 border-amber-300'
                                    : 'bg-rose-50 text-rose-800 border-rose-300'
                              }`}
                            >
                              <span>{item.targetWord}</span>
                              <span className="text-[10px] opacity-75">{item.score}%</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* AI / L1 Coaching Summary */}
                      <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-xs text-indigo-950 font-semibold">
                        🤖 {aiCoachNote || activePronunciation.summaryTh}
                      </div>

                      {/* Recommended words to retry */}
                      {activePronunciation.retryWords.length > 0 && (
                        <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 space-y-2">
                          <p className="text-xs font-black text-amber-900">
                            คำที่แนะนำให้ฝึกออกเสียงใหม่ ({activePronunciation.retryWords.length} คำ):
                          </p>
                          <div className="space-y-1.5">
                            {activePronunciation.retryWords.slice(0, 5).map((rw) => (
                              <div
                                key={rw.word}
                                className="flex items-start justify-between gap-3 bg-white rounded-lg border border-amber-200/80 p-2.5"
                              >
                                <div className="text-xs space-y-0.5">
                                  <span className="font-black text-rose-700">{rw.word}</span>
                                  {rw.heardWord && (
                                    <span className="text-slate-500"> (ได้ยินเป็น &ldquo;{rw.heardWord}&rdquo;)</span>
                                  )}
                                  <p className="text-slate-700">{rw.tipTh}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakWithOptions(rw.word, { accent, rate: 0.75 })}
                                  className="shrink-0 min-h-9 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                  ฟังช้าๆ
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {recordedAudioUrl && (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                  <p className="text-xs font-bold text-slate-700">
                    ฟังเสียงที่นักเรียนอัดไว้เทียบกับต้นแบบ:
                  </p>
                  <audio controls src={recordedAudioUrl} className="w-full h-10" />
                </div>
              )}
            </div>

            {/* Step 3: Self-Check Rubric & Save */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-black text-slate-900">
                ขั้นที่ 3: เช็กลิสต์ประเมินการพูดด้วยตนเอง (CEFR Speaking Rubric)
              </h3>
              <div className="space-y-2">
                {currentMission.rubricChecklistTh.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedRubric[idx])}
                      onChange={(e) =>
                        setCheckedRubric((prev) => ({ ...prev, [idx]: e.target.checked }))
                      }
                      className="mt-0.5 w-4 h-4 accent-rose-600"
                    />
                    <span className="text-sm text-slate-800">{item}</span>
                  </label>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-xs text-slate-500">
                  เช็กเกณฑ์แล้ว {rubricCheckedCount}/{rubricTotal} ข้อ ({rubricScorePercent}%)
                </p>
                <button
                  type="button"
                  disabled={!canSaveCompletion}
                  onClick={handleSaveProgress}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white text-sm font-extrabold transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  บันทึกผลการฝึกพูด
                </button>
              </div>

              {savedNotice && (
                <p className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2">
                  ✓ {savedNotice}
                </p>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
