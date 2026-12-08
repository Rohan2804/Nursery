"use client";

import Image from "next/image";
import Link from "next/link";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { img } from "@/lib/utils";

const ORDER = [
  "indoor-plants",
  "outdoor-plants",
  "easy-care-plants",
  "pet-friendly-plants",
  "low-light-plants",
  "air-purifying-plants",
  "plant-gifts",
  "balcony-plants",
  "office-desk-plants",
  "bedroom-plants",
];

/** Round category images — quick entry points like a marketplace homepage. */
export function CategoryCircles() {
  const { collections } = useCatalog();
  const list = ORDER.map((slug) => collections.find((c) => c.slug === slug)).filter((c) => c !== undefined);
  return (
    <section className="container-x pt-10" aria-labelledby="cats">
      <h2 id="cats" className="section-title">
        Shop by category
      </h2>
      <ul className="no-scrollbar -mx-1 mt-5 flex gap-4 overflow-x-auto px-1 pb-2 lg:grid lg:grid-cols-10 lg:overflow-visible">
        {list.map((c) => (
          <li key={c.slug} className="w-[84px] shrink-0 lg:w-auto">
            <Link href={`/collections/${c.slug}`} className="group flex flex-col items-center text-center">
              <span className="relative block aspect-square w-full overflow-hidden rounded-full border-2 border-transparent bg-leaf-50 ring-1 ring-line transition-all group-hover:border-leaf-600">
                <Image src={img(c.image)} alt="" fill sizes="120px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </span>
              <span className="mt-2 text-[0.8rem] font-semibold leading-tight text-ink group-hover:text-leaf-700">{c.short}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
