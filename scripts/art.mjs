/** Draws every app icon from one description: npm run art */
import sharp from "sharp"; import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const SA = readFileSync("components/art/Logo.tsx", "utf8").match(/SA = "([^"]+)"/)[1];
const bag = `<path d="M40 48C40 18 50 8 64 8s24 10 24 40" fill="none" stroke="#c62d1b" stroke-width="10" stroke-linecap="round"/><path d="M14 42h100l-9 74a6 6 0 0 1-6 5H29a6 6 0 0 1-6-5z" fill="#0a5f64" stroke="#052f32" stroke-width="3"/><path d="M14 42h100l-1.5 12h-97z" fill="#07474b"/><g transform="translate(35.5 107) scale(.8)"><path d="${SA}" fill="#7d1408" transform="translate(4 4)"/><path d="${SA}" fill="#ffc32b"/></g>`;
const svg = (body, bg = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">${bg}${body}</svg>`;
const tile = (r) => `<rect width="128" height="128" rx="${r}" fill="#e4eeec"/><path d="M0 43h128M0 86h128M43 0v128M86 0v128" stroke="#d3e1de" stroke-width="2"/>`, inset = (k) => `<g transform="translate(${64 - 64 * k} ${64 - 64 * k}) scale(${k})">${bag}</g>`;
mkdirSync("public/icons", { recursive: true }); writeFileSync("public/icon.svg", svg(bag));
const png = (name, s, size) => sharp(Buffer.from(s), { density: 72 * Math.ceil(size / 128) + 72 }).resize(size, size).png({ compressionLevel: 9 }).toFile(`public/icons/${name}.png`);
const round = svg(inset(0.78), `<clipPath id="c"><rect width="128" height="128" rx="28"/></clipPath><g clip-path="url(#c)">${tile(0)}</g>`), full = svg(inset(0.6), tile(0));
const cut = (d) => svg(`<g transform="translate(28 28) scale(3)" fill="none" stroke="#ffc32b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${d}</g>`, `<rect width="128" height="128" rx="28" fill="#0a5f64"/>`);
await Promise.all([png("icon-192", round, 192), png("icon-512", round, 512), png("maskable-192", full, 192), png("maskable-512", full, 512), png("apple-touch-icon", svg(inset(0.74), tile(0)), 180), png("favicon-48", svg(bag), 48),
  png("shelves", cut('<path d="M4 3v18M20 3v18M4 12h16M4 20h16"/><path d="M7 7h4v5H7zM14 9h3v3h-3zM8 16h6v4H8z" fill="#ffc32b"/>'), 96), png("haggle", cut('<path d="M3 4h11v8H8l-3 3v-3H3z" fill="#ffc32b"/><path d="M17 9h4v8h-2v3l-3-3h-5v-2"/>'), 96), png("khata", cut('<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M4 3.5h4v17H4z" fill="#ffc32b"/><path d="M11.5 8H16M11.5 12H16"/>'), 96), png("patro", cut('<path d="M4 5h16v16H4zM8 2.500V7M16 2.500V7"/><path d="M4 5h16v5H4z" fill="#ffc32b"/>'), 96)]);
// favicon.ico is a PNG in an ICO wrapper, for browsers that ask for it by name
const p = readFileSync("public/icons/favicon-48.png"), h = Buffer.alloc(22); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h[6] = 48; h[7] = 48; h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(p.length, 14); h.writeUInt32LE(22, 18); writeFileSync("public/favicon.ico", Buffer.concat([h, p]));
console.log("Icons drawn");
