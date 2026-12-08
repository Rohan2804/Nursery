"use client";

import { PreferenceIcon } from "@/components/site/PreferenceIcon";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Menu, ShoppingCart, Sparkles, Truck, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { nav, preferences, site, utilityNav } from "@/lib/site";
import { Illustration } from "@/components/site/Illustration";
import { supplyCategories } from "@/lib/supplies";
import { cn, formatINR, img } from "@/lib/utils";
import { HeaderSearch } from "./HeaderSearch";

const OFFERS = [
  `Free delivery on orders above ${formatINR(site.freeDeliveryAbove)}`,
  "30-day plant happiness guarantee",
  "New: rent plants for your office, events or home",
];

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={`${site.name} home`}>
      <svg viewBox="0 0 40 40" className="size-9" aria-hidden>
        <circle cx="20" cy="20" r="20" fill={light ? "#ffffff" : "#1e6b3a"} />
        <path d="M20 31V18" stroke={light ? "#1e6b3a" : "#fff"} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M20 23c-5 0-8-3.5-8.5-8.5 5 0 8 3 8.5 8.5Z" fill={light ? "#1e6b3a" : "#fff"} />
        <path d="M20 20c1-5.5 4.5-8.5 9-8.5-.5 5-4 8.6-9 8.5Z" fill={light ? "#3fa35f" : "#cfe8c9"} />
        <path d="m29 7 .9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3L29 7Z" fill="#f4a51c" />
      </svg>
      <span className="leading-none">
        <span className={cn("block font-display text-[1.45rem] font-bold tracking-tight", light ? "text-white" : "text-leaf-800")}>{site.name}</span>
        <span className={cn("block text-[0.6rem] font-bold uppercase tracking-[0.2em]", light ? "text-white/70" : "text-muted")}>{site.tagline}</span>
      </span>
    </Link>
  );
}

export function Header() {
  const { count, open, subtotal, wishlist } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mega, setMega] = useState<null | "plants" | "preferences" | "garden">(null);
  const [offer, setOffer] = useState(0);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const t = setInterval(() => setOffer((o) => (o + 1) % OFFERS.length), 4000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMega(null);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const openMega = (m: "plants" | "preferences" | "garden" | null) => {
    clearTimeout(closeTimer.current);
    setMega(m);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMega(null), 120);
  };

  return (
    <>
      {/* Offers strip */}
      <div className="bg-leaf-800 text-white">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-xs">
          <div className="relative h-5 flex-1 overflow-hidden text-center md:text-left">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={offer}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="flex items-center justify-center gap-2 font-semibold md:justify-start"
              >
                <Truck className="size-3.5 shrink-0" /> {OFFERS[offer]}
              </motion.p>
            </AnimatePresence>
          </div>
          <nav className="hidden items-center gap-5 font-semibold text-white/85 md:flex" aria-label="Utility">
            {utilityNav.map((u) => (
              <Link key={u.href} href={u.href} className={cn("hover:text-white", u.href === "/landscaping" || u.href === "/care-guides" ? "hidden lg:inline" : "")}>
                {u.label}
              </Link>
            ))}
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">
              {site.phone}
            </a>
          </nav>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur" onMouseLeave={closeMega}>
        <div className="container-x flex h-[72px] items-center gap-4 lg:gap-8">
          <button onClick={() => setMenuOpen(true)} aria-label="Open menu" className="-ml-2 grid size-10 place-items-center rounded-lg text-ink lg:hidden">
            <Menu className="size-6" />
          </button>
          <Logo />
          <div className="hidden flex-1 md:block">
            <HeaderSearch />
          </div>
          <div className="ml-auto flex items-center gap-1 sm:gap-2 md:ml-0">
            <HeaderIcon href="/account" label="Account" icon={<User className="size-[22px]" />} className="hidden sm:flex" />
            <HeaderIcon href="/wishlist" label="Wishlist" icon={<Heart className="size-[22px]" />} count={wishlist.length} className="hidden sm:flex" />
            <button onClick={open} aria-label={`Cart, ${count} items`} className="relative flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-leaf-50">
              <span className="relative">
                <ShoppingCart className="size-[22px] text-ink" />
                {count > 0 && (
                  <span className="absolute -right-2 -top-2 grid min-w-5 place-items-center rounded-full bg-sale px-1 text-[0.65rem] font-bold leading-5 text-white">{count}</span>
                )}
              </span>
              <span className="hidden text-left leading-tight lg:block">
                <span className="block text-[0.7rem] text-muted">Cart</span>
                <span className="block text-sm font-bold text-ink">{formatINR(subtotal)}</span>
              </span>
            </button>
          </div>
        </div>

        <div className="container-x pb-3 md:hidden">
          <HeaderSearch />
        </div>

        {/* Category bar */}
        <nav className="hidden border-t border-line lg:block" aria-label="Primary">
          <ul className="container-x flex h-12 items-center gap-0.5 xl:gap-1">
            {nav.map((item) => {
              const menu = "menu" in item ? item.menu : null;
              const active = !item.href.startsWith("/#") && pathname.startsWith(item.href);
              return (
                <li key={item.label} onMouseEnter={() => openMega(menu)}>
                  <Link
                    href={item.href}
                    aria-expanded={menu ? mega === menu : undefined}
                    onFocus={() => openMega(menu)}
                    className={cn(
                      "relative flex h-12 items-center gap-1 whitespace-nowrap px-2 text-[0.82rem] font-semibold transition-colors hover:text-leaf-700 xl:px-3 xl:text-sm",
                      active || (menu && mega === menu) ? "text-leaf-700" : "text-ink",
                    )}
                  >
                    {item.label}
                    {menu && <ChevronDown className={cn("size-4 transition-transform", mega === menu && "rotate-180")} />}
                    {"badge" in item && <span className="rounded bg-sun px-1.5 py-0.5 text-[0.6rem] font-bold uppercase text-ink">{item.badge}</span>}
                    {active && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-leaf-700" />}
                  </Link>
                </li>
              );
            })}
            <li className="ml-auto hidden xl:block" onMouseEnter={() => openMega(null)}>
              <Link href="/#finder" className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-leaf-50 px-3.5 py-1.5 text-sm font-bold text-leaf-700 hover:bg-leaf-100">
                <Sparkles className="size-4" /> Plant finder quiz
              </Link>
            </li>
          </ul>
        </nav>

        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              onMouseEnter={() => openMega(mega)}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-lift lg:block"
            >
              {mega === "plants" ? <PlantsMenu /> : mega === "garden" ? <GardenMenu /> : <PreferencesMenu />}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

function HeaderIcon({ href, label, icon, count, className }: { href: string; label: string; icon: React.ReactNode; count?: number; className?: string }) {
  return (
    <Link href={href} aria-label={count ? `${label}, ${count} saved` : label} className={cn("relative flex-col items-center rounded-xl px-2 py-1 text-ink transition-colors hover:bg-leaf-50", className)}>
      <span className="relative">
        {icon}
        {!!count && <span className="absolute -right-2 -top-2 grid min-w-5 place-items-center rounded-full bg-leaf-700 px-1 text-[0.65rem] font-bold leading-5 text-white">{count}</span>}
      </span>
      <span className="mt-0.5 hidden text-[0.7rem] font-semibold lg:block">{label}</span>
    </Link>
  );
}

function PlantsMenu() {
  const { collections, products } = useCatalog();
  const featured = products.find((p) => p.featured) ?? products[0];
  const groups = [
    { title: "By type", items: collections.filter((c) => c.group === "Type" || c.group === "Need") },
    { title: "By room", items: collections.filter((c) => c.group === "Room") },
    { title: "By light", items: collections.filter((c) => c.group === "Light") },
  ];
  return (
    <div className="container-x grid grid-cols-[1fr_1fr_1fr_280px] gap-8 py-8">
      {groups.map((g) => (
        <div key={g.title}>
          <p className="eyebrow text-muted">{g.title}</p>
          <ul className="mt-3 space-y-1">
            {g.items.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="block rounded-lg px-2 py-1.5 text-sm font-medium text-ink hover:bg-leaf-50 hover:text-leaf-700">
                  {c.title.replace(" for Beginners", "")}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {featured && (
        <Link href={`/plants/${featured.id}`} className="group overflow-hidden rounded-2xl border border-line">
          <div className="relative aspect-[4/3] bg-leaf-50">
            <Image src={img(featured.image)} alt={featured.name} fill sizes="280px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-leaf-700">Bestseller</p>
            <p className="mt-1 font-semibold">{featured.name}</p>
            <p className="text-sm text-muted">From {formatINR(featured.price)}</p>
          </div>
        </Link>
      )}
      <Link href="/plants" className="col-span-4 -mt-2 text-sm font-bold text-leaf-700 hover:underline">
        View all plants →
      </Link>
    </div>
  );
}

function GardenMenu() {
  return (
    <div className="container-x py-7">
      <div className="grid grid-cols-4 gap-3">
        {supplyCategories.map((c) => (
          <Link key={c.slug} href={`/shop/${c.slug}`} className="group flex items-center gap-3 rounded-2xl border border-line p-3 transition-colors hover:border-leaf-600 hover:bg-leaf-50">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl" style={{ background: c.tint }}>
              <Illustration name={c.art} className="size-11" />
            </span>
            <span className="min-w-0">
              <span className="block font-semibold group-hover:text-leaf-700">{c.label}</span>
              <span className="block truncate text-xs text-muted">{c.blurb}</span>
            </span>
          </Link>
        ))}
      </div>
      <Link href="/shop" className="mt-4 inline-block text-sm font-bold text-leaf-700 hover:underline">
        Visit the garden store →
      </Link>
    </div>
  );
}

function PreferencesMenu() {
  return (
    <div className="container-x grid grid-cols-3 gap-3 py-8 xl:grid-cols-6">
      {preferences.map((p) => (
        <Link key={p.slug} href={`/collections/${p.slug}`} className="rounded-2xl border border-line p-4 transition-colors hover:border-leaf-600 hover:bg-leaf-50">
          <PreferenceIcon name={p.icon} className="size-12" />
          <p className="mt-2 font-semibold">{p.label}</p>
          <p className="text-xs text-muted">{p.note}</p>
        </Link>
      ))}
      <Link href="/#finder" className="col-span-3 flex items-center justify-between rounded-2xl bg-leaf-700 px-5 py-4 text-white xl:col-span-6">
        <span>
          <span className="block font-semibold">Not sure? Take the 1-minute plant finder quiz</span>
          <span className="text-sm text-white/80">Tell us about your light, space and pets — we&rsquo;ll pick for you.</span>
        </span>
        <Sparkles className="size-6" />
      </Link>
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <motion.div className="absolute inset-0 bg-ink/40" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.28 }}
            className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-white"
          >
            <div className="flex items-center justify-between border-b border-line p-4">
              <Logo />
              <button onClick={onClose} aria-label="Close menu" className="grid size-10 place-items-center rounded-lg">
                <X className="size-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4" aria-label="Mobile">
              <ul className="space-y-1">
                {nav.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} onClick={onClose} className="flex items-center justify-between rounded-xl px-3 py-3 font-semibold hover:bg-leaf-50">
                      {item.label}
                      {"badge" in item && <span className="rounded bg-sun px-1.5 py-0.5 text-[0.6rem] font-bold uppercase">{item.badge}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="eyebrow mt-6 px-3 text-muted">Garden store</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {supplyCategories.map((c) => (
                  <Link key={c.slug} href={`/shop/${c.slug}`} onClick={onClose} className="flex items-center gap-2 rounded-xl border border-line p-2.5 text-sm font-semibold">
                    <Illustration name={c.art} className="size-8 shrink-0" /> {c.short}
                  </Link>
                ))}
              </div>
              <p className="eyebrow mt-6 px-3 text-muted">Shop by preference</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {preferences.map((p) => (
                  <Link key={p.slug} href={`/collections/${p.slug}`} onClick={onClose} className="flex items-center gap-2 rounded-xl border border-line p-2.5 text-sm font-semibold">
                    <PreferenceIcon name={p.icon} className="size-8 shrink-0" /> {p.label}
                  </Link>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2 text-sm font-semibold">
                <Link href="/account" onClick={onClose} className="rounded-xl bg-leaf-50 p-3">
                  My account
                </Link>
                <Link href="/wishlist" onClick={onClose} className="rounded-xl bg-leaf-50 p-3">
                  Wishlist
                </Link>
                <Link href="/track-order" onClick={onClose} className="rounded-xl bg-leaf-50 p-3">
                  Track order
                </Link>
                <Link href="/contact" onClick={onClose} className="rounded-xl bg-leaf-50 p-3">
                  Help
                </Link>
                <Link href="/landscaping" onClick={onClose} className="rounded-xl bg-leaf-50 p-3">
                  Landscaping
                </Link>
                <Link href="/care-guides" onClick={onClose} className="rounded-xl bg-leaf-50 p-3">
                  Care guides
                </Link>
              </div>
            </nav>
            <p className="border-t border-line p-4 text-xs text-muted">
              {site.hours} · {site.phone}
            </p>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
