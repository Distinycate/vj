'use client';

import { useEffect, useState } from 'react';
import { Lock, RefreshCw, ShieldCheck } from 'lucide-react';

const KEEP_ALIVE_INTERVAL_MS = 15 * 60 * 1000; // 15 minutes

/**
 * Prevents mid-lesson redirects when teaching on classroom TV.
 * - Pings POST /api/auth/keep-alive every 15 minutes to slide session expiry.
 * - If session expires (401), renders an in-place re-login modal OVER the active slide.
 */
export default function TeacherSessionGuard({ children }: { children: React.ReactNode }) {
  const [expired, setExpired] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const ping = async () => {
      try {
        const res = await fetch('/api/auth/keep-alive', { method: 'POST', credentials: 'include' });
        if (res.status === 401) {
          setExpired(true);
        }
      } catch {
        // Offline hiccup: do NOT kick teacher out of cached slide!
      }
    };

    const timer = window.setInterval(ping, KEEP_ALIVE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const handleReauth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password, role: 'teacher' }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error || 'เข้าสู่ระบบไม่สำเร็จ');
        return;
      }
      setPassword('');
      setExpired(false);
    } catch {
      setError('เชื่อมต่อเครือข่ายไม่สำเร็จ กรุณาลองใหม่');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {children}
      {expired && (
        <div className="fixed inset-0 z-[120] bg-slate-950/90 flex items-center justify-center p-4">
          <div className="vj-surface-elevated w-full max-w-md p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-300">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">เซสชันหมดอายุ — ต่ออายุหน้าเดิม</h2>
                <p className="text-xs text-slate-400">สไลด์และสถานะบนจอยังอยู่ครบ ไม่ต้องเริ่มใหม่ครับ</p>
              </div>
            </div>

            <form onSubmit={handleReauth} className="space-y-3">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ชื่อผู้ใช้ครู"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white"
                autoComplete="username"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="รหัสผ่าน"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white"
                autoComplete="current-password"
              />
              {error && <p className="text-xs text-rose-300">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-11 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {submitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                {submitting ? 'กำลังยืนยัน...' : 'ยืนยันเพื่อสอนต่อ'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
