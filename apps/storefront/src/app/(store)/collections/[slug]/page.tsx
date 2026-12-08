import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { CollectionPills } from "@/components/shop/CollectionPills";
import { ShopGrid } from "@/components/shop/ShopGrid";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { productsInCollection } from "@vanam/catalog";
import { getCatalog } from "@/lib/catalog-source";
import { itemListLd, pageMetadata, shareImage } from "@/lib/seo";
import { img } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { collections } = await getCatalog();
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const slug = (await params).slug;
  const c = (await getCatalog()).collections.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMetadata({
    title: c.seoTitle || `${c.title} — Buy Online in India`,
    description: c.seoDescription || c.description,
    path: `/collections/${c.slug}`,
    image: shareImage(img(c.image)),
  });
}

export default async function CollectionPage({ params }: Params) {
  const slug = (await params).slug;
  const { products, collections } = await getCatalog();
  const c = collections.find((x) => x.slug === slug);
  if (!c) notFound();
  const items = productsInCollection(products, c);
  const countIn = (x: typeof c) => productsInCollection(products, x).length;
  const siblings = collections.filter((x) => x.group === c.group && x.slug !== c.slug);

  return (
    <main>
      <header className="bg-leaf-50">
        <div className="container-x grid items-center gap-6 py-6 md:grid-cols-[1fr_320px] lg:py-8">
          <div>
            <Breadcrumbs light items={[{ name: "Collections", path: "/collections" }, { name: c.title, path: `/collections/${c.slug}` }]} />
            <h1 className="mt-4 text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight">{c.title}</h1>
            <p className="mt-3 max-w-2xl text-muted">{c.intro}</p>
            <p className="mt-4 text-sm font-semibold text-leaf-700">
              {items.length} plants · {c.group === "Room" ? "Shop by room" : c.group === "Light" ? "Shop by light" : "Collection"}
            </p>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl md:block">
            <Image src={img(c.image)} alt="" fill priority sizes="320px" className="object-cover" />
          </div>
        </div>
      </header>

      <div className="container-x pt-6">
        <CollectionPills active={c.slug} />
      </div>
      <Suspense>
        <ShopGrid products={items} />
      </Suspense>

      {siblings.length > 0 && (
        <section className="container-x border-t border-line pt-12">
          <h2 className="section-title">You might also like</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {siblings.slice(0, 4).map((s) => (
              <Link key={s.slug} href={`/collections/${s.slug}`} className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={img(s.image)} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="font-display text-base font-semibold">{s.title}</p>
                  <p className="text-xs text-white/85">{countIn(s)} plants →</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      <JsonLd data={itemListLd(c.title, `/collections/${c.slug}`, items)} />
    </main>
  );
}
