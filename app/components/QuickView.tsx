"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag, Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { ShopProduct, formatPrice } from "../data/allProducts";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { toast } from "sonner";

interface QuickViewProps {
  product: ShopProduct | null;
  onClose: () => void;
}

export default function QuickView({ product, onClose }: QuickViewProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  useEffect(() => {
    if (product) {
      setCurrentImage(0);
      setSelectedOptions({});
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    const defaultOptions: Record<string, string> = {};
    if (product.options) {
      product.options.forEach((opt) => {
        defaultOptions[opt.id] = selectedOptions[opt.id] || opt.choices[0];
      });
    }
    addItem({ product, selectedOptions: defaultOptions, quantity: 1 });
    toast.success("Added to cart!", { description: product.name });
    onClose();
  }, [product, selectedOptions, addItem, onClose]);

  const handleWishlist = useCallback(() => {
    if (!product) return;
    toggleWishlist(product.id);
  }, [product, toggleWishlist]);

  if (!product) return null;

  const isBest = product.badge === "Bestseller";
  const wishlisted = isInWishlist(product.id);

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-stone-900/40 backdrop-blur-sm"
            onClick={onClose}
          />
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[61] bg-white rounded-3xl shadow-2xl overflow-hidden md:w-[760px] md:max-h-[85vh] flex flex-col"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-stone-500 hover:text-stone-900 hover:bg-white transition-all ios-press cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col md:flex-row h-full overflow-y-auto md:overflow-hidden">
              {/* Image gallery */}
              <div className="relative w-full md:w-[380px] h-72 md:h-auto bg-stone-100 shrink-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImage}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={product.images[currentImage]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Image nav arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setCurrentImage((prev) =>
                          prev === 0 ? product.images.length - 1 : prev - 1,
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-stone-700 hover:bg-white transition-all ios-press cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setCurrentImage((prev) =>
                          prev === product.images.length - 1 ? 0 : prev + 1,
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-stone-700 hover:bg-white transition-all ios-press cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Thumbnail dots */}
                {product.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {product.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImage(i)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          i === currentImage
                            ? "w-6 bg-white shadow-md"
                            : "bg-white/50 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Badge */}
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

              {/* Details */}
              <div className="flex-1 p-6 md:p-8 flex flex-col">
                <div className="flex-1">
                  {/* Category */}
                  <span className="text-[11px] font-bold tracking-widest uppercase text-stone-400 mb-2 block">
                    {product.category}
                  </span>

                  <h2 className="text-2xl font-extrabold text-stone-900 mb-2">
                    {product.name}
                  </h2>

                  <p className="text-stone-500 text-sm leading-relaxed mb-6">
                    {product.shortDescription}
                  </p>

                  {/* Price */}
                  <div className="flex items-center gap-4 mb-6">
                    <span
                      className="text-2xl font-black px-5 py-2 rounded-xl text-white shadow-lg"
                      style={{
                        background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
                      }}
                    >
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-bold text-red-500 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 font-extrabold text-[10px] tracking-wide rounded-md">
                          -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Options */}
                  {product.options && product.options.length > 0 && (
                    <div className="space-y-4 mb-6">
                      {product.options.map((opt) => (
                        <div key={opt.id}>
                          <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
                            {opt.name}:{" "}
                            <span className="text-stone-900 normal-case">
                              {selectedOptions[opt.id] || "Select"}
                            </span>
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {opt.choices.map((choice) => (
                              <button
                                key={choice}
                                onClick={() =>
                                  setSelectedOptions((prev) => ({ ...prev, [opt.id]: choice }))
                                }
                                className={`px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all ios-press cursor-pointer ${
                                  selectedOptions[opt.id] === choice
                                    ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]"
                                    : "border-stone-200 text-stone-600 hover:border-stone-300"
                                }`}
                              >
                                {choice}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Features */}
                  {product.features && product.features.length > 0 && (
                    <ul className="space-y-1.5 mb-6">
                      {product.features.slice(0, 4).map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-stone-600">
                          <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: "var(--color-primary)" }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-auto pt-4">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-white transition-all ios-magnetic shadow-lg cursor-pointer"
                    style={{
                      background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
                      boxShadow: "0 4px 20px color-mix(in srgb, var(--color-primary) 30%, transparent)",
                    }}
                  >
                    <ShoppingBag className="w-4.5 h-4.5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={handleWishlist}
                    className={`p-3.5 rounded-2xl border-2 transition-all ios-press cursor-pointer ${
                      wishlisted
                        ? "bg-rose-50 border-rose-200 text-rose-500"
                        : "border-stone-200 text-stone-500 hover:border-rose-200 hover:text-rose-500 hover:bg-rose-50/50"
                    }`}
                  >
                    <Heart
                      className="w-5 h-5"
                      fill={wishlisted ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                {/* View full page */}
                <Link
                  href={`/shop/${product.id}`}
                  onClick={onClose}
                  className="mt-3 text-center text-sm font-bold text-stone-400 hover:text-stone-700 transition-colors ios-press block py-2"
                >
                  View Full Details →
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
