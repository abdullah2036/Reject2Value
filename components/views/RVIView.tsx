/* RVI screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import Link from 'next/link';

export const rviCss = ".pg-rvi{margin:0}\n.pg-rvi .sec-h{margin:0;display:flex;align-items:center;gap:12px;font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:700;font-size:26px;color:#0A2233}\n.pg-rvi .sec-h::before{content:\"\";width:5px;height:30px;border-radius:3px;background:linear-gradient(180deg,#1971E5,#07DDB9)}\n.pg-rvi .card{background:#fff;border:1px solid #DCE7EE;border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:12px}\n.pg-rvi .ic{width:44px;height:44px;border-radius:50%;background:#E8F1FC;display:grid;place-items:center;color:#1766CE;font-size:20px}\n.pg-rvi .bt{display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 18px;border-radius:8px;font-size:16px;font-weight:700}\n.pg-rvi .bt-p{background:#1971E5;color:#fff}\n.pg-rvi .bt-s{border:1px solid #1971E5;color:#1971E5;background:#fff}\n.pg-rvi .note{font-size:15px;color:#5B7385;line-height:1.8}\n.pg-rvi .lbl{font-size:14px;color:#5B7385}\n.pg-rvi .num{font-family:'Alexandria',sans-serif;font-weight:700;color:#062B45}\n.pg-rvi .tag{display:inline-flex;align-items:center;height:26px;padding:0 12px;border-radius:999px;font-size:14px;font-weight:700}\n.pg-rvi table{border-collapse:collapse;width:100%;font-size:16px}\n.pg-rvi th,.pg-rvi td{padding:10px 12px;border-bottom:1px solid #E6EEF3;text-align:right}\n.pg-rvi th{font-weight:600;color:#5B7385;font-size:14px;background:#F6FAFC}";

export function RVIView({ v }: { v: any }) {
  return (
    <>
      {rviCss && <style href="pg-rvi" precedence="medium">{rviCss}</style>}
      <div className="pg-rvi" dir="rtl" style={{ minHeight: "2300px", background: "#FFFFFF", color: "#0A2233", fontFamily: "'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif", fontVariantNumeric: "tabular-nums" }}>
      <header style={{ background: "#fff", borderBottom: "1px solid #E5EAF3" }}>
        <nav aria-label="الرئيسية" style={{ maxWidth: "1296px", margin: "0 auto", paddingBlock: "14px", paddingLeft: "max(20px,4vw)", paddingRight: "max(20px,4vw)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <svg width="28" height="35" viewBox="0 0 64 80" aria-hidden="true">
              <defs>
                <linearGradient id="rB" x1="0.2" y1="0" x2="0.6" y2="1">
                  <stop offset="0" stopColor="#7ADBE7" />
                  <stop offset="0.35" stopColor="#3FBFFF" />
                  <stop offset="0.7" stopColor="#1971E5" />
                  <stop offset="1" stopColor="#07DDB9" />
                </linearGradient>
              </defs>
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rB)" />
              <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
            </svg>
            <span dir="ltr" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
          </Link>
          <div style={{ display: "flex", gap: "24px", fontSize: "17px", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#0A1640", textDecoration: "none" }}>الرئيسية</Link>
            <Link href="/rvi" style={{ color: "#1971E5", textDecoration: "none", fontWeight: "700" }}>كيف نحسب RVI</Link>
            <Link href="/market" style={{ color: "#0A1640", textDecoration: "none" }}>سوق الفرص</Link>
            <Link href="/pricing" style={{ color: "#0A1640", textDecoration: "none" }}>الأسعار</Link>
          </div>
          <Link href="/signup" className="bt bt-p" style={{ textDecoration: "none" }}>ابدأ الآن</Link>
        </nav>
      </header>
      <div style={{ background: "linear-gradient(120deg,#0C1975 0%,#1C3F86 70%,#1766CE 100%)", color: "#fff" }}>
        <div style={{ maxWidth: "1296px", margin: "0 auto", paddingBlock: "44px", paddingLeft: "max(20px,4vw)", paddingRight: "max(20px,4vw)", display: "flex", flexDirection: "column", gap: "10px" }}>
          <span style={{ fontSize: "16px", color: "#7ADBE7" }}>الشفافية أولًا</span>
          <h1 style={{ margin: "0", fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "clamp(30px,3.6vw,46px)" }}>كيف نحسب مؤشر قيمة الرجيع</h1>
          <p style={{ margin: "0", maxWidth: "720px", fontSize: "16.5px", lineHeight: "1.85", color: "#C9D8F2" }}>المعادلة كاملة، وعناصرها، ومثالان محسوبان خطوة بخطوة</p>
        </div>
      </div>
      <section style={{ background: "#F5F8FD" }}>
        <div style={{ maxWidth: "1296px", margin: "0 auto", paddingBlock: "44px 60px", paddingLeft: "max(20px,4vw)", paddingRight: "max(20px,4vw)", display: "flex", flexDirection: "column", gap: "22px" }}>
          <h2 className="sec-h">مؤشر RVI: ما هو وكيف نحسبه</h2>
          <div className="card" style={{ flexDirection: "row", gap: "24px", alignItems: "center" }}>
            <div style={{ width: "120px", height: "120px", borderRadius: "50%", background: "conic-gradient(#2EB5E8 0 41%,#34C27A 41% 82%,#E3EDF2 82% 100%)", display: "grid", placeItems: "center", flex: "none" }}>
              <div style={{ width: "92px", height: "92px", borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center" }}><span className="num" style={{ fontSize: "34px" }}>82</span></div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <b style={{ fontSize: "20px", color: "#062B45" }}>RVI = مؤشر قيمة الرجيع (Reject Value Index)</b>
              <span style={{ fontSize: "18px", lineHeight: "1.9", color: "#2F4A5E" }}>
                {"رقم من 0 إلى 100 يجيب عن سؤال واحد: "}
                <b>هل هذا الرجيع جدير بأن يتحول إلى فرصة استثمارية؟</b>
                {" يجمع أربعة عناصر: محتواه من المعادن، وكميته، وجدواه الاقتصادية، وموثوقية قياسه، ويُحسب لكل مسار على حدة: استخلاص المعادن، والري"}
              </span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "14px" }}>
            <div className="card">
              <span className="tag" style={{ alignSelf: "flex-start", background: "#E8F1FC", color: "#1766CE" }}>35٪ من المؤشر</span>
              <b>C · جودة التركيب</b>
              <span className="note">
                تركيز المعادن المستهدفة (مغنيسيوم، كالسيوم، كلوريد الصوديوم) مقارنة بحد الجدوى لكل معدن، وفي مسار الري: ملاءمة الملوحة وفق حدود FAO
              </span>
            </div>
            <div className="card">
              <span className="tag" style={{ alignSelf: "flex-start", background: "#E8F1FC", color: "#1766CE" }}>25٪</span>
              <b>Q · الكمية</b>
              <span className="note">
                الكمية القابلة للاسترداد سنويًا = التدفق اليومي × التركيز × نسبة الاسترداد المثبتة، مقارنة بأقل كمية تجارية
              </span>
            </div>
            <div className="card">
              <span className="tag" style={{ alignSelf: "flex-start", background: "#E8F1FC", color: "#1766CE" }}>25٪</span>
              <b>E · الجدوى الاقتصادية</b>
              <span className="note">هامش الربح = (قيمة المنتج بسعر السوق − تكلفة المعالجة) ÷ قيمة المنتج</span>
            </div>
            <div className="card">
              <span className="tag" style={{ alignSelf: "flex-start", background: "#E8F1FC", color: "#1766CE" }}>15٪</span>
              <b>D · موثوقية البيانات</b>
              <span className="note">
                فرق الحساس عن المختبر: ضمن ±10٪ = 100، وعند ±15٪ = 50، وما زاد = 0، ويدخل فيه ثبات القراءات بمرور الوقت
              </span>
            </div>
          </div>
          <div className="card" style={{ alignItems: "center", textAlign: "center", background: "#0C1975", borderColor: "#0C1975", color: "#fff" }}>
            <span style={{ fontSize: "16px", color: "#7ADBE7" }}>المعادلة</span>
            {" "}
            <span dir="ltr" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "700", fontSize: "30px", letterSpacing: ".02em" }}>RVI = 0.35·C + 0.25·Q + 0.25·E + 0.15·D</span>
            {" "}
            <span style={{ fontSize: "16px", color: "#B7CEDD" }}>كل عنصر درجته من 0 إلى 100، فالنتيجة النهائية من 0 إلى 100</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div className="card">
              <b style={{ color: "#062B45" }}>مثال ١ · عيّنة واعدة (مسار المعادن)</b>
              <table>
                <tbody>
                  <tr><th>العنصر</th><th>الدرجة</th><th>الوزن</th><th>الناتج</th></tr>
                  <tr><td>C · التركيب</td><td>85</td><td>0.35</td><td>29.75</td></tr>
                  <tr><td>Q · الكمية</td><td>78</td><td>0.25</td><td>19.50</td></tr>
                  <tr><td>E · الجدوى</td><td>78</td><td>0.25</td><td>19.50</td></tr>
                  <tr><td>D · الموثوقية</td><td>90</td><td>0.15</td><td>13.50</td></tr>
                  <tr>
                    <td><b>RVI</b></td>
                    <td />
                    <td />
                    <td><b className="num" style={{ fontSize: "20px", color: "#1E7B4C" }}>82</b></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="card">
              <b style={{ color: "#062B45" }}>مثال ٢ · عيّنة غير مجدية حاليًا</b>
              <table>
                <tbody>
                  <tr><th>العنصر</th><th>الدرجة</th><th>الوزن</th><th>الناتج</th></tr>
                  <tr><td>C · التركيب</td><td>22</td><td>0.35</td><td>7.70</td></tr>
                  <tr><td>Q · الكمية</td><td>30</td><td>0.25</td><td>7.50</td></tr>
                  <tr><td>E · الجدوى</td><td>35</td><td>0.25</td><td>8.75</td></tr>
                  <tr><td>D · الموثوقية</td><td>64</td><td>0.15</td><td>9.60</td></tr>
                  <tr>
                    <td><b>RVI</b></td>
                    <td />
                    <td />
                    <td><b className="num" style={{ fontSize: "20px", color: "#A86B0C" }}>34</b></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="card">
            <b style={{ color: "#062B45" }}>ماذا يعني الرقم؟</b>
            <div style={{ display: "flex", height: "14px", borderRadius: "8px", overflow: "hidden" }}>
              <div style={{ flex: "50", background: "#F2C27A" }} />
              <div style={{ flex: "20", background: "#8BD3EE" }} />
              <div style={{ flex: "30", background: "#34C27A" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "50fr 20fr 30fr", fontSize: "15px", lineHeight: "1.7" }}>
              <span><b>0 – 49</b>{" · لا تُنشر، ونقترح بديلًا أو إعادة القياس"}</span>
              <span><b>50 – 69</b>{" · تحتاج دراسة إضافية"}</span>
              <span><b>70 – 100</b>{" · فرصة تُنشر بعد التحقق المخبري"}</span>
            </div>
          </div>
          <div className="card" style={{ background: "#FFF8EA", borderColor: "#F3DFB4" }}>
            <b style={{ color: "#6E4E0E" }}>قواعد ثابتة</b>
            {" "}
            <span className="note" style={{ color: "#6E4E0E" }}>
              • لا ننشر أي فرصة يتجاوز فيها فرق الحساس عن المختبر ±15٪، حتى لو ارتفع RVI
              <br />
              • يُحسب RVI لكل مسار على حدة، وتوصي المنصة بالأعلى
              <br />
              • الأوزان والحدود مبدئية، وتُعدَّل بعد نتائج العيّنات الحقيقية
            </span>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link href="/signup" className="bt bt-p" style={{ textDecoration: "none" }}>احسب RVI لعيّنتك</Link>
            <Link href="/market" className="bt bt-s" style={{ textDecoration: "none" }}>استعرض الفرص المنشورة</Link>
          </div>
          <p className="note" style={{ margin: "0" }}>الأوزان والحدود مبدئية، ويعتمدها الفريق الكيميائي بعد نتائج العيّنات الحقيقية</p>
        </div>
      </section>
    </div>
    </>
  );
}
