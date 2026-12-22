import { catalogTitle } from "@/lib/catalog";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ensureDatabaseSeeded } from "@/lib/seedData";

export async function GET(req: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const query = searchParams.get("q");

    const products = await db.product.findMany({
      select: {
        id: true, title: true, price: true, image: true,
        category: true, weightOptions: true, createdAt: true, updatedAt: true,
      },
    });

    let filtered = products.map(p => ({ ...p, title: catalogTitle(p.id, p.title) }));

    if (category && category !== "ALL") {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({
      count: filtered.length,
      products: filtered.map((p) => ({
        ...p,
        weightOptions: p.weightOptions ? p.weightOptions.split(", ") : ["250g", "500g"],
      })),
    });
  } catch (error) {
    console.error("Products API error:", error);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}
