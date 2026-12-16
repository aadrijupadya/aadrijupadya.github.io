/**
 * Books. Covers live in `public/books/` and are referenced by file name.
 * To add a book: drop a cover there and add an entry to a shelf below.
 */
export interface Book {
  title: string;
  author: string;
  /** File name inside `public/books/`. */
  cover: string;
  /** Short note such as "Unfinished"; shows a bookmark on the cover. */
  note?: string;
}

export interface Shelf {
  /** Small label for the shelf, e.g. a year. */
  label: string;
  books: readonly Book[];
}

export const BOOKS_INTRO =
  "What I’m reading now, my favorites from the past few years, and what’s next on the list.";

/** Link to my Goodreads profile. */
export const GOODREADS_URL = "https://www.goodreads.com/user/show/179612907-aadrij-upadya";

export const CURRENTLY_READING: Book = {
  title: "Catch-22",
  author: "Joseph Heller",
  cover: "catch-22.jpg",
};

/** Favorite reads, one shelf per year, newest first. */
export const FAVORITE_SHELVES: readonly Shelf[] = [
  {
    label: "2026",
    books: [
      { title: "Murder on the Links", author: "Agatha Christie", cover: "murder-on-the-links.jpg" },
      { title: "Project Hail Mary", author: "Andy Weir", cover: "project-hail-mary.jpg" },
      { title: "Cosmos", author: "Carl Sagan", cover: "cosmos.jpg", note: "Unfinished" },
      { title: "The Almanack of Naval Ravikant", author: "Eric Jorgenson", cover: "the-almanack-of-naval-ravikant.jpg" },
      { title: "Kafka on the Shore", author: "Haruki Murakami", cover: "kafka-on-the-shore.jpg" },
      { title: "The Alchemist", author: "Paulo Coelho", cover: "the-alchemist.jpg" },
    ],
  },
  {
    label: "2025",
    books: [
      { title: "Atomic Habits", author: "James Clear", cover: "atomic-habits.jpg" },
      { title: "I, Robot", author: "Isaac Asimov", cover: "i-robot.jpg" },
      {
        title: "Good Economics for Hard Times",
        author: "Abhijit Banerjee & Esther Duflo",
        cover: "good-economics-for-hard-times.jpg",
      },
    ],
  },
  {
    label: "2024",
    books: [
      { title: "1984", author: "George Orwell", cover: "1984.jpg" },
      { title: "Brave New World", author: "Aldous Huxley", cover: "brave-new-world.jpg" },
      { title: "Crime and Punishment", author: "Fyodor Dostoevsky", cover: "crime-and-punishment.jpg" },
      { title: "Siddhartha", author: "Hermann Hesse", cover: "siddhartha.jpg" },
      { title: "Calvin and Hobbes", author: "Bill Watterson", cover: "calvin-and-hobbes.jpg" },
      { title: "The Three-Body Problem", author: "Cixin Liu", cover: "the-three-body-problem.jpg" },
    ],
  },
  {
    label: "2023",
    books: [
      { title: "The Iliad", author: "Homer", cover: "the-iliad.jpg" },
      { title: "Pride and Prejudice", author: "Jane Austen", cover: "pride-and-prejudice.jpg" },
      { title: "The Grapes of Wrath", author: "John Steinbeck", cover: "the-grapes-of-wrath.jpg" },
      { title: "The Sun Also Rises", author: "Ernest Hemingway", cover: "the-sun-also-rises.jpg" },
      { title: "Everything I Never Told You", author: "Celeste Ng", cover: "everything-i-never-told-you.jpg" },
    ],
  },
];

/** Books I plan to read, split across two shelves. */
export const WANT_TO_READ_SHELVES: readonly Shelf[] = [
  {
    label: "Up next",
    books: [
      { title: "The Count of Monte Cristo", author: "Alexandre Dumas", cover: "the-count-of-monte-cristo.jpg" },
      { title: "Sapiens", author: "Yuval Noah Harari", cover: "sapiens.jpg" },
      { title: "The Pragmatic Programmer", author: "David Thomas & Andrew Hunt", cover: "the-pragmatic-programmer.jpg" },
      { title: "Snow Crash", author: "Neal Stephenson", cover: "snow-crash.jpg" },
      { title: "The Conquest of Bread", author: "Peter Kropotkin", cover: "the-conquest-of-bread.jpg" },
    ],
  },
  {
    label: "Later",
    books: [
      { title: "Exhalation", author: "Ted Chiang", cover: "exhalation.jpg" },
      { title: "Stories of Your Life and Others", author: "Ted Chiang", cover: "stories-of-your-life-and-others.jpg" },
      { title: "The Castle", author: "Franz Kafka", cover: "the-castle.jpg" },
      { title: "The Glass Bead Game", author: "Hermann Hesse", cover: "the-glass-bead-game.jpg" },
    ],
  },
];
