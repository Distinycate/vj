import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireInternalTeacherRole, requireRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { getG40LessonByCode } from '@/lib/grammar/curriculum40';

const gradeSchema = z.enum(['M1', 'M2', 'M3']);

const updateConfigSchema = z.object({
  grade: gradeSchema,
  lessonCode: z.string().trim().refine((code) => Boolean(getG40LessonByCode(code)), {
    message: 'รหัสบทเรียนไม่ถูกต้อง',
  }),
  open: z.boolean().optional(),
  onetExtra: z.boolean().optional(),
});

function isMissingTableError(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return error.code === '42P01' || Boolean(error.message?.includes('curriculum40_room_configs'));
}

export async function GET(request: Request) {
  try {
    assertSameOrigin(request);
    await requireRole(['STUDENT', 'TEACHER', 'ADMIN', 'EXECUTIVE']);

    const { searchParams } = new URL(request.url);
    const parsedGrade = gradeSchema.safeParse(searchParams.get('grade') ?? 'M1');
    if (!parsedGrade.success) {
      return NextResponse.json({ error: 'ระดับชั้นไม่ถูกต้อง (M1/M2/M3)' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('curriculum40_room_configs')
      .select('lesson_code, is_open, onet_extra, updated_at')
      .eq('grade_level', parsedGrade.data);

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({
          success: true,
          grade: parsedGrade.data,
          storageMode: 'fallback',
          configs: {},
        });
      }
      console.error('curriculum40 config GET error:', error);
      return NextResponse.json({ error: 'โหลดการตั้งค่าบทเรียนไม่สำเร็จ' }, { status: 500 });
    }

    const configs: Record<string, { open: boolean; onetExtra: boolean }> = {};
    for (const row of data ?? []) {
      configs[String(row.lesson_code)] = {
        open: Boolean(row.is_open),
        onetExtra: Boolean(row.onet_extra),
      };
    }

    return NextResponse.json({
      success: true,
      grade: parsedGrade.data,
      storageMode: 'db',
      configs,
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('curriculum40 config GET exception:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireInternalTeacherRole(['TEACHER', 'ADMIN']);

    const body = await request.json().catch(() => null);
    const parsed = updateConfigSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'ข้อมูลไม่ถูกต้อง' },
        { status: 400 },
      );
    }

    const lesson = getG40LessonByCode(parsed.data.lessonCode)!;
    const { data: existing, error: fetchErr } = await supabaseAdmin
      .from('curriculum40_room_configs')
      .select('is_open, onet_extra')
      .eq('grade_level', parsed.data.grade)
      .eq('lesson_code', parsed.data.lessonCode)
      .maybeSingle();

    if (fetchErr) {
      if (isMissingTableError(fetchErr)) {
        return NextResponse.json({
          success: true,
          persisted: false,
          storageMode: 'fallback',
          reason: 'migration_pending',
        });
      }
      console.error('curriculum40 config lookup error:', fetchErr);
      return NextResponse.json({ error: 'ไม่สามารถบันทึกการตั้งค่าได้' }, { status: 500 });
    }

    const nextOpen = parsed.data.open ?? existing?.is_open ?? true;
    const nextOnet = parsed.data.onetExtra ?? existing?.onet_extra ?? lesson.hasOnetExtra;

    const { error: upsertErr } = await supabaseAdmin
      .from('curriculum40_room_configs')
      .upsert(
        {
          grade_level: parsed.data.grade,
          lesson_code: parsed.data.lessonCode,
          is_open: nextOpen,
          onet_extra: nextOnet,
          updated_by: session.subjectId,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'grade_level,lesson_code' },
      );

    if (upsertErr) {
      if (isMissingTableError(upsertErr)) {
        return NextResponse.json({
          success: true,
          persisted: false,
          storageMode: 'fallback',
          reason: 'migration_pending',
        });
      }
      console.error('curriculum40 config upsert error:', upsertErr);
      return NextResponse.json({ error: 'ไม่สามารถบันทึกการตั้งค่าได้' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      persisted: true,
      storageMode: 'db',
      config: { open: nextOpen, onetExtra: nextOnet },
    });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (status === 403) {
      return NextResponse.json(
        { error: 'เฉพาะครูหรือแอดมินโรงเรียนเท่านั้นที่ปรับสถานะเปิด–ปิดบทเรียนได้' },
        { status: 403 },
      );
    }
    console.error('curriculum40 config POST exception:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์' }, { status: 500 });
  }
}
