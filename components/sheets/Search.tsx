"use client";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import Sheet from "../ui/Sheet"; import Photo from "../shop/Photo"; import Sahuji from "../art/Sahuji"; import Icon from "../art/Icon"; import Wait from "./Wait";
import { useItems } from "@/lib/items"; import { search } from "@/lib/search"; import { close, open, seen } from "@/lib/state"; import { feel } from "@/lib/feel"; import { plural, rs } from "@/lib/format";
import { flipLight } from "../shell/Boot";
const pages: [string, string, string][] = [["Haggle with Sahuji", "/haggle", "haggle"], ["Khata, your orders", "/khata", "khata"], ["Kept aside", "/wishlist", "aside"], ["Patro, your dates", "/patro", "patro"], ["Compare on the scale", "/compare", "scale"], ["How to use the shop, help", "/help", "help"], ["Notice board, blog", "/blog", "news"], ["Contact the shop", "/contact", "talk"], ["The developer, Arun Neupane", "/developer", "person"], ["Privacy", "/privacy", "eye"], ["Terms", "/terms", "pen"], ["Install the shop", "/install", "install"]];
export default function Search({ onClose }: { onClose: () => void }) {
  const router = useRouter(), { items, bad, retry } = useItems(), [t, setT] = useState(""), [at, setAt] = useState(0), hist = seen.use();
  const res = useMemo(() => (items && t.trim() ? search(items, t) : []), [items, t]);
  const rows = useMemo(() => {
    const q = t.trim().toLowerCase(), go = (h: string) => () => { close(); router.push(h); };
    const ps = (q ? res.slice(0, 7) : (items ?? []).filter((p) => hist.includes(p.id)).slice(0, 4)).map((p) => ({ key: p.id, label: p.name, sub: rs(p.price), img: p.img, icon: "", run: go(`/shop/${p.id}`) }));
    const acts = [...pages.map(([label, h, icon]) => ({ key: h, label, sub: "", img: "", icon, run: go(h) })), { key: "night", label: "Day or night", sub: "", img: "", icon: "moon", run: flipLight }, { key: "keys", label: "Keys and gestures", sub: "", img: "", icon: "keys", run: () => open("keys") }, { key: "set", label: "Paint, sound and settings", sub: "", img: "", icon: "paint", run: () => open("settings") }].filter((a) => (q ? a.label.toLowerCase().split(/\W+/).some((w) => w.startsWith(q)) : false)).slice(0, 4);
    return [...ps, ...acts];
  }, [t, res, items, hist, router]);
  const face = !t ? "calm" : res.length ? "happy" : items ? "hurt" : "thinking";
  return (
    <Sheet title="Ask Sahuji" onClose={onClose}>
      <form className="flex items-end gap-2" role="search" onSubmit={(e) => { e.preventDefault(); feel("tick"); if (rows[at]) rows[at].run(); }}>
        <Sahuji face={face} body={false} className="h-[72px] shrink-0" />
        <div className="relative mb-1 flex-1"><input data-autofocus type="search" enterKeyHint="search" className="field pr-11" placeholder="Try: headphones under 25k" aria-label="What are you looking for?" role="combobox" aria-expanded={rows.length > 0} aria-controls="found" aria-activedescendant={rows[at] ? `f-${at}` : undefined} value={t} onChange={(e) => { setT(e.target.value); setAt(0); }}
          onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setAt((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + rows.length) % (rows.length || 1)); } }} />{t && <button type="button" className="icon-btn absolute top-0.5 right-0.5 text-soft" aria-label="Clear" onClick={() => setT("")}><Icon name="close" size={17} /></button>}</div>
      </form>
      {!items ? <Wait bad={bad} retry={retry} /> : <>
        {!t && <div className="mt-4 flex flex-wrap gap-2">{["gift under 5000", "flowers for mum", "something for winter", "on sale", "cheapest headphones"].map((s) => <button key={s} className="chip" onClick={() => { setT(s); feel("tick"); }}>{s}</button>)}</div>}
        {t.trim() && <p className="mt-3 font-semibold" aria-live="polite">{res.length ? `I have ${plural(res.length, "thing")} like that.` : rows.length ? "No goods by that name, but this might be it." : "Never heard of it. Try a simpler word, or a price."}</p>}
        {!t && rows.length > 0 && <p className="mt-5 font-semibold">You were just looking at</p>}
        {rows.length > 0 && <ul id="found" role="listbox" aria-label="Results" className="ios-group mt-2">{rows.map((r, i) => <li key={r.key} id={`f-${i}`} role="option" aria-selected={i === at} className={`ios-row cursor-pointer ${i === at ? "bg-tag/35" : ""}`} onPointerMove={() => setAt(i)} onClick={() => { feel("tick"); r.run(); }}>{r.img ? <span className="relative size-11 shrink-0 overflow-hidden rounded-md"><Photo src={r.img} alt="" fill sizes="44px" /></span> : <span className="grid size-11 shrink-0 place-items-center text-link"><Icon name={r.icon} /></span>}<span className="min-w-0 flex-1 truncate font-semibold">{r.label}</span><span className="text-soft tabular-nums">{r.sub}</span></li>)}</ul>}
        {res.length > 7 && <button className="btn btn-plain mt-4 w-full" onClick={() => { close(); router.push(`/shop?q=${encodeURIComponent(t)}`); }}>See all {res.length} on the shelves</button>}
      </>}
    </Sheet>
  );
}
