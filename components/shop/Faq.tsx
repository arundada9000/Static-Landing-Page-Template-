import Icon from "../art/Icon";
export default function Faq({ list }: { list: [string, string][] }) {
  return <div className="grid items-start gap-3 md:grid-cols-2">{list.map(([q, a]) => <details key={q} name="faq" className="group card open:border-link"><summary className="flex min-h-14 items-center gap-3 px-4 py-3 text-[1.1rem] leading-snug font-bold"><span className="flex-1">{q}</span><Icon name="down" size={20} className="shrink-0 text-link transition-transform duration-300 group-open:rotate-180" /></summary><p className="px-4 pb-4 text-soft">{a}</p></details>)}</div>;
}
