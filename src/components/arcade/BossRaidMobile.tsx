'use client';

import Image from 'next/image';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Loader2, LogOut, Trophy } from 'lucide-react';
import {
  getFighterPreset,
  type FighterId,
  type PublicBattleQuestion,
} from '@/lib/battle/battleTypes';
import type { BossDisruptionType, BossRaidHudSnapshot } from '@/lib/arcade/arcadeTypes';
import {
  BOSS_DISRUPTION_META,
  getBossDifficultyConfig,
} from '@/lib/arcade/bossRaidEngine';
import { triggerHaptic } from '@/utils/soundEffects';
import {
  CaneSplitOverlay,
  ChickenSwarmOverlay,
  EarthBuryCurtain,
  IceFrostOverlay,
  TeacherShoutOverlay,
  TrashStormOverlay,
  WhiteMistOverlay,
  WindGustOverlay,
} from '@/components/arcade/BossTeacherSkillOverlays';

const CHOICE_STYLES = [
  { label: 'A', shape: '▲', cls: 'bg-rose-600 active:bg-rose-500 border-rose-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'B', shape: '◆', cls: 'bg-sky-600 active:bg-sky-500 border-sky-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'C', shape: '●', cls: 'bg-amber-400 active:bg-amber-300 border-amber-200 text-slate-950', badge: 'bg-slate-950/85 text-amber-300' },
  { label: 'D', shape: '■', cls: 'bg-emerald-600 active:bg-emerald-500 border-emerald-400 text-white', badge: 'bg-black/30 text-white' },
] as const;

// Smooth playful dodge trajectories for each of the 4 choices during 'moving-choices' Boss Skill!
const CHAOS_MOVE_PATTERNS = [
  { x: [0, 38, -14, 24, 0], y: [0, 26, -12, 18, 0], rotate: [0, 4, -4, 2, 0], duration: 1.55 },
  { x: [0, -36, 16, -24, 0], y: [0, 24, 14, -12, 0], rotate: [0, -5, 3, -3, 0], duration: 1.45 },
  { x: [0, 34, -18, 28, 0], y: [0, -28, 12, -16, 0], rotate: [0, -4, 5, -2, 0], duration: 1.6 },
  { x: [0, -34, 14, -28, 0], y: [0, -24, -14, 16, 0], rotate: [0, 5, -3, 4, 0], duration: 1.5 },
] as const;

const FIRE_BURN_DURATION_MS = 1_800;
const EARTH_BURY_START_MS = 0;
const EARTH_BURY_DURATION_MS = 2_600;
const CHOICE_SWAP_INITIAL_DELAY_MS = 700;
const CHOICE_SWAP_INTERVAL_MS = 900;

function shuffleSlotOrder(prev: number[]): number[] {
  const next = [...prev];
  for (let attempt = 0; attempt < 6; attempt++) {
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    if (next.some((v, idx) => v !== prev[idx])) return next;
  }
  return [prev[1], prev[2], prev[3], prev[0]];
}

/** Violently slices question or choice text in half with missing center gap (Kru Chon's Cane Cleave!) */
function SplitHalfContent({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block w-full">
      <span className="invisible block">{children}</span>
      {/* Upper half cleaved far left & tilted */}
      <span
        aria-hidden="true"
        className="absolute inset-0 block -translate-x-4 -translate-y-1.5 -rotate-2"
        style={{ clipPath: 'inset(0 0 54% 0)' }}
      >
        {children}
      </span>
      {/* Lower half cleaved far right & tilted opposite (center 10% literally cut away!) */}
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-x-4 translate-y-1.5 rotate-2"
        style={{ clipPath: 'inset(56% 0 0 0)' }}
      >
        {children}
      </span>
      {/* Thick glowing crimson-gold cane slash scar across the split */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[-8%] right-[-8%] top-1/2 h-[3px] -translate-y-1/2 -rotate-2 bg-gradient-to-r from-rose-500 via-amber-200 to-rose-500 shadow-[0_0_12px_#f59e0b]"
      />
    </span>
  );
}

export interface RaidFeedback {
  isCorrect: boolean;
  damage: number;
  isCritical?: boolean;
  isShieldBreak: boolean;
  isTeamUltimate: boolean;
  ts: number;
}

interface BossRaidMobileProps {
  roomCode: string;
  playerId: string;
  name: string;
  fighterId: FighterId;
  hud: BossRaidHudSnapshot;
  question: PublicBattleQuestion | null;
  feedback?: RaidFeedback | null;
  stunRemainingMs: number;
  iceDelayRemainingMs?: number;
  onAnswer: (questionIndex: number, choiceIndex: number) => void;
  onLeave: () => void;
}

/**
 * Ultra-focused Student Boss Raid Controller:
 * - Zero audio (all BGM, SFX & Voice play strictly on the Teacher projector screen)
 * - Zero distracting battle HUD (Boss HP, Arena & Rankings live on Teacher screen)
 * - Student phone displays ONLY: Active Boss Skill disruption + Question + 4 Answer Buttons
 */
export default function BossRaidMobile({
  roomCode,
  playerId,
  name,
  fighterId,
  hud,
  question,
  stunRemainingMs,
  iceDelayRemainingMs = 0,
  onAnswer,
  onLeave,
}: BossRaidMobileProps) {
  const [pendingQIdx, setPendingQIdx] = useState<number | null>(null);
  const [skillRemainingMs, setSkillRemainingMs] = useState<number>(0);
  const [pendingSkillRemMs, setPendingSkillRemMs] = useState<number>(0);
  const [localIceDelayMs, setLocalIceDelayMs] = useState<number>(0);
  const [choiceOrder, setChoiceOrder] = useState<number[]>([0, 1, 2, 3]);
  const [questionAgeMs, setQuestionAgeMs] = useState<number>(0);

  const unlockRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skillDeadlineRef = useRef<number>(0);
  const pendingDeadlineRef = useRef<number>(0);
  const localIceDeadlineRef = useRef<number>(0);
  const prevSkillKeyRef = useRef<string | null>(null);
  const questionShownAtRef = useRef<number>(Date.now());

  const preset = getFighterPreset(fighterId);
  const diffCfg = getBossDifficultyConfig(hud.difficulty);

  const isMeTargeted = Boolean(
    hud.activeSkill &&
      hud.activeSkill.remainingMs > 0 &&
      (diffCfg.skillTargetRatio >= 1 || hud.activeSkill.targetPlayerIds.includes(playerId)),
  );

  // Sync host-relative Boss Skill & Telegraph countdowns smoothly at 100ms
  useEffect(() => {
    if (hud.activeSkill && hud.activeSkill.remainingMs > 0) {
      skillDeadlineRef.current = Date.now() + hud.activeSkill.remainingMs;
      setSkillRemainingMs(hud.activeSkill.remainingMs);
      const skillKey = `${hud.activeSkill.type}-${hud.activeSkill.targetPlayerIds.join(',')}`;
      if (isMeTargeted && prevSkillKeyRef.current !== skillKey) {
        triggerHaptic('heavy');
        prevSkillKeyRef.current = skillKey;
      }
    } else {
      skillDeadlineRef.current = 0;
      setSkillRemainingMs(0);
      prevSkillKeyRef.current = null;
    }
  }, [hud.activeSkill, isMeTargeted]);

  useEffect(() => {
    if (hud.pendingSkill && hud.pendingSkill.remainingMs > 0) {
      pendingDeadlineRef.current = Date.now() + hud.pendingSkill.remainingMs;
      setPendingSkillRemMs(hud.pendingSkill.remainingMs);
    } else {
      pendingDeadlineRef.current = 0;
      setPendingSkillRemMs(0);
    }
  }, [hud.pendingSkill]);

  // Only run 100ms countdown interval when a Boss Skill, Telegraph, or local Frost Delay is active (0 idle drain!)
  const hasSkillTimers = Boolean(hud.activeSkill || hud.pendingSkill || localIceDelayMs > 0);
  useEffect(() => {
    if (!hasSkillTimers) return;
    const id = setInterval(() => {
      const now = Date.now();
      setSkillRemainingMs(Math.max(0, skillDeadlineRef.current - now));
      setPendingSkillRemMs(Math.max(0, pendingDeadlineRef.current - now));
      setLocalIceDelayMs(Math.max(0, localIceDeadlineRef.current - now));
    }, 100);
    return () => clearInterval(id);
  }, [hasSkillTimers]);

  useEffect(() => {
    if (question && pendingQIdx !== null && pendingQIdx !== question.questionIndex) {
      setPendingQIdx(null);
      if (unlockRef.current) {
        clearTimeout(unlockRef.current);
        unlockRef.current = null;
      }
    }
  }, [question, pendingQIdx]);

  useEffect(() => {
    return () => {
      if (unlockRef.current) clearTimeout(unlockRef.current);
    };
  }, []);

  // Zero-flicker active skill resolution (activates immediately on frame 0 when host broadcasts!)
  const effectiveSkillRemMs = hud.activeSkill
    ? skillRemainingMs > 0
      ? skillRemainingMs
      : hud.activeSkill.remainingMs
    : 0;
  const effectiveIceDelayMs = Math.max(iceDelayRemainingMs, localIceDelayMs);
  const hasAnyBossSkill = Boolean(
    hud.activeSkill && hud.activeSkill.remainingMs > 0 && effectiveSkillRemMs > 0,
  );
  const activeSkillType: BossDisruptionType | null =
    hasAnyBossSkill && isMeTargeted && hud.activeSkill ? hud.activeSkill.type : null;
  const activeSkillMeta = activeSkillType ? BOSS_DISRUPTION_META[activeSkillType] : null;
  const isBossFreezeLocked = activeSkillType === 'freeze-lock';

  // Kru Jin 'choice-swap': if the student hesitates, physically permute button positions while preserving true choiceIndex!
  const isChoiceSwap = activeSkillType === 'choice-swap' && hud.status === 'playing';
  const currentQIndex = question?.questionIndex ?? -1;
  useEffect(() => {
    if (!isChoiceSwap) {
      setChoiceOrder([0, 1, 2, 3]);
      return;
    }
    let intervalId: ReturnType<typeof setInterval> | null = null;
    const initialTimer = setTimeout(() => {
      setChoiceOrder((prev) => shuffleSlotOrder(prev));
      intervalId = setInterval(() => {
        setChoiceOrder((prev) => shuffleSlotOrder(prev));
      }, CHOICE_SWAP_INTERVAL_MS);
    }, CHOICE_SWAP_INITIAL_DELAY_MS);

    return () => {
      clearTimeout(initialTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [isChoiceSwap, currentQIndex]);

  // Final Boss Kru Tae 'fire-burn-prompt' & 'earth-bury': per-question elapsed age timer (0 idle cost when inactive!)
  const needsQuestionAge =
    hud.status === 'playing' &&
    (activeSkillType === 'fire-burn-prompt' || activeSkillType === 'earth-bury');
  useEffect(() => {
    if (!needsQuestionAge) {
      setQuestionAgeMs(0);
      return;
    }
    questionShownAtRef.current = Date.now();
    setQuestionAgeMs(0);
    const id = setInterval(() => {
      setQuestionAgeMs(Math.max(0, Date.now() - questionShownAtRef.current));
    }, 100);
    return () => clearInterval(id);
  }, [needsQuestionAge, currentQIndex, activeSkillType]);

  const handleTap = (originalChoiceIdx: number) => {
    if (hud.status !== 'playing' || !question) return;
    if (
      stunRemainingMs > 0 ||
      effectiveIceDelayMs > 0 ||
      isBossFreezeLocked ||
      pendingQIdx === question.questionIndex
    ) {
      return;
    }
    setPendingQIdx(question.questionIndex);
    if (unlockRef.current) clearTimeout(unlockRef.current);
    unlockRef.current = setTimeout(() => {
      setPendingQIdx(null);
      unlockRef.current = null;
    }, 2500);
    // Immediate zero-latency Frost Delay feedback while Kru Tae's Ice Skill is active (host also enforces authoritatively!)
    if (activeSkillType === 'ice-slow-next') {
      const delayMs = diffCfg.iceDelayMs ?? 2_600;
      localIceDeadlineRef.current = Date.now() + delayMs;
      setLocalIceDelayMs(delayMs);
    }
    onAnswer(question.questionIndex, originalChoiceIdx);
  };

  // Waiting Lobby
  if (hud.status === 'lobby') {
    return (
      <div className="min-h-[100dvh] bg-[#070914] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-[#0D1022] border-2 border-[#A855F7]/60 p-6 space-y-4 shadow-2xl">
          <div className="w-24 h-24 mx-auto rounded-2xl bg-[#070914] border border-slate-800 p-2">
            <Image src={preset.spriteSrc} alt={preset.name} width={80} height={80} priority className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-[#A855F7]/20 text-purple-200 text-xs font-mono font-black">
              BOSS RAID • {diffCfg.bossName} • {roomCode}
            </span>
            <h1 className="text-2xl font-black mt-2">{name}</h1>
            <p className="text-xs text-slate-400">
              ดูหน้าจอครูเพื่อชมการต่อสู้ — มือถือใช้ตอบคำถามเท่านั้น
            </p>
          </div>
          <div className="rounded-2xl bg-[#070914] border border-slate-800 p-4 flex items-center justify-center gap-2 text-sm font-bold text-[#FFD166]">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>รอคุณครูกดเริ่มปราบบอส...</span>
          </div>
          <button
            type="button"
            onClick={onLeave}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>ออกจากห้อง</span>
          </button>
        </div>
      </div>
    );
  }

  // Finished Screen (directs attention to Projector for full results & awards)
  if (hud.status === 'victory' || hud.status === 'defeat') {
    return (
      <div className="min-h-[100dvh] bg-[#070914] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-[#0D1022] border-2 border-[#FFD166]/60 p-6 space-y-4 shadow-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD166]/20 text-[#FFD166] text-xs font-black">
            <Trophy className="w-3.5 h-3.5" /> ROOM {roomCode}
          </div>
          <h1 className="text-3xl font-black italic text-white">
            {hud.status === 'victory' ? 'VICTORY!' : 'BATTLE COMPLETE!'}
          </h1>
          <p className="text-sm font-bold text-[#22D3EE]">
            เงยหน้าดูสรุปอันดับและรางวัลบนหน้าจอใหญ่ได้เลย!
          </p>
          <div className="text-xs font-bold text-slate-300 bg-[#070914] border border-slate-800 rounded-xl px-3 py-2.5">
            รอคุณครูกดเริ่มรอบใหม่ หรือกดออกจากห้องด้านล่าง
          </div>
          <button
            type="button"
            onClick={onLeave}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>ออกจากห้อง</span>
          </button>
        </div>
      </div>
    );
  }

  // Playing Controller — PURELY Boss Skills + Question + 4 Answer Buttons!
  const isStunned = stunRemainingMs > 0;
  const isIceDelayed = effectiveIceDelayMs > 0;
  const isLocked =
    isStunned ||
    isIceDelayed ||
    isBossFreezeLocked ||
    (question !== null && pendingQIdx === question.questionIndex);

  // Standard 5 Boss Skills
  const isHalfScreen = activeSkillType === 'half-screen';
  const isShrunk = activeSkillType === 'shrink';
  const isBlurred = activeSkillType === 'blur';
  const isMovingChoices = activeSkillType === 'moving-choices';

  // 12 Special Teacher Boss Skills
  const isCaneSplit = activeSkillType === 'cane-split';
  const isChickenSwarm = activeSkillType === 'chicken-swarm';
  const isTrashStorm = activeSkillType === 'trash-storm';
  const isTeacherShout = activeSkillType === 'teacher-shout';
  const isWhiteMist = activeSkillType === 'white-mist';
  const isStrobeBlink = activeSkillType === 'strobe-blink';
  const isMicroQMegaA = activeSkillType === 'micro-q-mega-a';
  const isIceSlowNext = activeSkillType === 'ice-slow-next';
  const isFireBurn = activeSkillType === 'fire-burn-prompt';
  const isWindSwing = activeSkillType === 'wind-swing';
  const isEarthBury = activeSkillType === 'earth-bury';

  const fireRemainingMs = isFireBurn ? Math.max(0, FIRE_BURN_DURATION_MS - questionAgeMs) : 0;
  const isPromptBurned = isFireBurn && questionAgeMs >= FIRE_BURN_DURATION_MS;
  const earthBuryProgress = isEarthBury
    ? Math.min(1, Math.max(0, (questionAgeMs - EARTH_BURY_START_MS) / EARTH_BURY_DURATION_MS))
    : 0;

  const renderedPromptNodes = question?.prompt
    ? question.prompt.split(/(_{2,})/).map((part, idx) =>
        /^_{2,}$/.test(part) ? (
          <span
            key={idx}
            className="inline-block mx-1 px-2 py-0.5 rounded-md bg-[#FFD166]/20 border-b-2 border-[#FFD166] text-[#FFD166] align-baseline"
          >
            ______
          </span>
        ) : (
          <span key={idx}>{part}</span>
        ),
      )
    : '...';

  return (
    <motion.div
      animate={
        isTeacherShout
          ? { x: [0, -6, 6, -5, 5, -3, 0], y: [0, 4, -4, 3, -3, 0] }
          : { x: 0, y: 0 }
      }
      transition={isTeacherShout ? { duration: 0.28, repeat: Infinity } : { duration: 0.15 }}
      className="min-h-[100dvh] bg-[#070914] text-white flex flex-col justify-between p-3 select-none relative overflow-hidden"
    >
      {/* ONLY Boss Skill Alert Strip (appears strictly when Boss telegraphs or casts a skill!) */}
      {(activeSkillType || (hud.pendingSkill && pendingSkillRemMs > 0)) && (
        <div className="relative z-40 mb-2">
          {activeSkillType && activeSkillMeta ? (
            <div
              className="rounded-xl border-2 px-3 py-1.5 text-xs font-black text-white flex items-center justify-between gap-2 animate-pulse shadow-lg"
              style={{
                backgroundColor: `${activeSkillMeta.accentHex}38`,
                borderColor: activeSkillMeta.accentHex,
              }}
            >
              <span className="truncate">
                {activeSkillMeta.icon} สกิลบอส: {activeSkillMeta.shortTh}
              </span>
              <span className="font-mono text-[#FFD166] shrink-0">
                {(effectiveSkillRemMs / 1000).toFixed(1)}s
              </span>
            </div>
          ) : hud.pendingSkill && pendingSkillRemMs > 0 ? (
            <div className="rounded-xl bg-[#FF3158]/25 border-2 border-[#FF3158] px-3 py-1.5 text-xs font-black text-white flex items-center justify-between gap-2 animate-pulse">
              <span className="truncate">⚠ บอสกำลังออกสกิล: {hud.pendingSkill.nameTh}</span>
              <span className="font-mono text-[#FFD166] shrink-0">
                {(pendingSkillRemMs / 1000).toFixed(1)}s
              </span>
            </div>
          ) : null}
        </div>
      )}

      {/* Playable Question & 4 Answer Buttons (Affected ONLY by Boss Skills!) */}
      <div className="relative flex-1 flex flex-col justify-between">
        <div
          className={`flex-1 flex flex-col justify-between gap-3 transition-all duration-300 origin-center ${
            isHalfScreen
              ? 'w-1/2 pr-1'
              : isShrunk
              ? 'scale-[0.58] rounded-3xl border-2 border-[#A855F7]/80 p-2 bg-[#070914]/90 shadow-[0_0_30px_rgba(168,85,247,0.45)]'
              : 'w-full'
          } ${isBlurred ? 'blur-[3.5px]' : ''}`}
        >
          {/* Question Card (auto-scales for Vocab & Grammar, reacts to Teacher Boss Skills!) */}
          <motion.div
            animate={
              isStrobeBlink
                ? { opacity: [1, 0, 0, 1] }
                : { opacity: 1 }
            }
            transition={
              isStrobeBlink
                ? { duration: 0.46, times: [0, 0.22, 0.74, 1], repeat: Infinity, ease: 'linear' }
                : { duration: 0.15 }
            }
            className={`relative overflow-hidden rounded-2xl border-2 text-center shadow-xl transition-all duration-300 ${
              isPromptBurned
                ? 'border-orange-500 bg-gradient-to-b from-stone-950 via-red-950/75 to-black p-4'
                : isFireBurn
                ? 'border-orange-400 bg-[#1A0905] p-3.5 sm:p-5 shadow-[0_0_28px_rgba(239,68,68,0.65)]'
                : isMicroQMegaA
                ? 'border-pink-500 bg-[#0D1022] px-1.5 py-1 scale-[0.38] origin-top -mb-10'
                : 'border-slate-700 bg-[#0D1022] p-3.5 sm:p-5'
            }`}
          >
            {isPromptBurned ? (
              <div className="py-2 space-y-1">
                <div className="text-2xl animate-pulse">🔥💨</div>
                <div className="text-sm font-black text-orange-300">
                  โจทย์ถูกไฟไหม้หมดแล้ว!
                </div>
                <div className="text-[11px] font-bold text-stone-400">
                  เหลือแต่ตัวเลือกคำตอบด้านล่าง — รีบตอบจากความจำ!
                </div>
              </div>
            ) : (
              <>
                {isFireBurn && (
                  <div className="mb-2 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-black text-orange-300">
                      <span>🔥 ไฟกำลังเผาโจทย์! รีบอ่าน!</span>
                      <span className="font-mono text-amber-300">
                        {(fireRemainingMs / 1000).toFixed(1)}s
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-stone-900 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-yellow-300 via-orange-500 to-red-600 transition-[width] duration-100 ease-linear"
                        style={{
                          width: `${Math.round((fireRemainingMs / FIRE_BURN_DURATION_MS) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                <div
                  className={`font-bold text-[#22D3EE] leading-snug ${
                    isMicroQMegaA ? 'text-[9px]' : 'text-[11px] sm:text-xs'
                  }`}
                >
                  {question?.promptLabel || 'รอโจทย์...'}
                </div>
                <div
                  className={`font-black text-white mt-1.5 break-words ${
                    isMicroQMegaA
                      ? 'text-[9px] leading-none'
                      : isHalfScreen
                      ? (question?.prompt.length ?? 0) > 30
                        ? 'text-sm leading-snug'
                        : 'text-xl leading-tight'
                      : (question?.prompt.length ?? 0) > 58
                      ? 'text-base sm:text-xl leading-snug'
                      : (question?.prompt.length ?? 0) > 26
                      ? 'text-xl sm:text-2xl leading-snug'
                      : 'text-3xl sm:text-4xl leading-tight'
                  }`}
                >
                  {isCaneSplit ? (
                    <SplitHalfContent>{renderedPromptNodes}</SplitHalfContent>
                  ) : (
                    renderedPromptNodes
                  )}
                </div>
              </>
            )}

            {/* Kru Tae Earth Skill: rising soil inside the Question Card */}
            {isEarthBury && <EarthBuryCurtain progress={earthBuryProgress} />}
          </motion.div>

          {/* 4 Giant Tactile Answer Buttons (Swings wildly on Wind, Shuffles on Choice-Swap, Glides on Moving-Choices!) */}
          <div
            className={`relative grid gap-2.5 flex-1 min-h-[260px] ${
              isHalfScreen ? 'grid-cols-1' : 'grid-cols-2'
            }`}
          >
            {choiceOrder.map((originalIdx, visualSlot) => {
              const choice = question?.choices?.[originalIdx] ?? '';
              const st = CHOICE_STYLES[originalIdx] ?? CHOICE_STYLES[0];
              const chaos = CHAOS_MOVE_PATTERNS[visualSlot % CHAOS_MOVE_PATTERNS.length];
              const swingDir = visualSlot < 2 ? 1 : -1;
              return (
                <motion.button
                  key={`${question?.id || 'rq'}-opt-${originalIdx}`}
                  layout={isChoiceSwap}
                  type="button"
                  disabled={isLocked || !choice}
                  onClick={() => handleTap(originalIdx)}
                  animate={
                    isWindSwing
                      ? {
                          x: [`${-82 * swingDir}%`, `${82 * swingDir}%`, `${-82 * swingDir}%`],
                          y: [16, -14, 16],
                          rotate: [-14 * swingDir, 14 * swingDir, -14 * swingDir],
                          opacity: 1,
                        }
                      : isMovingChoices
                      ? {
                          x: [...chaos.x],
                          y: [...chaos.y],
                          rotate: [...chaos.rotate],
                          opacity: 1,
                        }
                      : isStrobeBlink
                      ? { x: 0, y: 0, rotate: 0, opacity: [0, 1, 1, 0] }
                      : { x: 0, y: 0, rotate: 0, opacity: 1 }
                  }
                  transition={
                    isWindSwing
                      ? { duration: 1.75, repeat: Infinity, ease: 'easeInOut' }
                      : isMovingChoices
                      ? { duration: chaos.duration, repeat: Infinity, ease: 'easeInOut' }
                      : isStrobeBlink
                      ? {
                          duration: 0.46 + visualSlot * 0.03,
                          times: [0, 0.25, 0.55, 1],
                          repeat: Infinity,
                          ease: 'linear',
                        }
                      : { type: 'spring', stiffness: 460, damping: 26 }
                  }
                  className={`relative overflow-hidden rounded-2xl border-b-4 flex flex-col items-center justify-center text-center gap-1.5 active:scale-95 cursor-pointer disabled:opacity-50 will-change-transform ${st.cls} ${
                    isMicroQMegaA ? 'p-0.5 scale-[1.08]' : 'p-3'
                  } ${
                    isMovingChoices ? 'shadow-[0_0_20px_rgba(168,85,247,0.55)]' : ''
                  } ${
                    isChoiceSwap ? 'ring-2 ring-slate-200/85 shadow-[0_0_18px_rgba(226,232,240,0.45)]' : ''
                  }`}
                >
                  <span
                    className={`font-black px-2 py-0.5 rounded-md ${st.badge} ${
                      isMicroQMegaA ? 'text-[10px]' : 'text-xs'
                    }`}
                  >
                    {st.shape} {st.label}
                  </span>
                  <span
                    className={`font-black break-words whitespace-normal w-full ${
                      isMicroQMegaA
                        ? 'text-5xl sm:text-6xl leading-[0.8] tracking-tighter scale-x-125 scale-y-150 break-all'
                        : isHalfScreen
                        ? 'text-xs leading-snug'
                        : choice.length > 26
                        ? 'text-sm sm:text-base leading-snug'
                        : 'text-lg sm:text-xl leading-snug'
                    }`}
                  >
                    {isCaneSplit ? <SplitHalfContent>{choice}</SplitHalfContent> : choice}
                  </span>

                  {/* Kru Tae Earth Skill: rising soil inside each Choice Button */}
                  {isEarthBury && <EarthBuryCurtain progress={earthBuryProgress} />}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* STANDARD BOSS OVERLAYS */}
        {isHalfScreen && (
          <div className="absolute inset-y-0 right-0 w-1/2 z-20 rounded-2xl bg-gradient-to-b from-[#070914] via-[#160B2E] to-black border-l-4 border-[#A855F7] flex flex-col items-center justify-center p-4 text-center shadow-2xl pointer-events-none">
            <div className="text-sm font-black text-[#A855F7] tracking-wider">DARKNESS SLASH</div>
            <div className="text-xs font-bold text-slate-300 mt-1">
              บอสผ่าหน้าจอเหลือครึ่งเดียว!
            </div>
            <div className="mt-2 px-3 py-1 rounded-full bg-[#A855F7]/20 border border-[#A855F7] font-mono text-xs font-black text-[#FFD166]">
              {(skillRemainingMs / 1000).toFixed(1)}s
            </div>
          </div>
        )}

        {isBlurred && (
          <div className="absolute inset-0 z-10 pointer-events-none rounded-2xl bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),rgba(7,9,20,0.55))]" />
        )}

        {/* SPECIAL TEACHER BOSS OVERLAYS (Mounted strictly when active!) */}
        {isCaneSplit && <CaneSplitOverlay />}
        {isChickenSwarm && <ChickenSwarmOverlay />}
        {isTrashStorm && <TrashStormOverlay />}
        {isTeacherShout && <TeacherShoutOverlay />}
        {isWhiteMist && <WhiteMistOverlay />}
        {isWindSwing && <WindGustOverlay />}
        {(isIceSlowNext || isIceDelayed) && (
          <IceFrostOverlay delayRemainingMs={effectiveIceDelayMs} />
        )}
      </div>

      {/* BOSS ROAR FREEZE-LOCK OVERLAY */}
      {isBossFreezeLocked && (
        <div className="absolute inset-0 z-40 bg-[#160B2E]/92 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-2">
          <div className="px-3 py-1 rounded-full bg-[#FF3158] text-white text-xs font-black tracking-widest">
            DRAGON ROAR • BOSS SKILL
          </div>
          <div className="text-2xl font-black text-[#FFD166]">ติด STUN กดตอบไม่ได้!</div>
          <div className="text-sm font-mono font-bold text-white">
            ปลดล็อกใน {(skillRemainingMs / 1000).toFixed(1)} วินาที
          </div>
        </div>
      )}

      {/* WRONG ANSWER STUN OVERLAY (only when not already covered by Kru Tae's Ice Delay screen) */}
      {isStunned && !isBossFreezeLocked && !isIceDelayed && (
        <div className="absolute inset-0 z-30 bg-rose-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-2">
          <div className="text-2xl font-black text-white">ตอบผิด! รอแป๊บนะ</div>
          {diffCfg.healOnWrongHp ? (
            <div className="px-3 py-1 rounded-full bg-emerald-500/25 border border-emerald-400 text-xs font-black text-emerald-200">
              💚 {diffCfg.bossName} ดูดเลือดฟื้นฟู +{diffCfg.healOnWrongHp.toLocaleString()} HP!
            </div>
          ) : null}
          <div className="text-sm font-mono font-bold text-rose-200">
            ตอบต่อได้ใน {(stunRemainingMs / 1000).toFixed(1)} วินาที
          </div>
        </div>
      )}
    </motion.div>
  );
}
