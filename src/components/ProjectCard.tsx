import type { IconType } from "react-icons";
import { FaGithub } from "react-icons/fa6";
import { LuGlobe, LuPlay } from "react-icons/lu";
import { SiDevpost } from "react-icons/si";
import type { Project, ProjectLinkKind } from "@/content/projects";

interface LinkStyle {
  label: string;
  icon: IconType;
}

const LINK_STYLES: Record<ProjectLinkKind, LinkStyle> = {
  demo: { label: "Demo", icon: LuPlay },
  github: { label: "GitHub", icon: FaGithub },
  website: { label: "Website", icon: LuGlobe },
  devpost: { label: "Devpost", icon: SiDevpost },
};

interface ProjectCardProps {
  project: Project;
}

/** Row of action buttons; the first one is the primary (solid) button. */
function ProjectLinks({ links }: { links: Project["links"] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map(({ kind, href, label: customLabel }, index) => {
        const { label: defaultLabel, icon: Icon } = LINK_STYLES[kind];
        return (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm transition duration-200 ${
              index === 0
                ? "border-fg bg-fg text-bg hover:opacity-85"
                : "border-line text-fg hover:border-soft hover:bg-bg"
            }`}
          >
            <Icon className="size-4" aria-hidden />
            {customLabel ?? defaultLabel}
          </a>
        );
      })}
    </div>
  );
}

/** Project card: title and buttons on one row, then description and tech below. */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-xl border border-line bg-raised/60 p-6 transition duration-300 hover:border-soft/50 md:p-8">
      <header className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-8">
        <div>
          {project.context && (
            <p className="font-mono text-[0.65rem] tracking-widest text-accent uppercase">{project.context}</p>
          )}
          <h3 className="mt-1 text-3xl leading-tight">{project.title}</h3>
        </div>
        <ProjectLinks links={project.links} />
      </header>
      <p className="mt-4 max-w-[65ch] leading-relaxed text-soft">{project.summary}</p>
      {project.tech.length > 0 && (
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((name) => (
            <li key={name} className="rounded-md border border-line px-2 py-1 font-mono text-[0.65rem] text-soft">
              {name}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
