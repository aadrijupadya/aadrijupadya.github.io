import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ProjectGallery } from "@/components/ProjectGallery";

export const metadata: Metadata = { title: "Projects" };

/** Project cards with category filters. */
export default function ProjectsPage() {
  return (
    <PageShell title="Projects">
      <ProjectGallery />
    </PageShell>
  );
}
