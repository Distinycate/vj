'use client';

import React, { useEffect, useState } from 'react';
import { FastForward, Flame, Volume2, VolumeX, Zap } from 'lucide-react';
import { BOSS_IMAGE_SRC } from '@/data/clozeDetective/clozeDetectiveData';

export interface StageCutsceneConfig {
  id: string;
  stageLabel: string;
  titleTh: string;
  subtitleTh: string;
  videoSrc: string;
  fallbackArtSrc: string;
  damagePct: number;
  fromHp: number;
  toHp: number;
  accentHex: string;
  bossName?: string;
  bossImageSrc?: string;
}

interface StageCutsceneModalProps {
  cutscene: StageCutsceneConfig;
  sfxEnabled: boolean;
  onComplete: () => void;
}

export default function StageCutsceneModal({
  cutscene,
  sfxEnabled,
  onComplete,
}: StageCutsceneModalProps) {
  const [displayHp, setDisplayHp] = useState(cutscene.fromHp);
  const [muted, setMuted] = useState(!sfxEnabled);
  const [videoError, setVideoError] = useState(false);

  // Drop Boss Kru Tae's HP bar smoothly mid-cutscene
  useEffect(() => {
    const t = window.setTimeout(() => {
      setDisplayHp(cutscene.toHp);
    }, 900);
    return () => window.clearTimeout(t);
  }, [cutscene.toHp]);

  // Safety auto-advance if video errors out or takes too long
  useEffect(() => {
    if (!videoError) return;
    const t = window.setTimeout(() => onComplete(), 4200);
    return () => window.clearTimeout(t);
  }, [videoError, onComplete]);

  return (
    <div className="fixed inset-0 z-[70] bg-slate-950 flex flex-col justify-between text-white overflow-hidden">
      {/* Background Video or Fallback Cutscene Art */}
      <div className="absolute inset-0">
        {!videoError ? (
          <video
            src={cutscene.videoSrc}
            autoPlay
            playsInline
            muted={muted}
            onEnded={onComplete}
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover opacity-80"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cutscene.fallbackArtSrc}
            alt={cutscene.titleTh}
            className="w-full h-full object-cover opacity-70 scale-105 animate-pulse"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/75" />
      </div>

      {/* Top Boss Kru Tae HP Drop HUD */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-5 pt-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cutscene.bossImageSrc ?? BOSS_IMAGE_SRC}
              alt="บอสครูเต้"
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow-[0_4px_12px_rgba(239,68,68,0.7)]"
            />
            <div>
              <div className="text-xs font-black uppercase tracking-widest text-amber-300">
                {cutscene.stageLabel} CLEAR!
              </div>
              <div className="text-2xl sm:text-3xl font-black flex items-center gap-2">
                <Flame className="w-6 h-6 text-rose-400" />
                {cutscene.bossName ?? 'บอสครูเต้'} • HP {displayHp}%
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#8C2D23] border-2 border-amber-300 text-amber-200 font-black text-xl sm:text-2xl shadow-lg animate-pulse">
            <Zap className="w-6 h-6" /> -{cutscene.damagePct}% HP!
          </div>
        </div>

        <div className="h-5 sm:h-6 rounded-full bg-slate-900/90 border-2 border-slate-600 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-rose-700 via-red-500 to-amber-400 transition-all duration-1000 ease-out"
            style={{ width: `${displayHp}%` }}
          />
        </div>
      </div>

      {/* Bottom Title & Skip Controls */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-5 pb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2
            className="text-3xl sm:text-5xl font-black drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]"
            style={{ color: cutscene.accentHex }}
          >
            {cutscene.titleTh}
          </h2>
          <p className="text-lg sm:text-2xl font-bold text-slate-100 drop-shadow">
            {cutscene.subtitleTh}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((v) => !v)}
            className="p-3 rounded-2xl bg-slate-900/85 border border-white/25 text-white hover:bg-slate-800 cursor-pointer"
            title="เปิด/ปิดเสียงคัทซีน"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-lg font-black cursor-pointer shadow-lg"
          >
            ข้ามคัทซีน / ไปขั้นถัดไป <FastForward className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
