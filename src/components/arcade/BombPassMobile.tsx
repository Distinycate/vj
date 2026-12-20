'use client';

import Image from 'next/image';

import { useEffect, useRef, useState } from 'react';
import { Bomb, Flame, Loader2, LogOut, ShieldCheck, Skull, Trophy } from 'lucide-react';
import { getFighterPreset, type FighterId } from '@/lib/battle/battleTypes';
import type { BombPassSnapshot } from '@/lib/arcade/arcadeTypes';
import { triggerHaptic } from '@/utils/soundEffects';

const CHOICE_STYLES = [
  { label: 'A', shape: '▲', cls: 'bg-rose-600 active:bg-rose-500 border-rose-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'B', shape: '◆', cls: 'bg-sky-600 active:bg-sky-500 border-sky-400 text-white', badge: 'bg-black/30 text-white' },
  { label: 'C', shape: '●', cls: 'bg-amber-400 active:bg-amber-300 border-amber-200 text-slate-950', badge: 'bg-slate-950/85 text-amber-300' },
  { label: 'D', shape: '■', cls: 'bg-emerald-600 active:bg-emerald-500 border-emerald-400 text-white', badge: 'bg-black/30 text-white' },
] as const;

interface BombPassMobileProps {
  roomCode: string;
  playerId: string;
  name: string;
  fighterId: FighterId;
  snap: BombPassSnapshot;
  localRemainingMs: number;
  onAnswer: (questionIndex: number, choiceIndex: number) => void;
  onLeave: () => void;
}

export default function BombPassMobile({
  roomCode,
  playerId,
  name,
  fighterId,
  snap,
  localRemainingMs,
  onAnswer,
  onLeave,
}: BombPassMobileProps) {
  const [pendingQIdx, setPendingQIdx] = useState<number | null>(null);
  const unlockRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasHolderRef = useRef(false);

  const preset = getFighterPreset(fighterId);
  const me = snap.players.find((p) => p.playerId === playerId);
  const isHolder = snap.status === 'playing' && snap.holderPlayerId === playerId;
  const question = snap.activeQuestion;

  // Vibrate phone immediately when the bomb lands on this student!
  useEffect(() => {
    if (isHolder && !wasHolderRef.current) {
      triggerHaptic('heavy');
    }
    wasHolderRef.current = isHolder;
  }, [isHolder]);

  useEffect(() => {
    if (question && pendingQIdx !== null && pendingQIdx !== question.questionIndex) {
      setPendingQIdx(null);
      if (unlockRef.current) {
        clearTimeout(unlockRef.current);
        unlockRef.current = null;
      }
    }
  }, [question, pendingQIdx]);

  useEffect(() => {
    return () => {
      if (unlockRef.current) clearTimeout(unlockRef.current);
    };
  }, []);

  const handleTap = (choiceIdx: number) => {
    if (!isHolder || !question) return;
    if (pendingQIdx === question.questionIndex) return;
    setPendingQIdx(question.questionIndex);
    if (unlockRef.current) clearTimeout(unlockRef.current);
    unlockRef.current = setTimeout(() => {
      setPendingQIdx(null);
      unlockRef.current = null;
    }, 2000);
    triggerHaptic('light');
    onAnswer(question.questionIndex, choiceIdx);
  };

  // Waiting Lobby
  if (snap.status === 'lobby') {
    return (
      <div className="min-h-[100dvh] bg-[#120907] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border-2 border-orange-500/60 p-6 space-y-4 shadow-2xl">
          <div className="w-28 h-28 mx-auto rounded-2xl bg-slate-950 border border-slate-800 p-2">
            <Image src={preset.spriteSrc} alt={preset.name} width={96} height={96} priority className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-mono font-black">
              💣 BOMB PASS • ROOM {roomCode}
            </span>
            <h1 className="text-2xl font-black mt-2">{name}</h1>
            <p className="text-xs text-slate-400">
              ผู้เล่นในห้อง {snap.totalCount} คน • ถ้าระเบิดตกที่คุณ รีบตอบให้ถูกเพื่อโยนต่อ!
            </p>
          </div>
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex items-center justify-center gap-2 text-sm font-bold text-amber-300">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>รอคุณครูกดเริ่มโยนระเบิด...</span>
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
    const isChampion = snap.winnerPlayerId === playerId;
    return (
      <div className="min-h-[100dvh] bg-[#120907] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border-2 border-amber-400/60 p-6 space-y-4 shadow-2xl">
          <div className="w-24 h-24 mx-auto rounded-2xl bg-slate-950 border border-slate-800 p-1">
            <Image src={preset.spriteSrc} alt={preset.name} width={88} height={88} className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black mb-1">
              <Trophy className="w-3.5 h-3.5" /> 💣 BOMB PASS • ROOM {roomCode}
            </div>
            <h1 className="text-3xl font-black italic text-amber-300">
              {isChampion ? '🏆 LAST SURVIVOR!' : '💥 จบเกมแล้ว!'}
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              {isChampion
                ? 'สุดยอด! คุณรอดชีวิตเป็นคนสุดท้าย!'
                : `ผู้ชนะรอบนี้คือ ${snap.winnerName || '-'}`}
            </p>
          </div>

          {me && (
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-2xl bg-slate-950 border border-orange-500/30 p-2.5">
                <div className="text-[10px] text-orange-300 font-bold">โยนรอด</div>
                <div className="text-xl font-black font-mono text-amber-300">{me.passesMade}</div>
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

  const fusePct =
    snap.bombDurationMs > 0
      ? Math.max(0, Math.min(100, (localRemainingMs / snap.bombDurationMs) * 100))
      : 0;

  // Eliminated Spectator View
  if (me && !me.alive) {
    return (
      <div className="min-h-[100dvh] bg-slate-950 text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900 border border-slate-700 p-6 space-y-4">
          <div className="text-6xl">💥</div>
          <h1 className="text-2xl font-black text-rose-400">คุณระเบิดตกรอบแล้ว!</h1>
          <p className="text-xs text-slate-400">
            โยนระเบิดรอดไปทั้งหมด {me.passesMade} ครั้ง • แม่นยำ {me.accuracyPercent}%
          </p>
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1">
            <div className="text-xs font-bold text-slate-400 flex items-center justify-center gap-1">
              <Skull className="w-4 h-4 text-rose-400" /> โหมดผู้ชม • เหลือรอด {snap.aliveCount} คน
            </div>
            <div className="text-sm font-black text-amber-300">
              💣 ระเบิดตอนนี้อยู่ที่: {snap.holderName || '-'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SAFE (Alive, not holding bomb)
  if (!isHolder) {
    return (
      <div className="min-h-[100dvh] bg-[#071510] text-white flex flex-col items-center justify-center p-5 text-center">
        <div className="max-w-sm w-full rounded-3xl bg-slate-900/95 border-2 border-emerald-500/60 p-6 space-y-5 shadow-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-black">
            <ShieldCheck className="w-4 h-4" /> คุณกำลังปลอดภัย!
          </div>
          <div className="text-6xl">😌</div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-slate-400">💣 ระเบิดตอนนี้อยู่ในมือของ</div>
            <div className="text-3xl font-black text-amber-300">{snap.holderName || '...'}</div>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-orange-300">
              <span>ชนวนระเบิด</span>
              <span>{(localRemainingMs / 1000).toFixed(1)}s</span>
            </div>
            <div className="h-3 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-100"
                style={{ width: `${fusePct}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-slate-400 font-bold">
            เตรียมนิ้วไว้ให้พร้อม! ระเบิดอาจถูกโยนมาหาคุณได้ทุกเมื่อ • เหลือรอด {snap.aliveCount} คน
          </p>
        </div>
      </div>
    );
  }

  // EMERGENCY HOLDER UI!
  const isLocked = question !== null && pendingQIdx === question.questionIndex;
  return (
    <div className="min-h-[100dvh] bg-gradient-to-b from-rose-950 via-[#2a070b] to-slate-950 text-white flex flex-col justify-between p-3 select-none">
      {/* Urgent Bomb Header */}
      <div className="space-y-1.5">
        <div className="rounded-2xl bg-rose-600 px-3 py-2 flex items-center justify-between shadow-lg animate-pulse">
          <span className="text-xs sm:text-sm font-black flex items-center gap-1.5">
            <Flame className="w-4 h-4" /> 💣 ระเบิดอยู่ที่คุณ! รีบตอบ!
          </span>
          <span className="font-mono text-lg font-black flex items-center gap-1">
            <Bomb className="w-4 h-4" />
            {(localRemainingMs / 1000).toFixed(1)}s
          </span>
        </div>
        <div className="h-3 rounded-full bg-slate-950 border border-rose-400/70 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-red-500 via-orange-400 to-yellow-300 transition-all duration-100"
            style={{ width: `${fusePct}%` }}
          />
        </div>
      </div>

      {/* Prompt Card */}
      <div className="my-2 rounded-2xl border-2 border-amber-400 bg-slate-950/90 p-3.5 text-center shadow-[0_0_25px_rgba(244,63,94,0.45)]">
        <div className="text-[11px] font-bold text-rose-300">
          {question?.promptLabel || 'ตอบถูก = โยนระเบิดต่อ! ตอบผิด = เวลาลด 1.5s!'}
        </div>
        <div className="text-2xl sm:text-3xl font-black text-white mt-0.5 leading-tight break-words">
          {question?.prompt || '...'}
        </div>
      </div>

      {/* 2x2 Kahoot Buttons */}
      <div className="grid grid-cols-2 gap-2.5 flex-1 min-h-[240px]">
        {(question?.choices || ['', '', '', '']).map((choice, idx) => {
          const st = CHOICE_STYLES[idx];
          return (
            <button
              key={`${question?.id || 'bq'}-${idx}`}
              type="button"
              disabled={isLocked || !choice}
              onClick={() => handleTap(idx)}
              className={`rounded-2xl border-b-4 p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-transform active:scale-95 cursor-pointer disabled:opacity-50 ${st.cls}`}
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
