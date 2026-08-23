"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, ShieldAlert, Sparkles, Sprout } from "lucide-react";
import { motion } from "framer-motion";

export const BrandPromise: React.FC = () => {
  return (
    <section id="brand-promise" className="bg-[#DDE2D1] py-16 sm:py-24 px-4 sm:px-8 border-t border-[#C7CFB7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#E4E9DA] rounded-3xl overflow-hidden shadow-md border border-[#C8D1BB]">
          
          {/* Left Side: Ingredient Food Image with Scalloped Border Edge */}
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px]">
            <Image
              src="/images/ingredients.jpg"
              alt="Natural Roasted Seeds & Spices"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            {/* Scalloped Right Border Edge Overlay for Desktop */}
            <div className="hidden lg:block absolute top-0 bottom-0 right-0 w-4 bg-repeat-y bg-[length:16px_24px] bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2012%2024%27%3E%3Cpath%20d=%27M12,0%20L0,12%20L12,24%20Z%27%20fill=%27%23E4E9DA%27/%3E%3C/svg%3E')]" />
          </div>

          {/* Right Side: Promise & Circular Badges */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-black tracking-widest text-[#BE5F4E] uppercase flex items-center gap-1.5">
                <Sprout className="w-4 h-4 text-emerald-700" />
                OUR CLEAN FORMULATION GUARANTEE
              </span>

              <h2 className="font-retro text-2xl sm:text-4xl text-[#6A4B2A] uppercase leading-tight">
                JOYFUL NOW, JOYFUL LONG TERM!
              </h2>

              <p className="text-stone-700 text-sm sm:text-base font-medium max-w-2xl leading-relaxed">
                We believe that the ingredients that go into every Ramniklal jar must adhere to a clean, transparent, and gut-friendly formulation. We source non-GMO seeds, slow-roast them without oil, and naturally sweeten with unrefined jaggery or rock sugar.
              </p>
            </div>

            {/* 3 Circular Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              
              {/* Badge 1 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#F7F3EA] p-5 rounded-2xl border-2 border-[#6A4B2A]/30 text-center flex flex-col items-center justify-center space-y-2 shadow-sm"
              >
                <div className="w-14 h-14 rounded-full border-2 border-[#6A4B2A] flex items-center justify-center bg-[#BE5F4E]/10 text-[#BE5F4E]">
                  <ShieldAlert className="w-7 h-7 stroke-[2.2]" />
                </div>
                <h4 className="font-retro text-xs text-[#6A4B2A] uppercase leading-tight">
                  NO ARTIFICIAL COLOURS
                </h4>
                <p className="text-[11px] font-bold text-stone-500">
                  Zero Preservatives
                </p>
              </motion.div>

              {/* Badge 2 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#F7F3EA] p-5 rounded-2xl border-2 border-[#6A4B2A]/30 text-center flex flex-col items-center justify-center space-y-2 shadow-sm"
              >
                <div className="w-14 h-14 rounded-full border-2 border-[#6A4B2A] flex items-center justify-center bg-emerald-100 text-emerald-800">
                  <CheckCircle2 className="w-7 h-7 stroke-[2.2]" />
                </div>
                <h4 className="font-retro text-xs text-[#6A4B2A] uppercase leading-tight">
                  100% SUPARI-FREE
                </h4>
                <p className="text-[11px] font-bold text-stone-500">
                  Safe for All Ages
                </p>
              </motion.div>

              {/* Badge 3 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#F7F3EA] p-5 rounded-2xl border-2 border-[#6A4B2A]/30 text-center flex flex-col items-center justify-center space-y-2 shadow-sm"
              >
                <div className="w-14 h-14 rounded-full border-2 border-[#6A4B2A] flex items-center justify-center bg-amber-100 text-[#6A4B2A]">
                  <Sparkles className="w-7 h-7 stroke-[2.2]" />
                </div>
                <h4 className="font-retro text-xs text-[#6A4B2A] uppercase leading-tight">
                  HIGH-QUALITY SEEDS
                </h4>
                <p className="text-[11px] font-bold text-stone-500">
                  Slow-Roasted in Batches
                </p>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
