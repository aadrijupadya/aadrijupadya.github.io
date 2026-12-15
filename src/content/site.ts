/** Contact details and profile links used across the site. */
export const SITE = {
  name: "Aadrij Upadya",
  email: "adrij2005@gmail.com",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

/** Primary navigation, in display order. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
];

/** Profile pages and documents linked from the icon row. */
export const PROFILE_URLS = {
  github: "https://github.com/aadrijupadya",
  linkedin: "https://www.linkedin.com/in/aadriju/",
  resume: "https://drive.google.com/file/d/1dn20mvGZuGgAtlsOgEV_z2s6ZMvJAXCM/view?usp=sharing",
} as const;
