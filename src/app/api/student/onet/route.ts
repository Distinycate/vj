import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';
import { getOnetYearConfig } from '@/data/onet/onetData';

const onetSubmitSchema = z.object({
  year: z.number().int().min(2550).max(2580),
  answers: z.record(z.string(), z.any()),
  durationSeconds: z.number().int().min(0).default(0),
});

function cleanClassroomLabel(gradeLevel?: string | null, roomNumber?: string | null): string {
  if (!gradeLevel && !roomNumber) return 'ม.3/1';
  const rawGrade = String(gradeLevel || '3').trim();
  if (rawGrade.includes('/')) {
    const cleanFull = rawGrade.replace(/^ม\.?\s*/, '').replace(/\s+/g, '');
    return `ม.${cleanFull}`;
  }
  const cleanGrade = rawGrade.replace(/^ม\.?\s*/, '').trim();
  const cleanRoom = String(roomNumber || '1').trim();
  return `ม.${cleanGrade}/${cleanRoom}`;
}

function normalizeRoomList(rawRooms: unknown): string[] {
  if (!Array.isArray(rawRooms)) return [];
  return rawRooms
    .map((room) => String(room ?? '').trim())
    .filter(Boolean);
}

function isRoomAllowed(allowedRooms: string[], studentClassroom: string): boolean {
  const normalizedTarget = studentClassroom.replace(/\s+/g, '');
  return allowedRooms.some((room) => {
    const clean = room.replace(/\s+/g, '');
    return clean === 'ALL' || clean === normalizedTarget || `ม.${clean}` === normalizedTarget;
  });
}

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT', 'TEACHER', 'ADMIN']);
    if (
      (session.subjectType === 'TEACHER' && session.teacherType === 'NETWORK') ||
      (session.subjectType === 'STUDENT' && session.user.userType === 'EXTERNAL')
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // 1. Fetch O-NET challenge settings
    const { data: eventRow } = await supabaseAdmin
      .from('events')
      .select('settings')
      .eq('slug', 'onet-challenge')
      .maybeSingle();

    const openYears = eventRow?.settings?.open_years || {
      '2568': { isOpen: true, allowedClassrooms: ['ม.3/1'] },
    };

    const allYears = [2568, 2567, 2566, 2565, 2564, 2563, 2562, 2561, 2560, 2559];

    // Teacher / Admin preview mode: allow inspecting the lobby & every configured exam without writing student progress
    if (session.role !== 'STUDENT') {
      const yearAccess: Record<string, { isOpen: boolean; isAllowed: boolean; allowedClassrooms: string[] }> = {};
      allYears.forEach((y) => {
        const cfg = openYears[String(y)];
        const isOpen = Boolean(cfg?.isOpen ?? cfg?.is_open);
        const allowedClassrooms = normalizeRoomList(cfg?.allowedClassrooms ?? cfg?.allowed_classrooms);
        yearAccess[String(y)] = {
          isOpen,
          isAllowed: Boolean(getOnetYearConfig(y)),
          allowedClassrooms,
        };
      });

      return NextResponse.json({
        success: true,
        isTeacherPreview: true,
        studentClassroom: 'โหมดครูผู้สอน (ดูตัวอย่าง)',
        yearAccess,
        submissions: {},
      });
    }

    // 2. Get student classroom info
    const { data: student, error: sErr } = await supabaseAdmin
      .from('students')
      .select('id, grade_level, room_number, academic_year')
      .eq('id', session.subjectId)
      .single();

    if (sErr || !student) {
      return NextResponse.json({ error: 'ไม่พบข้อมูลนักเรียน' }, { status: 404 });
    }

    const studentClassroom = cleanClassroomLabel(student.grade_level, student.room_number);

    // 3. Fetch student past submissions from economy_transactions
    const { data: txs } = await supabaseAdmin
      .from('economy_transactions')
      .select('metadata, created_at')
      .eq('student_id', session.subjectId)
      .eq('source', 'onet_challenge')
      .order('created_at', { ascending: false });

    const submissionsMap: Record<string, any> = {};
    (txs || []).forEach((tx) => {
      const meta = tx.metadata || {};
      const year = meta.year;
      if (!year || submissionsMap[String(year)]) return;
      submissionsMap[String(year)] = {
        year: Number(year),
        score100: Number(meta.score100 ?? 0),
        correctCount: Number(meta.correctCount ?? 0),
        totalQuestions: Number(meta.totalQuestions ?? 32),
        stars: Number(meta.stars ?? 0),
        isPassed: Boolean(meta.isPassed),
        completedAt: tx.created_at,
      };
    });

    // 4. Compute access status per year (2559 - 2568)
    const yearAccess: Record<string, { isOpen: boolean; isAllowed: boolean; allowedClassrooms: string[] }> = {};

    allYears.forEach((y) => {
      const cfg = openYears[String(y)];
      const isOpen = Boolean(cfg?.isOpen ?? cfg?.is_open);
      const allowedClassrooms = normalizeRoomList(cfg?.allowedClassrooms ?? cfg?.allowed_classrooms);
      const hasExamConfig = Boolean(getOnetYearConfig(y));
      const isAllowed = hasExamConfig && isOpen && isRoomAllowed(allowedClassrooms, studentClassroom);

      yearAccess[String(y)] = {
        isOpen,
        isAllowed,
        allowedClassrooms,
      };
    });

    return NextResponse.json({
      success: true,
      isTeacherPreview: false,
      studentClassroom,
      yearAccess,
      submissions: submissionsMap,
    });
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student ONET GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT']);
    const body = await request.json().catch(() => null);

    const parsed = onetSubmitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'ข้อมูลคำตอบไม่ถูกต้อง', details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { year, answers, durationSeconds } = parsed.data;
    const config = getOnetYearConfig(year);
    if (!config) {
      return NextResponse.json({ error: 'ไม่พบชุดข้อสอบปีที่ระบุ' }, { status: 404 });
    }

    // Check student classroom and year permission
    const { data: student } = await supabaseAdmin
      .from('students')
      .select('id, student_id, student_name, grade_level, room_number')
      .eq('id', session.subjectId)
      .single();

    const studentClassroom = cleanClassroomLabel(student?.grade_level, student?.room_number);

    const { data: eventRow } = await supabaseAdmin
      .from('events')
      .select('settings')
      .eq('slug', 'onet-challenge')
      .maybeSingle();

    const openYears = eventRow?.settings?.open_years || {
      '2568': { isOpen: true, allowedClassrooms: ['ม.3/1'] },
    };

    const yearConfig = openYears[String(year)];
    const isYearOpen = Boolean(yearConfig?.isOpen ?? yearConfig?.is_open);
    const allowedRooms = normalizeRoomList(yearConfig?.allowedClassrooms ?? yearConfig?.allowed_classrooms);
    const hasAccess = isYearOpen && isRoomAllowed(allowedRooms, studentClassroom);

    if (!hasAccess) {
      return NextResponse.json(
        {
          error: `ชุดข้อสอบปี ${year} ยังไม่เปิดให้ห้อง ${studentClassroom} เข้าสอบ (กรุณารอคุณครูเปิดระบบ)`,
        },
        { status: 403 }
      );
    }

    // Evaluate answers
    let correctCount = 0;
    const detailedResults = config.questions.map((q) => {
      const studentAns = answers[String(q.number)];
      let isCorrect = false;

      if (q.type === 'single') {
        isCorrect = String(studentAns || '').toUpperCase() === String(q.correctAnswer).toUpperCase();
      } else if (q.type === 'ordering') {
        // Ordering comparison (array of letters)
        if (Array.isArray(studentAns) && Array.isArray(q.correctAnswer)) {
          isCorrect =
            studentAns.length === q.correctAnswer.length &&
            studentAns.every((val, idx) => String(val).toUpperCase() === String(q.correctAnswer[idx]).toUpperCase());
        }
      }

      if (isCorrect) correctCount++;

      return {
        questionNumber: q.number,
        type: q.type,
        studentAnswer: studentAns || null,
        correctAnswer: q.correctAnswer,
        isCorrect,
        points: q.points,
        explanation: q.explanation || null,
      };
    });

    const totalQuestions = config.questions.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const score100 = Number(((correctCount / totalQuestions) * 100).toFixed(1));

    // Calculate stars
    let stars = 0;
    if (percentage >= 80) stars = 3;
    else if (percentage >= 60) stars = 2;
    else if (percentage >= 40) stars = 1;

    const isPassed = percentage >= 50;

    // Rewards: coins & EXP based on performance
    // กฎรางวัล: ถ้าทำคะแนนได้เกินครึ่ง (>= 50%) รับ 5 ตั๋วสุ่มการ์ดทันที
    const coinsReward = isPassed ? 50 + (stars * 10) : 10;
    const expReward = isPassed ? 100 + (stars * 25) : 25;
    const ticketsReward = isPassed ? 5 : 0;

    // Grant reward via server RPC
    let rewardResult: any = null;
    const compactQuestionResults: Record<string, { isCorrect: boolean; studentAnswer: any; correctAnswer: any }> = {};
    detailedResults.forEach((r) => {
      compactQuestionResults[String(r.questionNumber)] = {
        isCorrect: r.isCorrect,
        studentAnswer: r.studentAnswer,
        correctAnswer: r.correctAnswer,
      };
    });

    try {
      const { data, error } = await supabaseAdmin.rpc('grant_student_reward', {
        p_student_id: session.subjectId,
        p_source: 'onet_challenge',
        p_reference_id: `onet_${year}_${session.subjectId}_${Date.now()}`,
        p_coins_delta: coinsReward,
        p_exp_delta: expReward,
        p_tickets_delta: ticketsReward,
        p_metadata: {
          year,
          correctCount,
          totalQuestions,
          score100,
          stars,
          isPassed,
          durationSeconds,
          answers,
          questionResults: compactQuestionResults,
        },
      });
      if (!error && data) {
        rewardResult = data;
      }
    } catch (e) {
      console.warn('Could not grant reward via RPC:', e);
    }

    // Mark submitted in events table live_progress
    try {
      const { data: eventRow } = await supabaseAdmin
        .from('events')
        .select('settings')
        .eq('slug', 'onet-challenge')
        .maybeSingle();

      const currentSettings = eventRow?.settings || {};
      const liveProgress = currentSettings.live_progress || {};
      const yearProgress = liveProgress[String(year)] || {};

      yearProgress[session.subjectId] = {
        studentId: session.subjectId,
        studentCode: student?.student_id || 'STUDENT',
        studentName: student?.student_name || 'นักเรียน',
        classroom: studentClassroom,
        answers,
        questionResults: compactQuestionResults,
        answeredCount: totalQuestions,
        correctCount,
        totalQuestions,
        score100,
        durationSeconds,
        status: 'submitted',
        updatedAt: new Date().toISOString(),
      };

      liveProgress[String(year)] = yearProgress;
      await supabaseAdmin
        .from('events')
        .update({
          settings: {
            ...currentSettings,
            live_progress: liveProgress,
          },
        })
        .eq('slug', 'onet-challenge');
    } catch (err) {
      console.warn('Failed to update live_progress on submit:', err);
    }

    return NextResponse.json({
      success: true,
      year,
      correctCount,
      totalQuestions,
      score100,
      percentage,
      stars,
      isPassed,
      rewards: {
        coins: coinsReward,
        exp: expReward,
        tickets: ticketsReward,
        currentCoins: rewardResult?.coins ?? null,
        currentExp: rewardResult?.total_exp ?? null,
      },
      results: detailedResults,
    });
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Onet submit error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

