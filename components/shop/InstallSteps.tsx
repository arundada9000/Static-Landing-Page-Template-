"use client";
import { installEvent, isApple, isInstalled } from "@/lib/install"; import { useReady } from "@/lib/store"; import { chit } from "@/lib/state"; import { feel } from "@/lib/feel"; import Icon from "../art/Icon"; import Logo from "../art/Logo";
export default function InstallSteps() {
  const ev = installEvent.use(), ready = useReady(), has = ready && isInstalled(), apple = ready && isApple();
  const steps = apple ? ["Open this page in Safari", "Tap the Share button, the square with an arrow", "Choose Add to Home Screen, then Add"] : ["Open the browser menu, usually three dots", "Choose Install app or Add to Home screen", "Press Install"];
  return <div><div className="mx-auto mb-5 grid w-fit justify-items-center gap-2"><span className="grid size-24 place-items-center rounded-[22px] bg-[#e4eeec] shadow-lg"><Logo size={74} /></span><b>Sajilo Store</b></div>
    {has ? <p className="text-center font-semibold">It is installed. You are standing in it.</p> : ev ? <button className="btn btn-tag w-full" onClick={async () => { await ev.prompt(); const c = await ev.userChoice; if (c.outcome === "accepted") { feel("shutter"); chit("Installed. Look for the teal bag."); } installEvent.set(null); }}><Icon name="install" />Install now</button>
      : <ol className="ios-group">{steps.map((s, i) => <li key={s} className="ios-row"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-tag font-bold text-[#2b1d00]">{i + 1}</span>{s}</li>)}</ol>}
    <p className="mt-4 text-soft">It opens like an app, without the browser around it. Pages you have visited, your jhola and your khata work with no connection. Nothing comes from an app store, and removing it is the same as removing any app.</p></div>;
}
