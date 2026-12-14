'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { getFighterPreset, type BattleSide, type FighterId } from '@/lib/battle/battleTypes';

export type FighterPose = 'idle' | 'attack' | 'ultimate' | 'hit' | 'stunned' | 'ko' | 'victory';

interface FighterSpriteProps {
  fighterId: FighterId;
  side: BattleSide;
  pose: FighterPose;
  sizeClass?: string;
}

export function FighterSprite({
  fighterId,
  side,
  pose,
  sizeClass = 'w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64',
}: FighterSpriteProps) {
  const preset = getFighterPreset(fighterId);
  const dir = side === 'left' ? 1 : -1;

  const animateByPose = (() => {
    switch (pose) {
      case 'attack':
        // Distinct attack choreography per fighter!
        if (preset.attackStyle === 'flame_rush') {
          // Deep Muay Thai rush + leaping uppercut
          return {
            x: [0, dir * 135, dir * 70, 0],
            y: [0, -34, -12, 0],
            scale: [1, 1.18, 1.06, 1],
            rotate: [0, dir * 10, dir * 4, 0],
          };
        }
        if (preset.attackStyle === 'thunder_blink') {
          // Shadow-teleport blink vanish -> dash strike -> reappear
          return {
            x: [0, dir * 40, dir * 145, 0],
            opacity: [1, 0.2, 1, 1],
            scale: [1, 0.92, 1.16, 1],
            rotate: [0, -dir * 6, dir * 8, 0],
          };
        }
        if (preset.attackStyle === 'crescent_blade') {
          // Sweeping lunging blade wave slash
          return {
            x: [0, -dir * 16, dir * 108, 0],
            y: [0, -16, -6, 0],
            scale: [1, 1.05, 1.15, 1],
            rotate: [0, -dir * 8, dir * 12, 0],
          };
        }
        // 'hadouken': crisp martial arts brace + palm thrust recoil
        return {
          x: [0, -dir * 18, dir * 72, dir * 24, 0],
          scale: [1, 0.96, 1.14, 1.04, 1],
          rotate: [0, -dir * 5, dir * 6, 0],
        };
      case 'ultimate':
        return {
          x: [0, -dir * 20, dir * 135, dir * 40, 0],
          scale: [1, 1.18, 1.28, 1.08, 1],
          rotate: [0, -dir * 4, dir * 7, 0],
        };
      case 'hit':
        return {
          x: [0, -dir * 38, -dir * 14, -dir * 26, 0],
          rotate: [0, -dir * 10, -dir * 4, 0],
          filter: [
            'brightness(1)',
            'brightness(2.2) saturate(2) drop-shadow(0 0 18px #ef4444)',
            'brightness(1)',
          ],
        };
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
      : pose === 'ultimate'
      ? { duration: 0.68, ease: 'easeOut' as const }
      : pose === 'ko'
      ? { duration: 0.55, ease: 'easeOut' as const }
      : { duration: 0.36, ease: 'easeOut' as const };

  return (
    <div className={`relative select-none flex items-end justify-center ${sizeClass}`}>
      {/* Ground Contact Shadow */}
      <div
        className="absolute bottom-1 w-3/4 h-5 rounded-full blur-md opacity-75 pointer-events-none"
        style={{
          background:
            pose === 'ultimate'
              ? `radial-gradient(ellipse, ${preset.glowHex}, transparent 70%)`
              : 'radial-gradient(ellipse, rgba(0,0,0,0.85), transparent 70%)',
        }}
      />

      {/* Ultimate Golden Energy Aura Behind Fighter */}
      <AnimatePresence>
        {(pose === 'ultimate' || pose === 'attack') && (
          <motion.div
            key={`aura-${pose}`}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: pose === 'ultimate' ? 0.95 : 0.55, scale: pose === 'ultimate' ? 1.35 : 1.08 }}
            exit={{ opacity: 0, scale: 1.4 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 rounded-full blur-2xl pointer-events-none"
            style={{
              background:
                pose === 'ultimate'
                  ? `radial-gradient(circle, #facc15 0%, ${preset.accentHex} 50%, transparent 72%)`
                  : `radial-gradient(circle, ${preset.glowHex} 0%, transparent 65%)`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Fighter Sprite (mirrored horizontally when standing on right side) */}
      <motion.div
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

interface UltimateCutInProps {
  fighterId: FighterId;
  playerName: string;
  side: BattleSide;
}

export function UltimateCutInBanner({ fighterId, playerName, side }: UltimateCutInProps) {
  const preset = getFighterPreset(fighterId);
  return (
    <motion.div
      initial={{ opacity: 0, scaleY: 0.2 }}
      animate={{ opacity: 1, scaleY: 1 }}
      exit={{ opacity: 0, scaleY: 0.1 }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-40 overflow-hidden border-y-4 border-amber-300 shadow-[0_0_50px_rgba(250,204,21,0.75)]"
      style={{
        background: `linear-gradient(110deg, #090b16 0%, ${preset.accentHex} 45%, #f97316 80%, #facc15 100%)`,
      }}
    >
      <div className="relative h-24 sm:h-28 max-w-5xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Speed lines overlay */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-15deg, rgba(255,255,255,0.6) 0 2px, transparent 2px 14px)',
          }}
        />
        <div className={`relative z-10 flex items-center gap-4 ${side === 'right' ? 'ml-auto flex-row-reverse text-right' : ''}`}>
          <div className="w-24 h-24 sm:w-28 sm:h-28 overflow-hidden rounded-2xl border-2 border-amber-200 bg-slate-950/70 shrink-0">
            <img
              src={preset.spriteSrc}
              alt={preset.name}
              className={`w-full h-full object-cover object-top scale-150 translate-y-4 ${
                side === 'right' ? '-scale-x-150' : ''
              }`}
            />
          </div>
          <div>
            <div className="text-xs sm:text-sm font-black tracking-[0.22em] text-amber-200 drop-shadow">
              ⚡ SUPER COMBO • {playerName.toUpperCase()}
            </div>
            <div className="text-2xl sm:text-4xl font-black italic tracking-tight text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.85)]">
              {preset.energyName}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
