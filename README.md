# Travel Planner

A local-first web app for planning multi-city trips — where you go, what you do each day, what the weather will be, and what it will cost — built with the clarity of a railway timetable and transit map.

> **Status:** Phase 1 scaffold complete. Features roll out phase by phase (see [Roadmap](#roadmap)).

## Prerequisites

- **Node.js** 22+ (tested on v22.23.1)
- **npm** 10+

## Quick Start

```bash
git clone https://github.com/yolomolobuilder/travel-planner.git
cd travel-planner
cp .env.example .env.local   # optional local overrides
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Scripts

| Command                | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Start Vite development server                     |
| `npm run build`        | Type-check and build production bundle to `dist/` |
| `npm run preview`      | Preview the built app locally                     |
| `npm run typecheck`    | Run strict TypeScript type check (`tsc --noEmit`) |
| `npm run lint`         | Run ESLint                                        |
| `npm run format`       | Format files with Prettier                        |
| `npm run format:check` | Verify Prettier formatting                        |
| `npm test`             | Run Vitest unit tests once                        |
| `npm run test:watch`   | Run Vitest in watch mode                          |
| `npm run test:e2e`     | Run Playwright end-to-end tests                   |

## Tech Stack

- **Framework:** Vite, React 19, TypeScript (strict), Tailwind CSS v4
- **Routing & Data:** React Router (hash routing), TanStack Query
- **Persistence (Phase 3+):** Dexie (IndexedDB), local-first (no backend or accounts in v1)
- **Drag & Drop (Phase 3+):** `dnd-kit`
- **Maps (Phase 4+):** MapLibre GL JS + OpenFreeMap
- **Testing:** Vitest, Testing Library, Playwright

## Planned APIs & Attributions

All core services work without an API key:

| Need                 | Service                                                                         | License / Attribution                                                   |
| -------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Map tiles            | [OpenFreeMap](https://openfreemap.org/) + MapLibre GL JS                        | © OpenStreetMap contributors / OpenFreeMap                              |
| City search          | [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)        | CC-BY 4.0 (free tier: non-commercial use)                               |
| Attractions & places | [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)                | © OpenStreetMap contributors (cached, throttled)                        |
| Descriptions & facts | [Wikidata](https://www.wikidata.org/) & [Wikipedia](https://www.wikipedia.org/) | CC0 / CC BY-SA                                                          |
| Photos               | [Wikimedia Commons](https://commons.wikimedia.org/)                             | Per-file author & license displayed in UI                               |
| Weather forecast     | [Open-Meteo Forecast API](https://open-meteo.com/en/docs)                       | CC-BY 4.0 (16-day horizon; non-commercial free tier)                    |
| Exchange rates       | [Frankfurter](https://frankfurter.dev/) (`api.frankfurter.dev`)                 | Public reference rates, cached daily with rate date                     |
| Public holidays      | [Nager.Date](https://date.nager.at/)                                            | MIT / Open data (CORS checked live in Phase 6)                          |
| Routing (optional)   | [openrouteservice](https://openrouteservice.org/)                               | Optional user-entered key in Settings; straight-line estimate otherwise |

_Nominatim is intentionally not used for autocomplete per its usage policy._

## Roadmap

1. **Phase 1:** Repository, scaffold, CI and `AGENTS.md` (Issue #1)
2. **Phase 2:** Stitch design and approval (Issue #2)
3. **Phase 3:** Trips, multi-city itinerary and local storage (Issue #3)
4. **Phase 4:** Map, city search and places (Issue #4)
5. **Phase 5:** Daily schedule (Issue #5)
6. **Phase 6:** Weather, currency and budget (Issue #6)
7. **Phase 7:** Offline support, export, accessibility, tests and deployment (Issue #7)

## Contributing & Conventions

See [AGENTS.md](./AGENTS.md) for engineering conventions, [DESIGN.md](./DESIGN.md) for visual direction, and [docs/brief.md](./docs/brief.md) for the original brief.
