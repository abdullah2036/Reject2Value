'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { OppView } from '@/components/views/OppView';
import { useTour } from '@/components/hooks/useTour';
import { useLive } from '@/components/hooks/useLive';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import type { getOpportunity } from '@/lib/data/deals';

type Opp = NonNullable<Awaited<ReturnType<typeof getOpportunity>>>;
const CONF: Record<string, string> = { high: 'ثقة عالية', medium: 'ثقة متوسطة', low: 'ثقة منخفضة', pending: 'بانتظار المختبر' };

export function OppClient({ user, signedIn, role, initial }: { user: UserVals; signedIn: boolean; role: string | null; initial: Opp }) {
  const router = useRouter();
  const tour = useTour();
  const [o] = useLive<Opp>(`/api/opportunities/${encodeURIComponent(initial.code)}`, initial, (j) => j.opportunity as Opp);
  const [agree, setAgree] = useState(false);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const g = o.figures as Record<string, string | number | null>;
  const minerals = o.product !== 'irrigation';
  const it = o.interest;
  const isPartner = role === 'partner';
  const st = !it ? 0 : it.stage === 'interest' ? 1 : it.stage === 'approved' ? 2 : it.stage === 'nda_signed' ? 3 : it.stage === 'deal' ? 4 : -1;

  const labels = ['اهتمامك', 'موافقة المحطة', 'اتفاقية السرية', 'الصفقة'];
  const s0 = Math.max(0, st);
  const idx = [0, 1, 2, 3, 3][s0];
  const steps = labels.map((label, i) => {
    const doneUpTo = s0 >= 4 ? 4 : idx + (s0 >= 1 ? 1 : 0);
    const filled = i < doneUpTo || i === idx;
    const gold = i === 3 && s0 >= 3;
    return { label, bar: filled ? (gold ? 'linear-gradient(90deg, #C98F22, #FFD27A)' : 'linear-gradient(90deg, #3FBFFF, #07DDB9)') : '#DCE6F7', weight: i === idx ? '700' : '500', color: i <= idx ? '#0C1975' : '#4A5B78' };
  });

  const act = async (url: string, body?: unknown) => {
    setBusy(true); setError('');
    const r = await postJson(url, body);
    setBusy(false);
    if (!r.ok) { setError(r.error || 'تعذّر تنفيذ الإجراء'); return; }
    router.refresh();
  };

  const cp = o.counterpart;
  // don't repeat the region when the plant's name already contains it
  const withRegion = (org: string) => (org.includes(o.region) ? org : `${org} · ${o.region}`);
  const v = {
    user, signedIn, ...tour,
    code: o.code, verifiedText: o.verified ? ' · موثّقة مخبريًا' : ' · بانتظار التحقق المخبري', title: o.title, rvi: o.rvi,
    who: cp ? withRegion(cp.org) : `محطة تحلية · ${o.region} · الاسم مخفي حتى اتفاقية السرية`,
    t1: minerals ? { label: 'التركيز', value: String(g.concentration ?? '—'), unit: 'mg/L' } : { label: 'مياه ري يوميًا', value: String(g.irrigationVolume ?? '—'), unit: 'm³' },
    t2: { label: 'الرجيع اليومي', value: String(g.dailyVolume ?? '—'), unit: 'm³' },
    t3: minerals ? { label: 'الحد النظري', value: `${g.theoreticalTpd ?? '—'} طن/يوم` } : { label: 'ملوحة مياه الري', value: `EC ${g.irrigationEc ?? '—'} dS/m` },
    chips: {
      rec: o.recovery_pct ? `استرداد مثبت مخبريًا: ${Math.round(o.recovery_pct)}٪` : CONF[o.confidence] ?? 'موثّقة مخبريًا',
      cost: `التكلفة: ${g.cost ?? '—'}`, ret: `العائد المتوقع: ${g.ret ?? '—'}`, risk: `أبرز خطر: ${g.keyRisk ?? '—'}`, alt: `المسار البديل: ${g.altPath ?? '—'}`,
    },
    steps,
    at0: st === 0 && (!signedIn || isPartner), at1: st === 1, at2: st === 2, at3: st === 3, at4: st === 4,
    note: st === -1 ? 'اعتذرت المحطة عن هذه الفرصة، يمكنك تصفّح فرص موثّقة أخرى' : o.isOwner ? 'هذه فرصتك المنشورة كما تراها الشركات، وتصلك العروض في صفحة «العروض»' : signedIn && !isPartner ? 'إبداء الاهتمام متاح لحسابات الشركات والمستثمرين' : null,
    error, busy, msg, setMsg: (e: React.ChangeEvent<HTMLTextAreaElement>) => setMsg(e.target.value),
    interestLabel: !signedIn ? 'سجّل حساب شركتك لتبدي اهتمامك' : busy ? 'جاري الإرسال…' : 'أرسل الاهتمام',
    interest: () => {
      if (!signedIn) { router.push(`/signup?role=partner&next=${encodeURIComponent(`/market/${o.code}`)}`); return; }
      void act('/api/interests', { code: o.code, message: msg });
    },
    agree, notAgree: !agree, toggle: () => setAgree((a) => !a),
    signLabel: busy ? 'جاري التوقيع…' : 'وقّع إلكترونيًا',
    sign: () => it && act(`/api/interests/${it.id}/sign`),
    cp: cp ? { org: withRegion(cp.org), person: [cp.name, cp.title].filter(Boolean).join(' · '), contact: [cp.phone, cp.email].filter(Boolean).join(' · ') } : { org: '', person: '', contact: '' },
    terms: it?.message ? `«${it.message}»` : 'تُحدَّد الكمية ومدة التجربة مع المحطة',
    confirmed: !!it?.partner_confirmed,
    dealLabel: it?.partner_confirmed ? 'بانتظار اعتماد المحطة' : busy ? 'لحظة…' : 'اعتمد الصفقة',
    deal: () => it && !it.partner_confirmed && act(`/api/interests/${it.id}/confirm`),
    fx: {
      days: `${g.days ?? 30} ${Number(g.days ?? 30) <= 10 ? 'أيام' : 'يومًا'} من القراءات`,
      diff: g.labDiffPct !== null && g.labDiffPct !== undefined ? `فرق ${g.labDiffPct}٪` : 'بانتظار المختبر',
      rvi: `${o.rvi} ${CONF[o.confidence] ? 'ب' + CONF[o.confidence] : ''}`.trim(),
      rec: Math.round(o.recovery_pct ?? 0), flow: Number(g.flowStabilityPct ?? 0), rel: Number(g.reliability ?? 0),
    },
  };
  return <OppView v={v} />;
}
