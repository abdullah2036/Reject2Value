'use client';
import { useMemo, useState } from 'react';
import { PartnerView } from '@/components/views/PartnerView';
import { useTour } from '@/components/hooks/useTour';
import type { UserVals } from '@/components/ui/user';
import type { PublicOpportunity } from '@/lib/data/deals';

export interface MyInterest { id: string; code: string; title: string; stage: string; updated_at: string; partner_confirmed: boolean }

const ring = (v: number) => `conic-gradient(#7ADBE7, #3FBFFF ${Math.round(v * 0.3)}%, #1971E5 ${Math.round(v * 0.65)}%, #07DDB9 ${v}%, #DCE6F7 ${v}% 100%)`;
const CONF: Record<string, string> = { high: 'عالية', medium: 'متوسطة', low: 'منخفضة', pending: 'بانتظار المختبر' };
const PRODUCT: Record<string, string> = { mg: 'مغنيسيوم', ca: 'كالسيوم', nacl: 'كلوريد الصوديوم', irrigation: 'مياه ري' };
const ago = (iso: string) => {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  return d <= 0 ? 'اليوم' : d === 1 ? 'أمس' : d === 2 ? 'قبل يومين' : d <= 10 ? `قبل ${d} أيام` : `قبل ${d} يومًا`;
};

export function MarketClient({ user, signedIn, isPartner, opps, mine }: { user: UserVals; signedIn: boolean; isPartner: boolean; opps: PublicOpportunity[]; mine: MyInterest[] }) {
  const tour = useTour();
  const [product, setProduct] = useState<string>('all');
  const [verifiedOnly, setVerifiedOnly] = useState(true);
  const [q, setQ] = useState('');

  const filtered = useMemo(() => opps.filter((o) =>
    (product === 'all' || o.product === product) && (!verifiedOnly || o.verified)
    && (!q.trim() || `${o.title} ${o.region} ${o.code} ${PRODUCT[o.product]}`.includes(q.trim()))), [opps, product, verifiedOnly, q]);
  const [top, ...rest] = filtered;
  const f = (o: PublicOpportunity) => o.figures as Record<string, string>;

  const featured = top ? (() => {
    const g = f(top);
    const minerals = top.product !== 'irrigation';
    return {
      code: top.code, title: top.title, region: top.region, rvi: top.rvi, href: `/market/${top.code}`,
      badge: isPartner ? 'الأعلى تطابقًا معك' : 'الأعلى قيمة',
      t1: minerals ? { label: 'التركيز', value: g.concentration ?? '—', unit: 'mg/L' } : { label: 'مياه ري يوميًا', value: g.irrigationVolume ?? '—', unit: 'm³' },
      t2: { label: 'الرجيع اليومي', value: g.dailyVolume ?? '—', unit: 'm³' },
      t3: minerals ? { label: 'الحد النظري', value: `${g.theoreticalTpd ?? '—'} طن/يوم` } : { label: 'ملوحة مياه الري', value: `EC ${g.irrigationEc ?? '—'}` },
      t4: { label: top.recovery_pct ? 'استرداد مثبت مخبريًا' : 'موثوقية البيانات', value: top.recovery_pct ? `${Math.round(top.recovery_pct)}٪` : `${g.reliability ?? '—'}/100` },
    };
  })() : null;

  const stageInfo = (m: MyInterest) => {
    switch (m.stage) {
      case 'interest': return { tag: ago(m.updated_at), text: 'بانتظار موافقة المحطة', filled: 1, action: null, revealed: false };
      case 'approved': return { tag: 'مطلوب منك', text: 'اتفاقية السرية جاهزة للتوقيع', filled: 2, action: 'راجع ووقّع', revealed: false };
      case 'nda_signed': return m.partner_confirmed
        ? { tag: 'تم كشف الهوية', text: 'بانتظار اعتماد المحطة للصفقة', filled: 3, action: null, revealed: true }
        : { tag: 'تم كشف الهوية', text: 'ابدأ التفاوض واعتمد الصفقة', filled: 3, action: 'افتح الصفقة', revealed: true };
      case 'deal': return { tag: 'تمت الصفقة', text: 'يتابع فريقنا العقد والتسليم', filled: 4, action: null, revealed: true };
      default: return { tag: 'مغلقة', text: 'اعتذرت المحطة عن هذه الفرصة', filled: 0, action: null, revealed: false };
    }
  };

  const v = {
    user, signedIn, ...tour,
    myCount: mine.filter((m) => m.stage !== 'declined' && m.stage !== 'deal').length,
    subtitle: `${filtered.length} ${filtered.length === 1 ? 'فرصة موثّقة' : filtered.length === 2 ? 'فرصتان موثّقتان' : 'فرص موثّقة'} مخبريًا${isPartner ? ' تطابق اهتماماتك' : ''} · هوية المحطات مخفية حتى اتفاقية السرية`,
    q, setQ: (e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value),
    product, pick: (k: string) => () => setProduct(k),
    verifiedOnly, toggleVerified: () => setVerifiedOnly((x) => !x),
    exportXlsx: async () => {
      const XLSX = await import('xlsx');
      const rows = filtered.map((o) => ({
        'رقم الفرصة': o.code, 'العنوان': o.title, 'المادة': PRODUCT[o.product], 'المنطقة': o.region, 'RVI': o.rvi,
        [f(o).k1 ?? 'القيمة']: f(o).v1, 'الثقة': CONF[o.confidence] ?? o.confidence, 'موثّقة مخبريًا': o.verified ? 'نعم' : 'لا',
        'تاريخ النشر': new Date(o.published_at).toISOString().slice(0, 10),
      }));
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'الفرص');
      XLSX.writeFile(wb, 'فرص-Reject2Value.xlsx');
    },
    featured,
    emptyText: opps.length ? 'لا توجد فرص تطابق هذا البحث، جرّب مادة أخرى أو ألغِ التصفية' : 'لا توجد فرص منشورة بعد، وتظهر هنا فور تحقق فريقنا من أول عيّنة ونشرها',
    opps: rest.map((o) => ({
      code: o.code, title: o.title, region: `محطة تحلية · ${o.region}`, rvi: o.rvi, ring: ring(o.rvi), href: `/market/${o.code}`,
      k1: f(o).k1 ?? 'القيمة', v1: f(o).v1 ?? '—', conf: CONF[o.confidence] ?? o.confidence,
      status: o.verified ? 'موثّقة مخبريًا' : 'أولية · بانتظار المختبر', stBg: o.verified ? '#DFF9F3' : '#EEF2F5', stFg: o.verified ? '#0B8F6E' : '#4A5A68',
    })),
    panelNote: !signedIn ? 'سجّل حسابًا لشركتك مجانًا لتبدي اهتمامك وتتابع مسار كل فرصة هنا'
      : isPartner ? 'لم تبدِ اهتمامك بأي فرصة بعد، اختر فرصة واضغط «أبدِ اهتمامك»'
      : 'مسار الاهتمامات متاح لحسابات الشركات والمستثمرين',
    myInterests: mine.filter((m) => m.stage !== 'declined').slice(0, 4).map((m) => ({ id: m.id, code: m.code, href: `/market/${m.code}`, ...stageInfo(m) })),
  };
  return <PartnerView v={v} />;
}
