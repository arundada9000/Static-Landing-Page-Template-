import type { MetadataRoute } from "next"; import { siteConfig as s } from "@/config/site";
const cut = (name: string, short_name: string, url: string, icon: string) => ({ name, short_name, url, icons: [{ src: `/icons/${icon}.png`, sizes: "96x96", type: "image/png" }] });
const shot = (n: string, w: number, h: number, form_factor: "narrow" | "wide", label: string) => ({ src: `/screenshots/${n}.jpg`, sizes: `${w}x${h}`, type: "image/jpeg", form_factor, label });
export default function manifest(): MetadataRoute.Manifest {
  return { id: "/", name: `${s.name}: ${s.tagline.toLowerCase()}`, short_name: s.name, description: s.description, start_url: "/", scope: "/", display: "standalone", background_color: "#e4eeec", theme_color: "#0a5f64", lang: "en", dir: "ltr", categories: ["shopping", "lifestyle"],
    icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" }, { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }, { src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
    shortcuts: [cut("Go to the shelves", "Shelves", "/shop", "shelves"), cut("Haggle with Sahuji", "Haggle", "/haggle", "haggle"), cut("Open your khata", "Khata", "/khata", "khata"), cut("Your dates", "Patro", "/patro", "patro")],
    screenshots: [shot("phone-home", 780, 1688, "narrow", "The shop front"), shot("phone-haggle", 780, 1688, "narrow", "Haggling with Sahuji"), shot("phone-bill", 780, 1688, "narrow", "The bill, ready to tear off"), shot("wide-home", 1440, 900, "wide", "The shop front"), shot("wide-shelves", 1440, 900, "wide", "The shelves")] };
}
