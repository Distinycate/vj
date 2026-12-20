'use client';

import Image from 'next/image';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Heart, Loader2, Lock, LogOut, Skull, Trophy, XCircle, Zap } from 'lucide-react';
import { getFighterPreset, type FighterId } from '@/lib/battle/battleTypes';
import type { SurvivalSnapshot } from '@/lib/arcade/arcadeTypes';
import { triggerHaptic } from '@/utils/soundEffects';

const CHOICE_STYLES = [
  { label: 'A', shape: '▲', cls: 'bg-rose-600 active:bg-rose-500 border-rose-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'B', shape: '◆', cls: 'bg-sky-600 active:bg-sky-500 border-sky-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'C', shape: '●', cls: 'bg-amber-400 active:bg-amber-300 border-amber-200 text-slate-950', badge: 'bg-slate-950/85 text-amber-300' },
  { label: 'D', shape: '■', cls: 'bg-emerald-600 active:bg-emerald-500 border-emerald-400 text-white', badge: 'bg-black/30 text-white' },
] as const;

interface SurvivalMobileProps {
  roomCode: string;
  playerId: string;
  name: string;
  fighterId: FighterId;
  snap: SurvivalSnapshot;
  localRemainingMs: number;
  onAnswer: (questionIndex: number, choiceIndex: number) => void;
  onLeave: () => void;
}

export default function SurvivalMobile({
  roomCode,
  playerId,
  name,
  fighterId,
  snap,
  localRemainingMs,
  onAnswer,
  onLeave,
}: SurvivalMobileProps) {
  const [lockedRound, setLockedRound] = useState<{
    questionIndex: number;
    choiceIndex: number;
  } | null>(null);
  const lastHapticRoundRef = useRef<number>(0);

  const preset = getFighterPreset(fighterId);
  const me = snap.players.find((p) => p.playerId === playerId);
  const question = snap.currentQuestion;

  // Reset locked selection whenever a new question starts
  useEffect(() => {
    if (snap.status === 'question' && question) {
      setLockedRound((prev) => (prev && prev.questionIndex === question.questionIndex ? prev : null));
    }
  }, [snap.status, question]);

  // Haptic feedback once per reveal
  useEffect(() => {
    if (snap.status !== 'reveal' || !me) return;
    if (lastHapticRoundRef.current === snap.roundNumber) return;
    lastHapticRoundRef.current = snap.roundNumber;
    const isRight =
      lockedRound !== null &&
      question !== null &&
      lockedRound.questionIndex === question.questionIndex &&
      lockedRound.choiceIndex === snap.lastRoundCorrectIndex;
    triggerHaptic(isRight ? 'success' : 'error');
  }, [snap.status, snap.roundNumber, snap.lastRoundCorrectIndex, lockedRound, me, question]);

  const handleTap = (choiceIdx: number) => {
    if (snap.status !== 'question' || !question || !me?.alive) return;
    if (lockedRound && lockedRound.questionIndex === question.questionIndex) return;
    setLockedRound({ questionIndex: question.questionIndex, choiceIndex: choiceIdx });
    triggerHaptic('light');
    onAnswer(question.questionIndex, choiceIdx);
  };

  // Waiting Lobby
  if (snap.status === 'lobby') {
    return (
      <div className="min-h-[100dvh] bg-[#06100f] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border-2 border-emerald-500/60 p-6 space-y-4 shadow-2xl">
          <div className="w-28 h-28 mx-auto rounded-2xl bg-slate-950 border border-slate-800 p-2">
            <Image src={preset.spriteSrc} alt={preset.name} width={96} height={96} priority className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-black">
              ❤️ SURVIVAL 3❤ • ROOM {roomCode}
            </span>
            <h1 className="text-2xl font-black mt-2">{name}</h1>
            <p className="text-xs text-slate-400">
              ผู้เข้าแข่งขัน {snap.totalCount} คน • คุณมี {snap.startingHearts} หัวใจ (ข้อละ {Math.round(snap.baseRoundDurationMs / 1000)} วินาที) ตอบผิดหรือหมดเวลาเสีย 1 ดวง!
            </p>
          </div>
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex items-center justify-center gap-2 text-sm font-bold text-emerald-300">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>รอคุณครูกดเริ่ม Survival...</span>
          </div>
          <button
            type="button"
            onClick={onLeave}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>ออกจากห้อง</span>
          </button>
        </div>
      </div>
    );
  }

  // Finished View
  if (snap.status === 'finished') {
    const isChampion = snap.championPlayerIds.includes(playerId);
    return (
      <div className="min-h-[100dvh] bg-[#06100f] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border-2 border-emerald-400/60 p-6 space-y-4 shadow-2xl">
          <div className="w-24 h-24 mx-auto rounded-2xl bg-slate-950 border border-slate-800 p-1">
            <Image src={preset.spriteSrc} alt={preset.name} width={88} height={88} className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-black mb-1">
              <Trophy className="w-3.5 h-3.5" /> ❤️ SURVIVAL • ROOM {roomCode}
            </div>
            <h1 className="text-3xl font-black italic text-amber-300">
              {isChampion ? '🏆 CHAMPION!' : '💀 จบการแข่งขัน!'}
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              {isChampion
                ? 'สุดยอด! คุณคือผู้รอดชีวิตคนสุดท้าย!'
                : me?.eliminatedAtRound
                ? `คุณรอดมาถึงรอบที่ ${me.eliminatedAtRound}`
                : 'ขอบคุณที่ร่วมสนุก!'}
            </p>
          </div>

          {me && (
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-2xl bg-slate-950 border border-rose-500/30 p-2.5">
                <div className="text-[10px] text-rose-300 font-bold">หัวใจเหลือ</div>
                <div className="text-xl font-black font-mono text-rose-400">{me.hearts}</div>
              </div>
              <div className="rounded-2xl bg-slate-950 border border-emerald-500/30 p-2.5">
                <div className="text-[10px] text-emerald-300 font-bold">ตอบถูก</div>
                <div className="text-xl font-black font-mono text-emerald-400">
                  {me.correctCount}/{me.totalAnswered}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950 border border-amber-500/30 p-2.5">
                <div className="text-[10px] text-amber-300 font-bold">แม่นยำ</div>
                <div className="text-xl font-black font-mono">{me.accuracyPercent}%</div>
              </div>
            </div>
          )}

          <div className="text-xs font-bold text-sky-300 bg-sky-500/10 border border-sky-400/30 rounded-xl px-3 py-2">
            รอคุณครูกดเริ่มรอบใหม่ หรือกดออกจากห้องด้านล่าง
          </div>
          <button
            type="button"
            onClick={onLeave}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>ออกจากห้อง</span>
          </button>
        </div>
      </div>
    );
  }

  // Eliminated Spectator View
  if (me && !me.alive) {
    return (
      <div className="min-h-[100dvh] bg-slate-950 text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border border-slate-700 p-6 space-y-4">
          <div className="text-6xl">💔</div>
          <h1 className="text-2xl font-black text-rose-400">หัวใจหมดแล้ว! คุณตกรอบ</h1>
          <p className="text-xs text-slate-400">
            ตกรอบในรอบที่ {me.eliminatedAtRound ?? snap.roundNumber} • ตอบถูก {me.correctCount}/{me.totalAnswered} ({me.accuracyPercent}%)
          </p>
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1">
            <div className="text-xs font-bold text-slate-400 flex items-center justify-center gap-1">
              <Skull className="w-4 h-4 text-rose-400" /> โหมดผู้ชม • รอบที่ {snap.roundNumber}
            </div>
            <div className="text-sm font-black text-emerald-300">
              เหลือผู้รอดชีวิตอีก {snap.aliveCount} คน — ลุ้นหน้าจอใหญ่กันเลย!
            </div>
          </div>
        </div>
      </div>
    );
  }

  const timePct =
    snap.roundDurationMs > 0
      ? Math.max(0, Math.min(100, (localRemainingMs / snap.roundDurationMs) * 100))
      : 0;
  const myChoiceThisRound =
    lockedRound && question && lockedRound.questionIndex === question.questionIndex
      ? lockedRound.choiceIndex
      : null;
  const isReveal = snap.status === 'reveal';
  const isMyRevealCorrect =
    isReveal && myChoiceThisRound !== null && myChoiceThisRound === snap.lastRoundCorrectIndex;

  return (
    <div className="min-h-[100dvh] bg-[#06100f] text-white flex flex-col justify-between p-3 select-none relative overflow-hidden">
      {/* Top Hearts & Timer Strip */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-black">
          <div className="flex items-center gap-1 flex-wrap">
            {(me?.maxHearts ?? snap.startingHearts) <= 5 ? (
              Array.from({ length: me?.maxHearts ?? snap.startingHearts }).map((_, idx) => (
                <Heart
                  key={idx}
                  className={`w-5 h-5 ${
                    idx < (me?.hearts ?? 0)
                      ? 'text-rose-500 fill-rose-500'
                      : 'text-slate-700'
                  }`}
                />
              ))
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-300 font-mono text-xs font-black">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>
                  {me?.hearts ?? 0} / {me?.maxHearts ?? snap.startingHearts}
                </span>
              </span>
            )}
            <span className="ml-1 text-slate-300">R{snap.roundNumber}</span>
          </div>
          <span className="font-mono text-amber-300">
            {isReveal ? 'เฉลย!' : `${(localRemainingMs / 1000).toFixed(1)}s`}
          </span>
        </div>

        <div className="h-2.5 rounded-full bg-slate-900 border border-emerald-500/40 overflow-hidden">
          <div
            className={`h-full transition-all duration-100 ${
              localRemainingMs <= 3000
                ? 'bg-gradient-to-r from-rose-600 to-orange-400'
                : 'bg-gradient-to-r from-emerald-500 to-teal-300'
            }`}
            style={{ width: isReveal ? '0%' : `${timePct}%` }}
          />
        </div>
      </div>

      {/* Prompt Card */}
      <div className="my-2 rounded-2xl border-2 border-slate-700 bg-slate-900/90 p-3.5 text-center">
        {snap.roundNumber >= 7 && (
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 mb-1 rounded-full bg-rose-500 text-white text-[10px] font-black">
            <Zap className="w-3 h-3" /> SUDDEN DEATH • 5 วินาที!
          </div>
        )}
        <div className="text-[11px] font-bold text-slate-400">
          {question?.promptLabel || 'รอโจทย์...'}
        </div>
        <div className="text-2xl sm:text-3xl font-black text-white mt-0.5 leading-tight break-words">
          {question?.prompt || '...'}
        </div>
      </div>

      {/* Status Banner (Locked OR Reveal Result) */}
      <div className="min-h-[38px] flex items-center justify-center mb-1">
        {!isReveal && myChoiceThisRound !== null && (
          <div className="px-3.5 py-1.5 rounded-full bg-sky-500/20 border border-sky-400 text-sky-200 text-xs font-black flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            <span>ล็อกคำตอบ {CHOICE_STYLES[myChoiceThisRound].label} แล้ว! รอเฉลยพร้อมกัน...</span>
          </div>
        )}
        {isReveal && (
          <div
            className={`px-3.5 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 ${
              snap.lastRoundRevivedAll
                ? 'bg-amber-400 text-slate-950'
                : isMyRevealCorrect
                ? 'bg-emerald-500/25 border border-emerald-400 text-emerald-200'
                : 'bg-rose-500/25 border border-rose-400 text-rose-200'
            }`}
          >
            {snap.lastRoundRevivedAll ? (
              <>
                <Zap className="w-4 h-4" /> ฟื้นคืนชีพ 1 หัวใจ! ลุยรอบตัดสิน!
              </>
            ) : isMyRevealCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> ตอบถูก! รอดชีวิต!
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4" /> พลาด! เสีย 1 หัวใจ (เฉลย: {snap.lastRoundCorrectText})
              </>
            )}
          </div>
        )}
      </div>

      {/* 2x2 Kahoot Buttons */}
      <div className="grid grid-cols-2 gap-2.5 flex-1 min-h-[230px]">
        {(question?.choices || ['', '', '', '']).map((choice, idx) => {
          const st = CHOICE_STYLES[idx];
          const isSelected = myChoiceThisRound === idx;
          const isRevealRight = isReveal && snap.lastRoundCorrectIndex === idx;
          return (
            <button
              key={`${question?.id || 'sq'}-${idx}`}
              type="button"
              disabled={isReveal || myChoiceThisRound !== null || !choice}
              onClick={() => handleTap(idx)}
              className={`rounded-2xl border-b-4 p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                isRevealRight
                  ? 'bg-emerald-500 border-emerald-200 text-slate-950 ring-4 ring-white'
                  : isSelected
                  ? `${st.cls} ring-4 ring-white scale-[0.98]`
                  : `${st.cls} disabled:opacity-40`
              }`}
            >
              <span className={`text-xs font-black px-2 py-0.5 rounded-md ${st.badge}`}>
                {st.shape} {st.label}
              </span>
              <span
                className={`font-black leading-snug break-words whitespace-normal ${
                  choice.length > 26 ? 'text-sm sm:text-base' : 'text-lg sm:text-xl'
                }`}
              >
                {choice}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
