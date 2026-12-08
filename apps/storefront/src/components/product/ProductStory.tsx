"use client";

import { Illustration } from "@/components/site/Illustration";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { FadeUp, RevealText, SectionLabel } from "@/components/ui/RevealText";
import type { Light, PlantDetails, Product } from "@vanam/catalog";
import { lightCopy } from "@/lib/content";
import { cn, img, IMAGES } from "@/lib/utils";

const lightLevel: Record<Light, number> = { low: 1, medium: 2, bright: 3, sun: 4 };

export function ProductStory({ product, details }: { product: Product; details: PlantDetails }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const maxLight = Math.max(...product.light.map((l) => lightLevel[l]));
  const minLight = Math.min(...product.light.map((l) => lightLevel[l]));

  const tiles = [
    {
      art: "light" as const,
      label: "Light",
      value: lightCopy[product.light[0]].label,
      body: lightCopy[product.light[product.light.length - 1]].body,
      meter: <Meter total={4} from={minLight} to={maxLight} />,
    },
    { art: "drop" as const, label: "Water", value: ["Sparingly", "Moderately", "Generously"][details.waterLevel - 1], body: details.water, meter: <Meter total={3} from={1} to={details.waterLevel} /> },
    { art: "mist" as const, label: "Humidity", value: ["Any", "Moderate", "High"][details.humidityLevel - 1], body: details.humidity, meter: <Meter total={3} from={1} to={details.humidityLevel} /> },
    {
      art: "pet" as const,
      label: "Pets",
      value: product.petSafe ? "Pet safe" : "Not pet safe",
      body: product.petSafe ? "Non-toxic to cats and dogs." : "Place out of reach of curious pets.",
      meter: <Meter total={1} from={1} to={product.petSafe ? 1 : 0} />,
    },
    { art: "thermometer" as const, label: "Climate", value: details.temperature, body: `Native to ${details.origin.toLowerCase().replace(/^the /, "")}.`, meter: null },
  ];

  return (
    <>
      <section className="container-x border-t border-line py-12 lg:py-16">
        <SectionLabel index="01">Care at a glance</SectionLabel>
        <RevealText
          className="mt-6 max-w-4xl font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight"
          lines={[
            <>
              Keep it <span className="text-leaf-700">thriving.</span>
            </>,
          ]}
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-line bg-leaf-50 sm:grid-cols-2 lg:grid-cols-5">
          {tiles.map(({ art, label, value, body, meter }, i) => (
            <FadeUp key={label} delay={i * 0.06} className="flex flex-col bg-white p-7">
              <div className="flex items-center justify-between">
                <Illustration name={art} className="size-12" />
                {meter}
              </div>
              <p className="eyebrow mt-10 text-muted">{label}</p>
              <p className="mt-2 font-display text-[1.7rem] leading-tight">{value}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{body}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      <section ref={ref} className="relative overflow-hidden">
        <motion.div style={{ y }} className="absolute -inset-y-[15%] inset-x-0">
          <Image src={img(IMAGES.greenhouse)} alt="" fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-leaf-900/80" />
        <div className="container-x relative py-16 lg:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow text-leaf-100">From the grower</p>
            <FadeUp>
              <blockquote className="mt-6 font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-medium leading-snug text-white">
                &ldquo;{details.growerNote}&rdquo;
              </blockquote>
            </FadeUp>
            <p className="mt-6 text-sm text-white/75">Head grower, Nakshatra Nursery · Origin: {details.origin}</p>
          </div>
        </div>
      </section>
    </>
  );
}

function Meter({ total, from, to }: { total: number; from: number; to: number }) {
  if (total === 1) {
    return <span className={cn("size-2.5 rounded-full", to ? "bg-leaf-700" : "bg-[#e0714a]")} />;
  }
  return (
    <span className="flex gap-1" aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={cn("h-1.5 w-5 rounded-full", i + 1 >= from && i + 1 <= to ? "bg-leaf-700" : "bg-leaf-100")} />
      ))}
    </span>
  );
}
