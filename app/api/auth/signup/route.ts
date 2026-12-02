import { NextResponse } from 'next/server';
import { route, readJson } from '@/lib/auth/guard';
import { startSignup, type SignupInput } from '@/lib/auth/accounts';
import { AUTH_ERRORS } from '@/lib/auth/messages';


/** Client IP behind Vercel's proxy. */
function clientIp(req: Request): string | null {
  return req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;
}

export const POST = route(async (req: Request) => {
  const body = await readJson<SignupInput>(req);
  const r = await startSignup(body, clientIp(req));
  if (r.ok) return NextResponse.json({ ok: true });
  const status = r.error === 'rate' ? 429 : r.error === 'exists' ? 409 : r.error === 'mail_config' ? 503 : 400;
  return NextResponse.json({ ok: false, code: r.error, error: AUTH_ERRORS[r.error] }, { status });
});
