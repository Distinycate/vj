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
  isCritical: boolean;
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
  bossCritTick: number;
  bossCastTick: number;
  isLoadingRematch: boolean;
  onRematch: () => void;
  onBackToLobby: () => void;
}

// Staggered JRPG Turn-Based Formation slots (Front Row & Back Row on left side of arena)
const JRPG_PARTY_SLOTS = [
  { left: '6%', bottom: '44%', z: 10 },
  { left: '19%', bottom: '48%', z: 11 },
  { left: '31%', bottom: '42%', z: 12 },
  { left: '4%', bottom: '20%', z: 14 },
  { left: '16%', bottom: '24%', z: 15 },
  { left: '29%', bottom: '18%', z: 16 },
  { left: '10%', bottom: '6%', z: 18 },
  { left: '24%', bottom: '5%', z: 19 },
] as const;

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
  bossCritTick,
  bossCastTick,
  isLoadingRematch,
  onRematch,
  onBackToLobby,
}: BossRaidStageProps) {
  const bossControls = useAnimationControls();
  const arenaShakeControls = useAnimationControls();
  const [bossFlashOn, setBossFlashOn] = useState(false);
  const [critFlashOn, setCritFlashOn] = useState(false);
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
  const cursedIdSet = new Set(hud.activeSkill?.targetPlayerIds ?? []);

  // Boss Hit Recoil + Arena Shake (imperative — zero DOM remount!)
  useEffect(() => {
    if (bossHitTick === 0) return;
    setBossFlashOn(true);
    const t = setTimeout(() => setBossFlashOn(false), 140);
    void bossControls.start({
      x: [0, 22, -12, 8, 0],
      scale: [1, 0.92, 1.05, 1],
      transition: { duration: 0.25, ease: 'easeOut' },
    });
    void arenaShakeControls.start({
      x: [0, -5, 5, -3, 0],
      y: [0, 3, -3, 0],
      transition: { duration: 0.2 },
    });
    return () => clearTimeout(t);
  }, [bossHitTick, bossControls, arenaShakeControls]);

  // Extra Heavy Golden Shake + Flash on Critical Hits!
  useEffect(() => {
    if (bossCritTick === 0) return;
    setCritFlashOn(true);
    const t = setTimeout(() => setCritFlashOn(false), 260);
    void arenaShakeControls.start({
      x: [0, -14, 14, -9, 7, 0],
      y: [0, 8, -8, 5, 0],
      transition: { duration: 0.34 },
    });
    return () => clearTimeout(t);
  }, [bossCritTick, arenaShakeControls]);

  // Boss Multi-Target Skill Cast Lunge + Shockwave!
  useEffect(() => {
    if (bossCastTick === 0) return;
    setCastWaveTick((n) => n + 1);
    void bossControls.start({
      x: [0, -44, -18, 10, 0],
      y: [0, -16, 4, 0],
      scale: [1, 1.18, 1.08, 1],
      transition: { duration: 0.55, ease: 'easeOut' },
    });
    void arenaShakeControls.start({
      x: [0, 12, -12, 8, -6, 0],
      y: [0, -6, 6, -4, 0],
      transition: { duration: 0.42 },
    });
  }, [bossCastTick, bossControls, arenaShakeControls]);

  const rankedAll = hud.allPlayersSummary ?? hud.topPlayers;
  const podium = rankedAll.slice(0, 3);
  const stageSquad = hud.topPlayers.slice(0, 8);
  const activeAttackerIds = new Set(hitFeed.map((h) => h.playerId));

  const diffBadgeCls =
    hud.difficulty === 'easy'
      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
      : hud.difficulty === 'hard'
      ? 'bg-red-600/30 border-red-400 text-red-200'
      : 'bg-amber-500/20 border-amber-400 text-amber-200';

  const bossAuraColor = hud.activeSkill
    ? 'bg-fuchsia-500/45'
    : isVulnerable
    ? 'bg-amber-400/40'
    : isShielded
    ? 'bg-cyan-400/40'
    : hud.difficulty === 'easy' && !isPhase2
    ? 'bg-emerald-500/35'
    : isPhase2 || hud.difficulty === 'hard'
    ? 'bg-rose-600/45'
    : 'bg-purple-600/40';

  return (
    <motion.div
      animate={arenaShakeControls}
      className="relative flex-1 flex flex-col overflow-hidden bg-[#090714] select-none"
    >
      {/* Arena Background */}
      <img
        src="/images/battle/stage-dojo.jpg"
        alt="Boss Raid Arena"
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
          isPhase2 || hud.difficulty === 'hard'
            ? 'opacity-35 saturate-150 hue-rotate-[-20deg]'
            : 'opacity-28'
        }`}
      />
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          hud.activeSkill
            ? 'bg-gradient-to-b from-fuchsia-950/85 via-[#18061f]/75 to-slate-950/95'
            : isPhase2 || hud.difficulty === 'hard'
            ? 'bg-gradient-to-b from-rose-950/85 via-[#130618]/75 to-slate-950/95'
            : 'bg-gradient-to-b from-indigo-950/85 via-[#0b081a]/75 to-slate-950/95'
        }`}
      />

      {/* Golden Critical Hit Full-Stage Flash */}
      {critFlashOn && (
        <div className="absolute inset-0 z-30 bg-amber-300/25 pointer-events-none" />
      )}

      {/* Top Boss HP & Timer HUD */}
      <div className="relative z-20 px-4 sm:px-8 pt-3 pb-1.5 space-y-2 max-w-7xl w-full mx-auto">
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
              {isPhase2 ? '🔥 PHASE 2 • ENRAGED!' : '⚔️ JRPG BOSS RAID'}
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

        {/* Active Status Strip: Multi-Target Boss Skill / Shield / Vulnerable */}
        <div className="min-h-[38px] flex flex-col gap-1.5">
          {hud.activeSkill && activeSkillMeta && (
            <div className="w-full rounded-xl bg-fuchsia-950/95 border-2 border-fuchsia-400 px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 shadow-[0_0_30px_rgba(217,70,239,0.5)] animate-pulse">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-black text-fuchsia-100">
                <span className="text-lg">{activeSkillMeta.icon}</span>
                <span>
                  BOSS SKILL: {hud.activeSkill.nameEn} — {hud.activeSkill.nameTh}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-fuchsia-500/35 border border-fuchsia-300 text-[11px] text-amber-200">
                  🎯 โดน {hud.activeSkill.targetPlayerNames.length} คน:{' '}
                  {hud.activeSkill.targetPlayerNames.slice(0, 4).join(', ')}
                  {hud.activeSkill.targetPlayerNames.length > 4
                    ? ` +${hud.activeSkill.targetPlayerNames.length - 4}`
                    : ''}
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
                  <span>🛡️ BOSS SHIELD! รุมตอบทำลายเกราะ (ล้างสกิลบอส + รับดาเมจ x2!)</span>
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

      {/* Main JRPG Turn-Based Battle Arena + Top Heroes Sidebar */}
      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 pb-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left/Center: Colossal JRPG Turn-Based Stage + Team Ultimate Gauge */}
        <div className="lg:col-span-9 flex flex-col justify-between gap-3">
          <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] rounded-3xl border border-white/15 bg-slate-950/50 overflow-hidden shadow-2xl">
            {/* Perspective RPG Floor Grid */}
            <div
              className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 100%, rgba(139,92,246,0.28) 0%, rgba(9,7,20,0.92) 75%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-32 border-t border-white/10 bg-gradient-to-t from-black/75 via-purple-950/20 to-transparent pointer-events-none" />

            {/* JRPG STAGGERED HERO PARTY FORMATION (LEFT SIDE) */}
            {stageSquad.length === 0 ? (
              <div className="absolute left-12 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                รอฮีโร่เข้าสู่สนามรบ...
              </div>
            ) : (
              stageSquad.map((hero, idx) => {
                const preset = getFighterPreset(hero.fighterId);
                const slot = JRPG_PARTY_SLOTS[idx % JRPG_PARTY_SLOTS.length];
                const isCharging = activeAttackerIds.has(hero.playerId);
                const isCursed = cursedIdSet.has(hero.playerId);
                return (
                  <motion.div
                    key={hero.playerId}
                    animate={{
                      y: isCursed ? [0, -6, 4, -4, 0] : [0, -6, 0],
                      x: isCursed ? [0, -4, 4, -2, 0] : 0,
                      opacity: isCharging ? 0.25 : 1,
                      scale: isCharging ? 0.9 : 1,
                    }}
                    transition={{
                      y: {
                        duration: isCursed ? 0.35 : 1.9 + (idx % 3) * 0.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      x: isCursed
                        ? { duration: 0.3, repeat: Infinity }
                        : { duration: 0.2 },
                      opacity: { duration: 0.14 },
                    }}
                    style={{ left: slot.left, bottom: slot.bottom, zIndex: slot.z }}
                    className="absolute flex flex-col items-center pointer-events-none"
                  >
                    {/* Dark Curse Pillar on Cursed Hero! */}
                    {isCursed && (
                      <div className="absolute -inset-x-2 -top-24 bottom-0 bg-gradient-to-b from-fuchsia-500/0 via-fuchsia-500/35 to-purple-600/55 blur-[2px] rounded-full animate-pulse" />
                    )}

                    {/* Hero Sprite */}
                    <img
                      src={preset.spriteSrc}
                      alt={preset.name}
                      className="w-18 h-18 sm:w-24 sm:h-24 object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.9)] relative z-10"
                    />

                    {/* RPG Ground Shadow + Turn Ring */}
                    <div
                      className={`w-16 h-4 -mt-3 rounded-full border transition-colors ${
                        isCursed
                          ? 'bg-fuchsia-500/45 border-fuchsia-300 shadow-[0_0_16px_rgba(217,70,239,0.8)]'
                          : 'bg-black/65 border-sky-400/35'
                      }`}
                    />

                    {/* Name & Damage Plate */}
                    <div className="mt-1 px-2 py-0.5 rounded-full bg-slate-950/95 border border-white/20 text-[10px] font-black text-white max-w-[100px] truncate shadow">
                      {isCursed && activeSkillMeta ? `${activeSkillMeta.icon} ` : ''}
                      {hero.name}
                    </div>
                  </motion.div>
                );
              })
            )}

            {/* BOSS MULTI-TARGET DARK ENERGY BEAM SWEEP (when casting Boss Skill!) */}
            <AnimatePresence>
              {castWaveTick > 0 && hud.activeSkill && (
                <motion.div
                  key={`boss-beam-${castWaveTick}`}
                  initial={{ scaleX: 0, opacity: 0.95 }}
                  animate={{ scaleX: [0, 1.15, 1], opacity: [0.95, 0.9, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: 'easeOut' }}
                  style={{ transformOrigin: 'right center' }}
                  className="absolute right-[26%] left-[4%] top-[34%] h-28 z-25 pointer-events-none rounded-l-full bg-gradient-to-l from-fuchsia-400 via-purple-600/80 to-transparent blur-[2px]"
                />
              )}
            </AnimatePresence>

            {/* CHARGING HERO TURN-BASED DASH ATTACKS + AFTERIMAGES */}
            <AnimatePresence>
              {hitFeed.map((hit) => {
                const preset = getFighterPreset(hit.fighterId);
                const topPct = 18 + (hit.laneIndex % 4) * 16;
                return (
                  <motion.div
                    key={`charge-${hit.id}`}
                    initial={{ left: '14%', top: `${topPct}%`, scale: 0.9, opacity: 0.95 }}
                    animate={{
                      left: ['14%', '56%', '50%', '18%'],
                      top: [
                        `${topPct}%`,
                        `${Math.max(10, topPct - 12)}%`,
                        `${topPct}%`,
                        `${topPct}%`,
                      ],
                      scale: hit.isCritical ? [1, 1.5, 1.25, 0.85] : [0.95, 1.32, 1.12, 0.85],
                      opacity: [0.95, 1, 1, 0],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.72, times: [0, 0.4, 0.66, 1], ease: 'easeOut' }}
                    className="absolute z-30 pointer-events-none flex flex-col items-center"
                  >
                    {/* Glowing Dash Trail + Speed Afterimage */}
                    <div
                      className="absolute -left-16 top-1/2 -translate-y-1/2 w-24 h-4 rounded-full blur-sm opacity-85"
                      style={{
                        background: hit.isCritical
                          ? 'linear-gradient(90deg, transparent, #facc15, #ffffff)'
                          : `linear-gradient(90deg, transparent, ${preset.glowHex})`,
                      }}
                    />
                    <img
                      src={preset.spriteSrc}
                      alt={preset.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_0_20px_rgba(251,191,36,0.85)]"
                    />
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black shadow-lg whitespace-nowrap ${
                        hit.isCritical
                          ? 'bg-amber-300 text-slate-950 ring-2 ring-white'
                          : 'text-slate-950'
                      }`}
                      style={hit.isCritical ? undefined : { backgroundColor: preset.glowHex }}
                    >
                      {hit.isCritical ? `💥 CRIT! ${hit.playerName}` : `⚔️ ${hit.playerName}`}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* ANIME CROSS-SLASH VFX + EXPLOSION RINGS + DAMAGE POPUPS ON BOSS */}
            <AnimatePresence>
              {hitFeed.map((hit) => {
                const preset = getFighterPreset(hit.fighterId);
                const slashColor = hit.isCritical
                  ? '#facc15'
                  : hit.isShieldBreak
                  ? '#22d3ee'
                  : preset.glowHex;
                return (
                  <motion.div
                    key={`dmg-${hit.id}`}
                    initial={{ opacity: 0, scale: 0.4, y: 12 }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      scale: hit.isCritical ? [0.6, 1.45, 1.2, 1] : [0.6, 1.18, 1.05, 0.92],
                      y: -62,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    style={{ left: `${hit.xPercent}%`, top: `${hit.yPercent}%` }}
                    className="absolute z-40 -translate-x-1/2 pointer-events-none flex flex-col items-center"
                  >
                    {/* Anime X-Slash Energy Cross + Shockwave Ring */}
                    <div className="relative w-20 h-20 -mb-10 flex items-center justify-center">
                      <div
                        className="absolute w-16 h-16 rounded-full border-4 opacity-90"
                        style={{ borderColor: slashColor }}
                      />
                      <div
                        className="absolute w-24 h-1.5 rounded-full rotate-45 shadow-[0_0_16px_white]"
                        style={{ backgroundColor: slashColor }}
                      />
                      <div
                        className="absolute w-24 h-1.5 rounded-full -rotate-45 shadow-[0_0_16px_white]"
                        style={{ backgroundColor: '#ffffff' }}
                      />
                    </div>

                    <div
                      className={`px-3.5 py-1 rounded-full font-black shadow-2xl border-2 whitespace-nowrap ${
                        hit.isTeamUltimate
                          ? 'bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 text-slate-950 border-white text-base sm:text-lg'
                          : hit.isCritical
                          ? 'bg-amber-400 text-slate-950 border-white text-base sm:text-lg'
                          : hit.isShieldBreak
                          ? 'bg-cyan-400 text-slate-950 border-white text-sm sm:text-base'
                          : 'bg-slate-950/95 text-amber-300 border-amber-400/70 text-sm sm:text-base'
                      }`}
                    >
                      {hit.isTeamUltimate
                        ? hit.isCritical
                          ? `⚡💥 SUPER CRIT ULTIMATE!! -${hit.damage}`
                          : `⚡ TEAM ULTIMATE! -${hit.damage}`
                        : hit.isCritical
                        ? `💥 CRIT!! -${hit.damage} • ${hit.playerName}`
                        : hit.isShieldBreak
                        ? `💥 SHIELD BREAK! -${hit.damage}`
                        : `-${hit.damage} • ${hit.playerName}`}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* COLOSSAL ANIME BOSS ENTITY (RIGHT SIDE) */}
            <div className="absolute right-[4%] sm:right-[7%] bottom-[10%] w-[48%] sm:w-[44%] h-[82%] z-20 flex flex-col items-center justify-end pointer-events-none">
              {/* Rotating Arcane Magic Circle Under Boss */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: isPhase2 ? 6 : 14, repeat: Infinity, ease: 'linear' }}
                className={`absolute bottom-1 w-56 h-16 sm:w-72 sm:h-20 rounded-full border-2 border-dashed ${
                  hud.activeSkill
                    ? 'border-fuchsia-400 bg-fuchsia-500/25 shadow-[0_0_40px_rgba(217,70,239,0.65)]'
                    : isPhase2 || hud.difficulty === 'hard'
                    ? 'border-rose-400/80 bg-rose-600/20'
                    : hud.difficulty === 'easy'
                    ? 'border-emerald-400/80 bg-emerald-500/15'
                    : 'border-purple-400/80 bg-purple-600/20'
                }`}
              />

              {/* Huge Boss Aura Glow */}
              <div
                className={`absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl transition-colors duration-500 ${bossAuraColor}`}
              />

              {/* Expanding Cast Shockwave Ring */}
              <AnimatePresence>
                {castWaveTick > 0 && hud.activeSkill && (
                  <motion.div
                    key={`wave-${castWaveTick}`}
                    initial={{ scale: 0.35, opacity: 0.95 }}
                    animate={{ scale: 2.8, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.95, ease: 'easeOut' }}
                    className="absolute w-52 h-52 rounded-full border-8 border-fuchsia-400"
                  />
                )}
              </AnimatePresence>

              {/* Animated Real Anime Boss Sprite */}
              <motion.div animate={bossControls} className="relative z-10 flex flex-col items-center">
                <motion.div
                  animate={
                    hud.status === 'victory'
                      ? { y: 30, opacity: 0.25, scale: 0.85, rotate: 12 }
                      : isVulnerable
                      ? { rotate: [-6, 6, -6], y: [0, 6, 0] }
                      : { y: [0, -14, 0], rotate: [0, 1.5, -1.5, 0] }
                  }
                  transition={
                    hud.status === 'victory'
                      ? { duration: 0.8 }
                      : {
                          duration: isVulnerable
                            ? 0.55
                            : isPhase2 || hud.difficulty === 'hard'
                            ? 1.35
                            : 2.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  className="relative"
                >
                  {/* Shield Hex Barrier Dome */}
                  {isShielded && (
                    <div className="absolute -inset-4 rounded-full border-4 border-cyan-300/90 bg-cyan-400/15 shadow-[0_0_50px_rgba(34,211,238,0.6)] animate-pulse flex items-start justify-center pt-2 z-20">
                      <Shield className="w-8 h-8 text-cyan-200" />
                    </div>
                  )}

                  {/* Real Transparent Anime Dragon Boss Image */}
                  <img
                    src={diffCfg.bossSpriteSrc}
                    alt={hud.bossName}
                    className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.92)]"
                  />

                  {/* GPU-safe White Hit-Flash Overlay */}
                  {bossFlashOn && (
                    <div className="absolute inset-6 rounded-full bg-white/50 blur-xl pointer-events-none z-20" />
                  )}
                </motion.div>

                {/* Boss State Tag */}
                <div className="-mt-2 px-3.5 py-1 rounded-full bg-slate-950/90 border border-white/20 text-[11px] font-black tracking-widest uppercase text-amber-300 shadow-lg">
                  {hud.activeSkill && activeSkillMeta
                    ? `${activeSkillMeta.icon} ${hud.activeSkill.nameEn}`
                    : isVulnerable
                    ? '💫 STUNNED • 2X DMG'
                    : isShielded
                    ? '🛡️ SHIELD ACTIVE'
                    : isPhase2
                    ? '🔥 ENRAGED BOSS'
                    : hud.bossName}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Team Ultimate Gauge Bar */}
          <div className="w-full rounded-2xl bg-slate-900/90 border border-amber-400/40 p-3 space-y-1.5 shadow-xl">
            <div className="flex items-center justify-between text-xs font-black gap-2">
              <span className="text-amber-300 flex items-center gap-1.5">
                <Zap className="w-4 h-4 shrink-0" />
                <span>
                  TEAM ULTIMATE GAUGE (โอกาสคริติคอล{' '}
                  {hud.bossPhase === 2 || hud.timeRemainingMs <= 60_000 ? '65% 🔥' : '40%'} ล้างสกิลบอส + ระเบิดเลือดยักษ์!)
                </span>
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

        {/* Right: Live Top Damage Heroes */}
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
        <div className="absolute inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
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
    </motion.div>
  );
}
