import Page from "@/components/shell/Page"; import JsonLd from "@/components/shell/JsonLd"; import PostCard from "@/components/shop/PostCard"; import { posts } from "@/lib/blog"; import { abs, crumbs, meta, personLd } from "@/lib/seo";
const description = "Short, useful articles from the shop: how to haggle in Nepal, pay by QR safely, choose a gift by budget, look after flowers and wool, and use Sajilo Store.";
export const metadata = meta({ title: "Notice board: guides worth pinning up", description, path: "/blog" });
export default function Blog() {
  const kinds = [...new Set(["Using the shop", ...posts.map((p) => p.kind)])];
  return <Page title="The notice board" intro="Things worth pinning up. Some are about using the shop, most are useful even if you buy nothing." trail={[["Notice board", "/blog"]]}>
    <JsonLd graph={[{ "@type": "Blog", name: "Sajilo Store notice board", description, url: abs("/blog"), author: personLd, blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.date })) }, crumbs(["Notice board", "/blog"])]} />
    <nav aria-label="Kinds of note" className="no-bar -mx-4 flex gap-2 overflow-x-auto px-4">{kinds.map((k) => <a key={k} href={`#${k.toLowerCase().replaceAll(" ", "-")}`} className="chip">{k}</a>)}</nav>
    <div className="mt-6 space-y-12 rounded-2xl border-[10px] border-[#7a4a22] bg-[#c99a62] p-4 shadow-[inset_0_4px_14px_rgb(0_0_0/.35)] sm:p-7 [[data-light=night]_&]:bg-[#5d4226]" style={{ backgroundImage: "radial-gradient(rgb(0 0 0 / .16) 1px, transparent 1.5px), radial-gradient(rgb(255 255 255 / .16) 1px, transparent 1.5px)", backgroundSize: "13px 17px, 19px 11px" }}>
      {kinds.map((k) => <section key={k} id={k.toLowerCase().replaceAll(" ", "-")} aria-label={k}><h2 className="mb-5 w-fit rotate-[-1deg] rounded-sm bg-[#fffdf5] px-4 py-2 text-[1.6rem] text-[#10262b] shadow-md">{k}</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{posts.filter((p) => p.kind === k).map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}</div></section>)}
    </div>
  </Page>;
}
