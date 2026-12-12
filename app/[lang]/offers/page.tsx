import { OffersClient } from '@/components/screens/OffersClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { ownerOffers } from '@/lib/data/deals';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('العروض على فرصك', 'Offers on your opportunities');
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ o?: string }> }) {
  const s = await pageSession('owner');
  const { o } = await searchParams;
  return <OffersClient user={userVals(s, await serverLang())} initial={await ownerOffers(s.uid)} focus={o ?? null} />;
}
