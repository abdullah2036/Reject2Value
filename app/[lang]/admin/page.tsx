import { AdminClient } from '@/components/screens/AdminClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { pipelineData } from '@/lib/data/pipeline';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('مسار الصفقات', 'Deal pipeline', { robots: { index: false, follow: false } });
export const dynamic = 'force-dynamic';

export default async function Page() {
  const s = await pageSession('admin');
  return <AdminClient user={userVals(s, await serverLang())} data={await pipelineData(await serverLang())} />;
}
