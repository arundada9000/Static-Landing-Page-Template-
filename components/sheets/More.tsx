"use client";
import Link from "next/link"; import Sheet from "../ui/Sheet"; import Icon from "../art/Icon"; import { open } from "@/lib/state"; import { flipLight } from "../shell/Boot"; import { developer } from "@/config/site"; import { feel } from "@/lib/feel";
const tiles: [string, string, string, string][] = [["/haggle", "haggle", "Haggle", "#b4530f"], ["/patro", "patro", "Patro", "#a5231a"], ["/khata", "khata", "Khata", "#7a1440"], ["/compare", "scale", "Compare", "#2c5aa8"], ["/blog", "news", "Notices", "#2f6132"], ["/help", "help", "Help", "#0a5f64"]];
export default function More({ onClose }: { onClose: () => void }) {
  const row = (href: string, icon: string, label: string) => <Link href={href} className="ios-row" onClick={onClose}><Icon name={icon} className="text-link" /><b className="flex-1 font-semibold">{label}</b><Icon name="right" size={18} className="text-soft" /></Link>;
  return (
    <Sheet title="Behind the counter" onClose={onClose}>
      <div className="grid grid-cols-3 gap-3">{tiles.map(([h, i, l, c], n) => <Link key={h} href={h} onClick={() => { feel("tick"); onClose(); }} className="grid justify-items-center gap-2 rounded-2xl p-3.5 font-bold text-white transition-transform active:scale-95" style={{ background: c, animationDelay: `${n * 35}ms` }}><Icon name={i} size={30} />{l}</Link>)}</div>
      <div className="mt-4 grid grid-cols-2 gap-3"><button className="btn btn-plain" onClick={flipLight}><Icon name="moon" />Day or night</button><button className="btn btn-plain" onClick={() => open("settings")}><Icon name="paint" />Settings</button></div>
      <div className="ios-group mt-4">{row("/contact", "talk", "Contact the shop")}{row("/about", "shop", "About the shop")}{row("/install", "install", "Install on this phone")}{row("/privacy", "eye", "Privacy")}{row("/terms", "pen", "Terms")}</div>
      <Link href="/developer" onClick={onClose} className="card mt-4 flex items-center gap-3 p-4"><span className="grid size-12 place-items-center rounded-full bg-tag text-[#2b1d00]"><Icon name="person" /></span><span className="flex-1 leading-tight"><b>{developer.name}</b><small className="block text-[.93rem] text-soft">built this shop</small></span><Icon name="right" size={18} /></Link>
    </Sheet>
  );
}
