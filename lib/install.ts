"use client";
import { createSignal } from "./store";
interface PromptEvent extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }
export const installEvent = createSignal<PromptEvent | null>(null);
let caught = false;
export function catchInstall() {
  if (caught) return; caught = true;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent.set(e as PromptEvent); });
  addEventListener("appinstalled", () => installEvent.set(null));
}
export const isInstalled = () => matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
export const isApple = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
