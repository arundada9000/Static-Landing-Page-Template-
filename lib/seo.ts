import type { Metadata } from "next";
import { developer, siteConfig as s } from "@/config/site";
/** What the share picture says for the main pages. The rest use the shop's own card. */
export const pageCards: Record<string, [string, string]> = {
  shop: ["Seven shelves, priced in rupees", "Search, filter, haggle"], haggle: ["Think you can beat Sahuji?", "Four offers, four glasses of tea"], patro: ["Never forget a birthday again", "Festivals and your own dates"], blog: ["Pinned to the notice board", "Haggling, gifts and good coffee"], help: ["How to use the shop", "Every task, gesture and key"], install: ["Take the shop with you", "Works offline, no app store"],
};
/** Page metadata with its own canonical, Open Graph and Twitter fields */
export function meta({ title, description, path, image, type = "website", noindex, date }: { title: string; description: string; path: string; image?: string; type?: "website" | "article"; noindex?: boolean; date?: string }): Metadata {
  const images = [{ url: image ?? (path.slice(1) in pageCards ? `/og${path}` : "/og.png"), width: 1200, height: 630, type: "image/jpeg", alt: title }];
  return { title, description, alternates: { canonical: path }, ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: { title, description, url: path, siteName: s.name, locale: "en_US", images, ...(type === "article" ? { type, publishedTime: date, authors: [developer.site] } : { type }) }, twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url), creator: "@arundada9000" } };
}
export const abs = (p: string) => (p.startsWith("http") ? p : `${s.url}${p}`);
export const crumbs = (...list: [string, string][]) => ({ "@type": "BreadcrumbList", itemListElement: [["Shop front", "/"], ...list].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(p) })) });
export const faqLd = (list: [string, string][]) => ({ "@type": "FAQPage", mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
export const personLd = { "@type": "Person", "@id": `${s.url}/developer#arun`, name: developer.name, alternateName: developer.handle, url: developer.site, jobTitle: developer.role, email: `mailto:${developer.email}`, address: { "@type": "PostalAddress", addressLocality: "Kirtipur, Kathmandu", addressCountry: "NP" }, alumniOf: "Bhairahawa Multiple Campus", knowsAbout: ["React", "Next.js", "TypeScript", "UI/UX design", "Progressive web apps"], sameAs: developer.social.map((x) => x.href) };
export const storeLd = { "@type": "OnlineStore", "@id": `${s.url}/#store`, name: s.name, alternateName: s.nameNe, url: s.url, description: s.description, logo: abs("/icons/icon-512.png"), image: abs("/og.png"), email: s.contact.email, telephone: s.contact.phone, currenciesAccepted: "NPR", areaServed: { "@type": "Country", name: "Nepal" }, address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" }, contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: s.contact.phone, url: `https://wa.me/${s.contact.whatsapp}`, availableLanguage: ["en", "ne"] }, founder: { "@id": personLd["@id"] } };
