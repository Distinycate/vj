import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT', 'TEACHER', 'ADMIN', 'EXECUTIVE']);

    const { searchParams } = new URL(request.url);
    const requestedStudentId = searchParams.get('studentId')?.trim();

    // Students can only read their own progress
    const targetStudentId =
      session.role === 'STUDENT'
        ? session.subjectId
        : requestedStudentId || session.subjectId;

    if (session.role === 'STUDENT' && requestedStudentId && requestedStudentId !== session.subjectId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { data: masteryRows, error: masteryErr } = await supabaseAdmin
      .from('grammar_mastery')
      .select('lesson_id, best_score_percent, latest_score_percent, attempts_count, is_mastered, last_attempt_at')
      .eq('student_id', targetStudentId);

    if (!masteryErr && masteryRows) {
      const { data: recentAttempts } = await supabaseAdmin
        .from('grammar_attempts')
        .select('id, lesson_id, mode, game_type, score_percent, correct_count, total_count, incorrect_question_ids, created_at')
        .eq('student_id', targetStudentId)
        .order('created_at', { ascending: false })
        .limit(30);

      return NextResponse.json({
        success: true,
        studentId: targetStudentId,
        mastery: masteryRows,
        recentAttempts: recentAttempts ?? [],
      });
    }

    // Fallback to economy_transactions if grammar_mastery table is not yet migrated
    const { data: txRows, error: txErr } = await supabaseAdmin
      .from('economy_transactions')
      .select('id, metadata, created_at')
      .eq('student_id', targetStudentId)
      .eq('source', 'grammar_kb_attempt')
      .order('created_at', { ascending: false })
      .range(0, 499);

    if (txErr) {
      console.error('Grammar progress GET error:', txErr);
      return NextResponse.json({ error: 'โหลดความก้าวหน้าไม่สำเร็จ' }, { status: 500 });
    }

    const masteryMap = new Map<
      string,
      {
        lesson_id: string;
        best_score_percent: number;
        latest_score_percent: number;
        attempts_count: number;
        is_mastered: boolean;
        last_attempt_at: string;
      }
    >();

    const recentAttempts: Array<{
      id: unknown;
      lesson_id: string;
      mode: string;
      game_type: string | null;
      score_percent: number;
      correct_count: number;
      total_count: number;
      incorrect_question_ids: unknown[];
      created_at: unknown;
    }> = [];

    for (const row of txRows ?? []) {
      const m = (row.metadata ?? {}) as Record<string, unknown>;
      const lessonId = String(m.lessonId || '');
      if (!lessonId) continue;
      const score = Number(m.scorePercent || 0);
      const isMastered = Boolean(m.isMastered);

      if (recentAttempts.length < 30) {
        recentAttempts.push({
          id: row.id,
          lesson_id: lessonId,
          mode: String(m.mode || 'assessment'),
          game_type: m.gameType ? String(m.gameType) : null,
          score_percent: score,
          correct_count: Number(m.correctCount || 0),
          total_count: Number(m.totalCount || 0),
          incorrect_question_ids: Array.isArray(m.incorrectQuestionIds) ? m.incorrectQuestionIds : [],
          created_at: row.created_at,
        });
      }

      const prev = masteryMap.get(lessonId);
      if (!prev) {
        masteryMap.set(lessonId, {
          lesson_id: lessonId,
          best_score_percent: score,
          latest_score_percent: score,
          attempts_count: 1,
          is_mastered: isMastered,
          last_attempt_at: row.created_at,
        });
      } else {
        prev.best_score_percent = Math.max(prev.best_score_percent, score);
        prev.attempts_count += 1;
        prev.is_mastered = prev.is_mastered || isMastered;
      }
    }

    return NextResponse.json({
      success: true,
      studentId: targetStudentId,
      mastery: Array.from(masteryMap.values()),
      recentAttempts,
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Grammar progress GET unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
