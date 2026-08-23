"use client";

import React from "react";
import { ScallopedDivider } from "./ScallopedDivider";
import {
  Phone,
  Mail,
  MapPin,
  Heart,
  MessageCircle,
  Share2,
  Globe,
} from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="relative bg-[#BE5F4E] text-[#FFFDF8] pt-12 pb-8 px-4 sm:px-8 mt-12 overflow-hidden">
      
      {/* Scalloped Top Edge Divider */}
      <div className="absolute top-0 left-0 right-0">
        <ScallopedDivider fillColor="#DDE2D1" position="top" />
      </div>

      <div className="max-w-7xl mx-auto pt-6 space-y-12 relative z-10">
        
        {/* Main 4-Column Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Column 1: Brand Info & Socials */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Circular Logo Badge */}
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-[#6A4B2A] border-2 border-amber-300 flex flex-col items-center justify-center text-[#F7F3EA] shadow-lg">
                <span className="font-retro text-sm text-amber-300 leading-none">RAMNIKLAL</span>
                <span className="text-[7px] font-bold tracking-widest text-[#F7F3EA] uppercase mt-0.5">EST. 1974</span>
              </div>
              <div>
                <h3 className="font-retro text-xl text-amber-200 uppercase tracking-tight">RAMNIKLAL</h3>
                <p className="text-[11px] font-bold text-amber-100/90 uppercase tracking-wider">
                  Artisanal Mukhwas & Mouth Fresheners
                </p>
              </div>
            </div>

            {/* Address & Contact Info */}
            <div className="space-y-2 text-xs text-amber-100/90 font-medium pt-2 leading-relaxed">
              <p><strong className="text-white font-bold">Brand Name:</strong> Ramniklal</p>
              <p><strong className="text-white font-bold">Trade Name:</strong> RAMNIKLAL FOODS INDIA PRIVATE LIMITED</p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-300 fill-emerald-300" />
                <span>WhatsApp: +91 9772272659</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-300" />
                <span>Call: +91 9772272659</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-300" />
                <span>Email: care@ramniklalfoods.in</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>Physical Address: B-102, Near LD Engineering College, Navrangpura, Ahmedabad, Gujarat 380015</span>
              </p>
            </div>

            {/* Social Links Icons */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="#"
                aria-label="Share"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-amber-300 hover:text-[#221A5A] flex items-center justify-center transition-colors text-white"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Website"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-amber-300 hover:text-[#221A5A] flex items-center justify-center transition-colors text-white"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919772272659"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-amber-300 hover:text-[#221A5A] flex items-center justify-center transition-colors text-white"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: About Our Brand */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-retro text-sm text-amber-200 uppercase tracking-wider">
              ABOUT OUR BRAND
            </h4>
            <p className="text-xs text-amber-100/90 leading-relaxed font-medium">
              At Ramniklal, we promise mukhwas made from quality ingredients, impeccable hygiene, and innovative recipes. Our mukhwas appeals to all senses with its inviting appearance, tantalizing aroma, satisfying texture, crisp sound, and exquisite taste. Each bite is designed to bring joy and elevate everyday post-meal moments!
            </p>
          </div>

          {/* Column 3: Policies */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-retro text-sm text-amber-200 uppercase tracking-wider">
              POLICIES
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-amber-100/90">
              <li><a href="#" className="hover:text-amber-300 transition-colors">Contact Information</a></li>
              <li><a href="#" className="hover:text-amber-300 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-300 transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-amber-300 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-amber-300 transition-colors">Shipping Policy</a></li>
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-retro text-sm text-amber-200 uppercase tracking-wider">
              QUICK LINKS
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-amber-100/90">
              <li><a href="#featured-combos" className="hover:text-amber-300 transition-colors">All Mukhwas Packs</a></li>
              <li><a href="#best-sellers" className="hover:text-amber-300 transition-colors">Premium Paan & Seeds</a></li>
              <li><a href="#brand-promise" className="hover:text-amber-300 transition-colors">Digestive Superseed Mixes</a></li>
              <li><a href="#collections" className="hover:text-amber-300 transition-colors">Download Festive Brochure</a></li>
              <li><a href="#" className="hover:text-amber-300 transition-colors">Brand Ambassador Program</a></li>
              <li><a href="#" className="hover:text-amber-300 transition-colors">Careers at Ramniklal</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Payment Badge */}
        <div className="pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-amber-100/80">
          <p>© {new Date().getFullYear()} Ramniklal Foods India Pvt Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-300 fill-red-300 inline" />
            <span>for Indian Snack Lovers</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
