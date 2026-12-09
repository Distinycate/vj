import { NextResponse } from 'next/server';
import { checkRateLimitPersistent } from '@/lib/server/security';

export async function GET(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown-ip';
    if (!(await checkRateLimitPersistent(`translate:${ip}`, 60, 60000))) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const { searchParams } = new URL(request.url);
    const rawWord = (searchParams.get('word') || searchParams.get('q') || searchParams.get('text'))?.trim() || '';

    if (!rawWord) {
      return NextResponse.json({ error: 'Word parameter is required' }, { status: 400 });
    }

    const clean = rawWord.slice(0, 60).toLowerCase().replace(/[^a-zA-Z\s-]/g, '').trim();
    if (!clean) {
      return NextResponse.json({ error: 'Invalid word parameter' }, { status: 400 });
    }

    // Query Google Translate gtx endpoint
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=th&dt=t&q=${encodeURIComponent(clean)}`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      },
      next: { revalidate: 86400 }, // cache in Next.js for 24h
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Translation provider error' }, { status: 502 });
    }

    const data = await res.json();
    let meaning = '';
    if (Array.isArray(data) && Array.isArray(data[0])) {
      meaning = data[0]
        .map((item: any) => (Array.isArray(item) ? item[0] : ''))
        .filter(Boolean)
        .join('')
        .trim();
    }

    return NextResponse.json({
      word: clean,
      meaning: meaning || 'ไม่พบคำแปล',
      source: 'online',
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 },
    );
  }
}
