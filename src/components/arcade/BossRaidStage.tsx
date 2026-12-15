'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import {
  Crown,
  Flame,
  RotateCcw,
  Shield,
  ShieldAlert,
  Skull,
  Sparkles,
  Timer,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { getFighterPreset, type FighterId } from '@/lib/battle/battleTypes';
import type { BossRaidHudSnapshot } from '@/lib/arcade/arcadeTypes';
import {
  BOSS_DISRUPTION_META,
  getBossDifficultyConfig,
} from '@/lib/arcade/bossRaidEngine';

export interface BossRaidHitFeedItem {
  id: number;
  playerId: string;
  playerName: string;
  fighterId: FighterId;
  damage: number;
  isShieldBreak: boolean;
  isTeamUltimate: boolean;
  laneIndex: number;
  xPercent: number;
  yPercent: number;
}

interface BossRaidStageProps {
  hud: BossRaidHudSnapshot;
  hitFeed: BossRaidHitFeedItem[];
  bossHitTick: number;
  bossCastTick: number;
  isLoadingRematch: boolean;
  onRematch: () => void;
  onBackToLobby: () => void;
}

function formatClock(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function BossRaidStage({
  hud,
  hitFeed,
  bossHitTick,
  bossCastTick,
  isLoadingRematch,
  onRematch,
  onBackToLobby,
}: BossRaidStageProps) {
  const bossControls = useAnimationControls();
  const [bossFlashOn, setBossFlashOn] = useState(false);
  const [castWaveTick, setCastWaveTick] = useState(0);

  const diffCfg = getBossDifficultyConfig(hud.difficulty);
  const hpPct = Math.max(0, Math.min(100, (hud.bossHp / Math.max(1, hud.bossMaxHp)) * 100));
  const shieldPct =
    hud.shieldMaxHp > 0
      ? Math.max(0, Math.min(100, (hud.shieldHp / hud.shieldMaxHp) * 100))
      : 0;
  const ultPct = Math.max(
    0,
    Math.min(100, (hud.teamUltHits / Math.max(1, hud.teamUltTarget)) * 100),
  );
  const isShielded = hud.shieldHp > 0;
  const isVulnerable = hud.vulnerableRemainingMs > 0;
  const isPhase2 = hud.bossPhase === 2;
  const isFinished = hud.status === 'victory' || hud.status === 'defeat';
  const activeSkillMeta = hud.activeSkill ? BOSS_DISRUPTION_META[hud.activeSkill.type] : null;

  // Imperative hit recoil + GPU-safe hit flash overlay (never unmounts Boss DOM!)
  useEffect(() => {
    if (bossHitTick === 0) return;
    setBossFlashOn(true);
    const t = setTimeout(() => setBossFlashOn(false), 140);
    void bossControls.start({
      x: [0, 18, -10, 6, 0],
      scale: [1, 0.92, 1.04, 1],
      transition: { duration: 0.24, ease: 'easeOut' },
    });
    return () => clearTimeout(t);
  }, [bossHitTick, bossControls]);

  // Imperative Boss Cast Skill Lunge Animation
  useEffect(() => {
    if (bossCastTick === 0) return;
    setCastWaveTick((n) => n + 1);
    void bossControls.start({
      x: [0, -36, -12, 8, 0],
      scale: [1, 1.18, 1.08, 1],
      transition: { duration: 0.48, ease: 'easeOut' },
    });
  }, [bossCastTick, bossControls]);

  const rankedAll = hud.allPlayersSummary ?? hud.topPlayers;
  const podium = rankedAll.slice(0, 3);
  // Show up to 6 joined heroes standing in battle formation on the left side of the stage
  const stageSquad = hud.topPlayers.slice(0, 6);
  const activeAttackerIds = new Set(hitFeed.map((h) => h.playerId));

  const diffBadgeCls =
    hud.difficulty === 'easy'
      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
      : hud.difficulty === 'hard'
      ? 'bg-red-600/30 border-red-400 text-red-200'
      : 'bg-amber-500/20 border-amber-400 text-amber-200';

  const bossCardCls = isVulnerable
    ? 'bg-gradient-to-b from-amber-900/90 to-slate-950 border-amber-300'
    : hud.activeSkill
    ? 'bg-gradient-to-b from-fuchsia-900/95 via-purple-950 to-slate-950 border-fuchsia-400 shadow-[0_0_55px_rgba(217,70,239,0.55)]'
    : hud.difficulty === 'easy' && !isPhase2
    ? 'bg-gradient-to-b from-emerald-900/95 via-teal-950 to-slate-950 border-emerald-400'
    : hud.difficulty === 'hard' || isPhase2
    ? 'bg-gradient-to-b from-rose-900/95 via-red-950 to-slate-950 border-rose-400'
    : 'bg-gradient-to-b from-purple-900/95 via-indigo-950 to-slate-950 border-purple-400';

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#090714] select-none">
      {/* Arena Background */}
      <img
        src="/images/battle/stage-dojo.jpg"
        alt="Boss Raid Arena"
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
          isPhase2 || hud.difficulty === 'hard'
            ? 'opacity-35 saturate-150 hue-rotate-[-20deg]'
            : 'opacity-25'
        }`}
      />
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          hud.activeSkill
            ? 'bg-gradient-to-b from-fuchsia-950/85 via-[#18061f]/80 to-slate-950/95'
            : isPhase2 || hud.difficulty === 'hard'
            ? 'bg-gradient-to-b from-rose-950/85 via-[#130618]/80 to-slate-950/95'
            : 'bg-gradient-to-b from-indigo-950/85 via-[#0b081a]/80 to-slate-950/95'
        }`}
      />

      {/* Top Boss HP & Timer HUD */}
      <div className="relative z-20 px-4 sm:px-8 pt-3.5 pb-2 space-y-2 max-w-7xl w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-black border ${diffBadgeCls}`}>
              {diffCfg.labelTh}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-black tracking-wider border ${
                isPhase2
                  ? 'bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse'
                  : 'bg-purple-500/25 border-purple-400 text-purple-200'
              }`}
            >
              {isPhase2 ? '🔥 PHASE 2 • ENRAGED!' : '⚔️ PHASE 1'}
            </span>
            <h1 className="text-xl sm:text-3xl font-black tracking-tight text-white drop-shadow">
              {hud.bossName}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-xs font-black text-sky-300 flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              <span>{hud.playerCount} ฮีโร่</span>
            </div>
            <div
              className={`px-4 py-1.5 rounded-xl border font-mono text-lg font-black flex items-center gap-1.5 ${
                hud.timeRemainingMs <= 30_000
                  ? 'bg-rose-600/30 border-rose-400 text-rose-200 animate-pulse'
                  : 'bg-slate-900/90 border-amber-400/60 text-amber-300'
              }`}
            >
              <Timer className="w-4 h-4" />
              <span>{formatClock(hud.timeRemainingMs)}</span>
            </div>
          </div>
        </div>

        {/* Giant Boss HP Bar */}
        <div className="relative h-8 sm:h-9 rounded-2xl bg-slate-950/95 border-2 border-rose-500/70 overflow-hidden shadow-[0_0_30px_rgba(244,63,94,0.3)]">
          <div
            className={`h-full transition-all duration-200 ${
              isPhase2 || hud.difficulty === 'hard'
                ? 'bg-gradient-to-r from-red-700 via-rose-500 to-orange-400'
                : hud.difficulty === 'easy'
                ? 'bg-gradient-to-r from-emerald-600 via-teal-400 to-lime-300'
                : 'bg-gradient-to-r from-purple-600 via-rose-500 to-amber-400'
            }`}
            style={{ width: `${hpPct}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-between px-4 text-xs sm:text-sm font-black text-white drop-shadow">
            <span>BOSS HP</span>
            <span className="font-mono">
              {hud.bossHp.toLocaleString()} / {hud.bossMaxHp.toLocaleString()} ({Math.ceil(hpPct)}%)
            </span>
          </div>
        </div>

        {/* Active Status Strip: Boss Skill Curse / Boss Shield / 2x Vulnerable */}
        <div className="min-h-[38px] flex flex-col gap-1.5">
          {hud.activeSkill && activeSkillMeta && (
            <div className="w-full rounded-xl bg-fuchsia-950/95 border-2 border-fuchsia-400 px-4 py-1.5 flex items-center justify-between gap-3 shadow-[0_0_30px_rgba(217,70,239,0.5)] animate-pulse">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-fuchsia-100">
                <span className="text-lg">{activeSkillMeta.icon}</span>
                <span>
                  BOSS SKILL: {hud.activeSkill.nameEn} — {hud.activeSkill.nameTh}
                </span>
              </div>
              <span className="font-mono text-xs sm:text-sm font-black text-amber-300 shrink-0">
                {(hud.activeSkill.remainingMs / 1000).toFixed(1)}s
              </span>
            </div>
          )}

          {isShielded && (
            <div className="w-full rounded-xl bg-cyan-950/90 border-2 border-cyan-400 px-4 py-1.5 flex items-center gap-3 shadow-[0_0_25px_rgba(34,211,238,0.4)]">
              <ShieldAlert className="w-5 h-5 text-cyan-300 animate-bounce shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-xs font-black text-cyan-200 mb-1">
                  <span>🛡️ BOSS SHIELD! รุมตอบทำลายเกราะ (ตัดสกิลบอส + รับดาเมจ x2!)</span>
                  <span className="font-mono">{(hud.shieldRemainingMs / 1000).toFixed(1)}s</span>
                </div>
                <div className="h-2 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-sky-300 transition-all duration-150"
                    style={{ width: `${shieldPct}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {!isShielded && isVulnerable && (
            <div className="w-full rounded-xl bg-amber-500/25 border-2 border-amber-300 px-4 py-1.5 flex items-center justify-center gap-2 text-sm font-black text-amber-200 animate-pulse shadow-[0_0_25px_rgba(251,191,36,0.4)]">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>
                💥 SHIELD BROKEN! บอสติดสตั๊น — ดาเมจ x2 เหลือเวลา{' '}
                {(hud.vulnerableRemainingMs / 1000).toFixed(1)}s!
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Arena Body: Live Animated Battleground (Hero Squad vs Boss) + Top Damage */}
      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 pb-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left/Center: Animated Battleground + Team Ultimate Gauge */}
        <div className="lg:col-span-9 flex flex-col justify-between gap-3">
          {/* Interactive 2D Battle Floor */}
          <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] rounded-3xl border border-white/10 bg-slate-950/45 overflow-hidden flex items-center justify-between px-4 sm:px-10 py-4">
            {/* Arena Perspective Floor Glow */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-purple-950/30 to-transparent pointer-events-none" />
            <div className="absolute inset-x-10 bottom-7 h-[2px] bg-gradient-to-r from-sky-400/40 via-amber-400/50 to-rose-500/40 pointer-events-none" />

            {/* LEFT SIDE: Standing Hero Squad Formation */}
            <div className="relative z-10 w-[44%] grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 items-end">
              {stageSquad.length === 0 ? (
                <div className="col-span-3 text-center text-xs font-bold text-slate-400">
                  รอฮีโร่เข้าสู่สนามรบ...
                </div>
              ) : (
                stageSquad.map((hero, idx) => {
                  const preset = getFighterPreset(hero.fighterId);
                  const isCurrentlyCharging = activeAttackerIds.has(hero.playerId);
                  return (
                    <motion.div
                      key={hero.playerId}
                      animate={{
                        y: [0, -5, 0],
                        opacity: isCurrentlyCharging ? 0.28 : 1,
                        scale: isCurrentlyCharging ? 0.92 : 1,
                      }}
                      transition={{
                        y: {
                          duration: 1.8 + (idx % 3) * 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                        opacity: { duration: 0.15 },
                      }}
                      className="flex flex-col items-center text-center"
                    >
                      <img
                        src={preset.spriteSrc}
                        alt={preset.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]"
                      />
                      <span className="mt-0.5 px-2 py-0.5 rounded-full bg-slate-950/90 border border-white/15 text-[10px] font-black text-white max-w-[92px] truncate">
                        {hero.name}
                      </span>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* DYNAMIC CHARGING HERO ATTACKERS (Dash across arena -> Strike Boss -> Dash back!) */}
            <AnimatePresence>
              {hitFeed.map((hit) => {
                const preset = getFighterPreset(hit.fighterId);
                const topPct = 18 + (hit.laneIndex % 4) * 17;
                return (
                  <motion.div
                    key={`charge-${hit.id}`}
                    initial={{ left: '12%', top: `${topPct}%`, scale: 0.9, opacity: 0.95 }}
                    animate={{
                      left: ['12%', '56%', '52%', '16%'],
                      top: [`${topPct}%`, `${Math.max(12, topPct - 8)}%`, `${topPct}%`, `${topPct}%`],
                      scale: [0.95, 1.32, 1.15, 0.85],
                      opacity: [0.95, 1, 1, 0],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.72, times: [0, 0.42, 0.65, 1], ease: 'easeOut' }}
                    className="absolute z-30 pointer-events-none flex flex-col items-center"
                  >
                    {/* Speed Dash Trail */}
                    <div
                      className="absolute -left-10 top-1/2 -translate-y-1/2 w-14 h-3 rounded-full blur-sm opacity-80"
                      style={{ backgroundColor: preset.glowHex }}
                    />
                    <img
                      src={preset.spriteSrc}
                      alt={preset.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_0_16px_rgba(251,191,36,0.75)]"
                    />
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-black text-slate-950 shadow-lg whitespace-nowrap"
                      style={{ backgroundColor: preset.glowHex }}
                    >
                      ⚔️ {hit.playerName}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* IMPACT SLASH BURSTS & FLOATING DAMAGE ON BOSS */}
            <AnimatePresence>
              {hitFeed.map((hit) => {
                const preset = getFighterPreset(hit.fighterId);
                return (
                  <motion.div
                    key={`dmg-${hit.id}`}
                    initial={{ opacity: 0, scale: 0.5, y: 14 }}
                    animate={{ opacity: [0, 1, 1, 0], scale: [0.6, 1.2, 1.05, 0.95], y: -54 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    style={{ left: `${hit.xPercent}%`, top: `${hit.yPercent}%` }}
                    className="absolute z-40 -translate-x-1/2 pointer-events-none flex flex-col items-center"
                  >
                    {/* Slash Impact Ring */}
                    <div
                      className="w-12 h-12 rounded-full border-4 opacity-80 -mb-6"
                      style={{
                        borderColor: hit.isTeamUltimate
                          ? '#facc15'
                          : hit.isShieldBreak
                          ? '#22d3ee'
                          : preset.glowHex,
                      }}
                    />
                    <div
                      className={`px-3 py-1 rounded-full font-black text-sm sm:text-base shadow-xl border whitespace-nowrap ${
                        hit.isTeamUltimate
                          ? 'bg-amber-400 text-slate-950 border-white'
                          : hit.isShieldBreak
                          ? 'bg-cyan-400 text-slate-950 border-white'
                          : 'bg-slate-950/95 text-amber-300 border-amber-400/70'
                      }`}
                    >
                      {hit.isTeamUltimate
                        ? `⚡ TEAM ULTIMATE! -${hit.damage}`
                        : hit.isShieldBreak
                        ? `💥 SHIELD BREAK! -${hit.damage}`
                        : `-${hit.damage} • ${hit.playerName}`}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* BOSS SKILL SHOCKWAVE RING (triggers on cast) */}
            <AnimatePresence>
              {castWaveTick > 0 && hud.activeSkill && (
                <motion.div
                  key={`wave-${castWaveTick}`}
                  initial={{ scale: 0.3, opacity: 0.9 }}
                  animate={{ scale: 3.2, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                  className="absolute right-[16%] top-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-8 border-fuchsia-400 pointer-events-none z-20"
                />
              )}
            </AnimatePresence>

            {/* RIGHT SIDE: Animated Boss Entity */}
            <div className="relative z-20 w-[44%] flex items-center justify-center">
              {/* Boss Aura Glow */}
              <div
                className={`absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full blur-3xl transition-colors duration-500 pointer-events-none ${
                  hud.activeSkill
                    ? 'bg-fuchsia-500/45'
                    : isVulnerable
                    ? 'bg-amber-400/35'
                    : isShielded
                    ? 'bg-cyan-400/35'
                    : hud.difficulty === 'easy' && !isPhase2
                    ? 'bg-emerald-500/35'
                    : isPhase2 || hud.difficulty === 'hard'
                    ? 'bg-rose-600/45'
                    : 'bg-purple-600/40'
                }`}
              />

              <motion.div animate={bossControls} className="relative z-10">
                <motion.div
                  animate={
                    isVulnerable
                      ? { rotate: [-6, 6, -6], y: [0, 4, 0] }
                      : { y: [0, -12, 0], rotate: [0, 1.5, -1.5, 0] }
                  }
                  transition={{
                    duration: isVulnerable ? 0.55 : isPhase2 || hud.difficulty === 'hard' ? 1.3 : 2.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative"
                >
                  {/* Shield Hex Dome */}
                  {isShielded && (
                    <div className="absolute -inset-5 rounded-full border-4 border-cyan-300/85 bg-cyan-400/15 shadow-[0_0_45px_rgba(34,211,238,0.55)] animate-pulse pointer-events-none flex items-start justify-center pt-1">
                      <Shield className="w-7 h-7 text-cyan-200" />
                    </div>
                  )}

                  {/* Boss Card Visual */}
                  <div
                    className={`w-44 h-44 sm:w-56 sm:h-56 rounded-[2.5rem] border-4 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden ${bossCardCls}`}
                  >
                    {/* GPU-safe white hit flash overlay */}
                    {bossFlashOn && (
                      <div className="absolute inset-0 bg-white/55 pointer-events-none z-20" />
                    )}

                    <div className="text-7xl sm:text-8xl drop-shadow-[0_8px_20px_rgba(0,0,0,0.8)]">
                      {hud.status === 'victory' ? '💀' : diffCfg.bossEmoji}
                    </div>
                    <div className="mt-2 px-3 py-0.5 rounded-full bg-black/55 border border-white/15 text-[10px] sm:text-[11px] font-black tracking-widest uppercase text-amber-300">
                      {hud.activeSkill && activeSkillMeta
                        ? `${activeSkillMeta.icon} ${hud.activeSkill.nameEn}`
                        : isVulnerable
                        ? '💫 STUNNED • 2X'
                        : isShielded
                        ? '🛡️ SHIELD UP'
                        : isPhase2
                        ? '🔥 ENRAGED'
                        : diffCfg.id.toUpperCase() + ' BOSS'}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Team Ultimate Gauge Bar */}
          <div className="w-full rounded-2xl bg-slate-900/90 border border-amber-400/40 p-3 space-y-1.5 shadow-xl">
            <div className="flex items-center justify-between text-xs font-black">
              <span className="text-amber-300 flex items-center gap-1.5">
                <Zap className="w-4 h-4" />
                TEAM ULTIMATE GAUGE (รวมพลังตอบถูกทั้งห้อง — ล้างคำสาปบอส + ปล่อยวิดีโอท่าไม้ตาย!)
              </span>
              <span className="font-mono text-white shrink-0">
                {hud.teamUltHits} / {hud.teamUltTarget} HITS
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-yellow-300 to-white transition-all duration-200"
                style={{ width: `${ultPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Live Top-5 Damage Heroes */}
        <div className="lg:col-span-3 rounded-3xl bg-slate-900/90 border border-slate-700/80 p-4 space-y-3 shadow-2xl flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-amber-300">
              <Flame className="w-4 h-4 text-rose-400" />
              <span>TOP HEROES</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              ULT x{hud.ultimatesTriggered}
            </span>
          </div>

          {hud.topPlayers.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400 font-bold">
              รอฮีโร่เริ่มโจมตีบอส...
            </div>
          ) : (
            <div className="space-y-2 flex-1">
              {hud.topPlayers.slice(0, 6).map((p, idx) => {
                const preset = getFighterPreset(p.fighterId);
                return (
                  <div
                    key={p.playerId}
                    className={`rounded-2xl p-2 border flex items-center gap-2 ${
                      idx === 0
                        ? 'bg-amber-400/15 border-amber-400/60'
                        : 'bg-slate-950/80 border-slate-800'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-[11px] shrink-0 ${
                        idx === 0
                          ? 'bg-amber-400 text-slate-950'
                          : idx === 1
                          ? 'bg-slate-300 text-slate-950'
                          : idx === 2
                          ? 'bg-orange-400 text-slate-950'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      #{idx + 1}
                    </div>
                    <img
                      src={preset.spriteSrc}
                      alt={preset.name}
                      className="w-8 h-8 object-contain shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-black text-white truncate">{p.name}</div>
                      <div className="text-[10px] text-slate-400 font-bold">
                        {p.correctCount}/{p.totalAnswered} ({p.accuracyPercent}%)
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-mono font-black text-amber-300">
                        {p.totalDamage.toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Victory / Defeat Full Podium Modal */}
      {isFinished && (
        <div className="absolute inset-0 z-40 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="max-w-3xl w-full rounded-3xl bg-slate-900 border-2 border-amber-400/70 p-6 sm:p-8 space-y-6 shadow-2xl my-auto">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/20 border border-amber-300 text-amber-300 text-xs font-black tracking-widest">
                {hud.status === 'victory' ? (
                  <>
                    <Trophy className="w-4 h-4" /> {diffCfg.labelTh} • BOSS DEFEATED!
                  </>
                ) : (
                  <>
                    <Skull className="w-4 h-4" /> {diffCfg.labelTh} • TIME UP!
                  </>
                )}
              </div>
              <h2 className="text-3xl sm:text-5xl font-black italic text-white">
                {hud.status === 'victory' ? '🏆 ปราบบอสสำเร็จ!' : '⏰ หมดเวลา! ลุยใหม่อีกรอบ!'}
              </h2>
              <p className="text-sm text-slate-300 font-bold">
                ฮีโร่ร่วมรบ {hud.playerCount} คน • ปล่อย Team Ultimate ทั้งหมด {hud.ultimatesTriggered} ครั้ง
              </p>
            </div>

            {podium.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {podium.map((hero, idx) => {
                  const preset = getFighterPreset(hero.fighterId);
                  return (
                    <div
                      key={hero.playerId}
                      className={`rounded-2xl p-4 border text-center space-y-2 ${
                        idx === 0
                          ? 'bg-amber-400/15 border-amber-300 shadow-lg shadow-amber-500/20'
                          : 'bg-slate-950 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1 text-sm font-black text-amber-300">
                        {idx === 0 && <Crown className="w-4 h-4" />}
                        <span>{idx === 0 ? '🥇 MVP #1' : idx === 1 ? '🥈 #2' : '🥉 #3'}</span>
                      </div>
                      <img
                        src={preset.spriteSrc}
                        alt={preset.name}
                        className="w-16 h-16 mx-auto object-contain"
                      />
                      <div className="text-base font-black text-white truncate">{hero.name}</div>
                      <div className="text-lg font-mono font-black text-amber-300">
                        {hero.totalDamage.toLocaleString()} DMG
                      </div>
                      <div className="text-xs font-bold text-emerald-300">
                        ถูก {hero.correctCount}/{hero.totalAnswered} ({hero.accuracyPercent}%)
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {rankedAll.length > 3 && (
              <div className="max-h-40 overflow-y-auto rounded-2xl bg-slate-950 border border-slate-800 divide-y divide-slate-800/80">
                {rankedAll.slice(3).map((p, i) => (
                  <div
                    key={p.playerId}
                    className="px-4 py-2 flex items-center justify-between text-xs font-bold"
                  >
                    <span className="text-slate-300">
                      #{i + 4} {p.name}
                    </span>
                    <span className="font-mono text-slate-400">
                      {p.totalDamage.toLocaleString()} DMG • {p.correctCount}/{p.totalAnswered} ({p.accuracyPercent}%)
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={isLoadingRematch}
                onClick={onRematch}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 hover:brightness-110 text-slate-950 font-black text-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isLoadingRematch ? 'กำลังโหลดโจทย์ใหม่...' : '🔥 ลุยบอสรอบใหม่ (Rematch)'}</span>
              </button>
              <button
                type="button"
                onClick={onBackToLobby}
                className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm cursor-pointer"
              >
                กลับหน้า Lobby
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
