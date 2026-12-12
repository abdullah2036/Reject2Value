import { redirect } from 'next/navigation';
import { SignupClient } from '@/components/screens/SignupClient';
import { getSession, homeFor } from '@/lib/auth/guard';
import { safeNext } from '@/lib/auth/next';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('التسجيل', 'Sign up');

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
