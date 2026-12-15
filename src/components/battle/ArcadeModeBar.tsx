'use client';

import Link from 'next/link';
import { Bomb, Flame, Heart, Swords } from 'lucide-react';
import type { ArcadeGameMode } from '@/lib/arcade/arcadeTypes';

const MODES: Array<{
  id: ArcadeGameMode;
  href: string;
  label: string;
  sub: string;
  icon: typeof Swords;
  activeCls: string;
}> = [
  {
    id: 'battle',
    href: '/admin/battle',
    label: 'Live Battle',
    sub: '1v1–10v10 Street Fighter',
    icon: Swords,
    activeCls: 'bg-amber-400 text-slate-950 border-amber-200 shadow-amber-500/25',
  },
  {
    id: 'boss-raid',
    href: '/admin/battle/boss-raid',
    label: 'Boss Raid',
    sub: 'Co-op ทั้งห้องรุมบอส',
    icon: Flame,
    activeCls: 'bg-rose-500 text-white border-rose-300 shadow-rose-500/25',
  },
  {
    id: 'bomb-pass',
    href: '/admin/battle/bomb-pass',
    label: 'Bomb Pass',
    sub: 'โยนระเบิดเวลา',
    icon: Bomb,
    activeCls: 'bg-orange-500 text-slate-950 border-orange-300 shadow-orange-500/25',
  },
  {
    id: 'survival',
    href: '/admin/battle/survival',
    label: 'Survival 3❤',
    sub: 'เหลือรอดคนสุดท้าย',
    icon: Heart,
    activeCls: 'bg-emerald-500 text-slate-950 border-emerald-300 shadow-emerald-500/25',
  },
];

export default function ArcadeModeBar({ activeMode }: { activeMode: ArcadeGameMode }) {
  return (
    <div className="rounded-2xl bg-slate-900/95 border border-slate-800 p-2 grid grid-cols-2 lg:grid-cols-4 gap-2">
      {MODES.map((m) => {
        const Icon = m.icon;
        const isActive = m.id === activeMode;
        return (
          <Link
            key={m.id}
            href={m.href}
            className={`px-3.5 py-2.5 rounded-xl border transition-all flex items-center gap-2.5 ${
              isActive
                ? `${m.activeCls} shadow-lg font-black`
                : 'bg-slate-950/70 hover:bg-slate-800 border-slate-800 text-slate-300 font-bold'
            }`}
          >
            <Icon className="w-5 h-5 shrink-0" />
            <div className="min-w-0">
              <div className="text-xs sm:text-sm leading-tight truncate">{m.label}</div>
              <div className={`text-[10px] truncate ${isActive ? 'opacity-85' : 'text-slate-500'}`}>
                {m.sub}
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
