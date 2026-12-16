import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import {
  getAllKbLessons,
  getKbLessonById,
  searchKbLessons,
} from '@/data/grammar/kb/index';
import { stripAssessmentAnswers } from '@/lib/grammar/validation';
import type { GrammarCurriculumId, LessonDifficulty } from '@/lib/grammar/types';

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT', 'TEACHER', 'ADMIN', 'EXECUTIVE']);
    const isStaff = session.role === 'TEACHER' || session.role === 'ADMIN';

    const { searchParams } = new URL(request.url);
    const lessonId = searchParams.get('lessonId')?.trim();

    if (lessonId) {
      const lesson = getKbLessonById(lessonId, isStaff);
      if (!lesson) {
        return NextResponse.json({ error: 'ไม่พบบทเรียนที่ต้องการ' }, { status: 404 });
      }

      // Separate correct answers from client assessment payload for students
      const safeLesson =
        session.role === 'STUDENT'
          ? {
              ...lesson,
              assessment: lesson.assessment.map(stripAssessmentAnswers),
            }
          : lesson;

      return NextResponse.json({ success: true, lesson: safeLesson });
    }

    const curriculum = searchParams.get('curriculum') as GrammarCurriculumId | null;
    const gradeRaw = searchParams.get('grade');
    const difficulty = searchParams.get('difficulty') as LessonDifficulty | null;
    const query = searchParams.get('q') ?? undefined;

    const lessons = searchKbLessons({
      curriculum: curriculum === 'foundation' || curriculum === 'advanced' ? curriculum : undefined,
      grade: gradeRaw ? Number(gradeRaw) : undefined,
      difficulty: difficulty || undefined,
      query,
      includeUnpublished: isStaff,
    });

    const summaries = lessons.map((l) => ({
      id: l.id,
      curriculum: l.curriculum,
      moduleId: l.moduleId,
      lessonNumber: l.lessonNumber,
      title: l.title,
      difficulty: l.difficulty,
      gradeLevels: l.gradeLevels,
      estimatedMinutes: l.estimatedMinutes,
      prerequisites: l.prerequisites,
      status: l.status,
      objectiveCount: l.objectives.length,
      assessmentCount: l.assessment.length,
    }));

    return NextResponse.json({
      success: true,
      total: getAllKbLessons(isStaff).length,
      lessons: summaries,
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Grammar lessons GET error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
