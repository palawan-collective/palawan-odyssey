# Palawan Odyssey

An independent luxury travel collection for Palawan, Philippines — a curated
editorial site of island retreats, destinations and a two-week signature
journey, backed by a private AI-assisted research studio and a database-driven
CMS.

Live content covers 9 destinations (Puerto Princesa, Taytay, San Vicente,
Port Barton, El Nido, Linapacan, Coron, Balabac, Cuyo) and 10 retreats, with a
northbound 14-day itinerary, transfer planner, shortlist, enquiries and field
journal.

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.4.6 (App Router) running on **vinext 1.4.9** (Vite 8 reimplementation) |
| Deployment | **Cloudflare Workers** via `@vinext/cloudflare` + `@cloudflare/vite-plugin` 2 |
| UI runtime | React 19.3 + React DOM 19.3 |
| Language | TypeScript 5.9.3 (strict mode), JSX |
| Styling | Tailwind CSS 4.1.17 via `@tailwindcss/postcss` 4.1.17, custom design tokens in `globals.css` |
| Typography | `next/font` with Cormorant Garamond (display), Inter (body), Jost (labels) |
| Maps | Leaflet 1.9.4 + `@types/leaflet` (OpenStreetMap, Esri satellite, OpenTopoMap tiles) |
| Icons | Lucide React 1.94.0 |
| Database | PostgreSQL (Neon, Singapore region) via `@neondatabase/serverless` HTTP driver |
| ORM | Drizzle ORM 0.45.2 + Drizzle Kit 0.31.10 |
| AI providers | OpenRouter (`openrouter/free` models only) or any local OpenAI-compatible server (Ollama, LM Studio) |
| Config | `dotenv` 17.3.1 |
| Linting | ESLint 9.39.4 + `eslint-config-next` 16.4.6 (flat config) |
| Tooling | PostCSS 8.5.23, Node.js 22+, `cf` CLI 1.2 |

### Language profile

| Language | Files | Lines |
|---|---:|---:|
| TypeScript + TSX | 57 | ~11,650 |
| CSS | 1 | 634 |
| JSON / MJS / Markdown config | 7 | — |
| **Total source files** | **65** | **~12,300** |

The codebase is 100% TypeScript/TSX for application logic (no JavaScript source
files, no Python, no PHP). `src/components/` alone holds 29 components.

---

## Features

- **Editorial homepage** — hero, introduction, retreat collection, itinerary,
  experiences, route map, destination index, journal, FAQ, transfer planner and
  enquiry form, all composed from one content object.
- **Destination & retreat pages** — dynamic `[slug]` routes with guides,
  galleries and cross-links.
- **Route map** — interactive Leaflet map with switchable basemaps and the
  northbound journey stops.
- **Shortlist & transfer selections** — client-side, stored in `localStorage`
  (no account required), carried into the enquiry form.
- **Enquiry flow** — validated server-side, stored in PostgreSQL, optional
  webhook relay, honeypot field.
- **Content CMS** (`/admin`) — token-protected editing of every homepage
  section, header/footer, branding and logo uploads, with structural validation.
- **Editorial Research Studio** (`/studio`) — token-protected AI research queue:
  generate drafts per retreat/destination, review citations, publish or archive.
  Nothing is published automatically.
- **AI settings** (`/admin` agent panel) — provider/model selection, encrypted
  API-key storage (AES-256-GCM), connection testing, scheduling and usage logs.

---

## Architecture

```
Browser ──► Next.js App Router (server components)
                │
                ├─ src/lib/*        static content + types
                ├─ src/db/*         Drizzle ORM ──► PostgreSQL
                │                       (site_content, enquiries,
                │                        agent_config, agent_runs,
                │                        editorial_research)
                └─ /api/*           route handlers (node runtime)
                        ├─ /api/enquiry          public form intake
                        ├─ /api/health           DB liveness
                        ├─ /api/admin/*          bearer-token admin
                        └─ /api/studio/research  AI research runs
                                └─► OpenRouter or local Ollama/LM Studio
```

- Pages are server-rendered on demand (`force-dynamic`) so CMS edits appear
  without a rebuild.
- Content falls back to typed defaults in `src/lib/` when the database is
  unavailable, so the public site still renders.
- All secrets stay server-side: only `NEXT_PUBLIC_SITE_URL` is public.
- Admin endpoints are protected by a constant-time bearer-token check against
  `EDITORIAL_ADMIN_TOKEN` (minimum 24 characters).

---

## Code tree

```
palawan-odyssey/
├── .env.example                        # Environment template (no secrets)
├── .gitignore
├── README.md
├── STUDIO_SETUP.md                     # Editorial studio operator guide
├── drizzle.config.ts                   # Drizzle Kit (PostgreSQL via DATABASE_URL)
├── eslint.config.mjs                   # ESLint flat config
├── next.config.ts                      # Next.js config (read by vinext)
├── package.json
├── postcss.config.mjs                  # Tailwind v4 PostCSS plugin
├── tsconfig.json                       # strict TS, "@/*" → "./src/*"
├── vite.config.ts                      # vinext + Cloudflare Vite plugin
├── cloudflare.config.ts                # Worker name, domain, compatibility flags
└── src/
    ├── app/
    │   ├── layout.tsx                  # Root layout: fonts, header, footer, metadata
    │   ├── page.tsx                    # Homepage composition
    │   ├── globals.css                 # Tailwind v4 theme tokens + component styles
    │   ├── admin/
    │   │   └── page.tsx                # CMS + AI agent admin screen
    │   ├── studio/
    │   │   └── page.tsx                # Editorial research studio
    │   ├── api/
    │   │   ├── health/route.ts         # GET  DB liveness
    │   │   ├── enquiry/route.ts        # POST validated enquiry → DB (+ webhook)
    │   │   ├── admin/
    │   │   │   ├── content/route.ts    # GET/PUT CMS content (bearer token)
    │   │   │   └── agent/route.ts      # AI settings, test, run log
    │   │   └── studio/
    │   │       └── research/
    │   │           ├── route.ts       # POST generate, GET queue, PATCH publish/archive
    │   │           └── [id]/route.ts  # Per-draft operations
    │   ├── destinations/[slug]/page.tsx
    │   ├── retreats/[slug]/page.tsx
    │   └── journal/[slug]/page.tsx
    ├── components/                    # 29 client/server UI components
    │   ├── amuma.tsx
    │   ├── agent-controls.tsx
    │   ├── branding-panel.tsx
    │   ├── destination-guide.tsx
    │   ├── destination-index.tsx
    │   ├── editorial-intro.tsx
    │   ├── editorial-studio.tsx
    │   ├── enquiry-form.tsx
    │   ├── enquiry-section.tsx
    │   ├── experiences.tsx
    │   ├── faq-section.tsx
    │   ├── hero.tsx
    │   ├── interlude.tsx
    │   ├── itinerary.tsx
    │   ├── journal-index.tsx
    │   ├── logo.tsx
    │   ├── map/map-view.tsx
    │   ├── page-footer-nav.tsx
    │   ├── photo.tsx
    │   ├── published-research-notes.tsx
    │   ├── retreat-collection.tsx
    │   ├── route-map.tsx
    │   ├── save-button.tsx
    │   ├── section-nav.tsx
    │   ├── shortlist-dock.tsx
    │   ├── site-admin.tsx
    │   ├── site-footer.tsx
    │   ├── site-header.tsx
    │   └── transfer-planner.tsx
    ├── db/
    │   ├── index.ts                   # pg Pool + Drizzle client
    │   └── schema.ts                  # Drizzle tables + research content types
    └── lib/
        ├── agent-config.ts            # Encrypted provider settings (AES-256-GCM)
        ├── branding.ts                # Logo/branding defaults + validation
        ├── destination-guides.ts      # Long-form destination guide content
        ├── destinations.ts            # 9 destinations
        ├── images.ts                  # Pexels CDN photo registry + srcset helper
        ├── journal.ts                 # Field journal articles
        ├── journey.ts                 # 14-day itinerary stops
        ├── retreats.ts                # 10 retreats
        ├── site-content.ts            # Default CMS content + DB merge
        ├── transfers.ts               # Transfer legs, modes, seaplane partner
        ├── use-shortlist.ts           # localStorage shortlist store
        └── use-transfer-selections.ts # localStorage transfer selections
```

---

## Getting started

### Prerequisites

- Node.js 22+
- PostgreSQL 14+ (local) or a Neon database (free tier)

### Install and run

```sh
npm install
cp .env.example .env        # then fill in values
npx drizzle-kit push       # create tables from src/db/schema.ts
npm run dev                # Next.js dev server
# or
npm run dev:vinext         # vite dev on :3001 (Cloudflare Worker runtime)
```

Open http://localhost:3000 (or :3001 with vinext).

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Next.js development server |
| `npm run build` | Next.js production build |
| `npm start` | Serve the Next.js production build |
| `npm run dev:vinext` | Vite dev server in the Workers runtime (port 3001) |
| `npm run build:vinext` | Build the Cloudflare Worker bundle |
| `npm run start:vinext` | Preview the built Worker locally |
| `npm run deploy:vinext` | Build and deploy to Cloudflare Workers |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

### Required environment

See `.env.example` for the full annotated list. Local Worker secrets live in
`.dev.vars` (gitignored).

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `EDITORIAL_ADMIN_TOKEN` | For admin/studio | Bearer token, 24+ chars |
| `AI_SECRET_ENCRYPTION_KEY` | For saved AI keys | 64 hex chars (32 bytes) |
| `OPENROUTER_API_KEY` / `OPENROUTER_MODEL` | One provider | Free models only |
| `LOCAL_LLM_BASE_URL` / `LOCAL_LLM_MODEL` / `LOCAL_LLM_API_KEY` | One provider | Ollama / LM Studio |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public origin for attribution |
| `CONCIERGE_WEBHOOK_URL` | Optional | Relay enquiries to a backoffice |

Never expose Ollama, the admin token or provider keys to the browser or the
public internet.

---

## Deployment (Cloudflare Workers)

- **Live:** https://palawancollective.com
- **Worker:** `palawan-odyssey` in the MerQato Digital account
- **Runtime:** Cloudflare Workers via `vinext` + `@vinext/cloudflare`
- **Database:** Neon PostgreSQL (`aws-ap-southeast-1`, Singapore) through the
  `@neondatabase/serverless` HTTP driver
- **Domain:** `palawancollective.com` attached as a Worker custom domain;
  `www` redirects to the apex via a zone redirect rule
- **Access:** Cloudflare Access protects `/admin*`, `/studio*`, `/api/admin*`
  and `/api/studio*` (email one-time PIN, reusable "Allow David" policy). The
  app accepts an Access-authenticated request as well as the bearer token, so
  editors never paste a token when Access is in front.
- **Compatibility flags:** `nodejs_compat`, `nodejs_compat_populate_process_env`

Deploy:

```sh
npm run deploy:vinext
```

Secrets are stored on the Worker with `wrangler secret put <NAME> --name
palawan-odyssey` (or `cf`). `DATABASE_URL`, `EDITORIAL_ADMIN_TOKEN`,
`AI_SECRET_ENCRYPTION_KEY`, `NEXT_PUBLIC_SITE_URL` and `OPENROUTER_MODEL` are
configured; add `OPENROUTER_API_KEY` when AI features are enabled.

---

## Routes

| Route | Description |
|---|---|
| `/` | Editorial homepage |
| `/destinations/[slug]` | Destination guide (9 slugs) |
| `/retreats/[slug]` | Retreat profile (10 slugs) |
| `/journal/[slug]` | Journal article |
| `/admin` | CMS + AI agent settings (token-protected) |
| `/studio` | Editorial research studio (token-protected) |
| `/api/health` | `GET` database liveness |
| `/api/enquiry` | `POST` concierge enquiry |
| `/api/admin/content` | `GET`/`PUT` CMS content |
| `/api/admin/agent` | AI config, connection test, run log |
| `/api/studio/research` | `POST` generate, `GET` queue, `PATCH` publish/archive |
| `/api/studio/research/[id]` | Per-draft operations |

---

## Data model (`src/db/schema.ts`)

| Table | Purpose |
|---|---|
| `enquiries` | Concierge enquiries with transfer preferences, reference code, IP |
| `site_content` | CMS key/value JSON sections with audit fields |
| `agent_config` | Single-row AI provider settings; keys encrypted at rest |
| `agent_runs` | Inference log: provider, model, tokens, cost, duration, status |
| `editorial_research` | Draft research queue with status, citations, reviewer notes |

---

## Design system

Defined as Tailwind v4 `@theme` tokens in `src/app/globals.css`:

- Navy `#0b1f2a`, Ivory `#f7f3ec`, Sand `#e8dcc8`
- Gold `#c8a96a`, Crimson `#8c1c2b`, Lagoon `#2e8b8b`, Forest `#31483c`
- Cormorant Garamond display, Inter body, Jost labels

Official logo artwork lives in `public/brand/` as transparent PNGs: turtle mark,
wordmark and full lockup in dark and light tones, each with fixed intrinsic
proportions so it renders identically on every device. Uploaded logos override
these defaults and are normalized on upload (white background removed, margins
trimmed).

---

## Integration status

| Integration | Status |
|---|---|
| Cloudflare Workers deployment | Live at https://palawancollective.com |
| PostgreSQL + Drizzle | Wired to Neon (Singapore); schema pushed |
| OpenRouter (free models) | Wired; requires a server-side key |
| Local Ollama / LM Studio | Wired; requires a reachable OpenAI-compatible endpoint |
| Enquiry webhook relay | Optional; requires `CONCIERGE_WEBHOOK_URL` |
| Leaflet maps | Working with public tile providers (OSM, Esri, OpenTopoMap) |
| Admin / studio auth | Bearer token; no user accounts yet |
| Payments / booking | Not implemented (enquiries only) |

---

## Known issues

- `npm run lint` reports 12 errors / 8 warnings in pre-existing component code
  (React hooks rules, unescaped entities, `<img>` usage). The production build
  and type check both pass. These are design-code issues, not build blockers.

## Credits

- Destination photography served from the Pexels CDN (stock imagery, labelled
  as such in the UI, never presented as a named property).
- Map tiles © OpenStreetMap contributors, Esri/Maxar, OpenTopoMap/SRTM.
- Fonts via Google Fonts through `next/font`.
