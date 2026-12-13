import { NextResponse } from 'next/server';
import { route, readJson, homeFor } from '@/lib/auth/guard';
import { completeVerification } from '@/lib/auth/accounts';
import { createSessionToken, cookieOptions, SESSION_COOKIE } from '@/lib/auth/session';
import { AUTH_ERRORS } from '@/lib/auth/messages';
import { one } from '@/lib/db';
import type { Purpose } from '@/lib/auth/codes';
import { safeNext } from '@/lib/auth/next';
import { EXPLORE_COOKIE } from '@/lib/auth/explore';

export const POST = route(async (req: Request) => {
  const { email, purpose, code, next } = await readJson<{ email: string; purpose: Purpose; code: string; next?: string }>(req);
  if (!['signup', 'login', 'team'].includes(purpose)) return NextResponse.json({ ok: false, error: 'طلب غير صالح' }, { status: 400 });
  const r = await completeVerification(email, purpose, code);
  if (!r.ok) {
    const msg = r.error === 'invalid' ? AUTH_ERRORS.code : AUTH_ERRORS[r.error];
    return NextResponse.json({ ok: false, code: r.error, error: msg }, { status: 400 });
  }
  const s = r.session;
  let redirect = safeNext(next) ?? homeFor(s.role);
  if (s.role === 'owner' && !safeNext(next)) {
    const has = await one(`select 1 from submissions where owner_id = $1 limit 1`, [s.uid]);
    if (!has) redirect = '/upload';
  }
  const res = NextResponse.json({ ok: true, redirect });
  res.cookies.set(SESSION_COOKIE, await createSessionToken(s), cookieOptions(s.role));
  res.cookies.set(EXPLORE_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
});
