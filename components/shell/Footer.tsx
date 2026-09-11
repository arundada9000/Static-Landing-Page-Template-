import Link from "next/link";
import { developer, siteConfig } from "@/config/site";
import { shelves } from "@/lib/shelves";
import { Marigolds } from "../art/Things";
import Clock from "./Clock";
const cols: [string, [string, string][]][] = [
  ["Shelves", [["/shop", "Everything"], ...shelves.map((s) => [`/shelf/${s.slug}`, s.name] as [string, string])]],
  ["On the counter", [["/haggle", "Haggle with Sahuji"], ["/compare", "Compare on the scale"], ["/patro", "Patro, your dates"], ["/khata", "Khata, your orders"], ["/wishlist", "Kept aside"], ["/install", "Install the shop"]]],
  ["Ask", [["/help", "How to use the shop"], ["/blog", "Notice board"], ["/contact", "Contact"], ["/about", "About the shop"], ["/changelog", "What changed"], ["/privacy", "Privacy"], ["/terms", "Terms"]]],
];
/** The shutter, pulled down and painted, the way shops advertise after closing */
export default function Footer() {
  return (
    <footer data-scroll data-live className="mt-24 text-white [&_a]:underline-offset-4 [&_a:hover]:underline"><div className="slats-big foot-shutter">
      <Marigolds className="block h-11 w-full" n={60} />
      <div className="wrap grid gap-10 pt-6 pb-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="sign text-[clamp(2.6rem,7vw,3.6rem)] leading-[1.05]" lang="ne">{siteConfig.nameNe}</p>
          <p className="mt-3 max-w-xs text-[1.05rem]">{siteConfig.tagline}. Orders go to WhatsApp <a className="font-bold underline" href={`https://wa.me/${siteConfig.contact.whatsapp}`}>{siteConfig.contact.phone}</a></p>
          <Clock />
        </div>
        {cols.map(([t, links]) => <nav key={t} aria-label={t}><h2 className="sign mb-2 text-[1.35rem]">{t}</h2><ul>{links.map(([h, l]) => <li key={h}><Link href={h} className="inline-flex min-h-9 items-center pointer-coarse:min-h-11">{l}</Link></li>)}</ul></nav>)}
      </div>
      <div className="bg-paint-d">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
          <p>Designed and built by <Link href="/developer" className="font-bold text-tag">{developer.name}</Link>, frontend developer and UI/UX designer in Kathmandu.</p>
          <ul className="flex flex-wrap gap-x-5">{developer.social.slice(0, 6).map((s) => <li key={s.name}><a href={s.href} target="_blank" rel="me noopener" className="inline-flex min-h-11 items-center">{s.name}</a></li>)}</ul>
        </div>
      </div>
    </div></footer>
  );
}
