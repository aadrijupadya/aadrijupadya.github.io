import { Reveal } from "@/components/Reveal";
import type { Book, Shelf } from "@/content/books";

/** Slight height variety so a shelf doesn't look like a perfect row. */
const BOOK_HEIGHTS = ["h-40 sm:h-[11.5rem]", "h-36 sm:h-44", "h-[10.5rem] sm:h-48", "h-[9.5rem] sm:h-[10.5rem]"] as const;

const PLANK =
  "h-3.5 rounded-sm bg-gradient-to-b from-[#6b4f35] via-[#54402b] to-[#3a2b1d] shadow-[0_8px_14px_-6px_rgba(0,0,0,0.6)]";

/** Cover on the shelf; lifts on hover and shows a caption. */
export function BookCover({ book, heightClass }: { book: Book; heightClass: string }) {
  const caption = [book.author, book.note].filter(Boolean).join(" · ");
  return (
    <li className="group relative shrink-0">
      <button
        type="button"
        aria-label={`${book.title} by ${book.author}${book.note ? `, ${book.note.toLowerCase()}` : ""}`}
        className="relative block cursor-default origin-bottom transition duration-300 ease-out group-hover:-translate-y-2 group-hover:-rotate-1 focus-visible:-translate-y-2"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/books/${book.cover}`}
          alt=""
          loading="lazy"
          className={`${heightClass} w-auto rounded-[2px] object-cover shadow-[3px_4px_10px_rgba(0,0,0,0.55),inset_3px_0_4px_rgba(255,255,255,0.12)]`}
        />
        {book.note && (
          <span
            aria-hidden
            className="absolute -top-1 right-2 h-6 w-2.5 bg-accent [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]"
          />
        )}
      </button>
      <div
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 w-max max-w-48 -translate-x-1/2 rounded-md border border-line bg-bg px-3 py-2 text-center text-xs opacity-0 shadow-lg transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        <p className="text-fg">{book.title}</p>
        <p className="mt-0.5 text-soft">{caption}</p>
      </div>
    </li>
  );
}

/** One shelf row: a plaque label, books standing on a wooden plank. */
function ShelfRow({ shelf, offset }: { shelf: Shelf; offset: number }) {
  return (
    <div className="px-4 pt-6 sm:px-6">
      <p className="inline-block rounded-sm border border-[#8a6b44]/60 bg-[#2a2016] px-2 py-0.5 font-mono text-[0.65rem] tracking-widest text-[#d9b98a] uppercase">
        {shelf.label}
      </p>
      <ul className="flex items-end gap-1.5 overflow-x-auto pt-16 pb-0 [scrollbar-width:thin]">
        {shelf.books.map((book, index) => (
          <BookCover key={book.title} book={book} heightClass={BOOK_HEIGHTS[(index + offset) % BOOK_HEIGHTS.length]} />
        ))}
      </ul>
      <div className={PLANK} />
    </div>
  );
}

/** Wooden bookcase made of one or more shelves. */
export function Bookcase({ shelves }: { shelves: readonly Shelf[] }) {
  return (
    <Reveal>
      <div className="space-y-0 overflow-hidden rounded-lg border-[6px] border-[#4a3624] bg-[#1b140d] pb-4 shadow-[inset_0_6px_24px_rgba(0,0,0,0.7)]">
        {shelves.map((shelf, index) => (
          <ShelfRow key={shelf.label} shelf={shelf} offset={index} />
        ))}
      </div>
    </Reveal>
  );
}
