import { NextResponse } from 'next/server';
import { route, requireRole } from '@/lib/auth/guard';
import { ownerOffers } from '@/lib/data/deals';

export const GET = route(async () => {
  const s = await requireRole('owner');
  return NextResponse.json({ ok: true, offers: await ownerOffers(s.uid) }, { headers: { 'cache-control': 'no-store' } });
});
