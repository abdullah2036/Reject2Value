import { NextResponse } from 'next/server';
import { route, readJson, HttpError } from '@/lib/auth/guard';
import { query } from '@/lib/db';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Visitors who claim a ticket on the exhibition page (public/welcome/index.html, through window.R2V_SAVE).
 *  The visit time is the server's; the page's own timestamp is ignored. */
export const POST = route(async (req: Request) => {
  const { name, email, lang } = await readJson<{ name: unknown; email: unknown; lang: unknown }>(req);
  const n = String(name ?? '').trim().replace(/\s+/g, ' ').slice(0, 40);
  if (!n) throw new HttpError(400, 'طلب غير صالح');
  const e = String(email ?? '').trim().toLowerCase().slice(0, 80);
  const recent = await query<{ c: number }>(`select count(*)::int as c from welcome_visitors where created_at > now() - interval '1 minute'`);
  if ((recent[0]?.c ?? 0) > 60) return NextResponse.json({ ok: true });
  await query(`insert into welcome_visitors (name, email, lang) values ($1, $2, $3)`, [n, EMAIL.test(e) ? e : null, lang === 'en' ? 'en' : 'ar']);
  return NextResponse.json({ ok: true });
});
