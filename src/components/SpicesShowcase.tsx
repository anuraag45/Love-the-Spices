"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

const SPICE_SPOTLIGHT = [
  {
    id: "masala-1",
    name: "Lal Mirch",
    hindiName: "लाल मिर्च",
    image: "/images/mirch_powder.jpg",
    price: 185,
    bgAccent: "from-red-950/80 to-stone-900",
  },
  {
    id: "masala-2",
    name: "Haldi",
    hindiName: "हल्दी पाउडर",
    image: "/images/haldi_powder.jpg",
    price: 160,
    bgAccent: "from-amber-950/80 to-stone-900",
  },
  {
    id: "masala-3",
    name: "Dhania",
    hindiName: "धनिया पाउडर",
    image: "/images/dhania_powder.jpg",
    price: 145,
    bgAccent: "from-emerald-950/80 to-stone-900",
  },
  {
    id: "masala-4",
    name: "Jeera King",
    hindiName: "जीरा किंग",
    image: "/images/jeera_king.jpg",
    price: 210,
    bgAccent: "from-yellow-950/80 to-stone-900",
  },
  {
    id: "masala-5",
    name: "Shahi Garam Masala",
    hindiName: "शाही गरम मसाला",
    image: "/images/garam_masala.jpg",
    price: 260,
    bgAccent: "from-orange-950/80 to-stone-900",
  },
  {
    id: "masala-6",
    name: "Chai Masala",
    hindiName: "कड़क चाय मसाला",
    image: "/images/chai_masala.jpg",
    price: 225,
    bgAccent: "from-stone-900 to-rose-950",
  },
  {
    id: "masala-7",
    name: "Methi Masala",
    hindiName: "मेथी मसाला",
    image: "/images/methi_masala.jpg",
    price: 195,
    bgAccent: "from-amber-950/80 to-stone-900",
  },
  {
    id: "masala-8",
    name: "Khada Masala",
    hindiName: "खड़ा मसाला",
    image: "/images/khada_masala.jpg",
    price: 349,
    bgAccent: "from-stone-950 to-stone-900",
  },
];

export const SpicesShowcase: React.FC = () => {
  const { addToCart, setIsCartOpen } = useCart();
  const [selectedSpice, setSelectedSpice] = useState(SPICE_SPOTLIGHT[0]);

  const handleQuickAdd = (spice: (typeof SPICE_SPOTLIGHT)[0]) => {
    addToCart(
      {
        id: spice.id,
        title: `RAMNIKLAL ${spice.name.toUpperCase()}`,
        subtitle: spice.hindiName,
        price: spice.price,
        image: spice.image,
        category: "Masalas",
      },
      "250g"
    );
    setIsCartOpen(true);
  };

  return (
    <section id="spices-showcase" className="bg-[#1C1410] text-[#FFFDF8] py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden border-t-4 border-amber-600/40">

      {/* Background Subtle Spice Texture Graphic */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-amber-500/20 pb-8">
          <div className="space-y-3">
            <h2 className="font-retro text-3xl sm:text-4xl md:text-5xl text-amber-200 uppercase tracking-tight">
              SPICES & WHOLE MASALAS
            </h2>
          </div>

        </div>

        {/* Hero Spice Banner Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-br from-stone-900 via-[#2A1D18] to-stone-950 rounded-3xl p-6 sm:p-10 border border-amber-500/20 shadow-2xl">

          {/* Main Featured Spice Photo */}
          <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] rounded-2xl overflow-hidden border-2 border-amber-500/30 shadow-xl group">
            <Image
              src={selectedSpice.image}
              alt={selectedSpice.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />

            {/* Price pill */}
            <div className="absolute bottom-4 right-4 bg-[#1C1410]/90 backdrop-blur-md text-amber-300 px-4 py-2 rounded-xl border border-amber-500/30 font-retro text-lg shadow-lg">
              ₹{selectedSpice.price} <span className="text-xs font-sans text-stone-300 font-normal">/ 250g pack</span>
            </div>
          </div>

          {/* Featured Spice Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-amber-400 font-bold text-sm tracking-wide">
                {selectedSpice.hindiName}
              </span>
              <h3 className="font-retro text-3xl sm:text-4xl text-amber-100 uppercase tracking-tight">
                {selectedSpice.name}
              </h3>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <button
                onClick={() => handleQuickAdd(selectedSpice)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#BE5F4E] hover:bg-[#9F4B3C] text-white font-extrabold text-sm uppercase tracking-wider px-8 py-3.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                <span>ADD TO CART • ₹{selectedSpice.price}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#catalog"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-amber-400/40 hover:bg-white/10 text-amber-200 font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-all"
              >
                VIEW FULL SPICE CATALOG
              </a>
            </div>
          </div>

        </div>

        {/* Interactive Spice Grid Thumbnails */}
        <div className="space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-amber-400">
            TAP TO EXPLORE OUR SPICES:
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
            {SPICE_SPOTLIGHT.map((spice) => {
              const isSelected = selectedSpice.id === spice.id;
              return (
                <button
                  key={spice.id}
                  onClick={() => setSelectedSpice(spice)}
                  className={`group relative rounded-2xl overflow-hidden p-2 text-left transition-all duration-300 border ${
                    isSelected
                      ? "border-amber-400 bg-amber-400/10 ring-2 ring-amber-400 shadow-lg scale-105"
                      : "border-white/10 bg-white/5 hover:border-amber-400/50 hover:bg-white/10"
                  }`}
                >
                  <div className="relative aspect-square rounded-xl overflow-hidden mb-2">
                    <Image
                      src={spice.image}
                      alt={spice.name}
                      fill
                      sizes="120px"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-bold text-[11px] text-amber-100 truncate leading-tight">
                    {spice.name}
                  </p>
                  <p className="text-[10px] text-amber-400 font-extrabold mt-0.5">
                    ₹{spice.price}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
