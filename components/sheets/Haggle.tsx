"use client";
import Sheet from "../ui/Sheet"; import Wait from "./Wait"; import HaggleTable from "../shop/HaggleTable"; import { useItems } from "@/lib/items";
export default function Haggle({ id, onClose }: { id?: string; onClose: () => void }) {
  const { items, bad, retry } = useItems(), p = items?.find((x) => x.id === id);
  return <Sheet title="Haggle" onClose={onClose}>{p ? <HaggleTable p={p} /> : <Wait bad={bad || !!items} retry={retry} />}</Sheet>;
}
