"use client";

import React, { useState } from "react";
import { Product } from "@/context/CartContext";
import { ProductCard } from "./ProductCard";
import { Sparkles } from "lucide-react";

interface ProductGridProps {
  id?: string;
  title: string;
  subtitle?: string;
  products: Product[];
  categories?: string[];
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  id = "featured-combos",
  title,
  subtitle = "Handcrafted gourmet packs, curated for every mood & celebration.",
  products,
  categories = ["ALL PACKS", "MUKHWAS", "COMBOS", "DIGESTIVES"],
}) => {
  const [activeCategory, setActiveCategory] = useState(categories[0] || "ALL PACKS");

  const filteredProducts =
    activeCategory.startsWith("ALL")
      ? products
      : products.filter(
          (p) =>
            p.category.toUpperCase() === activeCategory.toUpperCase() ||
            (activeCategory === "COMBOS" && p.id.includes("combo")) ||
            (activeCategory === "MUKHWAS" && p.category.includes("Mukhwas")) ||
            (activeCategory === "MASALAS" && p.category.includes("Masala"))
        );

  return (
    <section id={id} className="bg-[#DDE2D1] py-14 sm:py-20 px-4 sm:px-8 relative">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header & Category Pills */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-[#BE5F4E]/15 text-[#BE5F4E] font-black text-xs px-3.5 py-1 rounded-full uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            FRESHLY CRAFTED BATCHES
          </div>

          <h2 className="font-retro text-2xl sm:text-3xl md:text-4xl text-[#6A4B2A] uppercase tracking-tight">
            {title}
          </h2>

          {subtitle && (
            <p className="text-stone-700 text-sm sm:text-base font-medium">
              {subtitle}
            </p>
          )}

          {/* Category Filter Tabs */}
          {categories && categories.length > 0 && (
            <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-[#6A4B2A] text-white shadow-md scale-105"
                      : "bg-[#F7F3EA] text-[#6A4B2A] hover:bg-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
