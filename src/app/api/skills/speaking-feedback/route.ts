import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { assertSameOrigin, checkRateLimitPersistent } from '@/lib/server/security';
import { evaluatePronunciation } from '@/lib/skills/speakingPronunciation';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const speakingFeedbackSchema = z.object({
  missionId: z.string().trim().min(1).max(80),
  referenceText: z.string().trim().min(1).max(1200),
  spokenTranscript: z.string().trim().min(1).max(1200),
  expectedKeywords: z.array(z.string().trim().max(80)).max(20).optional(),
  l1TipTh: z.string().trim().max(600).optional(),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT']);

    if (!(await checkRateLimitPersistent(`speaking-feedback:${session.subjectId}`, 30, 60000))) {
      return NextResponse.json(
        { error: 'วิเคราะห์การออกเสียงบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่' },
        { status: 429 }
      );
    }

    const parsed = speakingFeedbackSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'ข้อมูลสำหรับวิเคราะห์เสียงไม่ถูกต้อง' }, { status: 400 });
    }

    const { referenceText, spokenTranscript, expectedKeywords, l1TipTh } = parsed.data;
    const evaluation = evaluatePronunciation({
      referenceText,
      spokenTranscript,
      expectedKeywords,
    });

    let aiCoachNoteTh: string | null = null;
    let aiEnhanced = false;

    // Optional AI coach enrichment when OPENAI_API_KEY is configured on Vercel
    if (process.env.OPENAI_API_KEY && evaluation.retryWords.length > 0) {
      try {
        const { default: OpenAI } = await import('openai');
        const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5500);

        const weakList = evaluation.retryWords
          .slice(0, 5)
          .map((w) => `${w.word} (heard: ${w.heardWord || 'missed'})`)
          .join(', ');

        const completion = await client.chat.completions.create(
          {
            model: 'gpt-4o-mini',
            max_tokens: 180,
            temperature: 0.4,
            messages: [
              {
                role: 'system',
                content:
                  'You are an encouraging English pronunciation coach for Thai middle-school students. Give 2 short, practical Thai coaching sentences focused strictly on the weak words provided.',
              },
              {
                role: 'user',
                content: `Target: "${referenceText}"\nStudent said: "${spokenTranscript}"\nWeak words: ${weakList}\nL1 context: ${l1TipTh || 'Thai EFL'}`,
              },
            ],
          },
          { signal: controller.signal }
        );
        clearTimeout(timeoutId);
        const text = completion.choices?.[0]?.message?.content?.trim();
        if (text) {
          aiCoachNoteTh = text;
          aiEnhanced = true;
        }
      } catch {
        // Fallback cleanly to deterministic Thai L1 pronunciation coaching
      }
    }

    return NextResponse.json(
      {
        success: true,
        evaluation,
        aiCoachNoteTh,
        aiEnhanced,
      },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Speaking feedback POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
