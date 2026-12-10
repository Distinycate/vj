'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import GrammarPresentationDeck from '@/components/admin/GrammarPresentationDeck';
import { resolveAdminReturnTarget } from '@/lib/adminNavigation';

export default function AdminTeachPage() {
  const router = useRouter();
  const [returnTarget, setReturnTarget] = useState(() =>
    resolveAdminReturnTarget('', 'school-overview'),
  );

  useEffect(() => {
    setReturnTarget(resolveAdminReturnTarget(window.location.search, 'school-overview'));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-2 md:p-4">
      <GrammarPresentationDeck
        exitLabel={`กลับไปที่ ${returnTarget.label}`}
        onExit={() => router.push(returnTarget.href)}
      />
    </div>
  );
}
