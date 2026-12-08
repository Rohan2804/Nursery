import Link from "next/link";
import { getCatalog } from "@/lib/catalog-source";
import { cn } from "@/lib/utils";

/** Horizontal strip of collection links — internal linking for shoppers and crawlers alike. */
export async function CollectionPills({ active }: { active?: string }) {
  const { collections } = await getCatalog();
  return (
    <nav aria-label="Collections" className="no-scrollbar -mx-[clamp(1rem,4vw,4rem)] mb-6 flex gap-2 overflow-x-auto px-[clamp(1rem,4vw,4rem)]">
      <Link
        href="/plants"
        className={cn(
          "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
          !active ? "border-leaf-700 bg-leaf-700 font-semibold text-white" : "border-line text-ink/75 hover:border-line",
        )}
      >
        All plants
      </Link>
      {collections.map((c) => (
        <Link
          key={c.slug}
          href={`/collections/${c.slug}`}
          aria-current={active === c.slug ? "page" : undefined}
          className={cn(
            "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
            active === c.slug ? "border-leaf-700 bg-leaf-700 font-semibold text-white" : "border-line text-ink/75 hover:border-line",
          )}
        >
          {c.short}
        </Link>
      ))}
    </nav>
  );
}
