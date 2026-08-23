"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Star, ShieldCheck, Plus, ShoppingBag, Leaf, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState("250g");
  const [quantity, setQuantity] = useState(1);

  if (!quickViewProduct) return null;

  const weights = quickViewProduct.weightOptions || ["150g", "250g", "500g"];

  const handleAdd = () => {
    addToCart(quickViewProduct, selectedWeight, quantity);
    setQuickViewProduct(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-[#F7F3EA] rounded-3xl overflow-hidden shadow-2xl max-w-3xl w-full border-4 border-[#BE5F4E] z-10 my-8"
        >
          {/* Close Button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-20 bg-white/80 p-2 rounded-full hover:bg-white text-[#6A4B2A] transition-colors shadow-sm"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
            
            {/* Left Image View */}
            <div className="md:col-span-6 relative aspect-square rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-sm">
              <Image
                src={quickViewProduct.image}
                alt={quickViewProduct.title}
                fill
                className="object-cover"
              />
              <span className="absolute top-3 left-3 bg-[#BE5F4E] text-white text-xs font-black px-3 py-1 rounded-full uppercase">
                {quickViewProduct.discountBadge || "FRESH BATCH"}
              </span>
            </div>

            {/* Right Product Form */}
            <div className="md:col-span-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                
                {/* Rating */}
                <div className="flex items-center gap-1.5">
                  <div className="flex text-amber-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-stone-500">
                    ({quickViewProduct.reviewCount} customer reviews)
                  </span>
                </div>

                <h3 className="font-retro text-xl sm:text-2xl text-[#6A4B2A] uppercase leading-tight">
                  {quickViewProduct.title}
                </h3>

                {quickViewProduct.subtitle && (
                  <p className="text-xs font-bold text-stone-500">
                    {quickViewProduct.subtitle}
                  </p>
                )}

                {/* Price */}
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="font-retro text-2xl text-[#BE5F4E]">
                    ₹{quickViewProduct.price}
                  </span>
                  {quickViewProduct.originalPrice > quickViewProduct.price && (
                    <span className="text-sm text-stone-400 line-through font-bold">
                      ₹{quickViewProduct.originalPrice}
                    </span>
                  )}
                  <span className="text-[10px] text-emerald-700 font-extrabold bg-emerald-100 px-2 py-0.5 rounded-md">
                    Taxes Included
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-stone-600 font-medium leading-relaxed">
                  {quickViewProduct.description ||
                    "Handcrafted post-meal digestive made with slow-roasted seeds, aromatic spices, and zero artificial colors or supari."}
                </p>

                {/* Ingredients Pill List */}
                {quickViewProduct.ingredients && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-black text-[#6A4B2A] uppercase flex items-center gap-1">
                      <Leaf className="w-3.5 h-3.5 text-emerald-700" /> Key Ingredients:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {quickViewProduct.ingredients.map((ing) => (
                        <span
                          key={ing}
                          className="bg-white border border-stone-300 text-[10px] font-bold text-stone-700 px-2.5 py-0.5 rounded-full"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Select Weight Options */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-black text-[#6A4B2A] uppercase">
                    Select Weight / Pack Size:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {weights.map((w) => (
                      <button
                        key={w}
                        onClick={() => setSelectedWeight(w)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                          selectedWeight === w
                            ? "bg-[#6A4B2A] text-amber-200 border-2 border-[#BE5F4E] shadow-sm"
                            : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-100"
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Add to Cart Trigger */}
              <div className="pt-4 border-t border-stone-300 flex items-center gap-3">
                <button
                  onClick={handleAdd}
                  className="flex-1 bg-[#BE5F4E] hover:bg-[#9F4B3C] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider py-3.5 rounded-full shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO BAG • ₹{quickViewProduct.price * quantity}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
