"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Sheet from "../ui/Sheet";
import Photo from "../shop/Photo";
import Roll from "../ui/Roll";
import { petals } from "@/lib/motion";
import Icon from "../art/Icon";
import { JholaArt } from "../art/Things";
import { Pick, Stepper } from "../ui/bits";
import Wait from "./Wait";
import { useItems } from "@/lib/items";
import { aside, ask, chit, close, customer, deals, jhola, khata, open, setQty } from "@/lib/state";
import { lineKey, message, orderNo, priceUp, totals, type Line, type Order } from "@/lib/order";
import { removeWithUndo } from "@/lib/actions";
import { feel } from "@/lib/feel";
import { plural, rs } from "@/lib/format";
import { siteConfig, waLink } from "@/config/site";
import type { Item } from "@/lib/types";

function Row({ line, p, askPrice }: { line: Line; p: Item; askPrice?: number }) {
  const el = useRef<HTMLDivElement>(null), d = useRef<{ x: number; y: number; dx: number; on: boolean } | null>(null), key = lineKey(line);
  const shift = (x: number, t = "none") => { const e = el.current; if (e) { e.style.transition = t; e.style.transform = `translateX(${x}px)`; e.parentElement!.dataset.side = x < 0 ? "bin" : "aside"; } };
  const off = () => { shift(-innerWidth, "transform .22s"); setTimeout(() => removeWithUndo(line, p.name), 180); };
  const up = () => {
    const v = d.current; d.current = null; if (!v?.on) return;
    if (v.dx < -96) off();
    else if (v.dx > 96) { shift(0, "transform .3s var(--ease-out)"); if (!aside.get().includes(p.id)) aside.set((a) => [p.id, ...a]); removeWithUndo(line, p.name); chit(`${p.name} is kept aside`); feel("tag"); }
    else shift(0, "transform .35s var(--ease-spring)");
  };
  return (
    <li className="group/r relative overflow-hidden rounded-[14px] bg-[#b52717] data-[side=aside]:bg-[#0a5f64]">
      <span className="absolute inset-y-0 right-5 grid place-items-center font-bold text-white group-data-[side=aside]/r:hidden"><Icon name="bin" /></span><span className="absolute inset-y-0 left-5 hidden place-items-center font-bold text-white group-data-[side=aside]/r:grid"><Icon name="aside" /></span>
      <div ref={el} data-nodrag className="relative flex touch-pan-y gap-3 bg-paper p-2.5 select-none"
        onPointerDown={(e) => { if (!(e.target as HTMLElement).closest("button,a")) d.current = { x: e.clientX, y: e.clientY, dx: 0, on: false }; }}
        onPointerMove={(e) => { const v = d.current; if (!v) return; v.dx = e.clientX - v.x; if (!v.on) { if (Math.abs(e.clientY - v.y) > 12) { d.current = null; return; } if (Math.abs(v.dx) > 8) { v.on = true; e.currentTarget.setPointerCapture(e.pointerId); } return; } shift(v.dx); }} onPointerUp={up} onPointerCancel={up}>
        <span className="relative size-[84px] shrink-0 overflow-hidden rounded-lg"><Photo src={p.img} alt="" fill sizes="84px" /></span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-1"><Link href={`/shop/${p.id}`} onClick={close} className="line-clamp-2 flex-1 leading-snug font-bold">{p.name}</Link><button className="icon-btn -mt-1.5 -mr-1.5 text-soft" aria-label={`Remove ${p.name}`} onClick={off}><Icon name="close" size={17} /></button></div>
          {p.options.length > 0 && <p className="truncate text-[.9rem] text-soft">{Object.values(line.options).join(", ")}</p>}
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2"><Stepper value={line.qty} set={(n) => setQty(key, n)} label={`How many ${p.name}`} /><span className="text-right font-bold tabular-nums">{askPrice && <s className="was mr-1.5">{rs(p.price * line.qty)}</s>}{rs((askPrice ?? p.price) * line.qty)}</span></div>
        </div>
      </div>
    </li>
  );
}

export default function Jhola({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const lines = jhola.use(), dl = deals.use(), who = customer.use(), { items, bad, retry } = useItems();
  const [step, setStep] = useState<"bag" | "bill">("bag"), [torn, setTorn] = useState(false), [now] = useState(() => Date.now()), bill = useRef<HTMLDivElement>(null), pull = useRef<number | null>(null), sent = useRef(false);
  const priced = items ? priceUp(lines, items, dl, now) : [], sum = totals(priced), no = orderNo(now);
  useEffect(() => { if (step === "bill") { feel("print"); bill.current?.scrollIntoView({ block: "nearest" }); } }, [step]);

  const send = () => {
    if (sent.current || !priced.length) return; sent.current = true;
    const order: Omit<Order, "status"> = { no, at: now, lines: priced, total: sum.total, ask: sum.ask, customer: who };
    feel("tear"); setTorn(true);
    const win = window.open(waLink(message(order, siteConfig.url)), "_blank", "noopener"); void win;
    setTimeout(async () => {
      close();
      const ok = await ask({ title: "Did the bill go through?", body: "WhatsApp should have opened with it. Press send there, then tell me.", yes: "Yes, sent", no: "Not yet" });
      if (ok) { khata.set((v) => [{ ...order, status: "sent" }, ...v.filter((x) => x.no !== no)]); jhola.set([]); feel("till"); petals(null, 40); chit(`Bill ${no} is in your khata`, { action: { label: "Open", run: () => { router.push("/khata"); } } }); }
      else chit("Your jhola is as you left it", { action: { label: "Try again", run: () => open("jhola") } });
    }, 750);
  };
  if (items && !lines.length) return (
    <Sheet title="Your jhola" onClose={onClose}><div className="pb-4 text-center"><JholaArt className="live-hang mx-auto h-40" /><p className="mt-4 text-[1.2rem] font-bold">Nothing in it yet</p><p className="mx-auto mt-1 max-w-xs text-soft">Tap a yellow price tag anywhere in the shop and the thing drops in here.</p><div className="mt-5 flex justify-center gap-3"><Link href="/shop" onClick={onClose} className="btn">See the shelves</Link><button className="btn btn-plain" onClick={() => open("search")}>Ask Sahuji</button></div></div></Sheet>
  );
  const foot = items && (step === "bag"
    ? <div className="flex items-center gap-4"><p className="flex-1 leading-tight"><small className="block text-soft">{plural(sum.count, "thing")}</small><b className="text-[1.35rem] tabular-nums"><Roll>{rs(sum.ask)}</Roll></b></p><button className="btn btn-tag" onClick={() => setStep("bill")}>Write the bill<Icon name="arrow" size={19} /></button></div>
    : <div className="flex gap-3"><button className="btn btn-plain" onClick={() => setStep("bag")} aria-label="Back to the jhola"><Icon name="left" size={19} /></button><button className="btn btn-wa flex-1" onClick={send}><Icon name="talk" />Tear off and send on WhatsApp</button></div>);
  return (
    <Sheet title={step === "bag" ? "Your jhola" : "Your bill"} onClose={onClose} foot={foot}>
      {!items ? <Wait bad={bad} retry={retry} /> : step === "bag" ? <>
        <ul className="space-y-2.5">{lines.map((l) => { const p = items.find((x) => x.id === l.id); return p && <Row key={lineKey(l)} line={l} p={p} askPrice={priced.find((x) => x.id === l.id)?.ask} />; })}</ul>
        <div className="mt-3 flex items-center justify-between text-[.95rem] text-soft"><span className="md:hidden">Swipe a line to remove it</span><button className="link ml-auto min-h-11 text-sindoor!" onClick={async () => { if (await ask({ title: "Empty the jhola?", body: "Everything goes back on the shelves.", yes: "Empty it", no: "Keep it", danger: true })) { const old = jhola.get(); jhola.set([]); feel("drop"); chit("The jhola is empty", { action: { label: "Undo", run: () => jhola.set(old) } }); } }}>Empty it</button></div>
      </> : <div className="space-y-5">
        <div style={{ animation: torn ? "tear-off .8s cubic-bezier(.5,0,.8,.4) forwards" : "feed 1.1s steps(18) both" }}>
          <div ref={bill} data-nodrag className="bill touch-none" style={{ filter: "drop-shadow(0 4px 8px rgb(0 0 0/.18))" }}
            onPointerDown={(e) => { pull.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => { if (pull.current === null) return; const dy = Math.max(0, e.clientY - pull.current); e.currentTarget.style.transform = `translateY(${Math.min(60, dy * 0.6)}px) rotate(${Math.min(3, dy / 30)}deg)`; if (dy > 110) { pull.current = null; send(); } }} onPointerUp={(e) => { pull.current = null; e.currentTarget.style.transform = ""; }} onPointerCancel={(e) => { pull.current = null; e.currentTarget.style.transform = ""; }}>
            <p className="text-center font-sign text-[1.5rem] leading-tight">Sajilo Store</p><p className="text-center">Kathmandu, Nepal</p>
            <p className="mt-2 flex justify-between"><span>{no}</span><span>{new Date(now).toLocaleDateString("en-GB")}</span></p><div className="dash" />
            {priced.map((l, i) => <div key={i} className="mb-1.5"><p className="font-semibold">{l.name}</p>{l.options && <p className="text-[#55554f]">{l.options}</p>}<p className="flex justify-between"><span>{l.qty} x {rs(l.ask ?? l.price)}</span><span>{rs(l.qty * (l.ask ?? l.price))}</span></p></div>)}
            <div className="dash" />{sum.ask < sum.total && <><p className="flex justify-between"><span>Shelf price</span><s>{rs(sum.total)}</s></p><p className="flex justify-between"><span>Haggled</span><span>-{rs(sum.total - sum.ask)}</span></p></>}
            <p className="flex justify-between text-[1.15rem] font-bold"><span>{sum.ask < sum.total ? "ASKING" : "TOTAL"}</span><span>{rs(sum.ask)}</span></p><p className="flex justify-between"><span>Delivery</span><span>told in chat</span></p>
          </div>
        </div>
        <div className="space-y-3"><label className="block"><span className="mb-1 block font-semibold">Your name</span><input className="field" autoComplete="name" value={who.name} maxLength={60} onChange={(e) => customer.set({ ...who, name: e.target.value })} /></label>
          <label className="block"><span className="mb-1 block font-semibold">Where should it go?</span><input className="field" autoComplete="address-level2" placeholder="Area and city, like Kirtipur, Kathmandu" value={who.area} maxLength={120} onChange={(e) => customer.set({ ...who, area: e.target.value })} /></label>
          <Pick label="How would you like to pay?" value={who.pay} set={(pay) => customer.set({ ...who, pay })} options={["eSewa", "Khalti", "Bank transfer", "Cash on delivery"].map((v) => ({ value: v, label: v }))} />
          <label className="block"><span className="mb-1 block font-semibold">Anything else?</span><textarea className="field" rows={2} placeholder="Gift wrap, a date, a gate that sticks" value={who.note} maxLength={300} onChange={(e) => customer.set({ ...who, note: e.target.value })} /></label></div>
        <p className="text-[.95rem] text-soft">All of this can stay empty. Nothing is charged here. The shop replies with stock, delivery and the final price, and you pay after that. These details are kept on this device and sent only in your own message.</p>
      </div>}
    </Sheet>
  );
}
