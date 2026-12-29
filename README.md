# Kitchen Inventory

A personal PWA for tracking what's in your kitchen — scan items in with your
camera, organize them by shelf and category, and keep an eye on quantities
and expiration dates.

## What it does

- **Inventory management** — add items with quantity, unit, expiration date,
  minimum quantity, and a photo
- **Barcode scanning** — look up or add items by scanning a barcode with the
  device camera
- **Closet / shelves** — organize items across named shelves
- **Categories** — group items under custom categories
- **Installable PWA** — service worker + web manifest with mobile/desktop icons

## Tech stack

- **Framework:** [Ionic Vue](https://ionicframework.com/docs/vue/overview) 9 +
  [Vue 3](https://vuejs.org) + [Vue Router](https://router.vuejs.org) on
  [Vite](https://vitejs.dev)
- **State:** [Pinia](https://pinia.vuejs.org)
- **Styling:** Tailwind CSS v4
- **Database:** Postgres via Supabase (`@supabase/supabase-js`)
- **Scanning:** `@zxing/library`
- **Language:** TypeScript 7.1 with
  [content mappers](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)
  for `.vue` SFC support
- **Lint / format:** [OxLint](https://oxc.rs/docs/guide/usage/linter) /
  [oxfmt](https://oxc.rs/docs/guide/usage/formatter)

## Project structure

- `src/views/` — pages (`/`, `/inventory`, `/closet`)
- `src/components/` — Vue components (barcode scanner, modals, forms, layout)
- `src/stores/` — Pinia stores for categories, shelves, and inventory
- `src/services/` — data-access layer over Supabase
- `src/db/` — Supabase client and generated types
- `src/styles/` — Tailwind CSS entry
- `public/` — PWA manifest, service worker, icons
- `supabase/migrations/` — schema: items, shelves, categories, inventory
  transactions, shopping list

## Getting started

1. Install [Node.js](https://nodejs.org) 26 (LTS)
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
4. Start the dev server:
   ```
   npm run dev
   ```

Other tasks: `npm run build`, `npm run preview`, `npm run check`,
`npm run lint`, `npm run format`.

## Mobile apps

The app is built as a PWA first. iOS/Android native wrappers via
[Capacitor](https://capacitorjs.com) can be added later without changing the
web codebase.
