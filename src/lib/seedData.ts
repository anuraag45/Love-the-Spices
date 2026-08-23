import { db } from "./db";
import { hashPassword } from "./auth";
import { BEST_SELLERS, FEATURED_COMBOS } from "@/data/mockData";

export async function ensureDatabaseSeeded() {
  try {
    // 1. Demo User Seeding: Strictly DEV-ONLY, never run in production!
    if (process.env.NODE_ENV !== "production" && process.env.ALLOW_DEMO_SEED === "true") {
      const userCount = await db.user.count();
      if (userCount === 0) {
        const demoPasswordHash = await hashPassword("spices1985");
        await db.user.create({
          data: {
            name: "Ramniklal Gourmet Fan",
            email: "demo@ramniklal.com",
            passwordHash: demoPasswordHash,
            phone: "+91 98765 43210",
            role: "customer",
          },
        });
        console.log("[Dev Seed] Demo user created: demo@ramniklal.com");
      }
    }

    // 2. Product Catalog Seeding (Catalog items only)
    const productCount = await db.product.count();
    if (productCount === 0) {
      const allProducts = [...FEATURED_COMBOS, ...BEST_SELLERS];
      const uniqueProducts = Array.from(new Map(allProducts.map((p) => [p.id, p])).values());

      for (const p of uniqueProducts) {
        await db.product.upsert({
          where: { id: p.id },
          update: {},
          create: {
            id: p.id,
            title: p.title,
            subtitle: p.subtitle || "",
            price: p.price,
            originalPrice: p.originalPrice,
            discountBadge: p.discountBadge || "",
            rating: p.rating,
            reviewCount: p.reviewCount,
            image: p.image,
            category: p.category,
            isBestseller: !!p.isBestseller,
            description: p.description || "",
            ingredients: p.ingredients ? p.ingredients.join(", ") : "",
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
