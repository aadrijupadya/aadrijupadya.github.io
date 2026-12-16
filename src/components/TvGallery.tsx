import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { CURRENTLY_WATCHING, TV_SHOWS, type TvShow } from "@/content/tv";

/** Poster at a fixed 2:3 ratio; scanlines fade in on hover like a CRT. */
function Poster({ show, sizes, isLit = false }: { show: TvShow; sizes: string; isLit?: boolean }) {
  return (
    <div className="group/screen relative aspect-2/3 overflow-hidden rounded-lg bg-raised">
      <Image src={`/tv/${show.poster}`} alt={`${show.title} poster`} fill sizes={sizes} className="object-cover" />
      <div
        aria-hidden
        className={`scanlines pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isLit ? "opacity-70" : "opacity-0 group-hover/screen:opacity-100"
        }`}
      />
    </div>
  );
}

/** Featured card for the show I'm in the middle of. */
function CurrentlyWatching({ show }: { show: TvShow }) {
  return (
    <div className="relative flex items-center gap-6 rounded-xl border border-accent/40 bg-raised/60 p-5 sm:gap-8 sm:p-6">
      <span className="absolute top-4 right-5 font-mono text-[0.65rem] tracking-widest text-soft uppercase">
        Ch. 05
      </span>
      <div className="w-28 shrink-0 rounded-2xl border-[5px] border-[#2a2a28] bg-black p-1 shadow-[0_10px_24px_rgba(0,0,0,0.5)] sm:w-40">
        <Poster show={show} sizes="160px" isLit />
      </div>
      <div>
        <p className="flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-accent uppercase">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Currently watching
        </p>
        <h2 className="mt-3 text-4xl leading-tight sm:text-6xl">{show.title}</h2>
        <p className="mt-2 text-lg text-soft">{show.progress}</p>
      </div>
    </div>
  );
}

/** Currently-watching feature followed by a poster grid of past favorites. */
export function TvGallery() {
  return (
    <div className="space-y-12">
      <Reveal>
        <CurrentlyWatching show={CURRENTLY_WATCHING} />
      </Reveal>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {TV_SHOWS.map((show) => (
          <li key={show.title}>
            <Reveal>
              <Poster show={show} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw" />
              <p className="mt-3 leading-snug">{show.title}</p>
              <p className="mt-0.5 font-mono text-xs text-soft">{show.progress}</p>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="text-xs text-soft">
        Posters and show data via{" "}
        <a className="underline underline-offset-4 hover:text-fg" href="https://www.tvmaze.com" target="_blank" rel="noreferrer">
          TVMaze
        </a>
        .
      </p>
    </div>
  );
}
