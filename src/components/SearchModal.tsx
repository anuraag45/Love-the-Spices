"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { FEATURED_COMBOS, BEST_SELLERS } from "@/data/mockData";
import { motion, AnimatePresence } from "framer-motion";

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  if (!isSearchOpen) return null;

  const allProducts = [...FEATURED_COMBOS, ...BEST_SELLERS];
  const searchResults = searchQuery.trim()
    ? allProducts.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.subtitle && p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : allProducts.slice(0, 4);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center pt-16 sm:pt-24 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Search Container */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="relative bg-[#F7F3EA] rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full border-4 border-[#221A5A] z-10 space-y-4 p-6"
        >
          {/* Header Input */}
          <div className="relative flex items-center">
            <Search className="w-6 h-6 text-[#6A4B2A] absolute left-4" />
            <input
              type="text"
              autoFocus
              placeholder="Search for Paan Mukhwas, Almond Mix, Gift Boxes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-2 border-stone-300 rounded-full pl-12 pr-12 py-3 text-sm font-bold text-[#6A4B2A] focus:outline-none focus:border-[#BE5F4E] shadow-inner"
            />
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute right-3 p-1.5 rounded-full hover:bg-stone-200 text-stone-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between text-xs font-black uppercase text-[#6A4B2A] px-1">
            <span>{searchQuery ? "SEARCH RESULTS" : "POPULAR MUKHWAS SEARCHES"}</span>
            <span className="text-stone-500 font-bold">{searchResults.length} ITEMS</span>
          </div>

          {/* Results List */}
          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {searchResults.length === 0 ? (
              <p className="text-center py-8 text-xs font-bold text-stone-500">
                No matching mouth fresheners found. Try searching &quot;Paan&quot; or &quot;Combo&quot;.
              </p>
            ) : (
              searchResults.map((product) => (
                <div
                  key={product.id}
                  className="bg-white p-3 rounded-2xl border border-stone-200 flex items-center justify-between gap-3 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                      <Image src={product.image} alt={product.title} fill className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-retro text-xs text-[#6A4B2A] uppercase">
                        {product.title}
                      </h4>
                      <p className="text-[10px] text-stone-500 font-bold">
                        {product.category} • ₹{product.price}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(product);
                      setIsSearchOpen(false);
                    }}
                    className="bg-[#BE5F4E] text-white p-2 rounded-full hover:bg-[#9F4B3C] transition-colors"
                    aria-label="Add to cart"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
