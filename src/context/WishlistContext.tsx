"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Product, useCart } from "./CartContext";
import { useAuth } from "./AuthContext";
import { FEATURED_COMBOS, BEST_SELLERS } from "@/data/mockData";

const STORAGE_KEY = "ramniklal_guest_wishlist";

// All available catalog items lookup
const ALL_CATALOG_PRODUCTS: Product[] = Array.from(
  new Map([...FEATURED_COMBOS, ...BEST_SELLERS].map((p) => [p.id, p])).values()
);

interface WishlistContextType {
  wishlistIds: string[];
  wishlistProducts: Product[];
  toggleWishlist: (product: Product) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  removeFromWishlist: (productId: string) => Promise<void>;
  clearWishlist: () => void;
  moveAllToCart: () => void;
  totalWishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const { user, isAuthenticated } = useAuth();
  const { addToCart, setIsCartOpen } = useCart();

  // Load initial wishlist (from API if authenticated, else from localStorage)
  const loadWishlist = useCallback(async () => {
    if (isAuthenticated) {
      try {
        const guestStored = localStorage.getItem(STORAGE_KEY);
        const guestIds: string[] = guestStored ? JSON.parse(guestStored) : [];

        // If there were guest items, sync them to the backend
        if (guestIds.length > 0) {
          const syncRes = await fetch("/api/wishlist", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productIds: guestIds }),
          });
          const syncData = await syncRes.json();
          if (syncData.wishlist) {
            setWishlistIds(syncData.wishlist);
            localStorage.removeItem(STORAGE_KEY);
            return;
          }
        }

        const res = await fetch("/api/wishlist");
        const data = await res.json();
        if (Array.isArray(data.wishlist)) {
          setWishlistIds(data.wishlist);
        }
      } catch (error) {
        console.error("Failed to load user wishlist:", error);
      }
    } else {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        setWishlistIds(stored ? JSON.parse(stored) : []);
      } catch (e) {
        console.error("Local storage error:", e);
      }
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const timer = window.setTimeout(loadWishlist, 0);
    return () => window.clearTimeout(timer);
  }, [loadWishlist, user?.id]);

  const isInWishlist = (productId: string) => {
    return wishlistIds.includes(productId);
  };

  const toggleWishlist = async (product: Product) => {
    const isAlreadyIn = wishlistIds.includes(product.id);
    const updatedIds = isAlreadyIn
      ? wishlistIds.filter((id) => id !== product.id)
      : [...wishlistIds, product.id];

    setWishlistIds(updatedIds);

    if (!isAuthenticated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedIds));
    } else {
      try {
        if (isAlreadyIn) {
          await fetch(`/api/wishlist?productId=${product.id}`, {
            method: "DELETE",
          });
        } else {
          await fetch("/api/wishlist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId: product.id }),
          });
        }
      } catch (err) {
        console.error("Wishlist sync error:", err);
      }
    }
  };

  const removeFromWishlist = async (productId: string) => {
    const updatedIds = wishlistIds.filter((id) => id !== productId);
    setWishlistIds(updatedIds);

    if (!isAuthenticated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedIds));
    } else {
      try {
        await fetch(`/api/wishlist?productId=${productId}`, {
          method: "DELETE",
        });
      } catch (err) {
        console.error("Wishlist delete error:", err);
      }
    }
  };

  const clearWishlist = () => {
    setWishlistIds([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const moveAllToCart = () => {
    wishlistProducts.forEach((product) => {
      addToCart(product, "250g", 1);
    });
    setIsCartOpen(true);
  };

  // Compute products from IDs
  const wishlistProducts = wishlistIds
    .map((id) => ALL_CATALOG_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistProducts,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        clearWishlist,
        moveAllToCart,
        totalWishlistCount: wishlistIds.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};
