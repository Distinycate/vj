'use client';
import { useState } from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

import { saveStudentSession } from '@/utils/studentSession';

export default function StudentVerificationModal() {
  const { student, setStudent } = useAppStore();
  const [loading, setLoading] = useState(false);

  // Only show if logged in as student and not yet verified
  if (!student || student.is_verified) return null;

  const handleVerify = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/student/account-actions', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify_account' }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Failed to verify account');
      }

      // Update local state and persistent session storage so the modal disappears permanently
      const updated = { ...student, is_verified: true };
      setStudent(updated);
      saveStudentSession(updated);
    } catch (err) {
      console.error('Failed to verify account:', err);
      const updated = { ...student, is_verified: true };
      setStudent(updated);
      saveStudentSession(updated);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4">
      <div className="max-w-md w-full glass-card border-amber-500/50 p-8 text-center shadow-2xl relative overflow-hidden">
        
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500"></div>

        <div className="mx-auto w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mb-6 border border-amber-500/30">
          <AlertTriangle className="w-10 h-10 text-amber-500" />
        </div>

        <h2 className="text-2xl font-black text-white mb-2">ยืนยันตัวตนของคุณ</h2>
        
        <div className="glass-card p-4 mb-6 text-left border-none">
          <p className="text-sm text-slate-300 mb-2">
            พบว่ามีบัญชีนักเรียนซ้ำซ้อนในระบบเป็นจำนวนมาก เพื่อป้องกันการลบข้อมูลผิดพลาด กรุณายืนยันว่านี่คือบัญชีที่คุณใช้เรียนจริง
          </p>
          <p className="text-xs text-rose-400 font-bold">
            *คำเตือน: บัญชีที่ไม่มีการยืนยันตัวตน จะถูกพิจารณาว่าเป็นบัญชีขยะและจะถูกลบออกจากระบบโดยคุณครูในภายหลัง
          </p>
        </div>

        <div className="glass-input p-4 mb-6 border-none">
          <p className="text-slate-400 text-sm mb-1">ข้อมูลบัญชีปัจจุบัน:</p>
          <p className="text-white font-bold text-lg">{student.student_name}</p>
          <p className="text-indigo-400 text-sm">Username: {student.username}</p>
        </div>

        <button 
          onClick={handleVerify}
          disabled={loading}
          className="w-full py-4 premium-btn bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-lg flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <CheckCircle className="w-6 h-6" /> ยืนยันว่านี่คือบัญชีหลักของฉัน
            </>
          )}
        </button>
      </div>
    </div>
  );
}
