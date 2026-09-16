"use client";
import { useLayoutEffect, useRef } from "react";
import { moving } from "./motion";
/** When the shelf is sorted or filtered, things are carried to their new place. Children need data-id. */
export function useRearrange<T extends HTMLElement>(order: string) {
  const ref = useRef<T>(null), was = useRef<{ w: number; at: Map<string, [number, number]> } | null>(null);
  useLayoutEffect(() => {
    const box = ref.current; if (!box) { was.current = null; return; }
    const old = was.current, at = new Map<string, [number, number]>(), kids = [...box.children] as HTMLElement[]; kids.forEach((k) => at.set(k.dataset.id!, [k.offsetLeft - box.offsetLeft, k.offsetTop - box.offsetTop])); was.current = { w: box.offsetWidth, at };
    if (!old || Math.abs(old.w - box.offsetWidth) > 30 || !moving()) return;
    const top = -box.getBoundingClientRect().top, seen = (y: number) => y > top - 420 && y < top + innerHeight + 420;
    let n = 0; kids.forEach((k) => {
      const [x, y] = at.get(k.dataset.id!)!, o = old.at.get(k.dataset.id!); if (!seen(y)) return;
      // Carried along the shelf if it was in sight, otherwise set down from the hand
      if (o && seen(o[1])) { const dx = o[0] - x, dy = o[1] - y; if (dx || dy) k.animate([{ transform: `translate(${dx}px,${dy}px)`, zIndex: 2 }, { transform: `translate(${dx * 0.45}px,${dy * 0.45 - 16}px) rotate(${dx > 0 ? -1.5 : 1.5}deg)`, zIndex: 2, offset: 0.5 }, { transform: "none", zIndex: 2 }], { duration: 440 + Math.min(200, Math.hypot(dx, dy) / 6), easing: "cubic-bezier(.4,0,.2,1)" }); }
      else k.querySelector(".goods-pic")?.animate([{ transform: "translateY(-22px)" }, { transform: "none", offset: 0.55, easing: "ease-out" }, { transform: "scale(1.02,.97)", offset: 0.72 }, { transform: "none" }], { duration: 380, delay: Math.min(n++, 6) * 35, easing: "ease-in", fill: "backwards" });
    });
  }, [order]);
  return ref;
}
