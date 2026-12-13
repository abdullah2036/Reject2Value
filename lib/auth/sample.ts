/** The built-in sample account behind an explore role (server only). */
import { one } from '@/lib/db';
import { SAMPLE_EMAIL, type ExploreRole } from './explore';
import type { Session } from './session';

/** Null unless the account exists, has that role and is flagged as sample data. */
export async function sampleSession(role: ExploreRole): Promise<Session | null> {
  const u = await one<{ id: string; name: string; org_name: string }>(
    `select id, name, org_name from users where email = $1 and role = $2 and is_demo`, [SAMPLE_EMAIL[role], role]);
  return u ? { uid: u.id, role, name: u.name, org: u.org_name } : null;
}
