import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PhotoCollage } from "@/components/PhotoCollage";

export const metadata: Metadata = { title: "About me" };

/** Photos and life outside work. Fill the slots in `content/photos.ts`. */
export default function AboutPage() {
  return (
    <PageShell title="A bit about me" intro="Photos and fun stuff, coming soon.">
      <PhotoCollage />
    </PageShell>
  );
}
