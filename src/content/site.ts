/** Contact details and profile links used across the site. */
export const SITE = {
  name: "Aadrij Upadya",
  email: "adrij2005@gmail.com",
} as const;

export interface NavItem {
  label: string;
  href: string;
  /** Dropdown links shown under this item. */
  children?: readonly NavItem[];
}

/** Primary navigation, in display order. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Experience",
    href: "/experience",
    children: [
      { label: "Work", href: "/experience/" },
      { label: "Education", href: "/experience/?tab=education" },
      { label: "Skills", href: "/experience/?tab=skills" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

/** Profile pages and documents linked from the icon row. */
export const PROFILE_URLS = {
  github: "https://github.com/aadrijupadya",
  linkedin: "https://www.linkedin.com/in/aadriju/",
  resume: "https://drive.google.com/file/d/1dn20mvGZuGgAtlsOgEV_z2s6ZMvJAXCM/view?usp=sharing",
} as const;
