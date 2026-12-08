"use client";

import { Check, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { Illustration } from "@/components/site/Illustration";
import { Stars } from "@/components/shop/Stars";
import { artFromImage, supplyHref, type Supply } from "@/lib/supplies";
import { cn, formatINR } from "@/lib/utils";

/** Garden-store product card — same anatomy as the plant card, with an illustrated tile. */
export function SupplyCard({ item }: { item: Supply }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const off = item.compareAt ? Math.round(((item.compareAt - item.price) / item.compareAt) * 100) : 0;
  const art = artFromImage(item.image);
  const href = supplyHref(item);

  const onAdd = () => {
    add(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-lift">
      <Link href={href} aria-label={`View ${item.name}`} className="relative grid aspect-square place-items-center overflow-hidden" style={{ background: item.tint }}>
        {art && <Illustration name={art} className="aspect-square w-[58%] transition-transform duration-500 group-hover:scale-105" />}
        {(off > 0 || item.badge) && (
          <span className={cn("absolute left-2.5 top-2.5 rounded-md px-2 py-1 text-[0.68rem] font-bold uppercase tracking-wide shadow-sm", off > 0 ? "bg-sale text-white" : "bg-white text-leaf-800")}>
            {off > 0 ? `${off}% off` : item.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-3.5">
        <h3 className="line-clamp-2 min-h-[2.5em] font-sans text-[0.95rem] font-semibold leading-snug text-ink">
          <Link href={href} className="hover:text-leaf-700">
            {item.name}
          </Link>
        </h3>
        <p className="mt-1 truncate text-xs text-muted">{item.unit}</p>
        <div className="mt-2 h-5">
          <Stars rating={item.rating} count={item.reviews} />
        </div>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-lg font-bold text-ink">{formatINR(item.price)}</span>
          {item.compareAt && <span className="text-sm text-muted line-through">{formatINR(item.compareAt)}</span>}
        </p>
        <div className="mt-auto pt-3">
          <button
            onClick={onAdd}
            className={cn("flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-bold text-white transition-colors", added ? "bg-leaf-600" : "bg-leaf-700 hover:bg-leaf-800")}
          >
            {added ? (
              <>
                <Check className="size-4" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="size-4" /> Add to cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
