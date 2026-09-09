"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import Logo from "../art/Logo";
/** A product photo with a shimmer while it loads and the shop's bag if it never does */
export default function Photo({ className = "", alt, ...p }: ImageProps) {
  const [s, set] = useState<"wait" | "ok" | "bad">("wait");
  if (s === "bad") return <span className="absolute inset-0 grid place-items-center bg-sunk" role="img" aria-label={alt}><Logo size={64} className="opacity-40" /></span>;
  return <Image {...p} alt={alt} ref={(el) => { if (el?.complete && el.naturalWidth && s === "wait") set("ok"); }} onLoad={() => set("ok")} onError={() => set("bad")} className={`object-cover ${s === "wait" ? "skel" : ""} ${className}`} draggable={false} />;
}
