'use client';
import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UploadView } from '@/components/views/UploadView';
import { useTour } from '@/components/hooks/useTour';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import { parseSheet, applyFixes, FIELD_LABELS, CORE_FIELDS, TEMPLATE_HEADERS, toNumber, type Field, type ParsedRow } from '@/lib/ai/columns';

const OK = { bg: '#F2FBF7', bd: '#BFE9D3', fg: '#0A1640', mark: '✓' };
const OPT = { bg: '#F5F8FA', bd: '#DCE6EC', fg: '#4A5B78', mark: 'اختياري' };
const MAX_BYTES = 10 * 1024 * 1024;
const fmt = (v: unknown, d = 0) => (typeof v === 'number' ? v.toLocaleString('en-US', { maximumFractionDigits: d }) : v ? String(v) : '—');

async function loadXlsx() { return import('xlsx'); }

/** Parsed row -> API row shape (lib/ai/analyze SampleRow). */
function toSample(r: ParsedRow) {
  const v = r.values;
  return {
    sampleId: (v.sample_id as string) ?? null, sampledAt: (v.date as string) ?? null,
    mg: v.mg, ca: v.ca, na: v.na, k: v.k, cl: v.cl, so4: v.so4, hco3: v.hco3, ec: v.ec, feedEc: v.feed_ec,
    ph: v.ph, tempC: v.temp, recovery: v.recovery, flow: v.flow, notes: (v.notes as string) ?? null, labName: (v.lab_name as string) ?? null,
  };
}

export function UploadClient({ user }: { user: UserVals }) {
  const router = useRouter();
  const tour = useTour();
  const [tab, setTab] = useState<'excel' | 'manual'>('excel');
  const [stage, setStage] = useState<'empty' | 'uploading' | 'ready'>('empty');
  const [pct, setPct] = useState(0);
  const [fileName, setFileName] = useState('');
  const [sheet, setSheet] = useState<unknown[][] | null>(null);
  const [overrides, setOverrides] = useState<Record<number, Field | null>>({});
  const [fixed, setFixed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const parsed = useMemo(() => (sheet ? parseSheet(sheet, overrides) : null), [sheet, overrides]);
  const rows = useMemo(() => (parsed ? (fixed ? applyFixes(parsed.rows) : parsed.rows) : []), [parsed, fixed]);
  const counts = useMemo(() => {
    const c = { valid: 0, warning: 0, error: 0 };
    for (const r of rows) c[r.status]++;
    return c;
  }, [rows]);

  const readFile = async (file: File | Blob, name: string) => {
    setError('');
    if (file.size > MAX_BYTES) { setError('حجم الملف أكبر من ١٠ ميجا'); return; }
    if (!/\.(xlsx|xls|csv)$/i.test(name)) { setError('الصيغ المدعومة: .xlsx و .xls و .csv'); return; }
    if (timer.current) clearInterval(timer.current);
    setStage('uploading'); setPct(0); setFileName(name); setFixed(false); setOverrides({});
    timer.current = setInterval(() => setPct((p) => Math.min(92, p + 8)), 90);
    try {
      const XLSX = await loadXlsx();
      const wb = XLSX.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json<unknown[]>(ws, { header: 1, raw: true, defval: '' });
      if (data.length > 5002) throw new Error('الحد الأقصى ٥٬٠٠٠ صف في الملف الواحد');
      const p = parseSheet(data);
      if (!p.mapping.some((f) => f === 'mg')) throw new Error('لم نجد عمود المغنيسيوم في الملف، استخدم القالب الجاهز أو اختر الحقول يدويًا');
      // a sensible default for columns we did not recognise: lab name if it looks like one, else ignore
      const o: Record<number, Field | null> = {};
      p.mapping.forEach((f, i) => { if (!f && p.headers[i]) o[i] = /lab|مختبر/i.test(p.headers[i]) && !p.mapping.includes('lab_name') ? 'lab_name' : null; });
      setOverrides(o);
      setSheet(data);
      if (timer.current) clearInterval(timer.current);
      setPct(100); setStage('ready');
    } catch (e) {
      if (timer.current) clearInterval(timer.current);
      setStage('empty'); setSheet(null);
      setError((e as Error).message || 'تعذّرت قراءة الملف');
    }
  };

  const preview = useMemo(() => {
    const bad = rows.filter((r) => r.status !== 'valid').slice(0, 4);
    const good = rows.filter((r) => r.status === 'valid').slice(0, Math.max(2, 6 - bad.length));
    return [...good.slice(0, 2), ...bad, ...good.slice(2)].slice(0, 6).map((r) => ({
      id: (r.values.sample_id as string) || `صف ${r.line}`,
      mg: typeof r.values.mg === 'number' ? fmt(r.values.mg, 2) : 'فارغة', mgMissing: typeof r.values.mg !== 'number',
      ca: fmt(r.values.ca, 2), ec: fmt(r.values.ec, 1), flow: fmt(r.values.flow),
      message: r.status === 'valid' ? 'صالحة' : r.message,
      bg: r.status === 'valid' ? '#F3F7FD' : r.status === 'warning' ? '#FFF6E2' : '#FDEDEA',
      color: r.status === 'valid' ? '#0B8F6E' : r.status === 'warning' ? '#8A6316' : '#A33A22',
    }));
  }, [rows]);

  const unknown = parsed
    ? parsed.headers.map((h, i) => ({ h, i })).filter(({ h, i }) => h && !parseSheet([parsed.headers], {}).mapping[i]).map(({ h, i }) => {
      const used = new Set(parsed.mapping.filter((f, j) => f && j !== i));
      const fields = (Object.keys(FIELD_LABELS) as Field[]).filter((f) => !used.has(f));
      return {
        index: i, header: h, value: overrides[i] ?? '',
        options: [...fields.map((f) => ({ value: f, label: FIELD_LABELS[f] })), { value: '', label: 'تجاهل هذا العمود' }],
        onChange: (e: React.ChangeEvent<HTMLSelectElement>) => setOverrides({ ...overrides, [i]: (e.target.value || null) as Field | null }),
      };
    })
    : [];

  const maps = parsed
    ? parsed.mapping.map((f, i) => ({ f, i })).filter(({ f }) => f).map(({ f, i }) => ({ col: parsed.headers[i], field: FIELD_LABELS[f!], ...(CORE_FIELDS.includes(f!) ? OK : OPT) }))
    : [];
  const auto = parsed ? parseSheet([parsed.headers]).matched : 0;
  const needsFix = counts.warning + counts.error > 0;
  const n = counts.warning + counts.error;

  const submitRows = async (list: Record<string, unknown>[], source: 'excel' | 'manual', name?: string) => {
    setBusy(true); setError('');
    const r = await postJson<{ code: string }>('/api/submissions', { rows: list, source, fileName: name });
    if (r.ok) { router.push(`/owner?s=${encodeURIComponent(r.code)}`); router.refresh(); return; }
    setBusy(false); setError(r.error || 'تعذّر الاستيراد');
  };

  // ---- manual entry
  const [mf, setMf] = useState({ date: new Date().toISOString().slice(0, 10), mg: '', ca: '', ec: '', flow: '', na: '', cl: '', so4: '', ph: '', temp: '', notes: '' });
  const field = (k: keyof typeof mf, label: string, opts: { unit?: string; type?: string; required?: boolean } = {}) => (
    <label key={k} style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '16px', fontWeight: 600 }}>
      <span>{label}{opts.unit && <span dir="ltr" style={{ fontWeight: 400, color: '#4A5B78' }}>{` (${opts.unit})`}</span>}{!opts.required && opts.type !== 'date' && <span style={{ fontWeight: 400, color: '#4A5B78', fontSize: '14px' }}>{' · اختياري'}</span>}</span>
      <input type={opts.type ?? 'text'} inputMode={opts.type ? undefined : 'decimal'} dir={opts.type === 'date' ? 'ltr' : undefined} required={opts.required} value={mf[k]} onChange={(e) => setMf({ ...mf, [k]: e.target.value })}
        style={{ fontFamily: 'inherit', fontSize: '17px', height: '50px', padding: '0 14px', borderRadius: '14px', border: '1px solid #D2DDF3', background: '#FFFFFF', color: '#0A1640' }} />
    </label>
  );
  const manual = (
    <section style={{ borderRadius: '18px', background: 'linear-gradient(180deg, #FFFFFF, #F7FAFE)', boxShadow: '0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <h2 style={{ margin: 0, fontFamily: "'Alexandria', sans-serif", fontWeight: 700, fontSize: '20px', color: '#0C1975' }}>إدخال عيّنة يدويًا</h2>
        <span style={{ fontSize: '15px', color: '#4A5B78' }}>المغنيسيوم والتدفق مطلوبان، وما لم تُدخله يقدّره الذكاء الاصطناعي من الموصلية</span>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); manualSubmit(); }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
        {field('date', 'تاريخ أخذ العيّنة', { type: 'date', required: true })}
        {field('mg', 'مغنيسيوم', { unit: 'mg/L', required: true })}
        {field('flow', 'التدفق اليومي', { unit: 'm³/d', required: true })}
        {field('ec', 'الموصلية', { unit: 'mS/cm' })}
        {field('ca', 'كالسيوم', { unit: 'mg/L' })}
        {field('na', 'صوديوم', { unit: 'mg/L' })}
        {field('cl', 'كلوريد', { unit: 'mg/L' })}
        {field('so4', 'كبريتات', { unit: 'mg/L' })}
        {field('ph', 'الرقم الهيدروجيني')}
        {field('temp', 'درجة الحرارة', { unit: '°C' })}
        <button type="submit" hidden aria-hidden="true" tabIndex={-1} />
      </form>
      <div>
        <a href="#" role="button" onClick={(e) => { e.preventDefault(); manualSubmit(); }} style={{ display: 'inline-flex', alignItems: 'center', fontSize: '18px', fontWeight: 700, height: '52px', padding: '0 28px', borderRadius: '14px', background: '#1971E5', color: '#FFFFFF', textDecoration: 'none', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), 0 12px 26px rgba(25,113,229,0.4)', opacity: busy ? 0.6 : 1 }}>
          {busy ? 'جاري التحليل…' : 'حلّل العيّنة'}
        </a>
      </div>
    </section>
  );
  function manualSubmit() {
    if (busy) return;
    const num = (s: string) => toNumber(s);
    if (num(mf.mg) === null || num(mf.flow) === null) { setError('أدخل قيمة المغنيسيوم والتدفق اليومي على الأقل'); return; }
    void submitRows([{
      sampleId: null, sampledAt: mf.date || null, mg: num(mf.mg), ca: num(mf.ca), na: num(mf.na), k: null, cl: num(mf.cl), so4: num(mf.so4), hco3: null,
      ec: num(mf.ec), feedEc: null, ph: num(mf.ph), tempC: num(mf.temp), recovery: null, flow: num(mf.flow), notes: mf.notes || null, labName: null,
    }], 'manual');
  }

  const v = {
    user, ...tour, tab, isExcel: tab === 'excel', isManual: tab === 'manual', manual, error, busy,
    tabExcel: () => setTab('excel'), tabManual: () => setTab('manual'), tabSensors: () => router.push('/device'),
    steps: [
      { n: '١', label: 'رفع الملف', state: stage === 'empty' ? 'current' : 'done' },
      { n: '٢', label: 'مطابقة الأعمدة', state: stage === 'empty' ? 'todo' : stage === 'ready' && fixed ? 'done' : 'current' },
      { n: '٣', label: 'المراجعة والاستيراد', state: stage === 'ready' && fixed ? 'current' : 'todo' },
    ],
    isEmpty: stage === 'empty', hasFile: stage !== 'empty', isReady: stage === 'ready', notReady: stage !== 'ready',
    mapHint: stage === 'uploading' ? 'نقرأ الملف ونطابق الأعمدة…' : 'ارفع ملفًا لنطابق أعمدته مع حقول المنصة تلقائيًا',
    fileName, pct,
    fileStatus: stage === 'ready' && parsed ? `${parsed.rows.length} صف · ${parsed.total} أعمدة · تم الرفع` : `جاري الرفع ${pct}٪`,
    pick: (e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; if (f) void readFile(f, f.name); e.target.value = ''; },
    dragOver: (e: React.DragEvent) => e.preventDefault(),
    drop: (e: React.DragEvent) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) void readFile(f, f.name); },
    sample: async () => {
      const res = await fetch('/samples/reject-samples-demo.xlsx');
      void readFile(await res.blob(), 'عينات-تجريبية.xlsx');
    },
    clear: () => { if (timer.current) clearInterval(timer.current); setStage('empty'); setPct(0); setFileName(''); setSheet(null); setError(''); },
    downloadTemplate: async (e: React.MouseEvent) => {
      e.preventDefault();
      const XLSX = await loadXlsx();
      const ws = XLSX.utils.aoa_to_sheet([TEMPLATE_HEADERS, ['RK-0001', '2026-10-01', 2640, 820, 98.6, 12000, '', 'مختبر الجامعة', 21500, 39000, 5400, 8.2, 30, 57, 42]]);
      ws['!cols'] = TEMPLATE_HEADERS.map(() => ({ wch: 16 }));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'عينات');
      XLSX.writeFile(wb, 'قالب-عينات-Reject2Value.xlsx');
    },
    matchedText: parsed ? `طابقنا ${auto} من ${parsed.total} تلقائيًا` : '',
    maps, unknown, counts, preview, needsFix,
    importLabel: busy ? 'جاري الاستيراد والتحليل…' : `استورد ${counts.valid.toLocaleString('en-US')} عيّنة وحلّلها`,
    fixLabel: n === 1 ? 'صحّح الصف أولًا' : n === 2 ? 'صحّح الصفين أولًا' : `صحّح ${n} صفوف أولًا`,
    applyFixes: () => setFixed(true),
    importRows: (e: React.MouseEvent) => {
      e.preventDefault();
      if (busy || !counts.valid) return;
      void submitRows(rows.filter((r) => r.status === 'valid').map(toSample), 'excel', fileName);
    },
  };
  return <UploadView v={v} />;
}
