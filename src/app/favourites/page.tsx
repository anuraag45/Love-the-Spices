"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Trash2, ShoppingBag, ArrowRight, Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FEATURED_COMBOS } from "@/data/mockData";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SearchModal } from "@/components/SearchModal";
import { ToastContainer } from "@/components/ToastContainer";

export default function FavouritesPage() {
  const { wishlistProducts, removeFromWishlist, moveAllToCart, totalWishlistCount, clearWishlist } = useWishlist();
  const { addToCart, setIsCartOpen, setQuickViewProduct } = useCart();

  return (
    <main className="min-h-screen flex flex-col bg-[#DDE2D1] text-[#2D2721]">
      <Header />
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 w-full space-y-8">
        
        {/* Page Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFDF8] p-6 sm:p-8 rounded-3xl border-2 border-stone-200 shadow-sm">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-[#BE5F4E] tracking-widest">
              <Heart className="w-4 h-4 fill-[#BE5F4E]" />
              <span>SAVED FOR LATER</span>
            </div>
            <h1 className="font-retro text-2xl sm:text-4xl text-[#6A4B2A] uppercase">
              MY SPICE FAVOURITES ({totalWishlistCount})
            </h1>
            <p className="text-stone-600 text-xs sm:text-sm">
              Keep track of your favorite pure Gujarati masalas, royal chai blends, and festive mouth fresheners.
            </p>
          </div>

          {totalWishlistCount > 0 && (
            <div className="flex items-center gap-3">
              <button
                onClick={clearWishlist}
                className="text-stone-500 hover:text-red-600 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-full hover:bg-red-50 transition-colors"
              >
                Clear All
              </button>
              <button
                onClick={moveAllToCart}
                className="inline-flex items-center gap-2 bg-[#BE5F4E] hover:bg-[#9F4B3C] text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-md hover:scale-105 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>MOVE ALL TO CART</span>
              </button>
            </div>
          )}
        </div>

        {/* Empty State */}
        {totalWishlistCount === 0 ? (
          <div className="bg-[#FFFDF8] rounded-3xl p-12 text-center border-2 border-dashed border-stone-300 space-y-6 max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-red-50 text-[#BE5F4E] rounded-full mx-auto flex items-center justify-center shadow-inner">
              <Heart className="w-10 h-10 stroke-[1.5]" />
            </div>
            <div className="space-y-2">
              <h3 className="font-retro text-2xl text-[#221A5A] uppercase">
                YOUR FAVOURITES LIST IS EMPTY
              </h3>
              <p className="text-stone-600 text-sm max-w-md mx-auto">
                You haven&apos;t added any items to your favorites yet. Tap the heart icon on any product to save it here for easy reordering.
              </p>
            </div>

            <Link
              href="/#spices-showcase"
              className="inline-flex items-center gap-2 bg-[#BE5F4E] hover:bg-[#9F4B3C] text-white font-extrabold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full shadow-lg hover:scale-105 transition-all"
            >
              <span>DISCOVER PURE SPICES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Recommended Products Carousel / Row */}
            <div className="pt-8 border-t border-stone-200 text-left space-y-4">
              <h4 className="font-retro text-sm text-[#6A4B2A] uppercase flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>POPULAR SPICES YOU MIGHT LIKE:</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {FEATURED_COMBOS.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="bg-[#F7F3EA] rounded-2xl p-3 border border-stone-200 flex flex-col justify-between space-y-2"
                  >
                    <div className="relative aspect-square rounded-xl overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-[11px] text-stone-800 line-clamp-1">
                        {p.title}
                      </p>
                      <p className="font-retro text-xs text-[#BE5F4E] mt-0.5">
                        ₹{p.price}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        addToCart(p, "250g", 1);
                        setIsCartOpen(true);
                      }}
                      className="w-full py-1.5 bg-[#221A5A] text-white rounded-lg text-[10px] font-extrabold uppercase tracking-wider hover:bg-[#1B1449]"
                    >
                      + ADD TO CART
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Wishlist Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#FFFDF8] rounded-3xl overflow-hidden border-2 border-stone-200 shadow-md flex flex-col justify-between group hover:shadow-xl transition-shadow"
              >
                <div>
                  {/* Image container */}
                  <div className="relative aspect-square overflow-hidden bg-stone-100 cursor-pointer" onClick={() => setQuickViewProduct(product)}>
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {product.discountBadge && (
                      <span className="absolute top-3 left-3 bg-[#BE5F4E] text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-md">
                        {product.discountBadge}
                      </span>
                    )}

                    {/* Remove button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-stone-500 hover:text-red-600 hover:bg-white shadow-md flex items-center justify-center transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Details */}
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{product.rating}</span>
                      <span className="text-stone-400 font-normal">({product.reviewCount})</span>
                    </div>

                    <h3 className="font-retro text-base text-[#221A5A] uppercase leading-tight line-clamp-1">
                      {product.title}
                    </h3>
                    <p className="text-stone-500 text-xs line-clamp-2">
                      {product.subtitle || product.description}
                    </p>

                    <div className="pt-2 flex items-baseline gap-2">
                      <span className="font-retro text-lg text-[#BE5F4E]">
                        ₹{product.price}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-stone-400 line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => {
                      addToCart(product, "250g", 1);
                      setIsCartOpen(true);
                    }}
                    className="w-full py-3 bg-[#221A5A] hover:bg-[#1B1449] text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-md flex items-center justify-center gap-2 transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>ADD TO BAG</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <ToastContainer />
    </main>
  );
}
