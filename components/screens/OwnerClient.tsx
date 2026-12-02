'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { OwnerView } from '@/components/views/OwnerView';
import { useTour } from '@/components/hooks/useTour';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import type { Analysis } from '@/lib/ai/analyze';
import { faoLabel } from '@/lib/ai/labels';

export interface OwnerData {
  code: string; createdAt: string; status: 'analyzed' | 'verification_requested' | 'verified' | 'remeasure' | 'published';
  analysis: Analysis; oppCode: string | null; remeasureReason: string | null; partners: number;
  offers: { opp_code: string; opp_title: string; stage: string; match_score: number | null }[];
  offersBadge: number;
}

const fmt = (v: number, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const COST = ['', 'منخفضة', 'متوسطة', 'مرتفعة'];
const RET = ['', 'منخفض', 'متوسط', 'مرتفع'];
const ION_REF: Record<string, number> = { mg: 8800, ca: 8200, na: 39000, cl: 39000, so4: 39000 };
const ION_LABEL: Record<string, string> = { mg: 'Mg²⁺', ca: 'Ca²⁺', na: 'Na⁺', cl: 'Cl⁻', so4: 'SO₄²⁻' };

function companies(n: number): string {
  if (n <= 0) return 'على الشركات المطابقة';
  if (n === 1) return 'على شركة مطابقة';
  if (n === 2) return 'على شركتين مطابقتين';
  if (n <= 10) return `على ${n} شركات مطابقة`;
  return `على ${n} شركة مطابقة`;
}

export function OwnerClient({ user, data }: { user: UserVals; data: OwnerData }) {
  const router = useRouter();
  const tour = useTour();
  const a = data.analysis;
  const target = a.rvi;
  const [v, setV] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const raf = useRef<number | null>(null);

  const run = () => {
    let reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch {}
    if (reduce) { setV(target); return; }
    if (raf.current) cancelAnimationFrame(raf.current);
    let t0: number | null = null;
    const D = 1800;
    setV(0);
    const step = (ts: number) => {
      if (t0 === null) t0 = ts;
      const x = Math.min(1, (ts - t0) / D);
      setV(Math.round(target * (1 - Math.pow(1 - x, 3))));
      if (x < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  useEffect(() => { run(); return () => { if (raf.current) cancelAnimationFrame(raf.current); }; }, [target]); // eslint-disable-line react-hooks/exhaustive-deps

  const done = v >= target;
  const m = a.paths.minerals, ir = a.paths.irrigation;
  const recMinerals = a.recommended === 'minerals';
  const productWord = recMinerals ? 'المغنيسيوم' : 'مصادر مياه الري';
  const date = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-arab', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(data.createdAt));

  let reqTitle = '', reqSub = '', reqLink: { href: string; label: string } | null = null;
  if (data.status === 'verification_requested') { reqTitle = 'وصل طلبك إلى فريق Reject2Value'; reqSub = 'سنبلغك فور نشر الفرصة'; }
  if (data.status === 'verified') { reqTitle = 'اعتمد الفريق نتائج المختبر'; reqSub = 'نجهّز الفرصة للنشر دون اسم محطتك'; }
  if (data.status === 'published') { reqTitle = `نُشرت الفرصة ${data.oppCode ?? ''}`.trim(); reqSub = 'دون اسم محطتك، وسنبلغك فور ورود أي اهتمام'; reqLink = { href: '/offers', label: 'راجع العروض' }; }
  if (data.status === 'remeasure') { reqTitle = 'طلب الفريق إعادة القياس'; reqSub = data.remeasureReason ?? 'تحقق من معايرة الحساس وأعد أخذ العيّنة'; reqLink = { href: '/upload', label: 'أضف عيّنة جديدة' }; }
  const lowNote = a.band === 'low'
    ? ['هذه العيّنة غير مجدية استثماريًا حاليًا، ولن ننشرها فرصةً حرصًا على مصلحتك ومصلحة المستثمر', 'الخيارات المتاحة: أعد القياس بعد تغيّر التشغيل، أو قارن بالمسار الزراعي، أو تواصل مع فريقنا لمراجعة البيانات']
    : !a.publishable && data.status === 'analyzed'
      ? ['النتيجة تحتاج دراسة إضافية قبل النشر', 'أضف عيّنات أكثر أو نتائج مخبرية لرفع موثوقية البيانات، ثم اطلب التحقق']
      : null;

  const vals = {
    user, ...tour,
    code: data.code, dateText: date, target,
    rvi: v, heading: done ? 'نتيجة التحليل جاهزة' : 'جاري تحليل العيّنة…',
    ringBg: `conic-gradient(#7ADBE7, #3FBFFF ${v * 0.3}%, #1971E5 ${v * 0.65}%, #07DDB9 ${v}%, rgba(255,255,255,0.08) ${v}% 100%)`,
    decOp: done ? 1 : 0.15, decY: done ? 0 : 12, replay: run,
    valueChip: a.band === 'publish' ? 'قيمة عالية' : a.band === 'study' ? 'قيمة متوسطة · تحتاج دراسة' : 'قيمة منخفضة',
    confChip: a.confidence === 'pending' ? 'ثقة متوسطة · بانتظار المختبر' : a.confidence === 'high' ? 'ثقة عالية · موثّقة مخبريًا' : a.confidence === 'medium' ? 'ثقة متوسطة · فرق مقبول عن المختبر' : 'ثقة منخفضة · يتطلب إعادة القياس',
    decision: a.band === 'low' ? 'غير مجدية استثماريًا حاليًا' : recMinerals ? 'استخلاص انتقائي للمغنيسيوم' : 'مياه ري بعد تحلية جزئية',
    reasons: a.reasons,
    recMinerals, recIrrigation: !recMinerals, mRvi: m.rvi, iRvi: ir.rvi,
    tpdText: fmt(a.mgTheoreticalTpd, 1),
    faoText: faoLabel(a.irrigation.salinityClass), irrEc: fmt(a.irrigation.productEcDsM, 1),
    irrNote: `تناسب محاصيل تتحمل الملوحة مثل النخيل والأعلاف · نحو ${fmt(a.irrigation.volumeM3d)} م³ يوميًا · تقدير${a.irrigation.needsRemineralisation ? ' · يتطلب إعادة تمعدن' : ''}`,
    levels: {
      mCost: { n: m.cost, label: COST[m.cost] }, mRet: { n: m.ret, label: RET[m.ret] }, mRisk: { n: m.risk, label: COST[m.risk] },
      iCost: { n: ir.cost, label: COST[ir.cost] }, iRet: { n: ir.ret, label: RET[ir.ret] }, iRisk: { n: ir.risk, label: COST[ir.risk] },
    },
    nextTitle: lowNote ? 'ماذا بعد؟' : 'حوّلها إلى فرصة استثمارية',
    nextText: lowNote ? 'نعرض النتائج بشفافية حتى عندما تكون منخفضة، فالمؤشر موضوعي وليس أداة تسويق' : `نتحقق منها مخبريًا خلال ٣ إلى ٥ أيام، ثم نعرضها دون اسم محطتك ${companies(data.partners)} تبحث عن ${productWord}`,
    canRequest: data.status === 'analyzed' && a.publishable,
    requestLabel: busy ? 'جاري الإرسال…' : error || 'اطلب التحقق والنشر',
    request: async () => {
      if (busy) return;
      setBusy(true); setError('');
      const r = await postJson(`/api/submissions/${encodeURIComponent(data.code)}/request`);
      setBusy(false);
      if (!r.ok) { setError(r.error || 'تعذّر الإرسال'); return; }
      router.refresh();
    },
    requested: data.status !== 'analyzed', notRequested: data.status === 'analyzed',
    reqTitle, reqSub, reqLink, lowNote,
    offers: data.offers.map((o) => ({
      initial: o.stage === 'nda_signed' ? 'س' : 'ش',
      title: o.stage === 'nda_signed' ? 'تم توقيع اتفاقية السرية' : `جهة مهتمة${o.match_score ? ` · تطابق ${o.match_score}٪` : ''}`,
      sub: o.stage === 'interest' ? `مهتمة بفرصة ${o.opp_title} ${o.opp_code}` : o.stage === 'approved' ? `بانتظار توقيع اتفاقية السرية · ${o.opp_code}` : `ابدأ التفاوض · ${o.opp_code}`,
    })),
    hasNewOffers: data.offers.some((o) => o.stage === 'interest'),
    offersBadge: data.offersBadge,
    sensors: { ec: fmt(a.ecMs ?? a.sensors.rejectEcUs / 1000, 1), mg: fmt(a.composition.mg.source === 'estimate' ? a.composition.mg.value : a.composition.mg.value), flowH: fmt(a.flowM3d / 24) },
    ions: (['mg', 'ca', 'na', 'cl', 'so4'] as const).map((k) => {
      const c = a.composition[k];
      return {
        label: ION_LABEL[k], value: fmt(c.value), width: `${Math.max(4, Math.min(100, (c.value / ION_REF[k]) * 100)).toFixed(0)}%`,
        estimate: c.source === 'estimate' ? (a.estimator === 'ml' ? 'تقدير بالذكاء الاصطناعي من قراءات الحساس' : 'تقدير من الموصلية ونسب مياه البحر') : null,
      };
    }),
  };
  return <OwnerView v={vals} />;
}
