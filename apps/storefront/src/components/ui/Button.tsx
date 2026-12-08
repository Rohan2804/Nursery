"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "ghost" | "dark" | "light";

const styles: Record<Variant, string> = {
  solid: "bg-leaf-700 text-white hover:bg-leaf-800",
  ghost: "border-[1.5px] border-leaf-700 text-leaf-700 hover:bg-leaf-50",
  dark: "bg-ink text-white hover:bg-leaf-900",
  light: "bg-white text-leaf-800 hover:bg-leaf-50",
};

type Props = Omit<ComponentProps<"a">, "children"> & {
  children: ReactNode;
  variant?: Variant;
  icon?: boolean;
  /** Kept for API compatibility; no effect. */
  magnetic?: boolean;
};

/** Rounded CTA. Internal routes use client-side navigation. */
export function Button({ children, variant = "solid", icon = true, magnetic: _magnetic, className, href = "#", ...rest }: Props) {
  const classes = cn(
    "group inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-[0.925rem] font-bold transition-colors",
    styles[variant],
    className,
  );
  const inner = (
    <>
      {children}
      {icon && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={classes} {...rest}>
      {inner}
    </a>
  );
}
