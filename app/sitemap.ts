import type { MetadataRoute } from "next"; import { listed } from "@/lib/catalogue"; import { shelves } from "@/lib/shelves"; import { posts } from "@/lib/blog"; import { abs } from "@/lib/seo";
/** Next writes these values into the XML as they are, so an & has to be escaped here */
export default function sitemap(): MetadataRoute.Sitemap {
  const p = (path: string, priority: number, more = {}) => ({ url: abs(path), priority, ...more });
  return [p("", 1), p("/shop", 0.9), ...shelves.map((s) => p(`/shelf/${s.slug}`, 0.8)), ...listed.map((x) => p(`/shop/${x.id}`, 0.7, { images: x.images.map((i) => `${i}?w=1200&amp;q=75`) })), p("/blog", 0.8), ...posts.map((x) => p(`/blog/${x.slug}`, 0.7, { lastModified: x.date })),
    ...["/haggle", "/patro", "/help", "/developer", "/about", "/install", "/contact"].map((x) => p(x, 0.6)), ...["/changelog", "/privacy", "/terms"].map((x) => p(x, 0.3))];
}
