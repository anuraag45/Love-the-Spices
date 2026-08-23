"use client";

import React from "react";
import { Tv, Sparkles, Award } from "lucide-react";
import { motion } from "framer-motion";

export const StoryBanner: React.FC = () => {
  return (
    <section id="story-banner" className="bg-gradient-to-r from-[#171142] via-[#221A5A] to-[#2B1B78] text-white py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden">
      
      {/* Background Decorative Graphic Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F7F3EA_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Shark Tank Badge Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl text-center space-y-4 max-w-sm">
              <div className="w-20 h-20 bg-amber-400 text-[#171142] rounded-full mx-auto flex items-center justify-center font-retro text-2xl shadow-lg border-4 border-white">
                <Tv className="w-10 h-10 stroke-[2.2]" />
              </div>

              <div className="space-y-1">
                <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  FEATURED ON NATIONAL TV
                </span>
                <h3 className="font-retro text-2xl text-amber-300 uppercase tracking-tight pt-1">
                  SHARK TANK INDIA
                </h3>
                <p className="text-xs text-amber-100/90 font-medium">
                  Applauded by investors for reimagining traditional Indian digestive mukhwas into a clean D2C brand.
                </p>
              </div>

              <div className="pt-2 border-t border-white/15 flex items-center justify-around text-xs font-bold text-amber-200">
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-amber-300" />
                  <span>100% Homemade</span>
                </div>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Pan-India Love</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-Impact Statement */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 text-xs font-black uppercase px-4 py-1.5 rounded-full border border-amber-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              THE HERITAGE OF TASTE
            </div>

            <h2 className="font-retro text-3xl sm:text-4xl lg:text-5xl text-amber-200 uppercase leading-tight tracking-tight">
              DISCOVER THE RAMNIKLAL STORY – WHERE QUALITY MEETS TASTE!
            </h2>

            <p className="text-stone-200 text-sm sm:text-base leading-relaxed font-normal">
              Started with a passion for preserving traditional post-meal digestion rituals, Ramniklal brings back authentic flavors crafted with sun-dried seeds, real gulkand, and Kannauj damask rose water. Zero supari, zero artificial food colors — just pure nostalgic joy in every spoon.
            </p>

            <div className="pt-2">
              <a
                href="#featured-combos"
                className="inline-flex items-center gap-2 bg-[#BE5F4E] hover:bg-[#9F4B3C] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-full shadow-lg transition-transform hover:scale-105"
              >
                ORDER TODAY&apos;S FRESH BATCH →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
