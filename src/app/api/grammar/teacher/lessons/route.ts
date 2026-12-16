import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { validatePublishedLesson } from '@/lib/grammar/validation';
import type { GrammarLesson } from '@/lib/grammar/types';

const upsertLessonSchema = z.object({
  lesson: z.record(z.string(), z.unknown()),
  status: z.enum(['draft', 'reviewed', 'published', 'archived']).optional(),
});

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['TEACHER', 'ADMIN']);

    // Custom lessons stored in DB
    const { data: customRows } = await supabaseAdmin
      .from('grammar_lessons_custom')
      .select('id, curriculum, module_id, lesson_number, status, version, payload, updated_at')
      .order('updated_at', { ascending: false })
      .limit(200);

    // Class-scoped item-error analytics
    let classroomStudentIds: string[] | null = null;
    if (session.user.classroomId) {
      const { data: students } = await supabaseAdmin
        .from('students')
        .select('id')
        .eq('classroom_id', session.user.classroomId);
      classroomStudentIds = (students ?? []).map((s) => s.id);
    }

    let attemptsQuery = supabaseAdmin
      .from('grammar_attempts')
      .select('lesson_id, score_percent, incorrect_question_ids, student_id')
      .order('created_at', { ascending: false })
      .limit(500);

    if (classroomStudentIds && classroomStudentIds.length > 0) {
      attemptsQuery = attemptsQuery.in('student_id', classroomStudentIds);
    }

    const { data: attemptRows } = await attemptsQuery;
    const itemErrorCounts: Record<string, number> = {};
    const lessonStats: Record<string, { attempts: number; avgScore: number; totalScore: number }> = {};

    for (const row of attemptRows ?? []) {
      const lid = String(row.lesson_id);
      if (!lessonStats[lid]) {
        lessonStats[lid] = { attempts: 0, avgScore: 0, totalScore: 0 };
      }
      lessonStats[lid].attempts += 1;
      lessonStats[lid].totalScore += Number(row.score_percent || 0);
      lessonStats[lid].avgScore = Math.round(lessonStats[lid].totalScore / lessonStats[lid].attempts);

      const incorrect = Array.isArray(row.incorrect_question_ids) ? row.incorrect_question_ids : [];
      for (const qid of incorrect) {
        const key = String(qid);
        itemErrorCounts[key] = (itemErrorCounts[key] ?? 0) + 1;
      }
    }

    const topMissedItems = Object.entries(itemErrorCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20)
      .map(([questionId, missCount]) => ({ questionId, missCount }));

    return NextResponse.json({
      success: true,
      customLessons: customRows ?? [],
      lessonStats,
      topMissedItems,
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Teacher grammar GET error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['TEACHER', 'ADMIN']);

    const raw = await request.json().catch(() => null);
    const parsed = upsertLessonSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: 'รูปแบบข้อมูลบทเรียนไม่ถูกต้อง' }, { status: 400 });
    }

    const lesson = parsed.data.lesson as unknown as GrammarLesson;
    if (parsed.data.status) {
      lesson.status = parsed.data.status;
    }

    if (lesson.status === 'published') {
      const validation = validatePublishedLesson(lesson);
      if (!validation.valid) {
        return NextResponse.json(
          {
            error: 'บทเรียนยังไม่ผ่านเกณฑ์ 17 องค์ประกอบสำหรับเผยแพร่',
            validationErrors: validation.errors,
          },
          { status: 400 },
        );
      }
    }

    const { error } = await supabaseAdmin.from('grammar_lessons_custom').upsert(
      {
        id: lesson.id,
        curriculum: lesson.curriculum,
        module_id: lesson.moduleId,
        lesson_number: lesson.lessonNumber,
        status: lesson.status,
        version: lesson.version || 1,
        payload: lesson,
        updated_by: session.subjectId,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    );

    if (error) {
      console.error('Teacher grammar POST upsert error:', error);
      return NextResponse.json(
        { error: 'บันทึกบทเรียนไม่สำเร็จ (ตรวจสอบว่าได้รัน migration ตาราง grammar_lessons_custom แล้ว)' },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, lessonId: lesson.id, status: lesson.status });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Teacher grammar POST error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
