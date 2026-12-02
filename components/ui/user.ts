import type { Session } from '@/lib/auth/session';

export interface UserVals { initial: string; name: string; org: string }

/** Sidebar user block values from the session. */
export function userVals(s: Pick<Session, 'name' | 'org' | 'role'>): UserVals {
  const name = s.name || 'مستخدم';
  const org = s.role === 'admin' ? 'فريق Reject2Value' : s.org;
  return { initial: name.trim().charAt(0) || 'R', name, org };
}
