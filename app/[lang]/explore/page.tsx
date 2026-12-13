import { redirect } from 'next/navigation';
import { ExploreClient } from '@/components/screens/ExploreClient';
import { getSession, homeFor } from '@/lib/auth/guard';
import { sampleSession } from '@/lib/auth/sample';
import type { ExploreRole } from '@/lib/auth/explore';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('استكشف المنصة', 'Explore the platform');
export const dynamic = 'force-dynamic';

export default async function Page() {
  const s = await getSession();
  if (s) redirect(homeFor(s.role));
  const roles: ExploreRole[] = ['owner', 'partner'];
  const available = (await Promise.all(roles.map(async (r) => ((await sampleSession(r)) ? r : null)))).filter((r): r is ExploreRole => !!r);
  if (!available.length) redirect('/signup');
  return <ExploreClient available={available} />;
}
