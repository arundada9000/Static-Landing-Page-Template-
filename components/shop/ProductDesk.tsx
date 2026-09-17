"use client";
import { useRouter } from "next/navigation"; import { useCallback, useEffect, useRef, useState, ViewTransition } from "react"; import { createPortal } from "react-dom";
import Photo from "./Photo"; import Options from "./Options"; import Act from "./Act"; import Icon from "../art/Icon"; import Roll from "../ui/Roll"; import { Stepper } from "../ui/bits"; import { useTrap } from "../ui/Sheet";
import { aside, deals, markSeen, menu, open, prefs, sheet } from "@/lib/state"; import { firstChoices } from "@/lib/order"; import { askAbout, keepAside, putIn, share, weigh } from "@/lib/actions"; import { feel } from "@/lib/feel"; import { rs } from "@/lib/format"; import { siteConfig } from "@/config/site"; import type { Item } from "@/lib/types"; import { useReady } from "@/lib/store";

function Zoom({ src, alt, close }: { src: string; alt: string; close: () => void }) {
  const ref = useRef<HTMLDivElement>(null), [big, setBig] = useState(false), [o, setO] = useState("50% 50%"); useTrap(ref, close);
  return createPortal(<div ref={ref} role="dialog" aria-modal="true" aria-label={`${alt}, large photo`} tabIndex={-1} className="fixed inset-0 z-[80] overflow-hidden bg-[#0b1a1c] outline-none!"><div className="absolute inset-0 transition-transform duration-300" style={{ transform: big ? "scale(2.4)" : "none", transformOrigin: o }} onPointerMove={(e) => { if (big) setO(`${(e.clientX / innerWidth) * 100}% ${(e.clientY / innerHeight) * 100}%`); }} onClick={(e) => { setO(`${(e.clientX / innerWidth) * 100}% ${(e.clientY / innerHeight) * 100}%`); setBig(!big); feel("tick"); }} data-say={big ? "Step back" : "Lean in"}><Photo src={src} alt={alt} fill sizes="100vw" quality={80} className="object-contain!" /></div><button className="icon-btn absolute top-[calc(env(safe-area-inset-top)+.75rem)] right-3 rounded-full! bg-black/60 text-white" onClick={close} aria-label="Close photo"><Icon name="close" /></button></div>, document.body);
}
export default function ProductDesk({ p, images, children }: { p: Item; images: string[]; children: React.ReactNode }) {
  const router = useRouter(), ready = useReady(), [o, setO] = useState(() => firstChoices(p)), [n, setN] = useState(1), [at, setAt] = useState(0), [zoom, setZoom] = useState(false), kept = aside.use().includes(p.id), deal = deals.use()[p.id], [now] = useState(() => Date.now());
  const price = ready && deal && deal.until > now ? deal.price : p.price, pic = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null), d = useRef<{ x: number; y: number; dx: number; on: boolean } | null>(null), tap = useRef({ t: 0, timer: undefined as ReturnType<typeof setTimeout> | undefined }), [heart, setHeart] = useState(0);
  const turn = useCallback((i: number) => { const k = (i + images.length) % images.length; setAt(k); feel("tick"); }, [images.length]);
  const add = useCallback(() => putIn(p, o, n, pic.current, p.img), [p, o, n]);
  useEffect(() => { markSeen(p.id); }, [p.id]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest("input,textarea,[role=radiogroup]") || !prefs.get().keys || sheet.get() || menu.get()) return;
      const f: Record<string, () => void> = { a: add, w: () => keepAside(p), m: () => { if (siteConfig.maxHaggle > 0) open("haggle", p.id); }, c: () => weigh(p, (h) => router.push(h)), ArrowRight: () => turn(at + 1), ArrowLeft: () => turn(at - 1) }; f[e.key]?.();
    }; addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [add, at, p, router, turn]);
  const up = () => {
    const v = d.current; d.current = null; track.current!.style.transition = ""; track.current!.style.transform = "";
    if (v?.on) { if (Math.abs(v.dx) > 45) turn(at + (v.dx < 0 ? 1 : -1)); return; }
    if (!v) return; const t = Date.now(); if (t - tap.current.t < 300) { clearTimeout(tap.current.timer); tap.current.t = 0; setHeart((h) => h + 1); if (!aside.get().includes(p.id)) keepAside(p); else feel("tag"); } else { tap.current.t = t; tap.current.timer = setTimeout(() => setZoom(true), 300); }
  };
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div className="lg:sticky lg:top-[calc(var(--header)+28px)] lg:self-start">
        <ViewTransition name={`thing-${p.id}`} share="thing" default="none"><div ref={pic} data-stage className="desk-pic relative aspect-square touch-pan-y overflow-hidden rounded-t-2xl bg-sunk select-none lg:aspect-[5/4.6]" role="group" aria-roledescription="gallery" aria-label={`Photos of ${p.name}`} data-say="Double-tap to keep"
          onPointerDown={(e) => { if (!(e.target as HTMLElement).closest("button")) d.current = { x: e.clientX, y: e.clientY, dx: 0, on: false }; }} onPointerMove={(e) => { const v = d.current; if (!v) return; v.dx = e.clientX - v.x; if (!v.on && Math.abs(v.dx) > 8) { v.on = true; e.currentTarget.setPointerCapture(e.pointerId); } if (v.on) { track.current!.style.transition = "none"; track.current!.style.transform = `translateX(calc(${-at * 100}% + ${v.dx}px))`; } }} onPointerUp={up} onPointerCancel={() => { d.current = null; }}>
          <div ref={track} className="flex h-full transition-transform duration-500 ease-out" style={{ translate: 0, transform: `translateX(${-at * 100}%)` }}>{images.map((s, i) => <div key={s} className="relative h-full w-full shrink-0" aria-hidden={i !== at}><Photo src={s} alt={i ? `${p.name}, photo ${i + 1}` : p.name} fill sizes="(min-width:1024px) 600px, 100vw" priority={i === 0} quality={75} /></div>)}</div>
          <Act id={p.id} category={p.category} greet />
          {heart > 0 && <span key={heart} className="pointer-events-none absolute inset-0 grid place-items-center text-tag" style={{ animation: "pop .5s var(--ease-spring), up .4s .6s reverse forwards" }}><Icon name="aside" size={110} /></span>}
          {p.badge && <span className="absolute top-3 left-3 rounded-md bg-[#b52717] px-2.5 py-0.5 font-bold text-white">{p.badge}</span>}
          <button className="absolute top-3 right-3 grid size-12 place-items-center rounded-full bg-paper/90" aria-label="See the photo large" data-say="Lean in" onClick={() => setZoom(true)}><Icon name="search" /></button>
          {images.length > 1 && <><button className="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 md:grid" aria-label="Previous photo" onClick={() => turn(at - 1)}><Icon name="left" /></button><button className="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 md:grid" aria-label="Next photo" onClick={() => turn(at + 1)}><Icon name="right" /></button></>}
        </div></ViewTransition><div className="rack" />
        {images.length > 1 && <div className="mt-3 flex gap-2.5">{images.map((s, i) => <button key={s} aria-label={`Photo ${i + 1}`} aria-current={i === at ? "true" : undefined} onClick={() => turn(i)} className="relative size-[72px] overflow-hidden rounded-lg border-[3px] border-transparent opacity-75 transition aria-current:border-tag aria-current:opacity-100"><Photo src={s} alt="" fill sizes="72px" /></button>)}</div>}
      </div>
      <div>
        <h1 className="text-[clamp(2rem,4.6vw,3.1rem)]">{p.name}</h1><p className="mt-2 text-[1.15rem] leading-snug text-soft">{p.line}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3"><span data-sway="1.2" className="ptag origin-left py-2! pl-8! text-[1.7rem] leading-none"><Roll>{rs(price)}</Roll>{(price < p.price || p.was) && <s className="was text-[1.05rem]">{rs(price < p.price ? p.price : p.was!)}</s>}</span>{price < p.price && <span className="stamp a-pop text-leaf">haggled</span>}</div>
        <div className="mt-6"><Options options={p.options} value={o} set={setO} /></div>
        <div className="mt-6 flex flex-wrap items-center gap-3"><Stepper value={n} set={setN} /><button className="btn btn-tag min-w-44 flex-1" onClick={add} data-say="Press A"><Icon name="jhola" />Put in jhola</button>{siteConfig.maxHaggle > 0 && <button className="btn btn-red flex-1" onClick={() => open("haggle", p.id)} data-say="Press M"><Icon name="haggle" />Haggle</button>}</div>
        <div className="mt-4 grid grid-cols-4 gap-2">{([[kept ? "aside" : "asideOff", kept ? "Kept" : "Aside", () => keepAside(p)], ["scale", "Compare", () => weigh(p, (h) => router.push(h))], ["talk", "Ask", () => askAbout(p)], ["share", "Share", () => void share(p.name, `/shop/${p.id}`, p.line)]] as [string, string, () => void][]).map(([i, l, f]) => <button key={l} onClick={f} aria-label={{ Aside: "Keep aside", Kept: "Kept aside, put back", Ask: "Ask on WhatsApp" }[l] ?? l} className="card grid min-h-16 content-center justify-items-center gap-0.5 text-[.95rem] font-semibold transition hover:border-link active:scale-95"><Icon key={i} name={i} className="text-link" />{l}</button>)}</div>
        {children}
      </div>
      {zoom && <Zoom src={images[at]} alt={p.name} close={() => setZoom(false)} />}
    </div>
  );
}
