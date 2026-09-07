"use client";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "../art/Icon";
import { feel } from "@/lib/feel";

const FOCUS = 'a[href],button:not([disabled]),input:not([disabled]),textarea,select,[tabindex]:not([tabindex="-1"])';
let depth = 0;
/** Keeps focus inside, makes the page behind inert, and gives focus back afterwards */
export function useTrap(ref: React.RefObject<HTMLElement | null>, onClose: () => void) {
  const cb = useRef(onClose); useEffect(() => { cb.current = onClose; });
  useEffect(() => {
    const el = ref.current!, before = document.activeElement as HTMLElement | null, app = document.getElementById("app");
    if (depth++ === 0) { app?.setAttribute("inert", ""); const w = innerWidth - document.documentElement.clientWidth; document.body.style.overflow = "hidden"; if (w > 0) document.body.style.paddingRight = `${w}px`; }
    (el.querySelector<HTMLElement>("[data-autofocus]") ?? el).focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); cb.current(); }
      if (e.key !== "Tab") return;
      const f = [...el.querySelectorAll<HTMLElement>(FOCUS)].filter((x) => x.offsetParent !== null); if (!f.length) return e.preventDefault();
      const first = f[0], last = f[f.length - 1], a = document.activeElement;
      if (e.shiftKey && (a === first || a === el)) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    };
    el.addEventListener("keydown", key);
    return () => { el.removeEventListener("keydown", key); if (--depth === 0) { app?.removeAttribute("inert"); document.body.style.overflow = ""; document.body.style.paddingRight = ""; } before?.focus?.({ preventScroll: true }); };
  }, [ref]);
}

/** An iPhone sheet: drag it down, flick it, press Escape or tap outside to close. */
export default function Sheet({ title, onClose, children, wide, foot, bare }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean; foot?: React.ReactNode; bare?: boolean }) {
  const box = useRef<HTMLDivElement>(null), scrim = useRef<HTMLDivElement>(null), id = useId();
  const [state, setState] = useState<"shut" | "open">("shut"); const leaving = useRef(false);
  useEffect(() => { const r = requestAnimationFrame(() => requestAnimationFrame(() => setState("open"))); return () => cancelAnimationFrame(r); }, []);
  const leave = useCallback(() => {
    if (leaving.current) return; leaving.current = true; feel("shut"); setState("shut");
    const el = box.current; if (el) { el.dataset.drag = "off"; el.style.removeProperty("--y"); }
    setTimeout(onClose, document.documentElement.dataset.motion === "off" ? 0 : 300);
  }, [onClose]);
  useTrap(box, leave);

  const drag = useRef<{ y: number; t: number; dy: number; on: boolean } | null>(null);
  const down = (e: React.PointerEvent) => {
    if (innerWidth >= 768 || e.button) return;
    const t = e.target as HTMLElement; if (t.closest("input,textarea,.tape,[data-nodrag]")) return;
    const sc = t.closest<HTMLElement>(".sheet-body"); if (sc && sc.scrollTop > 0) return;
    drag.current = { y: e.clientY, t: performance.now(), dy: 0, on: false };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return; d.dy = e.clientY - d.y;
    if (!d.on) { if (d.dy > 8) { d.on = true; box.current!.dataset.drag = "on"; box.current!.setPointerCapture(e.pointerId); } else if (d.dy < -8) { drag.current = null; } return; }
    box.current!.style.setProperty("--y", `${d.dy > 0 ? d.dy : d.dy / 6}px`); scrim.current!.style.setProperty("--o", String(Math.max(0, 1 - d.dy / 600)));
  };
  const up = () => {
    const d = drag.current, el = box.current!; drag.current = null; if (!d?.on) return;
    el.dataset.drag = "off"; scrim.current!.style.removeProperty("--o");
    if (d.dy > el.offsetHeight * 0.33 || (d.dy > 40 && d.dy / (performance.now() - d.t) > 0.55)) leave(); else el.style.setProperty("--y", "0px");
  };
  return createPortal(
    <>
      <div ref={scrim} className="scrim" data-state={state} onClick={leave} />
      <div ref={box} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} className="sheet outline-none!" data-state={state} data-wide={wide ? "on" : undefined} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className="mx-auto mt-2 h-[5px] w-10 shrink-0 rounded-full bg-[var(--steel)] md:hidden" />
        <div className={`flex shrink-0 items-center gap-2 py-2 pr-3 pl-5 ${bare ? "md:pt-3" : "md:pt-4"}`}>
          <h2 id={id} className="flex-1 text-[1.45rem]">{title}</h2>
          <button className="icon-btn rounded-full! bg-line/60" onClick={leave} aria-label="Close"><Icon name="close" size={18} /></button>
        </div>
        <div className="sheet-body">{children}</div>
        {foot && <div className="shrink-0 border-t border-line bg-paper px-5 pt-3 pb-[calc(1.1rem+env(safe-area-inset-bottom))] md:rounded-b-[24px]">{foot}</div>}
      </div>
    </>, document.body);
}
