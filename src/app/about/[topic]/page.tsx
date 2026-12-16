import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft } from "react-icons/lu";
import { BookGallery } from "@/components/BookGallery";
import { CookingGallery } from "@/components/CookingGallery";
import { MovieGallery } from "@/components/MovieGallery";
import { PageShell } from "@/components/PageShell";
import { PhotoCollage } from "@/components/PhotoCollage";
import { TvGallery } from "@/components/TvGallery";
import { BOOKS_INTRO } from "@/content/books";
import { COOKING_INTRO } from "@/content/cooking";
import { FUN_TOPICS, type FunSlug, type FunTopic } from "@/content/fun";
import { MOVIES_INTRO } from "@/content/movies";
import { TV_INTRO } from "@/content/tv";

/** Page intros that replace the card blurb. */
const TOPIC_INTROS: Partial<Record<FunSlug, string>> = {
  cooking: COOKING_INTRO,
  tv: TV_INTRO,
  movies: MOVIES_INTRO,
  bookshelf: BOOKS_INTRO,
};

/** Only live, on-site topics are exported; anything else 404s. */
export const dynamicParams = false;

interface TopicPageProps {
  params: Promise<{ topic: string }>;
}

const LIVE_TOPICS: readonly FunTopic[] = FUN_TOPICS.filter((topic) => topic.status === "live" && !topic.href);

/** Looks up a live topic by its URL slug. */
function findTopic(slug: string): FunTopic | undefined {
  return LIVE_TOPICS.find((topic) => topic.slug === slug);
}

export function generateStaticParams(): { topic: string }[] {
  return LIVE_TOPICS.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const topic = findTopic((await params).topic);
  return { title: topic?.title };
}

/** Body of a topic page, picked by slug. */
function TopicBody({ topic }: { topic: FunTopic }) {
  switch (topic.slug) {
    case "photos":
      return <PhotoCollage />;
    case "cooking":
      return <CookingGallery />;
    case "tv":
      return <TvGallery />;
    case "movies":
      return <MovieGallery />;
    case "bookshelf":
      return <BookGallery />;
    default:
      return <p className="text-soft">Nothing here yet. Check back soon.</p>;
  }
}

/** Detail page for one About me topic. */
export default async function TopicPage({ params }: TopicPageProps) {
  const topic = findTopic((await params).topic);
  if (!topic) notFound();

  return (
    <PageShell title={topic.title} intro={TOPIC_INTROS[topic.slug] ?? topic.blurb}>
      <Link href="/about" className="mb-10 -ml-1 inline-flex items-center gap-2 text-sm text-soft hover:text-fg">
        <LuArrowLeft className="size-4" aria-hidden />
        About me
      </Link>
      <TopicBody topic={topic} />
    </PageShell>
  );
}
