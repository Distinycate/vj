import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { buildMixedBattleQuestions, type RawBattleVocabRow } from '@/lib/battle/questionBuilder';

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    await requireRole(['ADMIN', 'TEACHER']);

    const { data, error } = await supabaseAdmin
      .from('vocabulary')
      .select('id, word, meaning, meaning_th, stage_number')
      .eq('is_active', true)
      .gte('stage_number', 1)
      .lte('stage_number', 100)
      .range(0, 1999);

    if (error) {
      console.error('Battle questions load error:', error);
      return NextResponse.json(
        { error: 'ไม่สามารถโหลดคลังคำศัพท์สำหรับโหมด Battle ได้' },
        { status: 500 },
      );
    }

    const rows = (data || []) as RawBattleVocabRow[];
    const questions = buildMixedBattleQuestions(rows, 80);

    if (questions.length < 4) {
      return NextResponse.json(
        { error: 'คลังคำศัพท์มีน้อยเกินไปสำหรับสร้างคำถาม Battle' },
        { status: 422 },
      );
    }

    const stagesCovered = new Set(questions.map((q) => q.stageNumber)).size;

    return NextResponse.json({
      success: true,
      questions,
      totalStagesCovered: stagesCovered,
    });
  } catch (err: any) {
    if (err?.status === 401) {
      return NextResponse.json({ error: 'กรุณาเข้าสู่ระบบครู/แอดมินก่อนเปิดห้อง Battle' }, { status: 401 });
    }
    if (err?.status === 403) {
      return NextResponse.json({ error: 'ไม่มีสิทธิ์เข้าถึงโหมด Battle สำหรับครู' }, { status: 403 });
    }
    console.error('Battle questions API error:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}
