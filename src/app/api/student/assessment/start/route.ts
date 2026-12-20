import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireSession } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';
import { loadAssessmentProgress } from '@/lib/server/assessmentProgress';
import {
  buildPrivateAssessmentQuestions,
  POSTTEST_QUESTION_COUNT,
  PRETEST_QUESTION_COUNT,
  type WrongWordReviewItem,
} from '@/lib/assessmentPrivate';

const startSchema = z.object({
  type: z.enum(['PRE_TEST', 'POST_TEST']),
  stageCheckpoint: z.number().int().min(10).max(100).refine((n) => n % 10 === 0).optional(),
}).strict();

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireSession();
    if (session.subjectType !== 'STUDENT') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const raw = await request.json().catch(() => null);
    const parsed = startSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: 'คำขอเริ่มทำข้อสอบไม่ถูกต้อง' }, { status: 400 });
    }

    const { type, stageCheckpoint } = parsed.data;
    const isExternal = session.user.userType === 'EXTERNAL';
    const state = await loadAssessmentProgress(session.subjectId, isExternal);
    if (!state.epoch) {
      return NextResponse.json({ error: 'ระบบข้อสอบยังไม่พร้อม กรุณาแจ้งผู้ดูแล' }, { status: 503 });
    }

    // For Checkpoint Post-Test: block retry if the previous failed attempt has unreviewed wrong words
    if (type === 'POST_TEST' && stageCheckpoint) {
      const { data: lastFailed, error: failErr } = await supabaseAdmin
        .from('private_assessment_sessions')
        .select('id, wrong_words, review_completed_at, passed, score, total_questions')
        .eq('student_id', session.subjectId)
        .eq('epoch', state.epoch)
        .eq('type', 'POST_TEST')
        .eq('stage_checkpoint', stageCheckpoint)
        .eq('status', 'COMPLETED')
        .order('completed_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (failErr && failErr.code === '42P01') {
        return NextResponse.json({ error: 'ยังไม่ได้ติดตั้งตารางข้อสอบ private-v1 กรุณาแจ้งผู้ดูแล' }, { status: 503 });
      }

      if (lastFailed && lastFailed.passed === false && !lastFailed.review_completed_at) {
        const wrongWords = Array.isArray(lastFailed.wrong_words) ? (lastFailed.wrong_words as WrongWordReviewItem[]) : [];
        if (wrongWords.length > 0) {
          return NextResponse.json(
            {
              success: true,
              reviewRequired: true,
              reviewSessionId: lastFailed.id,
              wrongWordsToReview: wrongWords,
              epoch: state.epoch,
              type,
              stageCheckpoint,
              lastScore: lastFailed.score,
              lastTotal: lastFailed.total_questions,
            },
            { headers: { 'Cache-Control': 'no-store' } }
          );
        }
      }
    }

    // Load active vocabulary on the server only (answer keys stay server-side)
    let vocabQuery = supabaseAdmin
      .from('vocabulary')
      .select('id, word, meaning, meaning_th')
      .eq('is_active', true);

    if (type === 'POST_TEST' && stageCheckpoint) {
      vocabQuery = vocabQuery.lte('stage_number', stageCheckpoint);
    } else if (type === 'POST_TEST') {
      const maxStage = Math.max(1, Number(state.progress?.current_stage || 1));
      vocabQuery = vocabQuery.lte('stage_number', maxStage);
    }

    const { data: vocab, error: vocabErr } = await vocabQuery.limit(200);
    if (vocabErr) throw vocabErr;

    const count = type === 'PRE_TEST' ? PRETEST_QUESTION_COUNT : POSTTEST_QUESTION_COUNT;
    const { publicQuestions, ledger } = buildPrivateAssessmentQuestions(vocab || [], count);
    if (publicQuestions.length === 0) {
      return NextResponse.json({ error: 'คลังคำศัพท์ยังไม่เพียงพอสำหรับสร้างข้อสอบ' }, { status: 503 });
    }

    const attemptId = randomUUID();
    const { error: insertErr } = await supabaseAdmin.from('private_assessment_sessions').insert({
      id: attemptId,
      student_id: session.subjectId,
      epoch: state.epoch,
      type,
      stage_checkpoint: stageCheckpoint ?? null,
      question_ledger: ledger,
      total_questions: ledger.length,
      status: 'ACTIVE',
    });

    if (insertErr) {
      if (insertErr.code === '42P01') {
        return NextResponse.json({ error: 'ยังไม่ได้ติดตั้งตารางข้อสอบ private-v1 กรุณาแจ้งผู้ดูแล' }, { status: 503 });
      }
      throw insertErr;
    }

    return NextResponse.json(
      {
        success: true,
        protocol: 'private-v1',
        reviewRequired: false,
        attemptId,
        epoch: state.epoch,
        type,
        stageCheckpoint: stageCheckpoint ?? null,
        publicQuestions,
        pretests: state.pretests,
        posttests: state.posttests,
        summary: state.summary,
        progress: state.progress,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error: any) {
    if (error?.status === 401 || error?.status === 403) {
      return NextResponse.json({ error: 'ไม่มีสิทธิ์เข้าถึงข้อสอบ กรุณาเข้าสู่ระบบใหม่' }, { status: error.status });
    }
    console.error('Private assessment start error:', error);
    return NextResponse.json({ error: 'เริ่มทำข้อสอบไม่สำเร็จ กรุณาลองใหม่' }, { status: 500 });
  }
}
