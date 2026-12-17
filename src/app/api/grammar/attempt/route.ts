import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { getKbLessonById } from '@/data/grammar/kb/index';
import { findPlainThaiQuestionForLessonId } from '@/lib/grammar/plainThaiLessonPack';
import { findUnifiedStepByKbLessonId } from '@/lib/grammar/unifiedCourseMeta';
import { gradeQuestionResponse, type GradeResult } from '@/lib/grammar/validation';
import { getMasteryBand } from '@/lib/grammar/taxonomy';

const attemptSchema = z.object({
  lessonId: z.string().min(4).max(32),
  mode: z.enum(['guided', 'independent', 'assessment', 'game', 'diagnostic']),
  gameType: z
    .enum([
      'word-class-hunter',
      'sentence-builder',
      'phrase-puzzle',
      'syntax-tree-builder',
      'grammar-detective',
      'transformation-challenge',
      'sentence-decoder',
      'grammar-boss-battle',
    ])
    .optional(),
  answers: z
    .array(
      z.object({
        questionId: z.string().min(3),
        answer: z.string(),
      }),
    )
    .min(1),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT', 'TEACHER', 'ADMIN']);

    const raw = await request.json().catch(() => null);
    const parsed = attemptSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'ข้อมูลคำตอบไม่ถูกต้อง', details: parsed.error.issues },
        { status: 400 },
      );
    }

    const { lessonId, mode, gameType, answers } = parsed.data;
    const lesson = getKbLessonById(lessonId, session.role !== 'STUDENT');
    if (!lesson) {
      return NextResponse.json({ error: 'ไม่พบบทเรียน' }, { status: 404 });
    }

    const pool = [
      ...lesson.guidedPractice,
      ...lesson.independentPractice,
      ...lesson.assessment,
    ];
    const qMap = new Map(pool.map((q) => [q.id, q]));

    const results: GradeResult[] = [];
    const objectiveBreakdown: Record<string, { correct: number; total: number }> = {};
    const incorrectQuestionIds: string[] = [];
    let correctCount = 0;

    for (const item of answers) {
      const q = qMap.get(item.questionId);
      if (q) {
        const graded = gradeQuestionResponse(q, item.answer);
        results.push(graded);

        if (!objectiveBreakdown[q.objectiveId]) {
          objectiveBreakdown[q.objectiveId] = { correct: 0, total: 0 };
        }
        objectiveBreakdown[q.objectiveId].total += 1;
        if (graded.isCorrect) {
          correctCount += 1;
          objectiveBreakdown[q.objectiveId].correct += 1;
        } else {
          incorrectQuestionIds.push(q.id);
        }
        continue;
      }

      // Support Plain-Thai 10-question unified practice items (canonical index "0".."3")
      const plainQ = findPlainThaiQuestionForLessonId(lessonId, item.questionId);
      if (!plainQ) continue;

      const submittedIdx = Number(item.answer);
      const isCorrect =
        Number.isInteger(submittedIdx) && submittedIdx === plainQ.correctIndex;
      const objKey = `plain-${lessonId}`;
      results.push({
        questionId: plainQ.id,
        objectiveId: objKey,
        isCorrect,
        submittedAnswer: item.answer,
        acceptedAnswers: [String(plainQ.correctIndex)],
        explanationTh: plainQ.explanation,
      });

      if (!objectiveBreakdown[objKey]) {
        objectiveBreakdown[objKey] = { correct: 0, total: 0 };
      }
      objectiveBreakdown[objKey].total += 1;
      if (isCorrect) {
        correctCount += 1;
        objectiveBreakdown[objKey].correct += 1;
      } else {
        incorrectQuestionIds.push(plainQ.id);
      }
    }

    const totalCount = results.length;
    if (totalCount === 0) {
      return NextResponse.json({ error: 'ไม่พบข้อคำถามที่ตรงกับบทเรียน' }, { status: 400 });
    }

    const scorePercent = Math.round((correctCount / totalCount) * 100);
    const band = getMasteryBand(scorePercent);
    const isUnifiedCore = Boolean(findUnifiedStepByKbLessonId(lessonId));
    const masteryThreshold = isUnifiedCore ? 80 : lesson.masteryThreshold || 85;
    const isMastered = scorePercent >= masteryThreshold;

    // Persist for students (use new grammar tables if migrated, fallback to economy_transactions log)
    let persisted = false;
    if (session.role === 'STUDENT') {
      const { error: attemptErr } = await supabaseAdmin.from('grammar_attempts').insert({
        student_id: session.subjectId,
        lesson_id: lessonId,
        mode,
        game_type: gameType ?? null,
        score_percent: scorePercent,
        correct_count: correctCount,
        total_count: totalCount,
        objective_breakdown: objectiveBreakdown,
        incorrect_question_ids: incorrectQuestionIds,
      });

      if (!attemptErr) {
        persisted = true;
        const { data: existingMastery } = await supabaseAdmin
          .from('grammar_mastery')
          .select('best_score_percent, attempts_count, is_mastered')
          .eq('student_id', session.subjectId)
          .eq('lesson_id', lessonId)
          .maybeSingle();

        const bestScore = Math.max(existingMastery?.best_score_percent ?? 0, scorePercent);
        const attemptsCount = (existingMastery?.attempts_count ?? 0) + 1;
        const mastered = Boolean(existingMastery?.is_mastered) || isMastered;

        await supabaseAdmin.from('grammar_mastery').upsert(
          {
            student_id: session.subjectId,
            lesson_id: lessonId,
            best_score_percent: bestScore,
            latest_score_percent: scorePercent,
            attempts_count: attemptsCount,
            is_mastered: mastered,
            last_attempt_at: new Date().toISOString(),
          },
          { onConflict: 'student_id,lesson_id' },
        );
      } else {
        // Graceful additive fallback using existing economy_transactions table if grammar_* migration not yet applied
        const refId = `grammar_${lessonId}_${mode}_${Date.now()}_${randomUUID().slice(0, 6)}`;
        const { error: fallbackErr } = await supabaseAdmin.from('economy_transactions').insert({
          student_id: session.subjectId,
          transaction_type: 'REWARD',
          amount: 0,
          source: 'grammar_kb_attempt',
          reference_id: refId,
          metadata: {
            lessonId,
            mode,
            gameType: gameType ?? null,
            scorePercent,
            correctCount,
            totalCount,
            isMastered,
            objectiveBreakdown,
            incorrectQuestionIds,
          },
        });
        persisted = !fallbackErr;
      }
    }

    return NextResponse.json({
      success: true,
      lessonId,
      mode,
      scorePercent,
      correctCount,
      totalCount,
      isMastered,
      band,
      objectiveBreakdown,
      incorrectQuestionIds,
      results,
      persisted,
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Grammar attempt POST error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
