"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** When provided, plays on this flag instead of on scroll into view. */
  play?: boolean;
};

/** Masked line-by-line reveal used for display headlines. */
export function RevealText({ lines, as: Tag = "h2", className, lineClassName, delay = 0, stagger = 0.09, play }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const show = play ?? inView;

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={cn("block will-change-transform", lineClassName)}
            initial={{ y: "110%" }}
            animate={show ? { y: "0%" } : undefined}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: Math.min(delay + i * stagger, 0.3) }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeUp({
  children,
  className,
  delay = 0,
  y = 12,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: Math.min(delay, 0.2) }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ index: _index, children, className }: { index: string; children: ReactNode; className?: string }) {
  return <p className={cn("eyebrow text-leaf-700", className)}>{children}</p>;
}
