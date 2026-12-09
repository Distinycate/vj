import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireInternalTeacherRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const adminSystemActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('set_registration_open'),
    isOpen: z.boolean(),
  }),
  z.object({
    action: z.literal('purge_unverified'),
    classroomId: z.uuid(),
  }),
  z.object({
    action: z.literal('reset_all_students'),
    confirmation: z.literal('RESET ALL'),
  }),
]);

export async function GET() {
  try {
    await requireInternalTeacherRole(['ADMIN', 'TEACHER']);

    const { data, error } = await supabaseAdmin
      .from('schools')
      .select('id, is_registration_open')
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: 'Failed to load registration settings' }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        schoolId: data?.id ?? null,
        isRegistrationOpen: typeof data?.is_registration_open === 'boolean' ? data.is_registration_open : null,
      },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Admin system GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const parsed = adminSystemActionSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'คำสั่งระบบไม่ถูกต้อง' }, { status: 400 });
    }

    const payload = parsed.data;

    if (payload.action === 'set_registration_open') {
      const session = await requireInternalTeacherRole(['ADMIN', 'TEACHER']);
      const { data, error } = await supabaseAdmin.rpc('teacher_set_registration_open', {
        p_teacher_id: session.subjectId,
        p_is_open: payload.isOpen,
      });

      if (error) {
        return NextResponse.json({ error: error.message || 'ไม่สามารถเปลี่ยนสถานะลงทะเบียนได้' }, { status: 400 });
      }

      return NextResponse.json(
        {
          success: true,
          schoolId: data?.school_id ?? null,
          isRegistrationOpen: payload.isOpen,
        },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    if (payload.action === 'purge_unverified') {
      const session = await requireInternalTeacherRole(['ADMIN', 'TEACHER']);
      const { data, error } = await supabaseAdmin.rpc('teacher_purge_unverified', {
        p_teacher_id: session.subjectId,
        p_classroom_id: payload.classroomId,
      });

      if (error) {
        return NextResponse.json({ error: error.message || 'ไม่สามารถลบบัญชีที่ยังไม่ยืนยันได้' }, { status: 400 });
      }

      return NextResponse.json(
        { success: true, deletedCount: Number(data ?? 0) },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    // action === 'reset_all_students' — strictly ADMIN only
    const session = await requireInternalTeacherRole(['ADMIN']);
    const { error } = await supabaseAdmin.rpc('teacher_reset_all_students', {
      p_teacher_id: session.subjectId,
    });

    if (error) {
      return NextResponse.json({ error: error.message || 'ไม่สามารถรีเซ็ตข้อมูลนักเรียนได้' }, { status: 400 });
    }

    return NextResponse.json(
      { success: true },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Admin system POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
