import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { SignupClient } from '@/components/screens/SignupClient';
import { getSession, homeFor } from '@/lib/auth/guard';
import { safeNext } from '@/lib/auth/next';

export const metadata: Metadata = { title: 'التسجيل' };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const s = await getSession();
  if (s) redirect(safeNext(sp.next) ?? homeFor(s.role));
  return (
    <SignupClient
      initialRole={sp.role === 'partner' ? 'partner' : 'owner'}
      initialMode={sp.mode === 'login' ? 'login' : 'signup'}
      next={safeNext(sp.next) ?? undefined}
    />
  );
}
