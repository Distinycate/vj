import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { requireInternalTeacherRole, revokeAllUserSessions } from '@/lib/server/session';
import { assertSameOrigin, checkRateLimit } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const registerCardTeacherSchema = z.object({
  name: z.string().trim().min(2, 'INVALID_TEACHER_NAME').max(120),
  username: z.string().trim().min(4, 'INVALID_USERNAME').max(80),
  password: z.string().min(6, 'INVALID_PASSWORD').max(200),
});

const toggleCardTeacherSchema = z.object({
  teacherId: z.uuid(),
  isActive: z.boolean(),
});

export async function GET() {
  try {
    await requireInternalTeacherRole(['ADMIN']);

    const { data, error } = await supabaseAdmin
      .from('teachers')
      .select('id, name, username, is_active, created_at')
      .eq('role', 'CARD_TEACHER')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: 'ไม่สามารถโหลดรายชื่อครูระบบการ์ดได้' }, { status: 500 });
    }

    return NextResponse.json(
      { success: true, teachers: data || [] },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('List card teachers GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireInternalTeacherRole(['ADMIN']);

    if (!checkRateLimit(`register-card-teacher:${session.subjectId}`, 20, 60000)) {
      return NextResponse.json(
        { error: 'ทำรายการบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่' },
        { status: 429 }
      );
    }

    const parsed = registerCardTeacherSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      const code = parsed.error.issues[0]?.message || 'ข้อมูลการสร้างบัญชีไม่ถูกต้อง';
      return NextResponse.json({ error: code }, { status: 400 });
    }

    const { name, username, password } = parsed.data;
    const hashedPassword = await bcrypt.hash(password, 10);

    const { data, error } = await supabaseAdmin.rpc('register_card_teacher', {
      p_name: name,
      p_username: username,
      p_password: hashedPassword,
    });

    if (error || !data?.id) {
      const message = error?.message || 'ไม่สามารถสร้างบัญชีครูระบบการ์ดได้';
      const status = message.includes('USERNAME_ALREADY_EXISTS') ? 409 : 400;
      return NextResponse.json({ error: message }, { status });
    }

    // Do NOT overwrite the Admin's active session cookie when provisioning a CARD_TEACHER account.
    return NextResponse.json(
      { success: true, teacher: data },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Register card teacher POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    assertSameOrigin(request);
    await requireInternalTeacherRole(['ADMIN']);

    const parsed = toggleCardTeacherSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'ข้อมูลไม่ถูกต้อง' }, { status: 400 });
    }

    const { teacherId, isActive } = parsed.data;
    const { data, error } = await supabaseAdmin
      .from('teachers')
      .update({ is_active: isActive })
      .eq('id', teacherId)
      .eq('role', 'CARD_TEACHER')
      .select('id, name, username, is_active')
      .maybeSingle();

    if (error || !data) {
      return NextResponse.json({ error: 'ไม่พบบัญชีครูระบบการ์ดที่ต้องการแก้ไข' }, { status: 404 });
    }

    if (!isActive) {
      await revokeAllUserSessions(teacherId);
    }

    return NextResponse.json(
      { success: true, teacher: data },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Toggle card teacher PATCH error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
