import type { Metadata } from 'next';
import { OffersClient } from '@/components/screens/OffersClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { ownerOffers } from '@/lib/data/deals';

export const metadata: Metadata = { title: 'العروض على فرصك' };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ o?: string }> }) {
  const s = await pageSession('owner');
  const { o } = await searchParams;
  return <OffersClient user={userVals(s)} initial={await ownerOffers(s.uid)} focus={o ?? null} />;
}
