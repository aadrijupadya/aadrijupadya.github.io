"use client";

import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { LuBookOpen, LuMapPin, LuTv } from "react-icons/lu";
import { NOW_READING, NOW_WATCHING, resolveLocation } from "@/content/now";

interface CellProps {
  icon: IconType;
  label: string;
  title: string;
  detail?: string;
}

/** One column of the panel: icon + label on top, value and optional detail below. */
function Cell({ icon: Icon, label, title, detail }: CellProps) {
  return (
    <li className="min-w-0 px-4 py-3 sm:py-4">
      <p className="flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-soft uppercase">
        <Icon className="size-4 shrink-0 text-accent" aria-hidden />
        {label}
      </p>
      <p className="mt-2 truncate text-sm">{title}</p>
      {detail && <p className="mt-0.5 truncate text-xs text-soft">{detail}</p>}
    </li>
  );
}

/** "Currently" panel: where I am, what I'm watching and reading. */
export function NowPanel() {
  // Start from the build-time value so hydration matches, then refresh on the client.
  const [location, setLocation] = useState<string>(() => resolveLocation(new Date()));

  useEffect(() => {
    setLocation(resolveLocation(new Date()));
  }, []);

  return (
    <aside
      aria-label="What I'm up to right now"
      className="mt-8 max-w-xl overflow-hidden rounded-lg border border-line bg-raised/60 backdrop-blur-sm"
    >
      <ul className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <Cell icon={LuMapPin} label="Currently @" title={location} />
        <Cell icon={LuTv} label="Watching" title={NOW_WATCHING.title} detail={NOW_WATCHING.detail} />
        <Cell icon={LuBookOpen} label="Reading" title={NOW_READING.title} detail={NOW_READING.detail} />
      </ul>
    </aside>
  );
}
