import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { FUN_TOPICS, type FunTopic } from "@/content/fun";

export const metadata: Metadata = { title: "About me" };

const CARD_BASE =
  "relative flex h-full min-h-44 flex-col rounded-xl border border-line bg-raised/60 p-6 transition duration-300";

/** Card for one topic: links to its page, or shows a "coming soon" badge. */
function TopicCard({ topic }: { topic: FunTopic }) {
  const { icon: Icon } = topic;
  const isLive = topic.status === "live";
  const content = (
    <>
      <span className="grid size-10 place-items-center rounded-md border border-line bg-bg text-accent">
        <Icon className="size-5" aria-hidden />
      </span>
      <h2 className="mt-auto pt-8 text-3xl leading-tight">{topic.title}</h2>
      <p className="mt-1 text-soft">{topic.blurb}</p>
      {isLive ? (
        <LuArrowUpRight
          aria-hidden
          className="absolute top-6 right-6 size-5 text-soft transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      ) : (
        <span className="absolute top-6 right-6 rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] tracking-widest text-soft uppercase">
          Coming soon
        </span>
      )}
    </>
  );

  const liveClass = `${CARD_BASE} group hover:-translate-y-1 hover:border-soft/50`;
  if (isLive && topic.href) {
    return (
      <a href={topic.href} target="_blank" rel="noreferrer" className={liveClass}>
        {content}
      </a>
    );
  }

  return isLive ? (
    <Link href={`/about/${topic.slug}`} className={liveClass}>
      {content}
    </Link>
  ) : (
    <div className={`${CARD_BASE} opacity-70`}>{content}</div>
  );
}

/** About me: cards linking to the fun stuff outside of work. */
export default function AboutPage() {
  return (
    <PageShell title="About me" intro="The stuff I’m into outside of code.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FUN_TOPICS.map((topic) => (
          <li key={topic.slug}>
            <Reveal className="h-full">
              <TopicCard topic={topic} />
            </Reveal>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
