import type { Item } from "./types";
export interface Line { id: string; options: Record<string, string>; qty: number }
export interface Deal { price: number; until: number }
export interface Customer { name: string; area: string; note: string; pay: string }
export interface OrderLine { id: string; name: string; options: string; qty: number; price: number; ask?: number }
export interface Order { no: string; at: number; lines: OrderLine[]; total: number; ask: number; customer: Customer; status: Status }
export type Status = "sent" | "confirmed" | "arrived" | "cancelled";

const rs = (n: number) => `Rs ${Math.round(n).toLocaleString("en-IN")}`;
export const lineKey = (l: Pick<Line, "id" | "options">) =>
  l.id + "|" + Object.keys(l.options).sort().map((k) => `${k}=${l.options[k]}`).join("&");
export const firstChoices = (p: Pick<Item, "options">) =>
  Object.fromEntries(p.options.map((o) => [o.id, o.choices[0]]));

export function priceUp(lines: Line[], items: Item[], deals: Record<string, Deal>, now: number): OrderLine[] {
  return lines.flatMap((l) => {
    const p = items.find((x) => x.id === l.id);
    if (!p) return [];
    const d = deals[l.id];
    const ask = d && d.until > now && d.price < p.price ? d.price : undefined;
    const options = p.options.filter((o) => l.options[o.id]).map((o) => `${o.name}: ${l.options[o.id]}`).join(", ");
    return [{ id: p.id, name: p.name, options, qty: l.qty, price: p.price, ask }];
  });
}
export const totals = (lines: OrderLine[]) => ({
  total: lines.reduce((s, l) => s + l.price * l.qty, 0),
  ask: lines.reduce((s, l) => s + (l.ask ?? l.price) * l.qty, 0),
  count: lines.reduce((s, l) => s + l.qty, 0),
});
/** Short, sayable over a phone, and unique enough for one phone's worth of orders */
export const orderNo = (at: number) => {
  const d = new Date(at);
  return `SS-${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${(at % 46656).toString(36).toUpperCase().padStart(3, "0")}`;
};
export function message(o: Omit<Order, "status">, url: string) {
  const out = [`*Bill ${o.no}*`, ""];
  o.lines.forEach((l, i) => {
    out.push(`${i + 1}. ${l.name} x ${l.qty}`);
    if (l.options) out.push(`   ${l.options}`);
    out.push(l.ask ? `   ${rs(l.price)} each. I would like ${rs(l.ask)}, please` : `   ${rs(l.price)} each`);
    out.push(`   ${url}/shop/${l.id}`);
  });
  out.push("", `Shelf total: ${rs(o.total)}`);
  if (o.ask < o.total) out.push(`Total I am asking for: ${rs(o.ask)}`);
  const c = o.customer;
  out.push("");
  if (c.name) out.push(`Name: ${c.name}`);
  if (c.area) out.push(`Deliver to: ${c.area}`);
  if (c.pay) out.push(`I would like to pay by: ${c.pay}`);
  if (c.note) out.push(`Note: ${c.note}`);
  out.push("", "Please confirm the stock, the delivery charge and the final price.");
  return out.join("\n");
}
