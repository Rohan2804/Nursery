import { ArrowRight, CalendarCheck, Check, Building2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { img, IMAGES } from "@/lib/utils";

const CARDS = [
  {
    href: "/rent-plants",
    icon: Building2,
    tag: "New",
    title: "Rent a plant",
    body: "Offices, events and homes. We deliver, style, maintain and swap — you just enjoy the green.",
    points: ["From ₹149 per plant / month", "Fortnightly care visits included", "Free replacements, always"],
    cta: "Explore rental plans",
    image: IMAGES.workspace,
  },
  {
    href: "/garden-maintenance",
    icon: CalendarCheck,
    title: "Garden maintenance",
    body: "Trained gardeners for balconies, terraces and gardens — pruning, feeding, pest care and repotting.",
    points: ["One-time visits from ₹699", "Monthly & quarterly care plans", "Book a slot online in 2 minutes"],
    cta: "Book a gardener",
    image: IMAGES.gardenPath,
  },
];

export function ServicesBanner() {
  return (
    <section className="container-x pt-14" aria-labelledby="services-title">
      <h2 id="services-title" className="section-title">
        Plant services
      </h2>
      <p className="mt-1 text-sm text-muted">Beyond the pot — let our team bring and keep the green for you.</p>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {CARDS.map(({ href, icon: Icon, tag, title, body, points, cta, image }) => (
          <Link key={href} href={href} className="group grid overflow-hidden rounded-3xl border border-line bg-leaf-50 transition-shadow hover:shadow-lift sm:grid-cols-[1.15fr_1fr]">
            <div className="flex flex-col p-6 lg:p-8">
              <span className="flex items-center gap-2">
                <span className="grid size-10 place-items-center rounded-xl bg-leaf-700 text-white">
                  <Icon className="size-5" />
                </span>
                {tag && <span className="rounded bg-sun px-2 py-0.5 text-[0.65rem] font-bold uppercase">{tag}</span>}
              </span>
              <h3 className="mt-4 text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check className="size-4 text-leaf-600" /> {p}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-leaf-700 px-5 text-sm font-bold text-white transition-colors group-hover:bg-leaf-800">
                {cta} <ArrowRight className="size-4" />
              </span>
            </div>
            <div className="relative min-h-[200px]">
              <Image src={img(image)} alt="" fill sizes="(min-width: 1024px) 300px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
