/** 125000 becomes "Rs 1,25,000", grouped the way it is said in Nepal */
export const rs = (n: number) => `Rs ${Math.round(n).toLocaleString("en-IN")}`;
export const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** YYYY-MM-DD in the visitor's own time zone */
export const isoDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const niceDay = (iso: string, year = false) =>
  new Date(iso + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(year && { year: "numeric" }) });
