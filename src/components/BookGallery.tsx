import { LuArrowUpRight } from "react-icons/lu";
import { SiGoodreads } from "react-icons/si";
import { Bookcase } from "@/components/Bookcase";
import { Reveal } from "@/components/Reveal";
import { CURRENTLY_READING, FAVORITE_SHELVES, GOODREADS_URL, WANT_TO_READ_SHELVES } from "@/content/books";

/** Featured "reading now" shelf with a big cover beside the title. */
function ReadingNow() {
  const book = CURRENTLY_READING;
  return (
    <Reveal>
      <div className="flex items-end gap-6 overflow-hidden rounded-lg border-[6px] border-[#4a3624] bg-[#1b140d] px-6 pt-8 shadow-[inset_0_6px_24px_rgba(0,0,0,0.7)] sm:gap-10 sm:px-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/books/${book.cover}`}
          alt={`${book.title} cover`}
          className="-mb-px h-56 w-auto -rotate-3 origin-bottom-left rounded-[2px] shadow-[4px_6px_14px_rgba(0,0,0,0.6)] sm:h-72"
        />
        <div className="pb-6 sm:pb-8">
          <p className="flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-[#d9b98a] uppercase">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Currently reading
          </p>
          <h2 className="mt-3 text-4xl leading-tight text-[#f3ecdf] sm:text-6xl">{book.title}</h2>
          <p className="mt-2 text-lg text-[#b9a98f]">{book.author}</p>
        </div>
      </div>
      <div className="mx-auto -mt-px h-3.5 rounded-sm bg-gradient-to-b from-[#6b4f35] via-[#54402b] to-[#3a2b1d] shadow-[0_8px_14px_-6px_rgba(0,0,0,0.6)]" />
    </Reveal>
  );
}

/** Section heading in the same mono style as the rest of the site. */
function SectionTitle({ children }: { children: string }) {
  return <h2 className="mb-6 font-mono text-sm font-normal tracking-normal text-soft">{children}</h2>;
}

/** Reading now, favorites by year, and the want-to-read pile, all on wooden shelves. */
export function BookGallery() {
  return (
    <div className="space-y-16">
      <a
        href={GOODREADS_URL}
        target="_blank"
        rel="noreferrer"
        className="-mt-4 inline-flex items-center gap-2 rounded-lg border border-fg bg-fg px-4 py-2.5 text-sm text-bg transition hover:opacity-85"
      >
        <SiGoodreads className="size-4" aria-hidden />
        See everything on Goodreads
        <LuArrowUpRight className="size-4" aria-hidden />
      </a>
      <section className="!mt-10">
        <ReadingNow />
      </section>
      <section>
        <SectionTitle>Favorite reads from the past few years</SectionTitle>
        <Bookcase shelves={FAVORITE_SHELVES} />
      </section>
      <section>
        <SectionTitle>Want to read</SectionTitle>
        <Bookcase shelves={WANT_TO_READ_SHELVES} />
      </section>
      <p className="text-xs text-soft">
        Covers via{" "}
        <a className="underline underline-offset-4 hover:text-fg" href="https://openlibrary.org" target="_blank" rel="noreferrer">
          Open Library
        </a>
        .
      </p>
    </div>
  );
}
