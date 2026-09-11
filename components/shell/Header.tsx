"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../art/Logo";
import Icon from "../art/Icon";
import Slide from "../ui/Slide";
import { jhola, open } from "@/lib/state";
import { flipLight } from "./Boot";
import { feel } from "@/lib/feel";

export const nav = [["/shop", "Shelves"], ["/haggle", "Haggle"], ["/patro", "Patro"], ["/blog", "Notice board"], ["/help", "Help"], ["/developer", "Developer"]] as const;
export default function Header() {
  const path = usePathname(), n = jhola.use().reduce((s, l) => s + l.qty, 0);
  return (
    <header className="slats sticky top-0 z-50 pt-[env(safe-area-inset-top)] text-white" style={{ boxShadow: "0 5px 0 var(--steel), 0 7px 0 var(--steel-d), 0 14px 18px -6px rgb(0 0 0 / .35)" }}>
      <div className="wrap flex h-[var(--header)] items-center gap-1">
        <Link href="/" data-live className="group mr-auto flex items-center gap-2.5 rounded-md" aria-label="Sajilo Store, shop front">
          <span className="grid size-11 place-items-center rounded-[10px] bg-[#e4eeec] transition-transform duration-300 group-hover:-rotate-6 group-active:scale-90"><Logo size={36} /></span>
          <span className="sign text-[1.5rem] leading-none">Sajilo Store</span>
        </Link>
        <nav aria-label="Main" className="relative hidden items-center lg:flex"><Slide at={path} className="rounded-md!" />
          {nav.map(([href, label]) => { const on = path === href || path.startsWith(href + "/"); return <Link key={href} href={href} aria-current={on ? "page" : undefined} className={`relative rounded-md px-3 py-2 font-semibold transition-colors ${on ? "text-[#2b1d00]" : "hover:bg-white/15"}`}>{label}</Link>; })}
        </nav>
        <button className="icon-btn ml-1" aria-label="Search the shop" data-say="Ask Sahuji" onClick={() => { feel("open"); open("search"); }}><Icon name="search" /></button>
        <button className="icon-btn hidden! sm:grid!" aria-label="Switch day and night" data-say="Day or night" onClick={flipLight}><Icon name="moon" /></button>
        <button className="icon-btn" aria-label="Shop settings" data-say="Paint and settings" onClick={() => { feel("open"); open("settings"); }}><Icon name="paint" /></button>
        <button data-jhola className="relative ml-1 hidden min-h-11 items-center gap-2 rounded-[10px] bg-tag px-3.5 font-bold text-[#2b1d00] transition-transform hover:-translate-y-0.5 active:scale-95 md:flex" onClick={() => { feel("open"); open("jhola"); }} aria-label={`Open jhola, ${n} inside`}><Icon name="jhola" />Jhola{n > 0 && <span key={n} className="a-pop min-w-6 rounded-full bg-[#7d1408] px-1.5 text-center text-[.9rem] text-white tabular-nums">{n}</span>}</button>
      </div>
    </header>
  );
}
