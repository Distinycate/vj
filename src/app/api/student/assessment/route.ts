import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireSession } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';
import { loadAssessmentProgress } from '@/lib/server/assessmentProgress';
import {
  gradePrivateAssessmentAnswers,
  type PrivateAssessmentLedgerItem,
} from '@/lib/assessmentPrivate';

// STRICT private-v1 schema: NEVER accepts score or totalQuestions from the client!
const submitPrivateAssessmentSchema = z.object({
  attemptId: z.uuid(),
  submissionId: z.uuid(),
  epoch: z.uuid(),
  type: z.enum(['PRE_TEST', 'POST_TEST']),
  stageCheckpoint: z.number().int().min(10).max(100).refine((n) => n % 10 === 0).optional(),
  answers: z.array(
    z.object({
      questionId: z.string().min(1).max(32),
      choiceId: z.string().min(1).max(64),
    }).strict()
  ).min(1).max(500),
  timeSpentSec: z.number().int().min(0).max(86400),
}).strict();

export async function GET() {
  try {
    const session = await requireSession();
    if (session.subjectType !== 'STUDENT') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    const state = await loadAssessmentProgress(session.subjectId, session.user.userType === 'EXTERNAL');
    if (!state.epoch) {
      return NextResponse.json({ error: 'ระบบข้อสอบยังไม่พร้อม กรุณาแจ้งผู้ดูแล' }, { status: 503 });
    }
    return NextResponse.json(state, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error: any) {
    const status = error?.status === 401 || error?.status === 403 ? error.status : 500;
    console.error('Assessment state error:', error);
    return NextResponse.json({ error: 'โหลดสถานะข้อสอบไม่สำเร็จ กรุณาลองใหม่' }, { status });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireSession();
    if (session.subjectType !== 'STUDENT') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const body = await request.json().catch(() => null);
    const parsed = submitPrivateAssessmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'รูปแบบการส่งข้อสอบต้องใช้ private-v1 (ห้ามส่งคะแนนจากฝั่งผู้เรียน)', reload: true },
        { status: 400 }
      );
    }

    const { attemptId, submissionId, epoch, type, stageCheckpoint, answers, timeSpentSec } = parsed.data;

    // 1. Load authoritative private session created by /api/student/assessment/start
    const { data: attemptRow, error: attemptErr } = await supabaseAdmin
      .from('private_assessment_sessions')
      .select('*')
      .eq('id', attemptId)
      .eq('student_id', session.subjectId)
      .maybeSingle();

    if (attemptErr) {
      if (attemptErr.code === '42P01') {
        return NextResponse.json({ error: 'ยังไม่ได้ติดตั้งตารางข้อสอบ private-v1 กรุณาแจ้งผู้ดูแล' }, { status: 503 });
      }
      throw attemptErr;
    }

    if (!attemptRow) {
      return NextResponse.json({ error: 'ไม่พบชุดข้อสอบนี้ กรุณาเริ่มสอบใหม่', reload: true }, { status: 404 });
    }
    if (attemptRow.epoch !== epoch || attemptRow.type !== type || (attemptRow.stage_checkpoint ?? null) !== (stageCheckpoint ?? null)) {
      return NextResponse.json({ error: 'สถานะข้อสอบไม่ตรงกับรอบปัจจุบัน กรุณาโหลดหน้าใหม่', reload: true }, { status: 409 });
    }
    if (attemptRow.status === 'COMPLETED') {
      return NextResponse.json(
        {
          success: true,
          alreadyCompleted: true,
          score: attemptRow.score,
          totalQuestions: attemptRow.total_questions,
          accuracy: attemptRow.accuracy,
          passed: attemptRow.passed,
          wrongWords: attemptRow.wrong_words || [],
          reviewRequired: attemptRow.passed === false && !attemptRow.review_completed_at,
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    // 2. Grade 100% server-side against private question_ledger
    const ledger = Array.isArray(attemptRow.question_ledger)
      ? (attemptRow.question_ledger as PrivateAssessmentLedgerItem[])
      : [];
    const graded = gradePrivateAssessmentAnswers(ledger, answers);

    // 3. Determine locked first_score (research) vs best_score (unlock gate)
    let existingQuery = supabaseAdmin
      .from('private_assessment_sessions')
      .select('score, created_at')
      .eq('student_id', session.subjectId)
      .eq('epoch', epoch)
      .eq('type', type)
      .eq('status', 'COMPLETED')
      .order('created_at', { ascending: true });

    if (type === 'POST_TEST' && stageCheckpoint) {
      existingQuery = existingQuery.eq('stage_checkpoint', stageCheckpoint);
    } else if (type === 'POST_TEST') {
      existingQuery = existingQuery.is('stage_checkpoint', null);
    }

    const { data: priorCompleted } = await existingQuery;
    const priorScores = (priorCompleted || [])
      .map((r) => (typeof r.score === 'number' ? r.score : null))
      .filter((n): n is number => n !== null);

    const firstScore = priorScores.length > 0 ? priorScores[0] : graded.score;
    const bestScore = Math.max(graded.score, ...priorScores);

    // 4. Mark private session COMPLETED atomically with conditional status='ACTIVE'
    const { data: updatedSession, error: updateErr } = await supabaseAdmin
      .from('private_assessment_sessions')
      .update({
        submitted_answers: answers,
        score: graded.score,
        accuracy: graded.accuracy,
        passed: graded.passed,
        wrong_words: graded.wrongWords,
        status: 'COMPLETED',
        completed_at: new Date().toISOString(),
      })
      .eq('id', attemptId)
      .eq('student_id', session.subjectId)
      .eq('status', 'ACTIVE')
      .select('id')
      .maybeSingle();

    if (updateErr) throw updateErr;
    if (!updatedSession) {
      return NextResponse.json({ error: 'ชุดข้อสอบนี้ถูกส่งไปแล้ว กรุณาโหลดหน้าใหม่', reload: true }, { status: 409 });
    }

    // 5. Commit official score to assessment RPC using SERVER-COMPUTED score ONLY
    const args = {
      p_student_id: session.subjectId,
      p_epoch: epoch,
      p_submission_id: submissionId,
      p_score: graded.score,
      p_total: graded.totalQuestions,
      p_duration: timeSpentSec,
    };
    const { data, error } = type === 'POST_TEST' && stageCheckpoint
      ? await supabaseAdmin.rpc('submit_checkpoint_posttest', { ...args, p_checkpoint: stageCheckpoint })
      : await supabaseAdmin.rpc('submit_assessment_v2', { ...args, p_type: type });

    if (error?.message.includes('ASSESSMENT_SEASON_CHANGED')) {
      return NextResponse.json({ error: 'เริ่มรอบการเรียนใหม่แล้ว กรุณาโหลดหน้าใหม่เพื่อรับข้อสอบรอบปัจจุบัน', reload: true }, { status: 409 });
    }
    if (error && /ASSESSMENT_ALREADY_COMPLETE|ASSESSMENT_ID_CONFLICT|PRETEST_REQUIRED|ASSESSMENT_CHECKPOINT_LOCKED/.test(error.message)) {
      return NextResponse.json({ error: 'สถานะข้อสอบเปลี่ยนแล้ว กรุณาโหลดหน้าใหม่', reload: true }, { status: 409 });
    }
    if (error?.code === 'PGRST202') {
      return NextResponse.json({ error: 'ระบบบันทึกผลยังไม่พร้อม กรุณาแจ้งผู้ดูแล' }, { status: 503 });
    }
    if (error) throw error;


    return NextResponse.json({
      ...(data || {}),
      success: true,
      protocol: 'private-v1',
      score: graded.score,
      totalQuestions: graded.totalQuestions,
      accuracy: graded.accuracy,
      passed: graded.passed,
      firstScore,
      bestScore,
      wrongWords: graded.wrongWords,
      reviewRequired: type === 'POST_TEST' && Boolean(stageCheckpoint) && !graded.passed && graded.wrongWords.length > 0,
      reviewSessionId: attemptId,
    });
  } catch (error: any) {
    if (error?.status === 401 || error?.status === 403) {
      return NextResponse.json({ error: 'ไม่มีสิทธิ์บันทึกข้อสอบ กรุณาเข้าสู่ระบบใหม่' }, { status: error.status });
    }
    console.error('Assessment submission error:', error);
    return NextResponse.json({ error: 'บันทึกผลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง' }, { status: 500 });
  }
}
