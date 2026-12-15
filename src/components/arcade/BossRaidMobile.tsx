'use client';

import { useEffect, useRef, useState } from 'react';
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
  onAnswer,
  onLeave,
}: BossRaidMobileProps) {
  const [pendingQIdx, setPendingQIdx] = useState<number | null>(null);
  const [skillRemainingMs, setSkillRemainingMs] = useState<number>(0);
  const [pendingSkillRemMs, setPendingSkillRemMs] = useState<number>(0);
  const unlockRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skillDeadlineRef = useRef<number>(0);
  const pendingDeadlineRef = useRef<number>(0);
  const prevSkillKeyRef = useRef<string | null>(null);

  const preset = getFighterPreset(fighterId);
  const diffCfg = getBossDifficultyConfig(hud.difficulty);

  const isMeTargeted = Boolean(
    hud.activeSkill &&
      hud.activeSkill.remainingMs > 0 &&
      hud.activeSkill.targetPlayerIds.includes(playerId),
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

  // Only run 100ms countdown interval when a Boss Skill or Telegraph is actually active (0 idle CPU/battery drain!)
  const hasSkillTimers = Boolean(hud.activeSkill || hud.pendingSkill);
  useEffect(() => {
    if (!hasSkillTimers) return;
    const id = setInterval(() => {
      const now = Date.now();
      setSkillRemainingMs(Math.max(0, skillDeadlineRef.current - now));
      setPendingSkillRemMs(Math.max(0, pendingDeadlineRef.current - now));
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

  const hasAnyBossSkill = Boolean(hud.activeSkill && skillRemainingMs > 0);
  const activeSkillType: BossDisruptionType | null =
    hasAnyBossSkill && isMeTargeted && hud.activeSkill ? hud.activeSkill.type : null;
  const activeSkillMeta = activeSkillType ? BOSS_DISRUPTION_META[activeSkillType] : null;
  const isBossFreezeLocked = activeSkillType === 'freeze-lock';

  const handleTap = (choiceIdx: number) => {
    if (hud.status !== 'playing' || !question) return;
    if (stunRemainingMs > 0 || isBossFreezeLocked || pendingQIdx === question.questionIndex) return;
    setPendingQIdx(question.questionIndex);
    if (unlockRef.current) clearTimeout(unlockRef.current);
    unlockRef.current = setTimeout(() => {
      setPendingQIdx(null);
      unlockRef.current = null;
    }, 2500);
    onAnswer(question.questionIndex, choiceIdx);
  };

  // Waiting Lobby
  if (hud.status === 'lobby') {
    return (
      <div className="min-h-[100dvh] bg-[#070914] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-[#0D1022] border-2 border-[#A855F7]/60 p-6 space-y-4 shadow-2xl">
          <div className="w-24 h-24 mx-auto rounded-2xl bg-[#070914] border border-slate-800 p-2">
            <img src={preset.spriteSrc} alt={preset.name} className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-[#A855F7]/20 text-purple-200 text-xs font-mono font-black">
              BOSS RAID • {diffCfg.labelTh} • {roomCode}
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
  const isLocked =
    isStunned ||
    isBossFreezeLocked ||
    (question !== null && pendingQIdx === question.questionIndex);

  const isHalfScreen = activeSkillType === 'half-screen';
  const isShrunk = activeSkillType === 'shrink';
  const isBlurred = activeSkillType === 'blur';
  const isMovingChoices = activeSkillType === 'moving-choices';

  return (
    <div className="min-h-[100dvh] bg-[#070914] text-white flex flex-col justify-between p-3 select-none relative overflow-hidden">
      {/* ONLY Boss Skill Alert Strip (appears strictly when Boss telegraphs or casts a skill!) */}
      {(activeSkillType || (hud.pendingSkill && pendingSkillRemMs > 0)) && (
        <div className="relative z-20 mb-2">
          {activeSkillType && activeSkillMeta ? (
            <div className="rounded-xl bg-[#A855F7]/30 border-2 border-[#A855F7] px-3 py-1.5 text-xs font-black text-white flex items-center justify-between gap-2 animate-pulse shadow-lg">
              <span>
                {activeSkillMeta.icon} สกิลบอส: {activeSkillMeta.shortTh}
              </span>
              <span className="font-mono text-[#FFD166]">
                {(skillRemainingMs / 1000).toFixed(1)}s
              </span>
            </div>
          ) : hud.pendingSkill && pendingSkillRemMs > 0 ? (
            <div className="rounded-xl bg-[#FF3158]/25 border-2 border-[#FF3158] px-3 py-1.5 text-xs font-black text-white flex items-center justify-between gap-2 animate-pulse">
              <span>⚠ บอสกำลังออกสกิล: {hud.pendingSkill.nameEn}!</span>
              <span className="font-mono text-[#FFD166]">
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
          {/* Question Card */}
          <div className="rounded-2xl border-2 border-slate-700 bg-[#0D1022] p-4 sm:p-5 text-center shadow-xl">
            <div className="text-xs font-bold text-slate-400">
              {question?.promptLabel || 'รอโจทย์...'}
            </div>
            <div
              className={`font-black text-white mt-1 leading-tight break-words ${
                isHalfScreen ? 'text-xl' : 'text-3xl sm:text-4xl'
              }`}
            >
              {question?.prompt || '...'}
            </div>
          </div>

          {/* 4 Giant Tactile Answer Buttons (Glide around during 'moving-choices'!) */}
          <div
            className={`grid gap-2.5 flex-1 min-h-[260px] ${
              isHalfScreen ? 'grid-cols-1' : 'grid-cols-2'
            }`}
          >
            {(question?.choices || ['', '', '', '']).map((choice, idx) => {
              const st = CHOICE_STYLES[idx];
              const chaos = CHAOS_MOVE_PATTERNS[idx % CHAOS_MOVE_PATTERNS.length];
              return (
                <motion.button
                  key={`${question?.id || 'rq'}-${idx}`}
                  type="button"
                  disabled={isLocked || !choice}
                  onClick={() => handleTap(idx)}
                  animate={
                    isMovingChoices
                      ? {
                          x: [...chaos.x],
                          y: [...chaos.y],
                          rotate: [...chaos.rotate],
                        }
                      : { x: 0, y: 0, rotate: 0 }
                  }
                  transition={
                    isMovingChoices
                      ? { duration: chaos.duration, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.2 }
                  }
                  className={`rounded-2xl border-b-4 p-3 flex flex-col items-center justify-center text-center gap-1.5 active:scale-95 cursor-pointer disabled:opacity-50 ${st.cls} ${
                    isMovingChoices ? 'shadow-[0_0_20px_rgba(168,85,247,0.55)]' : ''
                  }`}
                >
                  <span className={`text-xs font-black px-2 py-0.5 rounded-md ${st.badge}`}>
                    {st.shape} {st.label}
                  </span>
                  <span
                    className={`font-black leading-snug break-words whitespace-normal ${
                      isHalfScreen
                        ? 'text-xs'
                        : choice.length > 26
                        ? 'text-sm sm:text-base'
                        : 'text-lg sm:text-xl'
                    }`}
                  >
                    {choice}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* HALF-SCREEN DARKNESS CURTAIN */}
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

        {/* SHADOW MIST VEIL */}
        {isBlurred && (
          <div className="absolute inset-0 z-10 pointer-events-none rounded-2xl bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),rgba(7,9,20,0.55))]" />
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

      {/* Brief Personal Cooldown on Wrong Answer (respectful, minimal) */}
      {isStunned && !isBossFreezeLocked && (
        <div className="absolute inset-0 z-30 bg-[#070914]/82 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
          <div className="text-xl font-black text-slate-200">ลองข้อถัดไป!</div>
          <div className="text-sm font-mono font-bold text-[#FFD166] mt-1">
            พร้อมตอบใน {(stunRemainingMs / 1000).toFixed(1)} วินาที
          </div>
        </div>
      )}
    </div>
  );
}
