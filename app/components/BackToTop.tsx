"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const circleRef = useRef<SVGCircleElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const showRef = useRef(false);
  const circumference = 2 * Math.PI * 20;

  const updateProgress = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    const offset = circumference - progress * circumference;

    if (circleRef.current) {
      circleRef.current.style.strokeDashoffset = String(offset);
    }

    const shouldShow = scrollTop > 400;
    if (shouldShow !== showRef.current) {
      showRef.current = shouldShow;
      if (buttonRef.current) {
        buttonRef.current.style.opacity = shouldShow ? "1" : "0";
        buttonRef.current.style.transform = shouldShow
          ? "scale(1) translateY(0)"
          : "scale(0.5) translateY(20px)";
        buttonRef.current.style.pointerEvents = shouldShow ? "auto" : "none";
      }
    }
  }, [circumference]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateProgress();
    return () => window.removeEventListener("scroll", onScroll);
  }, [updateProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      ref={buttonRef}
      onClick={scrollToTop}
      className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-50 w-12 h-12 rounded-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.1)] border border-stone-200/80 flex items-center justify-center cursor-pointer hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)] transition-[box-shadow] ios-press group"
      aria-label="Scroll to top"
      style={{
        opacity: 0,
        transform: "scale(0.5) translateY(20px)",
        pointerEvents: "none",
        transition: "opacity 0.3s ease, transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
      }}
    >
      <svg
        className="absolute inset-0 w-full h-full -rotate-90"
        viewBox="0 0 48 48"
      >
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="rgba(0,0,0,0.05)"
          strokeWidth="2.5"
        />
        <circle
          ref={circleRef}
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        />
      </svg>
      <ArrowUp className="w-4.5 h-4.5 text-stone-600 group-hover:text-stone-900 group-hover:-translate-y-0.5 transition-all" />
    </button>
  );
}
