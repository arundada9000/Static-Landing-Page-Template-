"use client";
import Sheet from "../ui/Sheet"; import InstallSteps from "../shop/InstallSteps";
export default function Install({ onClose }: { onClose: () => void }) { return <Sheet title="Install the shop" onClose={onClose}><InstallSteps /></Sheet>; }
