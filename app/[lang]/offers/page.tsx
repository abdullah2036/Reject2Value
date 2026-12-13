import { OffersClient } from '@/components/screens/OffersClient';
import { ownerView } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { ownerOffers } from '@/lib/data/deals';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('العروض على فرصك', 'Offers on your opportunities');
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ o?: string }> }) {
  const { s, explore } = await ownerView();
  const { o } = await searchParams;
  return <OffersClient user={userVals(s, await serverLang())} initial={await ownerOffers(s.uid, { sampleOnly: explore })} focus={o ?? null} />;
}
