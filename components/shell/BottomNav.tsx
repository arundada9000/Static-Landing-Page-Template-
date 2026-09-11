"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRef } from "react";
import Icon from "../art/Icon";
import { JholaArt } from "../art/Things";
import { aside, jhola, menu, open } from "@/lib/state";
import Slide from "../ui/Slide";
import { feel } from "@/lib/feel";

/** The counter. The jhola sits in the middle of it and fills up as you shop. */
export default function BottomNav() {
  const path = usePathname(), router = useRouter(), lines = jhola.use(), kept = aside.use().length, n = lines.reduce((s, l) => s + l.qty, 0);
  const p = useRef<{ y: number; t?: ReturnType<typeof setTimeout>; used: boolean }>({ y: 0, used: false });
  const tab = (href: string, icon: string, label: string, badge = 0) => {
    const on = href === "/" ? path === "/" : path.startsWith(href) || (href === "/shop" && path.startsWith("/shelf"));
    return <Link href={href} aria-current={on ? "page" : undefined} onClick={() => feel("tick")} className={`relative grid flex-1 content-center justify-items-center gap-0.5 pt-1 text-[.8rem] font-semibold transition-colors active:scale-95 ${on ? "text-link" : "text-soft"}`}>
      <span data-plate className={`relative grid h-8 w-14 place-items-center rounded-lg transition-[background,transform] duration-300 ${on ? "text-[#2b1d00]" : ""}`}><Icon name={icon} />{badge > 0 && <b key={badge} className="a-pop absolute -top-1 right-1 min-w-5 rounded-full bg-[#b52717] px-1 text-center text-[.72rem] leading-5 text-white">{badge}</b>}</span>{label}
    </Link>;
  };
  const end = () => clearTimeout(p.current.t);
  return (
    <nav aria-label="Bottom" className="bottom-nav fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] md:hidden" style={{ boxShadow: "0 -6px 0 -1px var(--steel), 0 -7px 0 var(--steel-d), 0 -14px 24px -8px rgb(0 0 0 / .3)" }}>
      <div className="relative flex h-[var(--nav)] items-stretch px-1"><Slide at={path} />
        {tab("/", "shop", "Shop")}{tab("/shop", "shelves", "Shelves")}
        <button data-jhola className="relative z-[1] -mt-7 grid w-[76px] touch-none justify-items-center select-none" aria-label={`Open jhola, ${n} inside`}
          onPointerDown={(e) => { p.current = { y: e.clientY, used: false, t: setTimeout(() => { p.current.used = true; feel("open"); const x = innerWidth / 2 - 128, y = innerHeight - 380; menu.set({ x, y, title: "From the counter", items: [
            { label: "Khata, your orders", icon: "khata", run: () => router.push("/khata") }, { label: "Patro, your dates", icon: "patro", run: () => router.push("/patro") }, { label: "Compare on the scale", icon: "scale", run: () => router.push("/compare") }, { label: "Ask Sahuji", icon: "search", run: () => open("search") }, { label: "Open jhola", icon: "jhola", run: () => open("jhola") }] }); }, 430) }; }}
          onPointerMove={(e) => { if (!p.current.used && e.buttons && p.current.y - e.clientY > 26) { p.current.used = true; end(); feel("open"); open("jhola"); } }}
          onPointerUp={end} onPointerCancel={end} onContextMenu={(e) => e.preventDefault()} onClick={() => { if (!p.current.used) { feel("open"); open("jhola"); } }}>
          <JholaArt fill={lines.length} className="h-[66px] transition-transform active:scale-90" />
          <span className="text-[.8rem] font-bold text-ink">Jhola</span>
          {n > 0 && <b key={n} className="a-pop absolute top-1 right-1 min-w-6 rounded-full border-2 border-paper bg-[#b52717] px-1 text-center text-[.8rem] leading-5 text-white">{n}</b>}
        </button>
        {tab("/wishlist", "aside", "Aside", kept)}
        <button className="grid flex-1 content-center justify-items-center gap-0.5 pt-1 text-[.8rem] font-semibold text-soft active:scale-95" onClick={() => { feel("open"); open("more"); }}><span className="grid h-8 place-items-center"><Icon name="more" /></span>More</button>
      </div>
    </nav>
  );
}
