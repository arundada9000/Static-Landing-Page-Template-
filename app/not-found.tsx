"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft, ShoppingBag, Heart } from "lucide-react";
import { useState, useEffect } from "react";

const funnyMessages = [
  { title: "404", subtitle: "Page not found", joke: "This page went on vacation without telling anyone." },
  { title: "404", subtitle: "Lost in the void", joke: "We searched everywhere, even behind the couch. Nothing." },
  { title: "404", subtitle: "Oops", joke: "This page ghosted us too." },
  { title: "404", subtitle: "Well, this is awkward", joke: "The page you're looking for took a wrong turn at Albuquerque." },
  { title: "404", subtitle: "Nothing here", joke: "Even our 404 page couldn't find a 404 page for this." },
  { title: "404", subtitle: "Page took an L", joke: "It's not you, it's us. Actually, no, it's definitely the URL." },
  { title: "404", subtitle: "Still loading...", joke: "Just kidding. It's never loading. We made that up." },
  { title: "404", subtitle: "Gone fishing", joke: "This page is probably sipping margaritas on a beach somewhere." },
];

export default function NotFound() {
  const [msg] = useState(() => funnyMessages[Math.floor(Math.random() * funnyMessages.length)]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4 overflow-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-[0.07]"
          style={{ background: "var(--color-primary)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-[0.05]"
          style={{ background: "var(--color-accent)" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="text-center relative z-10 max-w-lg">
        {/* Big 404 with parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          style={{ x: mousePos.x, y: mousePos.y }}
          className="mb-8"
        >
          <span
            className="text-[10rem] md:text-[14rem] font-black leading-none tracking-tighter select-none"
            style={{ color: "var(--color-primary)" }}
          >
            {msg.title}
          </span>
        </motion.div>

        {/* Subtitle */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="text-2xl md:text-3xl font-extrabold text-stone-900 mb-3"
        >
          {msg.subtitle}
        </motion.h1>

        {/* Funny joke */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, type: "spring", stiffness: 200 }}
          className="text-stone-500 text-lg mb-10 leading-relaxed"
        >
          {msg.joke}
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-white transition-all duration-300 ios-magnetic shadow-lg shadow-[var(--color-primary)]/20"
            style={{
              background: "var(--color-primary)",
            }}
          >
            <Home className="w-4.5 h-4.5" />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-stone-700 bg-white border border-stone-200 hover:border-stone-300 hover:shadow-md transition-all duration-300 ios-press cursor-pointer"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
            Go Back
          </button>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-12 flex items-center justify-center gap-6 text-sm font-semibold text-stone-400"
        >
          <Link href="/shop" className="flex items-center gap-1.5 hover:text-stone-700 transition-colors ios-press">
            <ShoppingBag className="w-4 h-4" />
            Shop
          </Link>
          <span className="text-stone-200">|</span>
          <Link href="/wishlist" className="flex items-center gap-1.5 hover:text-rose-500 transition-colors ios-press">
            <Heart className="w-4 h-4" />
            Wishlist
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
