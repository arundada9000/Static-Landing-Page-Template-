"use client";
import { useRef } from "react";
import Icon from "../art/Icon";
import { feel } from "@/lib/feel";

export function Switch({ on, set, label, note, icon }: { on: boolean; set: (v: boolean) => void; label: string; note?: string; icon?: string }) {
  return (
    <button className="ios-row" role="switch" aria-checked={on} onClick={() => { set(!on); feel("tick"); }}>
      {icon && <Icon name={icon} className="shrink-0 text-link" />}
      <span className="flex-1"><b className="block font-semibold">{label}</b>{note && <small className="block text-[.9rem] leading-snug text-soft">{note}</small>}</span>
      <span className="switch" />
    </button>
  );
}
/** Radio group with arrow keys, drawn as chips or as an iOS segmented control */
export function Pick<T extends string>({ label, value, set, options, seg, hide }: { label: string; value: T; set: (v: T) => void; options: { value: T; label: React.ReactNode; name?: string }[]; seg?: boolean; hide?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const key = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return;
    e.preventDefault(); e.stopPropagation();
    const i = (options.findIndex((o) => o.value === value) + step + options.length) % options.length;
    set(options[i].value); feel("tick"); (box.current!.querySelectorAll("button")[i] as HTMLElement).focus();
  };
  return (
    <div>
      {!hide && <p className="mb-1.5 font-semibold">{label}</p>}
      <div ref={box} role="radiogroup" aria-label={label} className={seg ? "seg" : "flex flex-wrap gap-2"} onKeyDown={key}>
        {options.map((o) => <button type="button" key={o.value} role="radio" aria-checked={o.value === value} aria-label={o.name} tabIndex={o.value === value || (!options.some((x) => x.value === value) && o === options[0]) ? 0 : -1} className={seg ? "" : "chip"} onClick={() => { set(o.value); feel("tick"); }}>{o.label}</button>)}
      </div>
    </div>
  );
}
export function Stepper({ value, set, max = 99, label = "Quantity" }: { value: number; set: (n: number) => void; max?: number; label?: string }) {
  const hold = useRef<ReturnType<typeof setTimeout>>(undefined), now = useRef(value), held = useRef(false);
  const go = (d: number) => { const n = Math.max(1, Math.min(max, now.current + d)); if (n === now.current) { feel("no"); return; } now.current = n; feel("tick"); set(n); };
  const start = (d: number) => { now.current = value; held.current = false; const again = (ms: number) => { hold.current = setTimeout(() => { held.current = true; go(d); again(Math.max(50, ms * 0.85)); }, ms); }; again(420); };
  const stop = () => clearTimeout(hold.current);
  const b = (d: number, icon: string, name: string) => (
    <button type="button" className="icon-btn" aria-label={name} disabled={d < 0 ? value <= 1 : value >= max} onPointerDown={() => start(d)} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onClick={() => { if (held.current) { held.current = false; return; } now.current = value; go(d); }} onContextMenu={(e) => e.preventDefault()}><Icon name={icon} size={18} /></button>
  );
  return <div role="group" aria-label={label} className="inline-flex items-center rounded-[10px] border-[1.5px] border-line bg-paper select-none">{b(-1, "minus", "One less")}<output key={value} className="a-pop min-w-8 text-center font-bold tabular-nums" aria-live="polite">{value}</output>{b(1, "plus", "One more")}</div>;
}
export function Range({ label, min, max, value, set, format }: { label: string; min: number; max: number; value: number; set: (n: number) => void; format: (n: number) => string }) {
  const box = useRef<HTMLDivElement>(null), step = Math.max(1, Math.round((max - min) / 60)), last = useRef(value);
  const to = (n: number) => { const v = Math.max(min, Math.min(max, Math.round(n))); if (Math.abs(v - last.current) >= step) { last.current = v; feel("tick"); } set(v); };
  const at = (x: number) => { const r = box.current!.getBoundingClientRect(); to(min + ((x - r.left) / r.width) * (max - min)); };
  const pc = ((value - min) / (max - min || 1)) * 100;
  return (
    <div ref={box} className="tape mx-5" data-nodrag onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); at(e.clientX); }} onPointerMove={(e) => { if (e.buttons) at(e.clientX); }}>
      <div className="tape-rule"><i style={{ left: 0, width: `${pc}%` }} /></div>
      <div className="tape-hook" style={{ left: `${pc}%` }} role="slider" tabIndex={0} aria-label={label} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-valuetext={format(value)}
        onKeyDown={(e) => { const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: step * 6, PageDown: -step * 6 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); to(value + d); } else if (e.key === "Home") to(min); else if (e.key === "End") to(max); }} />
    </div>
  );
}
