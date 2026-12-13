import { NextResponse } from 'next/server';
import { SESSION_COOKIE } from '@/lib/auth/session';
import { EXPLORE_COOKIE } from '@/lib/auth/explore';

export async function POST(req: Request) {
  const res = NextResponse.redirect(new URL('/', req.url), { status: 303 });
  res.cookies.set(SESSION_COOKIE, '', { path: '/', maxAge: 0 });
  res.cookies.set(EXPLORE_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}
