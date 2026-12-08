import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { SupplyCard } from "@/components/shop/SupplyCard";
import { SupplyCategoryTiles } from "@/components/shop/SupplyCategoryTiles";
import { PageHeader } from "@/components/site/PageHeader";
import { absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { suppliesIn, supplyCategories } from "@/lib/supplies";

export const metadata = pageMetadata({
  title: "Garden Store — Pots, Soil, Fertilisers, Seeds & Garden Tools",
  description: "Shop planters, nursery-made potting mixes, organic fertilisers, seeds, garden tools, watering kits, organic pest control and garden decor. Delivered across India.",
  path: "/shop",
});

export default function GardenStorePage() {
  return (
    <main>
      <PageHeader
        eyebrow="The garden store"
        crumbs={[{ name: "Garden store", path: "/shop" }]}
        title={["Everything else", <span key="g" className="text-leaf-700">your garden needs.</span>]}
        intro="Pots and planters, our own potting mixes, organic feeds, seeds, tools and finishing touches — chosen and used by our gardeners every day."
      />
      <div className="container-x">
        <SupplyCategoryTiles />
      </div>
      {supplyCategories.map((c) => (
        <section key={c.slug} className="container-x pt-14" aria-labelledby={`sec-${c.slug}`}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id={`sec-${c.slug}`} className="section-title">
                {c.label}
              </h2>
              <p className="mt-1 text-sm text-muted">{c.blurb}</p>
            </div>
            <Link href={`/shop/${c.slug}`} className="shrink-0 text-sm font-bold text-leaf-700 hover:underline">
              View all →
            </Link>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {suppliesIn(c.slug)
              .slice(0, 4)
              .map((s) => (
                <li key={s.id}>
                  <SupplyCard item={s} />
                </li>
              ))}
          </ul>
        </section>
      ))}
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Garden store", path: "/shop" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Garden store",
            url: absoluteUrl("/shop"),
            hasPart: supplyCategories.map((c) => ({ "@type": "CollectionPage", name: c.label, url: absoluteUrl(`/shop/${c.slug}`) })),
          },
        ]}
      />
    </main>
  );
}
