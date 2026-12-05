import { NextResponse } from 'next/server';
import { route, readJson } from '@/lib/auth/guard';
import { startTeamSignup, completeTeamSignup } from '@/lib/auth/team';
import { AUTH_ERRORS } from '@/lib/auth/messages';

/** Client IP behind Vercel's proxy. */
function clientIp(req: Request): string | null {
  return req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;
}

/** Step 1 sends a code to the email; step 2 (with `code`) confirms it and files the request for the team to approve. */
export const POST = route(async (req: Request) => {
  const b = await readJson<{ name?: string; email: string; password?: string; code?: string }>(req);
  if (b.code !== undefined) {
    const r = await completeTeamSignup(b.email, b.code);
    if (r.ok) return NextResponse.json({ ok: true });
    const msg = r.error === 'invalid' ? AUTH_ERRORS.code : AUTH_ERRORS[r.error];
    return NextResponse.json({ ok: false, code: r.error, error: msg }, { status: 400 });
  }
  const r = await startTeamSignup({ name: b.name ?? '', email: b.email, password: b.password ?? '' }, clientIp(req));
  if (r.ok) return NextResponse.json({ ok: true });
  const status = r.error === 'rate' ? 429 : r.error === 'mail_config' ? 503 : r.error === 'email' ? 502 : 400;
  return NextResponse.json({ ok: false, code: r.error, error: AUTH_ERRORS[r.error] }, { status });
});
