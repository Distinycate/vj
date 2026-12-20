import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireSession } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

const reviewSchema = z.object({
  sessionId: z.uuid(),
}).strict();

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireSession();
    if (session.subjectType !== 'STUDENT') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const raw = await request.json().catch(() => null);
    const parsed = reviewSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: 'ข้อมูลการทบทวนคำผิดไม่ถูกต้อง' }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from('private_assessment_sessions')
      .update({ review_completed_at: new Date().toISOString() })
      .eq('id', parsed.data.sessionId)
      .eq('student_id', session.subjectId)
      .eq('status', 'COMPLETED');

    if (error) {
      if (error.code === '42P01') {
        return NextResponse.json({ error: 'ยังไม่ได้ติดตั้งตารางข้อสอบ private-v1 กรุณาแจ้งผู้ดูแล' }, { status: 503 });
      }
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error?.status === 401 || error?.status === 403) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: error.status });
    }
    console.error('Assessment review error:', error);
    return NextResponse.json({ error: 'บันทึกการทบทวนไม่สำเร็จ' }, { status: 500 });
  }
}
