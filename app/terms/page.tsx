import Page from "@/components/shell/Page"; import Words from "@/components/shop/Words"; import { siteConfig as s } from "@/config/site"; import { meta } from "@/lib/seo";
export const metadata = meta({ title: "Terms", description: "The rules of the shop in plain words: when an order is an order, what a haggled price means, delivery, returns and photos.", path: "/terms" });
const md = `
## When an order becomes an order

Sending a bill is a request. It becomes an order when the shop confirms the items, the delivery charge and the total in the chat, and you agree. Until then either side can walk away and nobody owes anything.

## Prices

Prices are in Nepali rupees and can change. If a price on the site is plainly a mistake, the shop will tell you before you pay. The confirmed total in the chat is the one that counts.

## Haggled prices

The haggling is a game played against a program. The price you reach is printed on your bill as something you would like. The shop is free to accept it, decline it or suggest another.

## Payment

Pay only after the total is confirmed, using the details given in the same chat. Check the name on the receiving account before you approve. The website never asks for a card number, a PIN or a password.

## Delivery

The time and the cost depend on your area and what you ordered, and both are agreed in the chat. Weather, strikes, festivals and roads can delay a parcel. If something arrives damaged, send a photo as soon as you can.

## Returns

What can be returned, and by when, is agreed in the chat before you pay. Flowers, food and personalised items usually cannot come back. If you receive the wrong item or a faulty one, tell the shop and it will be put right. Nothing here takes away rights you have under the law of Nepal.

## Photos and descriptions

Photos are illustrative, and colours vary between screens. Warranties, materials and certificates mentioned in a listing should be confirmed in the chat if they matter to you.

## Using the site

Look around, share links and quote short parts. Please do not copy the design or the code for commercial use without asking. The licence is in the [repository](${s.repo}).

## The site itself

It is provided as it is. We try to keep it working and correct, but we cannot promise it will never be wrong or offline.

## Law and contact

These terms follow the law of Nepal. For anything unclear, write to [${s.contact.email}](mailto:${s.contact.email}) or message ${s.contact.phone}.
`;
export default function Terms() { return <Page title="Terms" intro="The rules of the shop, in words people use. Last changed on 31 December 2026." trail={[["Terms", "/terms"]]} narrow><Words md={md} /></Page>; }
