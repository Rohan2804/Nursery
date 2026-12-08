"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, type ReactNode } from "react";

// Native scrolling for a shop-first experience. The context is kept (always null) so callers fall
// back to element.scrollIntoView without changes.
const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0 });
  }, [pathname]);
  return <LenisContext.Provider value={null}>{children}</LenisContext.Provider>;
}
