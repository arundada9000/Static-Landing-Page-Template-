"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";

const swipePages = ["/", "/shop", "/about", "/contact"];

export default function SwipeNav() {
  const router = useRouter();
  const pathname = usePathname();
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const isSwiping = useRef(false);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  useEffect(() => {
    const idx = swipePages.indexOf(pathname);
    setCurrentPageIndex(idx >= 0 ? idx : 0);
  }, [pathname]);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    isSwiping.current = false;
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;

    if (!isSwiping.current) {
      if (Math.abs(deltaX) > 10 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
        isSwiping.current = true;
      } else if (Math.abs(deltaY) > 10) {
        return;
      }
    }

    if (!isSwiping.current) return;
    e.preventDefault();
  }, []);

  const handleTouchEnd = useCallback(
    (e: TouchEvent) => {
      if (!isSwiping.current) return;
      isSwiping.current = false;

      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStartX.current;
      const threshold = 80;

      if (deltaX < -threshold && currentPageIndex < swipePages.length - 1) {
        router.push(swipePages[currentPageIndex + 1]);
      } else if (deltaX > threshold && currentPageIndex > 0) {
        router.push(swipePages[currentPageIndex - 1]);
      }
    },
    [currentPageIndex, router]
  );

  useEffect(() => {
    if (!swipePages.includes(pathname)) return;

    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [pathname, handleTouchStart, handleTouchMove, handleTouchEnd]);

  const isSwipeablePage = swipePages.includes(pathname);
  if (!isSwipeablePage) return null;

  return (
    <div className="fixed bottom-20 md:hidden left-1/2 -translate-x-1/2 z-40 flex gap-1.5">
      {swipePages.map((page, idx) => (
        <div
          key={page}
          className="rounded-full transition-all duration-300"
          style={{
            width: idx === currentPageIndex ? 16 : 6,
            height: 6,
            backgroundColor:
              idx === currentPageIndex
                ? "var(--color-primary)"
                : "rgba(0,0,0,0.15)",
          }}
        />
      ))}
    </div>
  );
}
