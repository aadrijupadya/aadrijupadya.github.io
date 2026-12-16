/**
 * Cooking photos. To add one: drop the image in `public/cooking/`, then add an
 * entry below. Order doesn't matter; the page sorts newest first.
 */
export interface CookingEntry {
  /** File name inside `public/cooking/`. */
  file: string;
  /** Day the dish was made, as YYYY-MM-DD. */
  date: string;
  /** What it is, or a short story. Leave empty to show only the date. */
  caption: string;
}

export const COOKING_INTRO =
  "I’ve gotten into cooking recently and am still figuring things out. I know some of these don't look the most appetizing but I assure you they tasted great.";

export const COOKING_ENTRIES: readonly CookingEntry[] = [
  // Dates below come from each photo's timestamp; fix any that are off.
  { file: "IMG_0188.jpg", date: "2026-11-18", caption: "Friendsgiving with the fellas @ UCLA (including a casserole I baked with my roommate)" },
  { file: "IMG_0258.jpg", date: "2026-11-27", caption: "Tofu and japchae, made with my mom for a Friendsgiving" },
  { file: "IMG_0266.jpg", date: "2026-11-29", caption: "A lemon and vanilla eggless cake that I baked for my mom's birthday" },
  { file: "IMG_8762.jpg", date: "2026-04-01", caption: "Cheese and bean quesadilla w/ homemade guac @ UCLA Culinary Kitchen" },
  { file: "IMG_9279.jpg", date: "2026-06-26", caption: "Mediterranean Salad w/ tofurkey" },
  { file: "IMG_9911.jpg", date: "2026-09-22", caption: "Banana bread pudding made w/ leftover ingredients w/ my roommates" },
];
