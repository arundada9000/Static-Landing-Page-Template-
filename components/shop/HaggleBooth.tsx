"use client";
import { useState } from "react"; import HaggleTable from "./HaggleTable"; import Photo from "./Photo"; import type { Item } from "@/lib/types"; import { feel } from "@/lib/feel"; import { useReady } from "@/lib/store"; import { rs } from "@/lib/format";
export default function HaggleBooth({ goods }: { goods: Item[] }) {
  const ready = useReady(), [i, setI] = useState(0), p = goods[i];
  return <section className="mt-20 border-y-[10px] border-double border-tag bg-paint py-12 text-white md:mt-28 md:py-16" aria-labelledby="hg"><div className="wrap grid items-center gap-10 md:grid-cols-2">
    <div><h2 id="hg" className="sign text-[clamp(2.3rem,6vw,3.8rem)]">Go on, say a lower number</h2><p className="mt-3 max-w-md text-[1.15rem]">Mol-molai is half the fun of shopping in Nepal. Pick something and try your luck. Start silly and he will sulk.</p>
      <div role="radiogroup" aria-label="What to haggle over" className="mt-6 grid max-w-md grid-cols-4 gap-2.5">{goods.map((g, k) => <button key={g.id} role="radio" aria-checked={k === i} aria-label={`${g.name}, ${rs(g.price)}`} data-say={g.name} onClick={() => { setI(k); feel("tag"); }} className="relative aspect-square overflow-hidden rounded-xl border-4 border-transparent transition-transform active:scale-95 aria-checked:-translate-y-1.5 aria-checked:border-tag"><Photo src={g.img} alt="" fill sizes="110px" /></button>)}</div><p className="mt-3 font-semibold">{p.name}</p></div>
    <div className="rounded-3xl bg-sunk p-4 text-ink md:p-6">{ready ? <HaggleTable key={p.id} p={p} /> : <div className="h-[27rem]" />}</div></div></section>;
}
