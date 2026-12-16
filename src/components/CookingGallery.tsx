import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { COOKING_ENTRIES, type CookingEntry } from "@/content/cooking";

/** Formats a YYYY-MM-DD string as "Nov 27, 2026" without timezone drift. */
function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Slight tilts so the prints look pinned up by hand. */
const TILTS = ["-rotate-1", "rotate-1", "rotate-[0.5deg]", "-rotate-[0.5deg]"] as const;

/** Photo print taped to the wall, with its date and optional caption. */
function CookingCard({ entry, index }: { entry: CookingEntry; index: number }) {
  return (
    <figure
      className={`relative h-full rounded-[3px] bg-[#f6f1e7] p-3 pb-5 text-[#2a2118] shadow-[0_10px_22px_rgba(0,0,0,0.35)] transition duration-300 hover:rotate-0 hover:-translate-y-1 ${TILTS[index % TILTS.length]}`}
    >
      <span
        aria-hidden
        className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 bg-[#e8d9a8]/85 shadow-sm"
      />
      <div className="relative aspect-3/4 overflow-hidden">
        <Image
          src={`/cooking/${entry.file}`}
          alt={entry.caption || `Dish made on ${formatDate(entry.date)}`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-4 px-1">
        <time dateTime={entry.date} className="font-mono text-[0.65rem] tracking-widest text-[#8a6b44] uppercase">
          {formatDate(entry.date)}
        </time>
        {entry.caption && <p className="mt-1.5 font-display text-xl leading-snug italic">{entry.caption}</p>}
      </figcaption>
    </figure>
  );
}

/** Chalkboard sign above the wall of prints. */
function ChalkboardSign() {
  return (
    <div className="inline-block -rotate-1 rounded-md border-4 border-[#6b4f35] bg-[#1f2a24] px-6 py-2.5 shadow-[0_6px_16px_rgba(0,0,0,0.4)]">
      <p className="font-display text-2xl text-[#e8efe6] italic">Fresh from the kitchen</p>
    </div>
  );
}

/** Cooking prints pinned on a tiled backsplash, newest first. */
export function CookingGallery() {
  const sortedEntries = [...COOKING_ENTRIES].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="tile-backsplash rounded-xl border border-line bg-raised/40 p-5 sm:p-8">
      <ChalkboardSign />
      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {sortedEntries.map((entry, index) => (
          <li key={entry.file} className="h-full">
            <Reveal className="h-full">
              <CookingCard entry={entry} index={index} />
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
