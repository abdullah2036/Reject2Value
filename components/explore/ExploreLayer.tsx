'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useLang } from '@/components/ui/lang';
import { isExploring, NEED_ACCOUNT, WALK } from './state';
import { Walkthrough } from './Walkthrough';
import type { ExploreRole } from '@/lib/auth/explore';

// pages where exploring has nothing to show: the landing, sign-up, the explore entry and the team portal
const OFF = /^\/(?:signup|explore|team|admin)(?:\/|$)|^\/?$/;
const BAR_H = 64;

const css = `.rv-xbar{position:fixed;inset-inline:0;bottom:0;z-index:70;box-sizing:border-box;min-height:${BAR_H}px;padding:10px max(16px,3vw) calc(10px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:10px 16px;background:#0C1975;color:#fff;border-top:1px solid rgba(122,219,231,.25);box-shadow:0 -10px 30px rgba(4,11,48,.25);font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif}
.rv-xbar .msg{flex:1 1 auto;min-width:0;font-size:15px;color:#D6E2F5}
.rv-xbar .msg b{color:#fff;font-weight:700}
.rv-xbar .short{display:none}
.rv-xbar .acts{display:flex;align-items:center;gap:8px;flex:none}
.rv-xbar .btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 16px;border-radius:999px;font:700 14.5px 'IBM Plex Sans Arabic',sans-serif;text-decoration:none;cursor:pointer;white-space:nowrap}
.rv-xbar .gold{background:#E8B04B;color:#0C1975;border:0}.rv-xbar .gold:hover{filter:brightness(1.06);color:#0C1975}
.rv-xbar .line{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.4)}.rv-xbar .line:hover{background:rgba(255,255,255,.08)}
.rv-xbar .exit{background:transparent;border:0;color:#AFC3E6;font:600 14.5px 'IBM Plex Sans Arabic',sans-serif;padding:0 6px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}.rv-xbar .exit:hover{color:#fff}
.rv-xbar form{margin:0;display:inline-flex}
@media (max-width:760px){.rv-xbar .long{display:none}.rv-xbar .short{display:inline}.rv-xbar .msg{font-size:14px}.rv-xbar .btn{height:38px;padding:0 12px;font-size:14px}.rv-xbar .acts{gap:6px}}
@media (max-width:420px){.rv-xbar{gap:8px;padding-inline:12px}.rv-xbar .msg{font-size:13px}.rv-xbar .btn{padding:0 11px;font-size:13.5px}.rv-xbar .exit{font-size:13.5px;padding:0 2px}}
.rv-xneed{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(4,11,48,.6);font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif}
.rv-xneed .card{box-sizing:border-box;width:min(460px,100%);padding:28px;border-radius:22px;background:#fff;color:#0C1975;box-shadow:0 30px 70px rgba(4,11,48,.45);display:flex;flex-direction:column;gap:14px}
.rv-xneed h2{margin:0;font-family:'Alexandria',sans-serif;font-weight:700;font-size:22px;line-height:1.45}
.rv-xneed p{margin:0;font-size:16px;line-height:1.85;color:#3D4F7A}
.rv-xneed .row{display:flex;flex-direction:column;gap:10px;margin-top:6px}
.rv-xneed .btn{box-sizing:border-box;display:flex;align-items:center;justify-content:center;height:50px;border-radius:14px;font:700 16.5px 'IBM Plex Sans Arabic',sans-serif;text-decoration:none;cursor:pointer}
.rv-xneed .p{background:#1971E5;color:#fff;border:0;box-shadow:0 10px 22px rgba(25,113,229,.3)}.rv-xneed .p:hover{filter:brightness(1.06);color:#fff}
.rv-xneed .s{background:#fff;color:#0C1975;border:1.5px solid #C9D6EE}.rv-xneed .s:hover{background:#F3F7FD}
.rv-xneed .t{background:transparent;border:0;color:#1766CE;font:600 15.5px 'IBM Plex Sans Arabic',sans-serif;cursor:pointer;padding:6px}
.rv-xneed a:focus-visible,.rv-xneed button:focus-visible,.rv-xbar a:focus-visible,.rv-xbar button:focus-visible{outline:2px solid #E8B04B;outline-offset:2px}`;

/** While exploring: a slim bar on every platform page and the window that asks for an account when an action needs one. */
export function ExploreLayer() {
  const { t } = useLang();
  const raw = usePathname() ?? '/';
  const path = raw.replace(/^\/(?:ar|en)(?=\/|$)/, '') || '/';
  const [role, setRole] = useState<ExploreRole | null>(null);
  const [need, setNeed] = useState(false);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => { setRole(isExploring()); }, [path]);
  useEffect(() => {
    const open = () => setNeed(true);
    window.addEventListener(NEED_ACCOUNT, open);
    return () => window.removeEventListener(NEED_ACCOUNT, open);
  }, []);
  useEffect(() => {
    if (!need) return;
    first.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setNeed(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [need]);

  if (!role || OFF.test(path)) return null;
  const here = typeof window === 'undefined' ? path : window.location.pathname + window.location.search;
  const next = encodeURIComponent(here);
  const owner = role === 'owner';

  return (
    <>
      <style href="rv-explore" precedence="medium">{css}</style>
      <div aria-hidden="true" style={{ height: `calc(${BAR_H}px + env(safe-area-inset-bottom, 0px))` }} />
      <div className="rv-xbar" role="region" aria-label={t("وضع الاستكشاف", "Explore mode")}>
        <span className="msg">
          <span className="long"><b>{t("أنت تستكشف ببيانات تجريبية", "You're exploring with sample data")}</b>{t("، ولا يُحفظ شيء مما تفعله", ". Nothing you do is saved")}</span>
          <span className="short"><b>{t("بيانات تجريبية", "Sample data")}</b></span>
        </span>
        <span className="acts">
          <button type="button" className="btn line" onClick={() => window.dispatchEvent(new CustomEvent(WALK))}>{t("الجولة", "Tour")}</button>
          <Link className="btn gold" href={`/signup?role=${role}`}><span className="long">{t("أنشئ حسابك", "Create your account")}</span><span className="short">{t("أنشئ حسابك", "Sign up")}</span></Link>
          <form action="/api/auth/logout" method="post"><button type="submit" className="exit">{t("خروج", "Exit")}</button></form>
        </span>
      </div>
      <Walkthrough path={path} />
      {need && (
        <div className="rv-xneed" onClick={(e) => { if (e.target === e.currentTarget) setNeed(false); }}>
          <div className="card" role="dialog" aria-modal="true" aria-labelledby="rv-xneed-t">
            <h2 id="rv-xneed-t">{t("أنشئ حسابًا مجانيًا لتنفيذ هذا", "Create a free account to do this")}</h2>
            <p>{owner
              ? t("بحسابك المجاني تُحفظ عيّناتك، وتطلب التحقق المخبري، وتصلك عروض الشركات. واسم محطتك يبقى مخفيًا حتى توقيع اتفاقية السرية", "With a free account your samples are saved, you can request lab verification and receive offers from companies. Your plant's name stays hidden until an NDA is signed")
              : t("بحسابك المجاني تبدي اهتمامك بالفرص، وتوقّع اتفاقيات السرية، وتتابع كل فرصة حتى الصفقة. وهوية المحطات تبقى مخفية حتى توقيع الطرفين", "With a free account you can express interest, sign NDAs and follow each opportunity through to a deal. Plants stay anonymous until both sides sign")}</p>
            <div className="row">
              <a ref={first} className="btn p" href={`/signup?role=${role}&next=${next}`}>{t("أنشئ حسابًا مجانيًا", "Create a free account")}</a>
              <a className="btn s" href={`/signup?mode=login&next=${next}`}>{t("لديّ حساب، تسجيل الدخول", "I have an account, sign in")}</a>
              <button type="button" className="t" onClick={() => setNeed(false)}>{t("أكمل الاستكشاف", "Keep exploring")}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
