"use client";
import { useEffect } from "react"; import Link from "next/link"; import Sahuji from "@/components/art/Sahuji"; import { waLink } from "@/config/site";
export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main id="main" className="wrap grid items-center gap-10 pt-10 md:grid-cols-2">
    <div><h1 className="text-[clamp(2.3rem,6vw,3.8rem)]">A shelf came down</h1><p className="mt-3 max-w-md text-[1.15rem] text-soft">Something on this page broke. It is our fault, and your jhola and khata are safe. Putting it back up usually works.</p>
      <div className="mt-6 flex flex-wrap gap-3"><button className="btn" onClick={() => retry()}>Put it back up</button><Link href="/" className="btn btn-plain">Shop front</Link></div>
      <a className="link mt-4 inline-flex min-h-11 items-center" target="_blank" rel="noopener" href={waLink(`Something broke on the website${error.digest ? ` (code ${error.digest})` : ""}. I was trying to `)}>Tell the shop what you were doing</a></div>
    <div className="mx-auto w-full max-w-md" aria-hidden="true"><Sahuji face="hurt" className="mx-auto h-44" /><div className="a-shake"><div className="rack rotate-[13deg]" /></div><svg viewBox="0 0 400 110" className="mt-8 w-full" stroke="#20160f" strokeWidth="3"><path d="m40 50 60-20 24 62-62 16z" fill="#c08a4e" /><circle cx="180" cy="82" r="22" fill="#c62d1b" /><path d="m235 104 14-58 38 8-12 58z" fill="#2c5aa8" /><path d="M318 104V60h46v44z" fill="#ffc32b" transform="rotate(-18 340 84)" /></svg><div className="h-1.5 rounded bg-[var(--steel-d)]" /></div>
  </main>;
}
