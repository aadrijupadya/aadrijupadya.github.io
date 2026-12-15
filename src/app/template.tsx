import type { ReactNode } from "react";

interface TemplateProps {
  children: ReactNode;
}

/** Remounts on every navigation, replaying the page entrance animation. */
export default function Template({ children }: TemplateProps) {
  return <div className="page-enter">{children}</div>;
}
