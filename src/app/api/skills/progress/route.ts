import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

const saveSkillSchema = z.object({
  skill: z.enum(['listening', 'speaking', 'reading', 'writing']),
  itemId: z.string().min(1).max(80),
  cefrBand: z.enum(['Pre-A1', 'A1', 'A2', 'B1', 'B2']),
  scorePercent: z.number().int().min(0).max(100),
});

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT', 'TEACHER', 'ADMIN']);

    if (session.role !== 'STUDENT') {
      return NextResponse.json({ success: true, records: [] });
    }

    const { data, error } = await supabaseAdmin
      .from('economy_transactions')
      .select('metadata, created_at')
      .eq('student_id', session.subjectId)
      .eq('source', 'cefr_skill_completion')
      .order('created_at', { ascending: false })
      .range(0, 999);

    if (error) {
      console.error('Skills progress GET error:', error);
      return NextResponse.json({ error: 'โหลดประวัติ 4 ทักษะไม่สำเร็จ' }, { status: 500 });
    }

    const bestByKey = new Map<
      string,
      {
        skill: string;
        itemId: string;
        cefrBand: string;
        scorePercent: number;
        completedAt: string;
      }
    >();

    for (const row of data || []) {
      const m = row.metadata || {};
      if (!m.skill || !m.itemId || !m.cefrBand) continue;
      const key = `${m.skill}:${m.itemId}`;
      const score = Number(m.scorePercent || 0);
      const prev = bestByKey.get(key);
      if (!prev || score > prev.scorePercent) {
        bestByKey.set(key, {
          skill: String(m.skill),
          itemId: String(m.itemId),
          cefrBand: String(m.cefrBand),
          scorePercent: score,
          completedAt: row.created_at,
        });
      }
    }

    return NextResponse.json({
      success: true,
      studentId: session.subjectId,
      records: Array.from(bestByKey.values()),
    });
  } catch (err: any) {
    if (err?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (err?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Skills progress GET unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT', 'TEACHER', 'ADMIN']);

    const raw = await request.json().catch(() => null);
    const parsed = saveSkillSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'ข้อมูลผลฝึกทักษะไม่ถูกต้อง', details: parsed.error.issues },
        { status: 400 }
      );
    }

    if (session.role !== 'STUDENT') {
      return NextResponse.json({ success: true, previewOnly: true });
    }

    const { skill, itemId, cefrBand, scorePercent } = parsed.data;
    const referenceId = `cefr_${skill}_${itemId}_${Date.now()}_${randomUUID().slice(0, 8)}`;
    const isSelfAssessed = skill === 'writing' || skill === 'speaking';

    const { error } = await supabaseAdmin.from('economy_transactions').insert({
      student_id: session.subjectId,
      transaction_type: 'CEFR_SKILL_COMPLETION',
      source: 'cefr_skill_completion',
      reference_id: referenceId,
      coins_delta: 0,
      exp_delta: 0,
      tickets_delta: 0,
      metadata: {
        skill,
        itemId,
        cefrBand,
        scorePercent,
        isSelfAssessed,
        verificationStatus: isSelfAssessed ? 'self_practice' : 'auto_checked',
        practiceOnly: isSelfAssessed,
        researchEligible: false,
      },
    });

    if (error) {
      console.error('Skills progress POST insert failed:', error);
      return NextResponse.json({ error: 'บันทึกผลฝึกทักษะลงฐานข้อมูลไม่สำเร็จ' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    if (err?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (err?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Skills progress POST unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
