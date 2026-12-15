'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Flame,
  Loader2,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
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
  { label: 'A', shape: '▲', cls: 'bg-rose-600 active:bg-rose-500 border-rose-400 text-white' },
  { label: 'B', shape: '◆', cls: 'bg-sky-600 active:bg-sky-500 border-sky-400 text-white' },
  { label: 'C', shape: '●', cls: 'bg-amber-500 active:bg-amber-400 border-amber-300 text-slate-950' },
  { label: 'D', shape: '■', cls: 'bg-emerald-600 active:bg-emerald-500 border-emerald-400 text-white' },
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
  feedback: RaidFeedback | null;
  stunRemainingMs: number;
  onAnswer: (questionIndex: number, choiceIndex: number) => void;
  onLeave: () => void;
}

export default function BossRaidMobile({
  roomCode,
  playerId,
  name,
  fighterId,
  hud,
  question,
  feedback,
  stunRemainingMs,
  onAnswer,
  onLeave,
}: BossRaidMobileProps) {
  const [pendingQIdx, setPendingQIdx] = useState<number | null>(null);
  const [skillRemainingMs, setSkillRemainingMs] = useState<number>(0);
  const unlockRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skillDeadlineRef = useRef<number>(0);
  const prevSkillKeyRef = useRef<string | null>(null);

  const preset = getFighterPreset(fighterId);
  const diffCfg = getBossDifficultyConfig(hud.difficulty);

  // Sync host-relative Boss Skill duration into a smooth local 100ms countdown
  const isMeTargeted = Boolean(
    hud.activeSkill &&
      hud.activeSkill.remainingMs > 0 &&
      hud.activeSkill.targetPlayerIds.includes(playerId),
  );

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
    const id = setInterval(() => {
      setSkillRemainingMs(Math.max(0, skillDeadlineRef.current - Date.now()));
    }, 100);
    return () => clearInterval(id);
  }, []);

  // Release pending lock when question advances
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
      <div className="min-h-[100dvh] bg-[#090714] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border-2 border-rose-500/60 p-6 space-y-4 shadow-2xl">
          <div className="w-28 h-28 mx-auto rounded-2xl bg-slate-950 border border-slate-800 p-2">
            <img src={preset.spriteSrc} alt={preset.name} className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-mono font-black">
              {diffCfg.bossEmoji} BOSS RAID • {diffCfg.labelTh} • {roomCode}
            </span>
            <h1 className="text-2xl font-black mt-2">{name}</h1>
            <p className="text-xs text-slate-400">
              ฮีโร่ร่วมทีมแล้ว {hud.playerCount} คน • ระวังสกิลกวนหน้าจอจากบอส!
            </p>
          </div>
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex items-center justify-center gap-2 text-sm font-bold text-amber-300">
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

  // Victory / Defeat Summary
  if (hud.status === 'victory' || hud.status === 'defeat') {
    const all = hud.allPlayersSummary ?? hud.topPlayers;
    const myRankIdx = all.findIndex((p) => p.playerId === playerId);
    const myStats = myRankIdx >= 0 ? all[myRankIdx] : null;

    return (
      <div className="min-h-[100dvh] bg-[#090714] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border-2 border-amber-400/60 p-6 space-y-4 shadow-2xl">
          <div className="w-24 h-24 mx-auto rounded-2xl bg-slate-950 border border-slate-800 p-1">
            <img src={preset.spriteSrc} alt={preset.name} className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black mb-1">
              <Trophy className="w-3.5 h-3.5" /> {diffCfg.bossEmoji} {diffCfg.labelTh} • {roomCode}
            </div>
            <h1 className="text-3xl font-black italic text-amber-300">
              {hud.status === 'victory' ? '🏆 VICTORY!' : '⏰ TIME UP!'}
            </h1>
            {myRankIdx >= 0 && (
              <p className="text-sm font-black text-emerald-300 mt-1">
                อันดับดาเมจของคุณ: #{myRankIdx + 1} จาก {hud.playerCount} คน
              </p>
            )}
          </div>

          {myStats && (
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-2xl bg-slate-950 border border-rose-500/30 p-2.5">
                <div className="text-[10px] text-rose-300 font-bold">ดาเมจรวม</div>
                <div className="text-lg font-black font-mono text-amber-300">
                  {myStats.totalDamage}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950 border border-emerald-500/30 p-2.5">
                <div className="text-[10px] text-emerald-300 font-bold">ตอบถูก</div>
                <div className="text-lg font-black font-mono text-emerald-400">
                  {myStats.correctCount}/{myStats.totalAnswered}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950 border border-amber-500/30 p-2.5">
                <div className="text-[10px] text-amber-300 font-bold">แม่นยำ</div>
                <div className="text-lg font-black font-mono text-white">
                  {myStats.accuracyPercent}%
                </div>
              </div>
            </div>
          )}

          <div className="text-xs font-bold text-sky-300 bg-sky-500/10 border border-sky-400/30 rounded-xl px-3 py-2">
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

  // Playing Controller with 5 Boss Disruption Skills!
  const hpPct = Math.max(0, Math.min(100, (hud.bossHp / Math.max(1, hud.bossMaxHp)) * 100));
  const isShielded = hud.shieldHp > 0;
  const isVulnerable = hud.vulnerableRemainingMs > 0;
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
    <div className="min-h-[100dvh] bg-[#090714] text-white flex flex-col justify-between p-3 select-none relative overflow-hidden">
      {/* Compact Boss HP Bar + Boss Skill Warning Strip */}
      <div className="space-y-1.5 relative z-20">
        <div className="flex items-center justify-between text-xs font-black">
          <span className="text-rose-300 flex items-center gap-1 truncate">
            <Flame className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{hud.bossName}</span>
          </span>
          <span className="font-mono text-amber-300 shrink-0">{Math.ceil(hpPct)}% HP</span>
        </div>
        <div className="h-3 rounded-full bg-slate-900 border border-rose-500/60 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-rose-500 to-amber-400 transition-all duration-200"
            style={{ width: `${hpPct}%` }}
          />
        </div>

        {/* Active Boss Disruption Curse Banner (or Dodged Banner!) */}
        {activeSkillType && activeSkillMeta ? (
          <div className="rounded-xl bg-fuchsia-600/35 border-2 border-fuchsia-400 px-2.5 py-1 text-[11px] font-black text-fuchsia-100 flex items-center justify-between gap-2 animate-pulse shadow-lg">
            <span>
              {activeSkillMeta.icon} โดนสกิลบอส: {activeSkillMeta.shortTh}
            </span>
            <span className="font-mono text-amber-300">
              {(skillRemainingMs / 1000).toFixed(1)}s
            </span>
          </div>
        ) : hasAnyBossSkill ? (
          <div className="rounded-xl bg-emerald-500/20 border border-emerald-400 px-2.5 py-1 text-[11px] font-black text-emerald-200 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> รอดจากสกิลบอส! รีบโจมตีสวนช่วยเพื่อนเลย!
          </div>
        ) : null}

        {isShielded && (
          <div className="rounded-xl bg-cyan-500/20 border border-cyan-400 px-2.5 py-1 text-[11px] font-black text-cyan-200 flex items-center justify-center gap-1 animate-pulse">
            <ShieldAlert className="w-3.5 h-3.5" /> 🛡️ รุมตอบทำลายเกราะบอส!
          </div>
        )}
        {!isShielded && isVulnerable && (
          <div className="rounded-xl bg-amber-400/20 border border-amber-300 px-2.5 py-1 text-[11px] font-black text-amber-200 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> 💥 ดาเมจ x2! รัวโจมตีเลย!
          </div>
        )}
      </div>

      {/* Playable Quiz Area (Affected by Half-Screen / Shrink / Blur / Moving-Choices!) */}
      <div className="relative flex-1 flex flex-col justify-between my-1">
        <div
          className={`flex-1 flex flex-col justify-between transition-all duration-300 origin-center ${
            isHalfScreen
              ? 'w-1/2 pr-1'
              : isShrunk
              ? 'scale-[0.58] rounded-3xl border-2 border-fuchsia-400/70 p-2 bg-slate-950/80 shadow-[0_0_30px_rgba(217,70,239,0.45)]'
              : 'w-full'
          } ${isBlurred ? 'blur-[3.5px]' : ''}`}
        >
          {/* Prompt Card */}
          <div
            className={`my-1.5 rounded-2xl border-2 p-3 text-center ${
              question?.isUltimateCharge
                ? 'bg-amber-950/60 border-amber-400 shadow-[0_0_20px_rgba(250,204,21,0.35)]'
                : 'bg-slate-900/90 border-slate-700'
            }`}
          >
            {question?.isUltimateCharge && (
              <div className="inline-flex items-center gap-1 px-2 py-0.5 mb-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black animate-bounce">
                <Zap className="w-3 h-3" /> TEAM ULTIMATE READY! (ลุ้น CRIT 22%!)
              </div>
            )}
            <div className="text-[11px] font-bold text-slate-400">
              {question?.promptLabel || 'รอโจทย์...'}
            </div>
            <div
              className={`font-black text-white mt-0.5 leading-tight break-words ${
                isHalfScreen ? 'text-lg' : 'text-2xl sm:text-3xl'
              }`}
            >
              {question?.prompt || '...'}
            </div>
          </div>

          {/* Feedback Strip */}
          <div className="h-7 flex items-center justify-center mb-1">
            {feedback && (
              <div
                className={`px-3 py-0.5 rounded-full text-xs font-black flex items-center gap-1.5 ${
                  feedback.isCorrect
                    ? feedback.isTeamUltimate || feedback.isCritical
                      ? 'bg-amber-400 text-slate-950'
                      : feedback.isShieldBreak
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                    : 'bg-rose-500/20 border border-rose-400 text-rose-300'
                }`}
              >
                {feedback.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    {feedback.isTeamUltimate
                      ? feedback.isCritical
                        ? `⚡💥 SUPER CRIT ULTIMATE! -${feedback.damage}`
                        : `⚡ TEAM ULTIMATE! -${feedback.damage}`
                      : feedback.isCritical
                      ? `💥 CRITICAL HIT! -${feedback.damage} HP`
                      : feedback.isShieldBreak
                      ? `💥 SHIELD BREAK! -${feedback.damage}`
                      : `โจมตีบอส! -${feedback.damage} HP`}
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" /> ตอบผิด! ติด Stun
                  </>
                )}
              </div>
            )}
          </div>

          {/* 2x2 Kahoot Buttons (Dodge & Glide around during 'moving-choices'!) */}
          <div
            className={`grid gap-2 flex-1 min-h-[210px] ${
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
                  className={`rounded-2xl border-b-4 p-2.5 flex flex-col items-center justify-center text-center gap-1 active:scale-95 cursor-pointer disabled:opacity-50 ${st.cls} ${
                    isMovingChoices ? 'shadow-[0_0_20px_rgba(217,70,239,0.5)]' : ''
                  }`}
                >
                  <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-black/25">
                    {st.shape} {st.label}
                  </span>
                  <span
                    className={`font-black leading-snug break-words line-clamp-3 ${
                      isHalfScreen ? 'text-xs' : 'text-base sm:text-lg'
                    }`}
                  >
                    {choice}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* HALF-SCREEN DARKNESS CURTAIN (covers right 50% of screen!) */}
        {isHalfScreen && (
          <div className="absolute inset-y-0 right-0 w-1/2 z-20 rounded-2xl bg-gradient-to-b from-slate-950 via-purple-950/95 to-black border-l-4 border-fuchsia-500 flex flex-col items-center justify-center p-4 text-center shadow-2xl pointer-events-none">
            <div className="text-5xl mb-2 animate-bounce">🌑</div>
            <div className="text-sm font-black text-fuchsia-300">DARKNESS SLASH!</div>
            <div className="text-xs font-bold text-slate-300 mt-1">
              บอสผ่าหน้าจอเหลือครึ่งเดียว!
            </div>
            <div className="mt-2 px-3 py-1 rounded-full bg-fuchsia-500/20 border border-fuchsia-400 font-mono text-xs font-black text-amber-300">
              {(skillRemainingMs / 1000).toFixed(1)}s
            </div>
          </div>
        )}

        {/* SHADOW MIST VEIL */}
        {isBlurred && (
          <div className="absolute inset-0 z-10 pointer-events-none rounded-2xl bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),rgba(15,6,30,0.55))] flex items-start justify-center pt-2">
            <span className="px-3 py-1 rounded-full bg-slate-950/85 border border-purple-400 text-[11px] font-black text-purple-200">
              🌫️ หมอกบอส! เพ่งตาตอบให้ถูก!
            </span>
          </div>
        )}
      </div>

      {/* BOSS ROAR FREEZE-LOCK OVERLAY (Cannot tap answers!) */}
      {isBossFreezeLocked && (
        <div className="absolute inset-0 z-40 bg-fuchsia-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-2">
          <div className="text-6xl animate-bounce">⚡</div>
          <div className="px-3 py-1 rounded-full bg-fuchsia-500 text-white text-xs font-black tracking-widest">
            DRAGON ROAR • BOSS SKILL!
          </div>
          <div className="text-2xl font-black text-amber-300">ติด STUN กดตอบไม่ได้!</div>
          <div className="text-sm font-mono font-bold text-white">
            ปลดล็อกใน {(skillRemainingMs / 1000).toFixed(1)} วินาที
          </div>
        </div>
      )}

      {/* Wrong-Answer Personal Stun Overlay */}
      {isStunned && !isBossFreezeLocked && (
        <div className="absolute inset-0 z-30 bg-rose-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
          <div className="text-5xl mb-2">💫</div>
          <div className="text-2xl font-black text-rose-200">ตอบผิด! ติด STUN</div>
          <div className="text-sm font-mono font-bold text-amber-300 mt-1">
            พร้อมโจมตีต่อใน {(stunRemainingMs / 1000).toFixed(1)} วินาที
          </div>
        </div>
      )}
    </div>
  );
}
