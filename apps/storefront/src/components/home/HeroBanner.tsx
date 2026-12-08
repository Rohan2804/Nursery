"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { cn, formatINR, img, IMAGES } from "@/lib/utils";

const SLIDES = [
  {
    eyebrow: "Nursery-grown since " + site.established,
    title: "Bring home plants that actually thrive",
    body: `Hand-raised in our ${site.acres}-acre nursery and delivered fresh across India. Free delivery above ${formatINR(site.freeDeliveryAbove)}.`,
    cta: { label: "Shop all plants", href: "/plants" },
    second: { label: "Plants for beginners", href: "/collections/easy-care-plants" },
    image: IMAGES.greenhouse,
    tone: "from-leaf-900/85 via-leaf-900/50",
  },
  {
    eyebrow: "New · Rent a plant",
    title: "Green offices, events & homes — without the upkeep",
    body: "Monthly plant rentals with delivery, styling and fortnightly care by our gardeners. Free replacements, always.",
    cta: { label: "Explore rental plans", href: "/rent-plants" },
    second: { label: "Get a quote", href: "/rent-plants#quote" },
    image: IMAGES.workspace,
    tone: "from-ink/85 via-ink/50",
  },
  {
    eyebrow: "Garden maintenance",
    title: "Expert gardeners at your doorstep, from ₹699",
    body: "Pruning, feeding, pest care and repotting for balconies, terraces and gardens. Book a slot online in two minutes.",
    cta: { label: "Book a visit", href: "/garden-maintenance#book" },
    second: { label: "See plans", href: "/garden-maintenance#plans" },
    image: IMAGES.gardenPath,
    tone: "from-leaf-900/85 via-leaf-900/45",
  },
];

export function HeroBanner() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  const s = SLIDES[i];
  const go = (d: number) => setI((n) => (n + d + SLIDES.length) % SLIDES.length);

  return (
    <section className="container-x pt-5" aria-roledescription="carousel" aria-label="Featured" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative h-[460px] overflow-hidden rounded-3xl bg-leaf-800 sm:h-[420px] lg:h-[460px]">
        <AnimatePresence initial={false}>
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <Image src={img(s.image)} alt="" fill priority={i === 0} sizes="(min-width: 1360px) 1300px, 100vw" className="object-cover" />
            <div className={cn("absolute inset-0 bg-gradient-to-r to-transparent", s.tone)} />
          </motion.div>
        </AnimatePresence>

        <div className="relative flex h-full max-w-xl flex-col justify-end p-6 text-white sm:justify-center sm:p-10 lg:p-14">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
              <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur">{s.eyebrow}</p>
              <h1 className="mt-4 text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.15]">{s.title}</h1>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">{s.body}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={s.cta.href} className="inline-flex h-12 items-center rounded-xl bg-white px-6 text-sm font-bold text-leaf-800 transition-colors hover:bg-leaf-50">
                  {s.cta.label}
                </Link>
                <Link href={s.second.href} className="inline-flex h-12 items-center rounded-xl border-[1.5px] border-white/70 px-6 text-sm font-bold text-white transition-colors hover:bg-white/10">
                  {s.second.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute right-5 top-5 flex items-center gap-2 sm:bottom-6 sm:right-6 sm:top-auto">
          <div className="mr-2 flex gap-1.5">
            {SLIDES.map((_, n) => (
              <button
                key={n}
                onClick={() => setI(n)}
                aria-label={`Show slide ${n + 1}`}
                aria-current={n === i}
                className={cn("h-2 rounded-full bg-white transition-all", n === i ? "w-7" : "w-2 opacity-50")}
              />
            ))}
          </div>
          <button onClick={() => go(-1)} aria-label="Previous slide" className="hidden size-10 sm:grid place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25">
            <ChevronLeft className="size-5" />
          </button>
          <button onClick={() => go(1)} aria-label="Next slide" className="hidden size-10 sm:grid place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
