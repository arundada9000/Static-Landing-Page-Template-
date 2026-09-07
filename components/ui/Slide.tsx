"use client";
import { useEffect, useRef } from "react";
/** The yellow plate behind the current link. It slides to the next one instead of blinking. */
export default function Slide({ at, className = "" }: { at: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null), was = useRef(false);
  useEffect(() => {
    const el = ref.current!, put = () => { const on = el.parentElement!.querySelector<HTMLElement>("[aria-current=page] [data-plate], [aria-current=page]:not(:has([data-plate]))"); if (!on) { el.style.opacity = "0"; was.current = false; return; } const r = on.getBoundingClientRect(), p = el.parentElement!.getBoundingClientRect(); if (!r.width) return; el.style.transitionDuration = was.current ? "" : "0s"; el.style.opacity = "1"; el.style.width = `${r.width}px`; el.style.height = `${r.height}px`; el.style.transform = `translate(${r.left - p.left}px,${r.top - p.top}px)`; was.current = true; };
    put(); addEventListener("resize", put); void document.fonts?.ready.then(put); return () => removeEventListener("resize", put);
  }, [at]);
  return <span ref={ref} aria-hidden="true" className={`pointer-events-none absolute top-0 left-0 rounded-lg bg-tag opacity-0 transition-[transform,width] duration-500 ease-[cubic-bezier(.3,1.35,.5,1)] ${className}`} />;
}
