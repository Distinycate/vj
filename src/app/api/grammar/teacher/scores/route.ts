import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { UNIFIED_COURSE_PATH } from '@/lib/grammar/unifiedCourseMeta';

function cleanClassroomLabel(gradeLevel?: string | null, roomNumber?: string | null): string {
  if (!gradeLevel && !roomNumber) return 'ไม่ระบุห้อง';
  const cleanGrade = String(gradeLevel || '1').replace(/^ม\.?/, '').trim();
  const cleanRoom = String(roomNumber || '1').trim();
  return `ม.${cleanGrade}/${cleanRoom}`;
}

export interface StudentGrammarScoreRow {
  id: string;
  studentNumber: string;
  name: string;
  room: string;
  scores: Record<number, { best: number; attempts: number; passed: boolean }>;
}

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['TEACHER', 'ADMIN']);

    let studentsQuery = supabaseAdmin
      .from('students')
      .select('id, student_id, username, student_name, grade_level, room_number, classroom_id')
      .order('grade_level', { ascending: true })
      .order('room_number', { ascending: true })
      .order('student_id', { ascending: true })
      .limit(1000);

    if (session.user.classroomId) {
      studentsQuery = studentsQuery.eq('classroom_id', session.user.classroomId);
    }

    const { data: studentRows, error: studentsErr } = await studentsQuery;
    if (studentsErr) {
      console.error('Teacher grammar scores students lookup error:', studentsErr);
      return NextResponse.json(
        { error: 'ไม่สามารถดึงรายชื่อนักเรียนได้' },
        { status: 500 },
      );
    }

    const kbLessonToOrder = new Map<string, number>();
    for (const step of UNIFIED_COURSE_PATH) {
      kbLessonToOrder.set(step.kbLessonId, step.order);
    }
    const lessonIds = Array.from(kbLessonToOrder.keys());
    const studentIds = (studentRows ?? []).map((s) => s.id);

    let warning: string | undefined;
    const masteryByStudent = new Map<
      string,
      Record<number, { best: number; attempts: number; passed: boolean }>
    >();

    if (studentIds.length > 0) {
      const { data: masteryRows, error: masteryErr } = await supabaseAdmin
        .from('grammar_mastery')
        .select('student_id, lesson_id, best_score_percent, attempts_count, is_mastered')
        .in('lesson_id', lessonIds)
        .in('student_id', studentIds);

      if (masteryErr) {
        console.warn('grammar_mastery table unavailable:', masteryErr.message);
        warning = 'ยังไม่ได้รัน migration ตาราง grammar_mastery บน Supabase (รันไฟล์ 20261216100000_vj_grammar_knowledge_base.sql เพื่อเก็บและแสดงคะแนน)';
      } else {
        for (const row of masteryRows ?? []) {
          const order = kbLessonToOrder.get(String(row.lesson_id));
          if (!order) continue;
          const sid = String(row.student_id);
          const best = Number(row.best_score_percent || 0);
          const attempts = Number(row.attempts_count || 0);
          const passed = Boolean(row.is_mastered) || best >= 80;
          if (!masteryByStudent.has(sid)) masteryByStudent.set(sid, {});
          masteryByStudent.get(sid)![order] = { best, attempts, passed };
        }
      }
    }

    const roomSet = new Set<string>();
    const students: StudentGrammarScoreRow[] = (studentRows ?? []).map((s) => {
      const room = cleanClassroomLabel(s.grade_level, s.room_number);
      roomSet.add(room);
      return {
        id: String(s.id),
        studentNumber: String(s.student_id || ''),
        name: String(s.student_name || s.username || 'ไม่ระบุชื่อ'),
        room,
        scores: masteryByStudent.get(String(s.id)) ?? {},
      };
    });

    const rooms = Array.from(roomSet).sort((a, b) => a.localeCompare(b, 'th', { numeric: true }));

    return NextResponse.json({
      success: true,
      rooms,
      students,
      warning,
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Teacher grammar scores GET error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
