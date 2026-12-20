import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { assertSameOrigin } from '@/lib/server/security';
import { getSession, hashToken, SESSION_COOKIE_NAME, SESSION_LIFETIME_SEC } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * Sliding Session Keep-Alive (called every 15 minutes during live teaching).
 * Extends the active HttpOnly session expiry by +12h without redirecting the teacher mid-class.
 */
export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ alive: false, error: 'SESSION_EXPIRED' }, { status: 401 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) {
      return NextResponse.json({ alive: false, error: 'SESSION_EXPIRED' }, { status: 401 });
    }

    const nextExpiresAt = new Date(Date.now() + SESSION_LIFETIME_SEC * 1000).toISOString();
    const { error } = await supabaseAdmin
      .from('user_sessions')
      .update({ expires_at: nextExpiresAt })
      .eq('token_hash', hashToken(token))
      .is('revoked_at', null);

    if (error) throw error;

    const response = NextResponse.json(
      { alive: true, expiresAt: nextExpiresAt, role: session.role },
      { headers: { 'Cache-Control': 'no-store' } }
    );
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_LIFETIME_SEC,
    });
    return response;
  } catch (error) {
    console.error('Session keep-alive error:', error);
    return NextResponse.json({ alive: false, error: 'KEEP_ALIVE_FAILED' }, { status: 500 });
  }
}
