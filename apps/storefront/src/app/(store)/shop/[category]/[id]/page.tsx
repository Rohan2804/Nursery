import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SupplyBuyBox } from "@/components/shop/SupplyBuyBox";
import { SupplyCard } from "@/components/shop/SupplyCard";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Illustration } from "@/components/site/Illustration";
import { absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { artFromImage, supplies, suppliesIn, supplyCategory, supplyHref } from "@/lib/supplies";
import { formatINR } from "@/lib/utils";

type Params = { params: Promise<{ category: string; id: string }> };

export function generateStaticParams() {
  return supplies.map((s) => ({ category: s.category, id: s.id }));
}

const find = async ({ params }: Params) => {
  const { category, id } = await params;
  return supplies.find((s) => s.id === id && s.category === category);
};

export async function generateMetadata(props: Params): Promise<Metadata> {
  const s = await find(props);
  if (!s) return {};
  return pageMetadata({ title: `${s.name} (${s.unit}) — Buy Online`, description: `${s.blurb} ${formatINR(s.price)}. Delivered across India by ${site.name}.`, path: supplyHref(s) });
}

export default async function SupplyPage(props: Params) {
  const s = await find(props);
  if (!s) notFound();
  const c = supplyCategory(s.category)!;
  const art = artFromImage(s.image);
  const more = suppliesIn(s.category).filter((x) => x.id !== s.id);
  const crumbs = [
    { name: "Garden store", path: "/shop" },
    { name: c.label, path: `/shop/${c.slug}` },
    { name: s.name, path: supplyHref(s) },
  ];

  return (
    <main>
      <div className="container-x pt-6">
        <Breadcrumbs items={crumbs} />
      </div>
      <section className="container-x grid gap-8 pt-6 md:grid-cols-2 lg:gap-14">
        <div className="grid aspect-square place-items-center rounded-3xl md:sticky md:top-36" style={{ background: s.tint }}>
          {art && <Illustration name={art} className="aspect-square w-[60%]" />}
        </div>
        <SupplyBuyBox item={s} />
      </section>

      {more.length > 0 && (
        <section className="container-x pt-16" aria-labelledby="more">
          <h2 id="more" className="section-title">
            More {c.short.toLowerCase()}
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {more.slice(0, 4).map((x) => (
              <li key={x.id}>
                <SupplyCard item={x} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, ...crumbs]),
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: s.name,
            description: s.blurb,
            sku: s.variants[0]?.sku,
            brand: { "@type": "Brand", name: site.name },
            category: c.label,
            aggregateRating: { "@type": "AggregateRating", ratingValue: s.rating, reviewCount: s.reviews },
            offers: { "@type": "Offer", price: s.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: absoluteUrl(supplyHref(s)) },
          },
        ]}
      />
    </main>
  );
}
