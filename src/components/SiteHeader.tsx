"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LuMenu, LuMoon, LuSun, LuX } from "react-icons/lu";
import { NAV_ITEMS, SITE } from "@/content/site";
import { toggleTheme } from "@/lib/theme";

const ICON_BUTTON =
  "grid size-10 cursor-pointer place-items-center text-soft transition-colors hover:text-fg";

/** Strips a trailing slash so exported and local paths compare equally. */
function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

/** Site-wide header: name, navigation, theme toggle and the mobile menu. */
export function SiteHeader() {
  const currentPath = normalizePath(usePathname());
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="font-display text-xl" onClick={() => setIsMenuOpen(false)}>
          {SITE.name}
        </Link>

        <div className="flex items-center gap-1">
          <nav
            id="site-nav"
            aria-label="Main"
            className={`${isMenuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-bg p-4 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2.5 text-sm lowercase transition-colors md:py-1.5 ${
                    isActive ? "text-fg underline decoration-accent underline-offset-8" : "text-soft hover:text-fg"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={`mailto:${SITE.email}`}
              className="px-4 py-2.5 text-sm lowercase text-soft transition-colors hover:text-fg md:py-1.5"
            >
              Contact
            </a>
          </nav>

          <button type="button" aria-label="Toggle color theme" onClick={toggleTheme} className={ICON_BUTTON}>
            <LuSun className="hidden dark:block" aria-hidden />
            <LuMoon className="dark:hidden" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="site-nav"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            className={`${ICON_BUTTON} md:hidden`}
          >
            {isMenuOpen ? <LuX aria-hidden /> : <LuMenu aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
