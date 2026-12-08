"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { maintenancePlans, type MaintenancePlanId } from "@/lib/services";
import { cn, formatINR } from "@/lib/utils";
import { MaintenanceBooking } from "./MaintenanceBooking";

/** Plan cards and the booking widget share the selected plan. */
export function MaintenancePlansAndBooking() {
  const [plan, setPlan] = useState<MaintenancePlanId>("monthly");

  const choose = (id: MaintenancePlanId) => {
    setPlan(id);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section id="plans" className="container-x scroll-mt-36 pt-14">
        <h2 className="section-title">Choose a care plan</h2>
        <p className="mt-1 text-sm text-muted">Prices for a balcony of up to 100 sq ft. Larger spaces are priced in the next step.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {maintenancePlans.map((p) => (
            <div key={p.id} className={cn("relative flex flex-col rounded-2xl border-2 bg-white p-6", p.popular ? "border-leaf-700 shadow-lift" : "border-line")}>
              {p.popular && <span className="absolute -top-3 left-6 rounded-md bg-leaf-700 px-2.5 py-1 text-xs font-bold text-white">Most popular</span>}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted">{p.visits}</p>
              <p className="mt-4">
                <span className="text-3xl font-bold">{formatINR(p.price)}</span> <span className="text-sm text-muted">{p.per}</span>
              </p>
              <ul className="mt-5 flex-1 space-y-2 text-sm">
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-leaf-600" /> {i}
                  </li>
                ))}
              </ul>
              <button onClick={() => choose(p.id)} className={cn("mt-6", p.popular ? "btn-primary" : "btn-outline")}>
                Book {p.name.toLowerCase()}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="book" className="container-x scroll-mt-36 pt-14">
        <h2 className="section-title">Book your gardener</h2>
        <p className="mt-1 text-sm text-muted">Takes about two minutes. No payment needed until after the visit.</p>
        <div className="mt-6">
          <MaintenanceBooking planId={plan} onPlanChange={setPlan} />
        </div>
      </section>
    </>
  );
}
