import Image from "next/image";
import { getPhoto } from "@/lib/content";
import { Gallery } from "./Gallery";

/**
 * A photo from content/photos.json, cropped to the given aspect ratio for display only
 * (aspect="natural" shows the whole photo uncropped)
 * (the file itself is never altered). Captions come from the CMS and state only what is
 * visible in the photo.
 */
export function Photo({
  id,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  caption = true,
  priority = false,
  className = "",
}: {
  id: string;
  aspect?: string;
  sizes?: string;
  caption?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const p = getPhoto(id);
  if (!p) return null;
  return (
    <figure className={className}>
      <div
        className={`relative overflow-hidden rounded-lg bg-stone ring-1 ring-ink/5 ${aspect === "natural" ? "" : aspect}`}
        style={aspect === "natural" ? { aspectRatio: `${p.width} / ${p.height}` } : undefined}
      >
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={85}
          className="object-cover"
          style={{ objectPosition: p.position }}
        />
      </div>
      {caption && p.caption && <figcaption className="mt-2.5 text-xs leading-snug text-ink/65 sm:text-[0.8rem]">{p.caption}</figcaption>}
    </figure>
  );
}

/** Uniform, captioned thumbnail grid with a full-size viewer. */
export function PhotoGallery({
  ids,
  cols = 4,
  aspect = "aspect-[3/2]",
  captions = true,
  className = "",
}: {
  ids: string[];
  cols?: 2 | 3 | 4;
  aspect?: string;
  captions?: boolean;
  className?: string;
}) {
  const photos = ids.map((id) => getPhoto(id)!).filter(Boolean);
  return <Gallery photos={photos} cols={cols} aspect={aspect} captions={captions} className={className} />;
}
