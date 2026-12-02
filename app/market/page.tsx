import type { Metadata } from 'next';
import { MarketClient } from '@/components/screens/MarketClient';
import { getSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { listOpportunities, partnerInterests } from '@/lib/data/deals';

export const metadata: Metadata = { title: 'سوق الفرص' };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const s = await getSession();
  const [opps, mine] = await Promise.all([
    listOpportunities({}),
    s?.role === 'partner' ? partnerInterests(s.uid) : Promise.resolve([]),
  ]);
  const user = s ? userVals(s) : { initial: 'ز', name: 'زائر', org: 'تصفّح مجاني للشركات والمستثمرين' };
  return <MarketClient user={user} signedIn={!!s} isPartner={s?.role === 'partner'} opps={opps} mine={mine} />;
}
