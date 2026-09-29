import Page from "@/components/shell/Page"; import Words from "@/components/shop/Words"; import { siteConfig as s } from "@/config/site"; import { meta } from "@/lib/seo";
export const metadata = meta({ title: "Privacy", description: "What Sajilo Store keeps, where it keeps it, and who else sees anything. Short, because there is little to tell.", path: "/privacy" });
const md = `
## What stays in your browser

Your jhola, the things you kept aside, haggled prices, your khata, your patro dates, the delivery details you typed and your settings. They are saved on your device. The shop has no copy and no way to look.

To remove everything, open settings and press **Erase my data on this device**, or clear this site's data in your browser.

## What you send us

**A bill or a question on WhatsApp.** You see the whole message and press send yourself. After that it is a normal WhatsApp chat with ${s.contact.phone}, and WhatsApp's own terms cover it.

**A letter from the contact page.** Your name, email and message go through Web3Forms, a form delivery service, and arrive in our email. We use them to answer you.

We do not sell any of it, and there is no mailing list.

## Who else sees something

| Service | What it sees | Why |
|---|---|---|
| Vercel | Your IP address and browser, in server logs | It hosts the site |
| Unsplash | Your IP address and browser | Product photos load from its servers |
| Web3Forms | What you typed in the letter | It delivers the letter |
| WhatsApp | The message you chose to send | It carries the order |

There are no analytics, no advertising trackers and no cookies set by the shop. Fonts are served from this site.

## Notifications

Only if you switch them on for date reminders. They are made on your device and no server is involved.

## How long we keep messages

Order chats and letters are kept for as long as they are useful for your order or question. Ask on WhatsApp or by email and we will delete what we have, apart from anything we are legally required to keep.

## Children

The shop is not meant for children to order from alone. If a child has sent us details, tell us and we will delete them.

## Questions and changes

Write to [${s.contact.email}](mailto:${s.contact.email}). If this page changes in a way that matters, the change is listed on the [changelog](/changelog).
`;
export default function Privacy() { return <Page title="Privacy" intro="Little is collected, so this is short. Last changed on 31 December 2026." trail={[["Privacy", "/privacy"]]} narrow><Words md={md} /></Page>; }
