"use client";

import React from "react";
import Image from "next/image";
import { Star, CheckCircle, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/mockData";
import { motion } from "framer-motion";

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="bg-[#DDE2D1] py-16 sm:py-24 px-4 sm:px-8 border-t border-[#C7CFB7]">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Section Heading & Star Summary */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <h2 className="font-retro text-2xl sm:text-4xl text-[#6A4B2A] uppercase tracking-tight">
            LET CUSTOMERS SPEAK FOR US
          </h2>

          <div className="flex items-center justify-center gap-2">
            <div className="flex text-amber-500">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-extrabold text-[#6A4B2A] flex items-center gap-1">
              from 1,240+ verified reviews <CheckCircle className="w-4 h-4 text-emerald-700" />
            </span>
          </div>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              whileHover={{ y: -5 }}
              className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md border border-stone-200 flex flex-col justify-between space-y-4 relative"
            >
              <Quote className="w-8 h-8 text-[#BE5F4E]/20 absolute top-6 right-6" />

              <div className="space-y-3">
                {/* Rating */}
                <div className="flex text-amber-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                <h3 className="font-retro text-base text-[#6A4B2A] uppercase">
                  &ldquo;{review.title}&rdquo;
                </h3>

                <p className="text-stone-600 text-xs sm:text-sm font-medium leading-relaxed italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-4 border-t border-stone-100 flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#BE5F4E] bg-[#BE5F4E] text-white flex items-center justify-center font-retro text-xs shrink-0 shadow-xs">
                  {review.avatar.startsWith("http") ? (
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    <span>{review.name.charAt(0)}</span>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-[#6A4B2A] flex items-center gap-1">
                    {review.name}
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  <span className="text-[10px] text-stone-400 font-semibold block">
                    Verified Buyer • {review.location}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
