import Image from "next/image";
import { LuImage } from "react-icons/lu";
import { PHOTOS } from "@/content/photos";

/** Home page photo grid. Slots without an image show a placeholder. */
export function PhotoCollage() {
  return (
    <div className="grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:grid-cols-4 sm:gap-4">
      {PHOTOS.map((photo) => (
        <div
          key={photo.id}
          className={`relative grid place-items-center overflow-hidden rounded-sm bg-raised ${photo.span}`}
        >
          {photo.image ? (
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              placeholder="blur"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <LuImage className="size-5 text-soft/50" aria-hidden />
          )}
        </div>
      ))}
    </div>
  );
}
