"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Package,
  Info,
  ShoppingBag,
  Phone,
  Menu,
  X,
  Star,
  Heart,
  Palette,
  Check,
} from "lucide-react";
import { siteConfig, navLinks } from "@/config/site";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useTheme, themes } from "../context/ThemeContext";

const mobileLinks = [
  { label: "Home", href: "/", icon: Home },
  { label: "Products", href: "/#products", icon: Package },
  { label: "Shop", href: "/shop", icon: ShoppingBag },
  { label: "About", href: "/about", icon: Info },
  { label: "Contact", href: "/contact", icon: Phone },
];

const sidebarLinks = [
  { label: "Home", href: "/", icon: Home },
  { label: "Shop", href: "/shop", icon: ShoppingBag },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "About", href: "/about", icon: Info },
  { label: "Products", href: "/#products", icon: Package },
  { label: "Benefits", href: "/#benefits", icon: Star },
  { label: "Contact", href: "/contact", icon: Phone },
];

export default function Navbar() {
  const { openCart, totalItems } = useCart();
  const { wishlist } = useWishlist();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const pressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0.1,
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          if (id) setActiveHash(id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );
    const sections = document.querySelectorAll(
      "section[id], footer[id], div[id]",
    );
    sections.forEach((section) => observer.observe(section));

    if (window.location.hash) {
      setActiveHash(window.location.hash.replace("#", ""));
    } else if (window.scrollY === 0) {
      setActiveHash("");
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [pathname]);

  const getIsActive = (href: string) => {
    if (href.startsWith("/#")) {
      const hash = href.replace("/#", "");
      return pathname === "/" && activeHash === hash;
    }
    if (href === "/") return pathname === "/" && !activeHash;
    return pathname.startsWith(href) && href !== "/";
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveHash("");
      setMobileMenuOpen(false);
      return;
    }
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const hash = href.replace("/", "");
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", hash);
      }
      setMobileMenuOpen(false);
      return;
    }
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    return () => {
      if (pressTimerRef.current) {
        clearTimeout(pressTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!themeOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [themeOpen]);

  return (
    <>
      {/* Top Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 md:top-4 md:left-1/2 md:-translate-x-1/2 md:w-[95%] lg:w-[92%] md:max-w-6xl ${
          scrolled
            ? "md:rounded-full md:shadow-[0_4px_40px_rgba(0,0,0,0.08)] bg-white/95 backdrop-blur-xl border-b md:border border-stone-200/80"
            : "bg-white border-b md:border border-stone-100 md:shadow-[0_2px_12px_rgba(0,0,0,0.04)] md:rounded-full"
        }`}
      >
        <div className="px-4 sm:px-6 md:px-5 lg:px-6">
          <div className="flex items-center justify-between h-16 md:h-[68px] gap-4">
            {/* Logo */}
            <Link
              href="/"
              onClick={(e) => handleLinkClick(e, "/")}
              className="flex items-center gap-3 group shrink-0 ios-press"
            >
              {siteConfig.logoSrc ? (
                <div className="relative w-10 h-10 md:w-11 md:h-11">
                  <Image
                    src={siteConfig.logoSrc}
                    alt={siteConfig.name}
                    fill
                    sizes="44px"
                    priority
                    className="object-contain"
                  />
                </div>
              ) : (
                <div
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-extrabold text-lg text-white"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  {siteConfig.name.charAt(0)}
                </div>
              )}
              <div className="hidden sm:block leading-none">
                <span className="font-extrabold text-base lg:text-lg text-stone-900 block">
                  {siteConfig.name}
                </span>
                <span
                  className="text-[10px] font-bold tracking-widest uppercase"
                  style={{ color: "var(--color-primary)" }}
                >
                  {siteConfig.tagline}
                </span>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden xl:flex flex-1 justify-center items-center">
              <div className="flex items-center gap-0.5 bg-stone-100/80 rounded-full p-1">
                {navLinks.map((link) => {
                  const isActive = getIsActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`relative px-4 lg:px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 select-none ${
                        isActive
                          ? "text-stone-900 bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                          : "text-stone-500 hover:text-stone-800"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Desktop CTA & Mobile Hamburger */}
            <div className="flex items-center gap-1 sm:gap-2 lg:gap-3 shrink-0">
              {/* Shop Now CTA */}
              <Link
                href="/shop"
                className="hidden xl:flex items-center gap-2 text-white px-5 lg:px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 group"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <ShoppingBag className="w-4 h-4 group-hover:-rotate-12 transition-transform duration-300" />
                <span className="whitespace-nowrap">Shop Now</span>
              </Link>

              {/* Theme Picker */}
              <div ref={themeRef} className="relative">
                <button
                  onClick={() => setThemeOpen(!themeOpen)}
                  className="p-2.5 text-stone-500 hover:bg-stone-100/80 rounded-full transition-all duration-200 ios-press flex items-center justify-center cursor-pointer"
                  aria-label="Change theme"
                >
                  <Palette className="w-5 h-5 sm:w-[22px] sm:h-[22px]" style={{ color: theme.primary }} />
                </button>
                <AnimatePresence>
                  {themeOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-stone-200/80 p-3 w-[170px] z-50"
                    >
                      <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest px-2 mb-2">Theme</p>
                      <div className="space-y-0.5">
                        {themes.map((t) => (
                          <button
                            key={t.id}
                            onClick={() => { setTheme(t.id); setThemeOpen(false); }}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                              theme.id === t.id
                                ? "bg-stone-100 text-stone-900"
                                : "text-stone-600 hover:bg-stone-50"
                            }`}
                          >
                            <div
                              className="w-4 h-4 rounded-full shrink-0 border-2 border-white shadow-sm"
                              style={{ backgroundColor: t.primary }}
                            />
                            <span className="flex-1 text-left">{t.name}</span>
                            {theme.id === t.id && <Check className="w-3.5 h-3.5" style={{ color: t.primary }} />}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="relative p-2.5 text-stone-500 hover:text-rose-500 hover:bg-rose-50/80 rounded-full transition-all duration-200 ios-press flex items-center justify-center"
                aria-label="View Wishlist"
              >
                <Heart className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-rose-500 text-white text-[9px] font-black flex items-center justify-center rounded-full shadow-sm">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative p-2.5 text-stone-500 hover:bg-stone-100/80 rounded-full transition-all duration-200 ios-press flex items-center justify-center cursor-pointer"
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-rose-500 text-white text-[9px] font-black flex items-center justify-center rounded-full shadow-sm">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger */}
              <button
                className="xl:hidden p-2.5 text-stone-500 hover:bg-stone-100/80 rounded-full transition-all duration-200 ios-press flex items-center justify-center cursor-pointer"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Fullscreen Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden fixed inset-0 z-40 bg-stone-900/30 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="xl:hidden fixed top-0 right-0 z-40 w-[85%] max-w-sm h-full bg-white shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-6 pt-6 pb-4">
                <h2 className="text-xl font-extrabold text-stone-900">Menu</h2>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 -mr-2 text-stone-400 hover:bg-stone-100 rounded-full transition-all ios-press cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4">
                <div className="space-y-1">
                  {sidebarLinks.map((link) => {
                    const isActive = getIsActive(link.href);
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 ios-press group ${
                          isActive
                            ? "bg-[var(--color-primary)]/10"
                            : "hover:bg-stone-50"
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                            isActive
                              ? "bg-[var(--color-primary)] text-white shadow-md"
                              : "bg-stone-100 text-stone-500 group-hover:bg-stone-200"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-base font-bold transition-colors ${
                            isActive ? "text-[var(--color-primary)]" : "text-stone-700 group-hover:text-stone-900"
                          }`}
                        >
                          {link.label}
                        </span>
                        {link.label === "Wishlist" && wishlist.length > 0 && (
                          <span className="ml-auto px-2 py-0.5 bg-rose-100 text-rose-600 text-[10px] font-bold rounded-full">
                            {wishlist.length}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 pb-8 border-t border-stone-100">
                <Link
                  href="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 text-white px-6 py-4 rounded-2xl font-extrabold w-full text-base shadow-lg ios-press-deep transition-all"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  <ShoppingBag className="w-5 h-5" />
                  Visit Shop
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-stone-200/80 z-50 pb-safe shadow-[0_-2px_20px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-around px-2 h-[60px]">
          {mobileLinks.map((link) => {
            const isActive = getIsActive(link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.label}
                href={link.href}
                className="flex flex-col items-center justify-center w-[20%] relative group"
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                <div
                  className={`p-1.5 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "scale-105"
                      : "text-stone-500 group-hover:text-stone-800 group-hover:scale-105"
                  }`}
                >
                  <Icon
                    className="w-[22px] h-[22px] transition-colors duration-200"
                    style={isActive ? { color: "var(--color-primary)" } : {}}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />
                </div>
                <span
                  className={`text-[10px] font-bold tracking-tight transition-all duration-200 ${
                    isActive
                      ? ""
                      : "text-stone-500"
                  }`}
                  style={isActive ? { color: "var(--color-primary)" } : {}}
                >
                  {link.label}
                </span>
                {isActive && (
                  <div
                    className="absolute -top-0.5 w-5 h-[3px] rounded-full"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
