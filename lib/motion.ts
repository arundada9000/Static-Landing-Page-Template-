"use client";
/**
 * Everything that moves because of scrolling or the pointer goes through here.
 *
 * Arrivals use the Web Animations API on elements that are already visible in
 * the HTML, so nothing is ever hidden from readers without script, from search
 * engines, or by a script that failed.
 *
 *   data-in="drop | pop | paint | cross | feed | stamp | flip | draw | act", each for one kind of thing: paper feeds, frames drop
 *   data-scroll   gets --p (all the way through), --e (entering) and --l (leaving), each 0 to 1
 *   data-sway     hangs from its top and swings when the page is scrolled fast
 *   data-stage    holds a product, which performs when noticed (lib/acts.ts)
 *   data-live     its loops rest while it is off screen
 */
export const moving = () => typeof document !== "undefined" && document.documentElement.dataset.motion === "on" && !matchMedia("(prefers-reduced-motion: reduce)").matches;
const OUT = "cubic-bezier(.22,.8,.3,1)", SPRING = "linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)";
type K = [Keyframe[], number, string?];
const MOVES: Record<string, K> = {
  pop: [[{ opacity: 0, scale: ".6" }, { opacity: 1, scale: "1" }], 800, SPRING],
  // Hung on a nail: drops a little, swings once
  drop: [[{ opacity: 0, translate: "0 -26px", transform: "rotate(-4deg)" }, { opacity: 1, translate: "0 0", transform: "rotate(2deg)", offset: 0.5 }, { transform: "rotate(0)", translate: "0 0" }], 700, "ease-out"],
  // A brush pulled from left to right
  paint: [[{ clipPath: "polygon(-2% -20%, -2% -20%, -8% 120%, -8% 120%)" }, { clipPath: "polygon(-2% -20%, 112% -20%, 104% 120%, -8% 120%)" }], 950, "cubic-bezier(.6,.05,.3,1)"],
  cross: [[{ backgroundSize: "0% 5px" }, { backgroundSize: "100% 5px" }], 520, "cubic-bezier(.7,0,.3,1)"],
  feed: [[{ clipPath: "inset(0 0 100% 0)", translate: "0 -18px" }, { clipPath: "inset(0 0 -30px 0)", translate: "0 0" }], 1700, "steps(26)"],
  stamp: [[{ opacity: 0, scale: "2.6", rotate: "-22deg" }, { opacity: 1, scale: ".92", rotate: "2deg", offset: 0.6 }, { scale: "1", rotate: "0deg" }], 460, "cubic-bezier(.5,0,.9,.6)"],
  // A calendar leaf falling into place
  flip: [[{ opacity: 0, transform: "perspective(700px) rotateX(-100deg)" }, { opacity: 1, transform: "perspective(700px) rotateX(18deg)", offset: 0.6 }, { transform: "perspective(700px) rotateX(0)" }], 900, "ease-out"],
};
const PICK = "[data-in],main .stamp";

function arrive(el: HTMLElement | SVGElement, n: number) {
  const kind = el.dataset.in || "stamp", delay = Math.min(n, 5) * 50;
  // An icon does its own trick once: the bell rings, the scale tips
  if (kind === "act") { const g = el.querySelector("svg"); if (g) { g.style.animation = "var(--act, i-hop) .8s .15s"; g.addEventListener("animationend", () => { g.style.animation = ""; }, { once: true }); } return; }
  if (kind === "draw") {
    el.querySelectorAll<SVGGeometryElement>("path,circle,rect,ellipse").forEach((p, i) => { if (!p.getTotalLength) return; const L = p.getTotalLength(); p.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L, fillOpacity: 0 }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0, fillOpacity: 0, offset: 0.7 }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0, fillOpacity: 1 }], { duration: 1100, delay: delay + i * 60, easing: "ease-in-out", fill: "backwards" }); }); return;
  }
  const [k, duration, easing = OUT] = MOVES[kind] ?? MOVES.stamp; el.animate(k, { duration, delay, easing, fill: "backwards" });
}

export function startMotion() {
  const app = document.getElementById("app")!, met = new WeakSet<Element>(), wait = new Set<Element>(); let first = document.documentElement.dataset.splash !== "on", at = location.pathname, since = -1e4;
  const go = (list: Element[]) => { const per = new Map<Element | null, number>(); list.forEach((e) => { const n = per.get(e.parentElement) ?? 0; per.set(e.parentElement, n + 1); if (moving()) arrive(e as HTMLElement, n); }); };
  const io = new IntersectionObserver((es) => { const now = es.filter((e) => e.isIntersecting).map((e) => e.target); now.forEach((e) => { io.unobserve(e); wait.delete(e); }); go(now); }, { rootMargin: "0px 0px -4% 0px" });
  const rest = new IntersectionObserver((es) => es.forEach((e) => { (e.target as HTMLElement).style.setProperty("--run", e.isIntersecting ? "running" : "paused"); }));

  // Scroll progress and swinging only ever touch what is on screen
  const linked = new Set<HTMLElement>(), swing = new Set<HTMLElement>();
  const near = new IntersectionObserver((es) => { es.forEach((e) => { const t = e.target as HTMLElement, s = t.hasAttribute("data-scroll") ? linked : swing; if (e.isIntersecting) s.add(t); else { s.delete(t); if (s === swing) t.style.transform = ""; } }); wake(); }, { rootMargin: "15% 0px" });
  let raf = 0, lastY = scrollY, lastT = 0, a = 0, v = 0, still = 0;
  const frame = (t: number) => {
    const dt = Math.min(0.04, (t - lastT) / 1000 || 0.016), dy = scrollY - lastY; lastT = t; lastY = scrollY;
    const H = innerHeight, on = moving(), c = (x: number) => String(Math.round(Math.max(0, Math.min(1, x)) * 1000) / 1000);
    const boxes = [...linked].map((e) => [e, e.getBoundingClientRect()] as const);
    boxes.forEach(([e, r]) => { e.style.setProperty("--p", c((H - r.top) / (H + r.height))); e.style.setProperty("--e", c((H - r.top) / (H * 0.62))); e.style.setProperty("--l", c(-r.top / r.height)); });
    // One pendulum for the whole shop, pushed by the scroll
    v += (-a * 95 - v * 5.2 + Math.max(-46, Math.min(46, dy)) * 26) * dt; a += v * dt; a = Math.max(-15, Math.min(15, a));
    // At rest nothing is written, so markup React has not reached yet stays as it was sent
    if (on && (a || v)) { let i = 0; for (const e of swing) { const k = Number(e.dataset.sway || 1) * (i++ % 2 ? 0.8 : 1); e.style.transform = `rotate(${(a * k).toFixed(2)}deg)`; } }
    still = !dy && Math.abs(a) < 0.04 && Math.abs(v) < 0.4 ? still + 1 : 0; raf = still > 6 ? 0 : requestAnimationFrame(frame);
  };
  const wake = () => { still = 0; if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(frame); } };

  const scan = () => {
    // After a change of page, what is already on screen simply stands there. Only scrolling brings things in.
    if (location.pathname !== at) { at = location.pathname; since = performance.now(); }
    const now: Element[] = [], quiet = first || performance.now() - since < 1200;
    app.querySelectorAll(PICK).forEach((e) => {
      if (met.has(e)) return; met.add(e);
      if (e.parentElement?.closest("[data-in]") && !e.hasAttribute("data-in")) return;
      const r = e.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { if (!quiet) now.push(e); } else if (r.top >= innerHeight || !r.height) { wait.add(e); io.observe(e); }
    });
    go(now); first = false;
    app.querySelectorAll("[data-live]").forEach((e) => { if (!met.has(e)) { met.add(e); rest.observe(e); } });
    app.querySelectorAll("[data-scroll],[data-sway]").forEach((e) => { if (!linkedOnce.has(e)) { linkedOnce.add(e); near.observe(e); } });
    [...linked, ...swing].forEach((e) => { if (!e.isConnected) { linked.delete(e); swing.delete(e); } });
  };
  const linkedOnce = new WeakSet<Element>(), mo = new MutationObserver(scan); scan(); mo.observe(app, { childList: true, subtree: true });

  // When scrolling stops, one product near the middle performs. Never two, and not the same one twice in a row.
  let calm = 0, last: Element | null = null;
  const settle = () => { clearTimeout(calm); calm = window.setTimeout(() => {
    if (!moving() || document.querySelector("[data-do],.scrim")) return; const H = innerHeight;
    const near = [...app.querySelectorAll("[data-stage]")].filter((e) => { if (e === last) return false; const r = e.getBoundingClientRect(), m = r.top + Math.min(r.height, r.width) / 2; return r.width > 0 && m > H * 0.25 && m < H * 0.72; });
    if (near.length) { last = near[Math.floor(Math.random() * near.length)]; last.dispatchEvent(new Event("act")); }
  }, 420); };
  // Buttons light up where they were pressed
  const press = (e: PointerEvent) => {
    const b = (e.target as Element).closest?.<HTMLElement>(".btn,.chip,.ios-row,.seg button"); if (!b || !moving()) return; const r = b.getBoundingClientRect();
    b.style.setProperty("--rx", `${e.clientX - r.left}px`); b.style.setProperty("--ry", `${e.clientY - r.top}px`); b.animate([{ "--rr": "0px", opacity: 0.5 }, { "--rr": `${Math.max(r.width, 80) * 1.25}px`, opacity: 0 }] as Keyframe[], { duration: 560, easing: "ease-out", pseudoElement: "::after" });
  };
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake); addEventListener("scroll", settle, { passive: true }); addEventListener("pointerdown", press);
  return () => { [io, rest, near, mo].forEach((o) => o.disconnect()); cancelAnimationFrame(raf); removeEventListener("scroll", wake); removeEventListener("resize", wake); removeEventListener("scroll", settle); clearTimeout(calm); removeEventListener("pointerdown", press); };
}

/** Marigold petals, thrown when something good happens */
export function petals(from?: Element | null, n = 26) {
  if (!moving()) return; const r = from?.getBoundingClientRect(), x = r ? r.left + r.width / 2 : innerWidth / 2, y = r ? r.top + r.height / 2 : innerHeight * 0.4;
  for (let i = 0; i < n; i++) {
    const e = document.createElement("i"), s = 9 + Math.random() * 13; e.style.cssText = `position:fixed;z-index:115;left:${x}px;top:${y}px;width:${s}px;height:${s * 0.72}px;pointer-events:none;border-radius:70% 30% 70% 30%;background:${["#f59a0c", "#ffc32b", "#d9660a", "#c62d1b"][i % 4]}`; document.body.append(e);
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 170, dx = Math.cos(a) * d, dy = Math.sin(a) * d - 110, turn = Math.random() * 900 - 450;
    void e.animate([{ transform: "translate(0,0) scale(.3)", opacity: 1, easing: "cubic-bezier(.1,.7,.4,1)" }, { transform: `translate(${dx}px,${dy}px) rotate(${turn / 2}deg)`, opacity: 1, offset: 0.35, easing: "cubic-bezier(.4,0,.7,1)" }, { transform: `translate(${dx * 1.35 + Math.sin(i) * 40}px,${dy + 420}px) rotate(${turn}deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 1100 }).finished.finally(() => e.remove());
  }
}
