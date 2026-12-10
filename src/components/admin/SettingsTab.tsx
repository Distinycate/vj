'use client';
import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/ui/AlertDialog';
import {
  Settings,
  CheckCircle2,
  AlertTriangle,
  UserPlus,
  CreditCard,
  Copy,
  Check,
  Sparkles,
  Power,
  KeyRound,
} from 'lucide-react';
import { registerCardTeacher } from '@/utils/cardBattle';

const DEFAULT_SCHOOL_ID = '00000000-0000-0000-0000-000000000001';

type CardTeacherAccount = {
  id: string;
  name: string;
  username: string;
  is_active: boolean;
  created_at?: string;
};

function generateEasyPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let result = '';
  const bytes = new Uint8Array(8);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
    for (let i = 0; i < bytes.length; i += 1) {
      result += chars[bytes[i] % chars.length];
    }
    return result;
  }
  for (let i = 0; i < 8; i += 1) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

export default function SettingsTab({ teacher }: { teacher: any }) {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [schoolId, setSchoolId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  // Admin-only Card Teacher provisioning state
  const isAdmin = teacher?.role === 'ADMIN';
  const [cardTeachers, setCardTeachers] = useState<CardTeacherAccount[]>([]);
  const [loadingCardTeachers, setLoadingCardTeachers] = useState(false);
  const [ctName, setCtName] = useState('');
  const [ctUsername, setCtUsername] = useState('');
  const [ctPassword, setCtPassword] = useState('');
  const [ctBusy, setCtBusy] = useState(false);
  const [ctError, setCtError] = useState('');
  const [createdCredentials, setCreatedCredentials] = useState<{
    name: string;
    username: string;
    password: string;
    mode: 'created' | 'reset';
  } | null>(null);
  const [copiedCreds, setCopiedCreds] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [resettingId, setResettingId] = useState<string | null>(null);
  const [confirmResetAccount, setConfirmResetAccount] = useState<CardTeacherAccount | null>(null);

  const loadCardTeachers = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingCardTeachers(true);
    try {
      const res = await fetch('/api/auth/register-card-teacher', { credentials: 'include' });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setCardTeachers(data.teachers || []);
      }
    } finally {
      setLoadingCardTeachers(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch('/api/admin/system', { credentials: 'include' });
        const data = await res.json().catch(() => ({}));
        setLoading(false);

        if (!res.ok || !data.success) {
          setMessage('เกิดข้อผิดพลาด: อ่านสถานะลงทะเบียนไม่ได้ กรุณาโหลดหน้าใหม่');
          return;
        }

        setSchoolId(data.schoolId || DEFAULT_SCHOOL_ID);
        setIsRegistrationOpen(
          typeof data.isRegistrationOpen === 'boolean' ? data.isRegistrationOpen : null
        );
      } catch {
        setLoading(false);
        setMessage('เกิดข้อผิดพลาด: อ่านสถานะลงทะเบียนไม่ได้ กรุณาโหลดหน้าใหม่');
      }
    }
    loadSettings();
    loadCardTeachers();
  }, [loadCardTeachers]);

  const handleToggleRegistration = async () => {
    if (isRegistrationOpen === null || !schoolId) return;
    setIsSaving(true);
    setMessage('');

    try {
      const newValue = !isRegistrationOpen;

      const res = await fetch('/api/admin/system', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'set_registration_open',
          isOpen: newValue,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'ไม่สามารถเปลี่ยนสถานะการลงทะเบียนได้');
      }

      if (json.schoolId) {
        setSchoolId(String(json.schoolId));
      }

      setIsRegistrationOpen(newValue);
      setMessage(newValue ? 'เปิดระบบลงทะเบียนเรียบร้อยแล้ว' : 'ปิดระบบลงทะเบียนเรียบร้อยแล้ว');
      setTimeout(() => setMessage(''), 3000);
    } catch (err: any) {
      setMessage('เกิดข้อผิดพลาด: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateCardTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    setCtError('');
    setCreatedCredentials(null);
    setCopiedCreds(false);

    const trimmedName = ctName.trim();
    const trimmedUsername = ctUsername.trim();
    const rawPassword = ctPassword.trim();

    if (trimmedName.length < 2) return setCtError('กรุณากรอกชื่อ-นามสกุลครูอย่างน้อย 2 ตัวอักษร');
    if (trimmedUsername.length < 4) return setCtError('Username ต้องมีอย่างน้อย 4 ตัวอักษร');
    if (rawPassword.length < 6) return setCtError('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');

    setCtBusy(true);
    try {
      const created = await registerCardTeacher(trimmedName, trimmedUsername, rawPassword);
      setCreatedCredentials({
        name: created.name || trimmedName,
        username: created.username || trimmedUsername.toLowerCase(),
        password: rawPassword,
        mode: 'created',
      });
      setCtName('');
      setCtUsername('');
      setCtPassword('');
      await loadCardTeachers();
    } catch (err: any) {
      setCtError(err?.message || 'สร้างบัญชีครูระบบการ์ดไม่สำเร็จ');
    } finally {
      setCtBusy(false);
    }
  };

  const handleCopyCredentials = async () => {
    if (!createdCredentials) return;
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const text = [
      `บัญชีครูระบบการ์ด Vocab Journey (${createdCredentials.name})`,
      `ลิงก์เข้าใช้งาน: ${origin}/card-teacher`,
      `Username: ${createdCredentials.username}`,
      `Password: ${createdCredentials.password}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCreds(true);
      setTimeout(() => setCopiedCreds(false), 2500);
    } catch {
      setCtError('คัดลอกอัตโนมัติไม่สำเร็จ กรุณาคัดลอกจากกล่องด้านบน');
    }
  };

  const executeResetCardTeacherPassword = async (account: CardTeacherAccount) => {
    setResettingId(account.id);
    setCtError('');
    setCopiedCreds(false);
    try {
      const res = await fetch('/api/auth/register-card-teacher', {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'reset_password',
          teacherId: account.id,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success || !json.temporaryPassword) {
        throw new Error(json.error || 'รีเซ็ตรหัสผ่านไม่สำเร็จ');
      }
      setCreatedCredentials({
        name: json.teacher?.name || account.name,
        username: json.teacher?.username || account.username,
        password: json.temporaryPassword,
        mode: 'reset',
      });
      toast.success(`รีเซ็ตรหัสผ่านให้ ${account.name} เรียบร้อยแล้ว`);
    } catch (err: any) {
      const msg = err?.message || 'รีเซ็ตรหัสผ่านไม่สำเร็จ';
      setCtError(msg);
      toast.error(msg);
    } finally {
      setResettingId(null);
    }
  };

  const handleResetCardTeacherPassword = (account: CardTeacherAccount) => {
    setConfirmResetAccount(account);
  };

  const handleToggleCardTeacherActive = async (account: CardTeacherAccount) => {
    setTogglingId(account.id);
    setCtError('');
    try {
      const res = await fetch('/api/auth/register-card-teacher', {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teacherId: account.id,
          isActive: !account.is_active,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'เปลี่ยนสถานะบัญชีไม่สำเร็จ');
      }
      await loadCardTeachers();
    } catch (err: any) {
      setCtError(err?.message || 'เปลี่ยนสถานะบัญชีไม่สำเร็จ');
    } finally {
      setTogglingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
          <div className="bg-indigo-500/20 p-2.5 rounded-xl">
            <Settings className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">ตั้งค่าระบบ (System Settings)</h2>
            <p className="text-sm text-slate-400">จัดการการตั้งค่าต่างๆ ของระบบ Vocab Journey</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Registration Setting */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-white font-bold flex items-center gap-2">
                สถานะการลงทะเบียนนักเรียนใหม่
                {isRegistrationOpen === null ? (
                  <span className="text-xs text-slate-400">{loading ? 'กำลังตรวจสอบ…' : 'ไม่ทราบสถานะ'}</span>
                ) : isRegistrationOpen ? (
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">เปิดใช้งาน</span>
                ) : (
                  <span className="text-[10px] bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded-full border border-rose-500/30">ปิดการใช้งาน</span>
                )}
              </h3>
              <p className="text-slate-400 text-sm mt-1">
                หากเปิดระบบ นักเรียนจะสามารถเข้าสู่หน้าลงทะเบียนและสร้างบัญชีใหม่ได้เอง หากมีปัญหา ID ขยะให้ปิดไว้
              </p>
            </div>

            <button
              onClick={handleToggleRegistration}
              disabled={isSaving || isRegistrationOpen === null || !schoolId}
              className={`px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-all min-w-[140px] ${
                isRegistrationOpen
                  ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-slate-950 shadow-emerald-500/20'
              } disabled:opacity-50`}
            >
              {isSaving ? 'กำลังบันทึก...' : isRegistrationOpen === null ? 'ยังเปลี่ยนสถานะไม่ได้' : isRegistrationOpen ? 'ปิดรับลงทะเบียน' : 'เปิดรับลงทะเบียน'}
            </button>
          </div>

          {message && (
            <div className={`p-4 rounded-xl text-sm font-bold flex items-center gap-2 ${
              message.includes('ข้อผิดพลาด') ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'
            }`}>
              {message.includes('ข้อผิดพลาด') ? <AlertTriangle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
              {message}
            </div>
          )}
        </div>
      </div>

      {/* Admin-only Card Teacher Account Provisioning */}
      {isAdmin && (
        <div className="bg-slate-900/60 border border-fuchsia-500/20 rounded-3xl p-6 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="bg-fuchsia-500/20 p-2.5 rounded-xl">
              <CreditCard className="w-6 h-6 text-fuchsia-300" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">สร้างบัญชีครูระบบการ์ด (Admin เท่านั้น)</h2>
              <p className="text-sm text-slate-400">
                สร้างและจัดการบัญชีครูสำหรับเข้าใช้งานหน้า <code className="text-fuchsia-300">/card-teacher</code> โดยปิดการสมัครเองจากภายนอกแล้ว
              </p>
            </div>
          </div>

          <form onSubmit={handleCreateCardTeacher} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">ชื่อ-นามสกุลครู</label>
                <input
                  value={ctName}
                  onChange={(e) => setCtName(e.target.value)}
                  placeholder="เช่น ครูสมศรี ใจดี"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-fuchsia-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">Username (อย่างน้อย 4 ตัว)</label>
                <input
                  value={ctUsername}
                  onChange={(e) => setCtUsername(e.target.value)}
                  placeholder="เช่น teacher_card01"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-fuchsia-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">รหัสผ่าน (อย่างน้อย 6 ตัว)</label>
                <div className="flex gap-2">
                  <input
                    value={ctPassword}
                    onChange={(e) => setCtPassword(e.target.value)}
                    placeholder="กรอกหรือกดสุ่มรหัส"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-fuchsia-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setCtPassword(generateEasyPassword())}
                    title="สุ่มรหัสผ่านอัตโนมัติ"
                    className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-fuchsia-300 text-xs font-bold shrink-0 inline-flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> สุ่ม
                  </button>
                </div>
              </div>
            </div>

            {ctError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{ctError}</span>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={ctBusy}
                className="px-5 py-2.5 rounded-xl bg-fuchsia-500 hover:bg-fuchsia-400 disabled:opacity-50 text-white font-bold text-sm inline-flex items-center gap-2 shadow-lg shadow-fuchsia-500/20"
              >
                <UserPlus className="w-4 h-4" />
                {ctBusy ? 'กำลังสร้างบัญชี...' : 'สร้างบัญชีครูระบบการ์ด'}
              </button>
            </div>
          </form>

          {createdCredentials && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 text-sm">
                <p className="font-bold text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  {createdCredentials.mode === 'reset'
                    ? `รีเซ็ตรหัสผ่านใหม่สำเร็จแล้ว (${createdCredentials.name})`
                    : `สร้างบัญชีครูระบบการ์ดสำเร็จแล้ว (${createdCredentials.name})`}
                </p>
                <p className="text-slate-200">
                  Username: <code className="bg-slate-950 px-2 py-0.5 rounded text-emerald-300">{createdCredentials.username}</code> · Password: <code className="bg-slate-950 px-2 py-0.5 rounded text-amber-300">{createdCredentials.password}</code>
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCredentials}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm inline-flex items-center gap-2 shrink-0"
              >
                {copiedCreds ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedCreds ? 'คัดลอกแล้ว' : 'คัดลอกส่งให้ครู'}
              </button>
            </div>
          )}

          {/* Existing Card Teachers List */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-300">
              รายชื่อบัญชีครูระบบการ์ดทั้งหมด ({cardTeachers.length})
            </h3>
            {loadingCardTeachers ? (
              <div className="text-xs text-slate-400 py-4">กำลังโหลดรายชื่อ...</div>
            ) : cardTeachers.length === 0 ? (
              <div className="text-xs text-slate-500 bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                ยังไม่มีบัญชีครูระบบการ์ดในระบบ
              </div>
            ) : (
              <div className="divide-y divide-slate-800 bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
                {cardTeachers.map((acc) => (
                  <div key={acc.id} className="p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm truncate">{acc.name}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                            acc.is_active
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                          }`}
                        >
                          {acc.is_active ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">@{acc.username}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={resettingId === acc.id}
                        onClick={() => handleResetCardTeacherPassword(acc)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 border bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20 transition-colors disabled:opacity-50"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                        {resettingId === acc.id ? 'กำลังรีเซ็ต...' : 'รีเซ็ตรหัส'}
                      </button>
                      <button
                        type="button"
                        disabled={togglingId === acc.id}
                        onClick={() => handleToggleCardTeacherActive(acc)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 border transition-colors disabled:opacity-50 ${
                          acc.is_active
                            ? 'bg-rose-500/10 text-rose-300 border-rose-500/30 hover:bg-rose-500/20'
                            : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                        }`}
                      >
                        <Power className="w-3.5 h-3.5" />
                        {togglingId === acc.id ? 'กำลังบันทึก...' : acc.is_active ? 'ปิดบัญชี' : 'เปิดบัญชี'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {confirmResetAccount && (
            <ConfirmDialog
              open={true}
              onOpenChange={(open) => {
                if (!open) setConfirmResetAccount(null);
              }}
              title={`รีเซ็ตรหัสผ่านให้ "${confirmResetAccount.name}"?`}
              description={`ระบบจะสร้างรหัสผ่านชั่วคราวใหม่ให้ @${confirmResetAccount.username} และยกเลิกเซสชันเดิมของครูทันที`}
              confirmLabel="รีเซ็ตรหัสผ่าน"
              variant="danger"
              onConfirm={() => {
                const target = confirmResetAccount;
                setConfirmResetAccount(null);
                return executeResetCardTeacherPassword(target);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
