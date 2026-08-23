"use client";

import React from "react";
import Image from "next/image";
import { Star, Eye, Plus, Heart } from "lucide-react";
import { Product, useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setQuickViewProduct } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isFavorite = isInWishlist(product.id);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-stone-200/80 flex flex-col justify-between group h-full relative"
    >
      {/* Top Left Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start pointer-events-none">
        {product.discountBadge && (
          <span className="bg-[#BE5F4E] text-white text-[10px] sm:text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            {product.discountBadge}
          </span>
        )}
        {product.isBestseller && (
          <span className="bg-[#221A5A] text-amber-300 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
            BESTSELLER
          </span>
        )}
      </div>

      {/* Top Right Heart Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product);
        }}
        className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-md active:scale-75 ${
          isFavorite
            ? "bg-red-50 text-red-600 border border-red-200"
            : "bg-white/90 text-stone-400 hover:text-red-500 hover:bg-white"
        }`}
        aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart
          className={`w-4 h-4 transition-transform ${
            isFavorite ? "fill-red-600 scale-110" : ""
          }`}
        />
      </button>

      {/* Image Container with Quick View overlay button */}
      <div className="relative aspect-square bg-[#F7F3EA] overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-108 transition-transform duration-500"
        />

        {/* Quick View Floating Button */}
        <button
          onClick={() => setQuickViewProduct(product)}
          className="absolute inset-x-4 bottom-4 bg-white/90 backdrop-blur-xs hover:bg-white text-[#6A4B2A] py-2 px-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0"
          aria-label={`Quick view ${product.title}`}
        >
          <Eye className="w-4 h-4 stroke-[2.2]" />
          <span>QUICK VIEW</span>
        </button>
      </div>

      {/* Card Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Star Ratings */}
          <div className="flex items-center gap-1.5 mb-1">
            <div className="flex text-amber-500">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-3.5 h-3.5 ${
                    star <= Math.floor(product.rating)
                      ? "fill-amber-500 text-amber-500"
                      : "fill-amber-200 text-amber-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-bold text-stone-500">
              ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Title */}
          <h3 className="font-retro text-sm sm:text-base text-[#6A4B2A] leading-snug line-clamp-2 uppercase group-hover:text-[#BE5F4E] transition-colors">
            {product.title}
          </h3>

          {/* Subtitle */}
          {product.subtitle && (
            <p className="text-[11px] text-stone-500 font-medium line-clamp-1 mt-0.5">
              {product.subtitle}
            </p>
          )}
        </div>

        {/* Price & Add to Cart Button */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-retro text-base sm:text-lg text-[#6A4B2A]">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-stone-400 line-through font-semibold">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            <span className="text-[10px] text-stone-500 font-bold block">Taxes included</span>
          </div>

          {/* Add to Cart Pill Button */}
          <button
            onClick={() => addToCart(product)}
            className="bg-[#DDE2D1] hover:bg-[#BE5F4E] text-[#6A4B2A] hover:text-white font-extrabold text-xs py-2 px-3.5 rounded-full transition-all duration-300 flex items-center gap-1 shadow-xs hover:shadow-md active:scale-95 shrink-0"
            aria-label={`Add ${product.title} to cart`}
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>ADD TO CART</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
