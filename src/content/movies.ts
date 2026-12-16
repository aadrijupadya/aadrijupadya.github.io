/**
 * Movies. Posters live in `public/movies/` and are referenced by file name.
 * Set `LETTERBOXD_URL` to show the "See everything" button.
 */
export interface Movie {
  title: string;
  director: string;
  /** File name inside `public/movies/`. */
  poster: string;
}

export const MOVIES_INTRO = "A running tally of what I’ve watched, plus the ones that stuck with me this year.";

/** Link to my Letterboxd profile; the button stays hidden while this is null. */
export const LETTERBOXD_URL: string | null = "https://letterboxd.com/aadriju/";

export const MOVIES_WATCHED = { count: 132, period: "over the last 3 years" } as const;

/** Favorites from 2026, in display order. */
export const TOP_MOVIES_2026: readonly Movie[] = [
  { title: "Train Dreams", director: "Clint Bentley", poster: "train-dreams.jpg" },
  { title: "Obsession", director: "Curry Barker", poster: "obsession.jpg" },
  { title: "Se7en", director: "David Fincher", poster: "se7en.jpg" },
  { title: "Heat", director: "Michael Mann", poster: "heat.jpg" },
  { title: "Zodiac", director: "David Fincher", poster: "zodiac.jpg" },
  { title: "The Drama", director: "Kristoffer Borgli", poster: "the-drama.jpg" },
];
