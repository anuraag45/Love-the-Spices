"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const announcements = [
  "🚚 FREE PAN-INDIA EXPRESS SHIPPING ON ORDERS ABOVE ₹499",
  "🎁 USE CODE 'RAMNIK10' FOR 10% OFF YOUR FIRST ORDER",
  "🍃 100% SUPARI-FREE & PRESERVATIVE-FREE GUARANTEE",
  "⭐ AS SEEN ON SHARK TANK INDIA - OVER 1,200+ 5-STAR REVIEWS",
];

export const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevAnnouncement = () => {
    setCurrentIndex((prev) => (prev === 0 ? announcements.length - 1 : prev - 1));
  };

  const nextAnnouncement = () => {
    setCurrentIndex((prev) => (prev === announcements.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#BE5F4E] text-[#FFFDF8] text-xs sm:text-sm font-semibold tracking-wide py-2.5 px-4 shadow-sm border-b border-[#A24B3B] z-40 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button
          onClick={prevAnnouncement}
          className="hover:bg-white/20 p-1 rounded-full transition-colors hidden sm:block"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex-1 overflow-hidden mx-4 text-center flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse shrink-0 hidden xs:inline-block" />
          <span className="truncate transition-all duration-300">
            {announcements[currentIndex]}
          </span>
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse shrink-0 hidden xs:inline-block" />
        </div>

        <button
          onClick={nextAnnouncement}
          className="hover:bg-white/20 p-1 rounded-full transition-colors hidden sm:block"
          aria-label="Next announcement"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
