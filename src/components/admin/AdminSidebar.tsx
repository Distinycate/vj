'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  Activity,
  AlertTriangle,
  Archive,
  BookOpen,
  CalendarDays,
  Gift,
  Globe2,
  GraduationCap,
  House,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldAlert,
  Target,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  buildAdminHref,
  buildAdminSubpageHref,
  getAdminSectionLabel,
  type AdminSection,
} from '@/lib/adminNavigation';

export type { AdminSection };

type MenuItem = { label: string; icon: LucideIcon } & (
  | { section: AdminSection; href?: never }
  | { section?: never; href: string }
);

const groups: { label: string; items: MenuItem[] }[] = [
  { label: 'นักเรียนและห้องเรียน', items: [
    { section: 'school-overview', label: 'ภาพรวมโรงเรียน', icon: LayoutDashboard },
    { section: 'students', label: 'รายชื่อนักเรียน', icon: Users },
    { section: 'overview', label: 'สถิติห้องเรียน', icon: Activity },
    { section: 'weak-words', label: 'คำศัพท์ที่ตอบผิด', icon: BookOpen },
    { section: 'risks', label: 'นักเรียนที่ต้องติดตาม', icon: AlertTriangle },
  ] },
  { label: 'การสอนและวัดผล', items: [
    { href: '/admin/teach', label: 'โหมดสอน Grammar และ O-NET', icon: GraduationCap },
    { href: '/admin/worksheets', label: 'แบบฝึกหัดคำศัพท์', icon: BookOpen },
    { section: 'onet', label: 'วิเคราะห์ผล O-NET', icon: Target },
    { section: 'pre-post', label: 'คะแนนก่อน–หลังเรียน', icon: Activity },
    { section: 'term-archive', label: 'ผลย้อนหลังและ ปพ.5', icon: Archive },
  ] },
  { label: 'กิจกรรมและการ์ด', items: [
    { section: 'events', label: 'กิจกรรมและแก้ 0/ร', icon: CalendarDays },
    { section: 'teams', label: 'Team Battle', icon: Trophy },
    { href: '/admin/cards', label: 'จัดการการ์ด', icon: Gift },
  ] },
  { label: 'จัดการระบบ', items: [
    { href: '/admin/external-network', label: 'โรงเรียนเครือข่าย', icon: Globe2 },
    { href: '/admin/audit', label: 'ตรวจสอบคลังคำศัพท์', icon: ShieldAlert },
    { section: 'settings', label: 'ตั้งค่าระบบ', icon: Settings },
  ] },
];

export function adminSectionLabel(section: AdminSection) {
  return groups.flatMap(group => group.items).find(item => item.section === section)?.label ?? getAdminSectionLabel(section);
}

export default function AdminSidebar({
  current,
  activeHref,
  classroomId,
  onSelect,
  onLogout,
}: {
  current?: AdminSection;
  activeHref?: string;
  classroomId?: string | null;
  onSelect?: (section: AdminSection) => void;
  onLogout?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const row = 'flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-600';
  const activeStyle = ' bg-indigo-50 font-bold text-indigo-700 border border-indigo-200/80';
  const inactive = 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent';

  const handleLogoutClick = async () => {
    if (onLogout) {
      onLogout();
      return;
    }
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
      if (!res.ok) {
        toast.error('ออกจากระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
        return;
      }
    } catch {
      toast.error('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์เพื่อออกจากระบบได้');
      return;
    }
    localStorage.removeItem('vocab_journey_teacher');
    window.location.href = '/admin';
  };

  return (
    <aside className="border-b border-slate-200 bg-white lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-b-0 lg:border-r shadow-2xs" aria-label="พื้นที่นำทาง">
      <button type="button" aria-controls="admin-navigation" aria-expanded={open} onClick={() => setOpen(!open)}
        className="flex min-h-12 w-full items-center gap-3 px-4 text-left text-sm font-bold text-slate-900 lg:hidden cursor-pointer">
        {open ? <X size={20} aria-hidden="true" className="text-indigo-600" /> : <Menu size={20} aria-hidden="true" className="text-indigo-600" />}
        เมนูครูและแอดมิน
      </button>
      <nav id="admin-navigation" aria-label="เมนูครูและแอดมิน" className={open ? 'block px-3 pb-4 lg:p-4' : 'hidden px-3 pb-4 lg:block lg:p-4'}>
        <div className="mb-4 hidden border-b border-slate-200 px-2 pb-4 lg:block">
          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect('school-overview')}
              className="text-left group cursor-pointer w-full"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-sm keep-white">
                  VJ
                </span>
                <div>
                  <p className="font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-tight">Vocab Journey</p>
                  <p className="text-xs text-slate-500">พื้นที่ครูและแอดมิน</p>
                </div>
              </div>
            </button>
          ) : (
            <Link href={buildAdminHref('school-overview', classroomId)} prefetch={false} className="block group">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-sm keep-white">
                  VJ
                </span>
                <div>
                  <p className="font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-tight">Vocab Journey</p>
                  <p className="text-xs text-slate-500">พื้นที่ครูและแอดมิน</p>
                </div>
              </div>
            </Link>
          )}
        </div>
        {groups.map(group => (
          <div key={group.label} className="mb-4">
            <p className="px-3 py-1 text-xs font-bold text-slate-500">{group.label}</p>
            <ul className="space-y-1">
              {group.items.map(({ section, href, label, icon: Icon }) => (
                <li key={section ?? href}>
                  {section ? (
                    onSelect ? (
                      <button
                        type="button"
                        aria-current={current === section ? 'page' : undefined}
                        onClick={() => { setOpen(false); onSelect(section); }}
                        className={row + (current === section ? activeStyle : ' ' + inactive)}
                      >
                        <Icon size={18} className="shrink-0" aria-hidden="true" />{label}
                      </button>
                    ) : (
                      <Link
                        href={buildAdminHref(section, classroomId)}
                        prefetch={false}
                        onClick={() => setOpen(false)}
                        className={row + ' ' + inactive}
                      >
                        <Icon size={18} className="shrink-0" aria-hidden="true" />{label}
                      </Link>
                    )
                  ) : (
                    <Link
                      href={buildAdminSubpageHref(href!, current, classroomId)}
                      prefetch={false}
                      aria-current={activeHref === href ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                      className={row + (activeHref === href ? activeStyle : ' ' + inactive)}
                    >
                      <Icon size={18} className="shrink-0" aria-hidden="true" />{label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="border-t border-slate-200 pt-3 space-y-1">
          <Link href="/" prefetch={false} className={row + ' ' + inactive}><House size={18} aria-hidden="true" />กลับหน้าเข้าใช้งาน</Link>
          <button type="button" onClick={handleLogoutClick} className={row + ' text-rose-700 hover:bg-rose-50 hover:text-rose-800 border border-transparent'}><LogOut size={18} aria-hidden="true" />ออกจากระบบ</button>
        </div>
      </nav>
    </aside>
  );
}
