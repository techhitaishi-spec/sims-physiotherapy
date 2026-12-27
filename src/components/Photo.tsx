import type { CSSProperties } from "react";
import { getPhoto } from "@/data/photos";

type Props = { slug: string; sizes: string; priority?: boolean; className?: string; focus?: string; alt?: string };

/** A responsive campus photograph. Every size is pre-built, so no image service is needed at run time. */
export function Photo({ slug, sizes, priority, className, focus, alt }: Props) {
  const photo = getPhoto(slug);
  const src = (width: number) => `/images/${slug}-${width}.webp`;
  return (
    <img
      className={className} src={src(photo.widths[Math.min(1, photo.widths.length - 1)])} srcSet={photo.widths.map((w) => `${src(w)} ${w}w`).join(", ")} sizes={sizes}
      width={photo.w} height={photo.h} alt={alt ?? photo.alt} decoding="async"
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined}
      style={{ backgroundImage: `url(${photo.blur})`, objectPosition: focus } as CSSProperties}
    />
  );
}
