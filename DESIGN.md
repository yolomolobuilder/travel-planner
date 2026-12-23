# Design Notes — Travel Planner

> **Status:** Draft direction (Phase 1). Final design tokens, component specs, and approved screen exports in `/design` will be populated in **Phase 2 (Google Stitch)**.

## Visual Direction

**Railway timetable and transit map clarity.**

- The trip is a single **route line**; each city is a stop along it.
- Each **leg** carries its own assigned color consistently across the route bar, map polyline/pins, daily schedule headers, and budget breakdown.
- That route line is the one memorable visual element. Keep all surrounding surfaces, typography, and controls calm, structured, and quiet.
- Avoid generic dashboard KPI cards, gradients, and decorative illustrations.

## Core Palette (Seed Direction)

| Token        | Light     | Dark      | Usage                                             |
| ------------ | --------- | --------- | ------------------------------------------------- |
| Ink          | `#14213D` | `#F3F6F8` | Primary text, route anchor marks                  |
| Background   | `#F3F6F8` | `#0C1424` | Page canvas                                       |
| Surface      | `#FFFFFF` | `#14213D` | Timetable panels, headers, drawers                |
| Rail Blue    | `#1B6CA8` | `#4EA1DE` | Primary route leg / active indicator / focus ring |
| Route Red    | `#D7263D` | `#F2556A` | Secondary route leg / overlap warning             |
| Signal Amber | `#F4A300` | `#F7B731` | Tertiary route leg / holiday & caution indicator  |

## Typography

- **Headings & times:** `Overpass` (with `font-variant-numeric: tabular-nums` for aligned departure/arrival times and cost columns)
- **Body copy & labels:** `Source Sans 3`

## Accessibility Targets

- WCAG AA contrast in both light and dark modes
- Visible `:focus-visible` outlines
- Full keyboard navigation, including reordering and moving schedule stops
- Responsive layout across mobile (bottom navigation) and desktop (top navigation)

## Planned Stitch Screens (Phase 2)

1. My trips (including first-time empty state)
2. Trip overview: city route and map
3. Explore places in a city
4. Daily schedule
5. Budget and currency converter
6. Settings and saved places
