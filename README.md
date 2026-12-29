# Kitchen Inventory

A personal PWA for tracking what's in your kitchen — scan items in with your
camera, organize them by shelf and category, and keep an eye on quantities
and expiration dates.

## What it does

- **Inventory management** — add, edit, and remove items with quantity, unit,
  expiration date, minimum quantity, and a photo
- **Barcode scanning** — look up or add items by scanning a barcode with the
  device camera
- **Closet / shelves** — organize items across named shelves
- **Categories** — group items under custom categories
- **Installable PWA** — service worker + web manifest with mobile/desktop icons

## Tech stack

- **Framework:** Deno + [Fresh](https://fresh.deno.dev) 1.7 (Preact, islands architecture)
- **Styling:** Tailwind CSS
- **Database:** Postgres via Supabase (`@supabase/supabase-js`)
- **Scanning:** `@zxing/library`

## Project structure

- `routes/` — pages (`/`, `/inventory`, `/closet`) and API endpoints (`routes/api/`)
- `islands/` — interactive client components (barcode scanner, modals, forms)
- `components/` — server-rendered components and shared UI
- `controllers/` — data-access layer over Supabase
- `db/` — Supabase client and generated types
- `supabase/migrations/` — schema: items, shelves, categories, inventory
  transactions, shopping list
- `static/` — PWA manifest, service worker, icons

## Getting started

1. Install [Deno](https://deno.land/manual/getting_started/installation)
2. Create a `.env` with your Supabase credentials:
   ```
   SUPABASE_URL=...
   SUPABASE_API_KEY=...
   ```
   (`compose.yml` can spin up a local Postgres if needed)
3. Start the dev server:
   ```
   deno task start
   ```

Other tasks: `deno task build`, `deno task preview`, `deno task check`,
`deno task migrate`.

## Status

This codebase was built as a trial of Deno Fresh. Fresh was an experiment —
the plan is to port the app to a more modern, actively maintained framework
while keeping the features and data model above intact.
