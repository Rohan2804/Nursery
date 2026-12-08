"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CalendarDays, Check, CheckCircle2, Clock, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Field } from "@/components/checkout/fields";
import { saveServiceRequest } from "@/lib/account-store";
import { gardenSizes, isServiceable, maintenanceAddOns, maintenancePlans, round10, TIME_SLOTS, type MaintenancePlanId } from "@/lib/services";
import { cn, formatINR } from "@/lib/utils";

type Contact = { name: string; phone: string; email: string; address: string; pincode: string };
const STEPS = ["Plan", "Schedule", "Address", "Confirm"];

function nextDays(n: number) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  });
}

/** Four-step garden maintenance booking with a live price summary. */
export function MaintenanceBooking({ planId, onPlanChange }: { planId: MaintenancePlanId; onPlanChange: (p: MaintenancePlanId) => void }) {
  const [step, setStep] = useState(0);
  const setPlanId = onPlanChange;
  const [sizeId, setSizeId] = useState<(typeof gardenSizes)[number]["id"]>("balcony");
  const [addOns, setAddOns] = useState<string[]>([]);
  const days = useMemo(() => nextDays(14), []);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string>(TIME_SLOTS[0]);
  const [contact, setContact] = useState<Contact>({ name: "", phone: "", email: "", address: "", pincode: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Contact, string>>>({});
  const [payment, setPayment] = useState<"now" | "after">("after");
  const [done, setDone] = useState<null | { id: string }>(null);
  const [submitting, setSubmitting] = useState(false);

  const plan = maintenancePlans.find((p) => p.id === planId)!;
  const size = gardenSizes.find((s) => s.id === sizeId)!;
  const base = round10(plan.price * size.factor);
  const extras = maintenanceAddOns.filter((a) => addOns.includes(a.id));
  const total = base + extras.reduce((n, a) => n + a.price, 0);
  const dateLabel = days[day].toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

  const validate = () => {
    const e: typeof errors = {};
    if (contact.name.trim().length < 2) e.name = "Enter your name";
    if (!/^[6-9]\d{9}$/.test(contact.phone)) e.phone = "Enter a 10-digit mobile number";
    if (contact.email && !/^\S+@\S+\.\S+$/.test(contact.email)) e.email = "Enter a valid email";
    if (contact.address.trim().length < 8) e.address = "Enter your full address";
    if (!/^[1-9]\d{5}$/.test(contact.pincode)) e.pincode = "Enter a 6-digit pincode";
    else if (!isServiceable(contact.pincode)) e.pincode = "We don't serve this pincode yet — call us and we'll try to help";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const set = (k: keyof Contact) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = k === "phone" || k === "pincode" ? e.target.value.replace(/\D/g, "") : e.target.value;
    setContact((c) => ({ ...c, [k]: v }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  // Payment / scheduling backend hand-off goes here. For now the booking is confirmed locally.
  const confirm = () => {
    setSubmitting(true);
    setTimeout(() => {
      const id = `GM-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      saveServiceRequest({
        id,
        kind: "maintenance",
        createdAt: new Date().toISOString(),
        title: `${plan.name} · ${size.label}`,
        date: days[day].toISOString(),
        slot,
        phone: contact.phone,
        name: contact.name,
        address: `${contact.address}, ${contact.pincode}`,
        total,
        summary: [plan.visits, ...extras.map((a) => a.label), payment === "now" ? "Paid online" : "Pay after visit"],
        status: "confirmed",
      });
      setDone({ id });
      setSubmitting(false);
    }, 900);
  };

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card mx-auto max-w-xl p-8 text-center">
        <CheckCircle2 className="mx-auto size-14 text-leaf-600" />
        <h3 className="mt-4 text-2xl font-bold">Your gardener is booked!</h3>
        <p className="mt-2 text-muted">
          Booking <b className="text-ink">{done.id}</b> · {dateLabel}, {slot}
        </p>
        <p className="mt-4 text-sm text-muted">
          We&rsquo;ll confirm your gardener&rsquo;s name on WhatsApp ({contact.phone}) the evening before. You can see this booking under{" "}
          <Link href="/account" className="font-semibold text-leaf-700 underline">
            My account
          </Link>
          .
        </p>
        <button onClick={() => (setDone(null), setStep(0))} className="btn-outline mt-6">
          Book another visit
        </button>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="card overflow-hidden">
        <ol className="flex border-b border-line" aria-label="Booking steps">
          {STEPS.map((s, i) => (
            <li
              key={s}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 py-3.5 text-xs font-bold sm:text-sm",
                i === step ? "border-b-2 border-leaf-700 text-leaf-700" : i < step ? "text-leaf-600" : "text-muted",
              )}
            >
              <span className={cn("grid size-6 place-items-center rounded-full text-[0.7rem]", i < step ? "bg-leaf-600 text-white" : i === step ? "bg-leaf-700 text-white" : "bg-leaf-50")}>
                {i < step ? <Check className="size-3.5" /> : i + 1}
              </span>
              <span className="hidden sm:inline">{s}</span>
            </li>
          ))}
        </ol>

        <div className="p-5 sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}>
              {step === 0 && (
                <div className="space-y-7">
                  <fieldset>
                    <legend className="font-semibold">Choose a plan</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {maintenancePlans.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPlanId(p.id)}
                          aria-pressed={planId === p.id}
                          className={cn("relative rounded-xl border-2 p-4 text-left transition-colors", planId === p.id ? "border-leaf-700 bg-leaf-50" : "border-line hover:border-leaf-600/50")}
                        >
                          {p.popular && <span className="absolute -top-2.5 right-3 rounded bg-sun px-2 py-0.5 text-[0.6rem] font-bold uppercase">Popular</span>}
                          <span className="block font-semibold">{p.name}</span>
                          <span className="mt-1 block text-lg font-bold">{formatINR(round10(p.price * size.factor))}</span>
                          <span className="block text-xs text-muted">
                            {p.per} · {p.visits}
                          </span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="font-semibold">Garden size</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {gardenSizes.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setSizeId(g.id)}
                          aria-pressed={sizeId === g.id}
                          className={cn("rounded-xl border-2 p-4 text-left transition-colors", sizeId === g.id ? "border-leaf-700 bg-leaf-50" : "border-line hover:border-leaf-600/50")}
                        >
                          <span className="block font-semibold">{g.label}</span>
                          <span className="block text-xs text-muted">{g.hint}</span>
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-muted">Larger than 1,500 sq ft? Our landscaping team will quote — <Link href="/landscaping#consult" className="font-semibold text-leaf-700 underline">request a visit</Link>.</p>
                  </fieldset>
                  <fieldset>
                    <legend className="font-semibold">Add-ons (optional)</legend>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {maintenanceAddOns.map((a) => {
                        const on = addOns.includes(a.id);
                        return (
                          <label key={a.id} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition-colors", on ? "border-leaf-700 bg-leaf-50" : "border-line")}>
                            <input type="checkbox" checked={on} onChange={() => setAddOns(on ? addOns.filter((x) => x !== a.id) : [...addOns, a.id])} className="size-4 accent-leaf-700" />
                            <span className="flex-1 text-sm font-medium">{a.label}</span>
                            <span className="text-sm font-bold">+{formatINR(a.price)}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-7">
                  <fieldset>
                    <legend className="font-semibold">Pick a date for the first visit</legend>
                    <div className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
                      {days.map((d, i) => (
                        <button
                          key={d.toISOString()}
                          type="button"
                          onClick={() => setDay(i)}
                          aria-pressed={day === i}
                          className={cn("flex w-[72px] shrink-0 flex-col items-center rounded-xl border-2 py-3 transition-colors", day === i ? "border-leaf-700 bg-leaf-700 text-white" : "border-line hover:border-leaf-600/50")}
                        >
                          <span className="text-xs uppercase opacity-80">{d.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                          <span className="text-xl font-bold">{d.getDate()}</span>
                          <span className="text-xs opacity-80">{d.toLocaleDateString("en-IN", { month: "short" })}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="font-semibold">Time slot</legend>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {TIME_SLOTS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSlot(t)}
                          aria-pressed={slot === t}
                          className={cn("rounded-xl border-2 px-3 py-3 text-sm font-semibold transition-colors", slot === t ? "border-leaf-700 bg-leaf-50 text-leaf-800" : "border-line hover:border-leaf-600/50")}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  {planId !== "single" && (
                    <p className="rounded-xl bg-leaf-50 p-4 text-sm text-ink/80">
                      Following visits are scheduled every two weeks on the same day and time. You can reschedule any visit on WhatsApp.
                    </p>
                  )}
                </div>
              )}

              {step === 2 && (
                <form
                  id="maintenance-address"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (validate()) setStep(3);
                  }}
                  className="grid gap-3 sm:grid-cols-2"
                >
                  <Field name="gm-name" label="Full name" autoComplete="name" value={contact.name} onChange={set("name")} error={errors.name} />
                  <Field name="gm-phone" label="Mobile number" prefix="+91" inputMode="numeric" maxLength={10} autoComplete="tel-national" value={contact.phone} onChange={set("phone")} error={errors.phone} />
                  <Field name="gm-email" label="Email (optional)" type="email" autoComplete="email" value={contact.email} onChange={set("email")} error={errors.email} className="sm:col-span-2" />
                  <Field name="gm-address" label="House / flat, building, street, area" autoComplete="street-address" value={contact.address} onChange={set("address")} error={errors.address} className="sm:col-span-2" />
                  <Field name="gm-pincode" label="Pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={contact.pincode} onChange={set("pincode")} error={errors.pincode} />
                  <p className="flex items-center gap-2 self-center text-xs text-muted">
                    <MapPin className="size-4 text-leaf-700" /> Currently serving Pune, Mumbai, Bengaluru and Delhi NCR.
                  </p>
                </form>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <dl className="grid gap-4 rounded-xl bg-leaf-50 p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-muted">Plan</dt>
                      <dd className="font-semibold">
                        {plan.name} · {size.label}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">First visit</dt>
                      <dd className="font-semibold">
                        {dateLabel}, {slot}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-muted">Address</dt>
                      <dd className="font-semibold">
                        {contact.name}, {contact.address}, {contact.pincode} · +91 {contact.phone}
                      </dd>
                    </div>
                  </dl>
                  <fieldset>
                    <legend className="font-semibold">Payment</legend>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {[
                        { id: "after" as const, label: "Pay after the visit", hint: "UPI or cash to your gardener" },
                        { id: "now" as const, label: "Pay now online", hint: "UPI, cards & net banking" },
                      ].map((p) => (
                        <label key={p.id} className={cn("flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4", payment === p.id ? "border-leaf-700 bg-leaf-50" : "border-line")}>
                          <input type="radio" name="gm-payment" checked={payment === p.id} onChange={() => setPayment(p.id)} className="mt-1 size-4 accent-leaf-700" />
                          <span>
                            <span className="block font-semibold">{p.label}</span>
                            <span className="text-xs text-muted">{p.hint}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-5">
            {step > 0 ? (
              <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink">
                <ArrowLeft className="size-4" /> Back
              </button>
            ) : (
              <span />
            )}
            {step < 2 && (
              <button type="button" onClick={() => setStep(step + 1)} className="btn-primary">
                Continue
              </button>
            )}
            {step === 2 && (
              <button type="submit" form="maintenance-address" className="btn-primary">
                Review booking
              </button>
            )}
            {step === 3 && (
              <button type="button" onClick={confirm} disabled={submitting} className="btn-primary">
                {submitting ? "Booking…" : payment === "now" ? `Pay ${formatINR(total)} & book` : "Confirm booking"}
              </button>
            )}
          </div>
        </div>
      </div>

      <aside className="card h-fit p-5 lg:sticky lg:top-36">
        <p className="font-semibold">Booking summary</p>
        <dl className="mt-4 space-y-2.5 text-sm">
          <Row label={`${plan.name} (${size.label})`} value={formatINR(base)} />
          {extras.map((a) => (
            <Row key={a.id} label={a.label} value={formatINR(a.price)} />
          ))}
          <Row label="Visit charges" value="Free" />
        </dl>
        <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
          <span className="font-semibold">Total</span>
          <span className="text-2xl font-bold">{formatINR(total)}</span>
        </div>
        <p className="mt-1 text-xs text-muted">
          {plan.per}, incl. taxes{plan.id !== "single" ? " · cancel anytime" : ""}
        </p>
        <ul className="mt-5 space-y-2 border-t border-line pt-4 text-xs text-muted">
          <li className="flex items-center gap-2">
            <CalendarDays className="size-4 text-leaf-700" /> {dateLabel}
          </li>
          <li className="flex items-center gap-2">
            <Clock className="size-4 text-leaf-700" /> {slot}
          </li>
          <li className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-leaf-700" /> Trained, verified gardeners
          </li>
        </ul>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
