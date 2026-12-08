import { Headphones, Leaf, RotateCcw, Truck } from "lucide-react";
import { site } from "@/lib/site";
import { formatINR } from "@/lib/utils";

const ITEMS = [
  { icon: Truck, title: "Free delivery", body: `On orders above ${formatINR(site.freeDeliveryAbove)}` },
  { icon: RotateCcw, title: "30-day guarantee", body: "Free replacement if it struggles" },
  { icon: Leaf, title: "Nursery fresh", body: "Lifted from our beds the day it ships" },
  { icon: Headphones, title: "Plant doctors", body: "WhatsApp help for life" },
];

export function TrustStrip() {
  return (
    <section className="container-x pt-8">
      <ul className="grid grid-cols-2 gap-3 rounded-2xl bg-leaf-50 p-4 md:grid-cols-4 md:p-5">
        {ITEMS.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-leaf-700 shadow-card">
              <Icon className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-ink">{title}</span>
              <span className="block text-xs text-muted">{body}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
