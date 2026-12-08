"use client";

import { isSupply, productHref, supplies, supplyCategories, supplyCategory } from "@/lib/supplies";
import { Illustration } from "@/components/site/Illustration";
import { ProductThumb } from "@/components/shop/ProductThumb";
import { BookOpen, FolderOpen, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { guides } from "@/lib/guides";
import { cn, formatINR, img } from "@/lib/utils";

const POPULAR = ["Monstera", "Snake plant", "Pet friendly", "Low light", "Orchid", "Bonsai"];

const matches = (text: string, q: string) => q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => text.toLowerCase().includes(w));

/** Inline search with instant suggestions — "/" focuses it from anywhere. */
export function HeaderSearch() {
  const { products, collections } = useCatalog();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName) && input.current?.offsetParent) {
        e.preventDefault();
        input.current.focus();
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const results = useMemo(() => {
    const query = q.trim();
    if (!query) return null;
    return {
      plants: [...products, ...supplies].filter((p) => matches(`${p.name} ${p.botanical} ${p.badge ?? ""} ${isSupply(p) ? supplyCategory(p.category)?.label : ""}`, query)).slice(0, 5),
      stores: supplyCategories.filter((c) => matches(`${c.label} ${c.short} ${c.blurb}`, query)).slice(0, 3),
      collections: collections.filter((c) => matches(`${c.title} ${c.short}`, query)).slice(0, 3),
      guides: guides.filter((g) => matches(g.title, query)).slice(0, 2),
    };
  }, [q, products, collections]);

  const submit = (term = q) => {
    if (!term.trim()) return;
    setOpen(false);
    router.push(`/plants?q=${encodeURIComponent(term.trim())}`);
  };

  const empty = results && !results.plants.length && !results.stores.length && !results.collections.length && !results.guides.length;

  return (
    <div ref={box} className="relative">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="flex h-11 items-center gap-2 rounded-xl border border-line bg-leaf-50 pl-4 pr-1.5 transition-colors focus-within:border-leaf-600 focus-within:bg-white"
      >
        <Search className="size-[18px] shrink-0 text-muted" />
        <label htmlFor={id} className="sr-only">
          Search plants, collections and care guides
        </label>
        <input
          ref={input}
          id={id}
          type="search"
          autoComplete="off"
          value={q}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          placeholder="Search for plants, collections, care tips…"
          className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button type="button" aria-label="Clear search" onClick={() => setQ("")} className="grid size-7 place-items-center rounded-md text-muted hover:text-ink">
            <X className="size-4" />
          </button>
        )}
        <button type="submit" className="hidden h-8 rounded-lg bg-leaf-700 px-4 text-xs font-bold text-white hover:bg-leaf-800 sm:block">
          Search
        </button>
      </form>

      {open && (
        <div className="absolute inset-x-0 top-[calc(100%+6px)] z-[60] max-h-[70svh] overflow-y-auto rounded-2xl border border-line bg-white p-4 shadow-lift">
          {!results && (
            <>
              <p className="eyebrow text-muted">Popular searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR.map((p) => (
                  <button key={p} onClick={() => submit(p)} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-leaf-600 hover:text-leaf-700">
                    {p}
                  </button>
                ))}
              </div>
            </>
          )}
          {empty && (
            <p className="py-4 text-sm text-muted">
              No matches for &ldquo;{q}&rdquo;. Try a plant name, a room, or the{" "}
              <Link href="/#finder" className="font-semibold text-leaf-700 underline">
                plant finder quiz
              </Link>
              .
            </p>
          )}
          {results && !empty && (
            <div className="space-y-4">
              {results.plants.length > 0 && (
                <ul>
                  {results.plants.map((p) => (
                    <li key={p.id}>
                      <Link href={productHref(p)} className="flex items-center gap-3 rounded-xl p-2 hover:bg-leaf-50">
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-leaf-50">
                          <ProductThumb image={p.image} alt="" sizes="48px" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{p.name}</span>
                          <span className={cn("block truncate text-xs text-muted", !isSupply(p) && "italic")}>{p.botanical}</span>
                        </span>
                        <span className="text-sm font-bold">{formatINR(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {(results.stores.length > 0 || results.collections.length > 0 || results.guides.length > 0) && (
                <ul className="space-y-1 border-t border-line pt-3">
                  {results.stores.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/shop/${c.slug}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-leaf-50">
                        <Illustration name={c.art} className="size-5" /> {c.label}
                      </Link>
                    </li>
                  ))}
                  {results.collections.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/collections/${c.slug}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-leaf-50">
                        <FolderOpen className="size-4 text-leaf-700" /> {c.title}
                      </Link>
                    </li>
                  ))}
                  {results.guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/care-guides/${g.slug}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-leaf-50">
                        <BookOpen className="size-4 text-leaf-700" /> {g.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <button onClick={() => submit()} className="text-sm font-bold text-leaf-700 hover:underline">
                See all results for &ldquo;{q}&rdquo; →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
