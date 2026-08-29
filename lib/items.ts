"use client";
import { useEffect } from "react";
import { createSignal } from "./store";
import type { Item } from "./types";
/** The slim catalogue, fetched once and only when a sheet or page needs it */
const cache = createSignal<Item[] | null>(null); const failed = createSignal(false);
let going: Promise<void> | null = null;
export function loadItems() {
  if (cache.get()) return Promise.resolve();
  failed.set(false);
  return (going ??= fetch("/items.json").then((r) => { if (!r.ok) throw 0; return r.json(); }).then((j) => cache.set(j)).catch(() => failed.set(true)).finally(() => { going = null; }));
}
export const getItems = () => cache.get();
export function useItems() {
  const items = cache.use(), bad = failed.use();
  useEffect(() => { void loadItems(); }, []);
  return { items, bad, retry: loadItems };
}
