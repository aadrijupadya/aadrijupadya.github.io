import type { StaticImageData } from "next/image";

export interface Photo {
  id: string;
  /** Import the image file and set it here; the slot stays a placeholder until then. */
  image?: StaticImageData;
  /** Describes the photo for screen readers. */
  alt: string;
  /** Tailwind classes controlling the slot's size in the collage. */
  span: string;
}

/** Home page collage slots. */
export const PHOTOS: readonly Photo[] = [
  { id: "portrait", alt: "", span: "col-span-2 row-span-2" },
  { id: "top-right", alt: "", span: "" },
  { id: "tall", alt: "", span: "row-span-2" },
  { id: "bottom-left", alt: "", span: "" },
];
