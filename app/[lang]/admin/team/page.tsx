import { headers } from 'next/headers';
import { TeamAdminClient } from '@/components/screens/TeamAdminClient';
import { pageSession } from '@/lib/auth/guard';
import { teamData } from '@/lib/auth/team';
import { titled } from '@/lib/i18n-meta';

export const generateMetadata = titled('أعضاء الفريق', 'Team members', { robots: { index: false, follow: false } });
export const dynamic = 'force-dynamic';

export default async function Page() {
  const s = await pageSession('admin');
  const h = await headers();
  const origin = process.env.APP_URL?.replace(/\/$/, '') || `${h.get('x-forwarded-proto') ?? 'https'}://${h.get('host')}`;
  return <TeamAdminClient data={await teamData()} me={s.uid} signupUrl={`${origin}/team/signup`} />;
}
