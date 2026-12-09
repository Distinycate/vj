import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireInternalTeacherRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const updateEventStatusSchema = z.object({
  eventId: z.uuid(),
  status: z.enum(['active', 'upcoming', 'completed']),
});

export async function GET(request: Request) {
  try {
    await requireInternalTeacherRole(['ADMIN', 'TEACHER']);
    const { searchParams } = new URL(request.url);
    const topPlayersEventId = searchParams.get('topPlayersForEventId');

    if (topPlayersEventId) {
      const parsedId = z.uuid().safeParse(topPlayersEventId);
      if (!parsedId.success) {
        return NextResponse.json({ error: 'Invalid eventId' }, { status: 400 });
      }

      const { data, error } = await supabaseAdmin
        .from('event_attempts')
        .select('user_id, score, accuracy, students(student_name, student_id)')
        .eq('event_id', parsedId.data)
        .eq('status', 'completed')
        .order('score', { ascending: false })
        .limit(3);

      if (error) {
        return NextResponse.json({ error: 'Failed to load top players' }, { status: 500 });
      }

      return NextResponse.json(
        { success: true, topPlayers: data || [] },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    const { data, error } = await supabaseAdmin
      .from('events')
      .select('id, slug, title, description, theme, event_type, status, created_at, updated_at')
      .neq('event_type', 'remedial_fixed')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: 'Failed to load events' }, { status: 500 });
    }

    return NextResponse.json(
      { success: true, events: data || [] },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Admin events GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    assertSameOrigin(request);
    await requireInternalTeacherRole(['ADMIN', 'TEACHER']);

    const parsed = updateEventStatusSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'ข้อมูลกิจกรรมไม่ถูกต้อง' }, { status: 400 });
    }

    const { eventId, status } = parsed.data;
    const { data, error } = await supabaseAdmin
      .from('events')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', eventId)
      .select('id, status')
      .maybeSingle();

    if (error || !data) {
      return NextResponse.json({ error: 'เปลี่ยนสถานะกิจกรรมไม่สำเร็จ' }, { status: 500 });
    }

    return NextResponse.json(
      { success: true, event: data },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Admin events PATCH error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
