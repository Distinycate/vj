import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireInternalTeacherRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const behaviorCategorySchema = z.enum([
  'POSITIVE_BEHAVIOR',
  'RESPONSIBILITY',
  'VOLUNTEER',
  'DISCIPLINE',
  'RULE_VIOLATION',
  'OTHER',
]);

const adminCardActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('announce'),
    logId: z.uuid(),
    counterSeconds: z.number().int().min(60).max(86400).optional().default(1800),
  }),
  z.object({
    action: z.literal('resolve'),
    logId: z.uuid(),
    approve: z.boolean(),
    resultText: z.string().max(500).nullable().optional(),
  }),
  z.object({
    action: z.literal('adjust_tickets'),
    studentId: z.uuid(),
    amount: z.number().int().min(-1000).max(1000),
    reason: z.string().trim().min(1).max(300),
    category: behaviorCategorySchema.optional(),
  }),
  z.object({
    action: z.literal('remove_card'),
    studentId: z.uuid(),
    cardId: z.uuid(),
    amount: z.number().int().min(1).max(100).optional().default(1),
    reason: z.string().trim().min(1).max(300).optional().default('ครูริบการ์ดตามระเบียบ'),
    category: behaviorCategorySchema.optional().default('DISCIPLINE'),
  }),
  z.object({
    action: z.literal('adjust_coins'),
    studentId: z.uuid(),
    amount: z.number().int().min(-100000).max(100000),
    reason: z.string().trim().min(1).max(300),
    category: behaviorCategorySchema,
  }),
  z.object({
    action: z.literal('mark_executed'),
    logId: z.uuid(),
  }),
]);

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireInternalTeacherRole(['TEACHER', 'ADMIN', 'CARD_TEACHER']);

    const parsed = adminCardActionSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'ข้อมูลคำสั่งจัดการการ์ดไม่ถูกต้อง' }, { status: 400 });
    }

    const payload = parsed.data;
    const teacherId = session.subjectId;
    let rpcResult: { data: any; error: any };

    switch (payload.action) {
      case 'announce':
        rpcResult = await supabaseAdmin.rpc('announce_card_action', {
          p_log_id: payload.logId,
          p_teacher_id: teacherId,
          p_counter_seconds: payload.counterSeconds,
        });
        break;
      case 'resolve':
        rpcResult = await supabaseAdmin.rpc('resolve_card_action', {
          p_log_id: payload.logId,
          p_teacher_id: teacherId,
          p_approve: payload.approve,
          p_final_result_text: payload.resultText || null,
        });
        break;
      case 'adjust_tickets':
        rpcResult = await supabaseAdmin.rpc('teacher_adjust_student_tickets', {
          p_teacher_id: teacherId,
          p_student_id: payload.studentId,
          p_amount: payload.amount,
          p_reason: payload.reason,
          p_behavior_category: payload.category ?? (payload.amount > 0 ? 'POSITIVE_BEHAVIOR' : 'DISCIPLINE'),
        });
        break;
      case 'remove_card':
        rpcResult = await supabaseAdmin.rpc('teacher_remove_student_card_categorized', {
          p_teacher_id: teacherId,
          p_student_id: payload.studentId,
          p_card_id: payload.cardId,
          p_amount: payload.amount,
          p_reason: payload.reason,
          p_behavior_category: payload.category,
        });
        break;
      case 'adjust_coins':
        rpcResult = await supabaseAdmin.rpc('teacher_adjust_student_coins', {
          p_teacher_id: teacherId,
          p_student_id: payload.studentId,
          p_amount: payload.amount,
          p_reason: payload.reason,
          p_behavior_category: payload.category,
        });
        break;
      case 'mark_executed':
        rpcResult = await supabaseAdmin.rpc('teacher_mark_card_executed', {
          p_teacher_id: teacherId,
          p_log_id: payload.logId,
        });
        break;
    }

    if (rpcResult.error) {
      return NextResponse.json(
        { error: rpcResult.error.message || 'Admin card action failed' },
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
    console.error('Admin card-actions POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
