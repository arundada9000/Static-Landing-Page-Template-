import { gestures, keyMap } from "@/lib/keys";
export default function KeyList() {
  return <div className="grid gap-5 md:grid-cols-2">
    <section><h3 className="mb-2 text-[1.2rem]">With your hands</h3><dl className="ios-group">{gestures.map(([a, b]) => <div key={a} className="ios-row block! py-2.5"><dt className="font-bold">{a}</dt><dd className="leading-snug text-soft">{b}</dd></div>)}</dl></section>
    <div className="space-y-5">{keyMap.map((g) => <section key={g.group}><h3 className="mb-2 text-[1.2rem]">{g.group}</h3><dl className="ios-group">{g.keys.map(([k, what]) => <div key={what} className="ios-row min-h-11!"><dt className="flex w-28 shrink-0 gap-1.5">{k.map((x) => <kbd key={x}>{x}</kbd>)}</dt><dd>{what}</dd></div>)}</dl></section>)}</div>
  </div>;
}
