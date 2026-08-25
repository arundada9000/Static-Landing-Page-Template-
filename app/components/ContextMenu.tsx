"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ContextMenuItem {
  label: string;
  icon: React.ReactNode;
  action: () => void;
  destructive?: boolean;
}

interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  items: ContextMenuItem[];
}

export default function ContextMenu() {
  const [menu, setMenu] = useState<ContextMenuState>({
    visible: false,
    x: 0,
    y: 0,
    items: [],
  });
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setMenu((prev) => ({ ...prev, visible: false }));
  }, []);

  // Listen for custom event from product cards
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      const padding = 12;
      let x = detail.x;
      let y = detail.y;
      const itemCount = detail.items.length;
      if (x + 220 > window.innerWidth) x = window.innerWidth - 220 - padding;
      if (y + itemCount * 48 > window.innerHeight)
        y = window.innerHeight - itemCount * 48 - padding;
      if (x < padding) x = padding;
      if (y < padding) y = padding;
      setMenu({ visible: true, x, y, items: detail.items });
    };
    window.addEventListener("contextmenu:show", handler);
    return () => window.removeEventListener("contextmenu:show", handler);
  }, []);

  useEffect(() => {
    if (!menu.visible) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menu.visible, closeMenu]);

  return (
    <AnimatePresence>
      {menu.visible && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[998]"
            onClick={closeMenu}
          />
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, scale: 0.9, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -2 }}
            transition={{ duration: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed z-[999] min-w-[200px] bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.04)] p-1.5"
            style={{ left: menu.x, top: menu.y }}
          >
            {menu.items.map((item, idx) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.03 }}
                onClick={() => {
                  item.action();
                  closeMenu();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer ${
                  item.destructive
                    ? "text-red-500 hover:bg-red-50"
                    : "text-stone-700 hover:bg-stone-100"
                }`}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
