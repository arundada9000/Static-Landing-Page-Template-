"use client";
import { useEffect, useRef } from "react"; import { feel } from "@/lib/feel";
/** One column of an iPhone picker */
export default function Wheel({ label, items, at, set }: { label: string; items: string[]; at: number; set: (i: number) => void }) {
  const el = useRef<HTMLDivElement>(null), H = 40, last = useRef(at), t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => { const e = el.current!; if (Math.round(e.scrollTop / H) !== at) e.scrollTop = at * H; }, [at, items.length]);
  return <div className="relative h-[200px] flex-1"><div className="pointer-events-none absolute inset-x-0 top-20 h-10 rounded-lg bg-tag/40" /><div ref={el} data-nodrag role="spinbutton" tabIndex={0} aria-label={label} aria-valuenow={at} aria-valuemin={0} aria-valuemax={items.length - 1} aria-valuetext={items[at]} className="no-bar h-full snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-lg" style={{ maskImage: "linear-gradient(transparent, #000 38% 62%, transparent)" }}
    onScroll={(e) => { const i = Math.max(0, Math.min(items.length - 1, Math.round(e.currentTarget.scrollTop / H))); if (i !== last.current) { last.current = i; feel("tick"); } clearTimeout(t.current); t.current = setTimeout(() => { if (last.current !== at) set(last.current); }, 90); }}
    onKeyDown={(e) => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); set(Math.max(0, Math.min(items.length - 1, at + d))); } }}><div style={{ height: 80 }} />{items.map((x, i) => <div key={x + i} onClick={() => set(i)} className={`grid h-10 snap-center place-items-center text-[1.15rem] ${i === at ? "font-bold" : "text-soft"}`}>{x}</div>)}<div style={{ height: 80 }} /></div></div>;
}
