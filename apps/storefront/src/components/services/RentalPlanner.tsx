"use client";

import { sizeOptions, type Product, type SizeId } from "@vanam/catalog";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, Check, CheckCircle2, Home, Minus, PartyPopper, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Field } from "@/components/checkout/fields";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { saveServiceRequest } from "@/lib/account-store";
import {
  durationDiscount,
  EVENT_SETUP_FEE,
  homeBundles,
  rentalRates,
  rentalSegments,
  rentalSizeLabel,
  round10,
  type RentalSegment,
} from "@/lib/services";
import { cn, formatINR, img } from "@/lib/utils";

type Line = { id: string; size: SizeId; qty: number };
type Contact = { name: string; company: string; phone: string; email: string; city: string; start: string; notes: string };

const ICONS: Record<RentalSegment, typeof Building2> = { office: Building2, event: PartyPopper, home: Home };

/** Segment tabs → rates & perks → pick plants into a quote → request it. */
export function RentalPlanner() {
  const { products } = useCatalog();
  const [segment, setSegment] = useState<RentalSegment>("office");
  const [lines, setLines] = useState<Line[]>([]);
  const [bundle, setBundle] = useState<string | null>(null);
  const [duration, setDuration] = useState(rentalSegments.office.durations[1].value);
  const [contact, setContact] = useState<Contact>({ name: "", company: "", phone: "", email: "", city: "", start: "", notes: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Contact | "lines", string>>>({});
  const [sent, setSent] = useState<string | null>(null);

  const seg = rentalSegments[segment];
  const rates = rentalRates[segment];
  // Outdoor-only plants aren't offered for indoor rental.
  const rentable = useMemo(() => products.filter((p) => p.space.some((s) => s !== "outdoor") || segment === "event"), [products, segment]);

  const switchSegment = (s: RentalSegment) => {
    setSegment(s);
    setLines([]);
    setBundle(null);
    setDuration(rentalSegments[s].durations[s === "event" ? 0 : 1].value);
  };

  const qtyOf = (id: string, size: SizeId) => lines.find((l) => l.id === id && l.size === size)?.qty ?? 0;
  const setQty = (id: string, size: SizeId, qty: number) =>
    setLines((ls) => {
      const rest = ls.filter((l) => !(l.id === id && l.size === size));
      return qty > 0 ? [...rest, { id, size, qty }] : rest;
    });

  const plantCount = lines.reduce((n, l) => n + l.qty, 0) + (bundle ? homeBundles.find((b) => b.id === bundle)!.plants : 0);
  const linesTotal = lines.reduce((n, l) => n + rates[l.size] * l.qty, 0);
  const bundlePrice = bundle ? homeBundles.find((b) => b.id === bundle)!.price : 0;
  const gross = linesTotal + bundlePrice;
  const discountRate = durationDiscount(segment, duration);
  const discount = round10(gross * discountRate);
  const setup = segment === "event" && gross > 0 ? EVENT_SETUP_FEE : 0;
  const eventDays = segment === "event" ? duration : 1;
  const total = gross - discount + setup;
  const short = plantCount > 0 && plantCount < seg.minQty;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (plantCount === 0) err.lines = "Add at least one plant or a bundle to your quote.";
    if (contact.name.trim().length < 2) err.name = "Enter your name";
    if (!/^[6-9]\d{9}$/.test(contact.phone)) err.phone = "Enter a 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(contact.email)) err.email = "Enter a valid email";
    if (contact.city.trim().length < 2) err.city = "Enter your city";
    setErrors(err);
    if (Object.keys(err).length) return;
    // Quote request hand-off (CRM / email) goes here. For now it's saved in this browser.
    const id = `RQ-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    saveServiceRequest({
      id,
      kind: "rental",
      createdAt: new Date().toISOString(),
      title: `${seg.label} rental · ${plantCount} plants`,
      date: contact.start || undefined,
      phone: contact.phone,
      name: contact.name,
      address: contact.city,
      total,
      summary: [
        ...(bundle ? [`${homeBundles.find((b) => b.id === bundle)!.name} bundle`] : []),
        ...lines.map((l) => `${products.find((p) => p.id === l.id)?.name} (${rentalSizeLabel[l.size].name}) × ${l.qty}`),
        seg.durations.find((d) => d.value === duration)?.label ?? "",
      ],
      status: "quote-requested",
    });
    setSent(id);
  };

  const setC = (k: keyof Contact) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = k === "phone" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value;
    setContact((c) => ({ ...c, [k]: v }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  return (
    <>
      {/* Segment tabs */}
      <section id="segments" className="container-x scroll-mt-36 pt-12">
        <h2 className="section-title">Who is the green for?</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3" role="tablist">
          {(Object.keys(rentalSegments) as RentalSegment[]).map((s) => {
            const Icon = ICONS[s];
            const on = s === segment;
            return (
              <button
                key={s}
                role="tab"
                aria-selected={on}
                onClick={() => switchSegment(s)}
                className={cn("flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-colors", on ? "border-leaf-700 bg-leaf-50" : "border-line hover:border-leaf-600/50")}
              >
                <span className={cn("grid size-12 shrink-0 place-items-center rounded-xl", on ? "bg-leaf-700 text-white" : "bg-leaf-50 text-leaf-700")}>
                  <Icon className="size-6" />
                </span>
                <span>
                  <span className="block font-semibold">{rentalSegments[s].label}</span>
                  <span className="text-xs text-muted">
                    From {formatINR(rentalRates[s].S)} {rentalSegments[s].unit}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={segment} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="rounded-2xl border border-line p-6">
              <p className="text-muted">{seg.tagline}</p>
              <p className="mt-5 font-semibold">Rental rates</p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {(["S", "M", "L"] as SizeId[]).map((sz) => (
                  <div key={sz} className="rounded-xl bg-leaf-50 p-4">
                    <p className="text-sm font-semibold">{rentalSizeLabel[sz].name}</p>
                    <p className="text-xs text-muted">{rentalSizeLabel[sz].hint}</p>
                    <p className="mt-2 text-xl font-bold">{formatINR(rates[sz])}</p>
                    <p className="text-[0.7rem] text-muted">{seg.unit}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted">
                Minimum {seg.minQty} plants.{segment === "event" ? ` Delivery, set-up and pick-up: ${formatINR(EVENT_SETUP_FEE)} per event.` : " Longer terms get a discount."}
              </p>
            </div>
            <div className="rounded-2xl bg-leaf-700 p-6 text-white">
              <p className="font-semibold">What&rsquo;s included</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {seg.perks.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>

        {segment === "home" && (
          <div className="mt-6">
            <p className="font-semibold">Home bundles — we pick and style the plants for you</p>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {homeBundles.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setBundle(bundle === b.id ? null : b.id)}
                  aria-pressed={bundle === b.id}
                  className={cn("relative rounded-2xl border-2 p-5 text-left transition-colors", bundle === b.id ? "border-leaf-700 bg-leaf-50" : "border-line hover:border-leaf-600/50")}
                >
                  {b.popular && <span className="absolute -top-2.5 right-4 rounded bg-sun px-2 py-0.5 text-[0.6rem] font-bold uppercase">Popular</span>}
                  <span className="flex items-center justify-between">
                    <span className="font-semibold">{b.name}</span>
                    {bundle === b.id && <CheckCircle2 className="size-5 text-leaf-700" />}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {b.plants} plants · {b.note}
                  </span>
                  <span className="mt-3 block text-2xl font-bold">
                    {formatINR(b.price)}
                    <span className="text-sm font-normal text-muted"> / month</span>
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">Prefer to choose yourself? Pick individual plants below.</p>
          </div>
        )}
      </section>

      <section id="quote" className="container-x scroll-mt-36 pt-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Catalogue */}
          <div>
            <h2 className="section-title">Choose your plants</h2>
            <p className="mt-1 text-sm text-muted">Add plants and quantities — our team will confirm availability and suggest a layout.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {rentable.map((p) => (
                <RentalCard key={p.id} product={p} rates={rates} qtyOf={qtyOf} setQty={setQty} unit={seg.unit} />
              ))}
            </div>
          </div>

          {/* Quote */}
          <aside className="h-fit lg:sticky lg:top-36">
            {sent ? (
              <div className="card p-6 text-center">
                <CheckCircle2 className="mx-auto size-12 text-leaf-600" />
                <p className="mt-3 text-xl font-bold">Quote requested</p>
                <p className="mt-1 text-sm text-muted">
                  Reference <b className="text-ink">{sent}</b>. Our rentals team will call you within one working day with a final quote and layout.
                </p>
                <button
                  onClick={() => {
                    setSent(null);
                    setLines([]);
                    setBundle(null);
                  }}
                  className="btn-outline mt-5 w-full"
                >
                  Start a new quote
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="card overflow-hidden">
                <div className="border-b border-line bg-leaf-50 px-5 py-4">
                  <p className="font-semibold">Your {seg.short.toLowerCase()} rental quote</p>
                  <p className="text-xs text-muted">
                    {plantCount} plant{plantCount === 1 ? "" : "s"} selected
                  </p>
                </div>
                <div className="space-y-4 p-5">
                  {plantCount === 0 ? (
                    <p className={cn("rounded-xl border border-dashed p-4 text-center text-sm", errors.lines ? "border-sale text-sale" : "border-line text-muted")}>
                      {errors.lines ?? "Add plants from the list to build your quote."}
                    </p>
                  ) : (
                    <ul className="max-h-56 space-y-2 overflow-y-auto pr-1 text-sm">
                      {bundle && (
                        <li className="flex items-center justify-between gap-2">
                          <span>{homeBundles.find((b) => b.id === bundle)!.name} bundle</span>
                          <span className="font-semibold">{formatINR(bundlePrice)}</span>
                        </li>
                      )}
                      {lines.map((l) => {
                        const p = products.find((x) => x.id === l.id);
                        return (
                          <li key={`${l.id}-${l.size}`} className="flex items-center justify-between gap-2">
                            <span className="min-w-0 flex-1 truncate">
                              {p?.name} <span className="text-muted">({rentalSizeLabel[l.size].name}) × {l.qty}</span>
                            </span>
                            <span className="font-semibold">{formatINR(rates[l.size] * l.qty)}</span>
                            <button type="button" aria-label="Remove" onClick={() => setQty(l.id, l.size, 0)} className="text-muted hover:text-sale">
                              <Trash2 className="size-3.5" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold">{segment === "event" ? "Event length" : "Rental term"}</span>
                    <select value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm focus:border-leaf-600 focus:outline-none">
                      {seg.durations.map((d) => (
                        <option key={d.value} value={d.value}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <dl className="space-y-1.5 border-t border-line pt-4 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted">Plants</dt>
                      <dd className="font-semibold">{formatINR(gross)}</dd>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-leaf-700">
                        <dt>Term discount ({Math.round(discountRate * 100)}%)</dt>
                        <dd className="font-semibold">− {formatINR(discount)}</dd>
                      </div>
                    )}
                    {setup > 0 && (
                      <div className="flex justify-between">
                        <dt className="text-muted">Delivery, set-up & pick-up</dt>
                        <dd className="font-semibold">{formatINR(setup)}</dd>
                      </div>
                    )}
                    <div className="flex items-baseline justify-between pt-2">
                      <dt className="font-semibold">Estimated {segment === "event" ? `total (${eventDays} day${eventDays > 1 ? "s" : ""})` : "per month"}</dt>
                      <dd className="text-2xl font-bold">{formatINR(total)}</dd>
                    </div>
                  </dl>
                  {short && (
                    <p className="rounded-lg bg-sun/15 px-3 py-2 text-xs text-ink">
                      Minimum order is {seg.minQty} plants for {seg.label.toLowerCase()} — add {seg.minQty - plantCount} more, or send the request and we&rsquo;ll suggest options.
                    </p>
                  )}

                  <div className="grid gap-2.5 border-t border-line pt-4">
                    <Field name="rq-name" label="Your name" autoComplete="name" value={contact.name} onChange={setC("name")} error={errors.name} />
                    {segment !== "home" && <Field name="rq-company" label="Company / event (optional)" autoComplete="organization" value={contact.company} onChange={setC("company")} />}
                    <Field name="rq-phone" label="Mobile number" prefix="+91" inputMode="numeric" autoComplete="tel-national" value={contact.phone} onChange={setC("phone")} error={errors.phone} />
                    <Field name="rq-email" label="Email" type="email" autoComplete="email" value={contact.email} onChange={setC("email")} error={errors.email} />
                    <div className="grid grid-cols-2 gap-2.5">
                      <Field name="rq-city" label="City" autoComplete="address-level2" value={contact.city} onChange={setC("city")} error={errors.city} />
                      <Field name="rq-start" label={segment === "event" ? "Event date" : "Start date"} type="date" value={contact.start} onChange={setC("start")} />
                    </div>
                  </div>
                  <button className="btn-primary w-full">Request my quote</button>
                  <p className="text-center text-xs text-muted">No payment now · a rentals expert will call you</p>
                </div>
              </form>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}

function RentalCard({
  product,
  rates,
  qtyOf,
  setQty,
  unit,
}: {
  product: Product;
  rates: Record<SizeId, number>;
  qtyOf: (id: string, size: SizeId) => number;
  setQty: (id: string, size: SizeId, qty: number) => void;
  unit: string;
}) {
  const sizes = sizeOptions(product);
  const [size, setSize] = useState<SizeId>(sizes.find((s) => s.id === product.size)?.id ?? sizes[0]?.id ?? "M");
  const qty = qtyOf(product.id, size);
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative aspect-[4/3] bg-leaf-50">
        <Image src={img(product.image)} alt={product.name} fill sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 100vw" style={{ objectPosition: product.imageFocal }} className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <Link href={`/plants/${product.id}`} className="text-sm font-semibold hover:text-leaf-700">
          {product.name}
        </Link>
        <div className="mt-2 flex gap-1.5">
          {sizes.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSize(s.id)}
              aria-pressed={size === s.id}
              className={cn("rounded-md border px-2 py-1 text-xs font-semibold", size === s.id ? "border-leaf-700 bg-leaf-700 text-white" : "border-line hover:border-leaf-600")}
            >
              {rentalSizeLabel[s.id].name}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm">
          <b>{formatINR(rates[size])}</b> <span className="text-xs text-muted">{unit}</span>
        </p>
        <div className="mt-auto pt-3">
          {qty === 0 ? (
            <button type="button" onClick={() => setQty(product.id, size, 1)} className="h-9 w-full rounded-lg border-[1.5px] border-leaf-700 text-sm font-bold text-leaf-700 hover:bg-leaf-50">
              Add to quote
            </button>
          ) : (
            <div className="flex h-9 items-center justify-between rounded-lg bg-leaf-700 text-white">
              <button type="button" aria-label={`Fewer ${product.name}`} onClick={() => setQty(product.id, size, qty - 1)} className="grid h-full w-10 place-items-center">
                <Minus className="size-4" />
              </button>
              <span className="text-sm font-bold">{qty} in quote</span>
              <button type="button" aria-label={`More ${product.name}`} onClick={() => setQty(product.id, size, qty + 1)} className="grid h-full w-10 place-items-center">
                <Plus className="size-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
