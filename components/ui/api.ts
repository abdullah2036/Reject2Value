'use client';
import { isExploring, NEED_ACCOUNT } from '@/components/explore/state';

/** JSON POST helper for client components. Never throws: network errors come back as { ok: false }.
 *  While exploring, an action that needs an account opens the sign-up window and comes back with needAccount. */
export async function postJson<T = Record<string, unknown>>(url: string, body?: unknown): Promise<{ ok: boolean; error?: string; needAccount?: boolean } & T> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body ?? {}) });
    if (res.status === 401 && isExploring()) {
      window.dispatchEvent(new CustomEvent(NEED_ACCOUNT));
      return { ok: false, needAccount: true } as { ok: boolean; needAccount?: boolean } & T;
    }
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok && data.ok !== false, ...data };
  } catch {
    const en = typeof document !== 'undefined' && document.documentElement.lang === 'en';
    return { ok: false, error: en ? 'We couldn\'t reach the server. Check your connection and try again' : 'تعذّر الاتصال بالخادم، تحقق من الإنترنت وأعد المحاولة' } as { ok: boolean; error?: string } & T;
  }
}
