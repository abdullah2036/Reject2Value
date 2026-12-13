import { redirect } from 'next/navigation';
import { OwnerClient } from '@/components/screens/OwnerClient';
import { ownerView } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { getSubmission } from '@/lib/data/submissions';
import { offersPreview, pendingOffersCount, partnerCount, opportunityForSubmission, remeasureReason } from '@/lib/data/owner';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('نتيجة التحليل', 'Analysis results');
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ s?: string; trial?: string }> }) {
  const { s: session, explore } = await ownerView();
  const { s: code, trial } = await searchParams;
  const scope = { sampleOnly: explore };
  const sub = await getSubmission(session.uid, code ?? null);
  if (!sub) redirect(code ? '/owner' : '/upload');
  const [offers, badge, partners, opp, reason] = await Promise.all([
    offersPreview(session.uid, 2, scope), pendingOffersCount(session.uid, scope), partnerCount(),
    opportunityForSubmission(sub.id), sub.status === 'remeasure' ? remeasureReason(sub.id) : Promise.resolve(null),
  ]);
  return (
    <OwnerClient
      user={userVals(session, await serverLang())}
      data={{
        code: sub.code, createdAt: new Date(sub.created_at).toISOString(), status: sub.status, analysis: sub.analysis,
        oppCode: opp?.code ?? null, remeasureReason: reason, partners, offers, offersBadge: badge,
      }}
      trial={explore && trial === '1'}
    />
  );
}
