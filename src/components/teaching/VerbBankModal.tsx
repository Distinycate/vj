'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, Search, Volume2, X } from 'lucide-react';
import type { VerbEntry } from '@/data/teaching/types';
import { speakWithWebSpeech } from '@/utils/audio';

interface VerbBankModalProps {
  open: boolean;
  onClose: () => void;
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function VerbBankModal({ open, onClose }: VerbBankModalProps) {
  const [verbs, setVerbs] = useState<VerbEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [letter, setLetter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<'all' | 'irregular' | 'regular'>('all');
  const [query, setQuery] = useState('');
  const [hideForms, setHideForms] = useState(false);
  const [revealedSet, setRevealedSet] = useState<Set<string>>(new Set());

  // Lazy-load verbs3Forms.ts only when modal opens
  useEffect(() => {
    if (!open || verbs.length > 0) return;
    setLoading(true);
    import('@/data/teaching/verbs3Forms')
      .then((mod) => setVerbs(mod.VERBS_3_FORMS))
      .catch(() => setVerbs([]))
      .finally(() => setLoading(false));
  }, [open, verbs.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return verbs.filter((v) => {
      if (typeFilter !== 'all' && v.type !== typeFilter) return false;
      if (letter !== 'ALL' && !v.v1.toUpperCase().startsWith(letter)) return false;
      if (q) {
        return (
          v.v1.includes(q) ||
          v.v2.includes(q) ||
          v.v3.includes(q) ||
          v.meaningTh.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [verbs, typeFilter, letter, query]);

  if (!open) return null;

  const toggleReveal = (v1: string) => {
    setRevealedSet((prev) => {
      const next = new Set(prev);
      if (next.has(v1)) next.delete(v1);
      else next.add(v1);
      return next;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[88vh] rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <div>
            <h2 className="font-bold text-lg text-slate-900">คลังกริยา 3 ช่อง A–Z</h2>
            <p className="text-xs text-slate-500">
              {loading ? 'กำลังโหลด...' : `${filtered.length} คำ (จากทั้งหมด ${verbs.length} คำ)`} • กดฟังเสียงหรือซ่อนช่อง V2–V3 เพื่อทายคำหน้าห้อง
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="px-5 py-3 border-b border-slate-200 space-y-2.5 bg-white">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาคำกริยา หรือความหมายไทย..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {(['all', 'irregular', 'regular'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  typeFilter === t
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {t === 'all' ? 'ทั้งหมด' : t === 'irregular' ? 'Irregular (เปลี่ยนรูป)' : 'Regular (เติม -ed)'}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setHideForms((v) => !v);
                setRevealedSet(new Set());
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                hideForms
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {hideForms ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {hideForms ? 'แสดง V2–V3 ทั้งหมด' : 'ซ่อน V2–V3 (โหมดทายคำ)'}
            </button>
          </div>

          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setLetter('ALL')}
              className={`px-2 py-1 rounded text-xs font-bold cursor-pointer ${
                letter === 'ALL' ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              A–Z
            </button>
            {LETTERS.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setLetter(ch)}
                className={`w-6 h-6 rounded text-xs font-bold cursor-pointer ${
                  letter === ch ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto px-5 py-3">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                <th className="py-2 pr-3">V1</th>
                <th className="py-2 pr-3">V2 (Past)</th>
                <th className="py-2 pr-3">V3 (Participle)</th>
                <th className="py-2 pr-3">ความหมาย</th>
                <th className="py-2 pr-3">รูปแบบ</th>
                <th className="py-2 text-right">เสียง</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-base">
              {filtered.map((v) => {
                const isHidden = hideForms && !revealedSet.has(v.v1);
                return (
                  <tr
                    key={v.v1}
                    className="hover:bg-slate-50"
                    onClick={() => {
                      if (hideForms) toggleReveal(v.v1);
                    }}
                  >
                    <td className="py-2.5 pr-3 font-bold text-slate-900">{v.v1}</td>
                    <td className="py-2.5 pr-3 font-semibold text-blue-700">
                      {isHidden ? <span className="text-slate-300 select-none">••••••</span> : v.v2}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold text-blue-700">
                      {isHidden ? <span className="text-slate-300 select-none">••••••</span> : v.v3}
                    </td>
                    <td className="py-2.5 pr-3 text-slate-700 text-sm">{v.meaningTh}</td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          v.type === 'irregular'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {v.pattern}
                      </span>
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWithWebSpeech(`${v.v1}, ${v.v2}, ${v.v3}`);
                        }}
                        className="p-1.5 rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                        title="ฟังเสียงทั้ง 3 ช่อง"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-slate-400">
                    ไม่พบคำกริยาที่ตรงเงื่อนไข
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
