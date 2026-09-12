"use client";
import Sahuji from "../art/Sahuji";
export default function Wait({ bad, retry }: { bad: boolean; retry: () => void }) {
  return <div className="grid min-h-56 place-items-center text-center" role="status"><div><Sahuji face={bad ? "hurt" : "thinking"} className="mx-auto h-32" /><p className="mt-2 font-semibold">{bad ? "I could not reach the stockroom." : "Let me look at the back..."}</p>{bad && <button className="btn mt-3" onClick={retry}>Look again</button>}</div></div>;
}
