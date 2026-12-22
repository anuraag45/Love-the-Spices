"use client";

import React from "react";
import { Header } from "@/components/Header";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SpicesShowcase } from "@/components/SpicesShowcase";
import { ProductGrid } from "@/components/ProductGrid";
import { CollectionGrid } from "@/components/CollectionGrid";
import { Footer } from "@/components/Footer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SearchModal } from "@/components/SearchModal";
import { ToastContainer } from "@/components/ToastContainer";
import { FEATURED_COMBOS, CATALOG } from "@/data/mockData";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#DDE2D1] text-[#2D2721] font-sans antialiased selection:bg-[#BE5F4E] selection:text-white">
      <Header />

      <Navbar />

      <HeroSection />

      <SpicesShowcase />

      <ProductGrid
        id="featured-combos"
        title="FEATURED MASALA COMBOS"
        products={FEATURED_COMBOS}
      />

      <CollectionGrid />

      <ProductGrid
        id="catalog"
        title="RAMNIKLAL MASALAS & MUKHWAS"
        products={CATALOG}
        categories={["ALL", "MASALAS", "MUKHWAS"]}
      />
      <p className="py-6 text-center text-sm">No reviews yet.</p>
      <Footer />

      {/* Interactive Overlay Drawer, Modals & Floating Widgets */}
      <QuickViewModal />
      <SearchModal />
      <ToastContainer />
    </main>
  );
}
