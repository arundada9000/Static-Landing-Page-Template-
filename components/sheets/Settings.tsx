"use client";
import Sheet from "../ui/Sheet"; import { Pick, Switch } from "../ui/bits"; import { ask, chit, prefs, setPref, open, type Paint } from "@/lib/state"; import { feel } from "@/lib/feel"; import Icon from "../art/Icon";
const P: [Paint, string, string][] = [["teal", "Shutter teal", "#0a5f64"], ["rickshaw", "Rickshaw red", "#a5231a"], ["fewa", "Fewa blue", "#1d4f91"], ["gurans", "Gurans pink", "#a01f56"], ["sal", "Sal green", "#2f6132"], ["ink", "Ledger ink", "#2b3440"]];
export default function Settings({ onClose }: { onClose: () => void }) {
  const p = prefs.use();
  const alerts = async (on: boolean) => {
    if (!on) return setPref("alerts", false);
    if (!("Notification" in window)) return void chit("This browser cannot show notifications", { tone: "bad" });
    const r = Notification.permission === "default" ? await Notification.requestPermission() : Notification.permission;
    if (r === "granted") setPref("alerts", true); else chit("Notifications are blocked for this site", { note: "You can allow them in the browser's site settings", tone: "bad" });
  };
  return (
    <Sheet title="Paint and settings" onClose={onClose}>
      <div role="radiogroup" aria-label="Shop paint" className="grid grid-cols-3 gap-2.5">{P.map(([id, name, c]) => <button key={id} role="radio" aria-checked={p.paint === id} onClick={() => { setPref("paint", id); feel("shutter"); }} className="group overflow-hidden rounded-xl border-2 border-line bg-paper text-left transition-transform active:scale-95 aria-checked:border-tag" style={{ boxShadow: p.paint === id ? "0 0 0 2px var(--ink)" : undefined }}><span className="block h-14 transition-[height] duration-500 group-aria-checked:h-9" style={{ background: `repeating-linear-gradient(${c} 0 7px, rgb(0 0 0/.35) 7px 9px), ${c}`, backgroundBlendMode: "normal" }} /><span className="block px-2 py-1.5 text-[.92rem] leading-tight font-semibold">{name}</span></button>)}</div>
      <div className="mt-4"><Pick seg hide label="Light" value={p.light} set={(v) => setPref("light", v)} options={[{ value: "day", label: "Day" }, { value: "auto", label: "Match device" }, { value: "night", label: "Night" }]} /></div>
      <div className="ios-group mt-4"><Switch icon="sound" label="Sounds" note="Bells, cloth, coins and paper" on={p.sound} set={(v) => { setPref("sound", v); if (v) feel("bell"); }} /><Switch icon="phone" label="Vibration" note="On phones that have it" on={p.haptics} set={(v) => setPref("haptics", v)} /><Switch icon="dice" label="Movement" note="Swinging tags and rolling shutters" on={p.motion} set={(v) => setPref("motion", v)} /><Switch icon="tag" label="Price tag pointer" note="With a mouse" on={p.cursor} set={(v) => setPref("cursor", v)} /><Switch icon="keys" label="One-key shortcuts" note="Turn off if you use voice control" on={p.keys} set={(v) => setPref("keys", v)} /><Switch icon="bell" label="Patro notifications" note="When a date is close and the shop is open" on={p.alerts} set={(v) => void alerts(v)} /></div>
      <div className="ios-group mt-4"><button className="ios-row" onClick={() => open("tour")}><Icon name="help" className="text-link" /><b className="flex-1 font-semibold">Show me round again</b><Icon name="right" size={18} /></button><button className="ios-row" onClick={() => open("keys")}><Icon name="keys" className="text-link" /><b className="flex-1 font-semibold">Keys and gestures</b><Icon name="right" size={18} /></button>
        <button className="ios-row text-sindoor" onClick={async () => { if (await ask({ title: "Forget everything?", body: "Your jhola, khata, dates and settings on this device will be erased. This cannot be undone.", yes: "Erase", no: "Cancel", danger: true })) { Object.keys(localStorage).filter((k) => k.startsWith("sajilo_") || k.startsWith("shop_")).forEach((k) => { if (!/stockroom|data_entry/.test(k)) localStorage.removeItem(k); }); location.replace("/"); } }}><Icon name="bin" /><b className="flex-1 font-semibold">Erase my data on this device</b></button></div>
    </Sheet>
  );
}
