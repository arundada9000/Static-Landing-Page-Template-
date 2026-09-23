import Link from "next/link"; import { Fragment } from "react"; import { getProduct, toItem } from "@/lib/catalogue"; import { slug } from "@/lib/format"; import Goods from "./Goods";
/** A small Markdown renderer: headings, lists, tables, quotes, bold, code, links, and {{goods: a, b}} for products */
function inline(t: string): React.ReactNode { return t.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((x, i) => { if (x.startsWith("**")) return <b key={i}>{x.slice(2, -2)}</b>; if (x.startsWith("`")) return <code key={i}>{x.slice(1, -1)}</code>; const m = x.match(/^\[([^\]]+)\]\(([^)]+)\)$/); if (m) return m[2].startsWith("/") ? <Link key={i} href={m[2]} className="link">{m[1]}</Link> : <a key={i} href={m[2]} className="link" target="_blank" rel="noopener">{m[1]}</a>; return <Fragment key={i}>{x}</Fragment>; }); }
export default function Words({ md }: { md: string }) {
  return <div className="words">{md.trim().split(/\n{2,}/).map((b, i) => {
    if (b.startsWith("## ")) return <h2 key={i} id={slug(b.slice(3))}>{b.slice(3)}</h2>; if (b.startsWith("### ")) return <h3 key={i}>{b.slice(4)}</h3>;
    if (b.startsWith("> ")) return <blockquote key={i}>{inline(b.replace(/^> /gm, ""))}</blockquote>;
    if (b.startsWith("- ")) return <ul key={i}>{b.split("\n").map((l) => <li key={l}>{inline(l.slice(2))}</li>)}</ul>; if (/^\d+\. /.test(b)) return <ol key={i} start={parseInt(b)}>{b.split("\n").map((l) => <li key={l}>{inline(l.replace(/^\d+\. /, ""))}</li>)}</ol>;
    if (b.startsWith("|")) { const r = b.split("\n").filter((l) => !/^\|[-| ]+\|$/.test(l)).map((l) => l.slice(1, -1).split("|").map((c) => c.trim())); return <div key={i} className="tbl" tabIndex={0} role="region" aria-label={r[0][0]}><table><thead><tr>{r[0].map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{r.slice(1).map((row, k) => <tr key={k}>{row.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>)}</tbody></table></div>; }
    if (b.startsWith("{{goods:")) return <div key={i} className="grid grid-cols-2 gap-x-3 gap-y-6 py-3 sm:grid-cols-3">{b.slice(8, -2).split(",").map((x) => getProduct(x.trim())).filter((p) => !!p).map((p, k) => <Goods key={p.id} p={toItem(p)} i={k} />)}</div>;
    return <p key={i}>{inline(b.replace(/\n/g, " "))}</p>;
  })}</div>;
}
