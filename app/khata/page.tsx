import Page from "@/components/shell/Page"; import KhataBook from "@/components/shop/KhataBook"; import { meta } from "@/lib/seo";
export const metadata = meta({ title: "Khata: your orders", description: "Copies of every bill you have sent, kept in your own browser.", path: "/khata", noindex: true });
export default function Khata() { return <Page title="Your khata" intro="The red ledger under every shop counter. This one is only about you, and it never leaves this device." trail={[["Khata", "/khata"]]} narrow><KhataBook /></Page>; }
