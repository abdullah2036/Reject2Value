import { NextResponse } from 'next/server';
import { route, readJson } from '@/lib/auth/guard';
import { startLogin } from '@/lib/auth/accounts';
import { AUTH_ERRORS } from '@/lib/auth/messages';


/** Client IP behind Vercel's proxy. */
function clientIp(req: Request): string | null {
  return req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;
}

export const POST = route(async (req: Request) => {
  const { email } = await readJson<{ email: string }>(req);
  const r = await startLogin(email, clientIp(req));
  if (r.ok) return NextResponse.json({ ok: true });
  const msg = r.error === 'invalid' ? 'أدخل بريدًا إلكترونيًا صحيحًا' : r.error === 'team' ? AUTH_ERRORS.team_account : AUTH_ERRORS[r.error];
  const status = r.error === 'rate' ? 429 : r.error === 'not_found' ? 404 : r.error === 'mail_config' ? 503 : 400;
  return NextResponse.json({ ok: false, code: r.error, error: msg }, { status });
});
