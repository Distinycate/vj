'use client';

import { useEffect, useState } from 'react';
import { Flame, ShieldAlert, Skull, Sparkles, Timer, Users } from 'lucide-react';
import type { BossRaidHudSnapshot } from '@/lib/arcade/arcadeTypes';
import {
  BOSS_PHASE_META,
  BOSS_PHASE_THRESHOLDS,
  getBossDifficultyConfig,
} from '@/lib/arcade/bossRaidEngine';

interface BossRaidHpBarProps {
  hud: BossRaidHudSnapshot;
  bossHitTick: number;
}

function formatClock(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function BossRaidHpBar({ hud, bossHitTick }: BossRaidHpBarProps) {
  const hpPct = Math.max(0, Math.min(100, (hud.bossHp / Math.max(1, hud.bossMaxHp)) * 100));
  const [trailPct, setTrailPct] = useState(hpPct);
  const [flashOn, setFlashOn] = useState(false);

  const diffCfg = getBossDifficultyConfig(hud.difficulty);
  const phaseMeta = BOSS_PHASE_META[hud.bossPhase];
  const isLowHp = hpPct <= 25 && hud.bossHp > 0;
  const isUrgentTimer = hud.timeRemainingMs <= 15_000;
  const isWarnTimer = hud.timeRemainingMs <= 30_000 && !isUrgentTimer;

  // Classic AAA RPG delayed damage trail (smoothly catches up after 240ms)
  useEffect(() => {
    if (hpPct > trailPct) {
      setTrailPct(hpPct);
      return;
    }
    const id = setTimeout(() => setTrailPct(hpPct), 240);
    return () => clearTimeout(id);
  }, [hpPct, trailPct]);

  useEffect(() => {
    if (bossHitTick === 0) return;
    setFlashOn(true);
    const id = setTimeout(() => setFlashOn(false), 130);
    return () => clearTimeout(id);
  }, [bossHitTick]);

  const barGradient =
    hud.bossPhase === 3
      ? 'bg-gradient-to-r from-[#581C87] via-[#FF3158] to-[#22D3EE]'
      : hud.bossPhase === 2
      ? 'bg-gradient-to-r from-[#991B1B] via-[#FF3158] to-[#FFD166]'
      : hud.difficulty === 'easy'
      ? 'bg-gradient-to-r from-[#047857] via-[#10B981] to-[#22D3EE]'
      : 'bg-gradient-to-r from-[#4C1D95] via-[#A855F7] to-[#FF3158]';

  const shieldPct =
    hud.shieldMaxHp > 0
      ? Math.max(0, Math.min(100, (hud.shieldHp / hud.shieldMaxHp) * 100))
      : 0;

  return (
    <div className="relative z-30 px-4 sm:px-7 pt-3 pb-1.5 space-y-2 max-w-[1440px] w-full mx-auto">
      {/* Row 1: Boss Identity, Phase Title & Classroom Timer */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <span
              className="px-2.5 py-0.5 rounded-md text-[11px] font-black tracking-widest uppercase border"
              style={{
                backgroundColor: `${phaseMeta.accentHex}26`,
                borderColor: `${phaseMeta.accentHex}AA`,
                color: '#F8FAFC',
              }}
            >
              PHASE {phaseMeta.roman} • {phaseMeta.titleEn}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-slate-900/90 border border-slate-700 text-[11px] font-black text-amber-300">
              {diffCfg.labelTh}
            </span>
          </div>

          <h1 className="text-xl sm:text-3xl font-black tracking-wide text-[#F8FAFC] drop-shadow-[0_2px_10px_rgba(168,85,247,0.65)] flex items-center gap-2">
            {hud.bossPhase === 3 ? (
              <Skull className="w-6 h-6 text-[#FF3158] animate-pulse shrink-0" />
            ) : (
              <Flame className="w-6 h-6 text-[#FFD166] shrink-0" />
            )}
            <span>{hud.bossName}</span>
          </h1>
        </div>

        {/* Right HUD: Class Combo + Heroes Count + Dynamic Countdown Timer */}
        <div className="flex items-center gap-2">
          {hud.classCombo >= 3 && (
            <div className="px-3 py-1 rounded-xl bg-amber-400/15 border border-amber-300/70 text-amber-300 text-xs sm:text-sm font-black tracking-wide shadow-[0_0_18px_rgba(255,209,102,0.3)]">
              {hud.classCombo}x CLASS COMBO
            </div>
          )}

          <div className="px-3 py-1.5 rounded-xl bg-[#0D1022]/90 border border-slate-700/90 text-xs font-black text-[#22D3EE] flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>{hud.playerCount} HEROES</span>
          </div>

          <div
            className={`px-4 py-1.5 rounded-xl border-2 font-mono text-lg sm:text-xl font-black flex items-center gap-1.5 transition-colors ${
              isUrgentTimer
                ? 'bg-[#FF3158]/30 border-[#FF3158] text-white shadow-[0_0_25px_rgba(255,49,88,0.65)] animate-pulse'
                : isWarnTimer
                ? 'bg-amber-500/25 border-[#FFD166] text-[#FFD166]'
                : 'bg-[#0D1022]/95 border-[#A855F7]/60 text-[#FFD166]'
            }`}
          >
            <Timer className="w-4 h-4" />
            <span>{formatClock(hud.timeRemainingMs)}</span>
          </div>
        </div>
      </div>

      {/* Row 2: RPG Boss Health Bar with Delayed Damage Trail + Phase Markers */}
      <div
        className={`relative h-9 sm:h-11 rounded-xl bg-[#070914] border-2 overflow-hidden transition-all ${
          flashOn
            ? 'border-white shadow-[0_0_32px_rgba(255,255,255,0.65)]'
            : isLowHp
            ? 'border-[#FF3158] shadow-[0_0_32px_rgba(255,49,88,0.6)]'
            : 'border-[#A855F7]/75 shadow-[0_0_24px_rgba(168,85,247,0.35)]'
        }`}
      >
        {/* Delayed White-Gold Damage Trail */}
        <div
          className="absolute inset-y-0 left-0 bg-[#FFD166]/80 transition-all duration-500 ease-out"
          style={{ width: `${trailPct}%` }}
        />

        {/* Real Authoritative Boss HP Fill */}
        <div
          className={`absolute inset-y-0 left-0 transition-all duration-200 ease-out ${barGradient}`}
          style={{ width: `${hpPct}%` }}
        />

        {/* Subtle Gloss Highlight */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />

        {/* Phase Threshold Markers (60% Phase II, 25% Phase III) */}
        <div
          style={{ left: `${BOSS_PHASE_THRESHOLDS.PHASE_2_RATIO * 100}%` }}
          className="absolute inset-y-0 w-[2px] bg-white/55 z-10 pointer-events-none"
        >
          <span className="absolute -top-0.5 -translate-x-1/2 px-1 bg-black/75 text-[9px] font-black text-amber-300 rounded">
            P2
          </span>
        </div>
        <div
          style={{ left: `${BOSS_PHASE_THRESHOLDS.PHASE_3_RATIO * 100}%` }}
          className="absolute inset-y-0 w-[2px] bg-[#22D3EE]/80 z-10 pointer-events-none"
        >
          <span className="absolute -top-0.5 -translate-x-1/2 px-1 bg-black/75 text-[9px] font-black text-[#22D3EE] rounded">
            P3
          </span>
        </div>

        {/* High-Contrast Projector HP Readout */}
        <div className="absolute inset-0 z-20 flex items-center justify-between px-4 text-xs sm:text-base font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
          <span className="tracking-wider uppercase">
            {isLowHp ? 'LOW HP — FINISH THE BOSS!' : `${phaseMeta.titleTh}`}
          </span>
          <span className="font-mono tracking-tight">
            {hud.bossHp.toLocaleString()} / {hud.bossMaxHp.toLocaleString()}{' '}
            <span className="text-[#FFD166]">({Math.ceil(hpPct)}%)</span>
          </span>
        </div>
      </div>

      {/* Row 3: Shield Bar OR 2x Vulnerable Bar (when active) */}
      {(hud.shieldHp > 0 || hud.vulnerableRemainingMs > 0) && (
        <div>
          {hud.shieldHp > 0 ? (
            <div className="w-full rounded-xl bg-[#071926]/95 border-2 border-[#22D3EE] px-4 py-1.5 flex items-center gap-3 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
              <ShieldAlert className="w-5 h-5 text-[#22D3EE] animate-bounce shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-xs sm:text-sm font-black text-cyan-100 mb-1">
                  <span>ARCANE SHIELD ACTIVE — รุมตอบทำลายเกราะเพื่อตัดสกิลบอส &amp; รับดาเมจ x2!</span>
                  <span className="font-mono text-[#FFD166]">
                    {(hud.shieldRemainingMs / 1000).toFixed(1)}s
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#22D3EE] to-white transition-all duration-150"
                    style={{ width: `${shieldPct}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full rounded-xl bg-[#FFD166]/20 border-2 border-[#FFD166] px-4 py-1.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-black text-[#FFD166] shadow-[0_0_24px_rgba(255,209,102,0.4)]">
              <Sparkles className="w-4 h-4" />
              <span>
                SHIELD SHATTERED! บอสติด STAGGER — ดาเมจ x2 เหลือเวลา{' '}
                {(hud.vulnerableRemainingMs / 1000).toFixed(1)}s!
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
