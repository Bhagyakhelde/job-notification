# Job Notification Tracker

A no-login job board that aggregates fresh jobs daily from LinkedIn, Naukri, and Indeed. Premium design, apply-out to source URLs.

## Structure

- `apps/web` — Next.js 14+ frontend (App Router)
- `apps/api` — Node Fastify backend (jobs API + ingestion)

## Setup

```bash
npm install
cp apps/api/.env.example apps/api/.env   # configure API keys and DB
npm run dev
```

- Frontend: http://localhost:3000
- API: http://localhost:4000

## Scripts

- `npm run dev` — run frontend and API
- `npm run dev:web` / `npm run dev:api` — run individually
- `npm run ingest` — run job ingestion (run from `apps/api`: `cd apps/api && npm run ingest`). Schedule daily (e.g. cron or GitHub Actions) for fresh jobs.

## Data sources

- **Indeed:** Public RSS; may return 403 in some environments. In dev, a demo job is seeded when no jobs are returned.
- **LinkedIn / Naukri:** Set `LINKEDIN_API_KEY` and/or `NAUKRI_API_KEY` in `apps/api/.env` to enable third-party adapters.

## Features

- **No login** — Browse and apply from the board; Apply opens the source site.
- **Saved jobs** — Save jobs to this browser (localStorage); view and remove on the Saved page.
- **Filters** — By source (LinkedIn, Indeed, Naukri) and “Last 24h” freshness.
- **SEO** — Meta title/description, Open Graph, and Twitter cards (set `NEXT_PUBLIC_SITE_URL` for production).

## Design

See [docs/design-system.md](docs/design-system.md) for tokens and components.
