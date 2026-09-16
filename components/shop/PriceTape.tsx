"use client";
import { useRef } from "react"; import { feel } from "@/lib/feel"; import { rs } from "@/lib/format"; import { sayable } from "@/lib/haggle";
export const TOP = 150000, LOW = 1000;
const toPc = (n: number) => (n <= LOW ? 0 : (Math.log(n / LOW) / Math.log(TOP / LOW)) * 100), toRs = (pc: number) => (pc <= 0 ? 0 : pc >= 100 ? TOP : sayable(LOW * Math.pow(TOP / LOW, pc / 100)));
/** The price filter is a tape measure held between two hooks. The scale is stretched so cheap things are not squashed together. */
export default function PriceTape({ min, max, set }: { min: number; max: number; set: (a: number, b: number) => void }) {
  const box = useRef<HTMLDivElement>(null), who = useRef<0 | 1>(0), last = useRef(0), a = toPc(min), b = toPc(max);
  const go = (w: 0 | 1, pc: number) => { const n = toRs(Math.max(0, Math.min(100, pc))); if (w === 0) set(Math.min(n, max), max); else set(min, Math.max(n, min, LOW)); const k = Math.round(pc / 4); if (k !== last.current) { last.current = k; feel("tick"); } };
  const at = (x: number) => { const r = box.current!.getBoundingClientRect(); return ((x - r.left) / r.width) * 100; };
  const hook = (w: 0 | 1, pc: number, v: number, label: string) => <div className="tape-hook" style={{ left: `${pc}%`, zIndex: w === 0 && a > 50 ? 2 : 1 }} role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={TOP} aria-valuenow={v} aria-valuetext={rs(v)} onKeyDown={(e) => { const d = { ArrowRight: 2, ArrowUp: 2, ArrowLeft: -2, ArrowDown: -2, PageUp: 12, PageDown: -12 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); let q = pc + d; while (toRs(q) === v && q > 0 && q < 100) q += Math.sign(d); go(w, q); } }} />;
  return <div><p className="mb-1 flex items-baseline justify-between"><span className="font-semibold">Price</span><span className="font-bold tabular-nums">{min > 0 || max < TOP ? `${rs(min)} to ${max >= TOP ? "any" : rs(max)}` : "Any"}</span></p>
    <div ref={box} className="tape mx-5" data-nodrag onPointerDown={(e) => { const pc = at(e.clientX); who.current = Math.abs(pc - a) < Math.abs(pc - b) || (a === b && pc < a) ? 0 : 1; e.currentTarget.setPointerCapture(e.pointerId); go(who.current, pc); }} onPointerMove={(e) => { if (e.buttons) go(who.current, at(e.clientX)); }}><div className="tape-rule"><i style={{ left: `${a}%`, right: `${100 - b}%` }} /></div>{hook(0, a, min, "Lowest price")}{hook(1, b, max, "Highest price")}</div></div>;
}
