import { orderingEnabled } from "@/lib/ordering";
import { catalogTitle } from "@/lib/catalog";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seedData";
import { CreateOrderInputSchema } from "@/lib/validations";
import { verifySameOrigin, csrfErrorResponse, rateLimitErrorResponse } from "@/lib/security";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const VALID_PROMO_CODES: Record<string, number> = {
  RAMNIK10: 0.1, // 10% off
  JOY10: 0.1,
  SPICE10: 0.1,
};

export async function GET() {
  try {
    await ensureDatabaseSeeded();
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ orders: [] });
    }

    const orders = await db.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      orders: orders.map((o) => {
        let items = [];
        try {
          items = JSON.parse(o.itemsJson || "[]").map((item: {
            product: { id: string; title: string; image: string; price: number; category: string };
            quantity: number; selectedWeight: string; unitPrice: number; itemTotal: number;
          }) => {
            const { id, title, image, price, category } = item.product;
            return {
              product: { id, title: catalogTitle(id, title), image, price, category },
              quantity: item.quantity,
              selectedWeight: item.selectedWeight,
              unitPrice: item.unitPrice,
              itemTotal: item.itemTotal,
            };
          });
        } catch {
          items = [];
        }
        return {
          ...o,
          itemsJson: undefined,
          items,
        };
      }),
    });
  } catch (error) {
    console.error("GET orders error:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!orderingEnabled()) {
    return NextResponse.json({ error: "Ordering is unavailable." }, { status: 503 });
  }

  try {
    if (!(await verifySameOrigin())) {
      return csrfErrorResponse();
    }

    const clientIp = await getClientIp();
    const rateLimit = await checkRateLimit("order_create", clientIp, {
      limit: 10,
      windowSeconds: 3600, // max 10 orders per hour per IP
    });

    if (!rateLimit.success) {
      return rateLimitErrorResponse(rateLimit.reset);
    }

    await ensureDatabaseSeeded();
    const user = await getCurrentUser();
    const rawBody = await req.json().catch(() => null);

    const parseResult = CreateOrderInputSchema.safeParse(rawBody);
    if (!parseResult.success) {
      const errorMsg = parseResult.error.issues[0]?.message || "Invalid order submission payload";
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const {
      items,
      shippingName,
      shippingEmail,
      shippingPhone,
      shippingAddress,
      shippingCity,
      shippingPincode,
      paymentMethod,
      promoCode,
    } = parseResult.data;

    // Fetch all requested products from DB to verify price & authenticity
    const productIds = items.map((i) => i.product.id);
    const dbProducts = await db.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, title: true, price: true, image: true, category: true },
    });

    const productMap = new Map(dbProducts.map((p) => [p.id, p]));

    // Server-Side Price & Quantity Recalculation (Prevents client-side price tampering)
    let calculatedSubtotal = 0;
    const verifiedOrderItems = [];

    for (const item of items) {
      const dbProduct = productMap.get(item.product.id);
      if (!dbProduct) {
        return NextResponse.json(
          { error: `Product '${item.product.title}' is no longer available in the catalog.` },
          { status: 400 }
        );
      }

      const itemTotal = dbProduct.price * item.quantity;
      calculatedSubtotal += itemTotal;

      verifiedOrderItems.push({
        product: {
          id: dbProduct.id,
          title: catalogTitle(dbProduct.id, dbProduct.title),
          price: dbProduct.price,
          image: dbProduct.image,
          category: dbProduct.category,
        },
        quantity: item.quantity,
        selectedWeight: item.selectedWeight,
        unitPrice: dbProduct.price,
        itemTotal,
      });
    }

    // Server-Side Promo Code Validation
    let discountAmount = 0;
    let appliedPromo: string | null = null;

    if (promoCode) {
      const normalizedPromo = promoCode.trim().toUpperCase();
      const discountPercentage = VALID_PROMO_CODES[normalizedPromo];

      if (discountPercentage) {
        discountAmount = Math.round(calculatedSubtotal * discountPercentage);
        appliedPromo = normalizedPromo;
      }
    }

    const discountedSubtotal = Math.max(0, calculatedSubtotal - discountAmount);
    const shippingFee = discountedSubtotal >= 499 ? 0 : 49;
    const serverVerifiedTotal = discountedSubtotal + shippingFee;

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `RAM-${Date.now().toString().slice(-6)}-${randomSuffix}`;

    const order = await db.order.create({
      data: {
        userId: user?.id || null,
        orderNumber,
        totalAmount: serverVerifiedTotal,
        status: "CONFIRMED",
        shippingName,
        shippingEmail,
        shippingPhone,
        shippingAddress,
        shippingCity,
        shippingPincode,
        paymentMethod,
        itemsJson: JSON.stringify(verifiedOrderItems),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Order placed successfully! 📦",
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        totalAmount: order.totalAmount,
        subtotal: calculatedSubtotal,
        discount: discountAmount,
        shippingFee,
        promoApplied: appliedPromo,
        status: order.status,
        shippingName: order.shippingName,
        shippingCity: order.shippingCity,
        shippingPincode: order.shippingPincode,
        paymentMethod: order.paymentMethod,
        createdAt: order.createdAt,
        items: verifiedOrderItems,
      },
    });
  } catch (error) {
    console.error("POST order error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while placing the order." },
      { status: 500 }
    );
  }
}
