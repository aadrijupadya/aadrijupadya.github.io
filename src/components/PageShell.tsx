import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";

interface PageShellProps {
  title: string;
  intro?: string;
  children: ReactNode;
}

/** Shared layout for inner pages: large title, optional intro, then content. */
export function PageShell({ title, intro, children }: PageShellProps) {
  return (
    <>
      <main className="mx-auto max-w-6xl px-5 pt-16 pb-24 sm:px-8 sm:pt-24 sm:pb-32">
        <h1 className="text-6xl leading-none tracking-tighter lowercase sm:text-8xl">{title}</h1>
        {intro && <p className="mt-6 max-w-3xl text-lg text-soft">{intro}</p>}
        <div className="mt-14 sm:mt-20">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}
