# Nakshatra — House of Plants

Monorepo for the Nakshatra nursery's online presence. (Internal package names still use the `@vanam/` scope.)

| Path | What | Dev URL | Production |
| --- | --- | --- | --- |
| `apps/storefront` | Customer website (Next.js) | http://localhost:3000 | www.nakshatra.in |
| `apps/admin` | Catalog admin (Next.js + Supabase) | http://localhost:3001 | admin.vanam.in (to be renamed) |
| `packages/catalog` | Shared catalog types, pricing, collection rules, seed data | — | — |
| `packages/theme` | Shared brand tokens (colours, fonts) | — | — |
| `supabase/` | Database schema, security policies and seed SQL | — | — |

```bash
npm install
npm run dev            # both apps
npm run dev:storefront # or one at a time
npm run dev:admin
```

**Setting up the admin and database:** see [docs/ADMIN_SETUP.md](docs/ADMIN_SETUP.md). Without it, the storefront runs on its built-in catalog.

### Catalog admin (apps/admin)

- **Overview** — live/draft counts, low-stock and sold-out sizes, recent activity
- **Plants** — search, filter, bulk publish/unpublish/archive; editor with basics, photos, sizes & pricing & stock, care details, attributes, merchandising and SEO (with Google preview)
- **Photos** — drag-and-drop upload to Supabase Storage, drag to reorder, focal-point and alt-text editor with crop previews
- **Inventory** — quick stock editing for every size (Staff can do this; prices are protected)
- **Collections** — rule builder (light, placement, pet safety, care, price, size) with live preview and manual include/exclude
- **Planters** — pot options and prices
- **Import / export** — CSV round-trip for bulk price and stock edits, with a validated preview
- **Activity** — audit log of every change; **Team** — invite people as Staff / Manager / Owner
- Saving anything refreshes the storefront instantly via `/api/revalidate`

---

# Storefront details

Paths in this section are relative to `apps/storefront/` unless they start with `packages/`.

Bright, shop-first storefront (Ugaoo-style UX). Next.js 15 · React 19 · Tailwind CSS v4 · Framer Motion.

**Services:** `/rent-plants` (offices, events & homes — rates, bundles and a quote builder) and `/garden-maintenance` (plans, add-ons and 4-step online booking). Rates and service areas are placeholders in `src/lib/services.ts`.

## Run it

Requires Node.js 20+ **with npm** (the macOS installer from https://nodejs.org includes both).

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Where things live

| What | File |
| --- | --- |
| Brand name, address, hours, phone, delivery threshold | `apps/storefront/src/lib/site.ts` |
| Catalog data (fallback/seed), pricing, collection rules, plant finder | `packages/catalog/src/` — live data comes from Supabase via the admin |
| Rooms/light tiles, care copy | `apps/storefront/src/lib/content.ts` |
| Photography ids (Unsplash placeholders) | `src/lib/utils.ts` → `IMAGES` |
| Colours, fonts, easing tokens | `packages/theme/tokens.css` |
| Homepage section order | `src/app/(store)/page.tsx` |
| Plant detail page | `src/app/(store)/plants/[id]/page.tsx` + `src/components/product/` |
| Checkout | `src/app/checkout/page.tsx` + `src/components/checkout/` |

## Homepage sections

1. **Banner carousel** — shop, rent and maintenance slides
2. **Shop by category** — round category images
3. **Trust strip** — delivery, guarantee, freshness, plant doctors
4. **Bestselling plants** — tabbed product carousel (bestsellers, under ₹999, pet friendly, statement)
5. **Shop by preference** — beginners, pet friendly, low light, air purifying, sunny balconies, gifting + quiz CTA
6. **Plant services** — Rent a plant & Garden maintenance
7. **Perfect for beginners** — product carousel
8. **Plant finder quiz** — 4 questions → matched plants
9. **Shop by room**, **Safe for pets** carousel, **Care guides**, **Visit the nursery**

Header: offers strip, logo, live search (press **/**), account/wishlist/cart, category bar with Plants and Shop-by-preference menus.

## All pages

| Route | What it is |
| --- | --- |
| `/` | Homepage |
| `/plants` | Shop all — filters (type, light, placement, care, price, size, pet safe), sort and search, all kept in the URL |
| `/collections`, `/collections/[slug]` | SEO landing pages by type, room, light and need — managed in the admin |
| `/plants/[id]` | Plant detail — gallery, size & planter, pincode estimate, care, reviews (sample), related |
| `/checkout` | 3-step checkout with confirmation (payment simulated) |
| `/track-order` | Track by order number + mobile |
| `/account` | Phone-OTP sign-in (preview mode), orders, addresses, profile |
| `/wishlist` | Saved plants |
| `/care-guides`, `/care-guides/[slug]` | Journal + 5 articles (`src/lib/guides.ts`) |
| `/about`, `/visit`, `/landscaping`, `/contact`, `/faq` | Brand & service pages, with enquiry / booking forms |
| `/shipping-returns`, `/privacy-policy`, `/terms` | Policy pages (templates — get legal review) |

Header search opens with the **/** key and searches plants, collections and guides.

## SEO

- Per-page title, description, canonical URL, Open Graph & Twitter cards (`pageMetadata` in `src/lib/seo.ts`)
- `sitemap.xml` (with product images), `robots.txt`, web manifest, favicon, generated brand share image
- JSON-LD: GardenStore/LocalBusiness + WebSite search (every page), Product + AggregateOffer, BreadcrumbList, CollectionPage, Article, FAQPage, Service
- Product ratings are **not** emitted as structured data until real reviews exist — flip `publishRatingsInStructuredData` in `src/lib/site.ts`
- Set the real domain with `NEXT_PUBLIC_SITE_URL` (defaults to `https://www.vanam.in`)

## Not yet connected (preview only)

- **Payments** — `placeOrder` in `src/components/checkout/Checkout.tsx` (e.g. Razorpay)
- **Accounts & orders** — stored in the browser via `src/lib/account-store.ts`; any 6-digit OTP works
- **Forms** (tour booking, consultation, contact, newsletter) — show success but send nothing; wire `EnquiryForm` to an API/CRM
- **Reviews** on plant pages are sample text
- Address, phone, map pin, history milestones and social links are placeholders in `src/lib/site.ts` and `/about`

## Production build alongside the dev server

```bash
NEXT_DIST_DIR=.next-build npm run build
```
