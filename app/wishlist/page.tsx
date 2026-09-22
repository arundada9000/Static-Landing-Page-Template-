import Page from "@/components/shell/Page"; import AsideShelf from "@/components/shop/AsideShelf"; import { meta } from "@/lib/seo";
export const metadata = meta({ title: "Kept aside", description: "Things you asked the shop to keep aside, saved in your browser.", path: "/wishlist", noindex: true });
export default function Aside() { return <Page title="Kept aside" intro="Saved in this browser, not reserved in the shop. If you are serious about one, send a message." trail={[["Kept aside", "/wishlist"]]}><AsideShelf /></Page>; }
