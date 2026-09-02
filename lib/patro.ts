export interface Occasion { id: string; title: string; date: string; yearly: boolean; daysBefore: number; budget?: number; emoji?: never }
export interface Festival { date: string; name: string; idea: string; q: string; sure: boolean }
/**
 * Lunar festivals move every year and a panchanga committee has the last word,
 * so anything not on a fixed date is marked as expected (sure: false).
 */
export const festivals: Festival[] = [
  { date: "2027-01-01", name: "New Year's Day", idea: "A journal with nothing in it yet", q: "journal", sure: true },
  { date: "2027-02-14", name: "Valentine's Day", idea: "Order flowers by the 11th", q: "bouquet", sure: true },
  { date: "2027-03-08", name: "Women's Day", idea: "Something better than a card", q: "gift under 10000", sure: true },
  { date: "2027-03-21", name: "Holi (hills)", idea: "Not the cashmere", q: "apparel", sure: false },
  { date: "2027-04-14", name: "Nepali New Year 2084", idea: "A fresh start for a desk", q: "desk", sure: false },
  { date: "2027-08-17", name: "Janai Purnima", idea: "For a brother or a sister", q: "bracelets", sure: false },
  { date: "2027-09-30", name: "Ghatasthapana", idea: "Dashain begins. Big deliveries slow down", q: "home", sure: false },
  { date: "2027-10-09", name: "Vijaya Dashami", idea: "New clothes for tika", q: "apparel", sure: false },
  { date: "2027-10-29", name: "Laxmi Puja", idea: "Light for the doorway", q: "bulb", sure: false },
  { date: "2027-10-31", name: "Bhai Tika", idea: "Sisters are owed something good", q: "gift", sure: false },
  { date: "2027-12-25", name: "Christmas Day", idea: "Things that wrap easily", q: "gift under 20000", sure: true },
];
const DAY = 86400000;
const at = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
/** The next time this happens, counting today. 29 February falls back to the 28th. */
export function nextDate(o: Pick<Occasion, "date" | "yearly">, now: Date): Date {
  const first = at(o.date), today = midnight(now);
  if (!o.yearly || first >= today) return first;
  const [, m, d] = o.date.split("-").map(Number);
  const make = (y: number) => { const x = new Date(y, m - 1, d); return x.getMonth() === m - 1 ? x : new Date(y, m, 0); };
  const thisYear = make(today.getFullYear());
  return thisYear >= today ? thisYear : make(today.getFullYear() + 1);
}
export const daysUntil = (d: Date, now: Date) => Math.round((midnight(d).getTime() - midnight(now).getTime()) / DAY);
export const due = (list: Occasion[], now: Date) =>
  list.map((o) => ({ o, days: daysUntil(nextDate(o, now), now) })).filter((x) => x.days >= 0 && x.days <= x.o.daysBefore).sort((a, b) => a.days - b.days);

const esc = (s: string) => s.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n");
export function toIcs(o: Occasion, now: Date, url: string) {
  const d = nextDate(o, now), end = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  const f = (x: Date) => `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, "0")}${String(x.getDate()).padStart(2, "0")}`;
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sajilo Store//Patro//EN", "BEGIN:VEVENT", `UID:${o.id}@sajilo-store`,
    `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, "")}`, `DTSTART;VALUE=DATE:${f(d)}`, `DTEND;VALUE=DATE:${f(end)}`,
    ...(o.yearly ? ["RRULE:FREQ=YEARLY"] : []), `SUMMARY:${esc(o.title)}`, `DESCRIPTION:${esc(`Find something: ${url}/patro`)}`,
    "BEGIN:VALARM", "ACTION:DISPLAY", `TRIGGER:-P${o.daysBefore}D`, `DESCRIPTION:${esc(o.title)}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
