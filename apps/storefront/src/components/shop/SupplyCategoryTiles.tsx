import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Illustration } from "@/components/site/Illustration";
import { fromPrice, suppliesIn, supplyCategories, type SupplyCategoryId } from "@/lib/supplies";
import { cn, formatINR } from "@/lib/utils";

/** Illustrated tiles for every garden-store category. */
export function SupplyCategoryTiles({ active, compact }: { active?: SupplyCategoryId; compact?: boolean }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-4", compact && "lg:grid-cols-8")}>
      {supplyCategories.map((c) => (
        <li key={c.slug}>
          <Link
            href={`/shop/${c.slug}`}
            aria-current={active === c.slug ? "page" : undefined}
            className={cn(
              "group flex h-full flex-col rounded-2xl border bg-white p-3 transition-all hover:-translate-y-0.5 hover:shadow-lift",
              active === c.slug ? "border-leaf-700 ring-1 ring-leaf-700" : "border-line",
              compact ? "items-center text-center" : "",
            )}
          >
            <span className={cn("grid place-items-center rounded-xl", compact ? "aspect-square w-full" : "aspect-[4/3] w-full")} style={{ background: c.tint }}>
              <Illustration name={c.art} className={cn("transition-transform duration-500 group-hover:scale-110", compact ? "aspect-square w-[80%]" : "aspect-square w-[58%]")} />
            </span>
            <span className="mt-3 block text-sm font-semibold leading-tight text-ink group-hover:text-leaf-700">{compact ? c.short : c.label}</span>
            {!compact && (
              <span className="mt-1 flex items-center justify-between gap-2 text-xs text-muted">
                <span>
                  {suppliesIn(c.slug).length} items · from {formatINR(fromPrice(c.slug))}
                </span>
                <ArrowRight className="size-3.5 shrink-0 text-leaf-700 transition-transform group-hover:translate-x-0.5" />
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
