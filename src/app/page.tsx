"use client";

import React from "react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SpicesShowcase } from "@/components/SpicesShowcase";
import { ProductGrid } from "@/components/ProductGrid";
import { CollectionGrid } from "@/components/CollectionGrid";
import { StoryBanner } from "@/components/StoryBanner";
import { BrandPromise } from "@/components/BrandPromise";
import { Testimonials } from "@/components/Testimonials";
import { MarketplaceLogos } from "@/components/MarketplaceLogos";
import { PressLogos } from "@/components/PressLogos";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SearchModal } from "@/components/SearchModal";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ToastContainer } from "@/components/ToastContainer";
import { FEATURED_COMBOS, BEST_SELLERS } from "@/data/mockData";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#DDE2D1] text-[#2D2721] font-sans antialiased selection:bg-[#BE5F4E] selection:text-white">
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Main Header */}
      <Header />

      {/* 3. Primary Navigation Bar */}
      <Navbar />

      {/* 4. Hero Section */}
      <HeroSection />

      {/* 5. Pure Spices & Whole Masalas Spotlight Showcase */}
      <SpicesShowcase />

      {/* 6. Section: Featured Combos */}
      <ProductGrid
        id="featured-combos"
        title="FEATURED MASALA COMBOS & SAVER PACKS"
        subtitle="Farm-direct spices & artisanal Gujarati mouth fresheners, specially bundled for kitchen savings."
        products={FEATURED_COMBOS}
      />

      {/* 7. Section: Premium Collections */}
      <CollectionGrid />

      {/* 8. Story Banner (Shark Tank India & Heritage Story) */}
      <StoryBanner />

      {/* 9. Best Selling Products */}
      <ProductGrid
        id="best-sellers"
        title="RAMNIKLAL SIGNATURE MASALAS & MUKHWAS"
        subtitle="Our most loved pure Mahuva spices, whole masalas and royal digestives, tried & trusted since 1985."
        products={BEST_SELLERS}
        categories={["ALL BESTSELLERS", "MASALAS", "MUKHWAS", "SEEDS & NUTS", "DIGESTIVES"]}
      />

      {/* 10. Brand Promise / Ingredient Section */}
      <BrandPromise />

      {/* 11. Testimonials */}
      <Testimonials />

      {/* 12. Marketplace / Partner Logos */}
      <MarketplaceLogos />

      {/* 13. Press / Media Logos */}
      <PressLogos />

      {/* 14. Footer */}
      <Footer />

      {/* Interactive Overlay Drawer, Modals & Floating Widgets */}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <WhatsAppFloat />
      <ToastContainer />
    </main>
  );
}
