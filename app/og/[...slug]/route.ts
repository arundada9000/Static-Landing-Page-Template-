import { card, goodsCard } from "@/lib/card"; import { allProducts, getProduct } from "@/lib/catalogue"; import { shelves } from "@/lib/shelves"; import { rs } from "@/lib/format"; import { posts } from "@/lib/blog"; import { developer } from "@/config/site"; import { pageCards } from "@/lib/seo";
export const dynamic = "force-static"; export const dynamicParams = false;
export const generateStaticParams = () => [...Object.keys(pageCards).map((p) => ({ slug: [p] })), { slug: ["developer"] }, ...shelves.map((s) => ({ slug: ["shelf", s.slug] })), ...posts.map((p) => ({ slug: ["blog", p.slug] })), ...allProducts.map((p) => ({ slug: ["shop", p.id] }))];
export async function GET(_: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const [a, b] = (await params).slug;
  if (a === "shop" && b) { const p = getProduct(b)!; return goodsCard({ name: p.name, price: rs(p.price), was: p.originalPrice ? rs(p.originalPrice) : undefined, photo: p.images[0] }); }
  if (a === "shelf") { const s = shelves.find((x) => x.slug === b)!; return card(s.name, s.line); }
  if (a === "blog" && b) { const p = posts.find((x) => x.slug === b)!; return card(p.title, `${p.kind}, ${p.minutes} min read`); }
  return a === "developer" ? card(`${developer.name} built this shop`, developer.role) : card(...pageCards[a]);
}
