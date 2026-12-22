import { db } from "./db";
import { CATALOG, FEATURED_COMBOS } from "@/data/mockData";

export async function ensureDatabaseSeeded() {
  try {
    const productCount = await db.product.count();
    if (productCount === 0) {
      const allProducts = [...FEATURED_COMBOS, ...CATALOG];
      const uniqueProducts = Array.from(new Map(allProducts.map((p) => [p.id, p])).values());

      for (const p of uniqueProducts) {
        await db.product.upsert({
          where: { id: p.id },
          update: {},
          select: { id: true },
          create: {
            id: p.id,
            title: p.title,
            subtitle: p.subtitle || "",
            price: p.price,
            // Required by the existing schema. No comparison price is advertised.
            originalPrice: p.price,
            image: p.image,
            category: p.category,
            weightOptions: p.weightOptions ? p.weightOptions.join(", ") : "",
          },
        });
      }
      console.log("[Catalog Seed] Default spice catalog initialized.");
    }
  } catch (error) {
    console.error("Database seed error:", error);
  }
}
