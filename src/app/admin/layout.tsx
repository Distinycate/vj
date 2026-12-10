import type { ReactNode } from 'react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="teacher-theme min-h-screen bg-slate-950 text-slate-100">
      {children}
    </div>
  );
}
