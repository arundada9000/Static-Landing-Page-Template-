"use client";
import Link from "next/link"; import { useEffect, useState } from "react"; import { jhola, khata } from "@/lib/state"; import { useItems } from "@/lib/items"; import { feel } from "@/lib/feel"; import { plural } from "@/lib/format"; import Sahuji from "../art/Sahuji"; import Icon from "../art/Icon";
/** Offline page. The shutter is down, but it has the little door every shutter has. */
export default function Closed() {
  const [door, setDoor] = useState(false), [cached, setCached] = useState<string[]>([]), bag = jhola.use(), book = khata.use(), { items } = useItems();
  useEffect(() => {
    if ("caches" in window) void (async () => { const out = new Set<string>(); for (const k of await caches.keys()) if (k.startsWith("sajilo-pages")) for (const r of await (await caches.open(k)).keys()) { const m = new URL(r.url).pathname.match(/^\/shop\/([^/]+)$/); if (m) out.add(m[1]); } setCached([...out].slice(-6)); })();
    const back = () => { if (location.pathname !== "/offline") location.reload(); }; addEventListener("online", back); return () => removeEventListener("online", back);
  }, []);
  const known = cached.map((id) => items?.find((p) => p.id === id)).filter((p) => !!p);
  return <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr]">
    <div><h1 className="text-[clamp(2.3rem,6vw,3.8rem)]">The road is closed</h1><p className="mt-3 max-w-md text-[1.15rem] text-soft">There is no internet, and this page was not saved on your device. The shop comes back by itself when the road opens.</p>
      <div className="mt-6 flex flex-wrap gap-3"><button className="btn" onClick={() => { feel("tick"); location.reload(); }}>Try the road again</button><Link href="/" className="btn btn-plain">Shop front</Link></div>
      <ul className="ios-group mt-7 max-w-md border border-line"><li><Link href="/khata" className="ios-row"><Icon name="khata" className="text-link" /><b className="flex-1">Khata</b>{plural(book.length, "bill")}</Link></li><li><Link href="/patro" className="ios-row"><Icon name="patro" className="text-link" /><b className="flex-1">Patro</b>Your dates</Link></li><li><Link href="/haggle" className="ios-row"><Icon name="haggle" className="text-link" /><b className="flex-1">Haggle</b>He never closes</Link></li></ul>
      <p className="mt-3 text-soft">{bag.length ? `${plural(bag.length, "thing")} safe in your jhola.` : "Your jhola is empty, but it still works."}</p>
      {known.length > 0 && <><h2 className="mt-6 text-[1.4rem]">Shelves you have already seen</h2><ul className="mt-2 flex flex-wrap gap-2">{known.map((p) => <li key={p.id}><Link href={`/shop/${p.id}`} className="chip">{p.name}</Link></li>)}</ul></>}</div>
    <div className="slats-big relative mx-auto h-[26rem] w-full max-w-md overflow-hidden rounded-t-lg border-x-8 border-t-[22px] border-[var(--steel-d)]"><p className="sign pt-8 text-center text-[2.8rem]" lang="ne">बन्द</p>
      <button onClick={() => { setDoor(!door); feel(door ? "shut" : "shutter"); }} aria-expanded={door} aria-label={door ? "Close the small door" : "Knock on the small door"} className="absolute bottom-0 left-1/2 h-56 w-40 -translate-x-1/2 overflow-hidden border-4 border-b-0 border-[var(--steel-d)] bg-[#1a120b]"><Sahuji face={door ? "calm" : "asleep"} className="absolute inset-x-2 -bottom-3" /><span className="slats absolute inset-0 origin-left transition-transform duration-700" style={{ transform: door ? "perspective(600px) rotateY(-100deg)" : undefined }}><i className="absolute top-1/2 right-3 size-4 rounded-full border-2 border-[#20160f] bg-tag" /></span></button>
      <p className="absolute top-32 inset-x-0 mx-auto w-fit rounded-md bg-paper px-4 py-1.5 font-semibold" role="status">{door ? "Still here. Just no road." : "Knock on the small door"}</p></div>
  </div>;
}
