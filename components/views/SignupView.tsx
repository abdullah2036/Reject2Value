/* Signup screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import Link from 'next/link';
import { cssText } from '@/components/ui/cssText';

export const signupCss = ".pg-signup{margin:0}\n.pg-signup a{color:#1971E5}.pg-signup a:hover{color:#0C1975}\n.pg-signup input:focus,.pg-signup select:focus{outline:2px solid #1971E5;outline-offset:1px}\n/* SWA style motion */\n@keyframes rvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.pg-signup main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n.pg-signup main>*:nth-child(2){animation-delay:.07s}.pg-signup main>*:nth-child(3){animation-delay:.14s}.pg-signup main>*:nth-child(4){animation-delay:.21s}.pg-signup main>*:nth-child(5){animation-delay:.28s}.pg-signup main>*:nth-child(n+6){animation-delay:.34s}\n.pg-signup article,.pg-signup .rv-step{transition:transform .2s ease,box-shadow .2s ease}\n.pg-signup article:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(12,25,117,.12) !important}\n.pg-signup button{transition:filter .15s ease,transform .15s ease}.pg-signup button:hover{filter:brightness(1.06)}.pg-signup button:active{transform:scale(.98)}\n@media (prefers-reduced-motion:reduce){.pg-signup main>*{animation:none}.pg-signup article,.pg-signup .rv-step,.pg-signup button{transition:none}}";

export function SignupView({ v }: { v: any }) {
  return (
    <>
      {signupCss && <style href="pg-signup" precedence="medium">{signupCss}</style>}
      <div className="pg-signup" dir="rtl" style={{ display: "flex", flexWrap: "wrap", minHeight: "1000px", background: "#F3F7FD", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif" }}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="rvBase" x1="0.2" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#7ADBE7" />
            <stop offset="0.3" stopColor="#3FBFFF" />
            <stop offset="0.68" stopColor="#1971E5" />
            <stop offset="1" stopColor="#07DDB9" />
          </linearGradient>
          <radialGradient id="rvShade" cx="0.75" cy="0.85" r="0.75">
            <stop offset="0.45" stopColor="#0C1975" stopOpacity="0" />
            <stop offset="1" stopColor="#0C1975" stopOpacity="0.55" />
          </radialGradient>
          <radialGradient id="rvGloss" cx="0.32" cy="0.42" r="0.45">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <aside style={{ flex: "1 1 400px", minHeight: "420px", position: "relative", overflow: "hidden", boxSizing: "border-box", padding: "40px max(20px, 3vw)", background: "radial-gradient(circle at 50% 55%, #1C3F86 0%, #15307E 32%, #0C1975 60%, #08115A 100%)", color: "#FFFFFF", display: "flex", flexDirection: "column", gap: "24px" }}>
        <Link href="/" style={{ position: "relative", display: "flex", alignItems: "center", gap: "10px", color: "#FFFFFF", textDecoration: "none" }}>
          <svg aria-hidden="true" width="30" height="38" viewBox="0 0 64 80" style={{ overflow: "visible" }}>
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
            <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
          </svg>
          <span dir="ltr" style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", letterSpacing: "0.03em" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
        </Link>
        <div style={{ position: "relative", flex: "1 1 auto", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "300px" }}>
          <div aria-hidden="true" style={{ position: "absolute", width: "300px", height: "300px", borderRadius: "50%", background: "conic-gradient(#7ADBE7, #3FBFFF 25%, #1971E5 55%, #07DDB9 82%, rgba(255,255,255,0.07) 82% 100%)", boxShadow: "0 0 50px rgba(25,113,229,0.4)" }}>
            <div style={{ position: "absolute", inset: "14px", borderRadius: "50%", background: "radial-gradient(circle at 50% 40%, #1C3F86, #08115A 75%)", boxShadow: "inset 0 12px 30px rgba(0,0,0,0.6)" }} />
          </div>
          <svg aria-hidden="true" width="150" height="188" viewBox="0 0 64 80" style={{ position: "relative", overflow: "visible", filter: "drop-shadow(0 20px 24px rgba(0,0,0,0.5)) drop-shadow(0 0 20px rgba(25,113,229,0.4))" }}>
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvShade)" />
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
            <path d="M15 50 C15 38 22 25 29 15 C25.5 26 20.5 37 20 50 Z" fill="#FFFFFF" fillOpacity="0.85" />
            <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
          </svg>
        </div>
        <p style={{ position: "relative", margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.5", textAlign: "center" }}>لرجيعك قيمة<br /><span style={{ color: "#7ADBE7" }}>دعنا نقيسها</span></p>
      </aside>
      <main style={{ flex: "999 1 520px", minWidth: "0", boxSizing: "border-box", paddingBlock: "48px", paddingLeft: "max(20px, 5vw)", paddingRight: "max(20px, 5vw)", display: "flex", flexDirection: "column", justifyContent: "center", gap: "26px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "680px" }}>
          <span style={{ fontSize: "16px", fontWeight: "600", color: "#1766CE" }}>{v.kicker}</span>
          <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "34px", color: "#0C1975" }}>{v.heading}</h1>
        </div>
        {v.showRoles && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", maxWidth: "680px" }}>
          <button type="button" onClick={v.pickOwner} aria-pressed={v.isOwner} style={cssText(v.ownerStyle)}>
            <span style={{ width: "54px", height: "54px", borderRadius: "16px", background: "linear-gradient(160deg, #7ADBE7, #3FBFFF)", boxShadow: "0 8px 18px rgba(63,191,255,0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0C1975" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V9l5 3V9l5 3V5h4v16" /></svg>
            </span>
            {" "}
            <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C1975" }}>منشأة لديها رجيع</span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.7", color: "#4A5B78" }}>محطة تحلية أو مصنع: اعرف قيمة رجيعك واستقبل العروض</span>
          </button>
          <button type="button" onClick={v.pickPartner} aria-pressed={v.isPartner} style={cssText(v.partnerStyle)}>
            <span style={{ width: "54px", height: "54px", borderRadius: "16px", background: "linear-gradient(160deg, #4FE3C8, #07DDB9)", boxShadow: "0 8px 18px rgba(7,221,185,0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0C1975" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4M8 11h6M11 8v6" /></svg>
            </span>
            {" "}
            <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C1975" }}>شركة أو مستثمر</span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.7", color: "#4A5B78" }}>صناعة أو زراعة أو استثمار أو تقنية: تصفّح فرصًا موثّقة</span>
          </button>
        </div>}
        {v.showForm && <form onSubmit={v.submit} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "14px", maxWidth: "680px" }}>
          {v.isSignup && <label htmlFor="su-name" style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
            الاسم
            <input id="su-name" type="text" placeholder="اسمك الكامل" autoComplete="name" required value={v.f.name} onChange={v.set("name")} style={{ fontFamily: "inherit", fontSize: "17px", height: "50px", padding: "0 14px", borderRadius: "14px", border: "1px solid #D2DDF3", background: "#FFFFFF", color: "#0A1640", boxShadow: "inset 0 1px 2px rgba(12,25,117,0.05)" }} />
          </label>}
          {v.isSignup && <label htmlFor="su-org" style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
            اسم الجهة
            <input id="su-org" type="text" placeholder={v.orgPlaceholder} autoComplete="organization" required value={v.f.org} onChange={v.set("org")} style={{ fontFamily: "inherit", fontSize: "17px", height: "50px", padding: "0 14px", borderRadius: "14px", border: "1px solid #D2DDF3", background: "#FFFFFF", color: "#0A1640" }} />
          </label>}
          <label htmlFor="su-email" style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
            البريد الإلكتروني
            <input id="su-email" type="email" dir="ltr" placeholder="name@company.sa" autoComplete="email" required value={v.f.email} onChange={v.set("email")} style={{ fontFamily: "inherit", fontSize: "17px", height: "50px", padding: "0 14px", borderRadius: "14px", border: "1px solid #D2DDF3", background: "#FFFFFF", color: "#0A1640", textAlign: "right" }} />
          </label>
          {v.isSignup && <label htmlFor="su-phone" style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "16px", fontWeight: "600" }}>
            الجوال
            <input id="su-phone" type="tel" dir="ltr" placeholder="05XXXXXXXX" autoComplete="tel" value={v.f.phone} onChange={v.set("phone")} style={{ fontFamily: "inherit", fontSize: "17px", height: "50px", padding: "0 14px", borderRadius: "14px", border: "1px solid #D2DDF3", background: "#FFFFFF", color: "#0A1640", textAlign: "right" }} />
          </label>}
          <button type="submit" hidden aria-hidden="true" tabIndex={-1} />
        </form>}
        {v.showCode && <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "680px" }}>
          <span style={{ fontSize: "17px", lineHeight: "1.8", color: "#3D4F70" }}>أرسلنا رمزًا من ٦ أرقام إلى <b dir="ltr" style={{ color: "#0C1975" }}>{v.f.email}</b>، وهو صالح لمدة ١٠ دقائق</span>
          <div dir="ltr" style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "10px", maxWidth: "420px" }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <input key={i} {...v.box(i)} type="text" inputMode="numeric" maxLength={6} aria-label={`الرقم ${i + 1}`} style={{ fontFamily: "inherit", fontSize: "22px", fontWeight: "700", textAlign: "center", height: "56px", borderRadius: "14px", border: "1px solid #D2DDF3", background: "#FFFFFF", color: "#0A1640", minWidth: "0", boxShadow: "inset 0 1px 2px rgba(12,25,117,0.05)" }} />
            ))}
          </div>
          <span style={{ fontSize: "15px", lineHeight: "1.7", color: "#4A5B78" }}>لم يصلك خلال دقيقة؟ تفقّد مجلد الرسائل غير المرغوب فيها (Spam)، فرسائل المرسلين الجدد تصل إليه أحيانًا</span>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", fontSize: "16px" }}>
            <a href="#" onClick={v.resend}>أعد إرسال الرمز</a>
            <a href="#" onClick={v.editEmail}>تعديل البريد</a>
          </div>
        </div>}
        {v.error && <div role="alert" style={{ maxWidth: "680px", padding: "12px 16px", borderRadius: "14px", background: "#FDE8E4", color: "#A33A22", fontSize: "16px", fontWeight: "600", display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <span>{v.error}</span>
          {v.errorAction && <a href="#" onClick={v.errorAction.onClick} style={{ color: "#0C1975", fontWeight: "700" }}>{v.errorAction.label}</a>}
        </div>}
        {v.isSignup && v.showForm && <div style={{ display: "flex", alignItems: "center", gap: "10px", maxWidth: "680px", padding: "14px 16px", borderRadius: "16px", background: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.06)", fontSize: "16px", color: "#3D4F70" }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A6316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          اسم جهتك لا يظهر لأي طرف قبل موافقتك وتوقيع اتفاقية السرية
        </div>}
        <div style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap" }}>
          <a href="#" role="button" onClick={v.submit} aria-disabled={v.busy} style={{ display: "inline-flex", alignItems: "center", height: "54px", padding: "0 32px", borderRadius: "14px", background: "#1971E5", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "19px", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 12px 26px rgba(25,113,229,0.4)", opacity: v.busy ? 0.7 : 1, cursor: v.busy ? "progress" : "pointer" }}>{v.cta}</a>
          {v.showForm && <a href="#" onClick={v.toggleMode} style={{ fontSize: "16px", padding: "12px 6px" }}>{v.altLabel}</a>}
        </div>
      </main>
      {v.tip && (<>
        <div role="dialog" aria-label="جولة سريعة" style={{ position: "fixed", right: "max(20px, env(safe-area-inset-right, 0px))", bottom: "calc(20px + env(safe-area-inset-bottom, 0px))", zIndex: "60", width: "min(360px, calc(100vw - 40px))", boxSizing: "border-box", padding: "18px", borderRadius: "18px", background: "radial-gradient(circle at 20% 20%, #1C3F86, #0C1975 75%)", color: "#FFFFFF", boxShadow: "0 0 0 3px rgba(63,191,255,0.35), 0 24px 50px rgba(12,25,117,0.45)", display: "flex", flexDirection: "column", gap: "10px" }}>
          <span style={{ fontSize: "14px", color: "#7ADBE7", fontWeight: "700" }}>جولة سريعة</span>
          <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>أهلًا بك في Reject2Value</span>
          <span style={{ fontSize: "16px", lineHeight: "1.75", color: "#D6E2F5" }}>
            اختر نوع حسابك: منشأة لديها رجيع، أو شركة ومستثمر، ثم أدخل بياناتك واضغط «أنشئ الحساب» لتستمر الجولة معك
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button type="button" onClick={v.okTip} style={{ flex: "1 1 auto", fontFamily: "inherit", fontSize: "16px", fontWeight: "700", height: "44px", border: "0", borderRadius: "12px", background: "#1971E5", color: "#FFFFFF", cursor: "pointer" }}>فهمت</button>
            <button type="button" onClick={v.skipTour} style={{ fontFamily: "inherit", fontSize: "16px", height: "44px", padding: "0 14px", border: "1px solid rgba(255,255,255,0.22)", borderRadius: "12px", background: "transparent", color: "#D6E2F5", cursor: "pointer" }}>تخطّ الجولة</button>
          </div>
        </div>
      </>)}
    </div>
    </>
  );
}
