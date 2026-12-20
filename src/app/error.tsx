'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled route error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="vj-surface-elevated max-w-md w-full p-8 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold text-white">เกิดข้อผิดพลาดในการโหลดหน้านี้</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            ระบบยังเก็บข้อมูลของคุณไว้อย่างปลอดภัย ลองกดโหลดซ้ำหรือกลับหน้าหลักได้เลยครับ
          </p>
          {error.digest && (
            <p className="text-[11px] font-mono text-slate-500">Ref: {error.digest}</p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={reset}
            className="flex-1 min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-2 cursor-pointer vj-focus"
          >
            <RotateCcw className="w-4 h-4" />
            ลองใหม่อีกครั้ง
          </button>
          <Link
            href="/"
            className="flex-1 min-h-11 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center gap-2 vj-focus"
          >
            <Home className="w-4 h-4" />
            หน้าหลัก
          </Link>
        </div>
      </div>
    </div>
  );
}
