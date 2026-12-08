import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SupplyCard } from "@/components/shop/SupplyCard";
import { SupplyCategoryTiles } from "@/components/shop/SupplyCategoryTiles";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Illustration } from "@/components/site/Illustration";
import { absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { suppliesIn, supplyCategories, supplyCategory, supplyHref } from "@/lib/supplies";

type Params = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return supplyCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = supplyCategory((await params).category);
  if (!c) return {};
  return pageMetadata({ title: `${c.label} — Buy Online in India`, description: c.intro, path: `/shop/${c.slug}` });
}

export default async function SupplyCategoryPage({ params }: Params) {
  const c = supplyCategory((await params).category);
  if (!c) notFound();
  const items = suppliesIn(c.slug);
  const crumbs = [
    { name: "Garden store", path: "/shop" },
    { name: c.label, path: `/shop/${c.slug}` },
  ];

  return (
    <main>
      <header className="bg-leaf-50">
        <div className="container-x grid items-center gap-6 py-6 md:grid-cols-[1fr_260px] lg:py-8">
          <div>
            <Breadcrumbs light items={crumbs} />
            <h1 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] leading-tight">{c.label}</h1>
            <p className="mt-3 max-w-2xl text-muted">{c.intro}</p>
            <p className="mt-4 text-sm font-semibold text-leaf-700">{items.length} items · Delivered across India</p>
          </div>
          <div className="hidden aspect-[4/3] place-items-center rounded-2xl md:grid" style={{ background: c.tint }}>
            <Illustration name={c.art} className="size-40" />
          </div>
        </div>
      </header>

      <div className="container-x pt-6">
        <SupplyCategoryTiles active={c.slug} compact />
      </div>

      <section className="container-x pt-10" aria-label={c.label}>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {items.map((s) => (
            <li key={s.id}>
              <SupplyCard item={s} />
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, ...crumbs]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: c.label,
            url: absoluteUrl(`/shop/${c.slug}`),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: items.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(supplyHref(s)), name: s.name })),
            },
          },
        ]}
      />
    </main>
  );
}
