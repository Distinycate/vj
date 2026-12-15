'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { Flame, Shield, Zap } from 'lucide-react';
import { getFighterPreset, type FighterId } from '@/lib/battle/battleTypes';
import type { BossPhase, BossRaidHudSnapshot } from '@/lib/arcade/arcadeTypes';
import {
  BOSS_DISRUPTION_META,
  getBossDifficultyConfig,
} from '@/lib/arcade/bossRaidEngine';
import {
  GRAPHICS_PROFILES,
  type BossRaidPresentationSettings,
} from '@/lib/arcade/bossRaidSettings';
import BossRaidVfxCanvas, {
  type BossRaidVfxCanvasHandle,
} from '@/components/arcade/BossRaidVfxCanvas';
import BossRaidHpBar from '@/components/arcade/BossRaidHpBar';
import BossRaidCinematics, {
  type ActiveTeamUltCinematic,
} from '@/components/arcade/BossRaidCinematics';

export type BossAnimState =
  | 'spawn'
  | 'idle'
  | 'charging'
  | 'attacking'
  | 'hit'
  | 'critical'
  | 'stagger'
  | 'phase_transition'
  | 'enraged'
  | 'defeated';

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

export interface BossRaidMissFeedItem {
  id: number;
  playerId: string;
  playerName: string;
}

interface BossRaidStageProps {
  hud: BossRaidHudSnapshot;
  settings: BossRaidPresentationSettings;
  hitFeed: BossRaidHitFeedItem[];
  missFeed: BossRaidMissFeedItem[];
  bossHitTick: number;
  bossCritTick: number;
  bossCastTick: number;
  phaseBanner: BossPhase | null;
  teamUltCinematic: ActiveTeamUltCinematic | null;
  isLoadingRematch: boolean;
  onRematch: () => void;
  onBackToLobby: () => void;
}

// Non-overlapping staggered JRPG Battle Formation slots (scales cleanly 1..10 visible heroes)
const FORMATION_SLOTS = [
  { left: '6%', bottom: '49%', z: 10 },
  { left: '19%', bottom: '53%', z: 11 },
  { left: '31%', bottom: '47%', z: 12 },
  { left: '4%', bottom: '30%', z: 14 },
  { left: '17%', bottom: '33%', z: 15 },
  { left: '30%', bottom: '28%', z: 16 },
  { left: '8%', bottom: '12%', z: 18 },
  { left: '21%', bottom: '15%', z: 19 },
  { left: '33%', bottom: '10%', z: 20 },
  { left: '13%', bottom: '4%', z: 21 },
] as const;

const CLASS_ROLE_LABEL: Record<FighterId, { role: string; kind: 'melee' | 'ranged' | 'magic' }> = {
  ninja: { role: 'ASSASSIN', kind: 'melee' },
  brawler: { role: 'FIGHTER', kind: 'melee' },
  striker: { role: 'RANGER', kind: 'ranged' },
  knight: { role: 'MAGE', kind: 'magic' },
};

export default function BossRaidStage({
  hud,
  settings,
  hitFeed,
  missFeed,
  bossHitTick,
  bossCritTick,
  bossCastTick,
  phaseBanner,
  teamUltCinematic,
  isLoadingRematch,
  onRematch,
  onBackToLobby,
}: BossRaidStageProps) {
  const bossControls = useAnimationControls();
  const arenaShakeControls = useAnimationControls();
  const vfxCanvasRef = useRef<BossRaidVfxCanvasHandle | null>(null);

  const [bossFlashOn, setBossFlashOn] = useState(false);
  const [critFlashOn, setCritFlashOn] = useState(false);
  const [castWaveTick, setCastWaveTick] = useState(0);
  const [spawnIntroDone, setSpawnIntroDone] = useState(false);

  const diffCfg = getBossDifficultyConfig(hud.difficulty);
  const profile = GRAPHICS_PROFILES[settings.graphics];
  const allowMotion = !settings.reducedMotion;
  const allowShake = settings.screenShake && allowMotion;

  const isShielded = hud.shieldHp > 0;
  const isVulnerable = hud.vulnerableRemainingMs > 0;
  const isUrgent15 = hud.status === 'playing' && hud.timeRemainingMs <= 15_000;
  const isFinal5 = hud.status === 'playing' && hud.timeRemainingMs <= 5_000;
  const ultPct = Math.max(
    0,
    Math.min(100, (hud.teamUltHits / Math.max(1, hud.teamUltTarget)) * 100),
  );
  const isUltNearFull = ultPct >= 80;

  // Derived Boss Animation State Machine
  const bossAnimState: BossAnimState =
    hud.status === 'victory'
      ? 'defeated'
      : phaseBanner !== null
      ? 'phase_transition'
      : hud.pendingSkill !== null
      ? 'charging'
      : hud.activeSkill !== null
      ? 'attacking'
      : isVulnerable
      ? 'stagger'
      : critFlashOn
      ? 'critical'
      : bossFlashOn
      ? 'hit'
      : !spawnIntroDone
      ? 'spawn'
      : hud.bossPhase >= 2
      ? 'enraged'
      : 'idle';

  // Spawn entrance animation once on battle start
  useEffect(() => {
    const id = setTimeout(() => setSpawnIntroDone(true), 850);
    return () => clearTimeout(id);
  }, []);

  const latestHitRef = useRef<BossRaidHitFeedItem | null>(null);
  const activeSkillTypeRef = useRef(hud.activeSkill?.type ?? null);
  const allowMotionRef = useRef(allowMotion);
  const allowShakeRef = useRef(allowShake);

  useEffect(() => {
    latestHitRef.current = hitFeed[hitFeed.length - 1] ?? null;
    activeSkillTypeRef.current = hud.activeSkill?.type ?? null;
    allowMotionRef.current = allowMotion;
    allowShakeRef.current = allowShake;
  }, [hitFeed, hud.activeSkill, allowMotion, allowShake]);

  // Boss Hit Recoil + Canvas Burst + Micro Screen Shake
  useEffect(() => {
    if (bossHitTick === 0) return;
    setBossFlashOn(true);
    const t = setTimeout(() => setBossFlashOn(false), 130);
    const latest = latestHitRef.current;
    const burstColor = latest ? getFighterPreset(latest.fighterId).glowHex : '#22D3EE';
    vfxCanvasRef.current?.spawnHitBurst(0.74, 0.44, burstColor, Boolean(latest?.isCritical));

    if (allowMotionRef.current) {
      void bossControls.start({
        x: [0, 22, -10, 6, 0],
        scale: [1, 0.93, 1.04, 1],
        transition: { duration: 0.24, ease: 'easeOut' },
      });
    }
    if (allowShakeRef.current) {
      void arenaShakeControls.start({
        x: [0, -4, 4, -2, 0],
        y: [0, 2, -2, 0],
        transition: { duration: 0.18 },
      });
    }
    return () => clearTimeout(t);
  }, [bossHitTick, bossControls, arenaShakeControls]);

  // Heavy Golden Critical Hit Shake + Flash
  useEffect(() => {
    if (bossCritTick === 0) return;
    setCritFlashOn(true);
    const t = setTimeout(() => setCritFlashOn(false), 240);
    if (allowShakeRef.current) {
      void arenaShakeControls.start({
        x: [0, -13, 13, -8, 6, 0],
        y: [0, 7, -7, 4, 0],
        transition: { duration: 0.34 },
      });
    }
    return () => clearTimeout(t);
  }, [bossCritTick, arenaShakeControls]);

  // Boss Skill Cast Lunge + Multi-Target Shockwave
  useEffect(() => {
    if (bossCastTick === 0) return;
    setCastWaveTick((n) => n + 1);
    const st = activeSkillTypeRef.current;
    const skillHex = st ? BOSS_DISRUPTION_META[st].accentHex : '#A855F7';
    vfxCanvasRef.current?.spawnBossCastWave(skillHex);

    if (allowMotionRef.current) {
      void bossControls.start({
        x: [0, -46, -16, 10, 0],
        y: [0, -16, 4, 0],
        scale: [1, 1.16, 1.06, 1],
        transition: { duration: 0.52, ease: 'easeOut' },
      });
    }
    if (allowShakeRef.current) {
      void arenaShakeControls.start({
        x: [0, 11, -11, 7, -5, 0],
        y: [0, -5, 5, -3, 0],
        transition: { duration: 0.4 },
      });
    }
  }, [bossCastTick, bossControls, arenaShakeControls]);

  // Trigger Canvas Energy Convergence on Team Ultimate & Dissolve on Victory
  useEffect(() => {
    if (teamUltCinematic) {
      vfxCanvasRef.current?.spawnUltimateConvergence(teamUltCinematic.isCritical);
    }
  }, [teamUltCinematic]);

  useEffect(() => {
    if (hud.status === 'victory') {
      vfxCanvasRef.current?.spawnVictoryDissolve();
    }
  }, [hud.status]);

  const stageSquad = hud.topPlayers.slice(0, 10);
  const activeAttackerIds = new Set(hitFeed.map((h) => h.playerId));
  const missPlayerMap = new Map(missFeed.map((m) => [m.playerId, m]));
  const cursedIdSet = new Set(hud.activeSkill?.targetPlayerIds ?? []);
  const cappedHits = hitFeed.slice(-profile.maxConcurrentDamageNumbers);

  // Dynamic Phase Sky Gradient
  const skyGradient =
    hud.status === 'victory'
      ? 'from-[#2A1E05] via-[#120D1F] to-[#070914]'
      : hud.bossPhase === 3
      ? 'from-[#1D062E] via-[#2B0619] to-[#070914]'
      : hud.bossPhase === 2
      ? 'from-[#2A0716] via-[#160B2E] to-[#070914]'
      : 'from-[#160B2E] via-[#0D0A22] to-[#070914]';

  const bossAuraColor =
    hud.pendingSkill !== null
      ? 'bg-[#FF3158]/50'
      : hud.activeSkill !== null
      ? 'bg-[#A855F7]/50'
      : isVulnerable
      ? 'bg-[#FFD166]/40'
      : isShielded
      ? 'bg-[#22D3EE]/40'
      : hud.bossPhase === 3
      ? 'bg-[#22D3EE]/40'
      : hud.bossPhase === 2
      ? 'bg-[#FF3158]/45'
      : 'bg-[#A855F7]/40';

  const heroSizeCls =
    stageSquad.length > 6
      ? 'w-14 h-14 sm:w-20 sm:h-20'
      : 'w-16 h-16 sm:w-24 sm:h-24';

  return (
    <motion.div
      animate={arenaShakeControls}
      className={`relative flex-1 flex flex-col overflow-hidden bg-gradient-to-b ${skyGradient} select-none transition-colors duration-700`}
    >
      {/* ── PARALLAX LAYER 1: DARK FANTASY GOTHIC OBSIDIAN CITADEL SILHOUETTE ── */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 top-0 w-full h-[78%] opacity-45 pointer-events-none z-0"
      >
        <defs>
          <radialGradient id="abyssMoon" cx="72%" cy="22%" r="36%">
            <stop
              offset="0%"
              stopColor={
                hud.bossPhase === 3 ? '#22D3EE' : hud.bossPhase === 2 ? '#FF3158' : '#A855F7'
              }
              stopOpacity="0.5"
            />
            <stop offset="100%" stopColor="#070914" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="520" fill="url(#abyssMoon)" />
        {/* Distant jagged obsidian citadel spires */}
        <path
          d="M0 520 L0 330 L70 250 L110 310 L170 165 L215 290 L290 240 L345 330 L440 280 L500 185 L555 295 L660 330 L760 220 L820 110 L875 235 L960 155 L1035 280 L1140 120 L1210 265 L1295 190 L1365 290 L1440 230 L1440 520 Z"
          fill="#070914"
        />
        {/* Glowing Phase 3 / Phase 2 Sky Lightning Rift */}
        {hud.bossPhase >= 2 && (
          <path
            d="M920 0 L890 85 L930 120 L875 215 L910 230 L850 340"
            stroke={hud.bossPhase === 3 ? '#22D3EE' : '#FF3158'}
            strokeWidth={hud.bossPhase === 3 ? '3.5' : '2'}
            fill="none"
            opacity="0.6"
          />
        )}
      </svg>

      {/* ── PARALLAX LAYER 1.5: VOLUMETRIC CINEMATIC RIM LIGHT BEAMS ── */}
      {profile.enableParallaxFog && (
        <div
          className="absolute inset-0 pointer-events-none z-5 opacity-35"
          style={{
            background:
              hud.bossPhase === 3
                ? 'conic-gradient(from 195deg at 75% -10%, transparent 0deg, rgba(34,211,238,0.28) 18deg, transparent 36deg, rgba(168,85,247,0.25) 58deg, transparent 78deg)'
                : hud.bossPhase === 2
                ? 'conic-gradient(from 195deg at 75% -10%, transparent 0deg, rgba(255,49,88,0.3) 20deg, transparent 42deg, rgba(255,209,102,0.22) 60deg, transparent 80deg)'
                : 'conic-gradient(from 195deg at 75% -10%, transparent 0deg, rgba(168,85,247,0.3) 20deg, transparent 40deg, rgba(34,211,238,0.18) 62deg, transparent 82deg)',
          }}
        />
      )}

      {/* ── PARALLAX LAYER 2: DRIFTING ATMOSPHERIC VOLUMETRIC FOG ── */}
      {profile.enableParallaxFog && allowMotion && (
        <motion.div
          animate={{ x: ['-4%', '4%', '-4%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-[-10%] bottom-[16%] h-48 pointer-events-none z-5 opacity-45"
          style={{
            background:
              hud.bossPhase === 2
                ? 'radial-gradient(ellipse at 50% 50%, rgba(255,49,88,0.28), transparent 70%)'
                : hud.bossPhase === 3
                ? 'radial-gradient(ellipse at 50% 50%, rgba(34,211,238,0.25), transparent 70%)'
                : 'radial-gradient(ellipse at 50% 50%, rgba(168,85,247,0.3), transparent 70%)',
          }}
        />
      )}

      {/* ── FINAL-15s / FINAL-5s TENSION EDGE VIGNETTE ── */}
      {isUrgent15 && (
        <div
          className={`absolute inset-0 pointer-events-none z-35 transition-opacity ${
            isFinal5
              ? 'shadow-[inset_0_0_120px_rgba(255,49,88,0.75)] animate-pulse'
              : 'shadow-[inset_0_0_85px_rgba(255,49,88,0.45)]'
          }`}
        />
      )}

      {/* Golden Critical Hit Full-Arena Flash */}
      {critFlashOn && allowMotion && (
        <div className="absolute inset-0 z-35 bg-[#FFD166]/20 pointer-events-none" />
      )}

      {/* ── TOP RPG BOSS HEALTH BAR & TIMER ── */}
      <BossRaidHpBar hud={hud} bossHitTick={bossHitTick} />

      {/* ── MAIN BATTLE ARENA + DYNAMIC LEADERBOARD ── */}
      <div className="relative z-20 flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-7 pb-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch min-h-0">
        {/* LEFT/CENTER (9 cols): CINEMATIC BATTLEGROUND + TEAM ULTIMATE GAUGE */}
        <div className="lg:col-span-9 flex flex-col justify-between gap-2.5 min-h-0">
          <div className="relative flex-1 min-h-[360px] sm:min-h-[430px] rounded-3xl border border-[#A855F7]/25 bg-[#070914]/55 overflow-hidden shadow-[0_0_50px_rgba(7,9,20,0.9)]">
            {/* Perspective Stone Battle Floor + Energy Fissure Cracks */}
            <div
              className="absolute inset-x-0 bottom-0 h-[52%] pointer-events-none z-0"
              style={{
                background:
                  hud.bossPhase === 3
                    ? 'radial-gradient(ellipse at 65% 85%, rgba(34,211,238,0.22) 0%, rgba(22,11,46,0.92) 55%, rgba(7,9,20,0.98) 100%)'
                    : hud.bossPhase === 2
                    ? 'radial-gradient(ellipse at 65% 85%, rgba(255,49,88,0.25) 0%, rgba(22,11,46,0.92) 55%, rgba(7,9,20,0.98) 100%)'
                    : 'radial-gradient(ellipse at 65% 85%, rgba(168,85,247,0.26) 0%, rgba(15,10,34,0.92) 55%, rgba(7,9,20,0.98) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-[52%] h-[1px] bg-gradient-to-r from-transparent via-[#A855F7]/50 to-transparent pointer-events-none z-0" />

            {/* Glowing Floor Energy Cracks in Phase 2 & Phase 3 */}
            {hud.bossPhase >= 2 && (
              <svg
                viewBox="0 0 1000 260"
                preserveAspectRatio="none"
                className="absolute inset-x-0 bottom-0 w-full h-[46%] pointer-events-none z-5 opacity-65"
              >
                <path
                  d="M520 260 L580 185 L655 195 L730 130 L820 145 L910 80"
                  stroke={hud.bossPhase === 3 ? '#22D3EE' : '#FF3158'}
                  strokeWidth="3"
                  fill="none"
                />
                <path
                  d="M280 260 L340 205 L430 220 L510 155"
                  stroke={hud.bossPhase === 3 ? '#A855F7' : '#FFD166'}
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            )}

            {/* 60 FPS OBJECT-POOLED PARTICLE & VFX CANVAS */}
            <BossRaidVfxCanvas
              ref={vfxCanvasRef}
              phase={hud.bossPhase}
              status={hud.status}
              settings={settings}
            />

            {/* ── LEFT SIDE: AUTO-SCALING JRPG HERO BATTLE FORMATION ── */}
            {stageSquad.length === 0 ? (
              <div className="absolute left-12 top-1/2 -translate-y-1/2 z-10 text-sm font-bold text-slate-400">
                รอฮีโร่เข้าสู่สนามรบ...
              </div>
            ) : (
              stageSquad.map((hero, idx) => {
                const preset = getFighterPreset(hero.fighterId);
                const role = CLASS_ROLE_LABEL[hero.fighterId];
                const slot = FORMATION_SLOTS[idx % FORMATION_SLOTS.length];
                const isChargingMelee =
                  activeAttackerIds.has(hero.playerId) && role.kind === 'melee';
                const isCastingRanged =
                  activeAttackerIds.has(hero.playerId) && role.kind !== 'melee';
                const isCursed = cursedIdSet.has(hero.playerId);
                const missItem = missPlayerMap.get(hero.playerId);

                return (
                  <motion.div
                    key={hero.playerId}
                    animate={
                      hud.status === 'victory' && allowMotion
                        ? { y: [0, -16, 0], scale: 1.05 }
                        : isCursed && allowMotion
                        ? { y: [0, -5, 4, 0], x: [0, -4, 4, 0] }
                        : isCastingRanged && allowMotion
                        ? { x: [0, 14, 0], scale: [1, 1.12, 1] }
                        : allowMotion
                        ? {
                            y: [0, -5, 0],
                            opacity: isChargingMelee ? 0.2 : 1,
                            scale: isChargingMelee ? 0.9 : 1,
                          }
                        : { opacity: isChargingMelee ? 0.25 : 1 }
                    }
                    transition={{
                      y: {
                        duration:
                          hud.status === 'victory'
                            ? 0.75
                            : isCursed
                            ? 0.35
                            : 1.9 + (idx % 3) * 0.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      x: { duration: 0.28 },
                      opacity: { duration: 0.14 },
                    }}
                    style={{ left: slot.left, bottom: slot.bottom, zIndex: slot.z }}
                    className="absolute flex flex-col items-center pointer-events-none"
                  >
                    {/* Soft Non-Shaming Miss Indicator */}
                    {missItem && (
                      <motion.div
                        key={`miss-${missItem.id}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: [0, 0.9, 0], y: -26 }}
                        transition={{ duration: 0.85 }}
                        className="absolute -top-6 px-2 py-0.5 rounded-full bg-slate-900/90 border border-slate-600 text-[10px] font-black text-slate-400 tracking-wider"
                      >
                        MISS
                      </motion.div>
                    )}

                    {/* Boss Curse Energy Pillar on Cursed Hero */}
                    {isCursed && (
                      <div className="absolute -inset-x-2 -top-24 bottom-0 bg-gradient-to-b from-transparent via-[#A855F7]/35 to-[#FF3158]/50 blur-[2px] rounded-full animate-pulse" />
                    )}

                    {/* Mage / Ranger Cast Glow Circle */}
                    {isCastingRanged && (
                      <div
                        className="absolute inset-0 rounded-full blur-md opacity-70"
                        style={{ backgroundColor: preset.glowHex }}
                      />
                    )}

                    {/* Hero Sprite */}
                    <img
                      src={preset.spriteSrc}
                      alt={preset.name}
                      className={`${heroSizeCls} object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.92)] relative z-10`}
                    />

                    {/* Ground Shadow & Class Aura Ring */}
                    <div
                      className="w-16 h-4 -mt-3 rounded-full border-2 transition-colors"
                      style={{
                        backgroundColor: isCursed ? 'rgba(255,49,88,0.35)' : 'rgba(7,9,20,0.75)',
                        borderColor: isCursed ? '#FF3158' : `${preset.glowHex}99`,
                        boxShadow: profile.enableMagicCircles
                          ? `0 0 14px ${isCursed ? '#FF3158' : preset.glowHex}66`
                          : undefined,
                      }}
                    />

                    {/* High-Contrast Projector Nameplate (compact so it never obscures combat) */}
                    <div className="mt-0.5 px-2 py-0.5 rounded-md bg-[#070914]/92 border border-white/15 text-[10px] sm:text-[11px] font-black text-[#F8FAFC] max-w-[104px] truncate shadow">
                      {hero.name}
                    </div>
                  </motion.div>
                );
              })
            )}

            {/* ── CLASS-SPECIFIC HERO ATTACK ANIMATIONS (MELEE DASH / RANGER BEAM / MAGE ARCANE BLAST) ── */}
            <AnimatePresence>
              {cappedHits.map((hit) => {
                const preset = getFighterPreset(hit.fighterId);
                const role = CLASS_ROLE_LABEL[hit.fighterId];
                const topPct = 18 + (hit.laneIndex % 4) * 16;

                if (role.kind === 'ranged') {
                  // RANGER (Cyber Striker): Spinning Cyan Target Lock Reticle + High-Velocity Energy Bolt!
                  return (
                    <div key={`ranger-${hit.id}`} className="pointer-events-none">
                      <motion.div
                        initial={{ left: '22%', top: `${topPct + 6}%`, scaleX: 0.25, opacity: 1 }}
                        animate={{
                          left: ['22%', '62%'],
                          scaleX: [0.35, 1.45, 0.7],
                          opacity: [1, 1, 0],
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.36, ease: 'easeOut' }}
                        style={{ transformOrigin: 'left center' }}
                        className="absolute z-30 flex items-center"
                      >
                        <div
                          className="w-40 sm:w-56 h-3 rounded-full shadow-[0_0_24px_#22D3EE]"
                          style={{
                            background: hit.isCritical
                              ? 'linear-gradient(90deg, transparent, #FFD166, #FFFFFF)'
                              : 'linear-gradient(90deg, transparent, #0EA5E9, #22D3EE, #FFFFFF)',
                          }}
                        />
                      </motion.div>
                      <motion.div
                        initial={{ scale: 1.8, opacity: 0.9, rotate: 0 }}
                        animate={{ scale: 0.8, opacity: 0, rotate: 180 }}
                        transition={{ duration: 0.45 }}
                        style={{ left: `${hit.xPercent}%`, top: `${hit.yPercent}%` }}
                        className="absolute z-35 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-dashed border-[#22D3EE]"
                      />
                    </div>
                  );
                }

                if (role.kind === 'magic') {
                  // MAGE / KNIGHT (Emerald Striker): Arcane Casting Circle + Thick Radiant Energy Wave!
                  return (
                    <div key={`mage-${hit.id}`} className="pointer-events-none">
                      <motion.div
                        initial={{ scale: 0.3, opacity: 0.95, rotate: 0 }}
                        animate={{ scale: 1.4, opacity: 0, rotate: 120 }}
                        transition={{ duration: 0.52 }}
                        style={{ left: '22%', top: `${topPct + 2}%` }}
                        className="absolute z-25 w-20 h-20 rounded-full border-4 border-emerald-300 shadow-[0_0_25px_#34D399]"
                      />
                      <motion.div
                        initial={{ left: '24%', top: `${topPct + 3}%`, scaleX: 0.2, opacity: 1 }}
                        animate={{
                          left: ['24%', '56%'],
                          scaleX: [0.3, 1.5, 1],
                          opacity: [1, 1, 0],
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.48, ease: 'easeOut' }}
                        style={{ transformOrigin: 'left center' }}
                        className="absolute z-30 flex items-center"
                      >
                        <div
                          className="w-44 sm:w-64 h-8 rounded-full blur-[1px] shadow-[0_0_32px_#34D399]"
                          style={{
                            background: hit.isCritical
                              ? 'linear-gradient(90deg, transparent, #FFD166, #22D3EE, #FFFFFF)'
                              : 'linear-gradient(90deg, transparent, #10B981, #34D399, #FFFFFF)',
                          }}
                        />
                      </motion.div>
                    </div>
                  );
                }

                // Assassin (Shadow Dash + Afterimage) & Fighter (Flame Rush Impact)
                return (
                  <motion.div
                    key={`charge-${hit.id}`}
                    initial={{ left: '14%', top: `${topPct}%`, scale: 0.9, opacity: 0.95 }}
                    animate={
                      allowMotion
                        ? {
                            left: ['14%', '56%', '51%', '18%'],
                            top: [
                              `${topPct}%`,
                              `${Math.max(10, topPct - 10)}%`,
                              `${topPct}%`,
                              `${topPct}%`,
                            ],
                            scale: hit.isCritical ? [1, 1.48, 1.2, 0.85] : [0.95, 1.3, 1.1, 0.85],
                            opacity: [0.95, 1, 1, 0],
                          }
                        : { left: '42%', opacity: [1, 0] }
                    }
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.68, times: [0, 0.4, 0.68, 1], ease: 'easeOut' }}
                    className="absolute z-30 pointer-events-none flex flex-col items-center"
                  >
                    {/* Assassin / Fighter Afterimage Trail */}
                    <div
                      className="absolute -left-16 top-1/2 -translate-y-1/2 w-24 h-4 rounded-full blur-sm opacity-85"
                      style={{
                        background: hit.isCritical
                          ? 'linear-gradient(90deg, transparent, #FFD166, #F8FAFC)'
                          : `linear-gradient(90deg, transparent, ${preset.glowHex})`,
                      }}
                    />
                    <img
                      src={preset.spriteSrc}
                      alt={preset.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_0_18px_rgba(255,209,102,0.75)]"
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* ── ANTI-OVERLAP FLOATING DAMAGE NUMBERS (White=Normal, Gold=Crit, Gold+Cyan=Ult) ── */}
            <AnimatePresence>
              {cappedHits.map((hit) => {
                const preset = getFighterPreset(hit.fighterId);
                const slashColor = hit.isCritical
                  ? '#FFD166'
                  : hit.isShieldBreak
                  ? '#22D3EE'
                  : preset.glowHex;
                return (
                  <motion.div
                    key={`dmg-${hit.id}`}
                    initial={{ opacity: 0, scale: 0.45, y: 14 }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      scale: hit.isCritical ? [0.6, 1.38, 1.12, 0.96] : [0.65, 1.1, 1, 0.92],
                      y: -64,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    style={{ left: `${hit.xPercent}%`, top: `${hit.yPercent}%` }}
                    className="absolute z-40 -translate-x-1/2 pointer-events-none flex flex-col items-center"
                  >
                    {/* Anime X-Slash Cross on Impact */}
                    <div className="relative w-16 h-16 -mb-9 flex items-center justify-center">
                      <div
                        className="absolute w-20 h-1.5 rounded-full rotate-45 shadow-[0_0_14px_white]"
                        style={{ backgroundColor: slashColor }}
                      />
                      <div
                        className="absolute w-20 h-1.5 rounded-full -rotate-45 shadow-[0_0_14px_white]"
                        style={{ backgroundColor: '#F8FAFC' }}
                      />
                    </div>

                    {hit.isCritical && (
                      <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] text-[#FFD166] drop-shadow-[0_2px_2px_#000] uppercase">
                        CRITICAL HIT!
                      </span>
                    )}

                    <div
                      className={`font-black tracking-tight drop-shadow-[0_3px_0_#000] whitespace-nowrap ${
                        hit.isTeamUltimate
                          ? 'text-2xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-[#FFD166] to-[#22D3EE]'
                          : hit.isCritical
                          ? 'text-2xl sm:text-3xl text-[#FFD166]'
                          : hit.isShieldBreak
                          ? 'text-xl sm:text-2xl text-[#22D3EE]'
                          : 'text-lg sm:text-2xl text-[#F8FAFC]'
                      }`}
                    >
                      -{hit.damage.toLocaleString()}
                    </div>
                    <span className="px-2 py-0.5 rounded bg-black/75 text-[10px] font-black text-slate-200">
                      {hit.playerName}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* ── BOSS TELEGRAPH TARGETING LINE & SKILL SWEEP BEAM ── */}
            {hud.pendingSkill && (
              <div className="absolute right-[26%] left-[6%] top-[44%] h-20 z-15 pointer-events-none border-y-2 border-dashed border-[#FF3158]/80 bg-[#FF3158]/10 animate-pulse flex items-center justify-center">
                <span className="px-3 py-0.5 rounded bg-[#070914]/90 text-[11px] font-black tracking-widest text-[#FF3158]">
                  DANGER ZONE • {hud.pendingSkill.nameEn}
                </span>
              </div>
            )}

            {/* DISTINCT BOSS SKILL VISUAL CINEMATICS BY SKILL TYPE */}
            <AnimatePresence>
              {castWaveTick > 0 && hud.activeSkill && allowMotion && (
                hud.activeSkill.type === 'half-screen' ? (
                  /* DARKNESS SLASH: Giant Diagonal Violet-Crimson Energy Cleave! */
                  <motion.div
                    key={`boss-slash-${castWaveTick}`}
                    initial={{ scaleX: 0, opacity: 1 }}
                    animate={{ scaleX: [0, 1.4, 1.2], opacity: [1, 1, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: 'easeOut' }}
                    className="absolute inset-x-[-10%] top-[44%] h-14 -rotate-12 z-30 pointer-events-none bg-gradient-to-l from-white via-[#A855F7] to-[#FF3158] shadow-[0_0_55px_#A855F7]"
                  />
                ) : hud.activeSkill.type === 'moving-choices' ? (
                  /* CHAOS SHUFFLE: Spinning Cyan-Violet Vortex Rings over Hero Squad! */
                  <motion.div
                    key={`boss-chaos-${castWaveTick}`}
                    initial={{ scale: 0.3, rotate: 0, opacity: 0.95 }}
                    animate={{ scale: [0.3, 2.2, 2.6], rotate: 360, opacity: [0.95, 0.7, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.95, ease: 'easeOut' }}
                    className="absolute left-[18%] top-[36%] w-44 h-44 rounded-full border-8 border-dashed border-[#22D3EE] shadow-[0_0_50px_#A855F7] z-30 pointer-events-none"
                  />
                ) : hud.activeSkill.type === 'blur' ? (
                  /* SHADOW MIST: Rolling Dense Dark-Indigo Mist Cloud sweeping left! */
                  <motion.div
                    key={`boss-mist-${castWaveTick}`}
                    initial={{ x: '45%', opacity: 0.9 }}
                    animate={{ x: '-35%', opacity: [0.9, 0.8, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.05, ease: 'easeOut' }}
                    className="absolute inset-y-[12%] inset-x-0 z-30 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(129,140,248,0.55),rgba(22,11,46,0.75)_60%,transparent_80%)] blur-xl"
                  />
                ) : hud.activeSkill.type === 'freeze-lock' ? (
                  /* DRAGON ROAR: Expanding Crimson-Gold Sonic Shockwave Rings! */
                  <motion.div
                    key={`boss-roar-${castWaveTick}`}
                    initial={{ scale: 0.25, opacity: 1 }}
                    animate={{ scale: 3.4, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    className="absolute right-[18%] top-[34%] w-48 h-48 rounded-full border-[10px] border-[#FF3158] shadow-[0_0_65px_#FFD166] z-30 pointer-events-none"
                  />
                ) : (
                  /* MINI CURSE: Arcane Purple Beam Sweep! */
                  <motion.div
                    key={`boss-beam-${castWaveTick}`}
                    initial={{ scaleX: 0, opacity: 0.95 }}
                    animate={{ scaleX: [0, 1.15, 1], opacity: [0.95, 0.85, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    style={{ transformOrigin: 'right center' }}
                    className="absolute right-[26%] left-[2%] top-[32%] h-32 z-25 pointer-events-none rounded-l-full bg-gradient-to-l from-[#A855F7] via-[#FF3158]/80 to-transparent blur-[2px]"
                  />
                )
              )}
            </AnimatePresence>

            {/* ── RIGHT SIDE: COLOSSAL ANIMATED BOSS ENTITY (FSM DRIVEN, ZERO BOXES!) ── */}
            <div className="absolute right-[2%] sm:right-[5%] bottom-[8%] w-[48%] sm:w-[46%] h-[86%] z-20 flex flex-col items-center justify-end pointer-events-none">
              {/* Rotating Arcane Magic Floor Sigil */}
              {profile.enableMagicCircles && (
                <motion.div
                  animate={allowMotion ? { rotate: 360 } : undefined}
                  transition={{
                    duration: hud.bossPhase === 3 ? 4.5 : hud.bossPhase === 2 ? 7 : 14,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className={`absolute bottom-1 w-64 h-16 sm:w-80 sm:h-20 rounded-full border-2 border-dashed ${
                    hud.pendingSkill || hud.activeSkill
                      ? 'border-[#FF3158] bg-[#FF3158]/20 shadow-[0_0_45px_rgba(255,49,88,0.65)]'
                      : hud.bossPhase === 3
                      ? 'border-[#22D3EE] bg-[#22D3EE]/15 shadow-[0_0_45px_rgba(34,211,238,0.55)]'
                      : hud.bossPhase === 2
                      ? 'border-[#FF3158]/85 bg-[#FF3158]/15'
                      : 'border-[#A855F7]/85 bg-[#A855F7]/15'
                  }`}
                />
              )}

              {/* Ground Contact Shadow */}
              <div className="absolute bottom-3 w-56 h-8 rounded-full bg-black/80 blur-md" />

              {/* Volumetric Boss Aura Glow */}
              <div
                className={`absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl transition-colors duration-500 ${bossAuraColor}`}
              />

              {/* Boss FSM Container */}
              <motion.div animate={bossControls} className="relative z-10 flex flex-col items-center">
                <motion.div
                  initial={allowMotion ? { scale: 0.72, y: -35, opacity: 0 } : false}
                  animate={
                    bossAnimState === 'defeated'
                      ? { y: 36, opacity: 0.12, scale: 0.82, rotate: 14 }
                      : bossAnimState === 'stagger' && allowMotion
                      ? { rotate: [-6, 6, -6], y: [0, 8, 0] }
                      : bossAnimState === 'charging' && allowMotion
                      ? { scale: [1, 1.09, 1.02], y: [0, -18, -10] }
                      : allowMotion
                      ? {
                          y: [0, -14, 0],
                          scaleY: [1, 1.025, 1],
                          rotate:
                            hud.bossPhase === 3 ? [-2.5, 2.5, -2.5] : [0, 1.2, -1.2, 0],
                        }
                      : { opacity: 1 }
                  }
                  transition={
                    bossAnimState === 'defeated'
                      ? { duration: 1.1 }
                      : {
                          duration:
                            bossAnimState === 'stagger'
                              ? 0.5
                              : bossAnimState === 'charging'
                              ? 0.65
                              : hud.bossPhase === 3
                              ? 1.15
                              : hud.bossPhase === 2
                              ? 1.5
                              : 2.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  className="relative"
                >
                  {/* Shield Hex Barrier Dome */}
                  {isShielded && (
                    <div className="absolute -inset-4 rounded-full border-4 border-[#22D3EE]/90 bg-[#22D3EE]/12 shadow-[0_0_55px_rgba(34,211,238,0.6)] animate-pulse flex items-start justify-center pt-2 z-20">
                      <Shield className="w-8 h-8 text-[#22D3EE]" />
                    </div>
                  )}

                  {/* Colossal Transparent 2D Anime Dragon Boss Asset (2.5-3x Hero Scale!) */}
                  <img
                    src={diffCfg.bossSpriteSrc}
                    alt={hud.bossName}
                    className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[370px] lg:h-[370px] object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.95)]"
                  />

                  {/* GPU-safe White Hit-Flash Bloom */}
                  {bossFlashOn && (
                    <div className="absolute inset-8 rounded-full bg-white/55 blur-xl pointer-events-none z-20" />
                  )}
                </motion.div>
              </motion.div>
            </div>

            {/* ── CINEMATIC OVERLAYS (TELEGRAPH / PHASE TRANSITION / TEAM ULTIMATE / VICTORY-DEFEAT) ── */}
            <BossRaidCinematics
              hud={hud}
              phaseBanner={phaseBanner}
              teamUltCinematic={teamUltCinematic}
              reducedMotion={settings.reducedMotion}
              isLoadingRematch={isLoadingRematch}
              onRematch={onRematch}
              onBackToLobby={onBackToLobby}
            />
          </div>

          {/* ── BOTTOM TEAM ULTIMATE SYNERGY GAUGE ── */}
          <div
            className={`w-full rounded-2xl bg-[#0D1022]/95 border-2 px-4 py-2.5 space-y-1.5 shadow-xl transition-all ${
              isUltNearFull
                ? 'border-[#FFD166] shadow-[0_0_28px_rgba(255,209,102,0.5)]'
                : 'border-[#22D3EE]/45'
            }`}
          >
            <div className="flex items-center justify-between text-xs sm:text-sm font-black gap-2">
              <span className="text-[#FFD166] flex items-center gap-1.5">
                <Zap className={`w-4 h-4 shrink-0 ${isUltNearFull ? 'animate-bounce' : ''}`} />
                <span>
                  {isUltNearFull
                    ? 'ULTIMATE READY SOON! ตอบถูกอีกนิดปล่อยพลังรวมทั้งห้อง!'
                    : `TEAM ULTIMATE SYNERGY GAUGE (โอกาส CRIT ${
                        hud.bossPhase >= 2 || hud.timeRemainingMs <= 60_000 ? '65%' : '40%'
                      })`}
                </span>
              </span>
              <span className="font-mono text-[#22D3EE] shrink-0">
                {hud.teamUltHits} / {hud.teamUltTarget} HITS
              </span>
            </div>
            <div className="h-3.5 rounded-full bg-[#070914] border border-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#A855F7] via-[#22D3EE] to-[#FFD166] transition-all duration-200"
                style={{ width: `${ultPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT (3 cols): DYNAMIC ANIMATED RPG LEADERBOARD */}
        <div className="lg:col-span-3 rounded-3xl bg-[#0D1022]/92 border border-[#A855F7]/30 p-3.5 sm:p-4 space-y-3 shadow-2xl flex flex-col min-h-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#FFD166] tracking-wider uppercase">
              <Flame className="w-4 h-4 text-[#FF3158]" />
              <span>HERO RANKINGS</span>
            </div>
            <span className="text-[11px] font-mono font-bold text-[#22D3EE]">
              ULT x{hud.ultimatesTriggered}
            </span>
          </div>

          {hud.topPlayers.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400 font-bold">
              รอฮีโร่เริ่มโจมตีบอส...
            </div>
          ) : (
            <div className="space-y-2 flex-1 overflow-y-auto pr-0.5">
              {hud.topPlayers.slice(0, 7).map((p, idx) => {
                const preset = getFighterPreset(p.fighterId);
                return (
                  <motion.div
                    key={p.playerId}
                    layout={allowMotion}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`rounded-2xl p-2 border flex items-center gap-2 relative overflow-hidden ${
                      idx === 0
                        ? 'bg-[#FFD166]/14 border-[#FFD166]/75 shadow-md shadow-amber-500/15'
                        : 'bg-[#070914]/90 border-slate-800'
                    }`}
                  >
                    {/* Class Color Left Accent Bar */}
                    <div
                      className="absolute inset-y-0 left-0 w-1"
                      style={{ backgroundColor: preset.accentHex }}
                    />
                    <div
                      className={`ml-1 w-6 h-6 rounded-lg flex items-center justify-center font-black text-[11px] shrink-0 ${
                        idx === 0
                          ? 'bg-[#FFD166] text-slate-950'
                          : idx === 1
                          ? 'bg-slate-200 text-slate-950'
                          : idx === 2
                          ? 'bg-amber-600 text-white'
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
                      <div className="text-xs font-black text-white truncate flex items-center gap-1">
                        <span className="truncate">{p.name}</span>
                        {p.combo >= 3 && (
                          <span className="px-1 py-0.2 rounded bg-[#FF3158]/30 text-[#FFD166] text-[9px] font-mono shrink-0">
                            {p.combo}x
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 font-bold">
                        {p.correctCount}/{p.totalAnswered} ({p.accuracyPercent}%)
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-mono font-black text-[#FFD166]">
                        {p.totalDamage.toLocaleString()}
                      </div>
                      <div className="text-[9px] font-bold text-slate-500">DMG</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
