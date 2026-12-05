/* Pricing screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import Link from 'next/link';
import { Sea } from '@/components/ui/Sea';

export const pricingCss = ".pg-pricing{margin:0}\n.pg-pricing a{color:#7ADBE7}.pg-pricing a:hover{color:#FFFFFF}\n.pg-pricing .wrapx{max-width:1296px;margin:0 auto;padding-left:max(20px,4vw);padding-right:max(20px,4vw)}\n.pg-pricing .nv a{color:#EAF2FF;text-decoration:none;font-size:17px}.pg-pricing .nv a:hover{color:#5CC8FF}\n.pg-pricing .sh{margin:0;display:flex;align-items:center;gap:12px;font-weight:700;font-size:clamp(24px,2.6vw,30px);color:#EAF2FF}\n.pg-pricing .sh::before{content:\"\";width:5px;height:32px;border-radius:3px;background:linear-gradient(180deg,#1971E5,#07DDB9);flex:none}\n.pg-pricing .btnp{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 24px;border-radius:10px;background:#1971E5;color:#fff !important;text-decoration:none;font-weight:700;font-size:18px}\n.pg-pricing .btnp:hover{background:#1766CE}\n.pg-pricing .btno{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 24px;border-radius:10px;border:1px solid #1971E5;color:#5CC8FF;text-decoration:none;font-weight:700;font-size:18px;background:rgba(255,255,255,0.06)}\n.pg-pricing .pc{background:rgba(255,255,255,0.06);border:1px solid rgba(122,219,231,0.2);border-radius:16px;padding:28px;display:flex;flex-direction:column;gap:14px;transition:transform .2s ease,box-shadow .2s ease}\n.pg-pricing .pc:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(12,25,117,.12)}\n.pg-pricing .tg{align-self:flex-start;font-size:15px;font-weight:700;padding:5px 12px;border-radius:999px;background:rgba(63,191,255,0.14);color:#7ADBE7}\n.pg-pricing .big{font-family:'Alexandria',sans-serif;font-weight:800;font-size:46px;line-height:1.1;color:#FFFFFF}\n.pg-pricing .ul2{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px;font-size:17px;color:#C9D8F2}\n.pg-pricing .ul2 li{display:flex;gap:10px;align-items:center}\n.pg-pricing .ck{width:22px;height:22px;border-radius:50%;background:rgba(7,221,185,0.13);color:#2DF0CF;display:grid;place-items:center;flex:none}\n.pg-pricing .tier{display:grid;grid-template-columns:1fr auto;gap:8px 16px;align-items:center;font-size:17px}\n.pg-pricing .tier b{font-family:'Alexandria',sans-serif;font-size:20px;color:#FFD27A}\n.pg-pricing .bar{height:8px;border-radius:999px;background:rgba(232,176,75,0.09);grid-column:1/3;overflow:hidden}\n.pg-pricing .bar i{display:block;height:8px;border-radius:999px;background:linear-gradient(90deg,#C98F22,#FFD27A);transform-origin:right;animation:grow 1.2s cubic-bezier(.2,.7,.2,1) both}\n@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n@keyframes rvIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}\n.pg-pricing .in{animation:rvIn .6s cubic-bezier(.2,.7,.2,1) both}\n.pg-pricing .d1{animation-delay:.08s}.pg-pricing .d2{animation-delay:.16s}.pg-pricing .d3{animation-delay:.24s}\n@media (max-width:760px){.pg-pricing .rv-links{display:none !important}}\n@media (prefers-reduced-motion:reduce){.pg-pricing .in,.pg-pricing .bar i{animation:none}.pg-pricing .pc{transition:none}}\n/* landing spirit */\n.pg-pricing{background:#040b30}\n@keyframes rvIn{from{opacity:0;filter:blur(10px);transform:translateY(16px)}to{opacity:1;filter:blur(0);transform:none}}\n.pg-pricing main>*{animation:rvIn .9s cubic-bezier(.2,.7,.2,1) both}\n.pg-pricing article:hover{box-shadow:0 18px 40px rgba(0,0,0,.35) !important}\n.pg-pricing input,.pg-pricing select,.pg-pricing textarea{color-scheme:dark}\n.pg-pricing th{color:#AFC3E6 !important}\n.pg-pricing ::placeholder{color:#7F95C2}\n.pg-pricing .sea{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0;-webkit-mask-image:linear-gradient(180deg,#000 0,#000 55%,transparent 100%);mask-image:linear-gradient(180deg,#000 0,#000 55%,transparent 100%)}";

export function PricingView({ v }: { v: any }) {
  return (
    <>
      {pricingCss && <style href="pg-pricing" precedence="medium">{pricingCss}</style>}
      <div className="pg-pricing" dir="rtl" style={{ minHeight: "1500px", background: "linear-gradient(180deg,#040b30 0%,#061451 30%,#08185c 60%,#061048 85%,#040b33 100%)", color: "#EAF2FF", fontFamily: "'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif", fontVariantNumeric: "tabular-nums" }}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="rvBase" x1="0.2" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#7ADBE7" />
            <stop offset="0.35" stopColor="#3FBFFF" />
            <stop offset="0.7" stopColor="#1971E5" />
            <stop offset="1" stopColor="#07DDB9" />
          </linearGradient>
          <radialGradient id="rvGloss" cx="0.32" cy="0.42" r="0.45">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <header style={{ background: "rgba(255,255,255,0.06)", borderBottom: "1px solid #E5EAF3" }}>
        <nav aria-label="الرئيسية" className="wrapx nv" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap", paddingBlock: "14px" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <svg aria-hidden="true" width="30" height="38" viewBox="0 0 64 80" style={{ overflow: "visible" }}>
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
              <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
            </svg>
            <span dir="ltr" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "700", fontSize: "20px", letterSpacing: ".04em", color: "#FFFFFF" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
          </Link>
          <div className="rv-links" style={{ display: "flex", gap: "28px", flexWrap: "wrap" }}>
            <Link href="/">الرئيسية</Link>
            <Link href="/rvi">كيف نحسب RVI</Link>
            <Link href="/market">سوق الفرص</Link>
            <Link href="/pricing" style={{ color: "#5CC8FF", fontWeight: "700" }}>الأسعار</Link>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Link href="/signup?mode=login" className="btno" style={{ height: "42px", padding: "0 18px", fontSize: "17px" }}>دخول</Link>
            <Link href="/signup" className="btnp" style={{ height: "42px", padding: "0 18px", fontSize: "17px" }}>ابدأ الآن</Link>
          </div>
        </nav>
      </header>
      <section id="prHero" style={{ position: "relative", overflow: "hidden", background: "linear-gradient(180deg,#0a2470 0%,#061451 70%,transparent 100%)", color: "#fff" }}>
        <Sea className="sea" variant="panel" target="prHero" />
        <div className="wrapx in" style={{ position: "relative", paddingBlock: "72px 120px", display: "flex", flexDirection: "column", gap: "14px", alignItems: "center", textAlign: "center" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", padding: "7px 14px", borderRadius: "999px", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", color: "#D6E4FA" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
            الأسعار
          </span>
          <h1 style={{ margin: "0", fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "clamp(34px,4.4vw,56px)", lineHeight: "1.35" }}>
            {"وضوح من "}
            <span style={{ paddingBlock: "0.12em", background: "linear-gradient(180deg,#FFE7A8,#E8B04B)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>أول خطوة</span>
          </h1>
          <p style={{ margin: "0", maxWidth: "640px", fontSize: "20px", lineHeight: "1.85", color: "#C9D8F2" }}>ثلاثة مصادر دخل: تقييم، واشتراك، وعمولة نجاح</p>
          <span style={{ fontSize: "15px", color: "#FFD27A" }}>أسعار تقديرية · نتحقق منها مع أول محطة خلال التجربة</span>
        </div>
      </section>
      <main className="wrapx" style={{ paddingBlock: "24px 64px", display: "flex", flexDirection: "column", gap: "40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "20px", alignItems: "stretch" }}>
          <article className="pc in d1">
            <span className="tg">١ · مرة واحدة</span>
            <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>رسوم التقييم</h2>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
              <span className="big">40,000</span>
              <span style={{ fontSize: "17px", color: "#AFC3E6" }}>ريال</span>
            </div>
            <span style={{ fontSize: "16px", color: "#AFC3E6" }}>تدفعها المحطة مرة واحدة في البداية</span>
            <ul className="ul2">
              <li>
                <span className="ck">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                تقييم الرجيع وتحليل العيّنات
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                ربط بيانات المحطة أو الحساسات
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                أول تقرير فرصة ومؤشر RVI
              </li>
            </ul>
            <Link href="/signup" className="btno" style={{ marginTop: "auto" }}>سجّل محطتك</Link>
          </article>
          <article className="pc in d2" style={{ background: "linear-gradient(140deg,#0C1975,#1C3F86)", borderColor: "#0C1975", color: "#fff", boxShadow: "0 24px 50px rgba(12,25,117,.28)" }}>
            <span className="tg" style={{ background: "rgba(7,221,185,.16)", color: "#7FF0DC" }}>٢ · الأكثر قيمة للمحطة</span>
            <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>اشتراك المنصة</h2>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
              <span className="big" style={{ color: "#fff" }}>120,000</span>
              <span style={{ fontSize: "17px", color: "#B8CBEB" }}>ريال سنويًا</span>
            </div>
            <span style={{ fontSize: "16px", color: "#B8CBEB" }}>لكل محطة · يعادل 10,000 ريال شهريًا</span>
            <ul className="ul2" style={{ color: "#E3ECFA" }}>
              <li>
                <span className="ck" style={{ background: "rgba(7,221,185,.18)", color: "#7FF0DC" }}>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                مراقبة الرجيع وقراءات حيّة
              </li>
              <li>
                <span className="ck" style={{ background: "rgba(7,221,185,.18)", color: "#7FF0DC" }}>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                تقديرات ومؤشر RVI لكل عيّنة
              </li>
              <li>
                <span className="ck" style={{ background: "rgba(7,221,185,.18)", color: "#7FF0DC" }}>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                بطاقات فرص استثمارية
              </li>
              <li>
                <span className="ck" style={{ background: "rgba(7,221,185,.18)", color: "#7FF0DC" }}>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                غرفة صفقات واتفاقية سرية
              </li>
            </ul>
            <Link href="/signup" style={{ marginTop: "auto", display: "inline-flex", alignItems: "center", justifyContent: "center", height: "50px", borderRadius: "10px", background: "linear-gradient(270deg,#3FBFFF,#07DDB9)", color: "#0C1975", textDecoration: "none", fontWeight: "700", fontSize: "18px" }}>ابدأ بتجربة ٣ أشهر</Link>
          </article>
          <article className="pc in d3" style={{ background: "linear-gradient(160deg,rgba(232,176,75,0.12) 0%,rgba(232,176,75,0.09) 100%)", borderColor: "#F3D9A0", color: "#FFE3A6" }}>
            <span className="tg" style={{ background: "rgba(232,176,75,0.16)", color: "#E8B04B" }}>٣ · عند إتمام الصفقة فقط</span>
            <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>عمولة النجاح</h2>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
              <span className="big" dir="ltr" style={{ color: "#FFE3A6" }}>1–5%</span>
              <span style={{ fontSize: "17px", color: "#FFD27A" }}>من قيمة الصفقة</span>
            </div>
            <span style={{ fontSize: "16px", lineHeight: "1.7", color: "#FFD27A" }}>يدفعها الشريك المستثمر عند التوقيع، وتقلّ النسبة كلما كبرت قيمة الصفقة</span>
            <div className="tier" style={{ padding: "14px", borderRadius: "12px", background: "rgba(255,255,255,0.07)" }}>
              <span>أقل من مليون ريال</span>
              <b>5٪</b>
              <div className="bar"><i style={{ width: "100%" }} /></div>
              <span>من 1 إلى 10 ملايين</span>
              <b>3٪</b>
              <div className="bar"><i style={{ width: "60%" }} /></div>
              <span>أكثر من 10 ملايين</span>
              <b>1٪</b>
              <div className="bar"><i style={{ width: "20%" }} /></div>
            </div>
            <div style={{ marginTop: "auto", padding: "12px 14px", borderRadius: "12px", background: "rgba(255,255,255,0.07)", fontSize: "16px", lineHeight: "1.7" }}><b>مثال:</b>{" صفقة بقيمة 400,000 ريال ← عمولة 20,000 ريال"}</div>
          </article>
        </div>
        <section className="in" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(122,219,231,0.2)", borderRadius: "16px", padding: "24px 28px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px" }}>
          <span style={{ width: "52px", height: "52px", borderRadius: "50%", background: "rgba(7,221,185,0.13)", color: "#2DF0CF", display: "grid", placeItems: "center", flex: "none" }}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          </span>
          <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
            <b style={{ fontSize: "20px" }}>للشركات والمستثمرين: التسجيل والتصفّح مجانًا</b>
            <span style={{ fontSize: "17px", color: "#AFC3E6", lineHeight: "1.7" }}>تصفّح الفرص الموثّقة وأبدِ اهتمامك دون أي رسوم، ولا تُدفع العمولة إلا عند إتمام الصفقة</span>
          </div>
          <Link href="/market" className="btnp">تصفّح الفرص</Link>
        </section>
        <section style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <h2 className="sh">أسئلة عن الدفع</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "16px", fontSize: "17px", lineHeight: "1.85" }}>
            <div className="pc" style={{ padding: "20px", gap: "6px" }}>
              <b>لماذا تدفع المحطة؟</b>
              <span style={{ color: "#AFC3E6" }}>لأنها تعرف قيمة رجيعها دون دراسات مطوّلة، وتحوّل تكلفة التصريف إلى فرصة عائد</span>
            </div>
            <div className="pc" style={{ padding: "20px", gap: "6px" }}>
              <b>متى تُدفع العمولة؟</b>
              <span style={{ color: "#AFC3E6" }}>عند توقيع العقد بين المحطة والشريك، ويدفعها الشريك المستثمر، ولا عمولة إن لم يتم الاتفاق</span>
            </div>
            <div className="pc" style={{ padding: "20px", gap: "6px" }}>
              <b>هل الأسعار نهائية؟</b>
              <span style={{ color: "#AFC3E6" }}>لا، هي تقديرية ومبنية على تكلفة التشغيل وحجم القيمة، ونتحقق منها مع أول محطة خلال التجربة</span>
            </div>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}
