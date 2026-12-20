import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireNetworkTeacher } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import {
  computeNetworkSummaryStats,
  upsertNetworkSummarySchema,
  type NetworkSummaryRow,
} from '@/lib/network/summaryLite';

function isMissingTableError(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return error.code === '42P01' || Boolean(error.message?.includes('network_student_summary'));
}

function mapDbRow(row: Record<string, unknown>): NetworkSummaryRow {
  return {
    id: String(row.id ?? ''),
    schoolCode: String(row.school_code ?? ''),
    studentCode: String(row.student_code ?? ''),
    gradeLevel: (row.grade_level as 'M1' | 'M2' | 'M3') ?? 'M1',
    academicYear: String(row.academic_year ?? '2569'),
    preTestScore:
      row.pre_test_score === null || row.pre_test_score === undefined
        ? null
        : Number(row.pre_test_score),
    currentStage: Number(row.current_stage ?? 1),
    checkpointScores:
      row.checkpoint_scores && typeof row.checkpoint_scores === 'object'
        ? (row.checkpoint_scores as Record<string, number>)
        : {},
    updatedAt: String(row.updated_at ?? ''),
  };
}

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireNetworkTeacher();

    const { searchParams } = new URL(request.url);
    const academicYear = searchParams.get('academicYear')?.trim() || '2569';
    if (!/^\d{4}$/.test(academicYear)) {
      return NextResponse.json({ error: 'ปีการศึกษาต้องเป็นตัวเลข 4 หลัก' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('network_student_summary')
      .select('id, school_code, student_code, grade_level, academic_year, pre_test_score, current_stage, checkpoint_scores, updated_at')
      .eq('teacher_id', session.subjectId)
      .eq('academic_year', academicYear)
      .order('student_code', { ascending: true });

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({
          success: true,
          storageMode: 'fallback',
          academicYear,
          rows: [],
          stats: computeNetworkSummaryStats([]),
        });
      }
      console.error('network summary GET error:', error);
      return NextResponse.json({ error: 'โหลดข้อมูลสรุปโหมด B ไม่สำเร็จ' }, { status: 500 });
    }

    const rows = (data ?? []).map((r) => mapDbRow(r as Record<string, unknown>));
    return NextResponse.json({
      success: true,
      storageMode: 'db',
      academicYear,
      rows,
      stats: computeNetworkSummaryStats(rows),
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) {
      return NextResponse.json(
        { error: 'เฉพาะครูโรงเรียนเครือข่ายเท่านั้นที่เข้าถึงรายงานโหมด B ได้' },
        { status: 403 },
      );
    }
    console.error('network summary GET exception:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireNetworkTeacher();

    const body = await request.json().catch(() => null);
    const parsed = upsertNetworkSummarySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'ข้อมูลไม่ถูกต้อง หรือมีข้อมูลส่วนบุคคล (PII) ที่ไม่อนุญาต' },
        { status: 400 },
      );
    }

    const payload = {
      teacher_id: session.subjectId,
      school_code: parsed.data.schoolCode,
      student_code: parsed.data.studentCode,
      grade_level: parsed.data.gradeLevel,
      academic_year: parsed.data.academicYear,
      pre_test_score: parsed.data.preTestScore ?? null,
      current_stage: parsed.data.currentStage,
      checkpoint_scores: parsed.data.checkpointScores ?? {},
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabaseAdmin
      .from('network_student_summary')
      .upsert(payload, { onConflict: 'teacher_id,student_code,academic_year' })
      .select('id, school_code, student_code, grade_level, academic_year, pre_test_score, current_stage, checkpoint_scores, updated_at')
      .single();

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({
          success: true,
          persisted: false,
          storageMode: 'fallback',
          reason: 'migration_pending',
        });
      }
      console.error('network summary upsert error:', error);
      return NextResponse.json({ error: 'บันทึกข้อมูลสรุปโหมด B ไม่สำเร็จ' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      persisted: true,
      storageMode: 'db',
      row: mapDbRow(data as Record<string, unknown>),
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('network summary POST exception:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireNetworkTeacher();

    const { searchParams } = new URL(request.url);
    const parsedId = z.string().uuid().safeParse(searchParams.get('id'));
    if (!parsedId.success) {
      return NextResponse.json({ error: 'รหัสรายการไม่ถูกต้อง' }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from('network_student_summary')
      .delete()
      .eq('id', parsedId.data)
      .eq('teacher_id', session.subjectId);

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({ success: true, persisted: false, reason: 'migration_pending' });
      }
      console.error('network summary DELETE error:', error);
      return NextResponse.json({ error: 'ลบรายการไม่สำเร็จ' }, { status: 500 });
    }

    return NextResponse.json({ success: true, deletedId: parsedId.data });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('network summary DELETE exception:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}
