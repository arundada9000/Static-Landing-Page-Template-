import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { accept, offer, openRound, sayable, TRIES } from "../lib/haggle.ts";
import { parse, search } from "../lib/search.ts";
import { lineKey, message, orderNo, priceUp, totals } from "../lib/order.ts";
import { daysUntil, due, nextDate, toIcs } from "../lib/patro.ts";
import { shelves } from "../lib/shelves.ts";
import type { Item, Product } from "../lib/types.ts";

const cat: Product[] = JSON.parse(readFileSync(new URL("../data/catalogue.json", import.meta.url), "utf8"));
const items: Item[] = cat.map((p) => ({ id: p.id, name: p.name, line: p.shortDescription, price: p.price, was: p.originalPrice, img: p.images[0], category: p.category, shelf: "", tags: p.tags ?? [], options: p.options ?? [], unlisted: p.unlisted }));

test("catalogue: every product can be sold", () => {
  assert.equal(new Set(cat.map((p) => p.id)).size, cat.length, "ids are unique");
  const known = new Set(shelves.flatMap((s) => s.categories));
  for (const p of cat) {
    assert.match(p.id, /^[a-z0-9-]+$/); assert.ok(p.name && p.shortDescription && p.price > 0, p.id);
    assert.ok(p.images.length && p.images.every((i) => i.startsWith("https://images.unsplash.com/") && !i.includes("?")), p.id);
    assert.ok(known.has(p.category), `${p.id}: ${p.category} has a shelf`);
    if (p.originalPrice) assert.ok(p.originalPrice > p.price, `${p.id} sale price is lower`);
    for (const o of p.options ?? []) assert.ok(o.choices.length, p.id);
    assert.ok(!JSON.stringify(p).includes("THE SHOP"), p.id);
  }
});
test("haggle: never below the owner's limit, always ends", () => {
  for (const p of cat) for (const share of [0.3, 0.7, 0.85, 0.9, 0.95, 1]) {
    let r = openRound(p.id, p.price, "2027-01-01", 0.12), n = 0;
    assert.ok(r.floor >= p.price * 0.88 && r.floor <= p.price, p.id);
    while (!r.over) { r = offer(r, p.price * share); n++; assert.ok(n <= TRIES); assert.ok(r.counter >= r.floor); }
    if (r.deal) assert.ok(r.deal >= r.floor && r.deal <= p.price);
    assert.ok(accept(r).deal! >= r.floor);
  }
});
test("haggle: the same moves give the same answer", () => {
  const go = () => offer(offer(openRound("x", 9000, "d", 0.12), 6000), 8000);
  assert.deepEqual(go(), go());
  assert.equal(offer(openRound("x", 9000, "d", 0), 8000).floor, 9000);
  assert.equal(sayable(8937), 8950);
});
test("search: understands prices", () => {
  assert.deepEqual(parse("headphones under 20k"), { words: ["headphones"], max: 20000 });
  assert.deepEqual(parse("gift between 3 and 6k"), { words: ["gift"], min: 3000, max: 6000 });
  assert.equal(parse("ring over 1 lakh").min, 100000);
  assert.equal(parse("watch below Rs 8,000").max, 8000);
  const r = search(items, "headphones under 25000");
  assert.ok(r.length && r.every((p) => p.price <= 25000 && /headphone/i.test(p.name)));
  assert.ok(search(items, "flowers").length > 15);
  assert.ok(search(items, "something for mum").length > 0);
  assert.equal(search(items, "zzzz").length, 0);
  assert.ok(search(items, "").every((p) => !p.unlisted));
  const cheap = search(items, "cheapest gift"); assert.ok(cheap.length > 1 && cheap[0].price <= cheap[1].price);
});
test("order: totals, asking prices and the message", () => {
  const now = 1_800_000_000_000;
  const lines = priceUp([{ id: "canvas-tote", options: {}, qty: 2 }, { id: "gone", options: {}, qty: 1 }], items, { "canvas-tote": { price: 5000, until: now + 1 } }, now);
  assert.equal(lines.length, 1); assert.deepEqual(totals(lines), { total: 10800, ask: 10000, count: 2 });
  assert.equal(priceUp([{ id: "canvas-tote", options: {}, qty: 1 }], items, { "canvas-tote": { price: 5000, until: now - 1 } }, now)[0].ask, undefined);
  assert.equal(lineKey({ id: "a", options: { b: "1", a: "2" } }), lineKey({ id: "a", options: { a: "2", b: "1" } }));
  assert.match(orderNo(now), /^SS-\d{4}-[0-9A-Z]{3}$/);
  const m = message({ no: "SS-1", at: now, lines, total: 10800, ask: 10000, customer: { name: "Sita", area: "", note: "", pay: "eSewa" } }, "https://x.y");
  assert.match(m, /Rs 5,000, please/); assert.match(m, /Name: Sita/); assert.ok(!m.includes("Deliver to"));
});
test("patro: yearly dates, leap days and reminders", () => {
  const now = new Date(2026, 11, 31, 22);
  assert.equal(nextDate({ date: "2020-01-02", yearly: true }, now).getFullYear(), 2027);
  assert.equal(daysUntil(nextDate({ date: "2020-12-31", yearly: true }, now), now), 0);
  const leap = nextDate({ date: "2024-02-29", yearly: true }, now); assert.equal(`${leap.getMonth()}-${leap.getDate()}`, "1-28");
  const o = { id: "1", title: "Aama, birthday", date: "1970-01-05", yearly: true, daysBefore: 7 };
  assert.equal(due([o], now)[0].days, 5);
  assert.equal(due([{ ...o, yearly: false }], now).length, 0);
  const ics = toIcs(o, now, "https://x.y"); assert.match(ics, /DTSTART;VALUE=DATE:20270105/); assert.match(ics, /Aama\\, birthday/); assert.match(ics, /TRIGGER:-P7D/);
});
test("nothing private is served", () => {
  for (const f of ["images/strategy.pdf", "images/qr1.jpeg", "images/qr2.jpeg"]) assert.ok(!existsSync(new URL(`../public/${f}`, import.meta.url)), f);
});
