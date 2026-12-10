'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import {
  buildAdminHref,
  resolveAdminReturnTarget,
  type AdminSection,
} from '@/lib/adminNavigation';

interface AdminSubpageShellProps {
  activeHref: string;
  pageTitle: string;
  fallbackSection?: AdminSection;
  children: ReactNode;
}

export default function AdminSubpageShell({
  activeHref,
  pageTitle,
  fallbackSection = 'school-overview',
  children,
}: AdminSubpageShellProps) {
  const [returnTarget, setReturnTarget] = useState(() =>
    resolveAdminReturnTarget('', fallbackSection),
  );

  useEffect(() => {
    setReturnTarget(resolveAdminReturnTarget(window.location.search, fallbackSection));
  }, [fallbackSection]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans safe-bottom lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start">
      <AdminSidebar
        activeHref={activeHref}
        classroomId={returnTarget.classroomId}
      />
      <div className="min-w-0 w-full">
        <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-sm px-3 py-2.5 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <Link
                href={returnTarget.href}
                prefetch={false}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs sm:text-sm font-bold text-indigo-700 hover:bg-indigo-100 hover:text-indigo-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>กลับไปที่ {returnTarget.label}</span>
              </Link>

              {returnTarget.section !== 'school-overview' && (
                <Link
                  href={buildAdminHref('school-overview', returnTarget.classroomId)}
                  prefetch={false}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">หน้าหลักแอดมิน</span>
                </Link>
              )}
            </div>

            <nav aria-label="เส้นทางหน้าปัจจุบัน" className="hidden md:flex items-center gap-1.5 text-sm text-slate-500">
              <Link
                href={buildAdminHref('school-overview', returnTarget.classroomId)}
                prefetch={false}
                className="hover:text-indigo-700 transition-colors font-medium"
              >
                ศูนย์ครูและแอดมิน
              </Link>
              <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
              <span className="font-bold text-slate-900">{pageTitle}</span>
            </nav>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
