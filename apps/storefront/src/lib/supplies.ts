// Garden store — everything that isn't a plant: pots, soil, feed, seeds, tools and more.
// ⚠️ Products and prices here are PLACEHOLDERS until they are managed in the admin.
// Items reuse the plant `Product` shape so the cart, checkout and orders work unchanged;
// their image is an illustration key ("art:<name>") until real photos are uploaded.

import type { Product } from "@vanam/catalog";
import type { IllustrationName } from "@/components/site/Illustration";

export type SupplyCategoryId = "pots-planters" | "soils" | "fertilisers" | "seeds" | "garden-tools" | "watering" | "pest-control" | "garden-decor";

export type SupplyCategory = {
  slug: SupplyCategoryId;
  label: string;
  short: string;
  blurb: string;
  intro: string;
  art: IllustrationName;
  /** Soft background tint for the category tile. */
  tint: string;
};

export const supplyCategories: SupplyCategory[] = [
  {
    slug: "pots-planters",
    label: "Pots & Planters",
    short: "Pots",
    blurb: "Terracotta, ceramic and self-watering",
    intro: "Breathable terracotta, glazed ceramic, self-watering and hanging planters — sized to fit our plants perfectly.",
    art: "pots",
    tint: "#fbefe4",
  },
  {
    slug: "soils",
    label: "Soils & Potting Mixes",
    short: "Soils",
    blurb: "Mixes made in our nursery",
    intro: "The same potting mixes our gardeners use every day — airy, nutrient-rich and blended for indoor plants, succulents and edibles.",
    art: "soil",
    tint: "#f3ebe2",
  },
  {
    slug: "fertilisers",
    label: "Fertilisers & Plant Food",
    short: "Fertilisers",
    blurb: "Organic feeds for every season",
    intro: "Gentle, organic plant food to keep leaves glossy and roots strong — liquid feeds, slow-release granules and tonics.",
    art: "feed",
    tint: "#eef5e6",
  },
  {
    slug: "seeds",
    label: "Seeds & Grow Kits",
    short: "Seeds",
    blurb: "Herbs, flowers and microgreens",
    intro: "High-germination seeds and beginner-friendly grow kits for herbs, seasonal flowers, vegetables and microgreens.",
    art: "seeds",
    tint: "#fdf4dc",
  },
  {
    slug: "garden-tools",
    label: "Garden Tools",
    short: "Garden tools",
    blurb: "Trowels, pruners and gloves",
    intro: "Sturdy hand tools that make potting, pruning and repotting a pleasure.",
    art: "tools",
    tint: "#eaf0ee",
  },
  {
    slug: "watering",
    label: "Watering Solutions",
    short: "Watering",
    blurb: "Cans, misters and drip kits",
    intro: "Watering cans, misters, self-watering spikes and drip kits — so your plants never go thirsty, even when you're away.",
    art: "water",
    tint: "#e6f3f6",
  },
  {
    slug: "pest-control",
    label: "Pest Control",
    short: "Pest control",
    blurb: "Organic, pet-aware protection",
    intro: "Organic sprays, neem oil and traps to deal with mealybugs, aphids and fungus gnats — without harsh chemicals.",
    art: "spray",
    tint: "#fdebe6",
  },
  {
    slug: "garden-decor",
    label: "Garden Decor",
    short: "Garden decor",
    blurb: "Lanterns, pebbles and lights",
    intro: "Finishing touches for balconies and gardens — pebbles, lanterns, fairy lights and bird feeders.",
    art: "decor",
    tint: "#f2eefa",
  },
];

type RawSupply = {
  id: string;
  name: string;
  unit: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  badge?: string;
  blurb: string;
  features: string[];
};

const raw: Record<SupplyCategoryId, RawSupply[]> = {
  "pots-planters": [
    { id: "terracotta-pot", name: "Classic Terracotta Pot", unit: "6 inch · with saucer", price: 299, rating: 4.8, reviews: 214, badge: "Bestseller", blurb: "Hand-thrown terracotta that breathes, so roots never sit wet.", features: ["Breathable, unglazed clay", "Drainage hole and matching saucer", "Fits our medium plants"] },
    { id: "glazed-ceramic-planter", name: "Glazed Ceramic Planter", unit: "7 inch · sage green", price: 749, compareAt: 899, rating: 4.7, reviews: 96, blurb: "A soft-sheen ceramic planter that suits any room.", features: ["Hand-glazed finish", "Drainage hole with plug", "Fits our medium plants"] },
    { id: "self-watering-planter", name: "Self-Watering Planter", unit: "8 inch · white", price: 549, rating: 4.6, reviews: 158, blurb: "A hidden reservoir waters your plant for up to two weeks.", features: ["Water-level indicator", "Wicking inner pot", "Ideal for frequent travellers"] },
    { id: "macrame-hanger", name: "Macramé Hanging Planter", unit: "Fits 4–6 inch pots", price: 449, rating: 4.7, reviews: 73, blurb: "Hand-knotted cotton hanger for trailing plants.", features: ["Handmade cotton rope", "Holds up to 5 kg", "Ceiling hook included"] },
    { id: "metal-plant-stand", name: "Mid-Century Plant Stand", unit: "45 cm · matte black", price: 1299, rating: 4.8, reviews: 41, badge: "New", blurb: "Lifts floor plants to eye level and into the light.", features: ["Powder-coated steel", "Fits pots up to 10 inch", "Non-scratch feet"] },
  ],
  soils: [
    { id: "premium-potting-mix", name: "Nakshatra Potting Mix", unit: "5 kg bag", price: 349, rating: 4.9, reviews: 388, badge: "Bestseller", blurb: "Our nursery's own airy mix for most indoor plants.", features: ["Cocopeat, compost, perlite and bark", "Holds moisture without waterlogging", "Ready to use"] },
    { id: "succulent-mix", name: "Succulent & Cactus Mix", unit: "2 kg bag", price: 299, rating: 4.8, reviews: 142, blurb: "Gritty, fast-draining mix that keeps succulents firm.", features: ["Extra sand and pumice", "Prevents root rot", "For cacti, jade and aloe"] },
    { id: "cocopeat-block", name: "Cocopeat Block", unit: "5 kg · expands to 70 L", price: 249, rating: 4.7, reviews: 201, blurb: "Light, clean coir that improves any soil.", features: ["Low-EC, washed coir", "Just add water", "Great for seed starting"] },
    { id: "vermicompost", name: "Organic Vermicompost", unit: "5 kg bag", price: 299, rating: 4.8, reviews: 176, blurb: "Rich worm compost to top-dress pots and beds.", features: ["100% organic", "Improves soil structure", "Odour-free"] },
  ],
  fertilisers: [
    { id: "liquid-plant-food", name: "All-Purpose Liquid Plant Food", unit: "500 ml", price: 349, rating: 4.8, reviews: 265, badge: "Bestseller", blurb: "A gentle feed for lush, glossy leaves.", features: ["Balanced NPK with micronutrients", "Add 5 ml per litre of water", "Feed every two weeks in season"] },
    { id: "seaweed-tonic", name: "Seaweed Growth Tonic", unit: "250 ml", price: 399, rating: 4.7, reviews: 88, blurb: "Kelp extract that helps plants recover from stress.", features: ["Natural growth hormones", "Boosts root development", "Safe for all plants"] },
    { id: "slow-release-granules", name: "Slow-Release Granules", unit: "400 g", price: 299, rating: 4.6, reviews: 119, blurb: "Feeds steadily for three months with one sprinkle.", features: ["Coated NPK granules", "One application lasts ~90 days", "No overfeeding"] },
    { id: "bone-meal", name: "Bone Meal", unit: "1 kg", price: 249, rating: 4.6, reviews: 67, blurb: "Phosphorus-rich feed for flowers and fruiting plants.", features: ["Encourages blooms", "Slow organic release", "Mix into soil when repotting"] },
  ],
  seeds: [
    { id: "herb-seed-kit", name: "Kitchen Herb Seed Kit", unit: "6 herbs · with pots", price: 349, rating: 4.8, reviews: 231, badge: "Bestseller", blurb: "Basil, coriander, mint and more — grow your own chutney garden.", features: ["6 seed packets", "Coir pots and growing medium", "Step-by-step guide"] },
    { id: "microgreens-kit", name: "Microgreens Starter Kit", unit: "Harvest in 10 days", price: 499, rating: 4.7, reviews: 104, blurb: "Radish, mustard and sunflower greens on your windowsill.", features: ["Reusable tray", "3 seed varieties", "No soil mess"] },
    { id: "flower-seeds", name: "Seasonal Flower Seeds", unit: "5 varieties", price: 149, rating: 4.6, reviews: 158, blurb: "Marigold, zinnia, cosmos and more for a bright balcony.", features: ["Chosen for the current season", "High germination", "Sowing calendar included"] },
    { id: "vegetable-seeds", name: "Balcony Vegetable Seeds", unit: "6 varieties", price: 199, rating: 4.7, reviews: 143, blurb: "Cherry tomato, chilli, spinach and beans for small spaces.", features: ["Compact, container-friendly varieties", "Open-pollinated", "Sowing guide included"] },
  ],
  "garden-tools": [
    { id: "trowel-fork-set", name: "Trowel & Fork Set", unit: "2 pieces · ash handles", price: 449, rating: 4.8, reviews: 189, badge: "Bestseller", blurb: "The two tools you'll reach for every time you repot.", features: ["Rust-resistant steel", "Comfortable wooden grip", "Hanging loop"] },
    { id: "pruning-secateurs", name: "Pruning Secateurs", unit: "Bypass blade", price: 599, rating: 4.7, reviews: 97, blurb: "Clean cuts for healthy regrowth.", features: ["Sharp bypass blades", "Safety lock", "Cuts stems up to 15 mm"] },
    { id: "garden-gloves", name: "Gardening Gloves", unit: "One size", price: 199, rating: 4.6, reviews: 211, blurb: "Breathable gloves with a grippy, puncture-resistant palm.", features: ["Latex-coated palm", "Washable", "Fits most hands"] },
    { id: "mini-tool-kit", name: "Mini Indoor Tool Kit", unit: "3 pieces", price: 349, rating: 4.7, reviews: 84, blurb: "Small tools for small pots — rake, shovel and trowel.", features: ["Sized for indoor pots", "Steel heads, wooden handles", "Gift-ready pouch"] },
  ],
  watering: [
    { id: "watering-can", name: "Brass-Finish Watering Can", unit: "1.5 L", price: 699, compareAt: 799, rating: 4.8, reviews: 126, badge: "Bestseller", blurb: "A long, slim spout that reaches under leaves.", features: ["Rust-proof coating", "Precise long spout", "Looks lovely on a shelf"] },
    { id: "plant-mister", name: "Glass Plant Mister", unit: "300 ml", price: 249, rating: 4.7, reviews: 173, blurb: "A fine mist for ferns, calatheas and orchids.", features: ["Ultra-fine spray", "Glass bottle", "Adjustable nozzle"] },
    { id: "watering-spikes", name: "Self-Watering Spikes", unit: "Pack of 4", price: 199, rating: 4.5, reviews: 132, blurb: "Turn any bottle into a slow drip for your plant.", features: ["Fits standard bottles", "Adjustable flow", "Great for holidays"] },
    { id: "drip-kit", name: "Balcony Drip Irrigation Kit", unit: "For up to 20 pots", price: 1499, rating: 4.6, reviews: 58, blurb: "Set-and-forget watering for balcony gardens.", features: ["Digital timer", "20 adjustable drippers", "Easy push-fit tubing"] },
  ],
  "pest-control": [
    { id: "neem-oil", name: "Cold-Pressed Neem Oil", unit: "250 ml", price: 299, rating: 4.8, reviews: 297, badge: "Bestseller", blurb: "The gardener's favourite organic pest repellent.", features: ["Cold-pressed, high azadirachtin", "Mix 5 ml per litre with soap", "Spray weekly as prevention"] },
    { id: "insecticidal-soap", name: "Ready-to-Use Pest Spray", unit: "500 ml", price: 349, rating: 4.7, reviews: 141, blurb: "Knocks out mealybugs, aphids and mites on contact.", features: ["Plant-based actives", "Ready to spray", "Safe around kids when dry"] },
    { id: "sticky-traps", name: "Yellow Sticky Traps", unit: "Pack of 10", price: 199, rating: 4.6, reviews: 118, blurb: "Catches fungus gnats and whiteflies before they spread.", features: ["Non-toxic", "Stake into the soil", "Weather-resistant"] },
    { id: "fungal-shield", name: "Fungal Shield Spray", unit: "250 ml", price: 329, rating: 4.5, reviews: 62, blurb: "Protects leaves from spots, mildew and rot.", features: ["Organic copper-free formula", "Preventive and curative", "Use every 10 days"] },
  ],
  "garden-decor": [
    { id: "decor-pebbles", name: "White Decorative Pebbles", unit: "1 kg", price: 249, rating: 4.7, reviews: 154, blurb: "A clean top layer that keeps soil in place.", features: ["Polished river pebbles", "Reduces soil splash", "Washable and reusable"] },
    { id: "fairy-lights", name: "Solar Fairy Lights", unit: "5 m · warm white", price: 799, compareAt: 999, rating: 4.6, reviews: 88, badge: "Festive pick", blurb: "Warm twinkle for balconies — charges by day, glows by night.", features: ["Solar panel with auto on/off", "8 lighting modes", "Weatherproof"] },
    { id: "bird-feeder", name: "Ceramic Bird Feeder", unit: "Hanging", price: 599, rating: 4.7, reviews: 49, blurb: "Invite sparrows and bulbuls back to your balcony.", features: ["Hand-painted ceramic", "Easy-fill top", "Rope for hanging"] },
    { id: "lantern", name: "Garden Lantern", unit: "30 cm · metal", price: 899, rating: 4.8, reviews: 37, badge: "New", blurb: "A candle lantern for evenings among the plants.", features: ["Powder-coated metal", "Glass panels", "Indoor or outdoor"] },
  ],
};

export type Supply = Product & {
  category: SupplyCategoryId;
  unit: string;
  features: string[];
  /** Background tint for the illustration tile. */
  tint: string;
};

const ART_PREFIX = "art:";

export const supplies: Supply[] = supplyCategories.flatMap((cat, ci) =>
  raw[cat.slug].map((s, i): Supply => ({
    id: s.id,
    name: s.name,
    botanical: s.unit,
    blurb: s.blurb,
    badge: s.badge,
    status: "published",
    light: [],
    space: [],
    petSafe: true,
    care: 1,
    size: "M",
    rating: s.rating,
    reviews: s.reviews,
    image: `${ART_PREFIX}${cat.art}`,
    imageFocal: "50% 50%",
    images: [],
    variants: [{ size: "M", price: s.price, compareAt: s.compareAt, stock: 50, lowStockThreshold: 5, sku: `NK-${s.id.toUpperCase()}`, active: true }],
    price: s.price,
    compareAt: s.compareAt,
    details: { water: "", waterLevel: 1, humidity: "", humidityLevel: 1, temperature: "", origin: "", growerNote: "" },
    featured: i === 0,
    sortOrder: ci * 100 + i,
    category: cat.slug,
    unit: s.unit,
    features: s.features,
    tint: cat.tint,
  })),
);

export const isSupply = (p: Product): p is Supply => "category" in p && "unit" in p;
export const supplyCategory = (slug: string) => supplyCategories.find((c) => c.slug === slug);
export const suppliesIn = (slug: SupplyCategoryId) => supplies.filter((s) => s.category === slug);
export const supplyHref = (s: Supply) => `/shop/${s.category}/${s.id}`;

/** If an image string is an illustration key, returns the illustration name. */
export const artFromImage = (image: string) => (image.startsWith(ART_PREFIX) ? (image.slice(ART_PREFIX.length) as IllustrationName) : null);

/** Lowest price in a category, for "from ₹…" labels. */
export const fromPrice = (slug: SupplyCategoryId) => Math.min(...suppliesIn(slug).map((s) => s.price));

/** Where a product's page lives — plants and garden-store items have different routes. */
export const productHref = (p: Product) => (isSupply(p) ? supplyHref(p) : `/plants/${p.id}`);

export const supplyPathById = (id: string) => {
  const s = supplies.find((x) => x.id === id);
  return s ? supplyHref(s) : null;
};
