import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog-source";
import { guides } from "@/lib/guides";
import { supplies, supplyCategories, supplyHref } from "@/lib/supplies";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, collections } = await getCatalog();
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "daily"),
    page("/plants", 0.9, "daily"),
    page("/collections", 0.8, "weekly"),
    ...collections.map((c) => page(`/collections/${c.slug}`, 0.8, "weekly")),
    ...products.map((p) => ({ ...page(`/plants/${p.id}`, 0.8, "weekly"), images: p.images.map((i) => i.url) })),
    page("/shop", 0.8, "weekly"),
    ...supplyCategories.map((c) => page(`/shop/${c.slug}`, 0.7, "weekly")),
    ...supplies.map((s) => page(supplyHref(s), 0.6, "weekly")),
    page("/care-guides", 0.7, "weekly"),
    ...guides.map((g) => ({ ...page(`/care-guides/${g.slug}`, 0.6), lastModified: new Date(g.date) })),
    page("/rent-plants", 0.8, "weekly"),
    page("/garden-maintenance", 0.8, "weekly"),
    page("/landscaping", 0.7),
    page("/visit", 0.7),
    page("/about", 0.6),
    page("/contact", 0.5),
    page("/faq", 0.5),
    page("/track-order", 0.3),
    page("/shipping-returns", 0.3, "yearly"),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
