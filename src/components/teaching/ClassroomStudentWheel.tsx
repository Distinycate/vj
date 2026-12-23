'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Dices, RefreshCw, Users, X } from 'lucide-react';

interface StudentRow {
  id: string;
  student_name?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  student_id?: string | null;
}

interface ClassroomStudentWheelProps {
  open: boolean;
  onClose: () => void;
  classroomId?: string | null;
  classroomLabel?: string;
}

function formatStudentLabel(s: StudentRow): string {
  const name =
    (s.student_name && s.student_name.trim()) ||
    [s.first_name, s.last_name].filter(Boolean).join(' ').trim() ||
    'นักเรียน';
  return name;
}

export default function ClassroomStudentWheel({
  open,
  onClose,
  classroomId,
  classroomLabel,
}: ClassroomStudentWheelProps) {
  const [roster, setRoster] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [manualText, setManualText] = useState('');
  const [showManualEdit, setShowManualEdit] = useState(false);
  const [avoidRepeat, setAvoidRepeat] = useState(true);
  const [picked, setPicked] = useState<string[]>([]);
  const [spinning, setSpinning] = useState(false);
  const [displayItem, setDisplayItem] = useState('?');
  const [winner, setWinner] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !classroomId) {
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(`/api/admin/students?classroomId=${encodeURIComponent(classroomId)}`, {
      credentials: 'include',
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        const rows: StudentRow[] = Array.isArray(data?.students)
          ? data.students
          : Array.isArray(data)
            ? data
            : [];
        const names = rows.map(formatStudentLabel).filter(Boolean);
        setRoster(names);
        setManualText(names.join('\n'));
      })
      .catch(() => {
        if (!cancelled) setRoster([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, classroomId]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const pool = useMemo(() => {
    const manual = manualText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const base = manual.length > 0 ? manual : roster;
    if (base.length > 0) return base;
    return Array.from({ length: 30 }, (_, i) => `เลขที่ ${i + 1}`);
  }, [manualText, roster]);

  const available = useMemo(
    () => (avoidRepeat ? pool.filter((n) => !picked.includes(n)) : pool),
    [pool, avoidRepeat, picked]
  );

  if (!open) return null;

  const handleSpin = () => {
    if (spinning) return;
    const candidates = available.length > 0 ? available : pool;
    if (available.length === 0 && avoidRepeat) {
      setPicked([]);
    }
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    setSpinning(true);
    setWinner(null);
    let step = 0;
    const totalSteps = 14;
    const tick = () => {
      step += 1;
      if (step < totalSteps) {
        const preview = candidates[Math.floor(Math.random() * candidates.length)];
        setDisplayItem(preview);
        timerRef.current = setTimeout(tick, 45 + step * 10);
      } else {
        setDisplayItem(chosen);
        setWinner(chosen);
        setSpinning(false);
        setPicked((prev) => (prev.includes(chosen) ? prev : [...prev, chosen]));
      }
    };
    tick();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2 min-w-0">
            <Users className="w-4 h-4 text-blue-700 shrink-0" />
            <span className="font-bold text-slate-900 truncate">
              สุ่มชื่อนักเรียน {classroomLabel ? `• ${classroomLabel}` : ''}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Display card */}
          <div
            className={`rounded-2xl border-2 px-4 py-8 text-center transition ${
              winner
                ? 'bg-blue-50 border-blue-500 text-blue-900'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <div className="text-3xl sm:text-4xl font-black tracking-tight">
              {loading ? 'กำลังโหลดรายชื่อ...' : displayItem}
            </div>
            <div className="mt-2 text-xs text-slate-500">
              {roster.length > 0
                ? `รายชื่อจริงจากห้อง (${pool.length} คน) • เหลือยังไม่สุ่ม ${available.length} คน`
                : `ยังไม่พบรายชื่อในระบบ (ใช้โหมดสำรอง ${pool.length} รายการ)`}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={spinning || loading}
              onClick={handleSpin}
              className="flex-1 min-h-12 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Dices className="w-5 h-5" />
              {spinning ? 'กำลังสุ่ม...' : 'สุ่มนักเรียน'}
            </button>
            <button
              type="button"
              onClick={() => {
                setPicked([]);
                setWinner(null);
                setDisplayItem('?');
              }}
              className="min-h-12 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold inline-flex items-center gap-1.5 text-sm cursor-pointer"
              title="รีเซ็ตคน ที่สุ่มแล้ว"
            >
              <RefreshCw className="w-4 h-4" /> รีเซ็ต
            </button>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={avoidRepeat}
                onChange={(e) => setAvoidRepeat(e.target.checked)}
                className="rounded border-slate-300"
              />
              ไม่สุ่มซ้ำคนเดิมในคาบนี้
            </label>
            <button
              type="button"
              onClick={() => setShowManualEdit((v) => !v)}
              className="text-blue-700 font-semibold hover:underline cursor-pointer"
            >
              {showManualEdit ? 'ซ่อนช่องแก้ไขรายชื่อ' : 'แก้ไข/เพิ่มรายชื่อชั่วคราว'}
            </button>
          </div>

          {showManualEdit && (
            <textarea
              rows={5}
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="พิมพ์ชื่อนักเรียนบรรทัดละ 1 คน..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
        </div>
      </div>
    </div>
  );
}
