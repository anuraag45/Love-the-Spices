"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Flame, Sparkles, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "PURE SPICES & MASALAS", href: "#spices-showcase", highlight: true },
  { name: "MASALA COMBOS", href: "#featured-combos", badge: "HOT" },
  { name: "MUKHWAS & SUPARI-FREE", href: "#best-sellers" },
  { name: "GIFT BOXES", href: "#collections" },
  { name: "AS SEEN ON SHARK TANK", href: "#story-banner" },
  { name: "BULK ORDERS", href: "#footer" },
  { name: "OUR STORY", href: "#story-banner" },
  { name: "REVIEWS", href: "#testimonials" },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 120) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`bg-[#221A5A] text-white transition-all duration-300 z-30 ${
        isSticky ? "sticky top-0 shadow-lg border-b border-amber-500/20" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-12">
          
          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center justify-between w-full space-x-1 font-bold text-xs tracking-wider uppercase">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`py-2 px-3 rounded-full transition-all duration-200 flex items-center gap-1.5 hover:bg-white/15 ${
                  link.highlight ? "text-amber-300 font-extrabold" : "text-amber-50/90"
                }`}
              >
                {link.highlight && <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-bounce" />}
                {link.name}
                {link.badge && (
                  <span className="bg-[#BE5F4E] text-white text-[9px] px-1.5 py-0.5 rounded-full font-black animate-pulse">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger Toggle & Title */}
          <div className="flex items-center justify-between w-full lg:hidden py-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-white hover:bg-white/10 rounded-md transition-colors flex items-center gap-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              <span className="font-bold text-xs uppercase tracking-widest text-amber-200">
                EXPLORE MENU
              </span>
            </button>

            <span className="text-xs font-bold text-amber-300 bg-white/10 px-2.5 py-1 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" /> 100% SUPARI FREE
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-[#1B1449] border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-white/10 text-sm font-bold tracking-wide uppercase transition-colors"
                >
                  <span className={link.highlight ? "text-amber-300" : "text-white"}>
                    {link.name}
                  </span>
                  <ChevronRight className="w-4 h-4 text-white/50" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
