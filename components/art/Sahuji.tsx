"use client";
import { useEffect, useRef } from "react";
export type Face = "calm" | "amused" | "thinking" | "hurt" | "happy" | "done" | "asleep";
const BROW: Record<Face, [string, string]> = {
  calm: ["M66 82q9-5 18 0", "M116 82q9-5 18 0"], amused: ["M66 78q9-6 18 1", "M116 82q9-3 18 1"], thinking: ["M66 84q9-1 18 2", "M116 78q9-7 18-1"],
  hurt: ["M66 79q10 0 18 7", "M116 86q8-7 18-7"], happy: ["M66 78q9-8 18-1", "M116 77q9-7 18 1"], done: ["M66 85h18", "M116 85h18"], asleep: ["M66 84q9 3 18 0", "M116 84q9 3 18 0"],
};
const MOUTH: Record<Face, string> = { calm: "M90 130q10 6 20 0", amused: "M88 129q14 9 24-3", thinking: "M92 132h14", hurt: "M90 136q10-9 20 0", happy: "M84 128q16 18 32 0z", done: "M90 132h20", asleep: "M94 131q6 5 12 0" };
/** Sahuji, the shopkeeper. His eyes follow the pointer, because he has seen people pocket things. */
export default function Sahuji({ face = "calm", className, body = true, say }: { face?: Face; className?: string; body?: boolean; /** What he is saying. When it changes, his mouth moves. */ say?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || !matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    const go = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height * 0.4), d = Math.hypot(x, y) || 1, k = Math.min(3.2, d / 60);
        el.style.setProperty("--ex", `${(x / d) * k}px`); el.style.setProperty("--ey", `${(y / d) * k}px`);
      });
    };
    addEventListener("pointermove", go, { passive: true });
    return () => { removeEventListener("pointermove", go); cancelAnimationFrame(raf); };
  }, []);
  const [bl, br] = BROW[face];
  return (
    <svg ref={ref} viewBox={body ? "0 0 200 230" : "34 14 132 142"} className={`sj ${className ?? ""}`} data-face={face} overflow="visible" aria-hidden="true">
      {body && <g>
        <path d="M22 230c2-46 26-66 78-66s76 20 78 66z" fill="#f4efe2" stroke="#20160f" strokeWidth="3" />
        <path d="M62 170 86 230H44c-6-20 2-48 18-60zM138 170l-24 60h42c6-20-2-48-18-60z" fill="#3a4148" stroke="#20160f" strokeWidth="3" />
        <path d="M100 178v52" stroke="#20160f" strokeWidth="2.500" /><circle cx="100" cy="192" r="2.500" /><circle cx="100" cy="208" r="2.500" />
        {face === "happy" && <g className="sj-arm" ><path d="M44 200Q14 186 16 146" fill="none" stroke="#20160f" strokeWidth="21" strokeLinecap="round" /><path d="M44 200Q14 186 16 146" fill="none" stroke="#f4efe2" strokeWidth="15" strokeLinecap="round" /><path d="M8 142q-6-16 0-26 4-4 5 3l1-9q3-6 6 0l1 8q3-6 6-1l-1 25q-8 8-18 0z" fill="#d69a6b" stroke="#20160f" strokeWidth="2.500" strokeLinejoin="round" /></g>}
        {face === "thinking" && <g className="sj-tea"><path d="M160 214q22-8 10-30" fill="none" stroke="#20160f" strokeWidth="19" strokeLinecap="round" /><path d="M160 214q22-8 10-30" fill="none" stroke="#f4efe2" strokeWidth="13" strokeLinecap="round" /><path d="M154 158h24l-3 28h-18z" fill="#c98241" stroke="#20160f" strokeWidth="3" /><path d="M154 158h24l-1 8h-22z" fill="#fff" stroke="#20160f" strokeWidth="2" /><circle cx="167" cy="186" r="9" fill="#d69a6b" stroke="#20160f" strokeWidth="2.500" /></g>}
        <path d="M84 150h32v18q-16 14-32 0z" fill="#b97a4e" stroke="#20160f" strokeWidth="3" />
      </g>}
      <g className="live-breathe"><g className="sj-head">
        <circle cx="47" cy="102" r="10" fill="#c98b5e" stroke="#20160f" strokeWidth="3" /><circle cx="153" cy="102" r="10" fill="#c98b5e" stroke="#20160f" strokeWidth="3" />
        <path d="M50 84c0-22 20-34 50-34s50 12 50 34v22c0 30-22 50-50 50s-50-20-50-50z" fill="#d69a6b" stroke="#20160f" strokeWidth="3" />
        {/* Dhaka topi, tilted as it should be */}<g className="sj-topi">
        <path d="M46 72C48 40 66 20 108 18c30 0 44 20 46 46-34-12-76-10-108 8z" fill="#f6f1e6" stroke="#20160f" strokeWidth="3" strokeLinejoin="round" />
        <g fill="#c62d1b"><path d="m62 54 6-6 6 6-6 6zM84 44l6-6 6 6-6 6zM108 40l6-6 6 6-6 6zM131 45l6-6 6 6-6 6z" /></g>
        <g fill="#0a5f64"><path d="m74 34 4-4 4 4-4 4zM98 28l4-4 4 4-4 4zM122 29l4-4 4 4-4 4z" /></g>
        <path d="M46 72c32-18 74-20 108-8l1 9c-36-11-78-9-110 9z" fill="#1d2a3a" stroke="#20160f" strokeWidth="3" strokeLinejoin="round" /></g>
        <g className="sj-brow" stroke="#2b2320" strokeWidth="4.500" fill="none" strokeLinecap="round"><path d={bl} /><path d={br} /></g>
        {face === "asleep" ? <g stroke="#20160f" strokeWidth="3" fill="none" strokeLinecap="round"><path d="M67 101q8 6 16 0M117 101q8 6 16 0" /></g> :
          <g className="live-blink">
            <circle cx="75" cy="100" r="11" fill="#fff" /><circle cx="125" cy="100" r="11" fill="#fff" />
            <g style={{ transform: "translate(var(--ex,0px),var(--ey,0px))" }}><circle cx="75" cy="100" r="5.500" fill="#20160f" /><circle cx="125" cy="100" r="5.500" fill="#20160f" /><circle cx="77" cy="98" r="1.700" fill="#fff" /><circle cx="127" cy="98" r="1.700" fill="#fff" /></g>
          </g>}
        <g fill="none" stroke="#20160f" strokeWidth="3"><circle cx="75" cy="100" r="14.500" /><circle cx="125" cy="100" r="14.500" /><path d="M89.500 98q10.500-6 21 0" /></g>
        <path d="M100 102q-8 12 0 14q5 0 6-3" fill="none" stroke="#9a5f39" strokeWidth="3" strokeLinecap="round" />
        <path key={say ?? face} className={say && face !== "asleep" && face !== "happy" ? "sj-talk" : undefined} d={MOUTH[face]} fill={face === "happy" ? "#fff" : "none"} stroke="#20160f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path className="sj-stache" d="M100 118c-8-3-22 0-27 9 10 3 20 1 27-4 7 5 17 7 27 4-5-9-19-12-27-9z" fill="#4a403a" stroke="#20160f" strokeWidth="2" />
        {face === "hurt" && <path className="sj-sweat" d="M142 112q6 9 0 13q-6-4 0-13z" fill="#6cc3dd" stroke="#20160f" strokeWidth="2" />}
      </g></g>
      {face === "asleep" && <g className="font-sign" fill="var(--sj-z, #fff)" fontSize="26">{[0, 1, 2].map((i) => <text key={i} className="sj-z" x={150 + i * 8} y={58 - i * 14} style={{ animationDelay: `${i}s` }}>z</text>)}</g>}
    </svg>
  );
}
