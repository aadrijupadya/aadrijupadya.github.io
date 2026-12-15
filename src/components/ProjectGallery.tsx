"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECT_AREAS, PROJECTS, type ProjectArea } from "@/content/projects";

type Filter = ProjectArea | "All";

const FILTERS: readonly Filter[] = ["All", ...PROJECT_AREAS];

/** Project list with subject-area filters. */
export function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const visibleProjects = PROJECTS.filter(
    (project) => activeFilter === "All" || project.areas.includes(activeFilter),
  );

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-10 -ml-3 flex flex-wrap">
        {FILTERS.map((filter) => {
          const isActive = filter === activeFilter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer px-3 py-2 text-sm underline-offset-8 transition-colors ${
                isActive ? "text-fg underline decoration-accent" : "text-soft hover:text-fg"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>
      <ul className="border-b border-line">
        {visibleProjects.map((project) => (
          <li key={project.title} className="page-enter">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
