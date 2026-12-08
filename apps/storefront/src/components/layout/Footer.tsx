"use client";

import { Check, Clock, Headphones, Leaf, Mail, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { footerNav, site } from "@/lib/site";
import { formatINR } from "@/lib/utils";
import { Logo } from "./Header";

const TRUST = [
  { icon: Truck, title: "Pan-India delivery", body: `Free above ${formatINR(site.freeDeliveryAbove)}` },
  { icon: ShieldCheck, title: "30-day guarantee", body: "Healthy plants, or we replace them" },
  { icon: Leaf, title: "Nursery grown", body: `Raised by us since ${site.established}` },
  { icon: Headphones, title: "Plant experts", body: "Help on WhatsApp, for life" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <footer className="mt-16 bg-leaf-900 text-white/80">
      <div className="border-b border-white/10">
        <div className="container-x grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10">
                <Icon className="size-5 text-white" />
              </span>
              <span>
                <span className="block font-semibold text-white">{title}</span>
                <span className="text-sm">{body}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-12 py-12 lg:grid-cols-[1.2fr_2.4fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            A family nursery since {site.established}. {site.acres} acres of plants raised with care — now delivered across India, rented to offices and
            looked after in your garden.
          </p>
          <form
            className="mt-6 max-w-sm"
            onSubmit={(e) => {
              e.preventDefault();
              if (/^\S+@\S+\.\S+$/.test(email)) setJoined(true);
            }}
          >
            <p className="text-sm font-semibold text-white">Get care tips & 10% off your first order</p>
            {joined ? (
              <p className="mt-3 flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm text-white">
                <Check className="size-4" /> You&rsquo;re subscribed — check your inbox.
              </p>
            ) : (
              <div className="mt-3 flex overflow-hidden rounded-xl bg-white">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 flex-1 px-4 text-sm text-ink placeholder:text-muted focus:outline-none"
                />
                <button className="m-1 rounded-lg bg-leaf-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-leaf-600">Subscribe</button>
              </div>
            )}
          </form>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerNav.map((col) => (
            <div key={col.title}>
              <p className="font-semibold text-white">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container-x grid gap-4 border-t border-white/10 py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 size-4 shrink-0" /> {site.address.join(", ")}
        </p>
        <p className="flex items-center gap-2">
          <Clock className="size-4 shrink-0" /> {site.hours}
        </p>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
          <Phone className="size-4 shrink-0" /> {site.phone}
        </a>
        <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
          <Mail className="size-4 shrink-0" /> {site.email}
        </a>
      </div>

      <div className="bg-black/20">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-4 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <span className="text-white/60">We accept</span>
            {["UPI", "Visa", "Mastercard", "RuPay", "Net banking", "COD"].map((m) => (
              <span key={m} className="rounded bg-white/10 px-2 py-0.5 font-semibold text-white/90">
                {m}
              </span>
            ))}
          </p>
          <div className="flex gap-4">
            {[
              ["Instagram", site.social.instagram],
              ["YouTube", site.social.youtube],
              ["WhatsApp", site.whatsapp],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
