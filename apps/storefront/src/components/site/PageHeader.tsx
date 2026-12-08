import Image from "next/image";
import type { ReactNode } from "react";
import { cn, img } from "@/lib/utils";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type Props = {
  eyebrow: string;
  title: ReactNode[];
  intro?: ReactNode;
  crumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
  className?: string;
};

/** Page banner used across content pages: breadcrumb, title, intro and an optional image. */
export function PageHeader({ eyebrow, title, intro, crumbs, image, imageAlt = "", children, className }: Props) {
  return (
    <header className={cn("mb-8 bg-leaf-50", className)}>
      <div className={cn("container-x grid gap-8 py-8 lg:py-10", image && "items-center md:grid-cols-[1.2fr_1fr]")}>
        <div>
          <Breadcrumbs items={crumbs} light />
          <p className="eyebrow mt-5 text-leaf-700">{eyebrow}</p>
          <h1 className="mt-2 text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-tight text-ink">
            {title.map((line, i) => (
              <span key={i}>
                {line}
                {i < title.length - 1 && " "}
              </span>
            ))}
          </h1>
          {intro && <div className="mt-3 max-w-2xl leading-relaxed text-muted">{intro}</div>}
          {children}
        </div>
        {image && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white">
            <Image src={img(image)} alt={imageAlt} fill priority sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </header>
  );
}
