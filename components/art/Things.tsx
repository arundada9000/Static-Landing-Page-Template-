"use client";
import { useEffect, useRef } from "react";
import { moving } from "@/lib/motion";
/** A cloth bag that gets fuller with what is in it */
export function JholaArt({ fill = 0, className }: { fill?: number; className?: string }) {
  const n = Math.min(4, fill);
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden="true">
      {n > 0 && <path className="bag-in" d="M34 50V26h20v24z" fill="#d99a00" stroke="#20160f" strokeWidth="3" />}
      {n > 1 && <g className="bag-in"><path d="M66 50c0-20 4-30 12-34 8 8 10 18 8 34z" fill="#3b7a3e" stroke="#20160f" strokeWidth="3" /><path d="M78 18v30" stroke="#20160f" strokeWidth="2" /></g>}
      {n > 2 && <g className="bag-in"><rect x="50" y="20" width="16" height="32" rx="4" fill="#2c5aa8" stroke="#20160f" strokeWidth="3" /><path d="M54 13h8v8h-8z" fill="#fff" stroke="#20160f" strokeWidth="3" /></g>}
      {n > 3 && <circle className="bag-in" cx="32" cy="38" r="12" fill="#c62d1b" stroke="#20160f" strokeWidth="3" />}
      <g key={fill} className={`bag-body ${fill ? "bag-rock" : ""}`}><path d="M36 54C36 16 46 5 60 5s24 11 24 49" fill="none" stroke="#7d1408" strokeWidth="7" strokeLinecap="round" />
      <path d={`M12 48h96l${-7 + n} 70a7 7 0 0 1-7 6H26a7 7 0 0 1-7-6z`} fill="#0a5f64" stroke="#20160f" strokeWidth="3" />
      <g fill="#ffc32b"><path d="m24 66 6-6 6 6-6 6zM42 66l6-6 6 6-6 6zM60 66l6-6 6 6-6 6zM78 66l6-6 6 6-6 6z" /></g><path d="M16 78h88M17 54h90" stroke="#ffc32b" strokeWidth="2.500" /></g>
    </svg>
  );
}
/** rock makes it wobble before it settles, which a real one does every time */
export function Scale({ tilt = 0, className, rock }: { tilt?: number; className?: string; rock?: boolean }) {
  const beam = useRef<SVGSVGElement>(null);
  useEffect(() => { if (!rock || !moving()) return; const g = beam.current!.querySelectorAll<SVGGElement>("[data-part]"), rad = Math.PI / 180, o = { duration: 1700, easing: "ease-in-out" }, w = [0, 1.7, 0.45, 1.3, 0.82, 1.06, 1]; g[0].animate(w.map((k) => ({ transform: `rotate(${(tilt || 6) * k * (tilt ? 1 : k - 1)}deg)` })), o); [-1, 1].forEach((d, i) => g[i + 1].animate(w.map((k) => ({ transform: `translateY(${Math.sin((tilt || 6) * k * (tilt ? 1 : k - 1) * rad) * 100 * d}px)` })), o)); }, [rock, tilt]);
  const y = Math.sin((tilt * Math.PI) / 180) * 100;
  const t = { transition: "transform .9s var(--ease-spring)" };
  return (
    <svg ref={beam} viewBox="0 0 280 170" className={className} aria-hidden="true">
      <path d="M134 34h12v116h-12z" fill="var(--steel-d)" stroke="#20160f" strokeWidth="3" /><path d="M96 150h88l8 14H88z" fill="var(--steel)" stroke="#20160f" strokeWidth="3" />
      <g data-part style={{ ...t, transform: `rotate(${tilt}deg)`, transformOrigin: "140px 34px" }}><path d="M36 30h208v8H36z" fill="#d99a00" stroke="#20160f" strokeWidth="3" /><path d="m140 34-5-20h10z" fill="#c62d1b" /></g>
      <circle cx="140" cy="34" r="8" fill="#ffc32b" stroke="#20160f" strokeWidth="3" />
      {[[40, -y], [240, y]].map(([x, d]) => <g key={x} data-part style={{ ...t, transform: `translateY(${d}px)` }}><path d={`M${x} 34 ${x - 32} 96M${x} 34 ${x + 32} 96`} stroke="#20160f" strokeWidth="2.500" /><path d={`M${x - 38} 95h76q-6 22-38 22t-38-22z`} fill="#ffc32b" stroke="#20160f" strokeWidth="3" /></g>)}
    </svg>
  );
}
export function Bulb({ className }: { className?: string }) {
  return <svg viewBox="0 0 40 90" className={className} aria-hidden="true"><path d="M20 0v44" stroke="#20160f" strokeWidth="2.500" /><path d="M13 42h14v11H13z" fill="#20160f" /><circle cx="20" cy="66" r="14" fill="#c9b98a" stroke="#20160f" strokeWidth="2.500" /><circle className="bulb-glow" cx="20" cy="66" r="12.700" fill="#ffe08a" /><path d="m15 60 3 6 2-5 2 5 3-6" fill="none" stroke="#b57800" strokeWidth="2" /></svg>;
}
export function Tea({ className }: { className?: string }) {
  return <svg viewBox="0 0 60 80" className={className} aria-hidden="true"><g stroke="var(--steel)" strokeWidth="3" fill="none" strokeLinecap="round">{[20, 30, 40].map((x) => <path key={x} className="live-steam" d={`M${x} 20q-5-6 0-10t0-9`} />)}</g><path d="M12 26h36l-5 50H17z" fill="#fff" fillOpacity=".55" stroke="#20160f" strokeWidth="3" /><path d="M14.500 40h31L42 74H18z" fill="#b5703a" /></svg>;
}
export function Marigolds({ n = 26, className }: { n?: number; className?: string }) {
  return <svg viewBox={`0 0 ${n * 20} 46`} preserveAspectRatio="xMidYMin slice" className={`garland loop ${className ?? ""}`} aria-hidden="true"><path d={`M0 6${Array.from({ length: n / 2 }, () => "q20 30 40 0").join("")}`} fill="none" stroke="#3b7a3e" strokeWidth="2.500" />{Array.from({ length: n * 2 }, (_, i) => { const t = (i % 4) / 4, y = 6 + 60 * t * (1 - t); return <g key={i} fill={i % 3 ? "#f59a0c" : "#ffc32b"} stroke="#b35b00" strokeWidth="1"><circle cx={i * 10} cy={y} r="6.500" /><circle cx={i * 10} cy={y} r="2.500" fill="#d9660a" stroke="none" /></g>; })}</svg>;
}
