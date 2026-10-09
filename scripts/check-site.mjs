/** Walks every page of a running build: npm run check:site -- http://localhost:3000 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, ""), bad = [], links = new Map(), titles = new Map();
const get = (p) => fetch(base + p, { redirect: "manual" });
const map = await (await get("/sitemap.xml")).text(), home = map.match(/<loc>(https?:\/\/[^/<]+)/)[1], pages = [...new Set([...map.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/"))].concat("/khata", "/wishlist", "/compare", "/stockroom", "/offline");
const all = async (list, n, f) => { const q = [...list]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await f(q.shift()); })); };
await all(pages, 12, async (p) => {
  const r = await get(p), t = await r.text(), say = (m) => bad.push(`${p}  ${m}`); if (r.status !== 200) return say(`status ${r.status}`);
  const pick = (re) => t.match(re)?.[1], title = pick(/<title>([^<]*)/), h1 = t.match(/<h1[ >]/g)?.length ?? 0, noindex = /<meta name="robots" content="[^"]*noindex/.test(t);
  if (h1 !== 1) say(`${h1} h1 headings`); if (!title) say("no title"); if (!pick(/<meta name="description" content="([^"]+)/)) say("no description");
  if (!noindex) { const c = pick(/<link rel="canonical" href="([^"]+)/); if (!c) say("no canonical"); else if (c.replace(/\/$/, "") !== (home + p).replace(/\/$/, "")) say(`canonical is ${c}`); if (titles.has(title)) say(`same title as ${titles.get(title)}`); titles.set(title, p); if (!pick(/property="og:image" content="([^"]+)/)) say("no share picture"); }
  for (const m of t.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) try { JSON.parse(m[1]); } catch { say("broken structured data"); }
  if (/[\u2013\u2014]/.test(t.replace(/<script[\s\S]*?<\/script>/g, ""))) say("has a long dash");
  const ids = new Set([...t.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  for (const m of t.matchAll(/<img(?![^>]* alt=)[^>]*>/g)) say(`image without alt ${m[0].slice(0, 80)}`);
  for (const m of t.matchAll(/href="([^"]*)"/g)) { const h = m[1].replace(/&amp;/g, "&"); if (h.startsWith("#") && h.length > 1 && !ids.has(h.slice(1))) say(`dead anchor ${h}`); if (/^\/(?!\/|_next)/.test(h)) { const k = h.split("#")[0]; if (!links.has(k)) links.set(k, p); } if (h.startsWith("http") && !/localhost/.test(h) && /arunneupane\.vercel|sajilostore\.vercel/.test(h)) say(`wrong address ${h}`); }
});
for (const x of ["/robots.txt", "/llms.txt", "/llms-full.txt", "/feed.xml", "/manifest.webmanifest", "/sw.js", "/og.png", "/items.json", "/favicon.ico"]) links.set(x, "site files");
const mani = await (await get("/manifest.webmanifest")).json(); for (const i of [...mani.icons, ...mani.screenshots, ...mani.shortcuts.flatMap((s) => s.icons)]) links.set(i.src, "manifest");
await all(links, 12, async ([l, from]) => { const r = await get(l); await r.arrayBuffer(); if (r.status >= 400) bad.push(`${from}  links to ${l}, which is ${r.status}`); });
for (const f of ["/sitemap.xml", "/feed.xml"]) if (/&(?!amp;|lt;|gt;|quot;|apos;|#)/.test(await (await get(f)).text())) bad.push(`${f} has a bare &, so search engines cannot read it`);
if ((await get("/no-such-page")).status !== 404) bad.push("missing pages do not answer 404");
console.log(`${pages.length} pages and ${links.size} addresses checked, ${bad.length} problems`); if (bad.length) { console.log(bad.slice(0, 60).join("\n")); process.exit(1); }
