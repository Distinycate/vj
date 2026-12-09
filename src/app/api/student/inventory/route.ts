import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const consumeInventorySchema = z.object({
  inventoryId: z.uuid(),
  stageId: z.uuid().nullable().optional(),
  questionWord: z.string().max(120).nullable().optional(),
});

export async function GET() {
  try {
    const session = await requireRole(['STUDENT']);

    const { data, error } = await supabaseAdmin
      .from('student_inventory')
      .select('*, items(*)')
      .eq('student_id', session.subjectId)
      .gt('quantity', 0);

    if (error) {
      console.error('Student inventory GET failed:', error.code);
      return NextResponse.json({ error: 'Failed to load inventory' }, { status: 500 });
    }

    return NextResponse.json(
      { success: true, inventory: data || [] },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student inventory GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT']);

    if (session.user.userType === 'EXTERNAL') {
      return NextResponse.json({ error: 'บัญชีนี้ไม่มีไอเทม' }, { status: 403 });
    }

    const parsed = consumeInventorySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid inventory payload' }, { status: 400 });
    }

    const { inventoryId, stageId = null, questionWord = null } = parsed.data;

    const { data: row, error: fetchErr } = await supabaseAdmin
      .from('student_inventory')
      .select('id, item_id, quantity')
      .eq('id', inventoryId)
      .eq('student_id', session.subjectId)
      .maybeSingle();

    if (fetchErr) {
      console.error('Student inventory lookup failed:', fetchErr.code);
      return NextResponse.json({ error: 'Failed to load inventory item' }, { status: 500 });
    }

    if (!row || Number(row.quantity || 0) <= 0) {
      return NextResponse.json({ error: 'ไอเทมนี้หมดแล้ว' }, { status: 409 });
    }

    const currentQty = Number(row.quantity);
    let remaining = 0;

    if (currentQty > 1) {
      const { data: updated, error: updateErr } = await supabaseAdmin
        .from('student_inventory')
        .update({ quantity: currentQty - 1 })
        .eq('id', row.id)
        .eq('student_id', session.subjectId)
        .eq('quantity', currentQty)
        .select('quantity')
        .maybeSingle();

      if (updateErr) {
        console.error('Student inventory decrement failed:', updateErr.code);
        return NextResponse.json({ error: 'Failed to consume item' }, { status: 500 });
      }
      if (!updated) {
        return NextResponse.json({ error: 'จำนวนไอเทมมีการเปลี่ยนแปลง กรุณาลองใหม่' }, { status: 409 });
      }
      remaining = Number(updated.quantity);
    } else {
      const { data: deleted, error: deleteErr } = await supabaseAdmin
        .from('student_inventory')
        .delete()
        .eq('id', row.id)
        .eq('student_id', session.subjectId)
        .eq('quantity', currentQty)
        .select('id')
        .maybeSingle();

      if (deleteErr) {
        console.error('Student inventory delete failed:', deleteErr.code);
        return NextResponse.json({ error: 'Failed to consume item' }, { status: 500 });
      }
      if (!deleted) {
        return NextResponse.json({ error: 'จำนวนไอเทมมีการเปลี่ยนแปลง กรุณาลองใหม่' }, { status: 409 });
      }
      remaining = 0;
    }

    const { error: logErr } = await supabaseAdmin.from('item_usage_logs').insert([
      {
        student_id: session.subjectId,
        item_id: row.item_id,
        stage_id: stageId,
        question_word: questionWord,
      },
    ]);

    if (logErr) {
      console.warn('item_usage_logs insert warning:', logErr.code);
    }

    return NextResponse.json(
      { success: true, remaining },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student inventory POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
