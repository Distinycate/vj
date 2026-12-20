'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, LogIn } from 'lucide-react';
import CardManagementDashboard from '@/components/admin/CardManagementDashboard';

export default function CardTeacherDashboardPage() {
  const router = useRouter();
  const [teacher, setTeacher] = useState<any>(undefined);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setTeacher(null);
          return;
        }
        const data = await res.json();
        const user = data?.user;
        const role = data?.role ?? user?.role;
        const allowed =
          data?.authenticated &&
          ['CARD_TEACHER', 'TEACHER', 'ADMIN'].includes(role) &&
          user?.teacherType !== 'NETWORK';
        setTeacher(allowed ? { ...user, role } : null);
      })
      .catch(() => {
        if (active) setTeacher(null);
      });
    return () => {
      active = false;
    };
  }, []);

  if (teacher === undefined) {
    return <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">กำลังตรวจสอบสิทธิ์ระบบการ์ด...</div>;
  }

  if (!teacher) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center">
          <h1 className="text-2xl font-black">ยังไม่ได้เข้าสู่ระบบการ์ด</h1>
          <p className="text-slate-400 mt-2">บัญชีครูการ์ดแยกจากระบบแอดมินและระบบวิเคราะห์การเรียน</p>
          <button
            type="button"
            onClick={() => router.push('/card-teacher')}
            className="w-full min-h-11 mt-6 py-3 bg-fuchsia-500 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogIn className="w-5 h-5" /> เข้าสู่ระบบครูการ์ด
          </button>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="w-full min-h-11 mt-2 py-3 bg-slate-800 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> กลับหน้าเข้าใช้งานหลัก
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="teacher-theme">
      <CardManagementDashboard teacher={teacher} />
    </div>
  );
}
