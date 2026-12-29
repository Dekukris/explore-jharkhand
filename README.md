# Explore Jharkhand

An independent, production-quality state-level tourism discovery website for Jharkhand built with **Astro**, **Tailwind CSS v4**, **vanilla JavaScript**, **Leaflet + OpenStreetMap**, and **static JSON / Markdown content**. Zero paid APIs, zero database subscriptions, and hosted free on **Cloudflare Workers Static Assets**.

## Highlights

- **15 Curated Destinations** across Waterfalls, Hills & Valleys, Wildlife & Forests, and Heritage & Culture — including Netarhat, Hundru Falls, Dassam Falls, Jonha Falls, Patratu Valley, Betla National Park, Lodh Falls, Parasnath Hill, Dalma Wildlife Sanctuary, Hazaribagh Wildlife Sanctuary, Baba Baidyanath Dham, Maluti Terracotta Temples, Palamu Forts, Jagannath Temple (Ranchi), and Tagore Hill.
- **24-District Explorer** (`/districts` & `/districts/[slug]`) organized across all 5 administrative divisions, with 8 full district guides linking landmarks, local eateries, and JTDC stays.
- **Local Food & Where to Eat** (`/food`) detailing signature dishes, approximate prices, and real popular street stalls, sweet shops, family restaurants, and Adivasi kitchens.
- **Student Budget & Govt Stays** (`/stays`) listing verified JTDC properties, Forest Rest Houses, IRCTC dorms, pilgrim dharamshalas, practical road tips, and official Tourism helplines.
- **Culture, Festivals & 12-Month Calendar** (`/culture`) highlighting Sarhul, Karma, Sohrai, Tusu Parab, Shravani Mela, UNESCO-inscribed Chhau dance, GI-tagged Sohrai-Khovar murals, and an interactive month-by-month weather/festival/safari planner.
- **Personal Visit Tracker & Local Comments** on every destination page plus `/my-trips` — stored privately in browser `localStorage` with zero fake reviews and an optional free **Giscus (GitHub Discussions)** upgrade path.
- **22 Real Licensed Photographs** from Wikimedia Commons bundled locally under `public/images/` with complete attribution metadata (`photographer`, `license`, `sourceUrl`) displayed on images, detail pages, and `/about#photo-credits`.
- **Interactive OpenStreetMap Maps** powered by Leaflet with zero API keys (`/map` with Street, HOT OSM, and OpenTopoMap Terrain layers, filters, search, and Haversine distance estimator).
- **SEO & Accessibility** — semantic HTML5, Open Graph tags, JSON-LD (`WebSite` & `TouristAttraction`), `@astrojs/sitemap`, `robots.txt`, soft neumorphic tactile UI, skip links, keyboard focus rings, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Outputs a purely static site into `./dist/` ready for Cloudflare Workers Static Assets / Cloudflare Pages.

## Deploy to Cloudflare (Free Tier)

`wrangler.toml` is pre-configured for **Cloudflare Workers Static Assets** (`workers_dev = true`, `directory = "./dist"`, `not_found_handling = "404-page"`). Pushing to `main` triggers automatic builds and deploys.

## Data Integrity Note

Coordinates are sourced from Wikipedia and OpenStreetMap Nominatim. Heights, areas, JTDC contacts, and published road distances cite Government of Jharkhand Tourism (`tourism.jharkhand.gov.in`), Jharkhand Biodiversity Board, and Wikipedia. Entry fees, tariffs, safari permits, and daily timings that vary seasonally are explicitly marked for local verification rather than invented.
