import type { Metadata } from 'next';
import { AdminClient } from '@/components/screens/AdminClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { pipelineData } from '@/lib/data/pipeline';

export const metadata: Metadata = { title: 'مسار الصفقات', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const s = await pageSession('admin');
  return <AdminClient user={userVals(s)} data={await pipelineData()} />;
}
