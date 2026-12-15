'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { toast } from 'sonner';
import {
  Copy,
  ExternalLink,
  Heart,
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
import SurvivalStage from '@/components/arcade/SurvivalStage';
import {
  getFighterPreset,
  type BattleQuestion,
  type BattleWireEvent,
} from '@/lib/battle/battleTypes';
import { createRoomCode } from '@/lib/battle/battleEngine';
import { createBattleChannel, type BattleChannelHandle } from '@/lib/battle/battleRealtime';
import {
  playFightStartSfx,
  playHeartBreakSfx,
  playKoFinishSfx,
  playMiracleCritSfx,
} from '@/lib/battle/battleAudio';
import { setSoundEnabled } from '@/utils/soundEffects';
import type { SurvivalHeartPreset, SurvivalState } from '@/lib/arcade/arcadeTypes';
import {
  advanceSurvivalRound,
  buildSurvivalSnapshot,
  createInitialSurvivalState,
  joinSurvivalPlayer,
  leaveSurvivalPlayer,
  resolveSurvivalRound,
  setSurvivalConfig,
  startSurvival,
  submitSurvivalAnswer,
  SURVIVAL_CONSTANTS,
  SURVIVAL_HEART_OPTIONS,
  SURVIVAL_TIMER_OPTIONS_MS,
} from '@/lib/arcade/survivalEngine';

export default function TeacherSurvivalPage() {
  const [roomCode, setRoomCode] = useState<string>(() => createRoomCode());
  const [survState, setSurvState] = useState<SurvivalState>(() =>
    createInitialSurvivalState({ roomCode, questions: [] }),
  );
  const survStateRef = useRef<SurvivalState>(survState);

  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [totalStagesCovered, setTotalStagesCovered] = useState(0);
  const [rematchLoading, setRematchLoading] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [joinUrl, setJoinUrl] = useState('');
  const [channelStatus, setChannelStatus] = useState('CONNECTING');
  const [soundOn, setSoundOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [nowTick, setNowTick] = useState(() => Date.now());

  const channelRef = useRef<BattleChannelHandle | null>(null);
  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateSurvState = useCallback((next: SurvivalState) => {
    survStateRef.current = next;
    setSurvState(next);
  }, []);

  const fetchMixedQuestions = useCallback(async (): Promise<BattleQuestion[]> => {
    const res = await fetch('/api/battle/questions', { cache: 'no-store' });
    const data = await res.json();
    if (!res.ok || !data?.success) {
      throw new Error(data?.message || 'ไม่สามารถโหลดคลังคำศัพท์ได้');
    }
    setTotalStagesCovered(Number(data.totalStagesCovered || 0));
    return (data.questions || []) as BattleQuestion[];
  }, []);

  useEffect(() => {
    let active = true;
    setQuestionsLoading(true);
    fetchMixedQuestions()
      .then((qs) => {
        if (!active) return;
        updateSurvState({ ...survStateRef.current, questions: qs });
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
  }, [fetchMixedQuestions, updateSurvState]);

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

  const broadcastSnap = useCallback(async (state: SurvivalState) => {
    await channelRef.current?.send({
      type: 'survival_sync',
      snap: buildSurvivalSnapshot(state, Date.now()),
    });
  }, []);

  const triggerResolveRound = useCallback(async () => {
    const cur = survStateRef.current;
    if (cur.status !== 'question') return;
    const resolved = resolveSurvivalRound(cur);
    updateSurvState(resolved);

    if (resolved.status === 'finished') {
      playKoFinishSfx();
    } else if (resolved.lastRoundMiracleNames.length > 0) {
      playMiracleCritSfx();
    } else {
      const anyLostHeart = Object.values(resolved.players).some(
        (p) => p.hearts < (cur.players[p.playerId]?.hearts ?? p.hearts),
      );
      if (anyLostHeart || resolved.lastRoundEliminatedNames.length > 0) {
        playHeartBreakSfx();
      }
    }
    await broadcastSnap(resolved);
  }, [broadcastSnap, updateSurvState]);

  const handleNextRound = useCallback(async () => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    const cur = survStateRef.current;
    if (cur.status !== 'reveal') return;
    const next = advanceSurvivalRound(cur, Date.now());
    updateSurvState(next);
    await broadcastSnap(next);
  }, [broadcastSnap, updateSurvState]);

  // 100ms authoritative round countdown + 300ms Wi-Fi grace window
  useEffect(() => {
    if (survState.status !== 'question') return;
    const id = setInterval(() => {
      const now = Date.now();
      setNowTick(now);
      const cur = survStateRef.current;
      if (cur.status === 'question' && now >= cur.roundEndsAtMs + SURVIVAL_CONSTANTS.GRACE_MS) {
        void triggerResolveRound();
      }
    }, 100);
    return () => clearInterval(id);
  }, [survState.status, triggerResolveRound]);

  // Optional 3.5s auto-advance after Reveal so teacher can play hands-free
  useEffect(() => {
    if (survState.status !== 'reveal' || !autoAdvance) return;
    autoAdvanceTimerRef.current = setTimeout(() => {
      void handleNextRound();
    }, 3500);
    return () => {
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
        autoAdvanceTimerRef.current = null;
      }
    };
  }, [survState.status, survState.roundNumber, autoAdvance, handleNextRound]);

  const handleWireEvent = useCallback(
    async (ev: BattleWireEvent) => {
      const ch = channelRef.current;
      const cur = survStateRef.current;
      const now = Date.now();

      if (ev.type === 'join_request') {
        const res = joinSurvivalPlayer(cur, {
          playerId: ev.playerId,
          name: ev.name,
          fighterId: ev.fighterId,
        });
        if (!res.ok) {
          const reason =
            res.error === 'ROOM_FULL'
              ? `ห้องเต็มแล้ว (${SURVIVAL_CONSTANTS.MAX_PLAYERS} คน)`
              : 'เริ่มแข่งขัน Survival ไปแล้ว ไม่สามารถเข้ากลางคันได้';
          await ch?.send({ type: 'join_rejected', playerId: ev.playerId, reason });
          return;
        }
        updateSurvState(res.state);
        await ch?.send({
          type: 'arcade_ack',
          gameMode: 'survival',
          playerId: ev.playerId,
          survivalSnap: buildSurvivalSnapshot(res.state, now),
        });
        await broadcastSnap(res.state);
        return;
      }

      if (ev.type === 'leave_notice') {
        if (cur.status === 'lobby') {
          const next = leaveSurvivalPlayer(cur, ev.playerId);
          updateSurvState(next);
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
          gameMode: 'survival',
          playerId: ev.playerId,
          survivalSnap: buildSurvivalSnapshot(cur, now),
        });
        return;
      }

      if (ev.type === 'player_answer') {
        const res = submitSurvivalAnswer(cur, {
          playerId: ev.playerId,
          questionIndex: ev.questionIndex,
          choiceIndex: ev.choiceIndex,
          nowMs: now,
        });
        if (!res.accepted) return;
        updateSurvState(res.state);
        if (res.allAliveAnswered) {
          await triggerResolveRound();
        }
      }
    },
    [broadcastSnap, triggerResolveRound, updateSurvState],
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
    const res = startSurvival(survStateRef.current, Date.now());
    if (!res.ok) {
      toast.error('ต้องมีผู้เล่นอย่างน้อย 1 คนก่อนเริ่ม Survival');
      return;
    }
    updateSurvState(res.state);
    playFightStartSfx();
    await broadcastSnap(res.state);
  };

  const handleRematch = async () => {
    setRematchLoading(true);
    try {
      const fresh = await fetchMixedQuestions();
      const base: SurvivalState = { ...survStateRef.current, questions: fresh };
      const res = startSurvival(base, Date.now());
      if (res.ok) {
        updateSurvState(res.state);
        playFightStartSfx();
        await broadcastSnap(res.state);
      }
    } catch {
      toast.error('โหลดโจทย์รอบใหม่ไม่สำเร็จ');
    } finally {
      setRematchLoading(false);
    }
  };

  const handleSelectHearts = async (hearts: SurvivalHeartPreset) => {
    const next = setSurvivalConfig(survStateRef.current, { startingHearts: hearts });
    updateSurvState(next);
    await broadcastSnap(next);
  };

  const handleSelectBaseTimer = async (ms: number) => {
    const next = setSurvivalConfig(survStateRef.current, { baseRoundDurationMs: ms });
    updateSurvState(next);
    await broadcastSnap(next);
  };

  const handleBackToLobby = async () => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    const cur = survStateRef.current;
    let reset = createInitialSurvivalState({
      roomCode: cur.roomCode,
      questions: cur.questions,
      startingHearts: cur.startingHearts,
      baseRoundDurationMs: cur.baseRoundDurationMs,
    });
    for (const p of Object.values(cur.players)) {
      reset = joinSurvivalPlayer(reset, {
        playerId: p.playerId,
        name: p.name,
        fighterId: p.fighterId,
      }).state;
    }
    updateSurvState(reset);
    await broadcastSnap(reset);
  };

  const handleCreateNewRoom = () => {
    const code = createRoomCode();
    setRoomCode(code);
    updateSurvState(
      createInitialSurvivalState({
        roomCode: code,
        questions: survStateRef.current.questions,
        startingHearts: survStateRef.current.startingHearts,
        baseRoundDurationMs: survStateRef.current.baseRoundDurationMs,
      }),
    );
    toast.success(`สร้างห้อง Survival ใหม่: ${code}`);
  };

  const handleKickPlayer = async (playerId: string) => {
    const next = leaveSurvivalPlayer(survStateRef.current, playerId);
    updateSurvState(next);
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

  const snap = buildSurvivalSnapshot(survState, nowTick);
  const playerList = Object.values(survState.players);

  if (survState.status !== 'lobby') {
    return (
      <div className="min-h-screen w-full bg-[#06100f] text-slate-100 flex flex-col relative overflow-hidden">
        <div className="z-30 flex items-center justify-between px-4 py-1.5 bg-slate-950/90 border-b border-slate-800 text-xs">
          <div className="flex items-center gap-2 font-mono font-bold text-slate-300">
            <Heart className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            <span>SURVIVAL 3❤ • ROOM {roomCode}</span>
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

        <SurvivalStage
          snap={snap}
          autoAdvance={autoAdvance}
          isLoadingRematch={rematchLoading}
          onToggleAutoAdvance={() => setAutoAdvance((v) => !v)}
          onRevealNow={triggerResolveRound}
          onNextRound={handleNextRound}
          onRematch={handleRematch}
          onBackToLobby={handleBackToLobby}
        />
      </div>
    );
  }

  return (
    <AdminSubpageShell activeHref="/admin/battle" pageTitle="Survival Knockout — 3-Heart Quiz">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <ArcadeModeBar activeMode="survival" />

        <div className="relative rounded-3xl overflow-hidden border-2 border-emerald-500/60 bg-[#06100f] shadow-2xl">
          <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-gradient-to-r from-slate-950/95 via-emerald-950/50 to-slate-950/85">
            <div className="space-y-2.5 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/60 text-emerald-200 text-xs font-black tracking-wider">
                <Heart className="w-3.5 h-3.5 fill-emerald-300" />
                SURVIVAL KNOCKOUT • สูงสุด {SURVIVAL_CONSTANTS.MAX_PLAYERS} คน
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                ❤️ Survival 3❤ — ตอบพร้อมกัน คัดออกทีละรอบ!
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                ทุกคนเริ่มด้วย <span className="text-rose-400 font-black">❤️ {survState.startingHearts} หัวใจ</span> และตอบโจทย์เดียวกันพร้อมกัน!
                ตอบผิดหรือตอบไม่ทันเสีย 1 หัวใจ เวลาจะหดสั้นลงเรื่อยๆ จนเหลือแชมป์ผู้รอดชีวิตคนสุดท้าย!
              </p>

              {/* Configurable Starting Hearts (3 / 5 / 10) + Round Timer (10s / 15s / 20s / 30s) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-black text-rose-300">
                    กำหนดจำนวนหัวใจเริ่มต้น (Hearts):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SURVIVAL_HEART_OPTIONS.map((hearts) => {
                      const active = survState.startingHearts === hearts;
                      return (
                        <button
                          key={hearts}
                          type="button"
                          onClick={() => handleSelectHearts(hearts)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                            active
                              ? 'bg-rose-500 text-white border-rose-200 shadow-md'
                              : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-300'
                          }`}
                        >
                          ❤️ {hearts} หัวใจ
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-black text-emerald-300">
                    กำหนดเวลาต่อข้อเริ่มต้น (Timer):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SURVIVAL_TIMER_OPTIONS_MS.map((ms) => {
                      const sec = Math.round(ms / 1000);
                      const active = survState.baseRoundDurationMs === ms;
                      return (
                        <button
                          key={ms}
                          type="button"
                          onClick={() => handleSelectBaseTimer(ms)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                            active
                              ? 'bg-emerald-400 text-slate-950 border-white shadow-md'
                              : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-300'
                          }`}
                        >
                          {sec} วิ
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
                <span className="px-3 py-1 rounded-xl bg-slate-900/90 border border-emerald-500/40 text-emerald-200">
                  ⚡ Sudden Death Revive ถ้าพลาดพร้อมกัน!
                </span>
                <span className="px-3 py-1 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300">
                  📚 {survState.questions.length} ข้อ ({totalStagesCovered} ด่าน)
                </span>
              </div>
            </div>

            <div className="shrink-0 rounded-3xl bg-slate-900/95 border-2 border-emerald-400/60 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 shadow-2xl">
              <div className="w-36 h-36 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0">
                {qrDataUrl ? (
                  <img src={qrDataUrl} alt={`QR Room ${roomCode}`} className="w-full h-full" />
                ) : (
                  <span className="text-xs text-slate-500 font-bold">กำลังสร้าง QR...</span>
                )}
              </div>
              <div className="text-center sm:text-left space-y-2">
                <div className="text-[11px] font-black uppercase tracking-widest text-emerald-300">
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
                        toast.success('คัดลอกลิงก์เข้าห้อง Survival แล้ว');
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
              <Users className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-black text-white">
                ผู้เข้าแข่งขัน ({playerList.length}/{SURVIVAL_CONSTANTS.MAX_PLAYERS} คน)
              </h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                {channelStatus === 'SUBSCRIBED' ? '● พร้อมรับนักเรียน' : channelStatus}
              </span>
            </div>

            <button
              type="button"
              disabled={playerList.length < 1 || questionsLoading || survState.questions.length < 4}
              onClick={handleStart}
              className="px-7 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/25 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Heart className="w-5 h-5 fill-slate-950" />
              <span>{questionsLoading ? 'กำลังโหลดคลังศัพท์...' : '❤️ START SURVIVAL!'}</span>
            </button>
          </div>

          {playerList.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 py-12 text-center space-y-1">
              <div className="text-3xl">❤️</div>
              <div className="text-sm font-bold text-slate-300">
                ให้นักเรียนสแกน QR หรือเข้า <span className="text-amber-300 font-mono">/battle</span> แล้วกรอกรหัส{' '}
                <span className="text-white font-mono">{roomCode}</span>
              </div>
              <div className="text-xs text-slate-500">
                ทุกคนจะได้ 3 หัวใจและตอบคำถามพร้อมกันบนหน้าจอ กด START SURVIVAL! เพื่อเริ่มได้เลย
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
