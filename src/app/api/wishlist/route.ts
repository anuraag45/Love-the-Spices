import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seedData";
import { WishlistInputSchema, WishlistSyncInputSchema } from "@/lib/validations";
import { verifySameOrigin, csrfErrorResponse, rateLimitErrorResponse } from "@/lib/security";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function GET() {
  try {
    await ensureDatabaseSeeded();
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ wishlist: [] });
    }

    const items = await db.wishlistItem.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      wishlist: items.map((i) => i.productId),
    });
  } catch (error) {
    console.error("GET wishlist error:", error);
    return NextResponse.json({ error: "Failed to fetch wishlist" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!(await verifySameOrigin())) {
      return csrfErrorResponse();
    }

    await ensureDatabaseSeeded();
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required to sync wishlist" },
        { status: 401 }
      );
    }

    const clientIp = await getClientIp();
    const rateLimit = await checkRateLimit("wishlist_post", `${user.id}:${clientIp}`, {
      limit: 60,
      windowSeconds: 60, // max 60 per minute
    });

    if (!rateLimit.success) {
      return rateLimitErrorResponse(rateLimit.reset);
    }

    const rawBody = await req.json().catch(() => null);
    const parseResult = WishlistInputSchema.safeParse(rawBody);

    if (!parseResult.success) {
      return NextResponse.json({ error: "Invalid product ID format" }, { status: 400 });
    }

    const { productId } = parseResult.data;

    // Verify product exists in catalog
    const productExists = await db.product.findUnique({
      select: { id: true },
      where: { id: productId },
    });

    if (!productExists) {
      return NextResponse.json({ error: "Product not found in catalog" }, { status: 404 });
    }

    const item = await db.wishlistItem.upsert({
      where: {
        userId_productId: {
          userId: user.id,
          productId,
        },
      },
      update: {},
      create: {
        userId: user.id,
        productId,
      },
    });

    return NextResponse.json({
      success: true,
      item,
    });
  } catch (error) {
    console.error("POST wishlist error:", error);
    return NextResponse.json({ error: "Failed to update wishlist" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    if (!(await verifySameOrigin())) {
      return csrfErrorResponse();
    }

    await ensureDatabaseSeeded();
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const rawProductId = searchParams.get("productId");

    const parseResult = WishlistInputSchema.safeParse({ productId: rawProductId });
    if (!parseResult.success) {
      return NextResponse.json({ error: "Invalid product ID" }, { status: 400 });
    }

    const { productId } = parseResult.data;

    await db.wishlistItem.deleteMany({
      where: {
        userId: user.id,
        productId,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Removed from wishlist",
    });
  } catch (error) {
    console.error("DELETE wishlist error:", error);
    return NextResponse.json({ error: "Failed to remove from wishlist" }, { status: 500 });
  }
}

// Bulk sync guest items into account on login
export async function PUT(req: Request) {
  try {
    if (!(await verifySameOrigin())) {
      return csrfErrorResponse();
    }

    await ensureDatabaseSeeded();
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const rawBody = await req.json().catch(() => null);
    const parseResult = WishlistSyncInputSchema.safeParse(rawBody);

    if (!parseResult.success) {
      return NextResponse.json({ error: "Invalid sync payload format" }, { status: 400 });
    }

    const { productIds } = parseResult.data;

    for (const productId of productIds) {
      // Check product exists before inserting
      const exists = await db.product.findUnique({
        select: { id: true },
        where: { id: productId },
      });
      if (exists) {
        await db.wishlistItem.upsert({
          where: {
            userId_productId: {
              userId: user.id,
              productId,
            },
          },
          update: {},
          create: {
            userId: user.id,
            productId,
          },
        });
      }
    }

    const items = await db.wishlistItem.findMany({
      where: { userId: user.id },
    });

    return NextResponse.json({
      success: true,
      wishlist: items.map((i) => i.productId),
    });
  } catch (error) {
    console.error("PUT wishlist sync error:", error);
    return NextResponse.json({ error: "Failed to sync wishlist" }, { status: 500 });
  }
}
