'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { VerifyView } from '@/components/views/VerifyView';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import { mapColumns, toNumber, headerKey } from '@/lib/ai/columns';

export interface VerifyData {
  code: string; org: string; status: string; oppCode: string | null; sentCount: number;
  sensor: { mg: number | null; ca: number | null; ec: number | null };
  lab: { mg: number | null; ca: number | null; ec: number | null; rec: number | null };
  rvi: number; recommended: 'minerals' | 'irrigation'; title: string;
  v1: string; v2: string;
  stats: { verified: number; avgDiff: number; remeasured: number };
}

const fmt = (v: number | null, d = 0) => (v === null ? '—' : v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }));
const arPct = (x: number) => `${new Intl.NumberFormat('ar-SA-u-nu-arab', { maximumFractionDigits: 1 }).format(x)}٪`;

export function VerifyClient({ user, data }: { user: UserVals; data: VerifyData }) {
  const router = useRouter();
  const init = (x: number | null) => (x === null ? '' : String(x));
  const [lab, setLab] = useState({ mg: init(data.lab.mg), ca: init(data.lab.ca), ec: init(data.lab.ec), rec: init(data.lab.rec) });
  const [region, setRegion] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<{ rvi: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const step = data.status === 'published' ? 2 : data.status === 'verified' ? 1 : 0;

  const n = (s: string) => toNumber(s);
  const diffOf = (k: 'mg' | 'ca' | 'ec') => {
    const l = n(lab[k]), sv = data.sensor[k];
    if (l === null || l <= 0 || sv === null) return null;
    return Math.round((Math.abs(sv - l) / l) * 1000) / 10;
  };
  const diffs = { mg: diffOf('mg'), ca: diffOf('ca'), ec: diffOf('ec') };
  const known = Object.values(diffs).filter((d): d is number => d !== null);
  const maxDiff = known.length ? Math.max(...known) : null;
  const cell = (d: number | null) => d === null
    ? { text: 'أدخل نتيجة المختبر', color: '#4A5B78' }
    : { text: `${arPct(d)} · ${d <= 10 ? 'ضمن ±10٪' : d <= 15 ? 'ضمن الحد الأقصى ±15٪' : 'يتجاوز ±15٪'}`, color: d <= 10 ? '#0B8F6E' : d <= 15 ? '#8A6316' : '#A33A22' };

  // server preview of the re-scored RVI (the AI model runs on the server)
  useEffect(() => {
    if (step !== 0 || maxDiff === null) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      const r = await postJson<{ rvi: number }>(`/api/admin/verify/${encodeURIComponent(data.code)}`, { action: 'save', mg: n(lab.mg), ca: n(lab.ca), ec: n(lab.ec), recoveryPct: n(lab.rec) });
      if (r.ok) setPreview({ rvi: r.rvi });
    }, 600);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [lab.mg, lab.ca, lab.ec, lab.rec]); // eslint-disable-line react-hooks/exhaustive-deps

  const verdict = maxDiff === null
    ? { text: 'أدخل نتائج المختبر لمقارنتها بقراءات الحساس', bg: '#F3F7FD', fg: '#3D4F70', dot: '#8FA6D0', rvi: null as number | null, conf: '' }
    : maxDiff <= 10
      ? { text: 'جميع الفروق ضمن المستهدف ±10٪ (الحد الأقصى ±15٪)،', bg: '#DFF9F3', fg: '#0B8F6E', dot: '#07DDB9', rvi: preview?.rvi ?? null, conf: ' بثقة عالية' }
      : maxDiff <= 15
        ? { text: 'بعض الفروق بين 10٪ و15٪، مقبولة بحد أقصى،', bg: '#FFF4DB', fg: '#8A6316', dot: '#E8B04B', rvi: preview?.rvi ?? null, conf: ' بثقة متوسطة' }
        : { text: `أعلى فرق ${arPct(maxDiff)} يتجاوز الحد الأقصى ±15٪، لا يمكن الاعتماد · اطلب إعادة القياس`, bg: '#FDE8E4', fg: '#A33A22', dot: '#E5533D', rvi: null, conf: '' };

  const rec = n(lab.rec);
  const call = async (body: Record<string, unknown>, url = `/api/admin/verify/${encodeURIComponent(data.code)}`) => {
    setBusy(true); setError('');
    const r = await postJson<{ oppCode?: string }>(url, body);
    setBusy(false);
    if (!r.ok) { setError(r.error || 'تعذّر تنفيذ الإجراء'); return null; }
    router.refresh();
    return r;
  };

  const st = data.stats;
  const v = {
    user, code: data.code, org: data.org,
    title: ['التحقق المخبري', 'تجهيز الفرصة للنشر', 'تم النشر'][step],
    at0: step === 0, at1: step === 1, at2: step === 2,
    sensor: { mg: fmt(data.sensor.mg), ca: fmt(data.sensor.ca), ec: fmt(data.sensor.ec, 1) },
    lab, set: (k: keyof typeof lab) => (e: React.ChangeEvent<HTMLInputElement>) => setLab({ ...lab, [k]: e.target.value }),
    diff: { mg: cell(diffs.mg), ca: cell(diffs.ca), ec: cell(diffs.ec) },
    verdict, error, busy,
    recNote: rec === null ? 'أدخل نسبة الاسترداد إن توفرت · تظهر للشركات' : rec >= 80 ? 'فوق الحد الأدنى 80٪ · تظهر للشركات' : 'أقل من الحد الأدنى 80٪ · تظهر للشركات',
    recColor: rec === null ? '#4A5B78' : rec >= 80 ? '#0B8F6E' : '#A33A22',
    approveLabel: busy ? 'لحظة…' : 'اعتمد النتائج وجهّز الفرصة',
    remeasureLabel: 'اطلب إعادة القياس',
    approve: () => call({ action: 'approve', mg: n(lab.mg), ca: n(lab.ca), ec: n(lab.ec), recoveryPct: rec }),
    remeasure: () => call({ action: 'remeasure' }),
    pickLab: async (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0]; e.target.value = '';
      if (!f) return;
      try {
        const XLSX = await import('xlsx');
        const wb = XLSX.read(await f.arrayBuffer(), { type: 'array' });
        const sheet = XLSX.utils.sheet_to_json<unknown[]>(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: '' });
        const head = (sheet[0] || []).map(String);
        const map = mapColumns(head).mapping;
        const at = (f2: string) => map.indexOf(f2 as never);
        const recIdx = head.findIndex((h) => /recovery|استرداد/.test(headerKey(h)));
        const row = sheet.slice(1).find((r) => String(r[at('sample_id')] ?? '').trim() === data.code) ?? sheet[1];
        if (!row) { setError('الملف لا يحتوي صفوفًا'); return; }
        const pick = (i: number) => (i >= 0 && toNumber(row[i]) !== null ? String(toNumber(row[i])) : '');
        setLab({ mg: pick(at('mg')) || lab.mg, ca: pick(at('ca')) || lab.ca, ec: pick(at('ec')) || lab.ec, rec: pick(recIdx) || lab.rec });
      } catch { setError('تعذّرت قراءة ملف المختبر'); }
    },
    region, setRegion: (e: React.ChangeEvent<HTMLInputElement>) => setRegion(e.target.value),
    previewCode: data.oppCode ?? 'OPP-جديد',
    preview: { title: data.title, rvi: data.rvi, v1: data.v1, v2: data.v2, v3: data.lab.rec !== null ? `استرداد مثبت مخبريًا ${fmt(data.lab.rec)}٪` : 'موثّقة مخبريًا' },
    publishLabel: busy ? 'جاري النشر…' : 'انشر الفرصة بدون اسم المحطة',
    publish: () => (region.trim() ? call({ region }, `/api/admin/publish/${encodeURIComponent(data.code)}`) : setError('حدّد المنطقة التي تظهر للشركات')),
    publishedText: data.sentCount ? `وصلت إلى ${data.sentCount} ${data.sentCount === 1 ? 'شركة مطابقة' : data.sentCount === 2 ? 'شركتين مطابقتين' : 'شركات مطابقة'}، وسنبلغ المحطة فور ورود أي اهتمام` : 'نُشرت في سوق الفرص، وسنبلغ المحطة فور ورود أي اهتمام',
    oppHref: data.oppCode ? `/market/${data.oppCode}` : '/market',
    stats: {
      verified: st.verified, avgDiff: Math.round(st.avgDiff), remeasured: st.remeasured,
      wVerified: `${Math.min(100, st.verified * 10)}%`, wAvg: `${Math.min(100, st.avgDiff * 10)}%`, wRemeasured: `${Math.min(100, st.remeasured * 10)}%`,
    },
  };
  return <VerifyView v={v} />;
}
