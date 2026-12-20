import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireInternalTeacherRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';
import { enrichStudentsWithLiveMetrics } from '@/lib/server/adminAnalyticsEnricher';

const ALLOWED_STUDENT_PATCH_FIELDS = new Set([
  'student_name',
  'first_name',
  'last_name',
  'grade_level',
  'room_number',
  'student_id',
  'classroom_id',
  'academic_year',
  'is_active',
  'is_verified',
]);

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    await requireInternalTeacherRole(['ADMIN', 'TEACHER', 'CARD_TEACHER', 'EXECUTIVE']);
    const { searchParams } = new URL(request.url);
    const classroomId = searchParams.get('classroomId');
    const userType = searchParams.get('userType');
    const academicYear = searchParams.get('academicYear');
    const isActiveParam = searchParams.get('isActive');
    const includeInactive = searchParams.get('includeInactive') === 'true';
    const fields = searchParams.get('fields');
    const countOnly = searchParams.get('countOnly') === 'true' || fields === 'roster_count' || fields === 'count';
    const rankOnly = fields === 'rank';

    if (countOnly) {
      let countQuery = supabaseAdmin
        .from('students')
        .select('id, classroom_id');

      if (classroomId) {
        countQuery = countQuery.eq('classroom_id', classroomId);
      }
      if (userType) {
        countQuery = countQuery.eq('user_type', userType);
      } else {
        countQuery = countQuery.eq('user_type', 'INTERNAL');
      }
      if (academicYear && academicYear !== 'all') {
        if (academicYear === '2568-T2' || academicYear === '2567-T2') {
          countQuery = countQuery.in('academic_year', ['2568-T2', '2567-T2']);
        } else {
          countQuery = countQuery.eq('academic_year', academicYear);
        }
      }
      if (isActiveParam !== null) {
        countQuery = countQuery.eq('is_active', isActiveParam === 'true');
      } else if (!includeInactive && !academicYear) {
        countQuery = countQuery.eq('is_active', true);
      }

      const { data: countData, error: countError } = await countQuery;
      if (countError) throw countError;

      return NextResponse.json({ success: true, students: countData || [] });
    }

    if (rankOnly) {
      let rankQuery = supabaseAdmin
        .from('students')
        .select('id, student_name, classrooms(class_name), learning_paths(current_rank)')
        .order('student_name', { ascending: true });

      if (classroomId) {
        rankQuery = rankQuery.eq('classroom_id', classroomId);
      }
      if (userType) {
        rankQuery = rankQuery.eq('user_type', userType);
      } else {
        rankQuery = rankQuery.eq('user_type', 'INTERNAL');
      }
      if (academicYear && academicYear !== 'all') {
        if (academicYear === '2568-T2' || academicYear === '2567-T2') {
          rankQuery = rankQuery.in('academic_year', ['2568-T2', '2567-T2']);
        } else {
          rankQuery = rankQuery.eq('academic_year', academicYear);
        }
      }
      if (isActiveParam !== null) {
        rankQuery = rankQuery.eq('is_active', isActiveParam === 'true');
      } else if (!includeInactive) {
        rankQuery = rankQuery.eq('is_active', true);
      }

      const { data: rankData, error: rankError } = await rankQuery;
      if (rankError) throw rankError;

      return NextResponse.json({ success: true, students: rankData || [] });
    }

    let query = supabaseAdmin
      .from('students')
      .select('*, classrooms(class_name), learning_paths(*), analytics_summary(*)')
      .order('student_name', { ascending: true });

    if (classroomId) {
      query = query.eq('classroom_id', classroomId);
    }
    if (userType) {
      query = query.eq('user_type', userType);
    } else {
      query = query.eq('user_type', 'INTERNAL');
    }
    if (academicYear && academicYear !== 'all') {
      if (academicYear === '2568-T2' || academicYear === '2567-T2') {
        query = query.in('academic_year', ['2568-T2', '2567-T2']);
      } else {
        query = query.eq('academic_year', academicYear);
      }
    }
    if (isActiveParam !== null) {
      query = query.eq('is_active', isActiveParam === 'true');
    } else if (!includeInactive) {
      query = query.eq('is_active', true);
    }

    const { data, error } = await query;
    if (error) throw error;

    // Sanitize credentials before returning
    const sanitized = (data || []).map((s: any) => {
      const { password, ...rest } = s;
      return rest;
    });

    const enriched = await enrichStudentsWithLiveMetrics(sanitized);

    return NextResponse.json(
      { success: true, students: enriched },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Admin students GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    assertSameOrigin(request);
    await requireInternalTeacherRole(['TEACHER', 'ADMIN']);

    const studentPatchSchema = z.object({
      studentId: z.string().uuid(),
      updates: z.record(z.string(), z.unknown()).optional(),
    }).passthrough();
    const rawJson = await request.json().catch(() => null);
    const parsed = studentPatchSchema.safeParse(rawJson);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Missing studentId' }, { status: 400 });
    }
    const body = parsed.data;

    const rawUpdates = body.updates && typeof body.updates === 'object' ? body.updates : body;
    const updateFields: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(rawUpdates)) {
      if (ALLOWED_STUDENT_PATCH_FIELDS.has(key)) {
        updateFields[key] = value;
      }
    }

    if (Object.keys(updateFields).length === 0) {
      return NextResponse.json({ error: 'No permitted update fields provided' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('students')
      .update(updateFields)
      .eq('id', body.studentId)
      .eq('user_type', 'INTERNAL')
      .select('*')
      .single();

    if (error) throw error;

    const { password, ...sanitized } = data;
    return NextResponse.json({ success: true, student: sanitized });
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Admin students PATCH error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    assertSameOrigin(request);
    await requireInternalTeacherRole(['ADMIN']);

    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get('studentId');
    if (!studentId) {
      return NextResponse.json({ error: 'Missing studentId' }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from('students')
      .delete()
      .eq('id', studentId)
      .eq('user_type', 'INTERNAL');

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Admin students DELETE error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
