import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { OwnerClient } from '@/components/screens/OwnerClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { getSubmission } from '@/lib/data/submissions';
import { offersPreview, pendingOffersCount, partnerCount, opportunityForSubmission, remeasureReason } from '@/lib/data/owner';

export const metadata: Metadata = { title: 'نتيجة التحليل' };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const session = await pageSession('owner');
  const { s: code } = await searchParams;
  const sub = await getSubmission(session.uid, code ?? null);
  if (!sub) redirect(code ? '/owner' : '/upload');
  const [offers, badge, partners, opp, reason] = await Promise.all([
    offersPreview(session.uid), pendingOffersCount(session.uid), partnerCount(),
    opportunityForSubmission(sub.id), sub.status === 'remeasure' ? remeasureReason(sub.id) : Promise.resolve(null),
  ]);
  return (
    <OwnerClient
      user={userVals(session)}
      data={{
        code: sub.code, createdAt: new Date(sub.created_at).toISOString(), status: sub.status, analysis: sub.analysis,
        oppCode: opp?.code ?? null, remeasureReason: reason, partners, offers, offersBadge: badge,
      }}
    />
  );
}
