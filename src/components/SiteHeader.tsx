"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LuMenu, LuMoon, LuSun, LuX } from "react-icons/lu";
import { NAV_ITEMS, SITE, type NavItem } from "@/content/site";
import { toggleTheme } from "@/lib/theme";

const ICON_BUTTON =
  "grid size-10 cursor-pointer place-items-center text-soft transition-colors hover:text-fg";

/** Strips a trailing slash so exported and local paths compare equally. */
function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

interface NavLinkProps {
  item: NavItem;
  isActive: boolean;
  onNavigate: () => void;
}

/** One nav link; items with children get a hover/focus dropdown (inline list on mobile). */
function NavLink({ item, isActive, onNavigate }: NavLinkProps) {
  const linkClass = `block px-4 py-2.5 text-sm lowercase transition-colors md:py-1.5 ${
    isActive ? "text-fg underline decoration-accent underline-offset-8" : "text-soft hover:text-fg"
  }`;
  const link = (
    <Link href={item.href} aria-current={isActive ? "page" : undefined} onClick={onNavigate} className={linkClass}>
      {item.label}
    </Link>
  );
  if (!item.children) return link;

  return (
    <div className="group relative flex flex-col md:block">
      {link}
      <ul
        aria-label={`${item.label} sections`}
        className="flex flex-col md:invisible md:absolute md:top-full md:left-0 md:z-30 md:min-w-40 md:rounded-lg md:border md:border-line md:bg-bg md:p-1.5 md:opacity-0 md:shadow-lg md:transition md:duration-150 md:group-focus-within:visible md:group-focus-within:opacity-100 md:group-hover:visible md:group-hover:opacity-100"
      >
        {item.children.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              onClick={onNavigate}
              className="block rounded-md py-2 pr-4 pl-8 text-sm text-soft transition-colors hover:bg-raised hover:text-fg md:px-3"
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** True when the current path is the item's page or any page beneath it. */
function isItemActive(currentPath: string, href: string): boolean {
  return href === "/" ? currentPath === "/" : currentPath === href || currentPath.startsWith(`${href}/`);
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
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                isActive={isItemActive(currentPath, item.href)}
                onNavigate={() => setIsMenuOpen(false)}
              />
            ))}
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
