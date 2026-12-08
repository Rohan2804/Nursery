import { Bug, CalendarCheck, Droplets, MessageCircle, Scissors, Shovel, Sprout, Trash2, UserCheck } from "lucide-react";
import Image from "next/image";
import { JsonLd } from "@/components/seo/JsonLd";
import { MaintenancePlansAndBooking } from "@/components/services/MaintenancePlans";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { absoluteUrl, faqLd, ogImage, pageMetadata } from "@/lib/seo";
import { maintenancePlans } from "@/lib/services";
import { site } from "@/lib/site";
import { formatINR, img, IMAGES } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Garden Maintenance Services — Book a Gardener Online",
  description: `Expert gardeners for balconies, terraces and gardens. One-time visits from ${formatINR(699)}, monthly and quarterly care plans. Book a slot online.`,
  path: "/garden-maintenance",
  image: ogImage(IMAGES.gardenPath),
});

const INCLUDED = [
  { icon: Scissors, title: "Pruning & shaping", body: "Dead leaves and leggy growth trimmed for healthy new shoots." },
  { icon: Shovel, title: "Weeding & soil care", body: "Weeds removed, soil loosened and aerated." },
  { icon: Sprout, title: "Feeding", body: "Organic fertiliser matched to the season." },
  { icon: Bug, title: "Pest check", body: "Early detection and organic treatment of pests." },
  { icon: Droplets, title: "Watering advice", body: "A watering schedule for each plant, sent on WhatsApp." },
  { icon: Trash2, title: "Clean-up", body: "We leave your space neater than we found it." },
];

const STEPS = [
  { icon: CalendarCheck, title: "Book online", body: "Pick a plan, date and time slot." },
  { icon: UserCheck, title: "Meet your gardener", body: "A trained, verified gardener arrives on time with tools and supplies." },
  { icon: MessageCircle, title: "Get a care report", body: "Before-and-after photos and tips on WhatsApp after each visit." },
];

const FAQS = [
  { q: "Do I need to provide tools or fertiliser?", a: "No. Your gardener brings tools, organic fertiliser and basic pest treatments. Premium soil, new pots and plants are charged only if you ask for them." },
  { q: "Will the same gardener come every time?", a: "On monthly and quarterly plans we assign a regular gardener so they get to know your plants. If they're on leave, a colleague covers with your care notes." },
  { q: "How do I reschedule or cancel?", a: "Message us on WhatsApp at least 12 hours before the visit to reschedule for free. Monthly plans can be cancelled anytime before the next billing date." },
  { q: "Which areas do you serve?", a: "We currently serve Pune, Mumbai, Bengaluru and Delhi NCR. Enter your pincode while booking to check — we're expanding every month." },
];

export default function GardenMaintenancePage() {
  return (
    <main>
      <section className="bg-leaf-50">
        <div className="container-x grid items-center gap-8 py-8 lg:grid-cols-2 lg:py-12">
          <div>
            <Breadcrumbs items={[{ name: "Garden maintenance", path: "/garden-maintenance" }]} light />
            <h1 className="mt-5 text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-tight">Expert garden maintenance, at your doorstep</h1>
            <p className="mt-4 max-w-lg text-muted">
              Trained gardeners from our nursery for balconies, terraces and gardens. Pruning, feeding, pest care and repotting — on a schedule that suits you.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              <li>✓ From {formatINR(maintenancePlans[0].price)} per visit</li>
              <li>✓ Verified gardeners</li>
              <li>✓ Pay after the visit</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#book" className="btn-primary">
                Book a gardener
              </a>
              <a href="#plans" className="btn-outline">
                See plans & prices
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={img(IMAGES.gardenPath)} alt="A well-kept garden path" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute bottom-4 left-4 rounded-2xl bg-white/95 p-4 shadow-lift">
              <p className="text-2xl font-bold text-leaf-700">{(site.gardens / 1000).toFixed(0)}k+</p>
              <p className="text-xs text-muted">gardens cared for since {site.established}</p>
            </div>
          </div>
        </div>
      </section>

      <MaintenancePlansAndBooking />

      <section className="container-x pt-16">
        <h2 className="section-title">What every visit includes</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INCLUDED.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex gap-4 rounded-2xl border border-line p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-leaf-50 text-leaf-700">
                <Icon className="size-5" />
              </span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="text-sm text-muted">{body}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pt-16">
        <h2 className="section-title">How it works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="rounded-2xl bg-leaf-50 p-6">
              <span className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-leaf-700 text-sm font-bold text-white">{i + 1}</span>
                <Icon className="size-5 text-leaf-700" />
              </span>
              <p className="mt-4 font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x pt-16">
        <h2 className="section-title">Questions, answered</h2>
        <div className="mt-4 max-w-3xl">
          <FaqAccordion items={FAQS} light />
        </div>
      </section>

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Garden maintenance",
            provider: { "@id": absoluteUrl("/#business") },
            areaServed: ["Pune", "Mumbai", "Bengaluru", "Delhi NCR"],
            offers: maintenancePlans.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "INR" })),
          },
          faqLd(FAQS),
        ]}
      />
    </main>
  );
}
