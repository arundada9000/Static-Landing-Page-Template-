import { posts } from "@/lib/blog"; import { siteConfig as s, developer } from "@/config/site"; import { abs } from "@/lib/seo";
export const dynamic = "force-static";
const x = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>${s.name} notice board</title><link>${abs("/blog")}</link><description>Guides from an online corner shop in Nepal</description><language>en</language><atom:link href="${abs("/feed.xml")}" rel="self" type="application/rss+xml"/>
${posts.map((p) => `<item><title>${x(p.title)}</title><link>${abs(`/blog/${p.slug}`)}</link><guid>${abs(`/blog/${p.slug}`)}</guid><description>${x(p.description)}</description><category>${x(p.kind)}</category><dc:creator>${developer.name}</dc:creator><pubDate>${new Date(p.date).toUTCString()}</pubDate></item>`).join("\n")}
</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
