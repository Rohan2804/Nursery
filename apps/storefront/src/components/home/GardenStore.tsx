import Link from "next/link";
import { SupplyCategoryTiles } from "@/components/shop/SupplyCategoryTiles";
import { Illustration } from "@/components/site/Illustration";

/** Homepage: everything beyond plants — pots, soil, feed, seeds, tools and more. */
export function GardenStore() {
  return (
    <section className="container-x pt-14" aria-labelledby="garden-store">
      <div className="grid gap-6 rounded-3xl bg-leaf-50 p-5 sm:p-7 lg:grid-cols-[300px_1fr] lg:gap-8 lg:p-8">
        <div className="flex flex-col">
          <p className="eyebrow text-leaf-700">The garden store</p>
          <h2 id="garden-store" className="section-title mt-2">
            Everything else your plants need
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Pots, our own potting mixes, organic feeds, seeds and tools — the same supplies our gardeners use at the nursery.
          </p>
          <div className="mt-5 hidden flex-1 items-end lg:flex">
            <Illustration name="beginners" className="size-28 opacity-90" />
          </div>
          <Link href="/shop" className="btn-primary mt-5 self-start">
            Visit the garden store
          </Link>
        </div>
        <SupplyCategoryTiles />
      </div>
    </section>
  );
}
