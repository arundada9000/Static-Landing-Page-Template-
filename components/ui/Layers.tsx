"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "../art/Icon";
import { asking, chits, dropChit, menu, prefs, type Ask, type Chit } from "@/lib/state";
import { useReady } from "@/lib/store";
import { feel } from "@/lib/feel";
import { useTrap } from "./Sheet";

/* Notices are slips from a bill printer. Flick one up to lose it. */
function Slip({ c }: { c: Chit }) {
  const [out, setOut] = useState(false); const t = useRef<ReturnType<typeof setTimeout>>(undefined), y0 = useRef(0), el = useRef<HTMLDivElement>(null);
  const go = () => { setOut(true); setTimeout(() => dropChit(c.id), 220); };
  const wait = () => { t.current = setTimeout(go, c.ms); };
  useEffect(() => { wait(); return () => clearTimeout(t.current); }); // restarts if anything about the slip changes
  return (
    <div ref={el} role={c.tone === "bad" ? "alert" : "status"} className="pointer-events-auto w-[min(25rem,calc(100vw-1.5rem))] touch-none" style={{ animation: "feed .5s steps(9) both", opacity: out ? 0 : 1, translate: out ? "0 -40px" : "0 0", transition: "opacity .2s, translate .2s" }}
      onPointerEnter={() => clearTimeout(t.current)} onPointerLeave={wait} onPointerDown={(e) => { y0.current = e.clientY; }} onPointerUp={(e) => { if (e.clientY - y0.current < -20) go(); }}>
      <div className="bill flex items-center gap-3 pt-3! pb-5!" style={{ filter: "drop-shadow(0 6px 10px rgb(0 0 0 / .3))", borderTop: `4px solid ${c.tone === "bad" ? "#b52717" : "#0f7a41"}` }}>
        <div className="min-w-0 flex-1"><b className="block leading-snug">{c.text}</b>{c.note && <span className="block text-[.8rem] text-[#4d4d48]">{c.note}</span>}</div>
        {c.action && <button className="min-h-11 shrink-0 rounded-md bg-[#1b1b1b] px-3 font-bold text-[#ffc32b]" onClick={() => { c.action!.run(); go(); }}>{c.action.label}</button>}
      </div>
    </div>
  );
}
function Alert({ a }: { a: Ask }) {
  const ref = useRef<HTMLDivElement>(null); useTrap(ref, () => a.done(false));
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-[rgb(6_16_18/.5)] p-6">
      <div ref={ref} role="alertdialog" aria-modal="true" aria-label={a.title} tabIndex={-1} className="a-pop w-full max-w-[19rem] overflow-hidden rounded-[18px] bg-paper text-center shadow-2xl outline-none!">
        <div className="px-5 pt-5 pb-4"><p className="text-[1.12rem] leading-snug font-bold">{a.title}</p>{a.body && <p className="mt-1 text-[.97rem] leading-snug text-soft">{a.body}</p>}</div>
        <div className="grid auto-cols-fr grid-flow-col border-t border-line">
          {a.no && <button className="min-h-12 border-r border-line px-2 text-link active:bg-sunk" onClick={() => { feel("tick"); a.done(false); }}>{a.no}</button>}
          <button data-autofocus className={`min-h-12 px-2 font-bold active:bg-sunk ${a.danger ? "text-sindoor" : "text-link"}`} onClick={() => { feel("tick"); a.done(true); }}>{a.yes}</button>
        </div>
      </div>
    </div>
  );
}
function Menu() {
  const m = menu.use()!; const ref = useRef<HTMLDivElement>(null);
  useTrap(ref, () => menu.set(null));
  useLayoutEffect(() => {
    const el = ref.current!, r = el.getBoundingClientRect(), x = Math.max(10, Math.min(m.x, innerWidth - r.width - 10)), y = Math.max(10, Math.min(m.y, innerHeight - r.height - 10));
    el.style.left = `${x}px`; el.style.top = `${y}px`; el.style.transformOrigin = `${m.x - x}px ${m.y - y}px`;
  }, [m]);
  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault();
    const b = [...ref.current!.querySelectorAll("button")], i = b.indexOf(document.activeElement as HTMLButtonElement); b[(i + d + b.length) % b.length].focus();
  };
  return (
    <div className="fixed inset-0 z-[85] bg-[rgb(6_16_18/.28)] backdrop-blur-[3px]" onClick={() => menu.set(null)} onContextMenu={(e) => { e.preventDefault(); menu.set(null); }}>
      <div ref={ref} role="menu" tabIndex={-1} onKeyDown={key} aria-label={m.title ?? "Menu"} className="a-pop fixed w-64 overflow-hidden rounded-[14px] bg-paper shadow-2xl outline-none!">
        {m.title && <p className="truncate border-b border-line bg-sunk px-4 py-2 text-[.92rem] font-semibold text-soft">{m.title}</p>}
        {m.items.map((i) => <button key={i.label} role="menuitem" className={`ios-row min-h-11! justify-between ${i.danger ? "text-sindoor" : ""}`} onClick={(e) => { e.stopPropagation(); menu.set(null); feel("tick"); setTimeout(i.run, 0); }}>{i.label}<Icon name={i.icon} size={19} /></button>)}
      </div>
    </div>
  );
}
/** The pointer is a price tag. Hover something with data-say and it reads it out. */
function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!, root = document.documentElement; let raf = 0, x = 0, y = 0, target: Element | null = null;
    const paint = () => {
      raf = 0; el.style.transform = `translate3d(${x - 3}px,${y - 3}px,0)`;
      const hit = target?.closest?.("a,button,label,summary,[role=button],[role=slider]"), say = target?.closest?.<HTMLElement>("[data-say]")?.dataset.say;
      el.dataset.on = target?.closest?.("input,textarea") ? "text" : hit ? "yes" : "no"; el.dataset.say = say ? "on" : "off"; if (say) el.lastElementChild!.textContent = say;
    };
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") { root.classList.remove("ptr"); return; } root.classList.add("ptr"); x = e.clientX; y = e.clientY; target = e.target as Element; raf ||= requestAnimationFrame(paint); };
    const dn = () => { el.dataset.down = "yes"; }, up = () => { el.dataset.down = "no"; }, out = () => root.classList.remove("ptr");
    addEventListener("pointermove", move, { passive: true }); addEventListener("pointerdown", dn); addEventListener("pointerup", up); root.addEventListener("pointerleave", out);
    return () => { removeEventListener("pointermove", move); removeEventListener("pointerdown", dn); removeEventListener("pointerup", up); root.removeEventListener("pointerleave", out); cancelAnimationFrame(raf); };
  }, []);
  return <div id="cursor" ref={ref} aria-hidden="true"><svg width="34" height="34" viewBox="0 0 34 34"><path d="M3 3h13l15 15a3 3 0 0 1 0 4l-9 9a3 3 0 0 1-4 0L3 16z" fill="#ffc32b" stroke="#20160f" strokeWidth="2.500" strokeLinejoin="round" /><circle cx="10" cy="10" r="2.600" fill="#fff" stroke="#20160f" strokeWidth="2" /></svg><b /></div>;
}
export default function Layers() {
  const list = chits.use(), a = asking.use(), m = menu.use(), ready = useReady(), p = prefs.use();
  if (!ready) return null;
  return createPortal(<>
    <div className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top)+.5rem)] z-[95] grid justify-items-center gap-2">{list.map((c) => <Slip key={c.id} c={c} />)}</div>
    {m && <Menu />}{a && <Alert a={a} />}{p.cursor && <Cursor />}
  </>, document.body);
}
