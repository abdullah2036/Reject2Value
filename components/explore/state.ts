'use client';
/** Browser side of exploring without an account: the role cookie, the "needs an account" signal and the trial result. */
import { EXPLORE_COOKIE, asExploreRole, type ExploreRole } from '@/lib/auth/explore';
import type { Analysis } from '@/lib/ai/analyze';

export const NEED_ACCOUNT = 'rv:need-account';
export const WALK = 'rv:walk';
const TRIAL_KEY = 'rv-trial';

export function isExploring(): ExploreRole | null {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${EXPLORE_COOKIE}=([^;]*)`));
  return asExploreRole(m ? decodeURIComponent(m[1]) : null);
}

const secure = () => (location.protocol === 'https:' ? '; secure' : '');
export function enterExplore(role: ExploreRole) {
  document.cookie = `${EXPLORE_COOKIE}=${role}; path=/; samesite=lax${secure()}`;
}

export interface Trial { analysis: Analysis; rowCount: number; fileName: string | null; at: string }
export function saveTrial(trial: Trial) {
  try { sessionStorage.setItem(TRIAL_KEY, JSON.stringify(trial)); } catch {}
}
export function readTrial(): Trial | null {
  try {
    const raw = sessionStorage.getItem(TRIAL_KEY);
    const t = raw ? (JSON.parse(raw) as Trial) : null;
    return t && typeof t.analysis?.rvi === 'number' ? t : null;
  } catch { return null; }
}
