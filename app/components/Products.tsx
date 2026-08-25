"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, Heart, Eye, Link2, ShoppingBag } from "lucide-react";
import { allProducts, formatPrice, ShopProduct } from "../data/allProducts";
import { motion } from "framer-motion";
import QuickView from "./QuickView";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

export default function Products() {
  const featuredProducts = allProducts.slice(0, 3);
  const [quickViewProduct, setQuickViewProduct] = useState<ShopProduct | null>(null);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addItem } = useCart();

  const handleContextMenu = useCallback(
    (e: React.MouseEvent, product: ShopProduct) => {
      e.preventDefault();
      const items: { label: string; icon: React.ReactNode; action: () => void }[] = [
        {
          label: "Quick View",
          icon: <Eye className="w-4 h-4" />,
          action: () => setQuickViewProduct(product),
        },
        {
          label: "Add to Cart",
          icon: <ShoppingBag className="w-4 h-4" />,
          action: () => {
            const defaultOptions: Record<string, string> = {};
            if (product.options) {
              product.options.forEach((opt) => {
                defaultOptions[opt.id] = opt.choices[0];
              });
            }
            addItem({ product, selectedOptions: defaultOptions, quantity: 1 });
            toast.success("Added to cart!", { description: product.name });
          },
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
          action: () => {
            window.location.href = `/shop/${product.id}`;
          },
        },
      ];

      // Dispatch to context menu system
      window.dispatchEvent(
        new CustomEvent("contextmenu:show", {
          detail: { x: e.clientX, y: e.clientY, items },
        }),
      );
    },
    [addItem, toggleWishlist, isInWishlist],
  );

  const handleDoubleClick = useCallback(
    (product: ShopProduct) => {
      setQuickViewProduct(product);
    },
    [],
  );

  return (
    <>
      <section id="products" className="py-24 lg:py-32" style={{ backgroundColor: "var(--color-surface-alt)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
              Find Your Perfect Fit
            </h2>
            <p className="text-stone-500 text-lg leading-relaxed">
              Three tiers of uncompromising quality, each crafted to deliver an exceptional experience.
            </p>
          </motion.div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, idx) => {
              const isBest = product.badge === "Bestseller";
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="h-full"
                >
                  <Link href={`/shop/${product.id}`} className="block h-full">
                    <div
                      onDoubleClick={(e) => { e.preventDefault(); handleDoubleClick(product); }}
                      onContextMenu={(e) => handleContextMenu(e, product)}
                      className="group bg-white rounded-3xl overflow-hidden flex flex-col border h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ios-hover-lift cursor-pointer select-none"
                      style={
                        isBest
                          ? { borderColor: "var(--color-primary)", boxShadow: "0 4px 24px color-mix(in srgb, var(--color-primary) 15%, transparent)" }
                          : { borderColor: "#e5e7eb" }
                      }
                    >
                      {/* Product Image */}
                      <div className="relative h-64 w-full overflow-hidden bg-stone-100">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          priority={idx === 0}
                          quality={75}
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Quick action overlay on hover */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <div className="flex gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setQuickViewProduct(product);
                              }}
                              className="p-3 bg-white/95 backdrop-blur-md rounded-full shadow-lg text-stone-700 hover:bg-white hover:scale-110 transition-all ios-press cursor-pointer"
                              title="Quick View"
                            >
                              <Eye className="w-4.5 h-4.5" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleWishlist(product.id);
                              }}
                              className={`p-3 bg-white/95 backdrop-blur-md rounded-full shadow-lg hover:scale-110 transition-all ios-press cursor-pointer ${
                                isInWishlist(product.id)
                                  ? "text-rose-500"
                                  : "text-stone-700 hover:text-rose-500 hover:bg-rose-50"
                              }`}
                              title={isInWishlist(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                            >
                              <Heart className="w-4.5 h-4.5" fill={isInWishlist(product.id) ? "currentColor" : "none"} />
                            </button>
                          </div>
                        </div>

                        {product.badge && (
                          <div
                            className={`absolute top-4 left-4 flex items-center gap-1 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md ${
                              isBest ? "bg-[var(--color-primary)]" : "bg-[var(--color-accent)]"
                            }`}
                          >
                            {isBest && <Star className="w-3 h-3 fill-current" />}
                            {product.badge}
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex flex-col flex-1 p-7">
                        <div className="flex-1">
                          <h3 className="text-xl font-extrabold text-stone-900 mb-2 leading-tight">
                            {product.name}
                          </h3>
                          <p className="text-stone-500 text-sm leading-relaxed mb-5 line-clamp-2">
                            {product.shortDescription}
                          </p>

                          <div className="flex items-center justify-between mb-6 pb-6 border-b border-stone-50">
                            <div className="flex items-center gap-4">
                              <span
                                className="text-lg font-black px-5 py-2 rounded-xl text-white shadow-xl shadow-[var(--color-primary)]/10"
                                style={{ backgroundColor: "var(--color-primary)" }}
                              >
                                {formatPrice(product.price)}
                              </span>
                              {product.originalPrice && (
                                <div className="flex flex-col items-start gap-1">
                                  <span className="text-xs font-bold text-red-500 line-through">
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
                          </div>
                        </div>

                        {/* CTA Button */}
                        <div className="flex flex-col gap-3 mt-auto pt-4">
                          <span
                            className="w-full flex items-center justify-center gap-1.5 text-center bg-[var(--color-primary)] text-white py-3.5 rounded-xl font-extrabold text-sm group-hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[var(--color-primary)]/20 ios-press"
                          >
                            View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Browse all */}
          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-300 shadow-xl ios-magnetic w-full sm:w-auto justify-center"
              style={{ background: "var(--color-primary)" }}
            >
              Browse All Products{" "}
              <ArrowRight className="group-hover:translate-x-1 transition-all ease-in duration-200" />
            </Link>
          </div>
        </div>
      </section>

      {/* QuickView Modal */}
      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
}
