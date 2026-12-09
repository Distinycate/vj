import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import {
  createSession,
  requireSession,
  revokeAllUserSessions,
} from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { assertSameOrigin } from '@/lib/server/security';

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(200).optional(),
  newPassword: z.string().min(6).max(200),
});

function isBcryptHash(val: string): boolean {
  return /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(val);
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const session = await requireSession({ allowPendingPasswordChange: true });

    const body = await request.json().catch(() => null);
    const parsed = changePasswordSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Password must be at least 6 characters long' }, { status: 400 });
    }

    const { currentPassword, newPassword } = parsed.data;
    const cookieStore = await cookies();
    const isForcedChange = cookieStore.get('vj_must_change_password')?.value === 'true';

    const table = session.subjectType === 'STUDENT' ? 'students' : 'teachers';

    // Require currentPassword verification for standard password changes
    if (!isForcedChange) {
      if (!currentPassword) {
        return NextResponse.json({ error: 'Current password is required' }, { status: 400 });
      }
      const { data: account, error: accErr } = await supabaseAdmin
        .from(table)
        .select('password')
        .eq('id', session.subjectId)
        .maybeSingle();

      if (accErr || !account?.password) {
        return NextResponse.json({ error: 'Account not found' }, { status: 404 });
      }

      const validCurrent = isBcryptHash(account.password)
        ? await bcrypt.compare(currentPassword, account.password)
        : account.password === currentPassword;

      if (!validCurrent) {
        return NextResponse.json({ error: 'Current password is incorrect' }, { status: 401 });
      }
    }

    // Reject trivially guessable passwords
    const p = newPassword.trim();
    const u = session.user.username?.trim();
    if (p === '1234' || p === '123456' || (u && p.toLowerCase() === u.toLowerCase())) {
      return NextResponse.json({ error: 'Cannot use a weak or username-matching password' }, { status: 400 });
    }

    const newHash = await bcrypt.hash(newPassword, 10);

    const { error } = await supabaseAdmin
      .from(table)
      .update({ password: newHash })
      .eq('id', session.subjectId);

    if (error) {
      throw error;
    }

    // Revoke all previous sessions for this account and issue a fresh session
    await revokeAllUserSessions(session.subjectId);
    await createSession(session.subjectId, session.subjectType, session.role);

    // Clear the must_change cookie
    cookieStore.delete('vj_must_change_password');

    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error?.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (error?.status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    console.error('Change password error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
