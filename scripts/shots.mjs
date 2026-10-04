/** Takes the screenshots for the app manifest and the README. node scripts/shots.mjs [address] */
import { mkdirSync } from "node:fs";
import { launch, sleep } from "./chrome.mjs";

const base = process.argv[2] ?? "http://localhost:3000", app = "public/screenshots/", docs = "docs/screenshots/";
for (const d of [app, docs]) mkdirSync(d, { recursive: true });
const phone = { w: 390, h: 844, scale: 2, touch: true }, wide = { w: 1440, h: 900 };
const jhola = [{ id: "organic-coffee-beans", options: {}, qty: 2 }, { id: "leather-journal", options: {}, qty: 1 }];
const chrome = await launch();
const jobs = {
  "phone-home": [phone, async (p) => { await p.open(base + "/"); await sleep(1500); }],
  "phone-haggle": [phone, async (p) => { await p.open(base + "/haggle"); await p.until("[...document.querySelectorAll('button')].some((b)=>b.textContent.startsWith('Offer'))"); await p.run("[...document.querySelectorAll('button')].find((b)=>b.textContent.startsWith('Offer')).scrollIntoView({block:'center',behavior:'instant'})"); await sleep(700); await p.press("Offer Rs"); }],
  "phone-bill": [{ ...phone, seed: { shop_cart_v1: jhola } }, async (p) => { await p.open(base + "/shop"); await p.press("Open jhola"); await sleep(1200); await p.press("Write the bill"); await sleep(2200); }],
  "phone-ride": [phone, async (p) => { await p.open(base + "/"); await p.run("(()=>{const j=document.querySelector('.journey'),y=j.getBoundingClientRect().top+scrollY;scrollTo({top:y+(j.offsetHeight-innerHeight)*.5,behavior:'instant'})})()"); await sleep(3200); }],
  "wide-home": [wide, async (p) => { await p.open(base + "/"); await sleep(1500); }],
  "wide-shelves": [wide, async (p) => { await p.open(base + "/shop"); await p.run("scrollTo({top:240,behavior:'instant'})"); await sleep(1800); }],
};
let bad = 0;
try {
  await Promise.all(Object.entries(jobs).map(async ([name, [size, pose]]) => {
    try { const p = await chrome.page(size); await pose(p); await p.shot(docs + name + ".jpg", ...(name === "phone-ride" ? [] : [app + name + ".jpg"])); console.log("Took", name); }
    catch (e) { bad++; console.error("Could not take", name, e.message); }
  }));
} finally { await chrome.close(); }
process.exit(bad ? 1 : 0);
