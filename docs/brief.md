# Build: Intelligent Travel Planner

You are the lead engineer on this project. Design it in Google Stitch (through the Stitch MCP), build it here, and keep everything in GitHub.

## How to work

1. Before writing code, produce an implementation plan and a task list. Wait for my approval.
2. Work in the phases below. At the end of each phase, run the app, test it in the browser, show me screenshots, commit, push and stop for my review.
3. Before integrating any API, read its current official documentation and usage policy. Do not rely on memory for endpoints or limits.
4. Never commit API keys or tokens. Use `.env.local` (git-ignored) and provide `.env.example`.
5. If something here is impossible or a bad idea, say so and propose an alternative. Do not silently replace it with mock data.

## Product

A web app for planning multi-city trips: where I go, what I do each day, what the weather will be and what it will cost. It must work well on phone and desktop.

### Features (version 1)

- **Trips:** create, edit, duplicate and delete trips with dates and travellers.
- **Multi-city itinerary:** add cities, set nights in each, drag to reorder. Dates recalculate automatically.
- **Interactive map:** city route, saved places, and a per-day view with numbered stops.
- **Places and attractions:** search near a city, filter by category, see description and photo, save, and assign to a day.
- **Daily schedule:** time-ordered stops with duration and notes, drag between days, warnings for overlaps.
- **Weather:** forecast per city and day. For dates beyond the forecast range, say the forecast is not available yet. Never invent one.
- **Currency:** convert between currencies; default home currency is EUR. Show the rate date.
- **Budget:** planned and actual costs by category (transport, stay, food, activities, other), entered in any currency, totalled in the home currency. Show per day, per city and per traveller.
- **Export:** trip as JSON (with re-import), and a printable daily schedule.

### Not in version 1

Accounts, a backend, bookings, payments and AI-generated itineraries.

## APIs

| Need | Service | Notes |
|---|---|---|
| Map rendering | MapLibre GL JS with OpenFreeMap tiles | No key. Show OpenStreetMap attribution. Do not use tile.openstreetmap.org |
| City search | Open-Meteo Geocoding API | Debounced search-as-you-type |
| Attractions and places | Overpass API (OpenStreetMap) | Cache results, limit query area, handle timeouts |
| Descriptions and facts | Wikidata, Wikipedia | Link from OSM `wikidata` tags; batch requests |
| Photos | Wikimedia Commons | Show author and licence |
| Weather | Open-Meteo Forecast API | Free tier is for non-commercial use |
| Exchange rates | Frankfurter (api.frankfurter.dev) | Cache daily; read the supported currency list from the API |
| Public holidays | Nager.Date | Flag holidays in the schedule |
| Walking and driving routes (optional) | openrouteservice | User enters their own key in Settings. Without it, show straight-line distance and label it as such |

Do not use Nominatim for autocomplete; its policy forbids it.

Put each service behind its own adapter module with typed responses, caching, loading, empty and error states, and a polite retry on rate limits. One failing API must not break the rest of the app.

## Tech stack

- Vite, React, TypeScript (strict), Tailwind CSS
- React Router with hash routing, TanStack Query for API data
- Dexie (IndexedDB) for trips and saved places (local-first)
- dnd-kit for drag and drop
- Vitest for unit tests, Playwright for end-to-end tests
- PWA, so saved trips can be opened offline (map tiles and live data may be unavailable)

## Design (Stitch)

Create a Stitch project called "Travel Planner" and generate these screens for both mobile and desktop:

1. My trips (including the first-time empty state)
2. Trip overview: city route and map
3. Explore places in a city
4. Daily schedule
5. Budget and currency converter
6. Settings and saved places

**Direction:** the clarity of a railway timetable and transit map. The trip is a line, each city is a stop on it, and each leg has its own colour that carries through the map, schedule and budget. This route line is the one memorable element; keep everything else quiet.

- Colours: ink `#14213D`, background `#F3F6F8`, surface `#FFFFFF`, rail blue `#1B6CA8`, route red `#D7263D`, signal amber `#F4A300`
- Type: Overpass for headings and times, Source Sans 3 for body text
- Light and dark mode, WCAG AA contrast, keyboard accessible
- Avoid generic dashboard cards, gradients and decorative illustrations
- Use realistic sample content, for example Sofia, Vienna and Prague

Show me the screens and wait for approval. Then export the design tokens into the Tailwind theme, save the design notes in `DESIGN.md` and screen exports in `/design`, and build to match.

## GitHub

- Create a repository named `travel-planner`. Ask me whether it should be public or private first.
- Add `README.md` (setup, scripts, APIs and attributions), `AGENTS.md` (project conventions for agents), `DESIGN.md`, `.gitignore` and `.env.example`.
- Save this brief as `docs/brief.md`.
- Create issues for each phase, work on feature branches and open a pull request per phase. I approve merges.
- GitHub Actions: lint, type check, tests and build on every pull request. Deploy `main` to GitHub Pages if the repository allows it.

## Phases

1. Repository, scaffold, CI and `AGENTS.md`
2. Stitch design and approval
3. Trips, multi-city itinerary and local storage
4. Map, city search and places
5. Daily schedule
6. Weather, currency and budget
7. Offline support, export, accessibility, tests and deployment

## Definition of done

A new user can create a three-city trip, save attractions, arrange them into days, see weather where available, add costs in two currencies and reload the page without losing anything. CI passes and the README lets someone else run the project.
