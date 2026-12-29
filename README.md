# Explore Jharkhand

An independent, production-quality state-level tourism discovery website for Jharkhand built with **Astro**, **Tailwind CSS v4**, **vanilla JavaScript**, **Leaflet + OpenStreetMap**, and **static JSON / Markdown content**. Zero paid APIs, zero database subscriptions, and ready to deploy on **Cloudflare Pages** (free tier).

## Highlights

- **15 Curated Destinations** across Waterfalls, Hills & Valleys, Wildlife & Forests, and Heritage & Culture — including Netarhat, Hundru Falls, Dassam Falls, Jonha Falls, Patratu Valley, Betla National Park, Lodh Falls, Parasnath Hill, Dalma Wildlife Sanctuary, Hazaribagh Wildlife Sanctuary, Baba Baidyanath Dham, Maluti Terracotta Temples, Palamu Forts, Jagannath Temple (Ranchi), and Tagore Hill.
- **22 Real Licensed Photographs** from Wikimedia Commons bundled locally under `public/images/` with complete attribution metadata (`photographer`, `license`, `sourceUrl`) displayed on images, detail pages, and the central table at `/about#photo-credits`.
- **Interactive OpenStreetMap Maps** powered by Leaflet with zero API keys:
  - Full-screen split tourist map at `/map` with **Street** (OpenStreetMap), **Warm** (HOT OSM), and **Terrain** (OpenTopoMap) layers, live category filters, searchable sidebar, and a Haversine **straight-line distance estimator**.
  - Per-destination Leaflet mini-maps with direct OpenStreetMap & directions links.
- **Working Search & Filters** — instant hero autocomplete on `/` and URL-synced search, category pills, district filter, season filter, and sorting on `/destinations`.
- **Travel Guides & Itineraries** authored in Markdown via Astro Content Collections (`/guides`).
- **Budget & Distance Estimator** (`/plan`) with transparent, clearly labeled INR planning ranges and a source-cited approximate road distance table from Ranchi.
- **Culture, Festivals & Cuisine** (`/culture`) highlighting Sarhul, Karma, Sohrai, Tusu Parab, Shravani Mela, UNESCO-inscribed Chhau dance, GI-tagged Sohrai-Khovar murals, and local dishes.
- **SEO & Accessibility** — semantic HTML5, unique titles/descriptions, Open Graph tags, JSON-LD (`WebSite` & `TouristAttraction`), `@astrojs/sitemap`, `robots.txt`, skip links, keyboard focus rings, and `prefers-reduced-motion` support.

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

Outputs a purely static site into `./dist/` ready for Cloudflare Pages.

## Deploy to Cloudflare Pages (Free Tier)

### Option A: Git Integration (recommended)
1. Push this repository to GitHub or GitLab.
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Set build configuration:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy!

### Option B: Direct Upload via Wrangler CLI
```bash
npx wrangler pages deploy dist --project-name=explore-jharkhand
```
(`wrangler.toml` is already included with `pages_build_output_dir = "./dist"`.)

## Data Integrity Note

Coordinates are sourced from Wikipedia and OpenStreetMap Nominatim. Heights, areas, and published road distances cite Government of Jharkhand Tourism (`jharkhand.gov.in`), Jharkhand Biodiversity Board, and Wikipedia. Entry fees, safari permits, and daily timings that vary seasonally are explicitly marked for local verification rather than invented.
