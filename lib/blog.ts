import "server-only";
import { readFileSync, readdirSync } from "node:fs"; import { join } from "node:path";
export interface Post { slug: string; title: string; description: string; date: string; kind: string; shelf?: string; goods: string[]; minutes: number; body: string; faq: [string, string][] }
/** Articles are Markdown files in content/blog with a few lines of front matter */
const ORDER = ["how-to-order-on-whatsapp", "how-to-haggle-in-nepal", "gift-by-budget"];
const dir = join(process.cwd(), "content/blog");
export const posts: Post[] = readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
  const [, head, body] = readFileSync(join(dir, f), "utf8").replace(/\r/g, "").match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/)!;
  const h = Object.fromEntries(head.split("\n").map((l) => { const i = l.indexOf(":"); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
  const faq = [...(body.split("\n## Quick questions\n")[1] ?? "").matchAll(/### (.+)\n+([^#]+)/g)].map((m) => [m[1].trim(), plain(m[2]).trim()] as [string, string]);
  return { slug: f.slice(0, -3), title: h.title, description: h.description, date: h.date, kind: h.kind, shelf: h.shelf, goods: h.goods?.split(",").map((x) => x.trim()) ?? [], minutes: Math.max(1, Math.round(body.split(/\s+/).length / 210)), body, faq };
}).sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title));
function rank(p: Post) { const i = ORDER.indexOf(p.slug); return i < 0 ? 99 : i; }
export function plain(md: string) { return md.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*`>]/g, "").replace(/\n+/g, " "); }
