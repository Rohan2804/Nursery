"use client";

import type { Product } from "@vanam/catalog";
import Link from "next/link";
import { useState } from "react";
import { Carousel, Slide } from "@/components/shop/Carousel";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";

type Tab = { id: string; label: string; products: Product[] };

/** Section title + optional tabs + a carousel of product cards. */
export function ProductRail({ id, title, subtitle, tabs, viewAll }: { id?: string; title: string; subtitle?: string; tabs: Tab[]; viewAll?: string }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  if (!current) return null;
  return (
    <section id={id} className="container-x pt-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        </div>
        {viewAll && (
          <Link href={viewAll} className="text-sm font-bold text-leaf-700 hover:underline">
            View all →
          </Link>
        )}
      </div>
      {tabs.length > 1 && (
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={t.id === current.id}
              onClick={() => setActive(t.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                t.id === current.id ? "border-leaf-700 bg-leaf-700 text-white" : "border-line text-ink hover:border-leaf-600",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
      <Carousel label={title} className="mt-5">
        {current.products.map((p, i) => (
          <Slide key={p.id}>
            <ProductCard product={p} priority={i < 2} />
          </Slide>
        ))}
      </Carousel>
    </section>
  );
}
