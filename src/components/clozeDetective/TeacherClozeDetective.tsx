'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  BarChart3,
  BookOpen,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Download,
  Eye,
  Flame,
  Lock,
  MessageSquareQuote,
  Pause,
  Play,
  QrCode,
  RotateCcw,
  Sparkles,
  Star,
  Swords,
  Target,
  Trophy,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  X,
  XCircle,
} from 'lucide-react';
import { supabase } from '@/utils/supabase/client';
import {
  BOSS_STORY_INTRO,
  CLOZE_COLORS,
  CLOZE_FIGHTERS,
  COLOR_ORDER,
  DEFAULT_GROUP_FIGHTERS,
  getClozeFighter,
  GROUPS,
  PRODUCTION_SENTENCE_FRAME,
  PRODUCTION_SLOT_ORDER,
  SENTENCE_FRAME,
  STAGE_DURATIONS_SEC,
  type ChoiceKey,
  type ClozeColor,
  type ClozeFighterId,
  type GroupId,
} from '@/data/clozeDetective/clozeDetectiveData';
import {
  buildDetectiveChannel,
  buildDpaSummaryCsv,
  buildPublicSyncState,
  computePercent,
  generateShortRoomCode,
  isCriticalHit,
  summarizePeerVotes,
  type BossSubStage,
  type ClassGoalPct,
  type DetectiveSyncState,
  type DetectiveTab,
  type GroupAnswerPayload,
  type GroupFighterPayload,
  type PeerVotePayload,
  type PracticeRound,
  type ProductionCardPayload,
  type WarmupSub,
} from '@/lib/clozeDetective/protocol';
import { playSfx } from '@/lib/clozeDetective/soundEffects';
import {
  ALL_CLOZE_MISSIONS,
  getClozeMission,
  type ClozeMissionId,
} from '@/data/clozeDetective/missions';
import {
  getProductionScene,
  PRODUCTION_SCENES,
  type ProductionSceneId,
} from '@/data/clozeDetective/productionScenes';
import DetectiveBossArena from './DetectiveBossArena';
import StageCutsceneModal, { type StageCutsceneConfig } from './StageCutsceneModal';

const TAB_DEFS: { id: DetectiveTab; label: string; min: string; arc: string }[] = [
  { id: 'warmup', label: '1. Boss Appears', min: '7m', arc: 'บอสครูเต้ท้าทาย' },
  { id: 'presentation', label: "2. Master's Lab", min: '12m', arc: 'ฝึกวิชากับอาจารย์' },
  { id: 'practice', label: '3. Training Ground', min: '16m', arc: 'ฝึกวิชาด้วยตัวเอง' },
  { id: 'production', label: '4. Ultimate Skill', min: '16m', arc: 'สร้างท่าไม้ตาย' },
  { id: 'wrapup', label: '5. Final Boss Raid', min: '9m', arc: 'ล่าบอสครูเต้ 4 ข้อ' },
];

const DEFAULT_TIMERS: Record<DetectiveTab, number> = {
  warmup: 60 + STAGE_DURATIONS_SEC.warmupMystery + STAGE_DURATIONS_SEC.warmupCrash, // 7m (1m + 2.5m + 3.5m)
  presentation: STAGE_DURATIONS_SEC.presentation, // 12m
  practice: STAGE_DURATIONS_SEC.practice, // 16m
  production: 960, // 16m total (7m build + 9m present)
  wrapup: STAGE_DURATIONS_SEC.wrapup, // 9m
};
const TOTAL_LESSON_SEC = 60 * 60;
const BOSS_DAMAGE_PER_Q = 10; // Presentation(-10) + Practice(-15) + Production(-35) + 4 Boss Qs(-40) = 100% KO!

type CutsceneStageId = 'presentation' | 'practice' | 'production';

const STAGE_CUTSCENES: Record<CutsceneStageId, {
  nextTab: DetectiveTab;
  stageLabel: string;
  titleTh: string;
  subtitleTh: string;
  videoSrc: string;
  fallbackArtSrc: string;
  damagePct: number;
  accentHex: string;
}> = {
  presentation: {
    nextTab: 'practice',
    stageLabel: 'PRESENTATION',
    titleTh: 'EMERALD CRESCENT NOVA!',
    subtitleTh: 'ปลดล็อกวิชา 4 สีครบแล้ว! ทลายเกราะบอส -10% HP',
    videoSrc: '/videos/battle/ultimate-knight.mp4',
    fallbackArtSrc: '/images/battle/ultimate-knight.jpg',
    damagePct: 10,
    accentHex: '#34D399',
  },
  practice: {
    nextTab: 'production',
    stageLabel: 'PRACTICE',
    titleTh: 'THOUSAND VOLT SLASH!',
    subtitleTh: 'ผ่านลานประลองครบ 3 รอบ! สายฟ้าฟาดบอส -15% HP',
    videoSrc: '/videos/battle/ultimate-ninja.mp4',
    fallbackArtSrc: '/images/battle/ultimate-ninja.jpg',
    damagePct: 15,
    accentHex: '#FACC15',
  },
  production: {
    nextTab: 'wrapup',
    stageLabel: 'PRODUCTION',
    titleTh: 'DRAGON INFERNO — ULTIMATE MOVE!',
    subtitleTh: 'รวมพลังท่าไม้ตายทั้ง 5 กลุ่ม! ดาเมจมหาศาล -35% HP!',
    videoSrc: '/videos/battle/ultimate-brawler.mp4',
    fallbackArtSrc: '/images/battle/ultimate-brawler.jpg',
    damagePct: 35,
    accentHex: '#FB923C',
  },
};


function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export default function TeacherClozeDetective() {
  const [missionId, setMissionId] = useState<ClozeMissionId>('kru-tae');
  const [sceneId, setSceneId] = useState<ProductionSceneId>('canteen');
  const [posterModalOpen, setPosterModalOpen] = useState(false);
  const [showSceneKeys, setShowSceneKeys] = useState(false);
  const [roomCode] = useState<string>(() => generateShortRoomCode());
  const [qrUrl, setQrUrl] = useState('');
  const [qrOpen, setQrOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showBeforeClue, setShowBeforeClue] = useState(false);
  const [showAfterClue, setShowAfterClue] = useState(false);
  const [dpaOpen, setDpaOpen] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [showFrame, setShowFrame] = useState(true);
  const [connectedGroups, setConnectedGroups] = useState<GroupId[]>([]);
  const [groupFighters, setGroupFighters] = useState<Record<GroupId, ClozeFighterId>>(
    () => ({ ...DEFAULT_GROUP_FIGHTERS })
  );

  // Stage state
  const [tab, setTab] = useState<DetectiveTab>('warmup');
  const [warmupSub, setWarmupSub] = useState<WarmupSub>('intro');
  const [warmupLocked, setWarmupLocked] = useState(false);
  const [warmupRevealed, setWarmupRevealed] = useState(false);
  const [crashRevealed, setCrashRevealed] = useState<Record<string, boolean>>({});

  // Presentation: 0=Blue(N), 1=Green(Adj), 2=Red(V), 3=Orange(Adv), 4=Summary All 4
  const [presPage, setPresPage] = useState<number>(0);
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashRevealed, setFlashRevealed] = useState(false);

  // Practice
  const [practiceRound, setPracticeRound] = useState<PracticeRound>(1);
  const [r1Idx, setR1Idx] = useState(0);
  const [r2SetIdx, setR2SetIdx] = useState(0);
  const [r2BlankIdx, setR2BlankIdx] = useState(0);
  const [r3Idx, setR3Idx] = useState(0);
  const [itemRevealed, setItemRevealed] = useState(false);

  // Production
  const [prodCards, setProdCards] = useState<Partial<Record<GroupId, ProductionCardPayload>>>({});
  const [flippedSlots, setFlippedSlots] = useState<Partial<Record<GroupId, boolean>>>({});
  const [focusedGroup, setFocusedGroup] = useState<GroupId | null>(null);
  const [peerVotes, setPeerVotes] = useState<Partial<Record<GroupId, Partial<Record<GroupId, PeerVotePayload>>>>>({});

  // PA 1.8.1 Class Goal Setting & PA 1.8.3 Post-Class Homework QR
  const [classGoalPct, setClassGoalPct] = useState<ClassGoalPct | null>(null);
  const [hwQrOpen, setHwQrOpen] = useState(false);
  const [hwQrUrl, setHwQrUrl] = useState('');

  // Wrap-up Boss Raid (5 questions = 20% HP each)
  const [bossIdx, setBossIdx] = useState(0);
  const [bossStage, setBossStage] = useState<BossSubStage>('ticket');
  const [bossHp, setBossHp] = useState(100);
  const [bossDamagedKeys, setBossDamagedKeys] = useState<Record<string, boolean>>({});
  const [activeCutscene, setActiveCutscene] = useState<StageCutsceneConfig | null>(null);
  const [cutscenesPlayed, setCutscenesPlayed] = useState<Record<string, boolean>>({});
  const [lastBossBanner, setLastBossBanner] = useState<'none' | 'critical' | 'hit' | 'miss'>('none');
  const [lastDamage, setLastDamage] = useState(0);
  const [attackTick, setAttackTick] = useState(0);
  const [attackingGroups, setAttackingGroups] = useState<GroupId[]>([]);
  const [missedGroups, setMissedGroups] = useState<GroupId[]>([]);

  // Answers store
  const [answers, setAnswers] = useState<Record<string, Partial<Record<GroupId, GroupAnswerPayload>>>>({});

  // Auto-running countdown timer + continuous 60-min lesson clock
  const [timerSec, setTimerSec] = useState<number>(DEFAULT_TIMERS.warmup);
  const [timerRunning, setTimerRunning] = useState(true);
  const [lessonElapsedSec, setLessonElapsedSec] = useState(0);

  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);


  const mission = useMemo(() => getClozeMission(missionId), [missionId]);
  const activeBoss = useMemo(
    () => ({ id: mission.id, nameTh: mission.bossName, imageSrc: mission.bossImage }),
    [mission]
  );
  const activeScene = useMemo(() => getProductionScene(sceneId), [sceneId]);

  const switchMission = (nextId: ClozeMissionId) => {
    const nextMission = getClozeMission(nextId);
    setMissionId(nextId);
    setSceneId(nextMission.defaultSceneId);
    setTab('warmup');
    setWarmupSub('intro');
    setWarmupLocked(false);
    setWarmupRevealed(false);
    setCrashRevealed({});
    setPresPage(0);
    setPracticeRound(1);
    setR1Idx(0);
    setR2SetIdx(0);
    setR2BlankIdx(0);
    setR3Idx(0);
    setItemRevealed(false);
    setShowBeforeClue(false);
    setShowAfterClue(false);
    setProdCards({});
    setFlippedSlots({});
    setFocusedGroup(null);
    setPeerVotes({});
    setBossIdx(0);
    setBossStage('ticket');
    setBossHp(100);
    setBossDamagedKeys({});
    setCutscenesPlayed({});
    setLastBossBanner('none');
    setAttackingGroups([]);
    setMissedGroups([]);
    setAnswers({});
    setTimerSec(DEFAULT_TIMERS.warmup);
    setTimerRunning(true);
    playSfx('flip', sfxEnabled);
  };

  const activeItemKey = useMemo(() => {
    if (tab === 'warmup') return warmupSub === 'mystery' ? mission.warmupMystery.id : warmupSub === 'intro' ? 'wu-intro' : 'wu-crash';
    if (tab === 'practice') {
      if (practiceRound === 1) return mission.practiceRound1[r1Idx].id;
      if (practiceRound === 2) return mission.practiceRound2Sets[r2SetIdx].blanks[r2BlankIdx].id;
      return mission.practiceRound3Passage.items[r3Idx].id;
    }
    if (tab === 'wrapup') return mission.bossRaidItems[bossIdx].id;
    return tab;
  }, [tab, warmupSub, practiceRound, r1Idx, r2SetIdx, r2BlankIdx, r3Idx, bossIdx, mission]);

  const currentAnswers = answers[activeItemKey] ?? {};

  const syncState: DetectiveSyncState = useMemo(() => {
    const base: DetectiveSyncState = {
      missionId,
      tab,
      warmupSub,
      warmupLocked,
      warmupRevealed,
      practiceRound,
      activeItemKey,
      itemOpen: tab === 'wrapup' ? bossStage === 'attack' : true,
      itemRevealed: tab === 'wrapup' ? bossStage === 'revealed' : itemRevealed,
      bossStage,
      bossHp,
      countdownSec: timerSec,
      countdownRunning: timerRunning,
      classGoalPct,
      focusedGroupId: tab === 'production' ? focusedGroup : null,
    };
    if (tab === 'wrapup' && bossStage === 'revealed') {
      const it = mission.bossRaidItems[bossIdx];
      base.correctChoice = it.correctKey;
      base.correctColor = it.correctColor;
    }
    return base;
  }, [missionId, tab, warmupSub, warmupLocked, warmupRevealed, practiceRound, activeItemKey, bossStage, itemRevealed, bossHp, timerSec, timerRunning, bossIdx, mission, classGoalPct, focusedGroup]);

  const latestSyncRef = useRef(syncState);
  latestSyncRef.current = syncState;


  const joinUrl = useMemo(() => {
    if (typeof window === 'undefined') return `/play/cloze-detective?room=${roomCode}`;
    return `${window.location.origin}/play/cloze-detective?room=${roomCode}`;
  }, [roomCode]);

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(joinUrl).catch(() => undefined);
    }
    setCopiedLink(true);
    playSfx('flip', sfxEnabled);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  // Generate QR Code
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}/play/cloze-detective?room=${roomCode}`;
    QRCode.toDataURL(url, { width: 280, margin: 1 })
      .then(setQrUrl)
      .catch(() => undefined);
    const hwUrl = `${window.location.origin}/practice/cloze-detective-homework`;
    QRCode.toDataURL(hwUrl, { width: 360, margin: 1 })
      .then(setHwQrUrl)
      .catch(() => undefined);
  }, [roomCode]);

  // Continuous 60-minute lesson clock
  useEffect(() => {
    const id = window.setInterval(() => {
      setLessonElapsedSec((prev) => Math.min(TOTAL_LESSON_SEC, prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          playSfx('buzz', sfxEnabled);
          return 0;
        }
        if (prev <= 6) playSfx('tick', sfxEnabled);
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, sfxEnabled]);

  // Realtime sync (skipped in Demo/Offline mode)
  useEffect(() => {
    if (demoMode) return;
    const channel = supabase.channel(buildDetectiveChannel(roomCode), {
      config: { broadcast: { self: false }, presence: { key: `teacher-${roomCode}` } },
    });

    channel
      .on('broadcast', { event: 'det_answer' }, ({ payload }) => {
        const ans = payload as GroupAnswerPayload;
        if (!ans?.groupId || !ans?.itemKey) return;
        playSfx('submit', sfxEnabled);
        if (ans.fighterId) {
          setGroupFighters((prev) => ({ ...prev, [ans.groupId]: ans.fighterId! }));
        }
        setAnswers((prev) => ({
          ...prev,
          [ans.itemKey]: { ...(prev[ans.itemKey] ?? {}), [ans.groupId]: ans },
        }));
      })
      .on('broadcast', { event: 'det_fighter' }, ({ payload }) => {
        const fp = payload as GroupFighterPayload;
        if (!fp?.groupId || !fp?.fighterId) return;
        setGroupFighters((prev) => ({ ...prev, [fp.groupId]: fp.fighterId }));
      })
      .on('broadcast', { event: 'det_card' }, ({ payload }) => {
        const card = payload as ProductionCardPayload;
        if (!card?.groupId) return;
        playSfx('submit', sfxEnabled);
        if (card.fighterId) {
          setGroupFighters((prev) => ({ ...prev, [card.groupId]: card.fighterId! }));
        }
        setProdCards((prev) => ({ ...prev, [card.groupId]: card }));
      })
      .on('broadcast', { event: 'det_peer_vote' }, ({ payload }) => {
        const vote = payload as PeerVotePayload;
        if (!vote?.targetGroupId || !vote?.fromGroupId || vote.targetGroupId === vote.fromGroupId) return;
        playSfx('submit', sfxEnabled);
        setPeerVotes((prev) => ({
          ...prev,
          [vote.targetGroupId]: {
            ...(prev[vote.targetGroupId] ?? {}),
            [vote.fromGroupId]: vote,
          },
        }));
      })
      .on('broadcast', { event: 'det_ping' }, () => {
        channel
          .send({
            type: 'broadcast',
            event: 'det_state',
            payload: buildPublicSyncState(latestSyncRef.current),
          })
          .catch(() => undefined);
      })
      .on('presence', { event: 'sync' }, () => {
        const st = channel.presenceState();
        const found = new Set<GroupId>();
        Object.values(st).forEach((list) => {
          if (!Array.isArray(list)) return;
          (list as Array<{ role?: string; groupId?: number; fighterId?: ClozeFighterId }>).forEach((p) => {
            if (p?.role === 'group' && p.groupId && p.groupId >= 1 && p.groupId <= 5) {
              const gid = p.groupId as GroupId;
              found.add(gid);
              if (p.fighterId) {
                setGroupFighters((prev) => ({ ...prev, [gid]: p.fighterId! }));
              }
            }
          });
        });
        setConnectedGroups(Array.from(found).sort());
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          channel
            .send({
              type: 'broadcast',
              event: 'det_state',
              payload: buildPublicSyncState(latestSyncRef.current),
            })
            .catch(() => undefined);
        }
      });

    channelRef.current = channel;
    return () => {
      supabase.removeChannel(channel);
      channelRef.current = null;
    };
  }, [roomCode, demoMode, sfxEnabled]);

  useEffect(() => {
    if (demoMode || !channelRef.current) return;
    channelRef.current
      .send({
        type: 'broadcast',
        event: 'det_state',
        payload: buildPublicSyncState(syncState),
      })
      .catch(() => undefined);
  }, [syncState, demoMode]);


  const triggerStageCutscene = (fromTab: CutsceneStageId) => {
    const cfg = STAGE_CUTSCENES[fromTab];
    const alreadyPlayed = Boolean(cutscenesPlayed[fromTab]);
    const fromHp = bossHp;
    const dmg = alreadyPlayed ? 0 : cfg.damagePct;
    const toHp = Math.max(0, fromHp - dmg);
    if (!alreadyPlayed) {
      setCutscenesPlayed((prev) => ({ ...prev, [fromTab]: true }));
      setBossHp(toHp);
    }
    playSfx('critical', sfxEnabled);
    setActiveCutscene({
      id: fromTab,
      stageLabel: cfg.stageLabel,
      titleTh: cfg.titleTh,
      subtitleTh: cfg.subtitleTh,
      videoSrc: cfg.videoSrc,
      fallbackArtSrc: cfg.fallbackArtSrc,
      damagePct: dmg || cfg.damagePct,
      fromHp,
      toHp,
      accentHex: cfg.accentHex,
      bossName: activeBoss.nameTh,
      bossImageSrc: activeBoss.imageSrc,
    });
  };

  const switchTab = (next: DetectiveTab) => {
    setTab(next);
    setItemRevealed(false);
    setLastBossBanner('none');
    setAttackingGroups([]);
    setMissedGroups([]);
    setTimerSec(DEFAULT_TIMERS[next]);
    setTimerRunning(true);
  };

  const cycleGroupFighter = (g: GroupId) => {
    setGroupFighters((prev) => {
      const idx = CLOZE_FIGHTERS.findIndex((f) => f.id === prev[g]);
      const next = CLOZE_FIGHTERS[(idx + 1) % CLOZE_FIGHTERS.length].id;
      return { ...prev, [g]: next };
    });
    playSfx('flip', sfxEnabled);
  };

  // Demo helper to simulate 5 groups answering quickly during rehearsal/offline
  const simulateDemoAnswers = useCallback(() => {
    const now = Date.now();
    if (tab === 'warmup') {
      const sample: ChoiceKey[] = ['A', 'A', 'B', 'A', 'C'];
      const map: Partial<Record<GroupId, GroupAnswerPayload>> = {};
      GROUPS.forEach((g, idx) => {
        map[g] = { groupId: g, itemKey: mission.warmupMystery.id, choice: sample[idx], fighterId: groupFighters[g], at: now + idx };
      });
      setAnswers((prev) => ({ ...prev, [mission.warmupMystery.id]: map }));
      playSfx('submit', sfxEnabled);
      return;
    }
    if (tab === 'production') {
      setProdCards({
        1: {
          groupId: 1, green: 'helpful', blue: 'student', red: 'cleans', orange: 'neatly', hiddenSlot: 'orange', hiddenIndex: 5, fighterId: groupFighters[1], submittedAt: now,
          tokens: [{ word: 'The' }, { word: 'helpful', color: 'green' }, { word: 'student', color: 'blue' }, { word: 'cleans', color: 'red' }, { word: 'the yard' }, { word: 'neatly', color: 'orange' }],
        },
        2: {
          groupId: 2, green: 'playful', blue: 'puppy', red: 'runs', orange: 'quickly', hiddenSlot: 'green', hiddenIndex: 1, fighterId: groupFighters[2], submittedAt: now + 1,
          tokens: [{ word: 'A' }, { word: 'playful', color: 'green' }, { word: 'puppy', color: 'blue' }, { word: 'runs', color: 'red' }, { word: 'quickly', color: 'orange' }],
        },
        3: {
          groupId: 3, green: 'kind', blue: 'teacher', red: 'guides', orange: 'patiently', hiddenSlot: 'red', hiddenIndex: 3, fighterId: groupFighters[3], submittedAt: now + 2,
          tokens: [{ word: 'Our' }, { word: 'kind', color: 'green' }, { word: 'teacher', color: 'blue' }, { word: 'guides', color: 'red' }, { word: 'patiently', color: 'orange' }],
        },
        4: {
          groupId: 4, green: 'focused', blue: 'student', red: 'studies', orange: 'quietly', hiddenSlot: 'blue', hiddenIndex: 2, fighterId: groupFighters[4], submittedAt: now + 3,
          tokens: [{ word: 'The' }, { word: 'focused', color: 'green' }, { word: 'student', color: 'blue' }, { word: 'studies', color: 'red' }, { word: 'in' }, { word: 'the school' }, { word: 'quietly', color: 'orange' }],
        },
        5: {
          groupId: 5, green: 'happy', blue: 'classmate', red: 'eats', orange: 'well', hiddenSlot: 'orange', hiddenIndex: 3, fighterId: groupFighters[5], submittedAt: now + 4,
          tokens: [{ word: 'My' }, { word: 'classmate', color: 'blue' }, { word: 'eats', color: 'red' }, { word: 'well', color: 'orange' }],
        },
      });
      playSfx('submit', sfxEnabled);
      return;
    }
    if (tab === 'practice') {
      const map: Partial<Record<GroupId, GroupAnswerPayload>> = {};
      if (practiceRound === 1) {
        const it = mission.practiceRound1[r1Idx];
        GROUPS.forEach((g, i) => {
          map[g] = { groupId: g, itemKey: it.id, color: i === 4 ? 'blue' : it.correctColor, at: now + i };
        });
        setAnswers((prev) => ({ ...prev, [it.id]: map }));
      } else if (practiceRound === 2) {
        const set = mission.practiceRound2Sets[r2SetIdx];
        const b = set.blanks[r2BlankIdx];
        GROUPS.forEach((g, i) => {
          const w = i === 3 ? set.words[0] : { word: b.correctWord, color: b.correctColor };
          map[g] = { groupId: g, itemKey: b.id, word: w.word, color: w.color, at: now + i };
        });
        setAnswers((prev) => ({ ...prev, [b.id]: map }));
      } else {
        const it = mission.practiceRound3Passage.items[r3Idx];
        GROUPS.forEach((g, i) => {
          map[g] = {
            groupId: g,
            itemKey: it.id,
            choice: i === 4 ? 'D' : it.correctKey,
            color: i === 4 ? 'blue' : it.correctColor,
            at: now + i,
          };
        });
        setAnswers((prev) => ({ ...prev, [it.id]: map }));
      }
      playSfx('submit', sfxEnabled);
      return;
    }
    if (tab === 'wrapup') {
      const it = mission.bossRaidItems[bossIdx];
      const map: Partial<Record<GroupId, GroupAnswerPayload>> = {};
      GROUPS.forEach((g, i) => {
        map[g] = {
          groupId: g,
          itemKey: it.id,
          choice: i === 4 ? 'D' : it.correctKey,
          color: it.correctColor,
          fighterId: groupFighters[g],
          at: now + i,
        };
      });
      setAnswers((prev) => ({ ...prev, [it.id]: map }));
      setBossStage('attack');
      playSfx('submit', sfxEnabled);
    }
  }, [tab, practiceRound, r1Idx, r2SetIdx, r2BlankIdx, r3Idx, bossIdx, groupFighters, sfxEnabled]);

  const handleRevealBoss = () => {
    const it = mission.bossRaidItems[bossIdx];
    const hitGroups = GROUPS.filter((g) => currentAnswers[g]?.choice === it.correctKey);
    const missGroups = GROUPS.filter((g) => currentAnswers[g] && currentAnswers[g]?.choice !== it.correctKey);

    setBossStage('revealed');
    setTimerRunning(false);
    setAttackingGroups(hitGroups);
    setMissedGroups(missGroups);
    setAttackTick((t) => t + 1);

    if (!bossDamagedKeys[it.id]) {
      setBossDamagedKeys((prev) => ({ ...prev, [it.id]: true }));
      const remainingQs = Math.max(1, mission.bossRaidItems.length - Object.keys(bossDamagedKeys).length);
      const qDamage = bossHp <= remainingQs * BOSS_DAMAGE_PER_Q
        ? Math.ceil(bossHp / remainingQs)
        : Math.ceil(bossHp / remainingQs);
      if (isCriticalHit(hitGroups.length, 5)) {
        const nextHp = Math.max(0, bossHp - qDamage);
        setBossHp(nextHp);
        setLastDamage(qDamage);
        setLastBossBanner('critical');
        playSfx(nextHp === 0 ? 'victory' : 'critical', sfxEnabled);
      } else if (hitGroups.length > 0) {
        const partialDmg = Math.max(1, Math.round((hitGroups.length / 5) * qDamage));
        const nextHp = Math.max(0, bossHp - partialDmg);
        setBossHp(nextHp);
        setLastDamage(partialDmg);
        setLastBossBanner('hit');
        playSfx(nextHp === 0 ? 'victory' : 'correct', sfxEnabled);
      } else {
        setLastDamage(0);
        setLastBossBanner('miss');
        playSfx('buzz', sfxEnabled);
      }
    }
  };

  // DPA Accuracy Progression Metrics
  const dpaMetrics = useMemo(() => {
    const calcAccuracy = (
      items: { id: string; correctKey?: ChoiceKey; correctColor?: ClozeColor; correctWord?: string }[],
      mode: 'choice' | 'color' | 'word'
    ) => {
      let total = 0;
      let rightChoice = 0;
      let rightColor = 0;
      for (const it of items) {
        const map = answers[it.id] ?? {};
        for (const g of GROUPS) {
          const a = map[g];
          if (!a) continue;
          total += 1;
          if (mode === 'choice' && a.choice === it.correctKey) rightChoice += 1;
          if (mode === 'color' && a.color === it.correctColor) rightChoice += 1;
          if (mode === 'word' && a.word === it.correctWord) rightChoice += 1;
          if (it.correctColor && a.color === it.correctColor) rightColor += 1;
        }
      }
      return {
        total,
        correctPct: computePercent(rightChoice, total),
        colorPct: computePercent(rightColor, total),
      };
    };

    return {
      warmup: calcAccuracy([{ id: mission.warmupMystery.id, correctKey: mission.warmupMystery.correctKey, correctColor: mission.warmupMystery.correctColor }], 'choice'),
      drillR1: calcAccuracy(mission.practiceRound1.map((i) => ({ id: i.id, correctColor: i.correctColor })), 'color'),
      drillR3: calcAccuracy(mission.practiceRound3Passage.items.map((i) => ({ id: i.id, correctKey: i.correctKey, correctColor: i.correctColor })), 'choice'),
      boss: calcAccuracy(mission.bossRaidItems.map((i) => ({ id: i.id, correctKey: i.correctKey, correctColor: i.correctColor })), 'choice'),
    };
  }, [answers]);

  const exportDpa = (format: 'csv' | 'json') => {
    const rows: {
      stage: string;
      item: string;
      groupId: number;
      choice: string;
      color: string;
      isChoiceCorrect: boolean;
      isColorCorrect: boolean;
    }[] = [];
    const pushItems = (
      stage: string,
      items: { id: string; correctKey?: ChoiceKey; correctColor?: ClozeColor; correctWord?: string }[]
    ) => {
      for (const it of items) {
        const map = answers[it.id] ?? {};
        for (const g of GROUPS) {
          const a = map[g];
          if (!a) continue;
          rows.push({
            stage,
            item: it.id,
            groupId: g,
            choice: a.choice ?? a.word ?? '',
            color: a.color ?? '',
            isChoiceCorrect: it.correctKey ? a.choice === it.correctKey : it.correctWord ? a.word === it.correctWord : a.color === it.correctColor,
            isColorCorrect: it.correctColor ? a.color === it.correctColor : false,
          });
        }
      }
    };
    pushItems('warmup', [{ id: mission.warmupMystery.id, correctKey: mission.warmupMystery.correctKey, correctColor: mission.warmupMystery.correctColor }]);
    pushItems('drill_r1', mission.practiceRound1.map((i) => ({ id: i.id, correctColor: i.correctColor })));
    pushItems('drill_r3', mission.practiceRound3Passage.items);
    pushItems('boss_raid', mission.bossRaidItems);

    const content =
      format === 'csv'
        ? buildDpaSummaryCsv(rows)
        : JSON.stringify({ roomCode, classGoalPct, dpaMetrics, productionCards: prodCards, peerVotes, rows }, null, 2);
    const blob = new Blob([format === 'csv' ? `\uFEFF${content}` : content], {
      type: format === 'csv' ? 'text/csv;charset=utf-8' : 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `detective-cloze-${missionId}-${roomCode}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const warmupDist = useMemo(() => {
    const counts: Record<ChoiceKey, number> = { A: 0, B: 0, C: 0, D: 0 };
    const wu = answers[mission.warmupMystery.id] ?? {};
    Object.values(wu).forEach((a) => {
      if (a?.choice) counts[a.choice] += 1;
    });
    const total = counts.A + counts.B + counts.C + counts.D;
    return { counts, total };
  }, [answers]);

  const activeTabDef = TAB_DEFS.find((t) => t.id === tab)!;

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900 flex flex-col">
      {/* 5-Boss Standalone Campaign Bar */}
      <div className="bg-slate-900 text-white px-3 sm:px-5 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-bold text-slate-400 mr-1">เลือกชุดบอส (5 ชุดแยกอิสระ):</span>
          {ALL_CLOZE_MISSIONS.map((m) => {
            const active = missionId === m.id;
            const isFinal = m.id === 'kru-tae';
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => switchMission(m.id)}
                className={`px-3 py-1 rounded-lg font-black cursor-pointer transition ${
                  active
                    ? isFinal
                      ? 'bg-rose-500 text-white ring-2 ring-amber-300'
                      : 'bg-amber-400 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {m.shortLabelTh}
              </button>
            );
          })}
        </div>
        <div className="text-[11px] font-bold text-amber-300 hidden md:block">
          {mission.badgeTh} • คำศัพท์ 24 คำ + โจทย์ + ภาพเฉพาะบอสนี้
        </div>
      </div>

      {/* Global Top Bar */}
      <header className="bg-white border-b border-slate-200 px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
        {/* 5-Tab Switcher with Story Arc */}
        <nav className="flex flex-wrap items-center gap-1">
          {TAB_DEFS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => switchTab(t.id)}
              title={t.arc}
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
                tab === t.id
                  ? 'bg-[#1E4D7B] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t.label} <span className="opacity-70 font-normal">({t.min})</span>
            </button>
          ))}
        </nav>

        {/* Connected Groups + Timer + Utility Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {classGoalPct && (
            <span
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#E8F3E8] border border-[#2A5E32]/50 text-[#2A5E32] text-xs font-black"
              title="เป้าหมายความแม่นยำของห้อง (PA 1.8.1)"
            >
              <Target className="w-3.5 h-3.5" /> Goal {classGoalPct}%
            </span>
          )}
          <div className="flex items-center gap-1">
            {GROUPS.map((g) => {
              const online = demoMode || connectedGroups.includes(g);
              const answered = Boolean(currentAnswers[g]);
              return (
                <span
                  key={g}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-black border ${
                    answered
                      ? 'bg-[#2A5E32] text-white border-[#2A5E32]'
                      : online
                        ? 'bg-[#E6EEF7] text-[#1E4D7B] border-[#1E4D7B]/40'
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                  }`}
                >
                  G{g}
                </span>
              );
            })}
          </div>

          {/* Auto-Running Stage Timer + 60m Lesson Clock */}
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl text-white px-2.5 py-1 font-mono text-sm font-bold tabular-nums transition ${
              timerSec === 0
                ? 'bg-[#8C2D23] animate-pulse'
                : timerSec <= 60
                  ? 'bg-amber-600'
                  : 'bg-slate-900'
            }`}
          >
            <span title="เวลาที่เหลือของหน้านี้">{timerSec === 0 ? '00:00' : fmtTime(timerSec)}</span>
            <span className="text-[10px] opacity-70 font-sans hidden sm:inline">
              | คาบ {fmtTime(lessonElapsedSec)}/60:00
            </span>
            <button type="button" onClick={() => setTimerRunning((v) => !v)} className="p-0.5 hover:text-amber-300 cursor-pointer" title="เริ่ม/หยุดเวลา">
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerSec(DEFAULT_TIMERS[tab]);
                setTimerRunning(true);
              }}
              className="p-0.5 hover:text-amber-300 cursor-pointer"
              title="รีเซ็ตเวลาหน้านี้แล้วนับต่อ"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#E6EEF7] text-[#1E4D7B] text-xs font-black cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5" /> {roomCode}
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition ${
              copiedLink
                ? 'bg-[#E8F3E8] border-[#2A5E32] text-[#2A5E32]'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
            title="คัดลอกลิงก์ให้นักเรียนกดเข้าห้องได้ทันที"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedLink ? 'คัดลอกแล้ว!' : 'คัดลอกลิงก์'}
          </button>

          <button
            type="button"
            onClick={() => setShowFrame((v) => !v)}
            className={`p-1.5 rounded-xl border cursor-pointer ${showFrame ? 'bg-[#FCF0E2] border-[#9A5113] text-[#9A5113]' : 'bg-white border-slate-300 text-slate-500'}`}
            title="เปิด/ปิดแถบ Sentence Frame"
          >
            <MessageSquareQuote className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setDemoMode((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              demoMode ? 'bg-amber-100 border-amber-400 text-amber-900' : 'bg-white border-slate-300 text-slate-600'
            }`}
            title="สลับโหมด Offline/Demo"
          >
            {demoMode ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
            {demoMode ? 'Demo' : 'Live'}
          </button>

          <button
            type="button"
            onClick={() => setSfxEnabled((v) => !v)}
            className="p-1.5 rounded-xl bg-white border border-slate-300 text-slate-700 cursor-pointer"
            title="เปิด/ปิดเสียงเอฟเฟกต์"
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Pinned Sentence Frame Banner */}
      {showFrame && (
        <div className="bg-[#FCF0E2] border-b border-[#9A5113]/25 px-4 py-1.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm sm:text-base font-bold text-[#9A5113]">
          <span className="px-2 py-0.5 rounded-md bg-[#9A5113] text-white text-xs font-black">
            ภารกิจ: {activeTabDef.arc}
          </span>
          <span>Sentence Frame: &ldquo;{tab === 'production' ? PRODUCTION_SENTENCE_FRAME : SENTENCE_FRAME}&rdquo;</span>
        </div>
      )}

      {/* Main Full-Width Projection Canvas */}
      <main className="flex-1 p-3 sm:p-5 md:p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-5">
        {/* ================= TAB 1: WARM-UP ================= */}
        {tab === 'warmup' && (
          <div className="space-y-5 flex-1 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setWarmupSub('intro')}
                  className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer inline-flex items-center gap-1.5 ${warmupSub === 'intro' ? 'bg-[#8C2D23] text-white' : 'bg-white border border-slate-300'}`}
                >
                  <Flame className="w-4 h-4" /> 1A: {activeBoss.nameTh}ท้าทาย!
                </button>
                <button
                  type="button"
                  onClick={() => { setWarmupSub('mystery'); setTimerSec(STAGE_DURATIONS_SEC.warmupMystery); setTimerRunning(true); }}
                  className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${warmupSub === 'mystery' ? 'bg-[#1E4D7B] text-white' : 'bg-white border border-slate-300'}`}
                >
                  1B: O-NET Mystery Box (2.5m)
                </button>
                <button
                  type="button"
                  onClick={() => { setWarmupSub('crash'); setTimerSec(STAGE_DURATIONS_SEC.warmupCrash); setTimerRunning(true); }}
                  className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${warmupSub === 'crash' ? 'bg-[#1E4D7B] text-white' : 'bg-white border border-slate-300'}`}
                >
                  1C: Thai-Eng Crash! (3.5m)
                </button>
              </div>
              {demoMode && warmupSub === 'mystery' && (
                <button type="button" onClick={simulateDemoAnswers} className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-400 text-xs font-bold text-amber-900 cursor-pointer">
                  จำลอง 5 กลุ่มตอบ (Demo)
                </button>
              )}
            </div>

            {warmupSub === 'intro' && (
              <div className="relative rounded-3xl overflow-hidden bg-slate-950 text-white border-2 border-slate-800 shadow-xl flex-1 flex flex-col justify-between p-6 sm:p-10 min-h-[500px]">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-45"
                  style={{ backgroundImage: "url('/images/battle/stage-colosseum-inferno.jpg')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/50" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
                  <div className="lg:col-span-7 space-y-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/90 text-xs sm:text-sm font-black tracking-wider uppercase">
                      <Swords className="w-4 h-4" /> Boss Challenge!
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight text-amber-300 drop-shadow">
                      {mission.storyTitleTh}
                    </h1>
                    <p className="text-xl sm:text-2xl text-slate-200 font-semibold leading-relaxed">
                      {mission.storySubtitleTh}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
                      {BOSS_STORY_INTRO.missions.map((m) => (
                        <div key={m.step} className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-3">
                          <div className="text-[11px] font-black text-amber-300 uppercase">{m.step}</div>
                          <div className="text-base font-black">{m.label}</div>
                          <div className="text-xs text-slate-300">{m.desc}</div>
                        </div>
                      ))}
                    </div>

                    {/* Sub-mode 1A: Class Goal Setting (PA 1.8.1) */}
                    <div className="rounded-2xl bg-white/10 backdrop-blur border border-amber-300/40 p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-black text-amber-300">
                          <Target className="w-4 h-4" /> Class Goal Setting (PA 1.8.1)
                        </span>
                        {classGoalPct && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-xs font-black">
                            Locked: {classGoalPct}%
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-slate-100">
                        What is our class target accuracy today?
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {([75, 80, 90] as ClassGoalPct[]).map((pct) => {
                          const active = classGoalPct === pct;
                          return (
                            <button
                              key={pct}
                              type="button"
                              onClick={() => {
                                setClassGoalPct(pct);
                                playSfx('flip', sfxEnabled);
                              }}
                              className={`px-4 py-2 rounded-xl text-sm font-black border-2 cursor-pointer transition ${
                                active
                                  ? 'bg-emerald-400 border-emerald-200 text-slate-950 shadow'
                                  : 'bg-white/10 border-white/25 text-white hover:bg-white/20'
                              }`}
                            >
                              {pct}%{pct === 80 ? ' Critical Hit' : ''}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => { setWarmupSub('mystery'); setTimerSec(STAGE_DURATIONS_SEC.warmupMystery); setTimerRunning(true); playSfx('critical', sfxEnabled); }}
                        className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xl font-black shadow-lg cursor-pointer transition"
                      >
                        รับคำท้า! เริ่ม O-NET Mystery Box →
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeBoss.imageSrc}
                      alt={activeBoss.nameTh}
                      className="w-64 sm:w-80 md:w-96 object-contain drop-shadow-[0_12px_36px_rgba(239,68,68,0.55)]"
                    />
                    <div className="mt-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-rose-500/60 text-sm font-black text-rose-300">
                      {activeBoss.nameTh} • HP {bossHp}%
                    </div>
                  </div>
                </div>
              </div>
            )}

            {warmupSub === 'mystery' && (
              <div className="rounded-3xl bg-white border-2 border-slate-200 shadow-sm p-8 sm:p-12 space-y-8 flex-1 flex flex-col justify-center">
                <div className="text-center text-sm font-black uppercase tracking-wider text-[#1E4D7B]">
                  O-NET Mystery Box — ลองเดาคำตอบก่อนเริ่มฝึกวิชา!
                </div>
                <div className="text-4xl sm:text-5xl md:text-6xl font-black text-center leading-relaxed">
                  <span className="blur-[5px] select-none bg-slate-200 px-4 py-1 rounded-xl mr-3">
                    {mission.warmupMystery.blurredPrefix}
                  </span>
                  <span>{mission.warmupMystery.promptTail}</span>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {mission.warmupMystery.options.map((opt) => {
                    const isCorrect = warmupRevealed && opt.key === mission.warmupMystery.correctKey;
                    const cnt = warmupDist.counts[opt.key];
                    const pct = computePercent(cnt, warmupDist.total);
                    return (
                      <div
                        key={opt.key}
                        className="rounded-2xl border-2 p-5 text-center space-y-3"
                        style={
                          isCorrect
                            ? { backgroundColor: CLOZE_COLORS.green.bgHex, borderColor: CLOZE_COLORS.green.hex, color: CLOZE_COLORS.green.hex }
                            : { backgroundColor: '#F8FAFC', borderColor: '#CBD5E1' }
                        }
                      >
                        <div className="text-3xl sm:text-4xl font-black">{opt.key}. {opt.label}</div>
                        <div className="h-4 rounded-full bg-slate-200 overflow-hidden">
                          <div className="h-full bg-[#1E4D7B] transition-all" style={{ width: `${pct}%` }} />
                        </div>
                        <div className="text-sm font-mono font-bold text-slate-600">{cnt} กลุ่ม ({pct}%)</div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => { setWarmupLocked(true); playSfx('flip', sfxEnabled); }}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 text-white text-lg font-bold cursor-pointer"
                  >
                    <Lock className="w-5 h-5" />
                    {warmupLocked ? 'ล็อกคำตอบไว้เฉลยช่วง Wrap-up แล้ว' : 'Lock & Save Answer for Wrap-up'}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setTimerSec(20); setTimerRunning(true); }}
                    className="px-5 py-3.5 rounded-2xl bg-[#E6EEF7] text-[#1E4D7B] text-lg font-bold cursor-pointer"
                  >
                    เริ่มจับเวลา 20 วินาที
                  </button>
                </div>

                {warmupRevealed && (
                  <div className="rounded-2xl bg-[#E8F3E8] border-2 border-[#2A5E32] p-5 text-center text-xl sm:text-2xl font-bold text-[#2A5E32]">
                    ✅ {mission.warmupMystery.explanationTh}
                  </div>
                )}
              </div>
            )}

            {warmupSub === 'crash' && (
              <div className="space-y-4">
                <div className="text-center text-lg sm:text-xl font-bold text-slate-600">
                  ประโยคเหล่านี้ถูกหรือผิด? ให้นักเรียนช่วยกันวิเคราะห์ก่อนครูคลิกปุ่มเฉลย
                </div>
                <div className="grid grid-cols-1 gap-5">
                  {mission.thaiEngCrash.map((item, idx) => {
                    const open = Boolean(crashRevealed[item.id]);
                    return (
                      <div
                        key={item.id}
                        className={`rounded-3xl bg-white border-2 p-6 sm:p-8 transition ${
                          open ? 'border-[#8C2D23]' : 'border-slate-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="space-y-1">
                            {/* NO line-through — crisp, normal readable text */}
                            <div className="text-3xl sm:text-5xl font-black text-slate-900">
                              {idx + 1}. {item.broken}
                            </div>
                            <div className="text-lg sm:text-xl font-semibold text-slate-500">
                              ความหมายที่ต้องการ: &ldquo;{item.meaningTh}&rdquo;
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setCrashRevealed((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                              playSfx(open ? 'flip' : 'buzz', sfxEnabled);
                            }}
                            className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-base sm:text-lg font-black cursor-pointer transition ${
                              open
                                ? 'bg-slate-200 text-slate-800'
                                : 'bg-[#8C2D23] hover:bg-red-800 text-white shadow-sm'
                            }`}
                          >
                            <XCircle className="w-5 h-5" />
                            {open ? 'ซ่อนคำตอบ' : 'กดบอกว่าผิด! ดูวิธีแก้'}
                          </button>
                        </div>

                        {open && (
                          <div className="mt-5 pt-5 border-t-2 border-slate-100 space-y-4">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#F9E8E6] border-2 border-[#8C2D23] text-[#8C2D23] text-lg sm:text-xl font-black">
                              <XCircle className="w-5 h-5" /> ผิด! — {item.wrongHintTh}
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5 text-3xl sm:text-4xl font-black">
                              <span className="text-[#2A5E32] mr-1">✅ ที่ถูก:</span>
                              {item.fixedTokens.map((tok, ti) =>
                                tok.color ? (
                                  <span
                                    key={ti}
                                    className="px-4 py-1.5 rounded-2xl border-2"
                                    style={{
                                      backgroundColor: CLOZE_COLORS[tok.color].bgHex,
                                      borderColor: CLOZE_COLORS[tok.color].hex,
                                      color: CLOZE_COLORS[tok.color].hex,
                                    }}
                                  >
                                    {tok.text}{' '}
                                    <span className="text-sm font-bold">({CLOZE_COLORS[tok.color].shortEn})</span>
                                  </span>
                                ) : (
                                  <span key={ti}>{tok.text}</span>
                                )
                              )}
                            </div>

                            <p className="text-lg sm:text-xl text-slate-700 font-semibold">
                              💡 {item.noteTh}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 2: PRESENTATION (4 separate pages + 1 summary) ================= */}
        {tab === 'presentation' && (
          <div className="space-y-4 flex-1 flex flex-col">
            {/* Dojo Header Banner */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30"
                style={{ backgroundImage: "url('/images/battle/stage-dojo.jpg')" }}
              />
              <div className="relative z-10 flex items-center gap-3">
                <span className="text-2xl">🥋</span>
                <div>
                  <div className="text-lg sm:text-xl font-black">โรงฝึกอาจารย์ — ปลดล็อกพลัง 4 สี (Anchor Clues)</div>
                  <div className="text-xs text-amber-200">แยกเรียนทีละสี 4 หน้า แล้วสรุปรวมหน้า 5 พร้อมศัพท์ที่จะเจอใน Practice &amp; Production</div>
                </div>
              </div>

              {/* 5-Page Selector */}
              <div className="relative z-10 flex flex-wrap items-center gap-1.5">
                {COLOR_ORDER.map((cid, idx) => {
                  const m = CLOZE_COLORS[cid];
                  const active = presPage === idx;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => { setPresPage(idx); playSfx('flip', sfxEnabled); }}
                      className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black border-2 cursor-pointer transition ${
                        active ? 'ring-2 ring-white scale-105' : 'opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: active ? m.hex : m.bgHex, borderColor: active ? '#FFFFFF' : m.hex, color: active ? '#FFFFFF' : m.hex }}
                    >
                      {idx + 1}. {m.shortEn}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => { setPresPage(4); playSfx('flip', sfxEnabled); }}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black border-2 cursor-pointer ${
                    presPage === 4 ? 'bg-amber-400 text-slate-950 border-white' : 'bg-white/90 text-slate-900 border-white/50'
                  }`}
                >
                  5. สรุปรวม 4 สี
                </button>
              </div>
            </div>

            {/* Pages 1–4: Single Color Deep Dive + Vocab Preview */}
            {presPage < 4 ? (() => {
              const cid = COLOR_ORDER[presPage];
              const meta = mission.colors[cid];
              return (
                <div
                  className="rounded-3xl border-4 p-7 sm:p-10 space-y-7 flex-1 flex flex-col justify-between shadow-sm"
                  style={{ backgroundColor: meta.bgHex, borderColor: meta.hex }}
                >
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-black uppercase tracking-wider opacity-75" style={{ color: meta.hex }}>
                          วิชาที่ {presPage + 1} / 4
                        </div>
                        <h2 className="text-4xl sm:text-6xl font-black" style={{ color: meta.hex }}>
                          {meta.labelEn} — {meta.labelTh}
                        </h2>
                      </div>
                      <span
                        className="px-5 py-2 rounded-full text-xl sm:text-2xl font-black text-white shadow"
                        style={{ backgroundColor: meta.hex }}
                      >
                        บทบาท: {meta.roleTh}
                      </span>
                    </div>

                    {/* Key Clues */}
                    <div className="rounded-2xl bg-white/85 border-2 p-6 space-y-3" style={{ borderColor: `${meta.hex}55` }}>
                      <div className="text-lg font-black" style={{ color: meta.hex }}>
                        🔍 จุดสังเกต (Clues) เมื่อเจอช่องว่าง:
                      </div>
                      <ul className="space-y-2.5 text-2xl sm:text-3xl font-bold text-slate-900">
                        {meta.clues.map((c, i) => (
                          <li key={i}>• {c}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Vocab Preview for Practice & Production */}
                    <div className="space-y-3">
                      <div className="text-lg font-black" style={{ color: meta.hex }}>
                        📚 คำศัพท์ที่นักเรียนจะได้ใช้จริงใน Practice &amp; Production:
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                        {meta.vocabPreview.map((v) => (
                          <div
                            key={v.word}
                            className="rounded-2xl bg-white border-2 px-4 py-3 text-center shadow-sm"
                            style={{ borderColor: `${meta.hex}66` }}
                          >
                            <div className="text-xl sm:text-2xl font-black" style={{ color: meta.hex }}>
                              {v.word}
                            </div>
                            <div className="text-sm sm:text-base font-semibold text-slate-600">
                              {v.meaningTh}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Page Nav */}
                  <div className="flex items-center justify-between pt-4 border-t border-black/10">
                    <button
                      type="button"
                      disabled={presPage === 0}
                      onClick={() => setPresPage((p) => Math.max(0, p - 1))}
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl bg-white text-slate-900 text-lg font-bold disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" /> สีก่อนหน้า
                    </button>
                    <button
                      type="button"
                      onClick={() => setPresPage((p) => Math.min(4, p + 1))}
                      className="inline-flex items-center gap-1.5 px-6 py-3 rounded-2xl text-white text-lg font-black cursor-pointer shadow"
                      style={{ backgroundColor: meta.hex }}
                    >
                      {presPage === 3 ? 'ไปหน้าสรุปรวม 4 สี' : 'สีถัดไป'} <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })() : (
              /* Page 5: Summary All 4 Colors + Flashcard */
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {COLOR_ORDER.map((cid) => {
                    const meta = mission.colors[cid];
                    return (
                      <div
                        key={cid}
                        className="rounded-3xl border-2 p-6 space-y-2.5"
                        style={{ backgroundColor: meta.bgHex, borderColor: meta.hex }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-3xl sm:text-4xl font-black" style={{ color: meta.hex }}>
                            {meta.labelEn}
                          </span>
                          <span className="px-3 py-1 rounded-full text-sm font-bold text-white" style={{ backgroundColor: meta.hex }}>
                            {meta.labelTh} • {meta.roleTh}
                          </span>
                        </div>
                        <ul className="space-y-1 text-lg sm:text-xl font-bold text-slate-800">
                          {meta.clues.map((c, i) => (
                            <li key={i}>• {c}</li>
                          ))}
                        </ul>
                        <div className="pt-2 border-t border-black/10 text-base font-black" style={{ color: meta.hex }}>
                          ตัวอย่าง: {meta.examples.join('  •  ')}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Call-and-Response Flashcard Widget */}
                <div className="rounded-3xl bg-white border-2 border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-black text-slate-500 uppercase">Quick Call-and-Response Flashcard (ฝึกตอบไว!)</div>
                    <div className="text-4xl sm:text-5xl font-black text-slate-900 mt-1">
                      {mission.flashcards[flashIdx].clueText}
                    </div>
                    {flashRevealed && (
                      <div
                        className="mt-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xl font-black border-2"
                        style={{
                          backgroundColor: CLOZE_COLORS[mission.flashcards[flashIdx].targetColor].bgHex,
                          borderColor: CLOZE_COLORS[mission.flashcards[flashIdx].targetColor].hex,
                          color: CLOZE_COLORS[mission.flashcards[flashIdx].targetColor].hex,
                        }}
                      >
                        {CLOZE_COLORS[mission.flashcards[flashIdx].targetColor].labelEn} →{' '}
                        {mission.flashcards[flashIdx].answerExample}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => { setFlashRevealed((v) => !v); playSfx('flip', sfxEnabled); }}
                      className="px-6 py-3.5 rounded-2xl bg-[#1E4D7B] text-white text-lg font-bold cursor-pointer"
                    >
                      {flashRevealed ? 'ซ่อนสี' : 'เฉลยสี!'}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setFlashIdx((i) => (i + 1) % mission.flashcards.length); setFlashRevealed(false); }}
                      className="px-6 py-3.5 rounded-2xl bg-slate-200 text-slate-900 text-lg font-bold cursor-pointer"
                    >
                      ใบถัดไป →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 3: PRACTICE (Full-Screen Large Type + Detailed Explanations) ================= */}
        {tab === 'practice' && (
          <div className="space-y-5 flex-1 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                {([1, 2, 3] as PracticeRound[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => { setPracticeRound(r); setItemRevealed(false); }}
                    className={`px-4 py-2 rounded-xl text-sm sm:text-base font-bold cursor-pointer ${
                      practiceRound === r ? 'bg-[#1E4D7B] text-white' : 'bg-white border border-slate-300'
                    }`}
                  >
                    {r === 1 ? 'R1: Color Speed (5)' : r === 2 ? 'R2: Word Families (6)' : 'R3: Green School Cloze (4)'}
                  </button>
                ))}
              </div>
              {demoMode && (
                <button type="button" onClick={simulateDemoAnswers} className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-400 text-xs font-bold text-amber-900 cursor-pointer">
                  จำลอง 5 กลุ่มตอบ (Demo)
                </button>
              )}
            </div>

            {practiceRound === 1 && (() => {
              const q = mission.practiceRound1[r1Idx];
              const meta = CLOZE_COLORS[q.correctColor];
              return (
                <div className="rounded-3xl bg-white border-2 border-slate-200 shadow-sm p-8 sm:p-12 space-y-8 flex-1 flex flex-col justify-between">
                  <div className="text-lg font-black text-slate-500">
                    Round 1: Color Speed Drill • ข้อที่ {q.number} / {mission.practiceRound1.length}
                  </div>
                  <div className="text-5xl sm:text-6xl md:text-7xl font-black text-center leading-tight py-4">
                    {q.prompt}
                  </div>
                  {itemRevealed && (
                    <div className="rounded-3xl border-2 p-6 text-center space-y-2" style={{ backgroundColor: meta.bgHex, borderColor: meta.hex, color: meta.hex }}>
                      <div className="text-3xl sm:text-4xl font-black">
                        {meta.labelEn} — {meta.labelTh} (เช่น {q.exampleWord})
                      </div>
                      <div className="text-xl sm:text-2xl font-semibold text-slate-800">
                        💡 คำใบ้: &ldquo;{q.clue}&rdquo; — {q.explanationTh}
                      </div>
                    </div>
                  )}
                  <div className="flex flex-wrap justify-between items-center gap-3 pt-2">
                    <button type="button" onClick={() => { setR1Idx((i) => Math.max(0, i - 1)); setItemRevealed(false); }} className="px-6 py-3.5 rounded-2xl bg-slate-100 text-lg font-bold cursor-pointer">← ก่อนหน้า</button>
                    <button type="button" onClick={() => { setItemRevealed(true); playSfx('correct', sfxEnabled); }} className="px-8 py-3.5 rounded-2xl bg-[#2A5E32] text-white text-xl font-black cursor-pointer inline-flex items-center gap-2"><Eye className="w-5 h-5" /> เฉลยสี &amp; อธิบายละเอียด</button>
                    <button type="button" onClick={() => { setR1Idx((i) => Math.min(mission.practiceRound1.length - 1, i + 1)); setItemRevealed(false); }} className="px-6 py-3.5 rounded-2xl bg-[#1E4D7B] text-white text-lg font-bold cursor-pointer">ถัดไป →</button>
                  </div>
                </div>
              );
            })()}

            {practiceRound === 2 && (() => {
              const set = mission.practiceRound2Sets[r2SetIdx];
              const blank = set.blanks[r2BlankIdx];
              const meta = CLOZE_COLORS[blank.correctColor];
              return (
                <div className="rounded-3xl bg-white border-2 border-slate-200 shadow-sm p-8 sm:p-12 space-y-7 flex-1 flex flex-col justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xl font-black text-[#1E4D7B]">{set.title}</div>
                    <div className="flex gap-2">
                      {mission.practiceRound2Sets.map((s, si) => (
                        <button key={s.id} type="button" onClick={() => { setR2SetIdx(si); setR2BlankIdx(0); setItemRevealed(false); }} className={`px-4 py-1.5 rounded-xl text-sm font-bold cursor-pointer ${r2SetIdx === si ? 'bg-slate-900 text-white' : 'bg-slate-100'}`}>Set {si + 1}</button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4">
                    {set.words.map((w) => (
                      <span key={w.word} className="px-6 py-2.5 rounded-2xl border-2 text-2xl sm:text-3xl font-black" style={{ backgroundColor: CLOZE_COLORS[w.color].bgHex, borderColor: CLOZE_COLORS[w.color].hex, color: CLOZE_COLORS[w.color].hex }}>
                        {w.word} <span className="text-base">({CLOZE_COLORS[w.color].shortEn})</span>
                      </span>
                    ))}
                  </div>
                  <div className="text-4xl sm:text-5xl md:text-6xl font-black text-center leading-tight py-2">
                    {blank.label} {blank.prompt}
                  </div>
                  {itemRevealed && (
                    <div className="rounded-3xl border-2 p-6 text-center space-y-2" style={{ backgroundColor: meta.bgHex, borderColor: meta.hex, color: meta.hex }}>
                      <div className="text-3xl sm:text-4xl font-black">
                        {blank.correctWord} ({meta.labelEn})
                      </div>
                      <div className="text-xl sm:text-2xl font-semibold text-slate-800">
                        💡 {blank.explanationTh}
                      </div>
                    </div>
                  )}
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <button type="button" onClick={() => { setR2BlankIdx((i) => Math.max(0, i - 1)); setItemRevealed(false); }} className="px-6 py-3.5 rounded-2xl bg-slate-100 text-lg font-bold cursor-pointer">← ข้อก่อน</button>
                    <button type="button" onClick={() => { setItemRevealed(true); playSfx('correct', sfxEnabled); }} className="px-8 py-3.5 rounded-2xl bg-[#2A5E32] text-white text-xl font-black cursor-pointer">เฉลย &amp; อธิบายละเอียด</button>
                    <button type="button" onClick={() => { setR2BlankIdx((i) => Math.min(set.blanks.length - 1, i + 1)); setItemRevealed(false); }} className="px-6 py-3.5 rounded-2xl bg-[#1E4D7B] text-white text-lg font-bold cursor-pointer">ข้อถัดไป →</button>
                  </div>
                </div>
              );
            })()}

            {practiceRound === 3 && (() => {
              const item = mission.practiceRound3Passage.items[r3Idx];
              const meta = CLOZE_COLORS[item.correctColor];
              const bMeta = CLOZE_COLORS[item.beforeColor];
              const aMeta = CLOZE_COLORS[item.afterColor];
              const goR3 = (nextIdx: number) => {
                setR3Idx(nextIdx);
                setItemRevealed(false);
                setShowBeforeClue(false);
                setShowAfterClue(false);
              };
              return (
                <div className="space-y-4 flex-1 flex flex-col justify-between">
                  {/* Clue Scanner Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl border border-slate-200 px-4 py-2.5">
                    <div className="text-sm sm:text-base font-black text-slate-700">
                      🔍 เทคนิคล่าบอสข้อ ({item.number}): ไม่ต้องแปลทั้งประโยค! กดส่องคำหน้า-หลังช่องว่าง
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => { setShowBeforeClue((v) => !v); playSfx('flip', sfxEnabled); }}
                        className="px-4 py-2 rounded-xl text-sm sm:text-base font-black border-2 cursor-pointer transition"
                        style={showBeforeClue ? { backgroundColor: bMeta.hex, borderColor: bMeta.hex, color: '#FFFFFF' } : { backgroundColor: '#F8FAFC', borderColor: '#CBD5E1', color: '#0F172A' }}
                      >
                        {showBeforeClue ? '✓ ' : ''}ส่องคำหน้า ({item.beforeWord})
                      </button>
                      <button
                        type="button"
                        onClick={() => { setShowAfterClue((v) => !v); playSfx('flip', sfxEnabled); }}
                        className="px-4 py-2 rounded-xl text-sm sm:text-base font-black border-2 cursor-pointer transition"
                        style={showAfterClue ? { backgroundColor: aMeta.hex, borderColor: aMeta.hex, color: '#FFFFFF' } : { backgroundColor: '#F8FAFC', borderColor: '#CBD5E1', color: '#0F172A' }}
                      >
                        {showAfterClue ? '✓ ' : ''}ส่องคำหลัง ({item.afterWord})
                      </button>
                    </div>
                  </div>

                  {/* Interactive Passage */}
                  <div className="rounded-3xl bg-white border-2 border-slate-200 p-7 sm:p-10 text-2xl sm:text-3xl md:text-4xl leading-relaxed font-semibold">
                    <div className="text-sm font-black uppercase text-[#2A5E32] mb-3">{mission.practiceRound3Passage.title}</div>
                    {mission.practiceRound3Passage.segments.map((seg, i) => {
                      if (typeof seg === 'string') return <span key={i}>{seg}</span>;
                      const isCur = seg.blankNumber === item.number;
                      const it = mission.practiceRound3Passage.items[seg.blankNumber - 1];
                      if (seg.role === 'before') {
                        const lit = isCur && showBeforeClue;
                        const cm = CLOZE_COLORS[it.beforeColor];
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => { if (isCur) { setShowBeforeClue((v) => !v); playSfx('flip', sfxEnabled); } else { goR3(seg.blankNumber - 1); setShowBeforeClue(true); } }}
                            className={`px-2 py-0.5 rounded-xl border-2 cursor-pointer transition ${lit ? 'font-black shadow-sm' : 'border-transparent hover:bg-slate-100'}`}
                            style={lit ? { backgroundColor: cm.bgHex, borderColor: cm.hex, color: cm.hex } : undefined}
                            title="คลิกเพื่อไฮไลต์คำหน้าช่องว่าง"
                          >
                            {seg.text}
                          </button>
                        );
                      }
                      if (seg.role === 'after') {
                        const lit = isCur && showAfterClue;
                        const cm = CLOZE_COLORS[it.afterColor];
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => { if (isCur) { setShowAfterClue((v) => !v); playSfx('flip', sfxEnabled); } else { goR3(seg.blankNumber - 1); setShowAfterClue(true); } }}
                            className={`px-2 py-0.5 rounded-xl border-2 cursor-pointer transition ${lit ? 'font-black shadow-sm' : 'border-transparent hover:bg-slate-100'}`}
                            style={lit ? { backgroundColor: cm.bgHex, borderColor: cm.hex, color: cm.hex } : undefined}
                            title="คลิกเพื่อไฮไลต์คำหลังช่องว่าง"
                          >
                            {seg.text}
                          </button>
                        );
                      }
                      const m = CLOZE_COLORS[it.correctColor];
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => goR3(seg.blankNumber - 1)}
                          className={`mx-1 px-4 py-1 rounded-2xl border-2 font-black cursor-pointer ${isCur ? 'ring-4 ring-slate-900/20' : ''}`}
                          style={
                            itemRevealed && isCur
                              ? { backgroundColor: m.bgHex, borderColor: m.hex, color: m.hex }
                              : { backgroundColor: isCur ? '#E6EEF7' : '#F1F5F9', borderColor: isCur ? '#1E4D7B' : '#CBD5E1' }
                          }
                        >
                          ({seg.blankNumber}) {itemRevealed && isCur ? it.options.find((o) => o.key === it.correctKey)?.label : '______'}
                        </button>
                      );
                    })}
                  </div>

                  {/* Highlighted Clue Explanation Cards */}
                  {(showBeforeClue || showAfterClue) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {showBeforeClue && (
                        <div className="rounded-2xl border-2 p-4 text-lg font-bold" style={{ backgroundColor: bMeta.bgHex, borderColor: bMeta.hex, color: bMeta.hex }}>
                          ⬅ คำหน้า &ldquo;{item.beforeWord}&rdquo;: <span className="text-slate-800">{item.beforeNoteTh}</span>
                        </div>
                      )}
                      {showAfterClue && (
                        <div className="rounded-2xl border-2 p-4 text-lg font-bold" style={{ backgroundColor: aMeta.bgHex, borderColor: aMeta.hex, color: aMeta.hex }}>
                          ➡ คำหลัง &ldquo;{item.afterWord}&rdquo;: <span className="text-slate-800">{item.afterNoteTh}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {item.options.map((opt) => {
                      const isRight = itemRevealed && opt.key === item.correctKey;
                      return (
                        <div
                          key={opt.key}
                          className="rounded-2xl border-2 p-5 text-center text-2xl sm:text-3xl font-black"
                          style={isRight ? { backgroundColor: meta.bgHex, borderColor: meta.hex, color: meta.hex } : { backgroundColor: '#FFFFFF', borderColor: '#CBD5E1' }}
                        >
                          {opt.key}. {opt.label}
                        </div>
                      );
                    })}
                  </div>

                  {itemRevealed && (
                    <div className="rounded-2xl border-2 p-5 text-xl sm:text-2xl font-bold" style={{ backgroundColor: meta.bgHex, borderColor: meta.hex, color: meta.hex }}>
                      ✅ {item.explanationTh}
                    </div>
                  )}

                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <button type="button" onClick={() => goR3(Math.max(0, r3Idx - 1))} className="px-6 py-3.5 rounded-2xl bg-slate-200 text-lg font-bold cursor-pointer">← ช่องก่อน</button>
                    <button type="button" onClick={() => { setShowBeforeClue(true); setShowAfterClue(true); setItemRevealed(true); playSfx('correct', sfxEnabled); }} className="px-8 py-3.5 rounded-2xl bg-[#2A5E32] text-white text-xl font-black cursor-pointer">เฉลยช่อง ({item.number}) &amp; ส่องคำหน้า-หลัง</button>
                    <button type="button" onClick={() => goR3(Math.min(mission.practiceRound3Passage.items.length - 1, r3Idx + 1))} className="px-6 py-3.5 rounded-2xl bg-[#1E4D7B] text-white text-lg font-bold cursor-pointer">ช่องถัดไป →</button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ================= TAB 4: PRODUCTION (Ultimate Move Card Board + Full-Screen Zoom) ================= */}
        {tab === 'production' && (
          <div className="space-y-5 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black">🔥 สร้างท่าไม้ตาย 4 สี — {activeScene.titleTh} ({activeScene.titleEn})</h2>
                <p className="text-sm text-slate-600 font-semibold">เลือกดูภาพฉาก (5 สถานที่) • แต่งประโยคบนมือถือส่งขึ้นจอ • คลิกการ์ดเพื่อขยายเต็มจอ</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => { setTimerSec(420); setTimerRunning(true); }} className="px-4 py-2 rounded-xl bg-[#E6EEF7] text-[#1E4D7B] text-sm font-bold cursor-pointer">
                  ⏱ สร้างการ์ด (7m)
                </button>
                <button type="button" onClick={() => { setTimerSec(540); setTimerRunning(true); }} className="px-4 py-2 rounded-xl bg-[#E8F3E8] text-[#2A5E32] text-sm font-bold cursor-pointer">
                  ⏱ นำเสนอ (9m)
                </button>
                {demoMode && (
                  <button type="button" onClick={simulateDemoAnswers} className="px-3 py-2 rounded-xl bg-amber-100 border border-amber-400 text-xs font-bold text-amber-900 cursor-pointer">
                    จำลองการ์ด 5 กลุ่ม (Demo)
                  </button>
                )}
              </div>
            </div>


            {/* 1-Minute Practice Speaking Alert (at 01:00 left) */}
            {timerSec > 0 && timerSec <= 60 && (
              <div className="rounded-2xl bg-[#FCF0E2] border-2 border-[#9A5113] px-5 py-3 flex items-center justify-center gap-3 text-[#9A5113] shadow-sm animate-pulse">
                <MessageSquareQuote className="w-6 h-6 shrink-0" />
                <span className="text-lg sm:text-xl font-black">
                  Practice Speaking! ซ้อมพูดอธิบายประโยค 4 สี (เหลือ {fmtTime(timerSec)})
                </span>
              </div>
            )}

            {/* 5-Scene Illustrated Poster Selector & Preview */}
            <div className="rounded-3xl bg-white border-2 border-slate-200 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {PRODUCTION_SCENES.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => { setSceneId(sc.id); setShowSceneKeys(false); }}
                      className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black cursor-pointer transition ${
                        sceneId === sc.id
                          ? 'bg-[#1E4D7B] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {sc.number}. {sc.titleTh}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setPosterModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    <ImageIcon className="w-4 h-4" /> ขยายภาพเต็มจอ / พิมพ์
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSceneKeys((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold border cursor-pointer ${
                      showSceneKeys ? 'bg-[#E8F3E8] border-[#2A5E32] text-[#2A5E32]' : 'bg-white border-slate-300 text-slate-700'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" /> {showSceneKeys ? 'ซ่อนเฉลย 7 ประโยค' : 'ดูเฉลย 7 ประโยคตัวอย่าง'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <button
                  type="button"
                  onClick={() => setPosterModalOpen(true)}
                  className={`${showSceneKeys ? 'lg:col-span-6' : 'lg:col-span-12'} rounded-2xl overflow-hidden border border-slate-200 cursor-pointer group relative`}
                  title="คลิกเพื่อขยายภาพเต็มจอ"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeScene.imageSrc}
                    alt={activeScene.titleEn}
                    className="w-full max-h-[300px] object-cover group-hover:scale-[1.01] transition"
                  />
                </button>

                {showSceneKeys && (
                  <div className="lg:col-span-6 space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                    {activeScene.sentences.map((s, idx) => (
                      <div key={idx} className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-sm">
                        <div className="text-xs font-bold text-slate-500">{idx + 1}. {s.eventTh}</div>
                        <div className="font-black text-base flex flex-wrap gap-1 mt-0.5">
                          <span>The</span>
                          <span style={{ color: CLOZE_COLORS.green.hex }}>{s.adj}</span>
                          <span style={{ color: CLOZE_COLORS.blue.hex }}>{s.noun}</span>
                          <span style={{ color: CLOZE_COLORS.red.hex }}>{s.verb}</span>
                          <span style={{ color: CLOZE_COLORS.orange.hex }}>{s.adv}</span>
                          <span>.</span>
                        </div>
                        <div className="text-xs text-slate-600">{s.translationTh}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {GROUPS.map((g) => {
                const card = prodCards[g];
                const isFlipped = Boolean(flippedSlots[g]);
                const fighter = getClozeFighter(card?.fighterId ?? groupFighters[g]);
                return (
                  <div
                    key={g}
                    onClick={() => card && setFocusedGroup(g)}
                    className={`rounded-3xl bg-white border-2 p-6 space-y-4 transition ${
                      card ? 'cursor-pointer hover:border-[#1E4D7B] hover:shadow-md' : 'border-dashed border-slate-300 opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={fighter.spriteSrc} alt={fighter.name} className="w-11 h-11 object-contain" />
                        <span className="px-3.5 py-1 rounded-full bg-[#1E4D7B] text-white text-base font-black">Group {g}</span>
                        <span className="text-xs font-bold text-slate-500">{fighter.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {(() => {
                          const ps = summarizePeerVotes(peerVotes[g]);
                          if (ps.voterCount === 0) return null;
                          return (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FCF0E2] border border-[#9A5113]/40 text-[#9A5113] text-xs font-black">
                              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {ps.starCount}/{ps.maxVoters}
                            </span>
                          );
                        })()}
                        {card ? <span className="text-sm font-bold text-[#2A5E32]">✓ พร้อมปล่อยท่า!</span> : <span className="text-xs text-slate-400">รอส่ง...</span>}
                      </div>
                    </div>

                    {card ? (
                      <div className="flex flex-wrap items-center gap-2.5 text-2xl sm:text-3xl font-black">
                        {!(card.tokens && card.tokens.length > 0) && <span>The</span>}
                        {(card.tokens && card.tokens.length > 0
                          ? card.tokens.map((t, idx) => ({ word: t.word, color: t.color, isHidden: card.hiddenIndex === idx }))
                          : PRODUCTION_SLOT_ORDER.map((cid) => ({ word: card[cid], color: cid as ClozeColor | undefined, isHidden: card.hiddenSlot === cid }))
                        ).map((slot, idx) => {
                          const meta = slot.color ? CLOZE_COLORS[slot.color] : null;
                          const hidden = slot.isHidden && !isFlipped;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (slot.isHidden) {
                                  setFlippedSlots((prev) => ({ ...prev, [g]: !prev[g] }));
                                  playSfx('flip', sfxEnabled);
                                }
                              }}
                              className="px-4 py-2 rounded-2xl border-2 transition cursor-pointer"
                              style={
                                hidden
                                  ? { backgroundColor: '#0F172A', borderColor: '#0F172A', color: '#FFFFFF' }
                                  : meta
                                    ? { backgroundColor: meta.bgHex, borderColor: meta.hex, color: meta.hex }
                                    : { backgroundColor: '#F1F5F9', borderColor: '#64748B', color: '#0F172A' }
                              }
                            >
                              {hidden ? ' ? ' : slot.word}
                            </button>
                          );
                        })}
                        <span>.</span>
                      </div>
                    ) : (
                      <div className="py-8 text-center text-slate-400 text-lg font-semibold">กำลังรอกลุ่มที่ {g} สร้างท่าไม้ตาย...</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= TAB 5: WRAP-UP CO-OP BOSS RAID (5 Qs + VJ Battle Arena!) ================= */}
        {tab === 'wrapup' && (() => {
          const item = mission.bossRaidItems[bossIdx];
          const meta = CLOZE_COLORS[item.correctColor];
          const answeredGroups = GROUPS.filter((g) => Boolean(currentAnswers[g]));
          return (
            <div className="space-y-4">
              {/* Real VJ-style Animated Battle Stage */}
              <DetectiveBossArena
                bossHp={bossHp}
                bossName={activeBoss.nameTh}
                bossImageSrc={activeBoss.imageSrc}
                groupFighters={groupFighters}
                answeredGroups={answeredGroups}
                attackingGroups={bossStage === 'revealed' ? attackingGroups : []}
                missedGroups={bossStage === 'revealed' ? missedGroups : []}
                attackTick={attackTick}
                lastBanner={lastBossBanner}
                lastDamage={lastDamage}
                onChangeFighter={cycleGroupFighter}
              />

              {/* Boss Question Panel */}
              <div className="rounded-3xl bg-white border-2 border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-base font-black text-[#8C2D23]">
                    Boss Question {item.number} / {mission.bossRaidItems.length} (โค่นบอสครูเต้เหลือ {bossHp}% HP!)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {mission.bossRaidItems.map((b, i) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          setBossIdx(i);
                          setBossStage('ticket');
                          setLastBossBanner('none');
                          setAttackingGroups([]);
                          setMissedGroups([]);
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-sm font-black cursor-pointer ${
                          bossIdx === i ? 'bg-[#8C2D23] text-white' : bossDamagedKeys[b.id] ? 'bg-[#E8F3E8] text-[#2A5E32]' : 'bg-slate-100'
                        }`}
                      >
                        Q{b.number}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-3xl sm:text-4xl md:text-5xl font-black text-center leading-snug">
                  {item.prompt}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {item.options.map((opt) => {
                    const isRight = bossStage === 'revealed' && opt.key === item.correctKey;
                    return (
                      <div
                        key={opt.key}
                        className="rounded-2xl border-2 p-4 text-center text-2xl sm:text-3xl font-black"
                        style={isRight ? { backgroundColor: meta.bgHex, borderColor: meta.hex, color: meta.hex } : { backgroundColor: '#F8FAFC', borderColor: '#CBD5E1' }}
                      >
                        {opt.key}. {opt.label}
                      </div>
                    );
                  })}
                </div>

                {bossStage === 'revealed' && (
                  <div className="rounded-2xl border-2 p-5 text-xl sm:text-2xl font-bold" style={{ backgroundColor: meta.bgHex, borderColor: meta.hex, color: meta.hex }}>
                    ✅ {item.explanationTh}
                  </div>
                )}

                {bossStage === 'ticket' && (
                  <div className="rounded-2xl bg-[#FCF0E2] border-2 border-[#9A5113] px-4 py-3 text-center text-base sm:text-lg font-black text-[#9A5113] inline-flex items-center justify-center gap-2 w-full">
                    <Lock className="w-5 h-5 shrink-0" />
                    จังหวะที่ 1: มือถือถูกล็อก — ให้นักเรียนเขียนคำตอบลงกระดาษ Boss Raid Ticket ก่อน!
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => { setBossStage('ticket'); setTimerSec(20); setTimerRunning(true); }}
                    className={`inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl font-bold text-base cursor-pointer border-2 transition ${
                      bossStage === 'ticket'
                        ? 'bg-[#9A5113] text-white border-[#9A5113]'
                        : 'bg-[#FCF0E2] text-[#9A5113] border-[#9A5113]/40'
                    }`}
                  >
                    <Lock className="w-5 h-5" /> 1. Write Ticket First! (20s ล็อกมือถือ)
                  </button>
                  <button
                    type="button"
                    onClick={() => { setBossStage('attack'); setTimerSec(15); setTimerRunning(true); playSfx('critical', sfxEnabled); }}
                    className={`inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl font-bold text-base cursor-pointer border-2 transition ${
                      bossStage === 'attack'
                        ? 'bg-[#8C2D23] text-white border-[#8C2D23]'
                        : 'bg-[#F9E8E6] text-[#8C2D23] border-[#8C2D23]/40'
                    }`}
                  >
                    <Swords className="w-5 h-5" /> 2. Launch Mobile Attack! (15s)
                  </button>
                  <button
                    type="button"
                    onClick={handleRevealBoss}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#2A5E32] hover:bg-emerald-800 text-white font-black text-base cursor-pointer shadow"
                  >
                    <Swords className="w-5 h-5" /> เฉลย &amp; สั่งโจมตีบอส!
                  </button>
                  {demoMode && (
                    <button type="button" onClick={simulateDemoAnswers} className="px-4 py-3 rounded-2xl bg-amber-100 border border-amber-400 text-sm font-bold text-amber-900 cursor-pointer">
                      จำลอง 5 กลุ่มโจมตี
                    </button>
                  )}
                </div>
              </div>

              {/* Callback & DPA Evidence Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setWarmupRevealed(true);
                    setTab('warmup');
                    setWarmupSub('mystery');
                    playSfx('victory', sfxEnabled);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E8F3E8] border-2 border-[#2A5E32] text-[#2A5E32] font-bold cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" /> Reveal Warm-up O-NET Mystery Box
                </button>
                <button
                  type="button"
                  onClick={() => setDpaOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1E4D7B] text-white font-bold cursor-pointer"
                >
                  <BarChart3 className="w-4 h-4" /> DPA Evidence Summary
                </button>
                <button
                  type="button"
                  onClick={() => setHwQrOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#9A5113] hover:bg-amber-800 text-white font-bold cursor-pointer"
                >
                  <QrCode className="w-4 h-4" /> Post-Class QR Extension (PA 1.8.3)
                </button>
              </div>
            </div>
          );
        })()}

        {/* Compact Cutscene Button (Presentation / Practice / Production only — NOT Warm-up) */}
        {(tab === 'presentation' || tab === 'practice' || tab === 'production') && (
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={() => triggerStageCutscene(tab)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-black text-xs sm:text-sm cursor-pointer transition shadow-sm ${
                tab === 'production'
                  ? 'bg-[#8C2D23] hover:bg-red-800 text-amber-200 border border-amber-300/60'
                  : 'bg-slate-900 hover:bg-slate-800 text-amber-300'
              }`}
            >
              🎬 คัทซีนโจมตีบอส (-{STAGE_CUTSCENES[tab].damagePct}% HP) →
            </button>
          </div>
        )}
      </main>

      {/* Full-Screen Scene Poster Modal (for TV projection or printing) */}
      {posterModalOpen && (
        <div className="fixed inset-0 z-[65] bg-slate-950/90 flex flex-col items-center justify-center p-4" onClick={() => setPosterModalOpen(false)}>
          <div className="max-w-6xl w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-white">
              <div className="text-xl sm:text-2xl font-black">
                ภาพที่ {activeScene.number}: {activeScene.titleTh} ({activeScene.titleEn})
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeScene.imageSrc}
                  download={`poster-${activeScene.id}.jpg`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-sm font-black"
                >
                  <Download className="w-4 h-4" /> ดาวน์โหลดไปพิมพ์
                </a>
                <button type="button" onClick={() => setPosterModalOpen(false)} className="p-2 rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer">
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeScene.imageSrc}
              alt={activeScene.titleEn}
              className="w-full max-h-[82vh] object-contain rounded-2xl bg-white shadow-2xl"
            />
          </div>
        </div>
      )}

      {/* Stage Cutscene Video Overlay */}
      {activeCutscene && (
        <StageCutsceneModal
          cutscene={activeCutscene}
          sfxEnabled={sfxEnabled}
          onComplete={() => {
            const next = STAGE_CUTSCENES[activeCutscene.id as CutsceneStageId].nextTab;
            setActiveCutscene(null);
            switchTab(next);
          }}
        />
      )}

      {/* Production Full-Screen Focus Zoom Modal */}
      {focusedGroup && prodCards[focusedGroup] && (() => {
        const g = focusedGroup;
        const card = prodCards[g]!;
        const isFlipped = Boolean(flippedSlots[g]);
        const fighter = getClozeFighter(card.fighterId ?? groupFighters[g]);
        return (
          <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4" onClick={() => setFocusedGroup(null)}>
            <div className="bg-white rounded-3xl max-w-5xl w-full p-8 sm:p-12 space-y-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fighter.spriteSrc} alt={fighter.name} className="w-16 h-16 object-contain" />
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[#1E4D7B]">ท่าไม้ตาย Group {g}</div>
                    <div className="text-sm font-bold text-slate-500">{fighter.name} • {fighter.moveName}</div>
                  </div>
                </div>
                <button type="button" onClick={() => setFocusedGroup(null)} className="p-2 rounded-xl hover:bg-slate-100 cursor-pointer"><X className="w-7 h-7" /></button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-4xl sm:text-6xl font-black py-6">
                {!(card.tokens && card.tokens.length > 0) && <span>The</span>}
                {(card.tokens && card.tokens.length > 0
                  ? card.tokens.map((t, idx) => ({ word: t.word, color: t.color, isHidden: card.hiddenIndex === idx }))
                  : PRODUCTION_SLOT_ORDER.map((cid) => ({ word: card[cid], color: cid as ClozeColor | undefined, isHidden: card.hiddenSlot === cid }))
                ).map((slot, idx) => {
                  const meta = slot.color ? CLOZE_COLORS[slot.color] : null;
                  const hidden = slot.isHidden && !isFlipped;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (slot.isHidden) {
                          setFlippedSlots((prev) => ({ ...prev, [g]: !prev[g] }));
                          playSfx('flip', sfxEnabled);
                        }
                      }}
                      className="px-6 py-4 rounded-3xl border-4 transition cursor-pointer"
                      style={
                        hidden
                          ? { backgroundColor: '#0F172A', borderColor: '#0F172A', color: '#FFFFFF' }
                          : meta
                            ? { backgroundColor: meta.bgHex, borderColor: meta.hex, color: meta.hex }
                            : { backgroundColor: '#F1F5F9', borderColor: '#64748B', color: '#0F172A' }
                      }
                    >
                      {hidden ? ' ? ' : slot.word}
                      {!hidden && meta && <div className="text-sm font-bold mt-1">{meta.shortEn}</div>}
                    </button>
                  );
                })}
                <span>.</span>
              </div>

              {/* Live Peer Assessment Summary (PA 1.8.2) */}
              {(() => {
                const ps = summarizePeerVotes(peerVotes[g]);
                const simulatePeerVotes = () => {
                  const others = GROUPS.filter((id) => id !== g);
                  const nextMap: Partial<Record<GroupId, PeerVotePayload>> = {};
                  others.forEach((oid) => {
                    nextMap[oid] = {
                      targetGroupId: g,
                      fromGroupId: oid,
                      checks: { colorOrder: true, matchesScene: true, clearExplanation: true },
                      starred: true,
                      submittedAt: Date.now(),
                    };
                  });
                  setPeerVotes((prev) => ({ ...prev, [g]: nextMap }));
                  playSfx('victory', sfxEnabled);
                };
                return (
                  <div className="rounded-2xl bg-[#FCF0E2] border-2 border-[#9A5113]/40 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 text-lg font-black text-[#9A5113]">
                        <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
                        <span>★ {ps.starCount}/{ps.maxVoters} Groups Approved!</span>
                      </div>
                      <span className="text-xs font-bold text-slate-600">
                        {ps.voterCount}/{ps.maxVoters} กลุ่มส่งผลประเมินแล้ว
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm font-bold">
                      <div className="rounded-xl bg-white border border-stone-200 px-3 py-2 flex items-center justify-between">
                        <span>เรียงสี 4 สีถูกตำแหน่ง</span>
                        <span className="text-[#2A5E32] font-black">{ps.colorOrderCount}/{ps.maxVoters}</span>
                      </div>
                      <div className="rounded-xl bg-white border border-stone-200 px-3 py-2 flex items-center justify-between">
                        <span>ประโยคตรงกับภาพบอร์ด</span>
                        <span className="text-[#2A5E32] font-black">{ps.matchesSceneCount}/{ps.maxVoters}</span>
                      </div>
                      <div className="rounded-xl bg-white border border-stone-200 px-3 py-2 flex items-center justify-between">
                        <span>อธิบายเหตุผลชัดเจน</span>
                        <span className="text-[#2A5E32] font-black">{ps.clearExplanationCount}/{ps.maxVoters}</span>
                      </div>
                    </div>
                    {demoMode && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={simulatePeerVotes}
                          className="px-3 py-1 rounded-lg bg-amber-200 text-amber-950 text-xs font-black cursor-pointer"
                        >
                          จำลองเพื่อนโหวตดาว 4/4 (Demo)
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setFlippedSlots((prev) => ({ ...prev, [g]: !prev[g] }));
                    playSfx('flip', sfxEnabled);
                  }}
                  className="px-7 py-3.5 rounded-2xl bg-[#1E4D7B] text-white text-xl font-black cursor-pointer"
                >
                  {isFlipped ? 'ซ่อนคำปริศนากลับ' : 'เปิดเฉลยกล่องปริศนา [ ? ]!'}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* QR Code Modal */}
      {qrOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4" onClick={() => setQrOpen(false)}>
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-black text-lg">สแกนเข้าห้องกลุ่ม (G1–G5)</h3>
              <button type="button" onClick={() => setQrOpen(false)} className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            {qrUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qrUrl} alt="QR Join" className="w-56 h-56 mx-auto rounded-xl border border-slate-200 p-2" />
            )}
            <div className="font-mono text-4xl font-black tracking-[0.25em] text-[#1E4D7B]">{roomCode}</div>
            <p className="text-xs text-slate-500 break-all">{joinUrl}</p>
            <button
              type="button"
              onClick={handleCopyLink}
              className={`w-full py-3 rounded-2xl font-black text-base inline-flex items-center justify-center gap-2 cursor-pointer transition ${
                copiedLink ? 'bg-[#2A5E32] text-white' : 'bg-[#1E4D7B] text-white hover:bg-[#163a5c]'
              }`}
            >
              {copiedLink ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              {copiedLink ? 'คัดลอกลิงก์เรียบร้อยแล้ว!' : 'คัดลอกลิงก์ส่งให้นักเรียน'}
            </button>
          </div>
        </div>
      )}

      {/* Post-Class Homework QR Extension Modal (PA 1.8.3) */}
      {hwQrOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-950/90 flex items-center justify-center p-4" onClick={() => setHwQrOpen(false)}>
          <div className="bg-[#FAF8F3] rounded-3xl max-w-xl w-full p-8 text-center space-y-5 shadow-2xl border-4 border-[#9A5113]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCF0E2] border border-[#9A5113]/40 text-[#9A5113] text-xs font-black">
                PA 1.8.3 • Self-Directed Extension
              </span>
              <button type="button" onClick={() => setHwQrOpen(false)} className="p-1.5 rounded-xl hover:bg-stone-200 cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#1E4D7B]">
              ภารกิจปราบบอสเพิ่มเติม (การบ้าน)
            </h3>
            {hwQrUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={hwQrUrl} alt="Homework QR Code" className="w-64 h-64 sm:w-72 sm:h-72 mx-auto rounded-2xl border-4 border-white shadow-lg bg-white p-2" />
            )}
            <p className="text-base sm:text-lg font-bold text-stone-800 leading-relaxed">
              สแกนเพื่อฝึกปราบบอสเพิ่ม + เลือก 1 ภาพจาก 5 สถานที่แต่งประโยค 4 สีเป็นการบ้าน
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="/practice/cloze-detective-homework"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#1E4D7B] hover:bg-[#163a5c] text-white font-black text-sm"
              >
                เปิดหน้าการบ้าน
              </a>
              <a
                href="/practice/cloze-detective-homework?view=results"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#2A5E32] hover:bg-emerald-800 text-white font-black text-sm"
              >
                <BarChart3 className="w-4 h-4" /> ดูผลส่งงาน (แคปส่งวิทยฐานะ)
              </a>
            </div>
          </div>
        </div>
      )}

      {/* DPA Evidence Summary Modal */}
      {dpaOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/55 flex items-center justify-center p-4" onClick={() => setDpaOpen(false)}>
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-[#1E4D7B]" />
                <h3 className="font-black text-xl">DPA Evidence Summary — Detective Cloze</h3>
              </div>
              <button type="button" onClick={() => setDpaOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-sm text-slate-600">1. พัฒนาการความแม่นยำ (Accuracy % Progression)</h4>
                {classGoalPct && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8F3E8] border border-[#2A5E32]/40 text-[#2A5E32] text-xs font-black">
                    <Target className="w-3.5 h-3.5" /> Class Goal: {classGoalPct}%
                  </span>
                )}
              </div>
              {[
                { label: 'Warm-up (Mystery Box)', pct: dpaMetrics.warmup.correctPct, color: '#64748B' },
                { label: 'Drill R1 (Color Speed)', pct: dpaMetrics.drillR1.correctPct, color: '#1E4D7B' },
                { label: 'Drill R3 (Green School Cloze)', pct: dpaMetrics.drillR3.correctPct, color: '#2A5E32' },
                { label: 'Wrap-up (ล่าบอสครูเต้ — 4 ข้อ)', pct: dpaMetrics.boss.correctPct, color: '#8C2D23' },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-sm font-bold">
                    <span>{row.label}</span>
                    <span className="font-mono">{row.pct}%</span>
                  </div>
                  <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full transition-all" style={{ width: `${row.pct}%`, backgroundColor: row.color }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-sm text-slate-600">2. ผลงานประโยคทั้ง 5 กลุ่ม (Production — A Busy School Yard)</h4>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                {GROUPS.map((g) => {
                  const c = prodCards[g];
                  return (
                    <div key={g} className="px-4 py-2.5 flex items-center gap-3 text-sm">
                      <span className="font-black text-[#1E4D7B] w-16">Group {g}</span>
                      {c ? (
                        <span className="font-semibold flex flex-wrap gap-1">
                          {c.tokens && c.tokens.length > 0 ? (
                            c.tokens.map((t, ti) => (
                              <span key={ti} style={t.color ? { color: CLOZE_COLORS[t.color].hex, fontWeight: 700 } : undefined}>
                                {t.word}
                              </span>
                            ))
                          ) : (
                            <>
                              The <span style={{ color: CLOZE_COLORS.green.hex }}>{c.green}</span>{' '}
                              <span style={{ color: CLOZE_COLORS.blue.hex }}>{c.blue}</span>{' '}
                              <span style={{ color: CLOZE_COLORS.red.hex }}>{c.red}</span>{' '}
                              <span style={{ color: CLOZE_COLORS.orange.hex }}>{c.orange}</span>
                            </>
                          )}
                          <span>.</span>
                        </span>
                      ) : (
                        <span className="text-slate-400">ยังไม่ได้ส่ง</span>
                      )}
                      {(() => {
                        const ps = summarizePeerVotes(peerVotes[g]);
                        if (ps.voterCount === 0) return null;
                        return (
                          <span className="ml-auto shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FCF0E2] border border-[#9A5113]/40 text-[#9A5113] text-xs font-black">
                            <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {ps.starCount}/{ps.maxVoters}
                          </span>
                        );
                      })()}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
              <button type="button" onClick={() => exportDpa('csv')} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2A5E32] text-white text-sm font-bold cursor-pointer">
                <Download className="w-4 h-4" /> Export CSV
              </button>
              <button type="button" onClick={() => exportDpa('json')} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold cursor-pointer">
                <Download className="w-4 h-4" /> Export JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
