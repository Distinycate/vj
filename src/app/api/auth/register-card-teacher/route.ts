import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { createSession } from '@/lib/server/session';
import { assertSameOrigin, checkRateLimit } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const registerCardTeacherSchema = z.object({
  name: z.string().trim().min(2, 'INVALID_TEACHER_NAME').max(120),
  username: z.string().trim().min(4, 'INVALID_USERNAME').max(80),
  password: z.string().min(4, 'INVALID_PASSWORD').max(200),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown-ip';
    if (!checkRateLimit(`register-card-teacher:${ip}`, 10, 60000)) {
      return NextResponse.json(
        { error: 'ทำรายการบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่' },
        { status: 429 }
      );
    }

    const parsed = registerCardTeacherSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      const code = parsed.error.issues[0]?.message || 'ข้อมูลการสมัครไม่ถูกต้อง';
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
      const message = error?.message || 'ไม่สามารถสมัครบัญชีครูระบบการ์ดได้';
      const status = message.includes('USERNAME_ALREADY_EXISTS') ? 409 : 400;
      return NextResponse.json({ error: message }, { status });
    }

    // Issue real HttpOnly session cookie so card-teacher dashboard APIs work immediately
    await createSession(data.id, 'TEACHER', 'CARD_TEACHER');

    return NextResponse.json(
      { success: true, teacher: data },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Register card teacher POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
