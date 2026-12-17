'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { getFighterPreset, type BattleSide, type FighterId } from '@/lib/battle/battleTypes';
import type { BattlePhaseLevel } from './AnimeBattleVfxCanvas';

export interface ActiveEyeCutIn {
  id: string;
  fighterId: FighterId;
  playerName: string;
  moveName: string;
  moveNameTh: string;
  side: BattleSide;
  isCritical?: boolean;
}

export interface ActiveVsClash {
  id: string;
  leftFighterId: FighterId;
  rightFighterId: FighterId;
  leftName: string;
  rightName: string;
}

interface AnimeImpactOverlayProps {
  /** Trigger key for 120ms One Piece Black-and-White Manga Impact Frame */
  impactFrameKey: string | null;
  /** Active diagonal anime eye cut-in strip */
  eyeCutIn: ActiveEyeCutIn | null;
  /** Active match-start VS Clash splash */
  vsClash: ActiveVsClash | null;
  /** Active Phase 2 / Phase 3 awakening banner */
  phaseBanner: BattlePhaseLevel | null;
  /** Dramatic Finish K.O. flash banner */
  dramaticKoWinner: string | null;
}

export default function AnimeImpactOverlay({
  impactFrameKey,
  eyeCutIn,
  vsClash,
  phaseBanner,
  dramaticKoWinner,
}: AnimeImpactOverlayProps) {
  const cutInPreset = eyeCutIn ? getFighterPreset(eyeCutIn.fighterId) : null;
  const leftVsPreset = vsClash ? getFighterPreset(vsClash.leftFighterId) : null;
  const rightVsPreset = vsClash ? getFighterPreset(vsClash.rightFighterId) : null;

  return (
    <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
      {/* ═══ 1. ONE PIECE BLACK & WHITE MANGA IMPACT FRAME (130ms) ═══ */}
      <AnimatePresence>
        {impactFrameKey && (
          <motion.div
            key={impactFrameKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.96, 0.85, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, times: [0, 0.2, 0.65, 1] }}
            className="absolute inset-0 z-50"
            style={{
              background:
                'repeating-conic-gradient(from 0deg at 50% 50%, #000000 0deg 6deg, #ffffff 6deg 12deg)',
              mixBlendMode: 'difference',
            }}
          />
        )}
      </AnimatePresence>

      {/* ═══ 2. ANIME DIAGONAL EYE CUT-IN STRIP (Persona / One Piece Style) ═══ */}
      <AnimatePresence>
        {eyeCutIn && cutInPreset && (
          <motion.div
            key={eyeCutIn.id}
            initial={{
              x: eyeCutIn.side === 'left' ? '-110%' : '110%',
              opacity: 0,
            }}
            animate={{
              x: ['0%', '0%', eyeCutIn.side === 'left' ? '15%' : '-15%'],
              opacity: [0, 1, 1, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, times: [0, 0.14, 0.82, 1], ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-[24%] h-24 sm:h-32 z-40 flex items-center"
          >
            <div
              className="relative w-full h-full border-y-4 border-amber-300 shadow-[0_0_50px_rgba(239,68,68,0.85)] overflow-hidden bg-black"
              style={{
                clipPath:
                  eyeCutIn.side === 'left'
                    ? 'polygon(0 12%, 100% 0%, 96% 88%, 0 100%)'
                    : 'polygon(4% 0%, 100% 12%, 100% 100%, 0 88%)',
              }}
            >
              <img
                src={cutInPreset.cutInSrc}
                alt={cutInPreset.name}
                className={`absolute inset-0 w-full h-full object-cover object-center ${
                  eyeCutIn.side === 'right' ? '-scale-x-100' : ''
                }`}
              />
              {/* Crimson-Gold Haki gradient glaze for instant text contrast */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    eyeCutIn.side === 'left'
                      ? `linear-gradient(90deg, rgba(0,0,0,0.82) 0%, ${cutInPreset.accentHex}33 45%, rgba(0,0,0,0.2) 100%)`
                      : `linear-gradient(270deg, rgba(0,0,0,0.82) 0%, ${cutInPreset.accentHex}33 45%, rgba(0,0,0,0.2) 100%)`,
                }}
              />
              <div
                className={`relative z-10 h-full px-6 sm:px-12 flex flex-col justify-center ${
                  eyeCutIn.side === 'right' ? 'items-end text-right' : 'items-start text-left'
                }`}
              >
                <span className="inline-block px-2.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-black tracking-widest uppercase shadow">
                  {eyeCutIn.isCritical ? '⚡ CONQUEROR HAKI CRITICAL!' : '⚔️ ANIME STRIKE!'} •{' '}
                  {eyeCutIn.playerName}
                </span>
                <p
                  className="text-xl sm:text-4xl font-black italic text-white tracking-tight mt-0.5"
                  style={{ textShadow: '0 4px 0 #000, 0 0 24px rgba(239,68,68,0.95)' }}
                >
                  {eyeCutIn.moveName}
                </p>
                <p className="text-xs sm:text-sm font-bold text-amber-200 drop-shadow-[0_2px_0_#000]">
                  {eyeCutIn.moveNameTh}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ 3. BATTLE PHASE TRANSITION BANNER (PHASE 2 HAKI / PHASE 3 CLIMAX) ═══ */}
      <AnimatePresence>
        {phaseBanner && phaseBanner >= 2 && (
          <motion.div
            key={`phase-banner-${phaseBanner}`}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: [1.35, 1, 1.02], opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.1, times: [0, 0.14, 0.82, 1] }}
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/45"
          >
            <div
              className={`w-full py-5 px-6 text-center border-y-4 shadow-2xl ${
                phaseBanner === 3
                  ? 'bg-gradient-to-r from-black via-rose-950/95 to-black border-amber-300'
                  : 'bg-gradient-to-r from-black via-red-950/95 to-black border-red-500'
              }`}
            >
              <p className="text-xs sm:text-sm font-black tracking-[0.35em] text-amber-300 uppercase">
                {phaseBanner === 3
                  ? '🔥 PHASE 3 • FINAL CLIMAX!!'
                  : '⚡ PHASE 2 • HAKI AWAKENING!!'}
              </p>
              <p
                className="text-3xl sm:text-5xl font-black italic text-white mt-1"
                style={{
                  textShadow:
                    phaseBanner === 3
                      ? '0 5px 0 #000, 0 0 36px #facc15'
                      : '0 5px 0 #000, 0 0 36px #ef4444',
                }}
              >
                {phaseBanner === 3 ? 'เดือดสุดขีด! ปิดฉากศึกตัดสิน!' : 'ปลุกพลังฮาคิ! สายฟ้าคำราม!'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ 4. MATCH-START VS CLASH SPLASH SCREEN ═══ */}
      <AnimatePresence>
        {vsClash && leftVsPreset && rightVsPreset && (
          <motion.div
            key={vsClash.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.85, times: [0, 0.1, 0.84, 1] }}
            className="absolute inset-0 z-50 bg-black/85 flex items-center justify-center overflow-hidden"
          >
            {/* Left Diagonal Cut-In Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-0 w-[56%] overflow-hidden border-r-4 border-amber-300"
              style={{ clipPath: 'polygon(0 0, 100% 0, 82% 100%, 0 100%)' }}
            >
              <img
                src={leftVsPreset.cutInSrc}
                alt={leftVsPreset.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              <div className="absolute bottom-5 left-6">
                <p className="text-xs font-black tracking-widest text-sky-300 uppercase">TEAM LEFT</p>
                <p className="text-2xl sm:text-4xl font-black italic text-white drop-shadow-[0_4px_0_#000]">
                  {vsClash.leftName}
                </p>
              </div>
            </motion.div>

            {/* Right Diagonal Cut-In Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 w-[56%] overflow-hidden border-l-4 border-amber-300"
              style={{ clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0 100%)' }}
            >
              <img
                src={rightVsPreset.cutInSrc}
                alt={rightVsPreset.name}
                className="w-full h-full object-cover -scale-x-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              <div className="absolute bottom-5 right-6 text-right">
                <p className="text-xs font-black tracking-widest text-rose-300 uppercase">TEAM RIGHT</p>
                <p className="text-2xl sm:text-4xl font-black italic text-white drop-shadow-[0_4px_0_#000]">
                  {vsClash.rightName}
                </p>
              </div>
            </motion.div>

            {/* Center VS + FIGHT! Stamp */}
            <motion.div
              initial={{ scale: 2.6, opacity: 0, rotate: -14 }}
              animate={{ scale: [2.4, 0.92, 1.06], opacity: 1, rotate: -6 }}
              transition={{ duration: 0.42, delay: 0.25 }}
              className="relative z-20 text-center"
            >
              <div
                className="text-6xl sm:text-8xl font-black italic text-amber-300 tracking-tighter"
                style={{ textShadow: '0 8px 0 #000, 0 0 50px #ef4444' }}
              >
                VS
              </div>
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.85, duration: 0.25 }}
                className="mt-2 inline-block px-5 py-1 rounded-xl bg-red-600 border-2 border-amber-300 text-white text-lg sm:text-2xl font-black italic tracking-widest shadow-2xl"
              >
                FIGHT!!
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ 5. DRAMATIC K.O. FINISH BANNER ═══ */}
      <AnimatePresence>
        {dramaticKoWinner && (
          <motion.div
            key={`ko-${dramaticKoWinner}`}
            initial={{ scale: 2.2, opacity: 0 }}
            animate={{ scale: [2, 0.95, 1.05], opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/55"
          >
            <div className="w-full py-6 bg-gradient-to-r from-black via-red-900/95 to-black border-y-4 border-amber-300 text-center shadow-[0_0_80px_rgba(239,68,68,0.95)]">
              <p className="text-sm font-black tracking-[0.4em] text-amber-300 uppercase">
                ⚡ DRAMATIC FINISH ⚡
              </p>
              <p
                className="text-6xl sm:text-8xl font-black italic text-white leading-none my-1"
                style={{ textShadow: '0 8px 0 #000, 0 0 45px #facc15' }}
              >
                K.O.!!
              </p>
              <p className="text-base sm:text-xl font-black text-amber-200">
                🏆 {dramaticKoWinner} ปิดฉากศึกอย่างดุดัน!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
