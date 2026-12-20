import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { requireInternalTeacherRole } from '@/lib/server/session';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Explicit static file allowlist so Turbopack traces ONLY these private teacher-only assets
async function readPrivateAsset(type: string, page: string): Promise<{ data: Buffer; contentType: string; filename: string } | null> {
  const root = path.resolve(process.cwd(), 'private_assets', 'pdfs');
  if (type === 'pdf') {
    return {
      data: await readFile(/*turbopackIgnore: true*/ path.join(root, 'onet-key.pdf')),
      contentType: 'application/pdf',
      filename: 'onet-key.pdf',
    };
  }
  if (type === 'page') {
    switch (page) {
      case '1':
        return { data: await readFile(/*turbopackIgnore: true*/ path.join(root, 'pages', 'key-p1.jpg')), contentType: 'image/jpeg', filename: 'onet-key-p1.jpg' };
      case '2':
        return { data: await readFile(/*turbopackIgnore: true*/ path.join(root, 'pages', 'key-p2.jpg')), contentType: 'image/jpeg', filename: 'onet-key-p2.jpg' };
      case '3':
        return { data: await readFile(/*turbopackIgnore: true*/ path.join(root, 'pages', 'key-p3.jpg')), contentType: 'image/jpeg', filename: 'onet-key-p3.jpg' };
      case '4':
        return { data: await readFile(/*turbopackIgnore: true*/ path.join(root, 'pages', 'key-p4.jpg')), contentType: 'image/jpeg', filename: 'onet-key-p4.jpg' };
      default:
        return null;
    }
  }
  return null;
}

export async function GET(request: Request) {
  try {
    await requireInternalTeacherRole(['ADMIN', 'TEACHER']);

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'pdf';
    const page = searchParams.get('page') || '1';

    const asset = await readPrivateAsset(type, page);
    if (!asset) {
      return NextResponse.json({ error: 'Invalid asset request' }, { status: 400 });
    }

    return new NextResponse(new Uint8Array(asset.data), {
      status: 200,
      headers: {
        'Content-Type': asset.contentType,
        'Content-Disposition': `inline; filename="${asset.filename}"`,
        'Cache-Control': 'private, no-store, max-age=0',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error: any) {
    if (error?.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (error?.status === 403) {
      return NextResponse.json({ error: 'Forbidden — เฉพาะครูผู้สอนเท่านั้น' }, { status: 403 });
    }
    if (error?.code === 'ENOENT') {
      return NextResponse.json({ error: 'ไม่พบไฟล์เฉลย' }, { status: 404 });
    }
    console.error('O-NET key serve error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
