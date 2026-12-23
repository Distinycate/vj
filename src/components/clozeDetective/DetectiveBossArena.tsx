'use client';

import React, { useEffect, useState } from 'react';
import { Flame, Skull, Sparkles, Swords, Trophy, Zap } from 'lucide-react';
import {
  BOSS_IMAGE_SRC,
  getClozeFighter,
  GROUPS,
  type ClozeFighterId,
  type GroupId,
} from '@/data/clozeDetective/clozeDetectiveData';

interface DetectiveBossArenaProps {
  bossHp: number; // 100 -> 0
  bossName?: string;
  bossImageSrc?: string;
  groupFighters: Record<GroupId, ClozeFighterId>;
  answeredGroups: GroupId[];
  attackingGroups: GroupId[];
  missedGroups: GroupId[];
  attackTick: number;
  lastBanner: 'none' | 'critical' | 'hit' | 'miss';
  lastDamage: number;
  onChangeFighter?: (groupId: GroupId) => void;
}

export default function DetectiveBossArena({
  bossHp,
  bossName = 'บอสครูเต้',
  bossImageSrc = BOSS_IMAGE_SRC,
  groupFighters,
  answeredGroups,
  attackingGroups,
  missedGroups,
  attackTick,
  lastBanner,
  lastDamage,
  onChangeFighter,
}: DetectiveBossArenaProps) {
  const [trailHp, setTrailHp] = useState(bossHp);
  const [isStriking, setIsStriking] = useState(false);
  const [showImpact, setShowImpact] = useState(false);
  const [shakeOn, setShakeOn] = useState(false);

  const victory = bossHp <= 0;
  const enraged = bossHp > 0 && bossHp <= 40;
  const bossImg = bossImageSrc;

  // RPG delayed damage trail bar
  useEffect(() => {
    if (bossHp >= trailHp) {
      setTrailHp(bossHp);
      return;
    }
    const id = window.setTimeout(() => setTrailHp(bossHp), 280);
    return () => window.clearTimeout(id);
  }, [bossHp, trailHp]);

  // Trigger lunge + beam + boss shake whenever teacher reveals a boss question
  useEffect(() => {
    if (attackTick === 0) return;
    setIsStriking(true);
    const tImpact = window.setTimeout(() => {
      if (attackingGroups.length > 0) {
        setShowImpact(true);
        setShakeOn(true);
      }
    }, 260);
    const tEndImpact = window.setTimeout(() => {
      setShowImpact(false);
      setShakeOn(false);
    }, 820);
    const tEndStrike = window.setTimeout(() => {
      setIsStriking(false);
    }, 1150);
    return () => {
      window.clearTimeout(tImpact);
      window.clearTimeout(tEndImpact);
      window.clearTimeout(tEndStrike);
    };
  }, [attackTick, attackingGroups.length]);

  return (
    <div
      className={`relative rounded-3xl overflow-hidden border-2 border-slate-700 bg-slate-950 text-white shadow-xl ${
        shakeOn ? 'animate-[detShake_0.35s_ease-in-out_2]' : ''
      }`}
    >
      {/* Inline scoped keyframes for smooth 60fps battle animation */}
      <style>{`
        @keyframes detFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes detShake {
          0%, 100% { transform: translate(0, 0); }
          20% { transform: translate(-8px, 3px); }
          40% { transform: translate(8px, -4px); }
          60% { transform: translate(-6px, -2px); }
          80% { transform: translate(6px, 4px); }
        }
        @keyframes detBeam {
          0% { transform: scaleX(0); opacity: 0.9; }
          60% { transform: scaleX(1); opacity: 1; }
          100% { transform: scaleX(1); opacity: 0; }
        }
        @keyframes detPop {
          0% { transform: translateY(10px) scale(0.7); opacity: 0; }
          30% { transform: translateY(-8px) scale(1.15); opacity: 1; }
          100% { transform: translateY(-44px) scale(1); opacity: 0; }
        }
      `}</style>

      {/* Real VJ Colosseum Stage Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-55"
        style={{ backgroundImage: "url('/images/battle/stage-colosseum-inferno.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-slate-950/80" />

      {/* Top Boss HP Bar HUD (VJ RPG style with delayed damage trail) */}
      <div className="relative z-20 px-5 pt-4 pb-2 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {victory ? (
              <Trophy className="w-6 h-6 text-amber-300" />
            ) : enraged ? (
              <Skull className="w-6 h-6 text-rose-400 animate-pulse" />
            ) : (
              <Flame className="w-6 h-6 text-amber-400" />
            )}
            <span className="text-xl sm:text-2xl font-black tracking-wide drop-shadow">
              {victory ? 'VICTORY! ปราบบอสสำเร็จ!' : bossName}
            </span>
            {enraged && !victory && (
              <span className="px-2 py-0.5 rounded-md bg-rose-600/90 text-[11px] font-black uppercase tracking-wider animate-pulse">
                ENRAGED
              </span>
            )}
          </div>
          <div className="font-mono text-lg sm:text-xl font-black text-amber-300">
            HP {bossHp}%
          </div>
        </div>

        <div className="relative h-5 sm:h-6 rounded-full bg-slate-900/90 border border-slate-600 overflow-hidden">
          {/* Trailing damage bar */}
          <div
            className="absolute inset-y-0 left-0 bg-amber-200/90 transition-all duration-500 ease-out"
            style={{ width: `${trailHp}%` }}
          />
          {/* Actual HP bar */}
          <div
            className={`absolute inset-y-0 left-0 transition-all duration-200 ${
              victory
                ? 'bg-emerald-500'
                : enraged
                  ? 'bg-gradient-to-r from-rose-700 via-red-500 to-amber-400'
                  : 'bg-gradient-to-r from-purple-700 via-rose-500 to-amber-400'
            }`}
            style={{ width: `${bossHp}%` }}
          />
          {/* 4 segment ticks (25% per question) */}
          <div className="absolute inset-0 grid grid-cols-4 pointer-events-none">
            {[1, 2, 3, 4].map((seg) => (
              <div key={seg} className="border-r border-slate-950/60 last:border-r-0" />
            ))}
          </div>
        </div>
      </div>

      {/* Arena Stage: 5 Group Heroes (Left) vs Boss (Right) */}
      <div className="relative z-10 px-4 sm:px-6 py-4 min-h-[220px] sm:min-h-[260px] flex items-end justify-between gap-4">
        {/* Attack Energy Beams */}
        {isStriking && attackingGroups.length > 0 && (
          <div className="absolute inset-x-[24%] right-[22%] top-1/2 -translate-y-1/2 h-16 pointer-events-none z-20 flex flex-col justify-center gap-2">
            {attackingGroups.slice(0, 3).map((g) => {
              const f = getClozeFighter(groupFighters[g]);
              return (
                <div
                  key={g}
                  className="h-3 rounded-full origin-left animate-[detBeam_0.65s_ease-out_forwards]"
                  style={{
                    background: `linear-gradient(90deg, ${f.accentHex}, #FFFFFF, ${f.accentHex})`,
                    boxShadow: `0 0 18px ${f.accentHex}`,
                  }}
                />
              );
            })}
          </div>
        )}

        {/* 5 Group Fighters Lineup */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-3 items-end flex-1 max-w-[68%]">
          {GROUPS.map((g) => {
            const fighter = getClozeFighter(groupFighters[g]);
            const isAttacking = isStriking && attackingGroups.includes(g);
            const isHit = attackingGroups.includes(g);
            const isMiss = missedGroups.includes(g);
            const isAnswered = answeredGroups.includes(g);
            return (
              <button
                key={g}
                type="button"
                onClick={() => onChangeFighter?.(g)}
                title={`คลิกเปลี่ยนตัวละคร Group ${g} (${fighter.name})`}
                className="group flex flex-col items-center cursor-pointer focus:outline-none"
              >
                {/* Status Badge */}
                <div className="mb-1 h-5 flex items-center justify-center">
                  {isHit ? (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 text-[10px] font-black">
                      HIT!
                    </span>
                  ) : isMiss ? (
                    <span className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 text-[10px] font-bold">
                      MISS
                    </span>
                  ) : isAnswered ? (
                    <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[10px] font-black inline-flex items-center gap-0.5">
                      <Swords className="w-2.5 h-2.5" /> พร้อม
                    </span>
                  ) : null}
                </div>

                {/* Fighter Sprite */}
                <div
                  className={`relative w-14 h-16 sm:w-24 sm:h-28 flex items-end justify-center transition-transform duration-300 ${
                    isAttacking ? 'translate-x-10 sm:translate-x-24 scale-115 z-30' : ''
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={isAttacking ? fighter.attackSpriteSrc : fighter.spriteSrc}
                    alt={fighter.name}
                    className="max-h-full max-w-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
                  />
                </div>

                {/* Group Pill */}
                <div
                  className="mt-1 px-2 py-0.5 rounded-full text-[11px] font-black border text-white transition group-hover:scale-105"
                  style={{
                    backgroundColor: `${fighter.accentHex}CC`,
                    borderColor: '#FFFFFF66',
                  }}
                >
                  G{g}
                </div>
              </button>
            );
          })}
        </div>

        {/* Boss Sprite */}
        <div className="relative w-36 h-40 sm:w-52 sm:h-56 flex items-end justify-center shrink-0">
          {/* Hit Flash / Impact Burst */}
          {showImpact && (
            <div className="absolute inset-0 rounded-full bg-amber-300/65 blur-xl animate-ping pointer-events-none z-20" />
          )}

          {/* Floating Damage Popup */}
          {showImpact && lastDamage > 0 && (
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap font-black text-3xl sm:text-4xl text-amber-300 drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)] animate-[detPop_0.9s_ease-out_forwards]">
              -{lastDamage}% HP!
            </div>
          )}

          {victory ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-2 animate-bounce">
              <Trophy className="w-20 h-20 text-amber-300 drop-shadow-[0_0_25px_rgba(251,191,36,0.9)]" />
              <div className="text-lg font-black text-amber-200 inline-flex items-center gap-1">
                <Sparkles className="w-5 h-5" /> เคลียร์ด่าน!
              </div>
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={bossImg}
              alt={bossName}
              className={`max-h-full max-w-full object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.9)] transition-all duration-150 ${
                showImpact
                  ? 'brightness-200 contrast-150 scale-95'
                  : 'animate-[detFloat_2.8s_ease-in-out_infinite]'
              }`}
            />
          )}
        </div>
      </div>

      {/* Critical / Hit / Miss Banner */}
      {lastBanner !== 'none' && (
        <div
          className={`relative z-20 text-center py-2.5 text-lg sm:text-2xl font-black flex items-center justify-center gap-2 ${
            lastBanner === 'critical'
              ? 'bg-gradient-to-r from-[#8C2D23] via-amber-500 to-[#8C2D23] text-white'
              : lastBanner === 'hit'
                ? 'bg-[#2A5E32] text-white'
                : 'bg-slate-800 text-slate-200'
          }`}
        >
          {lastBanner === 'critical' && (
            <>
              <Zap className="w-6 h-6 text-amber-200" />
              CRITICAL HIT! {attackingGroups.length}/5 กลุ่มโจมตีสำเร็จ (-{lastDamage}% HP)
            </>
          )}
          {lastBanner === 'hit' && (
            <>
              <Swords className="w-6 h-6 text-amber-200" />
              {attackingGroups.length}/5 กลุ่มตอบถูกและเข้าโจมตีบอส! (-{lastDamage}% HP)
            </>
          )}
          {lastBanner === 'miss' && 'บอสป้องกันได้! ไม่มีกลุ่มไหนโจมตีเข้า — มาลุยข้อต่อไป!'}
        </div>
      )}
    </div>
  );
}
