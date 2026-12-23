# AGENTS.md — Travel Planner Conventions

This file documents the engineering conventions, boundaries, and workflows for any agent or contributor working in this repository.

## Stack & Commands

- **Runtime / UI:** Vite, React 19, TypeScript (strict), Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router with **hash routing** (`HashRouter`) for static/GitHub Pages hosting
- **Data fetching:** TanStack Query v5
- **Local persistence:** Dexie (IndexedDB) — local-first; no backend or user accounts in v1
- **Drag and drop:** `dnd-kit` (with keyboard sensors enabled)
- **Maps:** MapLibre GL JS with OpenFreeMap vector tiles (never `tile.openstreetmap.org`)
- **Tests:** Vitest + Testing Library (unit), Playwright (end-to-end)

Common commands:

```bash
npm run dev           # Start Vite dev server
npm run format:check  # Prettier check
npm run lint          # ESLint
npm run typecheck     # tsc --noEmit (strict + noUncheckedIndexedAccess)
npm test              # Vitest unit tests
npm run test:e2e      # Playwright E2E tests
npm run build         # Production build (dist/)
```

## Directory Layout

- `src/app/` — App shell, router, global providers, layout
- `src/db/` — Dexie schema, migrations, and repository helpers
- `src/services/` — One isolated adapter module per external API
- `src/features/` — Feature slices (`trips`, `itinerary`, `map`, `places`, `schedule`, `budget`, `converter`, `settings`)
- `src/lib/` — Pure utilities (date math, Haversine distance, leg colors, validation)
- `src/test/` — Test setup and shared helpers
- `e2e/` — Playwright end-to-end specs
- `docs/brief.md` — Original project brief
- `DESIGN.md` & `/design` — Approved Stitch design notes and screen exports (Phase 2)

## Non-Negotiable Rules

1. **Read current API docs before integrating any service.** Do not guess endpoints, query params, or rate limits.
2. **Never commit secrets or API keys.** Use `.env.local` (git-ignored) and keep `.env.example` up to date. User-provided `openrouteservice` keys live only in browser local storage / IndexedDB.
3. **Never fabricate data.**
   - Weather beyond Open-Meteo's 16-day forecast range must explicitly say the forecast is not available yet.
   - Without an `openrouteservice` key (or on failure), show straight-line distance labeled as a straight-line estimate.
   - Do not use Nominatim for autocomplete.
   - If an external API fails or blocks CORS (e.g. Nager.Date), surface an honest state instead of mocking responses or routing production traffic through untrusted public proxies.
4. **Adapter isolation & resilience:**
   - Every external API sits in its own `src/services/<name>.ts` module with typed responses, abort support, caching, polite retry/backoff on rate limits (`429`/`503`), and distinct loading/empty/error states.
   - One failing API must never crash or block the rest of the application.
5. **Attribution:**
   - Always keep OpenStreetMap / OpenFreeMap attribution visible on maps.
   - Always display author and license for Wikimedia Commons images.
   - Credit Open-Meteo (CC-BY 4.0) and Frankfurter with rate date.
6. **Design direction:**
   - Railway timetable & transit map clarity; the multi-city route line (per-leg color carried through map, schedule, and budget) is the memorable element — keep everything else quiet.
   - Overpass for headings and times (`tabular-nums`), Source Sans 3 for body text.
   - Support light and dark mode, WCAG AA contrast, and full keyboard accessibility.
   - Avoid generic dashboard cards, gradients, and decorative illustrations.

## Git & Review Workflow

- Work on feature branches named `phase-<n>/<short-slug>` (or `feat/...`, `fix/...`).
- Open one pull request per phase targeting `main`; reference the matching GitHub issue (`Closes #<n>`).
- Do not push directly to `main` after repository setup; wait for user approval before merging.
- Ensure `format:check`, `lint`, `typecheck`, `test`, and `build` pass before opening a PR.
