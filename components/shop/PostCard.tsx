import Link from "next/link"; import type { Post } from "@/lib/blog";
const tint = ["#ffe08a", "#bfe3dc", "#f8c6c0", "#cfdcf5"];
export default function PostCard({ p, i }: { p: Post; i: number }) {
  return <article data-in="drop" style={{ "--i": i % 3 } as React.CSSProperties}><Link href={`/blog/${p.slug}`} className="slip group relative flex h-full min-h-48 flex-col rounded-sm p-5 pt-8 text-[#10262b] shadow-[0_8px_14px_-6px_rgb(0_0_0/.35)]" style={{ background: tint[i % 4], rotate: `${[-1.1, 0.7, -0.5, 1][i % 4]}deg` }}><i className="absolute top-2.5 left-1/2 size-4 -translate-x-1/2 rounded-full bg-[#c62d1b] shadow-[1px_3px_3px_rgb(0_0_0/.4),inset_2px_2px_2px_rgb(255_255_255/.45)]" /><h3 className="text-[1.4rem] leading-tight group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{p.title}</h3><p className="mt-2 flex-1 leading-snug">{p.description}</p><p className="mt-4 text-[.93rem] font-semibold">{p.kind}, {p.minutes} min read</p></Link></article>;
}
