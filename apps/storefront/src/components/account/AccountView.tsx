"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Heart, LogOut, MapPin, Package, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Field } from "@/components/checkout/fields";
import { useCart } from "@/components/providers/CartProvider";
import { Button } from "@/components/ui/Button";
import { useOrders, useProfile, useServiceRequests } from "@/lib/account-store";
import { formatINR } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { OrderTimeline } from "./OrderTimeline";

const TABS = [
  { id: "orders", label: "Orders", icon: Package },
  { id: "services", label: "Services", icon: CalendarCheck },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "profile", label: "Profile", icon: User },
] as const;

export function AccountView() {
  const { profile, ready, signOut } = useProfile();
  if (!ready) return <div className="h-96" />;
  return profile ? <Dashboard name={profile.name} phone={profile.phone} email={profile.email} onSignOut={signOut} /> : <SignIn />;
}

/* Phone + OTP sign-in. DEMO: no SMS is sent; any 6-digit code is accepted until an auth provider is connected. */
function SignIn() {
  const { signIn } = useProfile();
  const [step, setStep] = useState<"phone" | "otp" | "details">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (step === "phone") {
      if (!/^[6-9]\d{9}$/.test(phone)) return setError("Enter a valid 10-digit mobile number");
      setStep("otp");
    } else if (step === "otp") {
      if (!/^\d{6}$/.test(otp)) return setError("Enter the 6-digit code");
      setStep("details");
    } else {
      if (name.trim().length < 2) return setError("Please tell us your name");
      signIn({ name: name.trim(), phone, email: email.trim() });
    }
  };

  return (
    <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[32px] border border-line lg:grid-cols-2">
      <div className="flex flex-col justify-between bg-white p-10">
        <div>
          <p className="eyebrow text-leaf-700">Your Nakshatra account</p>
          <h2 className="mt-5 text-2xl font-bold leading-tight">
            Your plants, <span className="text-leaf-700">all in one place.</span>
          </h2>
        </div>
        <ul className="mt-10 space-y-3 text-sm text-ink/70">
          <li>— Track orders and delivery slots</li>
          <li>— Save addresses for faster checkout</li>
          <li>— Keep your wishlist across visits</li>
          <li>— Care reminders for the plants you own</li>
        </ul>
      </div>
      <div className="bg-paper p-8 text-ink sm:p-10">
        <AnimatePresence mode="wait">
          <motion.form key={step} onSubmit={next} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }} noValidate>
            <h3 className="text-xl font-semibold">{step === "phone" ? "Sign in or join" : step === "otp" ? "Enter the code" : "Nice to meet you"}</h3>
            <p className="mt-2 text-sm text-ink/60">
              {step === "phone" && "We'll send a one-time code to your mobile."}
              {step === "otp" && `Sent to +91 ${phone}. `}
              {step === "otp" && (
                <button type="button" onClick={() => setStep("phone")} className="font-semibold text-leaf-700 underline underline-offset-4">
                  Change
                </button>
              )}
              {step === "details" && "Just a couple of details to finish."}
            </p>
            <div className="mt-8 space-y-3">
              {step === "phone" && (
                <Field name="phone" label="Mobile number" prefix="+91" inputMode="numeric" maxLength={10} autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} error={error ?? undefined} />
              )}
              {step === "otp" && (
                <Field name="otp" label="6-digit code" inputMode="numeric" maxLength={6} autoComplete="one-time-code" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} error={error ?? undefined} />
              )}
              {step === "details" && (
                <>
                  <Field name="name" label="Full name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={error ?? undefined} />
                  <Field name="email" type="email" label="Email (optional)" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </>
              )}
            </div>
            <button className="mt-6 h-14 w-full rounded-xl bg-leaf-700 font-bold text-white transition-colors hover:bg-leaf-800">
              {step === "phone" ? "Send code" : step === "otp" ? "Verify" : "Create account"}
            </button>
            <p className="mt-6 rounded-xl bg-ink/[0.05] p-3 text-xs text-ink/55">
              Preview mode: no SMS is sent and any 6-digit code works. Account data stays in this browser until sign-in is connected to a backend.
            </p>
          </motion.form>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Dashboard({ name, phone, email, onSignOut }: { name: string; phone: string; email: string; onSignOut: () => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("orders");
  const { orders } = useOrders();
  const { wishlist } = useCart();
  const mine = orders.filter((o) => o.phone === phone);
  const { requests } = useServiceRequests();
  const myRequests = requests.filter((r) => r.phone === phone);
  const addresses = [...new Set(mine.map((o) => o.address))];

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      <aside>
        <p className="text-xl font-semibold leading-tight">
          Hello, <span className="text-leaf-700">{name.split(" ")[0]}.</span>
        </p>
        <p className="mt-2 text-sm text-ink/55">+91 {phone}</p>
        <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Account">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-current={tab === id}
              className={cn("flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors", tab === id ? "bg-leaf-700 text-white" : "text-ink/70 hover:bg-leaf-50")}
            >
              <Icon className="size-4" /> {label}
            </button>
          ))}
          <Link href="/wishlist" className="flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-ink/70 hover:bg-leaf-50">
            <Heart className="size-4" /> Wishlist <span className="ml-auto text-ink/40">{wishlist.length}</span>
          </Link>
          <button onClick={onSignOut} className="flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-ink/50 hover:bg-leaf-50">
            <LogOut className="size-4" /> Sign out
          </button>
        </nav>
      </aside>

      <div>
        {tab === "orders" &&
          (mine.length === 0 ? (
            <Empty title="No orders yet" body="When you place an order with this mobile number, it will appear here.">
              <Button href="/plants">Start shopping</Button>
            </Empty>
          ) : (
            <div className="space-y-6">
              {mine.map((o) => (
                <OrderTimeline key={o.id} order={o} />
              ))}
            </div>
          ))}
        {tab === "services" &&
          (myRequests.length === 0 ? (
            <Empty title="No service bookings yet" body="Garden maintenance visits and plant rental quotes made with this mobile number appear here.">
              <Button href="/garden-maintenance">Book a gardener</Button>
            </Empty>
          ) : (
            <ul className="space-y-4">
              {myRequests.map((r) => (
                <li key={r.id} className="card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-leaf-700">{r.kind === "maintenance" ? "Garden maintenance" : "Plant rental"} · {r.id}</p>
                      <p className="mt-1 font-semibold">{r.title}</p>
                      {r.date && (
                        <p className="text-sm text-muted">
                          {new Date(r.date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
                          {r.slot ? `, ${r.slot}` : ""}
                        </p>
                      )}
                    </div>
                    <span className={cn("rounded-full px-3 py-1 text-xs font-bold", r.status === "confirmed" ? "bg-leaf-100 text-leaf-800" : "bg-sun/20 text-ink")}>
                      {r.status === "confirmed" ? "Confirmed" : "Quote requested"}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-0.5 text-sm text-muted">
                    {r.summary.filter(Boolean).map((x) => (
                      <li key={x}>• {x}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm font-semibold">{r.kind === "maintenance" ? "Total" : "Estimate"}: {formatINR(r.total)}</p>
                </li>
              ))}
            </ul>
          ))}
        {tab === "addresses" &&
          (addresses.length === 0 ? (
            <Empty title="No saved addresses" body="Addresses you use at checkout are saved here automatically." />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {addresses.map((a, i) => (
                <div key={a} className="rounded-[24px] border border-line p-6">
                  <p className="eyebrow text-muted">{i === 0 ? "Default" : `Address ${i + 1}`}</p>
                  <p className="mt-3 font-semibold">{name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{a}</p>
                </div>
              ))}
            </div>
          ))}
        {tab === "profile" && (
          <dl className="grid max-w-xl gap-4 rounded-[24px] border border-line p-8 text-sm">
            <div>
              <dt className="text-ink/50">Name</dt>
              <dd className="mt-1 text-lg">{name}</dd>
            </div>
            <div>
              <dt className="text-ink/50">Mobile</dt>
              <dd className="mt-1 text-lg">+91 {phone}</dd>
            </div>
            <div>
              <dt className="text-ink/50">Email</dt>
              <dd className="mt-1 text-lg">{email || "—"}</dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}

function Empty({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-[28px] border border-line px-6 py-20 text-center">
      <p className="text-xl font-semibold">{title}</p>
      <p className="mt-3 max-w-sm text-ink/60">{body}</p>
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}
