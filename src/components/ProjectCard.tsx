import { LuArrowUpRight } from "react-icons/lu";
import { TechList } from "@/components/TechList";
import type { Project } from "@/content/projects";

interface ProjectCardProps {
  project: Project;
}

/** Linked project row: title, then summary and tech, then an arrow. */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 border-t border-line py-8 md:grid-cols-[2fr_3fr_auto] md:gap-x-10"
    >
      <h3 className="text-2xl leading-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
        {project.title}
      </h3>
      <div className="col-span-full row-start-2 md:col-span-1 md:col-start-2 md:row-start-1">
        <p className="max-w-prose leading-relaxed text-soft">{project.summary}</p>
        <div className="mt-4">
          <TechList items={project.tech} label="Technologies" />
        </div>
      </div>
      <LuArrowUpRight
        aria-hidden
        className="col-start-2 row-start-1 mt-1.5 size-5 text-soft transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent md:col-start-3"
      />
    </a>
  );
}
