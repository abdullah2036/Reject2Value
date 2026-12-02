/* Landing screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import Link from 'next/link';
import { Fragment } from 'react';

export const landingCss = ".pg-landing{margin:0}\n.pg-landing a{color:#1971E5}.pg-landing a:hover{color:#0C1975}\n.pg-landing .wrapx{max-width:1296px;margin:0 auto;padding-left:max(20px,4vw);padding-right:max(20px,4vw)}\n.pg-landing .sh{margin:0;display:flex;align-items:center;gap:12px;font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:700;font-size:clamp(24px,2.6vw,32px);color:#0A1640}\n.pg-landing .sh::before{content:\"\";width:5px;height:34px;border-radius:3px;background:linear-gradient(180deg,#1971E5,#07DDB9);flex:none}\n.pg-landing .lead2{margin:0;font-size:18px;line-height:1.85;color:#4A5B78;max-width:760px}\n.pg-landing .cardx{background:#fff;border:1px solid #D2DDF3;border-radius:16px;padding:26px;display:flex;flex-direction:column;gap:14px}\n.pg-landing .icx{width:52px;height:52px;border-radius:50%;background:#E8F1FC;display:grid;place-items:center;color:#1766CE;flex:none}\n.pg-landing .btnp{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 24px;border-radius:10px;background:#1971E5;color:#fff !important;text-decoration:none;font-weight:700;font-size:18px}\n.pg-landing .btnp:hover{background:#1766CE}\n.pg-landing .btno{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 24px;border-radius:10px;border:1px solid #1971E5;color:#1971E5;text-decoration:none;font-weight:700;font-size:18px;background:#fff}\n.pg-landing .ul2{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px;font-size:17px;color:#2A3A58}\n.pg-landing .ul2 li{display:flex;gap:10px;align-items:center}\n.pg-landing .ck{width:22px;height:22px;border-radius:50%;background:#DFF9F3;color:#0B8F6E;display:grid;place-items:center;flex:none}\n.pg-landing .nv a{color:#0A1640;text-decoration:none;font-size:17px}.pg-landing .nv a:hover{color:#1971E5}\n/* motion 1 */\n.pg-landing .m1{position:relative;height:460px}\n.pg-landing .m1 .dots{position:absolute;inset:0;background-image:radial-gradient(rgba(122,219,231,.28) 1.4px,transparent 1.7px);background-size:18px 18px;-webkit-mask-image:radial-gradient(closest-side,#000 40%,transparent 100%);mask-image:radial-gradient(closest-side,#000 40%,transparent 100%)}\n.pg-landing .m1 .drop{position:absolute;left:50%;top:0;width:64px;height:80px;margin-left:-32px;animation:m1f 7s infinite cubic-bezier(.55,0,1,.45);filter:drop-shadow(0 12px 18px rgba(0,0,0,.35))}\n.pg-landing .m1 .rip{position:absolute;left:50%;top:62%;width:60px;height:20px;margin:-10px 0 0 -30px;border:2px solid #7ADBE7;border-radius:50%;opacity:0;animation:m1r 7s infinite}\n.pg-landing .m1 .rip.b{animation-delay:.25s}\n.pg-landing .m1 .ion{position:absolute;left:50%;top:62%;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;display:grid;place-items:center;font-family:'Alexandria',sans-serif;font-weight:700;font-size:20px;color:#0C1975;opacity:0;animation:m1i 7s infinite;box-shadow:0 10px 30px rgba(0,0,0,.25)}\n.pg-landing .m1 .mg{background:#7ADBE7;--tx:-160px;--ty:-100px}.pg-landing .m1 .ca{background:#3FBFFF;--tx:0px;--ty:-160px}.pg-landing .m1 .na{background:#07DDB9;--tx:160px;--ty:-100px}\n.pg-landing .m1 .ring{position:absolute;left:50%;top:52%;width:240px;height:240px;margin:-120px 0 0 -120px;border-radius:50%;background:conic-gradient(#3FBFFF 0 41%,#07DDB9 41% 82%,rgba(255,255,255,.12) 82% 100%);display:grid;place-items:center;opacity:0;animation:m1g 7s infinite;box-shadow:0 0 60px rgba(63,191,255,.35)}\n.pg-landing .m1 .ring div{width:196px;height:196px;border-radius:50%;background:#0C1975;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff}\n.pg-landing .m1 .ring b{font-family:'Alexandria',sans-serif;font-weight:800;font-size:66px;line-height:1}\n.pg-landing .m1 .ring span{font-size:15px;color:#B8CBEB;margin-top:6px}\n@keyframes m1f{0%{transform:translateY(-70px);opacity:0}8%{opacity:1}22%{transform:translateY(240px);opacity:1}24%,100%{transform:translateY(240px);opacity:0}}\n@keyframes m1r{0%,22%{opacity:0;transform:scale(1)}24%{opacity:1}44%{opacity:0;transform:scale(5)}100%{opacity:0}}\n@keyframes m1i{0%,24%{opacity:0;transform:scale(.3)}34%{opacity:1;transform:translate(var(--tx),var(--ty)) scale(1)}56%{opacity:1;transform:translate(var(--tx),var(--ty)) scale(1)}66%,100%{opacity:0;transform:translate(0,-30px) scale(.4)}}\n@keyframes m1g{0%,62%{opacity:0;transform:scale(.6) rotate(-90deg)}72%,93%{opacity:1;transform:none}100%{opacity:0}}\n/* motion 2 */\n.pg-landing .sw{position:relative;display:inline-block;height:1.35em;min-width:6.5em;vertical-align:bottom}\n.pg-landing .sw span{position:absolute;inset:-.14em 0 -.32em 0;padding:.14em 0 .32em;white-space:nowrap;opacity:0;animation:m2 12.5s infinite;background:linear-gradient(90deg,#07DDB9,#7ADBE7);-webkit-background-clip:text;background-clip:text;color:transparent}\n.pg-landing .sw span:nth-child(2){animation-delay:2.5s}.pg-landing .sw span:nth-child(3){animation-delay:5s}.pg-landing .sw span:nth-child(4){animation-delay:7.5s}.pg-landing .sw span:nth-child(5){animation-delay:10s}\n.pg-landing .sw span:nth-child(1){background:linear-gradient(180deg,#FFE7A8,#E8B04B);-webkit-background-clip:text;background-clip:text}\n@keyframes m2{0%{opacity:0;clip-path:inset(0 0 0 100%);filter:blur(6px)}4%{opacity:1;clip-path:inset(0);filter:none}17%{opacity:1;transform:none}20%,100%{opacity:0;transform:translateY(-12px);filter:blur(4px)}}\n.pg-landing .shine{padding-block:.12em;background:linear-gradient(90deg,#B8E9F7,#fff,#B8E9F7);-webkit-background-clip:text;background-clip:text;color:transparent;background-size:200% 100%;animation:shine 6s linear infinite}\n@keyframes shine{to{background-position:-200% 0}}\n/* motion 4 */\n.pg-landing .m4{display:grid;grid-template-columns:repeat(16,16px);gap:9px}\n.pg-landing .m4 i{width:16px;height:16px;border-radius:50%;background:#D2DDF3;animation:m4 6.5s infinite}\n@keyframes m4{0%,8%{background:#D2DDF3;transform:none;box-shadow:none}22%{background:#3FBFFF}46%{background:#07DDB9;transform:scale(1.12)}70%,90%{background:#E8B04B;box-shadow:0 0 8px rgba(232,176,75,.6)}100%{background:#D2DDF3}}\n@media (max-width:760px){.pg-landing .rv-links{display:none !important}.pg-landing .m1{height:360px}.pg-landing .m1 .ring{transform:scale(.8)}.pg-landing .m4{grid-template-columns:repeat(10,14px);gap:7px}.pg-landing .m4 i{width:14px;height:14px}}\n@media (prefers-reduced-motion:reduce){.pg-landing .m1 *,.pg-landing .sw span,.pg-landing .m4 i,.pg-landing .shine{animation-duration:0s !important;animation-iteration-count:1 !important}.pg-landing .sw span:first-child{animation:none !important;opacity:1}}";

export function LandingView({ v }: { v: any }) {
  return (
    <>
      {landingCss && <style href="pg-landing" precedence="medium">{landingCss}</style>}
      <div className="pg-landing" dir="rtl" style={{ background: "#FFFFFF", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif", fontVariantNumeric: "tabular-nums" }}>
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
      <header style={{ background: "#fff", borderBottom: "1px solid #E5EAF3", position: "relative", zIndex: "2" }}>
        <nav aria-label="الرئيسية" className="wrapx nv" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap", paddingBlock: "14px" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <svg aria-hidden="true" width="30" height="38" viewBox="0 0 64 80" style={{ overflow: "visible" }}>
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
              <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
            </svg>
            <span dir="ltr" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "700", fontSize: "20px", letterSpacing: ".04em", color: "#0C1975" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
          </Link>
          <div className="rv-links" style={{ display: "flex", gap: "28px", flexWrap: "wrap" }}>
            <a href="#who">عن المنصة</a>
            <a href="#how">كيف تعمل</a>
            <Link href="/rvi">كيف نحسب RVI</Link>
            <Link href="/market">سوق الفرص</Link>
            <Link href="/pricing">الأسعار</Link>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Link href="/signup?mode=login" className="btno" style={{ height: "42px", padding: "0 18px", fontSize: "17px" }}>دخول</Link>
            <Link href="/signup" className="btnp" style={{ height: "42px", padding: "0 18px", fontSize: "17px" }}>ابدأ الآن</Link>
          </div>
        </nav>
      </header>
      <section style={{ position: "relative", overflow: "hidden", background: "linear-gradient(120deg,#0C1975 0%,#1C3F86 62%,#1766CE 100%)", color: "#fff" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "radial-gradient(rgba(122,219,231,.22) 1.4px,transparent 1.7px)", backgroundSize: "18px 18px", WebkitMaskImage: "linear-gradient(270deg,#000 0%,transparent 60%)", maskImage: "linear-gradient(270deg,#000 0%,transparent 60%)" }} />
        <div className="wrapx" style={{ position: "relative", paddingBlock: "64px 120px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
          <div style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
            <span style={{ alignSelf: "flex-start", display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", padding: "7px 14px", borderRadius: "999px", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", color: "#D6E4FA" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
              منصة استثمارية لرجيع محطات التحلية
            </span>
            <h1 style={{ margin: "0", fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "clamp(42px,5.6vw,78px)", lineHeight: "1.3" }}>
              <span className="shine">نحوّل الرجيع</span>
              <br />
              {"إلى "}
              <span className="sw">
                <span>قيمة</span>
                <span>مغنيسيوم</span>
                <span>كالسيوم</span>
                <span>ملح صناعي</span>
                <span>مياه ري</span>
              </span>
            </h1>
            <p style={{ margin: "0", maxWidth: "560px", fontSize: "19px", lineHeight: "1.85", color: "#C9D8F2" }}>
              نقيس قيمة رجيع محطتك بمؤشر RVI، ونوثّقها مخبريًا، ونعرضها على الشركات والمستثمرين دون الإفصاح عن اسم محطتك، فالاسم لا يظهر إلا بموافقتك
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/signup" style={{ display: "inline-flex", alignItems: "center", height: "54px", padding: "0 28px", borderRadius: "12px", background: "linear-gradient(270deg,#3FBFFF,#07DDB9)", color: "#0C1975", textDecoration: "none", fontWeight: "700", fontSize: "19px" }}>سجّل محطتك</Link>
              <Link href="/market" style={{ display: "inline-flex", alignItems: "center", height: "54px", padding: "0 28px", borderRadius: "12px", border: "1px solid rgba(255,255,255,.35)", color: "#fff", textDecoration: "none", fontWeight: "600", fontSize: "19px" }}>تصفّح الفرص</Link>
            </div>
          </div>
          <div className="m1" aria-hidden="true" style={{ flex: "1 1 380px", minWidth: "0" }}>
            <div className="dots" />
            <svg className="drop" viewBox="0 0 64 80" style={{ overflow: "visible" }}>
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
              <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
            </svg>
            <div className="rip" />
            <div className="rip b" />
            <div className="ion mg" dir="ltr">Mg²⁺</div>
            <div className="ion ca" dir="ltr">Ca²⁺</div>
            <div className="ion na" dir="ltr">Na⁺</div>
            <div className="ring"><div><b>82</b><span>مؤشر قيمة الرجيع</span></div></div>
          </div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ position: "absolute", bottom: "-1px", left: "0", width: "100%", height: "80px" }}>
          <path d="M0 46 C260 10 520 80 780 40 C1040 4 1240 60 1440 30 L1440 80 L0 80 Z" fill="#3FBFFF" opacity=".4" />
          <path d="M0 58 C280 30 560 86 840 54 C1080 28 1260 70 1440 48 L1440 80 L0 80 Z" fill="#FFFFFF" />
        </svg>
      </section>
      <section id="who" className="wrapx" style={{ paddingBlock: "56px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <h2 className="sh">منصة واحدة لثلاثة أطراف</h2>
        <p className="lead2">لكل طرف مساره الخاص، ونحن في المنتصف نضمن الدقة والسرية حتى إتمام الصفقة</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "18px", alignItems: "stretch" }}>
          <article className="cardx">
            <span className="icx">
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V9l5 3V9l5 3V5h4v16" /></svg>
            </span>
            <h3 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>صاحب الرجيع</h3>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "#4A5B78" }}>محطات التحلية والمصانع: اعرف قيمة رجيعك، واستقبل عروض الشراكة دون الكشف عن هويتك</p>
            <ul className="ul2">
              <li>
                <span className="ck">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                مؤشر RVI لكل عيّنة
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                قرار واضح لأفضل استخدام للرجيع
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                عروض من شركات مطابقة
              </li>
            </ul>
            <Link href="/signup" className="btnp" style={{ marginTop: "auto" }}>سجّل محطتك</Link>
          </article>
          <article className="cardx" style={{ background: "linear-gradient(140deg,#0C1975,#1C3F86)", borderColor: "#0C1975", color: "#fff" }}>
            <span className="icx" style={{ background: "rgba(255,255,255,.1)" }}>
              <svg aria-hidden="true" width="24" height="30" viewBox="0 0 64 80" style={{ overflow: "visible" }}>
                <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
                <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
                <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
              </svg>
            </span>
            <h3 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>Reject2Value · الوسيط</h3>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "#C9D8F2" }}>نتحقق من كل عيّنة مخبريًا، ونطابقها مع الشريك الأنسب، ونحمي السرية حتى إتمام الصفقة</p>
            <ul className="ul2" style={{ color: "#E3ECFA" }}>
              <li>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9" }} />
                تحقق مخبري قبل أي نشر
              </li>
              <li>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#3FBFFF" }} />
                مطابقة ذكية بين الطرفين
              </li>
              <li>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E8B04B" }} />
                عمولة عند إتمام الصفقة فقط
              </li>
            </ul>
          </article>
          <article className="cardx">
            <span className="icx">
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4M8 11h6M11 8v6" /></svg>
            </span>
            <h3 style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>الشركات والمستثمرون</h3>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "#4A5B78" }}>
              شركات الصناعة والكيماويات والجهات الزراعية والمستثمرون: تصفّح فرصًا موثّقة واختر ما يناسبك
            </p>
            <ul className="ul2">
              <li>
                <span className="ck">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                فلترة بالمادة والمنطقة والكمية
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                أرقام موثّقة مخبريًا
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
                بطاقة فرصة جاهزة للتحميل
              </li>
            </ul>
            <Link href="/market" className="btno" style={{ marginTop: "auto" }}>تصفّح الفرص</Link>
          </article>
        </div>
      </section>
      <section id="how" style={{ background: "#F5F8FD", borderBlock: "1px solid #E5EAF3" }}>
        <div className="wrapx" style={{ paddingBlock: "56px", display: "flex", flexDirection: "column", gap: "26px" }}>
          <h2 className="sh">من العيّنة إلى الصفقة في أربع خطوات</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: "16px" }}>
            <div className="cardx">
              <span className="icx" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "20px" }}>١</span>
              <b style={{ fontSize: "19px" }}>عيّنة وحساسات</b>
              <span style={{ fontSize: "17px", lineHeight: "1.75", color: "#4A5B78" }}>قراءات الموصلية والمغنيسيوم والتدفق، أو ملف Excel</span>
            </div>
            <div className="cardx">
              <span className="icx" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "20px" }}>٢</span>
              <b style={{ fontSize: "19px" }}>مؤشر RVI وقرار</b>
              <span style={{ fontSize: "17px", lineHeight: "1.75", color: "#4A5B78" }}>نحسب قيمة الرجيع لكل مسار، ونوصي بالأجدى</span>
            </div>
            <div className="cardx">
              <span className="icx" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "20px" }}>٣</span>
              <b style={{ fontSize: "19px" }}>تحقق ونشر بدون الاسم</b>
              <span style={{ fontSize: "17px", lineHeight: "1.75", color: "#4A5B78" }}>نطابق القراءة مع المختبر، وننشر الفرصة بدون اسم المحطة</span>
            </div>
            <div className="cardx" style={{ background: "#FFF8E6", borderColor: "#F3DFB4" }}>
              <span className="icx" style={{ background: "#FDEBC2", color: "#8A6316", fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "20px" }}>٤</span>
              <b style={{ fontSize: "19px", color: "#3D2A05" }}>سرية ثم صفقة</b>
              <span style={{ fontSize: "17px", lineHeight: "1.75", color: "#6E4E0E" }}>اتفاقية سرية، ثم كشف الهوية، ثم صفقة تُدار عبر المنصة</span>
            </div>
          </div>
        </div>
      </section>
      <section className="wrapx" style={{ paddingBlock: "56px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 className="sh">وراء كل فرصة، عيّنات موثّقة</h2>
          <p className="lead2">
            كل نقطة تمثّل عيّنة من محطة: تتحول إلى السماوي عند قياسها، وإلى الأخضر عند تحقق المختبر منها، وإلى الذهبي عند نشرها فرصةً، ولا يُنشر إلا ما اجتاز التحقق
          </p>
          <div style={{ display: "flex", gap: "22px", flexWrap: "wrap", fontSize: "16px", color: "#2A3A58" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#3FBFFF" }} />
              قِيست
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#07DDB9" }} />
              تحقق منها المختبر
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#E8B04B" }} />
              نُشرت فرصةً
            </span>
          </div>
        </div>
        <div aria-hidden="true" style={{ flex: "1 1 420px", minWidth: "0", display: "flex", justifyContent: "center", padding: "28px", border: "1px solid #D2DDF3", borderRadius: "20px", background: "#F5F8FD" }}>
          <div className="m4">
            <i style={{ animationDelay: "1.54s" }} />
            <i style={{ animationDelay: "1.90s" }} />
            <i style={{ animationDelay: "3.14s" }} />
            <i style={{ animationDelay: "1.58s" }} />
            <i style={{ animationDelay: "1.73s" }} />
            <i style={{ animationDelay: "2.00s" }} />
            <i style={{ animationDelay: "0.63s" }} />
            <i style={{ animationDelay: "1.74s" }} />
            <i style={{ animationDelay: "2.14s" }} />
            <i style={{ animationDelay: "2.70s" }} />
            <i style={{ animationDelay: "0.32s" }} />
            <i style={{ animationDelay: "1.03s" }} />
            <i style={{ animationDelay: "0.31s" }} />
            <i style={{ animationDelay: "2.75s" }} />
            <i style={{ animationDelay: "2.36s" }} />
            <i style={{ animationDelay: "0.14s" }} />
            <i style={{ animationDelay: "3.34s" }} />
            <i style={{ animationDelay: "3.28s" }} />
            <i style={{ animationDelay: "2.22s" }} />
            <i style={{ animationDelay: "2.09s" }} />
            <i style={{ animationDelay: "0.54s" }} />
            <i style={{ animationDelay: "0.05s" }} />
            <i style={{ animationDelay: "1.80s" }} />
            <i style={{ animationDelay: "0.20s" }} />
            <i style={{ animationDelay: "0.65s" }} />
            <i style={{ animationDelay: "0.82s" }} />
            <i style={{ animationDelay: "0.10s" }} />
            <i style={{ animationDelay: "1.58s" }} />
            <i style={{ animationDelay: "1.50s" }} />
            <i style={{ animationDelay: "2.86s" }} />
            <i style={{ animationDelay: "1.77s" }} />
            <i style={{ animationDelay: "2.18s" }} />
            <i style={{ animationDelay: "1.70s" }} />
            <i style={{ animationDelay: "2.25s" }} />
            <i style={{ animationDelay: "1.55s" }} />
            <i style={{ animationDelay: "0.95s" }} />
            <i style={{ animationDelay: "3.39s" }} />
            <i style={{ animationDelay: "3.39s" }} />
            <i style={{ animationDelay: "2.86s" }} />
            <i style={{ animationDelay: "2.41s" }} />
            <i style={{ animationDelay: "1.07s" }} />
            <i style={{ animationDelay: "0.78s" }} />
            <i style={{ animationDelay: "0.98s" }} />
            <i style={{ animationDelay: "0.24s" }} />
            <i style={{ animationDelay: "2.61s" }} />
            <i style={{ animationDelay: "1.36s" }} />
            <i style={{ animationDelay: "2.88s" }} />
            <i style={{ animationDelay: "1.31s" }} />
            <i style={{ animationDelay: "3.26s" }} />
            <i style={{ animationDelay: "2.88s" }} />
            <i style={{ animationDelay: "0.00s" }} />
            <i style={{ animationDelay: "0.71s" }} />
            <i style={{ animationDelay: "3.09s" }} />
            <i style={{ animationDelay: "1.60s" }} />
            <i style={{ animationDelay: "3.33s" }} />
            <i style={{ animationDelay: "1.35s" }} />
            <i style={{ animationDelay: "0.25s" }} />
            <i style={{ animationDelay: "2.14s" }} />
            <i style={{ animationDelay: "2.65s" }} />
            <i style={{ animationDelay: "0.92s" }} />
            <i style={{ animationDelay: "0.30s" }} />
            <i style={{ animationDelay: "1.13s" }} />
            <i style={{ animationDelay: "3.28s" }} />
            <i style={{ animationDelay: "2.58s" }} />
            <i style={{ animationDelay: "0.40s" }} />
            <i style={{ animationDelay: "0.84s" }} />
            <i style={{ animationDelay: "0.34s" }} />
            <i style={{ animationDelay: "0.20s" }} />
            <i style={{ animationDelay: "2.71s" }} />
            <i style={{ animationDelay: "0.60s" }} />
            <i style={{ animationDelay: "1.90s" }} />
            <i style={{ animationDelay: "1.52s" }} />
            <i style={{ animationDelay: "0.65s" }} />
            <i style={{ animationDelay: "2.49s" }} />
            <i style={{ animationDelay: "0.45s" }} />
            <i style={{ animationDelay: "2.19s" }} />
            <i style={{ animationDelay: "0.40s" }} />
            <i style={{ animationDelay: "1.43s" }} />
            <i style={{ animationDelay: "0.72s" }} />
            <i style={{ animationDelay: "0.92s" }} />
            <i style={{ animationDelay: "3.30s" }} />
            <i style={{ animationDelay: "2.73s" }} />
            <i style={{ animationDelay: "1.03s" }} />
            <i style={{ animationDelay: "3.01s" }} />
            <i style={{ animationDelay: "0.72s" }} />
            <i style={{ animationDelay: "1.34s" }} />
            <i style={{ animationDelay: "2.90s" }} />
            <i style={{ animationDelay: "2.18s" }} />
            <i style={{ animationDelay: "0.34s" }} />
            <i style={{ animationDelay: "3.36s" }} />
            <i style={{ animationDelay: "0.73s" }} />
            <i style={{ animationDelay: "0.88s" }} />
            <i style={{ animationDelay: "2.63s" }} />
            <i style={{ animationDelay: "1.12s" }} />
            <i style={{ animationDelay: "1.01s" }} />
            <i style={{ animationDelay: "0.25s" }} />
          </div>
        </div>
      </section>
      <section id="rvi" style={{ background: "linear-gradient(120deg,#0C1975 0%,#1C3F86 70%,#1766CE 100%)", color: "#fff" }}>
        <div className="wrapx" style={{ paddingBlock: "60px", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            <span style={{ fontSize: "17px", color: "#7ADBE7", fontWeight: "600" }}>مؤشر RVI</span>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "clamp(28px,3.2vw,42px)", lineHeight: "1.4" }}>
              {"رقم واحد يجيب: هل رجيعك "}
              <span style={{ background: "linear-gradient(180deg,#FFE7A8,#E8B04B)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>جدير بالاستثمار؟</span>
            </h2>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.85", color: "#C9D8F2", maxWidth: "560px" }}>
              يجمع جودة التركيب والكمية والجدوى الاقتصادية وموثوقية القياس في رقم من 100؛ ما تجاوز 70 يُنشر فرصةً، وما دون 50 نوضّحه لك بشفافية
            </p>
            <Link href="/rvi" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", height: "48px", padding: "0 22px", borderRadius: "10px", background: "#fff", color: "#0C1975", textDecoration: "none", fontWeight: "700" }}>تفاصيل الحساب</Link>
          </div>
          <div style={{ flex: "1 1 440px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "12px" }}>
            <div style={{ padding: "18px", borderRadius: "14px", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)" }}>
              <b style={{ fontFamily: "'Alexandria',sans-serif", fontSize: "28px", color: "#7ADBE7" }}>35٪</b>
              <div style={{ fontSize: "16px", color: "#C9D8F2" }}>جودة التركيب</div>
            </div>
            <div style={{ padding: "18px", borderRadius: "14px", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)" }}>
              <b style={{ fontFamily: "'Alexandria',sans-serif", fontSize: "28px", color: "#3FBFFF" }}>25٪</b>
              <div style={{ fontSize: "16px", color: "#C9D8F2" }}>الكمية</div>
            </div>
            <div style={{ padding: "18px", borderRadius: "14px", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)" }}>
              <b style={{ fontFamily: "'Alexandria',sans-serif", fontSize: "28px", color: "#07DDB9" }}>25٪</b>
              <div style={{ fontSize: "16px", color: "#C9D8F2" }}>الجدوى الاقتصادية</div>
            </div>
            <div style={{ padding: "18px", borderRadius: "14px", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)" }}>
              <b style={{ fontFamily: "'Alexandria',sans-serif", fontSize: "28px", color: "#FFD27A" }}>15٪</b>
              <div style={{ fontSize: "16px", color: "#C9D8F2" }}>موثوقية القياس</div>
            </div>
          </div>
        </div>
      </section>
      <section className="wrapx" style={{ paddingBlock: "56px 30px", display: "flex", flexDirection: "column", gap: "24px" }}>
        <h2 className="sh">لماذا الآن</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "16px", textAlign: "center" }}>
          <div className="cardx" style={{ alignItems: "center" }}>
            <span className="icx">⌂</span>
            <b style={{ fontFamily: "'Alexandria',sans-serif", fontSize: "36px", color: "#0C1975" }}>16.14 مليون</b>
            <span style={{ fontSize: "17px", color: "#4A5B78" }}>م³ يوميًا القدرة الإنتاجية للمياه في المملكة · الهيئة السعودية للمياه</span>
          </div>
          <div className="cardx" style={{ alignItems: "center" }}>
            <span className="icx">⌁</span>
            <b style={{ fontFamily: "'Alexandria',sans-serif", fontSize: "36px", color: "#0C1975" }}>2</b>
            <span style={{ fontSize: "17px", color: "#4A5B78" }}>مساران: المعادن والأملاح، ومياه الري</span>
          </div>
          <div className="cardx" style={{ alignItems: "center" }}>
            <span className="icx">±</span>
            <b style={{ fontFamily: "'Alexandria',sans-serif", fontSize: "36px", color: "#0C1975" }}>±10٪</b>
            <span style={{ fontSize: "17px", color: "#4A5B78" }}>هدف دقة القياس مقابل المختبر</span>
          </div>
          <div className="cardx" style={{ alignItems: "center" }}>
            <span className="icx">↗</span>
            <b style={{ fontFamily: "'Alexandria',sans-serif", fontSize: "36px", color: "#0C1975" }}>8 مليار</b>
            <span style={{ fontSize: "17px", color: "#4A5B78" }}>ريال استثمارات متوقعة في تعدين الرجيع بحلول 2030</span>
          </div>
        </div>
      </section>
      <section className="wrapx" style={{ paddingBlock: "30px 56px" }}>
        <div style={{ borderRadius: "20px", background: "linear-gradient(120deg,#1971E5 0%,#3FBFFF 60%,#07DDB9 100%)", padding: "44px max(24px,4vw)", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", justifyContent: "space-between", color: "#fff" }}>
          <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "clamp(26px,3vw,38px)" }}>لرجيعك قيمة، دعنا نقيسها</h2>
            <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#EAF4FF" }}>يوضّح لك التقييم الأول مسار العيّنة الأنسب وقيمتها التقديرية</p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link href="/signup" style={{ display: "inline-flex", alignItems: "center", height: "52px", padding: "0 26px", borderRadius: "10px", background: "#0C1975", color: "#fff", textDecoration: "none", fontWeight: "700" }}>سجّل محطتك</Link>
            <Link href="/signup?role=partner" style={{ display: "inline-flex", alignItems: "center", height: "52px", padding: "0 26px", borderRadius: "10px", background: "rgba(255,255,255,.2)", border: "1px solid rgba(255,255,255,.6)", color: "#fff", textDecoration: "none", fontWeight: "700" }}>انضم كشريك</Link>
          </div>
        </div>
      </section>
      <footer style={{ background: "#0C1975", color: "#C9D8F2" }}>
        <div className="wrapx" style={{ paddingBlock: "28px", display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", fontSize: "16px" }}>
          <span dir="ltr" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "700", color: "#fff" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
          <span>منصة استثمارية لرجيع محطات التحلية</span>
        </div>
      </footer>
      <div style={{ position: "fixed", left: "max(20px, env(safe-area-inset-left, 0px))", bottom: "calc(20px + env(safe-area-inset-bottom, 0px))", zIndex: "50", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px" }}>
        {v.open && (<>
          <section aria-label="مساعد Reject2Value" style={{ width: "min(360px, calc(100vw - 40px))", maxHeight: "540px", display: "flex", flexDirection: "column", borderRadius: "24px", overflow: "hidden", background: "#FFFFFF", boxShadow: "0 30px 60px rgba(12,25,117,0.35)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 18px", background: "linear-gradient(120deg,#0C1975,#1C3F86)", color: "#FFFFFF" }}>
              <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="20" height="25" viewBox="0 0 64 80" style={{ overflow: "visible" }}>
                  <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
                  <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
                </svg>
              </span>
              <span style={{ flex: "1 1 auto", display: "flex", flexDirection: "column" }}>
                <span style={{ fontWeight: "700", fontSize: "17px" }}>مساعد Reject2Value</span>
                <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "#7ADBE7" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#07DDB9" }} />
                  يجيب فورًا
                </span>
              </span>
              <button type="button" onClick={v.toggle} aria-label="إغلاق المساعد" style={{ width: "40px", height: "40px", border: "0", borderRadius: "12px", background: "rgba(255,255,255,0.1)", color: "#FFFFFF", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div style={{ flex: "1 1 auto", overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", background: "#F5F8FD" }}>
              <div style={{ alignSelf: "flex-start", maxWidth: "85%", padding: "12px 14px", borderRadius: "16px 16px 16px 4px", background: "#FFFFFF", boxShadow: "0 4px 10px rgba(12,25,117,0.06)", fontSize: "16px", lineHeight: "1.7" }}>أهلًا بك، اختر سؤالًا أو اكتب سؤالك</div>
              {v.hasQ && (<>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ alignSelf: "flex-end", maxWidth: "85%", padding: "10px 14px", borderRadius: "16px 16px 4px 16px", background: "linear-gradient(270deg, #3FBFFF, #07DDB9)", color: "#0C1975", fontSize: "16px", fontWeight: "600" }}>{v.q}</div>
                  <div style={{ alignSelf: "flex-start", maxWidth: "85%", padding: "12px 14px", borderRadius: "16px 16px 16px 4px", background: "#FFFFFF", boxShadow: "0 4px 10px rgba(12,25,117,0.06)", fontSize: "16px", lineHeight: "1.75" }}>{v.a}</div>
                </div>
              </>)}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", paddingTop: "4px" }}>
                {(v.faqs || []).map((f: any, $index: number) => (<Fragment key={$index}>
                  <button type="button" onClick={f.pick} style={{ fontFamily: "inherit", fontSize: "15px", padding: "8px 12px", minHeight: "36px", borderRadius: "999px", border: "1px solid #D2DDF3", background: "#FFFFFF", color: "#1766CE", cursor: "pointer" }}>{f.q}</button>
                </Fragment>))}
              </div>
            </div>
            <form onSubmit={v.ask} style={{ display: "flex", gap: "8px", padding: "12px", borderTop: "1px solid #E1EAF0", background: "#FFFFFF" }}>
              <label htmlFor="bot-input" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>اكتب سؤالك</label>
              <input id="bot-input" type="text" value={v.draft} onInput={v.typed} placeholder="اكتب سؤالك" style={{ flex: "1 1 auto", minWidth: "0", fontFamily: "inherit", fontSize: "16px", height: "44px", padding: "0 12px", borderRadius: "12px", border: "1px solid #D5E2EA", background: "#F5F8FD", color: "#0A2233" }} />
              <button type="submit" aria-label="إرسال" style={{ width: "44px", height: "44px", border: "0", borderRadius: "12px", background: "linear-gradient(270deg, #3FBFFF, #07DDB9)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0C1975" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12H4M10 6l-6 6 6 6" /></svg>
              </button>
            </form>
          </section>
        </>)}
        <button type="button" onClick={v.toggle} aria-label="الأسئلة الشائعة" style={{ height: "58px", padding: "0 20px 0 16px", border: "0", borderRadius: "999px", background: "linear-gradient(120deg,#0C1975,#1C3F86)", color: "#FFFFFF", fontFamily: "inherit", fontSize: "17px", fontWeight: "700", display: "flex", alignItems: "center", gap: "10px", boxShadow: "0 0 0 3px rgba(63,191,255,0.35), 0 16px 34px rgba(12,25,117,0.4)", cursor: "pointer" }}>
          <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(160deg, #3FBFFF, #07DDB9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0C1975" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z" /></svg>
          </span>
          لديك سؤال؟
        </button>
      </div>
    </div>
    </>
  );
}
