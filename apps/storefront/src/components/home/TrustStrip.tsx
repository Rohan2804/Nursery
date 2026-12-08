import { Illustration } from "@/components/site/Illustration";
import { site } from "@/lib/site";
import { formatINR } from "@/lib/utils";

const ITEMS = [
  { art: "truck" as const, title: "Free delivery", body: `On orders above ${formatINR(site.freeDeliveryAbove)}` },
  { art: "shield" as const, title: "30-day guarantee", body: "Free replacement if it struggles" },
  { art: "beginners" as const, title: "Nursery fresh", body: "Lifted from our beds the day it ships" },
  { art: "chat" as const, title: "Plant doctors", body: "WhatsApp help for life" },
];

export function TrustStrip() {
  return (
    <section className="container-x pt-8">
      <ul className="grid grid-cols-2 gap-3 rounded-2xl bg-leaf-50 p-4 md:grid-cols-4 md:p-5">
        {ITEMS.map(({ art, title, body }) => (
          <li key={title} className="flex items-center gap-3">
            <Illustration name={art} className="size-12 shrink-0" />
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
