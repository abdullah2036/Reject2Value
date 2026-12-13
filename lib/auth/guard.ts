/** Session access for server components and route handlers. */
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';
import { readSessionToken, SESSION_COOKIE, type Role, type Session } from './session';
import { EXPLORE_COOKIE, asExploreRole, type ExploreRole } from './explore';
import { sampleSession } from './sample';
import { HttpError } from '@/lib/http';
import { serverLang } from '@/lib/i18n-server';
import { errorEn } from '@/lib/i18n-errors';
import { one } from '@/lib/db';

/** The signed-in user, or null. The account must still exist (deleted users and reset databases sign out). */
export async function getSession(): Promise<Session | null> {
  const c = await cookies();
  const s = await readSessionToken(c.get(SESSION_COOKIE)?.value);
  if (!s) return null;
  const u = await one<{ role: Session['role'] }>('select role from users where id = $1', [s.uid]);
  return u && u.role === s.role ? s : null;
}

/** For pages: redirect to the right login when signed out or in the wrong role. */
export async function pageSession(...roles: Role[]): Promise<Session> {
  const s = await getSession();
  if (!s || !roles.includes(s.role)) {
    if (roles.includes('admin') && roles.length === 1) redirect('/team');
    redirect(s ? homeFor(s.role) : '/signup?mode=login');
  }
  return s;
}

/** The explore role the visitor picked, when they are not signed in. */
async function explorer(): Promise<ExploreRole | null> {
  return asExploreRole((await cookies()).get(EXPLORE_COOKIE)?.value);
}

/** For facility pages: the signed-in owner, or the sample plant for a facility explorer (read-only). */
export async function ownerView(): Promise<{ s: Session; explore: boolean }> {
  const s = await getSession();
  if (s) return { s: await pageSession('owner'), explore: false };
  const role = await explorer();
  if (role === 'partner') redirect('/market');
  if (role === 'owner') {
    const sample = await sampleSession('owner');
    if (sample) return { s: sample, explore: true };
    redirect('/signup?role=owner');
  }
  return { s: await pageSession('owner'), explore: false };
}

/** For marketplace pages: the signed-in user, the sample company for a company explorer, or a plain visitor. */
export async function marketView(): Promise<{ s: Session | null; explore: boolean }> {
  const s = await getSession();
  if (s) return { s, explore: false };
  if ((await explorer()) === 'partner') {
    const sample = await sampleSession('partner');
    if (sample) return { s: sample, explore: true };
  }
  return { s: null, explore: false };
}

export function homeFor(role: Role): string {
  return role === 'admin' ? '/admin' : role === 'partner' ? '/market' : '/owner';
}

export { HttpError };

/** For route handlers: the session, or a thrown 401/403. */
export async function requireRole(...roles: Role[]): Promise<Session> {
  const s = await getSession();
  if (!s) throw new HttpError(401, 'سجّل الدخول أولًا');
  if (!roles.includes(s.role)) throw new HttpError(403, 'هذا الإجراء غير متاح لنوع حسابك');
  return s;
}

/** Error responses in the interface language of the request. */
async function inLang(res: Response): Promise<Response> {
  if (res.status < 400 || !res.headers.get('content-type')?.includes('json') || (await serverLang()) !== 'en') return res;
  const body = await res.clone().json().catch(() => null) as { error?: unknown } | null;
  if (!body || typeof body.error !== 'string') return res;
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  return new Response(JSON.stringify({ ...body, error: errorEn(body.error) }), { status: res.status, headers });
}

/** Wrap a route handler: HttpError -> JSON error response; anything else -> 500. */
export function route<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    let res: Response;
    try {
      res = await fn(...args);
    } catch (e) {
      if (e instanceof HttpError) res = NextResponse.json({ ok: false, error: e.message }, { status: e.status });
      else {
        console.error(e);
        res = NextResponse.json({ ok: false, error: 'حدث خطأ غير متوقع، حاول مرة أخرى' }, { status: 500 });
      }
    }
    return inLang(res);
  };
}

export async function readJson<T = Record<string, unknown>>(req: Request): Promise<T> {
  try { return (await req.json()) as T; } catch { throw new HttpError(400, 'طلب غير صالح'); }
}
