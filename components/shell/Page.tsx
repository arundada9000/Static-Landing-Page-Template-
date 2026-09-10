import { ViewTransition } from "react";
import Link from "next/link";
import Icon from "../art/Icon";
/** Title block shared by the inner pages: a painted board hung on the tiles */
export default function Page({ title, intro, trail, art, children, narrow }: { title: string; intro?: React.ReactNode; trail?: [string, string][]; art?: React.ReactNode; children: React.ReactNode; narrow?: boolean }) {
  return (
    <ViewTransition enter="page" exit="page" default="none"><main id="main" className="wrap pt-7 md:pt-10">
      {trail && <nav aria-label="Breadcrumb" className="mb-3"><ol className="flex flex-wrap items-center gap-1 text-[.95rem] text-soft"><li><Link href="/" className="inline-flex min-h-9 items-center hover:text-link">Shop front</Link></li>{trail.map(([l, h]) => <li key={h} className="flex items-center gap-1"><Icon name="right" size={13} /><Link href={h} className="inline-flex min-h-9 items-center hover:text-link">{l}</Link></li>)}</ol></nav>}
      <div className={`flex items-end justify-between gap-6 ${narrow ? "max-w-3xl" : ""}`}><div className="flex-1"><h1 className="text-[clamp(2.3rem,6vw,3.7rem)]">{title}</h1>{intro && <div className="prose-w mt-3 text-[1.15rem] leading-normal text-soft">{intro}</div>}</div>{art && <div className="hidden shrink-0 sm:block" data-live>{art}</div>}</div>
      <div className={`mt-8 ${narrow ? "max-w-3xl" : ""}`}>{children}</div>
    </main></ViewTransition>
  );
}
