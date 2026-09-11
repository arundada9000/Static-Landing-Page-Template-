"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { chit, close, menu, occasions, open, prefs, setPref, sheet, type Paint } from "@/lib/state";
import { feel } from "@/lib/feel";
import { due } from "@/lib/patro";
import { catchInstall } from "@/lib/install";
import { startMotion } from "@/lib/motion";

export const paints: Paint[] = ["teal", "rickshaw", "fewa", "gurans", "sal", "ink"];
export function flipLight() {
  const night = document.documentElement.dataset.light === "night";
  const go = () => setPref("light", night ? "day" : "night"); feel("tick");
  const d = document as Document & { startViewTransition?: (f: () => void) => void };
  if (d.startViewTransition && prefs.get().motion) d.startViewTransition(() => { go(); applyPrefs(); }); else go();
}
function applyPrefs() {
  const p = prefs.get(), r = document.documentElement;
  const night = p.light === "night" || (p.light === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  r.dataset.paint = p.paint; r.dataset.light = night ? "night" : "day"; r.dataset.cursor = p.cursor ? "on" : "off";
  r.dataset.motion = p.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "on" : "off";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(r).getPropertyValue("--paint").trim());
}
/** Everything that has to run once per visit, and draws nothing */
export default function Boot() {
  const router = useRouter(), path = usePathname(), g = useRef(0);
  useEffect(() => {
    applyPrefs(); const off = prefs.subscribe(applyPrefs), mq = matchMedia("(prefers-color-scheme: dark)"); mq.addEventListener("change", applyPrefs);
    catchInstall();
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") navigator.serviceWorker.register("/sw.js").then((r) => {
      r.addEventListener("updatefound", () => { const w = r.installing; w?.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) chit("The shop has been rearranged", { note: "A newer version is ready", action: { label: "Reload", run: () => location.reload() } }); }); });
    }).catch(() => {});
    const offl = () => chit("The road is closed", { note: "You are offline. Shelves you have opened still work.", tone: "bad" }), onl = () => chit("The road is open again");
    addEventListener("offline", offl); addEventListener("online", onl);
    // Reminders: once a day, while the shop is open in a tab
    const remind = setTimeout(() => {
      const list = due(occasions.get(), new Date()), day = new Date().toDateString(); if (!list.length) return;
      try { if (localStorage.getItem("sajilo_nudged") === day) return; localStorage.setItem("sajilo_nudged", day); } catch { return; }
      const { o, days } = list[0], when = days === 0 ? "is today" : days === 1 ? "is tomorrow" : `is in ${days} days`;
      feel("bell"); chit(`${o.title} ${when}`, { action: { label: "Find a gift", run: () => router.push("/patro") }, ms: 9000 });
      if (prefs.get().alerts && "Notification" in window && Notification.permission === "granted") navigator.serviceWorker?.ready.then((r) => r.showNotification(`${o.title} ${when}`, { body: "Sahuji remembered. Want to look for something?", icon: "/icons/icon-192.png", data: "/patro" })).catch(() => {});
    }, 2600);
    return () => { off(); mq.removeEventListener("change", applyPrefs); removeEventListener("offline", offl); removeEventListener("online", onl); clearTimeout(remind); };
  }, [router]);

  useEffect(() => startMotion(), []);
  useEffect(() => { close(); menu.set(null); const t = setTimeout(() => navigator.serviceWorker?.controller?.postMessage({ page: path }), 1500); return () => clearTimeout(t); }, [path]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (!sheet.get()) open("search"); return; }
      if (e.ctrlKey || e.metaKey || e.altKey || t.closest("input,textarea,[contenteditable]") || !prefs.get().keys || sheet.get() || menu.get()) return;
      const k = e.key.toLowerCase();
      if (Date.now() - g.current < 1200) {
        const to = { h: "/", s: "/shop", k: "/khata", w: "/wishlist", p: "/patro", b: "/blog", d: "/developer" }[k]; g.current = 0;
        if (to) { e.preventDefault(); feel("tick"); router.push(to); return; }
      }
      const run: Record<string, () => void> = {
        g: () => { g.current = Date.now(); }, "/": () => open("search"), j: () => open("jhola"), n: flipLight, "?": () => open("keys"), t: () => scrollTo({ top: 0 }),
        p: () => { const i = paints.indexOf(prefs.get().paint); setPref("paint", paints[(i + 1) % paints.length]); feel("tick"); },
      };
      if (run[k]) { e.preventDefault(); run[k](); }
    };
    // Right click on an empty part of the shop. Fields, links and selected text keep their own menu.
    const ctx = (e: MouseEvent) => {
      const t = e.target as HTMLElement; if (e.defaultPrevented || t.closest("input,textarea,a") || !matchMedia("(hover: hover)").matches || String(getSelection() ?? "").trim()) return;
      e.preventDefault(); feel("open");
      menu.set({ x: e.clientX, y: e.clientY, items: [
        { label: "Ask Sahuji", icon: "search", run: () => open("search") }, { label: "Open jhola", icon: "jhola", run: () => open("jhola") }, { label: "All shelves", icon: "shelves", run: () => router.push("/shop") },
        { label: "Day or night", icon: "moon", run: flipLight }, { label: "Repaint the shop", icon: "paint", run: () => open("settings") }, { label: "Keys and gestures", icon: "keys", run: () => open("keys") },
      ] });
    };
    addEventListener("keydown", key); addEventListener("contextmenu", ctx);
    return () => { removeEventListener("keydown", key); removeEventListener("contextmenu", ctx); };
  }, [router]);
  return null;
}
