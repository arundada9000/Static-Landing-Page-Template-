import { ViewTransition } from "react";
import type { Metadata } from "next"; import Link from "next/link"; import LostShelf from "@/components/shop/LostShelf"; import { items } from "@/lib/catalogue";
export const metadata: Metadata = { title: "Not on any shelf", robots: { index: false } };
export default function NotFound() {
  return <ViewTransition enter="page" exit="page" default="none"><main id="main" className="wrap pt-8"><LostShelf goods={["sculptural-table-lamp", "ceramic-coffee-maker", "leather-journal"].map((id) => items.find((p) => p.id === id)).filter((p) => !!p)}>
    <h1 className="text-[clamp(2.3rem,6vw,3.8rem)]">It is not on any shelf</h1><p className="mt-3 max-w-md text-[1.15rem] text-soft">Error 404. Sahuji has checked the top, the back, and behind the rice. The page was moved, sold, or never existed.</p>
    <div className="mt-6 flex flex-wrap gap-3"><Link href="/shop" className="btn">Look at the shelves</Link><Link href="/" className="btn btn-plain">Shop front</Link></div>
  </LostShelf></main></ViewTransition>;
}
