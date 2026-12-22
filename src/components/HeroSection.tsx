"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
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
                  alt="Spices and masalas"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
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
            {/* Headline */}
            <h1 className="font-retro text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#FFFDF8] uppercase leading-[1.1] tracking-tight drop-shadow-md">
              DISCOVER <span className="text-amber-200 underline decoration-wavy decoration-amber-300/60 decoration-2">SPICES & FLAVORS</span>
            </h1>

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
