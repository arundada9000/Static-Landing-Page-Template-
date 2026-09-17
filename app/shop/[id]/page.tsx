import { ViewTransition } from "react";
import Link from "next/link"; import { notFound } from "next/navigation"; import { allProducts, getProduct, listed, toItem } from "@/lib/catalogue"; import { shelfOf } from "@/lib/shelves"; import { abs, crumbs, meta } from "@/lib/seo"; import { siteConfig as s } from "@/config/site"; import { rs } from "@/lib/format"; import ProductDesk from "@/components/shop/ProductDesk"; import Goods from "@/components/shop/Goods"; import Seen from "@/components/shop/Seen"; import JsonLd from "@/components/shell/JsonLd"; import Icon from "@/components/art/Icon"; import { posts } from "@/lib/blog";
type P = { params: Promise<{ id: string }> }; export const dynamicParams = false; export const generateStaticParams = () => allProducts.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: P) { const p = getProduct((await params).id); if (!p) return {}; return meta({ title: p.name, description: `${p.shortDescription} ${rs(p.price)} at Sajilo Store, Nepal. Order on WhatsApp.`, path: `/shop/${p.id}`, image: `${p.images[0]}?w=1200&h=630&fit=crop&q=75&fm=jpg`, noindex: p.unlisted }); }
export default async function ProductPage({ params }: P) {
  const p = getProduct((await params).id); if (!p) notFound(); const f = shelfOf(p.category), path = `/shop/${p.id}`;
  const near = listed.filter((x) => x.id !== p.id).map((x) => ({ x, k: (x.category === p.category ? 3 : 0) + (shelfOf(x.category) === f ? 2 : 0) + (x.tags ?? []).filter((t) => p.tags?.includes(t)).length * 2 - Math.abs(Math.log(x.price / p.price)) })).sort((a, b) => b.k - a.k).slice(0, 4).map((r) => toItem(r.x));
  const read = posts.filter((b) => b.shelf === f.slug || b.goods.includes(p.id)).slice(0, 2);
  return (
    <ViewTransition enter="page" exit="page" default="none"><main id="main" className="wrap pt-5 md:pt-8">
      <JsonLd graph={[crumbs(["Shelves", "/shop"], [f.name, `/shelf/${f.slug}`], [p.name, path]), { "@type": "Product", "@id": `${s.url}${path}#product`, name: p.name, description: p.longDescription, image: p.images.map((i) => `${i}?w=1200&q=75&fm=jpg`), sku: p.id, category: p.category, offers: { "@type": "Offer", url: abs(path), priceCurrency: "NPR", price: p.price, itemCondition: "https://schema.org/NewCondition", availability: "https://schema.org/InStock", seller: { "@id": `${s.url}/#store` } } }]} />
      <nav aria-label="Breadcrumb" className="mb-3"><ol className="no-bar flex items-center gap-1 overflow-x-auto text-[.95rem] whitespace-nowrap text-soft"><li><Link href="/shop" className="inline-flex min-h-9 items-center hover:text-link">Shelves</Link></li><li className="flex items-center gap-1"><Icon name="right" size={13} /><Link href={`/shelf/${f.slug}`} className="inline-flex min-h-9 items-center hover:text-link">{f.name}</Link></li></ol></nav>
      <ProductDesk p={toItem(p)} images={p.images}>
        <div className="mt-8"><h2 className="text-[1.5rem]">About it</h2><p className="mt-2">{p.longDescription}</p></div>
        {p.features?.length ? <div className="mt-6"><h2 className="text-[1.5rem]">On the label</h2><ul className="card mt-3 divide-y divide-line px-4">{p.features.map((x) => <li key={x} className="flex gap-3 py-2.5"><Icon name="check" size={19} className="mt-1 shrink-0 text-leaf" />{x}</li>)}</ul></div> : null}
        <p className="mt-5 flex gap-3 rounded-xl bg-tag p-4 font-medium text-[#2b1d00]"><Icon name="talk" className="mt-0.5 shrink-0" /><span>Photos are illustrative. Ask for a picture of the real one, the delivery charge and any warranty in the chat before you pay.</span></p>
        {read.length > 0 && <ul className="mt-5 space-y-1">{read.map((b) => <li key={b.slug}><Link href={`/blog/${b.slug}`} className="link inline-flex min-h-11 items-center gap-2"><Icon name="news" size={18} />{b.title}</Link></li>)}</ul>}
      </ProductDesk>
      <section className="mt-16 md:mt-20"><h2 className="text-[1.9rem]">On the same shelf</h2><div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">{near.map((x, i) => <Goods key={x.id} p={x} i={i} />)}</div></section>
      <Seen not={p.id} />
    </main></ViewTransition>
  );
}
