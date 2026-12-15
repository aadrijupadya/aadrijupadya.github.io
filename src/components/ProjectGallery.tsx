"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/content/projects";

type Filter = ProjectCategory | "All";

const FILTERS: readonly Filter[] = ["All", ...PROJECT_CATEGORIES];

/** Vertical stack of project cards with category filters. */
export function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const visibleProjects = PROJECTS.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  );

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 -ml-3 flex flex-wrap">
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
      <ul className="flex flex-col gap-4">
        {visibleProjects.map((project) => (
          <li key={project.title} className="page-enter">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
