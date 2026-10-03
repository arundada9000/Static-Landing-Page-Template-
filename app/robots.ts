import type { MetadataRoute } from "next"; import { siteConfig } from "@/config/site";
/** Search engines and AI assistants are both welcome. Pages that should stay out carry their own noindex. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }, { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"], allow: "/" }], sitemap: `${siteConfig.url}/sitemap.xml`, host: siteConfig.url };
}
