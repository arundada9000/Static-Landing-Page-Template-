"use client";
import Sheet from "../ui/Sheet"; import KeyList from "../shop/KeyList";
export default function Keys({ onClose }: { onClose: () => void }) { return <Sheet title="Keys and gestures" onClose={onClose} wide><KeyList /></Sheet>; }
