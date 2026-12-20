import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireSession } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    const session = await requireSession();
    const { searchParams } = new URL(request.url);
    const requestedStudentId = searchParams.get('studentId');

    let targetStudentId = session.subjectId;

    // BOLA & Cross-School Protection
    if (session.subjectType === 'STUDENT') {
      targetStudentId = session.subjectId;
    } else {
      if (!requestedStudentId) {
        return NextResponse.json({ error: 'Missing studentId' }, { status: 400 });
      }
      targetStudentId = requestedStudentId;

      const { data: scopeRow } = await supabaseAdmin
        .from('students')
        .select('id, user_type, classroom_id, classrooms(teacher_id)')
        .eq('id', targetStudentId)
        .maybeSingle();

      if (!scopeRow) {
        return NextResponse.json({ error: 'Student not found' }, { status: 404 });
      }

      if (session.teacherType === 'NETWORK') {
        const cls = Array.isArray(scopeRow.classrooms) ? scopeRow.classrooms[0] : scopeRow.classrooms;
        if (scopeRow.user_type !== 'EXTERNAL' || cls?.teacher_id !== session.subjectId) {
          return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }
      } else if (session.role !== 'ADMIN' && scopeRow.user_type === 'EXTERNAL') {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      }
    }

    const [
      { data: student, error: studentErr },
      { data: learningPath },
      { data: analyticsSummary },
      { data: wrongWords },
      { data: reviewWords },
      { count: totalActiveVocabCount },
    ] = await Promise.all([
      supabaseAdmin
        .from('students')
        .select('id, student_name, username, classroom_id, user_type, school_name, is_active, is_verified, classrooms(class_name)')
        .eq('id', targetStudentId)
        .maybeSingle(),
      supabaseAdmin
        .from('learning_paths')
        .select('*')
        .eq('student_id', targetStudentId)
        .maybeSingle(),
      supabaseAdmin
        .from('analytics_summary')
        .select('*')
        .eq('student_id', targetStudentId)
        .maybeSingle(),
      supabaseAdmin
        .from('wrong_words')
        .select('*, vocabulary(*)')
        .eq('student_id', targetStudentId),
      supabaseAdmin
        .from('user_review_words')
        .select('word_id, mastery_status, mastery_score, review_step, next_review_at')
        .eq('user_id', targetStudentId),
      supabaseAdmin
        .from('vocabulary')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true),
    ]);

    if (studentErr || !student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 });
    }

    // Compute Mastery V2 Breakdown
    const now = new Date();
    let learningCount = 0;
    let familiarCount = 0;
    let masteredCount = 0;
    let dueReviewCount = 0;

    if (reviewWords) {
      for (const r of reviewWords) {
        const status = r.mastery_status || 'LEARNING';
        if (status === 'MASTERED') masteredCount++;
        else if (status === 'FAMILIAR') familiarCount++;
        else learningCount++;

        if (r.next_review_at && new Date(r.next_review_at) <= now) {
          dueReviewCount++;
        }
      }
    }

    const totalUniverse = totalActiveVocabCount || 0;
    const reviewedCount = reviewWords?.length || 0;
    const newCount = Math.max(0, totalUniverse - reviewedCount);

    return NextResponse.json(
      {
        success: true,
        student,
        learningPath: learningPath || null,
        analyticsSummary: analyticsSummary || null,
        wrongWords: wrongWords || [],
        masteryBreakdown: {
          totalUniverse,
          newCount,
          learningCount,
          familiarCount,
          masteredCount,
          dueReviewCount,
        },
      },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student profile GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireSession();
    if (session.subjectType !== 'STUDENT') {
      return NextResponse.json({ error: 'Only students can update profile attributes' }, { status: 403 });
    }

    const profilePatchSchema = z.object({
      avatarSeed: z.string().trim().min(1).max(50).optional(),
      avatarStyle: z.string().trim().min(1).max(50).optional(),
    });
    const body = await request.json().catch(() => null);
    const parsed = profilePatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'No valid updates provided' }, { status: 400 });
    }
    const { avatarSeed, avatarStyle } = parsed.data;

    // Restrict student profile PATCH strictly to cosmetic avatar preferences (never rank/scores)
    const updates: Record<string, string> = {};
    if (avatarSeed) updates.avatar_seed = avatarSeed;
    if (avatarStyle) updates.avatar_style = avatarStyle;

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: 'No valid updates provided' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('learning_paths')
      .update(updates)
      .eq('student_id', session.subjectId)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, learningPath: data });
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student profile PATCH error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

