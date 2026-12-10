'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Home, LogIn } from 'lucide-react';
import CardManagementDashboard from '@/components/admin/CardManagementDashboard';
import AdminSubpageShell from '@/components/admin/AdminSubpageShell';

export default function CardAdminPage() {
  const [teacher, setTeacher] = useState<any>(undefined);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('vocab_journey_teacher');
      const parsed = saved ? JSON.parse(saved) : null;
      setTeacher(parsed && ['TEACHER', 'ADMIN'].includes(parsed.role) ? parsed : null);
    } catch {
      setTeacher(null);
    }
  }, []);

  if (teacher === undefined) {
    return <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">กำลังเปิดระบบจัดการการ์ด...</div>;
  }

  if (!teacher) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center">
          <h1 className="text-2xl font-black">กรุณาเข้าใช้งานในฐานะครู</h1>
          <p className="text-slate-400 mt-2">หน้านี้สำหรับบัญชีแอดมินหรือครูระบบหลักเท่านั้น</p>
          <Link href="/admin" prefetch={false} className="w-full mt-6 py-3 bg-indigo-500 hover:bg-indigo-400 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
            <LogIn className="w-5 h-5" /> กลับไปเข้าสู่ระบบแอดมิน
          </Link>
          <Link href="/" prefetch={false} className="w-full mt-2 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
            <Home className="w-5 h-5" /> หน้าเข้าใช้งานหลัก
          </Link>
        </div>
      </div>
    );
  }

  return (
    <AdminSubpageShell activeHref="/admin/cards" pageTitle="จัดการการ์ด">
      <CardManagementDashboard teacher={teacher} embeddedInAdmin />
    </AdminSubpageShell>
  );
}
