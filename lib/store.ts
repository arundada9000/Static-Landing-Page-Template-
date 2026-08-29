"use client";
import { useSyncExternalStore } from "react";
/**
 * A very small store that lives in localStorage. The server and the first
 * client render both see `initial`, so nothing mismatches on hydration, and
 * other tabs stay in step through the storage event.
 */
export function createStore<T>(key: string, initial: T, revive: (raw: unknown) => T = (r) => r as T) {
  let value = initial, loaded = false;
  const subs = new Set<() => void>();
  const read = () => {
    try { const raw = localStorage.getItem(key); value = raw ? revive(JSON.parse(raw)) : initial; } catch { value = initial; }
  };
  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true; read();
    window.addEventListener("storage", (e) => { if (e.key === key || e.key === null) { read(); subs.forEach((f) => f()); } });
  };
  const get = () => { load(); return value; };
  const set = (next: T | ((v: T) => T)) => {
    load();
    value = typeof next === "function" ? (next as (v: T) => T)(value) : next;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked: keep going in memory */ }
    subs.forEach((f) => f());
  };
  const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
  const use = () => useSyncExternalStore(subscribe, get, () => initial);
  return { get, set, use, subscribe };
}
/** Same idea, without the storage */
export function createSignal<T>(initial: T) {
  let value = initial; const subs = new Set<() => void>();
  const get = () => value;
  return {
    get, set: (v: T) => { value = v; subs.forEach((f) => f()); },
    use: () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, get, () => initial),
  };
}
const noop = () => () => {};
/** false on the server and during hydration, true afterwards */
export const useReady = () => useSyncExternalStore(noop, () => true, () => false);
export function useMedia(query: string) {
  return useSyncExternalStore(
    (f) => { const m = matchMedia(query); m.addEventListener("change", f); return () => m.removeEventListener("change", f); },
    () => matchMedia(query).matches, () => false);
}
