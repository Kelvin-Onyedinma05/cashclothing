# CASH Clothing

Streetwear storefront for CASH Clothing (@cashclothing444) — React 19 + TypeScript + Vite + Tailwind CSS v4.

> Creative ideas put on clothing. #CreativityAndStreetHeritage #444

## Run it locally

Requires [Node.js](https://nodejs.org) 20.19+ or 22.12+ (anything Vite 8 supports) and npm.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (http://localhost:5173 by default).

## Other commands

```bash
npm run build     # type-check + production build into dist/
npm run preview   # serve the built dist/ locally
npm run lint      # oxlint
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/shop` | All products |
| `/product/:slug` | Product detail |
| `/lookbook` | Lookbook |
| `/about` | About CASH Clothing |
| `/vip` | 444 VIP early access |
| `/checkout` | Bag / checkout (preview, no payment) |

## Structure

```
src/
  components/    Navbar, bag drawer, search, product media/card, modals, footer
  data/          products.ts — catalogue, sizes, specs, size guide
  lib/           bag.tsx — bag state, persisted to localStorage
  pages/         one file per route
  index.css      design tokens and shared surface/button/field styles
public/images/   product photography, campaign imagery, logo, favicon
```

## Notes

- Fonts (Syne, Inter) are self-hosted via `@fontsource`, so there are no external font requests.
- Bag contents persist in `localStorage` under `cashclothing.bag.v1`.
- Checkout is a front-end preview: nothing is charged and no customer data is stored or sent anywhere.
- The `FRONT | BACK` toggle only shows for a product when its `backImage` field has a value.
- Image files live in `public/images/` (see `src/data/products.ts` for the exact paths).
