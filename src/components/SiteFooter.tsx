import { SocialIcons } from "@/components/SocialIcons";
import { SITE } from "@/content/site";

/** Site-wide footer with the name and icon links. */
export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-8 sm:px-8">
      <p className="text-sm text-soft">{SITE.name}</p>
      <SocialIcons />
    </footer>
  );
}
