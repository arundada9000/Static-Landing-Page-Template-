import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ThemeProvider } from "./context/ThemeContext";
import CartDrawer from "./components/CartDrawer";
import ContextMenu from "./components/ContextMenu";
import BackToTop from "./components/BackToTop";
import SwipeNav from "./components/SwipeNav";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  verification: {
    google: "pCI23x8QkqEkm14y5vcYidDqNBFz646fRm5d15_hts4",
  },
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} | ${siteConfig.tagline}`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-152x152.png", sizes: "152x152", type: "image/png" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: siteConfig.logoSrc || "/images/circular-logo.png",
  },
  manifest: "/manifest.json",
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": siteConfig.name,
    "application-name": siteConfig.name,
    "msapplication-TileColor": "#4F46E5",
    "theme-color": "#4F46E5",
  },
};

export const viewport: Viewport = {
  themeColor: "#4F46E5",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} scroll-smooth antialiased h-full`}
    >
      <body className="min-h-full flex flex-col font-sans bg-surface-alt text-heading pb-20 md:pb-0">
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${siteConfig.url}/#organization`,
                  name: siteConfig.name,
                  url: siteConfig.url,
                  logo: {
                    "@type": "ImageObject",
                    url: `${siteConfig.url}${siteConfig.ogImage}`,
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: siteConfig.contact.phone,
                    contactType: "customer service",
                    email: siteConfig.contact.email,
                  },
                  sameAs: Object.values(siteConfig.social).filter(Boolean),
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteConfig.url}/#website`,
                  url: siteConfig.url,
                  name: siteConfig.name,
                  description: siteConfig.description,
                  publisher: { "@id": `${siteConfig.url}/#organization` },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: {
                      "@type": "EntryPoint",
                      urlTemplate: `${siteConfig.url}/shop?q={search_term_string}`,
                    },
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
        <ThemeProvider>
          <WishlistProvider>
            <CartProvider>
              {children}
              <CartDrawer />
              <ContextMenu />
            </CartProvider>
          </WishlistProvider>
          <BackToTop />
          <SwipeNav />
        </ThemeProvider>
        <Toaster
          position="top-center"
          expand={true}
          toastOptions={{
            classNames: {
              toast:
                "group flex w-full items-center gap-3 rounded-2xl border p-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-all sm:min-w-[380px]",
              title: "font-semibold text-[15px]",
              description: "text-sm font-medium opacity-80",
              actionButton:
                "rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-primary-dark hover:scale-105 active:scale-95",
              cancelButton:
                "rounded-xl bg-black/5 px-4 py-2 text-xs font-semibold transition-all hover:bg-black/10 hover:scale-105 active:scale-95",
              success: "border-green-500/20 bg-green-50/85 text-green-900",
              error: "border-red-500/20 bg-red-50/85 text-red-900",
              warning: "border-amber-500/20 bg-amber-50/85 text-amber-900",
              info: "border-blue-500/20 bg-blue-50/85 text-blue-900",
              default: "border-white/40 bg-white/85 text-heading",
            },
          }}
        />
      </body>
    </html>
  );
}
