import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/lib/content";
import { img } from "@/lib/utils";

export function RoomsGrid() {
  return (
    <section className="container-x pt-14" aria-labelledby="rooms-title">
      <h2 id="rooms-title" className="section-title">
        Shop by room
      </h2>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">
        {rooms.map((r, i) => (
          <Link
            key={r.id}
            href={`/collections/${r.collection}`}
            className={`group relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 aspect-[2/1] md:col-span-1 md:aspect-[3/4]" : "aspect-[3/4]"}`}
          >
            <Image src={img(r.image)} alt="" fill sizes="(min-width: 768px) 20vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <p className="font-display text-base font-semibold">{r.title}</p>
              <p className="text-xs text-white/80">{r.note}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
