import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { route, readJson } from '@/lib/auth/guard';
import { EXPLORE_COOKIE } from '@/lib/auth/explore';
import { prepareAnalysis } from '@/lib/data/submissions';
import { HttpError } from '@/lib/http';

/** Trial analysis for a visitor exploring as a facility: same checks and analysis as a real import, nothing saved. */
export const POST = route(async (req: Request) => {
  if ((await cookies()).get(EXPLORE_COOKIE)?.value !== 'owner') throw new HttpError(403, 'هذا الإجراء غير متاح لنوع حسابك');
  const { rows, source } = await readJson<{ rows: unknown; source?: 'excel' | 'manual' }>(req);
  const r = prepareAnalysis({ rows, source: source === 'manual' ? 'manual' : 'excel' });
  return NextResponse.json({ ok: true, analysis: r.analysis, rowCount: r.rows.length });
});
