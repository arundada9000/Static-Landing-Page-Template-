"use client";
import { useEffect } from "react";
/** Marks the heading being read in the list beside the article */
export default function Toc() {
  useEffect(() => {
    const heads = [...document.querySelectorAll<HTMLElement>(".words h2[id]")]; let raf = 0;
    const mark = () => { raf = 0; let at = heads[0]?.id; for (const h of heads) if (h.getBoundingClientRect().top < innerHeight * 0.35) at = h.id; document.querySelectorAll(".toc a").forEach((a) => { if (a.getAttribute("href") === `#${at}`) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); };
    const on = () => { raf ||= requestAnimationFrame(mark); }; mark(); addEventListener("scroll", on, { passive: true }); return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
