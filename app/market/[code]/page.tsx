import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { after } from 'next/server';
import { OppClient } from '@/components/screens/OppClient';
import { getSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { getOpportunity, countView } from '@/lib/data/deals';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  return { title: `فرصة ${decodeURIComponent((await params).code)}` };
}

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code);
  const s = await getSession();
  const o = await getOpportunity(code, s);
  if (!o) notFound();
  // count the view after the page has been sent, so it never delays it
  if (!o.isOwner && s?.role !== 'admin') after(() => countView(code).catch(() => {}));
  const user = s ? userVals(s) : { initial: 'ز', name: 'زائر', org: 'تصفّح مجاني للشركات والمستثمرين' };
  return <OppClient user={user} signedIn={!!s} role={s?.role ?? null} initial={o} />;
}
