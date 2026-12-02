import { NextResponse } from 'next/server';
import { healthReport } from '@/lib/health';
import { getSession } from '@/lib/auth/guard';
import { verifyMailLogin } from '@/lib/email/send';

export const dynamic = 'force-dynamic';

/** GET /api/health — public: { ok } only. Signed in as a team member: which settings are present (yes/no, never values);
 *  add ?mail=verify to test the Gmail login. */
export async function GET(req: Request) {
  const report: Record<string, unknown> = await healthReport();
  const headers = { 'cache-control': 'no-store' };
  if ((await getSession())?.role !== 'admin') return NextResponse.json({ ok: report.ok }, { headers });
  if (new URL(req.url).searchParams.get('mail') === 'verify') report.mailLogin = await verifyMailLogin();
  return NextResponse.json(report, { headers });
}
