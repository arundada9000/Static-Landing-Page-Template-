import "server-only"; import { developer as d, siteConfig as s } from "@/config/site"; import { faq } from "./faq"; import { onShelf } from "./catalogue"; import { posts } from "./blog"; import { shelves } from "./shelves"; import { abs } from "./seo"; import { rs } from "./format";
/** Plain text for language models: llms.txt is the map, llms-full.txt has everything in it */
export function llms(full: boolean) {
  const l = (t: string, p: string, x: string) => `- [${t}](${abs(p)}): ${x}`;
  return `# ${s.name} (${s.nameNe})

> ${s.description}

Key facts:
- Orders are sent as a WhatsApp message to ${s.contact.phone}. There is no account, no checkout and no online payment.
- An order is only agreed when the shop confirms stock, delivery charge and total in the chat. Payment comes after that.
- Prices are in Nepali rupees (NPR). A haggled price is a request, limited to about ${Math.round(s.maxHaggle * 100)} percent off, and the shop may decline it.
- Product photos are illustrative. The shop shows no ratings or reviews because it has not collected any.
- Jhola means cloth bag (the cart), khata means ledger (order history), patro means calendar (date reminders), Sahuji means shopkeeper.
- Designed and built by ${d.name}, frontend developer and UI/UX designer in ${d.place}: ${d.site}

## Pages
${[l("Shelves", "/shop", "Every product, with search, price and shelf filters"), l("How to use the shop", "/help", "Step by step help, gestures and shortcuts"), l("Haggle", "/haggle", "The bargaining game"), l("Patro", "/patro", "Festival dates and personal reminders"), l("The developer", "/developer", `About ${d.name}`), l("About", "/about", "What the shop is"), l("Contact", "/contact", "WhatsApp, phone, email and a form"), l("Privacy", "/privacy", "What is stored and where"), l("Terms", "/terms", "Orders, prices, delivery and returns")].join("\n")}

## Shelves
${shelves.map((h) => `${full ? "\n### " + h.name + "\n" + h.about + "\n" + onShelf(h.slug).map((p) => l(p.name, `/shop/${p.id}`, `${rs(p.price)}. ${p.shortDescription}`)).join("\n") : l(h.name, `/shelf/${h.slug}`, `${h.about} ${onShelf(h.slug).length} products.`)}`).join("\n")}

## Guides
${full ? posts.map((p) => `\n### ${p.title}\n${abs(`/blog/${p.slug}`)}\n\n${p.body.replace(/\{\{.*?\}\}\n*/g, "").replace(/^(#+) /gm, "##$1 ").replace(/\]\(\//g, `](${s.url}/`).trim()}`).join("\n") : posts.map((p) => l(p.title, `/blog/${p.slug}`, p.description)).join("\n")}

## Common questions
${faq.map(([q, a]) => `\n### ${q}\n${a}`).join("\n")}
${full ? "" : `\n## Optional\n${l("Everything in one file", "/llms-full.txt", "All products, prices and articles")}\n`}`;
}
export const plainText = (t: string) => new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
