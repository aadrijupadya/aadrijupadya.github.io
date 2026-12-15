import { Reveal } from "@/components/Reveal";
import { SKILL_CATEGORIES } from "@/content/skills";

/** Skills tab: short intro, then skills grouped by category with their icons. */
export function SkillsPanel() {
  return (
    <>
      <p className="mb-12 max-w-3xl text-lg text-soft">
        Technologies I use to design, build, and ship reliable products. (I swear this isn&apos;t larp)
      </p>
      <div className="space-y-16">
        {SKILL_CATEGORIES.map((category) => (
          <Reveal key={category.title}>
            <section className="grid gap-6 border-t border-line pt-6 lg:grid-cols-[1fr_3fr]">
              <h2 className="text-3xl">{category.title}</h2>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-7 pt-1.5 sm:grid-cols-3">
                {category.skills.map(({ name, icon: Icon }) => (
                  <li key={name} className="group flex items-center gap-3.5">
                    <Icon className="size-6 shrink-0 text-soft transition-colors group-hover:text-accent" aria-hidden />
                    <span className="text-sm">{name}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </>
  );
}
