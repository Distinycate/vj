import Link from 'next/link';
import { Compass, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="vj-surface-elevated max-w-md w-full p-8 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
          <Compass className="w-8 h-8" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold text-white">ไม่พบหน้าที่ต้องการ (404)</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            ลิงก์นี้อาจถูกย้ายหรือปิดใช้งานแล้ว กลับไปเริ่มต้นที่หน้าหลักของ Vocab Journey ได้เลย
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold vj-focus"
        >
          <Home className="w-4 h-4" />
          กลับหน้าหลัก
        </Link>
      </div>
    </div>
  );
}
