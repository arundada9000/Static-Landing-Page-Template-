/** The service worker is a route so that each build stamps its own version into it */
export const dynamic = "force-static";
const version = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 10) ?? String(Date.now());
const code = `const V = "${version}", PAGES = "sajilo-pages-" + V, FILES = "sajilo-files", PHOTOS = "sajilo-photos";
const SHELL = ["/offline", "/", "/shop", "/khata", "/patro", "/haggle", "/wishlist", "/compare", "/help"];
const EXTRA = ["/items.json", "/icon.svg", "/icons/icon-192.png"];
const trim = async (name, max) => { const c = await caches.open(name), k = await c.keys(); await Promise.all(k.slice(0, Math.max(0, k.length - max)).map((r) => c.delete(r))); };
/* Saves a page together with the scripts, styles and fonts it asks for */
async function keep(path) {
  const r = await fetch(path, { headers: { Accept: "text/html" } }); if (!r.ok || r.redirected) return;
  const html = await r.clone().text(); await (await caches.open(PAGES)).put(path, r);
  const files = await caches.open(FILES), urls = [...new Set(html.match(/\\/_next\\/static\\/[^"'\\\\\\s)]+/g) || [])];
  await Promise.all(urls.map(async (u) => { if (await files.match(u)) return; const f = await fetch(u).catch(() => null); if (f && f.ok) { await files.put(u, f.clone()); if (u.includes(".css")) for (const m of (await f.text()).match(/\\/_next\\/static\\/media\\/[^)"']+/g) || []) if (/-s\\.p\\.|latin/.test(m) && !(await files.match(m))) await files.add(m).catch(() => {}); } }));
}
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil((async () => { await keep("/offline"); await (await caches.open(PAGES)).addAll(EXTRA); })()); });
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("sajilo-pages-") && k !== PAGES || !k.startsWith("sajilo-")) await caches.delete(k);
  await self.clients.claim(); for (const p of SHELL) await keep(p).catch(() => {}); await trim(FILES, 320);
})()));
self.addEventListener("message", (e) => { const p = e.data && e.data.page; if (typeof p === "string" && p[0] === "/" && p[1] !== "/") e.waitUntil(keep(p).then(() => trim(PAGES, 90)).catch(() => {})); });
const late = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("slow")), ms))]);
self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url); if (q.method !== "GET") return;
  if (u.hostname === "images.unsplash.com") return e.respondWith((async () => { const c = await caches.open(PHOTOS), hit = await c.match(q.url); if (hit) return hit; const r = await fetch(q.url, { mode: "cors", credentials: "omit" }); if (r.ok) e.waitUntil(c.put(q.url, r.clone()).then(() => trim(PHOTOS, 160))); return r; })());
  if (u.origin !== location.origin) return;
  if (q.mode === "navigate") return e.respondWith((async () => { const c = await caches.open(PAGES); try { return await late(fetch(q), (await c.match(u.pathname)) ? 5000 : 30000); } catch { return (await c.match(u.pathname)) || (await c.match("/offline")); } })());
  if (u.pathname.startsWith("/_next/static/")) return e.respondWith((async () => { const c = await caches.open(FILES), hit = await c.match(u.pathname) || await c.match(q); if (hit) return hit; const r = await fetch(q); if (r.ok) e.waitUntil(c.put(q, r.clone())); return r; })());
  if (EXTRA.includes(u.pathname)) return e.respondWith((async () => { const c = await caches.open(PAGES), hit = await c.match(u.pathname); return hit || fetch(q); })());
});
self.addEventListener("notificationclick", (e) => { e.notification.close(); const to = e.notification.data || "/"; e.waitUntil((async () => { const w = (await self.clients.matchAll({ type: "window", includeUncontrolled: true }))[0]; if (w) { await w.focus(); return w.navigate(to); } return self.clients.openWindow(to); })()); });
`;
export const GET = () => new Response(code, { headers: { "Content-Type": "application/javascript; charset=utf-8" } });
