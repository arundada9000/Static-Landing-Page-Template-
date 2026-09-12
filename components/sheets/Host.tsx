"use client";
import dynamic from "next/dynamic";
import { sheet, close } from "@/lib/state";
const S = {
  jhola: dynamic(() => import("./Jhola")), peek: dynamic(() => import("./Peek")), options: dynamic(() => import("./Peek")), haggle: dynamic(() => import("./Haggle")), search: dynamic(() => import("./Search")),
  settings: dynamic(() => import("./Settings")), keys: dynamic(() => import("./Keys")), more: dynamic(() => import("./More")), tour: dynamic(() => import("./Tour")), install: dynamic(() => import("./Install")), occasion: dynamic(() => import("./OccasionSheet")), share: dynamic(() => import("./More")),
};
export default function Host() {
  const s = sheet.use(); if (!s) return null;
  const C = S[s.name] as React.ComponentType<{ id?: string; onClose: () => void; quick?: boolean }>;
  return <C key={s.name + (s.id ?? "")} id={s.id} onClose={() => { if (sheet.get() === s) close(); }} quick={s.name === "options"} />;
}
