'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { Crown, Flame, RotateCcw, Shield, ShieldAlert, Skull, Sparkles, Timer, Trophy, Users, Zap } from 'lucide-react';
import { getFighterPreset, type FighterId } from '@/lib/battle/battleTypes';
import type { BossRaidHudSnapshot } from '@/lib/arcade/arcadeTypes';

export interface BossRaidHitFeedItem {
  id: number;
  playerName: string;
  fighterId: FighterId;
  damage: number;
  isShieldBreak: boolean;
  isTeamUltimate: boolean;
  xPercent: number;
  yPercent: number;
}

interface BossRaidStageProps {
  hud: BossRaidHudSnapshot;
  hitFeed: BossRaidHitFeedItem[];
  bossHitTick: number;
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
  isLoadingRematch,
  onRematch,
  onBackToLobby,
}: BossRaidStageProps) {
  const bossControls = useAnimationControls();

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

  // Imperative recoil on hit so the Boss DOM never remounts or disappears
  useEffect(() => {
    if (bossHitTick === 0) return;
    void bossControls.start({
      x: [0, -14, 12, -6, 0],
      scale: [1, 0.94, 1.03, 1],
      transition: { duration: 0.24, ease: 'easeOut' },
    });
  }, [bossHitTick, bossControls]);

  const rankedAll = hud.allPlayersSummary ?? hud.topPlayers;
  const podium = rankedAll.slice(0, 3);

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#090714] select-none">
      {/* Arena Background */}
      <img
        src="/images/battle/stage-dojo.jpg"
        alt="Boss Raid Arena"
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
          isPhase2 ? 'opacity-35 saturate-150 hue-rotate-[-20deg]' : 'opacity-25'
        }`}
      />
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isPhase2
            ? 'bg-gradient-to-b from-rose-950/85 via-[#130618]/80 to-slate-950/95'
            : 'bg-gradient-to-b from-indigo-950/85 via-[#0b081a]/80 to-slate-950/95'
        }`}
      />

      {/* Top Boss HP & Timer HUD */}
      <div className="relative z-20 px-4 sm:px-8 pt-4 pb-2 space-y-2.5 max-w-6xl w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`px-3 py-1 rounded-full text-xs font-black tracking-wider border ${
                isPhase2
                  ? 'bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse'
                  : 'bg-purple-500/25 border-purple-400 text-purple-200'
              }`}
            >
              {isPhase2 ? '🔥 PHASE 2 • ENRAGED!' : '🐉 PHASE 1 • BOSS RAID'}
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
        <div className="relative h-9 rounded-2xl bg-slate-950/95 border-2 border-rose-500/70 overflow-hidden shadow-[0_0_30px_rgba(244,63,94,0.3)]">
          <div
            className={`h-full transition-all duration-200 ${
              isPhase2
                ? 'bg-gradient-to-r from-red-700 via-rose-500 to-orange-400'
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

        {/* Boss Shield OR 2x Vulnerable Banner */}
        <div className="min-h-[36px] flex items-center justify-center">
          {isShielded && (
            <div className="w-full rounded-xl bg-cyan-950/90 border-2 border-cyan-400 px-4 py-1.5 flex items-center gap-3 shadow-[0_0_25px_rgba(34,211,238,0.4)]">
              <ShieldAlert className="w-5 h-5 text-cyan-300 animate-bounce shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-xs font-black text-cyan-200 mb-1">
                  <span>🛡️ BOSS SHIELD! รุมตอบทำลายเกราะก่อนบอสฮีลเลือด!</span>
                  <span className="font-mono">{(hud.shieldRemainingMs / 1000).toFixed(1)}s</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-950 overflow-hidden">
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

      {/* Main Arena Body: Boss Center + Live Top Damage Leaderboard */}
      <div className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 pb-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left/Center: Boss Visual + Floating Damage Numbers + Team Ult Gauge */}
        <div className="lg:col-span-8 flex flex-col items-center justify-between h-full py-2 relative">
          {/* Boss Stage Container */}
          <div className="relative w-full flex-1 min-h-[260px] flex items-center justify-center">
            {/* Aura Ring */}
            <div
              className={`absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl transition-colors duration-500 ${
                isVulnerable
                  ? 'bg-amber-400/35'
                  : isShielded
                  ? 'bg-cyan-400/35'
                  : isPhase2
                  ? 'bg-rose-600/40'
                  : 'bg-purple-600/35'
              }`}
            />

            {/* Animated Boss Entity */}
            <motion.div
              animate={bossControls}
              className="relative z-10 flex flex-col items-center justify-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: isPhase2 ? 1.4 : 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                {/* Shield Dome Overlay */}
                {isShielded && (
                  <div className="absolute -inset-6 rounded-full border-4 border-cyan-300/80 bg-cyan-400/15 shadow-[0_0_45px_rgba(34,211,238,0.55)] animate-pulse pointer-events-none flex items-start justify-center pt-1">
                    <Shield className="w-7 h-7 text-cyan-200" />
                  </div>
                )}

                {/* Custom Dark Vocab Dragon Crest */}
                <div
                  className={`w-48 h-48 sm:w-60 sm:h-60 rounded-[2.5rem] border-4 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden ${
                    isVulnerable
                      ? 'bg-gradient-to-b from-amber-900/90 to-slate-950 border-amber-300'
                      : isPhase2
                      ? 'bg-gradient-to-b from-rose-900/95 via-red-950 to-slate-950 border-rose-400'
                      : 'bg-gradient-to-b from-purple-900/95 via-indigo-950 to-slate-950 border-purple-400'
                  }`}
                >
                  <div className="text-7xl sm:text-8xl drop-shadow-[0_8px_20px_rgba(0,0,0,0.8)]">
                    {hud.status === 'victory' ? '💀' : '🐉'}
                  </div>
                  <div className="mt-2 px-3 py-0.5 rounded-full bg-black/50 border border-white/15 text-[11px] font-black tracking-widest uppercase text-amber-300">
                    {isVulnerable
                      ? 'STUNNED • 2X DMG'
                      : isShielded
                      ? 'SHIELD ACTIVE'
                      : isPhase2
                      ? 'INFERNO RAGE'
                      : 'ANCIENT BOSS'}
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating Damage Popups */}
            <AnimatePresence>
              {hitFeed.map((hit) => (
                <motion.div
                  key={hit.id}
                  initial={{ opacity: 0, y: 12, scale: 0.75 }}
                  animate={{ opacity: 1, y: -56, scale: hit.isTeamUltimate ? 1.35 : 1.05 }}
                  exit={{ opacity: 0, y: -90, scale: 0.9 }}
                  transition={{ duration: 0.85, ease: 'easeOut' }}
                  style={{ left: `${hit.xPercent}%`, top: `${hit.yPercent}%` }}
                  className="absolute z-30 -translate-x-1/2 pointer-events-none whitespace-nowrap"
                >
                  <div
                    className={`px-3 py-1 rounded-full font-black text-sm sm:text-base shadow-xl border ${
                      hit.isTeamUltimate
                        ? 'bg-amber-400 text-slate-950 border-white'
                        : hit.isShieldBreak
                        ? 'bg-cyan-400 text-slate-950 border-white'
                        : 'bg-slate-950/90 text-amber-300 border-amber-400/60'
                    }`}
                  >
                    {hit.isTeamUltimate
                      ? `⚡ TEAM ULTIMATE! -${hit.damage}`
                      : hit.isShieldBreak
                      ? `💥 SHIELD BREAK! -${hit.damage}`
                      : `-${hit.damage} • ${hit.playerName}`}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Team Ultimate Gauge Bar */}
          <div className="w-full max-w-xl rounded-2xl bg-slate-900/90 border border-amber-400/40 p-3 space-y-1.5 shadow-xl">
            <div className="flex items-center justify-between text-xs font-black">
              <span className="text-amber-300 flex items-center gap-1.5">
                <Zap className="w-4 h-4" />
                TEAM ULTIMATE GAUGE (รวมพลังตอบถูกทั้งห้อง!)
              </span>
              <span className="font-mono text-white">
                {hud.teamUltHits} / {hud.teamUltTarget} HITS
              </span>
            </div>
            <div className="h-3.5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-yellow-300 to-white transition-all duration-200"
                style={{ width: `${ultPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Live Top-5 Damage Heroes */}
        <div className="lg:col-span-4 rounded-3xl bg-slate-900/90 border border-slate-700/80 p-4 space-y-3 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-black text-amber-300">
              <Flame className="w-4 h-4 text-rose-400" />
              <span>TOP DAMAGE HEROES</span>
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
            <div className="space-y-2">
              {hud.topPlayers.map((p, idx) => {
                const preset = getFighterPreset(p.fighterId);
                return (
                  <div
                    key={p.playerId}
                    className={`rounded-2xl p-2.5 border flex items-center gap-2.5 ${
                      idx === 0
                        ? 'bg-amber-400/15 border-amber-400/60'
                        : 'bg-slate-950/80 border-slate-800'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${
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
                      className="w-9 h-9 object-contain shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-black text-white truncate">{p.name}</div>
                      <div className="text-[11px] text-slate-400 font-bold">
                        ถูก {p.correctCount}/{p.totalAnswered} ({p.accuracyPercent}%)
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-mono font-black text-amber-300">
                        {p.totalDamage.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-slate-500 font-bold">DMG</div>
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
                    <Trophy className="w-4 h-4" /> BOSS DEFEATED • CLASS VICTORY!
                  </>
                ) : (
                  <>
                    <Skull className="w-4 h-4" /> TIME UP • BOSS ESCAPED!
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

            {/* Top-3 Hero Podium */}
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

            {/* Compact Full Class Results Scroll */}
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
