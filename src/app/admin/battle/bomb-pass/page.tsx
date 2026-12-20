'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { toast } from 'sonner';
import {
  Bomb,
  Copy,
  ExternalLink,
  Maximize2,
  Minimize2,
  RefreshCw,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import AdminSubpageShell from '@/components/admin/AdminSubpageShell';
import ArcadeModeBar from '@/components/battle/ArcadeModeBar';
import BombPassStage from '@/components/arcade/BombPassStage';
import {
  getFighterPreset,
  type BattleQuestion,
  type BattleWireEvent,
} from '@/lib/battle/battleTypes';
import { createRoomCode } from '@/lib/battle/battleEngine';
import { createBattleChannel, type BattleChannelHandle } from '@/lib/battle/battleRealtime';
import {
  playBombExplodeSfx,
  playBombThrowSfx,
  playBombTickSfx,
  playFightStartSfx,
  playKoFinishSfx,
  playMiracleCritSfx,
  playStunBuzzSfx,
} from '@/lib/battle/battleAudio';
import { setSoundEnabled } from '@/utils/soundEffects';
import type { BombPassState } from '@/lib/arcade/arcadeTypes';
import type { BattleQuestionMode, GrammarScopeId } from '@/lib/battle/grammarQuestionBuilder';
import { getG40LessonByCode, resolveG40Target } from '@/lib/grammar/curriculum40';
import {
  applyBombPassAnswer,
  BOMB_PASS_CONSTANTS,
  BOMB_PASS_FUSE_OPTIONS_MS,
  buildBombPassSnapshot,
  createInitialBombPassState,
  forcePassBomb,
  joinBombPassPlayer,
  leaveBombPassPlayer,
  setBombPassInitialFuse,
  startBombPass,
  tickBombPass,
} from '@/lib/arcade/bombPassEngine';

export default function TeacherBombPassPage() {
  const [roomCode, setRoomCode] = useState<string>(() => createRoomCode());
  const [bombState, setBombState] = useState<BombPassState>(() =>
    createInitialBombPassState({ roomCode, questions: [] }),
  );
  const bombStateRef = useRef<BombPassState>(bombState);

  const [paramsReady, setParamsReady] = useState(false);
  const [questionMode, setQuestionMode] = useState<BattleQuestionMode>('vocab');
  const [grammarScope, setGrammarScope] = useState<GrammarScopeId>('all');
  const [launchLessonCode, setLaunchLessonCode] = useState<string | null>(null);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [totalStagesCovered, setTotalStagesCovered] = useState(0);
  const [rematchLoading, setRematchLoading] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [joinUrl, setJoinUrl] = useState('');
  const [channelStatus, setChannelStatus] = useState('CONNECTING');
  const [soundOn, setSoundOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [boomFlashName, setBoomFlashName] = useState<string | null>(null);
  const [nowTick, setNowTick] = useState(() => Date.now());

  const channelRef = useRef<BattleChannelHandle | null>(null);
  const lastTickSfxAtRef = useRef(0);
  const lastSyncAtRef = useRef(0);

  const updateBombState = useCallback((next: BombPassState) => {
    bombStateRef.current = next;
    setBombState(next);
  }, []);

  const fetchMixedQuestions = useCallback(
    async (
      mode: BattleQuestionMode = questionMode,
      scope: GrammarScopeId = grammarScope,
    ): Promise<BattleQuestion[]> => {
      const params = new URLSearchParams({ mode, grammarScope: scope });
      const res = await fetch(`/api/battle/questions?${params.toString()}`, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || data?.message || 'ไม่สามารถโหลดคลังโจทย์ได้');
      }
      setTotalStagesCovered(Number(data.totalStagesCovered || 0));
      return (data.questions || []) as BattleQuestion[];
    },
    [questionMode, grammarScope],
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const source = sp.get('source');
    const lessonParam = sp.get('lesson');
    const target = resolveG40Target(lessonParam);
    if (source === 'grammar' && target && lessonParam) {
      setQuestionMode('grammar');
      setGrammarScope(`lesson-${target.unifiedStepOrder}`);
      setLaunchLessonCode(lessonParam);
    }
    setParamsReady(true);
  }, []);

  useEffect(() => {
    if (!paramsReady) return;
    let active = true;
    setQuestionsLoading(true);
    fetchMixedQuestions(questionMode, grammarScope)
      .then((qs) => {
        if (!active) return;
        updateBombState({ ...bombStateRef.current, questions: qs });
      })
      .catch((err) => {
        if (!active) return;
        toast.error(err instanceof Error ? err.message : 'โหลดโจทย์ไม่สำเร็จ');
      })
      .finally(() => {
        if (active) setQuestionsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [paramsReady, fetchMixedQuestions, questionMode, grammarScope, updateBombState]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}/battle?room=${roomCode}`;
    setJoinUrl(url);
    QRCode.toDataURL(url, {
      width: 240,
      margin: 1,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [roomCode]);

  const broadcastSnap = useCallback(
    async (
      state: BombPassState,
      eventKind?: 'pass' | 'wrong' | 'explode' | 'start' | 'end',
    ) => {
      const now = Date.now();
      lastSyncAtRef.current = now;
      await channelRef.current?.send({
        type: 'bomb_sync',
        snap: buildBombPassSnapshot(state, now),
        eventKind,
      });
    },
    [],
  );

  // Authoritative 100ms Bomb Fuse Clock + Accelerating Heartbeat Tick SFX
  useEffect(() => {
    if (bombState.status !== 'playing') return;
    const id = setInterval(() => {
      const now = Date.now();
      setNowTick(now);
      const cur = bombStateRef.current;
      const tickRes = tickBombPass(cur, now);

      if (tickRes.exploded) {
        updateBombState(tickRes.state);
        playBombExplodeSfx();
        if (tickRes.explodedName) {
          setBoomFlashName(tickRes.explodedName);
          setTimeout(() => setBoomFlashName(null), 1300);
        }
        if (tickRes.state.status === 'finished') {
          setTimeout(() => playKoFinishSfx(), 500);
          void broadcastSnap(tickRes.state, 'end');
        } else {
          void broadcastSnap(tickRes.state, 'explode');
        }
        return;
      }

      // Accelerating tick-tock audio based on remaining fuse!
      const rem = Math.max(0, cur.bombExpiresAtMs - now);
      const urgency = 1 - Math.min(1, rem / Math.max(1, cur.bombDurationMs));
      const interval = rem <= 2500 ? 220 : rem <= 5000 ? 420 : 750;
      if (now - lastTickSfxAtRef.current >= interval) {
        lastTickSfxAtRef.current = now;
        playBombTickSfx(urgency);
      }

      // Gentle 1.5s sync heartbeat so mobile fuse timers stay tight
      if (now - lastSyncAtRef.current >= 1500) {
        void broadcastSnap(cur);
      }
    }, 100);
    return () => clearInterval(id);
  }, [bombState.status, updateBombState, broadcastSnap]);

  const handleWireEvent = useCallback(
    async (ev: BattleWireEvent) => {
      const ch = channelRef.current;
      const cur = bombStateRef.current;
      const now = Date.now();

      if (ev.type === 'join_request') {
        const res = joinBombPassPlayer(cur, {
          playerId: ev.playerId,
          name: ev.name,
          fighterId: ev.fighterId,
        });
        if (!res.ok) {
          const reason =
            res.error === 'ROOM_FULL'
              ? `ห้องเต็มแล้ว (${BOMB_PASS_CONSTANTS.MAX_PLAYERS} คน)`
              : 'เริ่มโยนระเบิดไปแล้ว ไม่สามารถเข้ากลางคันได้';
          await ch?.send({ type: 'join_rejected', playerId: ev.playerId, reason });
          return;
        }
        updateBombState(res.state);
        await ch?.send({
          type: 'arcade_ack',
          gameMode: 'bomb-pass',
          playerId: ev.playerId,
          bombSnap: buildBombPassSnapshot(res.state, now),
        });
        await broadcastSnap(res.state);
        return;
      }

      if (ev.type === 'leave_notice') {
        if (cur.status === 'lobby') {
          const next = leaveBombPassPlayer(cur, ev.playerId);
          updateBombState(next);
          await broadcastSnap(next);
        }
        return;
      }

      if (ev.type === 'sync_request') {
        if (!cur.players[ev.playerId]) {
          await ch?.send({
            type: 'join_rejected',
            playerId: ev.playerId,
            reason: 'ไม่พบข้อมูลผู้เล่นในห้องนี้ กรุณาเข้าร่วมใหม่',
          });
          return;
        }
        await ch?.send({
          type: 'arcade_ack',
          gameMode: 'bomb-pass',
          playerId: ev.playerId,
          bombSnap: buildBombPassSnapshot(cur, now),
        });
        return;
      }

      if (ev.type === 'player_answer') {
        const res = applyBombPassAnswer(cur, {
          playerId: ev.playerId,
          questionIndex: ev.questionIndex,
          choiceIndex: ev.choiceIndex,
          nowMs: now,
        });
        if (!res.accepted) return;
        updateBombState(res.state);
        if (res.isCorrect) {
          if (res.isCritical) {
            playMiracleCritSfx();
          } else {
            playBombThrowSfx();
          }
          await broadcastSnap(res.state, 'pass');
        } else {
          playStunBuzzSfx();
          await broadcastSnap(res.state, 'wrong');
        }
      }
    },
    [broadcastSnap, updateBombState],
  );

  const handleWireEventRef = useRef(handleWireEvent);
  useEffect(() => {
    handleWireEventRef.current = handleWireEvent;
  }, [handleWireEvent]);

  useEffect(() => {
    const ch = createBattleChannel(roomCode, {
      onEvent: (ev) => void handleWireEventRef.current(ev),
      onStatus: setChannelStatus,
    });
    channelRef.current = ch;
    return () => {
      void ch.send({ type: 'host_closed', roomCode }).catch(() => {});
      void ch.close().catch(() => {});
      channelRef.current = null;
    };
  }, [roomCode]);

  const handleStart = async () => {
    const res = startBombPass(bombStateRef.current, Date.now());
    if (!res.ok) {
      toast.error('ต้องมีผู้เล่นอย่างน้อย 2 คนก่อนเริ่มโยนระเบิด');
      return;
    }
    updateBombState(res.state);
    playFightStartSfx();
    await broadcastSnap(res.state, 'start');
  };

  const handleForcePass = async () => {
    const next = forcePassBomb(bombStateRef.current, Date.now());
    updateBombState(next);
    playBombThrowSfx();
    await broadcastSnap(next, 'pass');
  };

  const handleRematch = async () => {
    setRematchLoading(true);
    try {
      const fresh = await fetchMixedQuestions(questionMode, grammarScope);
      const base: BombPassState = { ...bombStateRef.current, questions: fresh };
      const res = startBombPass(base, Date.now());
      if (res.ok) {
        updateBombState(res.state);
        playFightStartSfx();
        await broadcastSnap(res.state, 'start');
      }
    } catch {
      toast.error('โหลดโจทย์รอบใหม่ไม่สำเร็จ');
    } finally {
      setRematchLoading(false);
    }
  };

  const handleSelectInitialFuse = async (ms: number) => {
    const next = setBombPassInitialFuse(bombStateRef.current, ms);
    updateBombState(next);
    await broadcastSnap(next);
  };

  const handleBackToLobby = async () => {
    const cur = bombStateRef.current;
    let reset = createInitialBombPassState({
      roomCode: cur.roomCode,
      questions: cur.questions,
      initialFuseMs: cur.initialFuseMs,
    });
    for (const p of Object.values(cur.players)) {
      reset = joinBombPassPlayer(reset, {
        playerId: p.playerId,
        name: p.name,
        fighterId: p.fighterId,
      }).state;
    }
    updateBombState(reset);
    await broadcastSnap(reset);
  };

  const handleCreateNewRoom = () => {
    const code = createRoomCode();
    setRoomCode(code);
    updateBombState(
      createInitialBombPassState({
        roomCode: code,
        questions: bombStateRef.current.questions,
        initialFuseMs: bombStateRef.current.initialFuseMs,
      }),
    );
    toast.success(`สร้างห้อง Bomb Pass ใหม่: ${code}`);
  };

  const handleKickPlayer = async (playerId: string) => {
    const next = leaveBombPassPlayer(bombStateRef.current, playerId);
    updateBombState(next);
    await channelRef.current?.send({
      type: 'join_rejected',
      playerId,
      reason: 'คุณครูนำคุณออกจากห้องแล้ว',
    });
    await broadcastSnap(next);
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleToggleFullscreen = async () => {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // ignore
    }
  };

  const launchLessonMeta = launchLessonCode ? getG40LessonByCode(launchLessonCode) : null;
  const topicLabel = questionMode === 'vocab'
    ? `คำศัพท์ (${totalStagesCovered} ด่าน)`
    : launchLessonMeta
      ? `ไวยากรณ์ • ${launchLessonMeta.code} ${launchLessonMeta.titleTh}`
      : questionMode === 'grammar'
        ? 'ไวยากรณ์ (ตามบทเรียน)'
        : 'ผสม ศัพท์ + ไวยากรณ์';
  const snap = buildBombPassSnapshot(bombState, nowTick);
  const playerList = Object.values(bombState.players);

  if (bombState.status !== 'lobby') {
    return (
      <div className="min-h-screen w-full bg-[#120907] text-slate-100 flex flex-col relative overflow-hidden">
        <div className="z-30 flex items-center justify-between px-4 py-1.5 bg-slate-950/90 border-b border-slate-800 text-xs">
          <div className="flex items-center gap-2 font-mono font-bold text-slate-300">
            <Bomb className="w-4 h-4 text-orange-400" />
            <span>BOMB PASS • ROOM {roomCode}</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              {channelStatus === 'SUBSCRIBED' ? '● LIVE' : channelStatus}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSound}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5 text-amber-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
              <span className="hidden sm:inline">{soundOn ? 'เสียง: เปิด' : 'เสียง: ปิด'}</span>
            </button>
            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">เต็มจอ</span>
            </button>
            <button
              type="button"
              onClick={handleBackToLobby}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold cursor-pointer"
            >
              กลับ Lobby
            </button>
          </div>
        </div>

        <BombPassStage
          snap={snap}
          boomFlashName={boomFlashName}
          isLoadingRematch={rematchLoading}
          onForcePass={handleForcePass}
          onRematch={handleRematch}
          onBackToLobby={handleBackToLobby}
        />
      </div>
    );
  }

  return (
    <AdminSubpageShell activeHref="/admin/battle" pageTitle="Bomb Pass — Hot Potato Vocab">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <ArcadeModeBar activeMode="bomb-pass" />

        <div className="relative rounded-3xl overflow-hidden border-2 border-orange-500/60 bg-[#120907] shadow-2xl">
          <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-gradient-to-r from-slate-950/95 via-orange-950/55 to-slate-950/85">
            <div className="space-y-2.5 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/60 text-orange-200 text-xs font-black tracking-wider">
                <Bomb className="w-3.5 h-3.5" />
                HOT POTATO TIME-BOMB • 2–{BOMB_PASS_CONSTANTS.MAX_PLAYERS} คน
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                💣 Bomb Pass — โยนระเบิดเวลาคำศัพท์!
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                ระบบจะสุ่มโยนระเบิดไปที่มือถือของนักเรียน 1 คน คนถือระเบิดต้องรีบตอบให้ถูกเพื่อโยนต่อ!
                ตอบผิดเวลาลดทันที <span className="text-rose-300 font-black">1.5 วินาที</span>
                หมดเวลาระเบิดตูมตกรอบ ชนวนจะสั้นลงเรื่อยๆ จนเหลือผู้รอดชีวิตคนสุดท้าย!
              </p>
              {/* Configurable Initial Bomb Timer Selector */}
              <div className="pt-1 space-y-1.5">
                <div className="text-[11px] font-black text-amber-300">
                  กำหนดเวลาชนวนระเบิดเริ่มต้น (Initial Fuse Timer):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {BOMB_PASS_FUSE_OPTIONS_MS.map((ms) => {
                    const sec = Math.round(ms / 1000);
                    const active = bombState.initialFuseMs === ms;
                    return (
                      <button
                        key={ms}
                        type="button"
                        onClick={() => handleSelectInitialFuse(ms)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                          active
                            ? 'bg-orange-400 text-slate-950 border-white shadow-md'
                            : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-300'
                        }`}
                      >
                        {sec} วินาที
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
                <span className="px-3 py-1 rounded-xl bg-slate-900/90 border border-orange-500/40 text-orange-200">
                  ⏱️ ชนวนเริ่ม {Math.round(bombState.initialFuseMs / 1000)}s → ลดเหลือ 5.5s
                </span>
                <span className="px-3 py-1 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200">
                  📚 {bombState.questions.length} ข้อ • {topicLabel}
                </span>
                {questionMode !== 'vocab' && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuestionMode('vocab');
                      setGrammarScope('all');
                    }}
                    className="px-3 py-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-600 text-sky-300 cursor-pointer transition"
                  >
                    สลับเป็นคลังคำศัพท์
                  </button>
                )}
                {questionMode === 'vocab' && launchLessonMeta && (
                  <button
                    type="button"
                    onClick={() => {
                      const t = resolveG40Target(launchLessonMeta.code);
                      if (!t) return;
                      setQuestionMode('grammar');
                      setGrammarScope(`lesson-${t.unifiedStepOrder}`);
                    }}
                    className="px-3 py-1 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/50 text-indigo-200 cursor-pointer transition"
                  >
                    กลับไปโจทย์ {launchLessonMeta.code}
                  </button>
                )}
              </div>
            </div>

            <div className="shrink-0 rounded-3xl bg-slate-900/95 border-2 border-orange-400/60 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 shadow-2xl">
              <div className="w-36 h-36 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0">
                {qrDataUrl ? (
                  <img src={qrDataUrl} alt={`QR Room ${roomCode}`} className="w-full h-full" />
                ) : (
                  <span className="text-xs text-slate-500 font-bold">กำลังสร้าง QR...</span>
                )}
              </div>
              <div className="text-center sm:text-left space-y-2">
                <div className="text-[11px] font-black uppercase tracking-widest text-orange-300">
                  รหัสห้อง (ROOM CODE)
                </div>
                <div className="text-4xl font-mono font-black tracking-[0.2em] text-white">
                  {roomCode}
                </div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(joinUrl);
                        toast.success('คัดลอกลิงก์เข้าห้อง Bomb Pass แล้ว');
                      } catch {
                        toast.error('ไม่สามารถคัดลอกลิงก์ได้');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 text-xs font-bold cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    คัดลอกลิงก์
                  </button>
                  <button
                    type="button"
                    onClick={handleCreateNewRoom}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    เปลี่ยนรหัส
                  </button>
                  {joinUrl && (
                    <a
                      href={joinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      เปิดหน้ามือถือ
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Player Roster + Start Button */}
        <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Users className="w-5 h-5 text-orange-400" />
              <h2 className="text-lg font-black text-white">
                ผู้เข้าร่วม ({playerList.length}/{BOMB_PASS_CONSTANTS.MAX_PLAYERS} คน — ขั้นต่ำ 2 คน)
              </h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                {channelStatus === 'SUBSCRIBED' ? '● พร้อมรับนักเรียน' : channelStatus}
              </span>
            </div>

            <button
              type="button"
              disabled={playerList.length < 2 || questionsLoading || bombState.questions.length < 4}
              onClick={handleStart}
              className="px-7 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-400 hover:brightness-110 text-slate-950 font-black text-base shadow-xl shadow-orange-500/25 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Bomb className="w-5 h-5" />
              <span>{questionsLoading ? 'กำลังโหลดคลังศัพท์...' : '💣 START BOMB PASS!'}</span>
            </button>
          </div>

          {playerList.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 py-12 text-center space-y-1">
              <div className="text-3xl">💣</div>
              <div className="text-sm font-bold text-slate-300">
                ให้นักเรียนสแกน QR หรือเข้า <span className="text-amber-300 font-mono">/battle</span> แล้วกรอกรหัส{' '}
                <span className="text-white font-mono">{roomCode}</span>
              </div>
              <div className="text-xs text-slate-500">
                เข้าอย่างน้อย 2 คนขึ้นไป จากนั้นกด START BOMB PASS! ได้เลย
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
              {playerList.map((p) => {
                const preset = getFighterPreset(p.fighterId);
                return (
                  <div
                    key={p.playerId}
                    className="rounded-2xl bg-slate-950 border border-slate-800 p-2.5 flex items-center gap-2"
                  >
                    <img
                      src={preset.spriteSrc}
                      alt={preset.name}
                      className="w-10 h-10 object-contain shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-black text-white truncate">{p.name}</div>
                      <div className="text-[10px] text-slate-400 truncate">{preset.name}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleKickPlayer(p.playerId)}
                      title="นำออกจากห้อง"
                      className="p-1 rounded-lg hover:bg-rose-500/20 text-slate-500 hover:text-rose-300 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AdminSubpageShell>
  );
}
