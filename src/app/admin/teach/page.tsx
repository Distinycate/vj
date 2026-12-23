'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import TeacherSessionGuard from '@/components/teacher/TeacherSessionGuard';
import LivePollOverlay from '@/components/teacher/LivePollOverlay';
import TeacherCurriculumHub, {
  type TeacherClassroomOption,
} from '@/components/teaching/TeacherCurriculumHub';
import CleanSlidePlayer from '@/components/teaching/CleanSlidePlayer';
import VerbBankModal from '@/components/teaching/VerbBankModal';
import ClassroomStudentWheel from '@/components/teaching/ClassroomStudentWheel';
import { resolveAdminReturnTarget } from '@/lib/adminNavigation';
import {
  loadTeachingLesson,
  resolveLegacyLessonId,
} from '@/data/teaching/curriculum';
import type { TeachingLesson } from '@/data/teaching/types';

const TEACH_PACING_KEY = 'vj_teach_v2_pacing_by_classroom';

const FALLBACK_CLASSROOMS: TeacherClassroomOption[] = [
  { id: 'ม.1/1', label: 'ม.1/1' },
  { id: 'ม.1/2', label: 'ม.1/2' },
  { id: 'ม.2/1', label: 'ม.2/1' },
  { id: 'ม.2/2', label: 'ม.2/2' },
  { id: 'ม.3/1', label: 'ม.3/1' },
  { id: 'ม.3/2', label: 'ม.3/2' },
];

interface ClassroomPacingRecord {
  completedIds: string[];
  lastLessonId: string | null;
}

type PacingStore = Record<string, ClassroomPacingRecord>;

function readPacingStore(): PacingStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(TEACH_PACING_KEY);
    return raw ? (JSON.parse(raw) as PacingStore) : {};
  } catch {
    return {};
  }
}

function writePacingStore(store: PacingStore) {
  try {
    window.localStorage.setItem(TEACH_PACING_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

export default function AdminTeachPage() {
  const router = useRouter();
  const [returnTarget, setReturnTarget] = useState(() =>
    resolveAdminReturnTarget('', 'school-overview')
  );
  const [classrooms, setClassrooms] = useState<TeacherClassroomOption[]>(FALLBACK_CLASSROOMS);
  const [selectedClassroomId, setSelectedClassroomId] = useState<string>(FALLBACK_CLASSROOMS[0].id);
  const [pacing, setPacing] = useState<PacingStore>({});
  const [darkMode, setDarkMode] = useState(false);

  const [activeLesson, setActiveLesson] = useState<TeachingLesson | null>(null);
  const [loadingLesson, setLoadingLesson] = useState(false);

  const [verbBankOpen, setVerbBankOpen] = useState(false);
  const [wheelOpen, setWheelOpen] = useState(false);
  const [livePollSignal, setLivePollSignal] = useState(0);
  const [pollContext, setPollContext] = useState('VJ Teach');
  const [pollDefaultCorrect, setPollDefaultCorrect] = useState<'A' | 'B' | 'C' | 'D' | undefined>(
    undefined
  );

  const openLessonById = useCallback(async (lessonId: string) => {
    setLoadingLesson(true);
    try {
      const loaded = await loadTeachingLesson(lessonId);
      if (loaded) {
        setActiveLesson(loaded);
        setPacing((prev) => {
          const cur = prev[selectedClassroomId] ?? { completedIds: [], lastLessonId: null };
          const next: PacingStore = {
            ...prev,
            [selectedClassroomId]: { ...cur, lastLessonId: loaded.id },
          };
          writePacingStore(next);
          return next;
        });
      }
    } finally {
      setLoadingLesson(false);
    }
  }, [selectedClassroomId]);

  useEffect(() => {
    setPacing(readPacingStore());
    const search = window.location.search;
    setReturnTarget(resolveAdminReturnTarget(search, 'school-overview'));

    const params = new URLSearchParams(search);
    const legacyCode = params.get('lesson');
    const resolvedId = resolveLegacyLessonId(legacyCode);
    if (resolvedId) {
      loadTeachingLesson(resolvedId)
        .then((loaded) => {
          if (loaded) setActiveLesson(loaded);
        })
        .catch(() => undefined);
    }

    // Load real classrooms from existing VJ API (graceful fallback if unavailable)
    fetch('/api/admin/seasons', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const rows = Array.isArray(data?.classrooms) ? data.classrooms : [];
        if (rows.length > 0) {
          const mapped: TeacherClassroomOption[] = rows.map(
            (c: { id: string; class_name?: string; name?: string }) => ({
              id: c.id,
              label: c.class_name || c.name || c.id,
            })
          );
          setClassrooms(mapped);
          setSelectedClassroomId((prev) =>
            mapped.some((m) => m.id === prev) ? prev : mapped[0].id
          );
        }
      })
      .catch(() => undefined);
  }, []);

  const currentRoom = pacing[selectedClassroomId] ?? { completedIds: [], lastLessonId: null };
  const selectedClassroomLabel =
    classrooms.find((c) => c.id === selectedClassroomId)?.label ?? selectedClassroomId;

  const handleToggleCompleted = useCallback(() => {
    if (!activeLesson) return;
    setPacing((prev) => {
      const cur = prev[selectedClassroomId] ?? { completedIds: [], lastLessonId: null };
      const exists = cur.completedIds.includes(activeLesson.id);
      const nextCompleted = exists
        ? cur.completedIds.filter((id) => id !== activeLesson.id)
        : [...cur.completedIds, activeLesson.id];
      const next: PacingStore = {
        ...prev,
        [selectedClassroomId]: {
          completedIds: nextCompleted,
          lastLessonId: activeLesson.id,
        },
      };
      writePacingStore(next);
      return next;
    });
  }, [activeLesson, selectedClassroomId]);

  const handleSlideContextChange = useCallback(
    (label: string, defaultCorrect?: 'A' | 'B' | 'C' | 'D') => {
      setPollContext(label);
      setPollDefaultCorrect(defaultCorrect);
    },
    []
  );

  // Only pass DB classroom UUIDs to /api/admin/students (not fallback labels like "ม.1/1")
  const dbClassroomId = /^[0-9a-f-]{20,}$/i.test(selectedClassroomId) ? selectedClassroomId : null;

  return (
    <TeacherSessionGuard>
      {activeLesson ? (
        <CleanSlidePlayer
          lesson={activeLesson}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((v) => !v)}
          isCompleted={currentRoom.completedIds.includes(activeLesson.id)}
          onToggleCompleted={handleToggleCompleted}
          onOpenVerbBank={() => setVerbBankOpen(true)}
          onOpenWheel={() => setWheelOpen(true)}
          onToggleLivePoll={() => setLivePollSignal((n) => n + 1)}
          onSlideContextChange={handleSlideContextChange}
          onExit={() => setActiveLesson(null)}
        />
      ) : (
        <TeacherCurriculumHub
          classrooms={classrooms}
          selectedClassroomId={selectedClassroomId}
          onSelectClassroom={setSelectedClassroomId}
          completedIds={currentRoom.completedIds}
          lastLessonId={currentRoom.lastLessonId}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((v) => !v)}
          onOpenLesson={openLessonById}
          onOpenVerbBank={() => setVerbBankOpen(true)}
          exitLabel={`กลับไปที่ ${returnTarget.label}`}
          onExit={() => router.push(returnTarget.href)}
        />
      )}

      {loadingLesson && (
        <div className="fixed inset-0 z-50 bg-slate-950/20 backdrop-blur-[1px] flex items-center justify-center">
          <div className="rounded-xl bg-white border border-slate-200 px-5 py-3 text-sm font-bold text-slate-800 shadow-lg">
            กำลังเปิดบทเรียน...
          </div>
        </div>
      )}

      <VerbBankModal open={verbBankOpen} onClose={() => setVerbBankOpen(false)} />

      <ClassroomStudentWheel
        open={wheelOpen}
        onClose={() => setWheelOpen(false)}
        classroomId={dbClassroomId}
        classroomLabel={selectedClassroomLabel}
      />

      <LivePollOverlay
        contextLabel={pollContext}
        externalOpenSignal={livePollSignal}
        defaultCorrectChoice={pollDefaultCorrect}
      />
    </TeacherSessionGuard>
  );
}
