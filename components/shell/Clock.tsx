"use client";
import { useEffect, useState } from "react";
/** Kathmandu time, and what that means for a reply */
export default function Clock({ plain }: { plain?: boolean }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { const tick = () => setNow(new Date()); const s = setTimeout(tick, 0), i = setInterval(tick, 15000); return () => { clearTimeout(s); clearInterval(i); }; }, []);
  const t = now?.toLocaleTimeString("en-GB", { timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit" }), h = t ? +t.slice(0, 2) : 12;
  if (plain) return <time className="tabular-nums">{t ?? "--:--"}</time>;
  return <p className="mt-4 inline-block rounded-lg bg-black/25 px-3 py-2"><time className="font-bill text-[1.15rem] font-semibold text-tag tabular-nums">{t ?? "--:--"}</time> in Kathmandu. {h >= 22 || h < 7 ? "Send the bill anyway, it will be read in the morning." : "A good hour to send a message."}</p>;
}
