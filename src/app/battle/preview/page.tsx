'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Flame,
  Play,
  RotateCcw,
  Shield,
  Skull,
  Sparkles,
  Swords,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import {
  BATTLE_ARENA_STAGES,
  FIGHTER_ROSTER,
  getBattleStageTheme,
  getFighterPreset,
  type BattleAttackEvent,
  type BattleSide,
  type BattleStageId,
  type FighterId,
} from '@/lib/battle/battleTypes';
import {
  playCriticalHitSfx,
  playDramaticKoSfx,
  playEyeCutInSfx,
  playFighterAttackSfx,
  playHakiConquerorBoomSfx,
  playPhaseAwakenSfx,
  playVsClashSfx,
  setBattlePhaseBgmLevel,
  startBattlePhaseBgm,
  stopBattlePhaseBgm,
} from '@/lib/battle/battleAudio';
import { FighterSprite, type FighterPose } from '@/components/battle/FighterSprite';
import AnimeBattleVfxCanvas, {
  type AnimeBattleVfxCanvasHandle,
  type BattlePhaseLevel,
} from '@/components/battle/AnimeBattleVfxCanvas';
import AnimeImpactOverlay, {
  type ActiveEyeCutIn,
  type ActiveVsClash,
} from '@/components/battle/AnimeImpactOverlay';
import UltimateCutscene, {
  type UltimateCutsceneHandle,
} from '@/components/battle/UltimateCutscene';
import type { ActiveTeamUltCinematic } from '@/components/arcade/BossRaidCinematics';
import BossRaidStage, {
  type BossRaidHitFeedItem,
} from '@/components/arcade/BossRaidStage';
import { DEFAULT_BOSS_RAID_SETTINGS } from '@/lib/arcade/bossRaidSettings';
import type { BossPhase, BossRaidHudSnapshot } from '@/lib/arcade/arcadeTypes';

type PreviewTab = 'pvp' | 'boss';

function makeBossHud(
  bossHp: number,
  bossPhase: BossPhase,
  shieldHp: number,
  status: 'playing' | 'victory',
): BossRaidHudSnapshot {
  return {
    roomCode: 'PREVIEW',
    status,
    difficulty: 'hard',
    bossName: 'ABYSSAL OVERLORD • จักรพรรดิมังกรทมิฬ',
    bossHp,
    bossMaxHp: 15000,
    bossPhase,
    shieldHp,
    shieldMaxHp: 2400,
    shieldRemainingMs: shieldHp > 0 ? 12000 : 0,
    vulnerableRemainingMs: 0,
    classCombo: 8,
    maxClassCombo: 12,
    timeRemainingMs: bossPhase === 3 ? 12000 : 145000,
    playerCount: 4,
    teamUltHits: 12,
    teamUltTarget: 15,
    ultimatesTriggered: 1,
    pendingSkill: null,
    activeSkill: null,
    topPlayers: [
      {
        playerId: 'p1',
        name: 'น้องม่อน (Striker)',
        fighterId: 'striker',
        totalDamage: 4820,
        correctCount: 16,
        totalAnswered: 17,
        accuracyPercent: 94,
        combo: 6,
        maxCombo: 6,
        shieldHits: 3,
        ultContributions: 8,
      },
      {
        playerId: 'p2',
        name: 'น้องแพท (Ninja)',
        fighterId: 'ninja',
        totalDamage: 4310,
        correctCount: 14,
        totalAnswered: 15,
        accuracyPercent: 93,
        combo: 5,
        maxCombo: 5,
        shieldHits: 2,
        ultContributions: 7,
      },
      {
        playerId: 'p3',
        name: 'น้องภูมิ (Knight)',
        fighterId: 'knight',
        totalDamage: 3890,
        correctCount: 13,
        totalAnswered: 14,
        accuracyPercent: 93,
        combo: 4,
        maxCombo: 4,
        shieldHits: 4,
        ultContributions: 6,
      },
      {
        playerId: 'p4',
        name: 'น้องฟ้า (Brawler)',
        fighterId: 'brawler',
        totalDamage: 3560,
        correctCount: 12,
        totalAnswered: 13,
        accuracyPercent: 92,
        combo: 3,
        maxCombo: 4,
        shieldHits: 2,
        ultContributions: 5,
      },
    ],
    awards: [],
  };
}

export default function BattleAnimePreviewPage() {
  const [tab, setTab] = useState<PreviewTab>('pvp');
  const [muted, setMuted] = useState(false);
  const [bgmActive, setBgmActive] = useState(false);

  // ── PvP Showcase State ──
  const [stageId, setStageId] = useState<BattleStageId>('pirate-storm');
  const [leftFighter, setLeftFighter] = useState<FighterId>('striker');
  const [rightFighter, setRightFighter] = useState<FighterId>('ninja');
  const [phase, setPhase] = useState<BattlePhaseLevel>(1);
  const [leftHp, setLeftHp] = useState(100);
  const [rightHp, setRightHp] = useState(100);
  const [leftPose, setLeftPose] = useState<FighterPose>('idle');
  const [rightPose, setRightPose] = useState<FighterPose>('idle');
  const [actionKey, setActionKey] = useState('init');
  const [cameraAnim, setCameraAnim] = useState<{ scale: number; x: number; y: number }>({
    scale: 1,
    x: 0,
    y: 0,
  });
  const [impactFrameKey, setImpactFrameKey] = useState<string | null>(null);
  const [eyeCutIn, setEyeCutIn] = useState<ActiveEyeCutIn | null>(null);
  const [vsClash, setVsClash] = useState<ActiveVsClash | null>(null);
  const [phaseBanner, setPhaseBanner] = useState<BattlePhaseLevel | null>(null);
  const [dramaticKoWinner, setDramaticKoWinner] = useState<string | null>(null);
  const [activeUltAttack, setActiveUltAttack] = useState<BattleAttackEvent | null>(null);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [floatingDmg, setFloatingDmg] = useState<{
    id: string;
    side: BattleSide;
    value: number;
    crit: boolean;
  } | null>(null);

  const vfxRef = useRef<AnimeBattleVfxCanvasHandle | null>(null);
  const cutsceneRef = useRef<UltimateCutsceneHandle | null>(null);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  // ── Boss Raid Showcase State ──
  const [bossHp, setBossHp] = useState(14200);
  const [bossPhase, setBossPhase] = useState<BossPhase>(1);
  const [bossShield, setBossShield] = useState(0);
  const [bossStatus, setBossStatus] = useState<'playing' | 'victory'>('playing');
  const [bossHitTick, setBossHitTick] = useState(0);
  const [bossCritTick, setBossCritTick] = useState(0);
  const [bossPhaseBanner, setBossPhaseBanner] = useState<BossPhase | null>(null);
  const [teamUltCinematic, setTeamUltCinematic] = useState<ActiveTeamUltCinematic | null>(null);
  const [hitFeed, setHitFeed] = useState<BossRaidHitFeedItem[]>([]);
  const bossHitSeqRef = useRef(1);

  const stageTheme = getBattleStageTheme(stageId);

  const clearTimers = useCallback(() => {
    for (const t of timersRef.current) clearTimeout(t);
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      stopBattlePhaseBgm();
    };
  }, [clearTimers]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (next) {
      stopBattlePhaseBgm();
      setBgmActive(false);
    }
  };

  const toggleBgm = () => {
    if (bgmActive) {
      stopBattlePhaseBgm();
      setBgmActive(false);
    } else {
      if (muted) setMuted(false);
      startBattlePhaseBgm(phase);
      setBgmActive(true);
    }
  };

  const triggerVsClash = useCallback(() => {
    const id = `vs-${Date.now()}`;
    setVsClash({
      id,
      leftFighterId: leftFighter,
      rightFighterId: rightFighter,
      leftName: getFighterPreset(leftFighter).name,
      rightName: getFighterPreset(rightFighter).name,
    });
    vfxRef.current?.spawnHakiClash();
    if (!muted) {
      playVsClashSfx();
      startBattlePhaseBgm(1);
      setBgmActive(true);
    }
    schedule(() => setVsClash(null), 1550);
  }, [leftFighter, rightFighter, muted, schedule]);

  const triggerPhase = useCallback(
    (nextPhase: BattlePhaseLevel) => {
      setPhase(nextPhase);
      if (bgmActive && !muted) {
        setBattlePhaseBgmLevel(nextPhase);
      }
      if (nextPhase === 2 || nextPhase === 3) {
        setPhaseBanner(nextPhase);
        setImpactFrameKey(`phase-${nextPhase}-${Date.now()}`);
        vfxRef.current?.spawnHakiClash();
        if (!muted) {
          playPhaseAwakenSfx(nextPhase);
          playHakiConquerorBoomSfx();
        }
        schedule(() => setImpactFrameKey(null), 190);
        schedule(() => setPhaseBanner(null), 1600);
      }
    },
    [bgmActive, muted, schedule],
  );

  const triggerAttack = useCallback(
    (attackerSide: BattleSide, isHeavy: boolean, withCutIn: boolean) => {
      const attackerId = attackerSide === 'left' ? leftFighter : rightFighter;
      const preset = getFighterPreset(attackerId);
      const key = `atk-${attackerSide}-${Date.now()}`;
      setActionKey(key);

      if (attackerSide === 'left') {
        setLeftPose(isHeavy ? 'ultimate' : 'attack');
        setRightPose('hit');
        setRightHp((hp) => Math.max(8, hp - (isHeavy ? 26 : 12)));
      } else {
        setRightPose(isHeavy ? 'ultimate' : 'attack');
        setLeftPose('hit');
        setLeftHp((hp) => Math.max(8, hp - (isHeavy ? 26 : 12)));
      }

      if (withCutIn) {
        setEyeCutIn({
          id: `cut-${key}`,
          fighterId: attackerId,
          playerName: attackerSide === 'left' ? 'TEAM RED (ซ้าย)' : 'TEAM BLUE (ขวา)',
          moveName: isHeavy ? preset.energyName : preset.normalMoveName,
          moveNameTh: isHeavy ? 'ฮาคิราชันย์พิฆาต!' : 'พุ่งจู่โจมสายฟ้าแลบ!',
          side: attackerSide,
          isCritical: isHeavy,
        });
        if (!muted) playEyeCutInSfx();
        schedule(() => setEyeCutIn(null), 960);
      }

      schedule(() => {
        const targetX = attackerSide === 'left' ? 0.72 : 0.28;
        vfxRef.current?.spawnBurst({
          xFrac: targetX,
          yFrac: 0.56,
          color: isHeavy ? '#FACC15' : preset.glowHex,
          secondaryColor: '#EF4444',
          isSlash: attackerId === 'ninja' || attackerId === 'knight',
          direction: attackerSide === 'left' ? 1 : -1,
          isHaki: isHeavy || phase >= 2,
          isHeavy,
        });

        setCameraAnim({
          scale: isHeavy ? 1.09 : 1.04,
          x: attackerSide === 'left' ? -18 : 18,
          y: isHeavy ? -10 : -4,
        });

        setFloatingDmg({
          id: key,
          side: attackerSide === 'left' ? 'right' : 'left',
          value: isHeavy ? 480 : 195,
          crit: isHeavy,
        });

        if (isHeavy) {
          setImpactFrameKey(`imp-${key}`);
          if (!muted) playHakiConquerorBoomSfx();
          schedule(() => setImpactFrameKey(null), 180);
        }

        if (!muted) {
          playFighterAttackSfx(attackerId, isHeavy ? 6 : 2);
          if (isHeavy) playCriticalHitSfx();
        }
      }, 220);

      schedule(() => {
        setCameraAnim({ scale: 1, x: 0, y: 0 });
      }, 480);

      schedule(() => {
        setLeftPose('idle');
        setRightPose('idle');
        setFloatingDmg(null);
      }, 900);
    },
    [leftFighter, muted, phase, rightFighter, schedule],
  );

  const triggerDramaticKo = useCallback(() => {
    const key = `ko-${Date.now()}`;
    setActionKey(key);
    setLeftPose('ultimate');
    setRightPose('ko');
    setRightHp(0);
    setImpactFrameKey(key);
    vfxRef.current?.spawnHakiClash();
    vfxRef.current?.spawnBurst({
      xFrac: 0.72,
      yFrac: 0.54,
      color: '#FACC15',
      secondaryColor: '#EF4444',
      isHaki: true,
      isHeavy: true,
      isSlash: true,
      direction: 1,
    });
    setDramaticKoWinner(getFighterPreset(leftFighter).name);
    if (!muted) {
      playHakiConquerorBoomSfx();
      playDramaticKoSfx();
    }
    schedule(() => setImpactFrameKey(null), 200);
    schedule(() => {
      setLeftPose('victory');
    }, 650);
    schedule(() => {
      setDramaticKoWinner(null);
    }, 2400);
  }, [leftFighter, muted, schedule]);

  const triggerUltimateCutscene = useCallback(
    (attackerSide: BattleSide, isKo = false) => {
      const attackerId = attackerSide === 'left' ? leftFighter : rightFighter;
      const defenderSide: BattleSide = attackerSide === 'left' ? 'right' : 'left';
      const preset = getFighterPreset(attackerId);
      const now = Date.now();
      const ultEvent: BattleAttackEvent = {
        id: `ult-${attackerSide}-${now}`,
        attackerSide,
        defenderSide,
        playerId: `preview-${attackerSide}`,
        playerName: attackerSide === 'left' ? `TEAM RED • ${preset.name}` : `TEAM BLUE • ${preset.name}`,
        fighterId: attackerId,
        damage: 990,
        speedBonus: 180,
        combo: 10,
        isUltimate: true,
        isCritical: true,
        isKo,
        defenderHpAfter: isKo ? 0 : 12,
        timestampMs: now,
      };
      setActionKey(ultEvent.id);
      if (attackerSide === 'left') {
        setLeftPose('ultimate');
        setRightPose('hit');
      } else {
        setRightPose('ultimate');
        setLeftPose('hit');
      }
      setActiveUltAttack(ultEvent);
    },
    [leftFighter, rightFighter],
  );

  const handleUltCutsceneComplete = useCallback(() => {
    const finished = activeUltAttack;
    setActiveUltAttack(null);
    if (!finished) return;

    const targetX = finished.attackerSide === 'left' ? 0.72 : 0.28;
    const preset = getFighterPreset(finished.fighterId);
    vfxRef.current?.spawnHakiClash();
    vfxRef.current?.spawnBurst({
      xFrac: targetX,
      yFrac: 0.54,
      color: '#FACC15',
      secondaryColor: '#EF4444',
      isHaki: true,
      isHeavy: true,
      isSlash: finished.fighterId === 'ninja' || finished.fighterId === 'knight',
      direction: finished.attackerSide === 'left' ? 1 : -1,
    });
    setImpactFrameKey(`ult-end-${finished.id}`);
    schedule(() => setImpactFrameKey(null), 200);

    if (finished.attackerSide === 'left') {
      setRightHp((hp) => (finished.isKo ? 0 : Math.max(5, hp - 38)));
    } else {
      setLeftHp((hp) => (finished.isKo ? 0 : Math.max(5, hp - 38)));
    }

    if (!muted) {
      playHakiConquerorBoomSfx();
      if (finished.isKo) playDramaticKoSfx();
    }

    if (finished.isKo) {
      setLeftPose(finished.attackerSide === 'left' ? 'victory' : 'ko');
      setRightPose(finished.attackerSide === 'right' ? 'victory' : 'ko');
      setDramaticKoWinner(preset.name);
      schedule(() => setDramaticKoWinner(null), 2400);
    } else {
      schedule(() => {
        setLeftPose('idle');
        setRightPose('idle');
      }, 600);
    }
  }, [activeUltAttack, muted, schedule]);

  const resetPvp = useCallback(() => {
    clearTimers();
    setAutoPlaying(false);
    setPhase(1);
    setLeftHp(100);
    setRightHp(100);
    setLeftPose('idle');
    setRightPose('idle');
    setActiveUltAttack(null);
    setEyeCutIn(null);
    setVsClash(null);
    setPhaseBanner(null);
    setImpactFrameKey(null);
    setDramaticKoWinner(null);
    setFloatingDmg(null);
    setCameraAnim({ scale: 1, x: 0, y: 0 });
    stopBattlePhaseBgm();
    setBgmActive(false);
  }, [clearTimers]);

  const runAutoShowcase = useCallback(() => {
    clearTimers();
    if (!muted) {
      cutsceneRef.current?.unlockVideoAudio();
    }
    setAutoPlaying(true);
    setPhase(1);
    setLeftHp(100);
    setRightHp(100);
    setLeftPose('idle');
    setRightPose('idle');
    setActiveUltAttack(null);
    setDramaticKoWinner(null);

    // 0.0s: VS CLASH + Phase 1 BGM
    triggerVsClash();
    // 1.9s: Left normal attack
    schedule(() => triggerAttack('left', false, false), 1900);
    // 3.1s: Right counter attack
    schedule(() => triggerAttack('right', false, false), 3100);
    // 4.4s: Phase 2 Haki Awakening!
    schedule(() => triggerPhase(2), 4400);
    // 6.2s: Left Heavy Eye Cut-In + B&W Impact Frame!
    schedule(() => triggerAttack('left', true, true), 6200);
    // 7.9s: Phase 3 Final Climax!
    schedule(() => triggerPhase(3), 7900);
    // 9.7s: FULL-SCREEN ANIME ULTIMATE CUTSCENE -> DRAMATIC K.O. FINISH!!
    schedule(() => triggerUltimateCutscene('left', true), 9700);
    schedule(() => setAutoPlaying(false), 16200);
  }, [clearTimers, muted, schedule, triggerAttack, triggerPhase, triggerUltimateCutscene, triggerVsClash]);

  // ── Boss Raid Trigger Helpers ──
  const triggerBossHit = (mode: 'normal' | 'crit' | 'shield' | 'ult') => {
    const heroRoster: Array<{ id: string; name: string; fighterId: FighterId }> = [
      { id: 'p1', name: 'น้องม่อน (Striker)', fighterId: 'striker' },
      { id: 'p2', name: 'น้องแพท (Ninja)', fighterId: 'ninja' },
      { id: 'p3', name: 'น้องภูมิ (Knight)', fighterId: 'knight' },
      { id: 'p4', name: 'น้องฟ้า (Brawler)', fighterId: 'brawler' },
    ];
    const seq = bossHitSeqRef.current++;
    const actor = heroRoster[seq % heroRoster.length];
    const dmg =
      mode === 'ult' ? 2400 : mode === 'crit' ? 980 : mode === 'shield' ? 760 : 320;
    const item: BossRaidHitFeedItem = {
      id: seq,
      playerId: actor.id,
      playerName: actor.name,
      fighterId: actor.fighterId,
      damage: dmg,
      isCritical: mode === 'crit' || mode === 'ult',
      isShieldBreak: mode === 'shield',
      isTeamUltimate: mode === 'ult',
      laneIndex: seq % 4,
      xPercent: 64 + (seq % 3) * 7,
      yPercent: 28 + (seq % 3) * 9,
    };
    setHitFeed((prev) => [...prev.slice(-10), item]);
    setBossHitTick((n) => n + 1);
    if (mode === 'crit' || mode === 'ult') setBossCritTick((n) => n + 1);
    if (mode === 'shield') setBossShield(0);
    if (mode === 'ult') {
      setTeamUltCinematic({
        id: seq,
        casterName: actor.name,
        fighterId: actor.fighterId,
        damage: dmg,
        isCritical: true,
      });
      schedule(() => setTeamUltCinematic(null), 4600);
    }
    setBossHp((hp) => {
      const next = Math.max(0, hp - dmg);
      if (next === 0) setBossStatus('victory');
      return next;
    });
  };

  const triggerBossPhase = (p: BossPhase) => {
    setBossPhase(p);
    setBossStatus('playing');
    if (p === 1) setBossHp(14200);
    if (p === 2) setBossHp(8400);
    if (p === 3) setBossHp(3200);
    if (p >= 2) {
      setBossPhaseBanner(p);
      schedule(() => setBossPhaseBanner(null), 1800);
    }
  };

  const bossHud = makeBossHud(bossHp, bossPhase, bossShield, bossStatus);

  return (
    <div className="min-h-screen bg-[#06070F] text-white flex flex-col">
      {/* Top Studio Header */}
      <header className="border-b border-white/10 bg-[#0B0E1A]/95 backdrop-blur px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-amber-500 flex items-center justify-center shadow-lg shadow-red-600/30">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-black tracking-wide text-white">
              ANIME BATTLE SHOWCASE • ทดสอบกราฟิก อนิเมชั่น และเสียง
            </h1>
            <p className="text-[11px] text-slate-400">
              กดปุ่มด้านล่างเพื่อดูเอฟเฟกต์สไตล์ One Piece (ไม่ต้องล็อกอิน ไม่ต้องเชื่อมมือถือ 2 เครื่อง)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-slate-900 p-1 border border-white/10">
            <button
              type="button"
              onClick={() => {
                setTab('pvp');
                stopBattlePhaseBgm();
                setBgmActive(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-black transition ${
                tab === 'pvp'
                  ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ⚔️ Live Battle PvP
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('boss');
                stopBattlePhaseBgm();
                setBgmActive(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-black transition ${
                tab === 'boss'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🐉 Boss Raid
            </button>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
              muted
                ? 'bg-slate-900 border-slate-700 text-slate-400'
                : 'bg-amber-500/15 border-amber-400/50 text-amber-300'
            }`}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{muted ? 'ปิดเสียงอยู่' : 'เปิดเสียง'}</span>
          </button>
        </div>
      </header>

      {tab === 'pvp' ? (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-4 flex flex-col gap-4">
          {/* HERO ACTION BAR: 1-CLICK FULL ANIME SEQUENCE */}
          <div className="rounded-2xl bg-gradient-to-r from-red-950/70 via-[#150A14] to-amber-950/50 border border-red-500/40 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={runAutoShowcase}
                disabled={autoPlaying}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 hover:brightness-110 disabled:opacity-60 text-white text-sm font-black shadow-lg shadow-red-600/30 flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>
                  {autoPlaying
                    ? 'กำลังเล่นฉากสู้เต็มรูปแบบ + คัทซีนอัลติเมท...'
                    : '🎬 กดดูฉากสู้เต็มรูปแบบ + คัทซีนอัลติเมท (16 วิ + เสียงครบ)'}
                </span>
              </button>

              <button
                type="button"
                onClick={toggleBgm}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-black cursor-pointer ${
                  bgmActive
                    ? 'bg-red-500/20 border-red-400 text-red-200'
                    : 'bg-slate-900 border-white/15 text-slate-200 hover:bg-slate-800'
                }`}
              >
                {bgmActive ? '⏹️ หยุดเพลง BGM' : '🥁 เปิดเพลง BGM 3 เฟส'}
              </button>

              <button
                type="button"
                onClick={resetPvp}
                className="px-3 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>รีเซ็ต</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-black">
              <span className="text-slate-400">เฟสปัจจุบัน:</span>
              <span
                className={`px-2.5 py-1 rounded-full border ${
                  phase === 3
                    ? 'bg-red-600/30 border-red-400 text-amber-300'
                    : phase === 2
                    ? 'bg-orange-500/25 border-orange-400 text-orange-200'
                    : 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                }`}
              >
                {phase === 3
                  ? '⚡ PHASE 3: FINAL CLIMAX (168 BPM)'
                  : phase === 2
                  ? '🔥 PHASE 2: HAKI AWAKENING (150 BPM)'
                  : '⚔️ PHASE 1: BATTLE CLASH (132 BPM)'}
              </span>
            </div>
          </div>

          {/* LIVE ANIME BATTLE STAGE */}
          <div className="relative w-full aspect-[16/9] max-h-[540px] rounded-3xl overflow-hidden border-2 border-red-500/40 bg-black shadow-[0_0_60px_rgba(220,38,38,0.25)]">
            {/* Dynamic Camera Wrapper */}
            <motion.div
              animate={cameraAnim}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className="relative w-full h-full"
            >
              {/* Arena Stage Background */}
              <img
                src={stageTheme.src}
                alt={stageTheme.nameTh}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    phase === 3
                      ? 'radial-gradient(circle at 50% 45%, rgba(220,38,38,0.18), rgba(4,4,10,0.72) 85%)'
                      : phase === 2
                      ? 'radial-gradient(circle at 50% 45%, rgba(245,158,11,0.12), rgba(4,4,10,0.62) 85%)'
                      : 'linear-gradient(180deg, rgba(4,6,14,0.45) 0%, rgba(4,6,14,0.12) 45%, rgba(4,6,14,0.75) 100%)',
                }}
              />

              {/* Top HP Bars */}
              <div className="absolute inset-x-4 sm:inset-x-8 top-4 z-20 grid grid-cols-11 items-center gap-2">
                <div className="col-span-5">
                  <div className="flex justify-between text-xs font-black mb-1 drop-shadow">
                    <span className="text-amber-300">{getFighterPreset(leftFighter).name}</span>
                    <span className="font-mono text-white">{leftHp}%</span>
                  </div>
                  <div className="h-4 rounded-full bg-black/75 border-2 border-amber-400/70 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-red-600 via-orange-500 to-amber-400 transition-all duration-300"
                      style={{ width: `${leftHp}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-1 text-center font-black text-lg sm:text-2xl text-amber-300 drop-shadow-[0_2px_8px_rgba(239,68,68,0.9)]">
                  VS
                </div>
                <div className="col-span-5">
                  <div className="flex justify-between text-xs font-black mb-1 drop-shadow">
                    <span className="font-mono text-white">{rightHp}%</span>
                    <span className="text-sky-300">{getFighterPreset(rightFighter).name}</span>
                  </div>
                  <div className="h-4 rounded-full bg-black/75 border-2 border-sky-400/70 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-sky-500 via-indigo-500 to-purple-500 ml-auto transition-all duration-300"
                      style={{ width: `${rightHp}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Left & Right Fighters */}
              <div className="absolute inset-x-8 sm:inset-x-20 bottom-6 sm:bottom-10 z-20 flex items-end justify-between pointer-events-none">
                <FighterSprite
                  fighterId={leftFighter}
                  side="left"
                  pose={leftPose}
                  actionKey={actionKey}
                  battlePhase={phase}
                  skillMotion={leftFighter === 'knight' ? 'flying_dive' : 'rising_uppercut'}
                />
                <FighterSprite
                  fighterId={rightFighter}
                  side="right"
                  pose={rightPose}
                  actionKey={actionKey}
                  battlePhase={phase}
                  skillMotion={rightFighter === 'ninja' ? 'shadow_blitz' : 'dash_flurry'}
                />
              </div>

              {/* Floating Damage Pop */}
              {floatingDmg && (
                <motion.div
                  key={floatingDmg.id}
                  initial={{ opacity: 0, scale: 0.5, y: 12 }}
                  animate={{ opacity: [0, 1, 1, 0], scale: [0.6, 1.35, 1.1], y: -56 }}
                  transition={{ duration: 0.75 }}
                  className={`absolute top-[34%] z-35 font-black pointer-events-none drop-shadow-[0_4px_0_#000] ${
                    floatingDmg.side === 'left' ? 'left-[22%]' : 'right-[22%]'
                  } ${floatingDmg.crit ? 'text-4xl sm:text-5xl text-amber-300' : 'text-3xl text-white'}`}
                >
                  {floatingDmg.crit ? '⚡ CRIT ' : ''}-{floatingDmg.value}
                </motion.div>
              )}

              {/* 60FPS CONQUEROR'S HAKI VFX CANVAS */}
              <AnimeBattleVfxCanvas ref={vfxRef} phase={phase} />

              {/* ONE PIECE IMPACT FRAME + EYE CUT-IN + VS CLASH + PHASE BANNER + K.O. */}
              <AnimeImpactOverlay
                impactFrameKey={impactFrameKey}
                eyeCutIn={eyeCutIn}
                vsClash={vsClash}
                phaseBanner={phaseBanner}
                dramaticKoWinner={dramaticKoWinner}
              />
            </motion.div>
          </div>

          {/* MANUAL TEST CONTROLS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {/* Combat Triggers */}
            <div className="rounded-2xl bg-[#0E1220] border border-white/10 p-3.5 space-y-2.5">
              <div className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Swords className="w-4 h-4" />
                <span>กดทดสอบท่าโจมตี & Cut-In</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => triggerAttack('left', false, false)}
                  className="px-3 py-2 rounded-xl bg-sky-600/25 hover:bg-sky-600/40 border border-sky-400/40 text-xs font-black cursor-pointer"
                >
                  🥊 ซ้ายตีปกติ
                </button>
                <button
                  type="button"
                  onClick={() => triggerAttack('right', false, false)}
                  className="px-3 py-2 rounded-xl bg-purple-600/25 hover:bg-purple-600/40 border border-purple-400/40 text-xs font-black cursor-pointer"
                >
                  ⚔️ ขวาตีโต้กลับ
                </button>
                <button
                  type="button"
                  onClick={() => triggerAttack('left', true, true)}
                  className="px-3 py-2 rounded-xl bg-red-600/35 hover:bg-red-600/55 border border-amber-400/60 text-xs font-black text-amber-200 cursor-pointer"
                >
                  👁️ ซ้าย Eye Cut-In + ฮาคิ!
                </button>
                <button
                  type="button"
                  onClick={() => triggerAttack('right', true, true)}
                  className="px-3 py-2 rounded-xl bg-red-600/35 hover:bg-red-600/55 border border-amber-400/60 text-xs font-black text-amber-200 cursor-pointer"
                >
                  👁️ ขวา Eye Cut-In + ฮาคิ!
                </button>
                <button
                  type="button"
                  onClick={() => triggerUltimateCutscene('left', false)}
                  className="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-red-600 hover:brightness-110 border border-amber-200/70 text-xs font-black text-white shadow cursor-pointer"
                >
                  🎬 คัทซีนอัลติเมท (ซ้าย)
                </button>
                <button
                  type="button"
                  onClick={() => triggerUltimateCutscene('right', false)}
                  className="px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-110 border border-sky-200/70 text-xs font-black text-white shadow cursor-pointer"
                >
                  🎬 คัทซีนอัลติเมท (ขวา)
                </button>
                <button
                  type="button"
                  onClick={triggerVsClash}
                  className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/50 text-xs font-black cursor-pointer"
                >
                  💥 จอเปิดศึก VS CLASH
                </button>
                <button
                  type="button"
                  onClick={triggerDramaticKo}
                  className="px-3 py-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 hover:brightness-110 text-xs font-black cursor-pointer"
                >
                  🏆 DRAMATIC K.O.!!
                </button>
              </div>
            </div>

            {/* Battle Phases + Arena Stage */}
            <div className="rounded-2xl bg-[#0E1220] border border-white/10 p-3.5 space-y-2.5">
              <div className="text-xs font-black text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4" />
                <span>เลือก Battle Phase & สนามรบ</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {([1, 2, 3] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => triggerPhase(p)}
                    className={`py-2 rounded-xl border text-xs font-black cursor-pointer ${
                      phase === p
                        ? 'bg-red-600 border-amber-300 text-white shadow'
                        : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    Phase {p}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {BATTLE_ARENA_STAGES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStageId(st.id)}
                    className={`p-1.5 rounded-xl border text-[11px] font-bold truncate cursor-pointer ${
                      stageId === st.id
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {st.nameTh}
                  </button>
                ))}
              </div>
            </div>

            {/* Fighter Pickers */}
            <div className="rounded-2xl bg-[#0E1220] border border-white/10 p-3.5 space-y-2.5">
              <div className="text-xs font-black text-sky-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>เปลี่ยนตัวละครซ้าย / ขวา</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-400 w-10">ซ้าย:</span>
                  <div className="flex-1 grid grid-cols-4 gap-1">
                    {FIGHTER_ROSTER.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setLeftFighter(f.id)}
                        className={`py-1.5 rounded-lg border text-[10px] font-black capitalize cursor-pointer ${
                          leftFighter === f.id
                            ? 'bg-amber-500 text-slate-950 border-white'
                            : 'bg-slate-900 border-white/10 text-slate-300'
                        }`}
                      >
                        {f.id}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-400 w-10">ขวา:</span>
                  <div className="flex-1 grid grid-cols-4 gap-1">
                    {FIGHTER_ROSTER.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setRightFighter(f.id)}
                        className={`py-1.5 rounded-lg border text-[10px] font-black capitalize cursor-pointer ${
                          rightFighter === f.id
                            ? 'bg-sky-400 text-slate-950 border-white'
                            : 'bg-slate-900 border-white/10 text-slate-300'
                        }`}
                      >
                        {f.id}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      ) : (
        /* ── BOSS RAID LIVE PREVIEW TAB ── */
        <main className="flex-1 flex flex-col">
          <div className="bg-[#0E1220] border-b border-white/10 px-4 py-2.5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => triggerBossHit('normal')}
              className="px-3.5 py-2 rounded-xl bg-sky-600/30 hover:bg-sky-600/50 border border-sky-400/50 text-xs font-black cursor-pointer"
            >
              ⚔️ ฮีโร่วิ่งพุ่งตีบอส (Attack Pose)
            </button>
            <button
              type="button"
              onClick={() => triggerBossHit('ult')}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:brightness-110 border border-amber-200 text-xs font-black text-white shadow cursor-pointer"
            >
              🌟 คัทซีน TEAM ULTIMATE ทั้งห้อง!
            </button>
            <button
              type="button"
              onClick={() => triggerBossHit('crit')}
              className="px-3.5 py-2 rounded-xl bg-amber-500/25 hover:bg-amber-500/45 border border-amber-400 text-xs font-black text-amber-200 cursor-pointer"
            >
              ⚡ ฮาคิ CRITICAL + Eye Cut-In + Impact Frame
            </button>
            <button
              type="button"
              onClick={() => {
                setBossShield(2400);
                schedule(() => triggerBossHit('shield'), 350);
              }}
              className="px-3.5 py-2 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/50 border border-cyan-400 text-xs font-black flex items-center gap-1 cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>ทำลายเกราะบอส (Shield Break)</span>
            </button>
            <button
              type="button"
              onClick={() => triggerBossPhase(1)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/15 text-xs font-black cursor-pointer"
            >
              Phase 1 (โคลอสเซียม)
            </button>
            <button
              type="button"
              onClick={() => triggerBossPhase(2)}
              className="px-3 py-2 rounded-xl bg-red-600/35 hover:bg-red-600/55 border border-red-400 text-xs font-black cursor-pointer"
            >
              🔥 Phase 2 (พายุฮาคิ!)
            </button>
            <button
              type="button"
              onClick={() => triggerBossPhase(3)}
              className="px-3 py-2 rounded-xl bg-purple-600/40 hover:bg-purple-600/60 border border-purple-400 text-xs font-black cursor-pointer"
            >
              💀 Phase 3 (Final Climax)
            </button>
            <button
              type="button"
              onClick={() => {
                setBossHp(0);
                setBossStatus('victory');
              }}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-red-600 text-xs font-black flex items-center gap-1 cursor-pointer"
            >
              <Skull className="w-3.5 h-3.5" />
              <span>ปิดฉากชนะบอส!</span>
            </button>
          </div>

          <BossRaidStage
            hud={bossHud}
            settings={{ ...DEFAULT_BOSS_RAID_SETTINGS, muted }}
            hitFeed={hitFeed}
            missFeed={[]}
            bossHitTick={bossHitTick}
            bossCritTick={bossCritTick}
            bossCastTick={0}
            phaseBanner={bossPhaseBanner}
            teamUltCinematic={teamUltCinematic}
            isLoadingRematch={false}
            onRematch={() => triggerBossPhase(1)}
            onBackToLobby={() => triggerBossPhase(1)}
          />
        </main>
      )}

      {/* REAL PRODUCTION FULL-SCREEN ANIME ULTIMATE CUTSCENE (VIDEO + ART + STEREO AUDIO) */}
      <UltimateCutscene
        ref={cutsceneRef}
        attack={activeUltAttack}
        soundOn={!muted}
        onComplete={handleUltCutsceneComplete}
      />
    </div>
  );
}
