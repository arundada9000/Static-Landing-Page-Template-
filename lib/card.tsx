import "server-only"; import { ImageResponse } from "next/og"; import { readFile } from "node:fs/promises"; import { join } from "node:path"; import { SA } from "@/components/art/Logo";
const font = (f: string) => readFile(join(process.cwd(), "assets", f));
/** Share picture: a rolled shutter, painted lettering, and a price tag with the detail on it */
export async function card(title: string, tag: string) {
  const [yatra, mukta] = await Promise.all([font("YatraOne.ttf"), font("Mukta-Bold.ttf")]);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px 0", color: "#fff", fontFamily: "Yatra", background: "#0a5f64", backgroundImage: "repeating-linear-gradient(180deg, #13797f 0px, #13797f 3px, #0a5f64 3px, #0a5f64 34px, #07474b 34px, #07474b 44px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}><div style={{ width: 104, height: 104, borderRadius: 24, background: "#e4eeec", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="82" height="82" viewBox="0 0 128 128"><path d="M40 48C40 18 50 8 64 8s24 10 24 40" fill="none" stroke="#c62d1b" strokeWidth="10" /><path d="M14 42h100l-9 74a6 6 0 0 1-6 5H29a6 6 0 0 1-6-5z" fill="#0a5f64" stroke="#052f32" strokeWidth="3" /><g transform="translate(35.5 107) scale(.8)"><path d={SA} fill="#7d1408" transform="translate(4 4)" /><path d={SA} fill="#ffc32b" /></g></svg></div><div style={{ fontSize: 46 }}>Sajilo Store</div></div>
      <div style={{ display: "flex", fontSize: title.length > 44 ? 76 : 96, lineHeight: 1.08, color: "#ffc32b", textShadow: "5px 6px 0 #7d1408", maxWidth: 1040 }}>{title}</div>
      <div style={{ display: "flex", height: 128, margin: "0 -64px", padding: "0 64px", background: "#e4eeec", borderTop: "14px solid #7c8f92", alignItems: "center", justifyContent: "space-between", fontFamily: "Mukta" }}><div style={{ display: "flex", background: "#ffc32b", color: "#2b1d00", padding: "8px 26px", borderRadius: 8, fontSize: 32, border: "3px solid #20160f" }}>{tag}</div><div style={{ display: "flex", color: "#0f2529", fontSize: 28 }}>Your corner shop, minus the walk</div></div>
    </div>, { width: 1200, height: 630, fonts: [{ name: "Yatra", data: yatra, weight: 400 }, { name: "Mukta", data: mukta, weight: 700 }] });
}
