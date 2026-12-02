'use client';
import { useEffect, useState } from 'react';
import { LandingView } from '@/components/views/LandingView';

const FAQ = [
  { q: 'ما Reject2Value؟', a: 'منصة سعودية تقيس قيمة رجيع محطات التحلية، وتوثّقها مخبريًا، وتربطها بالشركات والمستثمرين المهتمين' },
  { q: 'هل يظهر اسم محطتي؟', a: 'لا، تُنشر الفرص دون اسم المحطة، ولا يظهر الاسم إلا بعد موافقتك وتوقيع اتفاقية السرية مع الشركة' },
  { q: 'ما مؤشر RVI؟', a: 'مؤشر لقيمة الرجيع من 100 يجمع أربعة عناصر: جودة التركيب، والكمية، والجدوى الاقتصادية، وموثوقية القياس؛ ما تجاوز 70 يُنشر فرصةً، وما دون 50 لا يُنشر، والتفاصيل في صفحة «كيف نحسب RVI»' },
  { q: 'كيف أرفع بياناتي؟', a: 'ثلاث طرق: الإدخال اليدوي، أو رفع ملف Excel وفق القالب الجاهز، أو ربط حساسات المحطة مباشرة' },
  { q: 'كم التكلفة؟', a: 'رسوم التقييم وربط البيانات 40,000 ريال لمرة واحدة، واشتراك المنصة 120,000 ريال سنويًا للمحطة، ويدفع الشريك المستثمر عمولة نجاح من 1 إلى 5٪ حسب قيمة الصفقة عند إتمامها فقط، والتسجيل مجاني للشركات، والأسعار تقديرية وتفاصيلها في صفحة الأسعار' },
];
const VERIFY_ANSWER = 'نتحقق مخبريًا من كل فرصة قبل نشرها، ونقبل فرق الحساس عن المختبر ضمن ±10٪ هدفًا و±15٪ حدًا أقصى';
const FALLBACK = 'سؤال مهم، سنحيله إلى فريق Reject2Value ليرد عليك في أقرب وقت';
const RULES: [RegExp, number][] = [
  [/اسم|هوي|سري|يظهر|يبان|خصوص/, 1], [/rvi|مؤشر|مقياس/, 2], [/رفع|excel|اكسل|إكسل|ملف|بيانات|حساس/, 3],
  [/تكلف|سعر|أسعار|كم |رسوم|اشتراك|عمول|فلوس/, 4], [/مختبر|تحقق|دق|موثوق/, 5], [/وش هي|ما هي|وش المنصة|فكرة|ايش|إيش|وش/, 0],
];

/** Keyword matcher from the design's FAQ bot. Returns -1 when no rule matches. */
export function matchFaq(text: string): number {
  const t = (text || '').toLowerCase();
  for (const [re, k] of RULES) if (re.test(t)) return k;
  return -1;
}

export function LandingClient() {
  // the assistant opens by default on wide screens; on phones it would cover the headline
  const [open, setOpen] = useState(false);
  useEffect(() => { if (window.matchMedia('(min-width: 761px)').matches) setOpen(true); }, []);
  const [qa, setQa] = useState<{ q: string; a: string } | null>(null);
  const [draft, setDraft] = useState('');
  const v = {
    open, hasQ: !!qa, q: qa?.q ?? '', a: qa?.a ?? '', draft,
    typed: (e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value),
    ask: (e?: React.FormEvent) => {
      e?.preventDefault();
      const txt = draft.trim();
      if (!txt) return;
      const k = matchFaq(txt);
      const a = k === 5 ? VERIFY_ANSWER : k >= 0 ? FAQ[k].a : FALLBACK;
      setQa({ q: txt, a });
      setDraft('');
      if (k < 0) fetch('/api/faq', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: txt }) }).catch(() => {});
    },
    faqs: FAQ.map((x) => ({ q: x.q, pick: () => setQa(x) })),
    toggle: () => setOpen((o) => !o),
  };
  return <LandingView v={v} />;
}
