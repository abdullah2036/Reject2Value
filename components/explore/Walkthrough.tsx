'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '@/components/ui/lang';
import { WALK } from './state';
import { stepsFor, walkKey, type Step } from './steps';

const SEEN = 'rv-walk';
const PAD = 8;
const GAP = 14;
const EDGE = 16;
const PHONE = 640;

const css = `.rv-walk{position:fixed;inset:0;z-index:80;font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif}
.rv-walk .hole{position:fixed;border-radius:14px;box-shadow:0 0 0 2px #7ADBE7,0 0 26px rgba(122,219,231,.45),0 0 0 200vmax rgba(4,11,48,.62);transition:top .3s ease,left .3s ease,width .3s ease,height .3s ease;pointer-events:none}
.rv-walk .card{position:fixed;box-sizing:border-box;padding:20px;border-radius:18px;background:#fff;color:#0C1975;box-shadow:0 24px 60px rgba(4,11,48,.45);display:flex;flex-direction:column;gap:8px;transition:top .3s ease,left .3s ease}
.rv-walk .k{font-size:13.5px;font-weight:700;color:#1766CE}
.rv-walk h2{margin:0;font-family:'Alexandria',sans-serif;font-weight:700;font-size:19px;line-height:1.45}
.rv-walk p{margin:0;font-size:15.5px;line-height:1.85;color:#3D4F7A}
.rv-walk .row{display:flex;align-items:center;gap:8px;margin-top:8px}
.rv-walk .sp{flex:1 1 auto}
.rv-walk .b{box-sizing:border-box;height:42px;padding:0 18px;border-radius:12px;font:700 15px 'IBM Plex Sans Arabic',sans-serif;cursor:pointer}
.rv-walk .n{background:#1971E5;color:#fff;border:0}.rv-walk .n:hover{filter:brightness(1.06)}
.rv-walk .bk{background:#fff;color:#0C1975;border:1.5px solid #C9D6EE}.rv-walk .bk:hover{background:#F3F7FD}
.rv-walk .x{background:transparent;border:0;color:#5B6B8F;font:600 14.5px 'IBM Plex Sans Arabic',sans-serif;cursor:pointer;padding:6px 4px;text-decoration:underline;text-underline-offset:3px}
.rv-walk button:focus-visible{outline:2px solid #E8B04B;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.rv-walk .hole,.rv-walk .card{transition:none}}`;

const find = (s: Step) => document.querySelector<HTMLElement>(`[data-tour="${s.target}"]`);
const shown = (s: Step) => { const r = find(s)?.getBoundingClientRect(); return !!r && r.width > 0 && r.height > 0; };

/** Highlighted step-by-step tour of the current screen while exploring: starts once per screen, and again from "Tour". */
export function Walkthrough({ path }: { path: string }) {
  const { t, dir } = useLang();
  const [steps, setSteps] = useState<Step[]>([]);
  const [i, setI] = useState(-1);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [cardH, setCardH] = useState(230);
  const card = useRef<HTMLDivElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);

  const start = useCallback(() => {
    const list = stepsFor(path).filter(shown);
    if (!list.length) return;
    setSteps(list);
    setRect(null);
    setI(0);
  }, [path]);
  const close = useCallback(() => setI(-1), []);

  // first visit to each screen starts the tour once
  useEffect(() => {
    setI(-1);
    const key = walkKey(path);
    let seen: string[] = [];
    try { seen = JSON.parse(localStorage.getItem(SEEN) || '[]'); } catch {}
    if (!stepsFor(path).length || seen.includes(key)) return;
    const id = window.setTimeout(() => {
      start();
      try { localStorage.setItem(SEEN, JSON.stringify([...seen, key])); } catch {}
    }, 900);
    return () => window.clearTimeout(id);
  }, [path, start]);

  useEffect(() => {
    window.addEventListener(WALK, start);
    return () => window.removeEventListener(WALK, start);
  }, [start]);

  const step = i >= 0 ? steps[i] : null;

  // bring the highlighted part into view and follow it while the page scrolls or resizes
  useEffect(() => {
    if (!step) return;
    const el = find(step);
    if (!el) { setI((n) => (n + 1 < steps.length ? n + 1 : -1)); return; }
    const vh = window.innerHeight;
    const phone = window.innerWidth < PHONE;
    const r0 = el.getBoundingClientRect();
    const offset = !phone && r0.height < vh * 0.55 ? (vh - r0.height) / 2 - 40 : 90;
    let reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch {}
    window.scrollTo({ top: Math.max(0, window.scrollY + r0.top - offset), behavior: reduce ? 'auto' : 'smooth' });
    let raf = 0;
    const measure = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setRect(el.getBoundingClientRect())); };
    measure();
    window.addEventListener('scroll', measure, true);
    window.addEventListener('resize', measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    nextBtn.current?.focus({ preventScroll: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', measure, true); window.removeEventListener('resize', measure); ro.disconnect(); };
  }, [step, steps.length]);

  useEffect(() => {
    if (!step) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [step, close]);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCardH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [step, rect === null]);

  if (!step || !rect) return null;

  const vw = window.innerWidth, vh = window.innerHeight;
  const hole = {
    top: Math.max(6, rect.top - PAD), left: Math.max(6, rect.left - PAD),
    bottom: Math.min(vh - 6, rect.bottom + PAD), right: Math.min(vw - 6, rect.right + PAD),
  };
  const W = Math.min(380, vw - EDGE * 2);
  let pos: React.CSSProperties;
  if (vw < PHONE) {
    pos = { left: EDGE, right: EDGE, bottom: `calc(${EDGE}px + env(safe-area-inset-bottom, 0px))` };
  } else {
    const clampX = (x: number) => Math.min(Math.max(x, EDGE), vw - W - EDGE);
    const clampY = (y: number) => Math.min(Math.max(y, EDGE), vh - cardH - EDGE);
    const alignX = clampX(dir === 'rtl' ? hole.right - W : hole.left);
    const before = dir === 'rtl' ? vw - hole.right : hole.left; // room on the reading-start side
    const after = dir === 'rtl' ? hole.left : vw - hole.right;
    if (vh - hole.bottom >= cardH + GAP + EDGE) pos = { top: hole.bottom + GAP, left: alignX };
    else if (hole.top >= cardH + GAP + EDGE) pos = { top: hole.top - GAP - cardH, left: alignX };
    else if (after >= W + GAP + EDGE) pos = { top: clampY(hole.top), left: dir === 'rtl' ? hole.left - GAP - W : hole.right + GAP };
    else if (before >= W + GAP + EDGE) pos = { top: clampY(hole.top), left: dir === 'rtl' ? hole.right + GAP : hole.left - GAP - W };
    else pos = { top: vh - cardH - EDGE, left: alignX };
  }

  const last = i === steps.length - 1;
  return (
    <div className="rv-walk" dir={dir}>
      <style href="rv-walk" precedence="medium">{css}</style>
      <div className="hole" aria-hidden="true" style={{ top: hole.top, left: hole.left, width: hole.right - hole.left, height: hole.bottom - hole.top }} />
      <div ref={card} className="card" role="dialog" aria-modal="true" aria-labelledby="rv-walk-t" aria-describedby="rv-walk-d" style={{ width: vw < PHONE ? undefined : W, ...pos }}>
        <span className="k">{t(`الجولة · ${i + 1} من ${steps.length}`, `Tour · ${i + 1} of ${steps.length}`)}</span>
        <h2 id="rv-walk-t">{t(step.title[0], step.title[1])}</h2>
        <p id="rv-walk-d">{t(step.body[0], step.body[1])}</p>
        <div className="row">
          <button ref={nextBtn} type="button" className="b n" onClick={() => (last ? close() : setI(i + 1))}>{last ? t("تم", "Done") : t("التالي", "Next")}</button>
          {i > 0 && <button type="button" className="b bk" onClick={() => setI(i - 1)}>{t("السابق", "Back")}</button>}
          <span className="sp" />
          {!last && <button type="button" className="x" onClick={close}>{t("تخطّ الجولة", "Skip the tour")}</button>}
        </div>
      </div>
    </div>
  );
}
