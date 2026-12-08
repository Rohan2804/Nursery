import type { PreferenceIconName } from "@/components/site/PreferenceIcon";
// Brand configuration — change the name, story, contact details and domain here.
export const site = {
  name: "Nakshatra",
  legalName: "Nakshatra Nursery",
  tagline: "House of Plants",
  // Production domain — used for canonical URLs, sitemap and social cards.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nakshatra.in",
  description:
    "Hand-raised indoor plants, outdoor plants and landscaping from our 12-acre nursery, family-run since 1994. Delivered fresh across India with a 30-day happiness guarantee.",
  established: 1994,
  acres: 12,
  varieties: 1200,
  gardens: 50000,
  freeDeliveryAbove: 1999,
  address: ["Nakshatra Nursery, Survey No. 42", "Nursery Road, Your City 411000"],
  addressParts: { street: "Survey No. 42, Nursery Road", city: "Your City", region: "Maharashtra", postalCode: "411000", country: "IN" },
  geo: { lat: 18.5204, lng: 73.8567 },
  mapsUrl: "https://maps.google.com/?q=18.5204,73.8567",
  hours: "Open daily · 8:00 am – 7:30 pm",
  openingHours: { opens: "08:00", closes: "19:30" },
  phone: "+91 98765 43210",
  whatsapp: "https://wa.me/919876543210",
  email: "hello@nakshatra.in",
  social: {
    instagram: "https://instagram.com/nakshatra",
    youtube: "https://youtube.com/@nakshatra",
    pinterest: "https://pinterest.com/nakshatra",
  },
  // Turn on only once ratings come from real, verified customer reviews.
  publishRatingsInStructuredData: false,
} as const;

export const nav = [
  { label: "Plants", href: "/plants", menu: "plants" },
  { label: "Pots & Planters", href: "/shop/pots-planters" },
  { label: "Seeds", href: "/shop/seeds" },
  { label: "Garden Care", href: "/shop", menu: "garden" },
  { label: "Shop by preference", href: "/#preferences", menu: "preferences" },
  { label: "Gifting", href: "/collections/plant-gifts" },
  { label: "Rent Plants", href: "/rent-plants", badge: "New" },
  { label: "Garden Maintenance", href: "/garden-maintenance" },
] as const;

/** Secondary links shown in the slim top bar (and the mobile menu). */
export const utilityNav = [
  { label: "Landscaping", href: "/landscaping" },
  { label: "Care guides", href: "/care-guides" },
  { label: "Track order", href: "/track-order" },
  { label: "Visit nursery", href: "/visit" },
] as const;

/** Preference-led shopping — shown in the header, homepage and shop. */
export const preferences = [
  { slug: "easy-care-plants", label: "For beginners", note: "Forgiving, hard-to-kill plants", icon: "beginners" },
  { slug: "pet-friendly-plants", label: "Pet friendly", note: "Safe around cats and dogs", icon: "pet" },
  { slug: "low-light-plants", label: "Low light", note: "Dim rooms and corridors", icon: "lowLight" },
  { slug: "air-purifying-plants", label: "Air purifying", note: "Fresher-feeling rooms", icon: "air" },
  { slug: "full-sun-plants", label: "Sunny balconies", note: "Love direct sunshine", icon: "sun" },
  { slug: "plant-gifts", label: "Gifting", note: "Wrapped with a hand-written note", icon: "gift" },
] as const satisfies readonly { slug: string; label: string; note: string; icon: PreferenceIconName }[];

export const footerNav = [
  {
    title: "Shop",
    links: [
      { label: "All plants", href: "/plants" },
      { label: "Indoor plants", href: "/collections/indoor-plants" },
      { label: "Outdoor & garden", href: "/collections/outdoor-plants" },
      { label: "Plants for beginners", href: "/collections/easy-care-plants" },
      { label: "Pet-friendly plants", href: "/collections/pet-friendly-plants" },
      { label: "Plant gifts", href: "/collections/plant-gifts" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Rent plants", href: "/rent-plants" },
      { label: "Garden maintenance", href: "/garden-maintenance" },
      { label: "Landscaping", href: "/landscaping" },
      { label: "Plant finder quiz", href: "/#finder" },
      { label: "Visit the nursery", href: "/visit" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Track your order", href: "/track-order" },
      { label: "Delivery & returns", href: "/shipping-returns" },
      { label: "FAQs", href: "/faq" },
      { label: "Plant care guides", href: "/care-guides" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our story", href: "/about" },
      { label: "My account", href: "/account" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms & conditions", href: "/terms" },
    ],
  },
] as const;
