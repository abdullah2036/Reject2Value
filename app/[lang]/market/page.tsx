import { MarketClient } from '@/components/screens/MarketClient';
import { marketView } from '@/lib/auth/guard';
import { userVals, visitorVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { listOpportunities, partnerInterests } from '@/lib/data/deals';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('سوق الفرص', 'Marketplace');
export const dynamic = 'force-dynamic';

export default async function Page() {
  const { s } = await marketView();
  const [opps, mine] = await Promise.all([
    listOpportunities({}),
    s?.role === 'partner' ? partnerInterests(s.uid) : Promise.resolve([]),
  ]);
  const user = s ? userVals(s, await serverLang()) : visitorVals(await serverLang());
  return <MarketClient user={user} signedIn={!!s} isPartner={s?.role === 'partner'} opps={opps} mine={mine} />;
}
