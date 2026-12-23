import { useEffect, useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import {
  CalendarClock,
  Compass,
  Map as MapIcon,
  Moon,
  Settings,
  Sun,
  TrainFront,
  Wallet,
} from 'lucide-react';

type ThemeMode = 'light' | 'dark';

interface NavItem {
  to: string;
  label: string;
  icon: typeof TrainFront;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'My Trips', icon: TrainFront },
  { to: '/overview', label: 'Overview', icon: MapIcon },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/schedule', label: 'Schedule', icon: CalendarClock },
  { to: '/budget', label: 'Budget', icon: Wallet },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const SAMPLE_STOPS = [
  { code: 'SOF', city: 'Sofia', dates: 'Planned · Phase 3', color: 'var(--tp-rail)' },
  { code: 'VIE', city: 'Vienna', dates: 'Planned · Phase 3', color: 'var(--tp-route)' },
  { code: 'PRG', city: 'Prague', dates: 'Planned · Phase 3', color: 'var(--tp-signal)' },
];

interface PlaceholderViewProps {
  title: string;
  phase: string;
  summary: string;
}

function PlaceholderView({ title, phase, summary }: PlaceholderViewProps) {
  return (
    <section
      aria-labelledby="view-heading"
      className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[var(--tp-border)] pb-4">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[var(--tp-muted)]">
            {phase}
          </p>
          <h1 id="view-heading" className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            {title}
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tp-border)] bg-[var(--tp-surface)] px-3 py-1 text-xs font-semibold text-[var(--tp-muted)]">
          <span className="h-2 w-2 rounded-full bg-[var(--tp-rail)]" aria-hidden="true" />
          Scaffold
        </span>
      </div>

      <p className="max-w-2xl text-base leading-relaxed text-[var(--tp-muted)]">{summary}</p>

      <div
        className="mt-8 rounded-lg border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5"
        aria-label="Route line preview"
      >
        <div className="mb-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[var(--tp-muted)]">
          <span>Route Line Direction</span>
          <span className="tabular-nums">3 stops · Phase 1 preview</span>
        </div>

        <ol className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-0">
          {SAMPLE_STOPS.map((stop, index) => (
            <li key={stop.code} className="flex flex-1 items-center">
              <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 bg-[var(--tp-surface)] font-display text-xs font-bold tracking-wide"
                  style={{ borderColor: stop.color, color: 'var(--tp-ink)' }}
                >
                  {stop.code}
                </span>
                <div>
                  <p className="font-display text-base font-bold leading-tight">{stop.city}</p>
                  <p className="text-xs text-[var(--tp-muted)]">{stop.dates}</p>
                </div>
              </div>
              {index < SAMPLE_STOPS.length - 1 ? (
                <div
                  className="mx-3 hidden h-1 flex-1 rounded-full sm:block"
                  style={{ backgroundColor: stop.color }}
                  aria-hidden="true"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--tp-bg)] text-[var(--tp-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[var(--tp-surface)] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-20 border-b border-[var(--tp-border)] bg-[var(--tp-surface)]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded bg-[var(--tp-ink)] text-[var(--tp-surface)]"
              aria-hidden="true"
            >
              <TrainFront className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-bold tracking-tight">Travel Planner</span>
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  [
                    'inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-semibold transition-colors',
                    isActive
                      ? 'bg-[var(--tp-surface-muted)] text-[var(--tp-ink)]'
                      : 'text-[var(--tp-muted)] hover:bg-[var(--tp-surface-muted)] hover:text-[var(--tp-ink)]',
                  ].join(' ')
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-ink)] hover:bg-[var(--tp-surface-muted)]"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <main id="main-content" className="flex-1 pb-20 md:pb-8">
        <Routes>
          <Route
            path="/"
            element={
              <PlaceholderView
                title="My Trips"
                phase="Phase 1 Scaffold"
                summary="Local-first multi-city trip planning with railway-timetable clarity. Stitch designs arrive in Phase 2, and trip creation with IndexedDB persistence lands in Phase 3."
              />
            }
          />
          <Route
            path="/overview"
            element={
              <PlaceholderView
                title="Trip Overview"
                phase="Scheduled · Phase 3 & 4"
                summary="Multi-city route line with drag-to-reorder legs, automatic date recalculation, and interactive MapLibre + OpenFreeMap route map."
              />
            }
          />
          <Route
            path="/explore"
            element={
              <PlaceholderView
                title="Explore Places"
                phase="Scheduled · Phase 4"
                summary="Search attractions near any trip city via Overpass API with Wikidata/Wikipedia descriptions and attributed Wikimedia Commons photos."
              />
            }
          />
          <Route
            path="/schedule"
            element={
              <PlaceholderView
                title="Daily Schedule"
                phase="Scheduled · Phase 5"
                summary="Time-ordered stops with duration, notes, cross-day drag and drop, overlap warnings, and optional openrouteservice directions."
              />
            }
          />
          <Route
            path="/budget"
            element={
              <PlaceholderView
                title="Budget & Currency"
                phase="Scheduled · Phase 6"
                summary="Planned and actual expenses in any currency converted to your home currency (EUR default) using cached Frankfurter daily rates."
              />
            }
          />
          <Route
            path="/settings"
            element={
              <PlaceholderView
                title="Settings & Saved Places"
                phase="Scheduled · Phase 4–7"
                summary="Manage home currency, theme, optional openrouteservice API key, saved places, JSON trip import/export, and offline cache."
              />
            }
          />
        </Routes>
      </main>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--tp-border)] bg-[var(--tp-surface)] md:hidden"
      >
        <ul className="grid grid-cols-6">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  [
                    'flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-semibold',
                    isActive ? 'text-[var(--tp-rail)]' : 'text-[var(--tp-muted)]',
                  ].join(' ')
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="truncate">{label.replace('My ', '')}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
