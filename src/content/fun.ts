import type { IconType } from "react-icons";
import { LuCamera, LuChefHat, LuClapperboard, LuLibrary, LuMusic, LuPenLine, LuTv } from "react-icons/lu";

export type FunSlug = "cooking" | "tv" | "movies" | "bookshelf" | "music" | "photos" | "writing";

export interface FunTopic {
  slug: FunSlug;
  title: string;
  /** One line shown on the card. */
  blurb: string;
  icon: IconType;
  /** Topics marked "soon" show a badge and don't link anywhere yet. */
  status: "live" | "soon";
  /** External link; when set the card opens it in a new tab instead of a page. */
  href?: string;
}

/** Cards on the About page, in display order. */
export const FUN_TOPICS: readonly FunTopic[] = [
  { slug: "cooking", title: "Cooking", blurb: "What I’m making in the kitchen.", icon: LuChefHat, status: "live" },
  { slug: "tv", title: "TV", blurb: "Shows I’m watching and loved.", icon: LuTv, status: "live" },
  { slug: "movies", title: "Movies", blurb: "Films worth your time.", icon: LuClapperboard, status: "live" },
  { slug: "bookshelf", title: "Bookshelf", blurb: "Current and favorite reads.", icon: LuLibrary, status: "live" },
  {
    slug: "music",
    title: "Music",
    blurb: "What I’m listening to, on Last.fm.",
    icon: LuMusic,
    status: "live",
    href: "https://www.last.fm/user/Sadridge",
  },
  { slug: "photos", title: "Photos", blurb: "Moments from outside the screen.", icon: LuCamera, status: "soon" },
  { slug: "writing", title: "Writing", blurb: "Notes and essays.", icon: LuPenLine, status: "soon" },
];
