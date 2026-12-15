import { redirect } from "next/navigation";

/** Skills now lives on the Experience page; keep the old address working. */
export default function SkillsRedirectPage(): never {
  redirect("/experience/?tab=skills");
}
