import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { buildMixedBattleQuestions, type RawBattleVocabRow } from '@/lib/battle/questionBuilder';
import {
  buildGrammarBattleQuestions,
  interleaveBattleQuestions,
  normalizeBattleQuestionMode,
  normalizeGrammarScope,
  resolveStepsForScope,
} from '@/lib/battle/grammarQuestionBuilder';

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    await requireRole(['ADMIN', 'TEACHER']);

    const { searchParams } = new URL(request.url);
    const mode = normalizeBattleQuestionMode(searchParams.get('mode'));
    const grammarScope = normalizeGrammarScope(searchParams.get('grammarScope'));

    // Pure Grammar mode — builds directly from the 20-lesson plain-Thai Grammar bank (instant, zero DB wait!)
    if (mode === 'grammar') {
      const grammarQuestions = buildGrammarBattleQuestions(grammarScope, 80);
      if (grammarQuestions.length < 4) {
        return NextResponse.json(
          { error: 'คลังโจทย์ไวยากรณ์ในหัวข้อนี้มีน้อยเกินไปสำหรับสร้างคำถาม Battle' },
          { status: 422 },
        );
      }

      const lessonsCovered = resolveStepsForScope(grammarScope).length;
      return NextResponse.json({
        success: true,
        mode,
        grammarScope,
        questions: grammarQuestions,
        totalStagesCovered: lessonsCovered,
        totalQuestions: grammarQuestions.length,
      });
    }

    // Vocab or Mixed (Vocab + Grammar) mode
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
    const vocabQuestions = buildMixedBattleQuestions(rows, mode === 'mixed' ? 45 : 80);

    const questions =
      mode === 'mixed'
        ? interleaveBattleQuestions(
            vocabQuestions,
            buildGrammarBattleQuestions(grammarScope, 45),
            80,
          )
        : vocabQuestions;

    if (questions.length < 4) {
      return NextResponse.json(
        { error: 'คลังคำถามมีน้อยเกินไปสำหรับสร้างคำถาม Battle' },
        { status: 422 },
      );
    }

    const stagesCovered = new Set(questions.map((q) => q.stageNumber)).size;

    return NextResponse.json({
      success: true,
      mode,
      grammarScope,
      questions,
      totalStagesCovered: stagesCovered,
      totalQuestions: questions.length,
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) {
      return NextResponse.json({ error: 'กรุณาเข้าสู่ระบบครู/แอดมินก่อนเปิดห้อง Battle' }, { status: 401 });
    }
    if (status === 403) {
      return NextResponse.json({ error: 'ไม่มีสิทธิ์เข้าถึงโหมด Battle สำหรับครู' }, { status: 403 });
    }
    console.error('Battle questions API error:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}
