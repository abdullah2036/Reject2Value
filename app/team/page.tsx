import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { TeamLoginClient } from '@/components/screens/TeamLoginClient';
import { getSession } from '@/lib/auth/guard';

export const metadata: Metadata = { title: 'دخول الفريق', robots: { index: false, follow: false } };

export default async function Page() {
  const s = await getSession();
  if (s?.role === 'admin') redirect('/admin');
  return <TeamLoginClient />;
}
