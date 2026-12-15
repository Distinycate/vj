'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { toast } from 'sonner';
import {
  Copy,
  ExternalLink,
  Flame,
  Maximize2,
  Minimize2,
  RefreshCw,
  ShieldAlert,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import AdminSubpageShell from '@/components/admin/AdminSubpageShell';
import ArcadeModeBar from '@/components/battle/ArcadeModeBar';
import BossRaidStage, { type BossRaidHitFeedItem } from '@/components/arcade/BossRaidStage';
import UltimateCutscene, { type UltimateCutsceneHandle } from '@/components/battle/UltimateCutscene';
import {
  getFighterPreset,
  type BattleAttackEvent,
  type BattleQuestion,
  type BattleWireEvent,
  type PublicBattleQuestion,
} from '@/lib/battle/battleTypes';
import { createRoomCode } from '@/lib/battle/battleEngine';
import { createBattleChannel, type BattleChannelHandle } from '@/lib/battle/battleRealtime';
import {
  playBossSkillSfx,
  playCriticalHitSfx,
  playFighterAttackSfx,
  playFightStartSfx,
  playKoFinishSfx,
  playShieldBreakSfx,
  playStunBuzzSfx,
} from '@/lib/battle/battleAudio';
import { setSoundEnabled } from '@/utils/soundEffects';
import type { BossRaidDifficulty, BossRaidState } from '@/lib/arcade/arcadeTypes';
import {
  applyBossRaidAnswer,
  BOSS_DIFFICULTY_CONFIGS,
  BOSS_DISRUPTION_META,
  BOSS_RAID_CONSTANTS,
  buildBossRaidHudSnapshot,
  createInitialBossRaidState,
  getBossRaidQuestionForPlayer,
  joinBossRaidPlayer,
  leaveBossRaidPlayer,
  setBossRaidDifficulty,
  startBossRaid,
  tickBossRaid,
} from '@/lib/arcade/bossRaidEngine';

const DIFFICULTY_LIST: BossRaidDifficulty[] = ['easy', 'normal', 'hard'];

export default function TeacherBossRaidPage() {
  const [roomCode, setRoomCode] = useState<string>(() => createRoomCode());
  const [raidState, setRaidState] = useState<BossRaidState>(() =>
    createInitialBossRaidState({ roomCode, questions: [], difficulty: 'normal' }),
  );
  const raidStateRef = useRef<BossRaidState>(raidState);

  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [totalStagesCovered, setTotalStagesCovered] = useState(0);
  const [rematchLoading, setRematchLoading] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [joinUrl, setJoinUrl] = useState('');
  const [channelStatus, setChannelStatus] = useState('CONNECTING');
  const [soundOn, setSoundOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [hitFeed, setHitFeed] = useState<BossRaidHitFeedItem[]>([]);
  const [bossHitTick, setBossHitTick] = useState(0);
  const [bossCritTick, setBossCritTick] = useState(0);
  const [bossCastTick, setBossCastTick] = useState(0);
  const [teamUltAttack, setTeamUltAttack] = useState<BattleAttackEvent | null>(null);
  const [nowTick, setNowTick] = useState(() => Date.now());

  const channelRef = useRef<BattleChannelHandle | null>(null);
  const cutsceneRef = useRef<UltimateCutsceneHandle | null>(null);
  const hitSeqRef = useRef(1);
  const lastHudBroadcastAtRef = useRef(0);
  const lastNormalSfxAtRef = useRef(0);

  const updateRaidState = useCallback((next: BossRaidState) => {
    raidStateRef.current = next;
    setRaidState(next);
  }, []);

  const fetchMixedQuestions = useCallback(async (): Promise<BattleQuestion[]> => {
    const res = await fetch('/api/battle/questions', { cache: 'no-store' });
    const data = await res.json();
    if (!res.ok || !data?.success) {
      throw new Error(data?.message || 'ไม่สามารถโหลดคลังคำศัพท์ได้');
    }
    setTotalStagesCovered(Number(data.totalStagesCovered || 0));
    return (data.questions || []) as BattleQuestion[];
  }, []);

  useEffect(() => {
    let active = true;
    setQuestionsLoading(true);
    fetchMixedQuestions()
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
  }, [fetchMixedQuestions, updateRaidState]);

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
      await channelRef.current?.send({
        type: 'raid_hud_sync',
        hud: buildBossRaidHudSnapshot(state, now),
        ...(initialQuestions ? { initialQuestions } : {}),
      });
    },
    [],
  );

  // Authoritative 100ms game clock (Boss Shield + Boss Disruption Skills + 3-min timer)
  useEffect(() => {
    if (raidState.status !== 'playing') return;
    const id = setInterval(() => {
      const now = Date.now();
      setNowTick(now);
      const cur = raidStateRef.current;
      const next = tickBossRaid(cur, now);
      if (next !== cur) {
        updateRaidState(next);
        // Trigger dramatic roar SFX & lunge animation when Boss casts a new disruption skill!
        if (
          next.activeSkill &&
          next.activeSkill.startedAtMs !== cur.activeSkill?.startedAtMs
        ) {
          setBossCastTick((t) => t + 1);
          playBossSkillSfx();
        }
        if (next.status === 'defeat') {
          playKoFinishSfx();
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
        const hud = buildBossRaidHudSnapshot(res.state, now);
        await ch?.send({
          type: 'arcade_ack',
          gameMode: 'boss-raid',
          playerId: ev.playerId,
          raidHud: hud,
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
        const res = applyBossRaidAnswer(cur, {
          playerId: ev.playerId,
          questionIndex: ev.questionIndex,
          choiceIndex: ev.choiceIndex,
          nowMs: now,
        });
        if (!res.accepted) return;

        updateRaidState(res.state);
        const player = res.state.players[ev.playerId];
        const nextQ = getBossRaidQuestionForPlayer(res.state, ev.playerId);

        // Immediate targeted reply to answering student so their phone advances with 0 lag
        await ch?.send({
          type: 'raid_answer_ack',
          playerId: ev.playerId,
          isCorrect: Boolean(res.isCorrect),
          damage: res.damage,
          isCritical: res.isCritical,
          isShieldBreak: res.isShieldBreak,
          isTeamUltimate: res.isTeamUltimate,
          stunRemainingMs: res.stunRemainingMs,
          nextQuestion: nextQ,
        });

        if (res.isCorrect && player) {
          setBossHitTick((t) => t + 1);
          if (res.isCritical || res.isTeamUltimate) {
            setBossCritTick((t) => t + 1);
          }
          const id = hitSeqRef.current++;
          const feedItem: BossRaidHitFeedItem = {
            id,
            playerId: player.playerId,
            playerName: player.name,
            fighterId: player.fighterId,
            damage: res.damage,
            isCritical: res.isCritical,
            isShieldBreak: res.isShieldBreak,
            isTeamUltimate: res.isTeamUltimate,
            laneIndex: id % 4,
            xPercent: 62 + ((id * 11) % 24),
            yPercent: 20 + ((id * 13) % 36),
          };
          setHitFeed((prev) => [...prev.slice(-5), feedItem]);
          setTimeout(() => {
            setHitFeed((prev) => prev.filter((item) => item.id !== id));
          }, 920);

          if (res.isTeamUltimate) {
            if (res.isCritical) playCriticalHitSfx();
            setTeamUltAttack({
              id: `raid-ult-${id}`,
              attackerSide: 'left',
              defenderSide: 'right',
              playerId: player.playerId,
              playerName: res.isCritical
                ? `💥 CRIT!! ${player.name} & CLASS`
                : `${player.name} & CLASS`,
              fighterId: player.fighterId,
              damage: res.damage,
              speedBonus: 0,
              combo: res.state.ultimatesTriggered,
              isUltimate: true,
              isCritical: res.isCritical,
              isKo: res.state.status === 'victory',
              defenderHpAfter: res.state.bossHp,
              timestampMs: now,
            });
          } else if (res.isShieldBreak) {
            playShieldBreakSfx();
          } else if (res.state.status === 'victory') {
            playKoFinishSfx();
          } else if (res.isCritical) {
            playCriticalHitSfx();
          } else if (now - lastNormalSfxAtRef.current >= 120) {
            lastNormalSfxAtRef.current = now;
            playFighterAttackSfx(player.fighterId, 1);
          }
        } else {
          if (now - lastNormalSfxAtRef.current >= 180) {
            lastNormalSfxAtRef.current = now;
            playStunBuzzSfx();
          }
        }

        const mustForce =
          res.isShieldBreak || res.isTeamUltimate || res.state.status === 'victory';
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

  const handleStartRaid = async () => {
    cutsceneRef.current?.unlockVideoAudio();
    const res = startBossRaid(raidStateRef.current, Date.now());
    if (!res.ok) {
      toast.error('ต้องมีนักเรียนเข้าร่วมอย่างน้อย 1 คนก่อนเริ่มปราบบอส');
      return;
    }
    updateRaidState(res.state);
    playFightStartSfx();
    await broadcastHud(res.state, true, buildInitialQuestionMap(res.state));
  };

  const handleRematch = async () => {
    setRematchLoading(true);
    cutsceneRef.current?.unlockVideoAudio();
    try {
      const fresh = await fetchMixedQuestions();
      const base: BossRaidState = { ...raidStateRef.current, questions: fresh };
      const res = startBossRaid(base, Date.now());
      if (res.ok) {
        setTeamUltAttack(null);
        updateRaidState(res.state);
        playFightStartSfx();
        await broadcastHud(res.state, true, buildInitialQuestionMap(res.state));
      }
    } catch {
      toast.error('โหลดโจทย์รอบใหม่ไม่สำเร็จ');
    } finally {
      setRematchLoading(false);
    }
  };

  const handleBackToLobby = async () => {
    setTeamUltAttack(null);
    const cur = raidStateRef.current;
    let withPlayers = createInitialBossRaidState({
      roomCode: cur.roomCode,
      questions: cur.questions,
      difficulty: cur.difficulty,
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

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) cutsceneRef.current?.unlockVideoAudio();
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

  const cutsceneEl = (
    <UltimateCutscene
      ref={cutsceneRef}
      attack={teamUltAttack}
      soundOn={soundOn}
      onComplete={() => setTeamUltAttack(null)}
    />
  );

  // Active Arena / Victory / Defeat View
  if (raidState.status !== 'lobby') {
    return (
      <>
        <div className="min-h-screen w-full bg-[#090714] text-slate-100 flex flex-col relative overflow-hidden">
          <div className="z-30 flex items-center justify-between px-4 py-1.5 bg-slate-950/90 border-b border-slate-800 text-xs">
            <div className="flex items-center gap-2 font-mono font-bold text-slate-300">
              <Flame className="w-4 h-4 text-rose-400" />
              <span>
                BOSS RAID ({activeDiffCfg.labelTh}) • ROOM {roomCode}
              </span>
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
            hitFeed={hitFeed}
            bossHitTick={bossHitTick}
            bossCritTick={bossCritTick}
            bossCastTick={bossCastTick}
            isLoadingRematch={rematchLoading}
            onRematch={handleRematch}
            onBackToLobby={handleBackToLobby}
          />
        </div>
        {cutsceneEl}
      </>
    );
  }

  // Teacher Lobby View
  return (
    <>
      <AdminSubpageShell activeHref="/admin/battle" pageTitle="Boss Raid — Co-op Classroom">
        <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
          <ArcadeModeBar activeMode="boss-raid" />

          {/* Hero Banner + Boss Level Picker + Room QR */}
          <div className="relative rounded-3xl overflow-hidden border-2 border-rose-500/60 bg-[#090714] shadow-2xl">
            <img
              src="/images/battle/stage-dojo.jpg"
              alt="Boss Raid Banner"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <div className="relative z-10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-gradient-to-r from-slate-950/95 via-rose-950/70 to-slate-950/75">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/60 text-rose-200 text-xs font-black tracking-wider">
                  <Flame className="w-3.5 h-3.5" />
                  CO-OP CLASSROOM BOSS RAID • สูงสุด {BOSS_RAID_CONSTANTS.MAX_PLAYERS} คน
                </div>
                <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  {activeDiffCfg.bossEmoji} Boss Raid — ทั้งห้องช่วยกันรุมปราบบอส!
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  ตัวละครของนักเรียนยืนตั้งแถวแบบเกม <span className="text-sky-300 font-black">JRPG Turn-Based</span> และวิ่งพุ่งเข้าฟาดบอสเมื่อตอบถูก!
                  ระวัง <span className="text-fuchsia-300 font-black">สกิลบอสโดนหลายคนพร้อมกัน</span>{' '}
                  (ตัวเลือกวิ่งหนีไปมา, เหลือจอครึ่งเดียว, จอหดจิ๋ว, จอเบลอ, ติด Stun) และลุ้น{' '}
                  <span className="text-amber-300 font-black">💥 SUPER CRIT ULTIMATE</span> พลิกเกม!
                </p>

                {/* 3-Level Boss Difficulty Selector */}
                <div className="pt-1 space-y-1.5">
                  <div className="text-[11px] font-black text-amber-300 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>เลือกระดับความยากของบอส (Boss Level):</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {DIFFICULTY_LIST.map((diff) => {
                      const cfg = BOSS_DIFFICULTY_CONFIGS[diff];
                      const selected = raidState.difficulty === diff;
                      const activeCls =
                        diff === 'easy'
                          ? 'bg-emerald-500 text-slate-950 border-emerald-200 shadow-emerald-500/25'
                          : diff === 'normal'
                          ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-amber-500/25'
                          : 'bg-rose-600 text-white border-rose-300 shadow-rose-500/30';
                      return (
                        <button
                          key={diff}
                          type="button"
                          onClick={() => handleSelectDifficulty(diff)}
                          className={`rounded-2xl border-2 p-2.5 text-left transition-all cursor-pointer ${
                            selected
                              ? `${activeCls} shadow-lg`
                              : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={cfg.bossSpriteSrc}
                              alt={cfg.bossName}
                              className="w-10 h-10 object-contain shrink-0 drop-shadow"
                            />
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-black truncate">
                                {cfg.labelTh}
                              </div>
                              <div
                                className={`text-[10px] leading-snug line-clamp-2 ${
                                  selected ? 'opacity-90 font-bold' : 'text-slate-400'
                                }`}
                              >
                                {cfg.subTh}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Boss Stats Preview */}
                <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
                  <span className="px-3 py-1 rounded-xl bg-slate-900/90 border border-rose-500/40 text-rose-200">
                    {activeDiffCfg.bossEmoji} {raidState.bossName}: {raidState.bossMaxHp.toLocaleString()} HP
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-slate-900/90 border border-fuchsia-500/40 text-fuchsia-200">
                    สกิลบอส: {activeDiffCfg.skillPool.map((s) => BOSS_DISRUPTION_META[s].icon).join(' ')} (ทุก {(activeDiffCfg.skillIntervalMs / 1000).toFixed(0)}s)
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300">
                    📚 {raidState.questions.length} ข้อ ({totalStagesCovered} ด่าน)
                  </span>
                </div>
              </div>

              {/* Room Code + QR */}
              <div className="shrink-0 rounded-3xl bg-slate-900/95 border-2 border-rose-400/60 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 shadow-2xl">
                <div className="w-36 h-36 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0">
                  {qrDataUrl ? (
                    <img src={qrDataUrl} alt={`QR Room ${roomCode}`} className="w-full h-full" />
                  ) : (
                    <span className="text-xs text-slate-500 font-bold">กำลังสร้าง QR...</span>
                  )}
                </div>
                <div className="text-center sm:text-left space-y-2">
                  <div className="text-[11px] font-black uppercase tracking-widest text-rose-300">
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
          <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-rose-400" />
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
                className="px-7 py-3 rounded-2xl bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400 hover:brightness-110 text-slate-950 font-black text-base shadow-xl shadow-rose-500/25 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Flame className="w-5 h-5" />
                <span>
                  {questionsLoading
                    ? 'กำลังโหลดคลังศัพท์...'
                    : `${activeDiffCfg.bossEmoji} START BOSS RAID (${activeDiffCfg.labelTh})!`}
                </span>
              </button>
            </div>

            {playerList.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 py-12 text-center space-y-1">
                <div className="text-3xl">📱</div>
                <div className="text-sm font-bold text-slate-300">
                  ให้นักเรียนสแกน QR หรือเข้า <span className="text-amber-300 font-mono">/battle</span> แล้วกรอกรหัส{' '}
                  <span className="text-white font-mono">{roomCode}</span>
                </div>
                <div className="text-xs text-slate-500">
                  เมื่อนักเรียนเข้าห้องครบแล้ว เลือกระดับบอสและกด START BOSS RAID! ได้เลย
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                {playerList.map((p) => {
                  const preset = getFighterPreset(p.fighterId);
                  return (
                    <div
                      key={p.playerId}
                      className="rounded-2xl bg-slate-950 border border-slate-800 p-2.5 flex items-center gap-2"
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
      {cutsceneEl}
    </>
  );
}
