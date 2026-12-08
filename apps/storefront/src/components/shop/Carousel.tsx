"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Horizontal, swipeable row with arrow buttons on desktop. */
export function Carousel({ children, className, label }: { children: ReactNode; className?: string; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.85, behavior: "smooth" });

  return (
    <div className={cn("relative", className)} role="region" aria-label={label}>
      <div ref={track} onScroll={update} className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-3">
        {children}
      </div>
      {!edges.start && (
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Scroll left"
          className="absolute -left-4 top-[38%] hidden size-11 place-items-center rounded-full border border-line bg-white shadow-lift transition-colors hover:bg-leaf-50 md:grid"
        >
          <ChevronLeft className="size-5" />
        </button>
      )}
      {!edges.end && (
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Scroll right"
          className="absolute -right-4 top-[38%] hidden size-11 place-items-center rounded-full border border-line bg-white shadow-lift transition-colors hover:bg-leaf-50 md:grid"
        >
          <ChevronRight className="size-5" />
        </button>
      )}
    </div>
  );
}

/** A carousel slot with consistent card widths. */
export function Slide({ children }: { children: ReactNode }) {
  return <div className="w-[calc(50%-0.5rem)] shrink-0 snap-start sm:w-[240px] lg:w-[calc((100%-4rem)/5)]">{children}</div>;
}
