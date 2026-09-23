import Link from "next/link"; import { notFound } from "next/navigation"; import Page from "@/components/shell/Page"; import JsonLd from "@/components/shell/JsonLd"; import Toc from "@/components/shop/Toc"; import Words from "@/components/shop/Words"; import PostCard from "@/components/shop/PostCard"; import { plain, posts } from "@/lib/blog"; import { shelves } from "@/lib/shelves"; import { niceDay, slug as toSlug } from "@/lib/format"; import { abs, crumbs, faqLd, meta, personLd, storeLd } from "@/lib/seo"; import { developer } from "@/config/site";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P) { const { slug } = await params, p = posts.find((x) => x.slug === slug); return p ? meta({ title: p.title, description: p.description, path: `/blog/${slug}`, type: "article", date: p.date, image: `/og/blog/${slug}` }) : {}; }
export default async function Article({ params }: P) {
  const { slug } = await params, p = posts.find((x) => x.slug === slug); if (!p) notFound();
  const heads = [...p.body.matchAll(/^## (.+)$/gm)].map((m) => m[1]), shelf = shelves.find((s) => s.slug === p.shelf);
  const more = [...posts.filter((x) => x.kind === p.kind && x !== p), ...posts.filter((x) => x.kind !== p.kind)].slice(0, 3);
  return <Page title={p.title} intro={p.description} trail={[["Notice board", "/blog"], [p.kind, `/blog#${toSlug(p.kind)}`]]}>
    <JsonLd graph={[{ "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, author: personLd, publisher: { "@id": storeLd["@id"] }, mainEntityOfPage: abs(`/blog/${slug}`), image: abs(`/og/blog/${slug}`), inLanguage: "en", wordCount: plain(p.body).split(/\s+/).length }, storeLd, ...(p.faq.length ? [faqLd(p.faq)] : []), crumbs(["Notice board", "/blog"], [p.title, `/blog/${slug}`])]} />
    <p className="-mt-3 mb-8 text-soft">By <Link href="/developer" className="link">{developer.name}</Link>, <time dateTime={p.date}>{niceDay(p.date, true)}</time>. {p.minutes} minute read.</p>
    <div className="grid gap-10 lg:grid-cols-[minmax(0,42rem)_1fr]">
      <article className="min-w-0 text-[1.12rem]"><Words md={p.body} /></article>
      <aside className="lg:sticky lg:top-24 lg:h-fit"><Toc />
        <nav aria-label="In this note" className="toc card p-5"><p className="mb-1 font-bold">In this note</p><ul>{heads.map((h) => <li key={h}><a href={`#${toSlug(h)}`} className="flex min-h-10 items-center leading-snug hover:text-link">{h}</a></li>)}</ul></nav>{shelf && <Link href={`/shelf/${shelf.slug}`} className="btn btn-tag mt-5 w-full">Go to the {shelf.name.toLowerCase()} shelf</Link>}</aside>
    </div>
    <section className="mt-16" aria-labelledby="next"><h2 id="next" className="mb-6 text-[2rem]">Also on the board</h2><div className="grid gap-5 md:grid-cols-3">{more.map((x, i) => <PostCard key={x.slug} p={x} i={i} />)}</div></section>
  </Page>;
}
