import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { SKILL_CATEGORIES } from "@/content/skills";

export const metadata: Metadata = { title: "Skills" };

/** Skills grouped by category, each shown with its icon. */
export default function SkillsPage() {
  return (
    <PageShell title="Skills" intro="Technologies I use to design, build, and ship reliable products. (I swear this isn't larp)">
      <div className="space-y-16">
        {SKILL_CATEGORIES.map((category) => (
          <Reveal key={category.title}>
            <section className="grid gap-6 border-t border-line pt-6 lg:grid-cols-[1fr_3fr]">
              <h2 className="text-3xl">{category.title}</h2>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-7 pt-1.5 sm:grid-cols-3">
                {category.skills.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="group flex items-center gap-3.5"
                  >
                    <Icon className="size-6 shrink-0 text-soft transition-colors group-hover:text-accent" aria-hidden />
                    <span className="text-sm">{name}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
