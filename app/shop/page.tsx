"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FadeIn } from "../components/FadeIn";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import QuickView from "../components/QuickView";
import { ShoppingBag, ArrowRight, Search, ListFilter, ArrowUpDown, Tag, Heart, Eye, Link2 } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  allProducts,
  shopCategories,
  formatPrice,
  ShopProduct,
} from "../data/allProducts";

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeBadge, setActiveBadge] = useState("All");
  const [sortOrder, setSortOrder] = useState("default"); // default, asc, desc
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const [gridCols, setGridCols] = useState("3"); // "2", "3", "4"
  const [mobileGridCols, setMobileGridCols] = useState("1"); // "1", "2"
  const { addItem, openCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState<ShopProduct | null>(null);

  const handleContextMenu = useCallback(
    (e: React.MouseEvent, product: ShopProduct) => {
      e.preventDefault();
      e.stopPropagation();
      const items: { label: string; icon: React.ReactNode; action: () => void }[] = [
        {
          label: "Quick View",
          icon: <Eye className="w-4 h-4" />,
          action: () => setQuickViewProduct(product),
        },
        {
          label: isInWishlist(product.id) ? "Remove from Wishlist" : "Add to Wishlist",
          icon: <Heart className="w-4 h-4" fill={isInWishlist(product.id) ? "currentColor" : "none"} />,
          action: () => {
            toggleWishlist(product.id);
          },
        },
        {
          label: "Copy Link",
          icon: <Link2 className="w-4 h-4" />,
          action: () => {
            navigator.clipboard.writeText(`${window.location.origin}/shop/${product.id}`);
            toast.success("Link copied!");
          },
        },
        {
          label: "View Page",
          icon: <ArrowRight className="w-4 h-4" />,
          action: () => { window.location.href = `/shop/${product.id}`; },
        },
      ];
      window.dispatchEvent(
        new CustomEvent("contextmenu:show", {
          detail: { x: e.clientX, y: e.clientY, items },
        }),
      );
    },
    [isInWishlist, toggleWishlist],
  );

  const handleQuickAdd = (e: React.MouseEvent, product: ShopProduct) => {
    e.preventDefault();
    e.stopPropagation();

    // Default to the first choice for every option
    const defaultOptions: Record<string, string> = {};
    if (product.options) {
      product.options.forEach((opt) => {
        defaultOptions[opt.id] = opt.choices[0]; // pick first by default
      });
    }

    addItem({ product, selectedOptions: defaultOptions, quantity: 1 });

    toast.success(`1x ${product.name} added to cart`, {
      description: "Quick add successful.",
      action: {
        label: "View Cart",
        onClick: () => openCart(),
      },
    });
  };

  const filteredProducts = allProducts
    .filter((p) => {
      if (p.active === false) return false;

      const matchesCategory =
        activeCategory === "All" || p.category === activeCategory;

      const matchesBadge =
        activeBadge === "All" || p.badge === activeBadge;

      const matchesSearch =
        searchQuery.trim() === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesBadge && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOrder === "asc") return a.price - b.price;
      if (sortOrder === "desc") return b.price - a.price;
      return 0; // default order based on array index
    });

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, activeBadge, sortOrder, searchQuery]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const getGridClass = () => {
    const mobileClass = mobileGridCols === "2" ? "grid-cols-2 gap-x-3 gap-y-6" : "grid-cols-1 gap-x-8 gap-y-12";
    if (gridCols === "2") return `grid ${mobileClass} sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12`;
    if (gridCols === "4") return `grid ${mobileClass} sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-6 sm:gap-y-10`;
    return `grid ${mobileClass} sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-8 sm:gap-y-12`;
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--color-surface-alt)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Shop", item: `${siteConfig.url}/shop` },
            ],
          }),
        }}
      />
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <div
          className="relative text-white pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden text-center"
          style={{ backgroundColor: "var(--color-primary-dark)" }}
        >
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, color-mix(in srgb, var(--color-primary) 40%, transparent) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <FadeIn>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
                Curated Excellence
              </h1>

              <p className="text-base md:text-lg mb-0 leading-relaxed max-w-xl mx-auto text-white/60 font-medium">
                Premium goods, added to your cart, ordered securely via WhatsApp.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* ── Shop Section ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">

          {/* Filter Bar */}
          <FadeIn direction="up">
            <div className="flex flex-col gap-4 mb-12 max-w-5xl mx-auto">
              {/* Top Row: Search and Mobile Filter Toggle */}
              <div className="flex items-center gap-3">
                <div className="relative flex-1 group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="w-4.5 h-4.5 text-stone-400 group-focus-within:text-stone-700 transition-colors" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-white border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-200 shadow-sm transition-all text-sm font-medium"
                  />
                </div>

                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="sm:hidden flex items-center justify-center p-3 bg-white border border-stone-200 rounded-xl text-stone-700 shadow-sm hover:bg-stone-50 ios-press transition-all cursor-pointer"
                  aria-label="Toggle Filters"
                >
                  <ListFilter className={`w-5 h-5 transition-transform duration-300 ${showFilters ? "rotate-90 text-stone-900" : ""}`} />
                </button>
              </div>

              {/* Bottom Row: Filters (Category, Badge, Sort) */}
              <div
                className={`grid grid-cols-1 sm:grid-cols-3 gap-3 transition-all duration-300 ease-in-out sm:mt-0 ${showFilters
                  ? "grid-rows-[1fr] opacity-100 mt-2"
                  : "grid-rows-[0fr] opacity-0 mt-0 sm:grid-rows-[1fr] sm:opacity-100"
                  }`}
              >
                <div className="overflow-hidden sm:col-span-3 sm:!overflow-visible">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                    {/* Category */}
                    <div className="relative w-full group">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400 group-focus-within:text-stone-700 transition-colors z-10">
                        <ListFilter className="w-4 h-4" />
                      </div>
                      <select
                        value={activeCategory}
                        onChange={(e) => setActiveCategory(e.target.value)}
                        className="w-full pl-10 pr-10 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-200 shadow-sm transition-all appearance-none cursor-pointer text-sm font-medium hover:bg-stone-50"
                      >
                        {shopCategories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat === "All" ? "All Categories" : cat}
                          </option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-stone-400 z-10">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    {/* Badge */}
                    <div className="relative w-full group">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400 group-focus-within:text-stone-700 transition-colors z-10">
                        <Tag className="w-4 h-4" />
                      </div>
                      <select
                        value={activeBadge}
                        onChange={(e) => setActiveBadge(e.target.value)}
                        className="w-full pl-10 pr-10 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-200 shadow-sm transition-all appearance-none cursor-pointer text-sm font-medium hover:bg-stone-50"
                      >
                        <option value="All">All Tags</option>
                        <option value="Bestseller">Bestsellers</option>
                        <option value="Sale">On Sale</option>
                        <option value="New">New Arrivals</option>
                        <option value="Limited">Limited Edition</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-stone-400 z-10">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    {/* Price Sort Dropdown */}
                    <div className="relative w-full group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400 group-focus-within:text-[var(--color-primary)] transition-colors z-10">
                        <ArrowUpDown className="w-4 h-4" />
                      </div>
                      <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="w-full pl-10 pr-10 py-3 bg-white border border-stone-200/80 rounded-xl text-stone-900 focus:outline-none focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/10 shadow-sm hover:border-stone-300 transition-all appearance-none cursor-pointer text-sm font-medium hover:bg-stone-50"
                      >
                        <option value="default">Default Sorting</option>
                        <option value="asc">Price: Low to High</option>
                        <option value="desc">Price: High to Low</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-stone-400 z-10">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-stone-500 font-medium">
              No products found in this category.
            </div>
          ) : (
            <>
              {/* Layout Controls & Product Count */}
              <div className="flex flex-row justify-between items-end sm:items-center gap-4 mb-5 sm:mb-6 mt-[-1rem] sm:mt-0 relative z-10 w-full pl-2 sm:pl-0">
                <div className="text-sm text-stone-500 font-medium">
                  Showing <span className="font-bold text-stone-900">{displayedProducts.length}</span> of <span className="font-bold text-stone-900">{filteredProducts.length}</span> products
                </div>

                <div className="flex items-center gap-2">
                  {/* Mobile Toggle */}
                  <div className="flex sm:hidden items-center gap-1.5 bg-white p-1 rounded-xl border border-stone-200/80 shadow-sm">
                    <button
                      onClick={() => setMobileGridCols("1")}
                      className={`p-2 rounded-lg transition-all duration-200 cursor-pointer ${mobileGridCols === "1" ? "bg-stone-100 text-stone-900 shadow-sm" : "text-stone-400 hover:text-stone-600 hover:bg-stone-50"}`}
                      title="1 Column"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="5" width="16" height="4" rx="1" /><rect x="4" y="15" width="16" height="4" rx="1" /></svg>
                    </button>
                    <button
                      onClick={() => setMobileGridCols("2")}
                      className={`p-2 rounded-lg transition-all duration-200 cursor-pointer ${mobileGridCols === "2" ? "bg-stone-100 text-stone-900 shadow-sm" : "text-stone-400 hover:text-stone-600 hover:bg-stone-50"}`}
                      title="2 Columns"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="6" height="16" rx="1" /><rect x="14" y="4" width="6" height="16" rx="1" /></svg>
                    </button>
                  </div>

                  {/* Desktop Toggle */}
                  <div className="hidden sm:flex items-center gap-1.5 bg-white p-1 rounded-xl border border-stone-200/80 shadow-sm">
                  <button
                    onClick={() => setGridCols("2")}
                    className={`p-2 rounded-lg transition-all duration-200 cursor-pointer ${gridCols === "2" ? "bg-stone-100 text-stone-900 shadow-sm" : "text-stone-400 hover:text-stone-600 hover:bg-stone-50"}`}
                    title="2 Columns"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="18" rx="1" /><rect x="14" y="3" width="7" height="18" rx="1" /></svg>
                  </button>
                  <button
                    onClick={() => setGridCols("3")}
                    className={`p-2 rounded-lg transition-all duration-200 cursor-pointer ${gridCols === "3" ? "bg-stone-100 text-stone-900 shadow-sm" : "text-stone-400 hover:text-stone-600 hover:bg-stone-50"}`}
                    title="3 Columns"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="4" height="18" rx="1" /><rect x="10" y="3" width="4" height="18" rx="1" /><rect x="17" y="3" width="4" height="18" rx="1" /></svg>
                  </button>
                  <button
                    onClick={() => setGridCols("4")}
                    className={`p-2 rounded-lg transition-all duration-200 cursor-pointer ${gridCols === "4" ? "bg-stone-100 text-stone-900 shadow-sm" : "text-stone-400 hover:text-stone-600 hover:bg-stone-50"}`}
                    title="4 Columns"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="3" height="18" rx="1" /><rect x="8" y="3" width="3" height="18" rx="1" /><rect x="13" y="3" width="3" height="18" rx="1" /><rect x="18" y="3" width="3" height="18" rx="1" /></svg>
                  </button>
                </div>
                </div>
              </div>

              <div className={getGridClass()}>
                {displayedProducts.map((product, idx) => (
                  <FadeIn key={product.id} delay={(idx % 6) * 0.05} direction="up">
                    <Link href={`/shop/${product.id}`} className="block group h-full">
                      <div
                        className="bg-white rounded-[2rem] overflow-hidden border border-stone-200/60 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full relative ios-hover-lift cursor-pointer select-none"
                        onDoubleClick={(e) => { e.preventDefault(); e.stopPropagation(); setQuickViewProduct(product); }}
                        onContextMenu={(e) => handleContextMenu(e, product)}
                      >

                        {/* Badge (if any) */}
                        {product.badge && (
                          <div
                            className="absolute top-4 left-4 z-20 text-white text-xs font-extrabold px-4 py-1.5 rounded-full shadow-lg backdrop-blur-md"
                            style={{ background: "var(--color-primary)" }}
                          >
                            {product.badge}
                          </div>
                        )}

                        {/* Image Container */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            priority={idx < 4}
                            quality={75}
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/5 transition-colors duration-500" />

                          {/* Wishlist Heart Icon (Top Right) */}
                          <div className="absolute top-3 right-3 z-20">
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleWishlist(product.id);
                              }}
                              className={`cursor-pointer ${mobileGridCols === "2" ? "w-8 h-8 sm:w-10 sm:h-10" : "w-10 h-10"} rounded-full flex items-center justify-center shadow-md transition-all ios-press ${isInWishlist(product.id) ? "bg-rose-50 text-rose-500" : "bg-white/95 backdrop-blur-sm text-stone-400 hover:text-rose-500 hover:bg-rose-50"}`}
                              aria-label="Toggle Wishlist"
                            >
                              <Heart className={`${mobileGridCols === "2" ? "w-4 h-4 sm:w-5 sm:h-5" : "w-5 h-5"} ${isInWishlist(product.id) ? "fill-current" : "stroke-2"}`} />
                            </button>
                          </div>

                          {/* Mobile Quick Add Icon (Bottom Right) */}
                          <div className="absolute bottom-3 right-3 sm:hidden z-20">
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleQuickAdd(e, product);
                              }}
                              className={`cursor-pointer bg-white/95 backdrop-blur-sm text-stone-900 ${mobileGridCols === "2" ? "w-8 h-8 sm:w-10 sm:h-10" : "w-10 h-10"} rounded-full flex items-center justify-center shadow-md hover:bg-stone-900 hover:text-white ios-press transition-all`}
                              aria-label="Quick Add to Cart"
                            >
                              <ShoppingBag className={mobileGridCols === "2" ? "w-4 h-4 sm:w-5 sm:h-5" : "w-5 h-5"} />
                            </button>
                          </div>

                          {/* Desktop Quick Add Button */}
                          <div className="absolute bottom-4 left-0 right-0 px-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-20 hidden sm:flex justify-center">
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleQuickAdd(e, product);
                              }}
                              className="cursor-pointer bg-white/95 backdrop-blur-sm text-stone-900 font-extrabold py-3 px-6 rounded-[1rem] shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:bg-stone-900 hover:text-white hover:scale-105 active:scale-95 transition-all w-full flex items-center justify-center gap-2 ios-press"
                            >
                              <ShoppingBag className="w-4 h-4" />
                              Add
                            </button>
                          </div>
                        </div>

                        {/* Content */}
                        <div className={`flex flex-col flex-1 ${mobileGridCols === "2" ? "p-3 sm:p-6 md:p-8" : "p-5 sm:p-6 md:p-8"}`}>
                          <div className={`flex justify-between items-start gap-2 sm:gap-4 mb-2 sm:mb-3`}>
                            <h3 className={`font-extrabold text-stone-900 line-clamp-2 ${mobileGridCols === "2" ? "text-sm sm:text-lg" : "text-lg sm:text-xl"}`}>
                              {product.name}
                            </h3>
                          </div>

                          <p className={`text-stone-500 text-sm mb-4 sm:mb-6 flex-1 leading-relaxed ${mobileGridCols === "2" ? "hidden sm:block line-clamp-2" : "line-clamp-3"}`}>
                            {product.shortDescription}
                          </p>

                          <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <span
                                className={`font-black text-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-xl shadow-lg transition-transform group-hover:scale-105 ${mobileGridCols === "2" ? "text-sm sm:text-lg" : "text-base sm:text-lg"}`}
                                style={{
                                  background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))"
                                }}
                              >
                                {formatPrice(product.price)}
                              </span>
                              {product.originalPrice && (
                                <div className="flex flex-col items-start gap-0.5 sm:gap-1">
                                  <span className={`font-bold text-red-500 line-through ${mobileGridCols === "2" ? "text-[10px] sm:text-[12px]" : "text-[12px]"}`}>
                                    {formatPrice(product.originalPrice)}
                                  </span>
                                  {product.originalPrice > product.price && (
                                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 font-extrabold text-[10px] tracking-wide rounded-md border border-emerald-200">
                                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            <div
                              className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all group-hover:scale-110 shadow-md group-hover:shadow-[var(--color-primary)]/20"
                              style={{ backgroundColor: "var(--color-primary)" }}
                            >
                              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </FadeIn>
                ))}
              </div>

              {/* Pagination UI */}
              {totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-16 pt-8 border-t border-stone-200/50">
                  <span className="text-sm font-medium text-stone-500">
                    Showing <span className="text-stone-900 font-bold">{startIndex + 1}</span> to <span className="text-stone-900 font-bold">{Math.min(startIndex + itemsPerPage, filteredProducts.length)}</span> of <span className="text-stone-900 font-bold">{filteredProducts.length}</span> Results
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        setCurrentPage(p => Math.max(1, p - 1));
                        window.scrollTo({ top: 400, behavior: "smooth" });
                      }}
                      disabled={currentPage === 1}
                      className="px-4 py-2.5 bg-white rounded-xl shadow-sm border border-stone-200 text-stone-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-50 hover:text-stone-900 transition-colors font-bold text-sm cursor-pointer ios-press"
                    >
                      Previous
                    </button>
                    
                    <div className="hidden sm:flex items-center gap-1.5">
                      {(() => {
                        const pages: (number | string)[] = [];
                        if (totalPages <= 7) {
                          for (let i = 1; i <= totalPages; i++) pages.push(i);
                        } else {
                          pages.push(1);
                          if (currentPage > 3) pages.push("...");
                          for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
                            pages.push(i);
                          }
                          if (currentPage < totalPages - 2) pages.push("...");
                          pages.push(totalPages);
                        }
                        return pages.map((page, idx) => {
                          if (page === "...") {
                            return <span key={`ellipsis-${idx}`} className="px-2 text-stone-400">...</span>;
                          }
                          return (
                            <button
                              key={page}
                              onClick={() => {
                                setCurrentPage(page as number);
                                window.scrollTo({ top: 400, behavior: "smooth" });
                              }}
                              className={`w-10 h-10 rounded-xl font-extrabold flex items-center justify-center transition-all cursor-pointer active:scale-95 ${currentPage === page ? "bg-stone-900 text-white shadow-lg shadow-stone-900/20" : "bg-white text-stone-600 border border-stone-200 hover:border-stone-300 hover:bg-stone-50"}`}
                            >
                              {page}
                            </button>
                          );
                        });
                      })()}
                    </div>

                    <button 
                      onClick={() => {
                        setCurrentPage(p => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 400, behavior: "smooth" });
                      }}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2.5 bg-white rounded-xl shadow-sm border border-stone-200 text-stone-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-50 hover:text-stone-900 transition-colors font-bold text-sm cursor-pointer ios-press"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />

      {/* QuickView Modal */}
      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
