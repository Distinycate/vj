'use client';

import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { BookOpen, Flame, FolderKanban, Headphones, Mic, PenTool } from 'lucide-react';
import {
  loadSkillRecords,
  summarizeFourSkillProgress,
  syncSkillRecordsFromServer,
} from '@/lib/skills/cefrProgress';
import type { SkillCompletionRecord } from '@/data/skills/types';
import type { LanguageSkill } from '@/data/grammar/types';

const emptySubscribe = () => () => {};

interface SkillLinkConfig {
  skill: LanguageSkill;
  href: string;
  label: string;
  subtitle: string;
  totalItems: number;
  icon: React.ComponentType<{ className?: string }>;
  accentClasses: string;
}

const FOUR_SKILL_LINKS: SkillLinkConfig[] = [
  {
    skill: 'listening',
    href: '/challenge/listening',
    label: 'Listening Lab',
    subtitle: 'ฟังบทสนทนา US/UK',
    totalItems: 10,
    icon: Headphones,
    accentClasses: 'border-sky-500/35 hover:border-sky-400/70 bg-sky-950/30 text-sky-200',
  },
  {
    skill: 'speaking',
    href: '/challenge/speaking',
    label: 'Speaking Lab',
    subtitle: 'ฝึกพูด & ออกเสียง',
    totalItems: 10,
    icon: Mic,
    accentClasses: 'border-rose-500/35 hover:border-rose-400/70 bg-rose-950/30 text-rose-200',
  },
  {
    skill: 'reading',
    href: '/challenge/reading',
    label: 'Reading Studio',
    subtitle: 'อ่านจับใจความ & แยกโครงสร้าง',
    totalItems: 10,
    icon: BookOpen,
    accentClasses: 'border-emerald-500/35 hover:border-emerald-400/70 bg-emerald-950/30 text-emerald-200',
  },
  {
    skill: 'writing',
    href: '/challenge/writing',
    label: 'Writing Studio',
    subtitle: 'ฝึกเขียน + ตรวจจุดผิดไทย',
    totalItems: 10,
    icon: PenTool,
    accentClasses: 'border-violet-500/35 hover:border-violet-400/70 bg-violet-950/30 text-violet-200',
  },
];

export default function CefrFourSkillsHubCard() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const [syncedRecords, setSyncedRecords] = useState<SkillCompletionRecord[] | null>(null);

  useEffect(() => {
    let active = true;
    syncSkillRecordsFromServer().then((recs) => {
      if (active && recs.length > 0) setSyncedRecords(recs);
    });
    return () => {
      active = false;
    };
  }, []);

  const summary = useMemo(() => {
    const records = syncedRecords ?? (isClient ? loadSkillRecords() : []);
    return summarizeFourSkillProgress(records);
  }, [isClient, syncedRecords]);

  return (
    <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-xs sm:text-sm font-black text-white">
            🌐 ศูนย์ฝึก 4 ทักษะภาษาอังกฤษ (CEFR Pre-A1 → B2)
          </h3>
          <p className="text-[11px] text-slate-400">
            ฝึกฟัง พูด อ่าน เขียนครบทั้ง 4 ทักษะ อิงหลักสูตรแกนกลางฯ และระดับ CEFR
          </p>
        </div>
        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/30">
          40 ภารกิจ • Pre-A1 ถึง B2
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {FOUR_SKILL_LINKS.map((item) => {
          const Icon = item.icon;
          const stat = summary[item.skill];
          return (
            <Link
              key={item.skill}
              href={item.href}
              className={`rounded-xl border p-3 transition flex flex-col justify-between gap-2 ${item.accentClasses}`}
            >
              <div className="flex items-start justify-between gap-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-black text-white truncate">{item.label}</span>
                </div>
                {stat.highestVerifiedBand && (
                  <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-white/10 text-white shrink-0">
                    {stat.highestVerifiedBand}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">{item.subtitle}</p>
              <div className="text-[10px] font-bold text-slate-300/90 pt-1 border-t border-white/10">
                {stat.completedCount === 0
                  ? 'ยังไม่เริ่ม'
                  : `ทำแล้ว ${stat.completedCount}/${item.totalItems}${
                      stat.averageScore !== null ? ` • เฉลี่ย ${stat.averageScore}%` : ''
                    }`}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Classroom Production / Mini-Project & 3-Column Verb Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
        <Link
          href="/challenge/projects"
          className="rounded-xl border border-indigo-500/35 hover:border-indigo-400/70 bg-indigo-950/35 px-3 py-2.5 transition flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 min-w-0">
            <FolderKanban className="w-4 h-4 text-indigo-300 shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-black text-white truncate">Mini-Project &amp; ใบงานสร้างชิ้นงาน</div>
              <div className="text-[11px] text-slate-300 truncate">10 โครงงาน Pre-A1 → ม.ปลาย/B2 + พิมพ์ A4</div>
            </div>
          </div>
          <span className="text-[10px] font-black text-indigo-200 shrink-0">เปิดทำ →</span>
        </Link>
        <Link
          href="/events/verb-master"
          className="rounded-xl border border-amber-500/35 hover:border-amber-400/70 bg-amber-950/30 px-3 py-2.5 transition flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Flame className="w-4 h-4 text-amber-300 shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-black text-white truncate">ฝึกท่องกริยา 3 ช่อง (Verb Master)</div>
              <div className="text-[11px] text-slate-300 truncate">ซ้อม V1–V2–V3 ให้คล่องก่อนเข้าเรียน</div>
            </div>
          </div>
          <span className="text-[10px] font-black text-amber-200 shrink-0">ฝึกเลย →</span>
        </Link>
      </div>
    </section>
  );
}
