"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, ViewTransition } from "react";
import Act from "./Act"; import Photo from "./Photo"; import Icon from "../art/Icon";
import { aside, open } from "@/lib/state"; import { petals } from "@/lib/motion"; import { goodsMenu, keepAside, putIn } from "@/lib/actions"; import { rs } from "@/lib/format"; import type { Item } from "@/lib/types";

/** Press and hold on touch, right click with a mouse */
export function useHold(run: (x: number, y: number) => void) {
  const t = useRef<ReturnType<typeof setTimeout>>(undefined), p = useRef({ x: 0, y: 0, held: false });
  const stop = (e: React.PointerEvent) => { clearTimeout(t.current); (e.currentTarget as HTMLElement).classList.remove("held"); };
  return {
    onPointerDown: (e: React.PointerEvent) => { p.current = { x: e.clientX, y: e.clientY, held: false }; if (e.pointerType === "mouse") return; const el = e.currentTarget as HTMLElement; el.classList.add("held"); t.current = setTimeout(() => { p.current.held = true; el.classList.remove("held"); navigator.vibrate?.(18); run(p.current.x, p.current.y); }, 440); },
    onPointerMove: (e: React.PointerEvent) => { if (Math.hypot(e.clientX - p.current.x, e.clientY - p.current.y) > 9) stop(e); },
    onPointerUp: stop, onPointerCancel: stop, onPointerLeave: stop,
    onClickCapture: (e: React.MouseEvent) => { if (p.current.held) { e.preventDefault(); e.stopPropagation(); p.current.held = false; } },
    onContextMenu: (e: React.MouseEvent) => { e.preventDefault(); if (!p.current.held && matchMedia("(hover: hover)").matches) run(e.clientX, e.clientY); },
  };
}
export default function Goods({ p, i = 0, eager, list }: { p: Item; i?: number; eager?: boolean; list?: boolean }) {
  const router = useRouter(), [picked, setPicked] = useState(false), kept = aside.use().includes(p.id), pic = useRef<HTMLDivElement>(null), hold = useHold((x, y) => goodsMenu(p, x, y, kept, (h) => router.push(h)));
  // Only the photo being opened is named, so two shelves can show the same thing
  const pick = (e: React.MouseEvent) => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) setPicked(true); };
  const add = () => { if (p.options.some((o) => o.choices.length > 1)) open("options", p.id); else putIn(p, undefined, 1, pic.current, p.img); };
  const tag = <button data-sway="1" className="ptag min-h-11 text-[1.05rem] transition-transform active:scale-95" onClick={add} data-say="Put in jhola" aria-label={`Put ${p.name} in the jhola, ${rs(p.price)}`}>{rs(p.price)}{p.was && <s className="was">{Math.round(p.was).toLocaleString("en-IN")}</s>}</button>;
  if (list) return (
    <article {...hold} data-id={p.id} className="goods flex-row! items-center gap-3 border-b border-line py-2.5 select-none last:border-0" style={{ "--i": i % 8 } as React.CSSProperties}>
      <div ref={pic} className="relative size-16 shrink-0 overflow-hidden rounded-lg"><Photo src={p.img} alt="" fill sizes="64px" /></div>
      <div className="min-w-0 flex-1"><h3 className="font-sans text-[1.05rem] leading-tight font-bold"><Link href={`/shop/${p.id}`} className="after:absolute after:inset-0 after:right-36 hover:text-link">{p.name}</Link></h3><p className="truncate text-[.95rem] text-soft">{p.line}</p></div>{tag}
    </article>
  );
  return (
    <article {...hold} data-id={p.id} data-stage className="goods select-none" style={{ "--i": i % 4 } as React.CSSProperties}>
      <ViewTransition name={picked ? `thing-${p.id}` : undefined} share="thing" default="none"><div ref={pic} className="goods-pic"><Photo src={p.img} alt={p.name} fill sizes="(min-width:1024px) 270px, (min-width:640px) 33vw, 50vw" priority={eager} /><Act id={p.id} category={p.category} />
        {p.badge && <span className="absolute top-2.5 left-2.5 rounded-md bg-[#b52717] px-2 py-0.5 text-[.85rem] font-bold text-white">{p.badge}</span>}
        <button className={`absolute top-1.5 right-1.5 z-[2] grid size-11 place-items-center rounded-full transition-transform active:scale-75 ${kept ? "bg-tag text-[#2b1d00]" : "bg-paper/90 text-ink"}`} aria-pressed={kept} aria-label={`Keep ${p.name} aside`} data-say={kept ? "Kept aside" : "Keep aside"} onClick={(e) => { if (!kept) petals(e.currentTarget, 9); keepAside(p); }}><Icon key={String(kept)} name={kept ? "aside" : "asideOff"} size={20} className={kept ? "a-pop" : ""} /></button>
        <button className="on-hover absolute inset-x-3 bottom-3 z-[2] hidden min-h-11 items-center justify-center gap-2 rounded-lg bg-paper/95 font-bold text-ink md:flex" onClick={() => open("peek", p.id)}><Icon name="eye" size={19} />Quick look</button>
      </div></ViewTransition>
      <div className="rack" />
      <div className="relative px-1 pt-1.5"><div className="relative z-[2] -mt-1 mb-1.5 w-fit">{tag}</div><h3 className="font-sans text-[1.08rem] leading-tight font-bold"><Link href={`/shop/${p.id}`} onClick={pick} className="line-clamp-2 transition-colors hover:text-link">{p.name}</Link></h3><p className="mt-0.5 line-clamp-2 text-[.95rem] leading-snug text-soft max-sm:hidden">{p.line}</p></div>
      <Link href={`/shop/${p.id}`} onClick={pick} tabIndex={-1} aria-hidden="true" className="absolute inset-x-0 top-0 aspect-square" data-say="Take a look" />
    </article>
  );
}
