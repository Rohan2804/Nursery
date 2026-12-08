"use client";

import { productsInCollection } from "@vanam/catalog";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { ProductRail } from "./ProductRail";

export function BestsellerRail() {
  const { products } = useCatalog();
  const byRating = [...products].sort((a, b) => b.reviews - a.reviews);
  return (
    <ProductRail
      id="bestsellers"
      title="Bestselling plants"
      subtitle="Loved in thousands of Indian homes"
      viewAll="/plants?sort=rating"
      tabs={[
        { id: "best", label: "Bestsellers", products: products.filter((p) => p.featured).concat(byRating.filter((p) => !p.featured)).slice(0, 10) },
        { id: "budget", label: "Under ₹999", products: products.filter((p) => p.price < 1000).slice(0, 10) },
        { id: "pet", label: "Pet friendly", products: products.filter((p) => p.petSafe) },
        { id: "big", label: "Statement plants", products: products.filter((p) => p.size === "L" || p.price >= 1800) },
      ].filter((t) => t.products.length)}
    />
  );
}

export function CollectionRail({ slug, title, subtitle }: { slug: string; title: string; subtitle?: string }) {
  const { products, collections } = useCatalog();
  const c = collections.find((x) => x.slug === slug);
  if (!c) return null;
  return <ProductRail title={title} subtitle={subtitle} viewAll={`/collections/${slug}`} tabs={[{ id: slug, label: c.short, products: productsInCollection(products, c) }]} />;
}
