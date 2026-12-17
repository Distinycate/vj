'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { Flame, Shield, Zap } from 'lucide-react';
import { FIGHTER_ROSTER, getFighterPreset, type FighterId } from '@/lib/battle/battleTypes';
import {
  playDramaticKoSfx,
  playEyeCutInSfx,
  playHakiConquerorBoomSfx,
} from '@/lib/battle/battleAudio';
import AnimeBattleVfxCanvas, {
  type AnimeBattleVfxCanvasHandle,
} from '@/components/battle/AnimeBattleVfxCanvas';
import AnimeImpactOverlay, {
  type ActiveEyeCutIn,
} from '@/components/battle/AnimeImpactOverlay';
import type {
  BossPhase,
  BossRaidHudSnapshot,
  BossRaidLeaderboardEntry,
} from '@/lib/arcade/arcadeTypes';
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

export interface BossRaidHealFeedItem {
  id: number;
  amount: number;
  xPercent: number;
  yPercent: number;
}

interface BossRaidStageProps {
  hud: BossRaidHudSnapshot;
  settings: BossRaidPresentationSettings;
  hitFeed: BossRaidHitFeedItem[];
  missFeed: BossRaidMissFeedItem[];
  healFeed?: BossRaidHealFeedItem[];
  bossHitTick: number;
  bossCritTick: number;
  bossCastTick: number;
  phaseBanner: BossPhase | null;
  teamUltCinematic: ActiveTeamUltCinematic | null;
  isLoadingRematch: boolean;
  onRematch: () => void;
  onBackToLobby: () => void;
}

// Staggered JRPG Battle Formation slots on the left floor (1..10 heroes)
// dashPx scales cleanly by slot column so every hero runs right up to the Boss's face!
const FORMATION_SLOTS = [
  { left: '6%', bottom: '46%', z: 12, dashX: 340 },
  { left: '18%', bottom: '50%', z: 11, dashX: 255 },
  { left: '28%', bottom: '42%', z: 13, dashX: 185 },
  { left: '5%', bottom: '25%', z: 15, dashX: 350 },
  { left: '17%', bottom: '28%', z: 14, dashX: 260 },
  { left: '28%', bottom: '22%', z: 16, dashX: 185 },
  { left: '8%', bottom: '8%', z: 18, dashX: 325 },
  { left: '20%', bottom: '10%', z: 17, dashX: 240 },
  { left: '31%', bottom: '6%', z: 19, dashX: 165 },
  { left: '13%', bottom: '36%', z: 13, dashX: 295 },
] as const;

interface RaidHeroFighterProps {
  hero: BossRaidLeaderboardEntry;
  slotIndex: number;
  sizeCls: string;
  latestHit: BossRaidHitFeedItem | null;
  missItem: BossRaidMissFeedItem | null;
  isCursed: boolean;
  isVictory: boolean;
  allowMotion: boolean;
  enableMagicCircles: boolean;
}

/**
 * Individual Animated RPG Hero on the Battleground.
 * Uses imperative `useAnimationControls()` on the ACTUAL character sprite so every hero
 * physically runs/leaps from their formation slot right up to the Boss, executes a
 * class-specific multi-motion close-combat strike, and back-hops cleanly to Idle!
 */
function RaidHeroFighter({
  hero,
  slotIndex,
  sizeCls,
  latestHit,
  missItem,
  isCursed,
  isVictory,
  allowMotion,
  enableMagicCircles,
}: RaidHeroFighterProps) {
  const moveControls = useAnimationControls();
  const lastPlayedHitIdRef = useRef<number>(0);
  const [striking, setStriking] = useState(false);

  const preset = getFighterPreset(hero.fighterId);
  const slot = FORMATION_SLOTS[slotIndex % FORMATION_SLOTS.length];

  // Trigger real Dash-In -> Class Multi-Motion Strike -> Leap-Back whenever THIS hero attacks!
  useEffect(() => {
    if (!latestHit || latestHit.id === lastPlayedHitIdRef.current) return;
    lastPlayedHitIdRef.current = latestHit.id;

    if (!allowMotion) return;

    let active = true;
    setStriking(true);
    const d = slot.dashX;
    const isCrit = latestHit.isCritical;

    const runAttackSequence = async () => {
      try {
        if (hero.fighterId === 'ninja') {
          // ASSASSIN: Lightning shadow-step -> rapid zigzag triple-slash across Boss -> backflip home!
          await moveControls.start({
            x: [0, d * 0.55, d, d + 28, d - 18, d + 20, 0],
            y: [0, -18, -32, -8, -38, -14, 0],
            rotate: [0, 14, -12, 18, -14, 8, 0],
            scale: [1, 1.08, isCrit ? 1.32 : 1.2, 1.24, 1.22, 1.05, 1],
            transition: {
              duration: 0.78,
              times: [0, 0.16, 0.34, 0.5, 0.64, 0.78, 1],
              ease: 'easeInOut',
            },
          });
        } else if (hero.fighterId === 'brawler') {
          // FIGHTER: Heavy sprint -> jab-cross -> soaring Flame Uppercut -> land back in formation!
          await moveControls.start({
            x: [0, d * 0.65, d, d + 14, d + 22, d * 0.4, 0],
            y: [0, -8, 4, -12, -62, -20, 0],
            rotate: [0, 12, 16, -8, -18, -6, 0],
            scale: [1, 1.08, 1.18, 1.2, isCrit ? 1.38 : 1.28, 1.05, 1],
            transition: {
              duration: 0.82,
              times: [0, 0.2, 0.34, 0.48, 0.66, 0.84, 1],
              ease: 'easeOut',
            },
          });
        } else if (hero.fighterId === 'knight') {
          // KNIGHT / PALADIN: Heroic high leap -> overhead Spinning Emerald Cleave slam -> jump back!
          await moveControls.start({
            x: [0, d * 0.5, d * 0.92, d + 16, d + 6, d * 0.45, 0],
            y: [0, -56, -74, 8, -10, -28, 0],
            rotate: [0, -10, 22, 14, 4, -8, 0],
            scale: [1, 1.12, 1.24, isCrit ? 1.36 : 1.26, 1.12, 1.05, 1],
            transition: {
              duration: 0.84,
              times: [0, 0.22, 0.42, 0.58, 0.7, 0.86, 1],
              ease: 'easeInOut',
            },
          });
        } else {
          // STRIKER (default fighter!): Rapid dash-in -> flying jump-kick + point-blank plasma burst -> back-hop!
          await moveControls.start({
            x: [0, d * 0.6, d, d + 18, d - 12, d * 0.45, 0],
            y: [0, -24, -44, -18, -28, -18, 0],
            rotate: [0, 14, 18, -10, 6, -6, 0],
            scale: [1, 1.1, isCrit ? 1.34 : 1.24, 1.22, 1.14, 1.04, 1],
            transition: {
              duration: 0.78,
              times: [0, 0.2, 0.38, 0.54, 0.68, 0.84, 1],
              ease: 'easeInOut',
            },
          });
        }
      } finally {
        if (active) setStriking(false);
      }
    };

    void runAttackSequence();
    return () => {
      active = false;
    };
  }, [latestHit, allowMotion, hero.fighterId, moveControls, slot.dashX]);

  return (
    <motion.div
      animate={moveControls}
      style={{
        left: slot.left,
        bottom: slot.bottom,
        zIndex: striking ? 38 : slot.z,
      }}
      className="absolute flex flex-col items-center pointer-events-none will-change-transform"
    >
      {/* Subtle Breathing / Victory / Cursed Idle Layer (nested so it never fights dash controls!) */}
      <motion.div
        animate={
          isVictory && allowMotion
            ? { y: [0, -16, 0] }
            : isCursed && allowMotion
            ? { x: [0, -4, 4, -2, 0], y: [0, -4, 3, 0] }
            : allowMotion && !striking
            ? { y: [0, -5, 0] }
            : { x: 0, y: 0 }
        }
        transition={{
          duration: isVictory ? 0.7 : isCursed ? 0.35 : 1.8 + (slotIndex % 3) * 0.25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative flex flex-col items-center"
      >
        {/* Soft Non-Shaming Miss Indicator */}
        {missItem && (
          <motion.div
            key={`miss-${missItem.id}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: [0, 0.95, 0], y: -26 }}
            transition={{ duration: 0.8 }}
            className="absolute -top-6 px-2 py-0.5 rounded-full bg-slate-900/90 border border-slate-600 text-[10px] font-black text-slate-400 tracking-wider"
          >
            MISS
          </motion.div>
        )}

        {/* Boss Curse Energy Pillar on Cursed Hero */}
        {isCursed && !striking && (
          <div className="absolute -inset-x-2 -top-24 bottom-0 bg-gradient-to-b from-transparent via-[#A855F7]/35 to-[#FF3158]/50 blur-[2px] rounded-full animate-pulse" />
        )}

        {/* Speed Dash Trail behind Hero while charging across the stage! */}
        {striking && (
          <div
            className="absolute -left-16 top-1/2 -translate-y-1/2 w-24 h-5 rounded-full blur-sm opacity-90"
            style={{
              background: latestHit?.isCritical
                ? 'linear-gradient(90deg, transparent, #FFD166, #F8FAFC)'
                : `linear-gradient(90deg, transparent, ${preset.accentHex}, ${preset.glowHex})`,
            }}
          />
        )}

        {/* Strike Impact Burst Aura around Hero weapon on strike! */}
        {striking && (
          <div
            className="absolute -right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full blur-md opacity-85"
            style={{ backgroundColor: latestHit?.isCritical ? '#FFD166' : preset.glowHex }}
          />
        )}

        {/* Actual Hero Character Sprite (ALWAYS opacity: 1! Instant 0ms multi-pose swap on strike) */}
        <div className={`relative ${sizeCls} z-10`}>
          <img
            src={preset.spriteSrc}
            alt={preset.name}
            className={`w-full h-full object-contain transition-opacity duration-75 ${
              striking && preset.attackSpriteSrc !== preset.spriteSrc
                ? 'opacity-0'
                : 'opacity-100'
            }`}
          />
          {preset.attackSpriteSrc !== preset.spriteSrc && (
            <img
              src={preset.attackSpriteSrc}
              alt={`${preset.name} attack`}
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-75 scale-110 ${
                striking ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Ground Shadow & Class Aura Ring */}
        <div
          className="w-16 h-4 -mt-3 rounded-full border-2 transition-colors"
          style={{
            backgroundColor: isCursed ? 'rgba(255,49,88,0.35)' : 'rgba(7,9,20,0.75)',
            borderColor: striking
              ? '#FFD166'
              : isCursed
              ? '#FF3158'
              : `${preset.glowHex}99`,
            boxShadow: enableMagicCircles
              ? `0 0 14px ${striking ? '#FFD166' : isCursed ? '#FF3158' : preset.glowHex}66`
              : undefined,
          }}
        />

        {/* High-Contrast Projector Nameplate */}
        <div
          className={`mt-0.5 px-2 py-0.5 rounded-md border text-[10px] sm:text-[11px] font-black max-w-[106px] truncate shadow ${
            striking
              ? 'bg-[#FFD166] text-slate-950 border-white'
              : 'bg-[#070914]/92 text-[#F8FAFC] border-white/15'
          }`}
        >
          {hero.name}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function BossRaidStage({
  hud,
  settings,
  hitFeed,
  missFeed,
  healFeed = [],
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
  const animeVfxRef = useRef<AnimeBattleVfxCanvasHandle | null>(null);

  const [bossFlashOn, setBossFlashOn] = useState(false);
  const [critFlashOn, setCritFlashOn] = useState(false);
  const [castWaveTick, setCastWaveTick] = useState(0);
  const [impactFrameKey, setImpactFrameKey] = useState<string | null>(null);
  const [eyeCutIn, setEyeCutIn] = useState<ActiveEyeCutIn | null>(null);
  const [dramaticKoWinner, setDramaticKoWinner] = useState<string | null>(null);
  const lastCutInAtRef = useRef<number>(0);

  // Preload anime stages, cut-ins, and attack poses once on mount for 0ms first-hit latency
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urls = [
      '/images/battle/stage-colosseum-inferno.jpg',
      '/images/battle/stage-pirate-storm.jpg',
      ...FIGHTER_ROSTER.flatMap((f) => [f.spriteSrc, f.attackSpriteSrc, f.cutInSrc]),
    ];
    for (const url of urls) {
      const img = new window.Image();
      img.src = url;
    }
  }, []);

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
      : hud.bossPhase >= 2
      ? 'enraged'
      : 'idle';

  const latestHitRef = useRef<BossRaidHitFeedItem | null>(null);
  const activeSkillTypeRef = useRef(hud.activeSkill?.type ?? null);
  const allowMotionRef = useRef(allowMotion);
  const allowShakeRef = useRef(allowShake);
  const mutedRef = useRef(settings.muted);
  const bossPhaseRef = useRef(hud.bossPhase);

  useEffect(() => {
    latestHitRef.current = hitFeed[hitFeed.length - 1] ?? null;
    activeSkillTypeRef.current = hud.activeSkill?.type ?? null;
    allowMotionRef.current = allowMotion;
    allowShakeRef.current = allowShake;
    mutedRef.current = settings.muted;
    bossPhaseRef.current = hud.bossPhase;
  }, [hitFeed, hud.activeSkill, hud.bossPhase, allowMotion, allowShake, settings.muted]);

  // Boss Hit Recoil + Canvas Spark Burst + Conqueror's Haki Anime VFX (timed to hero arrival!)
  useEffect(() => {
    if (bossHitTick === 0) return;
    const latest = latestHitRef.current;
    const preset = latest ? getFighterPreset(latest.fighterId) : null;
    const burstColor = preset?.glowHex ?? '#22D3EE';

    // Delay impact recoil 220ms so it syncs with the charging hero's strike connecting!
    let flashTimer: ReturnType<typeof setTimeout> | null = null;
    let cutInTimer: ReturnType<typeof setTimeout> | null = null;
    let impactClearTimer: ReturnType<typeof setTimeout> | null = null;
    const impactTimer = setTimeout(() => {
      setBossFlashOn(true);
      flashTimer = setTimeout(() => setBossFlashOn(false), 150);
      vfxCanvasRef.current?.spawnHitBurst(0.73, 0.46, burstColor, Boolean(latest?.isCritical));

      const isSpecialHit = Boolean(
        latest?.isCritical || latest?.isShieldBreak || latest?.isTeamUltimate,
      );
      if (allowMotionRef.current) {
        animeVfxRef.current?.spawnBurst({
          xFrac: 0.72,
          yFrac: 0.48,
          color: latest?.isCritical ? '#FACC15' : burstColor,
          secondaryColor: latest?.isShieldBreak ? '#22D3EE' : '#EF4444',
          isSlash: latest?.fighterId === 'ninja' || latest?.fighterId === 'knight',
          direction: 1,
          isHaki: isSpecialHit || bossPhaseRef.current >= 2,
          isHeavy: isSpecialHit,
        });
      }

      // Anime Eye Cut-In + One Piece B&W Impact Frame on Crit / Shield Break / Team Ult (throttled 1.1s)
      const now = Date.now();
      if (latest && isSpecialHit && now - lastCutInAtRef.current >= 1100) {
        lastCutInAtRef.current = now;
        if (allowMotionRef.current) {
          setImpactFrameKey(`boss-hit-${latest.id}`);
          impactClearTimer = setTimeout(() => setImpactFrameKey(null), 200);
          setEyeCutIn({
            id: `boss-cutin-${latest.id}`,
            fighterId: latest.fighterId,
            playerName: latest.playerName,
            moveName: latest.isTeamUltimate
              ? 'CONQUEROR TEAM OVERDRIVE'
              : latest.isShieldBreak
              ? 'GUARD SHATTER BREAKER'
              : preset?.energyName ?? 'HAKI CRITICAL STRIKE',
            moveNameTh: latest.isTeamUltimate
              ? 'ปลดปล่อยพลังประสานทั้งห้อง!'
              : latest.isShieldBreak
              ? 'ทำลายเกราะบอสแตกกระจาย!'
              : 'ฮาคิราชันย์ฟาดคริติคอล!',
            side: 'left',
            isCritical: latest.isCritical || latest.isTeamUltimate,
          });
          cutInTimer = setTimeout(() => setEyeCutIn(null), 980);
        }
        if (!mutedRef.current) {
          playEyeCutInSfx();
          playHakiConquerorBoomSfx();
        }
      }

      if (allowMotionRef.current) {
        void bossControls.start({
          x: [0, 28, -10, 8, 0],
          rotate: [0, 7, -3, 0],
          scale: [1, 0.93, 1.05, 1],
          transition: { duration: 0.28, ease: 'easeOut' },
        });
      }
      if (allowShakeRef.current) {
        void arenaShakeControls.start({
          x: [0, -5, 5, -3, 0],
          y: [0, 3, -3, 0],
          transition: { duration: 0.2 },
        });
      }
    }, 220);

    return () => {
      clearTimeout(impactTimer);
      if (flashTimer) clearTimeout(flashTimer);
      if (cutInTimer) clearTimeout(cutInTimer);
      if (impactClearTimer) clearTimeout(impactClearTimer);
    };
  }, [bossHitTick, bossControls, arenaShakeControls]);

  // Heavy Golden Critical Hit Shake + Flash
  useEffect(() => {
    if (bossCritTick === 0) return;
    let offTimer: ReturnType<typeof setTimeout> | null = null;
    const delayTimer = setTimeout(() => {
      setCritFlashOn(true);
      offTimer = setTimeout(() => setCritFlashOn(false), 240);
      if (allowShakeRef.current) {
        void arenaShakeControls.start({
          x: [0, -14, 14, -9, 6, 0],
          y: [0, 8, -8, 4, 0],
          transition: { duration: 0.34 },
        });
      }
    }, 220);
    return () => {
      clearTimeout(delayTimer);
      if (offTimer) clearTimeout(offTimer);
    };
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
        x: [0, -80, -30, 12, 0],
        y: [0, -22, 6, 0],
        rotate: [0, -8, -3, 0],
        scale: [1, 1.18, 1.06, 1],
        transition: { duration: 0.6, ease: 'easeOut' },
      });
    }
    if (allowShakeRef.current) {
      void arenaShakeControls.start({
        x: [0, 12, -12, 8, -5, 0],
        y: [0, -6, 6, -3, 0],
        transition: { duration: 0.42 },
      });
    }
  }, [bossCastTick, bossControls, arenaShakeControls]);

  useEffect(() => {
    if (teamUltCinematic) {
      vfxCanvasRef.current?.spawnUltimateConvergence(teamUltCinematic.isCritical);
      if (allowMotionRef.current) {
        animeVfxRef.current?.spawnHakiClash();
      }
    }
  }, [teamUltCinematic]);

  // Phase 2 & Phase 3 Conqueror's Haki Shockwave + Impact Frame
  useEffect(() => {
    if (!phaseBanner || phaseBanner < 2) return;
    let clearTimer: ReturnType<typeof setTimeout> | null = null;
    if (allowMotionRef.current) {
      animeVfxRef.current?.spawnHakiClash();
      setImpactFrameKey(`boss-phase-${phaseBanner}-${Date.now()}`);
      clearTimer = setTimeout(() => setImpactFrameKey(null), 220);
    }
    if (!mutedRef.current) {
      playHakiConquerorBoomSfx();
    }
    return () => {
      if (clearTimer) clearTimeout(clearTimer);
    };
  }, [phaseBanner]);

  const topWinnerName = hud.topPlayers[0]?.name ?? 'HERO SQUAD';
  const topWinnerNameRef = useRef(topWinnerName);
  useEffect(() => {
    topWinnerNameRef.current = topWinnerName;
  }, [topWinnerName]);

  useEffect(() => {
    if (hud.status !== 'victory') {
      setDramaticKoWinner(null);
      return;
    }
    vfxCanvasRef.current?.spawnVictoryDissolve();
    if (allowMotionRef.current) {
      animeVfxRef.current?.spawnHakiClash();
      setImpactFrameKey(`boss-victory-${Date.now()}`);
      setDramaticKoWinner(topWinnerNameRef.current);
    }
    if (!mutedRef.current) {
      playDramaticKoSfx();
    }
    const impactClear = setTimeout(() => setImpactFrameKey(null), 220);
    const koClear = setTimeout(() => setDramaticKoWinner(null), 1500);
    return () => {
      clearTimeout(impactClear);
      clearTimeout(koClear);
    };
  }, [hud.status]);

  // Build latest hit lookup per playerId so each HeroFighter animates when its student scores!
  const latestHitByPlayer = new Map<string, BossRaidHitFeedItem>();
  for (const h of hitFeed) {
    latestHitByPlayer.set(h.playerId, h);
  }
  const missPlayerMap = new Map(missFeed.map((m) => [m.playerId, m]));
  const cursedIdSet = new Set(hud.activeSkill?.targetPlayerIds ?? []);
  const cappedHits = hitFeed.slice(-profile.maxConcurrentDamageNumbers);

  // Visible stage squad (up to 10 heroes; if an attacker outside top 10 strikes, swap them into slot 10!)
  const stageSquad = [...hud.topPlayers.slice(0, 10)];
  const latestHitOverall = hitFeed[hitFeed.length - 1];
  if (
    latestHitOverall &&
    stageSquad.length > 0 &&
    !stageSquad.some((p) => p.playerId === latestHitOverall.playerId)
  ) {
    const fallbackHero: BossRaidLeaderboardEntry = {
      playerId: latestHitOverall.playerId,
      name: latestHitOverall.playerName,
      fighterId: latestHitOverall.fighterId,
      totalDamage: latestHitOverall.damage,
      correctCount: 1,
      totalAnswered: 1,
      accuracyPercent: 100,
      combo: 1,
      maxCombo: 1,
      shieldHits: 0,
      ultContributions: 1,
    };
    if (stageSquad.length < 10) {
      stageSquad.push(fallbackHero);
    } else {
      stageSquad[9] = fallbackHero;
    }
  }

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
      ? 'w-16 h-16 sm:w-20 sm:h-20'
      : 'w-20 h-20 sm:w-24 sm:h-24';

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
        <path
          d="M0 520 L0 330 L70 250 L110 310 L170 165 L215 290 L290 240 L345 330 L440 280 L500 185 L555 295 L660 330 L760 220 L820 110 L875 235 L960 155 L1035 280 L1140 120 L1210 265 L1295 190 L1365 290 L1440 230 L1440 520 Z"
          fill="#070914"
        />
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

      {critFlashOn && allowMotion && (
        <div className="absolute inset-0 z-35 bg-[#FFD166]/20 pointer-events-none" />
      )}

      {/* ── TOP RPG BOSS HEALTH BAR & TIMER ── */}
      <BossRaidHpBar hud={hud} bossHitTick={bossHitTick} />

      {/* ── MAIN BATTLE ARENA + DYNAMIC LEADERBOARD ── */}
      <div className="relative z-20 flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-7 pb-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch min-h-0">
        {/* LEFT/CENTER (9 cols): CINEMATIC BATTLEGROUND + TEAM ULTIMATE GAUGE */}
        <div className="lg:col-span-9 flex flex-col justify-between gap-2.5 min-h-0">
          <div className="relative flex-1 min-h-[380px] sm:min-h-[450px] rounded-3xl border border-[#A855F7]/25 bg-[#070914]/55 overflow-hidden shadow-[0_0_50px_rgba(7,9,20,0.9)]">
            {/* Anime Colosseum Inferno (Phase 1) -> Pirate Haki Storm (Phase 2/3) Illustrated Arena */}
            <img
              src="/images/battle/stage-colosseum-inferno.jpg"
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0 transition-opacity duration-700 ${
                hud.bossPhase >= 2 ? 'opacity-20' : 'opacity-55'
              }`}
            />
            <img
              src="/images/battle/stage-pirate-storm.jpg"
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0 transition-opacity duration-700 ${
                hud.bossPhase >= 2 ? 'opacity-65' : 'opacity-0'
              }`}
            />
            {/* High-Contrast Dark Vignette for Projector Readability */}
            <div
              className="absolute inset-0 pointer-events-none z-0"
              style={{
                background:
                  hud.bossPhase >= 2
                    ? 'linear-gradient(180deg, rgba(15,4,12,0.55) 0%, rgba(7,9,20,0.28) 45%, rgba(7,9,20,0.88) 100%)'
                    : 'linear-gradient(180deg, rgba(7,9,20,0.52) 0%, rgba(7,9,20,0.25) 45%, rgba(7,9,20,0.85) 100%)',
              }}
            />

            {/* Perspective Stone Battle Floor */}
            <div
              className="absolute inset-x-0 bottom-0 h-[52%] pointer-events-none z-0 opacity-70"
              style={{
                background:
                  hud.bossPhase === 3
                    ? 'radial-gradient(ellipse at 68% 85%, rgba(34,211,238,0.26) 0%, rgba(22,11,46,0.72) 55%, rgba(7,9,20,0.92) 100%)'
                    : hud.bossPhase === 2
                    ? 'radial-gradient(ellipse at 68% 85%, rgba(255,49,88,0.28) 0%, rgba(22,11,46,0.72) 55%, rgba(7,9,20,0.92) 100%)'
                    : 'radial-gradient(ellipse at 68% 85%, rgba(168,85,247,0.24) 0%, rgba(15,10,34,0.68) 55%, rgba(7,9,20,0.9) 100%)',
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

            {/* SHARED ANIME HAKI LIGHTNING, SLASHES & SPEED LINES CANVAS */}
            {allowMotion && (
              <AnimeBattleVfxCanvas ref={animeVfxRef} phase={hud.bossPhase} />
            )}

            {/* ── LEFT SIDE: REAL ANIMATED JRPG HERO SQUAD (EACH HERO PHYSICALLY RUNS TO STRIKE BOSS!) ── */}
            {stageSquad.length === 0 ? (
              <div className="absolute left-12 top-1/2 -translate-y-1/2 z-10 text-sm font-bold text-slate-400">
                รอฮีโร่เข้าสู่สนามรบ...
              </div>
            ) : (
              stageSquad.map((hero, idx) => (
                <RaidHeroFighter
                  key={hero.playerId}
                  hero={hero}
                  slotIndex={idx}
                  sizeCls={heroSizeCls}
                  latestHit={latestHitByPlayer.get(hero.playerId) ?? null}
                  missItem={missPlayerMap.get(hero.playerId) ?? null}
                  isCursed={cursedIdSet.has(hero.playerId)}
                  isVictory={hud.status === 'victory'}
                  allowMotion={allowMotion}
                  enableMagicCircles={profile.enableMagicCircles}
                />
              ))
            )}

            {/* ── IMPACT X-SLASH & ANTI-OVERLAP FLOATING DAMAGE NUMBERS ON BOSS (synced to hero strike!) ── */}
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
                    initial={{ opacity: 0, scale: 0.45, y: 12 }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      scale: hit.isCritical ? [0.6, 1.4, 1.14, 0.96] : [0.65, 1.12, 1, 0.92],
                      y: -64,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.2, duration: 0.85, ease: 'easeOut' }}
                    style={{ left: `${hit.xPercent}%`, top: `${hit.yPercent}%` }}
                    className="absolute z-40 -translate-x-1/2 pointer-events-none flex flex-col items-center"
                  >
                    <div className="relative w-16 h-16 -mb-9 flex items-center justify-center">
                      <div
                        className="absolute w-24 h-1.5 rounded-full rotate-45 shadow-[0_0_16px_white]"
                        style={{ backgroundColor: slashColor }}
                      />
                      <div
                        className="absolute w-24 h-1.5 rounded-full -rotate-45 shadow-[0_0_16px_white]"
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

            {/* ── FINAL BOSS KRU TAE LIFESTEAL HEAL POPUPS (+HP ON WRONG ANSWER!) ── */}
            <AnimatePresence>
              {healFeed.slice(-5).map((heal) => (
                <motion.div
                  key={`heal-${heal.id}`}
                  initial={{ opacity: 0, scale: 0.65, y: 12 }}
                  animate={{ opacity: [0, 1, 1, 0], scale: [0.7, 1.2, 1.05, 0.95], y: -58 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                  style={{ left: `${heal.xPercent}%`, top: `${heal.yPercent}%` }}
                  className="absolute z-45 -translate-x-1/2 pointer-events-none flex flex-col items-center"
                >
                  <div className="px-2.5 py-0.5 rounded-full bg-emerald-500/95 border border-emerald-200 text-slate-950 font-black text-sm sm:text-lg shadow-[0_0_24px_rgba(16,185,129,0.85)] whitespace-nowrap">
                    +{heal.amount.toLocaleString()} HP 💚
                  </div>
                  <span className="text-[10px] font-black text-emerald-200 drop-shadow-[0_2px_2px_#000]">
                    ดูดเลือดจากข้อผิด!
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* ── BOSS TELEGRAPH DANGER ZONE ── */}
            {hud.pendingSkill && (
              <div className="absolute right-[26%] left-[6%] top-[44%] h-20 z-15 pointer-events-none border-y-2 border-dashed border-[#FF3158]/80 bg-[#FF3158]/10 animate-pulse flex items-center justify-center">
                <span className="px-3 py-0.5 rounded bg-[#070914]/90 text-[11px] font-black tracking-widest text-[#FF3158]">
                  DANGER ZONE • {hud.pendingSkill.nameEn}
                </span>
              </div>
            )}

            {/* ── DISTINCT BOSS SKILL VISUAL CINEMATICS BY SKILL TYPE ── */}
            <AnimatePresence>
              {castWaveTick > 0 && hud.activeSkill && allowMotion && (
                hud.activeSkill.type === 'half-screen' ? (
                  <motion.div
                    key={`boss-slash-${castWaveTick}`}
                    initial={{ scaleX: 0, opacity: 1 }}
                    animate={{ scaleX: [0, 1.4, 1.2], opacity: [1, 1, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: 'easeOut' }}
                    className="absolute inset-x-[-10%] top-[44%] h-14 -rotate-12 z-30 pointer-events-none bg-gradient-to-l from-white via-[#A855F7] to-[#FF3158] shadow-[0_0_55px_#A855F7]"
                  />
                ) : hud.activeSkill.type === 'moving-choices' ? (
                  <motion.div
                    key={`boss-chaos-${castWaveTick}`}
                    initial={{ scale: 0.3, rotate: 0, opacity: 0.95 }}
                    animate={{ scale: [0.3, 2.2, 2.6], rotate: 360, opacity: [0.95, 0.7, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.95, ease: 'easeOut' }}
                    className="absolute left-[18%] top-[36%] w-44 h-44 rounded-full border-8 border-dashed border-[#22D3EE] shadow-[0_0_50px_#A855F7] z-30 pointer-events-none"
                  />
                ) : hud.activeSkill.type === 'blur' ? (
                  <motion.div
                    key={`boss-mist-${castWaveTick}`}
                    initial={{ x: '45%', opacity: 0.9 }}
                    animate={{ x: '-35%', opacity: [0.9, 0.8, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.05, ease: 'easeOut' }}
                    className="absolute inset-y-[12%] inset-x-0 z-30 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(129,140,248,0.55),rgba(22,11,46,0.75)_60%,transparent_80%)] blur-xl"
                  />
                ) : hud.activeSkill.type === 'freeze-lock' ? (
                  <motion.div
                    key={`boss-roar-${castWaveTick}`}
                    initial={{ scale: 0.25, opacity: 1 }}
                    animate={{ scale: 3.4, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    className="absolute right-[18%] top-[34%] w-48 h-48 rounded-full border-[10px] border-[#FF3158] shadow-[0_0_65px_#FFD166] z-30 pointer-events-none"
                  />
                ) : (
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

            {/* ── RIGHT SIDE: COLOSSAL ANIMATED BOSS ENTITY (ALWAYS VISIBLE, opacity: 1 GUARANTEED!) ── */}
            <div className="absolute right-[2%] sm:right-[4%] bottom-[8%] w-[48%] sm:w-[46%] h-[86%] z-20 flex flex-col items-center justify-end pointer-events-none">
              <div className="absolute bottom-3 w-56 h-8 rounded-full bg-black/80 blur-md" />

              <div
                className={`absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl transition-colors duration-500 ${bossAuraColor}`}
              />

              {/* Boss FSM Container: initial={false} so Boss is NEVER stuck at opacity: 0! */}
              <motion.div animate={bossControls} className="relative z-10 flex flex-col items-center will-change-transform">
                <motion.div
                  initial={false}
                  animate={
                    bossAnimState === 'defeated'
                      ? { y: 36, opacity: 0.14, scale: 0.82, rotate: 14 }
                      : bossAnimState === 'stagger' && allowMotion
                      ? { opacity: 1, scale: 1, rotate: [-6, 6, -6], y: [0, 8, 0] }
                      : bossAnimState === 'charging' && allowMotion
                      ? { opacity: 1, scale: [1, 1.1, 1.02], y: [0, -18, -10] }
                      : allowMotion
                      ? {
                          opacity: 1,
                          scale: 1,
                          y: [0, -14, 0],
                          scaleY: [1, 1.03, 1],
                          rotate:
                            hud.bossPhase === 3 ? [-2.5, 2.5, -2.5] : [0, 1.4, -1.4, 0],
                        }
                      : { opacity: 1, scale: 1, y: 0, rotate: 0 }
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
                              : 2.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  className="relative"
                >
                  {isShielded && (
                    <div className="absolute -inset-4 rounded-full border-4 border-[#22D3EE]/90 bg-[#22D3EE]/12 shadow-[0_0_55px_rgba(34,211,238,0.6)] animate-pulse flex items-start justify-center pt-2 z-20">
                      <Shield className="w-8 h-8 text-[#22D3EE]" />
                    </div>
                  )}

                  {/* Colossal Transparent 2D Anime Dragon Boss Sprite */}
                  <img
                    src={diffCfg.bossSpriteSrc}
                    alt={hud.bossName}
                    className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] object-contain"
                  />

                  {bossFlashOn && (
                    <div className="absolute inset-8 rounded-full bg-white/55 blur-xl pointer-events-none z-20" />
                  )}
                </motion.div>
              </motion.div>
            </div>

            {/* ── SHARED ONE PIECE ANIME IMPACT FRAME, EYE CUT-IN & DRAMATIC K.O. ── */}
            {allowMotion && (
              <AnimeImpactOverlay
                impactFrameKey={impactFrameKey}
                eyeCutIn={eyeCutIn}
                vsClash={null}
                phaseBanner={null}
                dramaticKoWinner={dramaticKoWinner}
              />
            )}

            {/* ── CINEMATIC OVERLAYS ── */}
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
