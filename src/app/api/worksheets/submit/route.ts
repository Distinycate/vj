import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';
import { getWorksheetUnit, calculateWorksheetStars, isWorksheetPassed } from '@/data/worksheets/index';
import { normalizeAnswer } from '@/lib/quizUtils';

const submitWorksheetSchema = z.object({
  unitId: z.string().min(1),
  answers: z.record(z.string(), z.string()),
  questionIds: z.array(z.string().min(1)).min(1).max(30).optional(),
  durationSeconds: z.number().int().min(0).max(14400).optional().default(0),
});

function cleanClassroomLabel(gradeLevel?: string | null, roomNumber?: string | null): string {
  if (!gradeLevel && !roomNumber) return 'ม.1/1';
  const cleanGrade = String(gradeLevel || '1').replace(/^ม\.?/, '').trim();
  const cleanRoom = String(roomNumber || '1').trim();
  return `ม.${cleanGrade}/${cleanRoom}`;
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT', 'TEACHER', 'ADMIN']);
    if (
      (session.subjectType === 'TEACHER' && session.teacherType === 'NETWORK') ||
      (session.subjectType === 'STUDENT' && session.user.userType === 'EXTERNAL')
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const rawBody = await request.json().catch(() => null);
    const parsed = submitWorksheetSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'ข้อมูลคำตอบไม่ถูกต้อง', details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { unitId, answers, questionIds, durationSeconds } = parsed.data;
    const unit = getWorksheetUnit(unitId);
    if (!unit) {
      return NextResponse.json({ error: 'ไม่พบแบบฝึกหัดชุดนี้' }, { status: 404 });
    }

    const isTeacherOrAdmin = session.role === 'ADMIN' || session.role === 'TEACHER';

    // Enforce teacher classroom lock for students
    if (!isTeacherOrAdmin) {
      const [{ data: studentRow }, { data: eventRow }] = await Promise.all([
        supabaseAdmin
          .from('students')
          .select('grade_level, room_number')
          .eq('id', session.subjectId)
          .maybeSingle(),
        supabaseAdmin
          .from('events')
          .select('settings')
          .eq('slug', 'a2-oxford-worksheets')
          .maybeSingle(),
      ]);

      const studentClassroom = cleanClassroomLabel(studentRow?.grade_level, studentRow?.room_number);
      const unlockedUnits: Record<string, { isOpen: boolean; allowedClassrooms: string[] }> =
        eventRow?.settings?.unlocked_units || {};
      const cfg = unlockedUnits[unitId];
      const isOpen = cfg !== undefined ? Boolean(cfg.isOpen) : true;
      const allowedRooms = cfg?.allowedClassrooms || ['ALL'];
      const isAllowed =
        isOpen && (allowedRooms.includes('ALL') || allowedRooms.includes(studentClassroom));

      if (!isAllowed) {
        return NextResponse.json(
          { error: `ใบงานชุด ${unitId} ยังไม่เปิดให้ห้อง ${studentClassroom} ส่งคำตอบ (กรุณารอคุณครูเปิดระบบ)` },
          { status: 403 }
        );
      }
    }

    let correctCount = 0;
    const results: Array<{
      questionId: string;
      prompt: string;
      submitted: string;
      expected: string;
      isCorrect: boolean;
      thaiMeaning?: string;
      explanationTh?: string;
    }> = [];

    const wrongWordsToTrack: Array<{ word: string; meaning: string }> = [];

    const questionMap = new Map(unit.questions.map((q) => [q.id, q]));
    const minExpected = Math.min(10, unit.questions.length);
    const uniqueRequested = questionIds
      ? Array.from(new Set(questionIds))
          .map((id) => questionMap.get(id))
          .filter((q): q is (typeof unit.questions)[number] => Boolean(q))
      : [];
    const targetQuestions =
      uniqueRequested.length >= minExpected ? uniqueRequested : unit.questions;

    for (const q of targetQuestions) {
      const submitted = (answers[q.id] || '').trim();
      const normSub = normalizeAnswer(submitted);
      const normExp = normalizeAnswer(q.answer);

      let isCorrect = Boolean(normSub) && normSub === normExp;

      // Check acceptable alternative forms (e.g. circles / circle)
      if (!isCorrect && q.acceptableAnswers) {
        isCorrect = q.acceptableAnswers.some((alt) => normalizeAnswer(alt) === normSub);
      }

      if (isCorrect) {
        correctCount++;
      } else {
        wrongWordsToTrack.push({
          word: q.answer,
          meaning: q.thaiMeaning || '',
        });
      }

      results.push({
        questionId: q.id,
        prompt: q.prompt,
        submitted: submitted || '(ไม่ได้ตอบ)',
        expected: q.answer,
        isCorrect,
        thaiMeaning: q.thaiMeaning,
        explanationTh: q.explanationTh,
      });
    }

    const totalQuestions = Math.max(1, targetQuestions.length);
    const score = correctCount;
    const maxScore = totalQuestions;
    const accuracy = Math.round((correctCount / totalQuestions) * 100);
    const stars = calculateWorksheetStars(score, maxScore);
    const isPassed = isWorksheetPassed(score, maxScore);

    // Teacher / Admin preview mode: grade answers without mutating student records
    if (isTeacherOrAdmin) {
      return NextResponse.json({
        success: true,
        previewOnly: true,
        unitId,
        score,
        maxScore,
        stars,
        accuracy,
        isPassed,
        earnedCoins: 0,
        earnedExp: 0,
        isFirstTime: false,
        results,
      });
    }

    // Check if student already earned reward for this unit (prevents infinite coin farming)
    const { data: pastSubmissions, error: pastErr } = await supabaseAdmin
      .from('economy_transactions')
      .select('id, coins_delta')
      .eq('student_id', session.subjectId)
      .eq('source', 'worksheet_submission')
      .contains('metadata', { unitId })
      .limit(5);

    if (pastErr) {
      console.error('Worksheet past submission lookup failed:', pastErr);
      return NextResponse.json(
        { error: 'ไม่สามารถตรวจสอบประวัติการส่งใบงานได้ กรุณาลองใหม่อีกครั้ง' },
        { status: 500 }
      );
    }

    const isFirstTime = !pastSubmissions || pastSubmissions.length === 0;
    const hasReceivedRewardBefore = (pastSubmissions || []).some(
      (row) => Number(row.coins_delta || 0) > 0
    );

    // Grant reward only once per unit when achieving at least 1 star (no 0-score or repeat farming)
    const earnedCoins = !hasReceivedRewardBefore
      ? stars >= 2
        ? 30
        : stars === 1
        ? 10
        : 0
      : 0;
    const earnedExp = !hasReceivedRewardBefore
      ? stars >= 2
        ? 50
        : stars === 1
        ? 20
        : 0
      : 0;

    const referenceId = `ws_${unitId}_${Date.now()}_${randomUUID().slice(0, 8)}`;
    const submissionMetadata = {
      unitId,
      title: unit.title,
      grade: unit.grade,
      unitNumber: unit.unitNumber,
      score,
      maxScore,
      stars,
      accuracy,
      isPassed,
      durationSeconds,
      wrongCount: wrongWordsToTrack.length,
      wrongWords: wrongWordsToTrack.slice(0, 15),
    };

    // Atomically award coins/EXP AND persist the submission into economy_transactions via RPC
    const { error: rpcError } = await supabaseAdmin.rpc('grant_student_reward', {
      p_student_id: session.subjectId,
      p_source: 'worksheet_submission',
      p_reference_id: referenceId,
      p_coins_delta: earnedCoins,
      p_exp_delta: earnedExp,
      p_tickets_delta: 0,
      p_metadata: submissionMetadata,
    });

    if (rpcError) {
      // Fallback ONLY if student has no learning_paths row yet: still persist real score row directly with valid schema
      const isMissingPath = String(rpcError.message || '').includes('LEARNING_PATH_NOT_FOUND');
      if (isMissingPath) {
        const { error: directErr } = await supabaseAdmin.from('economy_transactions').insert({
          student_id: session.subjectId,
          transaction_type: 'WORKSHEET_SUBMISSION',
          source: 'worksheet_submission',
          reference_id: referenceId,
          coins_delta: 0,
          exp_delta: 0,
          tickets_delta: 0,
          metadata: submissionMetadata,
        });
        if (directErr) {
          console.error('Worksheet direct fallback insert failed:', directErr);
          return NextResponse.json(
            { error: 'บันทึกคะแนนใบงานลงฐานข้อมูลไม่สำเร็จ กรุณาลองส่งใหม่อีกครั้ง' },
            { status: 500 }
          );
        }
      } else {
        console.error('Worksheet grant_student_reward RPC failed:', rpcError);
        return NextResponse.json(
          { error: 'บันทึกคะแนนใบงานลงฐานข้อมูลไม่สำเร็จ กรุณาลองส่งใหม่อีกครั้ง' },
          { status: 500 }
        );
      }
    }

    // Best-effort sync of matching vocabulary UUIDs into wrong_words (using real table columns)
    if (wrongWordsToTrack.length > 0) {
      try {
        const uniqueLowerWords = Array.from(
          new Set(wrongWordsToTrack.map((w) => w.word.trim().toLowerCase()).filter(Boolean))
        ).slice(0, 10);

        const { data: matchedVocab } = await supabaseAdmin
          .from('vocabulary')
          .select('id, word')
          .in('word', uniqueLowerWords);

        if (matchedVocab && matchedVocab.length > 0) {
          const nowIso = new Date().toISOString();
          await supabaseAdmin.from('wrong_words').upsert(
            matchedVocab.map((v) => ({
              student_id: session.subjectId,
              word_id: v.id,
              error_count: 1,
              last_attempt_at: nowIso,
            })),
            { onConflict: 'student_id,word_id', ignoreDuplicates: false }
          );
        }
      } catch (wwErr) {
        console.warn('Non-blocking worksheet wrong_words sync warning:', wwErr);
      }
    }

    return NextResponse.json({
      success: true,
      unitId,
      score,
      maxScore,
      stars,
      accuracy,
      isPassed,
      earnedCoins,
      earnedExp,
      isFirstTime,
      results,
    });
  } catch (err: any) {
    if (err?.status === 401) return NextResponse.json({ error: 'กรุณาเข้าสู่ระบบก่อนส่งใบงาน' }, { status: 401 });
    if (err?.status === 403) return NextResponse.json({ error: 'ไม่มีสิทธิ์ส่งใบงานชุดนี้' }, { status: 403 });
    console.error('Worksheet submit error:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}
