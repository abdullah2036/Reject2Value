import { cookies } from 'next/headers';
import { LANG_COOKIE, asLang, type Lang } from './i18n';

/** Interface language of the current request (server components and route handlers). */
export async function serverLang(): Promise<Lang> {
  try { return asLang((await cookies()).get(LANG_COOKIE)?.value); } catch { return 'ar'; }
}
