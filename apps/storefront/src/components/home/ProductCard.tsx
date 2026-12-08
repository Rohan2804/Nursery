"use client";

import { defaultSize, isInStock, type Product } from "@vanam/catalog";
import { Check, Heart, PawPrint, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { Stars } from "@/components/shop/Stars";
import { cn, formatINR, img } from "@/lib/utils";

const lightLabel = { low: "Low light", medium: "Indirect light", bright: "Bright light", sun: "Full sun" } as const;
const careLabel = { 1: "Easy care", 2: "Moderate care", 3: "Expert care" } as const;

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const { add, wishlist, toggleWish } = useCart();
  const [added, setAdded] = useState(false);
  const wished = wishlist.includes(product.id);
  const available = isInStock(product);
  const quick = product.variants.find((v) => v.size === defaultSize(product));
  const price = quick?.price ?? product.price;
  const compareAt = quick?.compareAt;
  const off = compareAt ? Math.round(((compareAt - price) / compareAt) * 100) : 0;
  const lowStock = available && product.variants.every((v) => !v.active || v.stock <= v.lowStockThreshold);

  const onAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-300 hover:shadow-lift">
      <div className="relative aspect-square overflow-hidden bg-leaf-50">
        <Link href={`/plants/${product.id}`} aria-label={`View ${product.name}`} className="absolute inset-0 z-[1]" />
        <Image
          src={img(product.image)}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 240px, 50vw"
          style={{ objectPosition: product.imageFocal }}
          className={cn("object-cover transition-transform duration-500 group-hover:scale-105", !available && "opacity-60 grayscale-[40%]")}
        />
        <div className="pointer-events-none absolute left-2.5 right-14 top-2.5 z-[2] flex flex-col items-start gap-1.5">
          {!available ? (
            <Badge className="bg-ink text-white">Sold out</Badge>
          ) : off > 0 ? (
            <Badge className="bg-sale text-white">{off}% off</Badge>
          ) : product.badge ? (
            <Badge className="bg-white text-leaf-800">{product.badge}</Badge>
          ) : null}
          {lowStock && <Badge className="bg-sun text-ink">Few left</Badge>}
        </div>
        <button
          onClick={() => toggleWish(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wished}
          className="absolute right-2.5 top-2.5 z-[2] grid size-9 place-items-center rounded-full bg-white/95 text-ink shadow-card transition-transform hover:scale-110"
        >
          <Heart className={cn("size-[18px] transition-colors", wished && "fill-sale text-sale")} />
        </button>
        {product.petSafe && (
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-[2] inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[0.68rem] font-semibold text-leaf-800">
            <PawPrint className="size-3" /> Pet safe
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <h3 className="line-clamp-2 min-h-[2.5em] font-sans text-[0.95rem] font-semibold leading-snug text-ink">
          <Link href={`/plants/${product.id}`} className="hover:text-leaf-700">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 truncate text-xs text-muted">
          {[product.light[0] && lightLabel[product.light[0]], careLabel[product.care]].filter(Boolean).join(" · ")}
        </p>
        <div className="mt-2 h-5">
          <Stars rating={product.rating} count={product.reviews} />
        </div>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-lg font-bold text-ink">{formatINR(price)}</span>
          {compareAt && <span className="text-sm text-muted line-through">{formatINR(compareAt)}</span>}
        </p>
        <div className="mt-auto pt-3">
          <button
            onClick={onAdd}
            disabled={!available}
            className={cn(
              "flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-bold transition-colors",
              !available ? "cursor-not-allowed bg-line text-muted" : added ? "bg-leaf-600 text-white" : "bg-leaf-700 text-white hover:bg-leaf-800",
            )}
          >
            {!available ? (
              "Sold out"
            ) : added ? (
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

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("max-w-full truncate rounded-md px-2 py-1 text-[0.68rem] font-bold uppercase tracking-wide shadow-sm", className)}>{children}</span>;
}
