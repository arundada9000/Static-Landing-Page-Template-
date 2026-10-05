<p align="center"><img src="public/icons/icon-192.png" width="96" alt="A teal cloth bag with the letter sa painted on it" /></p>
<h1 align="center">Sajilo Store</h1>
<p align="center">An online corner shop from Nepal. Take things off the shelf, haggle with the shopkeeper, and send your bill on WhatsApp.</p>
<p align="center"><a href="https://static-landing-page-template.vercel.app"><b>Visit the shop</b></a> &nbsp;|&nbsp; <a href="docs/ARCHITECTURE.md">How it works</a> &nbsp;|&nbsp; <a href="docs/DESIGN.md">Design</a> &nbsp;|&nbsp; <a href="docs/DEVELOPER.md">The developer</a></p>

![The shop front on a computer](docs/screenshots/wide-home.jpg)

Most online shops look like each other. This one looks like the shop at the end of the road. The header is a rolled-up shutter, the cart is a cloth jhola that fills as you shop, and the checkout prints a paper bill that you tear off. There is no account, no payment form and no server to run.

## What you can do in it

| In the shop | What it is |
|---|---|
| **Shelves** | 76 products with search that reads plain words, like `headphones under 25k` |
| **Haggling** | A bargaining game with Sahuji, the shopkeeper. The price you reach goes on your bill as a request |
| **Jhola and bill** | A cart, then a receipt you drag to tear. It opens WhatsApp with the order typed out |
| **Khata** | Order history, kept in the browser. Order again, or ask about a bill |
| **Patro** | A wall calendar with Nepali festivals and your own dates. Reminds you, and exports to a phone's calendar |
| **Scale** | Puts two products on a balance and lists where they differ |
| **Notice board** | 16 articles on haggling, safe QR payment, gifts, flowers, ring sizes and using the shop |
| **Stockroom** | `/stockroom`, a product editor that exports the catalogue file |

It installs as an app, works offline, has six paint colours with day and night, and can be used entirely by touch, mouse or keyboard. Every sound is generated in the browser, and each kind of feedback can be switched off.

| Haggling | The ride home | The bill |
|---|---|---|
| ![Haggling on a phone](docs/screenshots/phone-haggle.jpg) | ![The delivery scene on a phone](docs/screenshots/phone-ride.jpg) | ![A bill ready to tear off](docs/screenshots/phone-bill.jpg) |

## Run it

Needs Node 22.18 or newer.

```bash
git clone https://github.com/arundada9000/Static-Landing-Page-Template-.git sajilo-store
cd sajilo-store
npm install
npm run dev
```

Open http://localhost:3000. Nothing has to be configured. To override the defaults, copy `.env.example` to `.env.local`.

| Command | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` then `npm start` | Production build. Offline support only works here |
| `npm run lint`, `npm run typecheck`, `npm test` | The three checks that CI also runs |
| `npm run check:site` | Walks every page of a running build for dead links, missing titles, wrong canonicals and broken structured data |
| `npm run art` | Redraws the app icons |
| `npm run shots` | Retakes the screenshots from a running build. Needs Chrome |

## Make it your shop

| To change | Edit |
|---|---|
| Name, phone, address, email, web address | `config/site.ts` |
| Products | `data/catalogue.json`, by hand or through `/stockroom` |
| Shelves and which categories go on them | `lib/shelves.ts` |
| Articles | Markdown files in `content/blog` |
| Festival dates | `lib/patro.ts`. Lunar dates need checking every year |
| How far Sahuji goes down | `maxHaggle` in `config/site.ts`. `0` closes the game |
| Payment QR codes | `qrPayments` in `config/site.ts`. Empty by default |

Please read the [licence](LICENSE) first. Learning from the code is welcome. Commercial use and public deployment need permission.

## Built with

Next.js 16, React 19, TypeScript and Tailwind CSS 4. Those are the only runtime dependencies. The illustrations, icons, sounds, sheets, cursor, animation and search are written for this project.

## The developer

Designed and built by **Arun Neupane**, a frontend developer and UI/UX designer in Kirtipur, Kathmandu.

[Portfolio](https://arundada9000.vercel.app) | [GitHub](https://github.com/arundada9000) | [LinkedIn](https://www.linkedin.com/in/arundada9000) | [arunneupane0000@gmail.com](mailto:arunneupane0000@gmail.com)

Open to work, freelancing and collaboration. There is more on [the back room wall](https://static-landing-page-template.vercel.app/developer).
