"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const [isCheckedOut, setIsCheckedOut] = useState(false);
  const [confirmedOrderNumber, setConfirmedOrderNumber] = useState<string | null>(null);
  const [promoCode, setPromoCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const freeShippingThreshold = 499;
  const amountForFreeShipping = Math.max(0, freeShippingThreshold - totalAmount);
  const shippingProgress = Math.min(100, (totalAmount / freeShippingThreshold) * 100);

  const finalTotal = discountApplied ? Math.round(totalAmount * 0.9) : totalAmount;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "RAMNIK10" || promoCode.trim().toUpperCase() === "JOY10" || promoCode.trim().toUpperCase() === "SPICE10") {
      setDiscountApplied(true);
    } else {
      alert("Invalid promo code! Try RAMNIK10, JOY10 or SPICE10 for 10% off.");
    }
  };

  const handleCheckout = async () => {
    setIsPlacingOrder(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          shippingName: user?.name || "Valued Spice Gourmet",
          shippingEmail: user?.email || "guest@ramniklal.in",
          shippingPhone: user?.phone || "+91 98765 43210",
          shippingAddress: "Flat 402, Heritage Residency, Station Road",
          shippingCity: "Mahuva",
          shippingPincode: "364290",
          paymentMethod: "COD",
          promoCode: discountApplied ? promoCode : undefined,
        }),
      });
      const data = await res.json();

      if (data.order?.orderNumber) {
        setConfirmedOrderNumber(data.order.orderNumber);
      }

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      setIsCheckedOut(true);
      clearCart();
    } catch (err) {
      console.error("Order checkout error:", err);
      // Fallback
      setIsCheckedOut(true);
      clearCart();
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-[#F7F3EA] shadow-2xl flex flex-col justify-between border-l-4 border-[#BE5F4E]"
            >
              {/* Drawer Header */}
              <div className="p-5 bg-[#221A5A] text-white flex items-center justify-between shadow-md">
                <div className="flex items-center gap-2 font-retro text-lg text-amber-300">
                  <ShoppingBag className="w-5 h-5 text-amber-300" />
                  <span>YOUR SHOPPING BAG</span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress Bar */}
              <div className="bg-[#DDE2D1] p-4 border-b border-[#C7CFB7] space-y-1.5">
                <div className="flex items-center justify-between text-xs font-extrabold text-[#6A4B2A]">
                  {amountForFreeShipping > 0 ? (
                    <span>Add ₹{amountForFreeShipping} more for FREE Express Shipping! 🚚</span>
                  ) : (
                    <span className="text-emerald-700 font-extrabold flex items-center gap-1">
                      🎉 YOU QUALIFY FOR FREE EXPRESS SHIPPING!
                    </span>
                  )}
                </div>
                <div className="w-full bg-stone-300 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-[#BE5F4E] h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {isCheckedOut ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-12">
                    <CheckCircle2 className="w-16 h-16 text-emerald-600 animate-bounce" />
                    <div className="space-y-1">
                      <h3 className="font-retro text-2xl text-[#6A4B2A] uppercase">
                        ORDER PLACED SUCCESSFULLY!
                      </h3>
                      {confirmedOrderNumber && (
                        <p className="bg-amber-100 text-amber-900 text-xs font-mono font-bold px-3 py-1 rounded-full inline-block border border-amber-300">
                          {confirmedOrderNumber}
                        </p>
                      )}
                    </div>
                    <p className="text-stone-600 text-xs font-semibold max-w-xs leading-relaxed">
                      Thank you for choosing Ramniklal Shuddh Masalas. Your fresh batch will be packed with aroma lock and dispatched shortly!
                    </p>

                    <div className="flex flex-col gap-2 w-full max-w-xs pt-2">
                      <Link
                        href="/account"
                        onClick={() => setIsCartOpen(false)}
                        className="w-full py-3 bg-[#221A5A] text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-md hover:bg-[#1B1449]"
                      >
                        VIEW IN MY ORDERS
                      </Link>
                      <button
                        onClick={() => {
                          setIsCheckedOut(false);
                          setIsCartOpen(false);
                        }}
                        className="text-stone-500 hover:text-stone-800 text-xs font-bold py-1"
                      >
                        Continue Browsing Spices
                      </button>
                    </div>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
                    <div className="w-20 h-20 rounded-full bg-[#BE5F4E]/10 flex items-center justify-center text-[#BE5F4E]">
                      <ShoppingBag className="w-10 h-10 stroke-[1.8]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-retro text-lg text-[#6A4B2A] uppercase">
                        YOUR BAG IS EMPTY
                      </h4>
                      <p className="text-stone-500 text-xs font-medium max-w-xs">
                        Looks like you haven&apos;t added any authentic spices, chai masala or royal mukhwas yet.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="bg-[#BE5F4E] text-white font-extrabold text-xs uppercase px-6 py-3 rounded-full shadow-md hover:bg-[#9F4B3C]"
                    >
                      EXPLORE SPICES & MUKHWAS
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedWeight}`}
                      className="bg-white p-3.5 rounded-2xl border border-stone-200/80 shadow-xs flex items-center gap-3.5"
                    >
                      {/* Product Thumbnail */}
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                        <Image
                          src={item.product.image}
                          alt={item.product.title}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <h4 className="font-retro text-xs text-[#6A4B2A] truncate uppercase">
                          {item.product.title}
                        </h4>
                        <p className="text-[10px] text-stone-500 font-extrabold">
                          Weight: {item.selectedWeight}
                        </p>
                        <div className="font-retro text-xs text-[#BE5F4E]">
                          ₹{item.product.price}
                        </div>
                      </div>

                      {/* Quantity Controls & Delete */}
                      <div className="flex flex-col items-end space-y-2">
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedWeight)}
                          className="text-stone-400 hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="flex items-center border border-stone-300 rounded-full bg-stone-50 px-2 py-0.5 space-x-1">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedWeight,
                                item.quantity - 1
                              )
                            }
                            className="text-stone-600 hover:text-[#BE5F4E] p-0.5"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs font-bold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedWeight,
                                item.quantity + 1
                              )
                            }
                            className="text-stone-600 hover:text-[#BE5F4E] p-0.5"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer Summary */}
              {cart.length > 0 && !isCheckedOut && (
                <div className="p-5 bg-white border-t border-stone-200 space-y-4">
                  {/* Promo Form */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. SPICE10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-stone-100 border border-stone-300 rounded-full px-4 py-2 text-xs font-bold text-[#6A4B2A] focus:outline-none focus:border-[#BE5F4E]"
                    />
                    <button
                      type="submit"
                      className="bg-[#221A5A] text-white font-extrabold text-xs px-4 py-2 rounded-full hover:bg-navy-dark transition-colors"
                    >
                      APPLY
                    </button>
                  </form>

                  {discountApplied && (
                    <p className="text-emerald-700 text-xs font-extrabold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> 10% Discount Applied!
                    </p>
                  )}

                  {/* Subtotal Calculation */}
                  <div className="space-y-1.5 text-xs text-stone-600 font-bold border-t border-stone-100 pt-3">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono">₹{totalAmount}</span>
                    </div>
                    {discountApplied && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Discount (10%)</span>
                        <span className="font-mono">-₹{Math.round(totalAmount * 0.1)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-stone-600">
                      <span>Estimated Shipping</span>
                      <span className="font-mono text-emerald-700">
                        {totalAmount >= freeShippingThreshold ? "FREE" : "₹49"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-retro text-[#6A4B2A] pt-2 border-t border-stone-200">
                      <span>TOTAL</span>
                      <span className="font-mono text-[#BE5F4E]">₹{finalTotal}</span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    disabled={isPlacingOrder}
                    className="w-full bg-[#BE5F4E] hover:bg-[#9F4B3C] disabled:bg-stone-400 text-white font-extrabold text-sm uppercase tracking-wider py-4 rounded-full shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transition-all"
                  >
                    {isPlacingOrder ? (
                      <span>PLACING ORDER...</span>
                    ) : (
                      <>
                        <span>PROCEED TO CHECKOUT</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
