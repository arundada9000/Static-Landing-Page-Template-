"use client";
import type { ProductOption } from "@/lib/types";
import { Pick } from "../ui/bits";
export default function Options({ options, value, set }: { options: ProductOption[]; value: Record<string, string>; set: (v: Record<string, string>) => void }) {
  return <div className="space-y-4">{options.map((o) => <Pick key={o.id} label={o.name} value={value[o.id] ?? o.choices[0]} set={(c) => set({ ...value, [o.id]: c })} options={o.choices.map((c) => ({ value: c, label: c }))} />)}</div>;
}
