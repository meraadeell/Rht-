# RHT — Beyond Linen

Premium B2B hospitality-textiles website for **RHT — Beyond Linen**, a Saudi
Arabian company (est. 1992) supplying bed linen, bath, amenities, apparel and
healthcare textiles to 200+ hotels across KSA and the GCC. The site showcases
the catalogue and generates inbound quote requests.

## Stack

- **Next.js 14** (App Router) + **TypeScript** (strict)
- **Tailwind CSS** with the RHT brand theme
- **Framer Motion** for subtle scroll reveals
- Radix UI primitives (shadcn-style) for buttons, dialogs, forms
- `lucide-react` icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Structure

```
app/
  page.tsx                       # Homepage (9 sections)
  products/page.tsx              # Filterable catalogue
  products/[category]/page.tsx   # Category listing
  products/[category]/[slug]/    # Product detail (gallery, specs, related)
  about | clients | quality | contact
  api/leads/route.ts             # Lead capture (mock: logs + returns success)
components/  layout | home | products | forms | ui
lib/         products.ts (30+ items) · clients.ts (200+) · site.ts · utils.ts
```

## Brand system

| Token | Value |
| --- | --- |
| Primary red | `#ad051d` |
| Deep maroon | `#740510` |
| Charcoal | `#262826` |
| Grey | `#3c3e3c` |
| Blush cream | `#fff6f4` |

Headings use **Cormorant Garamond** (serif); body uses **Inter** (sans).

## Imagery

The catalogue uses **Unsplash placeholder photography** (crisp white linen,
towels and bedding) referenced by URL in `lib/products.ts`. Images are set to
`unoptimized` in `next.config.mjs` so they load directly in the browser without
routing through the Next image optimizer — this keeps them visible in sandboxed
preview environments with restricted server-side networking.

When real, self-hosted product photography is available:

1. Drop the assets in `public/` (or a CDN).
2. Replace the URLs in `lib/products.ts`.
3. Set `images.unoptimized` back to `false` in `next.config.mjs` to re-enable
   optimization.

## Lead capture

`POST /api/leads` currently logs submissions to the server console and returns
a success payload. Wire it to a CRM, database, or transactional email provider
for production.
