import type { Metadata } from "next"; import Closed from "@/components/shop/Closed";
export const metadata: Metadata = { title: "The road is closed", description: "You are offline.", robots: { index: false } };
export default function Offline() { return <main id="main" className="wrap pt-8"><Closed /></main>; }
