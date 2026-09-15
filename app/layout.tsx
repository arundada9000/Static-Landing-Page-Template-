import type { Metadata, Viewport } from "next";
import { Mukta, Spline_Sans_Mono, Yatra_One } from "next/font/google";
import "./globals.css";
import "./acts.css";
import { developer, siteConfig as s } from "@/config/site";
import Header from "@/components/shell/Header";
import Footer from "@/components/shell/Footer";
import BottomNav from "@/components/shell/BottomNav";
import Ladder from "@/components/shell/Ladder";
import Boot from "@/components/shell/Boot";
import Host from "@/components/sheets/Host";
import Layers from "@/components/ui/Layers";
import Logo from "@/components/art/Logo";

const sign = Yatra_One({ weight: "400", subsets: ["latin"], variable: "--f-sign", display: "swap" });
const text = Mukta({ weight: ["400", "600", "700", "800"], subsets: ["latin"], variable: "--f-text", display: "swap" });
const bill = Spline_Sans_Mono({ weight: ["400", "600"], subsets: ["latin"], variable: "--f-bill", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(s.url),
  title: { default: `${s.name}: ${s.tagline.toLowerCase()}`, template: `%s | ${s.name}` },
  description: s.description, applicationName: s.name, authors: [{ name: developer.name, url: developer.site }], creator: developer.name,
  verification: { google: s.googleVerification }, alternates: { types: { "application/rss+xml": "/feed.xml" } },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icons/icon-192.png", sizes: "192x192" }], apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: s.name, statusBarStyle: "black-translucent" }, formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#0a5f64", width: "device-width", initialScale: 1, viewportFit: "cover" };

/** Runs before first paint: the right paint, day or night, and whether to roll the shutter up */
const boot = `(function(){var r=document.documentElement,p={};try{p=JSON.parse(localStorage.getItem('sajilo_prefs'))||{}}catch(e){}
var q=function(m){return matchMedia(m).matches},m=p.motion!==false&&!q('(prefers-reduced-motion: reduce)');r.classList.add('js');
r.dataset.paint=p.paint||'teal';r.dataset.light=p.light==='night'||((!p.light||p.light==='auto')&&q('(prefers-color-scheme: dark)'))?'night':'day';r.dataset.motion=m?'on':'off';r.dataset.cursor=p.cursor===false?'off':'on';
try{if(m&&!sessionStorage.getItem('sajilo_open')){sessionStorage.setItem('sajilo_open','1');r.dataset.splash='on';setTimeout(function(){delete r.dataset.splash},1500)}}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sign.variable} ${text.variable} ${bill.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <div id="splash" className="slats-big" aria-hidden="true"><div className="grid justify-items-center gap-3"><span className="grid size-28 place-items-center rounded-[26px] bg-[#e4eeec]"><Logo size={88} /></span><span className="sign text-[2.6rem]">Sajilo Store</span></div></div>
        <div id="app">
          <a href="#main" className="sr-only z-[60] rounded-lg bg-tag px-4 py-3 font-bold text-[#2b1d00] focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to the shop</a>
          <Header />{children}<Footer /><BottomNav /><Ladder />
        </div>
        <Host /><Layers /><Boot />
      </body>
    </html>
  );
}
