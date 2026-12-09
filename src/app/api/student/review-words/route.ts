import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const masterReviewWordsSchema = z.object({
  wordIds: z.array(z.uuid()).min(1).max(50),
});

function parseLimit(raw: string | null, fallback: number, max: number): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 1) return fallback;
  return Math.min(Math.floor(n), max);
}

export async function GET(request: Request) {
  try {
    const session = await requireRole(['STUDENT']);
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get('mode') || 'due';

    if (mode === 'collection') {
      const { data, error } = await supabaseAdmin
        .from('user_review_words')
        .select('*, vocabulary:word_id(*)')
        .eq('user_id', session.subjectId)
        .order('mastery_level', { ascending: false });

      if (error) {
        console.error('Review words collection GET failed:', error.code);
        return NextResponse.json({ error: 'Failed to load word collection' }, { status: 500 });
      }

      return NextResponse.json(
        { success: true, rows: (data || []).filter((row: any) => row.vocabulary) },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    if (mode === 'weak') {
      const limit = parseLimit(searchParams.get('limit'), 20, 50);
      const { data, error } = await supabaseAdmin
        .from('user_review_words')
        .select('*, vocabulary:word_id(*)')
        .eq('user_id', session.subjectId)
        .gt('wrong_count', 0)
        .lt('mastery_level', 4)
        .order('wrong_count', { ascending: false })
        .order('mastery_level', { ascending: true })
        .limit(limit);

      if (error) {
        console.error('Review words weak GET failed:', error.code);
        return NextResponse.json({ error: 'Failed to load weak words' }, { status: 500 });
      }

      return NextResponse.json(
        { success: true, rows: data || [] },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    if (mode === 'stage-due') {
      const limit = parseLimit(searchParams.get('limit'), 3, 10);
      const { data, error } = await supabaseAdmin
        .from('user_review_words')
        .select('word_id, wrong_count, mastery_level')
        .eq('user_id', session.subjectId)
        .lt('mastery_level', 4)
        .lte('next_review_at', new Date().toISOString())
        .order('wrong_count', { ascending: false })
        .limit(limit);

      if (error) {
        console.error('Review words stage-due GET failed:', error.code);
        return NextResponse.json({ error: 'Failed to load due stage review words' }, { status: 500 });
      }

      return NextResponse.json(
        { success: true, rows: data || [] },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } }
      );
    }

    // Default: due review words for Dashboard / spaced repetition
    const limit = parseLimit(searchParams.get('limit'), 20, 50);
    const { data, error } = await supabaseAdmin
      .from('user_review_words')
      .select('*, vocabulary:word_id(*)')
      .eq('user_id', session.subjectId)
      .gt('wrong_count', 0)
      .lt('mastery_level', 4)
      .lte('next_review_at', new Date().toISOString())
      .order('wrong_count', { ascending: false })
      .order('next_review_at', { ascending: true })
      .limit(limit);

    if (error) {
      console.error('Review words due GET failed:', error.code);
      return NextResponse.json({ error: 'Failed to load review words' }, { status: 500 });
    }

    return NextResponse.json(
      { success: true, rows: data || [] },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student review-words GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireRole(['STUDENT']);

    const parsed = masterReviewWordsSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid review words payload' }, { status: 400 });
    }

    const uniqueWordIds = [...new Set(parsed.data.wordIds)];
    const now = Date.now();

    const { data, error } = await supabaseAdmin
      .from('user_review_words')
      .update({
        mastery_level: 4,
        mastery_status: 'MASTERED',
        wrong_count: 0,
        consecutive_correct: 3,
        last_correct_at: new Date(now).toISOString(),
        next_review_at: new Date(now + 14 * 24 * 60 * 60 * 1000).toISOString(),
      })
      .eq('user_id', session.subjectId)
      .in('word_id', uniqueWordIds)
      .select('word_id');

    if (error) {
      console.error('Review words mastery PATCH failed:', error.code);
      return NextResponse.json({ error: 'Failed to update review words mastery' }, { status: 500 });
    }

    return NextResponse.json(
      { success: true, updatedCount: data?.length ?? 0 },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Student review-words PATCH error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
