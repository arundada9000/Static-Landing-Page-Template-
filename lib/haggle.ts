/**
 * The haggling game. Pure functions, no clock and no Math.random, so a round
 * can be replayed and tested. The result is only ever a price to ASK for:
 * the real shop confirms it in the chat.
 */
export type Mood = "calm" | "amused" | "thinking" | "hurt" | "happy" | "done";
export interface Round {
  price: number; floor: number; counter: number; tries: number;
  offers: number[]; mood: Mood; line: string; over: boolean; deal?: number;
}
export const TRIES = 4;

export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967296;
}
/** Round to a number a person would actually say */
export function sayable(n: number) {
  const step = n >= 50000 ? 500 : n >= 10000 ? 100 : n >= 2000 ? 50 : 10;
  return Math.round(n / step) * step;
}
const pick = <T,>(list: T[], seed: string) => list[Math.floor(hash(seed) * list.length)];

const LINES = {
  open: ["Good eye. That one is {p}. What were you thinking?", "{p}. For you, still {p}. Go on, say a number.", "Everyone asks. {p} is the price. Your turn."],
  insult: ["At {o} I would be paying you to take it.", "{o}? Is this for the photo of it?", "My tea just went cold. {o}."],
  low: ["No, no. The rickshaw here cost more. I could do {c}.", "You have done this before. {c}, and I am being kind.", "My brother would shout at me. {c}."],
  near: ["Now we are talking. {c} and I will wrap it myself.", "Close. So close. {c}.", "{c}. Look, I am already reaching for the bag."],
  yes: ["Done. {o}. Do not tell the neighbours.", "Fine, {o}. You drive like a taxi, but fine.", "{o} it is. Put it on the bill before I change my mind."],
  full: ["Full price? Sit down, have some tea. I will take {c} off my own conscience.", "Nobody pays the sticker, child. {c}."],
  last: ["That is my last word: {c}. Take it or leave the shop smiling.", "I have a family. {c}, final."],
};
const say = (list: string[], seed: string, o: number, c: number, p: number) => {
  const f = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;
  return pick(list, seed).replaceAll("{o}", f(o)).replaceAll("{c}", f(c)).replaceAll("{p}", f(p));
};

export function openRound(id: string, price: number, day: string, max: number): Round {
  const give = max * (0.45 + 0.55 * hash(id + day));
  return {
    price, floor: Math.max(sayable(price * (1 - give)), Math.ceil(price * (1 - max))), counter: price, tries: TRIES,
    offers: [], mood: "calm", over: false, line: say(LINES.open, id + day, 0, price, price),
  };
}

export function offer(r: Round, amount: number): Round {
  if (r.over) return r;
  const o = Math.round(amount), seed = `${r.price}:${r.offers.length}:${o}`;
  const next = { ...r, offers: [...r.offers, o], tries: r.tries - 1 };
  if (o >= r.counter) {
    // Paying the sticker on the first go earns a small kindness
    const kind = Math.max(r.floor, sayable(r.price * 0.98));
    if (r.offers.length === 0 && kind < r.price)
      return { ...next, over: true, deal: kind, counter: kind, mood: "happy", line: say(LINES.full, seed, o, kind, r.price) };
    return { ...next, over: true, deal: r.counter, mood: "happy", line: say(LINES.yes, seed, r.counter, r.counter, r.price) };
  }
  if (o >= r.floor) return { ...next, over: true, deal: o, counter: o, mood: "happy", line: say(LINES.yes, seed, o, o, r.price) };
  const insult = o < r.price * 0.6;
  const near = o >= r.floor * 0.93;
  const step = insult ? 0.12 : near ? 0.6 : 0.4;
  const counter = Math.max(r.floor, Math.min(r.counter, sayable(r.counter - (r.counter - r.floor) * step)));
  const tries = next.tries - (insult && next.tries > 1 ? 1 : 0);
  if (tries <= 0)
    return { ...next, tries: 0, counter, over: true, mood: "done", line: say(LINES.last, seed, o, counter, r.price) };
  return {
    ...next, tries, counter, mood: insult ? "hurt" : near ? "amused" : "thinking",
    line: say(insult ? LINES.insult : near ? LINES.near : LINES.low, seed, o, counter, r.price),
  };
}
/** Accept whatever is on the counter right now, including after the last word */
export const accept = (r: Round): Round => ({
  ...r, over: true, deal: r.counter, mood: "happy", line: say(LINES.yes, `${r.counter}`, r.counter, r.counter, r.price),
});
