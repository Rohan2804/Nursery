"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type Shot = { src: string; alt: string; caption: string; focal?: string };

/** Main image with hover zoom and a thumbnail strip (desktop); swipeable carousel (mobile). */
export function Gallery({ shots }: { shots: Shot[] }) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState("50% 50%");
  const [zoom, setZoom] = useState(false);
  const shot = shots[index];

  return (
    <>
      {/* Mobile carousel */}
      <div className="relative lg:hidden">
        <div
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget;
            setIndex(Math.round(el.scrollLeft / el.clientWidth));
          }}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-2xl"
        >
          {shots.map((s, i) => (
            <div key={s.src} className="relative aspect-square w-full shrink-0 snap-center bg-leaf-50">
              <Image src={s.src} alt={s.alt} fill priority={i === 0} sizes="100vw" style={{ objectPosition: s.focal }} className="object-cover" />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
          {shots.map((s, i) => (
            <button
              key={s.src}
              aria-label={`Show image ${i + 1}`}
              onClick={() => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" })}
              className={cn("h-1.5 rounded-full bg-white shadow transition-all", i === index ? "w-6" : "w-1.5 opacity-70")}
            />
          ))}
        </div>
      </div>

      {/* Desktop: thumbnails + main image */}
      <div className="hidden gap-3 lg:grid lg:grid-cols-[76px_1fr]">
        <div className="flex flex-col gap-2.5">
          {shots.map((s, i) => (
            <button
              key={s.src}
              onClick={() => setIndex(i)}
              onMouseEnter={() => setIndex(i)}
              aria-label={`Show ${s.caption}`}
              aria-current={i === index}
              className={cn("relative aspect-square overflow-hidden rounded-xl border-2 bg-leaf-50 transition-colors", i === index ? "border-leaf-700" : "border-transparent hover:border-line")}
            >
              <Image src={s.src} alt="" fill sizes="76px" style={{ objectPosition: s.focal }} className="object-cover" />
            </button>
          ))}
        </div>
        <figure
          className="relative aspect-square cursor-zoom-in overflow-hidden rounded-2xl bg-leaf-50"
          onPointerEnter={() => setZoom(true)}
          onPointerLeave={() => setZoom(false)}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
          }}
        >
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            fill
            priority
            sizes="(min-width: 1360px) 620px, 50vw"
            style={{ transformOrigin: origin, objectPosition: shot.focal }}
            className={cn("object-cover transition-transform duration-300", zoom ? "scale-[1.8]" : "scale-100")}
          />
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">{shot.caption}</figcaption>
        </figure>
      </div>
    </>
  );
}
