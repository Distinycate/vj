'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { getFighterPreset, type BattleAttackEvent } from '@/lib/battle/battleTypes';

interface BattleVfxLayerProps {
  attack: BattleAttackEvent | null;
}

/**
 * Distinct signature visual effects per fighter:
 * - striker ('hadouken'): Electric plasma energy sphere + pulsing cyan rings + lightning burst
 * - brawler ('flame_rush'): Blazing flame comet + erupting volcano fire pillar + ember shower
 * - ninja ('thunder_blink'): Violet shadow blink + sky lightning bolt + golden X-slash cross
 * - knight ('crescent_blade'): Spinning emerald crescent energy wave + crystal shard shatter
 */
export default function BattleVfxLayer({ attack }: BattleVfxLayerProps) {
  if (!attack) return null;

  const preset = getFighterPreset(attack.fighterId);
  const fromLeft = attack.attackerSide === 'left';
  const startX = fromLeft ? '20%' : '80%';
  const targetX = fromLeft ? '78%' : '22%';
  const impactLeftClass = fromLeft ? 'right-[12%] sm:right-[16%]' : 'left-[12%] sm:left-[16%]';

  return (
    <AnimatePresence>
      <div key={attack.id} className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {/* Move Name Callout Banner near attacker */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.75 }}
          animate={{ opacity: [0, 1, 1, 0], y: -14, scale: 1 }}
          transition={{ duration: 0.65 }}
          className={`absolute top-4 ${fromLeft ? 'left-6 sm:left-14' : 'right-6 sm:right-14'} z-30`}
        >
          <span
            className="inline-block px-3 py-1 rounded-lg text-xs sm:text-sm font-black italic tracking-wider text-white border border-white/60 shadow-lg"
            style={{
              background: `linear-gradient(90deg, ${preset.accentHex}, ${preset.glowHex})`,
              textShadow: '0 2px 4px rgba(0,0,0,0.85)',
            }}
          >
            {attack.isUltimate ? `⚡ ${preset.energyName}` : preset.normalMoveName}
          </span>
        </motion.div>

        {/* 1. CYBER STRIKER — HADOUKEN PLASMA ORB & ELECTRIC RINGS */}
        {preset.attackStyle === 'hadouken' && (
          <>
            <motion.div
              initial={{ left: startX, opacity: 1, scale: 0.7 }}
              animate={{ left: targetX, opacity: [1, 1, 0], scale: [0.85, 1.35, 1.9] }}
              transition={{ duration: 0.34, ease: 'easeIn' }}
              className="absolute top-[52%] -translate-y-1/2 -translate-x-1/2"
            >
              <div className="relative w-24 h-24 flex items-center justify-center">
                {/* Trailing plasma comet tail */}
                <div
                  className={`absolute top-1/2 -translate-y-1/2 h-10 w-36 blur-md rounded-full ${
                    fromLeft ? 'right-1/2 bg-gradient-to-l' : 'left-1/2 bg-gradient-to-r'
                  } from-cyan-300 via-sky-500/80 to-transparent`}
                />
                {/* Spinning outer electric ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.35, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-4 border-dashed border-cyan-200 shadow-[0_0_25px_#38bdf8]"
                />
                {/* Core Hadouken sphere */}
                <div className="w-14 h-14 rounded-full bg-white border-4 border-cyan-300 shadow-[0_0_40px_#0ea5e9,0_0_15px_#ffffff]" />
              </div>
            </motion.div>

            {/* Cyan Plasma Impact Shockwave */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: [0, 1, 0], scale: [0.4, 1.8, 2.4] }}
              transition={{ duration: 0.42, delay: 0.2 }}
              className={`absolute top-[48%] -translate-y-1/2 ${impactLeftClass} w-32 h-32 rounded-full border-4 border-cyan-300 shadow-[0_0_45px_#38bdf8]`}
            />
          </>
        )}

        {/* 2. FLAME BRAWLER — BLAZING FIREBALL METEOR + RISING INFERNO PILLAR */}
        {preset.attackStyle === 'flame_rush' && (
          <>
            <motion.div
              initial={{ left: startX, top: '56%', opacity: 1, scale: 0.8 }}
              animate={{ left: targetX, top: '44%', opacity: [1, 1, 0], scale: [0.9, 1.5, 2.0] }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative w-28 h-20 flex items-center justify-center">
                <div
                  className={`absolute top-1/2 -translate-y-1/2 h-14 w-44 blur-md rounded-full ${
                    fromLeft ? 'right-1/3 bg-gradient-to-l' : 'left-1/3 bg-gradient-to-r'
                  } from-yellow-300 via-orange-500 to-red-600/0`}
                />
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-red-600 via-orange-400 to-yellow-100 shadow-[0_0_45px_#f97316]" />
              </div>
            </motion.div>

            {/* Erupting Vertical Inferno Fire Pillar on defender */}
            <motion.div
              initial={{ opacity: 0, scaleY: 0.1, y: 80 }}
              animate={{ opacity: [0, 1, 0.9, 0], scaleY: [0.2, 1.25, 1.1], y: [70, 0, -20] }}
              transition={{ duration: 0.48, delay: 0.15 }}
              className={`absolute bottom-2 ${impactLeftClass} w-36 h-64 origin-bottom rounded-t-full blur-[2px]`}
              style={{
                background:
                  'linear-gradient(to top, #dc2626 0%, #f97316 45%, #fde047 85%, transparent 100%)',
                boxShadow: '0 0 50px rgba(249,115,22,0.85)',
              }}
            />
          </>
        )}

        {/* 3. VOLT NINJA — SKY LIGHTNING BOLT + GOLDEN X-SLASH CROSS */}
        {preset.attackStyle === 'thunder_blink' && (
          <>
            {/* Violet Blink Speed Streak */}
            <motion.div
              initial={{ opacity: 0.9, scaleX: 0.1 }}
              animate={{ opacity: [0.9, 0.7, 0], scaleX: [0.2, 1, 1.1] }}
              transition={{ duration: 0.25 }}
              className="absolute top-[52%] inset-x-[18%] h-4 -translate-y-1/2 rounded-full blur-xs bg-gradient-to-r from-violet-600 via-fuchsia-300 to-amber-300"
            />

            {/* Sky-to-ground SVG Lightning Bolt */}
            <motion.svg
              viewBox="0 0 120 260"
              initial={{ opacity: 0, scaleY: 0.2 }}
              animate={{ opacity: [0, 1, 1, 0], scaleY: [0.4, 1, 1] }}
              transition={{ duration: 0.42, delay: 0.1 }}
              className={`absolute top-0 ${impactLeftClass} w-32 h-full origin-top drop-shadow-[0_0_18px_#facc15]`}
            >
              <polyline
                points="65,0 38,85 74,95 28,175 68,182 42,260"
                fill="none"
                stroke="#fef08a"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points="65,0 38,85 74,95 28,175 68,182 42,260"
                fill="none"
                stroke="#ffffff"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* Glowing X-Shaped Anime Katana Slash Arcs */}
            <motion.svg
              viewBox="0 0 160 160"
              initial={{ opacity: 0, scale: 0.4, rotate: -15 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.35, 1.5], rotate: 0 }}
              transition={{ duration: 0.36, delay: 0.14 }}
              className={`absolute top-[46%] -translate-y-1/2 ${impactLeftClass} w-44 h-44 drop-shadow-[0_0_20px_#a855f7]`}
            >
              <path d="M15 20 L145 140" stroke="#fef08a" strokeWidth="10" strokeLinecap="round" />
              <path d="M145 20 L15 140" stroke="#e879f9" strokeWidth="10" strokeLinecap="round" />
              <path d="M15 20 L145 140" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <path d="M145 20 L15 140" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            </motion.svg>
          </>
        )}

        {/* 4. EMERALD STRIKER — CRESCENT ENERGY BLADE WAVE + CRYSTAL SHARDS */}
        {preset.attackStyle === 'crescent_blade' && (
          <>
            <motion.svg
              viewBox="0 0 120 180"
              initial={{ left: startX, opacity: 1, scale: 0.75 }}
              animate={{ left: targetX, opacity: [1, 1, 0], scale: [0.9, 1.4, 1.6] }}
              transition={{ duration: 0.3, ease: 'easeIn' }}
              className={`absolute top-[50%] -translate-y-1/2 -translate-x-1/2 w-28 h-44 drop-shadow-[0_0_22px_#34d399] ${
                !fromLeft ? '-scale-x-100' : ''
              }`}
            >
              <path
                d="M25 10 C95 35, 105 145, 25 170 C65 130, 65 50, 25 10 Z"
                fill="url(#emeraldBladeGrad)"
              />
              <defs>
                <linearGradient id="emeraldBladeGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ecfdf5" />
                  <stop offset="50%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </motion.svg>

            {/* Crystal Shard Impact Burst */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3, rotate: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0.4, 1.7, 2.2], rotate: 45 }}
              transition={{ duration: 0.42, delay: 0.18 }}
              className={`absolute top-[48%] -translate-y-1/2 ${impactLeftClass} w-32 h-32 border-4 border-emerald-300 rotate-45 shadow-[0_0_40px_#10b981]`}
            />
          </>
        )}

        {/* Universal Anime Hit-Spark Starburst on Impact (scales bigger with Combo!) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.2, rotate: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.3, attack.combo >= 3 ? 1.8 : 1.25, 2.1],
            rotate: [0, 25],
          }}
          transition={{ duration: 0.35, delay: 0.16 }}
          className={`absolute top-[48%] -translate-y-1/2 ${impactLeftClass} w-28 h-28 flex items-center justify-center`}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_16px_#ffffff]">
            <polygon
              points="50,2 58,36 96,24 66,50 96,76 58,64 50,98 42,64 4,76 34,50 4,24 42,36"
              fill="#ffffff"
              opacity="0.95"
            />
          </svg>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
