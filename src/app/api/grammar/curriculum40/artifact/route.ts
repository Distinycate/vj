import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { getG40LessonByCode } from '@/lib/grammar/curriculum40';

const gradeSchema = z.enum(['M1', 'M2', 'M3']);

const saveArtifactSchema = z.object({
  grade: gradeSchema,
  lessonCode: z.string().trim().refine((code) => Boolean(getG40LessonByCode(code)), {
    message: 'รหัสบทเรียนไม่ถูกต้อง',
  }),
  content: z.string().max(2000, 'ชิ้นงานยาวเกิน 2,000 ตัวอักษร'),
});

function isMissingTableError(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return error.code === '42P01' || Boolean(error.message?.includes('curriculum40_artifacts'));
}

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT', 'TEACHER', 'ADMIN', 'EXECUTIVE']);

    const { searchParams } = new URL(request.url);
    const parsedGrade = gradeSchema.safeParse(searchParams.get('grade') ?? 'M1');
    if (!parsedGrade.success) {
      return NextResponse.json({ error: 'ระดับชั้นไม่ถูกต้อง (M1/M2/M3)' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('curriculum40_artifacts')
      .select('lesson_code, content, updated_at')
      .eq('owner_subject_id', session.subjectId)
      .eq('grade_level', parsedGrade.data);

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({
          success: true,
          grade: parsedGrade.data,
          storageMode: 'fallback',
          artifacts: {},
        });
      }
      console.error('curriculum40 artifact GET error:', error);
      return NextResponse.json({ error: 'โหลดชิ้นงานไม่สำเร็จ' }, { status: 500 });
    }

    const artifacts: Record<string, string> = {};
    for (const row of data ?? []) {
      artifacts[String(row.lesson_code)] = String(row.content ?? '');
    }

    return NextResponse.json({
      success: true,
      grade: parsedGrade.data,
      storageMode: 'db',
      artifacts,
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('curriculum40 artifact GET exception:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT', 'TEACHER', 'ADMIN', 'EXECUTIVE']);

    const body = await request.json().catch(() => null);
    const parsed = saveArtifactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'ข้อมูลชิ้นงานไม่ถูกต้อง' },
        { status: 400 },
      );
    }

    const { error } = await supabaseAdmin
      .from('curriculum40_artifacts')
      .upsert(
        {
          owner_subject_id: session.subjectId,
          grade_level: parsed.data.grade,
          lesson_code: parsed.data.lessonCode,
          content: parsed.data.content,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'owner_subject_id,grade_level,lesson_code' },
      );

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({
          success: true,
          persisted: false,
          storageMode: 'fallback',
          reason: 'migration_pending',
        });
      }
      console.error('curriculum40 artifact upsert error:', error);
      return NextResponse.json({ error: 'บันทึกชิ้นงานไม่สำเร็จ' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      persisted: true,
      storageMode: 'db',
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('curriculum40 artifact POST exception:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}
