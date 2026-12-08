import { Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { img, IMAGES } from "@/lib/utils";

export function VisitBanner() {
  return (
    <section className="container-x pt-14">
      <div className="grid overflow-hidden rounded-3xl bg-leaf-800 text-white md:grid-cols-2">
        <div className="relative min-h-[240px]">
          <Image src={img(IMAGES.plantShop)} alt="Plants at the Nakshatra nursery" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center p-8 lg:p-12">
          <p className="text-xs font-bold uppercase tracking-wider text-white/70">Visit the nursery</p>
          <h2 className="mt-2 text-2xl font-bold lg:text-3xl">Walk {site.acres} acres of green — open every day</h2>
          <p className="mt-3 text-sm text-white/80">Pick your own plant, talk to our growers and join a free guided tour.</p>
          <div className="mt-5 space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <MapPin className="size-4" /> {site.address.join(", ")}
            </p>
            <p className="flex items-center gap-2">
              <Clock className="size-4" /> {site.hours}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/visit#book" className="inline-flex h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-leaf-800 hover:bg-leaf-50">
              Book a free tour
            </Link>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-xl border border-white/60 px-5 text-sm font-bold hover:bg-white/10">
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
