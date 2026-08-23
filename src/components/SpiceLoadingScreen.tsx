"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Flame } from "lucide-react";

export const SpiceLoadingScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [spicePhraseIndex, setSpicePhraseIndex] = useState(0);

  const spicePhrases = [
    "Harvesting Farm-Fresh Mahuva Red Chillies...",
    "Stone-Grinding Golden Turmeric with High Curcumin...",
    "Sun-Drying Fresh Green Coriander Seeds...",
    "Roasting Bold Cumin & 16 Shahi Whole Spices...",
    "Infusing Pure Kannauj Damask Rose Water...",
    "Welcome to Ramniklal Shuddh Masala Bhandar!",
  ];

  useEffect(() => {
    // Check if user already saw the loader in this browser session
    const hasLoaded = sessionStorage.getItem("ramniklal_splash_seen");
    if (hasLoaded) {
      setIsVisible(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            sessionStorage.setItem("ramniklal_splash_seen", "true");
          }, 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 4;
        return next > 100 ? 100 : next;
      });
    }, 90);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const phraseStep = Math.min(
      Math.floor((progress / 100) * spicePhrases.length),
      spicePhrases.length - 1
    );
    setSpicePhraseIndex(phraseStep);
  }, [progress, spicePhrases.length]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#18110D] text-amber-50 overflow-hidden"
      >
        {/* Background Radial Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(190,95,78,0.25)_0%,rgba(24,17,13,0.95)_70%)] pointer-events-none" />

        {/* Floating Spice Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(18)].map((_, i) => (
            <motion.span
              key={i}
              className={`absolute rounded-full opacity-60 ${
                i % 3 === 0
                  ? "w-2.5 h-2.5 bg-amber-400 shadow-[0_0_8px_#F59E0B]"
                  : i % 3 === 1
                  ? "w-3 h-3 bg-red-600 shadow-[0_0_10px_#DC2626]"
                  : "w-2 h-2 bg-yellow-300 shadow-[0_0_6px_#FDE047]"
              }`}
              style={{
                top: `${(i * 19) % 95}%`,
                left: `${(i * 23) % 95}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, i % 2 === 0 ? 15 : -15, 0],
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
            />
          ))}
        </div>

        {/* Central Grinding Mortar & Pestle Animation Box */}
        <div className="relative z-10 text-center px-6 max-w-md w-full space-y-6">
          
          {/* Animated Spice Grinding Icon Graphic */}
          <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
            {/* Outer Rotating Glowing Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-amber-400/40 shadow-[0_0_25px_rgba(245,158,11,0.3)]"
            />

            {/* Inner Ring with Flame Pulse */}
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#8B2616] via-[#BE5F4E] to-[#F59E0B] p-0.5 shadow-2xl flex items-center justify-center border-2 border-amber-300"
            >
              <div className="w-full h-full rounded-full bg-[#18110D] flex flex-col items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{
                    rotate: [-15, 15, -15],
                    y: [-2, 2, -2],
                  }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Flame className="w-9 h-9 text-amber-400 fill-amber-400 filter drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Brand Identity */}
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-black tracking-widest uppercase text-amber-400/90 bg-amber-400/10 border border-amber-400/30 px-3.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>ESTD. 1985 • MAHUVA, GUJARAT</span>
            </div>

            <h1 className="font-retro text-3xl sm:text-4xl text-amber-200 tracking-wider uppercase drop-shadow-lg">
              RAMNIKLAL
            </h1>
            <p className="text-xs font-bold uppercase tracking-widest text-[#E68A78]">
              SHUDDH SPICES & ROYAL MUKHWAS
            </p>
          </div>

          {/* Dynamic Spice Grinding Status Text */}
          <div className="min-h-[44px] flex items-center justify-center">
            <motion.p
              key={spicePhraseIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="text-xs sm:text-sm font-medium text-stone-300 italic"
            >
              {spicePhrases[spicePhraseIndex]}
            </motion.p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="w-full bg-stone-800/80 rounded-full h-2 overflow-hidden p-0.5 border border-amber-500/30">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-yellow-400 shadow-[0_0_12px_rgba(245,158,11,0.8)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] font-bold text-amber-300/80">
              <span>TRADITIONAL COLD GROUND</span>
              <span>{progress}%</span>
            </div>
          </div>

        </div>

      </motion.div>
    </AnimatePresence>
  );
};
