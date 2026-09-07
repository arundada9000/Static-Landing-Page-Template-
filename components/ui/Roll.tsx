/** A price whose digits roll to the new number, like the meter in a taxi */
export default function Roll({ children: t, className = "" }: { children: string; className?: string }) {
  const c = [...t]; return <span className={`inline-block whitespace-nowrap ${className}`}><span className="sr-only">{t}</span><span aria-hidden="true" className="roll">{c.map((x, i) => /\d/.test(x) ? <span key={c.length - i} className="roll-d"><i style={{ transform: `translateY(${-x * 10}%)` }}>{"0123456789".split("").map((n) => <b key={n}>{n}</b>)}</i></span> : <span key={c.length - i} className="whitespace-pre">{x}</span>)}</span></span>;
}
