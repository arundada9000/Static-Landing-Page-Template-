/**
 * Everything about the shop that is not a product lives here.
 * Products are in data/catalogue.json, articles in content/blog.
 */

export const siteConfig = {
  name: "Sajilo Store",
  nameNe: "सजिलो स्टोर",
  tagline: "Your corner shop, minus the walk",
  description:
    "An online corner shop from Nepal. Pick things off the shelf, haggle with the shopkeeper, and send your bill on WhatsApp. No account and no online payment form.",
  /**
   * The one address search engines should know. It is written out on purpose:
   * Vercel's own variable prefers any custom domain attached to the project.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://static-landing-page-template.vercel.app").replace(/\/$/, ""),
  /** One for each Google account that looks after the site in Search Console */
  googleVerification: ["y_iQncnrIS7Nycs-SFAgvF9aPPyozMkTeJhrDnmS2R0", "pCI23x8QkqEkm14y5vcYidDqNBFz646fRm5d15_hts4"],
  repo: "https://github.com/arundada9000/Static-Landing-Page-Template-",

  contact: {
    phone: "+977 9811420975",
    /** International format, digits only. Orders are sent here. */
    whatsapp: "9779811420975",
    email: "arunneupane0000@gmail.com",
    address: "Kirtipur, Kathmandu, Nepal",
  },

  /** Most the haggling game will ever knock off, as a share of the price. 0 closes the game. */
  maxHaggle: 0.12,

  /**
   * Payment QR codes, shown in the khata once an order has been sent.
   * Leave empty and the shop sends its QR in the chat instead.
   * Example: { name: "eSewa", owner: "Name on the account", image: "/pay/esewa.png" }
   */
  qrPayments: [] as { name: string; owner: string; image: string }[],

  /** Key for the contact form (web3forms.com). Public by design. */
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "a70b99ba-e904-480f-9f8b-e420787fbc0d",
};

export const developer = {
  name: "Arun Neupane",
  handle: "arundada9000",
  role: "Frontend developer and UI/UX designer",
  place: "Kirtipur, Kathmandu, Nepal",
  email: "arunneupane0000@gmail.com",
  site: "https://arundada9000.vercel.app",
  quote: "I like to code till I don't like to code. (It never happens.)",
  social: [
    { name: "Portfolio", href: "https://arundada9000.vercel.app" },
    { name: "GitHub", href: "https://github.com/arundada9000" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/arundada9000" },
    { name: "X", href: "https://x.com/arundada9000" },
    { name: "YouTube", href: "https://www.youtube.com/@arundada9000" },
    { name: "Instagram", href: "https://www.instagram.com/arundada9000" },
    { name: "Facebook", href: "https://www.facebook.com/arundada9000" },
    { name: "TikTok", href: "https://www.tiktok.com/@arundada9000" },
  ],
};

export const waLink = (text: string) =>
  `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
