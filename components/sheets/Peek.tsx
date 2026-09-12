"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import Sheet from "../ui/Sheet";
import Photo from "../shop/Photo";
import Options from "../shop/Options";
import Icon from "../art/Icon";
import Wait from "./Wait";
import { Stepper } from "../ui/bits";
import { useItems } from "@/lib/items";
import { aside, open } from "@/lib/state";
import { firstChoices } from "@/lib/order";
import { keepAside, putIn } from "@/lib/actions";
import { rs } from "@/lib/format";
import { siteConfig } from "@/config/site";
import type { Item } from "@/lib/types";
function Inside({ p, onClose, quick }: { p: Item; onClose: () => void; quick?: boolean }) {
  const [o, setO] = useState(() => firstChoices(p)), [q, setQ] = useState(1), kept = aside.use().includes(p.id), pic = useRef<HTMLDivElement>(null);
  return (
    <Sheet title={quick ? "Which one?" : "Quick look"} onClose={onClose} foot={<div className="flex items-center gap-3"><Stepper value={q} set={setQ} /><button className="btn btn-tag flex-1" onClick={() => { putIn(p, o, q, pic.current, p.img); onClose(); }}><Icon name="jhola" />{rs(p.price * q)}</button></div>}>
      <div className={quick ? "mb-4 flex gap-4" : ""}>
        <div ref={pic} className={`relative overflow-hidden rounded-2xl ${quick ? "size-24 shrink-0" : "aspect-[4/3] w-full"}`}><Photo src={p.img} alt={p.name} fill sizes={quick ? "96px" : "(min-width:768px) 540px, 100vw"} /></div>
        <div className={quick ? "" : "mt-4"}><h3 className="text-[1.45rem]">{p.name}</h3><p className={`mt-1 text-soft ${quick ? "line-clamp-2" : ""}`}>{p.line}</p>{!quick && <p className="mt-2"><span className="ptag text-[1.1rem]">{rs(p.price)}{p.was && <s className="was">{rs(p.was)}</s>}</span></p>}</div>
      </div>
      <div className="mt-4"><Options options={p.options} value={o} set={setO} /></div>
      {!quick && <div className="mt-5 grid grid-cols-3 gap-2"><Link className="btn btn-plain btn-sm" href={`/shop/${p.id}`} onClick={onClose}>Full page</Link><button className="btn btn-plain btn-sm" onClick={() => keepAside(p)}><Icon name={kept ? "aside" : "asideOff"} size={18} />{kept ? "Kept" : "Aside"}</button>{siteConfig.maxHaggle > 0 && <button className="btn btn-plain btn-sm" onClick={() => open("haggle", p.id)}><Icon name="haggle" size={18} />Haggle</button>}</div>}
    </Sheet>
  );
}
export default function Peek({ id, onClose, quick }: { id?: string; onClose: () => void; quick?: boolean }) {
  const { items, bad, retry } = useItems(), p = items?.find((x) => x.id === id);
  return p ? <Inside p={p} onClose={onClose} quick={quick} /> : <Sheet title="Quick look" onClose={onClose}><Wait bad={bad || !!items} retry={retry} /></Sheet>;
}
