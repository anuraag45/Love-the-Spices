"use client";

import React from "react";
import { MARKETPLACE_LOGOS } from "@/data/mockData";

export const MarketplaceLogos: React.FC = () => {
  return (
    <section className="bg-[#DDE2D1] py-12 px-4 sm:px-8 border-t border-[#C7CFB7]">
      <div className="max-w-6xl mx-auto space-y-6 text-center">
        
        <h3 className="font-retro text-lg sm:text-2xl text-[#6A4B2A] uppercase tracking-tight">
          FIND US EVERYWHERE
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 py-2">
          {MARKETPLACE_LOGOS.map((logo) => (
            <div
              key={logo.name}
              className="bg-white/80 backdrop-blur-xs hover:bg-white px-5 py-3 rounded-2xl shadow-xs border border-stone-200/60 transition-transform hover:scale-105"
            >
              <span className={logo.color}>{logo.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
