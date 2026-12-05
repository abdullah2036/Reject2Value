/* Verify screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import { SignOut } from '@/components/ui/SignOut';
import Link from 'next/link';

export const verifyCss = ".pg-verify{margin:0}\n.pg-verify a{color:#1971E5}.pg-verify a:hover{color:#0C1975}\n.pg-verify input:focus{outline:2px solid #1971E5;outline-offset:1px}\n@media (max-width: 760px){.pg-verify .rv-nav{flex-direction:row !important;flex-wrap:nowrap !important;overflow-x:auto;align-items:center !important;padding:10px 12px !important;gap:6px !important}.pg-verify .rv-nav>a{flex:0 0 auto;height:42px !important;white-space:nowrap}.pg-verify .rv-logo{padding:0 6px !important;flex:0 0 auto}.pg-verify .rv-logo>span{display:none}.pg-verify .rv-user{display:none !important}}\n/* SWA style motion */\n@keyframes rvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.pg-verify main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n.pg-verify main>*:nth-child(2){animation-delay:.07s}.pg-verify main>*:nth-child(3){animation-delay:.14s}.pg-verify main>*:nth-child(4){animation-delay:.21s}.pg-verify main>*:nth-child(5){animation-delay:.28s}.pg-verify main>*:nth-child(n+6){animation-delay:.34s}\n.pg-verify article,.pg-verify .rv-step{transition:transform .2s ease,box-shadow .2s ease}\n.pg-verify article:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(12,25,117,.12) !important}\n.pg-verify button{transition:filter .15s ease,transform .15s ease}.pg-verify button:hover{filter:brightness(1.06)}.pg-verify button:active{transform:scale(.98)}\n@media (prefers-reduced-motion:reduce){.pg-verify main>*{animation:none}.pg-verify article,.pg-verify .rv-step,.pg-verify button{transition:none}}\n/* fill motion */\n.pg-verify .fx{background:#fff;border:1px solid #D2DDF3;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:18px}\n.pg-verify .fx-h{margin:0;display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;color:#0A1640}\n.pg-verify .fx-h::before{content:\"\";width:5px;height:24px;border-radius:3px;background:linear-gradient(180deg,#1971E5,#07DDB9)}\n.pg-verify .fx-sub{margin:0;font-size:16px;color:#4A5B78;line-height:1.8}\n.pg-verify .fx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}\n.pg-verify .fx-tile{border-radius:14px;background:#F3F7FD;padding:16px;display:flex;flex-direction:column;gap:8px}\n.pg-verify .fx-tile span{font-size:15px;color:#4A5B78}\n.pg-verify .fx-tile b{font-family:'Alexandria',sans-serif;font-size:30px;color:#0C1975}\n.pg-verify .fx-bar{height:6px;border-radius:999px;background:#DCE6F7;overflow:hidden}\n.pg-verify .fx-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxGrow 1.4s cubic-bezier(.2,.7,.2,1) both .3s}\n@keyframes fxGrow{from{transform:scaleX(0)}}\n@property --n{syntax:'<integer>';inherits:false;initial-value:0}\n.pg-verify .fx-cnt{animation:fxCount 1.6s cubic-bezier(.2,.7,.2,1) both .2s;counter-reset:n var(--n)}\n.pg-verify .fx-cnt::after{content:counter(n)}\n@keyframes fxCount{from{--n:0}}\n.pg-verify .fx-track{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding-top:6px}\n.pg-verify .fx-track::before{content:\"\";position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:#DCE6F7}\n.pg-verify .fx-track .run{position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxRun 5s ease-in-out infinite}\n@keyframes fxRun{0%{transform:scaleX(0)}55%,85%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:0}}\n.pg-verify .fx-node{position:relative;z-index:1;flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:15px;color:#4A5B78}\n.pg-verify .fx-node b{font-size:16px;color:#0A1640}\n.pg-verify .fx-dot{width:44px;height:44px;border-radius:50%;background:#fff;border:2px solid #D2DDF3;display:grid;place-items:center;color:#1971E5;animation:fxLit 5s ease-in-out infinite}\n.pg-verify .fx-node:nth-child(3) .fx-dot{animation-delay:.7s}.pg-verify .fx-node:nth-child(4) .fx-dot{animation-delay:1.4s}.pg-verify .fx-node:nth-child(5) .fx-dot{animation-delay:2.1s}.pg-verify .fx-node:nth-child(6) .fx-dot{animation-delay:2.8s}\n@keyframes fxLit{0%,8%{background:#fff;border-color:#D2DDF3;color:#1971E5;box-shadow:none}18%,85%{background:#1971E5;border-color:#1971E5;color:#fff;box-shadow:0 0 0 6px rgba(25,113,229,.15)}100%{background:#fff;border-color:#D2DDF3;color:#1971E5}}\n.pg-verify .fx-drop{position:absolute;top:14px;right:22px;width:22px;height:28px;animation:fxDrop 6s cubic-bezier(.45,0,.55,1) infinite;z-index:2;filter:drop-shadow(0 4px 6px rgba(12,25,117,.3))}\n@keyframes fxDrop{0%{right:22px;opacity:0}6%{opacity:1}88%{right:calc(100% - 44px);opacity:1}100%{right:calc(100% - 44px);opacity:0}}\n.pg-verify .fx-wave{position:relative;height:120px;overflow:hidden;border-radius:12px;background:linear-gradient(180deg,#F3F7FD,#fff)}\n.pg-verify .fx-wave svg{position:absolute;top:0;right:0;width:200%;height:100%;animation:fxWave 9s linear infinite}\n.pg-verify .fx-wave svg.b{animation-duration:13s;opacity:.7}\n@keyframes fxWave{to{transform:translateX(50%)}}\n.pg-verify .fx-live{display:flex;align-items:center;gap:8px;font-size:15px;color:#0B8F6E}\n.pg-verify .fx-live::before{content:\"\";width:8px;height:8px;border-radius:50%;background:#07DDB9;animation:fxPulse 1.6s infinite}\n@keyframes fxPulse{0%{box-shadow:0 0 0 0 rgba(7,221,185,.6)}100%{box-shadow:0 0 0 10px rgba(7,221,185,0)}}\n.pg-verify .fx-scan{position:relative;height:96px;border-radius:12px;background:#F3F7FD;overflow:hidden;display:flex;flex-direction:column;gap:9px;padding:14px}\n.pg-verify .fx-scan i{display:block;height:9px;border-radius:5px;background:#DCE6F7}\n.pg-verify .fx-scan::after{content:\"\";position:absolute;right:0;left:0;top:0;height:26px;background:linear-gradient(180deg,rgba(63,191,255,0),rgba(63,191,255,.35),rgba(63,191,255,0));animation:fxScan 2.6s ease-in-out infinite}\n@keyframes fxScan{0%{transform:translateY(-26px)}100%{transform:translateY(96px)}}\n.pg-verify .fx-chips{height:96px;border-radius:12px;background:#F3F7FD;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:14px;align-content:center}\n.pg-verify .fx-chips span{height:24px;border-radius:999px;background:#fff;border:1px solid #D2DDF3;font-size:14px;display:grid;place-items:center;color:#1766CE;animation:fxSwap 3.2s ease-in-out infinite}\n.pg-verify .fx-chips span:nth-child(even){animation-delay:.4s}\n@keyframes fxSwap{0%,30%{transform:none;background:#fff}45%,80%{transform:translateY(-3px);background:#DFF9F3;border-color:#07DDB9;color:#0B8F6E}100%{transform:none}}\n.pg-verify .fx-ring{height:96px;display:grid;place-items:center}\n.pg-verify .fx-ring div{width:84px;height:84px;border-radius:50%;background:conic-gradient(#3FBFFF calc(var(--p)*1%),#DCE6F7 0);display:grid;place-items:center;animation:fxRing 3s cubic-bezier(.2,.7,.2,1) infinite}\n.pg-verify .fx-ring div::after{content:\"82\";width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;font-family:'Alexandria',sans-serif;font-weight:800;font-size:22px;color:#0C1975}\n@property --p{syntax:'<number>';inherits:false;initial-value:0}\n@keyframes fxRing{0%{--p:0}60%,100%{--p:82}}\n.pg-verify .fx-orb{position:absolute;border-radius:50%;pointer-events:none}\n@keyframes fxSpin{to{transform:rotate(360deg)}}\n@keyframes fxFloat{50%{transform:translateY(-14px)}}\n@media (prefers-reduced-motion:reduce){.pg-verify .fx *,.pg-verify .fx-orb,.pg-verify .fx-cnt,.pg-verify .fx-bar i{animation:none !important}}";

export function VerifyView({ v }: { v: any }) {
  return (
    <>
      {verifyCss && <style href="pg-verify" precedence="medium">{verifyCss}</style>}
      <div className="pg-verify" dir="rtl" style={{ display: "flex", flexWrap: "wrap", minHeight: "1250px", background: "#F3F7FD", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif", fontVariantNumeric: "tabular-nums" }}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="rvBase" x1="0.2" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#7ADBE7" />
            <stop offset="0.3" stopColor="#3FBFFF" />
            <stop offset="0.68" stopColor="#1971E5" />
            <stop offset="1" stopColor="#07DDB9" />
          </linearGradient>
          <radialGradient id="rvGloss" cx="0.32" cy="0.42" r="0.45">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <nav aria-label="القائمة" className="rv-nav" style={{ flex: "1 1 250px", boxSizing: "border-box", padding: "28px 18px", background: "linear-gradient(180deg,#040b30 0%,#061451 30%,#08185c 60%,#061048 85%,#040b33 100%)", color: "#D6E2F5", display: "flex", flexDirection: "column", gap: "6px" }}>
        <Link href="/" className="rv-logo" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0 10px 28px", textDecoration: "none" }}>
          <svg aria-hidden="true" width="30" height="38" viewBox="0 0 64 80" style={{ overflow: "visible" }}>
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
            <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
          </svg>
          <span dir="ltr" style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#FFFFFF", letterSpacing: "0.03em" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
        </Link>
        <Link href="/admin" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />مسار الصفقات</Link>
        <Link href="/admin" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", textDecoration: "none", fontSize: "17px", fontWeight: "600" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
          التحقق المخبري
        </Link>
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
        <Link href="/admin" style={{ alignSelf: "flex-start", fontSize: "16px" }}>← العودة إلى مسار الصفقات</Link>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <span style={{ fontSize: "16px", color: "#4A5B78" }}>{"العيّنة "}<span dir="ltr">{v.code}</span>{" · " + v.org}</span>
          <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "30px", color: "#0C1975" }}>{v.title}</h1>
        </div>
        {v.at0 && (<>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C1975" }}>مقارنة الحساس بالمختبر</h2>
                <label style={{ fontFamily: "inherit", fontSize: "16px", fontWeight: "600", height: "44px", padding: "0 16px", border: "0", borderRadius: "12px", background: "#DFF9F3", color: "#0B8F6E", cursor: "pointer" }}>رفع ملف المختبر (Excel)<input type="file" accept=".xlsx,.xls,.csv" onChange={v.pickLab} style={{ position: "absolute", width: "1px", height: "1px", opacity: "0" }} /></label>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", minWidth: "600px", borderCollapse: "separate", borderSpacing: "0 8px", fontSize: "17px", textAlign: "right" }}>
                  <thead>
                    <tr style={{ color: "#4A5B78", fontSize: "15px" }}>
                      <th scope="col" style={{ fontWeight: "500", padding: "4px 12px" }}>القياس</th>
                      <th scope="col" style={{ fontWeight: "500", padding: "4px 12px" }}>قراءة الحساس</th>
                      <th scope="col" style={{ fontWeight: "500", padding: "4px 12px" }}>نتيجة المختبر</th>
                      <th scope="col" style={{ fontWeight: "500", padding: "4px 12px" }}>الفرق</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ background: "#F3F7FD" }}>
                      <td style={{ padding: "10px 12px", borderRadius: "0 14px 14px 0", fontWeight: "600" }}>{"مغنيسيوم "}<span dir="ltr" style={{ fontWeight: "400", color: "#4A5B78" }}>mg/L</span></td>
                      <td style={{ padding: "10px 12px" }}>{v.sensor.mg}</td>
                      <td style={{ padding: "6px 12px" }}>
                        <label htmlFor="vf-mg" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>نتيجة المغنيسيوم</label>
                        <input id="vf-mg" type="text" inputMode="decimal" value={v.lab.mg} onChange={v.set("mg")} style={{ fontFamily: "inherit", fontSize: "17px", width: "110px", height: "42px", padding: "0 12px", borderRadius: "10px", border: "1px solid #C9D6EE", background: "#FFFFFF", color: "#0A1640" }} />
                      </td>
                      <td style={{ padding: "10px 12px", borderRadius: "14px 0 0 14px", color: v.diff.mg.color }}>{v.diff.mg.text}</td>
                    </tr>
                    <tr style={{ background: "#F3F7FD" }}>
                      <td style={{ padding: "10px 12px", borderRadius: "0 14px 14px 0", fontWeight: "600" }}>{"كالسيوم "}<span dir="ltr" style={{ fontWeight: "400", color: "#4A5B78" }}>mg/L</span></td>
                      <td style={{ padding: "10px 12px" }}>{v.sensor.ca}</td>
                      <td style={{ padding: "6px 12px" }}>
                        <label htmlFor="vf-ca" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>نتيجة الكالسيوم</label>
                        <input id="vf-ca" type="text" inputMode="decimal" value={v.lab.ca} onChange={v.set("ca")} style={{ fontFamily: "inherit", fontSize: "17px", width: "110px", height: "42px", padding: "0 12px", borderRadius: "10px", border: "1px solid #C9D6EE", background: "#FFFFFF", color: "#0A1640" }} />
                      </td>
                      <td style={{ padding: "10px 12px", borderRadius: "14px 0 0 14px", color: v.diff.ca.color }}>{v.diff.ca.text}</td>
                    </tr>
                    <tr style={{ background: "#F3F7FD" }}>
                      <td style={{ padding: "10px 12px", borderRadius: "0 14px 14px 0", fontWeight: "600" }}>{"الموصلية "}<span dir="ltr" style={{ fontWeight: "400", color: "#4A5B78" }}>mS/cm</span></td>
                      <td style={{ padding: "10px 12px" }}>{v.sensor.ec}</td>
                      <td style={{ padding: "6px 12px" }}>
                        <label htmlFor="vf-ec" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>نتيجة الموصلية</label>
                        <input id="vf-ec" type="text" inputMode="decimal" value={v.lab.ec} onChange={v.set("ec")} style={{ fontFamily: "inherit", fontSize: "17px", width: "110px", height: "42px", padding: "0 12px", borderRadius: "10px", border: "1px solid #C9D6EE", background: "#FFFFFF", color: "#0A1640" }} />
                      </td>
                      <td style={{ padding: "10px 12px", borderRadius: "14px 0 0 14px", color: v.diff.ec.color }}>{v.diff.ec.text}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderRadius: "14px", background: v.verdict.bg, color: v.verdict.fg, fontSize: "17px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: v.verdict.dot, boxShadow: "0 0 8px " + v.verdict.dot }} />
                <span>{v.verdict.text}{v.verdict.rvi !== null && <>{" ومؤشر RVI بعد التحقق: "}<b>{v.verdict.rvi}</b>{v.verdict.conf}</>}</span>
              </div>
              {v.error && <div role="alert" style={{ padding: "12px 16px", borderRadius: "14px", background: "#FDE8E4", color: "#A33A22", fontSize: "16px", fontWeight: "600" }}>{v.error}</div>}
              <label htmlFor="vf-rec" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", padding: "14px 16px", borderRadius: "14px", background: "#FFF8E6", border: "1px solid #F3DDA8", fontSize: "17px", color: "#3D2A05" }}>
                <span style={{ flex: "1 1 260px", fontWeight: "600" }}>نسبة استرداد المغنيسيوم في التجربة المخبرية</span>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <input id="vf-rec" type="text" inputMode="decimal" value={v.lab.rec} onChange={v.set("rec")} style={{ fontFamily: "inherit", fontSize: "18px", width: "80px", height: "44px", padding: "0 12px", borderRadius: "10px", border: "1px solid #E7C980", background: "#FFFFFF", color: "#0A1640", textAlign: "center" }} />
                  ٪
                </span>
                <span style={{ fontSize: "15px", color: v.recColor, fontWeight: "600" }}>{v.recNote}</span>
              </label>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button type="button" onClick={v.approve} disabled={v.busy} style={{ fontFamily: "inherit", fontSize: "18px", fontWeight: "700", height: "52px", padding: "0 28px", border: "0", borderRadius: "14px", background: "#1971E5", color: "#FFFFFF", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 12px 26px rgba(25,113,229,0.4)", cursor: "pointer" , opacity: v.busy ? 0.7 : 1 }}>{v.approveLabel}</button>
                <button type="button" onClick={v.remeasure} disabled={v.busy} style={{ fontFamily: "inherit", fontSize: "17px", height: "52px", padding: "0 20px", border: "0", borderRadius: "14px", background: "#F3F7FD", color: "#0C1975", cursor: "pointer" }}>{v.remeasureLabel}</button>
              </div>
            </section>
          </div>
        </>)}
        {v.at1 && (<>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "flex-start" }}>
            <section style={{ flex: "1 1 420px", minWidth: "0", borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C1975" }}>ماذا يرى الشريك؟</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "17px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: "14px", background: "#F3F7FD" }}>
                  <span>اسم المحطة</span>
                  <span style={{ color: "#A33A22", textDecoration: "line-through" }}>مخفي</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: "14px", background: "#F3F7FD" }}>
                  <span>الموقع الدقيق</span>
                  <span style={{ color: "#A33A22", textDecoration: "line-through" }}>مخفي</span>
                </div>
                <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", padding: "8px 8px 8px 14px", borderRadius: "14px", background: "#DFF9F3" }}><span style={{ paddingInlineStart: "6px" }}>المنطقة</span><input value={v.region} onChange={v.setRegion} placeholder="مثال: الساحل الغربي" aria-label="المنطقة التي تظهر للشركات" style={{ fontFamily: "inherit", fontSize: "16px", width: "190px", height: "40px", padding: "0 12px", borderRadius: "10px", border: "1px solid #9FE3D2", background: "#FFFFFF", color: "#0B8F6E" }} /></label>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: "14px", background: "#DFF9F3" }}><span>التركيز والكمية و RVI</span><span style={{ color: "#0B8F6E" }}>ظاهرة</span></div>
              </div>
            </section>
            <section style={{ flex: "1 1 380px", minWidth: "0", borderRadius: "18px", background: "radial-gradient(circle at 15% 30%, #1C3F86 0%, #15307E 35%, #0C1975 65%, #08115A 100%)", color: "#FFFFFF", boxShadow: "0 26px 54px rgba(12,25,117,0.3)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ fontSize: "15px", color: "#8FA6D0" }}>{"معاينة البطاقة · "}<span dir="ltr">{v.previewCode}</span></span>
              <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "24px", lineHeight: "1.35" }}>{v.preview.title}</span>
              <span style={{ fontSize: "16px", color: "#B8CBEB" }}>{"محطة تحلية · " + (v.region || "المنطقة")}</span>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "15px", padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)" }}>{"RVI " + v.preview.rvi}</span>
                <span style={{ fontSize: "15px", padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)" }}>{v.preview.v1}</span>
                <span style={{ fontSize: "15px", padding: "6px 12px", borderRadius: "999px", background: "rgba(232,176,75,0.2)", border: "1px solid rgba(232,176,75,0.4)", color: "#FFD27A" }}>{v.preview.v2}</span>
                <span style={{ fontSize: "15px", padding: "6px 12px", borderRadius: "999px", background: "rgba(7,221,185,0.16)", border: "1px solid rgba(7,221,185,0.4)", color: "#7FF0DC" }}>{v.preview.v3}</span>
              </div>
              <button type="button" onClick={v.publish} disabled={v.busy} style={{ marginTop: "6px", fontFamily: "inherit", fontSize: "18px", fontWeight: "700", height: "52px", border: "0", borderRadius: "14px", background: "radial-gradient(circle at 30% 20%, #FFF3D1 0%, #E8B04B 45%, #C98F22 100%)", color: "#3D2A05", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 12px 26px rgba(201,143,34,0.45)", cursor: "pointer" , opacity: v.busy ? 0.7 : 1 }}>{v.publishLabel}</button>
              {v.error && <div role="alert" style={{ padding: "10px 14px", borderRadius: "12px", background: "#FDE8E4", color: "#A33A22", fontSize: "15px", fontWeight: "600" }}>{v.error}</div>}
            </section>
          </div>
        </>)}
        {v.at2 && (<>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 22px 46px rgba(12,25,117,0.1)", padding: "36px", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center" }}>
            <span style={{ width: "96px", height: "96px", borderRadius: "50%", background: "conic-gradient(#7ADBE7, #3FBFFF 25%, #1971E5 55%, #07DDB9 100%)", boxShadow: "0 0 40px rgba(25,113,229,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ width: "76px", height: "76px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#1971E5" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
              </span>
            </span>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "30px", color: "#0C1975" }}>نُشرت الفرصة</h2>
            <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.8", maxWidth: "540px", color: "#3D4F70" }}>{v.publishedText}</p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
              <Link href="/admin" style={{ display: "inline-flex", alignItems: "center", height: "50px", padding: "0 24px", borderRadius: "14px", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px" }}>العودة إلى مسار الصفقات</Link>
              <Link href={v.oppHref} style={{ display: "inline-flex", alignItems: "center", height: "50px", padding: "0 24px", borderRadius: "14px", background: "#F3F7FD", color: "#0C1975", textDecoration: "none", fontWeight: "600", fontSize: "17px" }}>اعرضها كما تراها الشركة</Link>
            </div>
          </section>
        </>)}
        <section className="fx" aria-label="رحلة العيّنة">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <h2 className="fx-h">رحلة العيّنة حتى النشر</h2>
            <span className="fx-live">{"العيّنة " + v.code}</span>
          </div>
          <div className="fx-track">
            <div className="run" />
            <svg className="fx-drop" aria-hidden="true" viewBox="0 0 64 80">
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
            </svg>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z" /></svg>
              </span>
              <b>المحطة</b>
              <span>أخذ العيّنة</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20v-8M8 8a6 6 0 0 1 8 0M5 5a10 10 0 0 1 14 0" />
                  <circle cx="12" cy="12" r="1.5" />
                </svg>
              </span>
              <b>الحساس</b>
              <span>قراءة فورية</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /></svg>
              </span>
              <b>المختبر</b>
              <span>٣ إلى ٥ أيام</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
              </span>
              <b>المنصة</b>
              <span>حساب RVI</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 11a3 3 0 1 0 0-6M21 20c0-2-1.5-4-4-4.6" />
                </svg>
              </span>
              <b>الشركات</b>
              <span>نشر دون الاسم</span>
            </div>
          </div>
          <div className="fx-grid">
            <div className="fx-tile">
              <span>عيّنات تحققت هذا الشهر</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.stats.verified), font: "inherit", color: "inherit" } as React.CSSProperties} />
              </b>
              <div className="fx-bar"><i style={{ width: v.stats.wVerified }} /></div>
            </div>
            <div className="fx-tile">
              <span>متوسط فرق الحساس</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.stats.avgDiff), font: "inherit", color: "inherit" } as React.CSSProperties} />
                ٪
              </b>
              <div className="fx-bar"><i style={{ width: v.stats.wAvg }} /></div>
            </div>
            <div className="fx-tile">
              <span>عيّنات أعيد قياسها</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.stats.remeasured), font: "inherit", color: "inherit" } as React.CSSProperties} />
              </b>
              <div className="fx-bar"><i style={{ width: v.stats.wRemeasured }} /></div>
            </div>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}
