'use client';

import { motion } from 'framer-motion';
import { getFighterPreset, type BattleAttackEvent } from '@/lib/battle/battleTypes';

interface UltimateCutsceneProps {
  attack: BattleAttackEvent;
}

/**
 * Video-style 1.9-second Anime Super Art / Ultimate Cutscene!
 * Uses bespoke 16:9 anime Ultimate artwork with cinema letterboxing,
 * Ken-Burns camera zoom/pan, streaming radial speed-lines, signature
 * energy beam finisher, and a whiteout impact freeze-frame.
 */
export default function UltimateCutscene({ attack }: UltimateCutsceneProps) {
  const preset = getFighterPreset(attack.fighterId);
  const isRight = attack.attackerSide === 'right';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      className="fixed inset-0 z-50 pointer-events-none bg-black/95 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Cinema Letterbox Bar slamming in */}
      <motion.div
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="h-12 sm:h-16 bg-black z-30 border-b-2 border-amber-400/80 flex items-center justify-between px-6"
      >
        <span className="text-xs sm:text-sm font-black tracking-[0.3em] text-amber-300 uppercase">
          ⚡ SUPER ART ACTIVATED • {attack.playerName}
        </span>
        <span className="text-xs font-mono font-black text-rose-400 tracking-widest">
          3X ULTIMATE DAMAGE
        </span>
      </motion.div>

      {/* Center 16:9 Widescreen Animated Cutscene Viewport */}
      <div className="relative flex-1 w-full overflow-hidden flex items-center justify-center">
        {/* Bespoke 16:9 Anime Super Art with Dynamic Camera Zoom + Pan */}
        <motion.img
          src={preset.ultimateArtSrc}
          alt={preset.energyName}
          initial={{
            scale: 1.38,
            x: isRight ? 70 : -70,
            filter: 'brightness(1.6) contrast(1.25)',
          }}
          animate={{
            scale: [1.38, 1.08, 1.18],
            x: [isRight ? 70 : -70, 0, isRight ? -24 : 24],
            filter: ['brightness(1.6) contrast(1.25)', 'brightness(1.08) contrast(1.12)', 'brightness(1.25) contrast(1.2)'],
          }}
          transition={{ duration: 1.35, ease: 'easeOut' }}
          className={`w-full h-full object-cover ${!isRight ? '-scale-x-100' : ''}`}
        />

        {/* Animated Diagonal Anime Speed-Lines Overlay */}
        <motion.div
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 0.45, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 opacity-30 mix-blend-screen"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-18deg, rgba(255,255,255,0.7) 0 2px, transparent 2px 18px)',
            backgroundSize: '200% 200%',
          }}
        />

        {/* Fighter Theme Vignette Glow */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at center, transparent 35%, ${preset.accentHex}66 85%, #000000cc 100%)`,
          }}
        />

        {/* Dramatic Technique Title Slam */}
        <motion.div
          initial={{ x: isRight ? 260 : -260, opacity: 0, skewX: -12 }}
          animate={{ x: 0, opacity: 1, skewX: -12 }}
          transition={{ duration: 0.28, delay: 0.12, ease: 'easeOut' }}
          className={`absolute bottom-8 sm:bottom-12 ${
            isRight ? 'right-6 sm:right-14 text-right' : 'left-6 sm:left-14 text-left'
          } z-20 max-w-3xl`}
        >
          <div
            className="inline-block px-4 py-1 rounded-md text-xs sm:text-sm font-black tracking-[0.2em] text-slate-950 mb-2 shadow-xl"
            style={{ backgroundColor: '#facc15' }}
          >
            {preset.name.toUpperCase()} • {preset.ultimateSubtitleTh}
          </div>
          <div
            className="text-4xl sm:text-6xl lg:text-7xl font-black italic tracking-tight text-white leading-none"
            style={{
              textShadow: `0 6px 0 #000, 0 0 35px ${preset.glowHex}`,
            }}
          >
            {preset.energyName}
          </div>
        </motion.div>

        {/* Full-Width Finisher Beam Blast Sweep at 1.05s */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: [0, 1.15, 1.2], opacity: [0, 1, 0] }}
          transition={{ duration: 0.52, delay: 1.0, ease: 'easeIn' }}
          className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-36 sm:h-48 z-20 ${
            isRight ? 'origin-right' : 'origin-left'
          }`}
          style={{
            background: `linear-gradient(to bottom, transparent, ${preset.glowHex}, #ffffff 50%, ${preset.glowHex}, transparent)`,
            boxShadow: `0 0 80px ${preset.accentHex}`,
          }}
        />

        {/* Whiteout Impact Freeze-Frame Flash at 1.12s */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.95, 0] }}
          transition={{ duration: 0.42, delay: 1.12 }}
          className="absolute inset-0 bg-white z-30"
        />
      </div>

      {/* Bottom Cinema Letterbox Bar with Damage Impact Callout */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="h-12 sm:h-16 bg-black z-30 border-t-2 border-amber-400/80 flex items-center justify-center px-6"
      >
        <motion.span
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.5, 1.35, 1.1], opacity: 1 }}
          transition={{ duration: 0.35, delay: 1.05 }}
          className="text-xl sm:text-3xl font-black italic text-amber-300 tracking-wider drop-shadow-[0_0_20px_#facc15]"
        >
          💥 ULTIMATE IMPACT -{attack.damage} HP!
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
