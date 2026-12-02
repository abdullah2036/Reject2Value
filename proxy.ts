/** Optimistic route protection: bounce signed-out or wrong-role visitors before rendering.
 *  Every page and API handler still checks the session itself. */
import { NextResponse, type NextRequest } from 'next/server';
import { readSessionToken, SESSION_COOKIE } from '@/lib/auth/session';

const OWNER = ['/upload', '/owner', '/offers', '/device'];

export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const s = await readSessionToken(req.cookies.get(SESSION_COOKIE)?.value);
  if (pathname.startsWith('/admin')) {
    if (s?.role !== 'admin') return NextResponse.redirect(new URL('/team', req.url));
    return NextResponse.next();
  }
  if (OWNER.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
    if (!s) return NextResponse.redirect(new URL(`/signup?mode=login&next=${encodeURIComponent(pathname + search)}`, req.url));
    if (s.role !== 'owner') return NextResponse.redirect(new URL(s.role === 'admin' ? '/admin' : '/market', req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*', '/upload', '/owner', '/offers', '/device'] };
