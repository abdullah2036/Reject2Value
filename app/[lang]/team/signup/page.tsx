import { redirect } from 'next/navigation';
import { TeamSignupClient } from '@/components/screens/TeamSignupClient';
import { getSession } from '@/lib/auth/guard';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('حساب جديد للفريق', 'New team account', { robots: { index: false, follow: false } });

export default async function Page() {
  const s = await getSession();
  if (s?.role === 'admin') redirect('/admin');
  return <TeamSignupClient />;
}
