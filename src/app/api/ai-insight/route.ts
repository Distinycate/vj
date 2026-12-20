import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireInternalTeacherRole } from '@/lib/server/session';
import { assertSameOrigin } from '@/lib/server/security';
import { generateClassroomInsight } from '@/utils/aiTeacherInsight';

const insightRequestSchema = z.object({
  avgAccuracy: z.number().finite().min(0).max(100),
  avgGain: z.number().finite().min(-100).max(100).optional(),
  weakestSkill: z.string().trim().min(1).max(120).optional(),
  atRiskCount: z.number().int().min(0).max(10000),
  classroomName: z.string().trim().min(1).max(80).optional(),
});

export async function POST(req: Request) {
  try {
    assertSameOrigin(req);
    await requireInternalTeacherRole(['TEACHER', 'ADMIN', 'EXECUTIVE']);

    const raw = await req.json().catch(() => null);
    const parsed = insightRequestSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: 'ข้อมูลสถิติสำหรับวิเคราะห์ไม่ถูกต้อง' }, { status: 400 });
    }

    const { avgAccuracy, avgGain = 0, weakestSkill = 'ไม่ระบุ', atRiskCount, classroomName = 'ห้องเรียน' } = parsed.data;
    const summary = generateClassroomInsight({
      avgGain,
      lowAccuracyCount: atRiskCount,
      weakestSkill,
      classroomName,
    });

    const insight = `สรุปเชิงสถิติภายในระบบ: ความแม่นยำเฉลี่ยอยู่ที่ ${Math.round(avgAccuracy)}% • พบนักเรียนควรติดตาม ${atRiskCount} คน • หมวดที่ควรเสริม: "${weakestSkill}" — ${summary}`;

    return NextResponse.json({ insight, source: 'statistical' });
  } catch (error: any) {
    if (error?.status === 401 || error?.status === 403) {
      return NextResponse.json({ error: error?.status === 401 ? 'Unauthorized' : 'Forbidden' }, { status: error.status });
    }
    console.error('Statistical Insight Error:', error);
    return NextResponse.json({ error: 'Failed to generate statistical insight' }, { status: 500 });
  }
}
