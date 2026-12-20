import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireInternalTeacherRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';
import { NATIONAL_BENCHMARKS } from '@/data/onet/onetData';

function cleanClassroomLabel(gradeLevel?: string | null, roomNumber?: string | null): string {
  if (!gradeLevel && !roomNumber) return 'ม.3/1';
  const cleanGrade = String(gradeLevel || '3').replace(/^ม\.?/, '').trim();
  const cleanRoom = String(roomNumber || '1').trim();
  return `ม.${cleanGrade}/${cleanRoom}`;
}

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    await requireInternalTeacherRole(['ADMIN', 'TEACHER']);

    // 1. Fetch internal students for current academic year (default to 2568-T2)
    const url = new URL(request.url);
    const targetAcademicYear = url.searchParams.get('academicYear') || '2568-T2';

    let studentQuery = supabaseAdmin
      .from('students')
      .select('id, student_id, student_name, grade_level, room_number, academic_year')
      .eq('user_type', 'INTERNAL');

    if (targetAcademicYear !== 'ALL') {
      if (targetAcademicYear === '2568-T2' || targetAcademicYear === '2567-T2') {
        studentQuery = studentQuery.in('academic_year', ['2568-T2', '2567-T2']);
      } else {
        studentQuery = studentQuery.eq('academic_year', targetAcademicYear);
      }
    }

    const { data: students, error: sErr } = await studentQuery.order('student_id', { ascending: true });

    if (sErr) {
      console.error('Failed to fetch students for ONET admin:', sErr);
      return NextResponse.json({ error: 'Failed to fetch students' }, { status: 500 });
    }

    // 2. Fetch all ONET transactions from economy_transactions
    const { data: txs, error: txErr } = await supabaseAdmin
      .from('economy_transactions')
      .select('student_id, metadata, created_at')
      .eq('source', 'onet_challenge')
      .order('created_at', { ascending: true });

    if (txErr) {
      console.error('Failed to fetch ONET transactions:', txErr);
      return NextResponse.json({ error: 'Failed to fetch ONET records' }, { status: 500 });
    }

    // Group all attempts chronologically per student per year
    // Key: `${student_id}_${year}`
    const attemptsMap: Record<string, any[]> = {};

    (txs || []).forEach((tx) => {
      const meta = tx.metadata || {};
      const year = meta.year;
      if (!year || !tx.student_id) return;

      const key = `${tx.student_id}_${year}`;
      if (!attemptsMap[key]) {
        attemptsMap[key] = [];
      }

      attemptsMap[key].push({
        studentId: tx.student_id,
        year: Number(year),
        score100: Number(meta.score100 ?? 0),
        correctCount: Number(meta.correctCount ?? 0),
        totalQuestions: Number(meta.totalQuestions ?? 32),
        stars: Number(meta.stars ?? 0),
        isPassed: Boolean(meta.isPassed),
        durationSeconds: Number(meta.durationSeconds ?? 0),
        answers: meta.answers || {},
        questionResults: meta.questionResults || {},
        completedAt: tx.created_at,
      });
    });

    // Build rich submission summary with full attempt history and growth delta
    const submissionsMap: Record<string, any> = {};

    Object.entries(attemptsMap).forEach(([key, list]) => {
      // Sort oldest to newest
      list.sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime());

      const numberedAttempts = list.map((item, idx) => ({
        ...item,
        attemptNumber: idx + 1,
      }));

      const firstAttempt = numberedAttempts[0];
      const latestAttempt = numberedAttempts[numberedAttempts.length - 1];
      const scores = numberedAttempts.map((a) => a.score100);
      const maxScore = Math.max(...scores);
      const growthDelta = Number((latestAttempt.score100 - firstAttempt.score100).toFixed(1));

      submissionsMap[key] = {
        ...latestAttempt, // latest attempt as primary
        attemptCount: numberedAttempts.length,
        firstScore: firstAttempt.score100,
        latestScore: latestAttempt.score100,
        maxScore,
        growthDelta,
        isImproved: growthDelta > 0,
        attempts: numberedAttempts,
      };
    });

    // Format classrooms
    const classroomsSet = new Set<string>();
    const formattedStudents = (students || []).map((s) => {
      const roomLabel = cleanClassroomLabel(s.grade_level, s.room_number);
      classroomsSet.add(roomLabel);

      return {
        id: s.id,
        studentId: s.student_id,
        name: s.student_name,
        studentName: s.student_name,
        gradeLevel: s.grade_level,
        roomNumber: s.room_number,
        classroom: roomLabel,
      };
    });

    const classrooms = Array.from(classroomsSet).sort((a, b) =>
      a.localeCompare(b, 'th', { numeric: true })
    );

    // 3. Fetch O-NET challenge settings from events table
    const { data: eventRow, error: eErr } = await supabaseAdmin
      .from('events')
      .select('settings')
      .eq('slug', 'onet-challenge')
      .maybeSingle();

    if (eErr) {
      console.warn('Failed to load onet-challenge event settings:', eErr);
    }

    const rawOpenYears = eventRow?.settings?.open_years || {
      '2568': { isOpen: true, is_open: true, allowedClassrooms: ['ม.3/1'], allowed_classrooms: ['ม.3/1'] },
    };

    const openYears: Record<string, { isOpen: boolean; is_open: boolean; allowedClassrooms: string[]; allowed_classrooms: string[] }> = {};
    Object.entries(rawOpenYears).forEach(([y, val]: [string, any]) => {
      const open = Boolean(val?.isOpen ?? val?.is_open);
      const rooms = Array.isArray(val?.allowedClassrooms)
        ? val.allowedClassrooms
        : Array.isArray(val?.allowed_classrooms)
        ? val.allowed_classrooms
        : [];
      openYears[y] = {
        isOpen: open,
        is_open: open,
        allowedClassrooms: rooms,
        allowed_classrooms: rooms,
      };
    });

    const liveProgress = eventRow?.settings?.live_progress || {};

    return NextResponse.json({
      success: true,
      classrooms,
      students: formattedStudents,
      submissions: submissionsMap,
      benchmarks: NATIONAL_BENCHMARKS,
      openYears,
      liveProgress,
    });
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Admin ONET API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await requireInternalTeacherRole(['ADMIN', 'TEACHER']);

    const onetConfigSchema = z.object({
      year: z.union([z.number().int().min(2550).max(2600), z.string().regex(/^\d{4}$/)]),
      isOpen: z.boolean(),
      allowedClassrooms: z.array(z.string().trim().min(1).max(40)).optional().default([]),
    });
    const body = await request.json().catch(() => null);
    const parsed = onetConfigSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid parameters: year and isOpen are required' }, { status: 400 });
    }
    const { year, isOpen, allowedClassrooms } = parsed.data;

    // Load existing event settings
    const { data: existingEvent } = await supabaseAdmin
      .from('events')
      .select('settings')
      .eq('slug', 'onet-challenge')
      .maybeSingle();

    const existingOpenYears = existingEvent?.settings?.open_years || {};
    const updatedOpenYears = {
      ...existingOpenYears,
      [String(year)]: {
        isOpen: Boolean(isOpen),
        is_open: Boolean(isOpen),
        allowedClassrooms: Array.isArray(allowedClassrooms) ? allowedClassrooms : [],
        allowed_classrooms: Array.isArray(allowedClassrooms) ? allowedClassrooms : [],
      },
    };

    const { error: upsertErr } = await supabaseAdmin.from('events').upsert(
      {
        slug: 'onet-challenge',
        title: 'O-NET English Challenge (ม.3)',
        description: 'ฝึกทำข้อสอบ O-NET ภาษาอังกฤษ ม.3 ย้อนหลัง 10 ปี พร้อมตัดเกรดและเทียบค่าเฉลี่ยระดับประเทศ',
        event_type: 'challenge',
        status: 'active',
        settings: {
          ...(existingEvent?.settings || {}),
          open_years: updatedOpenYears,
        },
      },
      { onConflict: 'slug' }
    );

    if (upsertErr) {
      console.error('Failed to update onet-challenge settings:', upsertErr);
      return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      year: Number(year),
      isOpen: Boolean(isOpen),
      allowedClassrooms: Array.isArray(allowedClassrooms) ? allowedClassrooms : [],
      openYears: updatedOpenYears,
    });
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Admin ONET POST API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

