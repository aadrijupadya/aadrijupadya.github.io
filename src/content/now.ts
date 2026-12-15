/** Static "currently" entries for the home page panel. */

/** A place I'm based, effective from a given date (inclusive). */
export interface LocationStop {
  /** ISO date (YYYY-MM-DD) from which this location applies. */
  from: string;
  label: string;
}

/**
 * Location timeline, oldest first. The panel shows the latest stop whose
 * `from` date has passed, so future moves go live without a redeploy.
 */
export const LOCATION_SCHEDULE: readonly LocationStop[] = [
  { from: "2000-01-01", label: "Bengaluru, IN" },
  { from: "2027-01-04", label: "Los Angeles, CA" },
];

export const NOW_WATCHING = { title: "The Sopranos", detail: "Season 5" } as const;
export const NOW_READING = { title: "Catch-22", detail: "Joseph Heller" } as const;

/**
 * Picks the location in effect on a given date.
 * @param date - The moment to resolve, normally "now".
 * @returns The label of the most recent stop that has started.
 */
export function resolveLocation(date: Date): string {
  const today = date.toISOString().slice(0, 10);
  const started = LOCATION_SCHEDULE.filter((stop) => stop.from <= today);
  return (started.at(-1) ?? LOCATION_SCHEDULE[0]).label;
}
