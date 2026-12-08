import { Illustration } from "@/components/site/Illustration";
import Image from "next/image";
import { JsonLd } from "@/components/seo/JsonLd";
import { RentalPlanner } from "@/components/services/RentalPlanner";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { absoluteUrl, faqLd, ogImage, pageMetadata } from "@/lib/seo";
import { rentalRates } from "@/lib/services";
import { formatINR, img, IMAGES } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Rent Plants for Offices, Events & Homes",
  description: `Plant rentals with delivery, styling and maintenance — offices from ${formatINR(rentalRates.office.S)}/plant/month, events and weddings, and monthly home plans. Get a free quote.`,
  path: "/rent-plants",
  image: ogImage(IMAGES.workspace),
});

const STEPS = [
  { art: "clipboard" as const, title: "Tell us about your space", body: "Build a quote here or book a free site visit." },
  { art: "truck" as const, title: "We design & deliver", body: "Plants, planters and styling — set up in a day." },
  { art: "water" as const, title: "We keep it thriving", body: "Regular care visits and free swaps if a plant struggles." },
  { art: "swap" as const, title: "Refresh or return", body: "Seasonal swaps, easy upgrades, hassle-free pick-up." },
];

const FAQS = [
  { q: "What's included in the rental price?", a: "The plant, a matching planter, delivery, styling and regular care visits (offices fortnightly, homes monthly). Event rentals include delivery, set-up and pick-up for a flat fee." },
  { q: "What if a plant doesn't do well?", a: "We replace it free of charge. Plants are swapped as soon as they look tired — that's part of the service." },
  { q: "Is there a minimum order or term?", a: "Offices and events start at 10 plants; homes at 5 plants. Office rentals run for at least 6 months and home plans for 3 months. Longer terms get a discount." },
  { q: "Can I buy a plant I've been renting?", a: "Yes — after 6 months of rental you can buy any plant at 50% of its listed price." },
  { q: "Do you provide GST invoices?", a: "Yes, we issue GST invoices for all business rentals and can work with your procurement process." },
];

export default function RentPlantsPage() {
  return (
    <main>
      <section className="bg-leaf-50">
        <div className="container-x grid items-center gap-8 py-8 lg:grid-cols-2 lg:py-12">
          <div>
            <Breadcrumbs items={[{ name: "Rent plants", path: "/rent-plants" }]} light />
            <span className="mt-5 inline-block rounded bg-sun px-2 py-0.5 text-xs font-bold uppercase">New</span>
            <h1 className="mt-3 text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-tight">Rent plants for your office, events & home</h1>
            <p className="mt-4 max-w-lg text-muted">
              All the green, none of the upkeep. We deliver, style and care for every plant — and swap it free if it isn&rsquo;t thriving.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              <li>✓ From {formatINR(rentalRates.office.S)} per plant / month</li>
              <li>✓ Care visits included</li>
              <li>✓ GST invoices</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#quote" className="btn-primary">
                Build a free quote
              </a>
              <a href="#segments" className="btn-outline">
                See rental options
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-3xl">
              <Image src={img(IMAGES.workspace)} alt="An office styled with rental plants" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={img(IMAGES.livingRoom)} alt="A living room with rental plants" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={img(IMAGES.gardenPath)} alt="Event décor with plants" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <RentalPlanner />

      <section className="container-x pt-16">
        <h2 className="section-title">How plant rental works</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ art, title, body }, i) => (
            <li key={title} className="rounded-2xl bg-leaf-50 p-6">
              <span className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-leaf-700 text-sm font-bold text-white">{i + 1}</span>
                <Illustration name={art} className="size-12" />
              </span>
              <p className="mt-4 font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x pt-16">
        <h2 className="section-title">Rental FAQs</h2>
        <div className="mt-4 max-w-3xl">
          <FaqAccordion items={FAQS} light />
        </div>
      </section>

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Plant rental",
            provider: { "@id": absoluteUrl("/#business") },
            areaServed: { "@type": "Country", name: "India" },
            offers: [
              { "@type": "Offer", name: "Office plant rental", price: rentalRates.office.S, priceCurrency: "INR", description: "Per plant per month" },
              { "@type": "Offer", name: "Event plant rental", price: rentalRates.event.S, priceCurrency: "INR", description: "Per plant per event" },
              { "@type": "Offer", name: "Home plant rental", price: rentalRates.home.S, priceCurrency: "INR", description: "Per plant per month" },
            ],
          },
          faqLd(FAQS),
        ]}
      />
    </main>
  );
}
