import type { Metadata } from "next";
import Image from "next/image";
import { EmphasizedText } from "@/components/EmphasizedText";
import { ExperienceTabs } from "@/components/ExperienceTabs";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { SkillsPanel } from "@/components/SkillsPanel";
import { TechList } from "@/components/TechList";
import { LuAward } from "react-icons/lu";
import { COURSES, EDUCATION, HONORS, ORGANIZATIONS } from "@/content/education";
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

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

/** Education sub-section: small label on the left, content on the right. */
function Section({ title, children }: SectionProps) {
  return (
    <section className="grid gap-5 border-t border-line py-10 md:grid-cols-[1fr_3fr] md:gap-8 md:py-14">
      <h2 className="font-mono text-sm font-normal tracking-normal text-soft">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

/** Degree entry with logo, GPA and expected graduation. */
function EducationEntry() {
  return (
    <article className="grid gap-5 border-t border-line py-10 md:grid-cols-[1fr_3fr] md:gap-8 md:py-14">
      <div className="font-mono text-sm text-soft">
        <p className="text-fg">{EDUCATION.dates}</p>
        <p className="mt-1">{EDUCATION.location}</p>
      </div>
      <div className="flex items-center gap-5">
        <Image
          src={EDUCATION.logo}
          alt=""
          loading="eager"
          className="size-14 shrink-0 rounded-sm bg-white object-contain p-1"
        />
        <div>
          <h2 className="text-2xl leading-tight sm:text-4xl">{EDUCATION.school}</h2>
          <p className="mt-1 text-soft">{EDUCATION.degree}</p>
          <p className="mt-1 font-mono text-sm text-soft">
            GPA <span className="text-fg">{EDUCATION.gpa}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

/** Education tab: degree, favourite courses, honors and awards. */
function EducationPanel() {
  return (
    <>
      <Reveal>
        <EducationEntry />
      </Reveal>
      <Reveal>
        <Section title="Courses I enjoyed">
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {COURSES.map(({ code, name }) => (
              <li key={code} className="flex items-baseline gap-4 border-b border-line pb-3">
                <span className="w-24 shrink-0 font-mono text-sm text-accent">{code}</span>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="Organizations">
          <ul className="grid gap-4 sm:grid-cols-3">
            {ORGANIZATIONS.map(({ name, icon: Icon, detail }) => (
              <li key={name} className="rounded-lg border border-line bg-raised/60 p-4">
                <span className="grid size-9 place-items-center rounded-md border border-line bg-bg text-accent">
                  <Icon className="size-4.5" aria-hidden />
                </span>
                <p className="mt-3">{name}</p>
                {detail && <p className="mt-1 text-sm text-soft">{detail}</p>}
              </li>
            ))}
          </ul>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="Honors & awards">
          <ul>
            {HONORS.map(({ title, detail }) => (
              <li key={title} className="flex items-center gap-4 border-b border-line py-3 first:pt-0">
                <LuAward className="size-4 shrink-0 text-accent" aria-hidden />
                <span>{title}</span>
                {detail && <span className="ml-auto font-mono text-sm text-soft">{detail}</span>}
              </li>
            ))}
          </ul>
        </Section>
      </Reveal>
    </>
  );
}

/** Work timeline. */
function WorkPanel() {
  return (
    <>
      {EXPERIENCES.map((experience) => (
        <Reveal key={`${experience.company}-${experience.dates}`}>
          <ExperienceEntry experience={experience} />
        </Reveal>
      ))}
    </>
  );
}

/** Experience page with work (default), education and skills tabs. */
export default function ExperiencePage() {
  return (
    <PageShell title="Experience">
      <ExperienceTabs work={<WorkPanel />} education={<EducationPanel />} skills={<SkillsPanel />} />
    </PageShell>
  );
}
