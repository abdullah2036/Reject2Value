import { NextResponse } from 'next/server';
import { route, readJson } from '@/lib/auth/guard';
import { startTeamLogin } from '@/lib/auth/accounts';
import { AUTH_ERRORS } from '@/lib/auth/messages';


/** Client IP behind Vercel's proxy. */
function clientIp(req: Request): string | null {
  return req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;
}

export const POST = route(async (req: Request) => {
  const { email, password } = await readJson<{ email: string; password: string }>(req);
  const r = await startTeamLogin(email, password, clientIp(req));
  if (r.ok) return NextResponse.json({ ok: true });
  const msg = r.error === 'invalid' ? AUTH_ERRORS.team : AUTH_ERRORS[r.error];
  return NextResponse.json({ ok: false, code: r.error, error: msg }, { status: r.error === 'rate' ? 429 : r.error === 'mail_config' ? 503 : 401 });
});
