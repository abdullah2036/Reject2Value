import { redirect } from 'next/navigation';
import { TeamLoginClient } from '@/components/screens/TeamLoginClient';
import { getSession } from '@/lib/auth/guard';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('دخول الفريق', 'Team sign-in', { robots: { index: false, follow: false } });

export default async function Page() {
  const s = await getSession();
  if (s?.role === 'admin') redirect('/admin');
  return <TeamLoginClient />;
}
