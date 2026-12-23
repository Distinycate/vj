import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';

const EVENT_SLUG = 'cloze-detective-hw-pa183';
const MAX_SUBMISSIONS = 300;

const submissionSchema = z.object({
  name: z.string().trim().min(1).max(120),
  no: z.string().trim().min(1).max(20),
  room: z.string().trim().min(1).max(40),
  quizScore: z.number().int().min(0).max(20),
  quizTotal: z.number().int().min(1).max(20),
  sceneId: z.enum(['canteen', 'library', 'sports', 'park', 'market']),
  slots: z.object({
    green: z.string().trim().min(1).max(40),
    blue: z.string().trim().min(1).max(40),
    red: z.string().trim().min(1).max(40),
    orange: z.string().trim().min(1).max(40),
  }),
});

export interface HomeworkSubmissionRecord {
  id: string;
  name: string;
  no: string;
  room: string;
  quizScore: number;
  quizTotal: number;
  sceneId: 'canteen' | 'library' | 'sports' | 'park' | 'market';
  slots: {
    green: string;
    blue: string;
    red: string;
    orange: string;
  };
  submittedAt: string;
}

function summarize(submissions: HomeworkSubmissionRecord[]) {
  const total = submissions.length;
  const avgScorePct =
    total === 0
      ? 0
      : Math.round(
          (submissions.reduce((acc, s) => acc + s.quizScore / Math.max(1, s.quizTotal), 0) /
            total) *
            100
        );
  const byRoom: Record<string, number> = {};
  const byScene: Record<string, number> = {};
  for (const s of submissions) {
    byRoom[s.room] = (byRoom[s.room] ?? 0) + 1;
    byScene[s.sceneId] = (byScene[s.sceneId] ?? 0) + 1;
  }
  return { total, avgScorePct, byRoom, byScene };
}

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from('events')
      .select('id, settings')
      .eq('slug', EVENT_SLUG)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ submissions: [], stats: summarize([]), cloud: false }, { status: 200 });
    }

    const list: HomeworkSubmissionRecord[] = Array.isArray(data?.settings?.submissions)
      ? data.settings.submissions
      : [];

    const sorted = [...list].sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );

    return NextResponse.json({
      submissions: sorted,
      stats: summarize(sorted),
      cloud: true,
    });
  } catch {
    return NextResponse.json({ submissions: [], stats: summarize([]), cloud: false }, { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = submissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'ข้อมูลไม่ครบถ้วน กรุณาตรวจสอบอีกครั้ง' },
        { status: 400 }
      );
    }

    const entry: HomeworkSubmissionRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...parsed.data,
      submittedAt: new Date().toISOString(),
    };

    const { data: eventRow } = await supabaseAdmin
      .from('events')
      .select('id, settings')
      .eq('slug', EVENT_SLUG)
      .maybeSingle();

    const currentSettings =
      eventRow?.settings && typeof eventRow.settings === 'object' ? eventRow.settings : {};
    const existing: HomeworkSubmissionRecord[] = Array.isArray(currentSettings.submissions)
      ? currentSettings.submissions
      : [];

    const nextSubmissions = [entry, ...existing].slice(0, MAX_SUBMISSIONS);
    const nextSettings = {
      ...currentSettings,
      submissions: nextSubmissions,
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
        return NextResponse.json({ ok: false, savedToCloud: false }, { status: 500 });
      }
    } else {
      const { error: insErr } = await supabaseAdmin.from('events').insert({
        slug: EVENT_SLUG,
        title: 'Detective Cloze Homework Submissions (PA 1.8.3)',
        description: 'Self-directed homework submissions for M.3 DPA คศ.2 evidence',
        event_type: 'worksheet',
        status: 'active',
        settings: nextSettings,
      });
      if (insErr) {
        return NextResponse.json({ ok: false, savedToCloud: false }, { status: 500 });
      }
    }

    return NextResponse.json({ ok: true, id: entry.id, savedToCloud: true });
  } catch {
    return NextResponse.json({ error: 'บันทึกข้อมูลไม่สำเร็จ' }, { status: 500 });
  }
}
