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
    action: z.literal('grant_lore_buff'),
  }),
  z.object({
    action: z.literal('mark_messages_read'),
    messageIds: z.array(z.uuid()).min(1).max(100),
  }),
  z.object({
    action: z.literal('claim_daily_quest'),
    questId: z.string().trim().min(1).max(80),
  }),
]);

export async function GET(request: Request) {
  try {
    const session = await requireRole(['STUDENT']);
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    if (type === 'inbox') {
      const { data, error } = await supabaseAdmin
        .from('student_messages')
        .select('*')
        .eq('student_id', session.subjectId)
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) {
        return NextResponse.json({ error: 'Failed to load messages' }, { status: 500 });
      }
      return NextResponse.json(
        { success: true, messages: data || [] },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    if (type === 'quests') {
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabaseAdmin
        .from('student_daily_quests')
        .select('*, daily_quests(*)')
        .eq('student_id', session.subjectId)
        .eq('quest_date', today);
      if (error) {
        return NextResponse.json({ error: 'Failed to load daily quests' }, { status: 500 });
      }
      return NextResponse.json(
        { success: true, quests: data || [] },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    return NextResponse.json({ error: 'Invalid query type' }, { status: 400 });
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student account-actions GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT']);

    const parsed = studentAccountActionSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid account action payload' }, { status: 400 });
    }

    if (parsed.data.action === 'mark_messages_read') {
      const { error } = await supabaseAdmin
        .from('student_messages')
        .update({ is_read: true })
        .eq('student_id', session.subjectId)
        .in('id', parsed.data.messageIds);
      if (error) {
        return NextResponse.json({ error: 'ไม่สามารถอัปเดตสถานะข้อความได้' }, { status: 500 });
      }
      return NextResponse.json(
        { success: true },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    if (parsed.data.action === 'grant_lore_buff') {
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      const { error } = await supabaseAdmin.from('student_buffs').insert([
        {
          student_id: session.subjectId,
          buff_type: 'PASSIVE_EXP_BOOST',
          multiplier: 1.05,
          expires_at: expiresAt,
        },
      ]);
      if (error) {
        console.error('grant_lore_buff insert failed:', error.code);
        return NextResponse.json({ error: 'ไม่สามารถบันทึกบัฟได้' }, { status: 500 });
      }
      return NextResponse.json(
        { success: true, expiresAt },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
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
