import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Coarse routing guard for UX & fast redirects.
// Note: Actual authorization boundary is enforced by requireSession() / requireRole() in Server APIs and Components.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Redirect retired /demo paths safely back to login
  if (pathname === '/demo' || pathname.startsWith('/demo/')) {
    const url = request.nextUrl.clone();
    url.pathname = '/';
    url.search = '';
    return NextResponse.redirect(url);
  }

  // Allow presenter / teach deck mode and pages that render their own dedicated login UI
  if (
    pathname === '/admin' ||
    pathname.startsWith('/admin/teach') ||
    pathname === '/executive' ||
    pathname === '/card-teacher/dashboard'
  ) {
    return NextResponse.next();
  }

  const protectedPrefixes = ['/admin/', '/executive/', '/card-teacher/dashboard/'];

  const isProtected = protectedPrefixes.some((prefix) => pathname.startsWith(prefix));

  if (isProtected) {
    const sessionCookie = request.cookies.get('vj_session');
    if (!sessionCookie || !sessionCookie.value) {
      const url = request.nextUrl.clone();
      url.pathname = pathname.startsWith('/admin/') ? '/admin' : '/';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/demo', '/demo/:path*', '/admin/:path*', '/executive/:path*', '/card-teacher/dashboard/:path*'],
};
