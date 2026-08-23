"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href="https://wa.me/919772272659?text=Hi%20Ramniklal%20Team!%20I%20have%20a%20query%20about%20your%20artisanal%20mukhwas."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-5 z-40 bg-[#BE5F4E] hover:bg-[#A24B3B] text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      aria-label="Chat with us on WhatsApp"
    >
      <div className="relative">
        <MessageCircle className="w-7 h-7 stroke-[2.2] fill-white text-[#BE5F4E]" />
        {/* Red Notification Dot */}
        <span className="absolute -top-1 -right-1 bg-amber-300 text-[#221A5A] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#BE5F4E] animate-pulse">
          1
        </span>
      </div>

      {/* Tooltip on Hover */}
      <span className="absolute left-16 bg-[#221A5A] text-amber-200 text-xs font-extrabold px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Chat with Ramniklal Care 👋
      </span>
    </a>
  );
};
