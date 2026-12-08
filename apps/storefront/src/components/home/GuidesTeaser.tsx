import Image from "next/image";
import Link from "next/link";
import { guides } from "@/lib/guides";
import { img } from "@/lib/utils";

export function GuidesTeaser() {
  const list = [...guides].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="container-x pt-14" aria-labelledby="guides-title">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 id="guides-title" className="section-title">
            Plant care made simple
          </h2>
          <p className="mt-1 text-sm text-muted">Advice from our growers, written for Indian homes and weather.</p>
        </div>
        <Link href="/care-guides" className="text-sm font-bold text-leaf-700 hover:underline">
          All guides →
        </Link>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {list.map((g) => (
          <Link key={g.slug} href={`/care-guides/${g.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lift">
            <div className="relative aspect-[16/9] bg-leaf-50">
              <Image src={img(g.image)} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-leaf-700">
                {g.category} · {g.readMinutes} min read
              </p>
              <h3 className="mt-1.5 line-clamp-2 font-sans text-base font-semibold text-ink group-hover:text-leaf-700">{g.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
