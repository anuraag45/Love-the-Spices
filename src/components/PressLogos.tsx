"use client";

import React from "react";
import { PRESS_LOGOS } from "@/data/mockData";

export const PressLogos: React.FC = () => {
  return (
    <section className="bg-[#DDE2D1] pb-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-6 text-center">
        
        <h3 className="font-retro text-base sm:text-xl text-[#6A4B2A] uppercase tracking-tight">
          BUZZ AROUND RAMNIKLAL
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {PRESS_LOGOS.map((press) => (
            <div
              key={press.name}
              className={`px-4 py-2 rounded-xl font-retro text-xs sm:text-sm tracking-wider shadow-xs ${press.badgeColor}`}
            >
              {press.code}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
