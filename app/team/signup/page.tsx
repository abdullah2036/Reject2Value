import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { TeamSignupClient } from '@/components/screens/TeamSignupClient';
import { getSession } from '@/lib/auth/guard';

export const metadata: Metadata = { title: 'حساب جديد للفريق', robots: { index: false, follow: false } };

export default async function Page() {
  const s = await getSession();
  if (s?.role === 'admin') redirect('/admin');
  return <TeamSignupClient />;
}
