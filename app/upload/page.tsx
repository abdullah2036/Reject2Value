import type { Metadata } from 'next';
import { UploadClient } from '@/components/screens/UploadClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';

export const metadata: Metadata = { title: 'إضافة عيّنات' };

export default async function Page() {
  const s = await pageSession('owner');
  return <UploadClient user={userVals(s)} />;
}
