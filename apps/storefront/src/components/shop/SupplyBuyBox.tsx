"use client";

import { Check, Minus, Plus, ShoppingBag, Truck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { Stars } from "@/components/shop/Stars";
import { site } from "@/lib/site";
import type { Supply } from "@/lib/supplies";
import { cn, formatINR } from "@/lib/utils";

export function SupplyBuyBox({ item }: { item: Supply }) {
  const { add } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const off = item.compareAt ? Math.round(((item.compareAt - item.price) / item.compareAt) * 100) : 0;

  const onAdd = () => {
    add(item, { qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div>
      {item.badge && <p className="eyebrow text-leaf-700">{item.badge}</p>}
      <h1 className="mt-2 text-[clamp(2rem,3.6vw,2.8rem)] leading-tight">{item.name}</h1>
      <p className="mt-1 text-sm text-muted">{item.unit}</p>
      <div className="mt-3">
        <Stars rating={item.rating} count={item.reviews} />
      </div>
      <p className="mt-5 flex flex-wrap items-baseline gap-3">
        <span className="text-3xl font-bold">{formatINR(item.price * qty)}</span>
        {item.compareAt && <span className="text-muted line-through">{formatINR(item.compareAt * qty)}</span>}
        {off > 0 && <span className="rounded-full bg-sale/10 px-2.5 py-0.5 text-xs font-bold text-sale">{off}% off</span>}
      </p>
      <p className="mt-1 text-xs text-muted">Inclusive of all taxes</p>

      <p className="mt-6 leading-relaxed text-ink/80">{item.blurb}</p>
      <ul className="mt-4 space-y-2 text-sm">
        {item.features.map((f) => (
          <li key={f} className="flex gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-leaf-700" /> {f}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <div className="flex h-12 items-center rounded-xl border border-line">
          <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center">
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center font-semibold" aria-live="polite">
            {qty}
          </span>
          <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid size-12 place-items-center">
            <Plus className="size-4" />
          </button>
        </div>
        <button onClick={onAdd} className={cn("btn-primary flex-1", added && "bg-leaf-600")}>
          {added ? <Check className="size-4" /> : <ShoppingBag className="size-4" />} {added ? "Added to cart" : "Add to cart"}
        </button>
        <button
          onClick={() => {
            add(item, { qty, openBag: false });
            router.push("/checkout");
          }}
          className="btn-outline flex-1"
        >
          Buy now
        </button>
      </div>

      <p className="mt-6 flex items-center gap-2 rounded-xl bg-leaf-50 px-4 py-3 text-sm">
        <Truck className="size-4 text-leaf-700" /> Free delivery on orders above {formatINR(site.freeDeliveryAbove)} · ships in 1–2 days
      </p>
    </div>
  );
}
