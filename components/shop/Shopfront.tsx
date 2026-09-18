"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Act from "./Act"; import Photo from "./Photo"; import Sahuji, { type Face } from "../art/Sahuji"; import { Bulb, JholaArt, Marigolds, Scale } from "../art/Things"; import Icon from "../art/Icon";
import { feel } from "@/lib/feel"; import { jhola, open, prefs } from "@/lib/state"; import { rs } from "@/lib/format"; import type { Item } from "@/lib/types";

/** The front of the shop. The shutter is real: pull the handle and it rolls. */
export default function Shopfront({ goods }: { goods: Item[] }) {
  const box = useRef<HTMLDivElement>(null), sh = useRef<HTMLDivElement>(null), v = useRef(0), g = useRef<{ y: number; from: number; slat: number; moved: boolean } | null>(null), n = jhola.use().length;
  const [shut, setShut] = useState(false), [face, setFace] = useState<Face>("calm"), [say, setSay] = useState("What are you after today?");
  const put = (x: number, anim = false) => { v.current = Math.max(0, Math.min(1, x)); const e = sh.current!; e.style.transition = anim ? "transform .8s cubic-bezier(.3,1.1,.4,1)" : "none"; e.style.transform = `translateY(${(v.current - 1) * 100}%)`; };
  const settle = (closed: boolean) => {
    put(closed ? 1 : 0, true); feel("shutter"); setShut(closed);
    setFace(closed ? "asleep" : "happy"); setSay(closed ? "" : "And we are open again. What will it be?");
  };
  useEffect(() => { if (prefs.get().toured) return; const t = setTimeout(() => { if (!prefs.get().toured && location.pathname === "/") open("tour"); }, 2600); return () => clearTimeout(t); }, []);
  const move = (e: React.PointerEvent) => {
    const d = g.current; if (!d) return; const h = box.current!.offsetHeight, x = d.from + (e.clientY - d.y) / h; if (Math.abs(e.clientY - d.y) > 5) d.moved = true;
    put(x); const s = Math.round(v.current * 16); if (s !== d.slat) { d.slat = s; feel("tick"); }
  };
  const up = () => { const d = g.current; g.current = null; if (!d) return; if (!d.moved) settle(v.current < 0.5); else settle(d.from < 0.5 ? v.current > 0.35 : v.current > 0.65); };
  const rows = [goods.slice(0, 6), goods.slice(6, 12)];
  return (
    <section className="relative" aria-label="Shop front" data-live data-scroll>
      {/* Signboard */}
      <div className="relative overflow-hidden border-y-[5px] border-[#20160f] bg-paint-d text-center text-white">
        <div className="front-sign wrap relative py-7 md:py-9">
          <h1 className="sign text-[clamp(2.5rem,8.2vw,5.8rem)] leading-[1.02]">Your corner shop,<br />minus the walk</h1>
          <p className="mx-auto mt-3 max-w-xl text-[1.12rem] leading-snug md:text-[1.25rem]">Take things off the shelf, argue about the price, and send your bill on WhatsApp. A person answers.</p>
        </div>
      </div>
      <Marigolds n={90} className="absolute z-[4] -mt-1 block h-10 w-full md:h-12" />
      {/* Inside */}
      <div ref={box} className="relative overflow-hidden border-b-[12px] border-[#7a4a22]" style={{ background: "linear-gradient(#123a3d, #0b2628)" }}>
        {[7, 23, 44, 61, 78, 92].map((x, i) => <i key={x} className="petal loop z-[3]" style={{ left: `${x}%`, background: ["#f59a0c", "#ffc32b", "#d9660a"][i % 3], animationDelay: `${i * -1.7}s`, animationDuration: `${8 + (i % 3) * 2}s` }} />)}
        <div className="front-inside wrap relative grid gap-x-8 pt-14 md:grid-cols-[1fr_290px] lg:grid-cols-[1fr_340px]">
          <Bulb className="live-hang absolute top-0 left-[8%] h-20 drop-shadow-[0_0_26px_#ffd66e]" /><Bulb className="live-hang absolute top-0 right-[42%] hidden h-24 drop-shadow-[0_0_26px_#ffd66e] [animation-delay:-2s] md:block" />
          <div className="relative space-y-4 pb-5 md:pb-8" inert={shut}>
            {rows.map((r, k) => <div key={k}><div className="grid grid-cols-3 gap-2.5 md:grid-cols-6 md:gap-3">{r.map((p, i) => <Link key={p.id} href={`/shop/${p.id}`} data-say={p.name} data-stage aria-label={`${p.name}, ${rs(p.price)}`} onPointerEnter={() => { if (!shut) { setFace("amused"); setSay(`${p.name}. ${rs(p.price)}, and worth it.`); } }} className={`group relative block aspect-[4/5] self-end overflow-hidden rounded-t-lg md:aspect-[3/4] ${i > 2 ? "max-md:hidden" : ""}`}><Photo src={p.img} alt="" fill sizes="(min-width:768px) 120px, 33vw" priority={k === 0 && i < 3} /><Act id={p.id} category={p.category} /><span data-sway="1" className="ptag absolute z-[2] bottom-1.5 left-1 origin-left text-[.86rem] leading-tight">{rs(p.price)}</span></Link>)}</div><div className="rack" /></div>)}
          </div>
          <div className="relative flex flex-col justify-end self-end" inert={shut}>
            <div key={say} className="a-pop relative mx-2 mb-2 origin-bottom rounded-2xl bg-white p-3.5 text-center text-[1.1rem] leading-snug font-semibold text-[#0f2529]" aria-live="polite">{say}<i className="absolute -bottom-2 left-1/2 size-5 -translate-x-1/2 rotate-45 bg-white" /></div>
            <div className="flex items-end justify-center"><Sahuji face={face} say={say} className="live-breathe h-40 md:h-56" /><button onClick={() => open("jhola")} aria-label="Open your jhola" data-say="Your jhola" className="-ml-3 transition-transform hover:-rotate-3 active:scale-90"><JholaArt fill={n} className="h-20 md:h-28" /></button><Scale tilt={-4} className="-ml-2 hidden h-20 lg:block" /></div>
          </div>
        </div>
        {/* Shutter */}
        <div ref={sh} className="slats-big absolute inset-0 z-[5]" style={{ transform: "translateY(-100%)" }} aria-hidden={!shut}><div className="grid h-full place-content-center justify-items-center gap-2 text-center text-white"><p className="sign text-[clamp(2.4rem,7vw,4.5rem)]">Back in 5 minutes</p><p className="text-[1.15rem]">Lift it yourself, nobody minds.</p></div></div>
        <button className="absolute inset-x-0 top-0 z-[6] mx-auto grid h-12 w-36 cursor-grab touch-none place-items-center active:cursor-grabbing" style={{ top: shut ? "auto" : 0, bottom: shut ? 8 : "auto" }} aria-pressed={shut} aria-label={shut ? "Lift the shutter" : "Pull the shutter down"} data-say={shut ? "Lift" : "Pull me"}
          onPointerDown={(e) => { g.current = { y: e.clientY, from: v.current, slat: 0, moved: false }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); settle(!shut); } }}>
          <span className="mt-3 block h-4 w-24 rounded-b-lg border-2 border-[#20160f] bg-[linear-gradient(#dfe7e8,#8fa1a4)] shadow-md" /></button>
      </div>
      {/* Counter */}
      <div className="border-b-4 border-[#4d2c10] bg-[#8f5a2b]"><div className="wrap flex flex-col gap-3 py-4 md:flex-row md:items-center">
        <button onClick={() => { feel("open"); open("search"); }} className="flex min-h-13 flex-1 items-center gap-3 rounded-[10px] border-2 border-[#20160f] bg-white px-4 text-left text-[1.08rem] text-[#48605f]"><Icon name="search" className="text-[#0f2529]" /><span className="flex-1 truncate">Try &ldquo;gift under 5000&rdquo;</span><kbd className="hidden border-[#bccfcb]! bg-[#eef4f3]! text-[#0f2529] md:block">/</kbd></button>
        <div className="flex gap-3"><Link href="/shop" className="btn btn-tag min-h-13! flex-1">See the shelves</Link><Link href="/haggle" className="btn btn-red min-h-13! flex-1"><Icon name="haggle" />Haggle</Link></div>
      </div></div>
    </section>
  );
}
