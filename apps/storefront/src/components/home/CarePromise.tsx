import { Illustration } from "@/components/site/Illustration";
import { FadeUp } from "@/components/ui/RevealText";

const promises = [
  { art: "beginners" as const, title: "Nursery-grown, never warehoused", body: "Lifted from our beds the day it ships — acclimatised and healthy." },
  { art: "truck" as const, title: "Packed to travel", body: "Plastic-free crates and moisture-locked roots for the journey home." },
  { art: "shield" as const, title: "30-day happiness guarantee", body: "If it struggles in the first month, we replace it. No forms." },
  { art: "chat" as const, title: "Plant doctors on WhatsApp", body: "Send a photo, get advice from our horticulturists — for life." },
];

export function CarePromise() {
  return (
    <section className="container-x pb-12 lg:pb-16">
      <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-leaf-50 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map(({ art, title, body }, i) => (
          <FadeUp key={title} delay={i * 0.08} className="group bg-white p-8 transition-colors duration-300 hover:bg-leaf-50 md:p-10">
            <Illustration name={art} className="size-16 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
            <h3 className="mt-10 font-display text-[1.75rem] leading-[1.05]">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/60">{body}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
