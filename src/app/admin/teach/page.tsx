'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import GrammarPresentationDeck from '@/components/admin/GrammarPresentationDeck';
import { resolveAdminReturnTarget } from '@/lib/adminNavigation';
import TeacherSessionGuard from '@/components/teacher/TeacherSessionGuard';
import LivePollOverlay from '@/components/teacher/LivePollOverlay';

export default function AdminTeachPage() {
  const router = useRouter();
  const [returnTarget, setReturnTarget] = useState(() =>
    resolveAdminReturnTarget('', 'school-overview'),
  );

  useEffect(() => {
    setReturnTarget(resolveAdminReturnTarget(window.location.search, 'school-overview'));
  }, []);

  return (
    <TeacherSessionGuard>
      <div className="min-h-screen bg-[#070b14] p-2 md:p-4">
      <GrammarPresentationDeck
        exitLabel={`กลับไปที่ ${returnTarget.label}`}
        onExit={() => router.push(returnTarget.href)}
      />
        <LivePollOverlay contextLabel="Smart Teach Board" />
      </div>
    </TeacherSessionGuard>
  );
}
