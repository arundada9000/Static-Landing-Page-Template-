# Architecture

Every page is generated at build time. In the browser, small stores in `localStorage` hold what belongs to the visitor. There is no backend.

## Where things are

| Folder | Holds |
|---|---|
| `app/` | Routes. Pages are server components and stay thin |
| `components/art` | Drawings: Sahuji, the logo, icons, the jhola, the scale |
| `components/ui` | Building blocks: sheet, alert, menu, notices, cursor, switch, stepper, rolling digits |
| `components/shell` | Header, bottom bar, footer, ladder, and `Boot`, which runs once per visit |
| `components/sheets` | Everything that slides up. Loaded only when opened |
| `components/shop` | The parts pages are made of |
| `lib/` | Logic. `haggle`, `order`, `search` and `patro` are pure functions with tests |
| `data/catalogue.json` | Products |
| `content/blog` | Articles, in Markdown with a few lines of front matter |
| `config/site.ts` | The shop's details and the developer's |
| `scripts/` | Icons, screenshots and the site checker |

## State

`lib/store.ts` has two helpers. `createStore` saves to `localStorage`, follows other tabs, and shows its default during hydration so the server and browser agree. `createSignal` is the same without saving.

| Key | Holds |
|---|---|
| `shop_cart_v1` | Jhola lines: id, options, quantity. Carts from version 1 are converted |
| `shop_wishlist_v1` | Ids kept aside |
| `sajilo_deals` | Haggled prices, each with an expiry |
| `sajilo_khata` | Sent bills |
| `sajilo_occasions` | Dates on the patro |
| `sajilo_prefs`, `sajilo_customer`, `sajilo_seen`, `sajilo_scale` | Settings, delivery details, recent products, comparison |
| `sajilo_stockroom` | An unexported catalogue draft |

## An order

1. `priceUp` joins the lines with current prices and any haggled price that is still valid.
2. `message` writes the bill as text.
3. `waLink` puts it in a WhatsApp link. The visitor presses send.
4. The site cannot know whether they did, so it asks, and only then writes the khata and empties the jhola.

## Movement

`lib/motion.ts` does three jobs.

- **Arrivals.** Elements with `data-in` play once when scrolled to. They are never hidden in the HTML or CSS, so a page without script is complete.
- **Scroll.** Elements with `data-scroll` receive `--p`, `--e` and `--l`, from 0 to 1, and CSS does the rest. Elements with `data-sway` share one simulated pendulum pushed by scroll speed.
- **Attention.** When scrolling stops, one `data-stage` near the middle is told to act. `components/shop/Act.tsx` draws the props and `app/acts.css` moves the photo. To give a new product an act, add a word from its address to `lib/acts.ts`.

`lib/rearrange.ts` carries products to their new place when the shelf is filtered or sorted.

Page changes use React's `ViewTransition`. It starts only when the next page is ready, crossfades the page, keeps the header still, and carries a product photo from its shelf to its page.

All of it stops when the visitor turns movement off or their device asks for less.

## Offline

`app/sw.js/route.ts` generates the service worker at build time with a version inside. It saves the main pages first, then each page as it is visited, along with the files that page needs. Pages come from the network first and from the cache when it fails. Photos are kept up to a limit. A new version clears old pages and offers a reload.

## Search engines and assistants

`lib/seo.ts` builds metadata and structured data. Each page has its own canonical address, based on `siteConfig.url`. That value is written out on purpose, because Vercel's own variable prefers whichever custom domain is attached to the project.

`/sitemap.xml`, `/robots.txt`, `/feed.xml`, `/llms.txt` and `/llms-full.txt` are generated from the same data as the pages.

## Deploying

Vercel builds the main branch on push. No environment variables are required.
