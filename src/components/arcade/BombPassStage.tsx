'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Bomb, Crown, Flame, RotateCcw, Send, Skull, Trophy, Users } from 'lucide-react';
import { getFighterPreset } from '@/lib/battle/battleTypes';
import type { BombPassSnapshot } from '@/lib/arcade/arcadeTypes';

interface BombPassStageProps {
  snap: BombPassSnapshot;
  boomFlashName: string | null;
  isLoadingRematch: boolean;
  onForcePass: () => void;
  onRematch: () => void;
  onBackToLobby: () => void;
}

export default function BombPassStage({
  snap,
  boomFlashName,
  isLoadingRematch,
  onForcePass,
  onRematch,
  onBackToLobby,
}: BombPassStageProps) {
  const holder = snap.players.find((p) => p.playerId === snap.holderPlayerId) ?? null;
  const holderPreset = holder ? getFighterPreset(holder.fighterId) : null;
  const winner = snap.players.find((p) => p.playerId === snap.winnerPlayerId) ?? null;
  const winnerPreset = winner ? getFighterPreset(winner.fighterId) : null;

  const fusePct =
    snap.bombDurationMs > 0
      ? Math.max(0, Math.min(100, (snap.bombRemainingMs / snap.bombDurationMs) * 100))
      : 0;
  const isCritical = snap.status === 'playing' && snap.bombRemainingMs <= 3000;
  const isWarn = snap.status === 'playing' && snap.bombRemainingMs <= 5500 && !isCritical;

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#120907] select-none">
      {/* Subtle fiery radial glow */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
          isCritical
            ? 'bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.38),rgba(15,6,5,0.96)_70%)] animate-pulse'
            : 'bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.22),rgba(12,7,6,0.96)_70%)]'
        }`}
      />

      {/* Top Info Strip */}
      <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-8 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400 text-orange-200 text-xs font-black tracking-wider">
            💣 ROUND {snap.roundNumber}
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-emerald-300 text-xs font-black flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            เหลือรอด {snap.aliveCount} / {snap.totalCount} คน
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-amber-300 text-xs font-mono font-bold">
            ชนวน {(snap.bombDurationMs / 1000).toFixed(1)}s
          </span>
        </div>

        {snap.status === 'playing' && (
          <button
            type="button"
            onClick={onForcePass}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-lg cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>⚡ โยนระเบิดต่อ (Force Pass)</span>
          </button>
        )}
      </div>

      {/* Live Event Banner (Flashes Gold on Critical Throw!) */}
      <div className="relative z-20 max-w-4xl w-full mx-auto px-4 py-1 text-center">
        <div
          className={`inline-block px-4 py-1.5 rounded-full text-sm font-black shadow transition-all ${
            snap.lastThrowWasCritical
              ? 'bg-amber-400 text-slate-950 border-2 border-white animate-bounce shadow-[0_0_25px_rgba(250,204,21,0.7)]'
              : 'bg-slate-900/90 border border-orange-400/40 text-amber-200'
          }`}
        >
          {snap.lastEventText}
        </div>
      </div>

      {/* Center Bomb Holder Spotlight */}
      <div className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-3 flex flex-col items-center justify-center gap-5">
        {snap.status === 'playing' && holder && holderPreset && (
          <div
            className={`w-full max-w-3xl rounded-3xl border-2 p-5 sm:p-6 shadow-2xl transition-colors ${
              isCritical
                ? 'bg-rose-950/90 border-rose-400 shadow-[0_0_50px_rgba(244,63,94,0.45)]'
                : isWarn
                ? 'bg-orange-950/85 border-orange-400 shadow-[0_0_35px_rgba(249,115,22,0.35)]'
                : 'bg-slate-900/90 border-amber-400/60'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
              {/* Holder Character */}
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-950/90 border-2 border-orange-400/70 p-2 shrink-0">
                  <img
                    src={holderPreset.spriteSrc}
                    alt={holderPreset.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[11px] font-black tracking-wider mb-1 animate-bounce">
                    <Flame className="w-3.5 h-3.5" /> กำลังถือระเบิด!
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-white leading-tight">
                    {holder.name}
                  </div>
                  <div className="text-xs font-bold text-slate-300 mt-0.5">
                    โยนสำเร็จแล้ว {holder.passesMade} ครั้ง • ตอบถูก {holder.correctCount}/{holder.totalAnswered}
                  </div>
                </div>
              </div>

              {/* Giant Pulsing Bomb Countdown */}
              <motion.div
                animate={{
                  scale: isCritical ? [1, 1.14, 0.96, 1.12, 1] : [1, 1.06, 1],
                }}
                transition={{
                  duration: isCritical ? 0.35 : 0.85,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center shrink-0 shadow-2xl ${
                  isCritical
                    ? 'bg-rose-600/40 border-rose-300 text-white'
                    : isWarn
                    ? 'bg-orange-500/30 border-orange-300 text-amber-100'
                    : 'bg-slate-950 border-amber-400 text-amber-300'
                }`}
              >
                <span className="text-4xl leading-none">💣</span>
                <span className="text-3xl font-mono font-black mt-1">
                  {(snap.bombRemainingMs / 1000).toFixed(1)}s
                </span>
              </motion.div>
            </div>

            {/* Fuse Bar */}
            <div className="mt-4 h-4 rounded-full bg-slate-950 border border-white/15 overflow-hidden">
              <div
                className={`h-full transition-all duration-100 ${
                  isCritical
                    ? 'bg-gradient-to-r from-red-600 to-rose-400'
                    : isWarn
                    ? 'bg-gradient-to-r from-orange-600 to-amber-400'
                    : 'bg-gradient-to-r from-amber-500 to-yellow-300'
                }`}
                style={{ width: `${fusePct}%` }}
              />
            </div>

            {/* Active Question on Projector (answers hidden; choices shown on holder's phone) */}
            {snap.activeQuestion && (
              <div className="mt-4 rounded-2xl bg-slate-950/90 border border-slate-800 px-4 py-3 text-center">
                <div className="text-[11px] font-bold text-slate-400">
                  {snap.activeQuestion.promptLabel}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-amber-300 mt-0.5">
                  {snap.activeQuestion.prompt}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Classroom Alive & Eliminated Grid */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5">
          {snap.players.map((p) => {
            const preset = getFighterPreset(p.fighterId);
            const isHolding = p.playerId === snap.holderPlayerId && snap.status === 'playing';
            return (
              <div
                key={p.playerId}
                className={`rounded-2xl p-2.5 border transition-all flex items-center gap-2 ${
                  isHolding
                    ? 'bg-rose-600/30 border-rose-400 ring-2 ring-rose-400 scale-[1.04] shadow-lg shadow-rose-500/30'
                    : p.alive
                    ? 'bg-slate-900/90 border-emerald-500/35'
                    : 'bg-slate-950/60 border-slate-800/70 opacity-45 grayscale'
                }`}
              >
                <div className="relative w-10 h-10 shrink-0">
                  <img
                    src={preset.spriteSrc}
                    alt={preset.name}
                    className="w-full h-full object-contain"
                  />
                  {isHolding && (
                    <span className="absolute -top-1.5 -right-1.5 text-base animate-bounce">
                      💣
                    </span>
                  )}
                  {!p.alive && (
                    <span className="absolute -top-1 -right-1 text-sm">💀</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-black text-white truncate">{p.name}</div>
                  <div className="text-[10px] font-bold text-slate-400 truncate">
                    {isHolding
                      ? '🔥 ถือระเบิด!'
                      : p.alive
                      ? `โยน ${p.passesMade} ครั้ง`
                      : `ตกรอบ #${p.eliminatedOrder ?? '-'}`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* BOOM Flash Overlay */}
      <AnimatePresence>
        {boomFlashName && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center bg-rose-600/35 backdrop-blur-[2px]"
          >
            <div className="px-8 py-5 rounded-3xl bg-slate-950/95 border-4 border-rose-400 text-center shadow-2xl">
              <div className="text-6xl mb-1">💥</div>
              <div className="text-4xl sm:text-5xl font-black italic text-rose-400">BOOM!</div>
              <div className="text-xl font-black text-white mt-1">
                {boomFlashName} ระเบิดตกรอบ!
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Last Survivor Champion Modal */}
      {snap.status === 'finished' && (
        <div className="absolute inset-0 z-40 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="max-w-2xl w-full rounded-3xl bg-slate-900 border-2 border-amber-400/70 p-6 sm:p-8 space-y-6 shadow-2xl my-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/20 border border-amber-300 text-amber-300 text-xs font-black tracking-widest">
              <Trophy className="w-4 h-4" /> LAST SURVIVOR • BOMB PASS CHAMPION
            </div>

            {winner && winnerPreset ? (
              <div className="space-y-2">
                <div className="w-28 h-28 mx-auto rounded-3xl bg-amber-400/15 border-2 border-amber-300 p-2">
                  <img
                    src={winnerPreset.spriteSrc}
                    alt={winnerPreset.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-center gap-2 text-amber-300 font-black">
                  <Crown className="w-6 h-6" />
                  <h2 className="text-3xl sm:text-5xl italic text-white">{winner.name}</h2>
                </div>
                <p className="text-sm font-bold text-emerald-300">
                  โยนระเบิดรอด {winner.passesMade} ครั้ง • ตอบถูก {winner.correctCount}/{winner.totalAnswered} ({winner.accuracyPercent}%)
                </p>
              </div>
            ) : (
              <h2 className="text-3xl font-black text-white">จบการแข่งขัน Bomb Pass!</h2>
            )}

            <div className="max-h-48 overflow-y-auto rounded-2xl bg-slate-950 border border-slate-800 divide-y divide-slate-800 text-left">
              {snap.players.map((p, idx) => (
                <div
                  key={p.playerId}
                  className="px-4 py-2 flex items-center justify-between text-xs font-bold"
                >
                  <span className="text-slate-200 flex items-center gap-2">
                    <span className="font-mono text-amber-300">#{idx + 1}</span>
                    {p.alive ? <Bomb className="w-3.5 h-3.5 text-emerald-400" /> : <Skull className="w-3.5 h-3.5 text-slate-500" />}
                    <span>{p.name}</span>
                  </span>
                  <span className="font-mono text-slate-400">
                    โยน {p.passesMade} • ถูก {p.correctCount}/{p.totalAnswered} ({p.accuracyPercent}%)
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={isLoadingRematch}
                onClick={onRematch}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-400 hover:brightness-110 text-slate-950 font-black text-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isLoadingRematch ? 'กำลังโหลดโจทย์...' : '💣 เล่นรอบใหม่ (Rematch)'}</span>
              </button>
              <button
                type="button"
                onClick={onBackToLobby}
                className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm cursor-pointer"
              >
                กลับหน้า Lobby
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
