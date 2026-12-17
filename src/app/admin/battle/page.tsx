'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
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
import ArcadeModeBar from '@/components/battle/ArcadeModeBar';
import BattleHud from '@/components/battle/BattleHud';
import BattleVfxLayer from '@/components/battle/BattleVfxLayer';
import BattleVictoryOverlay from '@/components/battle/BattleVictoryOverlay';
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
import {
  FighterSprite,
  type FighterPose,
} from '@/components/battle/FighterSprite';
import {
  BATTLE_ARENA_STAGES,
  BATTLE_CONSTANTS,
  BATTLE_TEAM_SIZES,
  FIGHTER_ROSTER,
  getBattleStageTheme,
  getFighterPreset,
  type BattleAttackEvent,
  type BattleMatchState,
  type BattleQuestion,
  type BattleSide,
  type BattleStageId,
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
  setMatchTeamSize,
  startMatch,
} from '@/lib/battle/battleEngine';
import { createBattleChannel, type BattleChannelHandle } from '@/lib/battle/battleRealtime';
import {
  playCriticalHitSfx,
  playDramaticKoSfx,
  playEyeCutInSfx,
  playFightStartSfx,
  playHakiConquerorBoomSfx,
  playKoFinishSfx,
  playPhaseAwakenSfx,
  playSkillMultiHitSfx,
  playStunBuzzSfx,
  playVsClashSfx,
  setBattlePhaseBgmLevel,
  startBattlePhaseBgm,
  stopBattlePhaseBgm,
} from '@/lib/battle/battleAudio';
import { resolveFighterSkill, type FighterSkillSpec } from '@/lib/battle/battleSkills';
import { isSoundEnabled, setSoundEnabled } from '@/utils/soundEffects';

const CHOICE_STYLES = [
  { label: 'A', bg: 'bg-rose-600 border-rose-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'B', bg: 'bg-sky-600 border-sky-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'C', bg: 'bg-amber-400 border-amber-200 text-slate-950', badge: 'bg-slate-950/85 text-amber-300' },
  { label: 'D', bg: 'bg-emerald-600 border-emerald-400 text-white', badge: 'bg-black/30 text-white' },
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
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${style.badge}`}>
                    {style.label}
                  </span>
                  <span className="text-xs sm:text-sm font-black leading-snug break-words whitespace-normal">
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

function ProjectorSquadPanel({
  side,
  players,
  recentHits,
  lastAttackerId,
}: {
  side: BattleSide;
  players: ReturnType<typeof getPlayersOnSide>;
  recentHits: Array<{ id: string; playerName: string; skillName: string; damage: number; isUltimate: boolean }>;
  lastAttackerId: string | null;
}) {
  const isLeft = side === 'left';
  const ranked = [...players].sort(
    (a, b) => b.totalDamage - a.totalDamage || b.correctCount - a.correctCount,
  );

  return (
    <div
      className={`rounded-2xl border-2 p-3.5 sm:p-4 backdrop-blur-md flex flex-col gap-2.5 ${
        isLeft
          ? 'bg-slate-950/85 border-sky-500/50'
          : 'bg-slate-950/85 border-rose-500/50'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-md text-[11px] font-black uppercase ${
              isLeft ? 'bg-sky-500 text-slate-950' : 'bg-rose-500 text-white'
            }`}
          >
            {isLeft ? 'TEAM 1' : 'TEAM 2'}
          </span>
          <span className="text-xs sm:text-sm font-black text-white">
            กำลังรุมโจมตีพร้อมกัน ({players.length} คน)
          </span>
        </div>
        <span className="text-[11px] font-bold text-amber-300">📱 ตอบโจทย์บนมือถือของตนเอง</span>
      </div>

      {/* Live Attack Ticker */}
      <div className="min-h-8 flex flex-wrap gap-1.5 items-center">
        {recentHits.length > 0 ? (
          recentHits.map((h) => (
            <span
              key={h.id}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-black border ${
                h.isUltimate
                  ? 'bg-amber-400 text-slate-950 border-amber-200'
                  : 'bg-slate-900 text-slate-200 border-slate-700'
              }`}
            >
              ⚔️ {h.playerName} -{h.damage}
            </span>
          ))
        ) : (
          <span className="text-xs text-slate-500 font-bold">รอการโจมตีจากสมาชิกในทีม...</span>
        )}
      </div>

      {/* Live Team Damage Roster */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-1">
        {ranked.map((p, idx) => {
          const pPreset = getFighterPreset(p.fighterId);
          const acc = p.totalAnswered > 0 ? Math.round((p.correctCount / p.totalAnswered) * 100) : 0;
          const isHitting = lastAttackerId === p.playerId;
          return (
            <div
              key={p.playerId}
              className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border text-xs transition-all ${
                isHitting
                  ? 'bg-amber-500/20 border-amber-400 scale-[1.02]'
                  : 'bg-slate-900/90 border-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-[11px] font-black text-amber-300 w-5 shrink-0">
                  {idx === 0 ? '👑' : `#${idx + 1}`}
                </span>
                <img
                  src={pPreset.spriteSrc}
                  alt={pPreset.name}
                  className="w-7 h-7 object-contain shrink-0"
                />
                <span className="font-bold text-white truncate">{p.name}</span>
              </div>
              <div className="text-right font-mono shrink-0">
                <div className="text-[11px] font-black text-sky-300">{p.totalDamage} DMG</div>
                <div className="text-[10px] text-emerald-300">
                  {p.correctCount}/{p.totalAnswered} ({acc}%)
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminBattleHostPage() {
  const [teamSize, setTeamSize] = useState<BattleTeamSize>(1);
  const [roomCode, setRoomCode] = useState<string>(() => createRoomCode());
  const [joinUrl, setJoinUrl] = useState<string>('');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [channelStatus, setChannelStatus] = useState<string>('CONNECTING');
  const [questionsLoading, setQuestionsLoading] = useState<boolean>(true);
  const [questionsError, setQuestionsError] = useState<string | null>(null);
  const [stagesCovered, setStagesCovered] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [stageId, setStageId] = useState<BattleStageId>('pirate-storm');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [rematchLoading, setRematchLoading] = useState<boolean>(false);

  const [matchState, setMatchState] = useState<BattleMatchState>(() =>
    createInitialMatchState({ roomCode, teamSize: 1, questions: [] }),
  );
  const matchStateRef = useRef<BattleMatchState>(matchState);
  const channelRef = useRef<BattleChannelHandle | null>(null);
  const arenaContainerRef = useRef<HTMLDivElement | null>(null);
  const cutsceneRef = useRef<UltimateCutsceneHandle | null>(null);
  const vfxCanvasRef = useRef<AnimeBattleVfxCanvasHandle | null>(null);

  // Anime Battle Phase & Game-Feel Juice States
  const [battlePhase, setBattlePhase] = useState<BattlePhaseLevel>(1);
  const prevPhaseRef = useRef<BattlePhaseLevel>(1);
  const [phaseBanner, setPhaseBanner] = useState<BattlePhaseLevel | null>(null);
  const [impactFrameKey, setImpactFrameKey] = useState<string | null>(null);
  const [eyeCutIn, setEyeCutIn] = useState<ActiveEyeCutIn | null>(null);
  const [vsClash, setVsClash] = useState<ActiveVsClash | null>(null);
  const [dramaticKoWinner, setDramaticKoWinner] = useState<string | null>(null);

  // Visual FX states
  const [activeAttack, setActiveAttack] = useState<BattleAttackEvent | null>(null);
  const [activeSkill, setActiveSkill] = useState<FighterSkillSpec | null>(null);
  const [leftPose, setLeftPose] = useState<FighterPose>('idle');
  const [rightPose, setRightPose] = useState<FighterPose>('idle');
  const [leftDisplayFighter, setLeftDisplayFighter] = useState<'striker' | 'brawler' | 'ninja' | 'knight' | null>(null);
  const [rightDisplayFighter, setRightDisplayFighter] = useState<'striker' | 'brawler' | 'ninja' | 'knight' | null>(null);
  const [recentFeed, setRecentFeed] = useState<
    Array<{ id: string; side: BattleSide; playerId: string; playerName: string; skillName: string; damage: number; isUltimate: boolean }>
  >([]);
  const stageShakeControls = useAnimationControls();
  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  const fxTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastNormalFxAtRef = useRef<number>(0);

  const updateMatchState = useCallback((next: BattleMatchState) => {
    matchStateRef.current = next;
    setMatchState(next);
  }, []);

  useEffect(() => {
    setSoundOn(isSoundEnabled());
    // Preload all 4 fighters' Ultimate art, Eye Cut-Ins, Action Attack poses & Arena stages for 0ms lag
    for (const fighter of FIGHTER_ROSTER) {
      for (const src of [fighter.ultimateArtSrc, fighter.cutInSrc, fighter.attackSpriteSrc]) {
        const img = new window.Image();
        img.src = src;
      }
    }
    for (const stage of BATTLE_ARENA_STAGES) {
      const img = new window.Image();
      img.src = stage.src;
    }
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      stopBattlePhaseBgm();
    };
  }, []);

  // Compute & trigger Battle Phase transitions (Phase 1 Clash -> Phase 2 Haki Awakening -> Phase 3 Final Climax)
  useEffect(() => {
    if (matchState.status !== 'playing') {
      stopBattlePhaseBgm();
      return;
    }
    const leftPct = (matchState.sides.left.hp / Math.max(1, matchState.sides.left.maxHp)) * 100;
    const rightPct = (matchState.sides.right.hp / Math.max(1, matchState.sides.right.maxHp)) * 100;
    const minHpPct = Math.min(leftPct, rightPct);
    const maxCombo = Math.max(matchState.sides.left.combo, matchState.sides.right.combo);

    const nextPhase: BattlePhaseLevel =
      minHpPct <= 25 ? 3 : minHpPct <= 50 || maxCombo >= 5 ? 2 : 1;

    setBattlePhase(nextPhase);
    setBattlePhaseBgmLevel(nextPhase);

    if (nextPhase > prevPhaseRef.current) {
      prevPhaseRef.current = nextPhase;
      setPhaseBanner(nextPhase);
      setImpactFrameKey(`phase-${nextPhase}-${Date.now()}`);
      vfxCanvasRef.current?.spawnHakiClash();
      playPhaseAwakenSfx(nextPhase as 2 | 3);
      const t = setTimeout(() => setPhaseBanner(null), 2150);
      return () => clearTimeout(t);
    }
  }, [matchState]);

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
    const skill = resolveFighterSkill(atk.fighterId, atk.combo);

    // Always append to live squad feed so every teammate sees their name pop up!
    setRecentFeed((prev) => [
      {
        id: atk.id,
        side: atk.attackerSide,
        playerId: atk.playerId,
        playerName: atk.playerName,
        skillName: skill.name,
        damage: atk.damage,
        isUltimate: atk.isUltimate,
      },
      ...prev,
    ].slice(0, 12));

    // In Squad mode, throttle normal dash animations slightly (360ms) so 20 concurrent phones stay 60fps smooth
    const now = Date.now();
    if (!atk.isUltimate && !atk.isKo && now - lastNormalFxAtRef.current < 360) {
      return;
    }
    lastNormalFxAtRef.current = now;

    if (fxTimeoutRef.current) clearTimeout(fxTimeoutRef.current);

    if (atk.attackerSide === 'left') {
      setLeftDisplayFighter(atk.fighterId);
    } else {
      setRightDisplayFighter(atk.fighterId);
    }

    setActiveAttack(atk);
    setActiveSkill(skill);

    const preset = getFighterPreset(atk.fighterId);
    const fromLeft = atk.attackerSide === 'left';
    const isSlash =
      skill.sfxProfile === 'katana_blitz' || skill.sfxProfile === 'blade_flurry';
    const isHighImpact =
      Boolean(atk.isCritical) || atk.isUltimate || atk.isKo || atk.combo >= 3 || prevPhaseRef.current >= 2;

    // 1. Directional Dynamic Camera Zoom + Recoil Shake (One Piece heavy impact feel!)
    const pushDir = fromLeft ? 1 : -1;
    void stageShakeControls.start({
      x: atk.isUltimate || atk.isKo
        ? [0, pushDir * 18, -pushDir * 16, pushDir * 12, -pushDir * 8, 0]
        : isHighImpact
          ? [0, pushDir * 12, -pushDir * 10, pushDir * 14, -pushDir * 8, 0]
          : [0, pushDir * 6, -pushDir * 6, pushDir * 8, -pushDir * 4, 0],
      y: atk.isUltimate || isHighImpact ? [0, -8, 8, -5, 4, 0] : [0, -3, 3, -2, 0],
      scale: isHighImpact ? [1, 1.07, 1.03, 1] : [1, 1.03, 1],
      transition: { duration: isHighImpact ? 0.56 : 0.44, delay: 0.1 },
    });

    // 2. Fire 60fps Conqueror's Haki Canvas VFX synced to each hit offset!
    if (!atk.isUltimate) {
      skill.hitOffsetsMs.forEach((offsetMs, idx) => {
        const isFinisher = idx === skill.hitOffsetsMs.length - 1;
        setTimeout(() => {
          vfxCanvasRef.current?.spawnBurst({
            xFrac: fromLeft ? 0.78 : 0.22,
            yFrac: 0.56 - (idx % 3) * 0.06,
            color: skill.vfxColor,
            secondaryColor: skill.vfxSecondary,
            isSlash,
            direction: fromLeft ? 1 : -1,
            isHaki: isHighImpact && isFinisher,
            isHeavy: isFinisher && (isHighImpact || atk.isKo),
          });
        }, offsetMs);
      });
    }

    // 3. Trigger Anime Eye Cut-In + Black-and-White Manga Impact Frame on Heavy/Combo/Critical hits!
    if (!atk.isUltimate && (atk.isCritical || atk.combo >= 3 || atk.isKo)) {
      setEyeCutIn({
        id: `cutin-${atk.id}`,
        fighterId: atk.fighterId,
        playerName: atk.playerName,
        moveName: skill.name,
        moveNameTh: skill.nameTh,
        side: atk.attackerSide,
        isCritical: Boolean(atk.isCritical) || prevPhaseRef.current >= 2,
      });
      playEyeCutInSfx();
      setTimeout(() => setEyeCutIn(null), 980);
    }

    if (!atk.isUltimate && (atk.isCritical || atk.isKo || (prevPhaseRef.current >= 2 && atk.combo >= 3))) {
      setTimeout(() => {
        setImpactFrameKey(`impact-${atk.id}`);
        playHakiConquerorBoomSfx();
      }, skill.hitOffsetsMs[skill.hitOffsetsMs.length - 1] ?? 260);
    }

    const attackerPose: FighterPose = atk.isUltimate ? 'ultimate' : 'attack';
    const defenderPose: FighterPose = atk.isKo ? 'ko' : 'hit';

    if (atk.attackerSide === 'left') {
      setLeftPose(attackerPose);
      setRightPose(defenderPose);
    } else {
      setRightPose(attackerPose);
      setLeftPose(defenderPose);
    }

    if (atk.isUltimate) {
      // Pause BGM briefly during the 5-second MP4 cutscene's stereo soundtrack!
      stopBattlePhaseBgm();
      if (atk.isKo) {
        setTimeout(() => {
          setDramaticKoWinner(atk.playerName || preset.name);
          setImpactFrameKey(`ko-${atk.id}`);
          playDramaticKoSfx();
        }, BATTLE_CONSTANTS.ULTIMATE_CUTSCENE_MS - 180);
      } else {
        setTimeout(() => {
          if (matchStateRef.current.status === 'playing' && isSoundEnabled()) {
            startBattlePhaseBgm(prevPhaseRef.current);
          }
        }, BATTLE_CONSTANTS.ULTIMATE_CUTSCENE_MS + 150);
      }
    } else if (atk.isKo) {
      playSkillMultiHitSfx(skill, atk.combo);
      setTimeout(() => {
        setDramaticKoWinner(atk.playerName || preset.name);
        setImpactFrameKey(`ko-${atk.id}`);
        vfxCanvasRef.current?.spawnHakiClash();
        playDramaticKoSfx();
      }, 420);
    } else {
      playSkillMultiHitSfx(skill, atk.combo);
    }

    const duration = atk.isUltimate
      ? BATTLE_CONSTANTS.ULTIMATE_CUTSCENE_MS + 120
      : skill.durationMs;
    fxTimeoutRef.current = setTimeout(() => {
      setActiveAttack(null);
      setActiveSkill(null);
      if (atk.isKo) {
        setLeftPose(atk.attackerSide === 'left' ? 'victory' : 'ko');
        setRightPose(atk.attackerSide === 'right' ? 'victory' : 'ko');
      } else {
        setLeftPose('idle');
        setRightPose('idle');
      }
    }, duration);
  }, [stageShakeControls]);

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
              ? ev.side === 'auto'
                ? 'ห้องนี้มีผู้เล่นครบทั้งสองฝั่งแล้ว'
                : `ฝั่ง${ev.side === 'left' ? 'ซ้าย (Team 1)' : 'ขวา (Team 2)'} เต็มแล้ว กรุณาเลือกอีกฝั่งหรือเลือกสุ่มทีม`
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
        const snapshot = buildSyncSnapshot(result.state, nowMs);

        if (result.isCorrect && result.attackEvent) {
          if (result.attackEvent.isCritical) {
            playCriticalHitSfx();
          }
          triggerAttackFx(result.attackEvent);
        } else {
          playStunBuzzSfx();
        }

        // Single broadcast carries full snapshot for all phones (cuts 10v10 Realtime traffic in half)
        await ch?.send({
          type: 'answer_result',
          playerId: ev.playerId,
          side: player.side,
          questionIndex: ev.questionIndex,
          isCorrect: Boolean(result.isCorrect),
          correctIndex: result.correctIndex ?? 0,
          damage: result.attackEvent?.damage ?? 0,
          isUltimate: Boolean(result.attackEvent?.isUltimate),
          isCritical: Boolean(result.attackEvent?.isCritical),
          stunMs: result.isCorrect ? 0 : BATTLE_CONSTANTS.STUN_MS,
          snapshot,
        });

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

  const resetVisualFx = useCallback(() => {
    if (fxTimeoutRef.current) {
      clearTimeout(fxTimeoutRef.current);
      fxTimeoutRef.current = null;
    }
    lastNormalFxAtRef.current = 0;
    setLeftPose('idle');
    setRightPose('idle');
    setLeftDisplayFighter(null);
    setRightDisplayFighter(null);
    setRecentFeed([]);
    setActiveAttack(null);
    setActiveSkill(null);
    setBattlePhase(1);
    prevPhaseRef.current = 1;
    setPhaseBanner(null);
    setImpactFrameKey(null);
    setEyeCutIn(null);
    setVsClash(null);
    setDramaticKoWinner(null);
    stopBattlePhaseBgm();
  }, []);

  const handleCreateNewRoom = () => {
    const nextCode = createRoomCode();
    setRoomCode(nextCode);
    resetVisualFx();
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

  const handleChangeTeamSize = async (nextSize: BattleTeamSize) => {
    if (matchStateRef.current.status !== 'lobby') return;
    const leftCount = getPlayersOnSide(matchStateRef.current, 'left').length;
    const rightCount = getPlayersOnSide(matchStateRef.current, 'right').length;
    if (leftCount > nextSize || rightCount > nextSize) {
      toast.error(`มีผู้เล่นอยู่ในห้องมากกว่า ${nextSize} คนต่อฝั่งแล้ว กรุณานำผู้เล่นออกหรือสร้างห้องใหม่`);
      return;
    }
    setTeamSize(nextSize);
    const updated = setMatchTeamSize(matchStateRef.current, nextSize);
    updateMatchState(updated);
    await channelRef.current?.send({
      type: 'state_sync',
      snapshot: buildSyncSnapshot(updated),
    });
  };

  const handleStartMatch = async () => {
    const started = startMatch(matchStateRef.current, Date.now());
    if (!started.ok) {
      toast.error(
        started.error === 'NO_QUESTIONS'
          ? 'ยังโหลดคำถามไม่เสร็จ กรุณารอสักครู่'
          : 'ต้องมีผู้เล่นอย่างน้อยฝั่งละ 1 คนก่อนเริ่มสู้ครับ',
      );
      return;
    }
    resetVisualFx();
    updateMatchState(started.state);
    playFightStartSfx();
    playVsClashSfx();
    const lp = getPlayersOnSide(started.state, 'left')[0];
    const rp = getPlayersOnSide(started.state, 'right')[0];
    setVsClash({
      id: `vs-${Date.now()}`,
      leftFighterId: lp?.fighterId ?? 'striker',
      rightFighterId: rp?.fighterId ?? 'brawler',
      leftName:
        started.state.teamSize > 1
          ? `ทีมซ้าย (${getPlayersOnSide(started.state, 'left').length} คน)`
          : lp?.name || 'Player 1',
      rightName:
        started.state.teamSize > 1
          ? `ทีมขวา (${getPlayersOnSide(started.state, 'right').length} คน)`
          : rp?.name || 'Player 2',
    });
    setTimeout(() => {
      setVsClash(null);
      vfxCanvasRef.current?.spawnHakiClash();
      if (matchStateRef.current.status === 'playing' && isSoundEnabled()) {
        startBattlePhaseBgm(1);
      }
    }, 1850);
    // Unlock persistent <video> audio inside this direct user click gesture (Safari/Chrome)
    cutsceneRef.current?.unlockVideoAudio();
    await channelRef.current?.send({
      type: 'state_sync',
      snapshot: buildSyncSnapshot(started.state),
    });
  };

  const handleRematch = async () => {
    cutsceneRef.current?.unlockVideoAudio();
    setRematchLoading(true);
    try {
      const fresh = await fetchMixedQuestions();
      const reset = resetForRematch(matchStateRef.current, fresh);
      const started = startMatch(reset, Date.now());
      if (started.ok) {
        resetVisualFx();
        updateMatchState(started.state);
        playFightStartSfx();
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
    resetVisualFx();
    updateMatchState(reset);
    await channelRef.current?.send({
      type: 'state_sync',
      snapshot: buildSyncSnapshot(reset),
    });
  };

  const handleForceFinish = async () => {
    const cur = matchStateRef.current;
    if (cur.status !== 'playing') return;
    resetVisualFx();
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
    playKoFinishSfx();
    await channelRef.current?.send({
      type: 'state_sync',
      snapshot: buildSyncSnapshot(finished),
    });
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
    if (next) {
      cutsceneRef.current?.unlockVideoAudio();
      if (matchStateRef.current.status === 'playing') {
        startBattlePhaseBgm(prevPhaseRef.current);
      }
    } else {
      stopBattlePhaseBgm();
    }
  };

  const handleToggleFullscreen = async () => {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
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

  const cutsceneElement = (
    <UltimateCutscene
      ref={cutsceneRef}
      attack={activeAttack?.isUltimate ? activeAttack : null}
      soundOn={soundOn}
      onComplete={() => {
        if (fxTimeoutRef.current) clearTimeout(fxTimeoutRef.current);
        setActiveAttack(null);
        setActiveSkill(null);
        if (activeAttack?.isKo) {
          setLeftPose(activeAttack.attackerSide === 'left' ? 'victory' : 'ko');
          setRightPose(activeAttack.attackerSide === 'right' ? 'victory' : 'ko');
        } else {
          setLeftPose('idle');
          setRightPose('idle');
        }
      }}
    />
  );

  // Active Arena / Finished View (full dark Street Fighter arcade presentation)
  if (matchState.status === 'playing' || matchState.status === 'finished') {
    const summary = matchState.status === 'finished' ? computeMatchSummary(matchState) : null;
    const effectiveLeftPose: FighterPose =
      matchState.status === 'playing' && leftStunned && leftPose === 'idle' ? 'stunned' : leftPose;
    const effectiveRightPose: FighterPose =
      matchState.status === 'playing' && rightStunned && rightPose === 'idle'
        ? 'stunned'
        : rightPose;

    return (
      <>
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

        {/* Street Fighter / One Piece Shonen Battle Stage (never key-remounted!) */}
        <motion.div
          animate={stageShakeControls}
          className={`relative w-full h-[270px] sm:h-[330px] lg:h-[380px] shrink-0 overflow-hidden border-y-2 transition-colors duration-500 ${
            battlePhase === 3
              ? 'border-red-500 shadow-[inset_0_0_80px_rgba(239,68,68,0.45)]'
              : battlePhase === 2
                ? 'border-amber-400/80 shadow-[inset_0_0_50px_rgba(239,68,68,0.28)]'
                : 'border-amber-400/35'
          }`}
        >
          {/* Active Anime Battle Stage Background */}
          <img
            src={getBattleStageTheme(stageId).src}
            alt={getBattleStageTheme(stageId).nameTh}
            className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700"
          />
          {/* Phase Dynamic Lighting Atmosphere (Calm -> Haki Crimson -> Final Climax Burn) */}
          <div
            className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
              battlePhase === 3
                ? 'bg-gradient-to-b from-red-950/55 via-red-900/15 to-slate-950/90'
                : battlePhase === 2
                  ? 'bg-gradient-to-b from-red-950/35 via-transparent to-slate-950/85'
                  : 'bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/85'
            }`}
          />

          {/* Live Battle Phase Pill Indicator */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-black tracking-widest uppercase border shadow-lg ${
                battlePhase === 3
                  ? 'bg-red-600/95 border-amber-300 text-white animate-pulse shadow-red-600/50'
                  : battlePhase === 2
                    ? 'bg-amber-500/90 border-red-400 text-slate-950 shadow-amber-500/40'
                    : 'bg-slate-950/80 border-slate-700 text-amber-300'
              }`}
            >
              {battlePhase === 3
                ? '🔥 PHASE 3 • FINAL CLIMAX'
                : battlePhase === 2
                  ? '⚡ PHASE 2 • HAKI AWAKENING'
                  : '⚔️ PHASE 1 • BATTLE CLASH'}
            </span>
          </div>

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

          {/* Fighters Standing on Battle Floor (Multi-Pose + Phase 2/3 Haki Aura!) */}
          <div className="relative z-10 max-w-6xl mx-auto h-full px-6 sm:px-14 pb-3 flex items-end justify-between">
            <FighterSprite
              fighterId={leftDisplayFighter ?? leftLead?.fighterId ?? 'striker'}
              side="left"
              pose={effectiveLeftPose}
              actionKey={activeAttack?.id ?? 'idle'}
              skillMotion={activeSkill?.motion}
              defenderReaction={activeSkill?.defenderReaction}
              battlePhase={battlePhase}
            />
            <FighterSprite
              fighterId={rightDisplayFighter ?? rightLead?.fighterId ?? 'brawler'}
              side="right"
              pose={effectiveRightPose}
              actionKey={activeAttack?.id ?? 'idle'}
              skillMotion={activeSkill?.motion}
              defenderReaction={activeSkill?.defenderReaction}
              battlePhase={battlePhase}
            />
          </div>

          {/* 60fps HTML5 Canvas Conqueror's Haki Lightning, Slashes, Sparks & Speed Lines */}
          <AnimeBattleVfxCanvas ref={vfxCanvasRef} phase={battlePhase} />

          {/* Damage Ticks & Technique Callouts */}
          <BattleVfxLayer attack={activeAttack} skill={activeSkill} />

          {/* One Piece B&W Impact Frame, Diagonal Eye Cut-In, VS Clash, Phase Banners & Dramatic K.O. */}
          <AnimeImpactOverlay
            impactFrameKey={impactFrameKey}
            eyeCutIn={eyeCutIn}
            vsClash={vsClash}
            phaseBanner={phaseBanner}
            dramaticKoWinner={dramaticKoWinner}
          />
        </motion.div>

        {/* Bottom Split Panel: 1v1 shows Live Questions, Squad (2v2..10v10) shows Live Team Leaderboard & Hit Feed */}
        <div className="flex-1 bg-[#090B16] px-3 sm:px-6 py-3">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 h-full">
            {matchState.teamSize === 1 ? (
              <>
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
              </>
            ) : (
              <>
                <ProjectorSquadPanel
                  side="left"
                  players={leftPlayers}
                  recentHits={recentFeed.filter((h) => h.side === 'left').slice(0, 4)}
                  lastAttackerId={activeAttack?.attackerSide === 'left' ? activeAttack.playerId : null}
                />
                <ProjectorSquadPanel
                  side="right"
                  players={rightPlayers}
                  recentHits={recentFeed.filter((h) => h.side === 'right').slice(0, 4)}
                  lastAttackerId={activeAttack?.attackerSide === 'right' ? activeAttack.playerId : null}
                />
              </>
            )}
          </div>
        </div>

        {/* Victory / K.O. Summary Modal (wait until 5s Final Ultimate video completes!) */}
        {summary && !activeAttack?.isUltimate && (
          <BattleVictoryOverlay
            summary={summary}
            isLoadingRematch={rematchLoading}
            onRematch={handleRematch}
            onBackToLobby={handleBackToLobby}
          />
        )}
      </div>
      {cutsceneElement}
      </>
    );
  }

  // Teacher Lobby View
  return (
    <>
    <AdminSubpageShell activeHref="/admin/battle" pageTitle="Live Battle Arena">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <ArcadeModeBar activeMode="battle" />
        {/* Hero Arena Banner */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/50 bg-[#090B16] shadow-2xl">
          <img
            src={getBattleStageTheme(stageId).src}
            alt={getBattleStageTheme(stageId).nameTh}
            className="absolute inset-0 w-full h-full object-cover opacity-50 transition-all duration-500"
          />
          <div className="relative z-10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/60">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/30 border border-amber-300/70 text-amber-300 text-xs font-black tracking-wider">
                <Swords className="w-3.5 h-3.5" />
                ANIME BATTLE PHASES • 3 PHASES + HAKI VFX + EYE CUT-IN
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Live Battle — ศึกประลองอนิเมะ 3 เฟส
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                นักเรียนสแกน QR เข้าดวลได้ทั้ง{' '}
                <span className="text-sky-300 font-black">1v1</span> ถึง{' '}
                <span className="text-emerald-300 font-black">10v10</span>{' '}
                พร้อมฉากเปิด <span className="text-amber-300 font-black">VS CLASH</span>, ปลุกพลัง{' '}
                <span className="text-rose-300 font-black">⚡ HAKI AWAKENING</span>, แถบตา Cut-In,
                เพลงร็อกกลองไทโกะเร่งจังหวะตามเฟส และวิดีโอไม้ตายเต็มจอ!
              </p>

              {/* Stage Theme Picker */}
              <div className="pt-1.5">
                <div className="text-[11px] font-bold text-amber-300 mb-1.5">
                  🗺️ เลือกสนามประลอง (Arena Stage):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {BATTLE_ARENA_STAGES.map((st) => {
                    const active = stageId === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setStageId(st.id)}
                        className={`p-2 rounded-xl border text-left transition cursor-pointer ${
                          active
                            ? 'bg-red-600/30 border-amber-300 text-white shadow-lg shadow-red-900/30'
                            : 'bg-slate-900/85 border-slate-700 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <div className="text-xs font-black truncate">{st.nameTh}</div>
                        <div className="text-[10px] text-slate-400 truncate">{st.subtitleTh}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Team Size Selector (All 1v1..10v10 active!) */}
              <div className="pt-2">
                <div className="text-[11px] font-bold text-slate-400 mb-1.5 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-sky-400" />
                  <span>เลือกขนาดทีมต่อฝั่ง (สูงสุดต่อทีม — เริ่มเกมได้ทันทีเมื่อมีอย่างน้อยฝั่งละ 1 คน):</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {BATTLE_TEAM_SIZES.map((sz) => {
                    const isSelected = teamSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => handleChangeTeamSize(sz)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-md shadow-amber-500/25'
                            : 'bg-slate-900/85 hover:bg-slate-800 text-slate-300 border-slate-700'
                        }`}
                      >
                        {sz}v{sz}
                      </button>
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

                {players.length > 0 ? (
                  teamSize === 1 && lead && preset ? (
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
                      {players.map((p) => {
                        const pPreset = getFighterPreset(p.fighterId);
                        return (
                          <div
                            key={p.playerId}
                            className="flex items-center gap-2.5 p-2 rounded-2xl bg-slate-950/90 border border-slate-800"
                          >
                            <img
                              src={pPreset.spriteSrc}
                              alt={pPreset.name}
                              className={`w-11 h-11 object-contain shrink-0 ${!isLeft ? '-scale-x-100' : ''}`}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-black text-white truncate">{p.name}</div>
                              <div className="text-[10px] font-bold text-slate-400 truncate">
                                {pPreset.name}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleKickPlayer(p.playerId)}
                              title="นำผู้เล่นออก"
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )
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
    {cutsceneElement}
    </>
  );
}
