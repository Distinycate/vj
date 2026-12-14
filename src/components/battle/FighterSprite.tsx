'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { getFighterPreset, type BattleSide, type FighterId } from '@/lib/battle/battleTypes';
import type { DefenderReactionKind, SkillMotionKind } from '@/lib/battle/battleSkills';

export type FighterPose = 'idle' | 'attack' | 'ultimate' | 'hit' | 'stunned' | 'ko' | 'victory';

interface FighterSpriteProps {
  fighterId: FighterId;
  side: BattleSide;
  pose: FighterPose;
  /** Unique key per attack event so consecutive hits always replay full dash-in choreography */
  actionKey?: string;
  skillMotion?: SkillMotionKind;
  defenderReaction?: DefenderReactionKind;
  sizeClass?: string;
}

export function FighterSprite({
  fighterId,
  side,
  pose,
  actionKey = 'idle',
  skillMotion = 'dash_flurry',
  defenderReaction = 'multi_jolt',
  sizeClass = 'w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64',
}: FighterSpriteProps) {
  const preset = getFighterPreset(fighterId);
  const dir = side === 'left' ? 1 : -1;
  const pct = (val: number) => `${dir * val}%`;

  const animateByPose = (() => {
    switch (pose) {
      case 'attack': {
        // True cross-stage close-combat dash choreography!
        if (skillMotion === 'spin_rush') {
          // Spinning Hurricane Kick / Valkyrie Spiral Drill dashing right across the opponent!
          return {
            x: ['0%', pct(110), pct(195), pct(225), pct(190), '0%'],
            y: [0, -28, -32, -26, -14, 0],
            rotate: [0, dir * 180, dir * 540, dir * 720, dir * 720, dir * 720],
            scale: [1, 1.12, 1.16, 1.18, 1.08, 1],
          };
        }
        if (skillMotion === 'rising_uppercut') {
          // Dash right up to opponent -> crouch -> SKYROCKETING RISING DRAGON UPPERCUT -> backflip return!
          return {
            x: ['0%', pct(185), pct(195), pct(210), pct(200), '0%'],
            y: [0, 14, -18, -118, -82, 0],
            rotate: [0, dir * 10, dir * 6, -dir * 12, -dir * 4, 0],
            scale: [1, 0.94, 1.12, 1.24, 1.14, 1],
          };
        }
        if (skillMotion === 'flying_dive') {
          // High parabolic leap across the dojo -> meteor knee/cleave slam right onto opponent -> bounce back!
          return {
            x: ['0%', pct(95), pct(185), pct(215), pct(175), '0%'],
            y: [0, -115, -55, 8, -22, 0],
            rotate: [0, dir * 14, dir * 24, dir * 8, -dir * 8, 0],
            scale: [1, 1.1, 1.18, 1.22, 1.06, 1],
          };
        }
        if (skillMotion === 'shadow_blitz') {
          // Vanish -> teleport behind opponent -> rapid multi-angle blitz strikes -> blink back!
          return {
            x: ['0%', pct(60), pct(255), pct(175), pct(235), pct(185), '0%'],
            y: [0, -10, -24, 0, -34, -8, 0],
            opacity: [1, 0.15, 0.95, 0.25, 1, 0.35, 1],
            scale: [1, 0.9, 1.16, 1.08, 1.2, 1.1, 1],
            rotate: [0, dir * 12, -dir * 16, dir * 14, -dir * 10, dir * 6, 0],
          };
        }
        // Default 'dash_flurry': Dash across stage into opponent's face -> rapid 3-4 hit close flurry -> hop back!
        return {
          x: ['0%', pct(185), pct(215), pct(190), pct(225), pct(195), '0%'],
          y: [0, -12, 0, -18, -6, -24, 0],
          scale: [1, 1.08, 1.15, 1.1, 1.2, 1.06, 1],
          rotate: [0, dir * 10, dir * 14, -dir * 6, dir * 16, -dir * 8, 0],
        };
      }
      case 'ultimate':
        return {
          x: ['0%', pct(-15), pct(140), pct(60), '0%'],
          scale: [1, 1.18, 1.3, 1.1, 1],
          rotate: [0, -dir * 6, dir * 8, 0, 0],
        };
      case 'hit': {
        // Synchronized multi-hit defender reaction!
        if (defenderReaction === 'air_launch') {
          // Knocked straight up into the air by Rising Uppercut, then tumbles down!
          return {
            x: [0, -dir * 14, -dir * 28, -dir * 42, -dir * 26, 0],
            y: [0, -14, -95, -110, -25, 0],
            rotate: [0, -dir * 10, -dir * 28, -dir * 38, -dir * 16, 0],
            filter: [
              'brightness(1)',
              'brightness(2.3) drop-shadow(0 0 18px #ef4444)',
              'brightness(1.2)',
              'brightness(2.5) drop-shadow(0 0 24px #facc15)',
              'brightness(1)',
              'brightness(1)',
            ],
          };
        }
        if (defenderReaction === 'heavy_slam') {
          // Crushed downward on diving slam -> bounces up -> recovers!
          return {
            x: [0, -dir * 18, -dir * 44, -dir * 32, -dir * 12, 0],
            y: [0, 14, 24, -22, 6, 0],
            scaleY: [1, 0.85, 0.78, 1.06, 0.96, 1],
            rotate: [0, -dir * 8, -dir * 18, -dir * 10, 0, 0],
            filter: [
              'brightness(1)',
              'brightness(2.2) drop-shadow(0 0 16px #f97316)',
              'brightness(2.6) drop-shadow(0 0 26px #ef4444)',
              'brightness(1.2)',
              'brightness(1)',
              'brightness(1)',
            ],
          };
        }
        // 'multi_jolt': Rapid 4-beat shudder matching 3-5 hit combo flurry!
        return {
          x: [0, -dir * 18, -dir * 8, -dir * 26, -dir * 10, -dir * 38, 0],
          y: [0, -4, 2, -10, 0, -16, 0],
          rotate: [0, -dir * 7, -dir * 3, -dir * 11, -dir * 4, -dir * 16, 0],
          filter: [
            'brightness(1)',
            'brightness(2.2) drop-shadow(0 0 16px #ef4444)',
            'brightness(1.1)',
            'brightness(2.3) drop-shadow(0 0 18px #facc15)',
            'brightness(1.1)',
            'brightness(2.6) drop-shadow(0 0 24px #ef4444)',
            'brightness(1)',
          ],
        };
      }
      case 'stunned':
        return {
          x: [-4, 4, -4, 4, 0],
          rotate: [-3, 3, -3, 3, 0],
          filter: 'saturate(0.55) brightness(0.85)',
        };
      case 'ko':
        return {
          x: -dir * 48,
          y: 36,
          rotate: -dir * 78,
          opacity: 0.65,
          filter: 'grayscale(0.75) brightness(0.75)',
        };
      case 'victory':
        return {
          y: [0, -18, 0],
          scale: [1, 1.07, 1],
        };
      case 'idle':
      default:
        return {
          y: [0, -6, 0],
          scale: [1, 1.015, 1],
        };
    }
  })();

  const transitionByPose =
    pose === 'idle' || pose === 'victory'
      ? { duration: pose === 'victory' ? 0.9 : 1.8, repeat: Infinity, ease: 'easeInOut' as const }
      : pose === 'stunned'
      ? { duration: 0.45, repeat: Infinity, ease: 'easeInOut' as const }
      : pose === 'attack'
      ? { duration: 0.88, ease: 'easeInOut' as const }
      : pose === 'hit'
      ? { duration: 0.72, delay: 0.14, ease: 'easeOut' as const }
      : pose === 'ultimate'
      ? { duration: 0.72, ease: 'easeOut' as const }
      : pose === 'ko'
      ? { duration: 0.55, ease: 'easeOut' as const }
      : { duration: 0.36, ease: 'easeOut' as const };

  return (
    <div
      className={`relative select-none flex items-end justify-center ${sizeClass} ${
        pose === 'attack' || pose === 'ultimate' ? 'z-20' : 'z-10'
      }`}
    >
      {/* Ground Contact Shadow */}
      <div
        className="absolute bottom-1 w-3/4 h-5 rounded-full blur-md opacity-75 pointer-events-none"
        style={{
          background:
            pose === 'ultimate' || pose === 'attack'
              ? `radial-gradient(ellipse, ${preset.glowHex}, transparent 70%)`
              : 'radial-gradient(ellipse, rgba(0,0,0,0.85), transparent 70%)',
        }}
      />

      {/* Speed Afterimage Ghost Trail during Cross-Stage Dash Attacks */}
      <AnimatePresence>
        {pose === 'attack' && (
          <motion.img
            key={`ghost-${actionKey}`}
            src={preset.spriteSrc}
            alt=""
            aria-hidden="true"
            initial={{ x: '0%', opacity: 0.65, scale: 1 }}
            animate={{ x: [pct(40), pct(145), pct(175)], opacity: [0.55, 0.25, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className={`pointer-events-none absolute inset-0 w-full h-full object-contain blur-[1px] ${
              side === 'right' ? '-scale-x-100' : ''
            }`}
            style={{
              filter: `drop-shadow(0 0 18px ${preset.glowHex}) brightness(1.6) saturate(2)`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Fighter Sprite (keyed on actionKey during attack/hit so back-to-back combos always replay!) */}
      <motion.div
        key={pose === 'attack' || pose === 'hit' ? `${pose}-${actionKey}` : pose}
        animate={animateByPose}
        transition={transitionByPose}
        className="relative w-full h-full flex items-end justify-center will-change-transform"
      >
        <img
          src={preset.spriteSrc}
          alt={preset.name}
          draggable={false}
          className={`w-full h-full object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.75)] ${
            side === 'right' ? '-scale-x-100' : ''
          }`}
        />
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
