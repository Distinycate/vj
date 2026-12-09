import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Authoritative fallback rewards for built-in daily quests (never trust client-sent reward numbers)
const BUILTIN_QUEST_REWARDS: Record<string, { coins: number; tickets: number }> = {
  '1': { coins: 100, tickets: 0 },
  '2': { coins: 50, tickets: 1 },
  '3': { coins: 150, tickets: 0 },
};

const studentAccountActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('verify_account'),
  }),
  z.object({
    action: z.literal('claim_daily_quest'),
    questId: z.string().trim().min(1).max(80),
  }),
]);

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT']);

    const parsed = studentAccountActionSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid account action payload' }, { status: 400 });
    }

    if (parsed.data.action === 'verify_account') {
      const { error } = await supabaseAdmin.rpc('student_verify_account', {
        p_student_id: session.subjectId,
      });

      if (error) {
        const { error: fallbackErr } = await supabaseAdmin
          .from('students')
          .update({ is_verified: true })
          .eq('id', session.subjectId);
        if (fallbackErr) {
          console.error('Student verify_account failed:', fallbackErr.code);
          return NextResponse.json({ error: 'ไม่สามารถยืนยันบัญชีได้' }, { status: 500 });
        }
      }

      return NextResponse.json(
        { success: true, verified: true },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    // action === 'claim_daily_quest'
    const questId = parsed.data.questId;
    let rewardCoins = 0;
    let rewardTickets = 0;

    if (BUILTIN_QUEST_REWARDS[questId]) {
      rewardCoins = BUILTIN_QUEST_REWARDS[questId].coins;
      rewardTickets = BUILTIN_QUEST_REWARDS[questId].tickets;
    } else {
      const { data: dbQuest, error: questErr } = await supabaseAdmin
        .from('student_daily_quests')
        .select('id, is_claimed, daily_quests(reward_coins, reward_tickets)')
        .eq('id', questId)
        .eq('student_id', session.subjectId)
        .maybeSingle();

      if (questErr || !dbQuest) {
        return NextResponse.json({ error: 'ไม่พบภารกิจประจำวันที่ต้องการรับรางวัล' }, { status: 404 });
      }
      if (dbQuest.is_claimed) {
        return NextResponse.json({ error: 'รับรางวัลภารกิจนี้ไปแล้ว' }, { status: 409 });
      }

      const questMeta = Array.isArray(dbQuest.daily_quests)
        ? dbQuest.daily_quests[0]
        : dbQuest.daily_quests;
      rewardCoins = Math.max(0, Math.min(Number(questMeta?.reward_coins || 0), 500));
      rewardTickets = Math.max(0, Math.min(Number(questMeta?.reward_tickets || 0), 5));

      await supabaseAdmin
        .from('student_daily_quests')
        .update({ is_claimed: true })
        .eq('id', questId)
        .eq('student_id', session.subjectId);
    }

    const { data: rpcData, error: rpcError } = await supabaseAdmin.rpc('claim_mock_quest_reward', {
      p_student_id: session.subjectId,
      p_quest_id: questId,
      p_reward_coins: rewardCoins,
      p_reward_tickets: rewardTickets,
    });

    if (rpcError) {
      if (rpcError.message?.includes('QUEST_ALREADY_CLAIMED_TODAY')) {
        return NextResponse.json({ error: 'รับรางวัลภารกิจนี้ไปแล้ววันนี้' }, { status: 409 });
      }
      console.error('claim_mock_quest_reward RPC failed:', rpcError.message);
      return NextResponse.json({ error: 'ไม่สามารถรับรางวัลได้ กรุณาลองใหม่' }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        newCoins: Number(rpcData?.new_coins ?? 0),
        newTickets: Number(rpcData?.new_tickets ?? 0),
        rewardCoins,
        rewardTickets,
      },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student account-actions POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
