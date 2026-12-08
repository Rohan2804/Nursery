"use client";

import { PreferenceIcon } from "@/components/site/PreferenceIcon";
import { productsInCollection } from "@vanam/catalog";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { preferences } from "@/lib/site";
import { img } from "@/lib/utils";

/** Preference-led shopping: pick the kind of plant parent you are. */
export function Preferences() {
  const { products, collections } = useCatalog();
  return (
    <section id="preferences" className="container-x scroll-mt-40 pt-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="section-title">Shop by preference</h2>
          <p className="mt-1 text-sm text-muted">Tell us what matters to you — we&rsquo;ve grouped plants to match.</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {preferences.map((p) => {
          const c = collections.find((x) => x.slug === p.slug);
          const count = c ? productsInCollection(products, c).length : 0;
          return (
            <Link key={p.slug} href={`/collections/${p.slug}`} className="group relative flex min-h-[150px] overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lift">
              <div className="relative z-[1] flex flex-1 flex-col p-4">
                <PreferenceIcon name={p.icon} className="size-12" />
                <span className="mt-auto block font-display text-base font-semibold text-ink">{p.label}</span>
                <span className="block text-xs text-muted">{p.note}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-leaf-700">
                  {count} plants <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
              {c && (
                <div className="relative hidden w-[42%] shrink-0 sm:block">
                  <Image src={img(c.image)} alt="" fill sizes="160px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
              )}
            </Link>
          );
        })}
        <Link
          href="#finder"
          className="col-span-2 flex flex-col justify-between gap-4 rounded-2xl bg-leaf-700 p-5 text-white transition-colors hover:bg-leaf-800 sm:col-span-3 lg:col-span-2"
        >
          <Sparkles className="size-7" />
          <div>
            <p className="font-display text-lg font-semibold">Not sure where to start?</p>
            <p className="mt-1 text-sm text-white/85">Answer 4 quick questions about your light, space, pets and experience — we&rsquo;ll recommend the perfect plants.</p>
            <span className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-leaf-800">
              Take the plant quiz <ArrowRight className="size-4" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
