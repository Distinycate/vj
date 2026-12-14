'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BATTLE_CONSTANTS,
  getFighterPreset,
  type BattleAttackEvent,
} from '@/lib/battle/battleTypes';
import { playUltimateCutsceneSfx } from '@/lib/battle/battleAudio';

interface UltimateCutsceneProps {
  attack: BattleAttackEvent;
  soundOn?: boolean;
  onComplete?: () => void;
}

/**
 * Full-screen 5-second Cinema Video Ultimate Cutscene!
 * Plays each fighter's bespoke 5-second 720p MP4 video (with baked-in stereo soundtrack),
 * wrapped in 2.35:1 cinema letterbox bars, animated technique title slam, and impact callout.
 * Automatically falls back to Web Audio + animated artwork if a browser blocks video playback.
 */
export default function UltimateCutscene({
  attack,
  soundOn = true,
  onComplete,
}: UltimateCutsceneProps) {
  const preset = getFighterPreset(attack.fighterId);
  const isRight = attack.attackerSide === 'right';
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoFailed) return;

    vid.currentTime = 0;
    vid.muted = !soundOn;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser autoplay policy blocked unmuted video -> retry muted + play Web Audio SFX
        vid.muted = true;
        vid.play().catch(() => setVideoFailed(true));
        if (soundOn) {
          playUltimateCutsceneSfx(attack.fighterId);
        }
      });
    }
  }, [attack.id, attack.fighterId, soundOn, videoFailed]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 pointer-events-none bg-black flex flex-col justify-between overflow-hidden"
    >
      {/* Top Cinema Letterbox Bar */}
      <motion.div
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="h-12 sm:h-16 bg-black z-30 border-b-2 border-amber-400/80 flex items-center justify-between px-4 sm:px-6"
      >
        <span className="text-xs sm:text-sm font-black tracking-[0.25em] text-amber-300 uppercase truncate">
          ⚡ SUPER ART VIDEO • {attack.playerName}
        </span>
        <span className="text-xs font-mono font-black text-rose-400 tracking-widest shrink-0">
          SUPER FREEZE
        </span>
      </motion.div>

      {/* Center 16:9 Widescreen 5-Second Video Stage */}
      <div className="relative flex-1 w-full overflow-hidden bg-black flex items-center justify-center">
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={preset.ultimateVideoSrc}
            poster={preset.ultimateArtSrc}
            autoPlay
            playsInline
            muted={!soundOn}
            preload="auto"
            onEnded={() => onComplete?.()}
            onError={() => {
              setVideoFailed(true);
              if (soundOn) playUltimateCutsceneSfx(attack.fighterId);
            }}
            className="w-full h-full object-cover"
          />
        ) : (
          <motion.img
            src={preset.ultimateArtSrc}
            alt={preset.energyName}
            initial={{ scale: 1.35 }}
            animate={{ scale: [1.35, 1.06, 1.18] }}
            transition={{ duration: BATTLE_CONSTANTS.ULTIMATE_CUTSCENE_MS / 1000, ease: 'easeOut' }}
            className="w-full h-full object-cover"
          />
        )}

        {/* Subtle Edge Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at center, transparent 45%, ${preset.accentHex}44 88%, #000000b3 100%)`,
          }}
        />

        {/* Animated Technique Title Slam (appears during charge & climax) */}
        <motion.div
          initial={{ x: isRight ? 260 : -260, opacity: 0, skewX: -12 }}
          animate={{ x: 0, opacity: [0, 1, 1, 0], skewX: -12 }}
          transition={{ duration: 3.6, times: [0, 0.1, 0.85, 1], delay: 0.3 }}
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

        {/* Final Impact Callout Slam synced with climax explosion */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: [0.4, 1.25, 1.05], opacity: [0, 1, 1] }}
          transition={{ duration: 0.4, delay: 3.6, ease: 'easeOut' }}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 text-center px-4"
        >
          <div
            className="inline-block px-6 py-3 rounded-2xl bg-black/70 border-2 border-amber-300 backdrop-blur-xs shadow-[0_0_50px_rgba(250,204,21,0.75)]"
          >
            <div className="text-xs sm:text-sm font-black tracking-[0.25em] text-amber-200 uppercase">
              {attack.isKo ? '🏆 FINAL K.O. BLOW!' : '⚡ ULTIMATE IMPACT!'}
            </div>
            <div className="text-4xl sm:text-6xl font-black italic text-amber-300 drop-shadow-[0_4px_0_#000]">
              -{attack.damage} HP!
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Cinema Letterbox Bar with 5.0-second Progress Strip */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="h-12 sm:h-16 bg-black z-30 border-t-2 border-amber-400/80 flex flex-col justify-center px-6 gap-1.5"
      >
        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{
              duration: BATTLE_CONSTANTS.ULTIMATE_CUTSCENE_MS / 1000,
              ease: 'linear',
            }}
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${preset.accentHex}, #facc15, #f97316)`,
            }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] font-black text-slate-300">
          <span>🎬 ULTIMATE CUTSCENE</span>
          <span className="text-amber-300">{preset.energyName}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
