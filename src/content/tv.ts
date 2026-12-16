/**
 * TV shows. Posters live in `public/tv/` and are referenced by file name.
 * To add a show: drop a poster there and add an entry to `TV_SHOWS`.
 */
export interface TvShow {
  title: string;
  /** File name inside `public/tv/`. */
  poster: string;
  /** How far I got, e.g. "All 6 seasons". */
  progress: string;
}

export const TV_INTRO = "Top shows I’ve watched and enjoyed over the last few years. Mostly into sci-fi and dramas.";

/** What I'm watching right now; featured above the grid. */
export const CURRENTLY_WATCHING: TvShow = {
  title: "The Sopranos",
  poster: "the-sopranos.jpg",
  progress: "Season 5",
};

/** Shows I've watched and enjoyed, in the order they appear on the page. */
export const TV_SHOWS: readonly TvShow[] = [
  { title: "BoJack Horseman", poster: "bojack-horseman.jpg", progress: "All 6 seasons" },
  { title: "How I Met Your Mother", poster: "how-i-met-your-mother.jpg", progress: "All 9 seasons" },
  { title: "Friday Night Lights", poster: "friday-night-lights.jpg", progress: "All 5 seasons" },
  { title: "Suits", poster: "suits.jpg", progress: "Seasons 1–3" },
  { title: "Silicon Valley", poster: "silicon-valley.jpg", progress: "Mid-season 4" },
  { title: "The Boys", poster: "the-boys.jpg", progress: "Season 5" },
  { title: "Court of Gold", poster: "court-of-gold.jpg", progress: "Watched" },
  { title: "Dexter", poster: "dexter.jpg", progress: "Seasons 1–2" },
  { title: "Invincible", poster: "invincible.jpg", progress: "Through season 4" },
  { title: "Dark", poster: "dark.jpg", progress: "All 3 seasons" },
  { title: "Gilmore Girls", poster: "gilmore-girls.jpg", progress: "Season 1" },
  { title: "Andor", poster: "andor.jpg", progress: "Season 2 (unfinished)" },
  { title: "Squid Game", poster: "squid-game.jpg", progress: "Seasons 1–3" },
  { title: "Chernobyl", poster: "chernobyl.jpg", progress: "Watched" },
  { title: "Succession", poster: "succession.jpg", progress: "3 seasons" },
  { title: "The Family Man", poster: "the-family-man.jpg", progress: "Watched" },
];
