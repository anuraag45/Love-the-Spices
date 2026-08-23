"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Leaf, Sparkles, Star, Flame } from "lucide-react";
import { motion } from "framer-motion";
import { ScallopedDivider } from "./ScallopedDivider";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-[#BE5F4E] text-[#FFFDF8] pt-8 sm:pt-12 pb-16 md:pb-24 overflow-hidden">
      
      {/* Background Decorative Pattern Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#FFFDF8_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Visual Panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 relative order-2 lg:order-1"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Frame */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-[#FFFDF8]/80 shadow-2xl bg-[#6A4B2A]/20 aspect-[4/3] sm:aspect-[16/11]">
                <Image
                  src="/images/spices_banner.jpg"
                  alt="Authentic Indian Spices & Artisanal Masalas"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Retro Badge */}
                <div className="absolute top-4 left-4 bg-[#221A5A] text-amber-300 font-retro text-xs sm:text-sm px-3.5 py-1.5 rounded-full shadow-lg border border-amber-300/30 flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-amber-300" />
                  <span>100% PURE GUJARATI SPICES</span>
                </div>

                {/* Rating Overlay Badge */}
                <div className="absolute bottom-4 right-4 bg-[#F7F3EA] text-[#6A4B2A] p-3 rounded-2xl shadow-xl flex items-center gap-3 border border-white/40">
                  <div className="flex -space-x-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <div>
                    <p className="font-extrabold text-xs leading-none">4.9 / 5.0 Rating</p>
                    <p className="text-[10px] font-bold text-gray-600 mt-0.5">2,500+ Happy Kitchens</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 text-center lg:text-left order-1 lg:order-2 space-y-6"
          >
            {/* Tagline Pill */}
            <div className="inline-flex items-center gap-2 bg-[#F7F3EA] text-[#6A4B2A] text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#BE5F4E] animate-ping" />
              PURE MAHUVA SPICES & ROYAL MUKHWAS
            </div>

            {/* Headline */}
            <h1 className="font-retro text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#FFFDF8] uppercase leading-[1.1] tracking-tight drop-shadow-md">
              DISCOVER PURE <span className="text-amber-200 underline decoration-wavy decoration-amber-300/60 decoration-2">SPICES & FLAVORS</span>
            </h1>

            {/* Subheadline */}
            <p className="text-amber-100/90 text-sm sm:text-base md:text-lg font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Experience stone-ground Mahuva chillies, high-curcumin turmeric, aromatic cumin & whole spices. 100% natural, preservative-free, and crafted with Saurashtra tradition since 1985.
            </p>

            {/* Circular Trust Badges */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-md mx-auto lg:mx-0 pt-2">
              <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl text-center border border-white/15">
                <ShieldCheck className="w-6 h-6 text-amber-300 mx-auto mb-1 stroke-[2.2]" />
                <p className="font-black text-[10px] sm:text-xs text-white uppercase tracking-wider">STONE GROUND</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl text-center border border-white/15">
                <Leaf className="w-6 h-6 text-emerald-300 mx-auto mb-1 stroke-[2.2]" />
                <p className="font-black text-[10px] sm:text-xs text-white uppercase tracking-wider">100% NATURAL</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl text-center border border-white/15">
                <Sparkles className="w-6 h-6 text-yellow-300 mx-auto mb-1 stroke-[2.2]" />
                <p className="font-black text-[10px] sm:text-xs text-white uppercase tracking-wider">0% ADDED DYES</p>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#spices-showcase"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#F7F3EA] hover:bg-white text-[#221A5A] font-extrabold text-sm sm:text-base uppercase tracking-wider px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 group"
              >
                <span>EXPLORE SPICES</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#featured-combos"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-[#F7F3EA] text-[#F7F3EA] hover:bg-[#F7F3EA]/10 font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full transition-all"
              >
                MASALA COMBOS
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scalloped Bottom Edge Divider transitioning into Sage (#DDE2D1) */}
      <div className="absolute bottom-0 left-0 right-0">
        <ScallopedDivider fillColor="#DDE2D1" position="bottom" />
      </div>
    </section>
  );
};
