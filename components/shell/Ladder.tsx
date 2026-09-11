"use client";
import { useEffect, useRef, useState } from "react";
import { feel } from "@/lib/feel";
/** Back to top is the shop ladder. Its rungs fill in as you go down the page. */
export default function Ladder() {
  const [show, setShow] = useState(false), ref = useRef<HTMLButtonElement>(null), up = useRef(false);
  useEffect(() => {
    let raf = 0; const on = () => { raf ||= requestAnimationFrame(() => { raf = 0; const max = document.documentElement.scrollHeight - innerHeight; setShow(scrollY > 700 && max > 1200); ref.current?.style.setProperty("--p", String(Math.min(1, scrollY / (max || 1)))); if (scrollY < 60) up.current = false; }); };
    addEventListener("scroll", on, { passive: true }); on(); return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <button ref={ref} aria-label="Climb back to the top" data-say="Climb up" tabIndex={show ? 0 : -1} onClick={() => { for (let i = 0; i < 5; i++) setTimeout(() => feel("tick"), i * 80); scrollTo({ top: 0 }); }}
      className={`group fixed right-3 bottom-[calc(var(--nav)+env(safe-area-inset-bottom)+22px)] z-40 grid h-[104px] w-[52px] place-items-center rounded-xl transition-[transform,opacity] duration-500 md:right-6 md:bottom-6 ${show ? "" : "pointer-events-none translate-y-32 rotate-12 opacity-0"}`}>
      <svg viewBox="0 0 52 104" className="h-full w-full drop-shadow-[0_4px_5px_rgb(0_0_0/.3)] transition-transform group-hover:-translate-y-1.5 group-active:translate-y-0" aria-hidden="true">
        <g stroke="#20160f" strokeWidth="11" strokeLinecap="round"><path d="M14 8 9 97M38 8l5 89" /></g><g stroke="var(--paper)" strokeWidth="6.500" strokeLinecap="round"><path d="M14 8 9 97M38 8l5 89" /></g>
        {[0, 1, 2, 3, 4].map((i) => <g key={i} strokeLinecap="round"><path d={`M${12.500 - i} ${88 - i * 0 - (4 - i) * 17}h${27 + i * 2}`} stroke="#20160f" strokeWidth="9" /><path d={`M${12.500 - i} ${88 - (4 - i) * 17}h${27 + i * 2}`} stroke="#ffc32b" strokeWidth="5" style={{ opacity: `clamp(.0, calc((var(--p, 0) - ${i * 0.19}) * 20), 1)` }} /><path d={`M${12.500 - i} ${88 - (4 - i) * 17}h${27 + i * 2}`} stroke="var(--steel)" strokeWidth="5" style={{ opacity: `clamp(0, calc((${i * 0.19} - var(--p, 0)) * 20 + 1), 1)` }} /></g>)}
      </svg>
    </button>
  );
}
