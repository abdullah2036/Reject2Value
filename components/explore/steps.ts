/** Walkthrough steps per screen while exploring. Each step points at an element marked data-tour="<target>";
 *  steps whose element isn't on the page (or isn't visible) are skipped. Text is [Arabic, English]. */
export interface Step { target: string; title: [string, string]; body: [string, string] }

const STEPS: Record<string, Step[]> = {
  '/owner': [
    { target: 'menu', title: ['مساحة عملك', 'Your workspace'], body: ['من هنا تنتقل بين نتيجة التحليل، وإضافة عيّنة جديدة، والعروض الواردة، ووحدة القياس', 'Move between your analysis results, adding a new sample, incoming offers and the measurement unit'] },
    { target: 'rvi', title: ['مؤشر قيمة الرجيع RVI', 'The RVI score'], body: ['رقم من 100 يلخّص قيمة رجيعك: تركيز المعادن، وثبات التدفق، وموثوقية البيانات. كلما ارتفع زادت جاذبيته للمستثمرين', "A score out of 100 that sums up your brine's value: mineral concentration, steady flow and how reliable the data is. The higher it is, the more it appeals to investors"] },
    { target: 'paths', title: ['مقارنة المسارين', 'Two paths compared'], body: ['نقارن استخلاص المعادن بتحويل الرجيع إلى مياه ري، من حيث التكلفة والعائد والمخاطر، ونرشّح الأنسب لمحطتك', 'We compare recovering minerals with turning the brine into irrigation water, by cost, return and risk, and recommend the better fit for your plant'] },
    { target: 'next', title: ['الخطوة التالية', 'The next step'], body: ['اطلب التحقق المخبري، وبعد اعتماد فريقنا تُنشر الفرصة للشركات دون اسم محطتك', "Request lab verification. Once our team approves it, the opportunity goes to companies without your plant's name"] },
    { target: 'offers', title: ['العروض على فرصتك', 'Offers on your opportunity'], body: ['تظهر هنا اهتمامات الشركات مع نسبة تطابقها، وأنت من يقرر الموافقة', "Companies' interest shows up here with how well each one matches, and you decide whom to approve"] },
  ],
  '/upload': [
    { target: 'methods', title: ['ثلاث طرق للإضافة', 'Three ways to add samples'], body: ['ارفع ملف Excel، أو أدخل القراءات يدويًا، أو اربط حساسات المحطة لتصل القراءات تلقائيًا', "Upload an Excel file, type readings in by hand, or connect your plant's sensors so readings arrive automatically"] },
    { target: 'drop', title: ['ارفع ملفك', 'Upload your file'], body: ['اسحب الملف هنا أو جرّب الملف التجريبي. في الاستكشاف يُحلَّل الملف فورًا ولا يُحفظ', 'Drop your file here or try the sample file. While exploring, the file is analyzed right away and never saved'] },
    { target: 'map', title: ['مطابقة الأعمدة', 'Column matching'], body: ['نتعرّف على أعمدة ملفك تلقائيًا، ونشير إلى الصفوف التي تحتاج تصحيحًا قبل الاستيراد', "We recognize your file's columns automatically and flag any rows that need fixing before import"] },
    { target: 'after', title: ['ماذا يحدث بعد ذلك', 'What happens next'], body: ['بعد الاستيراد تحصل على مؤشر RVI ومقارنة المسارين خلال ثوانٍ', 'After import you get your RVI score and the two-path comparison within seconds'] },
  ],
  '/offers': [
    { target: 'stages', title: ['مراحل الصفقة', 'Deal stages'], body: ['يمرّ كل عرض بأربع مراحل: اهتمام الشركة، ثم موافقتك، ثم توقيع اتفاقية السرية، ثم الصفقة', "Every offer goes through four stages: the company's interest, your approval, the NDA signature, then the deal"] },
    { target: 'partners', title: ['عروض الشركات', 'Company offers'], body: ['لكل شركة نسبة تطابق مع رجيعك. وافق لترسل اتفاقية السرية، وتبقى الهويات مخفية حتى يوقّع الطرفان', 'Each company has a match score with your brine. Approve to send the NDA; both identities stay hidden until both sides sign'] },
    { target: 'perf', title: ['أداء فرصتك', "Your opportunity's performance"], body: ['تابع عدد المشاهدات والاهتمامات منذ نشر الفرصة', 'Track views and interest since the opportunity went live'] },
  ],
  '/device': [
    { target: 'live', title: ['قراءات الحساسات', 'Live sensor readings'], body: ['الموصلية والمغنيسيوم والتدفق كما تقيسها وحدة القياس في المحطة', "Conductivity, magnesium and flow as the plant's measurement unit reads them"] },
    { target: 'cal', title: ['المعايرة', 'Calibration'], body: ['معايرة يومية بسيطة تحافظ على دقة القراءات', 'A quick daily calibration keeps the readings accurate'] },
    { target: 'acc', title: ['الدقة مقارنة بالمختبر', 'Accuracy against the lab'], body: ['نقارن قراءات الحساس بنتيجة المختبر لتعرف مدى موثوقيتها', "We compare the sensor's readings with the lab result to show how far you can trust them"] },
    { target: 'pulse', title: ['نبض القراءات', 'Reading pulse'], body: ['حركة القراءات خلال الأيام الماضية، لتلاحظ أي تغيّر في التشغيل', 'How the readings moved over recent days, so you can spot any change in operations'] },
  ],
  '/market': [
    { target: 'menu', title: ['مساحة شركتك', "Your company's workspace"], body: ['من هنا تصل إلى سوق الفرص واهتماماتك واتفاقيات السرية وصفقاتك', 'Reach the marketplace, your interests, NDAs and deals from here'] },
    { target: 'search', title: ['ابحث وصدّر', 'Search and export'], body: ['ابحث بالمادة أو المنطقة، وصدّر القائمة إلى Excel', 'Search by material or region, and export the list to Excel'] },
    { target: 'filters', title: ['صفِّ الفرص', 'Filter opportunities'], body: ['اختر المادة التي تهمك، أو اعرض الفرص الموثّقة مخبريًا فقط', 'Pick the material you care about, or show lab-verified opportunities only'] },
    { target: 'featured', title: ['الأعلى تطابقًا معك', 'Your best match'], body: ['تعرض كل فرصة مؤشر RVI ونتيجة التحقق، أما اسم المحطة فيبقى مخفيًا حتى توقيع اتفاقية السرية', "Each opportunity shows its RVI and verification result. The plant's name stays hidden until an NDA is signed"] },
    { target: 'account', title: ['حسابك', 'Your account'], body: ['تابع اهتماماتك وتفاصيل العمولة في مكان واحد', 'Follow your interests and commission details in one place'] },
  ],
  '/market/[code]': [
    { target: 'hero', title: ['بطاقة الفرصة', 'The opportunity at a glance'], body: ['المادة والكمية المتوقعة ومؤشر RVI والمخاطر الرئيسية، دون اسم المحطة', "The material, expected volume, RVI and main risks, without the plant's name"] },
    { target: 'stages', title: ['مسار الصفقة', 'The deal path'], body: ['من اهتمامك إلى موافقة المحطة، ثم اتفاقية السرية، ثم الصفقة', "From your interest to the plant's approval, then the NDA, then the deal"] },
    { target: 'interest', title: ['أبدِ اهتمامك', 'Express interest'], body: ['اكتب رسالة قصيرة للمحطة، وتصلها دون اسم شركتك', "Write a short note to the plant. It reaches them without your company's name"] },
    { target: 'trust', title: ['لماذا يمكن الوثوق بها', 'Why you can trust it'], body: ['تمرّ كل فرصة بقراءات الحساس، والتحليل المخبري، ومؤشر RVI، واعتماد فريقنا قبل النشر', "Every opportunity goes through sensor readings, lab analysis, the RVI score and our team's approval before it's published"] },
  ],
};

/** The steps key for a page path (paths without the language prefix). */
export function walkKey(path: string): string {
  return /^\/market\/[^/]+$/.test(path) ? '/market/[code]' : path;
}

export function stepsFor(path: string): Step[] {
  return STEPS[walkKey(path)] ?? [];
}
