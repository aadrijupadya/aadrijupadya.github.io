import Image from "next/image";
import { LuArrowUpRight } from "react-icons/lu";
import { SiLetterboxd } from "react-icons/si";
import { Reveal } from "@/components/Reveal";
import { LETTERBOXD_URL, MOVIES_WATCHED, TOP_MOVIES_2026, type Movie } from "@/content/movies";

/** Count of movies watched on a strip of film, with the Letterboxd link. */
function WatchedStat() {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-[#0c0b0a] text-[#f3f3ea]">
      <div className="film-holes" aria-hidden />
      <div className="flex flex-col gap-6 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div className="flex items-baseline gap-4">
          <span className="font-display text-7xl leading-none text-[#fcfb9b] sm:text-8xl">{MOVIES_WATCHED.count}</span>
          <p className="text-lg text-[#a9a99c]">
            movies watched
            <br />
            {MOVIES_WATCHED.period}
          </p>
        </div>
        {LETTERBOXD_URL && (
          <a
            href={LETTERBOXD_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-lg bg-[#f3f3ea] px-4 py-2.5 text-sm text-[#14140f] transition hover:opacity-85 sm:self-auto"
          >
            <SiLetterboxd className="size-4" aria-hidden />
            See everything on Letterboxd
            <LuArrowUpRight className="size-4" aria-hidden />
          </a>
        )}
      </div>
      <div className="film-holes" aria-hidden />
    </div>
  );
}

/** Theater marquee sign with chasing bulbs. */
function Marquee({ children }: { children: string }) {
  const bulbRow = "absolute inset-x-3 h-2.5 marquee-bulbs";
  return (
    <div className="relative mx-auto max-w-3xl rounded-md border-2 border-[#8a6b44] bg-[#1a0f0f] px-8 py-6 text-center shadow-[0_0_30px_rgba(255,217,102,0.12)]">
      <div className={`${bulbRow} top-2`} aria-hidden />
      <div className={`${bulbRow} top-2 [animation-delay:0.7s] [background-position:9px_0]`} aria-hidden />
      <h2 className="font-display text-2xl tracking-[0.18em] text-[#ffe9a8] uppercase [text-shadow:0_0_14px_rgba(255,217,102,0.55)] sm:text-3xl">
        {children}
      </h2>
      <div className={`${bulbRow} bottom-2`} aria-hidden />
      <div className={`${bulbRow} bottom-2 [animation-delay:0.7s] [background-position:9px_0]`} aria-hidden />
    </div>
  );
}

/** Lobby-poster frame with a ticket-stub caption. */
function PosterCase({ movie }: { movie: Movie }) {
  return (
    <figure className="group">
      <div className="rounded-sm border-[5px] border-[#2b2118] bg-black p-1 shadow-[0_0_0_1px_#8a6b44,0_14px_28px_rgba(0,0,0,0.55)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_0_0_1px_#d9b98a,0_0_34px_rgba(255,217,102,0.25)]">
        <div className="relative aspect-2/3 overflow-hidden">
          <Image
            src={`/movies/${movie.poster}`}
            alt={`${movie.title} poster`}
            fill
            sizes="(min-width: 640px) 30vw, 46vw"
            className="object-cover"
          />
        </div>
      </div>
      <figcaption className="relative mx-1 mt-3 rounded-md border border-dashed border-line bg-raised/70 px-4 py-2.5 before:absolute before:top-1/2 before:-left-2 before:size-3.5 before:-translate-y-1/2 before:rounded-full before:border before:border-line before:bg-bg after:absolute after:top-1/2 after:-right-2 after:size-3.5 after:-translate-y-1/2 after:rounded-full after:border after:border-line after:bg-bg">
        <p className="text-lg leading-snug">{movie.title}</p>
        <p className="mt-0.5 font-mono text-xs text-soft">Dir. {movie.director}</p>
      </figcaption>
    </figure>
  );
}

/** Film-strip stat, then a marquee and lobby posters of this year's favorites. */
export function MovieGallery() {
  return (
    <div className="space-y-14">
      <Reveal>
        <WatchedStat />
      </Reveal>
      <section className="rounded-lg bg-[radial-gradient(ellipse_at_top,rgba(255,217,102,0.07),transparent_60%)] pt-2">
        <Reveal>
          <Marquee>Now showing: my 2026 favorites</Marquee>
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3">
          {TOP_MOVIES_2026.map((movie) => (
            <li key={movie.title}>
              <Reveal>
                <PosterCase movie={movie} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <p className="text-xs text-soft">Posters via Wikipedia.</p>
    </div>
  );
}
