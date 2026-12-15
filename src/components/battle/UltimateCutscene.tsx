'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import {
  BATTLE_CONSTANTS,
  FIGHTER_ROSTER,
  getFighterPreset,
  type BattleAttackEvent,
  type FighterId,
} from '@/lib/battle/battleTypes';
import { playUltimateCutsceneSfx } from '@/lib/battle/battleAudio';

export interface UltimateCutsceneHandle {
  /** Call synchronously inside a teacher click handler ("FIGHT!") to unlock unmuted audio on all 4 preloaded <video> elements */
  unlockVideoAudio: () => void;
}

interface UltimateCutsceneProps {
  attack: BattleAttackEvent | null;
  soundOn?: boolean;
  onComplete?: () => void;
}

/**
 * Persistent Full-Screen Cinema Video Ultimate Cutscene Player.
 * Pre-mounts all 4 fighter <video> elements with `preload="auto"` and absolute positioning
 * so every Ultimate starts at frame 0 with 0ms buffering delay and full stereo audio.
 */
const UltimateCutscene = forwardRef<UltimateCutsceneHandle, UltimateCutsceneProps>(
  function UltimateCutscene({ attack, soundOn = true, onComplete }, ref) {
    const videoRefs = useRef<Partial<Record<FighterId, HTMLVideoElement | null>>>({});
    const soundOnRef = useRef<boolean>(soundOn);
    const [failedMap, setFailedMap] = useState<Partial<Record<FighterId, boolean>>>({});
    const [needsManualUnmute, setNeedsManualUnmute] = useState(false);

    const isVisible = Boolean(attack?.isUltimate);
    const activeFighterId: FighterId = attack?.fighterId ?? 'striker';
    const preset = getFighterPreset(activeFighterId);
    const isRight = attack?.attackerSide === 'right';
    const activeVideoFailed = Boolean(failedMap[activeFighterId]);

    useImperativeHandle(ref, () => ({
      unlockVideoAudio() {
        for (const f of FIGHTER_ROSTER) {
          const vid = videoRefs.current[f.id];
          if (!vid) continue;
          try {
            vid.muted = false;
            vid.volume = 1;
            const p = vid.play();
            if (p && typeof p.then === 'function') {
              p.then(() => {
                vid.pause();
                vid.currentTime = 0;
              }).catch(() => {
                // Ignore silent pre-warm failures
              });
            }
          } catch {
            // Ignore unlock errors
          }
        }
      },
    }));

    // Keep volume/mute synced if teacher toggles sound mid-cutscene (without restarting playback!)
    useEffect(() => {
      soundOnRef.current = soundOn;
      for (const f of FIGHTER_ROSTER) {
        const vid = videoRefs.current[f.id];
        if (!vid) continue;
        vid.muted = !soundOn;
        vid.volume = 1;
      }
      if (soundOn) setNeedsManualUnmute(false);
    }, [soundOn]);

    // Trigger playback cleanly whenever a new Ultimate attack starts
    useEffect(() => {
      // Pause all videos first
      for (const f of FIGHTER_ROSTER) {
        const v = videoRefs.current[f.id];
        if (v && (!attack || !attack.isUltimate || f.id !== attack.fighterId)) {
          v.pause();
          v.currentTime = 0;
        }
      }

      if (!attack || !attack.isUltimate) return;

      const vid = videoRefs.current[attack.fighterId];
      if (!vid) return;

      let cancelled = false;
      setNeedsManualUnmute(false);
      setFailedMap((prev) => ({ ...prev, [attack.fighterId]: false }));

      try {
        vid.currentTime = 0;
      } catch {
        // Ignore if metadata not yet loaded
      }
      vid.muted = !soundOnRef.current;
      vid.volume = 1;

      const startPlayback = () => {
        if (cancelled) return;
        const p = vid.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err: unknown) => {
            if (cancelled) return;
            const errName = (err as { name?: string })?.name || '';
            if (errName === 'AbortError') return;
            if (errName === 'NotAllowedError') {
              vid.muted = true;
              setNeedsManualUnmute(true);
              vid.play().catch(() => {
                setFailedMap((prev) => ({ ...prev, [attack.fighterId]: true }));
              });
              if (soundOnRef.current) {
                playUltimateCutsceneSfx(attack.fighterId);
              }
              return;
            }
            setFailedMap((prev) => ({ ...prev, [attack.fighterId]: true }));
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
        vid.load();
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
      const vid = videoRefs.current[activeFighterId];
      if (!vid) return;
      vid.muted = false;
      vid.volume = 1;
      setNeedsManualUnmute(false);
      vid.play().catch(() => {});
    };

    return (
      <div
        className={`fixed inset-0 bg-black flex flex-col justify-between overflow-hidden transition-opacity duration-150 ${
          isVisible
            ? 'z-50 opacity-100 visible pointer-events-auto'
            : '-z-10 opacity-0 invisible pointer-events-none'
        }`}
        aria-hidden={!isVisible}
      >
        {/* Top Cinema Letterbox Bar */}
        <div className="h-12 sm:h-16 bg-black z-30 border-b-2 border-amber-400/80 flex items-center justify-between px-4 sm:px-6 shrink-0">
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

        {/* Center 16:9 Widescreen Video Stage (min-h-0 + absolute inset-0 prevents 0px collapse!) */}
        <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-black">
          {/* Anime Poster Backdrop underneath so there is NEVER a black screen even during buffering */}
          {isVisible && (
            <img
              src={preset.ultimateArtSrc}
              alt={preset.energyName}
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
          )}

          {/* All 4 Preloaded Fighter Videos mounted permanently with absolute inset-0 */}
          {FIGHTER_ROSTER.map((f) => {
            const isActiveVideo = isVisible && activeFighterId === f.id && !failedMap[f.id];
            return (
              <video
                key={f.id}
                ref={(el) => {
                  videoRefs.current[f.id] = el;
                }}
                src={f.ultimateVideoSrc}
                poster={f.ultimateArtSrc}
                playsInline
                preload="auto"
                onEnded={() => {
                  if (isVisible && activeFighterId === f.id) {
                    onComplete?.();
                  }
                }}
                onError={() => {
                  setFailedMap((prev) => ({ ...prev, [f.id]: true }));
                  if (isVisible && activeFighterId === f.id && soundOnRef.current) {
                    playUltimateCutsceneSfx(f.id);
                  }
                }}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-100 ${
                  isActiveVideo ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
                }`}
              />
            );
          })}

          {activeVideoFailed && isVisible && (
            <motion.img
              src={preset.ultimateArtSrc}
              alt={preset.energyName}
              initial={{ scale: 1.3 }}
              animate={{ scale: [1.3, 1.06, 1.16] }}
              transition={{
                duration: BATTLE_CONSTANTS.ULTIMATE_CUTSCENE_MS / 1000,
                ease: 'easeOut',
              }}
              className="absolute inset-0 z-10 w-full h-full object-cover"
            />
          )}

          {/* Subtle Edge Vignette */}
          <div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, transparent 45%, ${preset.accentHex}44 88%, #000000b3 100%)`,
            }}
          />

          <AnimatePresence>
            {isVisible && attack && (
              <div key={attack.id} className="pointer-events-none absolute inset-0 z-20">
                {/* Animated Technique Title Slam */}
                <motion.div
                  initial={{ x: isRight ? 260 : -260, opacity: 0, skewX: -12 }}
                  animate={{ x: 0, opacity: [0, 1, 1, 0], skewX: -12 }}
                  transition={{ duration: 3.6, times: [0, 0.1, 0.85, 1], delay: 0.3 }}
                  className={`absolute bottom-8 sm:bottom-12 ${
                    isRight ? 'right-6 sm:right-14 text-right' : 'left-6 sm:left-14 text-left'
                  } max-w-3xl`}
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
                    className={`inline-block px-6 py-3 rounded-2xl border-2 backdrop-blur-xs ${
                      attack.isCritical
                        ? 'bg-gradient-to-r from-amber-500/90 via-orange-500/90 to-rose-600/90 border-white shadow-[0_0_70px_rgba(250,204,21,0.95)]'
                        : 'bg-black/70 border-amber-300 shadow-[0_0_50px_rgba(250,204,21,0.75)]'
                    }`}
                  >
                    {attack.isCritical && (
                      <div className="inline-block px-3 py-0.5 mb-1 rounded-full bg-white text-slate-950 text-xs sm:text-sm font-black tracking-widest animate-bounce">
                        💥 SUPER CRITICAL!! 1.8x DAMAGE!
                      </div>
                    )}
                    <div className="text-xs sm:text-sm font-black tracking-[0.25em] text-amber-100 uppercase">
                      {attack.isKo
                        ? '🏆 FINAL K.O. BLOW!'
                        : attack.isCritical
                        ? '⚡ CRITICAL ULTIMATE IMPACT!'
                        : '⚡ ULTIMATE IMPACT!'}
                    </div>
                    <div className="text-4xl sm:text-6xl font-black italic text-white drop-shadow-[0_4px_0_#000]">
                      -{attack.damage} HP!
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Cinema Letterbox Bar with Progress Strip */}
        <div className="h-12 sm:h-16 bg-black z-30 border-t-2 border-amber-400/80 flex flex-col justify-center px-6 gap-1.5 shrink-0">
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
