"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Search, User, ShoppingBag, Heart, LogOut, Package, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";

export const Header: React.FC = () => {
  const { totalCount, setIsCartOpen, setIsSearchOpen } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalWishlistCount } = useWishlist();

  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-[#F7F3EA] border-b border-[#E3DAC9] py-3.5 px-4 sm:px-8 relative z-40 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left side tagline / subtle D2C stamp */}
        <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-[#6A4B2A] tracking-wider uppercase">
          <span className="inline-block w-2 h-2 rounded-full bg-[#BE5F4E]"></span>
          Pure Gujarati Spices • 100% Cold Ground
        </div>

        {/* Centered Brand Logo Badge */}
        <div className="flex-1 md:flex-initial text-center flex justify-center">
          <Link href="/" className="inline-flex items-center gap-3 group focus:outline-none">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#6A4B2A] border-2 border-[#BE5F4E] flex flex-col items-center justify-center text-[#F7F3EA] shadow-md group-hover:scale-105 transition-transform duration-300">
              <span className="font-retro text-xs sm:text-sm tracking-tighter leading-none text-amber-200">
                RAMNIKLAL
              </span>
              <span className="text-[7px] sm:text-[8px] font-sans font-bold tracking-widest text-[#F7F3EA] uppercase mt-0.5">
                EST. 1985
              </span>
            </div>
            <div className="text-left hidden sm:block">
              <span className="block font-retro text-lg sm:text-xl text-[#6A4B2A] tracking-tight leading-tight group-hover:text-[#BE5F4E] transition-colors">
                RAMNIKLAL
              </span>
              <span className="block text-[10px] font-bold text-[#6A4B2A]/80 tracking-widest uppercase">
                Shuddh Masala Bhandar & Royal Mukhwas
              </span>
            </div>
          </Link>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-[#6A4B2A] hover:bg-[#BE5F4E]/10 rounded-full transition-colors flex items-center gap-1.5 text-xs font-bold"
            aria-label="Search products"
          >
            <Search className="w-5 h-5 stroke-[2.2]" />
            <span className="hidden lg:inline">Search</span>
          </button>

          {/* Wishlist Link */}
          <Link
            href="/favourites"
            className="p-2 text-[#6A4B2A] hover:bg-[#BE5F4E]/10 rounded-full transition-colors relative flex items-center gap-1.5 text-xs font-bold"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5 stroke-[2.2] text-[#BE5F4E]" />
            {totalWishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#BE5F4E] text-white font-mono text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalWishlistCount}
              </span>
            )}
            <span className="hidden lg:inline">Favourites</span>
          </Link>

          {/* User Account / Auth Dropdown */}
          <div className="relative" ref={menuRef}>
            {isAuthenticated && user ? (
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 bg-[#221A5A] text-amber-200 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm hover:bg-[#1B1449] transition-all"
                aria-label="Account menu"
              >
                <div className="w-6 h-6 rounded-full bg-[#BE5F4E] text-white flex items-center justify-center text-xs font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:inline max-w-[90px] truncate">{user.name}</span>
              </button>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 text-[#6A4B2A] hover:text-[#BE5F4E] text-xs font-extrabold uppercase px-3 py-2 rounded-full hover:bg-[#BE5F4E]/10 transition-colors"
              >
                <User className="w-4 h-4" />
                <span>LOGIN</span>
              </Link>
            )}

            {/* Dropdown Menu */}
            {userMenuOpen && isAuthenticated && user && (
              <div className="absolute right-0 mt-2 w-56 bg-[#FFFDF8] rounded-2xl shadow-2xl border-2 border-stone-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-2.5 border-b border-stone-200">
                  <p className="font-retro text-xs text-[#221A5A] uppercase truncate">{user.name}</p>
                  <p className="text-[11px] text-stone-500 truncate">{user.email}</p>
                </div>

                <div className="py-1">
                  <Link
                    href="/account"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-bold text-stone-700 hover:bg-[#F7F3EA] hover:text-[#BE5F4E] transition-colors"
                  >
                    <User className="w-4 h-4 text-stone-400" />
                    <span>My Account</span>
                  </Link>

                  <Link
                    href="/account"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-bold text-stone-700 hover:bg-[#F7F3EA] hover:text-[#BE5F4E] transition-colors"
                  >
                    <Package className="w-4 h-4 text-stone-400" />
                    <span>Order History</span>
                  </Link>

                  <Link
                    href="/favourites"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 text-xs font-bold text-stone-700 hover:bg-[#F7F3EA] hover:text-[#BE5F4E] transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Heart className="w-4 h-4 text-red-500" />
                      <span>Wishlist</span>
                    </div>
                    {totalWishlistCount > 0 && (
                      <span className="bg-[#BE5F4E] text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                        {totalWishlistCount}
                      </span>
                    )}
                  </Link>
                </div>

                <div className="pt-1 border-t border-stone-200">
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 transition-colors text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Cart Trigger with Counter Badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative bg-[#BE5F4E] hover:bg-[#9F4B3C] text-white p-2.5 sm:px-4 sm:py-2 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:shadow-md active:scale-95"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
            <span className="hidden xs:inline">BAG</span>
            <span className="bg-[#221A5A] text-white font-mono text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {totalCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
