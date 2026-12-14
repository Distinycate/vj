'use client';

import { Flame, Shield, Zap } from 'lucide-react';
import {
  getPlayersOnSide,
  getUltimateInterval,
  isUltimateHitNumber,
} from '@/lib/battle/battleEngine';
import {
  getFighterPreset,
  type BattleMatchState,
  type BattleSide,
} from '@/lib/battle/battleTypes';

interface BattleHudProps {
  state: BattleMatchState;
}

function SideHudBar({ state, side }: { state: BattleMatchState; side: BattleSide }) {
  const sideState = state.sides[side];
  const players = getPlayersOnSide(state, side);
  const lead = players[0];
  const preset = getFighterPreset(lead?.fighterId ?? (side === 'left' ? 'striker' : 'brawler'));

  const hpPct = Math.max(0, Math.min(100, (sideState.hp / Math.max(1, sideState.maxHp)) * 100));
  const isDanger = hpPct <= 25;

  // 10-pip Ultimate gauge scaled by teamSize (glows ready 1 hit before team Ultimate!)
  const interval = getUltimateInterval(state.teamSize);
  const nextIsUltimate = isUltimateHitNumber(sideState.correctCount + 1, state.teamSize);
  const progressInCycle = sideState.correctCount % interval;
  const gaugePips = nextIsUltimate
    ? 10
    : Math.min(9, Math.floor((progressInCycle / Math.max(1, interval)) * 10));

  const isRight = side === 'right';
  const displayName =
    players.length > 1
      ? `${isRight ? 'TEAM 2' : 'TEAM 1'} (${players.length} คน)`
      : lead?.name || (isRight ? 'Player 2' : 'Player 1');

  return (
    <div className={`flex-1 min-w-0 flex flex-col gap-1.5 ${isRight ? 'items-end' : 'items-start'}`}>
      {/* Nameplate + HP numeric */}
      <div
        className={`w-full flex items-center justify-between gap-2 ${
          isRight ? 'flex-row-reverse' : ''
        }`}
      >
        <div className={`flex items-center gap-2 min-w-0 ${isRight ? 'flex-row-reverse' : ''}`}>
          <span
            className="px-2 py-0.5 rounded-md text-[10px] font-black tracking-wider text-slate-950 shrink-0"
            style={{ backgroundColor: preset.accentHex }}
          >
            {isRight ? 'P2' : 'P1'}
          </span>
          <span className="text-sm sm:text-lg font-black text-white truncate drop-shadow">
            {displayName}
          </span>
        </div>

        <span
          className={`text-xs sm:text-sm font-mono font-black shrink-0 ${
            isDanger ? 'text-rose-400 animate-pulse' : 'text-amber-300'
          }`}
        >
          {sideState.hp} / {sideState.maxHp} HP
        </span>
      </div>

      {/* Street Fighter Gold/Red Health Bar (drains inward toward VS center) */}
      <div className="w-full h-6 sm:h-7 rounded-lg bg-slate-950/90 border-2 border-amber-300/80 p-0.5 shadow-[0_0_20px_rgba(0,0,0,0.65)] overflow-hidden relative">
        {/* Delayed crimson damage trail */}
        <div
          className={`absolute inset-y-0.5 bg-red-600/90 transition-all duration-700 ease-out rounded-sm ${
            isRight ? 'left-0.5' : 'right-0.5'
          }`}
          style={{ width: `calc(${hpPct}% - 4px)` }}
        />
        {/* Active arcade yellow/gold health fill */}
        <div
          className={`absolute inset-y-0.5 transition-all duration-200 ease-out rounded-sm ${
            isRight ? 'left-0.5' : 'right-0.5'
          } ${
            isDanger
              ? 'bg-gradient-to-r from-rose-500 via-orange-400 to-amber-300'
              : 'bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-500'
          }`}
          style={{ width: `calc(${hpPct}% - 4px)` }}
        />
        {/* Glossy arcade bar highlight */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-white/20 pointer-events-none" />
      </div>

      {/* Ultimate 10-Pip Gauge + Combo Counter */}
      <div
        className={`w-full flex items-center justify-between gap-2 flex-wrap ${
          isRight ? 'flex-row-reverse' : ''
        }`}
      >
        <div className={`flex items-center gap-1 ${isRight ? 'flex-row-reverse' : ''}`}>
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-black tracking-wider px-1.5 py-0.5 rounded ${
              nextIsUltimate
                ? 'bg-amber-400 text-slate-950 animate-bounce shadow-[0_0_12px_#facc15]'
                : 'bg-slate-900/90 text-slate-300 border border-slate-700'
            }`}
          >
            <Zap className="w-3 h-3" />
            {nextIsUltimate ? 'ULTIMATE READY!' : 'ULT'}
          </span>
          <div className={`flex items-center gap-0.5 ${isRight ? 'flex-row-reverse' : ''}`}>
            {Array.from({ length: 10 }, (_, idx) => {
              const filled = idx < gaugePips;
              return (
                <span
                  key={idx}
                  className={`h-2 w-2.5 sm:w-3 rounded-xs transition-all ${
                    filled
                      ? nextIsUltimate
                        ? 'bg-amber-300 shadow-[0_0_8px_#facc15]'
                        : 'bg-sky-400'
                      : 'bg-slate-800 border border-slate-700/70'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {sideState.combo >= 2 && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/20 border border-orange-400/70 text-orange-300 text-[11px] font-black italic">
            <Flame className="w-3.5 h-3.5 fill-orange-400 text-orange-300" />
            {sideState.combo} HIT COMBO!
          </span>
        )}
      </div>
    </div>
  );
}

export default function BattleHud({ state }: BattleHudProps) {
  return (
    <div className="w-full px-3 sm:px-6 pt-3 pb-2 bg-gradient-to-b from-slate-950/95 via-slate-950/75 to-transparent">
      <div className="max-w-7xl mx-auto flex items-start gap-2 sm:gap-4">
        <SideHudBar state={state} side="left" />

        {/* Center VS / K.O. Arcade Emblem */}
        <div className="shrink-0 flex flex-col items-center justify-center px-1 sm:px-2 pt-1">
          <div
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 flex items-center justify-center font-black italic text-lg sm:text-2xl shadow-xl ${
              state.status === 'finished'
                ? 'bg-gradient-to-br from-rose-600 to-amber-500 border-amber-200 text-white animate-pulse'
                : 'bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 border-amber-200 text-slate-950'
            }`}
          >
            {state.status === 'finished' ? 'K.O.' : 'VS'}
          </div>
          <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-mono font-bold text-slate-400">
            <Shield className="w-3 h-3 text-amber-400" />
            {state.teamSize}v{state.teamSize}
          </span>
        </div>

        <SideHudBar state={state} side="right" />
      </div>
    </div>
  );
}
