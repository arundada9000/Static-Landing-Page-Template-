import type { Item } from "./types";
/** Reads "headphones under 20k" or "gift between 3000 and 6000" */
export interface Query { words: string[]; min?: number; max?: number; cheap?: boolean; dear?: boolean; sale?: boolean }
const num = (s: string, unit?: string) => {
  const n = parseFloat(s.replace(/,/g, ""));
  return Math.round(n * (/^k|thousand|hajar/i.test(unit ?? "") ? 1000 : /^lakh/i.test(unit ?? "") ? 100000 : 1));
};
const N = String.raw`(?:rs\.?|npr|रु\.?)?\s*(\d[\d,]*(?:\.\d+)?)\s*(k|thousand|hajar|lakhs?)?\b`;
const SAME: Record<string, string[]> = {
  phone: ["charging", "earbuds"], music: ["headphones", "guitar", "earbuds"], girlfriend: ["ring", "bouquet", "bracelets"],
  wife: ["ring", "bouquet", "scarf"], mum: ["bouquet", "scarf", "blanket"], mother: ["bouquet", "scarf", "blanket"],
  husband: ["watch", "belt", "wallet"], dad: ["watch", "belt", "recliner"], father: ["watch", "belt", "recliner"],
  wallet: ["card holder"], shoes: ["footwear"], sofa: ["sectional"], couch: ["sectional"], specs: ["aviators"], sunglasses: ["aviators"],
  jhola: ["bags", "tote"], coffee: ["coffee"], flower: ["flowers"], gift: ["gift", "gifts"], present: ["gift", "gifts"],
  loadshedding: ["power station"], power: ["power station"], winter: ["wool", "coat", "blanket", "hoodie"], gym: ["fitness"], lamp: ["bulb"], light: ["bulb"],
};
const NOISE = new Set("a an the for of in on with and or to my me i some something anything want need show find buy price rs npr rupees please best good".split(" "));

export function parse(text: string): Query {
  let t = " " + text.toLowerCase().trim() + " ";
  const q: Query = { words: [] };
  const take = (re: RegExp, f: (m: RegExpMatchArray) => void) => { const m = t.match(re); if (m) { f(m); t = t.replace(m[0], " "); } };
  take(new RegExp(String.raw`(?:between|from)\s+${N}\s*(?:and|to|-)\s*${N}`), (m) => {
    const b = num(m[3], m[4]); let a = num(m[1], m[2]);
    if (!m[2] && m[4] && a < 1000) a = num(m[1], m[4]);
    q.min = Math.min(a, b); q.max = Math.max(a, b);
  });
  take(new RegExp(String.raw`(?:under|below|less than|within|max|upto|up to|<)\s*${N}`), (m) => { q.max = num(m[1], m[2]); });
  take(new RegExp(String.raw`(?:over|above|more than|at least|min|>)\s*${N}`), (m) => { q.min = num(m[1], m[2]); });
  take(/\b(cheapest|cheap|sasto)\b/, () => { q.cheap = true; });
  take(/\b(expensive|priciest|mahango)\b/, () => { q.dear = true; });
  take(/\b(on sale|sale|discount|offer)\b/, () => { q.sale = true; });
  q.words = t.split(/[^a-z0-9\u0900-\u097f]+/).filter((w) => w && !NOISE.has(w));
  return q;
}
const stem = (w: string) => (w.length > 3 ? w.replace(/(ies)$/, "y").replace(/([^s])s$/, "$1") : w);

export function search(items: Item[], text: string): Item[] {
  const q = parse(text);
  const scored = items.flatMap((p) => {
    if (p.unlisted || (q.max && p.price > q.max) || (q.min && p.price < q.min) || (q.sale && !p.was)) return [];
    const name = p.name.toLowerCase(), cat = `${p.category} ${p.tags.join(" ")}`.toLowerCase(), line = p.line.toLowerCase();
    let score = 1;
    for (const w of q.words) {
      const s = stem(w); let best = 0;
      if (new RegExp(`\\b${s}`).test(name)) best = 10; else if (name.includes(s)) best = 6;
      if (best < 5 && cat.includes(s)) best = 5;
      if (best < 4 && (SAME[w] ?? SAME[s])?.some((x) => `${name} ${cat}`.includes(x))) best = 4;
      if (best < 2 && line.includes(s)) best = 2;
      if (!best) return [];
      score += best;
    }
    return [{ p, score }];
  });
  scored.sort((a, b) => (q.cheap ? a.p.price - b.p.price : q.dear ? b.p.price - a.p.price : b.score - a.score));
  return scored.map((x) => x.p);
}
