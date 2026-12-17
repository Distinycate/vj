'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { getFighterPreset, type BattleSide, type FighterId } from '@/lib/battle/battleTypes';
import type { DefenderReactionKind, SkillMotionKind } from '@/lib/battle/battleSkills';

export type FighterPose = 'idle' | 'attack' | 'ultimate' | 'hit' | 'stunned' | 'ko' | 'victory';

interface FighterSpriteProps {
  fighterId: FighterId;
  side: BattleSide;
  pose: FighterPose;
  /** Unique key per attack event so consecutive hits replay smoothly without unmounting the <img> */
  actionKey?: string;
  skillMotion?: SkillMotionKind;
  defenderReaction?: DefenderReactionKind;
  /** Battle phase (2/3 ignites Conqueror's Haki crimson-gold aura!) */
  battlePhase?: 1 | 2 | 3;
  sizeClass?: string;
}

export function FighterSprite({
  fighterId,
  side,
  pose,
  actionKey = 'idle',
  skillMotion = 'dash_flurry',
  defenderReaction = 'multi_jolt',
  battlePhase = 1,
  sizeClass = 'w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64',
}: FighterSpriteProps) {
  const preset = getFighterPreset(fighterId);
  const dir = side === 'left' ? 1 : -1;
  const controls = useAnimationControls();
  const isActionPose = pose === 'attack' || pose === 'ultimate';
  const hasDistinctAttackPose = preset.attackSpriteSrc !== preset.spriteSrc;

  // Imperatively drive GPU-safe transform animations (x/y/scale/rotate/opacity only — never CSS filter keyframes
  // and never key-remounting the <img>!) so fighters NEVER flicker or disappear on Safari/Chrome!
  useEffect(() => {
    const pct = (val: number) => `${dir * val}%`;
    controls.stop();

    if (pose === 'attack') {
      if (skillMotion === 'spin_rush') {
        void controls.start({
          x: ['0%', pct(75), pct(125), pct(135), pct(105), '0%'],
          y: [0, -22, -26, -20, -10, 0],
          rotate: [0, dir * 180, dir * 540, dir * 720, dir * 720, dir * 720],
          scale: [1, 1.1, 1.14, 1.16, 1.06, 1],
          opacity: 1,
          transition: { duration: 0.86, ease: 'easeInOut' },
        });
      } else if (skillMotion === 'rising_uppercut') {
        void controls.start({
          x: ['0%', pct(110), pct(125), pct(130), pct(115), '0%'],
          y: [0, 10, -14, -68, -42, 0],
          rotate: [0, dir * 8, dir * 5, -dir * 10, -dir * 4, 0],
          scale: [1, 0.96, 1.1, 1.18, 1.1, 1],
          opacity: 1,
          transition: { duration: 0.88, ease: 'easeInOut' },
        });
      } else if (skillMotion === 'flying_dive') {
        void controls.start({
          x: ['0%', pct(65), pct(120), pct(135), pct(105), '0%'],
          y: [0, -68, -32, 8, -14, 0],
          rotate: [0, dir * 12, dir * 20, dir * 8, -dir * 6, 0],
          scale: [1, 1.08, 1.14, 1.18, 1.05, 1],
          opacity: 1,
          transition: { duration: 0.88, ease: 'easeInOut' },
        });
      } else if (skillMotion === 'shadow_blitz') {
        void controls.start({
          x: ['0%', pct(55), pct(138), pct(105), pct(135), pct(110), '0%'],
          y: [0, -8, -18, 0, -24, -6, 0],
          opacity: [1, 0.45, 1, 0.55, 1, 0.65, 1],
          scale: [1, 0.94, 1.14, 1.08, 1.16, 1.08, 1],
          rotate: [0, dir * 10, -dir * 12, dir * 10, -dir * 8, dir * 5, 0],
          transition: { duration: 0.88, ease: 'easeInOut' },
        });
      } else {
        // Default 'dash_flurry'
        void controls.start({
          x: ['0%', pct(115), pct(132), pct(112), pct(136), pct(115), '0%'],
          y: [0, -10, 0, -14, -4, -18, 0],
          scale: [1, 1.08, 1.14, 1.1, 1.18, 1.06, 1],
          rotate: [0, dir * 8, dir * 12, -dir * 5, dir * 14, -dir * 6, 0],
          opacity: 1,
          transition: { duration: 0.86, ease: 'easeInOut' },
        });
      }
      return;
    }

    if (pose === 'ultimate') {
      void controls.start({
        x: ['0%', pct(-12), pct(95), pct(40), '0%'],
        y: 0,
        scale: [1, 1.15, 1.24, 1.08, 1],
        rotate: [0, -dir * 5, dir * 6, 0, 0],
        opacity: 1,
        transition: { duration: 0.72, ease: 'easeOut' },
      });
      return;
    }

    if (pose === 'hit') {
      if (defenderReaction === 'air_launch') {
        void controls.start({
          x: [0, -dir * 12, -dir * 24, -dir * 34, -dir * 20, 0],
          y: [0, -12, -64, -72, -18, 0],
          rotate: [0, -dir * 8, -dir * 22, -dir * 30, -dir * 12, 0],
          scale: 1,
          opacity: 1,
          transition: { duration: 0.72, delay: 0.12, ease: 'easeOut' },
        });
      } else if (defenderReaction === 'heavy_slam') {
        void controls.start({
          x: [0, -dir * 16, -dir * 36, -dir * 24, -dir * 10, 0],
          y: [0, 12, 20, -16, 4, 0],
          scaleY: [1, 0.88, 0.82, 1.05, 0.97, 1],
          rotate: [0, -dir * 8, -dir * 16, -dir * 8, 0, 0],
          opacity: 1,
          transition: { duration: 0.72, delay: 0.12, ease: 'easeOut' },
        });
      } else {
        void controls.start({
          x: [0, -dir * 16, -dir * 6, -dir * 22, -dir * 8, -dir * 30, 0],
          y: [0, -4, 2, -8, 0, -12, 0],
          rotate: [0, -dir * 6, -dir * 3, -dir * 10, -dir * 4, -dir * 14, 0],
          scale: 1,
          opacity: 1,
          transition: { duration: 0.7, delay: 0.12, ease: 'easeOut' },
        });
      }
      return;
    }

    if (pose === 'stunned') {
      void controls.start({
        x: [-4, 4, -4, 4, 0],
        y: 0,
        rotate: [-3, 3, -3, 3, 0],
        scale: 1,
        opacity: 0.85,
        transition: { duration: 0.45, repeat: Infinity, ease: 'easeInOut' },
      });
      return;
    }

    if (pose === 'ko') {
      void controls.start({
        x: -dir * 36,
        y: 30,
        rotate: -dir * 72,
        scale: 1,
        opacity: 0.65,
        transition: { duration: 0.55, ease: 'easeOut' },
      });
      return;
    }

    if (pose === 'victory') {
      void controls.start({
        x: 0,
        y: [0, -16, 0],
        rotate: 0,
        scale: [1, 1.06, 1],
        opacity: 1,
        transition: { duration: 0.9, repeat: Infinity, ease: 'easeInOut' },
      });
      return;
    }

    // Idle breathing
    void controls.start({
      x: 0,
      y: [0, -6, 0],
      rotate: 0,
      scale: [1, 1.015, 1],
      scaleY: 1,
      opacity: 1,
      transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
    });
  }, [pose, actionKey, skillMotion, defenderReaction, dir, controls]);

  return (
    <div
      className={`relative select-none flex items-end justify-center ${sizeClass} ${
        pose === 'attack' || pose === 'ultimate' ? 'z-20' : 'z-10'
      }`}
    >
      {/* Ground Contact Shadow + Phase 2/3 Conqueror's Haki Aura Ring */}
      <div
        className="absolute bottom-1 w-4/5 h-6 rounded-full blur-md opacity-85 pointer-events-none transition-all duration-300"
        style={{
          background:
            pose === 'ultimate' || pose === 'attack'
              ? `radial-gradient(ellipse, ${preset.glowHex}, rgba(239,68,68,0.55) 55%, transparent 75%)`
              : battlePhase >= 2
                ? `radial-gradient(ellipse, rgba(239,68,68,0.85), ${preset.glowHex}88 50%, transparent 75%)`
                : 'radial-gradient(ellipse, rgba(0,0,0,0.88), transparent 72%)',
        }}
      />

      {/* Phase 2/3 Rising Haki Flame Halo Behind Fighter */}
      {battlePhase >= 2 && pose !== 'ko' && (
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.94, 1.08, 0.96], opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: battlePhase === 3 ? 0.55 : 0.9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-2 rounded-full blur-2xl"
          style={{
            background:
              battlePhase === 3
                ? `radial-gradient(circle, rgba(239,68,68,0.55), rgba(250,204,21,0.35) 50%, transparent 75%)`
                : `radial-gradient(circle, ${preset.glowHex}55, rgba(239,68,68,0.35) 55%, transparent 75%)`,
          }}
        />
      )}

      {/* Speed Afterimage Ghost Trail during Cross-Stage Dash Attacks */}
      <AnimatePresence>
        {pose === 'attack' && (
          <motion.img
            key={`ghost-${actionKey}`}
            src={preset.attackSpriteSrc}
            alt=""
            aria-hidden="true"
            initial={{ x: '0%', opacity: 0.6, scale: 1 }}
            animate={{ x: [`${dir * 30}%`, `${dir * 95}%`, `${dir * 115}%`], opacity: [0.55, 0.25, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.48, ease: 'easeOut' }}
            className={`pointer-events-none absolute inset-0 w-full h-full object-contain blur-[1px] ${
              side === 'right' ? '-scale-x-100' : ''
            }`}
          />
        )}
      </AnimatePresence>

      {/* Permanently Mounted Multi-Pose Fighter Sprites (0ms Idle <-> Attack swap, never key-remounted!) */}
      <motion.div
        animate={controls}
        className="relative w-full h-full flex items-end justify-center"
      >
        <img
          src={preset.spriteSrc}
          alt={preset.name}
          draggable={false}
          className={`w-full h-full object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.85)] transition-opacity duration-75 ${
            side === 'right' ? '-scale-x-100' : ''
          } ${isActionPose && hasDistinctAttackPose ? 'opacity-0' : 'opacity-100'}`}
        />
        {hasDistinctAttackPose && (
          <img
            src={preset.attackSpriteSrc}
            alt=""
            aria-hidden="true"
            draggable={false}
            className={`pointer-events-none absolute inset-0 w-full h-full object-contain drop-shadow-[0_12px_20px_rgba(239,68,68,0.6)] transition-opacity duration-75 ${
              side === 'right' ? '-scale-x-100' : ''
            } ${isActionPose ? 'opacity-100 scale-110' : 'opacity-0'}`}
          />
        )}

        {/* GPU-safe Red Impact Hit-Flash Ring (replaces WebKit-buggy CSS filter keyframes) */}
        <AnimatePresence>
          {pose === 'hit' && (
            <motion.div
              key={`hitflash-${actionKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.75, 0.15, 0.85, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="pointer-events-none absolute inset-4 rounded-full bg-rose-500/50 blur-xl mix-blend-screen"
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Stunned Arcade Ring */}
      {pose === 'stunned' && (
        <div className="absolute -top-2 inset-x-0 flex justify-center pointer-events-none">
          <span className="px-2.5 py-0.5 rounded-full bg-rose-600/95 border border-rose-300 text-[11px] font-black tracking-wider text-white shadow-lg animate-pulse">
            💫 STUNNED!
          </span>
        </div>
      )}
    </div>
  );
}
