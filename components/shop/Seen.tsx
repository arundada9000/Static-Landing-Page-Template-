"use client";
import Goods from "./Goods"; import { useItems } from "@/lib/items"; import { seen } from "@/lib/state";
export default function Seen({ not }: { not: string }) {
  const { items } = useItems(), ids = seen.use().filter((x) => x !== not).slice(0, 4), list = ids.flatMap((id) => items?.find((p) => p.id === id) ?? []); if (list.length < 2) return null;
  return <section className="mt-16"><h2 className="text-[1.9rem]">You picked these up earlier</h2><div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">{list.map((p, i) => <Goods key={p.id} p={p} i={i} />)}</div></section>;
}
