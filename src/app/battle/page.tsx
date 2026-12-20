'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  LogOut,
  Swords,
  Trophy,
  XCircle,
  Zap,
  Loader2,
  ArrowLeft,
} from 'lucide-react';
import {
  BATTLE_CONSTANTS,
  FIGHTER_ROSTER,
  getFighterPreset,
  type BattleMatchSummary,
  type BattleSide,
  type BattleWireEvent,
  type FighterId,
  type PlayerSyncSnapshot,
  type PublicBattleQuestion,
} from '@/lib/battle/battleTypes';
import type {
  ArcadeGameMode,
  BombPassSnapshot,
  BossRaidHudSnapshot,
  SurvivalSnapshot,
} from '@/lib/arcade/arcadeTypes';
import BossRaidMobile, { type RaidFeedback } from '@/components/arcade/BossRaidMobile';
import BombPassMobile from '@/components/arcade/BombPassMobile';
import SurvivalMobile from '@/components/arcade/SurvivalMobile';
import { normalizeRoomCode } from '@/lib/battle/battleEngine';
import { createBattleChannel, type BattleChannelHandle } from '@/lib/battle/battleRealtime';
import { triggerHaptic } from '@/utils/soundEffects';

const SESSION_KEY = 'vj_live_battle_session';

interface SavedSession {
  roomCode: string;
  playerId: string;
  name: string;
  side: BattleSide | 'auto';
  fighterId: FighterId;
}

const CHOICE_BUTTON_STYLES = [
  { label: 'A', shape: '▲', cls: 'bg-rose-600 active:bg-rose-500 border-rose-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'B', shape: '◆', cls: 'bg-sky-600 active:bg-sky-500 border-sky-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'C', shape: '●', cls: 'bg-amber-400 active:bg-amber-300 border-amber-200 text-slate-950', badge: 'bg-slate-950/85 text-amber-300' },
  { label: 'D', shape: '■', cls: 'bg-emerald-600 active:bg-emerald-500 border-emerald-400 text-white', badge: 'bg-black/30 text-white' },
] as const;

function makePlayerId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `pl_${crypto.randomUUID().slice(0, 12)}`;
  }
  return `pl_${Math.random().toString(36).slice(2, 12)}`;
}

function BattleStudentControllerInner() {
  const searchParams = useSearchParams();
  const initialRoomParam = normalizeRoomCode(searchParams.get('room') || '');

  const [phase, setPhase] = useState<'join' | 'connecting' | 'waiting' | 'playing' | 'finished'>('join');
  const [roomCode, setRoomCode] = useState<string>(initialRoomParam);
  const [name, setName] = useState<string>('');
  const [preferredSide, setPreferredSide] = useState<BattleSide | 'auto'>('auto');
  const [side, setSide] = useState<BattleSide>('left');
  const [fighterId, setFighterId] = useState<FighterId>('striker');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [snapshot, setSnapshot] = useState<PlayerSyncSnapshot | null>(null);
  const [summary, setSummary] = useState<BattleMatchSummary | null>(null);
  const [pendingQIdx, setPendingQIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    damage: number;
    isUltimate: boolean;
    isCritical?: boolean;
    ts: number;
  } | null>(null);
  const [stunRemainingMs, setStunRemainingMs] = useState<number>(0);
  const [iceDelayRemainingMs, setIceDelayRemainingMs] = useState<number>(0);
  const [freezeRemainingMs, setFreezeRemainingMs] = useState<number>(0);

  // Unified Classroom Arcade mode state (auto-detected via arcade_ack from teacher room)
  const [activeMode, setActiveMode] = useState<ArcadeGameMode>('battle');
  const [raidHud, setRaidHud] = useState<BossRaidHudSnapshot | null>(null);
  const [raidQuestion, setRaidQuestion] = useState<PublicBattleQuestion | null>(null);
  const [raidFeedback, setRaidFeedback] = useState<RaidFeedback | null>(null);
  const [bombSnap, setBombSnap] = useState<BombPassSnapshot | null>(null);
  const [survivalSnap, setSurvivalSnap] = useState<SurvivalSnapshot | null>(null);
  const [arcadeCountdownMs, setArcadeCountdownMs] = useState<number>(0);

  const [playerId, setPlayerId] = useState<string>(() => makePlayerId());
  const playerIdRef = useRef<string>(playerId);
  const sideRef = useRef<BattleSide>(side);
  const fighterIdRef = useRef<FighterId>(fighterId);
  const channelRef = useRef<BattleChannelHandle | null>(null);
  const joinTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingUnlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stunUntilRef = useRef<number>(0);
  const iceDelayUntilRef = useRef<number>(0);
  const freezeUntilRef = useRef<number>(0);
  const arcadeDeadlineRef = useRef<number>(0);

  useEffect(() => {
    sideRef.current = side;
  }, [side]);

  useEffect(() => {
    fighterIdRef.current = fighterId;
  }, [fighterId]);

  const clearTimers = useCallback(() => {
    if (joinTimerRef.current) {
      clearTimeout(joinTimerRef.current);
      joinTimerRef.current = null;
    }
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
    if (pendingUnlockTimerRef.current) {
      clearTimeout(pendingUnlockTimerRef.current);
      pendingUnlockTimerRef.current = null;
    }
  }, []);

  const disconnect = useCallback(
    async (notifyHost = false) => {
      clearTimers();
      const ch = channelRef.current;
      channelRef.current = null;
      if (ch) {
        if (notifyHost) {
          await ch.send({ type: 'leave_notice', playerId: playerIdRef.current }).catch(() => {});
        }
        await ch.close().catch(() => {});
      }
      try {
        sessionStorage.removeItem(SESSION_KEY);
      } catch {
        // ignore
      }
    },
    [clearTimers],
  );

  // Stun, 5-second Super Freeze & Arcade Countdown ticker (host-relative, clock-skew safe)
  useEffect(() => {
    const id = setInterval(() => {
      const now = Date.now();
      setStunRemainingMs(Math.max(0, stunUntilRef.current - now));
      setIceDelayRemainingMs(Math.max(0, iceDelayUntilRef.current - now));
      setFreezeRemainingMs(Math.max(0, freezeUntilRef.current - now));
      setArcadeCountdownMs(Math.max(0, arcadeDeadlineRef.current - now));
    }, 100);
    return () => clearInterval(id);
  }, []);

  const applySnapshot = useCallback((snap: PlayerSyncSnapshot) => {
    setSnapshot(snap);
    if (snap.status === 'playing') {
      setSummary(null);
      setPhase('playing');
      const now = Date.now();
      // Use host-relative remaining durations so phone/laptop clock skew NEVER breaks Stun or Super Freeze!
      const myRuntime = snap.playerStates?.[playerIdRef.current];
      const stunRem =
        myRuntime?.stunRemainingMs ??
        (sideRef.current === 'left' ? snap.leftStunRemainingMs : snap.rightStunRemainingMs) ??
        0;
      if (stunRem > 0) {
        stunUntilRef.current = now + stunRem;
        setStunRemainingMs(stunRem);
      }

      const freezeRem = snap.freezeRemainingMs ?? 0;
      if (freezeRem > 0) {
        freezeUntilRef.current = now + freezeRem;
        setFreezeRemainingMs(freezeRem);
        // Clear pending lock if Super Freeze started while our tap was in-flight (prevents permanent button lock!)
        setPendingQIdx(null);
        if (pendingUnlockTimerRef.current) {
          clearTimeout(pendingUnlockTimerRef.current);
          pendingUnlockTimerRef.current = null;
        }
      }

      // If our question already advanced, release any stale pending lock
      const myNextQIdx = snap.questionsByPlayer?.[playerIdRef.current]?.questionIndex;
      if (typeof myNextQIdx === 'number') {
        setPendingQIdx((prev) => (prev !== null && prev !== myNextQIdx ? null : prev));
      }
    } else if (snap.status === 'finished') {
      if (snap.summary) setSummary(snap.summary);
      setPendingQIdx(null);
      freezeUntilRef.current = 0;
      setFreezeRemainingMs(0);
      setPhase('finished');
    } else {
      setSummary(null);
      setPendingQIdx(null);
      freezeUntilRef.current = 0;
      setFreezeRemainingMs(0);
      setPhase('waiting');
    }
  }, []);

  const connectToRoom = useCallback(
    async (params: SavedSession, isReconnect: boolean) => {
      const cleanCode = normalizeRoomCode(params.roomCode);
      if (cleanCode.length !== 6) {
        setErrorMsg('กรุณากรอกรหัสห้อง 6 หลักให้ครบ');
        return;
      }
      if (!params.name.trim()) {
        setErrorMsg('กรุณาใส่ชื่อเล่นของคุณก่อนเข้าห้อง');
        return;
      }

      await disconnect(false);
      setErrorMsg(null);
      setPhase('connecting');

      playerIdRef.current = params.playerId;
      setPlayerId(params.playerId);
      if (params.side !== 'auto') {
        sideRef.current = params.side;
        setSide(params.side);
      }
      setRoomCode(cleanCode);
      setName(params.name);
      fighterIdRef.current = params.fighterId;
      setFighterId(params.fighterId);

      // 5-second timeout in case room code does not exist or teacher closed the page
      joinTimerRef.current = setTimeout(() => {
        void disconnect(false);
        setPhase('join');
        setErrorMsg(`ไม่พบห้อง ${cleanCode} — กรุณาตรวจสอบรหัสห้องบนจอครูแล้วลองใหม่`);
      }, BATTLE_CONSTANTS.JOIN_TIMEOUT_MS);

      const handleEvent = (ev: BattleWireEvent) => {
        if (ev.type === 'host_ack' && ev.playerId === playerIdRef.current) {
          if (joinTimerRef.current) {
            clearTimeout(joinTimerRef.current);
            joinTimerRef.current = null;
          }
          setActiveMode('battle');
          sideRef.current = ev.side;
          setSide(ev.side);
          fighterIdRef.current = ev.fighterId;
          setFighterId(ev.fighterId);
          try {
            const toSave: SavedSession = {
              roomCode: cleanCode,
              playerId: playerIdRef.current,
              name: params.name.trim().slice(0, 20),
              side: ev.side,
              fighterId: ev.fighterId,
            };
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(toSave));
          } catch {
            // ignore
          }
          applySnapshot(ev.snapshot);
          return;
        }

        if (ev.type === 'arcade_ack' && ev.playerId === playerIdRef.current) {
          if (joinTimerRef.current) {
            clearTimeout(joinTimerRef.current);
            joinTimerRef.current = null;
          }
          setActiveMode(ev.gameMode);
          setPhase('playing');
          try {
            const toSave: SavedSession = {
              roomCode: cleanCode,
              playerId: playerIdRef.current,
              name: params.name.trim().slice(0, 20),
              side: params.side,
              fighterId: params.fighterId,
            };
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(toSave));
          } catch {
            // ignore
          }
          if (ev.gameMode === 'boss-raid' && ev.raidHud) {
            setRaidHud(ev.raidHud);
            if (ev.raidQuestion !== undefined) setRaidQuestion(ev.raidQuestion);
          } else if (ev.gameMode === 'bomb-pass' && ev.bombSnap) {
            setBombSnap(ev.bombSnap);
            arcadeDeadlineRef.current = Date.now() + ev.bombSnap.bombRemainingMs;
            setArcadeCountdownMs(ev.bombSnap.bombRemainingMs);
          } else if (ev.gameMode === 'survival' && ev.survivalSnap) {
            setSurvivalSnap(ev.survivalSnap);
            arcadeDeadlineRef.current = Date.now() + ev.survivalSnap.roundRemainingMs;
            setArcadeCountdownMs(ev.survivalSnap.roundRemainingMs);
          }
          return;
        }

        if (ev.type === 'raid_hud_sync') {
          setRaidHud(ev.hud);
          const initQ = ev.initialQuestions?.[playerIdRef.current];
          if (initQ) setRaidQuestion(initQ);
          if (ev.hud.status === 'lobby') {
            setRaidQuestion(null);
            setRaidFeedback(null);
            stunUntilRef.current = 0;
            iceDelayUntilRef.current = 0;
            setStunRemainingMs(0);
            setIceDelayRemainingMs(0);
          }
          return;
        }

        if (ev.type === 'raid_answer_ack' && ev.playerId === playerIdRef.current) {
          setRaidQuestion(ev.nextQuestion);
          // Sound & combat visuals play on Teacher projector only; phone stays silent with gentle haptic
          if (ev.isCorrect) {
            triggerHaptic(ev.isCritical || ev.isTeamUltimate ? 'heavy' : 'success');
          } else {
            triggerHaptic('error');
            if (ev.stunRemainingMs > 0) {
              stunUntilRef.current = Date.now() + ev.stunRemainingMs;
              setStunRemainingMs(ev.stunRemainingMs);
            }
          }
          // Final Boss Kru Tae Ice Skill slows down the next question even on correct answers!
          if (ev.nextQuestionDelayMs && ev.nextQuestionDelayMs > 0) {
            iceDelayUntilRef.current = Date.now() + ev.nextQuestionDelayMs;
            setIceDelayRemainingMs(ev.nextQuestionDelayMs);
          }
          return;
        }

        if (ev.type === 'bomb_sync') {
          setBombSnap(ev.snap);
          arcadeDeadlineRef.current = Date.now() + ev.snap.bombRemainingMs;
          setArcadeCountdownMs(ev.snap.bombRemainingMs);
          return;
        }

        if (ev.type === 'survival_sync') {
          setSurvivalSnap(ev.snap);
          arcadeDeadlineRef.current = Date.now() + ev.snap.roundRemainingMs;
          setArcadeCountdownMs(ev.snap.roundRemainingMs);
          return;
        }

        if (ev.type === 'join_rejected' && ev.playerId === playerIdRef.current) {
          void disconnect(false);
          setPhase('join');
          setErrorMsg(ev.reason);
          return;
        }

        if (ev.type === 'state_sync') {
          applySnapshot(ev.snapshot);
          return;
        }

        if (ev.type === 'answer_result') {
          // Every phone updates HP & freeze state from this single broadcast (no duplicate state_sync needed)
          applySnapshot(ev.snapshot);

          if (ev.playerId !== playerIdRef.current) {
            return;
          }

          setPendingQIdx(null);
          if (pendingUnlockTimerRef.current) {
            clearTimeout(pendingUnlockTimerRef.current);
            pendingUnlockTimerRef.current = null;
          }

          // Sound plays on Teacher projector only; phone stays silent with tactile haptic feedback
          if (ev.isCorrect) {
            triggerHaptic(ev.isCritical || ev.isUltimate ? 'heavy' : 'success');
          } else {
            triggerHaptic('error');
            if (ev.stunMs > 0) {
              stunUntilRef.current = Date.now() + ev.stunMs;
              setStunRemainingMs(ev.stunMs);
            }
          }

          setFeedback({
            isCorrect: ev.isCorrect,
            damage: ev.damage,
            isUltimate: ev.isUltimate,
            isCritical: ev.isCritical,
            ts: Date.now(),
          });
          if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
          feedbackTimerRef.current = setTimeout(() => setFeedback(null), 950);
          return;
        }

        if (ev.type === 'match_end') {
          setSummary(ev.summary);
          setPendingQIdx(null);
          setPhase('finished');
          return;
        }

        if (ev.type === 'host_closed') {
          void disconnect(false);
          setPhase('join');
          setErrorMsg('คุณครูได้ปิดห้อง Battle นี้แล้ว');
        }
      };

      const ch = createBattleChannel(cleanCode, {
        onEvent: handleEvent,
        onStatus: (status) => {
          if (status === 'SUBSCRIBED') {
            if (isReconnect) {
              void ch.send({ type: 'sync_request', playerId: params.playerId });
            } else {
              void ch.send({
                type: 'join_request',
                playerId: params.playerId,
                name: params.name.trim().slice(0, 20),
                side: params.side,
                fighterId: params.fighterId,
              });
            }
          }
        },
      });
      channelRef.current = ch;
    },
    [applySnapshot, disconnect],
  );

  // Auto-reconnect on refresh mid-match if sessionStorage matches current room
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as SavedSession;
      if (!saved?.roomCode || !saved?.playerId) return;
      if (initialRoomParam && normalizeRoomCode(saved.roomCode) !== initialRoomParam) {
        return;
      }
      void connectToRoom(saved, true);
    } catch {
      // ignore invalid storage
    }
    return () => {
      clearTimers();
      if (channelRef.current) {
        void channelRef.current.close().catch(() => {});
        channelRef.current = null;
      }
    };
  }, []);

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void connectToRoom(
      {
        roomCode,
        playerId: playerIdRef.current,
        name,
        side: preferredSide,
        fighterId,
      },
      false,
    );
  };

  const currentQuestion = snapshot
    ? snapshot.questionsByPlayer?.[playerId] ??
      (side === 'left' ? snapshot.leftQuestion : snapshot.rightQuestion)
    : null;

  const handleTapChoice = async (choiceIndex: number) => {
    if (phase !== 'playing' || !currentQuestion) return;
    if (pendingQIdx === currentQuestion.questionIndex) return;
    if (stunRemainingMs > 0 || freezeRemainingMs > 0) return;

    setPendingQIdx(currentQuestion.questionIndex);
    // Safety auto-unlock after 2.5s so a dropped Wi-Fi packet can NEVER soft-lock a student's phone
    if (pendingUnlockTimerRef.current) clearTimeout(pendingUnlockTimerRef.current);
    pendingUnlockTimerRef.current = setTimeout(() => {
      setPendingQIdx(null);
      pendingUnlockTimerRef.current = null;
    }, 2500);
    triggerHaptic('light');
    await channelRef.current?.send({
      type: 'player_answer',
      playerId: playerIdRef.current,
      questionIndex: currentQuestion.questionIndex,
      choiceIndex,
    });
  };

  const handleArcadeAnswer = (questionIndex: number, choiceIndex: number) => {
    void channelRef.current?.send({
      type: 'player_answer',
      playerId: playerIdRef.current,
      questionIndex,
      choiceIndex,
    });
  };

  const handleLeave = async () => {
    await disconnect(true);
    setActiveMode('battle');
    setSnapshot(null);
    setSummary(null);
    setRaidHud(null);
    setRaidQuestion(null);
    setRaidFeedback(null);
    setBombSnap(null);
    setSurvivalSnap(null);
    setPhase('join');
  };

  const myPreset = getFighterPreset(fighterId);

  // ── UNIFIED CLASSROOM ARCADE CONTROLLERS (Boss Raid / Bomb Pass / Survival) ─
  if (phase !== 'join' && phase !== 'connecting') {
    if (activeMode === 'boss-raid' && raidHud) {
      return (
        <BossRaidMobile
          roomCode={roomCode}
          playerId={playerId}
          name={name}
          fighterId={fighterId}
          hud={raidHud}
          question={raidQuestion}
          feedback={raidFeedback}
          stunRemainingMs={stunRemainingMs}
          iceDelayRemainingMs={iceDelayRemainingMs}
          onAnswer={handleArcadeAnswer}
          onLeave={handleLeave}
        />
      );
    }

    if (activeMode === 'bomb-pass' && bombSnap) {
      return (
        <BombPassMobile
          roomCode={roomCode}
          playerId={playerId}
          name={name}
          fighterId={fighterId}
          snap={bombSnap}
          localRemainingMs={arcadeCountdownMs}
          onAnswer={handleArcadeAnswer}
          onLeave={handleLeave}
        />
      );
    }

    if (activeMode === 'survival' && survivalSnap) {
      return (
        <SurvivalMobile
          roomCode={roomCode}
          playerId={playerId}
          name={name}
          fighterId={fighterId}
          snap={survivalSnap}
          localRemainingMs={arcadeCountdownMs}
          onAnswer={handleArcadeAnswer}
          onLeave={handleLeave}
        />
      );
    }
  }

  // ── PLAYING VIEW (Zero-scroll 100dvh Kahoot tactile controller) ────────────
  if (phase === 'playing' && snapshot) {
    const myHp = side === 'left' ? snapshot.leftHp : snapshot.rightHp;
    const oppHp = side === 'left' ? snapshot.rightHp : snapshot.leftHp;
    const myHpPct = Math.max(0, Math.min(100, (myHp / Math.max(1, snapshot.maxHp)) * 100));
    const oppHpPct = Math.max(0, Math.min(100, (oppHp / Math.max(1, snapshot.maxHp)) * 100));
    const isStunned = stunRemainingMs > 0;
    const isFrozen = freezeRemainingMs > 0;
    const isLocked =
      isStunned ||
      isFrozen ||
      (currentQuestion !== null && pendingQIdx === currentQuestion.questionIndex);
    const activeUltPreset = snapshot.lastUltimate
      ? getFighterPreset(snapshot.lastUltimate.fighterId)
      : null;

    return (
      <div className="min-h-[100dvh] bg-[#090B16] text-white flex flex-col justify-between p-3 select-none relative overflow-hidden">
        {/* Compact Top HP Comparison Strip */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-black">
            <span className={side === 'left' ? 'text-sky-300' : 'text-rose-300'}>
              {snapshot.teamSize > 1
                ? side === 'left'
                  ? 'TEAM 1'
                  : 'TEAM 2'
                : side === 'left'
                ? 'P1'
                : 'P2'}{' '}
              • {name}
            </span>
            <span className="font-mono text-amber-300">{myHp} HP</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-3 rounded-full bg-slate-900 border border-amber-400/60 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 transition-all duration-200"
                style={{ width: `${myHpPct}%` }}
              />
            </div>
            <div className="h-3 rounded-full bg-slate-900 border border-rose-500/50 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-orange-500 transition-all duration-200 ml-auto"
                style={{ width: `${oppHpPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Active Prompt Card */}
        <div
          className={`my-2 rounded-2xl border-2 p-3.5 text-center transition-all ${
            currentQuestion?.isUltimateCharge
              ? 'bg-amber-950/60 border-amber-400 shadow-[0_0_25px_rgba(250,204,21,0.35)]'
              : 'bg-slate-900/90 border-slate-700'
          }`}
        >
          {currentQuestion?.isUltimateCharge && (
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 mb-1.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black animate-bounce">
              <Zap className="w-3.5 h-3.5" /> ULTIMATE READY! ตอบถูกปล่อยท่าไม้ตายยักษ์!
            </div>
          )}
          <div className="text-[11px] font-bold text-slate-400">
            {currentQuestion?.promptLabel || 'รอโจทย์...'}
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white mt-0.5 leading-tight break-words">
            {currentQuestion?.prompt || '...'}
          </div>
        </div>

        {/* Instant Feedback Strip */}
        <div className="h-8 flex items-center justify-center mb-1">
          {feedback && (
            <div
              className={`px-3 py-1 rounded-full text-xs font-black flex items-center gap-1.5 ${
                feedback.isCorrect
                  ? feedback.isUltimate
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                  : 'bg-rose-500/20 border border-rose-400 text-rose-300'
              }`}
            >
              {feedback.isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  {feedback.isUltimate
                    ? feedback.isCritical
                      ? `💥 SUPER CRIT ULTIMATE!! -${feedback.damage} HP`
                      : `⚡ ULTIMATE HIT! -${feedback.damage} HP`
                    : `โจมตีสำเร็จ! -${feedback.damage} HP`}
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4" /> ตอบผิด! ติด Stun
                </>
              )}
            </div>
          )}
        </div>

        {/* 2x2 Giant Kahoot Tactile Answer Buttons */}
        <div className="grid grid-cols-2 gap-2.5 flex-1 min-h-[240px]">
          {(currentQuestion?.choices || ['', '', '', '']).map((choice, idx) => {
            const st = CHOICE_BUTTON_STYLES[idx];
            return (
              <button
                key={`${currentQuestion?.id || 'q'}-${idx}`}
                type="button"
                disabled={isLocked || !choice}
                onClick={() => handleTapChoice(idx)}
                className={`rounded-2xl border-b-4 p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-transform active:scale-95 cursor-pointer disabled:opacity-50 ${st.cls}`}
              >
                <span className={`text-xs font-black px-2 py-0.5 rounded-md ${st.badge}`}>
                  {st.shape} {st.label}
                </span>
                <span
                  className={`font-black leading-snug break-words whitespace-normal ${
                    choice.length > 26 ? 'text-sm sm:text-base' : 'text-lg sm:text-xl'
                  }`}
                >
                  {choice}
                </span>
              </button>
            );
          })}
        </div>

        {/* 5-Second Super Freeze Overlay (Watch Ultimate Video on Projector!) */}
        {isFrozen && (
          <div className="absolute inset-0 z-40 bg-slate-950/92 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-3">
            <div className="px-4 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black tracking-widest animate-bounce">
              ⚡ SUPER FREEZE • ULTIMATE VIDEO
            </div>
            {activeUltPreset && (
              <div className="w-28 h-28 rounded-2xl border-2 border-amber-400/70 bg-slate-900 p-1 overflow-hidden">
                <img
                  src={activeUltPreset.spriteSrc}
                  alt={activeUltPreset.name}
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div className="text-2xl font-black italic text-amber-300">
              {activeUltPreset?.energyName || 'ULTIMATE ATTACK!'}
            </div>
            <div className="text-sm font-bold text-white">
              {snapshot.lastUltimate
                ? `${snapshot.lastUltimate.isCritical ? '💥 SUPER CRIT! ' : ''}${snapshot.lastUltimate.playerName} ปล่อยท่าไม้ตาย (-${snapshot.lastUltimate.damage} HP)!`
                : 'กำลังเล่นคัตซีนท่าไม้ตาย!'}
            </div>
            <div className="text-xs font-bold text-sky-300 bg-sky-500/15 border border-sky-400/40 rounded-xl px-4 py-2">
              👀 เงยหน้าดูวิดีโอที่หน้าจอใหญ่! พร้อมลุยต่อใน{' '}
              <span className="font-mono text-amber-300">
                {(freezeRemainingMs / 1000).toFixed(1)}s
              </span>
            </div>
          </div>
        )}

        {/* Stun Overlay */}
        {isStunned && !isFrozen && (
          <div className="absolute inset-0 z-30 bg-rose-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
            <div className="text-5xl mb-2">💫</div>
            <div className="text-2xl font-black text-rose-200">ตอบผิด! ติด STUN</div>
            <div className="text-sm font-mono font-bold text-amber-300 mt-1">
              พร้อมตอบใน {(stunRemainingMs / 1000).toFixed(1)} วินาที
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── FINISHED VIEW ──────────────────────────────────────────────────────────
  if (phase === 'finished') {
    const mySideSummary = summary ? (side === 'left' ? summary.left : summary.right) : null;
    const myPersonalStats = mySideSummary?.players.find(
      (p) => p.playerId === playerId,
    );
    const displayStats = myPersonalStats ?? mySideSummary;
    const isWinner = summary?.winner === side;

    return (
      <div className="min-h-[100dvh] bg-[#090B16] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border-2 border-amber-400/60 p-6 space-y-4 shadow-2xl">
          <div className="w-24 h-24 mx-auto rounded-2xl bg-slate-950 border border-slate-800 p-1">
            <Image src={myPreset.spriteSrc} alt={myPreset.name} width={96} height={96} className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black mb-1">
              <Trophy className="w-3.5 h-3.5" /> ROOM {roomCode}
            </div>
            <h1 className="text-3xl font-black italic text-amber-300">
              {isWinner ? '🏆 VICTORY!' : '💥 K.O.!'}
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              {isWinner ? 'เยี่ยมมาก! คุณชนะการดวลรอบนี้' : 'พยายามได้ดีมาก! รอแก้มือรอบต่อไป'}
            </p>
          </div>

          {displayStats && (
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-2.5">
                <div className="text-[10px] text-slate-400 font-bold">ตอบทั้งหมด</div>
                <div className="text-xl font-black font-mono">{displayStats.totalAnswered}</div>
              </div>
              <div className="rounded-2xl bg-slate-950 border border-emerald-500/30 p-2.5">
                <div className="text-[10px] text-emerald-300 font-bold">ตอบถูก</div>
                <div className="text-xl font-black font-mono text-emerald-400">
                  {displayStats.correctCount}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950 border border-amber-500/30 p-2.5">
                <div className="text-[10px] text-amber-300 font-bold">ความแม่นยำ</div>
                <div className="text-xl font-black font-mono text-amber-300">
                  {displayStats.accuracyPercent}%
                </div>
              </div>
            </div>
          )}

          <div className="text-xs font-bold text-sky-300 bg-sky-500/10 border border-sky-400/30 rounded-xl px-3 py-2">
            รอคุณครูกดเริ่มรอบใหม่ หรือกดออกจากห้องด้านล่าง
          </div>

          <button
            type="button"
            onClick={handleLeave}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>ออกจากห้อง</span>
          </button>
        </div>
      </div>
    );
  }

  // ── WAITING ROOM VIEW ──────────────────────────────────────────────────────
  if (phase === 'waiting' || phase === 'connecting') {
    return (
      <div className="min-h-[100dvh] bg-[#090B16] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border-2 border-amber-400/50 p-6 space-y-4 shadow-2xl">
          <div className="w-32 h-32 mx-auto rounded-2xl bg-slate-950 border border-slate-800 p-2">
            <Image src={myPreset.spriteSrc} alt={myPreset.name} width={112} height={112} priority className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-mono font-black">
              ROOM {roomCode} •{' '}
              {snapshot && snapshot.teamSize > 1
                ? side === 'left'
                  ? 'ฝั่งซ้าย (TEAM 1)'
                  : 'ฝั่งขวา (TEAM 2)'
                : side === 'left'
                ? 'ฝั่งซ้าย (P1)'
                : 'ฝั่งขวา (P2)'}
            </span>
            <h1 className="text-2xl font-black mt-2">{name}</h1>
            <p className="text-xs text-slate-400">{myPreset.name} ({myPreset.titleTh})</p>
          </div>

          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex items-center justify-center gap-2 text-sm font-bold text-emerald-300">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>
              {phase === 'connecting'
                ? 'กำลังเชื่อมต่อห้องของครู...'
                : 'เข้าห้องสำเร็จ! รอคุณครูกดเริ่มเกม...'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLeave}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>ยกเลิก / เปลี่ยนฝั่ง</span>
          </button>
        </div>
      </div>
    );
  }

  // ── JOIN SCREEN ────────────────────────────────────────────────────────────
  return (
    <div className="min-h-[100dvh] bg-[#090B16] text-white flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="min-h-10 inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
          >
            <ArrowLeft className="w-4 h-4" /> หน้าแรก VJ
          </Link>
          <span className="text-[11px] font-black tracking-wider text-amber-300">
            🎮 CLASSROOM ARCADE CONTROLLER
          </span>
        </div>

        <form
          onSubmit={handleJoinSubmit}
          className="rounded-3xl bg-slate-900 border-2 border-amber-400/50 p-5 space-y-4 shadow-2xl"
        >
          <div className="text-center">
            <h1 className="text-2xl font-black text-white">เข้าห้องเกมคำศัพท์!</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              รองรับทั้ง Live Battle, Boss Raid, Bomb Pass และ Survival อัตโนมัติจากรหัสห้อง
            </p>
          </div>

          {errorMsg && (
            <div className="rounded-2xl bg-rose-500/15 border border-rose-400/50 px-3.5 py-2.5 text-xs font-bold text-rose-200">
              ⚠️ {errorMsg}
            </div>
          )}

          {/* Room Code */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              รหัสห้อง (Room Code)
            </label>
            <input
              type="text"
              inputMode="text"
              maxLength={6}
              value={roomCode}
              onChange={(e) => setRoomCode(normalizeRoomCode(e.target.value))}
              placeholder="เช่น AB23CD"
              className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-700 focus:border-amber-400 outline-none text-center font-mono text-2xl font-black tracking-[0.25em] uppercase text-amber-300"
              required
            />
          </div>

          {/* Display Name */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              ชื่อผู้เล่น (Nickname)
            </label>
            <input
              type="text"
              maxLength={20}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="พิมพ์ชื่อเล่นของคุณ..."
              className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-700 focus:border-amber-400 outline-none text-sm font-bold text-white"
              required
            />
          </div>

          {/* Side Picker (with Auto-Balance default for Squad Rush!) */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              เลือกฝั่งที่จะลงแข่ง
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPreferredSide('auto')}
                className={`py-2.5 px-2 rounded-2xl border-2 font-black text-[11px] transition-all cursor-pointer ${
                  preferredSide === 'auto'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                🔀 สุ่มทีม (แนะนำ)
              </button>
              <button
                type="button"
                onClick={() => setPreferredSide('left')}
                className={`py-2.5 px-2 rounded-2xl border-2 font-black text-[11px] transition-all cursor-pointer ${
                  preferredSide === 'left'
                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                ฝั่งซ้าย (TEAM 1)
              </button>
              <button
                type="button"
                onClick={() => setPreferredSide('right')}
                className={`py-2.5 px-2 rounded-2xl border-2 font-black text-[11px] transition-all cursor-pointer ${
                  preferredSide === 'right'
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                ฝั่งขวา (TEAM 2)
              </button>
            </div>
          </div>

          {/* Fighter Picker */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              เลือกนักสู้ของคุณ
            </label>
            <div className="grid grid-cols-2 gap-2">
              {FIGHTER_ROSTER.map((f) => {
                const selected = fighterId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFighterId(f.id)}
                    className={`p-2 rounded-2xl border-2 flex items-center gap-2 text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-slate-800 border-amber-400 shadow-md'
                        : 'bg-slate-950 border-slate-800 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={f.spriteSrc}
                      alt={f.name}
                      className="w-12 h-12 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-black text-white truncate">{f.name}</div>
                      <div className="text-[10px] text-slate-400 truncate">{f.titleTh}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:from-amber-300 hover:to-rose-400 text-slate-950 font-black text-base flex items-center justify-center gap-2 shadow-lg cursor-pointer active:scale-95"
          >
            <Swords className="w-5 h-5" />
            <span>เข้าห้องต่อสู้!</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default function BattleStudentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[100dvh] bg-[#090B16] text-slate-300 flex items-center justify-center text-sm font-bold">
          กำลังโหลดหน้าจอนักสู้...
        </div>
      }
    >
      <BattleStudentControllerInner />
    </Suspense>
  );
}
