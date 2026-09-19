"use client";
import { useRef, useState } from "react";
import Roll from "../ui/Roll";
import { petals } from "@/lib/motion";
import Sahuji from "../art/Sahuji";
import { Tea } from "../art/Things";
import { Range } from "../ui/bits";
import Icon from "../art/Icon";
import { accept, offer, openRound, sayable, TRIES, type Round } from "@/lib/haggle";
import { deals } from "@/lib/state";
import { feel } from "@/lib/feel";
import { putIn } from "@/lib/actions";
import { isoDay, rs } from "@/lib/format";
import { siteConfig } from "@/config/site";
import type { Item } from "@/lib/types";

const HOURS = 24;
export default function HaggleTable({ p, onAgain }: { p: Item; onAgain?: () => void }) {
  const [now] = useState(() => new Date()), all = deals.use(), old = all[p.id], standing = old && old.until > now.getTime() ? old : null;
  const [r, setR] = useState<Round>(() => openRound(p.id, p.price, isoDay(now), siteConfig.maxHaggle)), [n, setN] = useState(() => sayable(p.price * 0.85)), [begun, setBegun] = useState(false), table = useRef<HTMLDivElement>(null);
  const keep = (x: Round) => { setR(x); setBegun(true); if (x.deal) { feel("till"); setTimeout(() => petals(table.current, 40), 120); deals.set((d) => ({ ...d, [p.id]: { price: x.deal!, until: Date.now() + HOURS * 3600e3 } })); } else feel(x.mood === "hurt" || x.over ? "no" : "coin"); };
  const settled = !begun && standing;
  const price = settled ? standing.price : r.deal, left = p.price - (price ?? p.price);
  return (
    <div>
      <div className="flex items-end gap-1">
        <Sahuji face={settled ? "happy" : r.mood} say={settled ? "s" : r.line} className="-mb-1 h-44 shrink-0 sm:h-52" />
        <div className="flex-1 pb-8"><div key={settled ? "s" : r.offers.length + String(r.over)} className="a-pop relative origin-bottom-left rounded-2xl bg-paper p-4 text-[1.12rem] leading-snug font-semibold shadow-md" aria-live="polite">
          <i className="absolute bottom-5 -left-2 size-5 rotate-45 bg-paper" />{settled ? `We already shook on ${rs(standing.price)}. My word is good for a day.` : r.line}</div>
          {!settled && <div className="mt-2 flex gap-0.5 pl-1" role="img" aria-label={`${r.tries} of ${TRIES} offers left`}>{Array.from({ length: TRIES }, (_, i) => <Tea key={i} className={`h-11 transition-all duration-500 ${i < r.tries ? "" : "translate-y-1 -rotate-[24deg] scale-90 opacity-25 grayscale"}`} />)}</div>}</div>
      </div>
      <div ref={table} className="rounded-2xl border-t-[10px] border-[#7a4a22] bg-paper p-4">
        {price ? <div className="a-pop text-center"><p className="text-soft">Your asking price for {p.name}</p><p className="my-1 text-[2.4rem] leading-none font-extrabold tabular-nums">{rs(price)}</p>{left > 0 && <p className="stamp mt-1 text-leaf">{rs(left)} off</p>}
          <button className="btn btn-tag mt-4 w-full" onClick={(e) => putIn(p, undefined, 1, e.currentTarget, p.img)}><Icon name="jhola" />Put it in the jhola</button>
          {onAgain && <button className="btn btn-plain mt-3 w-full" onClick={onAgain}>Haggle over something else</button>}</div>
          : r.over ? <div className="text-center"><p className="mb-3 text-soft">He has put the glasses away. The last price still stands.</p><button className="btn btn-tag w-full" onClick={() => keep(accept(r))}>Take it at {rs(r.counter)}</button><button className="btn btn-plain mt-3 w-full" onClick={() => { setR(openRound(p.id, p.price, isoDay(now) + Math.random(), siteConfig.maxHaggle)); setBegun(false); feel("tick"); }}>Walk out, come back in</button></div>
          : <><p className="flex items-baseline justify-between"><span className="text-soft">You say</span><output className="text-[2rem] leading-none font-extrabold tabular-nums"><Roll>{rs(n)}</Roll></output></p>
            <Range label="Your offer" min={Math.round(p.price * 0.5)} max={p.price} value={n} set={(v) => setN(Math.min(p.price, sayable(v)))} format={rs} />
            <div className="mt-2 grid gap-3 sm:grid-cols-2"><button className="btn btn-tag" onClick={() => keep(offer(r, n))}>Offer {rs(n)}</button>{r.offers.length > 0 ? <button className="btn btn-plain" onClick={() => keep(accept(r))}>Take his {rs(r.counter)}</button> : <p className="self-center text-[.95rem] leading-snug text-soft">The tag says {rs(p.price)}. You get {TRIES} offers, one per glass of tea.</p>}</div></>}
      </div>
      <p className="mt-3 text-[.95rem] text-soft">Haggling is a game, and the price you win is a price to ask for. It goes on your bill marked as a request, and the real shop says yes or no in the chat.</p>
    </div>
  );
}
