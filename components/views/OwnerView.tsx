/* Owner screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import { SignOut } from '@/components/ui/SignOut';
import { Soon } from '@/components/ui/Soon';
import Link from 'next/link';

export const ownerCss = ".pg-owner{margin:0}\n.pg-owner a{color:#1971E5}.pg-owner a:hover{color:#0C1975}\n@media (max-width: 760px){.pg-owner .rv-nav{flex-direction:row !important;flex-wrap:nowrap !important;overflow-x:auto;align-items:center !important;padding:10px 12px !important;gap:6px !important}.pg-owner .rv-nav>a{flex:0 0 auto;height:42px !important;white-space:nowrap}.pg-owner .rv-logo{padding:0 6px !important;flex:0 0 auto}.pg-owner .rv-logo>span{display:none}.pg-owner .rv-user{display:none !important}}\n/* SWA style motion */\n@keyframes rvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.pg-owner main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n.pg-owner main>*:nth-child(2){animation-delay:.07s}.pg-owner main>*:nth-child(3){animation-delay:.14s}.pg-owner main>*:nth-child(4){animation-delay:.21s}.pg-owner main>*:nth-child(5){animation-delay:.28s}.pg-owner main>*:nth-child(n+6){animation-delay:.34s}\n.pg-owner article,.pg-owner .rv-step{transition:transform .2s ease,box-shadow .2s ease}\n.pg-owner article:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(12,25,117,.12) !important}\n.pg-owner button{transition:filter .15s ease,transform .15s ease}.pg-owner button:hover{filter:brightness(1.06)}.pg-owner button:active{transform:scale(.98)}\n@media (prefers-reduced-motion:reduce){.pg-owner main>*{animation:none}.pg-owner article,.pg-owner .rv-step,.pg-owner button{transition:none}}";

function Bars({ n, color }: { n: number; color: string }) {
  return (
    <span style={{ display: "flex", gap: "3px" }}>
      {[0, 1, 2].map((i) => <span key={i} style={{ flex: "1 1 0", height: "6px", borderRadius: "999px", background: i < n ? color : "#DCE6F7" }} />)}
    </span>
  );
}

export function OwnerView({ v }: { v: any }) {
  return (
    <>
      {ownerCss && <style href="pg-owner" precedence="medium">{ownerCss}</style>}
      <div className="pg-owner" dir="rtl" style={{ display: "flex", flexWrap: "wrap", minHeight: "1950px", background: "#F3F7FD", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif", fontVariantNumeric: "tabular-nums" }}>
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
          <filter id="rvSoft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="0.7" /></filter>
          <filter id="rvGlow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="1.6" /></filter>
        </defs>
      </svg>
      <nav aria-label="القائمة" className="rv-nav" style={{ flex: "1 1 250px", boxSizing: "border-box", padding: "28px 18px", background: "linear-gradient(180deg,#040b30 0%,#061451 30%,#08185c 60%,#061048 85%,#040b33 100%)", color: "#D6E2F5", display: "flex", flexDirection: "column", gap: "6px" }}>
        <div className="rv-logo" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0 10px 28px" }}>
          <svg aria-hidden="true" width="30" height="38" viewBox="0 0 64 80" style={{ overflow: "visible", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))" }}>
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvShade)" />
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
            <path d="M15 50 C15 38 22 25 29 15 C25.5 26 20.5 37 20 50 Z" fill="#FFFFFF" fillOpacity="0.85" />
            <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
          </svg>
          <span dir="ltr" style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#FFFFFF", letterSpacing: "0.03em" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
        </div>
        <Link href="/owner" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)", color: "#FFFFFF", textDecoration: "none", fontSize: "17px", fontWeight: "600" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
          نتائج التحليل
        </Link>
        <Link href="/upload" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px 0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />عيّنة جديدة</Link>
        <Link href="/offers" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}>
          <span style={{ width: "8px" }} />
          <span style={{ flex: "1 1 auto" }}>العروض</span>
          {v.offersBadge > 0 && <span style={{ fontSize: "14px", fontWeight: "700", padding: "2px 9px", borderRadius: "999px", background: "linear-gradient(180deg, #FFE7A8, #E8B04B)", color: "#3D2A05", boxShadow: "0 0 10px rgba(232,176,75,0.5)" }}>{v.offersBadge}</span>}
        </Link>
        <Link href="/device" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />وحدة القياس</Link>
        <span aria-disabled="true" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px", cursor: "default", opacity: 0.8 }}><span style={{ width: "8px" }} />سجل العيّنات<Soon /></span>
        <span aria-disabled="true" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px", cursor: "default", opacity: 0.8 }}><span style={{ width: "8px" }} />التقارير<Soon /></span>
        <div className="rv-user" style={{ marginTop: "auto", padding: "14px", borderRadius: "16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ width: "42px", height: "42px", borderRadius: "50%", background: "linear-gradient(160deg, #3FBFFF, #07DDB9)", color: "#0C1975", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800" }}>{v.user?.initial}</span>
          <span style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "17px", color: "#FFFFFF", fontWeight: "600" }}>{v.user?.name}</span>
            <span style={{ fontSize: "15px", color: "#8FA6D0" }}>{v.user?.org}</span>
            <SignOut />
          </span>
        </div>
      </nav>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", paddingBlock: "32px 48px", paddingLeft: "max(20px, 3vw)", paddingRight: "max(20px, 3vw)", display: "flex", flexDirection: "column", gap: "22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "16px", color: "#4A5B78" }}>{"العيّنة "}<span dir="ltr">{v.code}</span>{" · " + v.dateText}</span>
            <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "30px", color: "#0C1975" }}>{v.heading}</h1>
          </div>
          <Link href="/upload" style={{ display: "flex", alignItems: "center", height: "48px", padding: "0 22px", borderRadius: "14px", color: "#FFFFFF", textDecoration: "none", fontSize: "17px", fontWeight: "700", background: "#1971E5", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 10px 22px rgba(25,113,229,0.35)" }}>عيّنة جديدة</Link>
        </div>
        <section style={{ position: "relative", overflow: "hidden", borderRadius: "18px", background: "radial-gradient(circle at 18% 50%, #1C3F86 0%, #15307E 30%, #0C1975 60%, #08115A 100%)", color: "#FFFFFF", boxShadow: "0 30px 60px rgba(12,25,117,0.3)", padding: "36px max(24px, 3vw)", display: "flex", flexWrap: "wrap", gap: "36px", alignItems: "center" }}>
          <div style={{ flex: "0 0 auto", position: "relative", width: "260px", height: "260px", marginInline: "auto" }}>
            <div aria-hidden="true" style={{ position: "absolute", inset: "-40px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(63,191,255,0.35), rgba(63,191,255,0))" }} />
            <div role="img" aria-label={"مؤشر قيمة الرجيع " + v.target + " من 100"} style={{ position: "absolute", inset: "0", borderRadius: "50%", background: v.ringBg, boxShadow: "0 0 50px rgba(25,113,229,0.45)" }}>
              <div style={{ position: "absolute", inset: "16px", borderRadius: "50%", background: "radial-gradient(circle at 50% 35%, #1C3F86, #08115A 80%)", boxShadow: "inset 0 12px 30px rgba(0,0,0,0.6)" }} />
            </div>
            <svg aria-hidden="true" width="80" height="100" viewBox="0 0 64 80" style={{ position: "absolute", left: "50%", top: "32px", transform: "translateX(-50%)", overflow: "visible", filter: "drop-shadow(0 12px 14px rgba(0,0,0,0.5))" }}>
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvShade)" />
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
              <path d="M15 50 C15 38 22 25 29 15 C25.5 26 20.5 37 20 50 Z" fill="#FFFFFF" fillOpacity="0.85" filter="url(#rvSoft)" />
              <circle cx="42" cy="34" r="5" fill="#FFD27A" fillOpacity="0.75" filter="url(#rvGlow)" />
              <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
            </svg>
            <div style={{ position: "absolute", left: "0", right: "0", bottom: "46px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "46px", lineHeight: "1" }}>{v.rvi}</span>
              <span dir="ltr" style={{ fontSize: "15px", color: "#8FA6D0" }}>RVI / 100</span>
            </div>
            <button type="button" onClick={v.replay} style={{ position: "absolute", left: "50%", bottom: "-46px", transform: "translateX(-50%)", fontFamily: "inherit", fontSize: "15px", height: "36px", padding: "0 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.22)", background: "rgba(255,255,255,0.08)", color: "#D6E2F5", cursor: "pointer", whiteSpace: "nowrap" }}>أعد عرض التحليل</button>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px", opacity: v.decOp, transform: `translateY(${v.decY}px)`, transition: "opacity .6s ease, transform .6s ease" }}>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "15px", padding: "6px 12px", borderRadius: "999px", background: "rgba(7,221,185,0.18)", border: "1px solid rgba(7,221,185,0.4)", color: "#7FF0DC" }}>{v.valueChip}</span>
              <span style={{ fontSize: "15px", padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", color: "#D6E2F5" }}>{v.confChip}</span>
            </div>
            <span style={{ fontSize: "17px", color: "#7ADBE7", fontWeight: "600" }}>القرار المقترح</span>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "clamp(30px, 3vw, 42px)", lineHeight: "1.3", textShadow: "0 6px 24px rgba(0,0,0,0.35)" }}>{v.decision}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {(v.reasons || []).map((r: any, i: number) => (
                <div key={i} style={r.source === "estimate" ? { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "12px 16px", borderRadius: "14px", background: "linear-gradient(90deg, rgba(232,176,75,0.08), rgba(232,176,75,0.18))", border: "1px solid rgba(232,176,75,0.35)", fontSize: "17px" } : { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "12px 16px", borderRadius: "14px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", fontSize: "17px" }}>
                  <span>{r.parts.map((p: any, j: number) => p.b ? <b key={j} style={r.source === "estimate" ? { color: "#FFD27A" } : undefined}>{p.b}</b> : p.ltr ? <span key={j} dir="ltr">{p.ltr}</span> : <span key={j}>{p.t}</span>)}</span>
                  <span style={r.source === "lab" ? { flex: "0 0 auto", fontSize: "14px", padding: "3px 10px", borderRadius: "999px", background: "rgba(63,191,255,0.2)", color: "#A9E4F7" } : r.source === "sensor" ? { flex: "0 0 auto", fontSize: "14px", padding: "3px 10px", borderRadius: "999px", background: "rgba(25,113,229,0.22)", color: "#9FEDE3" } : { flex: "0 0 auto", fontSize: "14px", padding: "3px 10px", borderRadius: "999px", border: "1px dashed rgba(255,255,255,0.4)", color: "#D6E2F5" }}>{r.source === "lab" ? "مختبر" : r.source === "sensor" ? "حساس" : "تقدير"}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "12px", flexWrap: "wrap" }}>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "22px", color: "#0C1975" }}>مقارنة المسارين</h2>
            <span style={{ fontSize: "15px", color: "#4A5B78" }}>التكلفة والعائد بالريال تُحسب من بيانات السوق بعد التحقق المخبري</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
            <article style={v.recMinerals ? { borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F2FBF8)", border: "2px solid #1971E5", boxShadow: "0 22px 46px rgba(25,113,229,0.16)", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" } : { borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "15px", color: "#4A5B78" }}>المسار ١</span>
                  <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>استرداد المعادن والأملاح</span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  {v.recMinerals ? <span style={{ fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "999px", background: "#1971E5", color: "#FFFFFF" }}>{"الموصى به · RVI " + v.mRvi}</span> : <span style={{ fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "999px", background: "#EEF2F5", color: "#4A5A68" }}>{"بديل · RVI " + v.mRvi}</span>}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "12px 14px", borderRadius: "14px", background: "#F3F7FD", fontSize: "16px" }}>
                <span style={{ color: "#4A5B78" }}>الناتج</span>
                <span style={{ fontWeight: "600" }}>أملاح المغنيسيوم، وكلوريد الصوديوم كمنتج ثانوي</span>
                <span style={{ fontSize: "15px", color: "#8A6316" }}>{"الحد النظري " + v.tpdText + " طن مغنيسيوم يوميًا · تقدير"}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px", fontSize: "15px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ color: "#4A5B78" }}>التكلفة</span>
                  <Bars n={v.levels.mCost.n} color="#3FBFFF" />
                  <span style={{ fontWeight: "700" }}>{v.levels.mCost.label}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ color: "#4A5B78" }}>العائد المتوقع</span>
                  <Bars n={v.levels.mRet.n} color="#E8B04B" />
                  <span style={{ fontWeight: "700", color: "#8A6316" }}>{v.levels.mRet.label}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ color: "#4A5B78" }}>المخاطر</span>
                  <Bars n={v.levels.mRisk.n} color="#F09A6E" />
                  <span style={{ fontWeight: "700" }}>{v.levels.mRisk.label}</span>
                </div>
              </div>
            </article>
            <article style={v.recMinerals ? { borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" } : { borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F2FBF8)", border: "2px solid #1971E5", boxShadow: "0 22px 46px rgba(25,113,229,0.16)", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "15px", color: "#4A5B78" }}>المسار ٢</span>
                  <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>مياه ري بعد تحلية جزئية</span>
                </span>
                {v.recIrrigation ? <span style={{ fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "999px", background: "#1971E5", color: "#FFFFFF" }}>{"الموصى به · RVI " + v.iRvi}</span> : <span style={{ fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "999px", background: "#EEF2F5", color: "#4A5A68" }}>{"بديل · RVI " + v.iRvi}</span>}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "12px 14px", borderRadius: "14px", background: "#DFF9F3", fontSize: "16px" }}>
                <span style={{ color: "#0B8F6E" }}>ملاءمة الري حسب معايير FAO</span>
                <span style={{ fontWeight: "600" }}>{v.faoText + " · "}<span dir="ltr">{"EC " + v.irrEc + " dS/m"}</span></span>
                <span style={{ fontSize: "15px", color: "#4A5B78" }}>{v.irrNote}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px", fontSize: "15px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ color: "#4A5B78" }}>التكلفة</span>
                  <Bars n={v.levels.iCost.n} color="#3FBFFF" />
                  <span style={{ fontWeight: "700" }}>{v.levels.iCost.label}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ color: "#4A5B78" }}>العائد المتوقع</span>
                  <Bars n={v.levels.iRet.n} color="#E8B04B" />
                  <span style={{ fontWeight: "700", color: "#8A6316" }}>{v.levels.iRet.label}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ color: "#4A5B78" }}>المخاطر</span>
                  <Bars n={v.levels.iRisk.n} color="#F09A6E" />
                  <span style={{ fontWeight: "700" }}>{v.levels.iRisk.label}</span>
                </div>
              </div>
            </article>
          </div>
          <div style={{ borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 10px 24px rgba(12,25,117,0.06)", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>أبرز المخاطر وكيف نتعامل معها</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "10px", fontSize: "16px", lineHeight: "1.6" }}>
              <div style={{ padding: "12px 14px", borderRadius: "14px", background: "#FDF3EC" }}><b>فني:</b>{" دقة حساس ISE في الملوحة العالية · معايرة وتأكيد مخبري دوري"}</div>
              <div style={{ padding: "12px 14px", borderRadius: "14px", background: "#FDF3EC" }}><b>تجاري:</b>{" تغير أسعار المعادن · تحديث دوري لبيانات السوق"}</div>
              <div style={{ padding: "12px 14px", borderRadius: "14px", background: "#FDF3EC" }}><b>تنظيمي:</b>{" اشتراطات الري · الالتزام بمعايير الوزارة وتجارب ميدانية"}</div>
            </div>
          </div>
        </section>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          <section style={{ borderRadius: "18px", background: "linear-gradient(160deg, #FFF8E6 0%, #FDEBC2 100%)", boxShadow: "inset 0 1px 0 #FFFFFF, 0 22px 46px rgba(201,143,34,0.2)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px", color: "#3D2A05" }}>
            <span style={{ fontSize: "16px", fontWeight: "600", color: "#8A6316" }}>الخطوة التالية</span>
            <h3 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "24px", lineHeight: "1.4" }}>{v.nextTitle}</h3>
            <span style={{ fontSize: "17px", lineHeight: "1.75", color: "#6E4E0E" }}>{v.nextText}</span>
            {v.canRequest && (<>
              <button type="button" onClick={v.request} style={{ width: "100%", marginTop: "auto", fontFamily: "inherit", fontSize: "18px", fontWeight: "700", height: "52px", border: "0", borderRadius: "14px", background: "radial-gradient(circle at 30% 20%, #FFF3D1 0%, #E8B04B 45%, #C98F22 100%)", color: "#3D2A05", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 12px 26px rgba(201,143,34,0.45)", cursor: "pointer" }}>{v.requestLabel}</button>
            </>)}
            {v.lowNote && <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "14px", borderRadius: "16px", background: "rgba(255,255,255,0.65)", fontSize: "16px", color: "#6E4E0E", lineHeight: "1.7" }}>
              {(v.lowNote as string[]).map((t: string, i: number) => <span key={i}>{t}</span>)}
            </div>}
            {v.requested && (<>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "14px", borderRadius: "16px", background: "rgba(255,255,255,0.65)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "700", color: "#0B8F6E" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
                  {v.reqTitle}
                </span>
                <span style={{ fontSize: "16px", color: "#6E4E0E" }}>{v.reqSub}</span>
                {v.reqLink && <Link href={v.reqLink.href} style={{ fontSize: "16px", fontWeight: "600" }}>{v.reqLink.label}</Link>}
              </div>
            </>)}
          </section>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>عروض على فرصك</h3>
              {v.hasNewOffers && <span style={{ fontSize: "14px", fontWeight: "700", padding: "3px 10px", borderRadius: "999px", background: "linear-gradient(180deg, #FFE7A8, #E8B04B)", color: "#3D2A05" }}>جديد</span>}
            </div>
            {(v.offers || []).map((o: any, i: number) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px", borderRadius: "16px", background: "#F3F7FD" }}>
                <span style={{ width: "42px", height: "42px", borderRadius: "12px", background: i % 2 ? "linear-gradient(160deg, #4FE3C8, #07DDB9)" : "linear-gradient(160deg, #7ADBE7, #3FBFFF)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", color: "#0C1975" }}>{o.initial}</span>
                <span style={{ flex: "1 1 auto", display: "flex", flexDirection: "column" }}>
                  <span style={{ fontWeight: "600", fontSize: "17px" }}>{o.title}</span>
                  <span style={{ fontSize: "15px", color: "#4A5B78" }}>{o.sub}</span>
                </span>
              </div>
            ))}
            {!(v.offers || []).length && <span style={{ fontSize: "16px", lineHeight: "1.7", color: "#4A5B78" }}>لا توجد عروض بعد، وستظهر هنا فور اهتمام الشركات بفرصك المنشورة</span>}
            <Link href="/offers" style={{ marginTop: "auto", fontSize: "17px", fontWeight: "600" }}>راجع العروض</Link>
          </section>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>الحساسات الآن</h3>
              <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "15px", color: "#0B8F6E" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
                متصل
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <span style={{ fontSize: "15px", color: "#4A5B78" }}>الموصلية</span>
              <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "28px", color: "#0C1975" }}>
                {v.sensors.ec + " "}
                <span dir="ltr" style={{ fontSize: "16px", fontWeight: "500", color: "#4A5B78" }}>mS/cm</span>
              </span>
            </div>
            <svg role="img" aria-label="الموصلية مستقرة آخر ٢٤ ساعة" width="100%" height="64" viewBox="0 0 300 64" preserveAspectRatio="none">
              <defs>
                <linearGradient id="spk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1971E5" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#1971E5" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 38 L25 34 L50 36 L75 31 L100 35 L125 30 L150 33 L175 29 L200 31 L225 27 L250 30 L275 26 L300 28 L300 64 L0 64 Z" fill="url(#spk)" />
              <path d="M0 38 L25 34 L50 36 L75 31 L100 35 L125 30 L150 33 L175 29 L200 31 L225 27 L250 30 L275 26 L300 28" fill="none" stroke="#1971E5" strokeWidth="2.5" />
              <circle cx="296" cy="28" r="5" fill="#1971E5" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
              <div style={{ padding: "12px", borderRadius: "14px", background: "#F3F7FD", display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "14px", color: "#4A5B78" }}>مغنيسيوم (ISE)</span>
                <span style={{ fontWeight: "700", fontSize: "19px" }}>{v.sensors.mg}</span>
              </div>
              <div style={{ padding: "12px", borderRadius: "14px", background: "#F3F7FD", display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "14px", color: "#4A5B78" }}>التدفق</span>
                <span style={{ fontWeight: "700", fontSize: "19px" }}>{v.sensors.flowH + " "}<span dir="ltr" style={{ fontSize: "14px", fontWeight: "500" }}>m³/h</span></span>
              </div>
            </div>
            <Link href="/device" style={{ fontSize: "17px", fontWeight: "600" }}>افتح وحدة القياس</Link>
          </section>
        </div>
        <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <h3 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>
            {"التركيب الأيوني "}
            <span style={{ fontSize: "16px", fontWeight: "400", color: "#4A5B78" }}>mg/L</span>
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "14px" }}>
            {(v.ions || []).map((t: any, i: number) => (
              <div key={t.label} style={i === 0 ? { padding: "16px", borderRadius: "18px", background: "linear-gradient(160deg, #FFF8E6, #FDEBC2)", boxShadow: "inset 0 1px 0 #FFFFFF, 0 10px 22px rgba(201,143,34,0.18)", display: "flex", flexDirection: "column", gap: "6px" } : { padding: "16px", borderRadius: "18px", background: "#F3F7FD", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span dir="ltr" style={{ fontWeight: "700", color: i === 0 ? "#8A6316" : "#1971E5", textAlign: "right" }}>{t.label}</span>
                <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "26px", color: i === 0 ? "#3D2A05" : "#0C1975" }}>{t.value}</span>
                <div style={{ height: "6px", borderRadius: "999px", background: i === 0 ? "rgba(201,143,34,0.2)" : "#DCE6F7" }}>
                  <div style={{ width: t.width, height: "6px", borderRadius: "999px", background: i === 0 ? "linear-gradient(90deg, #C98F22, #FFD27A)" : "linear-gradient(90deg, #3FBFFF, #1971E5)" }} />
                </div>
                {t.estimate && <span style={{ fontSize: "13px", color: "#4A5B78" }}>{t.estimate}</span>}
              </div>
            ))}
          </div>
        </section>
      </main>
      {v.tip && (<>
        <div role="dialog" aria-label="جولة سريعة" style={{ position: "fixed", right: "max(20px, env(safe-area-inset-right, 0px))", bottom: "calc(20px + env(safe-area-inset-bottom, 0px))", zIndex: "60", width: "min(360px, calc(100vw - 40px))", boxSizing: "border-box", padding: "18px", borderRadius: "18px", background: "radial-gradient(circle at 20% 20%, #1C3F86, #0C1975 75%)", color: "#FFFFFF", boxShadow: "0 0 0 3px rgba(63,191,255,0.35), 0 24px 50px rgba(12,25,117,0.45)", display: "flex", flexDirection: "column", gap: "10px" }}>
          <span style={{ fontSize: "14px", color: "#7ADBE7", fontWeight: "700" }}>جولة سريعة</span>
          <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>هذه نتيجة عيّنتك</span>
          <span style={{ fontSize: "16px", lineHeight: "1.75", color: "#D6E2F5" }}>
            يُبنى المؤشر من بياناتك، ويظهر تحته القرار وأسبابه مع مصدر كل رقم، ولعرض النتيجة على الشركات اضغط «اطلب التحقق والنشر»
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
