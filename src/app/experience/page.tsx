import type { Metadata } from "next";
import Image from "next/image";
import { EmphasizedText } from "@/components/EmphasizedText";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { TechList } from "@/components/TechList";
import { EXPERIENCES, type Experience } from "@/content/experience";

export const metadata: Metadata = { title: "Experience" };

interface ExperienceEntryProps {
  experience: Experience;
}

/** One role on the timeline: dates on the left, details on the right. */
function ExperienceEntry({ experience }: ExperienceEntryProps) {
  return (
    <article className="grid gap-5 border-t border-line py-10 md:grid-cols-[1fr_3fr] md:gap-8 md:py-14">
      <div className="font-mono text-sm text-soft">
        <p className="text-fg">{experience.dates}</p>
        <p className="mt-1">{experience.location}</p>
      </div>
      <div>
        <div className="flex items-center gap-5">
          <Image
            src={experience.logo}
            alt=""
            loading="eager"
            className="size-14 shrink-0 rounded-sm bg-white object-contain"
          />
          <div>
            <h2 className="text-2xl leading-tight sm:text-4xl">{experience.company}</h2>
            <p className="mt-1 text-soft">{experience.role}</p>
          </div>
        </div>
        <ul className="mt-7 max-w-2xl list-disc space-y-3 pl-5 leading-relaxed text-soft marker:text-fg">
          {experience.points.map((point) => (
            <li key={point}>
              <EmphasizedText text={point} />
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <TechList items={experience.skills} label="Skills used" />
        </div>
      </div>
    </article>
  );
}

/** Work experience timeline. */
export default function ExperiencePage() {
  return (
    <PageShell title="Experience">
      {EXPERIENCES.map((experience) => (
        <Reveal key={`${experience.company}-${experience.dates}`}>
          <ExperienceEntry experience={experience} />
        </Reveal>
      ))}
    </PageShell>
  );
}
