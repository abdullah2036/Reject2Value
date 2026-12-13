import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { after } from 'next/server';
import { OppClient } from '@/components/screens/OppClient';
import { marketView } from '@/lib/auth/guard';
import { userVals, visitorVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { getOpportunity, countView } from '@/lib/data/deals';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ code: string; lang: string }> }): Promise<Metadata> {
  const { code, lang } = await params;
  return { title: `${lang === 'en' ? 'Opportunity' : 'فرصة'} ${decodeURIComponent(code)}` };
}

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const code = decodeURIComponent((await params).code);
  const { s } = await marketView();
  const o = await getOpportunity(code, s);
  if (!o) notFound();
  // count the view after the page has been sent, so it never delays it
  if (!o.isOwner && s?.role !== 'admin') after(() => countView(code).catch(() => {}));
  const user = s ? userVals(s, await serverLang()) : visitorVals(await serverLang());
  return <OppClient user={user} signedIn={!!s} role={s?.role ?? null} initial={o} />;
}
