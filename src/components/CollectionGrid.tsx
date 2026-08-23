"use client";

import React from "react";
import Image from "next/image";
import { COLLECTIONS } from "@/data/mockData";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export const CollectionGrid: React.FC = () => {
  return (
    <section id="collections" className="bg-[#FFFDF8] py-16 sm:py-24 px-4 sm:px-8 border-y border-stone-200">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-black tracking-widest text-[#BE5F4E] uppercase">
            CURATED RANGES
          </span>
          <h2 className="font-retro text-2xl sm:text-4xl text-[#6A4B2A] uppercase tracking-tight">
            EXPLORE OUR COLLECTIONS
          </h2>
          <p className="text-stone-600 text-sm font-medium">
            From daily mouth fresheners to lavish festive hampers crafted for memorable occasions.
          </p>
        </div>

        {/* 3 Collection Tiles in a Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {COLLECTIONS.map((col, index) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="relative group rounded-3xl overflow-hidden shadow-lg border border-stone-200/60 aspect-[4/5] flex flex-col justify-end p-6 sm:p-8"
            >
              {/* Background Image */}
              <Image
                src={col.image}
                alt={col.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.82]"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />

              {/* Tag Badge */}
              <div className="relative z-20 mb-auto">
                <span className="bg-[#BE5F4E] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  {col.tag}
                </span>
              </div>

              {/* Content Overlay */}
              <div className="relative z-20 space-y-2">
                <h3 className="font-retro text-xl sm:text-2xl text-amber-200 uppercase leading-tight">
                  {col.title}
                </h3>
                <p className="text-stone-200 text-xs sm:text-sm font-medium line-clamp-2">
                  {col.subtitle}
                </p>

                <div className="pt-3">
                  <a
                    href="#best-sellers"
                    className="inline-flex items-center gap-2 bg-[#F7F3EA] group-hover:bg-amber-300 text-[#221A5A] font-extrabold text-xs uppercase px-5 py-2.5 rounded-full transition-colors shadow-md"
                  >
                    <span>{col.linkText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
