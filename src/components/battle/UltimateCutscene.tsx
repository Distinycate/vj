'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import {
  BATTLE_CONSTANTS,
  FIGHTER_ROSTER,
  getFighterPreset,
  type BattleAttackEvent,
} from '@/lib/battle/battleTypes';
import { playUltimateCutsceneSfx } from '@/lib/battle/battleAudio';

export interface UltimateCutsceneHandle {
  /** Call synchronously inside a teacher click handler ("FIGHT!") to unlock unmuted video audio on Safari/Chrome */
  unlockVideoAudio: () => void;
}

interface UltimateCutsceneProps {
  attack: BattleAttackEvent | null;
  soundOn?: boolean;
  onComplete?: () => void;
}

/**
 * Persistent Full-Screen Cinema Video Ultimate Cutscene Player.
 * Keeps a single <video> element mounted so browser user-gesture audio unlock
 * (from clicking "FIGHT!") persists when Ultimates trigger via Realtime WebSocket events.
 */
const UltimateCutscene = forwardRef<UltimateCutsceneHandle, UltimateCutsceneProps>(
  function UltimateCutscene({ attack, soundOn = true, onComplete }, ref) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const soundOnRef = useRef<boolean>(soundOn);
    const [videoFailed, setVideoFailed] = useState(false);
    const [needsManualUnmute, setNeedsManualUnmute] = useState(false);

    const isVisible = Boolean(attack?.isUltimate);
    const preset = attack ? getFighterPreset(attack.fighterId) : FIGHTER_ROSTER[0];
    const isRight = attack?.attackerSide === 'right';

    useImperativeHandle(ref, () => ({
      unlockVideoAudio() {
        const vid = videoRef.current;
        if (!vid) return;
        try {
          if (!vid.src) {
            vid.src = FIGHTER_ROSTER[0].ultimateVideoSrc;
          }
          vid.muted = false;
          vid.volume = 1;
          const p = vid.play();
          if (p && typeof p.then === 'function') {
            p.then(() => {
              vid.pause();
              vid.currentTime = 0;
            }).catch(() => {
              // Ignore if blocked during silent pre-warm
            });
          }
        } catch {
          // Ignore unlock errors
        }
      },
    }));

    // Keep volume/mute synced if teacher toggles sound mid-cutscene (without restarting playback!)
    useEffect(() => {
      soundOnRef.current = soundOn;
      const vid = videoRef.current;
      if (!vid) return;
      vid.muted = !soundOn;
      vid.volume = 1;
      if (soundOn) setNeedsManualUnmute(false);
    }, [soundOn]);

    // Trigger playback cleanly whenever a new Ultimate attack starts
    useEffect(() => {
      const vid = videoRef.current;
      if (!vid) return;

      if (!attack || !attack.isUltimate) {
        vid.pause();
        return;
      }

      let cancelled = false;
      setVideoFailed(false);
      setNeedsManualUnmute(false);

      const targetSrc = getFighterPreset(attack.fighterId).ultimateVideoSrc;
      const absoluteTarget =
        typeof window !== 'undefined' ? new URL(targetSrc, window.location.origin).href : targetSrc;

      if (vid.src !== absoluteTarget) {
        vid.src = targetSrc;
        vid.load();
      }

      vid.currentTime = 0;
      const isSoundActive = soundOnRef.current;
      vid.muted = !isSoundActive;
      vid.volume = 1;

      const startPlayback = () => {
        if (cancelled) return;
        const p = vid.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err: unknown) => {
            if (cancelled) return;
            const errName = (err as { name?: string })?.name || '';
            // Never mute on AbortError (e.g. fast source switch) — wait for canplay instead
            if (errName === 'AbortError') return;
            if (errName === 'NotAllowedError') {
              // Browser strictly blocked unmuted autoplay -> play muted + show unmute button + Web Audio fallback
              vid.muted = true;
              setNeedsManualUnmute(true);
              vid.play().catch(() => setVideoFailed(true));
              if (soundOnRef.current) {
                playUltimateCutsceneSfx(attack.fighterId);
              }
              return;
            }
            setVideoFailed(true);
            if (soundOnRef.current) playUltimateCutsceneSfx(attack.fighterId);
          });
        }
      };

      if (vid.readyState >= 2) {
        startPlayback();
      } else {
        const onCanPlay = () => {
          vid.removeEventListener('canplay', onCanPlay);
          startPlayback();
        };
        vid.addEventListener('canplay', onCanPlay);
        startPlayback();
        return () => {
          cancelled = true;
          vid.removeEventListener('canplay', onCanPlay);
        };
      }

      return () => {
        cancelled = true;
      };
    }, [attack]);

    const handleManualUnmute = () => {
      const vid = videoRef.current;
      if (!vid) return;
      vid.muted = false;
      vid.volume = 1;
      setNeedsManualUnmute(false);
      vid.play().catch(() => {});
    };

    return (
      <div
        className={`fixed inset-0 z-50 bg-black flex flex-col justify-between overflow-hidden transition-opacity duration-150 ${
          isVisible
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none -z-10'
        }`}
        aria-hidden={!isVisible}
      >
        {/* Top Cinema Letterbox Bar */}
        <div className="h-12 sm:h-16 bg-black z-30 border-b-2 border-amber-400/80 flex items-center justify-between px-4 sm:px-6">
          <span className="text-xs sm:text-sm font-black tracking-[0.25em] text-amber-300 uppercase truncate">
            ⚡ SUPER ART VIDEO • {attack?.playerName || ''}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            {needsManualUnmute && soundOn && (
              <button
                type="button"
                onClick={handleManualUnmute}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer animate-pulse"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>กดเปิดเสียงวิดีโอ</span>
              </button>
            )}
            <span className="text-xs font-mono font-black text-rose-400 tracking-widest">
              SUPER FREEZE
            </span>
          </div>
        </div>

        {/* Center 16:9 Widescreen Video Stage (always mounted so audio unlock persists!) */}
        <div className="relative flex-1 w-full overflow-hidden bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            poster={preset.ultimateArtSrc}
            playsInline
            preload="auto"
            onEnded={() => {
              if (isVisible) onComplete?.();
            }}
            onError={() => {
              if (isVisible && attack) {
                setVideoFailed(true);
                if (soundOn) playUltimateCutsceneSfx(attack.fighterId);
              }
            }}
            className={`w-full h-full object-cover ${videoFailed ? 'hidden' : ''}`}
          />

          {videoFailed && isVisible && (
            <motion.img
              src={preset.ultimateArtSrc}
              alt={preset.energyName}
              initial={{ scale: 1.35 }}
              animate={{ scale: [1.35, 1.06, 1.18] }}
              transition={{
                duration: BATTLE_CONSTANTS.ULTIMATE_CUTSCENE_MS / 1000,
                ease: 'easeOut',
              }}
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

          <AnimatePresence>
            {isVisible && attack && (
              <div key={attack.id} className="pointer-events-none absolute inset-0">
                {/* Animated Technique Title Slam */}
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
                  <div className="inline-block px-6 py-3 rounded-2xl bg-black/70 border-2 border-amber-300 backdrop-blur-xs shadow-[0_0_50px_rgba(250,204,21,0.75)]">
                    <div className="text-xs sm:text-sm font-black tracking-[0.25em] text-amber-200 uppercase">
                      {attack.isKo ? '🏆 FINAL K.O. BLOW!' : '⚡ ULTIMATE IMPACT!'}
                    </div>
                    <div className="text-4xl sm:text-6xl font-black italic text-amber-300 drop-shadow-[0_4px_0_#000]">
                      -{attack.damage} HP!
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Cinema Letterbox Bar with Progress Strip */}
        <div className="h-12 sm:h-16 bg-black z-30 border-t-2 border-amber-400/80 flex flex-col justify-center px-6 gap-1.5">
          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            {isVisible && attack && (
              <motion.div
                key={`bar-${attack.id}`}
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
            )}
          </div>
          <div className="flex items-center justify-between text-[11px] font-black text-slate-300">
            <span>🎬 ULTIMATE CUTSCENE</span>
            <span className="text-amber-300">{preset.energyName}</span>
          </div>
        </div>
      </div>
    );
  },
);

export default UltimateCutscene;
