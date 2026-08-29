"use client";
import { createSignal, createStore } from "./store";
import type { Deal, Line, Order } from "./order";
import { lineKey } from "./order";
import type { Occasion } from "./patro";

export type Paint = "teal" | "rickshaw" | "fewa" | "gurans" | "sal" | "ink";
export interface Prefs {
  paint: Paint; light: "auto" | "day" | "night"; sound: boolean; haptics: boolean; motion: boolean;
  cursor: boolean; keys: boolean; toured: boolean; view: "shelf" | "list"; alerts: boolean;
}
export const defaultPrefs: Prefs = {
  paint: "teal", light: "auto", sound: true, haptics: true, motion: true, cursor: true, keys: true, toured: false, view: "shelf", alerts: false,
};
export const prefs = createStore<Prefs>("sajilo_prefs", defaultPrefs, (r) => ({ ...defaultPrefs, ...(r as object) }));
export const setPref = <K extends keyof Prefs>(k: K, v: Prefs[K]) => prefs.set((p) => ({ ...p, [k]: v }));

/** Reads bags saved by the first version of the shop, which stored whole products */
type OldLine = { product?: { id: string }; selectedOptions?: Record<string, string>; quantity?: number };
export const jhola = createStore<Line[]>("shop_cart_v1", [], (r) =>
  (Array.isArray(r) ? r : []).flatMap((x: Line & OldLine) =>
    x.product ? [{ id: x.product.id, options: x.selectedOptions ?? {}, qty: x.quantity ?? 1 }] : x.id ? [{ id: x.id, options: x.options ?? {}, qty: Math.max(1, x.qty | 0) }] : []));
export const aside = createStore<string[]>("shop_wishlist_v1", [], (r) => (Array.isArray(r) ? r.filter((x) => typeof x === "string") : []));
export const deals = createStore<Record<string, Deal>>("sajilo_deals", {});
export const khata = createStore<Order[]>("sajilo_khata", []);
export const occasions = createStore<Occasion[]>("sajilo_occasions", []);
export const seen = createStore<string[]>("sajilo_seen", []);
export const scale = createStore<string[]>("sajilo_scale", []);
export const customer = createStore("sajilo_customer", { name: "", area: "", note: "", pay: "" });

export const MAX_QTY = 99;
export const addLine = (l: Line) => jhola.set((v) => {
  const k = lineKey(l), i = v.findIndex((x) => lineKey(x) === k);
  return i < 0 ? [...v, l] : v.map((x, n) => (n === i ? { ...x, qty: Math.min(MAX_QTY, x.qty + l.qty) } : x));
});
export const setQty = (key: string, qty: number) =>
  jhola.set((v) => v.map((x) => (lineKey(x) === key ? { ...x, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : x)));
export const dropLine = (key: string) => jhola.set((v) => v.filter((x) => lineKey(x) !== key));
export const toggleAside = (id: string) => {
  const on = !aside.get().includes(id);
  aside.set((v) => (on ? [id, ...v] : v.filter((x) => x !== id)));
  return on;
};
export const markSeen = (id: string) => seen.set((v) => [id, ...v.filter((x) => x !== id)].slice(0, 12));

/* ── What is on screen right now ─────────────────────────────── */
export type SheetName = "jhola" | "peek" | "haggle" | "settings" | "keys" | "search" | "more" | "tour" | "install" | "share" | "occasion" | "options";
export const sheet = createSignal<{ name: SheetName; id?: string } | null>(null);
export const open = (name: SheetName, id?: string) => sheet.set({ name, id });
export const close = () => sheet.set(null);

export interface Chit { id: number; text: string; note?: string; tone?: "ok" | "bad"; action?: { label: string; run: () => void }; ms: number }
export const chits = createSignal<Chit[]>([]);
let n = 0;
export function chit(text: string, o: Partial<Omit<Chit, "id" | "text">> = {}) {
  const id = ++n;
  chits.set([...chits.get().slice(-1), { id, text, ms: o.action ? 6000 : 3200, ...o }]);
  return id;
}
export const dropChit = (id: number) => chits.set(chits.get().filter((c) => c.id !== id));

export interface Ask { title: string; body?: string; yes: string; no?: string; danger?: boolean; done: (ok: boolean) => void }
export const asking = createSignal<Ask | null>(null);
/** An iPhone style alert that answers with a promise */
export const ask = (a: Omit<Ask, "done">) =>
  new Promise<boolean>((res) => asking.set({ ...a, done: (ok) => { asking.set(null); res(ok); } }));

export interface MenuItem { label: string; icon: string; run: () => void; danger?: boolean }
export const menu = createSignal<{ x: number; y: number; title?: string; items: MenuItem[] } | null>(null);
