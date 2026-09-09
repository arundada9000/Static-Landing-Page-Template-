"use client";
/** Unsplash resizes its own photos, so nothing has to go through a server of ours */
export default function loader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("https://images.unsplash.com/")) return src.startsWith("http") ? src : `${src}?w=${width}`;
  return `${src}?w=${width}&q=${quality ?? 70}&auto=format&fit=crop`;
}
