import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const GACHA_COIN_COST = 200;

const studentCardActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('pull_gacha'),
  }),
  z.object({
    action: z.literal('create_action'),
    cardId: z.uuid(),
    targetId: z.uuid().nullable().optional(),
    metadata: z.record(z.string(), z.unknown()).optional(),
  }),
  z.object({
    action: z.literal('counter_action'),
    logId: z.uuid(),
    cardId: z.uuid(),
  }),
  z.object({
    action: z.literal('execute_random_thief'),
    thiefCardId: z.uuid(),
  }),
  z.object({
    action: z.literal('execute_master_thief'),
    targetId: z.uuid(),
    thiefCardId: z.uuid(),
    targetCardId: z.uuid(),
  }),
  z.object({
    action: z.literal('execute_bomb_card'),
    targetId: z.uuid(),
    bombCardId: z.uuid(),
  }),
  z.object({
    action: z.literal('execute_ninja_card'),
    targetId: z.uuid(),
    ninjaCardId: z.uuid(),
    targetCard1Id: z.uuid(),
    targetCard2Id: z.uuid().nullable().optional(),
  }),
]);

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT']);

    if (session.user.userType === 'EXTERNAL') {
      return NextResponse.json(
        { error: 'บัญชีโรงเรียนเครือข่ายไม่สามารถใช้ระบบการ์ดหรือกาชาของโรงเรียนภายในได้' },
        { status: 403 }
      );
    }

    const parsed = studentCardActionSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'ข้อมูลคำสั่งการ์ดไม่ถูกต้อง' }, { status: 400 });
    }

    const payload = parsed.data;
    const studentId = session.subjectId;
    let rpcResult: { data: any; error: any };

    switch (payload.action) {
      case 'pull_gacha':
        rpcResult = await supabaseAdmin.rpc('pull_gacha_card', {
          p_student_id: studentId,
          p_coin_cost: GACHA_COIN_COST,
        });
        break;
      case 'create_action':
        rpcResult = await supabaseAdmin.rpc('create_card_action', {
          p_attacker_id: studentId,
          p_card_id: payload.cardId,
          p_target_id: payload.targetId || null,
          p_metadata: payload.metadata || {},
        });
        break;
      case 'counter_action':
        rpcResult = await supabaseAdmin.rpc('counter_card_action', {
          p_log_id: payload.logId,
          p_target_id: studentId,
          p_counter_card_id: payload.cardId,
        });
        break;
      case 'execute_random_thief':
        rpcResult = await supabaseAdmin.rpc('execute_random_thief', {
          p_attacker_id: studentId,
          p_thief_card_id: payload.thiefCardId,
        });
        break;
      case 'execute_master_thief':
        rpcResult = await supabaseAdmin.rpc('execute_master_thief', {
          p_attacker_id: studentId,
          p_target_id: payload.targetId,
          p_thief_card_id: payload.thiefCardId,
          p_target_card_id: payload.targetCardId,
        });
        break;
      case 'execute_bomb_card':
        rpcResult = await supabaseAdmin.rpc('execute_bomb_card', {
          p_attacker_id: studentId,
          p_target_id: payload.targetId,
          p_bomb_card_id: payload.bombCardId,
        });
        break;
      case 'execute_ninja_card':
        rpcResult = await supabaseAdmin.rpc('execute_ninja_card', {
          p_attacker_id: studentId,
          p_target_id: payload.targetId,
          p_ninja_card_id: payload.ninjaCardId,
          p_target_card_1_id: payload.targetCard1Id,
          p_target_card_2_id: payload.targetCard2Id ?? null,
        });
        break;
    }

    if (rpcResult.error) {
      return NextResponse.json(
        { error: rpcResult.error.message || 'Card action failed' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: true, data: rpcResult.data },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student card-actions POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
