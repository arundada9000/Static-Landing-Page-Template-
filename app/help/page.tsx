import Link from "next/link"; import Page from "@/components/shell/Page"; import JsonLd from "@/components/shell/JsonLd"; import Faq from "@/components/shop/Faq"; import KeyList from "@/components/shop/KeyList"; import OpenBtn from "@/components/ui/OpenBtn"; import Icon from "@/components/art/Icon"; import Sahuji from "@/components/art/Sahuji"; import { faq } from "@/lib/faq"; import { crumbs, faqLd, meta } from "@/lib/seo";
export const metadata = meta({ title: "How to use the shop", description: "A plain guide to Sajilo Store: finding things, haggling, ordering on WhatsApp, order history, date reminders, gestures and keyboard shortcuts.", path: "/help" });
const tasks: { icon: string; id: string; title: string; steps: string[]; go: [string, string] }[] = [
  { icon: "search", id: "find", title: "Find something", steps: ["Press the magnifying glass and type the way you talk. It understands prices, so try: headphones under 25k.", "Or walk the shelves and pull the tape measure to set a budget.", "Not sure? Press Let Sahuji pick on the shelves page."], go: ["Go to the shelves", "/shop"] },
  { icon: "haggle", id: "haggle", title: "Get the price down", steps: ["Open any product and press Haggle.", "You have four offers. Small steps please him, silly ones cost you two.", "Shake on it and the lower price goes on your bill as a request. The real shop has the last word."], go: ["Practise on Sahuji", "/haggle"] },
  { icon: "jhola", id: "order", title: "Send an order", steps: ["Tap price tags to fill the jhola, then open it.", "Press Write the bill and fill in what you like. Every field is optional.", "Tear the bill off. WhatsApp opens with it typed out, and you press send."], go: ["See a whole order", "/blog/how-to-order-on-whatsapp"] },
  { icon: "khata", id: "khata", title: "Look up an old order", steps: ["Each bill you send is copied into the khata.", "Mark it agreed, then arrived, as you go.", "Order it again with one press, or ask the shop about it."], go: ["Open the khata", "/khata"] },
  { icon: "patro", id: "patro", title: "Remember a birthday", steps: ["Press a day on the patro and give it a name.", "Choose how early to be told.", "Save it to your phone's calendar too, because a website cannot ring while it is closed."], go: ["Open the patro", "/patro"] },
  { icon: "scale", id: "compare", title: "Choose between two things", steps: ["Hold a product, or right-click it, and choose Put on the scale.", "Do the same with another one.", "The scale tips to the dearer one and lists where they differ."], go: ["Go to the scale", "/compare"] },
  { icon: "paint", id: "settings", title: "Change how it looks and sounds", steps: ["Press the paint roller in the header.", "Pick one of six paints, and day or night.", "Sound, vibration, movement and the price tag cursor each switch off on their own."], go: ["Every gesture and key", "#keys"] },
];
export default function Help() {
  return <Page title="How to use the shop" intro="Seven things people come here to do, and exactly how. Nothing needs an account." trail={[["How to use it", "/help"]]} art={<Sahuji face="happy" className="h-44" />}>
    <JsonLd graph={[faqLd(faq), crumbs(["How to use it", "/help"])]} />
    <div className="flex flex-wrap gap-3"><OpenBtn name="tour" className="btn btn-tag">Show me around</OpenBtn><OpenBtn name="search" className="btn btn-plain">Ask Sahuji</OpenBtn><Link href="/contact" className="btn btn-plain">Ask a person</Link></div>
    <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">{tasks.map((t) => <section key={t.id} id={t.id}>
      <h2 className="flex items-center gap-3 text-[1.75rem]"><span data-in="act" className="grid size-12 place-items-center rounded-xl bg-paint text-white"><Icon name={t.icon} size={26} /></span>{t.title}</h2>
      <ol className="mt-4 space-y-2.5">{t.steps.map((s, k) => <li key={s} className="flex gap-3"><b className="font-bill text-link">{k + 1}</b><span>{s}</span></li>)}</ol><Link href={t.go[1]} className="link mt-2 inline-flex min-h-11 items-center">{t.go[0]}</Link></section>)}</div>
    <section id="keys" className="mt-20"><h2 className="mb-5 text-[2.2rem]">Every gesture and key</h2><KeyList /></section>
    <section id="faq" className="mt-20"><h2 className="mb-5 text-[2.2rem]">Asked across the counter</h2><Faq list={faq} /></section>
  </Page>;
}
