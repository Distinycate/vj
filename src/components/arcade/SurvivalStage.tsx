'use client';

import { ArrowRight, CheckCircle2, Crown, Heart, RotateCcw, Skull, Sparkles, Timer, Trophy, Users, Zap } from 'lucide-react';
import { getFighterPreset } from '@/lib/battle/battleTypes';
import type { SurvivalSnapshot } from '@/lib/arcade/arcadeTypes';

const CHOICE_META = [
  { label: 'A', shape: '▲', cls: 'border-rose-400/80 bg-rose-900/65 text-white', badge: 'bg-rose-600 text-white' },
  { label: 'B', shape: '◆', cls: 'border-sky-400/80 bg-sky-900/65 text-white', badge: 'bg-sky-600 text-white' },
  { label: 'C', shape: '●', cls: 'border-amber-300/80 bg-amber-900/60 text-white', badge: 'bg-amber-400 text-slate-950' },
  { label: 'D', shape: '■', cls: 'border-emerald-400/80 bg-emerald-900/65 text-white', badge: 'bg-emerald-600 text-white' },
] as const;

interface SurvivalStageProps {
  snap: SurvivalSnapshot;
  autoAdvance: boolean;
  isLoadingRematch: boolean;
  onToggleAutoAdvance: () => void;
  onRevealNow: () => void;
  onNextRound: () => void;
  onRematch: () => void;
  onBackToLobby: () => void;
}

export default function SurvivalStage({
  snap,
  autoAdvance,
  isLoadingRematch,
  onToggleAutoAdvance,
  onRevealNow,
  onNextRound,
  onRematch,
  onBackToLobby,
}: SurvivalStageProps) {
  const isSuddenDeath = snap.roundNumber >= 7;
  const isReveal = snap.status === 'reveal';
  const isFinished = snap.status === 'finished';
  const timePct =
    snap.roundDurationMs > 0
      ? Math.max(0, Math.min(100, (snap.roundRemainingMs / snap.roundDurationMs) * 100))
      : 0;
  const isUrgent = snap.status === 'question' && snap.roundRemainingMs <= 3000;
  const champions = snap.players.filter((p) => snap.championPlayerIds.includes(p.playerId));

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden bg-[#06100f] select-none">
      {/* Subtle emerald/crimson atmosphere */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          isSuddenDeath
            ? 'bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.25),rgba(6,16,15,0.98)_70%)]'
            : 'bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.22),rgba(6,16,15,0.98)_70%)]'
        }`}
      />

      {/* Top HUD Bar */}
      <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-8 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-black tracking-wider border ${
              isSuddenDeath
                ? 'bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse'
                : 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
            }`}
          >
            {isSuddenDeath ? `⚡ SUDDEN DEATH • ROUND ${snap.roundNumber}` : `❤️ ROUND ${snap.roundNumber}`}
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-emerald-300 text-xs font-black flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            เหลือรอด {snap.aliveCount} / {snap.totalCount} คน
          </span>
          {snap.status === 'question' && (
            <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-sky-500/40 text-sky-300 text-xs font-black">
              ตอบแล้ว {snap.answeredCount} / {snap.aliveCount} คน
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleAutoAdvance}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
              autoAdvance
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            {autoAdvance ? '⚡ ไปข้อถัดไปอัตโนมัติ: เปิด' : 'ไปข้อถัดไปอัตโนมัติ: ปิด'}
          </button>

          {snap.status === 'question' && (
            <button
              type="button"
              onClick={onRevealNow}
              className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs cursor-pointer"
            >
              เฉลยทันที
            </button>
          )}
          {isReveal && (
            <button
              type="button"
              onClick={onNextRound}
              className="px-4 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer shadow-lg"
            >
              <span>ข้อถัดไป</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-2 flex flex-col justify-between gap-4">
        {/* Synced Question + Countdown Panel */}
        {snap.currentQuestion && (
          <div className="rounded-3xl bg-slate-900/90 border-2 border-slate-700/90 p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-emerald-300">
                  {snap.currentQuestion.promptLabel}
                </div>
                <h2 className="text-3xl sm:text-5xl font-black text-white mt-1 leading-tight">
                  {snap.currentQuestion.prompt}
                </h2>
              </div>

              <div
                className={`px-5 py-3 rounded-2xl border-2 font-mono text-3xl font-black flex items-center gap-2 shrink-0 ${
                  isReveal
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : isUrgent
                    ? 'bg-rose-600/30 border-rose-400 text-rose-200 animate-pulse'
                    : 'bg-slate-950 border-amber-400/70 text-amber-300'
                }`}
              >
                <Timer className="w-6 h-6" />
                <span>{isReveal ? 'เฉลย!' : `${(snap.roundRemainingMs / 1000).toFixed(1)}s`}</span>
              </div>
            </div>

            {/* Timer Bar */}
            {snap.status === 'question' && (
              <div className="h-3 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-100 ${
                    isUrgent
                      ? 'bg-gradient-to-r from-red-600 to-rose-400'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-300'
                  }`}
                  style={{ width: `${timePct}%` }}
                />
              </div>
            )}

            {/* 4 Choices Preview (highlights correct answer during Reveal!) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {snap.currentQuestion.choices.map((choice, idx) => {
                const meta = CHOICE_META[idx];
                const isCorrectChoice = isReveal && snap.lastRoundCorrectIndex === idx;
                const isDimmed = isReveal && snap.lastRoundCorrectIndex !== idx;
                return (
                  <div
                    key={`${snap.currentQuestion?.id}-${idx}`}
                    className={`rounded-2xl border-2 px-4 py-3 flex items-center gap-3 transition-all ${
                      isCorrectChoice
                        ? 'bg-emerald-500/25 border-emerald-300 ring-2 ring-emerald-400 scale-[1.01] text-white'
                        : isDimmed
                        ? 'bg-slate-950/60 border-slate-800 text-slate-500 opacity-45'
                        : meta.cls
                    }`}
                  >
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-black shrink-0 ${meta.badge}`}>
                      {meta.shape} {meta.label}
                    </span>
                    <span className="text-lg sm:text-xl font-black leading-snug break-words whitespace-normal flex-1">
                      {choice}
                    </span>
                    {isCorrectChoice && (
                      <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Critical Miracle Comeback Heart Revive Banner! */}
            {isReveal && snap.lastRoundMiracleNames.length > 0 && (
              <div className="rounded-2xl px-4 py-2.5 bg-amber-400 text-slate-950 border-2 border-white text-sm font-black flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(250,204,21,0.6)] animate-bounce">
                <Zap className="w-5 h-5" />
                <span>
                  💥 CRITICAL MIRACLE! ฟื้นคืน +1 ❤️ จากสตรีคสุดโหด:{' '}
                  {snap.lastRoundMiracleNames.join(', ')}!
                </span>
              </div>
            )}

            {/* Reveal Outcome Banner */}
            {isReveal && (
              <div
                className={`rounded-2xl px-4 py-3 border text-sm font-black flex flex-wrap items-center justify-between gap-2 ${
                  snap.lastRoundRevivedAll
                    ? 'bg-amber-400/20 border-amber-300 text-amber-200'
                    : snap.lastRoundEliminatedNames.length > 0
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                    : 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  {snap.lastRoundRevivedAll ? (
                    <>
                      <Zap className="w-5 h-5 text-amber-300" />
                      <span>
                        ⚡ SUDDEN DEATH REVIVE! ผู้เข้าชิงพลาดพร้อมกัน — ทุกคนฟื้น 1 หัวใจไปตัดสินรอบหน้า!
                      </span>
                    </>
                  ) : snap.lastRoundEliminatedNames.length > 0 ? (
                    <>
                      <Skull className="w-5 h-5 text-rose-300" />
                      <span>
                        ตกรอบในรอบนี้ ({snap.lastRoundEliminatedNames.length} คน):{' '}
                        {snap.lastRoundEliminatedNames.join(', ')}
                      </span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-emerald-300" />
                      <span>ยังไม่มีใครตกรอบในรอบนี้! เตรียมพร้อมรอบถัดไป!</span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onNextRound}
                  className="px-4 py-1.5 rounded-xl bg-white text-slate-950 font-black text-xs flex items-center gap-1 cursor-pointer"
                >
                  <span>เริ่มรอบที่ {snap.roundNumber + 1}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Survivors & Hearts Roster */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 pb-4">
          {snap.players.map((p) => {
            const preset = getFighterPreset(p.fighterId);
            return (
              <div
                key={p.playerId}
                className={`rounded-2xl p-2.5 border transition-all flex items-center gap-2 ${
                  p.alive
                    ? 'bg-slate-900/90 border-emerald-500/35'
                    : 'bg-slate-950/60 border-slate-800 opacity-40 grayscale'
                }`}
              >
                <img
                  src={preset.spriteSrc}
                  alt={preset.name}
                  className="w-9 h-9 object-contain shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-black text-white truncate">{p.name}</div>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {p.maxHearts <= 5 ? (
                      Array.from({ length: p.maxHearts }).map((_, i) => (
                        <Heart
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < p.hearts
                              ? 'text-rose-500 fill-rose-500'
                              : 'text-slate-700'
                          }`}
                        />
                      ))
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-black text-rose-400">
                        <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                        <span>
                          {p.hearts}/{p.maxHearts}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Champion Podium Overlay */}
      {isFinished && (
        <div className="absolute inset-0 z-40 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="max-w-2xl w-full rounded-3xl bg-slate-900 border-2 border-emerald-400/70 p-6 sm:p-8 space-y-6 shadow-2xl my-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-400/20 border border-emerald-300 text-emerald-300 text-xs font-black tracking-widest">
              <Trophy className="w-4 h-4" /> SURVIVAL KNOCKOUT CHAMPION
            </div>

            {champions.length > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  {champions.map((champ) => {
                    const preset = getFighterPreset(champ.fighterId);
                    return (
                      <div key={champ.playerId} className="space-y-1.5">
                        <div className="w-24 h-24 mx-auto rounded-3xl bg-emerald-400/15 border-2 border-emerald-300 p-2">
                          <img
                            src={preset.spriteSrc}
                            alt={preset.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex items-center justify-center gap-1.5 text-amber-300 font-black">
                          <Crown className="w-5 h-5" />
                          <span className="text-2xl sm:text-4xl italic text-white">
                            {champ.name}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-emerald-300">
                          เหลือ {champ.hearts} ❤️ • ตอบถูก {champ.correctCount}/{champ.totalAnswered} ({champ.accuracyPercent}%)
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <h2 className="text-3xl font-black text-white">จบการแข่งขัน Survival!</h2>
            )}

            <div className="max-h-48 overflow-y-auto rounded-2xl bg-slate-950 border border-slate-800 divide-y divide-slate-800 text-left">
              {snap.players.map((p, idx) => (
                <div
                  key={p.playerId}
                  className="px-4 py-2 flex items-center justify-between text-xs font-bold"
                >
                  <span className="text-slate-200 flex items-center gap-2">
                    <span className="font-mono text-emerald-300">#{idx + 1}</span>
                    <span>{p.name}</span>
                    <span className="text-[11px] text-slate-500">
                      {p.alive ? `(รอด ${p.hearts}❤️)` : `(ตกรอบ R${p.eliminatedAtRound ?? '-'})`}
                    </span>
                  </span>
                  <span className="font-mono text-slate-400">
                    ถูก {p.correctCount}/{p.totalAnswered} ({p.accuracyPercent}%)
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={isLoadingRematch}
                onClick={onRematch}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isLoadingRematch ? 'กำลังโหลดโจทย์...' : '❤️ เล่นรอบใหม่ (Rematch)'}</span>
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
