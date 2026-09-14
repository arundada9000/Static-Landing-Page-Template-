"use client";
import { useEffect, useRef, useState } from "react";
import { ACT_MS, actOf, type Act as Kind } from "@/lib/acts";
import { moving } from "@/lib/motion";

const K = "#20160f", line = { fill: "none", stroke: K, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const at = (s: number, more?: React.CSSProperties) => ({ animationDelay: `${s}s`, ...more });
const star = "M0-9Q1-1 9 0Q1 1 0 9Q-1 1-9 0Q-1-1 0-9Z";
/** The props each act needs on stage. The photo itself is moved by acts.css. */
const STAGE: Partial<Record<Kind, React.ReactNode>> = {
  flower: [12, 30, 47, 63, 80, 91].map((x, i) => <g key={x} transform={`translate(${x} ${18 + (i % 3) * 9})`}><path className="a-petal" style={at(0.25 + i * 0.17)} d="M0 0Q4-8 13-4Q13 5 0 0Z" fill={["#e8567f", "#ffc32b", "#f7a8bd"][i % 3]} stroke={K} strokeWidth=".9" /></g>),
  sprout: <>{[[-1, 9], [1, 91]].map(([d, x]) => <g key={x}><path className="a-draw" pathLength={1} d={`M${x} 104C${x - d * 7} 82 ${x + d * 5} 66 ${x - d * 2} 40`} {...line} stroke="#2f7a3a" strokeWidth="3" />{[86, 70, 54].map((y, i) => <path key={y} className={`a-leaf ${(i % 2 ? -d : d) < 0 ? "l" : ""}`} style={at(0.35 + i * 0.28)} d={(i % 2 ? -d : d) < 0 ? `M${x} ${y}q4-12 14-11q0 12-14 11z` : `M${x} ${y}q-4-12-14-11q0 12 14 11z`} fill="#4c9a56" stroke={K} strokeWidth="1.300" />)}</g>)}</>,
  sparkle: [[62, 36, 1.3], [38, 52, 0.8], [55, 62, 1], [73, 57, 0.7]].map(([x, y, s], i) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path className="a-star" style={at(i * 0.32)} d={star} fill="#fff" stroke={K} strokeWidth=".7" /></g>),
  ribbon: <g fill="none" stroke={K} strokeWidth="7.500" strokeLinecap="round" strokeLinejoin="round">{[K, "#c62d1b"].map((c, i) => <g key={c} stroke={c} strokeWidth={i ? 5 : 7.5}><path className="a-tie" pathLength={1} d="M50-4V104" /><path className="a-tie" style={at(0.2)} pathLength={1} d="M-4 50H104" /><path className="a-tie" style={at(0.6)} pathLength={1} d="M50 50C32 26 20 40 28 49S44 53 50 50C68 26 80 40 72 49S56 53 50 50" /></g>)}</g>,
  flash: <><rect className="a-flash" width="100" height="100" fill="#fff" /><path className="a-focus" d="M14 30V14H30M70 14H86V30M86 70V86H70M30 86H14V70" {...line} stroke="#fff" strokeWidth="3" /></>,
  watch: <g transform="translate(76 76)"><circle r="17" fill="#fffef6" stroke={K} strokeWidth="2.500" />{[0, 90, 180, 270].map((r) => <path key={r} d="M0-14V-11" stroke={K} strokeWidth="2" transform={`rotate(${r})`} />)}<path className="a-hour" d="M0 2V-8" {...line} strokeWidth="2.600" /><path className="a-tick" d="M0 4V-12" {...line} stroke="#c62d1b" strokeWidth="1.700" /><circle r="1.800" fill={K} /></g>,
  hanger: <path className="a-hook" d="M50 9C50 5 56 5 56 1C56-4 46-4 46 1M50 9L24 20H76Z" {...line} strokeWidth="2.600" stroke="#fff" />,
  steps: [[12, 91], [31, 82], [50, 91], [69, 82], [88, 91]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y}) rotate(90)`}><g className="a-step" style={at(i * 0.3)} fill="#fff" stroke={K} strokeWidth="1"><path d="M0-8C4-8 4-3 3 0H-3C-4-3-4-8 0-8ZM-2.700 2H2.700C3 7-3 7-2.700 2Z" /></g></g>),
  sound: <g>{[8, 17, 26, 35, 44, 53, 62, 71, 80, 89].map((x, i) => <rect key={x} className="a-bar" style={at(-i * 0.37, { animationDuration: `${0.42 + (i % 4) * 0.13}s` })} x={x} y="68" width="5" height="28" rx="2" fill={i % 3 ? "#ffc32b" : "#c62d1b"} stroke={K} strokeWidth="1.200" />)}</g>,
  strings: <><g fill="none" stroke="#fff" strokeWidth=".8">{[47, 48.6, 50.2, 51.8, 53.4, 55].map((x, i) => <path key={x} className="a-string" style={at(i * 0.09)} d={`M${x} -4V84`} />)}</g>{[24, 52, 79].map((x, i) => <g key={x} transform={`translate(${x} 34)`}><path className="a-note" style={at(0.3 + i * 0.3)} d="M0 0V-12L7-14V-3M0 0a3 2.400 0 1 1-2-2M7-3a3 2.400 0 1 1-2-2" fill="#ffc32b" stroke={K} strokeWidth="1.300" /></g>)}</>,
  keys: <g fontFamily="var(--font-bill),monospace" fontSize="8" fontWeight="700" textAnchor="middle">{[..."namaste"].map((c, i) => <g key={i} className="a-key" style={at(0.15 + i * 0.2)}><rect x={5 + i * 13} y="80" width="11.500" height="13" rx="2.500" fill="#fffef6" stroke={K} strokeWidth="1.400" /><text x={10.8 + i * 13} y="89" fill={K}>{c}</text></g>)}</g>,
  bulb: <><defs><radialGradient id="lit"><stop offset="0" stopColor="#ffe9a3" stopOpacity=".85" /><stop offset=".45" stopColor="#ffc94d" stopOpacity=".38" /><stop offset="1" stopColor="#ffc94d" stopOpacity="0" /></radialGradient></defs><rect className="a-dark" width="100" height="100" fill="#0b1417" /><circle className="a-glow" cx="50" cy="42" r="62" fill="url(#lit)" /></>,
  charge: <g transform="translate(58 78)"><rect width="32" height="15" rx="3" fill="#fffef6" stroke={K} strokeWidth="2" /><rect x="33" y="4.500" width="3" height="6" fill={K} />{[0, 1, 2, 3].map((i) => <rect key={i} className="a-cell" style={at(0.3 + i * 0.4)} x={3 + i * 7} y="3" width="5" height="9" rx="1" fill={i ? "#2e9e57" : "#c62d1b"} />)}</g>,
  steam: <g {...line} stroke="#fff" strokeWidth="3.500">{[38, 50, 62].map((x, i) => <path key={x} className="a-steam" style={at(i * 0.28)} pathLength={1} d={`M${x} 42C${x - 8} 33 ${x + 8} 26 ${x} 15S${x + 5} 3 ${x} -4`} />)}</g>,
  beans: [9, 23, 36, 49, 62, 75, 89].map((x, i) => <g key={x} transform={`translate(${x} ${92 - (i % 2) * 5})`}><g className="a-bean" style={at((i * 0.37) % 1)}><ellipse rx="6" ry="4.200" fill="#6b3f1d" stroke={K} strokeWidth="1.300" /><path d="M-4.500 0Q0-2.500 0 0T4.500 0" fill="none" stroke={K} strokeWidth="1.100" /></g></g>),
  pour: <path className="a-liquid" d="M-60 8Q-45 0-30 8T0 8T30 8T60 8T90 8T120 8T150 8V120H-60Z" fill="var(--liquid,#d9b21e)" fillOpacity=".5" stroke={K} strokeWidth="1.500" />,
  slice: <g stroke="#fff" strokeWidth="2" strokeLinecap="round">{[24, 42, 60, 78].map((x, i) => <path key={x} className="a-cut" style={at(0.1 + i * 0.36)} pathLength={1} d={`M${x + 8} 12L${x - 8} 90`} />)}</g>,
  rise: [[26, 74, 5], [46, 66, 7], [66, 74, 4], [57, 82, 3], [36, 84, 3]].map(([x, y, r], i) => <circle key={x} className="a-bubble" style={at(0.5 + i * 0.24)} cx={x} cy={y} r={r} fill="#fffef6" fillOpacity=".7" stroke={K} strokeWidth="1.300" />),
  unroll: <g className="a-roll"><rect x="-13" y="-2" width="13" height="104" fill="#a4623a" stroke={K} strokeWidth="1.800" /><path d="M-9-2V102M-5-2V102" stroke={K} strokeWidth=".8" opacity=".5" /></g>,
  breeze: <g {...line} stroke="#fff" strokeWidth="2.600">{[26, 44, 62, 80].map((y, i) => <path key={y} className="a-wind" style={at(i * 0.22)} pathLength={1} d={`M4 ${y}H${62 + (i % 2) * 14}q12 0 10-9t-10-3`} />)}</g>,
  bell: <g transform="translate(50 50)">{[0, 1, 2].map((i) => <circle key={i} className="a-ring" style={at(i * 0.3)} r="16" fill="none" stroke="#ffc32b" strokeWidth="3" />)}</g>,
  belt: <><rect y="90" width="100" height="10" fill="#2a3438" /><path className="a-belt" d="M-40 95H140" stroke="#ffc32b" strokeWidth="3" strokeDasharray="10 10" /></>,
  scribble: <><path className="a-draw slow" pathLength={1} d="M14 80Q18 66 22 78T32 78Q36 66 40 78T50 76Q54 70 57 78T68 76Q74 68 78 78T90 74" {...line} stroke="#1d4f91" strokeWidth="2.600" /><g className="a-pen"><path d="M0 0L3-9L13-25L18-22L8-6Z" fill="#ffc32b" stroke={K} strokeWidth="1.400" strokeLinejoin="round" /></g></>,
  glare: <path className="a-glare" d="M-40-10H-14L-50 110H-76Z" fill="#fff" fillOpacity=".75" />,
  cards: [["#c62d1b", -12], ["#1d4f91", 0], ["#ffc32b", 12]].map(([c, r], i) => <g key={c} transform={`translate(50 104) rotate(${r})`}><rect className="a-card" style={at(0.1 + i * 0.16)} x="-19" y="-42" width="38" height="25" rx="3" fill={c as string} stroke={K} strokeWidth="1.600" /></g>),
};

/** Sits inside a photo. The nearest [data-stage] is what has to be pointed at, or scrolled to. */
export default function Act({ id, category, greet }: { id: string; category: string; /** Performs once by itself, for the product's own page */ greet?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null), [run, setRun] = useState(0), kind = actOf(id, category);
  useEffect(() => {
    const stage = ref.current!.closest<HTMLElement>("[data-stage]")!; let off = 0, wait = 0, busy = false;
    const stop = () => { clearTimeout(off); busy = false; delete stage.dataset.do; setRun(0); };
    const play = () => { if (!moving() || busy) return; busy = true; stage.dataset.do = kind; setRun((n) => n + 1); off = window.setTimeout(stop, ACT_MS); };
    // A short pause first, so crossing the shelf with the pointer does not set everything off
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") { clearTimeout(wait); wait = window.setTimeout(play, 110); } }, leave = () => clearTimeout(wait);
    stage.addEventListener("pointerenter", enter); stage.addEventListener("pointerleave", leave); stage.addEventListener("act", play); if (greet) wait = window.setTimeout(play, 700);
    return () => { clearTimeout(wait); stop(); stage.removeEventListener("pointerenter", enter); stage.removeEventListener("pointerleave", leave); stage.removeEventListener("act", play); };
  }, [kind, greet]);
  return <span ref={ref} className="act" aria-hidden="true">{run > 0 && STAGE[kind] && <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">{STAGE[kind]}</svg>}</span>;
}
