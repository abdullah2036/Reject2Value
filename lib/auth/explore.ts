/** Exploring without an account: the visitor picks a role and reads the platform as that role's built-in sample
 *  account. It never counts as signed in, so every write still requires a real session.
 *  Shared by the proxy, server code and the browser, so nothing here touches the database. */
export const EXPLORE_COOKIE = 'rv_explore';
export type ExploreRole = 'owner' | 'partner';

export const SAMPLE_EMAIL: Record<ExploreRole, string> = {
  owner: 'west-coast@plants.demo.invalid',
  partner: 'procurement@chem.demo.invalid',
};

export function asExploreRole(v: string | null | undefined): ExploreRole | null {
  return v === 'owner' || v === 'partner' ? v : null;
}
