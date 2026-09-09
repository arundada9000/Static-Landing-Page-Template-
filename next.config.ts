import type { NextConfig } from "next";
const headers = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { loader: "custom", loaderFile: "./lib/loader.ts", deviceSizes: [420, 640, 828, 1080, 1440, 1920], imageSizes: [96, 160, 240, 320] },
  async headers() {
    return [
      { source: "/(.*)", headers },
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }] },
      { source: "/icons/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
    ];
  },
  async redirects() {
    return [{ source: "/data-entry", destination: "/stockroom", permanent: true }, { source: "/cart", destination: "/shop", permanent: false }, { source: "/manifest.json", destination: "/manifest.webmanifest", permanent: true }];
  },
};
export default nextConfig;
