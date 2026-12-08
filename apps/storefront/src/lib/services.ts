// Plant rental and garden-maintenance offers.
// ⚠️ All prices here are PLACEHOLDERS — set your real rates before launch.
import type { SizeId } from "@vanam/catalog";

/* ---------------------------------------------------------------- rentals */

export type RentalSegment = "office" | "event" | "home";

export const rentalSegments: Record<
  RentalSegment,
  { label: string; short: string; tagline: string; unit: string; minQty: number; perks: string[]; durations: { value: number; label: string }[] }
> = {
  office: {
    label: "Offices & businesses",
    short: "Office",
    tagline: "Biophilic workspaces, lobbies, cafés and hotels — designed, delivered and looked after by our team.",
    unit: "per plant / month",
    minQty: 10,
    perks: ["Free design consultation & site visit", "Planters, delivery & styling included", "Fortnightly care visits by our gardeners", "Free swaps if a plant isn't thriving", "Seasonal refresh every quarter"],
    durations: [
      { value: 6, label: "6 months" },
      { value: 12, label: "12 months (save 10%)" },
      { value: 24, label: "24 months (save 15%)" },
    ],
  },
  event: {
    label: "Events & weddings",
    short: "Event",
    tagline: "Lush décor for weddings, launches, conferences and shoots — delivered, set up and collected.",
    unit: "per plant / event (up to 3 days)",
    minQty: 10,
    perks: ["Delivery, set-up and pick-up included", "Décor planters in your colour theme", "On-site styling by our team", "Healthy, show-ready specimens", "Last-minute bookings welcome"],
    durations: [
      { value: 1, label: "1 day" },
      { value: 2, label: "2 days" },
      { value: 3, label: "3 days" },
    ],
  },
  home: {
    label: "Homes",
    short: "Home",
    tagline: "Greenery without the commitment — monthly plans with care visits and fresh plants every season.",
    unit: "per plant / month",
    minQty: 5,
    perks: ["Plants, planters & delivery included", "Monthly care visit", "Swap plants every season", "Pause or cancel with 30 days' notice", "WhatsApp plant doctor"],
    durations: [
      { value: 3, label: "3 months" },
      { value: 6, label: "6 months (save 5%)" },
      { value: 12, label: "12 months (save 10%)" },
    ],
  },
};

/** Rental rate by plant size, per segment (₹). */
export const rentalRates: Record<RentalSegment, Record<SizeId, number>> = {
  office: { S: 149, M: 249, L: 449 },
  event: { S: 99, M: 199, L: 399 },
  home: { S: 129, M: 219, L: 399 },
};

export const rentalSizeLabel: Record<SizeId, { name: string; hint: string }> = {
  S: { name: "Desk", hint: "Tabletop, up to 35 cm" },
  M: { name: "Floor", hint: "Floor standing, up to 90 cm" },
  L: { name: "Statement", hint: "Large feature, 1.2 m+" },
};

/** Long-term discount by duration. */
export const durationDiscount = (segment: RentalSegment, months: number) =>
  segment === "event" ? 0 : months >= 24 ? 0.15 : months >= 12 ? 0.1 : segment === "home" && months >= 6 ? 0.05 : 0;

export const homeBundles = [
  { id: "starter", name: "Starter", plants: 5, price: 999, note: "A desk plant for every room" },
  { id: "home", name: "Home", plants: 10, price: 1799, note: "Living room statement + bedroom greens", popular: true },
  { id: "jungle", name: "Urban jungle", plants: 18, price: 2999, note: "Floor-to-ceiling green, every room" },
];

export const EVENT_SETUP_FEE = 1500;

/* ---------------------------------------------------------------- maintenance */

export type MaintenancePlanId = "single" | "monthly" | "quarterly";

export const maintenancePlans: {
  id: MaintenancePlanId;
  name: string;
  price: number;
  per: string;
  visits: string;
  popular?: boolean;
  includes: string[];
}[] = [
  {
    id: "single",
    name: "One-time visit",
    price: 699,
    per: "per visit",
    visits: "1 visit · up to 90 minutes",
    includes: ["Pruning & deadheading", "Weeding & soil loosening", "Organic feed for up to 15 pots", "Pest & disease check", "Clean-up after work"],
  },
  {
    id: "monthly",
    name: "Monthly care",
    price: 1499,
    per: "per month",
    visits: "2 visits every month",
    popular: true,
    includes: ["Everything in one-time visit", "Fortnightly visits by the same gardener", "Seasonal fertiliser plan", "Free pest treatment", "Photo care report on WhatsApp"],
  },
  {
    id: "quarterly",
    name: "Quarterly care",
    price: 3999,
    per: "per quarter",
    visits: "6 visits over 3 months · save 11%",
    includes: ["Everything in monthly care", "Repotting of up to 5 plants", "Soil top-up & mulching", "Priority scheduling", "Plant replacement advice"],
  },
];

export const gardenSizes = [
  { id: "balcony", label: "Balcony", hint: "Up to 100 sq ft · ~15 pots", factor: 1 },
  { id: "terrace", label: "Terrace / small garden", hint: "100–500 sq ft", factor: 1.6 },
  { id: "garden", label: "Large garden", hint: "500–1,500 sq ft", factor: 2.5 },
] as const;

export const maintenanceAddOns = [
  { id: "repot", label: "Repotting (up to 5 pots)", price: 399 },
  { id: "feed", label: "Premium soil & fertiliser top-up", price: 299 },
  { id: "pest", label: "Deep pest treatment", price: 399 },
  { id: "lawn", label: "Lawn mowing & edging", price: 499 },
] as const;

export const TIME_SLOTS = ["8 – 10 am", "10 am – 12 pm", "2 – 4 pm", "4 – 6 pm"] as const;

/** Pincode prefixes where gardeners are currently available. Placeholder — set your service area. */
export const SERVICE_PINCODE_PREFIXES = ["411", "412", "400", "560", "110", "122", "201"];
export const isServiceable = (pin: string) => /^[1-9]\d{5}$/.test(pin) && SERVICE_PINCODE_PREFIXES.some((p) => pin.startsWith(p));

export const round10 = (n: number) => Math.round(n / 10) * 10;
