import "server-only"; import { ImageResponse } from "next/og"; import { readFile } from "node:fs/promises"; import { join } from "node:path"; import sharp from "sharp"; import { SA } from "@/components/art/Logo";
const font = (f: string) => readFile(join(process.cwd(), "assets", f));
const Mark = ({ size }: { size: number }) => <div style={{ width: size, height: size, borderRadius: size * 0.23, flexShrink: 0, background: "#e4eeec", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={size * 0.79} height={size * 0.79} viewBox="0 0 128 128"><path d="M40 48C40 18 50 8 64 8s24 10 24 40" fill="none" stroke="#c62d1b" strokeWidth="10" /><path d="M14 42h100l-9 74a6 6 0 0 1-6 5H29a6 6 0 0 1-6-5z" fill="#0a5f64" stroke="#052f32" strokeWidth="3" /><g transform="translate(35.5 107) scale(.8)"><path d={SA} fill="#7d1408" transform="translate(4 4)" /><path d={SA} fill="#ffc32b" /></g></svg></div>;
const SHUTTER = "repeating-linear-gradient(180deg, #13797f 0px, #13797f 3px, #0a5f64 3px, #0a5f64 34px, #07474b 34px, #07474b 44px)";
/** JPEG, because WhatsApp leaves out previews that are too heavy */
const jpeg = async (r: ImageResponse) => new Response(new Uint8Array(await sharp(Buffer.from(await r.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true }).toBuffer()), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400" } });
/** Share picture: a rolled shutter, painted lettering, and a price tag with the detail on it */
export async function card(title: string, tag: string) {
  const [yatra, mukta] = await Promise.all([font("YatraOne.ttf"), font("Mukta-Bold.ttf")]);
  return jpeg(new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px 0", color: "#fff", fontFamily: "Yatra", background: "#0a5f64", backgroundImage: SHUTTER }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}><Mark size={104} /><div style={{ fontSize: 46 }}>Sajilo Store</div></div>
      <div style={{ display: "flex", fontSize: title.length > 44 ? 76 : 96, lineHeight: 1.08, color: "#ffc32b", textShadow: "5px 6px 0 #7d1408", maxWidth: 1040 }}>{title}</div>
      <div style={{ display: "flex", height: 128, margin: "0 -64px", padding: "0 64px", background: "#e4eeec", borderTop: "14px solid #7c8f92", alignItems: "center", justifyContent: "space-between", fontFamily: "Mukta" }}><div style={{ display: "flex", background: "#ffc32b", color: "#2b1d00", padding: "8px 26px", borderRadius: 8, fontSize: 32, border: "3px solid #20160f" }}>{tag}</div><div style={{ display: "flex", color: "#0f2529", fontSize: 28 }}>Your corner shop, minus the walk</div></div>
    </div>, { width: 1200, height: 630, fonts: [{ name: "Yatra", data: yatra, weight: 400 }, { name: "Mukta", data: mukta, weight: 700 }] }));
}
/** Share picture for a product: its photo on the shelf, its name, and the price on a tag */
export async function goodsCard(p: { name: string; price: string; was?: string; photo: string }) {
  const [yatra, mukta, photo] = await Promise.all([font("YatraOne.ttf"), font("Mukta-Bold.ttf"), fetch(`${p.photo}?w=1000&h=1000&fit=crop&q=80&fm=jpg`).then(async (r) => (r.ok ? `data:image/jpeg;base64,${Buffer.from(await r.arrayBuffer()).toString("base64")}` : null)).catch(() => null)]);
  if (!photo) return card(p.name, p.price);
  return jpeg(new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a5f64", backgroundImage: SHUTTER, color: "#fff", fontFamily: "Yatra" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 540, height: 630 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a picture, not a page */}
        <img alt="" src={photo} width={540} height={600} style={{ objectFit: "cover" }} /><div style={{ display: "flex", width: 540, height: 30, background: "#7c8f92", borderTop: "5px solid #b9c5c6" }} /></div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between", padding: "46px 48px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}><Mark size={76} /><div style={{ fontSize: 36 }}>Sajilo Store</div></div>
        <div style={{ display: "flex", fontSize: p.name.length > 26 ? 58 : 72, lineHeight: 1.1, color: "#ffc32b", textShadow: "4px 5px 0 #7d1408" }}>{p.name}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, fontFamily: "Mukta" }}><div style={{ display: "flex", alignItems: "center" }}><svg width="46" height="92" viewBox="0 0 46 92"><path d="M46 0 0 46 46 92Z" fill="#ffc32b" /><circle cx="29" cy="46" r="8" fill="#0a5f64" /></svg><div style={{ display: "flex", alignItems: "center", gap: 18, height: 92, marginLeft: -1, padding: "0 30px 0 12px", background: "#ffc32b", color: "#2b1d00", borderRadius: "0 12px 12px 0", fontSize: 54 }}>{p.price}{p.was ? <span style={{ fontSize: 30, textDecoration: "line-through" }}>{p.was}</span> : null}</div></div><div style={{ display: "flex", alignSelf: "flex-start", fontSize: 27, background: "#0a5f64", padding: "2px 10px", borderRadius: 6 }}>Haggle, then order on WhatsApp</div></div>
      </div>
    </div>, { width: 1200, height: 630, fonts: [{ name: "Yatra", data: yatra, weight: 400 }, { name: "Mukta", data: mukta, weight: 700 }] }));
}
