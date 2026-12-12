import { UploadClient } from '@/components/screens/UploadClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('إضافة عيّنات', 'Add samples');

export default async function Page() {
  const s = await pageSession('owner');
  return <UploadClient user={userVals(s, await serverLang())} />;
}
