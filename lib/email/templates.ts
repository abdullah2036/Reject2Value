/** Arabic, RTL, brand-styled emails (navy / teal / gold, drop mark + wordmark). */
import type { SentMail } from './send';

const appUrl = () => (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, '');
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

interface Block { title: string; lines: string[]; code?: string; cta?: { label: string; href: string }; facts?: [string, string][] }

function layout(b: Block): { html: string; text: string } {
  const facts = b.facts?.length
    ? `<table role="presentation" width="100%" style="border-collapse:collapse;margin:8px 0 4px">${b.facts
        .map(([k, v]) => `<tr><td style="padding:8px 0;color:#4A5B78;font-size:14px;width:40%">${esc(k)}</td><td style="padding:8px 0;color:#0A1640;font-size:15px;font-weight:600">${esc(v)}</td></tr>`)
        .join('')}</table>`
    : '';
  const code = b.code
    ? `<div dir="ltr" style="margin:18px 0;text-align:center"><span style="display:inline-block;padding:14px 26px;border-radius:14px;background:#F3F7FD;border:1px solid #DCE6F7;font-family:'Courier New',monospace;font-size:34px;font-weight:700;letter-spacing:10px;color:#0C1975">${esc(b.code)}</span></div>`
    : '';
  const cta = b.cta
    ? `<div style="margin:22px 0 6px"><a href="${esc(b.cta.href)}" style="display:inline-block;padding:13px 26px;border-radius:14px;background:#1971E5;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:16px">${esc(b.cta.label)}</a></div>`
    : '';
  const html = `<!doctype html><html lang="ar" dir="rtl"><body style="margin:0;padding:0;background:#F3F7FD">
<table role="presentation" width="100%" style="background:#F3F7FD;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" style="max-width:560px;border-collapse:separate;border-spacing:0;background:#FFFFFF;border-radius:20px;overflow:hidden;box-shadow:0 16px 40px rgba(12,25,117,0.10);font-family:'IBM Plex Sans Arabic',Tahoma,Arial,sans-serif;direction:rtl;text-align:right">
<tr><td style="background:#0C1975;background-image:radial-gradient(circle at 20% 40%,#1C3F86 0%,#15307E 32%,#0C1975 60%,#08115A 100%);padding:22px 26px">
<span dir="ltr" style="font-family:Alexandria,Arial,sans-serif;font-weight:700;font-size:20px;letter-spacing:0.03em;color:#FFFFFF">REJECT<span style="color:#E8B04B">2</span>VALUE</span>
<div style="color:#B8CBEB;font-size:14px;margin-top:4px">لرجيعك قيمة، دعنا نقيسها</div></td></tr>
<tr><td style="padding:26px 26px 8px"><h1 style="margin:0 0 12px;font-family:Alexandria,Tahoma,sans-serif;font-size:22px;color:#0C1975">${esc(b.title)}</h1>
${b.lines.map((l) => `<p style="margin:0 0 10px;font-size:16px;line-height:1.8;color:#0A1640">${esc(l)}</p>`).join('')}
${code}${facts}${cta}</td></tr>
<tr><td style="padding:16px 26px 24px;color:#8FA6D0;font-size:13px;line-height:1.7;border-top:1px solid #EEF3FB">هذه رسالة آلية من منصة Reject2Value، لا تُظهر اسم أي محطة قبل موافقتها وتوقيع اتفاقية السرية.</td></tr>
</table></td></tr></table></body></html>`;
  const text = [b.title, '', ...b.lines, b.code ? `\nالرمز: ${b.code}\n` : '', ...(b.facts || []).map(([k, v]) => `${k}: ${v}`), b.cta ? `\n${b.cta.label}: ${b.cta.href}` : '']
    .filter((x) => x !== undefined).join('\n');
  return { html, text };
}

const mail = (to: string, subject: string, b: Block): SentMail => ({ to, subject, ...layout(b) });

export const tpl = {
  code(to: string, purpose: 'signup' | 'login' | 'team' | 'team_signup', code: string): SentMail {
    const what = purpose === 'signup' ? 'تأكيد إنشاء حسابك' : purpose === 'team' ? 'دخول بوابة الفريق'
      : purpose === 'team_signup' ? 'تأكيد طلب حساب الفريق' : 'تسجيل الدخول';
    return mail(to, `${code} رمز ${what} في Reject2Value`, {
      title: `رمز ${what}`,
      lines: ['أدخل هذا الرمز في الصفحة المفتوحة لديك، وهو صالح لمدة ١٠ دقائق.', 'إن لم تطلب هذا الرمز فتجاهل الرسالة، ولن يتغير شيء في حسابك.'],
      code,
    });
  },
  welcome(to: string, name: string, role: 'owner' | 'partner'): SentMail {
    return mail(to, 'أهلًا بك في Reject2Value', {
      title: `أهلًا ${name}`,
      lines: role === 'owner'
        ? ['تم إنشاء حساب منشأتك. ارفع أول ملف عيّنات لتعرف مؤشر قيمة رجيعك RVI والمسار الأجدى له.', 'اسم جهتك لا يظهر لأي طرف قبل موافقتك وتوقيع اتفاقية السرية.']
        : ['تم إنشاء حسابك. تصفّح الفرص الموثّقة مخبريًا وأبدِ اهتمامك دون أي رسوم، ولا تُدفع عمولة النجاح إلا عند إتمام الصفقة.'],
      cta: role === 'owner' ? { label: 'أضف أول عيّنة', href: `${appUrl()}/upload` } : { label: 'تصفّح الفرص', href: `${appUrl()}/market` },
    });
  },
  verificationRequestedOwner(to: string, code: string): SentMail {
    return mail(to, `وصل طلب التحقق للعيّنة ${code}`, {
      title: 'وصل طلبك إلى فريق Reject2Value',
      lines: [`نتحقق من العيّنة ${code} مخبريًا خلال ٣ إلى ٥ أيام، ثم نعرضها فرصةً دون اسم محطتك.`, 'سنبلغك فور نشر الفرصة.'],
      cta: { label: 'اطّلع على النتيجة', href: `${appUrl()}/owner?s=${encodeURIComponent(code)}` },
    });
  },
  verificationRequestedTeam(to: string, code: string, org: string, rvi: number, product: string): SentMail {
    return mail(to, `طلب تحقق جديد: ${code} · RVI ${rvi}`, {
      title: 'عيّنة جديدة بانتظار التحقق المخبري',
      lines: [`طلبت ${org} التحقق من العيّنة ${code} ونشرها.`],
      facts: [['المسار المقترح', product], ['RVI أولي', String(rvi)]],
      cta: { label: 'ابدأ التحقق', href: `${appUrl()}/admin/verify/${encodeURIComponent(code)}` },
    });
  },
  published(to: string, oppCode: string, title: string): SentMail {
    return mail(to, `نُشرت فرصتك ${oppCode}`, {
      title: 'نُشرت الفرصة دون اسم محطتك',
      lines: [`اعتمد فريقنا نتائج المختبر ونشر الفرصة «${title}» في سوق الفرص.`, 'سنبلغك فور ورود أي اهتمام من الشركات.'],
      cta: { label: 'تابع العروض', href: `${appUrl()}/offers` },
    });
  },
  remeasure(to: string, code: string, reason: string): SentMail {
    return mail(to, `مطلوب إعادة القياس للعيّنة ${code}`, {
      title: 'نحتاج إعادة القياس قبل النشر',
      lines: [reason, 'أعد أخذ العيّنة أو تحقق من معايرة الحساس، ثم ارفع البيانات الجديدة.'],
      cta: { label: 'أضف عيّنة جديدة', href: `${appUrl()}/upload` },
    });
  },
  newOpportunity(to: string, oppCode: string, title: string, region: string, rvi: number, score: number): SentMail {
    return mail(to, `فرصة جديدة تطابق اهتماماتك: ${oppCode}`, {
      title: 'فرصة موثّقة مخبريًا تطابق اهتماماتك',
      lines: [`${title} · ${region}`, 'هوية المحطة مخفية حتى توقيع اتفاقية السرية.'],
      facts: [['مؤشر RVI', String(rvi)], ['نسبة التطابق', `${score}٪`]],
      cta: { label: 'اطّلع على الفرصة', href: `${appUrl()}/market/${encodeURIComponent(oppCode)}` },
    });
  },
  newInterest(to: string, oppCode: string, partnerKind: string, message: string): SentMail {
    return mail(to, `اهتمام جديد بفرصتك ${oppCode}`, {
      title: 'جهة جديدة مهتمة بفرصتك',
      lines: [`${partnerKind} أبدت اهتمامها بالفرصة ${oppCode}.`, message ? `«${message}»` : '', 'وافق لنرسل اتفاقية السرية، وتبقى هويتك مخفية حتى توقيعها.'].filter(Boolean),
      cta: { label: 'راجع العروض', href: `${appUrl()}/offers` },
    });
  },
  interestApproved(to: string, oppCode: string): SentMail {
    return mail(to, `وافقت المحطة: اتفاقية السرية جاهزة · ${oppCode}`, {
      title: 'اتفاقية السرية جاهزة للتوقيع',
      lines: [`وافقت المحطة على اهتمامك بالفرصة ${oppCode}.`, 'وقّع الاتفاقية لتظهر لك هوية المحطة ويبدأ التفاوض.'],
      cta: { label: 'راجع ووقّع', href: `${appUrl()}/market/${encodeURIComponent(oppCode)}` },
    });
  },
  interestDeclined(to: string, oppCode: string): SentMail {
    return mail(to, `تحديث على اهتمامك بالفرصة ${oppCode}`, {
      title: 'اعتذرت المحطة عن هذه الفرصة',
      lines: ['شكرًا لاهتمامك، يمكنك تصفّح فرص موثّقة أخرى في السوق.'],
      cta: { label: 'فرص أخرى', href: `${appUrl()}/market` },
    });
  },
  ndaSigned(to: string, oppCode: string, counterpart: [string, string][], forOwner: boolean): SentMail {
    return mail(to, `تم توقيع اتفاقية السرية · ${oppCode}`, {
      title: 'تم كشف الهوية ويمكن بدء التفاوض',
      lines: [forOwner ? 'وقّعت الشركة اتفاقية السرية، وهذه بياناتها:' : 'وقّعت اتفاقية السرية، وهذه بيانات المحطة:'],
      facts: counterpart,
      cta: { label: 'افتح الصفقة', href: `${appUrl()}${forOwner ? '/offers' : `/market/${encodeURIComponent(oppCode)}`}` },
    });
  },
  dealPending(to: string, oppCode: string, who: string): SentMail {
    return mail(to, `${who} اعتمد الصفقة · ${oppCode}`, {
      title: 'بانتظار اعتمادك للصفقة',
      lines: [`اعتمد ${who} الصفقة على الفرصة ${oppCode}، وتكتمل الصفقة باعتمادك.`],
      cta: { label: 'افتح الصفقة', href: `${appUrl()}/offers` },
    });
  },
  dealDone(to: string, oppCode: string): SentMail {
    return mail(to, `تمت الصفقة · ${oppCode}`, {
      title: 'تمت الصفقة',
      lines: [`اعتمد الطرفان الصفقة على الفرصة ${oppCode}.`, 'يتابع فريق Reject2Value معكم العقد وجدول التسليم وأول دفعة.'],
    });
  },
  dealTeam(to: string, oppCode: string, owner: string, partner: string): SentMail {
    return mail(to, `صفقة مكتملة: ${oppCode}`, {
      title: 'صفقة جديدة · عمولة مستحقة',
      lines: [`${owner} ↔ ${partner}`, 'أدخل قيمة الصفقة في مسار الصفقات لحساب العمولة.'],
      cta: { label: 'مسار الصفقات', href: `${appUrl()}/admin` },
    });
  },
  matchSent(to: string, oppCode: string, title: string, region: string, rvi: number, score: number): SentMail {
    return tpl.newOpportunity(to, oppCode, title, region, rvi, score);
  },
  faqQuestion(to: string, question: string): SentMail {
    return mail(to, 'سؤال جديد من زائر الموقع', {
      title: 'سؤال لم يجد البوت إجابته',
      lines: [`«${question}»`, 'راجع الأسئلة الشائعة وأضف الإجابة إن تكرر السؤال.'],
    });
  },
  teamRequest(to: string, name: string, email: string): SentMail {
    return mail(to, `طلب انضمام إلى بوابة الفريق: ${name}`, {
      title: 'طلب حساب جديد في بوابة الفريق',
      lines: [`طلب ${name} حسابًا في بوابة الفريق، وأكّد بريده برمز التحقق.`, 'لن يتمكن من الدخول قبل أن يوافق عليه أحد أعضاء الفريق. إن لم تعرفه فارفض الطلب.'],
      facts: [['الاسم', name], ['البريد', email]],
      cta: { label: 'راجع الطلب', href: `${appUrl()}/admin/team` },
    });
  },
  teamApproved(to: string, name: string): SentMail {
    return mail(to, 'تم تفعيل حسابك في بوابة الفريق', {
      title: `أهلًا ${name}`,
      lines: ['وافق فريق Reject2Value على طلبك. ادخل من بوابة الفريق ببريدك وكلمة المرور التي اخترتها، ثم برمز التحقق الذي يصلك.'],
      cta: { label: 'ادخل بوابة الفريق', href: `${appUrl()}/team` },
    });
  },
  teamDeclined(to: string, name: string): SentMail {
    return mail(to, 'بخصوص طلبك في بوابة الفريق', {
      title: `مرحبًا ${name}`,
      lines: ['لم تتم الموافقة على طلب حساب الفريق. إن كان ذلك خطأً فتواصل مع مدير المنصة.'],
    });
  },
};
