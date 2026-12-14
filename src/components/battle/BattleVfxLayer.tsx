'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { getFighterPreset, type BattleAttackEvent } from '@/lib/battle/battleTypes';
import {
  resolveFighterSkill,
  splitMultiHitDamage,
  type FighterSkillSpec,
} from '@/lib/battle/battleSkills';

interface BattleVfxLayerProps {
  attack: BattleAttackEvent | null;
  skill?: FighterSkillSpec | null;
}

const SLASH_ANGLES = [-32, 26, -18, 42, -52];
const HIT_SCATTER = [
  { dx: -26, dy: -22 },
  { dx: 24, dy: -46 },
  { dx: -16, dy: -74 },
  { dx: 30, dy: -16 },
  { dx: 0, dy: -92 },
];

/**
 * Close-Quarters Multi-Hit Martial Arts VFX Layer!
 * Renders staggered 3-5 hit impacts, slash arcs, hurricane vortexes, rising dragon pillars,
 * aerial dive shockwaves, and bouncing multi-hit damage ticks synced to each skill's hit offsets.
 */
export default function BattleVfxLayer({ attack, skill }: BattleVfxLayerProps) {
  if (!attack || attack.isUltimate) return null;

  const preset = getFighterPreset(attack.fighterId);
  const activeSkill = skill ?? resolveFighterSkill(attack.fighterId, attack.combo);
  const fromLeft = attack.attackerSide === 'left';
  const targetAnchor = fromLeft
    ? 'right-[8%] sm:right-[12%] lg:right-[14%]'
    : 'left-[8%] sm:left-[12%] lg:left-[14%]';
  const multiHits = splitMultiHitDamage(attack.damage, activeSkill.hitCount);

  return (
    <AnimatePresence>
      <div key={attack.id} className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {/* Skill Name Banner Callout */}
        <motion.div
          initial={{ opacity: 0, x: fromLeft ? -40 : 40, scale: 0.8 }}
          animate={{ opacity: [0, 1, 1, 0], x: 0, scale: 1 }}
          transition={{ duration: 0.88, times: [0, 0.14, 0.82, 1] }}
          className={`absolute top-3 ${fromLeft ? 'left-4 sm:left-10' : 'right-4 sm:right-10'} z-30`}
        >
          <div
            className="px-3.5 py-1.5 rounded-xl border border-white/70 shadow-xl"
            style={{
              background: `linear-gradient(100deg, ${preset.accentHex}, ${activeSkill.vfxColor})`,
            }}
          >
            <div className="text-xs sm:text-sm font-black italic tracking-wider text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.85)]">
              ⚔️ {attack.playerName} • {activeSkill.name}
            </div>
            <div className="text-[10px] font-extrabold text-amber-100/95">
              {activeSkill.nameTh} • {activeSkill.hitCount} HITS!
            </div>
          </div>
        </motion.div>

        {/* Ground Speed Dust Streak Across the Dojo Floor as Fighter Dashes In */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0.85 }}
          animate={{ scaleX: [0, 1, 0.2], opacity: [0.85, 0.65, 0] }}
          transition={{ duration: 0.42, ease: 'easeOut' }}
          className={`absolute bottom-5 inset-x-[16%] h-4 rounded-full blur-xs ${
            fromLeft ? 'origin-left' : 'origin-right'
          }`}
          style={{
            background: `linear-gradient(${fromLeft ? '90deg' : '270deg'}, transparent, ${activeSkill.vfxColor}, #ffffff)`,
          }}
        />

        {/* MOTION-SPECIFIC SIGNATURE EFFECT AT DEFENDER ZONE */}
        {activeSkill.motion === 'spin_rush' && (
          /* Whirling Hurricane / Spiral Energy Vortex */
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.35, 1.5, 1.7] }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className={`absolute top-[46%] -translate-y-1/2 ${targetAnchor} w-52 h-44 flex flex-col items-center justify-center gap-2`}
          >
            {[0, 1, 2].map((ring) => (
              <motion.div
                key={ring}
                animate={{ scaleX: [0.7, 1.3, 0.8], opacity: [0.95, 0.5, 0.95] }}
                transition={{ duration: 0.22, repeat: 2 }}
                className="w-full h-7 rounded-full border-4"
                style={{
                  borderColor: ring % 2 === 0 ? activeSkill.vfxColor : '#ffffff',
                  boxShadow: `0 0 24px ${activeSkill.vfxColor}`,
                }}
              />
            ))}
          </motion.div>
        )}

        {activeSkill.motion === 'rising_uppercut' && (
          /* Explosive Rising Dragon / Volcano Fire Pillar */
          <motion.div
            initial={{ opacity: 0, scaleY: 0.1 }}
            animate={{ opacity: [0, 1, 0.9, 0], scaleY: [0.15, 1.25, 1.1] }}
            transition={{ duration: 0.66, delay: 0.2 }}
            className={`absolute bottom-2 ${targetAnchor} w-44 h-[92%] origin-bottom rounded-t-full blur-[2px]`}
            style={{
              background: `linear-gradient(to top, ${preset.accentHex} 0%, ${activeSkill.vfxColor} 45%, ${activeSkill.vfxSecondary} 85%, transparent 100%)`,
              boxShadow: `0 0 55px ${activeSkill.vfxColor}`,
            }}
          />
        )}

        {activeSkill.motion === 'flying_dive' && (
          /* Crashing Meteor Dive Ground-Shatter Shockwave */
          <>
            <motion.div
              initial={{ opacity: 0, y: -140, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], y: 30, scale: 1.4 }}
              transition={{ duration: 0.45, delay: 0.16, ease: 'easeIn' }}
              className={`absolute top-[35%] ${targetAnchor} w-36 h-36 rounded-full blur-sm`}
              style={{
                background: `radial-gradient(circle, #ffffff, ${activeSkill.vfxColor}, transparent 70%)`,
              }}
            />
            <motion.div
              initial={{ opacity: 0, scaleX: 0.2, scaleY: 0.2 }}
              animate={{ opacity: [0, 1, 0], scaleX: [0.3, 1.7, 2.2], scaleY: [0.4, 1.1, 0.8] }}
              transition={{ duration: 0.48, delay: 0.36 }}
              className={`absolute bottom-2 ${targetAnchor} w-52 h-14 rounded-full border-4`}
              style={{
                borderColor: activeSkill.vfxSecondary,
                boxShadow: `0 0 36px ${activeSkill.vfxColor}`,
              }}
            />
          </>
        )}

        {/* STAGGERED MULTI-HIT SLASH / PUNCH IMPACTS + FLOATING DAMAGE TICKS */}
        {activeSkill.hitOffsetsMs.map((offsetMs, idx) => {
          const isFinisher = idx === activeSkill.hitOffsetsMs.length - 1;
          const delaySec = offsetMs / 1000;
          const angle = SLASH_ANGLES[idx % SLASH_ANGLES.length] * (fromLeft ? 1 : -1);
          const scatter = HIT_SCATTER[idx % HIT_SCATTER.length];
          const dmgPart = multiHits[idx] ?? 0;

          return (
            <div key={`hit-${idx}`}>
              {/* Crisp Energy Slash / Impact Arc */}
              <motion.svg
                viewBox="0 0 180 120"
                initial={{ opacity: 0, scale: 0.3, rotate: angle - 12 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.4, isFinisher ? 1.55 : 1.15, isFinisher ? 1.85 : 1.35],
                  rotate: angle + 8,
                }}
                transition={{ duration: isFinisher ? 0.36 : 0.22, delay: delaySec }}
                className={`absolute top-[46%] -translate-y-1/2 ${targetAnchor} w-44 h-32`}
                style={{
                  filter: `drop-shadow(0 0 ${isFinisher ? 22 : 12}px ${activeSkill.vfxColor})`,
                }}
              >
                {activeSkill.sfxProfile === 'katana_blitz' ||
                activeSkill.sfxProfile === 'blade_flurry' ? (
                  /* Sweeping Anime Blade / Katana Crescent Slash */
                  <>
                    <path
                      d="M12 92 Q90 8 168 38 Q95 36 22 104 Z"
                      fill={isFinisher ? '#ffffff' : activeSkill.vfxColor}
                    />
                    <path
                      d="M18 88 Q90 16 160 40"
                      stroke="#ffffff"
                      strokeWidth={isFinisher ? 7 : 4}
                      fill="none"
                      strokeLinecap="round"
                    />
                  </>
                ) : (
                  /* Street Fighter Impact Starburst + Shock Ring */
                  <>
                    <circle
                      cx="90"
                      cy="60"
                      r={isFinisher ? 44 : 30}
                      fill="none"
                      stroke={activeSkill.vfxColor}
                      strokeWidth={isFinisher ? 8 : 5}
                    />
                    <polygon
                      points="90,8 100,44 142,32 110,60 142,88 100,76 90,112 80,76 38,88 70,60 38,32 80,44"
                      fill={isFinisher ? '#fef08a' : '#ffffff'}
                    />
                  </>
                )}
              </motion.svg>

              {/* Individual Bouncing Damage Tick (-24, -24, -48!) */}
              <motion.div
                initial={{ opacity: 0, x: scatter.dx, y: scatter.dy + 18, scale: 0.5 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: scatter.dx + (fromLeft ? 16 : -16),
                  y: scatter.dy - (isFinisher ? 34 : 18),
                  scale: isFinisher ? [0.6, 1.45, 1.2] : [0.6, 1.1, 0.95],
                }}
                transition={{ duration: isFinisher ? 0.56 : 0.38, delay: delaySec }}
                className={`absolute top-[42%] ${targetAnchor} font-black italic pointer-events-none drop-shadow-[0_3px_0_rgba(0,0,0,0.95)]`}
              >
                <span
                  className={
                    isFinisher
                      ? 'text-3xl sm:text-5xl text-amber-300'
                      : 'text-xl sm:text-2xl text-white'
                  }
                >
                  -{dmgPart}
                </span>
                {isFinisher && (
                  <span className="block text-[11px] font-black tracking-wider text-rose-300 uppercase">
                    {activeSkill.hitCount} HITS! (-{attack.damage} TOTAL)
                  </span>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </AnimatePresence>
  );
}
