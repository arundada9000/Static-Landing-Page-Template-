"use client";
import { useRef, useState } from "react"; import { siteConfig, waLink } from "@/config/site"; import { feel } from "@/lib/feel"; import { chit } from "@/lib/state"; import Icon from "../art/Icon"; import { Pick } from "../ui/bits";
type F = "name" | "email" | "message"; const topics = ["An order", "A product", "Selling here", "Something is broken", "Hiring Arun"] as const;
/** Contact form: a letter that goes through the slot in the shutter */
export default function Letter() {
  const [v, setV] = useState({ name: "", email: "", message: "" }), [topic, setTopic] = useState<(typeof topics)[number]>("An order"), [bad, setBad] = useState<Partial<Record<F, string>>>({}), [at, setAt] = useState<"write" | "sending" | "sent" | "failed">("write"), form = useRef<HTMLFormElement>(null);
  const check = (k: F, x = v[k].trim()) => k === "name" ? (x ? "" : "Who should we say it is from?") : k === "email" ? (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x) ? "" : x ? "That address looks unfinished" : "Needed, so we can answer") : x.length >= 10 ? "" : x ? "A few more words, please" : "The letter is empty";
  const wa = waLink(`Namaste! ${topic}.\n${v.message}${v.name ? `\n\n${v.name}` : ""}`);
  const send = async (e: React.FormEvent) => {
    e.preventDefault(); const b = Object.fromEntries((["name", "email", "message"] as F[]).map((k) => [k, check(k)]).filter(([, m]) => m)); setBad(b);
    const first = Object.keys(b)[0]; if (first) { feel("no"); form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus(); return; }
    setAt("sending"); feel("tick");
    try { const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: siteConfig.web3formsKey, subject: `Sajilo Store: ${topic}`, from_name: "Sajilo Store", botcheck: "", topic, ...v }) }); if (!r.ok) throw 0; setAt("sent"); feel("drop"); setV({ name: "", email: "", message: "" }); } catch { setAt("failed"); feel("no"); chit("The letter did not go", { note: "It is still here. Try again or use WhatsApp.", tone: "bad" }); }
  };
  const field = (k: F, label: string, el: "input" | "textarea", more: object) => { const El = el as "input"; return <div><label htmlFor={`l-${k}`} className="mb-1 block font-semibold">{label}</label><El id={`l-${k}`} name={k} className="field" value={v[k]} aria-invalid={!!bad[k]} aria-describedby={bad[k] ? `e-${k}` : undefined} onChange={(e) => { setV({ ...v, [k]: e.target.value }); if (bad[k]) setBad({ ...bad, [k]: check(k, e.target.value.trim()) }); }} onBlur={() => { if (v[k]) setBad({ ...bad, [k]: check(k) }); }} {...more} />{bad[k] && <p id={`e-${k}`} className="a-up mt-1 font-semibold text-sindoor">{bad[k]}</p>}</div>; };
  return <div className="overflow-hidden rounded-2xl shadow-[0_14px_30px_-14px_rgb(0_0_0/.5)]">
    <div className="slats-big relative z-10 px-6 pt-6 pb-7 text-white"><h2 className="sign text-[2rem]">Push a letter through</h2><div className="mt-4 h-4 rounded-full bg-black/80 shadow-[inset_0_3px_4px_#000,0_2px_0_rgb(255_255_255/.25)]" /></div>
    {at === "sent" ? <div className="bg-paper p-8 text-center" role="status"><span className="stamp a-pop text-leaf">Received</span><p className="mt-4 text-[1.2rem] font-semibold">It landed on the counter.</p><p className="text-soft">The answer comes to your email.</p><button className="btn btn-plain mt-5" onClick={() => setAt("write")}>Write another</button></div>
      : <form ref={form} noValidate onSubmit={send} className={`space-y-5 bg-paper p-6 transition-transform duration-500 ${at === "sending" ? "-translate-y-6" : ""}`}>
        <Pick label="It is about" value={topic} set={setTopic} options={topics.map((t) => ({ value: t, label: t }))} />
        <div className="grid gap-5 sm:grid-cols-2">{field("name", "Your name", "input", { autoComplete: "name" })}{field("email", "Your email", "input", { type: "email", autoComplete: "email", inputMode: "email" })}</div>
        {field("message", "The letter", "textarea", { rows: 5 })}
        <div className="flex flex-wrap gap-3"><button className="btn" disabled={at === "sending"} aria-busy={at === "sending"}><Icon name="mail" size={20} />{at === "sending" ? "Going through..." : at === "failed" ? "Try again" : "Post it"}</button><a className="btn btn-wa" href={wa} target="_blank" rel="noopener"><Icon name="talk" size={20} />Send on WhatsApp instead</a></div>
      </form>}
  </div>;
}
