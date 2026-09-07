"use client";
import { open, type SheetName } from "@/lib/state"; import { feel } from "@/lib/feel";
/** A button for server pages that opens one of the sheets */
export default function OpenBtn({ name, className = "btn", children }: { name: SheetName; className?: string; children: React.ReactNode }) {
  return <button className={className} onClick={() => { feel("open"); open(name); }}>{children}</button>;
}
