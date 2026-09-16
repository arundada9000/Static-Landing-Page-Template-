"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation"; import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react"; import Link from "next/link";
import Goods from "./Goods"; import PriceTape, { TOP } from "./PriceTape"; import Icon from "../art/Icon"; import Sahuji from "../art/Sahuji"; import Sheet from "../ui/Sheet"; import { Pick, Switch } from "../ui/bits";
import { useRearrange } from "@/lib/rearrange"; import { search } from "@/lib/search"; import { shelves } from "@/lib/shelves"; import { menu, open, prefs, setPref, sheet } from "@/lib/state"; import { feel } from "@/lib/feel"; import { plural } from "@/lib/format"; import type { Item } from "@/lib/types";
const sorts = [["", "As arranged"], ["low", "Cheapest first"], ["high", "Dearest first"], ["cut", "Biggest cut"], ["az", "A to Z"]] as const, STEP = 24;
export default function Shelves({ all, shelf }: { all: Item[]; shelf?: string }) {
  const sp = useSearchParams(), router = useRouter(), path = usePathname(), view = prefs.use().view;
  const [q, setQ] = useState(sp.get("q") ?? ""), dq = useDeferredValue(q), [shown, setShown] = useState(STEP), [filters, setFilters] = useState(false), typed = useRef<ReturnType<typeof setTimeout>>(undefined);
  const num = (k: string, d: number) => { const n = Number(sp.get(k)); return sp.has(k) && Number.isFinite(n) && n >= 0 ? n : d; };
  const [lo, setLo] = useState(() => num("min", 0)), [hi, setHi] = useState(() => num("max", TOP)); const on = shelf ?? sp.get("shelf") ?? "", sort = sp.get("sort") ?? "", sale = sp.get("sale") === "1";
  const url = (o: Record<string, string | null>) => { const s = new URLSearchParams(location.search); Object.entries(o).forEach(([k, v]) => (v ? s.set(k, v) : s.delete(k))); setShown(STEP); router.replace(`${path}${s.size ? `?${s}` : ""}`, { scroll: false }); };
  const later = (o: Record<string, string | null>) => { clearTimeout(typed.current); typed.current = setTimeout(() => url(o), 350); };
  const list = useMemo(() => {
    let v = dq.trim() ? search(all, dq) : all;
    v = v.filter((p) => (!on || p.shelf === on) && (!sale || p.was) && p.price >= lo && (hi >= TOP || p.price <= hi));
    const by: Record<string, (a: Item, b: Item) => number> = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, cut: (a, b) => (b.was ?? b.price) / b.price - (a.was ?? a.price) / a.price, az: (a, b) => a.name.localeCompare(b.name) };
    return by[sort] ? [...v].sort(by[sort]) : v;
  }, [all, dq, on, sale, lo, hi, sort]);
  const rows = useRearrange<HTMLDivElement>(list.slice(0, shown).map((p) => p.id).join());
  const active = +!!sale + +(lo > 0 || hi < TOP), clear = () => { setQ(""); setLo(0); setHi(TOP); clearTimeout(typed.current); url({ q: null, min: null, max: null, sale: null, sort: null, shelf: null }); feel("shutter"); };
  const lucky = () => { const p = list.length ? list[Math.floor(Math.random() * list.length)] : all[Math.floor(Math.random() * all.length)]; feel("bell"); open("peek", p.id); };
  const fn = useRef({ lucky, view }); useEffect(() => { fn.current = { lucky, view }; });
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest("input,textarea") || !prefs.get().keys || sheet.get() || menu.get()) return; if (e.key === "r") fn.current.lucky(); if (e.key === "v") { feel("tick"); setPref("view", fn.current.view === "list" ? "shelf" : "list"); } }; addEventListener("keydown", k); return () => { removeEventListener("keydown", k); clearTimeout(typed.current); }; }, []);
  const rail = useRef<HTMLDivElement>(null); useEffect(() => { const e = rail.current?.querySelector<HTMLElement>("[aria-current]"); if (e) rail.current!.scrollLeft = e.offsetLeft - 60; }, [on]);
  const tape = <PriceTape min={lo} max={hi} set={(a, b) => { setLo(a); setHi(b); later({ min: a > 0 ? String(a) : null, max: b < TOP ? String(b) : null }); }} />;
  const sorter = <Pick label="Order" value={sort} set={(v) => url({ sort: v || null })} options={sorts.map(([value, label]) => ({ value: value as string, label }))} />;
  return (
    <div>
      <div className="sticky top-[calc(var(--header)+env(safe-area-inset-top)+7px)] z-30 -mx-4 border-b border-line bg-tile/95 px-4 py-2.5 md:-mx-8 md:px-8">
        <div className="flex gap-2"><div className="relative flex-1"><Icon name="search" size={20} className="pointer-events-none absolute top-3.5 left-3.5 text-soft" /><input type="search" className="field pr-11 pl-11" placeholder="flowers under 5000" aria-label="Search the shelves" value={q} onChange={(e) => { setQ(e.target.value); later({ q: e.target.value.trim() || null }); }} />{q && <button className="icon-btn absolute top-0.5 right-0.5 text-soft" aria-label="Clear search" onClick={() => { setQ(""); url({ q: null }); }}><Icon name="close" size={17} /></button>}</div>
          <button className="btn btn-plain relative px-3.5! sm:px-5!" onClick={() => { feel("open"); setFilters(true); }}><Icon name="filter" /><span className="max-sm:sr-only">Filter</span>{active > 0 && <b className="a-pop absolute -top-1.5 -right-1.5 min-w-6 rounded-full bg-[#b52717] text-center text-[.85rem] leading-6 text-white">{active}</b>}</button>
          <button className="btn btn-tag px-3.5! sm:px-5!" onClick={lucky} data-say="Press R"><Icon name="dice" /><span className="max-sm:sr-only">Sahuji picks</span></button></div>
        <div ref={rail} className="no-bar -mx-4 mt-2.5 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">{shelf ? <><Link className="chip" href="/shop">Everything</Link>{shelves.map((s) => <Link key={s.slug} href={`/shelf/${s.slug}`} aria-current={s.slug === on ? "page" : undefined} className="chip" onClick={() => feel("tag")}>{s.name}</Link>)}</> : <>{[{ slug: "", name: "Everything" }, ...shelves].map((s) => <button key={s.slug} className="chip" aria-current={s.slug === on ? "true" : undefined} onClick={() => { feel("tag"); url({ shelf: s.slug || null }); }}>{s.name}</button>)}</>}</div>
      </div>
      <div className="mt-4 flex min-h-11 items-center justify-between"><p aria-live="polite" className="text-soft"><b className="text-ink">{plural(list.length, "thing")}</b>{(q || active > 0) && <button className="link ml-3 min-h-11" onClick={clear}>Clear all</button>}</p>
        <div className="flex" role="group" aria-label="View">{([["shelf", "shelves", "Shelf view"], ["list", "list", "Price list"]] as const).map(([v, i, l]) => <button key={v} className={`icon-btn ${view === v ? "text-link" : "text-soft"}`} aria-pressed={view === v} aria-label={l} data-say={l} onClick={() => { setPref("view", v); feel("tick"); }}><Icon name={i} /></button>)}</div></div>
      {!list.length ? <div className="grid justify-items-center py-10 text-center"><Sahuji face="hurt" className="h-48" /><h2 className="mt-3 text-[1.7rem]">Not on these shelves</h2><p className="mt-1 max-w-sm text-soft">Try a shorter word, or loosen the tape. You can also ask in the chat, some things never make it to the front.</p><button className="btn mt-5" onClick={clear}>Show me everything</button></div>
        : <div key={view} ref={rows} className={view === "list" ? "card mt-2 px-3 md:px-5" : "mt-3 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:gap-x-5 md:gap-y-10 lg:grid-cols-4"}>{list.slice(0, shown).map((p, i) => <Goods key={p.id} p={p} i={i} eager={i < 2} list={view === "list"} />)}</div>}
      {list.length > shown && <div className="mt-10 text-center"><button className="btn btn-plain" onClick={() => { feel("shutter"); setShown((s) => s + STEP); }}>Bring out {Math.min(STEP, list.length - shown)} more</button></div>}
      {filters && <Sheet title="Filter" onClose={() => setFilters(false)} foot={<div className="flex gap-3"><button className="btn btn-plain" onClick={clear}>Clear</button><button className="btn flex-1" onClick={() => setFilters(false)}>Show {plural(list.length, "thing")}</button></div>}><div className="space-y-6 pt-1">{tape}{sorter}<div className="ios-group"><Switch label="Only crossed-out tags" note="Things that cost less than they did" on={sale} set={(v) => url({ sale: v ? "1" : null })} /></div></div></Sheet>}
    </div>
  );
}
