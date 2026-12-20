'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="th">
      <body className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center space-y-4">
          <h1 className="text-xl font-bold text-white">ระบบขัดข้องชั่วคราว</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            กรุณากดปุ่มด้านล่างเพื่อโหลดหน้าเว็บใหม่อีกครั้ง
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold cursor-pointer"
          >
            โหลดหน้าใหม่
          </button>
        </div>
      </body>
    </html>
  );
}
