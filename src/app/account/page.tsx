"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Package,
  MapPin,
  LogOut,
  Clock,
  CheckCircle2,
  Truck,
  Heart,
  ChevronRight,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { Header } from "@/components/Header";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SearchModal } from "@/components/SearchModal";
import { ToastContainer } from "@/components/ToastContainer";

interface OrderItem {
  product: {
    id: string;
    title: string;
    image: string;
    price: number;
  };
  quantity: number;
  selectedWeight: string;
}

interface OrderRecord {
  id: string;
  orderNumber: string;
  totalAmount: number;
  status: string;
  shippingName: string;
  shippingAddress: string;
  shippingCity: string;
  shippingPincode: string;
  paymentMethod: string;
  createdAt: string;
  items: OrderItem[];
}

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { totalWishlistCount } = useWishlist();

  const [activeTab, setActiveTab] = useState<"orders" | "profile" | "addresses">("orders");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Fetch orders from /api/orders
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
      return;
    }

    if (isAuthenticated) {
      fetch("/api/orders")
        .then((res) => res.json())
        .then((data) => {
          if (data.orders) {
            setOrders(data.orders);
          }
        })
        .catch((err) => console.error("Error loading orders:", err))
        .finally(() => setLoadingOrders(false));
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || (!isAuthenticated && !user)) {
    return (
      <main className="min-h-screen flex flex-col bg-[#DDE2D1] text-[#2D2721]">
        <Header />
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#BE5F4E] border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-bold text-stone-600 uppercase tracking-wider">
              Loading your spice dashboard...
            </p>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col bg-[#DDE2D1] text-[#2D2721]">
      <Header />
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 w-full space-y-8">
        
        {/* Top Profile Banner */}
        <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border-2 border-stone-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-[#BE5F4E] to-amber-500 text-white font-retro text-2xl sm:text-3xl flex items-center justify-center shadow-lg border-2 border-amber-300">
              {user?.name ? user.name.charAt(0).toUpperCase() : "R"}
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-900 text-[10px] font-black uppercase tracking-widest px-3 py-0.5 rounded-full border border-amber-400/30">
                <Sparkles className="w-3 h-3 text-amber-600" />
                <span>GOLD SPICE MEMBER</span>
              </div>
              <h1 className="font-retro text-2xl sm:text-3xl text-[#221A5A] uppercase">
                {user?.name}
              </h1>
              <p className="text-stone-500 text-xs font-medium">
                {user?.email} {user?.phone ? `• ${user.phone}` : ""}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <Link
              href="/favourites"
              className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 bg-[#F7F3EA] hover:bg-stone-200 text-[#221A5A] font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full border border-stone-300 transition-colors"
            >
              <Heart className="w-4 h-4 text-[#BE5F4E]" />
              <span>Wishlist ({totalWishlistCount})</span>
            </Link>

            <button
              onClick={() => logout()}
              className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-full border border-red-200 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>LOGOUT</span>
            </button>
          </div>
        </div>

        {/* Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Nav */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#FFFDF8] rounded-3xl p-4 border-2 border-stone-200 shadow-sm space-y-1">
              <button
                onClick={() => setActiveTab("orders")}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-colors ${
                  activeTab === "orders"
                    ? "bg-[#221A5A] text-white shadow-md"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Package className="w-4 h-4" />
                  <span>My Orders</span>
                </div>
                <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">
                  {orders.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-colors ${
                  activeTab === "profile"
                    ? "bg-[#221A5A] text-white shadow-md"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4" />
                  <span>Account Details</span>
                </div>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab("addresses")}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-colors ${
                  activeTab === "addresses"
                    ? "bg-[#221A5A] text-white shadow-md"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4" />
                  <span>Saved Addresses</span>
                </div>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Privilege Perks Card */}
            <div className="bg-gradient-to-br from-[#221A5A] to-[#171142] text-white p-6 rounded-3xl space-y-4 shadow-md border border-amber-500/20">
              <div className="flex items-center gap-2 text-amber-300 font-retro text-sm uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Purity Guarantee</span>
              </div>
              <p className="text-stone-300 text-xs leading-relaxed">
                All Ramniklal spices are stone-ground at low temperatures and packed with authentic aroma-lock technology.
              </p>
              <Link
                href="/#spices-showcase"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300 hover:underline"
              >
                <span>Shop Fresh Spice Batches →</span>
              </Link>
            </div>
          </div>

          {/* Main Tab Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* TAB: ORDERS */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-retro text-xl sm:text-2xl text-[#221A5A] uppercase">
                    Order History ({orders.length})
                  </h2>
                  <Link
                    href="/#best-sellers"
                    className="text-xs font-extrabold text-[#BE5F4E] hover:underline"
                  >
                    + Place New Order
                  </Link>
                </div>

                {loadingOrders ? (
                  <div className="bg-[#FFFDF8] rounded-3xl p-8 text-center text-xs font-bold text-stone-500">
                    Fetching orders...
                  </div>
                ) : orders.length === 0 ? (
                  <div className="bg-[#FFFDF8] rounded-3xl p-10 text-center border-2 border-dashed border-stone-300 space-y-4">
                    <div className="w-16 h-16 bg-amber-50 text-[#BE5F4E] rounded-full mx-auto flex items-center justify-center">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-retro text-lg text-[#221A5A] uppercase">
                        No Orders Placed Yet
                      </h3>
                      <p className="text-stone-500 text-xs">
                        Treat yourself or your loved ones to authentic Gujarati spices and royal mukhwas!
                      </p>
                    </div>
                    <Link
                      href="/#spices-showcase"
                      className="inline-flex items-center gap-2 bg-[#BE5F4E] hover:bg-[#9F4B3C] text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-md"
                    >
                      EXPLORE SPICES NOW
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="bg-[#FFFDF8] rounded-3xl p-6 border-2 border-stone-200 shadow-sm space-y-4"
                      >
                        {/* Order Top Bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-4">
                          <div>
                            <span className="text-[11px] font-bold text-stone-400 uppercase">
                              ORDER NUMBER
                            </span>
                            <h4 className="font-retro text-base text-[#221A5A]">
                              {order.orderNumber}
                            </h4>
                            <p className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                              <Clock className="w-3 h-3" />
                              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1 border border-emerald-300">
                              <CheckCircle2 className="w-3 h-3" />
                              {order.status}
                            </span>
                            <span className="font-retro text-lg text-[#BE5F4E]">
                              ₹{order.totalAmount}
                            </span>
                          </div>
                        </div>

                        {/* Items List */}
                        <div className="space-y-3">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-stone-100 shrink-0 border border-stone-200">
                                <Image
                                  src={item.product?.image || "/images/mirch_powder.jpg"}
                                  alt={item.product?.title || "Spice Product"}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-bold text-xs text-stone-800 truncate">
                                  {item.product?.title}
                                </p>
                                <p className="text-[11px] text-stone-500">
                                  Qty: {item.quantity} • {item.selectedWeight || "250g"} • ₹{item.product?.price} each
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Shipping Destination */}
                        <div className="bg-[#F7F3EA] p-3 rounded-xl text-xs text-stone-600 flex items-center gap-2">
                          <Truck className="w-4 h-4 text-[#BE5F4E] shrink-0" />
                          <span>
                            Delivery to <strong className="text-stone-800">{order.shippingName}</strong> ({order.shippingCity}, {order.shippingPincode}) • {order.paymentMethod}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: PROFILE */}
            {activeTab === "profile" && (
              <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border-2 border-stone-200 shadow-sm space-y-6">
                <h2 className="font-retro text-xl sm:text-2xl text-[#221A5A] uppercase">
                  Account Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#F7F3EA] rounded-2xl border border-stone-200">
                    <span className="text-[10px] font-black uppercase text-stone-500">
                      FULL NAME
                    </span>
                    <p className="font-bold text-sm text-stone-800 mt-1">{user?.name}</p>
                  </div>

                  <div className="p-4 bg-[#F7F3EA] rounded-2xl border border-stone-200">
                    <span className="text-[10px] font-black uppercase text-stone-500">
                      EMAIL ADDRESS
                    </span>
                    <p className="font-bold text-sm text-stone-800 mt-1">{user?.email}</p>
                  </div>

                  <div className="p-4 bg-[#F7F3EA] rounded-2xl border border-stone-200">
                    <span className="text-[10px] font-black uppercase text-stone-500">
                      PHONE NUMBER
                    </span>
                    <p className="font-bold text-sm text-stone-800 mt-1">
                      {user?.phone || "Not provided"}
                    </p>
                  </div>

                  <div className="p-4 bg-[#F7F3EA] rounded-2xl border border-stone-200">
                    <span className="text-[10px] font-black uppercase text-stone-500">
                      MEMBER TIER
                    </span>
                    <p className="font-bold text-sm text-amber-700 mt-1">
                      Privilege Heritage Club
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: ADDRESSES */}
            {activeTab === "addresses" && (
              <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border-2 border-stone-200 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-retro text-xl sm:text-2xl text-[#221A5A] uppercase">
                    Saved Delivery Addresses
                  </h2>
                </div>

                <div className="p-5 bg-[#F7F3EA] rounded-2xl border border-stone-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="bg-[#BE5F4E] text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                      DEFAULT HOME
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-stone-800">{user?.name}</h4>
                  <p className="text-xs text-stone-600">
                    Flat 402, Heritage Residency, Station Road, Mahuva, Gujarat - 364290
                  </p>
                  <p className="text-xs font-bold text-stone-700 pt-1">
                    Contact: {user?.phone || "+91 98765 43210"}
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <ToastContainer />
    </main>
  );
}
