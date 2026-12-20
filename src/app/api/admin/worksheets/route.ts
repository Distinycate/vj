import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireInternalTeacherRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';
import { ALL_WORKSHEETS } from '@/data/worksheets/index';

function cleanClassroomLabel(gradeLevel?: string | null, roomNumber?: string | null): string {
  if (!gradeLevel && !roomNumber) return 'ม.1/1';
  const cleanGrade = String(gradeLevel || '1').replace(/^ม\.?/, '').trim();
  const cleanRoom = String(roomNumber || '1').trim();
  return `ม.${cleanGrade}/${cleanRoom}`;
}

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    await requireInternalTeacherRole(['ADMIN', 'TEACHER']);

    // 1. Fetch internal students
    const { data: students, error: sErr } = await supabaseAdmin
      .from('students')
      .select('id, student_id, student_name, grade_level, room_number')
      .eq('user_type', 'INTERNAL')
      .order('student_id', { ascending: true });

    if (sErr) {
      console.error('Failed to fetch students for worksheet admin:', sErr);
      return NextResponse.json({ error: 'Failed to fetch students' }, { status: 500 });
    }

    // 2. Fetch worksheet unlock settings from events
    const { data: eventRow } = await supabaseAdmin
      .from('events')
      .select('settings')
      .eq('slug', 'a2-oxford-worksheets')
      .maybeSingle();

    const unlockedUnits: Record<string, { isOpen: boolean; allowedClassrooms: string[] }> =
      eventRow?.settings?.unlocked_units || {};

    // 3. Fetch all worksheet submissions from economy_transactions (avoid default 1000-row cap)
    const { data: txs, error: txErr } = await supabaseAdmin
      .from('economy_transactions')
      .select('student_id, metadata, created_at')
      .eq('source', 'worksheet_submission')
      .order('created_at', { ascending: false })
      .range(0, 9999);

    if (txErr) {
      console.error('Failed to fetch worksheet transactions:', txErr);
      return NextResponse.json({ error: 'Failed to fetch worksheet submissions' }, { status: 500 });
    }

    // Map submissions by studentId -> unitId -> submission
    const studentSubmissions: Record<
      string,
      Record<string, { score: number; maxScore: number; stars: number; accuracy: number; completedAt: string }>
    > = {};

    for (const tx of txs || []) {
      const meta = tx.metadata || {};
      const sId = tx.student_id;
      const uId = meta.unitId;
      if (!sId || !uId) continue;

      if (!studentSubmissions[sId]) studentSubmissions[sId] = {};
      if (!studentSubmissions[sId][uId] || (meta.score ?? 0) > studentSubmissions[sId][uId].score) {
        studentSubmissions[sId][uId] = {
          score: Number(meta.score || 0),
          maxScore: Number(meta.maxScore || 1),
          stars: Number(meta.stars || 0),
          accuracy: Number(meta.accuracy || 0),
          completedAt: tx.created_at,
        };
      }
    }

    const classroomsSet = new Set<string>();
    const studentList = (students || []).map((s) => {
      const classroom = cleanClassroomLabel(s.grade_level, s.room_number);
      classroomsSet.add(classroom);
      return {
        id: s.id,
        studentId: s.student_id,
        studentName: s.student_name,
        classroom,
        submissions: studentSubmissions[s.id] || {},
      };
    });

    return NextResponse.json({
      success: true,
      units: ALL_WORKSHEETS.map((u) => ({
        unitId: u.unitId,
        grade: u.grade,
        unitNumber: u.unitNumber,
        title: u.title,
        type: u.type,
        questionCount: u.questions.length,
      })),
      unlockedUnits,
      classrooms: Array.from(classroomsSet).sort(),
      students: studentList,
    });
  } catch (err: any) {
    if (err?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (err?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Worksheets admin GET error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await requireInternalTeacherRole(['ADMIN', 'TEACHER']);

    const worksheetConfigSchema = z.object({
      unitId: z.string().trim().min(1).max(80).optional(),
      unitIds: z.array(z.string().trim().min(1).max(80)).min(1).max(200).optional(),
      isOpen: z.boolean().optional(),
      allowedClassrooms: z.array(z.string().trim().min(1).max(40)).optional(),
    }).refine((v) => Boolean(v.unitId || (v.unitIds && v.unitIds.length > 0)), {
      message: 'Missing unitId or unitIds',
    });
    const body = await request.json().catch(() => null);
    const parsed = worksheetConfigSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Missing unitId or unitIds' }, { status: 400 });
    }

    const { unitId, unitIds, isOpen, allowedClassrooms } = parsed.data;
    const targetUnitIds: string[] = unitIds || (unitId ? [unitId] : []);
    const openStatus = Boolean(isOpen);
    const rooms = Array.isArray(allowedClassrooms) && allowedClassrooms.length > 0 ? allowedClassrooms : ['ALL'];

    // Get or create event row for a2-oxford-worksheets
    const { data: eventRow } = await supabaseAdmin
      .from('events')
      .select('id, settings')
      .eq('slug', 'a2-oxford-worksheets')
      .maybeSingle();

    const currentSettings = eventRow?.settings || {};
    const unlockedUnits = { ...(currentSettings.unlocked_units || {}) };

    for (const id of targetUnitIds) {
      unlockedUnits[id] = {
        isOpen: openStatus,
        allowedClassrooms: rooms,
      };
    }

    const nextSettings = {
      ...currentSettings,
      unlocked_units: unlockedUnits,
    };

    if (eventRow) {
      const { error: updErr } = await supabaseAdmin
        .from('events')
        .update({
          settings: nextSettings,
          updated_at: new Date().toISOString(),
        })
        .eq('id', eventRow.id);
      if (updErr) {
        console.error('Failed to update worksheet unlock settings:', updErr);
        return NextResponse.json({ error: 'บันทึกสถานะการเปิด-ปิดใบงานไม่สำเร็จ' }, { status: 500 });
      }
    } else {
      const { error: insErr } = await supabaseAdmin.from('events').insert({
        slug: 'a2-oxford-worksheets',
        title: 'แบบฝึกหัดคำศัพท์ (A2 Oxford 3000)',
        description: 'ใบงานแบบฝึกหัดคำศัพท์ ม.1 - ม.3 สำหรับฝึกทักษะและเก็บคะแนน',
        event_type: 'worksheet',
        status: 'active',
        settings: nextSettings,
      });
      if (insErr) {
        console.error('Failed to create worksheet event config:', insErr);
        return NextResponse.json({ error: 'สร้างค่าตั้งต้นใบงานไม่สำเร็จ' }, { status: 500 });
      }
    }

    return NextResponse.json({
      success: true,
      updatedCount: targetUnitIds.length,
      unlockedUnits,
    });
  } catch (err: any) {
    if (err?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (err?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Worksheets admin POST error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

