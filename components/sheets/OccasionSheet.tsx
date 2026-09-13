"use client";
import { useState } from "react"; import Sheet from "../ui/Sheet"; import Wheel from "../ui/Wheel"; import { Pick, Switch } from "../ui/bits"; import { ask, chit, occasions } from "@/lib/state"; import { feel } from "@/lib/feel"; import { isoDay } from "@/lib/format";
const M = "January February March April May June July August September October November December".split(" ");
export default function OccasionSheet({ id, onClose }: { id?: string; onClose: () => void }) {
  const old = occasions.get().find((o) => o.id === id), [today] = useState(() => new Date()), given = id && /^\d{4}-/.test(id) ? id : undefined;
  const [y0, m0, d0] = (old?.date ?? given ?? isoDay(today)).split("-").map(Number), base = Math.min(y0, today.getFullYear());
  const [title, setTitle] = useState(old?.title ?? ""), [y, setY] = useState(y0 - base), [m, setM] = useState(m0 - 1), [d, setD] = useState(d0 - 1), [yearly, setYearly] = useState(old?.yearly ?? true), [before, setBefore] = useState(String(old?.daysBefore ?? 7)), [bad, setBad] = useState(false);
  const years = Array.from({ length: today.getFullYear() + 4 - base }, (_, i) => String(base + i)), days = new Date(base + y, m + 1, 0).getDate(), day = Math.min(d, days - 1);
  const save = () => {
    if (!title.trim()) { setBad(true); feel("no"); return; }
    const o = { id: old?.id ?? `o${Date.now().toString(36)}`, title: title.trim(), date: `${base + y}-${String(m + 1).padStart(2, "0")}-${String(day + 1).padStart(2, "0")}`, yearly, daysBefore: +before };
    occasions.set((v) => [...v.filter((x) => x.id !== o.id), o]); feel("bell"); chit(`${o.title} is on the patro`); onClose();
  };
  return <Sheet title={old ? "Change this date" : "Hang up a date"} onClose={onClose} foot={<div className="flex gap-3">{old && <button className="btn btn-plain text-sindoor!" onClick={async () => { if (await ask({ title: `Take down ${old.title}?`, yes: "Take down", no: "Keep", danger: true })) { occasions.set((v) => v.filter((x) => x.id !== old.id)); feel("drop"); chit(`${old.title} is off the patro`, { action: { label: "Undo", run: () => occasions.set((v) => [...v, old]) } }); onClose(); } }}>Take down</button>}<button className="btn flex-1" onClick={save}>{old ? "Save" : "Hang it up"}</button></div>}>
    <label className="block"><span className="mb-1 block font-semibold">What is it?</span><input data-autofocus className={`field ${bad ? "a-shake" : ""}`} aria-invalid={bad} placeholder="Aama's birthday" maxLength={60} value={title} onChange={(e) => { setTitle(e.target.value); setBad(false); }} />{bad && <span className="mt-1 block text-sindoor">Give it a name so you know what I am ringing about.</span>}</label>
    <div className="mt-4 flex gap-1 rounded-2xl bg-paper px-2"><Wheel label="Day" items={Array.from({ length: days }, (_, i) => String(i + 1))} at={day} set={setD} /><Wheel label="Month" items={M} at={m} set={setM} /><Wheel label="Year" items={years} at={y} set={setY} /></div>
    <div className="ios-group mt-4"><Switch label="Every year" note="For birthdays and anniversaries" on={yearly} set={setYearly} /></div>
    <div className="mt-4"><Pick label="Ring me" value={before} set={setBefore} options={[["1", "1 day before"], ["3", "3 days"], ["7", "A week"], ["14", "2 weeks"]].map(([value, label]) => ({ value, label }))} /></div>
  </Sheet>;
}
