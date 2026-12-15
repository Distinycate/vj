'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  Crown,
  Flame,
  RotateCcw,
  Shield,
  Skull,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { getFighterPreset, type FighterId } from '@/lib/battle/battleTypes';
import type { BossPhase, BossRaidAward, BossRaidHudSnapshot } from '@/lib/arcade/arcadeTypes';
import {
  BOSS_DISRUPTION_META,
  BOSS_PHASE_META,
  getBossDifficultyConfig,
} from '@/lib/arcade/bossRaidEngine';

export interface ActiveTeamUltCinematic {
  id: number;
  casterName: string;
  fighterId: FighterId;
  damage: number;
  isCritical: boolean;
}

interface BossRaidCinematicsProps {
  hud: BossRaidHudSnapshot;
  phaseBanner: BossPhase | null;
  teamUltCinematic: ActiveTeamUltCinematic | null;
  reducedMotion: boolean;
  isLoadingRematch: boolean;
  onRematch: () => void;
  onBackToLobby: () => void;
}

function getAwardIcon(id: BossRaidAward['id']) {
  switch (id) {
    case 'mvp':
      return <Crown className="w-4 h-4 text-[#FFD166]" />;
    case 'sharpshooter':
      return <Target className="w-4 h-4 text-[#22D3EE]" />;
    case 'combo_master':
      return <Flame className="w-4 h-4 text-[#FF3158]" />;
    case 'team_guardian':
      return <Shield className="w-4 h-4 text-emerald-400" />;
    default:
      return <Zap className="w-4 h-4 text-[#A855F7]" />;
  }
}

export default function BossRaidCinematics({
  hud,
  phaseBanner,
  teamUltCinematic,
  reducedMotion,
  isLoadingRematch,
  onRematch,
  onBackToLobby,
}: BossRaidCinematicsProps) {
  const diffCfg = getBossDifficultyConfig(hud.difficulty);
  const rankedAll = hud.allPlayersSummary ?? hud.topPlayers;
  const awards = hud.awards ?? [];
  const isFinished = hud.status === 'victory' || hud.status === 'defeat';
  const damageDealtPct = Math.round(
    ((hud.bossMaxHp - hud.bossHp) / Math.max(1, hud.bossMaxHp)) * 100,
  );

  return (
    <>
      {/* 1. NON-BLOCKING BOSS SKILL TELEGRAPH WARNING (2.2s before Boss Cast!) */}
      <AnimatePresence>
        {hud.pendingSkill && (
          <motion.div
            key={`telegraph-${hud.pendingSkill.type}`}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="absolute top-3 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-2xl pointer-events-none"
          >
            <div className="rounded-2xl bg-[#160B2E]/95 border-2 border-[#FF3158] px-5 py-3 shadow-[0_0_40px_rgba(255,49,88,0.65)] space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs sm:text-base font-black text-white">
                  <AlertTriangle className="w-5 h-5 text-[#FFD166] animate-bounce shrink-0" />
                  <span className="text-[#FF3158] tracking-widest uppercase">WARNING!</span>
                  <span>
                    {hud.pendingSkill.nameEn} — {hud.pendingSkill.nameTh}
                  </span>
                </div>
                <span className="font-mono text-base font-black text-[#FFD166] shrink-0">
                  {(hud.pendingSkill.remainingMs / 1000).toFixed(1)}s
                </span>
              </div>
              <div className="h-2 rounded-full bg-black/70 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#FFD166] via-[#FF3158] to-[#A855F7] transition-all duration-100"
                  style={{
                    width: `${Math.max(
                      0,
                      Math.min(100, (hud.pendingSkill.remainingMs / hud.pendingSkill.durationMs) * 100),
                    )}%`,
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. ACTIVE BOSS SKILL CURSE STATUS BANNER */}
      <AnimatePresence>
        {hud.activeSkill && !hud.pendingSkill && (
          <motion.div
            key={`active-skill-${hud.activeSkill.type}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-3 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-2xl pointer-events-none"
          >
            <div
              className="rounded-2xl bg-[#160B2E]/95 border-2 px-4 py-2 flex flex-wrap items-center justify-between gap-2 shadow-2xl"
              style={{
                borderColor: BOSS_DISRUPTION_META[hud.activeSkill.type].accentHex,
                boxShadow: `0 0 32px ${BOSS_DISRUPTION_META[hud.activeSkill.type].accentHex}66`,
              }}
            >
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-black text-white">
                <span className="px-2 py-0.5 rounded bg-[#A855F7]/35 text-[#FFD166]">
                  {BOSS_DISRUPTION_META[hud.activeSkill.type].icon} {hud.activeSkill.nameEn}
                </span>
                <span>{hud.activeSkill.nameTh}</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/50 border border-white/20 text-[#22D3EE]">
                  โดน {hud.activeSkill.targetPlayerNames.length} คน:{' '}
                  {hud.activeSkill.targetPlayerNames.slice(0, 4).join(', ')}
                  {hud.activeSkill.targetPlayerNames.length > 4
                    ? ` +${hud.activeSkill.targetPlayerNames.length - 4}`
                    : ''}
                </span>
              </div>
              <span className="font-mono text-sm font-black text-[#FFD166]">
                {(hud.activeSkill.remainingMs / 1000).toFixed(1)}s
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. NON-BLOCKING 1.7s BOSS PHASE TRANSITION CINEMATIC */}
      <AnimatePresence>
        {phaseBanner && (
          <motion.div
            key={`phase-${phaseBanner}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 z-45 pointer-events-none flex flex-col justify-between"
          >
            <div className="h-10 bg-black/90 border-b border-white/15" />
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { scale: 0.72, opacity: 0 }}
              animate={reducedMotion ? { opacity: 1 } : { scale: [0.75, 1.06, 1], opacity: 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.35 }}
              className="mx-auto px-8 py-5 rounded-3xl bg-[#070914]/92 border-2 text-center shadow-2xl"
              style={{
                borderColor: BOSS_PHASE_META[phaseBanner].accentHex,
                boxShadow: `0 0 70px ${BOSS_PHASE_META[phaseBanner].accentHex}88`,
              }}
            >
              <div
                className="text-xs sm:text-sm font-black tracking-[0.35em] uppercase"
                style={{ color: BOSS_PHASE_META[phaseBanner].accentHex }}
              >
                PHASE {BOSS_PHASE_META[phaseBanner].roman} INITIATED
              </div>
              <div className="text-3xl sm:text-6xl font-black italic tracking-tight text-white mt-1 drop-shadow-[0_4px_0_#000]">
                {BOSS_PHASE_META[phaseBanner].titleEn}
              </div>
              <div className="text-sm sm:text-base font-bold text-[#FFD166] mt-1">
                {hud.bossName} — {BOSS_PHASE_META[phaseBanner].titleTh}
              </div>
            </motion.div>
            <div className="h-10 bg-black/90 border-t border-white/15" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. 3.5-SECOND CLASSROOM TEAM ULTIMATE CONVERGENCE CINEMATIC */}
      <AnimatePresence>
        {teamUltCinematic && (
          <motion.div
            key={`ult-${teamUltCinematic.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 z-45 pointer-events-none bg-[#070914]/78 flex flex-col justify-between overflow-hidden"
          >
            {/* Cinema Top Letterbox */}
            <div className="h-12 bg-black/95 border-b-2 border-[#22D3EE]/70 flex items-center justify-between px-6">
              <span className="text-xs sm:text-sm font-black tracking-[0.3em] text-[#22D3EE] uppercase">
                CLASSROOM SYNERGY OVERDRIVE
              </span>
              <span className="text-xs font-black text-[#FFD166]">
                LEAD CASTER: {teamUltCinematic.casterName}
              </span>
            </div>

            {/* Energy Core Convergence & Colossal Beam Blast */}
            <div className="relative flex-1 flex items-center justify-center">
              {/* Central Energy Core */}
              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { scale: 0.2, opacity: 0 }}
                animate={
                  reducedMotion
                    ? { opacity: 1 }
                    : { scale: [0.2, 1.35, 1.8, 0.9], opacity: [0, 1, 1, 0.85] }
                }
                transition={{ duration: 1.45, ease: 'easeOut' }}
                className="w-36 h-36 sm:w-48 sm:h-48 rounded-full border-4 border-[#F8FAFC] bg-gradient-to-br from-[#22D3EE] via-[#A855F7] to-[#FFD166] shadow-[0_0_95px_rgba(34,211,238,0.95)] flex items-center justify-center"
              >
                <Zap className="w-16 h-16 text-white drop-shadow" />
              </motion.div>

              {/* Colossal Energy Beam firing RIGHT into Boss at t=1.45s */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: [0, 1.2, 1], opacity: [0, 1, 1, 0.3] }}
                transition={{ delay: 1.4, duration: 1.6, ease: 'easeOut' }}
                style={{ transformOrigin: 'left center' }}
                className="absolute left-[46%] right-0 h-28 sm:h-36 bg-gradient-to-r from-white via-[#22D3EE] to-[#FFD166] shadow-[0_0_80px_rgba(34,211,238,0.95)] rounded-l-full"
              />

              {/* Headline + Authoritative Damage Slam */}
              <motion.div
                initial={{ scale: 0.65, opacity: 0 }}
                animate={{ scale: [0.7, 1.12, 1], opacity: 1 }}
                transition={{ delay: 1.45, duration: 0.45 }}
                className="absolute z-20 text-center px-6 py-4 rounded-3xl bg-[#070914]/90 border-2 border-[#FFD166] shadow-[0_0_70px_rgba(255,209,102,0.8)]"
              >
                {teamUltCinematic.isCritical && (
                  <div className="inline-block px-3 py-0.5 mb-1 rounded-full bg-[#FFD166] text-slate-950 text-xs sm:text-sm font-black tracking-widest">
                    SUPER CRITICAL TEAM ULTIMATE!
                  </div>
                )}
                <div className="text-xl sm:text-3xl font-black italic tracking-wider text-[#22D3EE]">
                  TEAM ULTIMATE UNLEASHED!
                </div>
                <div className="text-4xl sm:text-6xl font-black italic text-[#FFD166] drop-shadow-[0_4px_0_#000] mt-1">
                  -{teamUltCinematic.damage.toLocaleString()} HP!
                </div>
              </motion.div>
            </div>

            {/* Cinema Bottom Letterbox */}
            <div className="h-12 bg-black/95 border-t-2 border-[#FFD166]/70 flex items-center justify-center px-6">
              <span className="text-xs sm:text-sm font-black text-white tracking-wider">
                พลังความรู้ของนักเรียนทั้งห้อง {hud.playerCount} คน รวมเป็นหนึ่งเดียว!
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. VICTORY & DEFEAT CINEMATIC SUMMARY OVERLAY */}
      {isFinished && (
        <div
          className={`absolute inset-0 z-50 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto ${
            hud.status === 'victory'
              ? 'bg-[radial-gradient(circle_at_top,rgba(255,209,102,0.28),rgba(7,9,20,0.95)_70%)]'
              : 'bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.22),rgba(7,9,20,0.96)_70%)]'
          }`}
        >
          <div
            className={`max-w-4xl w-full rounded-3xl bg-[#0D1022]/95 border-2 p-6 sm:p-8 space-y-6 shadow-2xl my-auto ${
              hud.status === 'victory'
                ? 'border-[#FFD166] shadow-[0_0_70px_rgba(255,209,102,0.35)]'
                : 'border-[#A855F7]/70 shadow-[0_0_50px_rgba(168,85,247,0.28)]'
            }`}
          >
            {/* Cinematic Header */}
            <div className="text-center space-y-2">
              <div
                className={`inline-flex items-center gap-2 px-4 py-1 rounded-full border text-xs font-black tracking-widest uppercase ${
                  hud.status === 'victory'
                    ? 'bg-[#FFD166]/20 border-[#FFD166] text-[#FFD166]'
                    : 'bg-[#A855F7]/20 border-[#A855F7] text-purple-200'
                }`}
              >
                {hud.status === 'victory' ? (
                  <>
                    <Trophy className="w-4 h-4" /> {diffCfg.labelTh} • BOSS VANQUISHED
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> {diffCfg.labelTh} • BATTLE COMPLETE
                  </>
                )}
              </div>

              <h2 className="text-3xl sm:text-5xl font-black italic text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                {hud.status === 'victory'
                  ? 'VICTORY! ปราบบอสสำเร็จ!'
                  : 'FIGHT AGAIN! ยอดเยี่ยมมากทั้งห้อง!'}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 font-bold">
                {hud.status === 'victory'
                  ? `ฮีโร่ทั้ง ${hud.playerCount} คนโค่น ${hud.bossName} สำเร็จ • Team Ultimate ${hud.ultimatesTriggered} ครั้ง • คอมโบสูงสุด ${hud.maxClassCombo}x`
                  : `ทีมช่วยกันลดเลือด ${hud.bossName} ไปได้ถึง ${damageDealtPct}%! (${(
                      hud.bossMaxHp - hud.bossHp
                    ).toLocaleString()} DMG) — ลุยอีกรอบรับรองชนะแน่นอน!`}
              </p>
            </div>

            {/* Diverse Classroom Recognition Awards */}
            {awards.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {awards.map((award) => {
                  const preset = getFighterPreset(award.fighterId);
                  return (
                    <div
                      key={award.id}
                      className={`rounded-2xl p-3.5 border text-center space-y-1.5 ${
                        award.id === 'mvp'
                          ? 'bg-[#FFD166]/12 border-[#FFD166]/80 shadow-lg shadow-amber-500/15'
                          : 'bg-[#070914]/90 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1.5 text-[11px] font-black text-[#FFD166] tracking-wide">
                        {getAwardIcon(award.id)}
                        <span>{award.titleTh}</span>
                      </div>
                      <img
                        src={preset.spriteSrc}
                        alt={preset.name}
                        className="w-16 h-16 mx-auto object-contain drop-shadow"
                      />
                      <div className="text-sm font-black text-white truncate">
                        {award.playerName}
                      </div>
                      <div className="text-xs font-mono font-black text-[#22D3EE]">
                        {award.statLabel}
                      </div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {award.titleEn}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Full Classroom Contribution Table */}
            {rankedAll.length > 0 && (
              <div className="rounded-2xl bg-[#070914] border border-slate-800 overflow-hidden">
                <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs font-black text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#FFD166]" />
                    สรุปผลงานนักเรียนทุกคน ({rankedAll.length} คน)
                  </span>
                  <span>ดาเมจ • ความแม่นยำ • สตรีคสูงสุด</span>
                </div>
                <div className="max-h-44 overflow-y-auto divide-y divide-slate-800/80">
                  {rankedAll.map((p, idx) => (
                    <div
                      key={p.playerId}
                      className="px-4 py-2 flex items-center justify-between text-xs font-bold"
                    >
                      <span className="text-slate-200 flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[#FFD166] w-6">#{idx + 1}</span>
                        <span className="truncate">{p.name}</span>
                      </span>
                      <span className="font-mono text-slate-300 shrink-0">
                        <span className="text-[#FFD166]">{p.totalDamage.toLocaleString()}</span> DMG •{' '}
                        <span className="text-emerald-300">
                          {p.correctCount}/{p.totalAnswered} ({p.accuracyPercent}%)
                        </span>{' '}
                        • {p.maxCombo}x
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Host Controls */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                disabled={isLoadingRematch}
                onClick={onRematch}
                className="px-7 py-3 rounded-2xl bg-gradient-to-r from-[#FF3158] via-[#A855F7] to-[#22D3EE] hover:brightness-110 text-white font-black text-sm flex items-center gap-2 shadow-xl cursor-pointer disabled:opacity-50"
              >
                <RotateCcw className="w-4 h-4" />
                <span>
                  {isLoadingRematch ? 'กำลังโหลดโจทย์รอบใหม่...' : 'ลุยบอสรอบใหม่ (Rematch)'}
                </span>
              </button>
              <button
                type="button"
                onClick={onBackToLobby}
                className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-sm cursor-pointer"
              >
                กลับหน้า Lobby
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
