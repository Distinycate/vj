'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from 'qrcode';
import { toast } from 'sonner';
import {
  Copy,
  ExternalLink,
  Maximize2,
  Minimize2,
  RefreshCw,
  Swords,
  Users,
  Volume2,
  VolumeX,
  X,
  Zap,
  Flag,
} from 'lucide-react';
import AdminSubpageShell from '@/components/admin/AdminSubpageShell';
import BattleHud from '@/components/battle/BattleHud';
import BattleVictoryOverlay from '@/components/battle/BattleVictoryOverlay';
import {
  FighterSprite,
  UltimateCutInBanner,
  type FighterPose,
} from '@/components/battle/FighterSprite';
import {
  BATTLE_CONSTANTS,
  BATTLE_TEAM_SIZES,
  getFighterPreset,
  type BattleAttackEvent,
  type BattleMatchState,
  type BattleQuestion,
  type BattleSide,
  type BattleTeamSize,
  type BattleWireEvent,
  type PublicBattleQuestion,
} from '@/lib/battle/battleTypes';
import {
  applyAnswer,
  buildSyncSnapshot,
  computeMatchSummary,
  createInitialMatchState,
  createRoomCode,
  getPlayersOnSide,
  getPublicQuestionForSide,
  joinPlayer,
  leavePlayer,
  resetForRematch,
  startMatch,
} from '@/lib/battle/battleEngine';
import { createBattleChannel, type BattleChannelHandle } from '@/lib/battle/battleRealtime';
import {
  isSoundEnabled,
  playBossAttackSound,
  playBossHitSound,
  playBossVictorySound,
  playComboSound,
  playWrongSound,
  setSoundEnabled,
} from '@/utils/soundEffects';

const CHOICE_STYLES = [
  { label: 'A', bg: 'bg-rose-600/90 border-rose-400/70 text-white' },
  { label: 'B', bg: 'bg-sky-600/90 border-sky-400/70 text-white' },
  { label: 'C', bg: 'bg-amber-500/95 border-amber-300/80 text-slate-950' },
  { label: 'D', bg: 'bg-emerald-600/90 border-emerald-400/70 text-white' },
] as const;

function ProjectorQuestionPanel({
  side,
  playerName,
  question,
  isStunned,
}: {
  side: BattleSide;
  playerName: string;
  question: PublicBattleQuestion | null;
  isStunned: boolean;
}) {
  const isLeft = side === 'left';
  return (
    <div
      className={`relative rounded-2xl border-2 p-3.5 sm:p-4 backdrop-blur-md transition-all flex flex-col justify-between ${
        question?.isUltimateCharge
          ? 'bg-amber-950/50 border-amber-400 shadow-[0_0_25px_rgba(250,204,21,0.35)]'
          : isLeft
          ? 'bg-slate-950/85 border-sky-500/50'
          : 'bg-slate-950/85 border-rose-500/50'
      }`}
    >
      {/* Header strip */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
              isLeft ? 'bg-sky-500 text-slate-950' : 'bg-rose-500 text-white'
            }`}
          >
            {isLeft ? 'P1' : 'P2'}
          </span>
          <span className="text-xs sm:text-sm font-black text-white truncate">{playerName}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {question?.isUltimateCharge && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black animate-pulse">
              <Zap className="w-3 h-3" /> ULTIMATE!
            </span>
          )}
          {question && (
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
              ด่าน {question.stageNumber}
            </span>
          )}
        </div>
      </div>

      {/* Prompt */}
      {question ? (
        <>
          <div className="mb-3 rounded-xl bg-slate-900/90 border border-slate-700/80 px-3 py-2.5 text-center">
            <div className="text-[11px] font-bold text-slate-400">{question.promptLabel}</div>
            <div className="text-xl sm:text-2xl lg:text-3xl font-black text-white mt-0.5 leading-snug break-words">
              {question.prompt}
            </div>
          </div>

          {/* 4 Multiple Choice Mirror */}
          <div className="grid grid-cols-2 gap-2">
            {question.choices.map((choice, idx) => {
              const style = CHOICE_STYLES[idx];
              return (
                <div
                  key={`${question.id}-${idx}`}
                  className={`rounded-xl border px-2.5 py-2 flex items-center gap-2 shadow-sm ${style.bg}`}
                >
                  <span className="w-6 h-6 rounded-lg bg-black/25 flex items-center justify-center text-xs font-black shrink-0">
                    {style.label}
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold leading-tight line-clamp-2">
                    {choice}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="py-10 text-center text-sm font-bold text-slate-400">
          กำลังเตรียมโจทย์...
        </div>
      )}

      {/* Stun Overlay */}
      <AnimatePresence>
        {isStunned && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 rounded-2xl bg-rose-950/85 backdrop-blur-xs flex flex-col items-center justify-center text-center p-4"
          >
            <div className="text-3xl mb-1">💫</div>
            <div className="text-lg font-black text-rose-200 tracking-wide">ตอบผิด! ติด STUN</div>
            <div className="text-xs font-bold text-rose-300/90 mt-0.5">รอ 1.5 วินาทีเพื่อตอบข้อถัดไป</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AdminBattleHostPage() {
  const [teamSize] = useState<BattleTeamSize>(1);
  const [roomCode, setRoomCode] = useState<string>(() => createRoomCode());
  const [joinUrl, setJoinUrl] = useState<string>('');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [channelStatus, setChannelStatus] = useState<string>('CONNECTING');
  const [questionsLoading, setQuestionsLoading] = useState<boolean>(true);
  const [questionsError, setQuestionsError] = useState<string | null>(null);
  const [stagesCovered, setStagesCovered] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [rematchLoading, setRematchLoading] = useState<boolean>(false);

  const [matchState, setMatchState] = useState<BattleMatchState>(() =>
    createInitialMatchState({ roomCode, teamSize: 1, questions: [] }),
  );
  const matchStateRef = useRef<BattleMatchState>(matchState);
  const channelRef = useRef<BattleChannelHandle | null>(null);
  const arenaContainerRef = useRef<HTMLDivElement | null>(null);

  // Visual FX states
  const [activeAttack, setActiveAttack] = useState<BattleAttackEvent | null>(null);
  const [leftPose, setLeftPose] = useState<FighterPose>('idle');
  const [rightPose, setRightPose] = useState<FighterPose>('idle');
  const [shakeKey, setShakeKey] = useState<number>(0);
  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  const fxTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateMatchState = useCallback((next: BattleMatchState) => {
    matchStateRef.current = next;
    setMatchState(next);
  }, []);

  useEffect(() => {
    setSoundOn(isSoundEnabled());
  }, []);

  // Tick timer while playing so stun overlays clear smoothly at exact timestamp
  useEffect(() => {
    if (matchState.status !== 'playing') return;
    const id = setInterval(() => setNowTick(Date.now()), 150);
    return () => clearInterval(id);
  }, [matchState.status]);

  // Build join URL and local QR data URL whenever roomCode changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}/battle?room=${roomCode}`;
    setJoinUrl(url);
    QRCode.toDataURL(url, {
      width: 220,
      margin: 2,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then((dataUrl) => setQrDataUrl(dataUrl))
      .catch(() => setQrDataUrl(''));
  }, [roomCode]);

  const fetchMixedQuestions = useCallback(async (): Promise<BattleQuestion[]> => {
    setQuestionsLoading(true);
    setQuestionsError(null);
    try {
      const res = await fetch('/api/battle/questions', { cache: 'no-store' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        const errMsg = json.error || 'ไม่สามารถโหลดคลังคำศัพท์ได้';
        setQuestionsError(errMsg);
        return [];
      }
      setStagesCovered(Number(json.totalStagesCovered || 0));
      return (json.questions || []) as BattleQuestion[];
    } catch {
      setQuestionsError('เชื่อมต่อเซิร์ฟเวอร์เพื่อโหลดคำศัพท์ไม่สำเร็จ');
      return [];
    } finally {
      setQuestionsLoading(false);
    }
  }, []);

  // Load initial mixed question pool
  useEffect(() => {
    let active = true;
    fetchMixedQuestions().then((questions) => {
      if (!active || questions.length === 0) return;
      updateMatchState({
        ...matchStateRef.current,
        questions,
      });
    });
    return () => {
      active = false;
    };
  }, [fetchMixedQuestions, updateMatchState]);

  const triggerAttackFx = useCallback((atk: BattleAttackEvent) => {
    if (fxTimeoutRef.current) clearTimeout(fxTimeoutRef.current);

    setActiveAttack(atk);
    setShakeKey((k) => k + 1);

    const attackerPose: FighterPose = atk.isUltimate ? 'ultimate' : 'attack';
    const defenderPose: FighterPose = atk.isKo ? 'ko' : 'hit';

    if (atk.attackerSide === 'left') {
      setLeftPose(attackerPose);
      setRightPose(defenderPose);
    } else {
      setRightPose(attackerPose);
      setLeftPose(defenderPose);
    }

    if (atk.isKo) {
      playBossVictorySound();
    } else if (atk.isUltimate) {
      playBossAttackSound();
      setTimeout(() => playBossHitSound(), 140);
    } else {
      playBossHitSound();
      if (atk.combo >= 3) {
        setTimeout(() => playComboSound(atk.combo), 100);
      }
    }

    const duration = atk.isUltimate ? 1050 : 520;
    fxTimeoutRef.current = setTimeout(() => {
      setActiveAttack(null);
      if (atk.isKo) {
        setLeftPose(atk.attackerSide === 'left' ? 'victory' : 'ko');
        setRightPose(atk.attackerSide === 'right' ? 'victory' : 'ko');
      } else {
        setLeftPose('idle');
        setRightPose('idle');
      }
    }, duration);
  }, []);

  // Handle incoming Realtime events from student phones
  const handleWireEvent = useCallback(
    async (ev: BattleWireEvent) => {
      const ch = channelRef.current;
      const current = matchStateRef.current;

      if (ev.type === 'join_request') {
        const res = joinPlayer(current, {
          playerId: ev.playerId,
          name: ev.name,
          side: ev.side,
          fighterId: ev.fighterId,
        });
        if (!res.ok) {
          const reason =
            res.error === 'TEAM_FULL'
              ? `ฝั่ง${ev.side === 'left' ? 'ซ้าย (P1)' : 'ขวา (P2)'} เต็มแล้ว กรุณาเลือกอีกฝั่ง`
              : 'การแข่งขันเริ่มไปแล้ว ไม่สามารถเข้ากลางคันได้';
          await ch?.send({ type: 'join_rejected', playerId: ev.playerId, reason });
          return;
        }
        updateMatchState(res.state);
        const joined = res.state.players[ev.playerId];
        const snapshot = buildSyncSnapshot(res.state);
        await ch?.send({
          type: 'host_ack',
          playerId: ev.playerId,
          side: joined.side,
          fighterId: joined.fighterId,
          snapshot,
        });
        await ch?.send({ type: 'state_sync', snapshot });
        return;
      }

      if (ev.type === 'leave_notice') {
        if (current.status === 'lobby') {
          const next = leavePlayer(current, ev.playerId);
          updateMatchState(next);
          await ch?.send({ type: 'state_sync', snapshot: buildSyncSnapshot(next) });
        }
        return;
      }

      if (ev.type === 'sync_request') {
        const player = current.players[ev.playerId];
        if (!player) {
          await ch?.send({
            type: 'join_rejected',
            playerId: ev.playerId,
            reason: 'ไม่พบข้อมูลผู้เล่นในห้องนี้ กรุณาเข้าร่วมใหม่',
          });
          return;
        }
        const snapshot = buildSyncSnapshot(current);
        await ch?.send({
          type: 'host_ack',
          playerId: ev.playerId,
          side: player.side,
          fighterId: player.fighterId,
          snapshot,
        });
        return;
      }

      if (ev.type === 'player_answer') {
        const nowMs = Date.now();
        const result = applyAnswer(current, {
          playerId: ev.playerId,
          questionIndex: ev.questionIndex,
          choiceIndex: ev.choiceIndex,
          nowMs,
        });
        if (!result.accepted) return;

        updateMatchState(result.state);
        const player = result.state.players[ev.playerId];
        const snapshot = buildSyncSnapshot(result.state);

        if (result.isCorrect && result.attackEvent) {
          triggerAttackFx(result.attackEvent);
        } else {
          playWrongSound();
        }

        await ch?.send({
          type: 'answer_result',
          playerId: ev.playerId,
          side: player.side,
          questionIndex: ev.questionIndex,
          isCorrect: Boolean(result.isCorrect),
          correctIndex: result.correctIndex ?? 0,
          damage: result.attackEvent?.damage ?? 0,
          isUltimate: Boolean(result.attackEvent?.isUltimate),
          stunMs: result.isCorrect ? 0 : BATTLE_CONSTANTS.STUN_MS,
          snapshot,
        });

        await ch?.send({ type: 'state_sync', snapshot });

        if (result.state.status === 'finished') {
          await ch?.send({
            type: 'match_end',
            summary: computeMatchSummary(result.state),
          });
        }
      }
    },
    [triggerAttackFx, updateMatchState],
  );

  // Keep latest handler ref so channel subscribes once per roomCode
  const handleWireEventRef = useRef(handleWireEvent);
  useEffect(() => {
    handleWireEventRef.current = handleWireEvent;
  }, [handleWireEvent]);

  useEffect(() => {
    const ch = createBattleChannel(roomCode, {
      onEvent: (ev) => {
        void handleWireEventRef.current(ev);
      },
      onStatus: (status) => setChannelStatus(status),
    });
    channelRef.current = ch;

    return () => {
      void ch.send({ type: 'host_closed', roomCode }).catch(() => {});
      void ch.close().catch(() => {});
      channelRef.current = null;
    };
  }, [roomCode]);

  useEffect(() => {
    return () => {
      if (fxTimeoutRef.current) clearTimeout(fxTimeoutRef.current);
    };
  }, []);

  const handleCreateNewRoom = () => {
    const nextCode = createRoomCode();
    setRoomCode(nextCode);
    setLeftPose('idle');
    setRightPose('idle');
    setActiveAttack(null);
    updateMatchState(
      createInitialMatchState({
        roomCode: nextCode,
        teamSize,
        questions: matchStateRef.current.questions,
      }),
    );
    toast.success(`สร้างห้องใหม่รหัส ${nextCode} แล้ว`);
  };

  const handleKickPlayer = async (playerId: string) => {
    const next = leavePlayer(matchStateRef.current, playerId);
    updateMatchState(next);
    await channelRef.current?.send({
      type: 'join_rejected',
      playerId,
      reason: 'คุณครูนำคุณออกจากช่องผู้เล่นแล้ว',
    });
    await channelRef.current?.send({
      type: 'state_sync',
      snapshot: buildSyncSnapshot(next),
    });
  };

  const handleStartMatch = async () => {
    const started = startMatch(matchStateRef.current, Date.now());
    if (!started.ok) {
      toast.error(
        started.error === 'NO_QUESTIONS'
          ? 'ยังโหลดคำถามไม่เสร็จ กรุณารอสักครู่'
          : 'ต้องมีผู้เล่นครบทั้งฝั่งซ้าย (P1) และฝั่งขวา (P2) ก่อนเริ่มสู้ครับ',
      );
      return;
    }
    setLeftPose('idle');
    setRightPose('idle');
    setActiveAttack(null);
    updateMatchState(started.state);
    playBossAttackSound();
    await channelRef.current?.send({
      type: 'state_sync',
      snapshot: buildSyncSnapshot(started.state),
    });
  };

  const handleRematch = async () => {
    setRematchLoading(true);
    try {
      const fresh = await fetchMixedQuestions();
      const reset = resetForRematch(matchStateRef.current, fresh);
      const started = startMatch(reset, Date.now());
      if (started.ok) {
        setLeftPose('idle');
        setRightPose('idle');
        setActiveAttack(null);
        updateMatchState(started.state);
        playBossAttackSound();
        await channelRef.current?.send({
          type: 'state_sync',
          snapshot: buildSyncSnapshot(started.state),
        });
      }
    } finally {
      setRematchLoading(false);
    }
  };

  const handleBackToLobby = async () => {
    const reset = resetForRematch(matchStateRef.current, matchStateRef.current.questions);
    setLeftPose('idle');
    setRightPose('idle');
    setActiveAttack(null);
    updateMatchState(reset);
    await channelRef.current?.send({
      type: 'state_sync',
      snapshot: buildSyncSnapshot(reset),
    });
  };

  const handleForceFinish = async () => {
    const cur = matchStateRef.current;
    if (cur.status !== 'playing') return;
    const winner: BattleSide | null =
      cur.sides.left.hp === cur.sides.right.hp
        ? cur.sides.left.correctCount >= cur.sides.right.correctCount
          ? 'left'
          : 'right'
        : cur.sides.left.hp > cur.sides.right.hp
        ? 'left'
        : 'right';
    const finished: BattleMatchState = {
      ...cur,
      status: 'finished',
      winner,
      finishedAtMs: Date.now(),
    };
    updateMatchState(finished);
    playBossVictorySound();
    await channelRef.current?.send({
      type: 'match_end',
      summary: computeMatchSummary(finished),
    });
  };

  const handleCopyJoinLink = async () => {
    if (!joinUrl) return;
    try {
      await navigator.clipboard.writeText(joinUrl);
      toast.success('คัดลอกลิงก์เข้าห้อง Battle แล้ว');
    } catch {
      toast.error('ไม่สามารถคัดลอกลิงก์ได้');
    }
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleToggleFullscreen = async () => {
    const el = arenaContainerRef.current;
    if (!el || typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Ignore fullscreen denial
    }
  };

  const leftPlayers = getPlayersOnSide(matchState, 'left');
  const rightPlayers = getPlayersOnSide(matchState, 'right');
  const leftLead = leftPlayers[0];
  const rightLead = rightPlayers[0];
  const leftQuestion = getPublicQuestionForSide(matchState, 'left');
  const rightQuestion = getPublicQuestionForSide(matchState, 'right');
  const leftStunned =
    matchState.status === 'playing' && nowTick < matchState.sides.left.stunUntilMs;
  const rightStunned =
    matchState.status === 'playing' && nowTick < matchState.sides.right.stunUntilMs;

  const canStart =
    leftPlayers.length >= 1 &&
    rightPlayers.length >= 1 &&
    matchState.questions.length >= 4 &&
    !questionsLoading;

  // Active Arena / Finished View (full dark Street Fighter arcade presentation)
  if (matchState.status === 'playing' || matchState.status === 'finished') {
    const summary = matchState.status === 'finished' ? computeMatchSummary(matchState) : null;
    const effectiveLeftPose: FighterPose =
      matchState.status === 'playing' && leftStunned && leftPose === 'idle' ? 'stunned' : leftPose;
    const effectiveRightPose: FighterPose =
      matchState.status === 'playing' && rightStunned && rightPose === 'idle'
        ? 'stunned'
        : rightPose;
    const attackerPreset = activeAttack ? getFighterPreset(activeAttack.fighterId) : null;

    return (
      <div
        ref={arenaContainerRef}
        className="min-h-screen w-full bg-[#090B16] text-slate-100 flex flex-col relative overflow-hidden select-none"
      >
        {/* Top Utility Controls Strip */}
        <div className="z-30 flex items-center justify-between px-4 py-1.5 bg-slate-950/90 border-b border-slate-800/80 text-xs">
          <div className="flex items-center gap-2 font-mono font-bold text-slate-300">
            <Swords className="w-4 h-4 text-amber-400" />
            <span>ROOM: {roomCode}</span>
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
            {matchState.status === 'playing' && (
              <button
                type="button"
                onClick={handleForceFinish}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 font-bold cursor-pointer"
              >
                <Flag className="w-3.5 h-3.5" />
                <span>จบเกม</span>
              </button>
            )}
          </div>
        </div>

        {/* Street Fighter Top HUD */}
        <div className="z-20">
          <BattleHud state={matchState} />
        </div>

        {/* Street Fighter Stage + Animated Fighters */}
        <motion.div
          key={shakeKey}
          animate={
            shakeKey > 0
              ? {
                  x: activeAttack?.isUltimate
                    ? [0, -16, 16, -12, 12, -6, 0]
                    : [0, -8, 8, -4, 4, 0],
                  y: activeAttack?.isUltimate ? [0, -8, 8, -4, 0] : [0, -3, 3, 0],
                }
              : {}
          }
          transition={{ duration: activeAttack?.isUltimate ? 0.45 : 0.25 }}
          className="relative w-full h-[250px] sm:h-[300px] lg:h-[340px] shrink-0 overflow-hidden border-y-2 border-amber-400/30"
        >
          {/* 2D Anime Rooftop Dojo Background */}
          <img
            src="/images/battle/stage-dojo.jpg"
            alt="Moonlit Dojo Stage"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/85" />

          {/* Ultimate Full-Stage Flash Tint */}
          <AnimatePresence>
            {activeAttack?.isUltimate && (
              <motion.div
                key={`flash-${activeAttack.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.75, 0.15, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 z-20 bg-amber-300 mix-blend-screen pointer-events-none"
              />
            )}
          </AnimatePresence>

          {/* Fighters Standing on Dojo Floor */}
          <div className="relative z-10 max-w-6xl mx-auto h-full px-6 sm:px-14 pb-3 flex items-end justify-between">
            <FighterSprite
              fighterId={leftLead?.fighterId ?? 'striker'}
              side="left"
              pose={effectiveLeftPose}
            />
            <FighterSprite
              fighterId={rightLead?.fighterId ?? 'brawler'}
              side="right"
              pose={effectiveRightPose}
            />
          </div>

          {/* Flying Energy Projectile (Hadouken / Flame / Lightning / Emerald Beam) */}
          <AnimatePresence>
            {activeAttack && attackerPreset && (
              <motion.div
                key={`proj-${activeAttack.id}`}
                initial={{
                  left: activeAttack.attackerSide === 'left' ? '22%' : '78%',
                  opacity: 1,
                  scale: activeAttack.isUltimate ? 1.5 : 0.9,
                }}
                animate={{
                  left: activeAttack.attackerSide === 'left' ? '74%' : '26%',
                  opacity: [1, 1, 0],
                  scale: activeAttack.isUltimate ? 2.1 : 1.2,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: activeAttack.isUltimate ? 0.42 : 0.28, ease: 'easeIn' }}
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30"
              >
                <div
                  className={`${
                    activeAttack.isUltimate ? 'w-32 h-16' : 'w-20 h-10'
                  } rounded-full blur-[2px] border-2 border-white shadow-[0_0_35px_currentColor]`}
                  style={{
                    color: attackerPreset.glowHex,
                    background: `radial-gradient(circle, #ffffff 0%, ${attackerPreset.glowHex} 45%, ${attackerPreset.accentHex} 100%)`,
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Arcade Damage Number on Defender */}
          <AnimatePresence>
            {activeAttack && (
              <motion.div
                key={`dmg-${activeAttack.id}`}
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{ opacity: 1, y: -30, scale: activeAttack.isUltimate ? 1.35 : 1.05 }}
                exit={{ opacity: 0, y: -60 }}
                transition={{ duration: 0.55 }}
                className={`pointer-events-none absolute top-10 z-30 font-black italic drop-shadow-[0_4px_0_rgba(0,0,0,0.9)] ${
                  activeAttack.defenderSide === 'right' ? 'right-12 sm:right-28' : 'left-12 sm:left-28'
                }`}
              >
                {activeAttack.isUltimate && (
                  <div className="text-xs sm:text-sm tracking-widest text-amber-200 uppercase">
                    ⚡ ULTIMATE HIT!
                  </div>
                )}
                <div
                  className={`text-3xl sm:text-5xl ${
                    activeAttack.isUltimate ? 'text-amber-300' : 'text-rose-400'
                  }`}
                >
                  -{activeAttack.damage}
                </div>
                {activeAttack.speedBonus > 0 && !activeAttack.isUltimate && (
                  <div className="text-[11px] font-black text-sky-300">
                    SPEED +{activeAttack.speedBonus}!
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Street Fighter Super Combo Cut-In Banner on 10th / 20th hit */}
          <AnimatePresence>
            {activeAttack?.isUltimate && (
              <UltimateCutInBanner
                key={`cutin-${activeAttack.id}`}
                fighterId={activeAttack.fighterId}
                playerName={activeAttack.playerName}
                side={activeAttack.attackerSide}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Split Two-Sided Questions (Projector Mirror) */}
        <div className="flex-1 bg-[#090B16] px-3 sm:px-6 py-3">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 h-full">
            <ProjectorQuestionPanel
              side="left"
              playerName={leftLead?.name || 'Player 1'}
              question={leftQuestion}
              isStunned={leftStunned}
            />
            <ProjectorQuestionPanel
              side="right"
              playerName={rightLead?.name || 'Player 2'}
              question={rightQuestion}
              isStunned={rightStunned}
            />
          </div>
        </div>

        {/* Victory / K.O. Summary Modal */}
        {summary && (
          <BattleVictoryOverlay
            summary={summary}
            isLoadingRematch={rematchLoading}
            onRematch={handleRematch}
            onBackToLobby={handleBackToLobby}
          />
        )}
      </div>
    );
  }

  // Teacher Lobby View
  return (
    <AdminSubpageShell activeHref="/admin/battle" pageTitle="Live Battle Arena">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Hero Arena Banner */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/50 bg-[#090B16] shadow-2xl">
          <img
            src="/images/battle/stage-dojo.jpg"
            alt="Battle Dojo Preview"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="relative z-10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/60">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/60 text-amber-300 text-xs font-black tracking-wider">
                <Swords className="w-3.5 h-3.5" />
                STREET FIGHTER VOCAB ARENA • MVP 1v1
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Live Battle — แข่งตอบศัพท์ 2 ฝั่งบนมือถือ
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                นักเรียนสแกน QR หรือใส่รหัสห้องบนมือถือเพื่อเข้าดวลแบบ Kahoot คำถามผสมจากทุกด่าน
                ตอบถูกตัวละครโจมตีลดเลือดฝั่งตรงข้าม พร้อมท่าไม้ตาย{' '}
                <span className="text-amber-300 font-black">⚡ ULTIMATE</span> ในข้อที่ถูกครั้งที่ 10 และ 20
                (เล่นจบแสดงสรุปคะแนนและ % ทันที ไม่บันทึกฐานข้อมูล)
              </p>

              {/* Team Size Selector (1v1 active + multi-mode roadmap) */}
              <div className="pt-2">
                <div className="text-[11px] font-bold text-slate-400 mb-1.5 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-sky-400" />
                  <span>ขนาดทีมต่อฝั่ง (รองรับการขยายหลายโหมด):</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {BATTLE_TEAM_SIZES.map((sz) => {
                    const isMvp = sz === 1;
                    return (
                      <span
                        key={sz}
                        className={`px-3 py-1 rounded-xl text-xs font-black border ${
                          isMvp
                            ? 'bg-amber-400 text-slate-950 border-amber-200 shadow'
                            : 'bg-slate-900/80 text-slate-500 border-slate-700/70'
                        }`}
                      >
                        {sz}v{sz} {isMvp ? '• พร้อมเล่น' : '(เร็วๆ นี้)'}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Room Code + Local QR Box */}
            <div className="shrink-0 rounded-3xl bg-slate-900/95 border-2 border-amber-400/60 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 shadow-2xl">
              <div className="w-36 h-36 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0">
                {qrDataUrl ? (
                  <img src={qrDataUrl} alt={`QR Room ${roomCode}`} className="w-full h-full" />
                ) : (
                  <span className="text-xs text-slate-500 font-bold">กำลังสร้าง QR...</span>
                )}
              </div>

              <div className="text-center sm:text-left space-y-2">
                <div className="text-[11px] font-black uppercase tracking-widest text-amber-300">
                  รหัสห้อง (ROOM CODE)
                </div>
                <div className="text-4xl font-mono font-black tracking-[0.2em] text-white">
                  {roomCode}
                </div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <button
                    type="button"
                    onClick={handleCopyJoinLink}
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
                  <a
                    href={`/battle?room=${roomCode}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    เปิดจอมือถือ
                  </a>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  สถานะเชื่อมต่อ:{' '}
                  <span className={channelStatus === 'SUBSCRIBED' ? 'text-emerald-400 font-bold' : 'text-amber-300'}>
                    {channelStatus === 'SUBSCRIBED' ? 'พร้อมรับผู้เล่น (LIVE)' : channelStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Question Pool Status */}
        {questionsError ? (
          <div className="rounded-2xl bg-rose-500/15 border border-rose-400/40 p-4 flex items-center justify-between gap-3 text-rose-200 text-sm font-bold">
            <span>⚠️ {questionsError}</span>
            <button
              type="button"
              onClick={() => {
                void fetchMixedQuestions().then((qs) => {
                  if (qs.length > 0) {
                    updateMatchState({ ...matchStateRef.current, questions: qs });
                  }
                });
              }}
              className="px-3 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-black cursor-pointer"
            >
              ลองโหลดใหม่
            </button>
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <div className="font-bold">
              📚 คลังคำถามผสมทุกด่าน:{' '}
              {questionsLoading ? (
                <span className="text-amber-300">กำลังโหลด...</span>
              ) : (
                <span className="text-emerald-400">
                  พร้อมแล้ว {matchState.questions.length} ข้อ (สุ่มผสมจาก {stagesCovered} ด่าน)
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleToggleSound}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5 text-amber-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
              <span>{soundOn ? 'เสียงเอฟเฟกต์: เปิด' : 'เสียงเอฟเฟกต์: ปิด'}</span>
            </button>
          </div>
        )}

        {/* Two Player Ready Slots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['left', 'right'] as const).map((side) => {
            const players = side === 'left' ? leftPlayers : rightPlayers;
            const lead = players[0];
            const preset = lead ? getFighterPreset(lead.fighterId) : null;
            const isLeft = side === 'left';

            return (
              <div
                key={side}
                className={`rounded-3xl border-2 p-5 transition-all bg-slate-900/95 ${
                  lead
                    ? isLeft
                      ? 'border-sky-400 shadow-[0_0_25px_rgba(14,165,233,0.2)]'
                      : 'border-rose-400 shadow-[0_0_25px_rgba(244,63,94,0.2)]'
                    : 'border-dashed border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-3 py-1 rounded-xl text-xs font-black ${
                      isLeft ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40' : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                    }`}
                  >
                    {isLeft ? 'ฝั่งซ้าย (PLAYER 1)' : 'ฝั่งขวา (PLAYER 2)'}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    {players.length} / {teamSize} คน
                  </span>
                </div>

                {lead && preset ? (
                  <div className="flex items-center gap-4">
                    <div className="w-28 h-28 rounded-2xl bg-slate-950 border border-slate-800 p-1 shrink-0 flex items-center justify-center">
                      <img
                        src={preset.spriteSrc}
                        alt={preset.name}
                        className={`w-full h-full object-contain ${!isLeft ? '-scale-x-100' : ''}`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-2xl font-black text-white truncate">{lead.name}</div>
                      <div className="text-xs font-bold text-amber-300 mt-0.5">
                        {preset.name} ({preset.titleTh})
                      </div>
                      <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black">
                        ✓ พร้อมต่อสู้แล้ว
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleKickPlayer(lead.playerId)}
                      title="นำผู้เล่นออกจากช่องนี้"
                      className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-slate-700 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="py-8 text-center space-y-1.5">
                    <div className="text-3xl opacity-50">📱</div>
                    <div className="text-sm font-black text-slate-300">
                      รอนักเรียนสแกน QR เข้าฝั่ง{isLeft ? 'ซ้าย (P1)' : 'ขวา (P2)'}
                    </div>
                    <div className="text-xs text-slate-500">
                      เปิดเว็บ <span className="font-mono text-slate-300">/battle</span> แล้วกรอกรหัส{' '}
                      <span className="font-mono text-amber-300 font-bold">{roomCode}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Start Fight CTA */}
        <div className="flex justify-center pt-2">
          <button
            type="button"
            disabled={!canStart}
            onClick={handleStartMatch}
            className={`px-10 py-4 rounded-2xl font-black text-lg sm:text-xl tracking-wide flex items-center gap-3 transition-all ${
              canStart
                ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:from-amber-300 hover:to-rose-400 text-slate-950 shadow-[0_0_35px_rgba(249,115,22,0.45)] cursor-pointer active:scale-95'
                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
            }`}
          >
            <Swords className="w-6 h-6" />
            <span>
              {canStart
                ? 'เริ่มการต่อสู้ (FIGHT!)'
                : 'รอผู้เล่นเข้าครบทั้ง 2 ฝั่งก่อนเริ่มเกม'}
            </span>
          </button>
        </div>
      </div>
    </AdminSubpageShell>
  );
}
