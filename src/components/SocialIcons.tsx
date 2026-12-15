import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { LuFileText, LuMail } from "react-icons/lu";
import { PROFILE_URLS, SITE } from "@/content/site";

interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: "GitHub", href: PROFILE_URLS.github, icon: FaGithub },
  { label: "LinkedIn", href: PROFILE_URLS.linkedin, icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${SITE.email}`, icon: LuMail },
  { label: "Resume", href: PROFILE_URLS.resume, icon: LuFileText },
];

/** Row of icon links to profiles, email and resume. */
export function SocialIcons() {
  return (
    <ul className="-mr-3 flex">
      {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => {
        const isWebLink = href.startsWith("http");
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              target={isWebLink ? "_blank" : undefined}
              rel={isWebLink ? "noreferrer" : undefined}
              className="grid size-11 place-items-center text-soft transition duration-200 hover:-translate-y-0.5 hover:text-accent"
            >
              <Icon className="size-5" aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
