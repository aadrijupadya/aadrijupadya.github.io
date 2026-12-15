"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";

export type TabId = "work" | "education" | "skills";

interface TabPanels {
  /** Server-rendered content for each tab. */
  work: ReactNode;
  education: ReactNode;
  skills: ReactNode;
}

const TABS: readonly { id: TabId; label: string }[] = [
  { id: "work", label: "Work experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
];

const DEFAULT_TAB: TabId = "work";

/** Narrows an arbitrary query value to a known tab id. */
function isTabId(value: string | null): value is TabId {
  return TABS.some((tab) => tab.id === value);
}

/** Link target for a tab; the default tab uses the clean URL. */
function tabHref(id: TabId): string {
  return id === DEFAULT_TAB ? "/experience/" : `/experience/?tab=${id}`;
}

interface TabViewProps extends TabPanels {
  activeTab: TabId;
}

/** Tab links plus all panels; only the active one is visible. */
function TabView({ activeTab, ...panels }: TabViewProps) {
  return (
    <>
      <div role="tablist" aria-label="Experience sections" className="-mt-6 mb-8 -ml-3 flex flex-wrap sm:-mt-10">
        {TABS.map(({ id, label }) => {
          const isActive = id === activeTab;
          return (
            <Link
              key={id}
              id={`tab-${id}`}
              href={tabHref(id)}
              replace
              scroll={false}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${id}`}
              className={`px-3 py-2 text-sm underline-offset-8 transition-colors ${
                isActive ? "text-fg underline decoration-accent" : "text-soft hover:text-fg"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
      {TABS.map(({ id }) => (
        <div key={id} id={`panel-${id}`} role="tabpanel" aria-labelledby={`tab-${id}`} hidden={id !== activeTab}>
          {panels[id]}
        </div>
      ))}
    </>
  );
}

/** Reads the active tab from `?tab=` so the header dropdown can deep-link. */
function TabsFromUrl(panels: TabPanels) {
  const requestedTab = useSearchParams().get("tab");
  return <TabView activeTab={isTabId(requestedTab) ? requestedTab : DEFAULT_TAB} {...panels} />;
}

/** Work / Education / Skills tabs; the exported HTML renders the default tab. */
export function ExperienceTabs(panels: TabPanels) {
  return (
    <Suspense fallback={<TabView activeTab={DEFAULT_TAB} {...panels} />}>
      <TabsFromUrl {...panels} />
    </Suspense>
  );
}
