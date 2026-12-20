'use client';

import Link from 'next/link';
import { BookOpen, ClipboardCheck, Layers, Play, RefreshCw, Shield, Sparkles, Target } from 'lucide-react';

interface TodayMissionStripProps {
  pretestDone: boolean;
  currentStage: number;
  reviewCount: number;
  hasRemedial: boolean;
  isExternal: boolean;
  onOpenPretest: () => void;
  onContinueStage: () => void;
  onOpenReview: () => void;
  onOpenCards: () => void;
}

/**
 * Student 7-Item Self-Learning Navigation (1 -> 7) + Today's Mission (3 main cards).
 * Keeps Card & Gacha isolated & hidden for External/Network students.
 */
export default function TodayMissionStrip({
  pretestDone,
  currentStage,
  reviewCount,
  hasRemedial,
  isExternal,
  onOpenPretest,
  onContinueStage,
  onOpenReview,
  onOpenCards,
}: TodayMissionStripProps) {
  const stepClass =
    'vj-focus flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-emerald-400/50 hover:text-white transition cursor-pointer whitespace-nowrap';

  return (
    <section aria-label="ลำดับการเรียนและภารกิจวันนี้" className="space-y-4">
      {/* 7-Item Self-Learning Flow Bar (1 -> 7) */}
      <nav aria-label="ลำดับการเรียน 7 ขั้น" className="flex items-center gap-2 overflow-x-auto pb-1">
        <button type="button" onClick={onOpenPretest} className={stepClass}>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-emerald-300">1</span>
          <ClipboardCheck className="w-3.5 h-3.5 text-emerald-300" />
          วัดระดับก่อนเรียน
        </button>
        <a href="#todays-mission" className={stepClass}>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-sky-300">2</span>
          <Sparkles className="w-3.5 h-3.5 text-sky-300" />
          ภารกิจวันนี้
        </a>
        <a href="#vocab-quest-map" className={stepClass}>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-emerald-300">3</span>
          <Play className="w-3.5 h-3.5 text-emerald-300" />
          ผจญภัย 100 ด่าน
        </a>
        <button type="button" onClick={onOpenReview} className={stepClass}>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-amber-300">4</span>
          <RefreshCw className="w-3.5 h-3.5 text-amber-300" />
          ทบทวนอัจฉริยะ
        </button>
        <Link href="/grammar" className={stepClass}>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-indigo-300">5</span>
          <BookOpen className="w-3.5 h-3.5 text-indigo-300" />
          คลังทักษะ
        </Link>
        <Link href="/challenge/onet" className={stepClass}>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-cyan-300">6</span>
          <Target className="w-3.5 h-3.5 text-cyan-300" />
          สนามติวสอบ
        </Link>
        {!isExternal && (
          <button type="button" onClick={onOpenCards} className={stepClass}>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-fuchsia-300">7</span>
            <Layers className="w-3.5 h-3.5 text-fuchsia-300" />
            การ์ด &amp; กาชา
          </button>
        )}
      </nav>

      {/* Today's Mission — 3 Core Action Cards */}
      <div id="todays-mission" className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Card 1: SRS Review Due */}
        <button
          type="button"
          onClick={onOpenReview}
          className="vj-card-interactive vj-focus p-4 text-left flex flex-col justify-between gap-2 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4" /> ศัพท์ถึงรอบทวน (SRS)
            </span>
            <span className="rounded-full bg-amber-500/15 border border-amber-400/30 px-2.5 py-0.5 text-xs font-bold text-amber-200 tabular-nums">
              {reviewCount} คำ
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {reviewCount > 0
              ? 'ทวนคำที่เคยผิดเพื่อสร้างความจำระยะยาว (4 ชม. → 30 วัน)'
              : 'ทบทวนครบหมดแล้ว! กลับมาตรวจซ้ำได้ทุกวัน'}
          </p>
        </button>

        {/* Card 2: Next Campaign Stage */}
        <button
          type="button"
          onClick={onContinueStage}
          className="vj-card-interactive vj-focus p-4 text-left flex flex-col justify-between gap-2 border-emerald-500/30 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <Play className="w-4 h-4" /> ด่านถัดไป
            </span>
            <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-xs font-bold text-emerald-200 tabular-nums">
              ด่าน {Math.min(100, Math.max(1, currentStage))} / 100
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {pretestDone
              ? 'เรียน Study Camp แล้วลุยด่านต่อ เพื่อปลดล็อก Checkpoint บอสทุก 10 ด่าน'
              : 'ทำ Pre-Test ให้ครบก่อนเพื่อปลดล็อกด่าน 1'}
          </p>
        </button>

        {/* Card 3: Remedial 0/ร (if any) or Skill Lab */}
        <Link
          href={hasRemedial ? '/events' : '/grammar'}
          className="vj-card-interactive vj-focus p-4 text-left flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
              <Shield className="w-4 h-4" /> {hasRemedial ? 'งานแก้ 0/ร' : 'คลังทักษะ & ไวยากรณ์'}
            </span>
            <span className="rounded-full bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 text-xs font-bold text-sky-200">
              {hasRemedial ? 'มีงานค้าง' : 'เรียนต่อ'}
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {hasRemedial
              ? 'เปิดดูภารกิจซ่อมเสริมที่ครูมอบหมายให้เสร็จครบตามเกณฑ์'
              : 'ฝึกไวยากรณ์ ใบงาน และ 4 ทักษะ (แยกแท็บการเรียนขั้นสูงแบบโหลดเร็ว)'}
          </p>
        </Link>
      </div>
    </section>
  );
}
