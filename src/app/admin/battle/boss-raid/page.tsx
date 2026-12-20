'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { toast } from 'sonner';
import {
  BookOpen,
  Copy,
  ExternalLink,
  Flame,
  Maximize2,
  Minimize2,
  RefreshCw,
  ShieldAlert,
  Sliders,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import AdminSubpageShell from '@/components/admin/AdminSubpageShell';
import ArcadeModeBar from '@/components/battle/ArcadeModeBar';
import BossRaidStage, {
  type BossRaidHealFeedItem,
  type BossRaidHitFeedItem,
  type BossRaidMissFeedItem,
} from '@/components/arcade/BossRaidStage';
import BossRaidSettingsModal from '@/components/arcade/BossRaidSettingsModal';
import type { ActiveTeamUltCinematic } from '@/components/arcade/BossRaidCinematics';
import {
  getFighterPreset,
  type BattleQuestion,
  type BattleWireEvent,
  type PublicBattleQuestion,
} from '@/lib/battle/battleTypes';
import { createRoomCode } from '@/lib/battle/battleEngine';
import { createBattleChannel, type BattleChannelHandle } from '@/lib/battle/battleRealtime';
import type { BossPhase, BossRaidDifficulty, BossRaidState } from '@/lib/arcade/arcadeTypes';
import {
  applyBossRaidAnswer,
  BOSS_DIFFICULTY_CONFIGS,
  BOSS_DISRUPTION_META,
  BOSS_RAID_CONSTANTS,
  BOSS_RAID_DURATION_OPTIONS_MS,
  BOSS_STANDARD_DIFFICULTIES,
  BOSS_TEACHER_DIFFICULTIES,
  buildBossRaidHudSnapshot,
  createInitialBossRaidState,
  getBossRaidQuestionForPlayer,
  joinBossRaidPlayer,
  leaveBossRaidPlayer,
  setBossRaidDifficulty,
  setBossRaidDuration,
  startBossRaid,
  tickBossRaid,
} from '@/lib/arcade/bossRaidEngine';
import {
  DEFAULT_BOSS_RAID_SETTINGS,
  loadBossRaidSettings,
  saveBossRaidSettings,
  type BossRaidPresentationSettings,
} from '@/lib/arcade/bossRaidSettings';
import { BossRaidAudioManager } from '@/lib/arcade/bossRaidAudioEngine';
import { BossRaidEventBus } from '@/lib/arcade/bossRaidEventBus';
import { UNIFIED_COURSE_PATH } from '@/lib/grammar/unifiedCourseMeta';
import { getG40LessonByCode, resolveG40Target } from '@/lib/grammar/curriculum40';
import type {
  BattleQuestionMode,
  GrammarScopeId,
} from '@/lib/battle/grammarQuestionBuilder';

const QUESTION_MODE_OPTIONS: ReadonlyArray<{
  id: BattleQuestionMode;
  icon: string;
  labelTh: string;
  subTh: string;
}> = [
  { id: 'vocab', icon: '📖', labelTh: 'คำศัพท์', subTh: 'คลังศัพท์ 100 ด่าน' },
  { id: 'grammar', icon: '✏️', labelTh: 'ไวยากรณ์ (Grammar)', subTh: 'เลือกทุกบทหรือเจาะบทที่สอน' },
  { id: 'mixed', icon: '⚡', labelTh: 'ผสม ศัพท์ + ไวยากรณ์', subTh: 'สลับข้อทบทวนครบทั้งสองแบบ' },
];

const GRAMMAR_PHASE_GROUPS = [
  { id: 'phase-1' as const, label: 'ช่วงที่ 1: ปูพื้นฐานประโยคและคำ (บทที่ 1–5)' },
  { id: 'phase-2' as const, label: 'ช่วงที่ 2: เล่าเรื่องตามเวลา — อดีต ปัจจุบัน อนาคต (บทที่ 6–11)' },
  { id: 'phase-3' as const, label: 'ช่วงที่ 3: เชื่อมประโยคและขยายความ (บทที่ 12–16)' },
  { id: 'phase-4' as const, label: 'ช่วงที่ 4: รูปประโยคสำคัญและเตรียมสอบ (บทที่ 17–20)' },
];

function getActiveTopicBadge(mode: BattleQuestionMode, scope: GrammarScopeId): string {
  if (mode === 'vocab') return '📖 คลังคำศัพท์';
  let scopeText = 'ทุกบท (1–20)';
  if (scope.startsWith('phase-')) {
    scopeText = `ช่วงที่ ${scope.slice(6)}`;
  } else if (scope.startsWith('lesson-')) {
    const order = Number(scope.slice(7));
    const step = UNIFIED_COURSE_PATH.find((s) => s.order === order);
    scopeText = step ? `บทที่ ${step.order}: ${step.titleTh}` : `บทที่ ${order}`;
  }
  return mode === 'grammar'
    ? `✏️ ไวยากรณ์ • ${scopeText}`
    : `⚡ ผสม ศัพท์ + ไวยากรณ์ (${scopeText})`;
}

export default function TeacherBossRaidPage() {
  const [roomCode, setRoomCode] = useState<string>(() => createRoomCode());
  const [raidState, setRaidState] = useState<BossRaidState>(() =>
    createInitialBossRaidState({ roomCode, questions: [], difficulty: 'normal' }),
  );
  const raidStateRef = useRef<BossRaidState>(raidState);

  const [settings, setSettings] = useState<BossRaidPresentationSettings>(DEFAULT_BOSS_RAID_SETTINGS);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [paramsReady, setParamsReady] = useState(false);
  const [launchLessonCode, setLaunchLessonCode] = useState<string | null>(null);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [questionMode, setQuestionMode] = useState<BattleQuestionMode>('vocab');
  const [grammarScope, setGrammarScope] = useState<GrammarScopeId>('all');
  const [totalStagesCovered, setTotalStagesCovered] = useState(0);
  const [rematchLoading, setRematchLoading] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [joinUrl, setJoinUrl] = useState('');
  const [channelStatus, setChannelStatus] = useState('CONNECTING');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [hitFeed, setHitFeed] = useState<BossRaidHitFeedItem[]>([]);
  const [missFeed, setMissFeed] = useState<BossRaidMissFeedItem[]>([]);
  const [healFeed, setHealFeed] = useState<BossRaidHealFeedItem[]>([]);
  const [bossHitTick, setBossHitTick] = useState(0);
  const [bossCritTick, setBossCritTick] = useState(0);
  const [bossCastTick, setBossCastTick] = useState(0);
  const [phaseBanner, setPhaseBanner] = useState<BossPhase | null>(null);
  const [teamUltCinematic, setTeamUltCinematic] = useState<ActiveTeamUltCinematic | null>(null);
  const [nowTick, setNowTick] = useState(() => Date.now());

  const channelRef = useRef<BattleChannelHandle | null>(null);
  const audioRef = useRef<BossRaidAudioManager | null>(null);
  const busRef = useRef<BossRaidEventBus | null>(null);
  const hitSeqRef = useRef(1);
  const lastHudBroadcastAtRef = useRef(0);
  const lastUiClockAtRef = useRef(0);
  const timerMilestoneRef = useRef<number>(999);
  const ultReadyAnnouncedRef = useRef<boolean>(false);

  // Hydrate presentation settings + initialize centralized AudioManager & EventBus once
  useEffect(() => {
    const loaded = loadBossRaidSettings();
    setSettings(loaded);
    const audio = new BossRaidAudioManager(loaded);
    const bus = new BossRaidEventBus();
    audioRef.current = audio;
    busRef.current = bus;

    const unsub = bus.subscribe((ev) => {
      switch (ev.type) {
        case 'BATTLE_STARTED':
          audio.unlock();
          audio.setMusicState('phase1');
          audio.announce('The battle begins!', 4);
          break;
        case 'HERO_ATTACK':
          if (ev.isTeamUltimate) {
            audio.playTeamUltimateCinematic();
          } else if (ev.isShieldBreak) {
            audio.playShieldBreak();
            audio.announce('Incredible teamwork!', 2);
          } else if (ev.isCritical) {
            audio.playCriticalHit();
            audio.announce('Critical hit!', 1);
          } else {
            audio.playHeroClassAttack(ev.fighterId, ev.combo);
            if (ev.combo === 5) {
              audio.announce('Unstoppable!', 1);
            }
          }
          break;
        case 'ANSWER_INCORRECT':
          audio.playSoftMiss();
          break;
        case 'BOSS_HEALED':
          audio.playBossHeal();
          break;
        case 'BOSS_SKILL_WARNING':
          audio.playBossTelegraph();
          audio.announce('Warning! Boss attack incoming!', 3);
          break;
        case 'BOSS_SKILL_CAST':
          audio.playBossSkillCast(ev.skillType);
          break;
        case 'BOSS_PHASE_CHANGED':
          audio.playPhaseTransition();
          audio.setMusicState(ev.phase === 3 ? 'phase3' : 'phase2');
          audio.announce(
            ev.phase === 3 ? 'Final phase!' : 'The boss is enraged!',
            3,
          );
          break;
        case 'ULTIMATE_CHARGED':
          audio.announce('Ultimate is ready!', 2);
          break;
        case 'ULTIMATE_CAST':
          audio.announce('Unleash your power!', 3);
          break;
        case 'TIMER_MILESTONE':
          if (ev.secondsLeft === 30) {
            audio.setMusicState('countdown');
            audio.announce('Thirty seconds remaining!', 2);
          } else if (ev.secondsLeft === 10) {
            audio.playCountdownTick(false);
            audio.announce('Ten seconds remaining!', 3);
          } else if (ev.secondsLeft <= 5) {
            audio.playCountdownTick(true);
            if (ev.secondsLeft === 5) {
              audio.announce('Finish the boss!', 3);
            }
          }
          break;
        case 'BATTLE_VICTORY':
          audio.setMusicState('victory');
          audio.announce('Victory! You defeated the Abyssal Overlord!', 4);
          break;
        case 'BATTLE_DEFEAT':
          audio.setMusicState('defeat');
          audio.announce('Battle complete!', 4);
          break;
      }
    });

    return () => {
      unsub();
      bus.clear();
      audio.dispose();
      audioRef.current = null;
      busRef.current = null;
    };
  }, []);

  const handleUpdateSettings = useCallback((next: BossRaidPresentationSettings) => {
    setSettings(next);
    saveBossRaidSettings(next);
    audioRef.current?.updateSettings(next);
  }, []);

  const updateRaidState = useCallback((next: BossRaidState) => {
    raidStateRef.current = next;
    setRaidState(next);
  }, []);

  const fetchMixedQuestions = useCallback(
    async (
      mode: BattleQuestionMode = questionMode,
      scope: GrammarScopeId = grammarScope,
    ): Promise<BattleQuestion[]> => {
      const params = new URLSearchParams({ mode, grammarScope: scope });
      const res = await fetch(`/api/battle/questions?${params.toString()}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || data?.message || 'ไม่สามารถโหลดคลังโจทย์ได้');
      }
      setTotalStagesCovered(Number(data.totalStagesCovered || 0));
      return (data.questions || []) as BattleQuestion[];
    },
    [questionMode, grammarScope],
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const source = sp.get('source');
    const lessonParam = sp.get('lesson');
    const target = resolveG40Target(lessonParam);
    if (source === 'grammar' && target && lessonParam) {
      setQuestionMode('grammar');
      setGrammarScope(`lesson-${target.unifiedStepOrder}`);
      setLaunchLessonCode(lessonParam);
    }
    setParamsReady(true);
  }, []);

  useEffect(() => {
    if (!paramsReady) return;
    let active = true;
    setQuestionsLoading(true);
    fetchMixedQuestions(questionMode, grammarScope)
      .then((qs) => {
        if (!active) return;
        updateRaidState({ ...raidStateRef.current, questions: qs });
      })
      .catch((err) => {
        if (!active) return;
        toast.error(err instanceof Error ? err.message : 'โหลดโจทย์ไม่สำเร็จ');
      })
      .finally(() => {
        if (active) setQuestionsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [paramsReady, fetchMixedQuestions, questionMode, grammarScope, updateRaidState]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}/battle?room=${roomCode}`;
    setJoinUrl(url);
    QRCode.toDataURL(url, {
      width: 240,
      margin: 1,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [roomCode]);

  const broadcastHud = useCallback(
    async (
      state: BossRaidState,
      force = false,
      initialQuestions?: Record<string, PublicBattleQuestion>,
    ) => {
      const now = Date.now();
      if (!force && now - lastHudBroadcastAtRef.current < 250) return;
      lastHudBroadcastAtRef.current = now;
      // Send lightweight HUD payload to phones (~70% less Wi-Fi traffic — phones don't render topPlayers!)
      void channelRef.current?.send({
        type: 'raid_hud_sync',
        hud: buildBossRaidHudSnapshot(state, now, { lightForMobile: true }),
        ...(initialQuestions ? { initialQuestions } : {}),
      });
    },
    [],
  );

  // Authoritative 100ms game clock (UI clock throttled to 1Hz normal / 4Hz during skill/shield countdown -> ~80% less CPU!)
  useEffect(() => {
    if (raidState.status !== 'playing') return;
    const id = setInterval(() => {
      const now = Date.now();
      const cur = raidStateRef.current;
      const needsFastUiTick = Boolean(
        cur.pendingSkill || cur.activeSkill || cur.shieldHp > 0 || now < cur.vulnerableUntilMs,
      );
      if (now - lastUiClockAtRef.current >= (needsFastUiTick ? 250 : 1000)) {
        lastUiClockAtRef.current = now;
        setNowTick(now);
      }

      // Timer tension milestones (30s, 10s, 5..1s)
      if (cur.endsAtMs) {
        const secLeft = Math.ceil(Math.max(0, cur.endsAtMs - now) / 1000);
        const milestones: Array<30 | 15 | 10 | 5 | 4 | 3 | 2 | 1> = [30, 15, 10, 5, 4, 3, 2, 1];
        for (const m of milestones) {
          if (secLeft === m && timerMilestoneRef.current > m) {
            timerMilestoneRef.current = m;
            busRef.current?.emit({
              id: `timer-${cur.startedAtMs}-${m}`,
              type: 'TIMER_MILESTONE',
              secondsLeft: m,
              ts: now,
            });
          }
        }
      }

      const next = tickBossRaid(cur, now);
      if (next !== cur) {
        updateRaidState(next);

        // Telegraph warning started!
        if (
          next.pendingSkill &&
          next.pendingSkill.startedAtMs !== cur.pendingSkill?.startedAtMs
        ) {
          busRef.current?.emit({
            id: `warn-${next.pendingSkill.startedAtMs}`,
            type: 'BOSS_SKILL_WARNING',
            skillType: next.pendingSkill.type,
            nameEn: next.pendingSkill.nameEn,
            nameTh: next.pendingSkill.nameTh,
            durationMs: next.pendingSkill.firesAtMs - next.pendingSkill.startedAtMs,
            ts: now,
          });
        }

        // Boss Skill actually fired!
        if (
          next.activeSkill &&
          next.activeSkill.startedAtMs !== cur.activeSkill?.startedAtMs
        ) {
          setBossCastTick((t) => t + 1);
          busRef.current?.emit({
            id: `cast-${next.activeSkill.startedAtMs}`,
            type: 'BOSS_SKILL_CAST',
            skillType: next.activeSkill.type,
            nameEn: next.activeSkill.nameEn,
            nameTh: next.activeSkill.nameTh,
            targetCount: next.activeSkill.targetPlayerIds.length,
            ts: now,
          });
        }

        if (next.status === 'defeat') {
          busRef.current?.emit({
            id: `defeat-${next.finishedAtMs}`,
            type: 'BATTLE_DEFEAT',
            bossName: next.bossName,
            ts: now,
          });
        }

        void broadcastHud(next, true);
      } else if (now - lastHudBroadcastAtRef.current >= 1000) {
        void broadcastHud(cur, true);
      }
    }, 100);
    return () => clearInterval(id);
  }, [raidState.status, updateRaidState, broadcastHud]);

  const handleWireEvent = useCallback(
    async (ev: BattleWireEvent) => {
      const ch = channelRef.current;
      const cur = raidStateRef.current;
      const now = Date.now();

      if (ev.type === 'join_request') {
        const res = joinBossRaidPlayer(cur, {
          playerId: ev.playerId,
          name: ev.name,
          fighterId: ev.fighterId,
        });
        if (!res.ok) {
          const reason =
            res.error === 'ROOM_FULL'
              ? `ห้องเต็มแล้ว (${BOSS_RAID_CONSTANTS.MAX_PLAYERS} คน)`
              : 'เริ่มปราบบอสไปแล้ว ไม่สามารถเข้ากลางคันได้';
          await ch?.send({ type: 'join_rejected', playerId: ev.playerId, reason });
          return;
        }
        updateRaidState(res.state);
        await ch?.send({
          type: 'arcade_ack',
          gameMode: 'boss-raid',
          playerId: ev.playerId,
          raidHud: buildBossRaidHudSnapshot(res.state, now),
          raidQuestion: getBossRaidQuestionForPlayer(res.state, ev.playerId),
        });
        await broadcastHud(res.state, true);
        return;
      }

      if (ev.type === 'leave_notice') {
        if (cur.status === 'lobby') {
          const next = leaveBossRaidPlayer(cur, ev.playerId);
          updateRaidState(next);
          await broadcastHud(next, true);
        }
        return;
      }

      if (ev.type === 'sync_request') {
        const player = cur.players[ev.playerId];
        if (!player) {
          await ch?.send({
            type: 'join_rejected',
            playerId: ev.playerId,
            reason: 'ไม่พบข้อมูลฮีโร่ในห้องนี้ กรุณาเข้าร่วมใหม่',
          });
          return;
        }
        await ch?.send({
          type: 'arcade_ack',
          gameMode: 'boss-raid',
          playerId: ev.playerId,
          raidHud: buildBossRaidHudSnapshot(cur, now),
          raidQuestion: getBossRaidQuestionForPlayer(cur, ev.playerId),
        });
        return;
      }

      if (ev.type === 'player_answer') {
        // Also advance boss skill/shield clock on incoming answers so Boss Skills NEVER stall even if host tab is throttled!
        const ticked = tickBossRaid(cur, now);
        const stateBeforeAnswer = ticked !== cur ? ticked : cur;
        if (ticked !== cur) {
          if (
            ticked.pendingSkill &&
            ticked.pendingSkill.startedAtMs !== cur.pendingSkill?.startedAtMs
          ) {
            busRef.current?.emit({
              id: `warn-${ticked.pendingSkill.startedAtMs}`,
              type: 'BOSS_SKILL_WARNING',
              skillType: ticked.pendingSkill.type,
              nameEn: ticked.pendingSkill.nameEn,
              nameTh: ticked.pendingSkill.nameTh,
              durationMs: ticked.pendingSkill.firesAtMs - ticked.pendingSkill.startedAtMs,
              ts: now,
            });
          }
          if (
            ticked.activeSkill &&
            ticked.activeSkill.startedAtMs !== cur.activeSkill?.startedAtMs
          ) {
            setBossCastTick((t) => t + 1);
            busRef.current?.emit({
              id: `cast-${ticked.activeSkill.startedAtMs}`,
              type: 'BOSS_SKILL_CAST',
              skillType: ticked.activeSkill.type,
              nameEn: ticked.activeSkill.nameEn,
              nameTh: ticked.activeSkill.nameTh,
              targetCount: ticked.activeSkill.targetPlayerIds.length,
              ts: now,
            });
          }
        }

        const res = applyBossRaidAnswer(stateBeforeAnswer, {
          playerId: ev.playerId,
          questionIndex: ev.questionIndex,
          choiceIndex: ev.choiceIndex,
          nowMs: now,
        });
        if (!res.accepted) {
          if (ticked !== cur) {
            updateRaidState(ticked);
            await broadcastHud(ticked, true);
          }
          return;
        }

        updateRaidState(res.state);
        const player = res.state.players[ev.playerId];
        const nextQ = getBossRaidQuestionForPlayer(res.state, ev.playerId);

        // Non-blocking targeted ack so BOTH student phone AND Teacher hero animation fire with 0ms wait!
        void ch?.send({
          type: 'raid_answer_ack',
          playerId: ev.playerId,
          isCorrect: Boolean(res.isCorrect),
          damage: res.damage,
          isCritical: res.isCritical,
          isShieldBreak: res.isShieldBreak,
          isTeamUltimate: res.isTeamUltimate,
          stunRemainingMs: res.stunRemainingMs,
          nextQuestionDelayMs: res.nextQuestionDelayMs,
          bossHealedHp: res.bossHealedHp,
          nextQuestion: nextQ,
        });

        const seqId = hitSeqRef.current++;

        if (res.isCorrect && player) {
          setBossHitTick((t) => t + 1);
          if (res.isCritical || res.isTeamUltimate) {
            setBossCritTick((t) => t + 1);
          }

          const feedItem: BossRaidHitFeedItem = {
            id: seqId,
            playerId: player.playerId,
            playerName: player.name,
            fighterId: player.fighterId,
            damage: res.damage,
            isCritical: res.isCritical,
            isShieldBreak: res.isShieldBreak,
            isTeamUltimate: res.isTeamUltimate,
            laneIndex: seqId % 4,
            xPercent: 62 + ((seqId * 11) % 24),
            yPercent: 20 + ((seqId * 13) % 34),
          };
          setHitFeed((prev) => [...prev.slice(-9), feedItem]);
          setTimeout(() => {
            setHitFeed((prev) => prev.filter((item) => item.id !== seqId));
          }, 920);

          busRef.current?.emit({
            id: `hit-${seqId}`,
            type: 'HERO_ATTACK',
            playerId: player.playerId,
            playerName: player.name,
            fighterId: player.fighterId,
            damage: res.damage,
            isCritical: res.isCritical,
            isShieldBreak: res.isShieldBreak,
            isTeamUltimate: res.isTeamUltimate,
            combo: player.combo,
            ts: now,
          });

          // Announce "Ultimate is ready!" when 1 hit away from Team Ultimate
          if (
            !res.isTeamUltimate &&
            res.state.teamUltHits + 1 >= res.state.teamUltTarget &&
            !ultReadyAnnouncedRef.current
          ) {
            ultReadyAnnouncedRef.current = true;
            busRef.current?.emit({
              id: `ult-ready-${res.state.ultimatesTriggered}`,
              type: 'ULTIMATE_CHARGED',
              ts: now,
            });
          }

          // Classroom Team Ultimate 3.5s Convergence Cinematic
          if (res.isTeamUltimate) {
            ultReadyAnnouncedRef.current = false;
            setTeamUltCinematic({
              id: seqId,
              casterName: player.name,
              fighterId: player.fighterId,
              damage: res.damage,
              isCritical: res.isCritical,
            });
            setTimeout(() => {
              setTeamUltCinematic((curUlt) => (curUlt?.id === seqId ? null : curUlt));
            }, 3400);

            busRef.current?.emit({
              id: `ult-cast-${seqId}`,
              type: 'ULTIMATE_CAST',
              playerName: player.name,
              fighterId: player.fighterId,
              damage: res.damage,
              isCritical: res.isCritical,
              ts: now,
            });
          }

          // Non-blocking 1.7s Boss Phase Transition Cinematic
          if (res.phaseChangedTo) {
            const ph = res.phaseChangedTo;
            setPhaseBanner(ph);
            setTimeout(() => {
              setPhaseBanner((curPh) => (curPh === ph ? null : curPh));
            }, 1750);
            busRef.current?.emit({
              id: `phase-${res.state.startedAtMs}-${ph}`,
              type: 'BOSS_PHASE_CHANGED',
              phase: ph,
              ts: now,
            });
          }

          if (res.state.status === 'victory') {
            busRef.current?.emit({
              id: `victory-${res.state.finishedAtMs}`,
              type: 'BATTLE_VICTORY',
              bossName: res.state.bossName,
              ts: now,
            });
          }
        } else if (player) {
          // Soft non-shaming miss indicator
          const missItem: BossRaidMissFeedItem = {
            id: seqId,
            playerId: player.playerId,
            playerName: player.name,
          };
          setMissFeed((prev) => [...prev.slice(-5), missItem]);
          setTimeout(() => {
            setMissFeed((prev) => prev.filter((m) => m.id !== seqId));
          }, 900);
          busRef.current?.emit({
            id: `miss-${seqId}`,
            type: 'ANSWER_INCORRECT',
            playerId: player.playerId,
            playerName: player.name,
            fighterId: player.fighterId,
            ts: now,
          });
          // Final Boss Kru Tae passive: heals HP on every wrong answer!
          if (res.bossHealedHp > 0) {
            const healItem: BossRaidHealFeedItem = {
              id: seqId,
              amount: res.bossHealedHp,
              xPercent: 68 + ((seqId * 9) % 18),
              yPercent: 22 + ((seqId * 11) % 24),
            };
            setHealFeed((prev) => [...prev.slice(-4), healItem]);
            setTimeout(() => {
              setHealFeed((prev) => prev.filter((h) => h.id !== seqId));
            }, 1050);
            busRef.current?.emit({
              id: `heal-${seqId}`,
              type: 'BOSS_HEALED',
              playerId: player.playerId,
              playerName: player.name,
              healAmount: res.bossHealedHp,
              bossName: res.state.bossName,
              ts: now,
            });
          }
        }

        const mustForce =
          ticked !== cur ||
          res.isShieldBreak ||
          res.isTeamUltimate ||
          res.bossHealedHp > 0 ||
          res.phaseChangedTo !== null ||
          res.state.status === 'victory';
        await broadcastHud(res.state, mustForce);
      }
    },
    [broadcastHud, updateRaidState],
  );

  const handleWireEventRef = useRef(handleWireEvent);
  useEffect(() => {
    handleWireEventRef.current = handleWireEvent;
  }, [handleWireEvent]);

  useEffect(() => {
    const ch = createBattleChannel(roomCode, {
      onEvent: (ev) => void handleWireEventRef.current(ev),
      onStatus: setChannelStatus,
    });
    channelRef.current = ch;
    return () => {
      void ch.send({ type: 'host_closed', roomCode }).catch(() => {});
      void ch.close().catch(() => {});
      channelRef.current = null;
    };
  }, [roomCode]);

  const buildInitialQuestionMap = (state: BossRaidState): Record<string, PublicBattleQuestion> => {
    const map: Record<string, PublicBattleQuestion> = {};
    for (const pid of Object.keys(state.players)) {
      const q = getBossRaidQuestionForPlayer(state, pid);
      if (q) map[pid] = q;
    }
    return map;
  };

  const handleSelectDifficulty = async (diff: BossRaidDifficulty) => {
    const next = setBossRaidDifficulty(raidStateRef.current, diff);
    updateRaidState(next);
    await broadcastHud(next, true);
  };

  const handleSelectDuration = async (durationMs: number) => {
    const next = setBossRaidDuration(raidStateRef.current, durationMs);
    updateRaidState(next);
    await broadcastHud(next, true);
  };

  const handleStartRaid = async () => {
    audioRef.current?.unlock();
    const res = startBossRaid(raidStateRef.current, Date.now());
    if (!res.ok) {
      toast.error('ต้องมีนักเรียนเข้าร่วมอย่างน้อย 1 คนก่อนเริ่มปราบบอส');
      return;
    }
    timerMilestoneRef.current = 999;
    ultReadyAnnouncedRef.current = false;
    setPhaseBanner(null);
    setTeamUltCinematic(null);
    updateRaidState(res.state);
    busRef.current?.emit({
      id: `start-${res.state.startedAtMs}`,
      type: 'BATTLE_STARTED',
      bossName: res.state.bossName,
      playerCount: Object.keys(res.state.players).length,
      ts: Date.now(),
    });
    await broadcastHud(res.state, true, buildInitialQuestionMap(res.state));
  };

  const handleRematch = async () => {
    setRematchLoading(true);
    audioRef.current?.unlock();
    try {
      const fresh = await fetchMixedQuestions(questionMode, grammarScope);
      const base: BossRaidState = { ...raidStateRef.current, questions: fresh };
      const res = startBossRaid(base, Date.now());
      if (res.ok) {
        timerMilestoneRef.current = 999;
        ultReadyAnnouncedRef.current = false;
        setPhaseBanner(null);
        setTeamUltCinematic(null);
        updateRaidState(res.state);
        busRef.current?.emit({
          id: `start-${res.state.startedAtMs}`,
          type: 'BATTLE_STARTED',
          bossName: res.state.bossName,
          playerCount: Object.keys(res.state.players).length,
          ts: Date.now(),
        });
        await broadcastHud(res.state, true, buildInitialQuestionMap(res.state));
      }
    } catch {
      toast.error('โหลดโจทย์รอบใหม่ไม่สำเร็จ');
    } finally {
      setRematchLoading(false);
    }
  };

  const handleBackToLobby = async () => {
    setPhaseBanner(null);
    setTeamUltCinematic(null);
    audioRef.current?.setMusicState('silent');
    const cur = raidStateRef.current;
    let withPlayers = createInitialBossRaidState({
      roomCode: cur.roomCode,
      questions: cur.questions,
      difficulty: cur.difficulty,
      durationMs: cur.durationMs,
    });
    for (const p of Object.values(cur.players)) {
      withPlayers = joinBossRaidPlayer(withPlayers, {
        playerId: p.playerId,
        name: p.name,
        fighterId: p.fighterId,
      }).state;
    }
    updateRaidState(withPlayers);
    await broadcastHud(withPlayers, true);
  };

  const handleCreateNewRoom = () => {
    const code = createRoomCode();
    setRoomCode(code);
    updateRaidState(
      createInitialBossRaidState({
        roomCode: code,
        questions: raidStateRef.current.questions,
        difficulty: raidStateRef.current.difficulty,
        durationMs: raidStateRef.current.durationMs,
      }),
    );
    toast.success(`สร้างห้อง Boss Raid ใหม่: ${code}`);
  };

  const handleKickPlayer = async (playerId: string) => {
    const next = leaveBossRaidPlayer(raidStateRef.current, playerId);
    updateRaidState(next);
    await channelRef.current?.send({
      type: 'join_rejected',
      playerId,
      reason: 'คุณครูนำคุณออกจากห้องแล้ว',
    });
    await broadcastHud(next, true);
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
      // ignore
    }
  };

  const hud = buildBossRaidHudSnapshot(raidState, nowTick);
  const playerList = Object.values(raidState.players);
  const activeDiffCfg = BOSS_DIFFICULTY_CONFIGS[raidState.difficulty];
  const launchLessonMeta = launchLessonCode ? getG40LessonByCode(launchLessonCode) : null;
  const activeTopicBadge = launchLessonMeta && questionMode !== 'vocab'
    ? `${questionMode === 'grammar' ? '✏️ ไวยากรณ์' : '⚡ ผสม'} • ${launchLessonMeta.code}: ${launchLessonMeta.titleTh}`
    : getActiveTopicBadge(questionMode, grammarScope);

  const settingsModal = (
    <BossRaidSettingsModal
      open={settingsOpen}
      settings={settings}
      onChange={handleUpdateSettings}
      onClose={() => setSettingsOpen(false)}
    />
  );

  // Active Cinematic Arena / Victory / Defeat View
  if (raidState.status !== 'lobby') {
    return (
      <>
        <div className="min-h-screen w-full bg-[#070914] text-slate-100 flex flex-col relative overflow-hidden">
          <div className="z-40 flex items-center justify-between px-4 py-1.5 bg-[#070914]/95 border-b border-[#A855F7]/25 text-xs">
            <div className="flex items-center gap-2 font-mono font-bold text-slate-300">
              <Flame className="w-4 h-4 text-[#FF3158]" />
              <span>
                ABYSSAL BOSS RAID • ROOM {roomCode}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                {channelStatus === 'SUBSCRIBED' ? '● LIVE' : channelStatus}
              </span>
              <span className="hidden md:inline-block text-[10px] px-2.5 py-0.5 rounded-full bg-[#FFD166]/15 border border-[#FFD166]/45 text-[#FFD166] max-w-[280px] truncate font-sans">
                {activeTopicBadge}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleUpdateSettings({ ...settings, muted: !settings.muted })}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold cursor-pointer"
              >
                {settings.muted ? (
                  <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#FFD166]" />
                )}
                <span className="hidden sm:inline">{settings.muted ? 'ปิดเสียง' : 'เปิดเสียง'}</span>
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-[#A855F7]/50 text-purple-200 font-bold cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span className="hidden sm:inline">ตั้งค่า</span>
              </button>
              <button
                type="button"
                onClick={handleToggleFullscreen}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
                <span className="hidden sm:inline">เต็มจอ</span>
              </button>
              <button
                type="button"
                onClick={handleBackToLobby}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold cursor-pointer"
              >
                กลับ Lobby
              </button>
            </div>
          </div>

          <BossRaidStage
            hud={hud}
            settings={settings}
            hitFeed={hitFeed}
            missFeed={missFeed}
            healFeed={healFeed}
            bossHitTick={bossHitTick}
            bossCritTick={bossCritTick}
            bossCastTick={bossCastTick}
            phaseBanner={phaseBanner}
            teamUltCinematic={teamUltCinematic}
            isLoadingRematch={rematchLoading}
            onRematch={handleRematch}
            onBackToLobby={handleBackToLobby}
          />
        </div>
        {settingsModal}
      </>
    );
  }

  // Teacher Lobby View
  return (
    <>
      <AdminSubpageShell activeHref="/admin/battle" pageTitle="Abyssal Overlord — Cinematic Boss Raid">
        <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
          <ArcadeModeBar activeMode="boss-raid" />

          {/* Dark Fantasy Hero Banner + Boss Level Picker + Room QR */}
          <div className="relative rounded-3xl overflow-hidden border-2 border-[#A855F7]/60 bg-gradient-to-br from-[#160B2E] via-[#070914] to-[#1A0818] shadow-2xl">
            <div className="relative z-10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A855F7]/20 border border-[#A855F7]/60 text-purple-200 text-xs font-black tracking-wider">
                    <Flame className="w-3.5 h-3.5 text-[#FF3158]" />
                    CINEMATIC MULTIPLAYER BOSS RAID • สูงสุด {BOSS_RAID_CONSTANTS.MAX_PLAYERS} คน
                  </span>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-[#22D3EE] text-[11px] font-black cursor-pointer"
                  >
                    <Sliders className="w-3 h-3" />
                    <span>กราฟิก: {settings.graphics.toUpperCase()}</span>
                  </button>
                </div>

                <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  ABYSSAL OVERLORD — รุมปราบบอสทั้งห้อง!
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  สนามรบ <span className="text-[#22D3EE] font-black">Dark Fantasy RPG 3 เฟส</span>{' '}
                  พร้อมเพลงประกอบดุดัน + เสียงผู้ประกาศอังกฤษ ตัวละครนักเรียนพุ่งโจมตีตามคลาส,
                  บอสเตือนล่วงหน้า 2.2 วินาทีก่อนปล่อย <span className="text-[#FF3158] font-black">5 สกิลกวนจอ</span>{' '}
                  และปล่อย <span className="text-[#FFD166] font-black">TEAM ULTIMATE CONVERGENCE</span> พลิกเกม!
                </p>

                {/* Question Pack Selector: Vocab / Grammar (All, Phase, or Specific Lesson 1..20) / Mixed */}
                <div className="pt-1 space-y-2">
                  <div className="text-[11px] font-black text-emerald-300 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>เลือกแนวโจทย์ที่ใช้ปราบบอส (Question Pack):</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {QUESTION_MODE_OPTIONS.map((opt) => {
                      const active = questionMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setQuestionMode(opt.id)}
                          className={`rounded-2xl border-2 px-3 py-2 text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-lg shadow-emerald-500/15'
                              : 'bg-[#070914]/90 hover:bg-slate-900 border-slate-800 text-slate-300'
                          }`}
                        >
                          <div className="text-xs sm:text-sm font-black flex items-center gap-1.5">
                            <span>{opt.icon}</span>
                            <span className="truncate">{opt.labelTh}</span>
                          </div>
                          <div className="text-[10px] text-slate-300/85 mt-0.5 truncate">
                            {opt.subTh}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {questionMode !== 'vocab' && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-2xl bg-[#070914]/90 border border-emerald-400/35 px-3 py-2">
                      <label
                        htmlFor="boss-grammar-scope"
                        className="text-[11px] font-black text-emerald-200 shrink-0"
                      >
                        หัวข้อไวยากรณ์:
                      </label>
                      <select
                        id="boss-grammar-scope"
                        value={grammarScope}
                        onChange={(e) => setGrammarScope(e.target.value as GrammarScopeId)}
                        className="flex-1 min-w-0 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white px-3 py-1.5 focus:outline-none focus:border-emerald-400"
                      >
                        <option value="all">✨ รวมไวยากรณ์ทุกบท (บทที่ 1–20)</option>
                        <optgroup label="เลือกตามช่วงบทเรียน (4 ช่วง)">
                          {GRAMMAR_PHASE_GROUPS.map((g) => (
                            <option key={g.id} value={g.id}>
                              {g.label}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="เจาะจงบทที่เพิ่งสอน (ตรงกับหน้า /admin/teach)">
                          {UNIFIED_COURSE_PATH.map((step) => (
                            <option key={step.order} value={`lesson-${step.order}`}>
                              บทที่ {step.order}: {step.titleTh}
                            </option>
                          ))}
                        </optgroup>
                      </select>
                    </div>
                  )}
                </div>

                {/* 3-Level Standard Dragon Boss Selector */}
                <div className="pt-1 space-y-2">
                  <div className="text-[11px] font-black text-[#FFD166] flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>เลือกระดับบอสมังกรมาตรฐาน (Standard Bosses):</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {BOSS_STANDARD_DIFFICULTIES.map((diff) => {
                      const cfg = BOSS_DIFFICULTY_CONFIGS[diff];
                      const selected = raidState.difficulty === diff;
                      const activeCls =
                        diff === 'easy'
                          ? 'bg-emerald-500/25 text-white border-emerald-400 shadow-emerald-500/20'
                          : diff === 'normal'
                          ? 'bg-[#A855F7]/25 text-white border-[#A855F7] shadow-purple-500/25'
                          : 'bg-[#FF3158]/25 text-white border-[#FF3158] shadow-rose-500/30';
                      return (
                        <button
                          key={diff}
                          type="button"
                          onClick={() => handleSelectDifficulty(diff)}
                          className={`rounded-2xl border-2 p-2.5 text-left transition-all cursor-pointer ${
                            selected
                              ? `${activeCls} shadow-lg`
                              : 'bg-[#070914]/90 hover:bg-slate-900 border-slate-800 text-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={cfg.bossSpriteSrc}
                              alt={cfg.bossName}
                              className="w-11 h-11 object-contain shrink-0 drop-shadow"
                            />
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-black truncate">
                                {cfg.labelTh}
                              </div>
                              <div className="text-[10px] leading-snug text-slate-300/90 line-clamp-2">
                                {cfg.subTh}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Special Teacher Bosses (5 Exclusive Bosses culminating in Final Boss Kru Tae!) */}
                  <div className="pt-2 space-y-2">
                    <div className="text-[11px] font-black text-amber-300 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-[#FF3158]" />
                      <span>บอสครูพิเศษ (Special Teacher Bosses — เฉพาะโหมด Boss Raid!):</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {BOSS_TEACHER_DIFFICULTIES.map((diff) => {
                        const cfg = BOSS_DIFFICULTY_CONFIGS[diff];
                        const selected = raidState.difficulty === diff;
                        const isFinalBoss = diff === 'kru-tae';
                        return (
                          <button
                            key={diff}
                            type="button"
                            onClick={() => handleSelectDifficulty(diff)}
                            style={
                              selected
                                ? {
                                    borderColor: cfg.accentHex,
                                    boxShadow: `0 0 22px ${cfg.accentHex}38`,
                                  }
                                : undefined
                            }
                            className={`rounded-2xl border-2 p-2.5 text-left transition-all cursor-pointer ${
                              isFinalBoss ? 'sm:col-span-2' : ''
                            } ${
                              selected
                                ? isFinalBoss
                                  ? 'bg-gradient-to-r from-amber-500/25 via-rose-500/25 to-sky-500/25 text-white'
                                  : 'bg-slate-800/95 text-white'
                                : isFinalBoss
                                ? 'bg-gradient-to-r from-[#1D1105]/95 via-[#1A0812]/95 to-[#061826]/95 hover:brightness-110 border-amber-500/45 text-amber-100'
                                : 'bg-[#070914]/90 hover:bg-slate-900 border-slate-800 text-slate-300'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <img
                                src={cfg.bossSpriteSrc}
                                alt={cfg.bossName}
                                className={`${
                                  isFinalBoss ? 'w-14 h-14' : 'w-12 h-12'
                                } object-contain shrink-0 drop-shadow`}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {cfg.tierBadgeTh && (
                                    <span
                                      className="px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider text-slate-950"
                                      style={{ backgroundColor: cfg.accentHex }}
                                    >
                                      {cfg.tierBadgeTh}
                                    </span>
                                  )}
                                  <span className="text-xs sm:text-sm font-black truncate text-white">
                                    {cfg.labelTh}
                                  </span>
                                </div>
                                <div className="text-[10px] leading-snug text-slate-300/90 mt-0.5 line-clamp-2">
                                  {cfg.subTh}
                                </div>
                                <div className="flex flex-wrap items-center gap-1 mt-1">
                                  {cfg.skillPool.map((sk) => (
                                    <span
                                      key={sk}
                                      className="text-[9px] px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-slate-200 font-bold"
                                    >
                                      {BOSS_DISRUPTION_META[sk].icon} {BOSS_DISRUPTION_META[sk].shortTh}
                                    </span>
                                  ))}
                                  {cfg.healOnWrongHp ? (
                                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 font-black">
                                      💚 ตอบผิดบอสฮีล +{cfg.healOnWrongHp} HP
                                    </span>
                                  ) : null}
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Configurable Boss Raid Timer Selector */}
                <div className="pt-1 space-y-1.5">
                  <div className="text-[11px] font-black text-[#22D3EE]">
                    กำหนดเวลาปราบบอส (Battle Timer):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {BOSS_RAID_DURATION_OPTIONS_MS.map((ms) => {
                      const mins = Math.round(ms / 60_000);
                      const active = raidState.durationMs === ms;
                      return (
                        <button
                          key={ms}
                          type="button"
                          onClick={() => handleSelectDuration(ms)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#22D3EE] text-slate-950 border-white shadow-md'
                              : 'bg-[#070914]/90 hover:bg-slate-900 border-slate-700 text-slate-300'
                          }`}
                        >
                          {mins} นาที
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Boss Stats Preview */}
                <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
                  <span className="px-3 py-1 rounded-xl bg-[#070914]/90 border border-[#FF3158]/40 text-rose-200">
                    {raidState.bossName}: {raidState.bossMaxHp.toLocaleString()} HP
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-[#070914]/90 border border-[#A855F7]/40 text-purple-200">
                    สกิลบอส: {activeDiffCfg.skillPool.map((s) => BOSS_DISRUPTION_META[s].icon).join(' ')} (ทุก {(activeDiffCfg.skillIntervalMs / 1000).toFixed(0)}s)
                  </span>
                  {activeDiffCfg.healOnWrongHp ? (
                    <span className="px-3 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-200 font-black">
                      💚 ตอบผิดบอสฮีล +{activeDiffCfg.healOnWrongHp.toLocaleString()} HP
                    </span>
                  ) : null}
                  <span className="px-3 py-1 rounded-xl bg-[#070914]/90 border border-emerald-400/40 text-emerald-200">
                    {questionsLoading
                      ? 'กำลังโหลดคลังโจทย์...'
                      : `${activeTopicBadge} • ${raidState.questions.length} ข้อ${
                          questionMode === 'vocab' ? ` (${totalStagesCovered} ด่าน)` : ''
                        }`}
                  </span>
                </div>
              </div>

              {/* Room Code + QR */}
              <div className="shrink-0 rounded-3xl bg-[#0D1022]/95 border-2 border-[#22D3EE]/60 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 shadow-2xl">
                <div className="w-36 h-36 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0">
                  {qrDataUrl ? (
                    <img src={qrDataUrl} alt={`QR Room ${roomCode}`} className="w-full h-full" />
                  ) : (
                    <span className="text-xs text-slate-500 font-bold">กำลังสร้าง QR...</span>
                  )}
                </div>
                <div className="text-center sm:text-left space-y-2">
                  <div className="text-[11px] font-black uppercase tracking-widest text-[#22D3EE]">
                    รหัสห้อง (ROOM CODE)
                  </div>
                  <div className="text-4xl font-mono font-black tracking-[0.2em] text-white">
                    {roomCode}
                  </div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(joinUrl);
                          toast.success('คัดลอกลิงก์เข้าห้อง Boss Raid แล้ว');
                        } catch {
                          toast.error('ไม่สามารถคัดลอกลิงก์ได้');
                        }
                      }}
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
                    {joinUrl && (
                      <a
                        href={joinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        เปิดหน้ามือถือ
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Joined Heroes Roster + Start Button */}
          <div className="rounded-3xl bg-[#0D1022]/95 border border-slate-800 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-[#22D3EE]" />
                <h2 className="text-lg font-black text-white">
                  ฮีโร่ที่พร้อมลุย ({playerList.length}/{BOSS_RAID_CONSTANTS.MAX_PLAYERS} คน)
                </h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                  {channelStatus === 'SUBSCRIBED' ? '● พร้อมรับนักเรียน' : channelStatus}
                </span>
              </div>

              <button
                type="button"
                disabled={playerList.length < 1 || questionsLoading || raidState.questions.length < 4}
                onClick={handleStartRaid}
                className="px-7 py-3 rounded-2xl bg-gradient-to-r from-[#FF3158] via-[#A855F7] to-[#22D3EE] hover:brightness-110 text-white font-black text-base shadow-xl shadow-purple-500/30 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Flame className="w-5 h-5" />
                <span>
                  {questionsLoading
                    ? 'กำลังโหลดคลังโจทย์...'
                    : `START BOSS RAID (${activeDiffCfg.labelTh})`}
                </span>
              </button>
            </div>

            {playerList.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700 bg-[#070914]/70 py-12 text-center space-y-1">
                <div className="text-sm font-bold text-slate-300">
                  ให้นักเรียนสแกน QR หรือเข้า <span className="text-[#FFD166] font-mono">/battle</span> แล้วกรอกรหัส{' '}
                  <span className="text-white font-mono">{roomCode}</span>
                </div>
                <div className="text-xs text-slate-500">
                  เมื่อนักเรียนเข้าห้องครบแล้ว เลือกระดับบอสและกด START BOSS RAID ได้เลย (เข้าคนเดียวเพื่อทดลองเล่นได้ด้วย!)
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                {playerList.map((p) => {
                  const preset = getFighterPreset(p.fighterId);
                  return (
                    <div
                      key={p.playerId}
                      className="rounded-2xl bg-[#070914] border border-slate-800 p-2.5 flex items-center gap-2"
                    >
                      <img
                        src={preset.spriteSrc}
                        alt={preset.name}
                        className="w-10 h-10 object-contain shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-black text-white truncate">{p.name}</div>
                        <div className="text-[10px] text-slate-400 truncate">{preset.name}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleKickPlayer(p.playerId)}
                        title="นำออกจากห้อง"
                        className="p-1 rounded-lg hover:bg-rose-500/20 text-slate-500 hover:text-rose-300 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </AdminSubpageShell>
      {settingsModal}
    </>
  );
}
