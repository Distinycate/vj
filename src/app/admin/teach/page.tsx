'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import GrammarPresentationDeck from '@/components/admin/GrammarPresentationDeck';
import { resolveAdminReturnTarget } from '@/lib/adminNavigation';
import {
  BBL_ROLE_LABELS,
  getG40LessonByCode,
  resolveG40Target,
  type Curriculum40SubLesson,
} from '@/lib/grammar/curriculum40';
import TeacherSessionGuard from '@/components/teacher/TeacherSessionGuard';
import LivePollOverlay from '@/components/teacher/LivePollOverlay';

export default function AdminTeachPage() {
  const router = useRouter();
  const [returnTarget, setReturnTarget] = useState(() =>
    resolveAdminReturnTarget('', 'school-overview'),
  );
  const [activeLesson, setActiveLesson] = useState<Curriculum40SubLesson | null>(null);
  const [initialUnitNumber, setInitialUnitNumber] = useState<number | undefined>(undefined);
  const [pollHint, setPollHint] = useState(false);

  useEffect(() => {
    const search = window.location.search;
    setReturnTarget(resolveAdminReturnTarget(search, 'school-overview'));
    const params = new URLSearchParams(search);
    const lessonCode = params.get('lesson');
    const matched = lessonCode ? getG40LessonByCode(lessonCode) ?? null : null;
    const target = resolveG40Target(lessonCode);
    setActiveLesson(matched);
    setInitialUnitNumber(target?.teachUnitNumber);
    setPollHint(params.get('poll') === '1');
  }, []);

  const contextLabel = activeLesson
    ? `Smart Teach Board • ${activeLesson.code} ${activeLesson.titleTh}`
    : 'Smart Teach Board';

  return (
    <TeacherSessionGuard>
      <div className="min-h-screen bg-[#070b14] p-2 md:p-4 space-y-2">
        {activeLesson && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#0d1322] border border-slate-800 px-4 py-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span
                className={`px-2.5 py-0.5 rounded-full font-black tabular-nums ${BBL_ROLE_LABELS[activeLesson.bblFocus].className}`}
              >
                {activeLesson.code}
              </span>
              <span className="font-bold text-white">{activeLesson.titleTh}</span>
              <span className="text-slate-400">
                • สี BBL: {BBL_ROLE_LABELS[activeLesson.bblFocus].labelTh}
                {initialUnitNumber ? ` • เปิดสไลด์ Unit ${initialUnitNumber}` : ''}
              </span>
            </div>
            {pollHint && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-200 font-bold">
                พร้อมเปิด Exit Ticket (กดปุ่ม &ldquo;เปิดรับคำตอบสด&rdquo; มุมจอ)
              </span>
            )}
          </div>
        )}
        <GrammarPresentationDeck
          key={initialUnitNumber ?? 'hub'}
          initialUnitNumber={initialUnitNumber}
          exitLabel={`กลับไปที่ ${returnTarget.label}`}
          onExit={() => router.push(returnTarget.href)}
        />
        <LivePollOverlay contextLabel={contextLabel} />
      </div>
    </TeacherSessionGuard>
  );
}
