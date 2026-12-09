import { db } from "@/lib/db";
import { PUBLIC_URL } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const products = await db.product.findMany({ where: { active: true }, select: { id: true, createdAt: true } });
  const now = new Date();
  return [
    { url: PUBLIC_URL, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${PUBLIC_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${PUBLIC_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...products.map((p) => ({
      url: `${PUBLIC_URL}/product/${p.id}`,
      lastModified: p.createdAt,
      changeFrequency: "weekly",
      priority: 0.8,
    })),
  ];
}
