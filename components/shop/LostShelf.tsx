"use client";
import Link from "next/link"; import { useState } from "react"; import Sahuji from "../art/Sahuji"; import Photo from "./Photo"; import OpenBtn from "../ui/OpenBtn"; import Icon from "../art/Icon"; import { feel } from "@/lib/feel"; import { rs } from "@/lib/format"; import type { Item } from "@/lib/types";
const FOUND = [["A sock", "Not his."], ["Rs 5 note", "He is keeping it."], ["A 2071 calendar", "Still has the good pictures."], ["Nothing", "Very clean, though."], ["The other sock", "Now they are a pair."]];
/** The 404 scene: five boxes to open, and none of them has your page in it */
export default function LostShelf({ children, goods }: { children: React.ReactNode; goods: Item[] }) {
  const [open, setOpen] = useState<number[]>([]), last = open.at(-1), all = open.length === 5;
  return <>
    <div className="grid items-center gap-10 md:grid-cols-[1fr_1.05fr]"><div>{children}<OpenBtn name="search" className="link mt-3 inline-flex min-h-11 items-center gap-2"><Icon name="search" size={19} />Ask for it by name</OpenBtn></div>
      <div className="relative mx-auto w-full max-w-md pt-24" data-live>
        <div className="absolute top-0 right-4 w-28 sm:right-8"><Sahuji body={false} face={all ? "happy" : last === undefined ? "thinking" : last === 3 ? "hurt" : "amused"} /></div>
        {[[0, 1, 2], [3, 4]].map((row, r) => <div key={r}><div className={`flex items-end gap-2 px-3 pt-6 ${r ? "justify-center" : ""}`}>{row.map((i) => { const on = open.includes(i); return <button key={i} aria-label={on ? `Box ${i + 1}: ${FOUND[i][0]}` : `Open box ${i + 1}`} onClick={() => { if (on) return; feel(i === 3 ? "no" : "drop"); setOpen([...open, i]); }} className="group relative h-24 flex-1 max-w-32 active:scale-95 transition-transform">
          <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true"><path d="M8 26h104v62H8z" fill="#c08a4e" stroke="#20160f" strokeWidth="3" /><path d="M50 26h20v62H50z" fill="#dcb27a" /><g className="origin-[8px_26px] transition-transform duration-500 group-hover:-rotate-6" style={{ transform: on ? "rotate(-58deg)" : undefined }}><path d="M8 12h104v14H8z" fill="#a87340" stroke="#20160f" strokeWidth="3" /></g></svg>
          {on && <span className="a-pop absolute inset-x-0 bottom-3 text-center text-[.95rem] leading-tight font-bold text-[#20160f]">{FOUND[i][0]}</span>}</button>; })}</div><div className="rack" /></div>)}
        <p className="mt-4 min-h-7 text-center font-semibold" role="status">{all ? "Every box opened. You would do well in this trade." : last === undefined ? "Go on, check the boxes yourself." : FOUND[last][1]}</p>
      </div></div>
    <section className="mt-16" aria-labelledby="inst"><h2 id="inst" className="text-[1.8rem]">These were found on the way</h2><ul className="mt-4 grid gap-3 sm:grid-cols-3">{goods.map((p) => <li key={p.id}><Link href={`/shop/${p.id}`} className="card group flex items-center gap-4 p-3"><span className="relative size-20 shrink-0 overflow-hidden rounded-lg"><Photo src={p.img} alt="" fill sizes="80px" className="transition-transform duration-500 group-hover:scale-110" /></span><span><b className="leading-tight">{p.name}</b><br /><span className="text-soft">{rs(p.price)}</span></span></Link></li>)}</ul></section>
  </>;
}
