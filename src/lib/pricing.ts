const promoCodes = new Set(["RAMNIK10", "JOY10", "SPICE10"]);

export function priceCart(subtotal: number, promoCode?: string | null) {
  const code = promoCode?.trim().toUpperCase() ?? "";
  const promoApplied = promoCodes.has(code) ? code : null;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const discounted = subtotal - discount;
  const shippingFee = discounted >= 499 ? 0 : 49;
  return { subtotal, discount, promoApplied, shippingFee, totalAmount: discounted + shippingFee };
}
