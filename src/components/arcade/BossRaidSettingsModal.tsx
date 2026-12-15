'use client';

import { Sliders, Volume2, VolumeX, X } from 'lucide-react';
import type {
  BossRaidPresentationSettings,
  GraphicsQuality,
} from '@/lib/arcade/bossRaidSettings';

interface Props {
  open: boolean;
  settings: BossRaidPresentationSettings;
  onChange: (next: BossRaidPresentationSettings) => void;
  onClose: () => void;
}

const QUALITY_OPTIONS: Array<{ id: GraphicsQuality; label: string; desc: string }> = [
  { id: 'low', label: 'Low', desc: 'ลื่นสุด (ปิดอนุภาค)' },
  { id: 'medium', label: 'Medium', desc: 'สมดุลสำหรับโน้ตบุ๊ก' },
  { id: 'high', label: 'High', desc: 'เอฟเฟ็คจัดเต็ม' },
  { id: 'cinematic', label: 'Cinematic', desc: 'คุณภาพสูงสุด 100%' },
];

export default function BossRaidSettingsModal({ open, settings, onChange, onClose }: Props) {
  if (!open) return null;

  const patch = (partial: Partial<BossRaidPresentationSettings>) => {
    onChange({ ...settings, ...partial });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="max-w-md w-full rounded-3xl bg-[#0D1022] border-2 border-[#A855F7]/70 p-5 sm:p-6 space-y-5 shadow-2xl text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-black text-base">
            <Sliders className="w-5 h-5 text-[#22D3EE]" />
            <span>ตั้งค่ากราฟิก เสียง และการเข้าถึง</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Graphics Quality Preset */}
        <div className="space-y-2">
          <div className="text-xs font-black text-[#FFD166] uppercase tracking-wider">
            ระดับกราฟิก (Graphics Quality)
          </div>
          <div className="grid grid-cols-2 gap-2">
            {QUALITY_OPTIONS.map((q) => {
              const active = settings.graphics === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => patch({ graphics: q.id })}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#A855F7]/30 border-[#22D3EE] text-white'
                      : 'bg-[#070914] border-slate-800 text-slate-400 hover:bg-slate-900'
                  }`}
                >
                  <div className="text-xs font-black">{q.label}</div>
                  <div className="text-[10px] opacity-80">{q.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accessibility & Visual Toggles */}
        <div className="space-y-2">
          <div className="text-xs font-black text-[#FFD166] uppercase tracking-wider">
            การเข้าถึง &amp; เอฟเฟ็ค (Accessibility)
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            {(
              [
                ['reducedMotion', 'ลดการเคลื่อนไหว'],
                ['screenShake', 'สั่นหน้าจอ (Shake)'],
                ['particles', 'อนุภาคพลังงาน'],
                ['voiceAnnouncer', 'เสียงผู้ประกาศอังกฤษ'],
              ] as const
            ).map(([key, label]) => {
              const on = settings[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => patch({ [key]: !on })}
                  className={`px-3 py-2 rounded-xl border flex items-center justify-between cursor-pointer ${
                    on
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-[#070914] border-slate-800 text-slate-400'
                  }`}
                >
                  <span>{label}</span>
                  <span className="font-mono text-[10px]">{on ? 'ON' : 'OFF'}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Audio Channel Volume Sliders */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#FFD166] uppercase tracking-wider">
              ระดับเสียง (Audio Channels)
            </span>
            <button
              type="button"
              onClick={() => patch({ muted: !settings.muted })}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black flex items-center gap-1 cursor-pointer ${
                settings.muted
                  ? 'bg-rose-500/25 text-rose-200 border border-rose-400'
                  : 'bg-slate-800 text-slate-200 border border-slate-700'
              }`}
            >
              {settings.muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{settings.muted ? 'ปิดเสียงอยู่' : 'เปิดเสียงอยู่'}</span>
            </button>
          </div>

          {(
            [
              ['masterVolume', 'Master Volume'],
              ['musicVolume', 'Background Music (BGM)'],
              ['sfxVolume', 'Combat SFX'],
              ['voiceVolume', 'Voice Announcer'],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
                <span>{label}</span>
                <span className="font-mono text-[#22D3EE]">{Math.round(settings[key] * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(settings[key] * 100)}
                onChange={(e) => patch({ [key]: Number(e.target.value) / 100 })}
                className="w-full accent-[#22D3EE] cursor-pointer"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-2xl bg-[#22D3EE] hover:brightness-110 text-slate-950 font-black text-sm cursor-pointer"
        >
          บันทึกและปิดหน้าต่าง
        </button>
      </div>
    </div>
  );
}
