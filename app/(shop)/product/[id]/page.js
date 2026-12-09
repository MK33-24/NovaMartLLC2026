import { notFound } from "next/navigation";
import { db, toProduct, getCategories } from "@/lib/db";
import { PUBLIC_URL, SHOP_NAME } from "@/lib/config";
import ProductDetail from "@/components/ProductDetail";

export const dynamic = "force-dynamic";

async function loadProduct(params) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return null;
  const row = await db.product.findFirst({ where: { id, active: true } });
  if (!row) return null;
  const cats = await getCategories();
  const noColor = new Set(cats.filter((c) => !c.usesColor).map((c) => c.name));
  return toProduct(row, noColor);
}

const summary = (p) => (p.desc || `${p.name} - ${p.category} from ${SHOP_NAME}.`).replace(/\s+/g, " ").slice(0, 160);

export async function generateMetadata({ params }) {
  const p = await loadProduct(params);
  if (!p) return { title: "Product not found", robots: { index: false, follow: false } };
  const url = `/product/${p.id}`;
  const desc = summary(p);
  const images = p.images.length ? p.images : p.image ? [p.image] : [];
  return {
    title: p.name,
    description: desc,
    alternates: { canonical: url },
    openGraph: { type: "website", title: p.name, description: desc, url, images },
    twitter: { card: "summary_large_image", title: p.name, description: desc, images },
  };
}

export default async function ProductPage({ params }) {
  const p = await loadProduct(params);
  if (!p) notFound();
  const url = `${PUBLIC_URL}/product/${p.id}`;
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: summary(p),
    image: p.images.length ? p.images : p.image ? [p.image] : undefined,
    category: p.category,
    sku: p.code || String(p.id),
    brand: { "@type": "Brand", name: SHOP_NAME },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "USD",
      price: p.price,
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: SHOP_NAME },
    },
    ...(p.reviews > 0 ? { aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews } } : {}),
  };
  const crumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: PUBLIC_URL },
      { "@type": "ListItem", position: 2, name: p.category, item: `${PUBLIC_URL}/#shop` },
      { "@type": "ListItem", position: 3, name: p.name, item: url },
    ],
  };
  const safe = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safe(productLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safe(crumbLd) }} />
      <ProductDetail p={p} />
    </>
  );
}
