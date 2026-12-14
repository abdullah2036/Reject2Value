/** Runs before every page: picks the interface language from the cookie (Arabic by default) and serves that version
 *  under the same URL, and bounces signed-out or wrong-role visitors before rendering. A visitor exploring as a
 *  facility may read the facility pages (as the sample plant); a real session always replaces exploring.
 *  Every page and API handler still checks the session itself. */
import { NextResponse, type NextRequest } from 'next/server';
import { readSessionToken, SESSION_COOKIE } from '@/lib/auth/session';
import { LANG_COOKIE, asLang, isLang } from '@/lib/i18n';
import { EXPLORE_COOKIE, asExploreRole } from '@/lib/auth/explore';

const OWNER = ['/upload', '/owner', '/offers', '/device'];
const YEAR = 60 * 60 * 24 * 365;

export async function proxy(req: NextRequest) {
  const { pathname, search, searchParams } = req.nextUrl;

  // ?lang=en or ?lang=ar on any page link switches the language and drops the parameter
  const asked = searchParams.get('lang');
  if (isLang(asked)) {
    const clean = req.nextUrl.clone();
    clean.searchParams.delete('lang');
    const res = NextResponse.redirect(clean);
    res.cookies.set(LANG_COOKIE, asked, { path: '/', maxAge: YEAR, sameSite: 'lax', secure: req.nextUrl.protocol === 'https:' });
    return res;
  }

  if (pathname.startsWith('/admin') || OWNER.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
    const s = await readSessionToken(req.cookies.get(SESSION_COOKIE)?.value);
    if (pathname.startsWith('/admin')) {
      if (s?.role !== 'admin') return NextResponse.redirect(new URL('/team', req.url));
    } else {
      if (!s) {
        const explore = asExploreRole(req.cookies.get(EXPLORE_COOKIE)?.value);
        if (explore === 'partner') return NextResponse.redirect(new URL('/market', req.url));
        if (explore !== 'owner') return NextResponse.redirect(new URL(`/signup?mode=login&next=${encodeURIComponent(pathname + search)}`, req.url));
      } else if (s.role !== 'owner') return NextResponse.redirect(new URL(s.role === 'admin' ? '/admin' : '/market', req.url));
    }
  }

  const url = req.nextUrl.clone();
  url.pathname = `/${asLang(req.cookies.get(LANG_COOKIE)?.value)}${pathname === '/' ? '' : pathname}`;
  const res = NextResponse.rewrite(url);
  if (req.cookies.has(EXPLORE_COOKIE) && await readSessionToken(req.cookies.get(SESSION_COOKIE)?.value)) res.cookies.set(EXPLORE_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}

// every page; not API routes, Next's own files, static files or the exhibition ticket page (/welcome, see next.config.ts)
export const config = { matcher: ['/((?!api/|_next/|welcome(?:/|$)|.*\\.[a-z0-9]+$).*)'] };
