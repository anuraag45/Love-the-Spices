"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, Flame, CheckCircle, ArrowRight, ShieldCheck, HeartPulse, Award } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

const SPICE_SPOTLIGHT = [
  {
    id: "masala-1",
    name: "Mahuva Lal Mirch",
    hindiName: "महुवा लाल मिर्च",
    desc: "100% Pure sun-dried Mahuva red chillies ground at cold temperatures to retain intense red color and natural spice.",
    image: "/images/mirch_powder.jpg",
    price: 185,
    tag: "SIGNATURE FLAVOR",
    bgAccent: "from-red-950/80 to-stone-900",
    badgeColor: "bg-red-600",
  },
  {
    id: "masala-2",
    name: "Pure Mahuva Haldi",
    hindiName: "शुद्ध हल्दी पाउडर",
    desc: "High-curcumin organic turmeric root ground to golden perfection. High antioxidant & immunity boosting properties.",
    image: "/images/haldi_powder.jpg",
    price: 160,
    tag: "HIGH CURCUMIN",
    bgAccent: "from-amber-950/80 to-stone-900",
    badgeColor: "bg-amber-600",
  },
  {
    id: "masala-3",
    name: "Sun-Dried Dhania",
    hindiName: "ताज़ा धनिया पाउडर",
    desc: "Aromatic green coriander seeds dried under natural sunlight. Imparts an authentic fresh herbal aroma to curries.",
    image: "/images/dhania_powder.jpg",
    price: 145,
    tag: "FRESH SUN-DRIED",
    badgeColor: "bg-emerald-700",
    bgAccent: "from-emerald-950/80 to-stone-900",
  },
  {
    id: "masala-4",
    name: "Jeera King (Bold Cumin)",
    hindiName: "जीरा किंग",
    desc: "Hand-sorted bold cumin seeds with high essential oil concentration. Unbeatable fragrance for tempering and tadka.",
    image: "/images/jeera_king.jpg",
    price: 210,
    tag: "HANDPICKED BOLD",
    badgeColor: "bg-yellow-700",
    bgAccent: "from-yellow-950/80 to-stone-900",
  },
  {
    id: "masala-5",
    name: "Shahi Garam Masala",
    hindiName: "शाही गरम मसाला",
    desc: "16 whole spices roasted in small batches. Green cardamom, star anise, cinnamon quills, cloves, and mace.",
    image: "/images/garam_masala.jpg",
    price: 260,
    tag: "16-SPICE BLEND",
    badgeColor: "bg-amber-700",
    bgAccent: "from-orange-950/80 to-stone-900",
  },
  {
    id: "masala-6",
    name: "Royal Chai Masala",
    hindiName: "कड़क चाय मसाला",
    desc: "Coarsely ground royal tea blend with whole cardamom, cinnamon, dry ginger (sonth), and black pepper.",
    image: "/images/chai_masala.jpg",
    price: 225,
    tag: "KADAK CHAI",
    badgeColor: "bg-rose-700",
    bgAccent: "from-stone-900 to-rose-950",
  },
  {
    id: "masala-7",
    name: "Kathiyawadi Methi Masala",
    hindiName: "काठियावाड़ी मेथी मसाला",
    desc: "Authentic Gujarati Koro Sambhar & pickle spice with split mustard kuria, fenugreek, and Mahuva chilli flakes.",
    image: "/images/methi_masala.jpg",
    price: 195,
    tag: "GUJARATI SPECIAL",
    badgeColor: "bg-orange-600",
    bgAccent: "from-amber-950/80 to-stone-900",
  },
  {
    id: "masala-8",
    name: "Royal Khada Masala",
    hindiName: "शाही खड़ा मसाला",
    desc: "Unbroken premium whole spices: Star Anise, Cinnamon Sticks, Black & Green Cardamom, Cloves, and Bay Leaves.",
    image: "/images/khada_masala.jpg",
    price: 349,
    tag: "WHOLE SPICE BOX",
    badgeColor: "bg-stone-800",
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
        originalPrice: Math.round(spice.price * 1.25),
        rating: 5.0,
        reviewCount: 180,
        image: spice.image,
        category: "Masalas",
        description: spice.desc,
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
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              RAMNIKLAL MASALA BHANDAR • EST. 1985
            </div>
            <h2 className="font-retro text-3xl sm:text-4xl md:text-5xl text-amber-200 uppercase tracking-tight">
              PURE GUJARATI SPICES & WHOLE MASALAS
            </h2>
            <p className="text-stone-300 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
              Experience the heritage of Saurashtra kitchens. Farm-harvested spices cold-ground in small batches without artificial colors, dyes, or preservatives.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold text-amber-300/80">
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>100% Cold Ground</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Zero Artificial Dyes</span>
            </div>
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
            
            {/* Tag Badge */}
            <div className="absolute top-4 left-4">
              <span className={`${selectedSpice.badgeColor} text-white text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5`}>
                <Sparkles className="w-3.5 h-3.5" />
                {selectedSpice.tag}
              </span>
            </div>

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
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                {selectedSpice.desc}
              </p>
            </div>

            {/* Quality Checklist */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-stone-200">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Farm-Direct Sourced</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-stone-200">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Natural Aroma Lock</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-stone-200">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>No Added MSG / Starch</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-stone-200">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Traditional Stone Milled</span>
              </div>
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
                href="#best-sellers"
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
            TAP TO EXPLORE OUR AUTHENTIC SPICES:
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
