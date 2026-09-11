"use client";
import { feel } from "./feel";
import type { Item } from "./types";
import { addLine, chit, dropLine, menu, open, scale, toggleAside, type MenuItem } from "./state";
import { firstChoices, lineKey } from "./order";
import { siteConfig, waLink } from "@/config/site";

/** Fires a little parcel from the element into the jhola */
export function flyToJhola(from?: Element | null, img?: string) {
  const to = [...document.querySelectorAll("[data-jhola]")].find((e) => (e as HTMLElement).offsetParent !== null);
  if (!to) return;
  const bump = () => { to.classList.remove("a-bump"); void (to as HTMLElement).offsetWidth; to.classList.add("a-bump"); };
  if (!from || !img || document.documentElement.dataset.motion !== "on" || matchMedia("(prefers-reduced-motion: reduce)").matches) return bump();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), s = 72;
  const el = document.createElement("img"); el.src = img; el.alt = "";
  el.style.cssText = `position:fixed;z-index:110;left:${a.left + a.width / 2 - s / 2}px;top:${a.top + a.height / 2 - s / 2}px;width:${s}px;height:${s}px;object-fit:cover;border-radius:12px;border:3px solid var(--tag);pointer-events:none`;
  document.body.append(el);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  el.animate([{ transform: "scale(.6)" }, { transform: `translate(${dx * 0.35}px,${Math.min(dy * 0.35, 0) - 90}px) scale(1) rotate(-14deg)`, offset: 0.4 }, { transform: `translate(${dx}px,${dy}px) scale(.18) rotate(20deg)`, opacity: 0.9 }], { duration: 620, easing: "cubic-bezier(.5,0,.4,1)" }).finished.finally(() => { el.remove(); bump(); });
}
export function putIn(p: Item, options?: Record<string, string>, qty = 1, from?: Element | null, img?: string) {
  const line = { id: p.id, options: options ?? firstChoices(p), qty };
  addLine(line); feel("bag"); flyToJhola(from, img);
  chit(`${p.name} is in your jhola`, { note: options || !p.options.length ? undefined : `With ${Object.values(line.options).join(", ")}`, action: { label: "Open", run: () => open("jhola") } });
  return lineKey(line);
}
export function keepAside(p: { id: string; name: string }) {
  const on = toggleAside(p.id); feel(on ? "tag" : "tick");
  chit(on ? `${p.name} is kept aside` : `${p.name} is back on the shelf`, { action: { label: "Undo", run: () => { toggleAside(p.id); } } });
}
export function weigh(p: { id: string; name: string }, go: (href: string) => void) {
  const v = scale.get();
  if (!v.includes(p.id)) scale.set([...v.slice(-1), p.id]);
  feel("drop");
  if (scale.get().length === 2) go("/compare"); else chit(`${p.name} is on the scale`, { note: "Put one more thing on to compare", action: { label: "See it", run: () => go("/compare") } });
}
export async function copy(text: string, said = "Copied") {
  try { await navigator.clipboard.writeText(text); feel("tick"); chit(said); } catch { feel("no"); chit("Your browser would not let me copy that", { tone: "bad" }); }
}
export async function share(title: string, path: string, text?: string) {
  const url = new URL(path, location.origin).href;
  if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title, text, url }); } catch { /* closed */ } } else void copy(url, "Link copied");
}
export const askAbout = (p: { id: string; name: string }) =>
  window.open(waLink(`Namaste! I have a question about ${p.name}\n${siteConfig.url}/shop/${p.id}\n\n`), "_blank", "noopener");
export function goodsMenu(p: Item, x: number, y: number, isAside: boolean, go: (href: string) => void) {
  const items: MenuItem[] = [
    { label: "Quick look", icon: "eye", run: () => open("peek", p.id) },
    { label: "Put in jhola", icon: "jhola", run: () => { if (p.options.length) open("options", p.id); else putIn(p); } },
    { label: isAside ? "Back on the shelf" : "Keep aside", icon: isAside ? "asideOff" : "aside", run: () => keepAside(p) },
    ...(siteConfig.maxHaggle > 0 ? [{ label: "Haggle", icon: "haggle", run: () => open("haggle", p.id) }] : []),
    { label: "Put on the scale", icon: "scale", run: () => weigh(p, go) },
    { label: "Share", icon: "share", run: () => void share(p.name, `/shop/${p.id}`, p.line) },
    { label: "Open in a new tab", icon: "open", run: () => { window.open(`/shop/${p.id}`, "_blank", "noopener"); } },
  ];
  feel("open"); menu.set({ x, y, title: p.name, items });
}
export function removeWithUndo(line: { id: string; options: Record<string, string>; qty: number }, name: string) {
  dropLine(lineKey(line)); feel("drop");
  chit(`${name} is back on the shelf`, { action: { label: "Undo", run: () => { addLine(line); feel("bag"); } } });
}
